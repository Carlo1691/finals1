import { PROPERTY_STATUSES, DEPARTMENTS } from '../utils/constants.js';

const ReportFilters = ({ filters, onChange, onGeneratePdf }) => (
  <div className="card mb-4">
    <div className="card-body">
      <form className="row g-3" onSubmit={(event) => {
        event.preventDefault();
        onGeneratePdf();
      }}>
        <div className="col-md-4">
          <label className="form-label">Department</label>
          <select
            className="form-select"
            value={filters.department}
            onChange={(event) => onChange({ ...filters, department: event.target.value })}
          >
            <option value="">All Departments</option>
            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label">Status</label>
          <select
            className="form-select"
            value={filters.status}
            onChange={(event) => onChange({ ...filters, status: event.target.value })}
          >
            <option value="">All Statuses</option>
            {PROPERTY_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-4 d-flex align-items-end">
          <button type="submit" className="btn btn-primary w-100">
            <i className="bi bi-file-pdf" /> Export to PDF
          </button>
        </div>
      </form>
    </div>
  </div>
);

export default ReportFilters;

