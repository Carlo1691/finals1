import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

import AssetTable from '../components/AssetTable.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import SearchFilters from '../components/SearchFilters.jsx';
import { useAssetsListener } from '../hooks/useAssetsListener.js';
import { useAuthContext } from '../hooks/useAuthContext.js';
import { deleteAsset } from '../firebase/assets.js';
import { mapAssetForTable } from '../utils/assetHelpers.js';
import { DEFAULT_LOGO } from '../utils/constants.js';

const COLORS = ['#007bff', '#28a745', '#ffc107', '#dc3545', '#6c757d', '#343a40'];

const DashboardPage = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
  });
  const { assets, loading } = useAssetsListener(filters);
  const { user } = useAuthContext();

  const filteredAssets = useMemo(() => {
    if (!filters.category) return assets;
    return assets.filter((asset) =>
      asset.type?.toLowerCase().includes(filters.category.toLowerCase()),
    );
  }, [assets, filters.category]);

  const tableAssets = useMemo(
    () => filteredAssets.map((asset) => mapAssetForTable(asset)),
    [filteredAssets],
  );

  // KPI Data
  const totalAssets = filteredAssets.length;
  const inUse = filteredAssets.filter((a) => a.status === 'InUse').length;
  const underMaintenance = filteredAssets.filter((a) => a.status === 'UnderMaintenance').length;
  const lost = filteredAssets.filter((a) => a.status === 'Lost').length;
  const available = filteredAssets.filter((a) => a.status === 'Available').length;

  // Chart Data - Category Distribution
  const categoryData = useMemo(() => {
    const categoryCount = {};
    filteredAssets.forEach((asset) => {
      const category = asset.type || 'Uncategorized';
      categoryCount[category] = (categoryCount[category] || 0) + 1;
    });

    return Object.entries(categoryCount).map(([name, value]) => ({
      name,
      value,
      percentage: ((value / totalAssets) * 100).toFixed(0),
    }));
  }, [filteredAssets, totalAssets]);

  // Chart Data - Location Distribution
  const locationData = useMemo(() => {
    const locationCount = {};
    filteredAssets.forEach((asset) => {
      const location = asset.location || 'Unassigned';
      locationCount[location] = (locationCount[location] || 0) + 1;
    });

    return Object.entries(locationCount)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  }, [filteredAssets]);

  const handleDelete = async (asset) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${asset.name}?`,
    );
    if (!confirmed) return;

    try {
      await deleteAsset({ assetId: asset.id, user });
      toast.success('Asset deleted successfully');
    } catch (error) {
      toast.error(error.message || 'Failed to delete asset');
    }
  };

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3 gap-2">
        <div className="d-flex align-items-center gap-2">
          <img
            src={DEFAULT_LOGO}
            alt="Colegio de Montalban"
            className="d-none d-md-block"
            style={{ height: '40px', width: 'auto' }}
          />
          <div>
            <h3 className="mb-0" style={{ fontSize: 'clamp(1rem, 4vw, 1.25rem)' }}>Property Inventory Management</h3>
            <small className="text-muted" style={{ fontSize: '0.75rem' }}>Colegio de Montalban</small>
          </div>
        </div>
        <div className="d-flex flex-wrap gap-2 w-100 w-md-auto">
          <Link to="/gallery" className="btn btn-info btn-sm flex-fill flex-md-grow-0">
            <i className="bi bi-images" /> <span className="d-none d-sm-inline">View Gallery</span>
          </Link>
          <Link to="/assets/new" className="btn btn-primary btn-sm flex-fill flex-md-grow-0">
            <i className="bi bi-plus-circle" /> <span className="d-none d-sm-inline">Add New Property</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Row */}
      {!loading && (
        <div className="row g-2 g-md-3 mb-3 mb-md-4">
          <div className="col-6 col-md-4 col-lg-2 col-xl">
            <div className="card h-100 mb-0 shadow-sm">
              <div className="card-body p-3 position-relative">
                <div className="position-absolute top-0 end-0 p-2">
                  <i className="bi bi-boxes text-muted" style={{ fontSize: '1.5rem', opacity: 0.7 }}></i>
                </div>
                <div className="mb-1">
                  <div className="h3 mb-0 fw-bold" style={{ fontSize: 'clamp(1.25rem, 4vw, 2rem)' }}>{totalAssets}</div>
                  <div className="text-muted small fw-semibold d-none d-sm-block">Total Assets</div>
                  <div className="text-muted d-none d-md-block" style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                    Across all departments
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2 col-xl">
            <div className="card h-100 mb-0 shadow-sm">
              <div className="card-body p-3 position-relative">
                <div className="position-absolute top-0 end-0 p-2">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '1.5rem' }}></i>
                </div>
                <div className="mb-1">
                  <div className="h3 mb-0 fw-bold" style={{ fontSize: '2rem' }}>{inUse}</div>
                  <div className="text-muted small fw-semibold">In Use</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                    Currently assigned
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2 col-xl">
            <div className="card h-100 mb-0 shadow-sm">
              <div className="card-body p-3 position-relative">
                <div className="position-absolute top-0 end-0 p-2">
                  <i className="bi bi-exclamation-triangle-fill text-warning" style={{ fontSize: '1.5rem' }}></i>
                </div>
                <div className="mb-1">
                  <div className="h3 mb-0 fw-bold" style={{ fontSize: '2rem' }}>{underMaintenance}</div>
                  <div className="text-muted small fw-semibold">Under Maintenance</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                    Needs attention
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2 col-xl">
            <div className="card h-100 mb-0 shadow-sm">
              <div className="card-body p-3 position-relative">
                <div className="position-absolute top-0 end-0 p-2">
                  <i className="bi bi-exclamation-circle-fill text-danger" style={{ fontSize: '1.5rem' }}></i>
                </div>
                <div className="mb-1">
                  <div className="h3 mb-0 fw-bold" style={{ fontSize: '2rem' }}>{lost}</div>
                  <div className="text-muted small fw-semibold">Lost Assets</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                    Requires investigation
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2 col-xl">
            <div className="card h-100 mb-0 shadow-sm">
              <div className="card-body p-3 position-relative">
                <div className="position-absolute top-0 end-0 p-2">
                  <i className="bi bi-graph-up text-primary" style={{ fontSize: '1.5rem' }}></i>
                </div>
                <div className="mb-1">
                  <div className="h3 mb-0 fw-bold" style={{ fontSize: '2rem' }}>{available}</div>
                  <div className="text-muted small fw-semibold">Available</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                    Ready for use
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      {!loading && filteredAssets.length > 0 && (
        <div className="row g-2 g-md-3 mb-3 mb-md-4">
          {/* Asset Distribution by Category - Pie Chart */}
          <div className="col-12 col-lg-6">
            <div className="card mb-0 h-100 shadow-sm">
              <div className="card-body p-4">
                <h5 className="mb-1 fw-bold">Asset Distribution by Category</h5>
                <p className="text-muted small mb-3" style={{ fontSize: '0.875rem' }}>
                  Breakdown of assets across categories
                </p>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name}: ${percentage}%`}
                      outerRadius={110}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconType="square"
                      wrapperStyle={{ fontSize: '0.875rem' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Asset Distribution by Location - Bar Chart */}
          <div className="col-12 col-lg-6">
            <div className="card mb-0 h-100 shadow-sm">
              <div className="card-body p-4">
                <h5 className="mb-1 fw-bold">Asset Distribution by Location</h5>
                <p className="text-muted small mb-3" style={{ fontSize: '0.875rem' }}>
                  Assets across different locations
                </p>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={locationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis
                      dataKey="name"
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      interval={0}
                      fontSize={12}
                      tick={{ fill: '#666' }}
                    />
                    <YAxis tick={{ fill: '#666' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e0e0e0',
                        borderRadius: '4px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '0.875rem' }} />
                    <Bar dataKey="count" fill="#007bff" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search and Table Section */}
      <div className="card mb-2">
        <div className="card-body p-2 p-md-3">
          <SearchFilters
            filters={filters}
            onChange={setFilters}
            onSubmit={(event) => event.preventDefault()}
          />
        </div>
      </div>

      <div className="card mb-0">
        <div className="card-body p-2 p-md-3">
          {loading ? (
            <LoadingSpinner label="Loading assets..." />
          ) : (
            <AssetTable assets={tableAssets} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
