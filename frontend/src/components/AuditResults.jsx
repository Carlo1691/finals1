const AuditResults = ({ found = [], missing = [], wrongLocation = [] }) => (
  <div className="row g-3">
    <div className="col-md-4">
      <div className="card">
        <div className="card-header">✔ Found Assets</div>
        <div className="card-body">
          {found.length ? (
            <ul className="list-disc ps-4">
              {found.map((asset) => (
                <li key={asset.id}>
                  <strong>{asset.name}</strong> ({asset.assetId}) - {asset.location}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">No assets scanned yet.</p>
          )}
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card">
        <div className="card-header">❌ Missing Assets</div>
        <div className="card-body">
          {missing.length ? (
            <ul className="list-disc ps-4">
              {missing.map((asset) => (
                <li key={asset.id}>
                  <strong>{asset.name}</strong> ({asset.assetId})
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">All expected assets are accounted for.</p>
          )}
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card">
        <div className="card-header">⚠ Wrong Location</div>
        <div className="card-body">
          {wrongLocation.length ? (
            <ul className="list-disc ps-4">
              {wrongLocation.map((item) => (
                <li key={item.asset.id}>
                  <strong>{item.asset.name}</strong> scanned in {item.scannedLocation} instead of{' '}
                  {item.asset.location}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">No discrepancies detected.</p>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default AuditResults;

