import { useEffect, useState } from 'react';

import LoadingSpinner from '../components/LoadingSpinner.jsx';
import LogsTable from '../components/LogsTable.jsx';
import { listenToLogs } from '../firebase/logs.js';

const LogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToLogs((entries) => {
      setLogs(entries);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3 mb-md-4 gap-2">
        <div>
          <h2 className="mb-0" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)' }}>System Logs</h2>
          <small className="text-muted">Every critical action is tracked in real-time</small>
        </div>
      </div>
      {loading ? <LoadingSpinner label="Loading logs..." /> : <LogsTable logs={logs} />}
    </div>
  );
};

export default LogsPage;

