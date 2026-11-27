import { useState } from 'react';
import { ChevronDown, Clock3, Layers3 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

function formatTimestamp(seconds) {
  const total = Math.max(0, Number(seconds) || 0);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

export default function TopicsAccordion({ topicos = [] }) {
  const [open, setOpen] = useState(() => new Set([0]));

  function toggle(index) {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  const allOpen = open.size === topicos.length && topicos.length > 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-academic-dark">
          <Layers3 size={20} className="text-academic-primary" />
          Tópicos principais
        </h2>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(topicos.map((_, i) => i)))}
          className="text-sm font-semibold text-academic-primary hover:underline"
        >
          {allOpen ? 'Recolher todos' : 'Expandir todos'}
        </button>
      </div>

      {topicos.length === 0 ? (
        <p className="text-sm text-slate-500">Nenhum tópico retornado para este guia.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {topicos.map((topico, index) => {
            const isOpen = open.has(index);
            return (
              <div key={topico.id ?? `${topico.titulo}-${index}`}>
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start gap-3 py-4 text-left"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-academic-primary">
                    {topico.ordem ?? index + 1}
                  </span>
                  <span className="flex-1 text-sm font-semibold text-academic-dark">
                    {topico.titulo}
                  </span>
                  {topico.timestampReferencia != null && (
                    <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-500 sm:flex">
                      <Clock3 size={12} />
                      {formatTimestamp(topico.timestampReferencia)}
                    </span>
                  )}
                  <ChevronDown
                    size={18}
                    className={`mt-0.5 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="markdown-body pb-5 pl-10 pr-2 text-sm leading-relaxed text-slate-600">
                    {topico.timestampReferencia != null && (
                      <p className="mb-2 flex items-center gap-1 text-xs font-medium text-academic-primary sm:hidden">
                        <Clock3 size={12} />
                        {formatTimestamp(topico.timestampReferencia)}
                      </p>
                    )}
                    <ReactMarkdown>{topico.explicacao || ''}</ReactMarkdown>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
