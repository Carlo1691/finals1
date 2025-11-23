import { useEffect, useState } from 'react';
import { onSnapshot } from 'firebase/firestore';

const defaultMapper = (doc) => ({ id: doc.id, ...doc.data() });

export const useFirestoreCollection = (collectionRef, options = {}) => {
  const mapFn = options.map ?? defaultMapper;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!collectionRef) return undefined;

    const unsubscribe = onSnapshot(collectionRef, (snapshot) => {
      setData(snapshot.docs.map(mapFn));
      setLoading(false);
    });

    return () => unsubscribe();
  }, [collectionRef, mapFn]);

  return { data, loading };
};

