import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatCurrency } from '../utils/assetHelpers.js';

const COLORS = ['#28a745', '#dc3545', '#ffc107'];

const AssetSummaryCards = ({ assets = [] }) => {
  const totalValue = assets.reduce((sum, asset) => sum + (Number(asset.value) || 0), 0);
  const damaged = assets.filter((asset) => asset.status === 'Damaged').length;
  const missing = assets.filter((asset) => asset.status === 'Lost').length;
  const totalAssets = assets.length;

  // Data for Total Assets pie chart (showing breakdown by status)
  const statusData = useMemo(() => {
    const statusCount = {};
    assets.forEach((asset) => {
      const status = asset.status || 'Unknown';
      statusCount[status] = (statusCount[status] || 0) + 1;
    });
    return Object.entries(statusCount).map(([name, value]) => ({ name, value }));
  }, [assets]);

  // Data for Total Value pie chart (showing value distribution)
  const valueData = useMemo(() => {
    if (totalValue === 0) return [{ name: 'No Value', value: 1 }];
    const highValue = assets.filter((a) => (Number(a.value) || 0) > totalValue * 0.1).length;
    const mediumValue = assets.filter(
      (a) => (Number(a.value) || 0) > totalValue * 0.05 && (Number(a.value) || 0) <= totalValue * 0.1,
    ).length;
    const lowValue = assets.length - highValue - mediumValue;
    return [
      { name: 'High Value', value: highValue },
      { name: 'Medium Value', value: mediumValue },
      { name: 'Low Value', value: lowValue },
    ].filter((item) => item.value > 0);
  }, [assets, totalValue]);

  // Data for Damaged/Missing chart
  const issueData = useMemo(() => {
    const healthy = totalAssets - damaged - missing;
    return [
      { name: 'Healthy', value: healthy },
      { name: 'Damaged', value: damaged },
      { name: 'Missing', value: missing },
    ].filter((item) => item.value > 0);
  }, [totalAssets, damaged, missing]);

  return (
    <div className="row g-3 mb-4">
      {/* Total Assets Card with Pie Chart */}
      <div className="col-12 col-md-4">
        <div className="card h-100">
          <div className="card-body">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="rounded-full p-3 text-white bg-campus-green">
                <i className="bi bi-boxes text-2xl" />
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-0">Total Assets</p>
                <p className="text-2xl font-semibold mb-0">{totalAssets}</p>
              </div>
            </div>
            {totalAssets > 0 ? (
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={50}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-muted py-4">No assets</div>
            )}
          </div>
        </div>
      </div>

      {/* Total Value Card with Pie Chart */}
      <div className="col-12 col-md-4">
        <div className="card h-100">
          <div className="card-body">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="rounded-full p-3 text-white bg-sky-500">
                <i className="bi bi-cash-stack text-2xl" />
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-0">Total Value</p>
                <p className="text-2xl font-semibold mb-0">{formatCurrency(totalValue)}</p>
              </div>
            </div>
            {totalValue > 0 ? (
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie
                    data={valueData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={50}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {valueData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-muted py-4">No value</div>
            )}
          </div>
        </div>
      </div>

      {/* Damaged / Missing Card with Pie Chart */}
      <div className="col-12 col-md-4">
        <div className="card h-100">
          <div className="card-body">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="rounded-full p-3 text-white bg-amber-500">
                <i className="bi bi-exclamation-triangle text-2xl" />
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-0">Damaged / Missing</p>
                <p className="text-2xl font-semibold mb-0">
                  {damaged} / {missing}
                </p>
              </div>
            </div>
            {totalAssets > 0 ? (
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie
                    data={issueData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={50}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {issueData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.name === 'Healthy'
                            ? '#28a745'
                            : entry.name === 'Damaged'
                              ? '#dc3545'
                              : '#ffc107'
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-muted py-4">No issues</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetSummaryCards;
