import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import QRCode from 'react-qr-code';

import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { getAssetById } from '../firebase/assets.js';

const QrCodePage = () => {
  const { id } = useParams();
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAsset = async () => {
      const record = await getAssetById(id);
      setAsset(record);
      setLoading(false);
    };
    loadAsset();
  }, [id]);

  const handlePrint = () => {
    if (!asset) return;

    const qrValue = asset.qrCodePayload || `asset:${asset.id}`;
    
    // Get the SVG element from the QR code
    const qrContainer = document.getElementById('qr-code-container');
    if (!qrContainer) return;

    const svgElement = qrContainer.querySelector('svg');
    if (!svgElement) return;

    // Clone the SVG and ensure it fills exactly 1 inch by 1 inch
    const clonedSvg = svgElement.cloneNode(true);
    clonedSvg.setAttribute('viewBox', '0 0 256 256');
    clonedSvg.setAttribute('preserveAspectRatio', 'none');
    // Remove any existing width/height attributes
    clonedSvg.removeAttribute('width');
    clonedSvg.removeAttribute('height');

    // Create print window with exact 1 inch by 1 inch dimensions
    const printWindow = window.open('', '_blank');
    
    // Calculate 96 pixels = 1 inch at 96 DPI
    const oneInchInPixels = 96;
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>QR Code - ${asset.name}</title>
          <meta charset="UTF-8">
          <style>
            @page {
              size: ${oneInchInPixels}px ${oneInchInPixels}px;
              margin: 0;
            }
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            html {
              width: ${oneInchInPixels}px;
              height: ${oneInchInPixels}px;
              margin: 0;
              padding: 0;
            }
            body {
              width: ${oneInchInPixels}px;
              height: ${oneInchInPixels}px;
              margin: 0;
              padding: 0;
              overflow: hidden;
              background: white;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .qr-wrapper {
              width: ${oneInchInPixels}px;
              height: ${oneInchInPixels}px;
              margin: 0;
              padding: 0;
              display: flex;
              align-items: center;
              justify-content: center;
              background: white;
            }
            svg {
              width: ${oneInchInPixels}px !important;
              height: ${oneInchInPixels}px !important;
              margin: 0 !important;
              padding: 0 !important;
              display: block !important;
            }
            @media print {
              @page {
                size: ${oneInchInPixels}px ${oneInchInPixels}px;
                margin: 0;
              }
              html, body {
                width: ${oneInchInPixels}px;
                height: ${oneInchInPixels}px;
                margin: 0;
                padding: 0;
              }
              .qr-wrapper {
                width: ${oneInchInPixels}px;
                height: ${oneInchInPixels}px;
                margin: 0;
                padding: 0;
              }
              svg {
                width: ${oneInchInPixels}px !important;
                height: ${oneInchInPixels}px !important;
                margin: 0 !important;
                padding: 0 !important;
              }
            }
          </style>
        </head>
        <body>
          <div class="qr-wrapper">
            ${clonedSvg.outerHTML}
          </div>
        </body>
      </html>
    `);
    
    printWindow.document.close();
    
    // Wait for content to load, then print
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
      // Close window after printing
      setTimeout(() => {
        printWindow.close();
      }, 2000);
    }, 500);
  };

  if (loading || !asset) {
    return <LoadingSpinner label="Loading asset..." />;
  }

  const qrValue = asset.qrCodePayload || `asset:${asset.id}`;

  return (
    <div className="container-fluid px-2 px-md-3 text-center py-4 py-md-10">
      <div className="card mx-auto" style={{ maxWidth: '42rem' }}>
        <div className="card-body p-3 p-md-4">
          <h2 style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)' }}>{asset.name}</h2>
          <p className="text-muted">Asset ID: {asset.assetId || asset.id}</p>
          <div className="d-flex justify-content-center py-3 py-md-6">
            <div
              id="qr-code-container"
              style={{
                background: 'white',
                padding: '16px',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              }}
            >
              <QRCode
                value={qrValue}
                size={256}
                style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
              />
            </div>
          </div>
          <div className="d-flex gap-2 justify-content-center">
            <button
              type="button"
              onClick={handlePrint}
              className="btn btn-primary hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <i className="bi bi-printer"></i> Print QR Code (1" x 1")
            </button>
          </div>
          <p className="text-muted mt-3">
            Scan this QR code using the mobile web scanner to update the asset location and status.
          </p>
        </div>
      </div>
    </div>
  );
};

export default QrCodePage;
