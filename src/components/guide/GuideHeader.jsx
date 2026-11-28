import { ArrowLeft, Download, FileText, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';

function dateLabel(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function buildMarkdown(guia) {
  const lines = [
    `# ${guia.tituloAula}`,
    '',
    `**Disciplina:** ${guia.disciplina || 'Geral'}`,
    `**Gerado em:** ${dateLabel(guia.geradoEm)}`,
    '',
    '## Resumo Executivo',
    '',
    guia.resumoExecutivo || '',
    '',
    '## Tópicos Principais',
    '',
  ];

  (guia.topicosPrincipais || []).forEach((topico, index) => {
    const time =
      topico.timestampReferencia != null
        ? ` (${Math.floor(topico.timestampReferencia / 60)}:${String(topico.timestampReferencia % 60).padStart(2, '0')})`
        : '';
    lines.push(`${index + 1}. **${topico.titulo}**${time}`);
    lines.push('');
    lines.push(topico.explicacao || '');
    lines.push('');
  });

  lines.push('## Flashcards', '');
  (guia.flashcards || []).forEach((card, index) => {
    lines.push(`### Cartão ${index + 1}`);
    lines.push(`**Pergunta:** ${card.frente || ''}`);
    lines.push('');
    lines.push(`**Resposta:** ${card.verso || ''}`);
    lines.push('');
  });

  if (guia.actionItems?.length) {
    lines.push('## Tarefas e Avisos', '');
    guia.actionItems.forEach((item) => lines.push(`- [ ] ${item}`));
    lines.push('');
  }

  return lines.join('\n');
}

export default function GuideHeader({ guia }) {
  function exportMarkdown() {
    const blob = new Blob([buildMarkdown(guia)], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${guia.tituloAula || 'guia-de-estudo'}.md`.replace(/[^\wÀ-ÿ-]+/g, '-');
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <header className="mb-6">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-academic-primary dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft size={16} />
          Dashboard
        </Link>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={exportMarkdown}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-academic-primary hover:text-academic-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Markdown</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-academic-primary hover:text-academic-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            <Printer size={16} />
            <span className="hidden sm:inline">PDF</span>
          </button>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-academic-primary text-white dark:bg-indigo-600">
          <FileText size={22} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-academic-primary dark:text-indigo-400">
            {guia.disciplina || 'Geral'}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-academic-dark dark:text-slate-100 sm:text-3xl">
            {guia.tituloAula}
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Gerado em {dateLabel(guia.geradoEm)}
            {guia.metadadosIa?.modeloUtilizado && (
              <span> · {guia.metadadosIa.modeloUtilizado}</span>
            )}
          </p>
        </div>
      </div>
    </header>
  );
}
