import React from 'react';
import { ChevronLeft, CheckCircle2, Calendar as CalendarIcon, CheckSquare, BarChart2 } from 'lucide-react';
import { Screen } from '../types';

interface CustomizationViewProps {
  setScreen: (s: Screen) => void;
}

const CustomizationView = ({ setScreen }: CustomizationViewProps) => {
  const colors = ['#FFDBDF', '#F791A9', '#FFE797', '#DDDD7B', '#E0F2F4', '#BAD6DA'];
  
  return (
    <div className="pb-32 bg-white min-h-screen">
      <header className="flex items-center px-6 py-5 sticky top-0 bg-white/80 backdrop-blur-lg z-10">
        <button onClick={() => setScreen('settings')} className="p-2 -ml-2 hover:bg-slate-100 rounded-full text-slate-900">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center text-xl font-bold tracking-tight pr-8 text-slate-900">Tùy chỉnh giao diện</h1>
      </header>

      <main className="px-6 space-y-10 mt-4">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Kiểu chữ</h3>
            <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">PREMIUM</span>
          </div>
          <div className="grid grid-cols-3 gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
            <button className="py-3 text-sm font-medium rounded-xl text-slate-500">Roboto</button>
            <button className="py-3 text-sm font-bold rounded-xl bg-white shadow-sm text-primary ring-1 ring-slate-100">Inter</button>
            <button className="py-3 text-sm font-medium rounded-xl text-slate-500">Montserrat</button>
          </div>
        </section>

        <section>
          <div className="flex flex-col gap-1 mb-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Màu sắc chủ đạo</h3>
            <p className="text-[11px] text-slate-400">Lấy cảm hứng từ bảng màu pastel tự nhiên</p>
          </div>
          <div className="flex items-center justify-between px-1">
            {colors.map((c, i) => (
              <button key={c} className={`size-10 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center ${
                i === 1 ? 'border-primary ring-2 ring-primary/20' : 'border-transparent'
              }`} style={{ backgroundColor: c }}>
                {i === 1 && <CheckCircle2 size={16} className="text-white" />}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Mẫu lịch (Templates)</h3>
          <div className="space-y-4">
            {[
              { id: 'minimal', title: 'Lịch Tối Giản', icon: CalendarIcon, color: 'primary' },
              { id: 'detailed', title: 'Công việc Chi tiết', icon: CheckSquare, color: 'pastel-blue' },
              { id: 'focus', title: 'Biểu đồ Tập trung', icon: BarChart2, color: 'pastel-lime' }
            ].map((t, i) => (
              <div key={t.id} className={`p-4 rounded-2xl border-2 transition-all ${
                i === 0 ? 'border-primary bg-white shadow-lg shadow-primary/5' : 'border-slate-100 bg-slate-50/50'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className={`size-8 rounded-lg flex items-center justify-center ${
                      i === 0 ? 'bg-primary/10 text-primary' : 'bg-slate-200 text-slate-400'
                    }`}>
                      <t.icon size={16} />
                    </div>
                    <span className="text-sm font-bold text-slate-800">{t.title}</span>
                  </div>
                  {i === 0 && <CheckCircle2 size={20} className="text-primary" />}
                </div>
                <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                  <div className="h-2 w-full bg-slate-200 rounded-full"></div>
                  <div className="h-2 w-4/5 bg-slate-200 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-white/95 backdrop-blur-md border-t border-slate-100">
        <button onClick={() => setScreen('settings')} className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/25 flex items-center justify-center gap-2">
          <CheckCircle2 size={20} /> Lưu thay đổi
        </button>
      </div>
    </div>
  );
};

export default CustomizationView;
