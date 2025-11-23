import { useMemo, useState } from 'react';

export const usePagination = (items = [], initialPageSize = 10) => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalPages = Math.max(Math.ceil(items.length / pageSize), 1);

  const paginatedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  const goToPage = (nextPage) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages));
  };

  return {
    page,
    pageSize,
    totalPages,
    paginatedItems,
    setPageSize,
    goToPage,
  };
};

