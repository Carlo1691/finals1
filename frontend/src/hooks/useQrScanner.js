import { useEffect, useRef, useState } from 'react';

const createRandomId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2, 10);
};

export const useQrScanner = ({ onScan, fps = 10, qrbox = 250 }) => {
  const [ready, setReady] = useState(false);
  const scannerRef = useRef(null);
  const containerId = useRef(`qr-reader-${createRandomId()}`);

  useEffect(() => {
    let scannerInstance;
    let isCancelled = false;

    const loadScanner = async () => {
      if (typeof window === 'undefined') return;
      const { Html5QrcodeScanner } = await import('html5-qrcode');

      scannerInstance = new Html5QrcodeScanner(containerId.current, {
        fps,
        qrbox,
        rememberLastUsedCamera: true,
        showTorchButtonIfSupported: true,
      });

      scannerRef.current = scannerInstance;
      setReady(true);

      scannerInstance.render(
        (decodedText) => {
          if (isCancelled) return;
          onScan?.(decodedText);
        },
        (errorMessage) => {
          console.warn('QR scan error', errorMessage);
        },
      );
    };

    loadScanner();

    return () => {
      isCancelled = true;
      if (scannerInstance) {
        scannerInstance.clear().catch((error) => {
          console.warn('Failed to clear QR scanner', error);
        });
      }
    };
  }, [onScan, fps, qrbox]);

  return { containerId: containerId.current, ready };
};

