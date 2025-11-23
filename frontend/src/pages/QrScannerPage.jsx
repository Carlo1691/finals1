import { useState } from 'react';
import toast from 'react-hot-toast';

import QrScanner from '../components/QrScanner.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { useAuthContext } from '../hooks/useAuthContext.js';
import { getAssetById, recordAssetScan } from '../firebase/assets.js';
import { PROPERTY_STATUSES } from '../utils/constants.js';

const parseAssetId = (payload) => {
  if (!payload) return null;
  if (payload.startsWith('asset:')) {
    return payload.split('asset:')[1];
  }
  return payload;
};

const QrScannerPage = () => {
  const { user } = useAuthContext();
  const [scannedAsset, setScannedAsset] = useState(null);
  const [scanDetails, setScanDetails] = useState({
    location: '',
    status: 'Available',
    notes: '',
  });

  const handleDecoded = async (payload) => {
    const assetId = parseAssetId(payload);
    if (!assetId) {
      toast.error('Invalid QR code.');
      return;
    }

    try {
      const asset = await getAssetById(assetId);
      if (!asset) {
        toast.error('Asset not found.');
        return;
      }
      setScannedAsset(asset);
      setScanDetails({
        location: asset.location ?? '',
        status: asset.status ?? 'Available',
        notes: '',
      });
      toast.success(`Loaded ${asset.name}`);
    } catch (error) {
      toast.error(error.message || 'Failed to load asset.');
    }
  };

  const handleScanUpdate = async (event) => {
    event.preventDefault();
    if (!scannedAsset) return;

    try {
      await recordAssetScan({
        assetId: scannedAsset.id,
        location: scanDetails.location,
        status: scanDetails.status,
        notes: scanDetails.notes,
        user,
      });
      toast.success('Asset status updated via scan.');
      setScanDetails((prev) => ({ ...prev, notes: '' }));
    } catch (error) {
      toast.error(error.message || 'Failed to update asset.');
    }
  };

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-6">
          <div className="card">
            <div className="card-header">QR Scanner</div>
            <div className="card-body">
              <QrScanner onDecoded={handleDecoded} />
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="card">
            <div className="card-header">Asset Details</div>
            <div className="card-body">
              {scannedAsset ? (
                <>
                  <h4>{scannedAsset.name}</h4>
                  <p className="text-muted">Asset ID: {scannedAsset.assetId || scannedAsset.id}</p>
                  <p>
                    Current Status: <StatusBadge status={scannedAsset.status} />
                  </p>
                  <form onSubmit={handleScanUpdate}>
                    <div className="mb-3">
                      <label className="form-label">Location</label>
                      <input
                        className="form-control"
                        value={scanDetails.location}
                        onChange={(event) =>
                          setScanDetails((prev) => ({
                            ...prev,
                            location: event.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Status</label>
                      <select
                        className="form-select"
                        value={scanDetails.status}
                        onChange={(event) =>
                          setScanDetails((prev) => ({
                            ...prev,
                            status: event.target.value,
                          }))
                        }
                      >
                        {PROPERTY_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Notes</label>
                      <textarea
                        className="form-control"
                        rows="3"
                        value={scanDetails.notes}
                        onChange={(event) =>
                          setScanDetails((prev) => ({ ...prev, notes: event.target.value }))
                        }
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary w-100 transition-all duration-300 hover:shadow-lg hover:shadow-campus-green/50 hover:scale-105 active:scale-95"
                    >
                      Log Scan &amp; Update
                    </button>
                  </form>
                </>
              ) : (
                <p className="text-muted">Scan an asset QR code to view details.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QrScannerPage;

