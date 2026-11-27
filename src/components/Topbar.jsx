import { GraduationCap, Menu, Wifi, WifiOff } from 'lucide-react';

export default function Topbar({ onMenuClick, online }) {
  return (
    <header className="no-print sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:hidden">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Abrir menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        >
          <Menu size={22} />
        </button>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-academic-primary text-white">
          <GraduationCap size={18} />
        </span>
        <span className="font-bold text-academic-dark">LectureSync</span>
      </div>
      <span
        className={`flex items-center gap-1.5 text-xs ${online ? 'text-emerald-600' : 'text-amber-600'}`}
        title={online ? 'Online' : 'Offline'}
      >
        {online ? <Wifi size={15} /> : <WifiOff size={15} />}
        <span className="hidden sm:inline">{online ? 'Online' : 'Offline'}</span>
      </span>
    </header>
  );
}
