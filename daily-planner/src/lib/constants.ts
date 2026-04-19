import { Task } from '../types';

export const MOCK_TASKS: Task[] = [
  { id: '1', title: 'Tập Yoga buổi sáng', time: '07:00 AM', duration: '20 phút', category: 'SỨC KHỎE', completed: true, priority: 'THẤP' },
  { id: '2', title: 'Họp khởi động dự án', time: '10:30 AM', duration: '1 giờ', category: 'CÔNG VIỆC', completed: false, priority: 'TRUNG BÌNH' },
  { id: '3', title: 'Đi chợ', time: '05:00 PM', duration: '45 phút', category: 'CÁ NHÂN', completed: false, priority: 'THẤP' },
  { id: '4', title: 'Đọc 20 trang sách', time: '08:00 PM', category: 'CÁ NHÂN', completed: false, priority: 'THẤP' },
  { id: '5', title: 'Đánh giá thiết kế', time: '10:30 AM', category: 'CÔNG VIỆC', completed: false, priority: 'CAO' },
  { id: '6', title: 'Trả lời Email', time: '09:00 AM', category: 'CÔNG VIỆC', completed: true, priority: 'TRUNG BÌNH' },
];
