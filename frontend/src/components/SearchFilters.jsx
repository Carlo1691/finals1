import { PROPERTY_STATUSES, ASSET_TYPES } from '../utils/constants';

const SearchFilters = ({
  filters,
  onChange,
  onSubmit,
  showDepartment = false,
  departments = [],
}) => (
  <form className="row g-3" onSubmit={onSubmit}>
    <div className="col-md-4">
      <label htmlFor="search" className="form-label">
        Search
      </label>
      <input
        type="text"
        id="search"
        className="form-control"
        value={filters.search}
        placeholder="Search by name, code, or location..."
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
      />
    </div>

    <div className="col-md-3">
      <label htmlFor="category" className="form-label">
        Category
      </label>
      <select
        id="category"
        className="form-select"
        value={filters.category}
        onChange={(event) => onChange({ ...filters, category: event.target.value })}
      >
        <option value="">Filter by category...</option>
        {ASSET_TYPES.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </div>

    <div className="col-md-3">
      <label htmlFor="status" className="form-label">
        Status
      </label>
      <select
        id="status"
        className="form-select"
        value={filters.status}
        onChange={(event) => onChange({ ...filters, status: event.target.value })}
      >
        <option value="">All Statuses</option>
        {PROPERTY_STATUSES.map((status) => (
          <option value={status} key={status}>
            {status}
          </option>
        ))}
      </select>
    </div>

    {showDepartment && (
      <div className="col-md-3">
        <label htmlFor="department" className="form-label">
          Department
        </label>
        <select
          id="department"
          className="form-select"
          value={filters.department}
          onChange={(event) => onChange({ ...filters, department: event.target.value })}
        >
          <option value="">All Departments</option>
          {departments.map((department) => (
            <option value={department} key={department}>
              {department}
            </option>
          ))}
        </select>
      </div>
    )}

    <div className="col-md-2 d-flex align-items-end">
      <button type="submit" className="btn btn-primary w-100">
        Filter
      </button>
    </div>
  </form>
);

export default SearchFilters;
