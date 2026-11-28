import { Check, Loader2 } from 'lucide-react';

const STEPS = [
  'Enviando transcrição...',
  'Lendo transcrição e analisando conteúdo...',
  'Extraindo conceitos e criando flashcards...',
];

export default function ProcessingStepper({ currentStep }) {
  return (
    <div className="mt-5 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 dark:border-indigo-950/60 dark:bg-indigo-950/20">
      <p className="mb-4 text-sm font-semibold text-academic-dark dark:text-slate-100">
        Gerando seu guia de estudo
      </p>
      <ol className="space-y-3">
        {STEPS.map((label, index) => {
          const done = currentStep > index;
          const active = currentStep === index;
          return (
            <li key={label} className="flex items-center gap-3">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  done
                    ? 'bg-emerald-500 text-white'
                    : active
                      ? 'bg-academic-primary text-white dark:bg-indigo-600'
                      : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {done ? (
                  <Check size={14} />
                ) : active ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={`text-sm ${
                  done || active
                    ? 'text-academic-dark dark:text-slate-100'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
        O processamento pela IA pode levar até 60 segundos. Não feche esta página.
      </p>
    </div>
  );
}
