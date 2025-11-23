import { useState } from 'react';

import LoadingSpinner from './LoadingSpinner.jsx';
import { useQrScanner } from '../hooks/useQrScanner.js';

const QrScanner = ({ onDecoded }) => {
  const [lastResult, setLastResult] = useState('');
  const { containerId, ready } = useQrScanner({
    onScan: (decodedText) => {
      setLastResult(decodedText);
      onDecoded?.(decodedText);
    },
  });

  return (
    <div>
      <div id={containerId} className="rounded-lg bg-black/5 p-4" />
      {!ready && <LoadingSpinner label="Initializing camera..." />}
      {lastResult && (
        <div className="alert alert-success mt-4">
          <i className="bi bi-qr-code-scan" /> Last scan: <strong>{lastResult}</strong>
        </div>
      )}
    </div>
  );
};

export default QrScanner;

