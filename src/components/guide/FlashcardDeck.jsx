import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers3,
  RotateCw,
  RotateCcw,
} from 'lucide-react';
import FlashcardItem from './FlashcardItem';

export default function FlashcardDeck({ flashcards = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState({});

  const total = flashcards.length;
  const mastered = Object.values(reviewed).filter((status) => status === 'mastered').length;
  const toReview = Object.values(reviewed).filter((status) => status === 'review').length;

  const goNext = useCallback(() => {
    setFlipped(false);
    setCurrentIndex((index) => Math.min(index + 1, total - 1));
  }, [total]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }, []);

  const toggleFlip = useCallback(() => setFlipped((value) => !value), []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest(
          'input, textarea, select, button, [role="button"], [contenteditable="true"]',
        )
      ) {
        return;
      }
      if (event.code === 'Space') {
        event.preventDefault();
        toggleFlip();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, toggleFlip]);

  function mark(status) {
    const card = flashcards[currentIndex];
    if (!card) return;
    setReviewed((current) => ({ ...current, [card.id ?? currentIndex]: status }));
    if (currentIndex < total - 1) goNext();
    else setFlipped(false);
  }

  function restart() {
    setCurrentIndex(0);
    setFlipped(false);
    setReviewed({});
  }

  if (total === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <Layers3 size={32} className="mx-auto mb-3 text-slate-300 dark:text-slate-600" />
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Nenhum flashcard foi gerado para este guia.
        </p>
      </section>
    );
  }

  const card = flashcards[currentIndex];
  const progress = ((currentIndex + 1) / total) * 100;

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-academic-dark dark:text-slate-100">
            Cartão {currentIndex + 1} de {total}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <CheckCircle2 size={14} />
              {mastered} dominados
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              <RotateCcw size={14} />
              {toReview} para revisar
            </span>
          </div>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-academic-primary transition-all duration-300 dark:bg-indigo-600"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
          Atalhos: [Espaço] virar · [←] anterior · [→] próximo
        </p>
      </div>

      <FlashcardItem
        card={card}
        flipped={flipped}
        onFlip={toggleFlip}
        index={currentIndex}
        total={total}
      />

      <div className="no-print flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-academic-primary hover:text-academic-primary disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <ArrowLeft size={16} />
          Anterior
        </button>
        <button
          type="button"
          onClick={toggleFlip}
          className="flex items-center gap-2 rounded-xl border border-academic-primary px-4 py-2.5 text-sm font-semibold text-academic-primary transition hover:bg-indigo-50 dark:border-indigo-500 dark:text-indigo-400 dark:hover:bg-indigo-950/40"
        >
          <RotateCw size={16} />
          Virar
        </button>
        <button
          type="button"
          onClick={() => mark('review')}
          className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <RotateCcw size={16} />
          Revisar Depois
        </button>
        <button
          type="button"
          onClick={() => mark('mastered')}
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <CheckCircle2 size={16} />
          Dominei
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={currentIndex === total - 1}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-academic-primary hover:text-academic-primary disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          Próximo
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="no-print text-center">
        <button
          type="button"
          onClick={restart}
          className="text-xs font-semibold text-slate-400 hover:text-academic-primary dark:text-slate-500 dark:hover:text-indigo-400"
        >
          Reiniciar sessão de estudo
        </button>
      </div>
    </section>
  );
}
