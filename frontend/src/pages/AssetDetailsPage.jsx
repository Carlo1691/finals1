import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

import LoadingSpinner from '../components/LoadingSpinner.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { useAuthContext } from '../hooks/useAuthContext.js';
import { listenToAsset, recordAssetMovement } from '../firebase/assets.js';
import { formatCurrency, formatDateTime } from '../utils/assetHelpers.js';

const AssetDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuthContext();
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [movement, setMovement] = useState({
    location: '',
    status: '',
    notes: '',
  });

  useEffect(() => {
    const unsubscribe = listenToAsset(id, (record) => {
      setAsset(record);
      setMovement((prev) => ({
        ...prev,
        location: record?.location ?? '',
        status: record?.status ?? 'Available',
      }));
      setLoading(false);
    });
    return () => unsubscribe();
  }, [id]);

  const handleMovementUpdate = async (event) => {
    event.preventDefault();
    try {
      await recordAssetMovement({
        assetId: id,
        user,
        movement: {
          type: 'manual-update',
          toLocation: movement.location,
          newStatus: movement.status,
          notes: movement.notes,
        },
      });
      toast.success('Asset updated successfully.');
      setMovement((prev) => ({ ...prev, notes: '' }));
    } catch (error) {
      toast.error(error.message || 'Failed to update asset.');
    }
  };

  if (loading || !asset) {
    return <LoadingSpinner label="Loading asset details..." />;
  }

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-8">
          <div className="card">
            <div className="card-header d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2">
              <div>
                <h3 className="mb-0" style={{ fontSize: 'clamp(1.1rem, 4vw, 1.5rem)' }}>{asset.name}</h3>
                <small className="text-muted">Asset ID: {asset.assetId || asset.id}</small>
              </div>
              <StatusBadge status={asset.status} />
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-12 col-md-6 mb-3">
                  <strong>Type:</strong> {asset.type}
                </div>
                <div className="col-12 col-md-6 mb-3">
                  <strong>Department:</strong> {asset.department}
                </div>
                <div className="col-12 col-md-6 mb-3">
                  <strong>Location:</strong> {asset.location}
                </div>
                <div className="col-12 col-md-6 mb-3">
                  <strong>Value:</strong> {formatCurrency(asset.value)}
                </div>
                <div className="col-12 col-md-6 mb-3">
                  <strong>Quantity:</strong> {asset.quantity}
                </div>
                <div className="col-12 col-md-6 mb-3">
                  <strong>Serial Number:</strong> {asset.serialNumber || '—'}
                </div>
              </div>
              {asset.description && (
                <div className="mb-3">
                  <strong>Description:</strong>
                  <p className="mb-0">{asset.description}</p>
                </div>
              )}
              {asset.remarks && (
                <div>
                  <strong>Remarks:</strong>
                  <p className="mb-0">{asset.remarks}</p>
                </div>
              )}
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-header">Movement History</div>
            <div className="card-body">
              {asset.history?.length ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Timestamp</th>
                        <th>Actor</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...asset.history]
                        .sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0))
                        .map((entry, index) => (
                          <tr key={index}>
                            <td>{formatDateTime(entry.timestamp)}</td>
                            <td>{entry.actorEmail || entry.actorId || '—'}</td>
                            <td>{entry.toLocation || entry.location}</td>
                            <td>{entry.newStatus || entry.status}</td>
                            <td>{entry.notes || '—'}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-muted">No movement history yet.</p>
              )}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card">
            <div className="card-header">Update Location / Status</div>
            <div className="card-body">
              <form onSubmit={handleMovementUpdate}>
                <div className="mb-3">
                  <label className="form-label">Current Location</label>
                  <input
                    className="form-control"
                    value={movement.location}
                    onChange={(event) =>
                      setMovement((prev) => ({ ...prev, location: event.target.value }))
                    }
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={movement.status}
                    onChange={(event) =>
                      setMovement((prev) => ({ ...prev, status: event.target.value }))
                    }
                  >
                    <option value="Available">Available</option>
                    <option value="InUse">InUse</option>
                    <option value="UnderMaintenance">UnderMaintenance</option>
                    <option value="Damaged">Damaged</option>
                    <option value="Disposed">Disposed</option>
                    <option value="Lost">Lost</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Notes</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={movement.notes}
                    onChange={(event) =>
                      setMovement((prev) => ({ ...prev, notes: event.target.value }))
                    }
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Save Update
                </button>
              </form>
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-header">Photos</div>
            <div className="card-body d-flex flex-column gap-3">
              {asset.photos?.length ? (
                asset.photos.map((photo) => (
                  <img key={photo} src={photo} alt={asset.name} className="rounded shadow w-100" style={{ maxHeight: '300px', objectFit: 'contain' }} />
                ))
              ) : (
                <p className="text-muted">No photos uploaded.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetDetailsPage;

