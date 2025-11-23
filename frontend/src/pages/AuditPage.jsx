import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';

import AuditResults from '../components/AuditResults.jsx';
import QrScanner from '../components/QrScanner.jsx';
import { useAuthContext } from '../hooks/useAuthContext.js';
import { useAssetsListener } from '../hooks/useAssetsListener.js';
import { saveAuditSession } from '../firebase/assets.js';

const parseAssetId = (payload) => {
  if (!payload) return null;
  if (payload.startsWith('asset:')) {
    return payload.replace('asset:', '');
  }
  return payload;
};

const AuditPage = () => {
  const { user } = useAuthContext();
  const { assets } = useAssetsListener({});
  const [targetLocation, setTargetLocation] = useState('');
  const [foundIds, setFoundIds] = useState([]);
  const [wrongLocationAssets, setWrongLocationAssets] = useState([]);

  const locationOptions = useMemo(
    () => [...new Set(assets.map((asset) => asset.location).filter(Boolean))],
    [assets],
  );

  const expectedAssets = useMemo(
    () => assets.filter((asset) => asset.location === targetLocation),
    [assets, targetLocation],
  );

  const foundAssets = expectedAssets.filter((asset) =>
    foundIds.includes(asset.id),
  );

  const missingAssets = expectedAssets.filter(
    (asset) => !foundIds.includes(asset.id),
  );

  const handleScan = (payload) => {
    const assetId = parseAssetId(payload);
    if (!assetId) {
      toast.error('Invalid QR payload.');
      return;
    }
    const asset = assets.find((item) => item.id === assetId || item.assetId === assetId);
    if (!asset) {
      toast.error('Asset not found in current dataset.');
      return;
    }

    if (asset.location !== targetLocation) {
      setWrongLocationAssets((prev) => [
        ...prev,
        { asset, scannedLocation: targetLocation || 'Unknown' },
      ]);
      toast.error(
        `${asset.name} is assigned to ${asset.location} but scanned at ${targetLocation}.`,
      );
      return;
    }

    if (!foundIds.includes(asset.id)) {
      setFoundIds((prev) => [...prev, asset.id]);
      toast.success(`${asset.name} marked as found.`);
    }
  };

  const handleSaveAudit = async () => {
    if (!targetLocation) {
      toast.error('Select a location before saving the audit.');
      return;
    }

    try {
      await saveAuditSession({
        location: targetLocation,
        foundAssets: foundAssets.map((asset) => asset.id),
        missingAssets: missingAssets.map((asset) => asset.id),
        wrongLocationAssets: wrongLocationAssets.map((item) => ({
          assetId: item.asset.id,
          scannedLocation: item.scannedLocation,
        })),
        user,
      });
      toast.success('Audit saved to Firestore.');
    } catch (error) {
      toast.error(error.message || 'Failed to save audit.');
    }
  };

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-4">
          <div className="card">
            <div className="card-header">Audit Setup</div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Select Location / Room</label>
                <select
                  className="form-select"
                  value={targetLocation}
                  onChange={(event) => {
                    setTargetLocation(event.target.value);
                    setFoundIds([]);
                    setWrongLocationAssets([]);
                  }}
                >
                  <option value="">Choose a location</option>
                  {locationOptions.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-muted">
                Scan every asset inside the selected location. The system will automatically flag
                missing and misplaced items.
              </p>
              <button
                type="button"
                className="btn btn-primary w-100"
                onClick={handleSaveAudit}
                disabled={!targetLocation}
              >
                Save Audit Results
              </button>
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-header">Expected Assets ({expectedAssets.length})</div>
            <div className="card-body">
              <ul className="list-disc ps-4">
                {expectedAssets.map((asset) => (
                  <li key={asset.id}>
                    {asset.name} <span className="text-muted">({asset.assetId})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="card mb-3 mb-md-4">
            <div className="card-header">Scan Assets</div>
            <div className="card-body">
              {targetLocation ? (
                <QrScanner onDecoded={handleScan} />
              ) : (
                <p className="text-muted">Select a location to start the audit.</p>
              )}
            </div>
          </div>

          <AuditResults
            found={foundAssets}
            missing={missingAssets}
            wrongLocation={wrongLocationAssets}
          />
        </div>
      </div>
    </div>
  );
};

export default AuditPage;

