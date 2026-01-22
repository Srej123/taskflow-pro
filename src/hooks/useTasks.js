import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'taskflow-pro-tasks';

export function useTasks() {
    const [tasks, setTasks] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (taskData) => {
        const newTask = {
            id: uuidv4(),
            createdAt: Date.now(),
            completed: false,
            ...taskData
        };
        setTasks(prev => [newTask, ...prev]);
    };

    const updateTask = (id, updates) => {
        setTasks(prev => prev.map(task =>
            task.id === id ? { ...task, ...updates } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    const toggleComplete = (id) => {
        setTasks(prev => prev.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const getStats = () => {
        return tasks.reduce((acc, task) => {
            // Calculate earnings only if completed? Or estimated? 
            // "View total hours and earnings per project"
            // Usually earnings = hours * rate.
            // Assuming 'hoursEstimated' vs 'hoursActual'. The prompt says "View total hours".
            // Let's assume we sum estimated hours for now or create a field for logged hours?
            // "Create/Edit/Delete tasks with ... hoursEstimated".
            // Let's assume total hours means sum of hoursEstimated for simplicity or tracking.

            const project = task.project || 'Unassigned';
            if (!acc[project]) {
                acc[project] = { hours: 0, earnings: 0, count: 0 };
            }

            const hours = Number(task.hoursEstimated) || 0;
            const rate = Number(task.hourlyRate) || 0;

            acc[project].hours += hours;
            acc[project].earnings += hours * rate;
            acc[project].count += 1;

            return acc;
        }, {});
    };

    return {
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleComplete,
        getStats
    };
}
