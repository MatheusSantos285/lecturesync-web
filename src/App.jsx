import { Navigate, Route, Routes } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import { useAuth } from './contexts/AuthContext';

function DashboardPlaceholder() {
  const { user, signOut } = useAuth();

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-6 px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-academic-dark">
          LectureSync
        </h1>
        <p className="mt-2 text-slate-600">
          Olá, {user?.nome ?? 'estudante'}! A base da aplicação está pronta.
        </p>
      </div>
      <button
        type="button"
        onClick={signOut}
        className="w-fit rounded-lg bg-academic-primary px-4 py-2 font-semibold text-white transition hover:brightness-110"
      >
        Sair
      </button>
    </main>
  );
}

export default function App() {
  const { signed } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={signed ? <Navigate to="/dashboard" replace /> : <DashboardPlaceholder />}
      />
      <Route element={<PrivateRoute />}>
        <Route path="/dashboard" element={<DashboardPlaceholder />} />
      </Route>
      <Route path="*" element={<Navigate to={signed ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
}
