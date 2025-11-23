import {
  Timestamp,
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './config';
import { uploadAssetImages } from './storage';
import { logSystemEvent } from './logs';
import { generateAssetId, normalizeSearchValue } from '../utils/assetHelpers';

const assetsCollection = collection(db, 'assets');
const assetHistoryCollection = (assetId) =>
  collection(db, 'assets', assetId, 'history');
const auditsCollection = collection(db, 'audits');

export const createAsset = async ({
  values,
  files = [],
  user,
}) => {
  const assetId = generateAssetId(values?.department);
  const assetRef = doc(assetsCollection, assetId);
  const uploadedPhotos = await uploadAssetImages(assetId, files);

  // Extract files from values to avoid saving File objects to Firestore
  const { files: _, ...valuesWithoutFiles } = values;

  const payload = {
    ...valuesWithoutFiles,
    assetId,
    searchKeywords: normalizeSearchValue(`${values.name} ${values.department} ${values.location}`),
    photos: uploadedPhotos,
    qrCodePayload: `asset:${assetId}`,
    value: Number(values.value) || 0,
    quantity: Number(values.quantity) || 1,
    history: [],
    createdBy: user?.uid ?? null,
    createdByEmail: user?.email ?? null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    status: values.status ?? 'Available',
    dateAcquired: values.dateAcquired
      ? Timestamp.fromDate(new Date(values.dateAcquired))
      : serverTimestamp(),
  };

  await setDoc(assetRef, payload);
  await logSystemEvent({
    userId: user?.uid,
    userEmail: user?.email,
    action: 'asset_created',
    assetId,
    metadata: { name: values.name },
  });

  return { id: assetId, ...payload };
};

export const getAssetById = async (assetId) => {
  const snapshot = await getDoc(doc(assetsCollection, assetId));
  return snapshot.exists()
    ? {
        id: snapshot.id,
        ...snapshot.data(),
      }
    : null;
};

export const updateAsset = async ({
  assetId,
  values,
  newFiles = [],
  user,
}) => {
  const assetRef = doc(assetsCollection, assetId);
  const existingSnapshot = await getDoc(assetRef);
  if (!existingSnapshot.exists()) {
    throw new Error('Asset not found');
  }

  let mergedPhotos = existingSnapshot.data().photos ?? [];
  if (newFiles.length) {
    const newUploads = await uploadAssetImages(assetId, newFiles);
    mergedPhotos = [...mergedPhotos, ...newUploads];
  }

  // Extract files from values to avoid saving File objects to Firestore
  const { files: _, ...valuesWithoutFiles } = values;

  await updateDoc(assetRef, {
    ...valuesWithoutFiles,
    photos: mergedPhotos,
    searchKeywords: normalizeSearchValue(`${values.name} ${values.department} ${values.location}`),
    value: Number(values.value) || 0,
    quantity: Number(values.quantity) || 1,
    dateAcquired: values.dateAcquired
      ? Timestamp.fromDate(new Date(values.dateAcquired))
      : existingSnapshot.data().dateAcquired ?? serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await logSystemEvent({
    userId: user?.uid,
    userEmail: user?.email,
    action: 'asset_updated',
    assetId,
    metadata: { fields: Object.keys(values) },
  });
};

export const deleteAsset = async ({ assetId, user }) => {
  await deleteDoc(doc(assetsCollection, assetId));
  await logSystemEvent({
    userId: user?.uid,
    userEmail: user?.email,
    action: 'asset_deleted',
    assetId,
  });
};

export const listenToAssets = ({ status, department, search }, callback) => {
  const filters = [];

  if (status) {
    filters.push(where('status', '==', status));
  }

  if (department) {
    filters.push(where('department', '==', department));
  }

  let assetsQuery = query(
    assetsCollection,
    ...filters,
    orderBy('dateAcquired', 'desc'),
  );

  return onSnapshot(assetsQuery, (snapshot) => {
    const items = snapshot.docs
      .map((docSnapshot) => ({
        id: docSnapshot.id,
        ...docSnapshot.data(),
      }))
      .filter((item) => {
        if (!search) return true;
        return (
          item.searchKeywords?.includes(normalizeSearchValue(search)) ??
          false
        );
      });

    callback(items);
  });
};

export const listenToAsset = (assetId, callback) => {
  const assetRef = doc(assetsCollection, assetId);
  return onSnapshot(assetRef, (snapshot) => {
    callback(
      snapshot.exists()
        ? {
            id: snapshot.id,
            ...snapshot.data(),
          }
        : null,
    );
  });
};

export const recordAssetMovement = async ({
  assetId,
  user,
  movement,
}) => {
  const movementEntry = {
    ...movement,
    timestamp: serverTimestamp(),
    actorId: user?.uid ?? null,
    actorEmail: user?.email ?? null,
  };

  const assetRef = doc(assetsCollection, assetId);

  await updateDoc(assetRef, {
    location: movement.toLocation ?? movement.location ?? movement.targetLocation ?? null,
    status: movement.status ?? movement.newStatus ?? 'Available',
    history: arrayUnion(movementEntry),
    updatedAt: serverTimestamp(),
  });

  await addDoc(assetHistoryCollection(assetId), movementEntry);

  await logSystemEvent({
    userId: user?.uid,
    userEmail: user?.email,
    action: 'asset_moved',
    assetId,
    metadata: movement,
  });
};

export const recordAssetScan = async ({
  assetId,
  location,
  status,
  user,
  notes,
}) => {
  await recordAssetMovement({
    assetId,
    user,
    movement: {
      type: 'scan',
      location,
      toLocation: location,
      newStatus: status,
      notes,
    },
  });
};

export const saveAuditSession = async ({
  location,
  foundAssets = [],
  missingAssets = [],
  wrongLocationAssets = [],
  user,
}) => {
  await addDoc(auditsCollection, {
    location,
    foundAssets,
    missingAssets,
    wrongLocationAssets,
    totals: {
      found: foundAssets.length,
      missing: missingAssets.length,
      wrongLocation: wrongLocationAssets.length,
    },
    createdBy: user?.uid ?? null,
    createdByEmail: user?.email ?? null,
    createdAt: serverTimestamp(),
  });

  await logSystemEvent({
    userId: user?.uid,
    userEmail: user?.email,
    action: 'audit_completed',
    metadata: {
      location,
      totals: {
        found: foundAssets.length,
        missing: missingAssets.length,
        wrongLocation: wrongLocationAssets.length,
      },
    },
  });
};

