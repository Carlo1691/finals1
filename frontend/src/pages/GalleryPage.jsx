import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import GalleryGrid from '../components/GalleryGrid.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import SearchFilters from '../components/SearchFilters.jsx';
import { useAssetsListener } from '../hooks/useAssetsListener.js';
import { mapAssetForTable } from '../utils/assetHelpers.js';
import { DEFAULT_LOGO } from '../utils/constants.js';

const GalleryPage = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
  });
  const { assets, loading } = useAssetsListener(filters);
  const filteredAssets = useMemo(() => {
    if (!filters.category) return assets;
    return assets.filter((asset) =>
      asset.type?.toLowerCase().includes(filters.category.toLowerCase()),
    );
  }, [assets, filters.category]);

  const galleryAssets = useMemo(
    () =>
      filteredAssets.map((asset) => ({
        ...asset,
        ...mapAssetForTable(asset),
      })),
    [filteredAssets],
  );

  return (
    <div className="container-fluid px-0">
      {/* Header with Green Background */}
      <div className="bg-campus-green text-white py-2 py-md-3 px-3 px-md-4 mb-3 mb-md-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 gap-md-3">
          <div className="d-flex align-items-center gap-2 gap-md-3">
            <img
              src={DEFAULT_LOGO}
              alt="Colegio de Montalban"
              className="d-none d-sm-block"
              style={{ height: '40px', width: '40px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div>
              <h2 className="mb-0 text-white" style={{ fontSize: 'clamp(1.1rem, 4vw, 1.75rem)', fontWeight: '600' }}>
                Property Gallery
              </h2>
              <small className="text-white d-none d-sm-block" style={{ opacity: 0.9 }}>
                Colegio de Montalban
              </small>
            </div>
          </div>
          <Link to="/" className="btn btn-dark btn-sm w-100 w-md-auto">
            <i className="bi bi-list" /> <span className="d-none d-sm-inline">List View</span>
          </Link>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="card mb-3 mb-md-4 mx-2 mx-md-4">
        <div className="card-body p-3 p-md-4">
          <SearchFilters
            filters={filters}
            onChange={setFilters}
            onSubmit={(event) => event.preventDefault()}
          />
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="px-4">
        {loading ? <LoadingSpinner label="Loading gallery..." /> : <GalleryGrid assets={galleryAssets} />}
      </div>
    </div>
  );
};

export default GalleryPage;
