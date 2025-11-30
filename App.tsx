import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Backlog } from './views/Backlog';
import { Board } from './views/Board';
import { Reports } from './views/Reports';
import { IssueModal } from './components/IssueModal';
import { MOCK_ISSUES, SPRINTS } from './constants';
import { Issue, IssueStatus } from './types';
import { Icons } from './components/Icons';

export default function App() {
  const [issues, setIssues] = useState<Issue[]>(MOCK_ISSUES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIssue, setEditingIssue] = useState<Issue | undefined>(undefined);

  const handleCreateIssue = () => {
    setEditingIssue(undefined);
    setIsModalOpen(true);
  };

  const handleEditIssue = (issue: Issue) => {
    setEditingIssue(issue);
    setIsModalOpen(true);
  };

  const handleSaveIssue = (issueData: Partial<Issue>) => {
    if (editingIssue) {
      setIssues(issues.map(i => i.id === editingIssue.id ? { ...i, ...issueData } : i));
    } else {
      const newIssue: Issue = {
        ...issueData as Issue,
        id: `i${Date.now()}`,
        key: `DATA-${100 + issues.length + 1}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        labels: [],
        comments: [],
        reporterId: 'u1',
        sprintId: undefined // Default to backlog
      };
      setIssues([...issues, newIssue]);
    }
    setIsModalOpen(false);
  };

  const handleUpdateStatus = (id: string, newStatus: IssueStatus) => {
    setIssues(issues.map(i => i.id === id ? { ...i, status: newStatus } : i));
  };

  // Simple Roadmap Placeholder Component
  const Roadmap = () => (
    <div className="max-w-6xl mx-auto bg-white rounded-xl border border-slate-200 shadow-sm p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
            <Icons.Calendar className="text-blue-500" size={32} />
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">Roadmap View</h2>
        <p className="text-slate-500 max-w-md">Visualize epics and milestones on a timeline. This feature allows for long-term planning and dependency management.</p>
        <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-md font-medium text-sm hover:bg-blue-700 transition">
            Create Epic
        </button>
    </div>
  );

  return (
    <Router>
      <Layout onCreateIssue={handleCreateIssue}>
        <Routes>
          <Route path="/" element={<Navigate to="/board" replace />} />
          <Route 
            path="/backlog" 
            element={
              <Backlog 
                issues={issues} 
                sprints={SPRINTS} 
                onEditIssue={handleEditIssue} 
              />
            } 
          />
          <Route 
            path="/board" 
            element={
              <Board 
                issues={issues} 
                onUpdateIssueStatus={handleUpdateStatus} 
                onEditIssue={handleEditIssue} 
              />
            } 
          />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="*" element={<Navigate to="/board" replace />} />
        </Routes>
      </Layout>

      <IssueModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveIssue}
        initialData={editingIssue}
      />
    </Router>
  );
}