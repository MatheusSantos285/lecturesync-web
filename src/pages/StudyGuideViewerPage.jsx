import { useEffect, useState } from 'react';
import { AlertCircle, BookOpen, Layers3, Loader2, WifiOff } from 'lucide-react';
import { useParams } from 'react-router-dom';
import FlashcardDeck from '../components/guide/FlashcardDeck';
import GuideHeader from '../components/guide/GuideHeader';
import SummaryView from '../components/guide/SummaryView';
import TopicsAccordion from '../components/guide/TopicsAccordion';
import { guiaService } from '../services/guiaService';
import { getGuideFromCache, saveGuideToCache } from '../utils/guideCache';

const TABS = [
  { key: 'resumo', label: 'Resumo Executivo', icon: BookOpen },
  { key: 'topicos', label: 'Tópicos', icon: Layers3 },
  { key: 'flashcards', label: 'Flashcards', icon: Layers3 },
];

export default function StudyGuideViewerPage() {
  const { id } = useParams();
  const [guia, setGuia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [usingCache, setUsingCache] = useState(false);
  const [activeTab, setActiveTab] = useState('resumo');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setUsingCache(false);

    guiaService
      .buscarPorId(id)
      .then((data) => {
        if (!active) return;
        setGuia(data);
        saveGuideToCache(data);
      })
      .catch((err) => {
        if (!active) return;
        const cached = getGuideFromCache(id);
        if (cached) {
          setGuia(cached);
          setUsingCache(true);
        } else {
          setError(
            err.problemDetail?.detail || err.message || 'Falha ao carregar o guia.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="mx-auto flex w-full max-w-4xl items-center justify-center px-4 py-20">
        <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Loader2 size={18} className="animate-spin" />
          Carregando guia de estudo...
        </span>
      </main>
    );
  }

  if (!guia) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{error || 'Não foi possível carregar este guia.'}</span>
        </div>
      </main>
    );
  }

  const topicsCount = guia.topicosPrincipais?.length ?? 0;
  const cardsCount = guia.flashcards?.length ?? 0;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <GuideHeader guia={guia} />

      {usingCache && (
        <div className="no-print mb-6 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300">
          <WifiOff size={18} className="mt-0.5 shrink-0" />
          <span>
            Você está lendo uma versão salva neste dispositivo. Alguns dados podem estar
            desatualizados.
          </span>
        </div>
      )}

      <div className="no-print mb-6 flex flex-wrap gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
        {TABS.map((tab) => {
          const count =
            tab.key === 'topicos'
              ? topicsCount
              : tab.key === 'flashcards'
                ? cardsCount
                : null;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                active
                  ? 'bg-white text-academic-primary shadow-sm dark:bg-slate-800 dark:text-indigo-400'
                  : 'text-slate-500 hover:text-academic-dark dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <tab.icon size={16} />
              <span className="truncate">{tab.label}</span>
              {count != null && (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    active
                      ? 'bg-indigo-50 text-academic-primary dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'bg-white text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeTab === 'resumo' && <SummaryView guia={guia} />}
      {activeTab === 'topicos' && <TopicsAccordion topicos={guia.topicosPrincipais || []} />}
      {activeTab === 'flashcards' && <FlashcardDeck flashcards={guia.flashcards || []} />}

      <p className="no-print mt-8 text-xs text-slate-400 dark:text-slate-500">
        Este guia fica disponível offline neste dispositivo por ser um dos 5 últimos abertos.
      </p>
    </main>
  );
}
