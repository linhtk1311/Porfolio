import React from 'react';
import { Plus, CheckCircle2, Calendar as CalendarIcon, BarChart2 } from 'lucide-react';
import Header from '../components/layout/Header';
import { Screen, Task } from '../types';
import { getLunarDateString } from '../lib/utils';

interface DashboardProps {
  setScreen: (s: Screen) => void;
  tasks: Task[];
  progress: number;
  toggleTask: (id: string) => void;
}

const Dashboard = ({ setScreen, tasks, progress, toggleTask }: DashboardProps) => {
  const today = new Date();
  const dateString = today.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const dayName = today.toLocaleDateString('vi-VN', { weekday: 'long' });

  // Dashboard usually shows limited tasks
  const dashboardTasks = tasks.slice(0, 4);
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="pb-32">
      <Header 
        title={dateString} 
        subtitle={`${dayName} • ${getLunarDateString(today)}`} 
      />
      
      <main className="px-6 space-y-8">
        {/* Daily Goal Card */}
        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900">Mục tiêu hàng ngày</h2>
            <p className="text-slate-500 text-sm">Bạn đã hoàn thành {completedCount} trên {tasks.length} nhiệm vụ hôm nay. Cố lên!</p>
          </div>
          <div className="relative flex items-center justify-center shrink-0 ml-4">
            <svg className="size-20 transform -rotate-90">
              <circle className="text-slate-100" cx="40" cy="40" fill="transparent" r="34" stroke="currentColor" strokeWidth="6"></circle>
              <circle 
                className="text-primary transition-all duration-500 ease-out" 
                cx="40" 
                cy="40" 
                fill="transparent" 
                r="34" 
                stroke="currentColor" 
                strokeDasharray="213.6" 
                strokeDashoffset={213.6 - (213.6 * progress) / 100} 
                strokeLinecap="round" 
                strokeWidth="6"
              ></circle>
            </svg>
            <span className="absolute text-sm font-bold text-primary">{progress}%</span>
          </div>
        </section>

        {/* Today's Tasks */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Nhiệm vụ hôm nay</h3>
            <button onClick={() => setScreen('tasks')} className="text-sm font-bold text-primary">Xem tất cả</button>
          </div>
          <div className="space-y-3">
            {dashboardTasks.map(task => (
              <div 
                key={task.id} 
                onClick={() => toggleTask(task.id)}
                className={`flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm transition-all cursor-pointer hover:border-primary/20 ${task.completed ? 'opacity-60' : ''}`}
              >
                <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-pastel-pink border-primary' : 'border-slate-200'}`}>
                  {task.completed && <CheckCircle2 size={16} className="text-primary" />}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{task.title}</p>
                  <p className="text-xs text-slate-400">{task.time}</p>
                </div>
                {task.category && (
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                    task.category === 'CÔNG VIỆC' ? 'bg-pastel-yellow text-amber-700' : 
                    task.category === 'CÁ NHÂN' ? 'bg-pastel-blue-light text-cyan-700' : 
                    'bg-pastel-pink text-primary'
                  }`}>
                    {task.category}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Sắp tới</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-pastel-blue text-slate-800 space-y-2 shadow-sm">
              <CalendarIcon size={20} />
              <p className="font-bold text-sm">Ra mắt sản phẩm</p>
              <p className="text-xs text-slate-700">Ngày mai, 9:00 AM</p>
            </div>
            <div className="p-4 rounded-2xl bg-primary text-white space-y-2 shadow-lg shadow-primary/20">
              <BarChart2 size={20} />
              <p className="font-bold text-sm">Tập Gym</p>
              <p className="text-xs text-white/80">Thứ Năm, 06:00 PM</p>
            </div>
          </div>
        </section>
      </main>

      <button onClick={() => setScreen('taskDetail')} className="fixed bottom-24 right-8 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center z-50 hover:scale-105 transition-transform active:scale-95">
        <Plus size={32} />
      </button>
    </div>
  );
};

export default Dashboard;
