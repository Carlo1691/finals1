import { Link } from 'react-router-dom';

import StatusBadge from './StatusBadge.jsx';
import { formatDateTime } from '../utils/assetHelpers.js';

const AssetTable = ({ assets = [], onDelete }) => (
  <div className="table-responsive">
    <table className="table table-striped table-hover">
      <thead>
        <tr>
          <th>Asset ID</th>
          <th>Asset Name</th>
          <th>Type</th>
          <th>Department</th>
          <th>Location</th>
          <th>Status</th>
          <th>Value</th>
          <th>Last Updated</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {assets.map((asset) => (
          <tr key={asset.id}>
            <td>
              <strong>{asset.assetId || asset.id}</strong>
            </td>
            <td>{asset.name}</td>
            <td>{asset.type}</td>
            <td>{asset.department}</td>
            <td>{asset.location}</td>
            <td>
              <StatusBadge status={asset.status} />
            </td>
            <td>{asset.formattedValue}</td>
            <td>{formatDateTime(asset.updatedAt)}</td>
            <td>
              <div className="btn-group btn-group-sm flex-wrap" role="group">
                <Link to={`/assets/${asset.id}`} className="btn btn-outline-info">
                  <i className="bi bi-eye" /> <span className="d-none d-md-inline">View</span>
                </Link>
                <Link to={`/assets/${asset.id}/edit`} className="btn btn-outline-warning">
                  <i className="bi bi-pencil" /> <span className="d-none d-md-inline">Edit</span>
                </Link>
                <Link
                  to={`/qr/${asset.id}`}
                  className="btn btn-outline-success"
                >
                  <i className="bi bi-qr-code" /> <span className="d-none d-md-inline">QR</span>
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={() => onDelete?.(asset)}
                >
                  <i className="bi bi-trash" /> <span className="d-none d-md-inline">Delete</span>
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    {!assets.length && (
      <div className="alert alert-info text-center mt-4">
        <i className="bi bi-info-circle" /> No assets found.{' '}
        <Link to="/assets/new">Create a new asset</Link> to get started.
      </div>
    )}
  </div>
);

export default AssetTable;

