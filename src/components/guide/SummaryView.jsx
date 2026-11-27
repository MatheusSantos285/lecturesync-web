import { AlertCircle, CheckCircle2, ListChecks } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function SummaryView({ guia }) {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-academic-dark">Resumo executivo</h2>
        <div className="markdown-body text-sm leading-relaxed text-slate-700">
          <ReactMarkdown>{guia.resumoExecutivo || 'Sem resumo disponível.'}</ReactMarkdown>
        </div>
      </section>

      {guia.actionItems?.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-academic-dark">
            <ListChecks size={20} className="text-amber-600" />
            Tarefas e avisos
          </h2>
          <ul className="space-y-3">
            {guia.actionItems.map((item, index) => (
              <li key={`${item}-${index}`} className="flex items-start gap-3 text-sm text-slate-700">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-amber-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {guia.metadadosIa && Object.keys(guia.metadadosIa).length > 0 && (
        <details className="no-print rounded-2xl border border-slate-200 bg-white p-4 text-sm">
          <summary className="cursor-pointer font-semibold text-slate-600">
            Metadados da IA
          </summary>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
            {JSON.stringify(guia.metadadosIa, null, 2)}
          </pre>
        </details>
      )}

      {!guia.resumoExecutivo && (
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <AlertCircle size={16} />
          Nenhum conteúdo de resumo foi retornado pela API.
        </p>
      )}
    </div>
  );
}
