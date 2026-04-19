import React from 'react';
import { Home, CheckSquare, Calendar as CalendarIcon, User } from 'lucide-react';
import { Screen } from '../../types';

interface BottomNavProps {
  currentScreen: Screen;
  setScreen: (s: Screen) => void;
}

const BottomNav = ({ currentScreen, setScreen }: BottomNavProps) => {
  const navItems = [
    { id: 'dashboard', label: 'Trang chủ', icon: Home },
    { id: 'tasks', label: 'Nhiệm vụ', icon: CheckSquare },
    { id: 'calendar', label: 'Lịch', icon: CalendarIcon },
    { id: 'settings', label: 'Cá nhân', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50 max-w-md mx-auto">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setScreen(item.id as Screen)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            currentScreen === item.id ? 'text-primary' : 'text-slate-400'
          }`}
        >
          <item.icon size={24} fill={currentScreen === item.id ? "currentColor" : "none"} />
          <span className="text-[10px] font-bold uppercase tracking-tight">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default React.memo(BottomNav);
