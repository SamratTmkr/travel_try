import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect, ReactNode } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface AdminRouteProps {
  children: ReactNode;
}

const AdminRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user || user.role !== 1) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
