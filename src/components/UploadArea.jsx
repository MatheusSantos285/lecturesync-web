import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  FileText,
  Loader2,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { transcricaoService } from '../services/transcricaoService';
import ProcessingStepper from './ProcessingStepper';

const ACCEPTED_EXTENSIONS = ['txt', 'srt'];
const MIN_CONTENT_LENGTH = 100;

export default function UploadArea() {
  const { refreshGuias } = useOutletContext();
  const navigate = useNavigate();

  const [mode, setMode] = useState('file');
  const [tituloAula, setTituloAula] = useState('');
  const [disciplina, setDisciplina] = useState('');
  const [idioma, setIdioma] = useState('pt-BR');
  const [conteudoBruto, setConteudoBruto] = useState('');
  const [fileName, setFileName] = useState('');
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const timers = useRef([]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  useEffect(() => {
    if (!processing) return undefined;
    timers.current = [
      setTimeout(() => setCurrentStep(1), 900),
      setTimeout(() => setCurrentStep(2), 4000),
    ];
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [processing]);

  async function handleFile(file) {
    if (!file) return;
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!ACCEPTED_EXTENSIONS.includes(extension)) {
      setError('Formato não suportado. Envie um arquivo .txt ou .srt.');
      return;
    }
    try {
      const text = await file.text();
      setConteudoBruto(text);
      setFileName(file.name);
      setMode('file');
      setError('');
      setSuccess(null);
      if (!tituloAula.trim()) {
        setTituloAula(file.name.replace(/\.(txt|srt)$/i, ''));
      }
    } catch {
      setError('Não foi possível ler o arquivo selecionado.');
    }
  }

  function clearFile() {
    setFileName('');
    setConteudoBruto('');
    if (document.getElementById('transcricao-file')) {
      document.getElementById('transcricao-file').value = '';
    }
  }

  function validate() {
    const fields = {};
    if (tituloAula.trim().length < 3) {
      fields.tituloAula = 'O título da aula deve ter entre 3 e 255 caracteres.';
    }
    if (disciplina.trim().length < 2) {
      fields.disciplina = 'A disciplina deve ter entre 2 e 255 caracteres.';
    }
    if (conteudoBruto.trim().length < MIN_CONTENT_LENGTH) {
      fields.conteudoBruto = `A transcrição deve conter pelo menos ${MIN_CONTENT_LENGTH} caracteres.`;
    }
    setFieldErrors(fields);
    return Object.keys(fields).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess(null);
    if (!validate()) return;

    setProcessing(true);
    setCurrentStep(0);
    try {
      const response = await transcricaoService.criar({
        tituloAula: tituloAula.trim(),
        disciplina: disciplina.trim(),
        idioma,
        conteudoBruto: conteudoBruto.trim(),
      });
      setCurrentStep(3);
      setSuccess(response);
      await refreshGuias();
    } catch (err) {
      setFieldErrors(err.problemDetail?.fields ?? {});
      setError(
        err.problemDetail?.detail || err.message || 'Não foi possível gerar o guia.',
      );
    } finally {
      setProcessing(false);
    }
  }

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-academic-dark outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-academic-primary/20 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-indigo-500/20 ${
      hasError
        ? 'border-red-400 dark:border-red-500/70'
        : 'border-slate-200 focus:border-academic-primary dark:border-slate-700 dark:focus:border-indigo-500'
    }`;

  return (
    <section
      id="upload-area"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex items-center gap-2">
        <Sparkles size={20} className="text-academic-primary dark:text-indigo-400" />
        <h2 className="text-lg font-bold text-academic-dark dark:text-slate-100">
          Nova sincronização
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="tituloAula"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Título da aula
            </label>
            <input
              id="tituloAula"
              type="text"
              value={tituloAula}
              onChange={(event) => setTituloAula(event.target.value)}
              placeholder="Ex.: Arquitetura de Microsserviços"
              className={inputClass(Boolean(fieldErrors.tituloAula))}
            />
            {fieldErrors.tituloAula && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {fieldErrors.tituloAula}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="disciplina"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Disciplina
            </label>
            <input
              id="disciplina"
              type="text"
              value={disciplina}
              onChange={(event) => setDisciplina(event.target.value)}
              placeholder="Ex.: Engenharia de Software"
              className={inputClass(Boolean(fieldErrors.disciplina))}
            />
            {fieldErrors.disciplina && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {fieldErrors.disciplina}
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <label
              htmlFor="idioma"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Idioma
            </label>
            <select
              id="idioma"
              value={idioma}
              onChange={(event) => setIdioma(event.target.value)}
              className={inputClass(false)}
            >
              <option value="pt-BR">Português (pt-BR)</option>
              <option value="en-US">Inglês (en-US)</option>
              <option value="es-ES">Espanhol (es-ES)</option>
            </select>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
          {[
            { key: 'file', label: 'Enviar arquivo', icon: UploadCloud },
            { key: 'text', label: 'Colar texto', icon: ClipboardPaste },
          ].map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => setMode(option.key)}
              className={`flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition ${
                mode === option.key
                  ? 'bg-white text-academic-primary shadow-sm dark:bg-slate-800 dark:text-indigo-400'
                  : 'text-slate-500 hover:text-academic-dark dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <option.icon size={16} />
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {mode === 'file' ? (
            <div
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                handleFile(event.dataTransfer.files?.[0]);
              }}
              className={`flex min-h-[180px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
                dragging
                  ? 'border-academic-primary bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/30'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950/50'
              } ${fieldErrors.conteudoBruto ? 'border-red-300 dark:border-red-500/60' : ''}`}
            >
              <input
                id="transcricao-file"
                type="file"
                accept=".txt,.srt,text/plain"
                className="hidden"
                onChange={(event) => handleFile(event.target.files?.[0])}
              />
              {fileName ? (
                <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm dark:bg-slate-800">
                  <FileText size={22} className="text-academic-primary dark:text-indigo-400" />
                  <div className="text-left">
                    <p className="max-w-[220px] truncate text-sm font-medium text-academic-dark dark:text-slate-100">
                      {fileName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {conteudoBruto.length} caracteres carregados
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearFile}
                    aria-label="Remover arquivo"
                    className="ml-2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-700 dark:hover:text-red-400"
                  >
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <>
                  <UploadCloud
                    size={32}
                    className="mb-3 text-academic-primary dark:text-indigo-400"
                  />
                  <p className="text-sm font-medium text-academic-dark dark:text-slate-100">
                    Arraste sua transcrição (.txt ou .srt) aqui
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    ou clique para procurar
                  </p>
                  <button
                    type="button"
                    onClick={() => document.getElementById('transcricao-file')?.click()}
                    className="mt-4 rounded-lg border border-academic-primary px-4 py-2 text-sm font-semibold text-academic-primary transition hover:bg-indigo-50 dark:border-indigo-500 dark:text-indigo-400 dark:hover:bg-indigo-950/40"
                  >
                    Escolher arquivo
                  </button>
                </>
              )}
            </div>
          ) : (
            <textarea
              value={conteudoBruto}
              onChange={(event) => {
                setConteudoBruto(event.target.value);
                setFileName('');
              }}
              rows={8}
              placeholder="Cole aqui o texto integral da transcrição da aula..."
              className={`${inputClass(Boolean(fieldErrors.conteudoBruto))} resize-y leading-relaxed`}
            />
          )}
          {fieldErrors.conteudoBruto && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.conteudoBruto}
            </p>
          )}
          <p className="mt-1 text-right text-xs text-slate-400 dark:text-slate-500">
            {conteudoBruto.length} / {MIN_CONTENT_LENGTH} caracteres mínimos
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={18} />
              Guia gerado com sucesso!
            </span>
            {success.guiaEstudoId && (
              <button
                type="button"
                onClick={() => navigate(`/guides/${success.guiaEstudoId}`)}
                className="font-semibold underline"
              >
                Abrir guia
              </button>
            )}
          </div>
        )}

        {processing && <ProcessingStepper currentStep={currentStep} />}

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={processing}
            className="flex items-center justify-center gap-2 rounded-xl bg-academic-primary px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-indigo-600"
          >
            {processing ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Sparkles size={18} />
            )}
            {processing ? 'Processando...' : 'Gerar Guia de Estudo'}
          </button>
        </div>
      </form>
    </section>
  );
}
