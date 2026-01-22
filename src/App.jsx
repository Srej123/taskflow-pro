import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { TaskList } from './components/TaskList';
import { TaskForm } from './components/TaskForm';
import { useTasks } from './hooks/useTasks';
import { Menu, X } from 'lucide-react';
import { cn } from './lib/utils';

function App() {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete, getStats } = useTasks();
  const [currentView, setCurrentView] = useState('dashboard');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const MobileSidebar = () => (
    <div className={cn(
      "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity md:hidden",
      isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
    )} onClick={() => setIsMobileMenuOpen(false)}>
      <div
        className={cn(
          "fixed inset-y-0 left-0 w-64 bg-white shadow-2xl transition-transform duration-300 transform",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
        onClick={e => e.stopPropagation()}
      >
        <Sidebar
          currentView={currentView}
          setCurrentView={(view) => {
            setCurrentView(view);
            setIsMobileMenuOpen(false);
          }}
          onAddTask={() => {
            setEditingTask(null);
            setIsFormOpen(true);
            setIsMobileMenuOpen(false);
          }}
        />
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-4 right-4 p-2 text-gray-500 hover:bg-gray-100 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex bg-white min-h-screen font-sans text-gray-900">
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        onAddTask={() => {
          setEditingTask(null);
          setIsFormOpen(true);
        }}
      />

      <MobileSidebar />

      <main className="flex-1 flex flex-col min-h-screen bg-gray-50/50">
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-gray-100 sticky top-0 z-30">
          <h1 className="text-xl font-bold text-blue-600">TaskFlow</h1>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 capitalize">
              {currentView === 'dashboard' ? 'Dashboard' : 'Task Manager'}
            </h2>
            <p className="text-gray-500 mt-1">
              {currentView === 'dashboard'
                ? 'Overview of your productivity and earnings.'
                : 'Manage and track your active tasks.'}
            </p>
          </div>

          {(currentView === 'dashboard' || currentView === 'projects') ? (
            <Dashboard stats={getStats()} />
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={handleEdit}
              onDelete={deleteTask}
              onToggle={toggleComplete}
            />
          )}
        </div>
      </main>

      <TaskForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={editingTask ? (data) => updateTask(editingTask.id, data) : addTask}
        initialData={editingTask}
      />
    </div>
  );
}

export default App;
