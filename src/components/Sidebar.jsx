import {
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Plus,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });
}

export default function Sidebar({ guias = [], onClose, online }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function handleNewGuide() {
    navigate('/dashboard');
    onClose?.();
    requestAnimationFrame(() => {
      document.getElementById('upload-area')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function handleLogout() {
    signOut();
    navigate('/login', { replace: true });
  }

  return (
    <div className="no-print flex h-full flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center justify-between px-5 py-5">
        <NavLink to="/dashboard" onClick={onClose} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-academic-primary text-white">
            <GraduationCap size={20} />
          </span>
          <span className="text-lg font-bold tracking-tight text-academic-dark">
            LectureSync
          </span>
        </NavLink>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 md:hidden"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <div className="px-4">
        <button
          type="button"
          onClick={handleNewGuide}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-academic-primary px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <Plus size={18} />
          Novo Guia
        </button>
      </div>

      <nav className="mt-6 px-3">
        <NavLink
          to="/dashboard"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-indigo-50 text-academic-primary'
                : 'text-slate-600 hover:bg-slate-50'
            }`
          }
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>
      </nav>

      <div className="mt-6 flex min-h-0 flex-1 flex-col px-3">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Histórico
        </p>
        <div className="min-h-0 flex-1 space-y-1 overflow-y-auto pb-4">
          {guias.length === 0 && (
            <p className="px-3 py-2 text-xs leading-relaxed text-slate-400">
              Seus guias gerados aparecerão aqui.
            </p>
          )}
          {guias.map((guia) => (
            <NavLink
              key={guia.id}
              to={`/guides/${guia.id}`}
              onClick={onClose}
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2.5 transition ${
                  isActive ? 'bg-indigo-50' : 'hover:bg-slate-50'
                }`
              }
            >
              <p className="truncate text-sm font-medium text-slate-700">
                {guia.tituloAula}
              </p>
              <p className="mt-0.5 truncate text-xs text-slate-400">
                {guia.disciplina || 'Geral'} · {formatDate(guia.geradoEm)}
              </p>
            </NavLink>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-200 p-4">
        <div className="mb-3 flex items-center gap-2 text-xs text-slate-500">
          {online ? <Wifi size={14} className="text-emerald-500" /> : <WifiOff size={14} className="text-amber-500" />}
          <span>{online ? 'Online' : 'Offline'}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-academic-primary">
            {user?.nome?.[0]?.toUpperCase() || '?'}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-academic-dark">
              {user?.nome || 'Estudante'}
            </p>
            <p className="truncate text-xs text-slate-400">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Sair"
            title="Sair"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-red-600"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
