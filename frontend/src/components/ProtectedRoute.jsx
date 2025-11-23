import { Navigate, Outlet, useLocation } from 'react-router-dom';

import LoadingSpinner from './LoadingSpinner.jsx';
import { useAuthContext } from '../hooks/useAuthContext.js';

const ProtectedRoute = ({ roles }) => {
  const location = useLocation();
  const {
    user,
    loading,
    role,
    mustChangePassword,
  } = useAuthContext();

  if (loading) {
    return <LoadingSpinner label="Checking access..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (mustChangePassword && location.pathname !== '/first-login') {
    return <Navigate to="/first-login" replace />;
  }

  if (roles && !roles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

