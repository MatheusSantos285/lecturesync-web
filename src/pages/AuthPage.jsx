import { useState } from 'react';
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function getFieldError(fields, name) {
  if (!fields) return '';
  if (fields[name]) return fields[name];
  const match = Object.entries(fields).find(([key]) =>
    key.toLowerCase().includes(name.toLowerCase()),
  );
  return match ? match[1] : '';
}

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isRegister = mode === 'register';

  function switchMode(nextMode) {
    setMode(nextMode);
    setError('');
    setFieldErrors({});
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setFieldErrors({});
    setSubmitting(true);

    try {
      if (isRegister) {
        await signUp({ nome, email, senha });
      } else {
        await signIn({ email, senha });
      }
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    } catch (err) {
      setFieldErrors(err.problemDetail?.fields ?? {});
      setError(err.problemDetail?.detail || err.message || 'Não foi possível continuar.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-academic-dark outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-academic-primary/20 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-indigo-500/20 ${
      hasError
        ? 'border-red-400 dark:border-red-500/70'
        : 'border-slate-200 focus:border-academic-primary dark:border-slate-700 dark:focus:border-indigo-500'
    }`;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-academic-dark dark:text-slate-100">
          {isRegister ? 'Crie sua conta' : 'Bem-vindo de volta'}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {isRegister
            ? 'Comece a transformar suas aulas em guias de estudo.'
            : 'Insira suas credenciais abaixo para continuar.'}
        </p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
        {[
          { key: 'login', label: 'Entrar' },
          { key: 'register', label: 'Criar Conta' },
        ].map((option) => (
          <button
            key={option.key}
            type="button"
            onClick={() => switchMode(option.key)}
            className={`rounded-lg py-2 text-sm font-semibold transition ${
              mode === option.key
                ? 'bg-white text-academic-primary shadow-sm dark:bg-slate-800 dark:text-indigo-400'
                : 'text-slate-500 hover:text-academic-dark dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {isRegister && (
          <div>
            <label
              htmlFor="nome"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Nome completo
            </label>
            <input
              id="nome"
              type="text"
              autoComplete="name"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              placeholder="Seu nome completo"
              className={inputClass(Boolean(getFieldError(fieldErrors, 'nome')))}
            />
            {getFieldError(fieldErrors, 'nome') && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {getFieldError(fieldErrors, 'nome')}
              </p>
            )}
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            E-mail
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="aluno@universidade.edu.br"
            className={inputClass(Boolean(getFieldError(fieldErrors, 'email')))}
          />
          {getFieldError(fieldErrors, 'email') && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
              {getFieldError(fieldErrors, 'email')}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="senha"
            className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Senha
          </label>
          <div className="relative">
            <input
              id="senha"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              placeholder={isRegister ? 'Mínimo de 8 caracteres' : '••••••••••'}
              className={`${inputClass(Boolean(getFieldError(fieldErrors, 'senha')))} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-academic-dark dark:hover:text-slate-200"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {getFieldError(fieldErrors, 'senha') && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
              {getFieldError(fieldErrors, 'senha')}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-academic-primary px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-indigo-600"
        >
          {submitting && <Loader2 size={18} className="animate-spin" />}
          {isRegister ? 'Criar conta e acessar' : 'Acessar plataforma'}
        </button>
      </form>

      <p className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500">
        {isRegister ? 'Já possui uma conta?' : 'Ainda não tem uma conta?'}{' '}
        <button
          type="button"
          onClick={() => switchMode(isRegister ? 'login' : 'register')}
          className="font-semibold text-academic-primary hover:underline dark:text-indigo-400"
        >
          {isRegister ? 'Entrar' : 'Cadastre-se'}
        </button>
      </p>
    </div>
  );
}
