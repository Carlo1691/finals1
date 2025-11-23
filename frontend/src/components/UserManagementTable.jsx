const UserManagementTable = ({ users = [], onRoleChange }) => (
  <div className="card">
    <div className="card-body">
      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.displayName || '—'}</td>
                <td>{user.email}</td>
                <td className="capitalize">{user.role}</td>
                <td>{user.department || '—'}</td>
                <td>{user.mustChangePassword ? 'Pending Password Change' : 'Active'}</td>
                <td>
                  <select
                    className="form-select"
                    value={user.role}
                    onChange={(event) => onRoleChange(user, event.target.value)}
                  >
                    <option value="superAdmin">Super Admin</option>
                    <option value="admin">Admin</option>
                    <option value="staff">Staff</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!users.length && <p className="text-center text-muted">No users found.</p>}
      </div>
    </div>
  </div>
);

export default UserManagementTable;

