import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function PrivateRoute() {
  const { signed, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-academic-bg dark:bg-slate-950">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Carregando sessão...
        </span>
      </div>
    );
  }

  if (!signed) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
