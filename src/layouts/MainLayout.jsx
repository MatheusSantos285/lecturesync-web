import { useCallback, useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { guiaService } from '../services/guiaService';
import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  const [guias, setGuias] = useState([]);
  const [loadingGuias, setLoadingGuias] = useState(true);
  const [guiasError, setGuiasError] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);

  const loadGuias = useCallback(async () => {
    setLoadingGuias(true);
    setGuiasError('');
    try {
      const page = await guiaService.listar({ page: 0, size: 10 });
      setGuias(page.content ?? []);
    } catch (error) {
      setGuiasError(
        error.problemDetail?.detail || error.message || 'Falha ao carregar histórico.',
      );
    } finally {
      setLoadingGuias(false);
    }
  }, []);

  useEffect(() => {
    loadGuias();
  }, [loadGuias]);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-academic-bg dark:bg-slate-950">
      <Topbar onMenuClick={() => setDrawerOpen(true)} online={online} />

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] md:block">
        <Sidebar guias={guias} online={online} />
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-academic-dark/50 dark:bg-slate-950/70"
          />
          <aside className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] shadow-2xl">
            <Sidebar guias={guias} online={online} onClose={() => setDrawerOpen(false)} />
          </aside>
        </div>
      )}

      <div className="md:pl-[260px] print:pl-0">
        <Outlet
          context={{ guias, loadingGuias, guiasError, refreshGuias: loadGuias, online }}
        />
      </div>
    </div>
  );
}
