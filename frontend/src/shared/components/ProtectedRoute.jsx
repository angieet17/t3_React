import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { getSession } from '../services/session';

const ProtectedRoute = ({ allowedRole }) => {
  const location = useLocation();
  const user = getSession();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/user'} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
