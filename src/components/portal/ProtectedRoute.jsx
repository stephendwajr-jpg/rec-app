import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/portal/login" replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'admin' ? '/portal/admin' : '/portal/dashboard'} replace />;
  }
  return children;
}
