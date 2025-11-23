import {
  getDownloadURL,
  ref,
  uploadBytes,
} from 'firebase/storage';
import { storage } from './config';

export const uploadAssetImages = async (assetId, files = []) => {
  if (!files?.length) return [];

  const uploads = await Promise.all(
    files.map(async (file, index) => {
      const storageRef = ref(storage, `assets/${assetId}/${crypto.randomUUID()}-${index}-${file.name}`);
      await uploadBytes(storageRef, file);
      return getDownloadURL(storageRef);
    }),
  );

  return uploads;
};

