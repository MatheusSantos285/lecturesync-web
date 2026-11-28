import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  FileText,
  Layers,
  RefreshCw,
  Search,
} from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
import { guiaService } from '../services/guiaService';

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function RecentGuidesGrid() {
  const { guias, loadingGuias, guiasError, refreshGuias } = useOutletContext();
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState(guias);
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    setFiltered(guias);
  }, [guias]);

  useEffect(() => {
    const term = search.trim();
    if (!term) {
      setSearchError('');
      setFiltered(guias);
      return undefined;
    }
    const timer = setTimeout(async () => {
      try {
        const page = await guiaService.listar({ page: 0, size: 10, disciplina: term });
        setFiltered(page.content ?? []);
        setSearchError('');
      } catch (error) {
        setSearchError(error.problemDetail?.detail || error.message || 'Falha na busca.');
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [search, guias]);

  const error = guiasError || searchError;

  return (
    <section className="mt-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-academic-dark dark:text-slate-100">
            Guias recentes
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Continue de onde parou ou inicie um novo estudo.
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Filtrar por disciplina"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-academic-dark outline-none transition placeholder:text-slate-400 focus:border-academic-primary focus:ring-2 focus:ring-academic-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-500 dark:focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
          <span className="flex items-center gap-2">
            <AlertCircle size={18} />
            {error}
          </span>
          <button
            type="button"
            onClick={refreshGuias}
            className="flex items-center gap-1.5 font-semibold underline"
          >
            <RefreshCw size={15} />
            Tentar novamente
          </button>
        </div>
      )}

      {loadingGuias ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-4 w-1/3 rounded bg-slate-100 dark:bg-slate-800" />
              <div className="mt-4 h-5 w-4/5 rounded bg-slate-100 dark:bg-slate-800" />
              <div className="mt-3 h-3 w-full rounded bg-slate-100 dark:bg-slate-800" />
              <div className="mt-2 h-3 w-2/3 rounded bg-slate-100 dark:bg-slate-800" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <BookOpen size={30} className="mx-auto mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            {search ? 'Nenhum guia encontrado para esta disciplina.' : 'Nenhum guia ainda.'}
          </p>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            Envie uma transcrição acima para gerar seu primeiro guia.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((guia) => (
            <Link
              key={guia.id}
              to={`/guides/${guia.id}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900 dark:hover:shadow-lg"
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-academic-primary dark:text-indigo-400">
                  <FileText size={14} />
                  {guia.disciplina || 'Geral'}
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  {formatDate(guia.geradoEm)}
                </span>
              </div>
              <h3 className="line-clamp-2 text-base font-bold leading-snug text-academic-dark group-hover:text-academic-primary dark:text-slate-100 dark:group-hover:text-indigo-400">
                {guia.tituloAula}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                {guia.resumoCurto}
              </p>
              <div className="mt-auto flex items-center gap-2 pt-5">
                <span className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-academic-primary dark:bg-indigo-950/60 dark:text-indigo-300">
                  <Layers size={13} />
                  {guia.totalFlashcards ?? 0} flashcards
                </span>
                {guia.totalQuestoesQuiz > 0 && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {guia.totalQuestoesQuiz} questões
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
