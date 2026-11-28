import { GraduationCap, Menu, Wifi, WifiOff } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Topbar({ onMenuClick, online }) {
  return (
    <header className="no-print sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 md:hidden">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Abrir menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Menu size={22} />
        </button>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-academic-primary text-white dark:bg-indigo-600">
          <GraduationCap size={18} />
        </span>
        <span className="font-bold text-academic-dark dark:text-slate-100">LectureSync</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span
          className={`flex items-center gap-1.5 text-xs ${
            online ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
          }`}
          title={online ? 'Online' : 'Offline'}
        >
          {online ? <Wifi size={15} /> : <WifiOff size={15} />}
          <span className="hidden sm:inline">{online ? 'Online' : 'Offline'}</span>
        </span>
        <ThemeToggle />
      </div>
    </header>
  );
}
