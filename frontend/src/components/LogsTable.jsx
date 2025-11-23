import { formatDateTime } from '../utils/assetHelpers.js';

const LogsTable = ({ logs = [] }) => (
  <div className="card">
    <div className="card-body">
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Action</th>
              <th>Asset</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>{formatDateTime(log.timestamp)}</td>
                <td>{log.userEmail || log.userId}</td>
                <td>{log.action}</td>
                <td>{log.assetId || '—'}</td>
                <td>
                  <pre className="text-xs text-slate-500 whitespace-pre-wrap">
                    {JSON.stringify(log.metadata || {}, null, 2)}
                  </pre>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!logs.length && (
          <div className="alert alert-info text-center">
            No logs captured yet. All actions will appear here in real time.
          </div>
        )}
      </div>
    </div>
  </div>
);

export default LogsTable;

