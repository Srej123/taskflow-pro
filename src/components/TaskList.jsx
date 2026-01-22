import React, { useState, useMemo } from 'react';
import { TaskCard } from './TaskCard';
import { Search, Filter, SortAsc } from 'lucide-react';

export function TaskList({ tasks, onEdit, onDelete, onToggle }) {
    const [filterProject, setFilterProject] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('deadline'); // 'deadline' | 'created'

    const projects = useMemo(() => {
        const raw = tasks.map(t => t.project);
        return ['All', ...new Set(raw)];
    }, [tasks]);

    const filteredTasks = useMemo(() => {
        return tasks
            .filter(t => {
                const matchesProject = filterProject === 'All' || t.project === filterProject;
                const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    t.description.toLowerCase().includes(searchTerm.toLowerCase());
                return matchesProject && matchesSearch;
            })
            .sort((a, b) => {
                if (sortBy === 'deadline') {
                    return new Date(a.deadline) - new Date(b.deadline);
                }
                return b.createdAt - a.createdAt;
            });
    }, [tasks, filterProject, searchTerm, sortBy]);

    if (tasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Filter className="w-8 h-8 opacity-50" />
                </div>
                <p className="text-lg font-medium">No tasks found</p>
                <p className="text-sm">Create a new task to get started.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all text-sm"
                    />
                </div>

                <div className="flex gap-3 w-full sm:w-auto">
                    <select
                        value={filterProject}
                        onChange={e => setFilterProject(e.target.value)}
                        className="px-3 py-2 bg-gray-50 border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
                    >
                        {projects.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>

                    <select
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                        className="px-3 py-2 bg-gray-50 border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
                    >
                        <option value="deadline">Sort by Deadline</option>
                        <option value="created">Sort by Newest</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onToggle={onToggle}
                    />
                ))}
            </div>

            {filteredTasks.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    No matches found for your filters.
                </div>
            )}
        </div>
    );
}
