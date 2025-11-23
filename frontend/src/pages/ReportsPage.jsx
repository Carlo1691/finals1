import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';

import AssetSummaryCards from '../components/AssetSummaryCards.jsx';
import ReportFilters from '../components/ReportFilters.jsx';
import { useAuthContext } from '../hooks/useAuthContext.js';
import { useAssetsListener } from '../hooks/useAssetsListener.js';
import { exportAssetSummaryPdf } from '../utils/reporting.js';

const ReportsPage = () => {
  const { profile } = useAuthContext();
  const { assets } = useAssetsListener({});
  const [filters, setFilters] = useState({
    department: '',
    status: '',
  });

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      if (filters.department && asset.department !== filters.department) {
        return false;
      }
      if (filters.status && asset.status !== filters.status) {
        return false;
      }
      return true;
    });
  }, [assets, filters]);

  const handleExport = () => {
    if (!filteredAssets.length) {
      toast.error('No data available for the selected filters.');
      return;
    }

    exportAssetSummaryPdf({
      assets: filteredAssets,
      filters,
      generatedBy: profile?.displayName || profile?.email,
    });
  };

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3 mb-md-4 gap-2">
        <div>
          <h2 className="mb-0" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)' }}>Reports</h2>
          <small className="text-muted">Real-time generated inventory insights</small>
        </div>
      </div>

      <ReportFilters filters={filters} onChange={setFilters} onGeneratePdf={handleExport} />

      <AssetSummaryCards assets={filteredAssets} />

      <div className="card">
        <div className="card-body p-2 p-md-3">
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Asset</th>
                  <th>Department</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map((asset) => (
                  <tr key={asset.id}>
                    <td>{asset.name}</td>
                    <td>{asset.department}</td>
                    <td>{asset.location}</td>
                    <td>{asset.status}</td>
                    <td>₱{asset.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!filteredAssets.length && (
              <div className="alert alert-info text-center">
                <i className="bi bi-info-circle" /> No assets match the selected filters.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;

