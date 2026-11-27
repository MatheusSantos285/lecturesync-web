import { useOutletContext } from 'react-router-dom';
import RecentGuidesGrid from '../components/RecentGuidesGrid';
import UploadArea from '../components/UploadArea';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const { online } = useOutletContext();

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-8">
        <p className="text-sm font-medium text-academic-primary">
          {online ? 'Workspace' : 'Modo offline'}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-academic-dark sm:text-4xl">
          Olá, {user?.nome?.split(' ')[0] || 'estudante'}! Qual aula vamos sintetizar hoje?
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Envie uma transcrição e receba um resumo, tópicos e flashcards prontos para revisão.
        </p>
      </header>

      <UploadArea />
      <RecentGuidesGrid />
    </main>
  );
}
