export type Screen = 'dashboard' | 'tasks' | 'calendar' | 'schedule' | 'settings' | 'taskDetail' | 'customization';

export interface Task {
  id: string;
  title: string;
  time: string;
  duration?: string;
  category: 'CÔNG VIỆC' | 'CÁ NHÂN' | 'SỨC KHỎE';
  completed: boolean;
  priority: 'THẤP' | 'TRUNG BÌNH' | 'CAO';
  description?: string;
  location?: string;
}
