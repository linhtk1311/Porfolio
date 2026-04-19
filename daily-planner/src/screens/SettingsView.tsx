import React from 'react';
import { ChevronLeft, ChevronRight, Moon, Trash2, HelpCircle, Link as LinkIcon, LogOut } from 'lucide-react';
import { Screen } from '../types';

interface SettingsViewProps {
  setScreen: (s: Screen) => void;
}

const SettingsView = ({ setScreen }: SettingsViewProps) => {
  return (
    <div className="pb-32">
      <header className="flex items-center p-4 sticky top-0 bg-white/80 backdrop-blur-md z-10 justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => setScreen('dashboard')} className="size-10 flex items-center justify-center hover:bg-slate-100 rounded-full text-slate-900">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Cài đặt</h2>
        </div>
      </header>

      <main className="space-y-8 mt-4">
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 px-6 pb-2">TÀI KHOẢN</h3>
          <div className="px-4">
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <img className="size-12 rounded-full border-2 border-primary/20" src="https://picsum.photos/seed/alex/100/100" alt="Avatar" />
              <div className="flex-1">
                <p className="text-base font-semibold text-slate-900">Alex Harrison</p>
                <p className="text-sm text-slate-500">alex.h@example.com</p>
              </div>
              <ChevronRight size={20} className="text-slate-400" />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 px-6 pb-2">GIAO DIỆN & HÀNH VI</h3>
          <div className="mx-4 bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <div onClick={() => setScreen('customization')} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="size-10 flex items-center justify-center rounded-lg bg-pastel-blue-light text-slate-600">
                <Moon size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">Chế độ tối</p>
                <p className="text-xs text-slate-500">Chuyển đổi giữa giao diện sáng và tối</p>
              </div>
              <div className="w-10 h-6 bg-pastel-blue rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="h-px bg-slate-50 mx-4"></div>
            <div className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="size-10 flex items-center justify-center rounded-lg bg-pastel-pink text-primary">
                <Trash2 size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">Xóa các nhiệm vụ đã xong</p>
                <p className="text-xs text-slate-500">Xóa tất cả nhiệm vụ đã hoàn thành khỏi lịch sử</p>
              </div>
              <ChevronRight size={20} className="text-slate-400" />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 px-6 pb-2">HỖ TRỢ</h3>
          <div className="mx-4 bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors cursor-pointer">
              <HelpCircle size={20} className="text-pastel-blue" />
              <p className="text-sm font-medium flex-1 text-slate-800">Trung tâm trợ giúp</p>
              <LinkIcon size={16} className="text-slate-400" />
            </div>
            <div className="h-px bg-slate-50 mx-4"></div>
            <div className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors cursor-pointer text-primary">
              <LogOut size={20} />
              <p className="text-sm font-medium flex-1">Đăng xuất</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SettingsView;
