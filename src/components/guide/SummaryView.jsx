import { AlertCircle, CheckCircle2, ListChecks } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function SummaryView({ guia }) {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold text-academic-dark dark:text-slate-100">
          Resumo executivo
        </h2>
        <div className="markdown-body text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <ReactMarkdown>{guia.resumoExecutivo || 'Sem resumo disponível.'}</ReactMarkdown>
        </div>
      </section>

      {guia.actionItems?.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-900/60 dark:bg-amber-950/25">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-academic-dark dark:text-slate-100">
            <ListChecks size={20} className="text-amber-600 dark:text-amber-400" />
            Tarefas e avisos
          </h2>
          <ul className="space-y-3">
            {guia.actionItems.map((item, index) => (
              <li
                key={`${item}-${index}`}
                className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {guia.metadadosIa && Object.keys(guia.metadadosIa).length > 0 && (
        <details className="no-print rounded-2xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          <summary className="cursor-pointer font-semibold text-slate-600 dark:text-slate-300">
            Metadados da IA
          </summary>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            {JSON.stringify(guia.metadadosIa, null, 2)}
          </pre>
        </details>
      )}

      {!guia.resumoExecutivo && (
        <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <AlertCircle size={16} />
          Nenhum conteúdo de resumo foi retornado pela API.
        </p>
      )}
    </div>
  );
}
