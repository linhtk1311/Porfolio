import React, { useState } from 'react';
import { ChevronLeft, Search, Moon, MapPin } from 'lucide-react';
import { Screen } from '../types';
import { getLunarDateString } from '../lib/utils';

interface ScheduleViewProps {
  setScreen: (s: Screen) => void;
}

const ScheduleView = ({ setScreen }: ScheduleViewProps) => {
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');

  return (
    <div className="pb-32 h-screen flex flex-col">
      <header className="flex items-center p-4 justify-between">
        <button onClick={() => setScreen('calendar')} className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold text-slate-900">Lịch trình chi tiết</h2>
        <button className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600">
          <Search size={24} />
        </button>
      </header>

      <div className="px-6 mb-4">
        <div className="flex bg-slate-50 p-1 rounded-xl">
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
      </div>

      <div className="flex gap-4 px-6 py-2 overflow-x-auto no-scrollbar">
        {['Th 2 12', 'Th 3 13', 'Th 4 14', 'Th 5 15', 'Th 6 16'].map(day => {
          const [label, num, val] = day.split(' ');
          const isActive = val === '13';
          return (
            <div key={day} className={`flex flex-col items-center justify-center min-w-[60px] h-24 shrink-0 rounded-2xl transition-all ${
              isActive ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white border border-slate-100 text-slate-400'
            }`}>
              <p className="text-[10px] uppercase tracking-wider font-bold">{label} {num}</p>
              <p className={`text-xl font-extrabold ${isActive ? 'text-white' : 'text-slate-700'}`}>{val}</p>
              {isActive && <div className="mt-1 size-1 bg-white rounded-full"></div>}
            </div>
          );
        })}
      </div>

      {/* Lunar Calendar Card */}
      <div className="px-6 mt-2">
        <div className="flex items-center gap-3 bg-pastel-blue-light/50 border border-pastel-blue/30 rounded-xl p-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-pastel-blue text-slate-700">
            <Moon size={20} fill="currentColor" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700">{getLunarDateString(new Date())}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-primary/20 text-[9px] font-bold text-primary uppercase tracking-tighter">Ngày tốt</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">Ngày Giáp Ngọ, tháng Ất Mùi</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 mt-4 relative">
        <div className="grid grid-cols-[50px_1fr] gap-4">
          <div className="flex flex-col text-[11px] text-slate-400 font-bold">
            {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00'].map(t => (
              <div key={t} className="h-24 pt-1">{t}</div>
            ))}
          </div>
          <div className="relative">
            <div className="absolute inset-0 z-0 pointer-events-none">
              {[0, 1, 2, 3, 4, 5].map(i => (
                <div key={i} className="h-24 border-t border-slate-100"></div>
              ))}
            </div>
            
            <div className="absolute left-0 right-0 top-[12px] h-[72px] bg-pastel-yellow/90 border-l-4 border-pastel-yellow rounded-xl p-3 shadow-sm z-10 flex flex-col justify-center">
              <p className="text-xs font-bold text-slate-800">Ăn sáng & Review công việc</p>
              <p className="text-[10px] text-slate-600 mt-1">08:15 - 09:00</p>
            </div>

            <div className="absolute left-0 right-4 top-[108px] h-[100px] bg-pastel-blue/80 border-l-4 border-pastel-blue rounded-xl p-3 shadow-sm z-10">
              <p className="text-sm font-bold text-slate-800">Họp nhóm thiết kế UI/UX</p>
              <p className="text-[10px] text-slate-600 mb-2">09:15 - 10:45</p>
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <img key={i} alt="Avatar" className="size-7 rounded-full border-2 border-white" src={`https://picsum.photos/seed/user${i}/100/100`} />
                ))}
                <div className="size-7 rounded-full border-2 border-white bg-slate-200 text-[10px] font-bold flex items-center justify-center">+3</div>
              </div>
            </div>

            <div className="absolute left-8 right-0 top-[204px] h-[90px] bg-pastel-pink/90 border-l-4 border-primary rounded-xl p-3 shadow-md z-20">
              <p className="text-sm font-bold text-slate-800">Chỉnh sửa Design System</p>
              <p className="text-[10px] text-slate-600">11:00 - 12:30</p>
              <div className="mt-2 flex items-center gap-1">
                <MapPin size={14} className="text-primary" />
                <span className="text-[10px] text-slate-500 font-medium">Phòng họp A1</span>
              </div>
            </div>

            <div className="absolute top-[140px] left-[-60px] right-0 flex items-center pointer-events-none z-30">
              <div className="size-2 bg-primary rounded-full ml-[48px]"></div>
              <div className="flex-1 h-0.5 bg-primary/40 ml-1"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;
