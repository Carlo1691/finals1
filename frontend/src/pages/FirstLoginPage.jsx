import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { useAuthContext } from '../hooks/useAuthContext.js';

const FirstLoginPage = () => {
  const navigate = useNavigate();
  const { completeFirstTimePasswordChange } = useAuthContext();
  const [passwords, setPasswords] = useState({
    password: '',
    confirmPassword: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (passwords.password !== passwords.confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await completeFirstTimePasswordChange(passwords.password);
      toast.success('Password updated. Welcome!');
      navigate('/', { replace: true });
    } catch (error) {
      toast.error(error.message || 'Failed to update password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit}>
      <div className="alert alert-warning">
        <i className="bi bi-exclamation-triangle" /> First-time login detected. Please update your
        password to continue.
      </div>
      <div>
        <label className="form-label">New Password</label>
        <input
          type="password"
          className="form-control"
          value={passwords.password}
          onChange={(event) =>
            setPasswords((prev) => ({ ...prev, password: event.target.value }))
          }
          required
        />
      </div>
      <div>
        <label className="form-label">Confirm Password</label>
        <input
          type="password"
          className="form-control"
          value={passwords.confirmPassword}
          onChange={(event) =>
            setPasswords((prev) => ({ ...prev, confirmPassword: event.target.value }))
          }
          required
        />
      </div>
      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Updating...' : 'Update Password'}
      </button>
    </form>
  );
};

export default FirstLoginPage;

