import { useState } from 'react';
import { Link } from 'react-router-dom';

import StatusBadge from './StatusBadge.jsx';
import { DEFAULT_LOGO } from '../utils/constants.js';

const GalleryCard = ({ asset, onSelect }) => {
  // Format asset code (e.g., PROP-001)
  const formatAssetCode = (assetId) => {
    if (!assetId) return 'N/A';
    // If assetId already has format like PROP-001, return as is
    if (assetId.includes('-')) return assetId;
    // Otherwise, format it
    const num = assetId.replace(/\D/g, '');
    return `PROP-${num.padStart(3, '0')}`;
  };

  return (
    <div className="col-md-6 col-lg-4 col-xl-3 mb-4">
      <div className="card h-100 gallery-card shadow-sm" onClick={onSelect} role="button" style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
        <div className="gallery-image-container" style={{ position: 'relative', overflow: 'hidden', height: '200px' }}>
          <img
            src={asset.photos?.[0] || asset.imageUrl || DEFAULT_LOGO}
            alt={asset.name}
            className="gallery-image"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.3s',
            }}
            onError={(event) => {
              event.currentTarget.src = 'https://via.placeholder.com/300x200?text=No+Image';
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          />
          <div
            className="gallery-overlay"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              opacity: 0,
              transition: 'opacity 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0';
            }}
          >
            <i className="bi bi-eye-fill mb-2" style={{ fontSize: '2rem' }} />
            <p className="mb-0">Click to view details</p>
          </div>
        </div>
        <div className="card-body">
          <h5 className="card-title mb-2" style={{ fontSize: '1.1rem', fontWeight: '600' }}>
            {asset.name}
          </h5>
          <p className="card-text mb-2" style={{ fontSize: '0.9rem', color: '#6c757d' }}>
            Code: {formatAssetCode(asset.assetId || asset.id)}
          </p>
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <span className="badge bg-primary" style={{ fontSize: '0.75rem' }}>
              Unique ID: #{asset.assetId || asset.id}
            </span>
            <StatusBadge status={asset.status} />
          </div>
        </div>
      </div>
    </div>
  );
};

const GalleryModal = ({ asset, onClose }) => (
  <div
    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm d-flex align-items-center justify-content-center p-4"
    onClick={onClose}
    style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
  >
    <div
      className="card modal-content max-w-4xl w-full"
      onClick={(e) => e.stopPropagation()}
      style={{ maxWidth: '56rem', width: '100%' }}
    >
      <div className="card-header d-flex justify-content-between align-items-center">
        <div>
          <h5 className="mb-0">{asset.name}</h5>
          <span className="badge bg-primary fs-6">#{asset.assetId || asset.id}</span>
        </div>
        <button type="button" className="btn-close" onClick={onClose} aria-label="Close" />
      </div>
      <div className="card-body">
        <div className="text-center mb-3">
          <img
            src={asset.photos?.[0] || asset.imageUrl || DEFAULT_LOGO}
            alt={asset.name}
            className="img-fluid rounded"
            style={{ maxHeight: '400px', objectFit: 'contain' }}
          />
        </div>
        <div className="row">
          <div className="col-md-6 mb-2">
            <strong>Department:</strong> {asset.department}
          </div>
          <div className="col-md-6 mb-2">
            <strong>Location:</strong> {asset.location}
          </div>
          <div className="col-md-6 mb-2">
            <strong>Status:</strong> <StatusBadge status={asset.status} />
          </div>
          <div className="col-md-6 mb-2">
            <strong>Value:</strong> ₱{Number(asset.value || 0).toLocaleString()}
          </div>
          {asset.description && (
            <div className="col-12 mb-2">
              <strong>Description:</strong>
              <p className="mb-0">{asset.description}</p>
            </div>
          )}
        </div>
      </div>
      <div className="card-footer d-flex flex-wrap gap-2 justify-content-end">
        <Link to={`/assets/${asset.id}`} className="btn btn-info">
          <i className="bi bi-eye" /> View Details
        </Link>
        <Link to={`/assets/${asset.id}/edit`} className="btn btn-warning">
          <i className="bi bi-pencil" /> Edit
        </Link>
        <Link to={`/qr/${asset.id}`} className="btn btn-success">
          <i className="bi bi-qr-code" /> QR Code
        </Link>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  </div>
);

const GalleryGrid = ({ assets = [] }) => {
  const [activeAsset, setActiveAsset] = useState(null);

  if (!assets.length) {
    return (
      <div className="alert alert-info text-center">
        <i className="bi bi-info-circle" /> No properties found.{' '}
        <Link to="/assets/new">Create a new property</Link> to get started.
      </div>
    );
  }

  return (
    <>
      <div className="row g-4">
        {assets.map((asset) => (
          <GalleryCard key={asset.id} asset={asset} onSelect={() => setActiveAsset(asset)} />
        ))}
      </div>
      {activeAsset && <GalleryModal asset={activeAsset} onClose={() => setActiveAsset(null)} />}
    </>
  );
};

export default GalleryGrid;
