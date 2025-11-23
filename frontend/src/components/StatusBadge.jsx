import { getStatusBadgeClass } from '../utils/assetHelpers';

const StatusBadge = ({ status }) => (
  <span className={`badge ${getStatusBadgeClass(status)}`}>{status}</span>
);

export default StatusBadge;

