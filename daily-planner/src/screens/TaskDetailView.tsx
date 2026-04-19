import React from 'react';
import { ChevronLeft, Edit, MoreVertical, Clock, Repeat, ChevronRight, RefreshCw, Link as LinkIcon, Video, FileText, CheckCircle2, Trash2 } from 'lucide-react';
import { Screen } from '../types';

interface TaskDetailViewProps {
  setScreen: (s: Screen) => void;
}

const TaskDetailView = ({ setScreen }: TaskDetailViewProps) => {
  return (
    <div className="pb-32 bg-[#FFF9F9] min-h-screen">
      <header className="flex items-center p-4 sticky top-0 bg-white/80 backdrop-blur-md z-20 border-b border-slate-100">
        <button onClick={() => setScreen('dashboard')} className="size-10 flex items-center justify-center hover:bg-slate-100 rounded-full text-slate-900">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold text-slate-900 flex-1 ml-2">Chi tiết công việc</h2>
        <div className="flex items-center gap-1">
          <button className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-900">
            <Edit size={20} />
          </button>
          <button className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-900">
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      <main className="p-4 space-y-6">
        <div className="w-full h-44 rounded-2xl overflow-hidden bg-pastel-pink relative group shadow-sm">
          <img className="w-full h-full object-cover" src="https://picsum.photos/seed/meeting/600/400" alt="Meeting" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
            <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Công việc</span>
          </div>
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900 leading-tight">Họp nhóm dự án UI/UX</h1>
        
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <img key={i} className="size-8 rounded-full ring-2 ring-white object-cover" src={`https://picsum.photos/seed/user${i}/100/100`} alt="Member" />
            ))}
            <div className="size-8 rounded-full bg-pastel-blue text-[10px] font-bold text-slate-700 ring-2 ring-white flex items-center justify-center">+5</div>
          </div>
          <span className="text-slate-500 text-sm font-medium">8 người tham gia</span>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-pastel-pink/30 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="bg-pastel-pink text-primary p-2.5 rounded-xl"><Clock size={20} /></div>
              <div className="flex-1">
                <p className="text-slate-900 font-bold text-xs uppercase tracking-wide mb-1">Thời gian</p>
                <p className="text-slate-800 font-bold text-lg">14:00 - 16:00</p>
                <p className="text-slate-500 text-sm">Thứ Sáu, 25 tháng 10, 2023</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-4">
              <div className="bg-pastel-yellow text-amber-600 p-2.5 rounded-xl"><Repeat size={20} /></div>
              <div className="flex-1">
                <p className="text-slate-900 font-bold text-xs uppercase tracking-wide mb-0.5">Thiết lập lặp lại</p>
                <p className="text-slate-500 text-sm">Hàng tuần vào Thứ Sáu</p>
              </div>
              <ChevronRight size={20} className="text-slate-300" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-pastel-lime/30 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-pastel-lime text-green-700 p-2.5 rounded-xl"><RefreshCw size={20} /></div>
              <div>
                <p className="text-slate-900 font-bold text-xs uppercase tracking-wide">Google Calendar</p>
                <p className="text-green-600 text-xs font-bold flex items-center gap-1.5">
                  <span className="size-1.5 bg-green-500 rounded-full"></span> Đã đồng bộ hóa
                </p>
              </div>
            </div>
            <button className="text-xs font-bold text-primary px-3 py-1 rounded-full border border-primary/20 bg-primary/5">Cập nhật</button>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-pastel-blue-light/50 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-pastel-blue-light text-cyan-700 p-2.5 rounded-xl"><LinkIcon size={20} /></div>
              <p className="text-slate-900 font-bold text-xs uppercase tracking-wide">Liên kết & Tài liệu</p>
            </div>
            <div className="space-y-3 ml-12">
              <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50">
                <Video size={16} className="text-cyan-600" />
                <span className="text-slate-600 text-sm font-medium flex-1 truncate">meet.google.com/abc-defg</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50">
                <FileText size={16} className="text-primary" />
                <span className="text-slate-600 text-sm font-medium flex-1 truncate">Tài liệu thiết kế UI/UX</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button className="flex-1 bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
            <CheckCircle2 size={20} /> Hoàn thành
          </button>
          <button className="bg-slate-100 text-slate-400 p-4 rounded-2xl">
            <Trash2 size={24} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default TaskDetailView;
