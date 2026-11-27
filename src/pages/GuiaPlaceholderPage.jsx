import { useEffect, useState } from 'react';
import { ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import { guiaService } from '../services/guiaService';

export default function GuiaPlaceholderPage() {
  const { id } = useParams();
  const [guia, setGuia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    guiaService
      .buscarPorId(id)
      .then((data) => {
        if (active) setGuia(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.problemDetail?.detail || err.message || 'Falha ao carregar o guia.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <Link
        to="/dashboard"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-academic-primary"
      >
        <ArrowLeft size={16} />
        Dashboard
      </Link>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Loader2 size={18} className="animate-spin" />
          Carregando guia...
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {guia && (
        <article className="space-y-6">
          <header>
            <p className="text-sm font-semibold text-academic-primary">
              {guia.disciplina || 'Geral'}
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-academic-dark">
              {guia.tituloAula}
            </h1>
          </header>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-lg font-bold text-academic-dark">Resumo executivo</h2>
            <div className="prose prose-slate max-w-none text-sm leading-relaxed">
              <ReactMarkdown>{guia.resumoExecutivo || ''}</ReactMarkdown>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-2xl font-bold text-academic-primary">
                {guia.topicosPrincipais?.length ?? 0}
              </p>
              <p className="text-sm text-slate-500">Tópicos principais</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-2xl font-bold text-academic-primary">
                {guia.flashcards?.length ?? 0}
              </p>
              <p className="text-sm text-slate-500">Flashcards</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-2xl font-bold text-academic-primary">
                {guia.actionItems?.length ?? 0}
              </p>
              <p className="text-sm text-slate-500">Tarefas e avisos</p>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            O visualizador completo (abas e deck de flashcards) será implementado na próxima etapa.
          </p>
        </article>
      )}
    </main>
  );
}
