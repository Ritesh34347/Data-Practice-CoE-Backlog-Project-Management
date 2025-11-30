import React from 'react';
import { NavLink } from 'react-router-dom';
import { Icons } from './Icons';
import { USERS, CURRENT_PROJECT } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  onCreateIssue: () => void;
}

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? 'bg-blue-50 text-blue-700'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`
    }
  >
    {icon}
    {label}
  </NavLink>
);

export const Layout: React.FC<LayoutProps> = ({ children, onCreateIssue }) => {
  const currentUser = USERS[0]; // Simulate logged-in user

  return (
    <div className="flex h-screen bg-slate-50 w-full overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex-shrink-0 flex flex-col">
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold">
            {CURRENT_PROJECT.key[0]}
          </div>
          <div className="overflow-hidden">
            <h1 className="font-semibold text-slate-800 truncate">{CURRENT_PROJECT.name}</h1>
            <p className="text-xs text-slate-500">Software Project</p>
          </div>
        </div>

        <div className="p-3 space-y-1 flex-1 overflow-y-auto">
          <NavItem to="/backlog" icon={<Icons.List size={18} />} label="Backlog" />
          <NavItem to="/board" icon={<Icons.Kanban size={18} />} label="Board" />
          <NavItem to="/roadmap" icon={<Icons.Calendar size={18} />} label="Roadmap" />
          <NavItem to="/reports" icon={<Icons.BarChart2 size={18} />} label="Reports" />
          
          <div className="pt-4 mt-4 border-t border-slate-100">
             <div className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Settings</div>
             <NavItem to="/settings" icon={<Icons.Settings size={18} />} label="Project Settings" />
          </div>
        </div>

        <div className="p-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
                <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full bg-slate-200" />
                <div className="flex-1">
                    <p className="text-sm font-medium text-slate-700">{currentUser.name}</p>
                    <p className="text-xs text-slate-500">{currentUser.role}</p>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0">
            {/* Breadcrumbs / Context */}
            <div className="flex items-center text-sm text-slate-500">
                <span>Projects</span>
                <Icons.ChevronRight size={14} className="mx-2" />
                <span>{CURRENT_PROJECT.key}</span>
                <Icons.ChevronRight size={14} className="mx-2" />
                <span className="font-medium text-slate-800">Board</span>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative">
                    <Icons.Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                        type="text" 
                        placeholder="Search issues..." 
                        className="pl-9 pr-4 py-1.5 bg-slate-100 border-none rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none w-64"
                    />
                </div>
                <button 
                    onClick={onCreateIssue}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors"
                >
                    <Icons.Plus size={16} />
                    Create Issue
                </button>
            </div>
        </header>

        <div className="flex-1 overflow-auto p-6 relative">
            {children}
        </div>
      </main>
    </div>
  );
};