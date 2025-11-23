import dayjs from 'dayjs';

import { STATUS_BADGES } from './constants';

export const formatCurrency = (value = 0) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(Number(value) || 0);

export const formatDateTime = (value) => {
  if (!value) return 'N/A';
  if (value?.toDate) {
    return dayjs(value.toDate()).format('MM/DD/YYYY HH:mm');
  }

  return dayjs(value).format('MM/DD/YYYY HH:mm');
};

export const generateAssetId = (department = 'AST') => {
  const departmentCode = department
    ?.split(' ')
    .map((token) => token[0])
    .join('')
    .toUpperCase() || 'AST';

  const randomSegment =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().split('-')[0].toUpperCase()
      : Math.random().toString(36).substring(2, 8).toUpperCase();

  return `${departmentCode}-${dayjs().format('YYYYMMDD')}-${randomSegment}`;
};

export const getStatusBadgeClass = (status) =>
  STATUS_BADGES[status] ?? 'bg-secondary';

export const normalizeSearchValue = (value = '') =>
  value.toString().trim().toLowerCase();

export const mapAssetForTable = (asset) => ({
  ...asset,
  formattedValue: formatCurrency(asset.value),
  formattedDate: formatDateTime(asset.updatedAt || asset.dateAcquired),
  badgeClass: getStatusBadgeClass(asset.status),
});

