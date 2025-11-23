import { useEffect, useMemo, useState } from 'react';

import { listenToAssets } from '../firebase/assets';

export const useAssetsListener = (filters = {}) => {
  const memoizedFilters = useMemo(
    () => ({
      status: filters.status || '',
      department: filters.department || '',
      search: filters.search || '',
    }),
    [filters.status, filters.department, filters.search],
  );

  const filterKey = useMemo(
    () => JSON.stringify(memoizedFilters),
    [memoizedFilters],
  );

  const [state, setState] = useState({
    data: [],
    ready: false,
    key: '',
  });

  useEffect(() => {
    const unsubscribe = listenToAssets(memoizedFilters, (items) => {
      setState({
        data: items,
        ready: true,
        key: filterKey,
      });
    });

    return () => unsubscribe && unsubscribe();
  }, [memoizedFilters, filterKey]);

  const loading = state.key !== filterKey || !state.ready;

  return {
    assets: loading ? [] : state.data,
    loading,
  };
};

