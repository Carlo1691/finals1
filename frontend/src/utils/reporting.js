import { jsPDF } from 'jspdf';
import dayjs from 'dayjs';

import { formatCurrency } from './assetHelpers';

export const buildDepartmentSummary = (assets = []) => {
  const summary = {};

  assets.forEach((asset) => {
    if (!summary[asset.department]) {
      summary[asset.department] = {
        totalAssets: 0,
        totalValue: 0,
        damaged: 0,
        missing: 0,
        underMaintenance: 0,
      };
    }

    summary[asset.department].totalAssets += 1;
    summary[asset.department].totalValue += Number(asset.value) || 0;

    if (asset.status === 'Damaged') summary[asset.department].damaged += 1;
    if (asset.status === 'Lost') summary[asset.department].missing += 1;
    if (asset.status === 'UnderMaintenance') {
      summary[asset.department].underMaintenance += 1;
    }
  });

  return summary;
};

export const exportAssetSummaryPdf = ({
  assets = [],
  filters = {},
  generatedBy,
}) => {
  const doc = new jsPDF('portrait', 'pt', 'a4');
  const marginLeft = 40;
  const lineHeight = 20;
  let y = 60;

  doc.setFontSize(18);
  doc.text('Property Inventory Report', marginLeft, y);
  y += lineHeight;

  doc.setFontSize(12);
  doc.text(
    `Generated: ${dayjs().format('MMMM DD, YYYY HH:mm')} by ${generatedBy || 'System'}`,
    marginLeft,
    y,
  );
  y += lineHeight;

  if (filters?.department) {
    doc.text(`Department: ${filters.department}`, marginLeft, y);
    y += lineHeight;
  }

  if (filters?.status) {
    doc.text(`Status Filter: ${filters.status}`, marginLeft, y);
    y += lineHeight;
  }

  const summary = buildDepartmentSummary(assets);
  y += 10;

  Object.entries(summary).forEach(([department, stats]) => {
    doc.setFontSize(14);
    doc.text(`Department: ${department}`, marginLeft, y);
    y += lineHeight;

    doc.setFontSize(12);
    doc.text(
      `Total Assets: ${stats.totalAssets} | Total Value: ${formatCurrency(stats.totalValue)}`,
      marginLeft + 10,
      y,
    );
    y += lineHeight;

    doc.text(
      `Damaged: ${stats.damaged} | Missing: ${stats.missing} | Under Maintenance: ${stats.underMaintenance}`,
      marginLeft + 10,
      y,
    );
    y += lineHeight;
  });

  if (!Object.keys(summary).length) {
    doc.text('No data found for the selected filters.', marginLeft, y);
  }

  doc.save(
    `property-inventory-${dayjs().format('YYYYMMDD-HHmmss')}.pdf`,
  );
};

