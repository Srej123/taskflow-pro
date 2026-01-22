import React from 'react';
import { DollarSign, Clock, CheckCircle, Briefcase } from 'lucide-react';

export function Dashboard({ stats }) {
    const projects = Object.entries(stats);

    const totalEarnings = projects.reduce((acc, [_, data]) => acc + data.earnings, 0);
    const totalHours = projects.reduce((acc, [_, data]) => acc + data.hours, 0);
    const totalTasks = projects.reduce((acc, [_, data]) => acc + data.count, 0);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    icon={DollarSign}
                    label="Total Earnings"
                    value={`$${totalEarnings.toLocaleString()}`}
                    color="bg-green-500"
                />
                <StatCard
                    icon={Clock}
                    label="Total Hours"
                    value={`${totalHours}h`}
                    color="bg-blue-500"
                />
                <StatCard
                    icon={CheckCircle}
                    label="Total Tasks"
                    value={totalTasks}
                    color="bg-purple-500"
                />
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-gray-400" />
                        Project Overview
                    </h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Project</th>
                                <th className="px-6 py-4">Tasks</th>
                                <th className="px-6 py-4">Hours</th>
                                <th className="px-6 py-4">Earnings</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {projects.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                        No active projects found.
                                    </td>
                                </tr>
                            ) : (
                                projects.map(([name, data]) => (
                                    <tr key={name} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{name}</td>
                                        <td className="px-6 py-4 text-gray-600">{data.count}</td>
                                        <td className="px-6 py-4 text-gray-600">{data.hours}h</td>
                                        <td className="px-6 py-4 font-medium text-green-600">
                                            ${data.earnings.toLocaleString()}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, color }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className={`${color} p-4 rounded-xl text-white shadow-lg shadow-blue-100`}>
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">{label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
            </div>
        </div>
    );
}
