import { Navigate, Route, Routes } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import { useAuth } from './contexts/AuthContext';
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import StudyGuideViewerPage from './pages/StudyGuideViewerPage';

export default function App() {
  const { signed } = useAuth();

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={signed ? <Navigate to="/dashboard" replace /> : <AuthPage />}
        />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/guides/:id" element={<StudyGuideViewerPage />} />
        </Route>
      </Route>

      <Route
        path="*"
        element={<Navigate to={signed ? '/dashboard' : '/login'} replace />}
      />
    </Routes>
  );
}
