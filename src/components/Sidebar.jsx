import React from 'react';
import { LayoutDashboard, CheckSquare, Briefcase, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export function Sidebar({ currentView, setCurrentView, onAddTask }) {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'tasks', label: 'All Tasks', icon: CheckSquare },
        { id: 'projects', label: 'Projects', icon: Briefcase },
    ];

    return (
        <div className="w-64 bg-white border-r border-gray-200 h-screen hidden md:flex flex-col">
            <div className="p-6 border-b border-gray-100">
                <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                    <CheckSquare className="w-8 h-8" />
                    TaskFlow
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setCurrentView(item.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium",
                            currentView === item.id
                                ? "bg-blue-50 text-blue-700"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        )}
                    >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <button
                    onClick={onAddTask}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium transition-colors shadow-sm"
                >
                    <Plus className="w-5 h-5" />
                    New Task
                </button>
            </div>
        </div>
    );
}
