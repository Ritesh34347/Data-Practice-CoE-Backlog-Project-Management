export enum IssueType {
  EPIC = 'Epic',
  STORY = 'Story',
  TASK = 'Task',
  BUG = 'Bug',
}

export enum IssueStatus {
  BACKLOG = 'Backlog',
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  REVIEW = 'Review',
  DONE = 'Done',
}

export enum Priority {
  HIGHEST = 'Highest',
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low',
  LOWEST = 'Lowest',
}

export interface User {
  id: string;
  name: string;
  avatar: string; // URL
  role: 'Admin' | 'PM' | 'Dev' | 'Viewer';
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface Issue {
  id: string;
  key: string;
  title: string;
  description: string;
  type: IssueType;
  status: IssueStatus;
  priority: Priority;
  storyPoints?: number;
  assigneeId?: string;
  reporterId: string;
  sprintId?: string; // If null, it's in the backlog
  epicId?: string;
  createdAt: string;
  updatedAt: string;
  labels: string[];
  comments: Comment[];
}

export interface Sprint {
  id: string;
  name: string;
  goal: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  isCompleted: boolean;
}

export interface Project {
  id: string;
  key: string;
  name: string;
  description: string;
  leadId: string;
}

export interface BoardColumn {
  id: IssueStatus;
  title: string;
}