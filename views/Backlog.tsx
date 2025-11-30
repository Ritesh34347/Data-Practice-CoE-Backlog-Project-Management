import React from 'react';
import { Icons } from '../components/Icons';
import { Issue, IssueStatus, IssueType, Priority, Sprint } from '../types';
import { USERS } from '../constants';

interface BacklogProps {
  issues: Issue[];
  sprints: Sprint[];
  onEditIssue: (issue: Issue) => void;
}

const SprintSection: React.FC<{
  title: string;
  subtitle?: string;
  issues: Issue[];
  isActive?: boolean;
  onEditIssue: (issue: Issue) => void;
}> = ({ title, subtitle, issues, isActive, onEditIssue }) => {
  const totalPoints = issues.reduce((acc, i) => acc + (i.storyPoints || 0), 0);
  const completedPoints = issues.filter(i => i.status === IssueStatus.DONE).reduce((acc, i) => acc + (i.storyPoints || 0), 0);

  return (
    <div className="mb-6 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
      <div className={`px-4 py-3 flex items-center justify-between ${isActive ? 'bg-blue-50/50' : 'bg-slate-50'}`}>
        <div className="flex items-center gap-3">
            <button className="text-slate-400 hover:text-slate-600">
                <Icons.ChevronDown size={16} />
            </button>
            <div>
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-800 text-sm">{title}</h3>
                    {isActive && <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Active</span>}
                </div>
                {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
            <div className="flex items-center gap-1">
                <span className="bg-slate-200 text-slate-700 px-1.5 rounded">{issues.length}</span>
                <span>issues</span>
            </div>
            <div className="flex items-center gap-1">
                <span className="bg-slate-200 text-slate-700 px-1.5 rounded">{totalPoints}</span>
                <span>points</span>
            </div>
            {isActive && (
                 <div className="flex items-center gap-2 pl-4 border-l border-slate-300">
                    <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${totalPoints ? (completedPoints/totalPoints)*100 : 0}%` }} />
                    </div>
                 </div>
            )}
            <button className="p-1 hover:bg-slate-200 rounded ml-2">
                <Icons.MoreHorizontal size={16} />
            </button>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {issues.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400 border-dashed border-2 border-slate-100 m-2 rounded">
                No issues in this sprint. Drag items here from the backlog.
            </div>
        ) : (
            issues.map(issue => (
                <div 
                    key={issue.id} 
                    onClick={() => onEditIssue(issue)}
                    className="group px-4 py-2.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors"
                >
                    <div className="flex items-center gap-3 flex-1">
                        <Icons.Circle size={14} className="text-slate-300" />
                        <span className="font-mono text-xs text-slate-500 w-16">{issue.key}</span>
                        <span className="text-sm text-slate-700 font-medium group-hover:text-blue-600 truncate max-w-lg">{issue.title}</span>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        {issue.status === IssueStatus.DONE && (
                            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-semibold uppercase">Done</span>
                        )}
                        {issue.status === IssueStatus.IN_PROGRESS && (
                            <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-semibold uppercase">In Progress</span>
                        )}
                        <div className="w-6 flex justify-center">
                            {issue.storyPoints ? (
                                <span className="text-xs bg-slate-100 text-slate-600 px-1.5 rounded font-medium">{issue.storyPoints}</span>
                            ) : (
                                <span className="text-slate-200">-</span>
                            )}
                        </div>
                        <div className="w-6 flex justify-center">
                             {issue.assigneeId ? (
                                <img src={USERS.find(u => u.id === issue.assigneeId)?.avatar} className="w-5 h-5 rounded-full" />
                             ) : (
                                <Icons.User size={14} className="text-slate-300" />
                             )}
                        </div>
                        <div className="w-6 flex justify-center">
                             {/* Priority Icon placeholder */}
                             <div className={`w-2 h-2 rounded-full ${issue.priority === Priority.HIGHEST ? 'bg-red-500' : 'bg-green-400'}`}></div>
                        </div>
                    </div>
                </div>
            ))
        )}
      </div>
      <div className="p-2 bg-slate-50 border-t border-slate-100">
         <button className="w-full py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded flex items-center justify-center gap-1 transition-colors">
            <Icons.Plus size={12} /> Create Issue
         </button>
      </div>
    </div>
  );
};

export const Backlog: React.FC<BacklogProps> = ({ issues, sprints, onEditIssue }) => {
  const activeSprint = sprints.find(s => s.isActive);
  const plannedSprints = sprints.filter(s => !s.isActive && !s.isCompleted);
  
  const activeIssues = activeSprint ? issues.filter(i => i.sprintId === activeSprint.id) : [];
  const backlogIssues = issues.filter(i => !i.sprintId);

  return (
    <div className="max-w-5xl mx-auto pb-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-800">Backlog</h2>
        <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors">
                Insights
            </button>
        </div>
      </div>

      {activeSprint && (
        <SprintSection 
            title={activeSprint.name} 
            subtitle={`${activeSprint.startDate} • ${activeSprint.endDate} (${activeSprint.goal})`}
            issues={activeIssues} 
            isActive 
            onEditIssue={onEditIssue}
        />
      )}

      {plannedSprints.map(sprint => (
          <SprintSection 
            key={sprint.id}
            title={sprint.name} 
            subtitle={`${sprint.startDate} • ${sprint.endDate}`}
            issues={issues.filter(i => i.sprintId === sprint.id)} 
            onEditIssue={onEditIssue}
        />
      ))}

      <SprintSection 
        title="Backlog" 
        subtitle={`${backlogIssues.length} issues`}
        issues={backlogIssues} 
        onEditIssue={onEditIssue}
      />
    </div>
  );
};