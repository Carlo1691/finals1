export const PROPERTY_STATUSES = [
  'Available',
  'InUse',
  'UnderMaintenance',
  'Damaged',
  'Disposed',
  'Lost',
];

export const STATUS_BADGES = {
  Available: 'bg-success',
  InUse: 'bg-primary',
  UnderMaintenance: 'bg-warning',
  Damaged: 'bg-danger',
  Disposed: 'bg-secondary',
  Lost: 'bg-dark',
};

export const DEPARTMENTS = [
  'Registrar',
  'IT Department',
  'Property Office',
  'Finance',
  'HR',
  'College of Education',
  'College of Business',
  'College of Engineering',
  'Library',
];

export const ASSET_TYPES = [
  'Furniture',
  'Electronics',
  'Laboratory Equipment',
  'Vehicle',
  'Building',
  'IT Equipment',
  'Miscellaneous',
];

export const ROLE_OPTIONS = [
  { value: 'superAdmin', label: 'Super Admin (IT)' },
  { value: 'admin', label: 'Admin (Registrar / Custodian)' },
  { value: 'staff', label: 'Staff (Department Head)' },
];

export const DEFAULT_LOGO =
  'https://upload.wikimedia.org/wikipedia/en/b/b6/The_Colegio_de_Montalban_Seal.png';

export const NAV_LINKS = [
  { label: 'Home', icon: 'bi bi-house', to: '/' },
  { label: 'Gallery', icon: 'bi bi-images', to: '/gallery' },
  { label: 'Add Property', icon: 'bi bi-plus-circle', to: '/assets/new', roles: ['admin', 'superAdmin'] },
  { label: 'QR Scanner', icon: 'bi bi-qr-code-scan', to: '/scanner' },
  { label: 'Audit', icon: 'bi bi-clipboard-check', to: '/audit' },
  { label: 'Reports', icon: 'bi bi-bar-chart', to: '/reports' },
  { label: 'Logs', icon: 'bi bi-clock-history', to: '/logs', roles: ['admin', 'superAdmin'] },
  { label: 'Users', icon: 'bi bi-people', to: '/users', roles: ['superAdmin'] },
];

