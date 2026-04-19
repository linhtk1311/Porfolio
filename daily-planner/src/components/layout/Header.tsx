import React from 'react';
import { Search, Bell } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick?: () => void;
  onSearchClick?: () => void;
}

const Header = ({ title, subtitle, onMenuClick, onSearchClick }: HeaderProps) => (
  <header className="flex items-center justify-between p-6 pt-8 bg-transparent">
    <div className="flex flex-col">
      {subtitle && <p className="text-sm font-semibold text-primary uppercase tracking-wider">{subtitle}</p>}
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
    </div>
    <div className="flex gap-2">
      {onSearchClick && (
        <button onClick={onSearchClick} className="size-12 rounded-full bg-white flex items-center justify-center border border-slate-100 shadow-sm text-slate-400">
          <Search size={20} />
        </button>
      )}
      <button onClick={onMenuClick} className="size-12 rounded-full bg-pastel-pink flex items-center justify-center border border-primary/20 text-primary">
        <Bell size={20} />
      </button>
    </div>
  </header>
);

export default React.memo(Header);
