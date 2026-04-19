import React, { useState, useMemo } from 'react';
import { Menu, Search, CheckCircle2 } from 'lucide-react';
import { Screen, Task } from '../types';
import { getLunarDateString } from '../lib/utils';

interface TaskListProps {
  setScreen: (s: Screen) => void;
  tasks: Task[];
  toggleTask: (id: string) => void;
}

const TaskList = ({ setScreen, tasks, toggleTask }: TaskListProps) => {
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('day');
  const today = new Date();

  const processedTasks = useMemo(() => {
    return tasks.map(t => {
      const hourStr = t.time.split(':')[0];
      const hour = parseInt(hourStr);
      const isPM = t.time.includes('PM');
      const adjustedHour = isPM && hour !== 12 ? hour + 12 : (!isPM && hour === 12 ? 0 : hour);
      return { ...t, adjustedHour };
    });
  }, [tasks]);

  const renderTasks = () => {
    if (viewMode === 'day') {
      return ['BUỔI SÁNG', 'BUỔI CHIỀU', 'BUỔI TỐI'].map((period, idx) => {
        const periodTasks = processedTasks.filter(t => {
          if (idx === 0) return t.adjustedHour < 12;
          if (idx === 1) return t.adjustedHour >= 12 && t.adjustedHour < 17;
          return t.adjustedHour >= 17;
        });

        if (periodTasks.length === 0) return null;

        return (
          <section key={period} className="mb-6">
            <div className="flex items-center justify-between mb-3 px-1">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">{period}</h2>
              <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full text-slate-600">
                {idx === 0 ? '07:00 - 11:59' : idx === 1 ? '12:00 - 16:59' : '17:00 - 22:00'}
              </span>
            </div>
            <div className="space-y-3">
              {periodTasks.map(task => (
                <div 
                  key={task.id} 
                  onClick={() => toggleTask(task.id)} 
                  className={`flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm cursor-pointer transition-all hover:border-primary/20 ${task.completed ? 'opacity-60 bg-slate-50' : ''}`}
                >
                  <div className={`size-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                    task.completed ? 'bg-primary border-primary' : 'border-slate-200'
                  }`}>
                    {task.completed && <CheckCircle2 size={16} className="text-white" />}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-sm font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{task.title}</h3>
                    <p className="text-xs text-slate-500">{task.time} {task.duration ? `• ${task.duration}` : ''}</p>
                  </div>
                  <span className={`px-2 py-1 text-[10px] font-bold rounded-lg uppercase ${
                    task.priority === 'CAO' ? 'bg-pastel-pink text-primary' : 
                    task.priority === 'TRUNG BÌNH' ? 'bg-pastel-yellow text-amber-700' : 
                    'bg-pastel-blue-light text-slate-700'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </section>
        );
      });
    }

    if (viewMode === 'week') {
      const weekDays = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
      return weekDays.map((day, idx) => (
        <section key={day} className="mb-6">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">{day}</h2>
          <div className="space-y-3">
            {tasks.slice(idx % 3, (idx % 3) + 2).map(task => (
              <div 
                key={`${day}-${task.id}`} 
                onClick={() => toggleTask(task.id)} 
                className={`flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm cursor-pointer transition-all hover:border-primary/20 ${task.completed ? 'opacity-60' : ''}`}
              >
                <div className={`size-6 rounded-md border-2 flex items-center justify-center ${task.completed ? 'bg-primary border-primary' : 'border-slate-200'}`}>
                  {task.completed && <CheckCircle2 size={16} className="text-white" />}
                </div>
                <div className="flex-1">
                  <h3 className={`text-sm font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{task.title}</h3>
                  <p className="text-xs text-slate-500">{task.time}</p>
                </div>
                <span className="px-2 py-1 text-[10px] font-bold rounded-lg bg-slate-100 text-slate-500 uppercase">{task.priority}</span>
              </div>
            ))}
          </div>
        </section>
      ));
    }

    return (
      <section>
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">Tháng 10</h2>
        <div className="space-y-3">
          {[1, 5, 12, 15, 24].map(date => (
            <div key={date} className="flex items-start gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <div className="size-10 rounded-xl bg-pastel-pink/20 flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] font-bold text-primary uppercase">Th{today.getMonth() + 1}</span>
                <span className="text-sm font-bold text-primary">{date}</span>
              </div>
              <div className="flex-1 space-y-2">
                {tasks.slice(0, date % 3 + 1).map(task => (
                  <div key={`${date}-${task.id}`} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">{task.title}</span>
                    <span className="text-xs text-slate-400">{task.time}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="pb-32">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
            <Menu size={24} />
          </button>
          <div className="text-center">
            <h1 className="text-lg font-bold text-slate-800">{today.toLocaleDateString('vi-VN', { day: '2-digit', month: 'long', year: 'numeric' })}</h1>
            <p className="text-xs text-primary font-bold">{getLunarDateString(today)}</p>
          </div>
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
            <Search size={24} />
          </button>
        </div>

        <div className="flex bg-slate-50 p-1 rounded-xl mb-4">
          <button 
            onClick={() => setViewMode('day')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${viewMode === 'day' ? 'bg-white text-primary shadow-sm' : 'text-slate-500'}`}
          >
            Ngày
          </button>
          <button 
            onClick={() => setViewMode('week')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${viewMode === 'week' ? 'bg-white text-primary shadow-sm' : 'text-slate-500'}`}
          >
            Tuần
          </button>
          <button 
            onClick={() => setViewMode('month')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${viewMode === 'month' ? 'bg-white text-primary shadow-sm' : 'text-slate-500'}`}
          >
            Tháng
          </button>
        </div>
        
        {viewMode === 'day' && (
          <div className="flex justify-between items-center gap-2 overflow-x-auto no-scrollbar py-2 px-1">
            {['CN 21', 'T2 22', 'T3 23', 'T4 24', 'T5 25', 'T6 26'].map((day) => {
              const [label, num] = day.split(' ');
              const isActive = num === today.getDate().toString();
              return (
                <div key={day} className={`flex flex-col items-center justify-center min-w-[3.5rem] py-2 rounded-xl transition-all ${
                  isActive ? 'bg-pastel-blue text-slate-800 shadow-lg shadow-pastel-blue/30' : 'text-slate-500'
                }`}>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
                  <span className="text-sm font-bold">{num}</span>
                </div>
              );
            })}
          </div>
        )}
      </header>

      <main className="px-4 mt-6">
        {renderTasks()}
      </main>
    </div>
  );
};

export default TaskList;
