import React from 'react';
import { format } from 'date-fns';
import { Clock, DollarSign, Calendar, Edit2, Trash2, CheckCircle, Circle } from 'lucide-react';
import { cn } from '../lib/utils';

export function TaskCard({ task, onEdit, onDelete, onToggle }) {
    const isOverdue = new Date(task.deadline) < new Date() && !task.completed;

    return (
        <div className={cn(
            "bg-white rounded-xl p-5 border shadow-sm hover:shadow-md transition-shadow group relative",
            task.completed ? "border-green-100 bg-green-50/30" : "border-gray-100",
            isOverdue && !task.completed ? "border-red-200 bg-red-50/30" : ""
        )}>
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-start gap-3">
                    <button
                        onClick={() => onToggle(task.id)}
                        className={cn(
                            "mt-1 transition-colors",
                            task.completed ? "text-green-500" : "text-gray-300 hover:text-blue-500"
                        )}
                    >
                        {task.completed ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                    </button>
                    <div>
                        <h3 className={cn(
                            "font-semibold text-gray-900 line-clamp-1",
                            task.completed && "line-through text-gray-500"
                        )}>
                            {task.title}
                        </h3>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                            {task.project}
                        </span>
                    </div>
                </div>

                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <p className={cn("text-gray-600 text-sm mb-4 line-clamp-2", task.completed && "text-gray-400")}>
                {task.description}
            </p>

            <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-50">
                <div className="flex gap-4">
                    <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{task.hoursEstimated}h</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>${(task.hoursEstimated * task.hourlyRate).toLocaleString()}</span>
                    </div>
                </div>
                <div className={cn(
                    "flex items-center gap-1.5 font-medium",
                    isOverdue ? "text-red-600" : "text-gray-500"
                )}>
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{format(new Date(task.deadline), 'MMM d')}</span>
                </div>
            </div>
        </div>
    );
}
