import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen } from './types';
import Dashboard from './screens/Dashboard';
import TaskList from './screens/TaskList';
import CalendarView from './screens/CalendarView';
import ScheduleView from './screens/ScheduleView';
import SettingsView from './screens/SettingsView';
import TaskDetailView from './screens/TaskDetailView';
import CustomizationView from './screens/CustomizationView';
import BottomNav from './components/layout/BottomNav';
import { useTasks } from './lib/useTasks';
import { useCallback } from 'react';

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard');
  const { tasks, toggleTask, progress } = useTasks();

  const handleToggleTask = useCallback((id: string) => {
    toggleTask(id);
  }, [toggleTask]);

  // Scroll to top when screen changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  const renderScreen = () => {
    switch (screen) {
      case 'dashboard': return <Dashboard setScreen={setScreen} tasks={tasks} progress={progress} toggleTask={handleToggleTask} />;
      case 'tasks': return <TaskList setScreen={setScreen} tasks={tasks} toggleTask={handleToggleTask} />;
      case 'calendar': return <CalendarView setScreen={setScreen} tasks={tasks} />;
      case 'schedule': return <ScheduleView setScreen={setScreen} />;
      case 'settings': return <SettingsView setScreen={setScreen} />;
      case 'taskDetail': return <TaskDetailView setScreen={setScreen} />;
      case 'customization': return <CustomizationView setScreen={setScreen} />;
      default: return <Dashboard setScreen={setScreen} tasks={tasks} progress={progress} toggleTask={toggleTask} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F9] max-w-md mx-auto relative shadow-2xl overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {['dashboard', 'tasks', 'calendar', 'settings'].includes(screen) && (
        <BottomNav currentScreen={screen} setScreen={setScreen} />
      )}
    </div>
  );
}
