import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from './config';

const logsCollection = collection(db, 'logs');

export const logSystemEvent = async ({
  userId,
  userEmail,
  action,
  assetId = null,
  metadata = {},
}) => {
  try {
    await addDoc(logsCollection, {
      userId,
      userEmail,
      action,
      assetId,
      metadata,
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.error('Failed to log system event', error);
  }
};

export const listenToLogs = (callback) => {
  const logsQuery = query(logsCollection, orderBy('timestamp', 'desc'));
  return onSnapshot(logsQuery, (snapshot) => {
    callback(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })),
    );
  });
};

