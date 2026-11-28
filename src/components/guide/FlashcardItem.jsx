import { useState } from 'react';
import { Lightbulb, RotateCw } from 'lucide-react';

const DIFFICULTY = {
  EASY: {
    label: 'Fácil',
    classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  MEDIUM: {
    label: 'Médio',
    classes: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  },
  HARD: {
    label: 'Difícil',
    classes: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
  },
};

export default function FlashcardItem({ card, flipped, onFlip, index, total }) {
  const [showHint, setShowHint] = useState(false);
  const difficulty = DIFFICULTY[card.dificuldade] ?? DIFFICULTY.MEDIUM;

  return (
    <div className="perspective-1000 h-[320px] w-full sm:h-[360px]">
      <div
        role="button"
        tabIndex={0}
        onClick={onFlip}
        onKeyDown={(event) => {
          if (event.code === 'Space' || event.key === 'Enter') {
            event.preventDefault();
            onFlip();
          }
        }}
        className="preserve-3d relative h-full w-full cursor-pointer text-left transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        aria-label={flipped ? 'Mostrar pergunta' : 'Mostrar resposta'}
      >
        <div className="backface-hidden absolute inset-0 flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-700 dark:bg-slate-900 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Cartão {index + 1} de {total}
            </span>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${difficulty.classes}`}>
              {difficulty.label}
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center py-6 text-center">
            <p className="text-lg font-semibold leading-snug text-academic-dark dark:text-slate-100 sm:text-xl">
              {card.frente}
            </p>
          </div>
          {card.dica && (
            <div className="min-h-[28px]">
              {showHint ? (
                <p className="flex items-start gap-2 text-sm text-amber-700 dark:text-amber-300">
                  <Lightbulb size={16} className="shrink-0" />
                  {card.dica}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setShowHint(true);
                  }}
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-academic-primary dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <Lightbulb size={14} />
                  Ver dica
                </button>
              )}
            </div>
          )}
          <p className="mt-3 text-center text-xs text-slate-400 dark:text-slate-500">
            Clique ou pressione [Espaço] para virar
          </p>
        </div>

        <div
          className="backface-hidden absolute inset-0 flex flex-col rounded-2xl border border-indigo-200 bg-indigo-50 p-6 shadow-md dark:border-indigo-900 dark:bg-indigo-950/40 sm:p-8"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-academic-primary dark:text-indigo-300">
              Resposta
            </span>
            <RotateCw size={16} className="text-academic-primary dark:text-indigo-300" />
          </div>
          <div className="flex flex-1 items-center justify-center py-6 text-center">
            <p className="text-base leading-relaxed text-academic-dark dark:text-slate-100 sm:text-lg">
              {card.verso}
            </p>
          </div>
          <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
            Clique ou pressione [Espaço] para voltar
          </p>
        </div>
      </div>
    </div>
  );
}
