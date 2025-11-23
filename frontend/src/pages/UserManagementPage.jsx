import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import toast from 'react-hot-toast';

import UserManagementTable from '../components/UserManagementTable.jsx';
import { useAuthContext } from '../hooks/useAuthContext.js';
import { db } from '../firebase/config.js';
import { ROLE_OPTIONS, DEPARTMENTS } from '../utils/constants.js';

const usersCollection = collection(db, 'users');

const UserManagementPage = () => {
  const { createManagedAccount, updateUserRole } = useAuthContext();
  const [users, setUsers] = useState([]);
  const [formState, setFormState] = useState({
    email: '',
    displayName: '',
    department: '',
    role: 'staff',
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(usersCollection, (snapshot) => {
      setUsers(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleCreateAccount = async (event) => {
    event.preventDefault();
    try {
      await createManagedAccount(formState);
      toast.success('Account request submitted.');
      setFormState({
        email: '',
        displayName: '',
        department: '',
        role: 'staff',
      });
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleRoleChange = async (userRecord, nextRole) => {
    try {
      await updateUserRole(userRecord.id, nextRole);
      toast.success('Role updated.');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-4">
          <div className="card">
            <div className="card-header">Create Account</div>
            <div className="card-body">
              <form onSubmit={handleCreateAccount} className="d-flex flex-column gap-3">
                <div>
                  <label className="form-label">Full Name</label>
                  <input
                    className="form-control"
                    value={formState.displayName}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, displayName: event.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={formState.email}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, email: event.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Department</label>
                  <select
                    className="form-select"
                    value={formState.department}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, department: event.target.value }))
                    }
                    required
                  >
                    <option value="">Select Department</option>
                    {DEPARTMENTS.map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">Role</label>
                  <select
                    className="form-select"
                    value={formState.role}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, role: event.target.value }))
                    }
                  >
                    {ROLE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  <i className="bi bi-person-plus" /> Create Account
                </button>
                <p className="text-muted text-sm mb-0">
                  Super Admins can approve the pending requests listed below. Deploy the Firebase
                  Admin Cloud Function to automate role assignment.
                </p>
              </form>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-8">
          <UserManagementTable users={users} onRoleChange={handleRoleChange} />
        </div>
      </div>
    </div>
  );
};

export default UserManagementPage;

