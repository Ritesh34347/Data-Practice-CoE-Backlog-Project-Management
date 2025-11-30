import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const burnDownData = [
  { day: 'Day 1', ideal: 40, actual: 40 },
  { day: 'Day 2', ideal: 35, actual: 38 },
  { day: 'Day 3', ideal: 30, actual: 32 },
  { day: 'Day 4', ideal: 25, actual: 28 },
  { day: 'Day 5', ideal: 20, actual: 20 },
  { day: 'Day 6', ideal: 15, actual: 18 },
  { day: 'Day 7', ideal: 10, actual: 12 },
  { day: 'Day 8', ideal: 5, actual: 5 },
  { day: 'Day 9', ideal: 0, actual: 2 },
];

const velocityData = [
  { name: 'Sprint 21', committed: 25, completed: 22 },
  { name: 'Sprint 22', committed: 30, completed: 28 },
  { name: 'Sprint 23', committed: 28, completed: 32 },
  { name: 'Sprint 24', committed: 35, completed: 30 },
];

export const Reports = () => {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 pb-10">
      
      {/* Burndown Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Sprint Burndown</h3>
            <p className="text-sm text-slate-500">Tracking remaining work for Sprint 24</p>
        </div>
        <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={burnDownData}>
                <defs>
                <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="ideal" stroke="#cbd5e1" strokeWidth={2} fillOpacity={0} fill="transparent" />
                <Area type="monotone" dataKey="actual" stroke="#3b82f6" fillOpacity={1} fill="url(#colorActual)" />
            </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Velocity Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Team Velocity</h3>
            <p className="text-sm text-slate-500">Story points delivered over last 4 sprints</p>
        </div>
        <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={velocityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="committed" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
            </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};