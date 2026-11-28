import { BookOpen, FileText, GraduationCap, Sparkles } from 'lucide-react';
import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-academic-bg dark:bg-slate-950">
      <aside className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-academic-dark px-12 py-12 text-white lg:flex dark:bg-slate-900">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-academic-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-academic-primary">
            <GraduationCap size={22} />
          </span>
          <span className="text-xl font-bold tracking-tight">LectureSync</span>
        </div>

        <div className="relative mx-auto w-full max-w-sm space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur dark:border-slate-700 dark:bg-slate-800/50">
            <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3 dark:bg-slate-700/60">
              <FileText size={20} className="text-indigo-300" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">aula_04.txt</p>
                <p className="text-xs text-slate-400">Transcrição enviada</p>
              </div>
            </div>
            <div className="my-3 flex justify-center text-indigo-400">
              <Sparkles size={20} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/10 p-3 dark:bg-slate-700/60">
                <BookOpen size={18} className="mb-2 text-indigo-300" />
                <p className="text-xs font-medium">Resumo</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3 dark:bg-slate-700/60">
                <GraduationCap size={18} className="mb-2 text-indigo-300" />
                <p className="text-xs font-medium">Flashcards</p>
              </div>
            </div>
          </div>
          <p className="text-center text-2xl font-semibold leading-snug">
            Transforme horas de aulas em estudo ativo em segundos.
          </p>
        </div>

        <p className="relative text-xs text-slate-400">
          LectureSync · Foco acadêmico, do resumo à revisão ativa.
        </p>
      </aside>

      <main className="flex w-full items-center justify-center px-6 py-10 lg:w-1/2">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-academic-primary text-white">
              <GraduationCap size={20} />
            </span>
            <span className="text-lg font-bold text-academic-dark dark:text-slate-100">
              LectureSync
            </span>
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
