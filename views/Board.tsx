import React from 'react';
import { Icons } from '../components/Icons';
import { Issue, IssueStatus, IssueType, Priority, User } from '../types';
import { USERS } from '../constants';

interface BoardProps {
  issues: Issue[];
  onUpdateIssueStatus: (id: string, newStatus: IssueStatus) => void;
  onEditIssue: (issue: Issue) => void;
}

const STATUS_COLUMNS: { id: IssueStatus; title: string }[] = [
  { id: IssueStatus.TODO, title: 'To Do' },
  { id: IssueStatus.IN_PROGRESS, title: 'In Progress' },
  { id: IssueStatus.REVIEW, title: 'In Review' },
  { id: IssueStatus.DONE, title: 'Done' },
];

const PriorityIcon = ({ priority }: { priority: Priority }) => {
  switch (priority) {
    case Priority.HIGHEST:
    case Priority.HIGH:
      return <Icons.ChevronDown className="rotate-180 text-red-500" size={16} />;
    case Priority.MEDIUM:
      return <div className="w-4 h-0.5 bg-orange-400 rounded-full" />;
    case Priority.LOW:
    case Priority.LOWEST:
      return <Icons.ChevronDown className="text-green-500" size={16} />;
    default:
      return null;
  }
};

const IssueTypeIcon = ({ type }: { type: IssueType }) => {
    switch (type) {
        case IssueType.BUG: return <Icons.AlertCircle size={16} className="text-red-500 fill-red-50" />;
        case IssueType.STORY: return <Icons.Flag size={16} className="text-green-600 fill-green-50" />;
        case IssueType.TASK: return <Icons.CheckCircle2 size={16} className="text-blue-500 fill-blue-50" />;
        case IssueType.EPIC: return <Icons.Zap size={16} className="text-purple-500 fill-purple-50" />;
        default: return <Icons.Circle size={16} />;
    }
}

export const Board: React.FC<BoardProps> = ({ issues, onUpdateIssueStatus, onEditIssue }) => {
  
  const getAssignee = (id?: string) => USERS.find(u => u.id === id);

  return (
    <div className="h-full flex gap-6 overflow-x-auto pb-4">
      {STATUS_COLUMNS.map(column => {
        const columnIssues = issues.filter(i => i.status === column.id);
        
        return (
          <div key={column.id} className="min-w-[280px] w-80 flex flex-col h-full rounded-xl bg-slate-100/50 border border-slate-200/60">
            {/* Column Header */}
            <div className="p-3 flex items-center justify-between sticky top-0 bg-slate-100/50 backdrop-blur-sm z-10 rounded-t-xl">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
                    {column.title}
                </h3>
                <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {columnIssues.length}
                </span>
              </div>
              <div className="flex gap-1">
                 <button className="text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-200"><Icons.Plus size={14}/></button>
                 <button className="text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-200"><Icons.MoreHorizontal size={14}/></button>
              </div>
            </div>

            {/* Issues List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {columnIssues.map(issue => (
                <div 
                    key={issue.id} 
                    onClick={() => onEditIssue(issue)}
                    className="group bg-white p-3 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow cursor-pointer relative"
                >
                  <div className="flex justify-between items-start mb-2">
                     <span className="text-sm font-medium text-slate-800 line-clamp-2 leading-snug hover:text-blue-600">
                        {issue.title}
                     </span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3">
                     <div className="flex items-center gap-2">
                        <IssueTypeIcon type={issue.type} />
                        <span className="text-xs text-slate-400 font-mono">{issue.key}</span>
                        <PriorityIcon priority={issue.priority} />
                     </div>
                     <div className="flex items-center gap-2">
                        {issue.storyPoints && (
                            <span className="text-[10px] font-semibold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                                {issue.storyPoints}
                            </span>
                        )}
                        {issue.assigneeId ? (
                            <img 
                                src={getAssignee(issue.assigneeId)?.avatar} 
                                alt="Assignee" 
                                className="w-5 h-5 rounded-full border border-white"
                                title={getAssignee(issue.assigneeId)?.name}
                            />
                        ) : (
                            <div className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                                <Icons.User size={12}/>
                            </div>
                        )}
                     </div>
                  </div>

                  {/* Quick Actions (Hover) */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded flex gap-1">
                     {column.id !== IssueStatus.DONE && (
                         <button 
                            title="Move Forward"
                            onClick={(e) => {
                                e.stopPropagation();
                                const nextStatus = STATUS_COLUMNS[STATUS_COLUMNS.findIndex(c => c.id === column.id) + 1]?.id;
                                if(nextStatus) onUpdateIssueStatus(issue.id, nextStatus);
                            }}
                            className="p-1 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded"
                         >
                            <Icons.ChevronRight size={14} />
                         </button>
                     )}
                  </div>

                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};