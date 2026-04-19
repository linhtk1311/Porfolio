import React from 'react';
import { Menu, Search, ChevronLeft, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { Screen, Task } from '../types';
import { getLunarDateString } from '../lib/utils';

interface CalendarViewProps {
  setScreen: (s: Screen) => void;
  tasks: Task[];
}

const CalendarView = ({ setScreen, tasks }: CalendarViewProps) => {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  
  // In a real app, tasks would have a date property. 
  // For this mock, we assume mock tasks belong to today.
  const todayTasks = tasks.slice(0, 3);

  return (
    <div className="pb-32">
      <header className="flex items-center bg-white p-4 pb-2 justify-between border-b border-slate-100">
        <button className="size-12 flex items-center justify-center text-slate-600">
          <Menu size={24} />
        </button>
        <h2 className="text-lg font-bold text-slate-900">Lịch</h2>
        <button className="size-12 flex items-center justify-center text-slate-600">
          <Search size={24} />
        </button>
      </header>

      <main className="p-4">
        <div className="flex items-center justify-between mb-2 px-2">
          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><ChevronLeft size={20} /></button>
          <div className="text-center">
            <p className="text-lg font-bold text-slate-900">{`Tháng ${currentMonth + 1} năm ${currentYear}`}</p>
            <p className="text-[10px] text-primary font-bold uppercase tracking-wider">{getLunarDateString(today)}</p>
          </div>
          <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><ChevronRight size={20} /></button>
        </div>

        <div className="grid grid-cols-7 mb-2">
          {weekDays.map(d => (
            <p key={d} className="text-slate-400 text-xs font-bold flex h-10 items-center justify-center">{d}</p>
          ))}
          {days.map(d => {
            const isToday = d === today.getDate();
            const hasTask = [4, 6, 9, 12, 18, 24].includes(d);
            return (
              <button key={d} className="h-12 w-full relative flex items-center justify-center">
                <div className={`size-10 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                  isToday ? 'bg-primary text-white shadow-lg shadow-primary/30 font-bold' : 'text-slate-900 hover:bg-slate-50'
                }`}>
                  {d}
                </div>
                {hasTask && !isToday && <span className="absolute bottom-1.5 size-1 bg-pastel-blue rounded-full"></span>}
              </button>
            );
          })}
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Nhiệm vụ hôm nay</h3>
            <span className="text-primary text-sm font-semibold cursor-pointer" onClick={() => setScreen('tasks')}>Xem tất cả</span>
          </div>
          <div className="space-y-3">
            {todayTasks.map(task => (
              <div key={task.id} onClick={() => setScreen('schedule')} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
                <div className={`size-12 rounded-xl flex items-center justify-center shrink-0 ${
                  task.category === 'SỨC KHỎE' ? 'bg-pastel-pink text-primary' : 
                  task.category === 'CÔNG VIỆC' ? 'bg-pastel-yellow text-amber-600' : 
                  'bg-pastel-lime text-slate-700'
                }`}>
                  {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-slate-900">{task.title}</p>
                  <p className="text-slate-500 text-sm">{task.category} • {task.duration || '30 phút'}</p>
                </div>
                <p className="text-slate-700 font-bold text-sm">{task.time}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CalendarView;
