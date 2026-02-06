export type UserRole = 'admin' | 'manager' | 'hr' | 'employee';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  organizationId: string;
  department?: string;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position: string;
  status: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  aiScore: number;
  skills: string[];
  experience: number;
  resumeUrl?: string;
  appliedAt: string;
  notes?: string;
}

export interface Absence {
  id: string;
  userId: string;
  type: 'vacation' | 'sick' | 'remote' | 'training' | 'other';
  startDate: string;
  endDate: string;
  status: 'pending' | 'approved' | 'rejected';
  reason?: string;
  createdAt: string;
}

export interface Payroll {
  id: string;
  userId: string;
  month: string;
  year: number;
  grossSalary: number;
  netSalary: number;
  deductions: {
    tax: number;
    social: number;
    other: number;
  };
  bonuses: number;
  workingDays: number;
  absenceDays: number;
  documentUrl?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'inactive' | 'draft';
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowNode {
  id: string;
  type: 'start' | 'task' | 'decision' | 'end';
  position: { x: number; y: number };
  data: {
    label: string;
    description?: string;
    assignee?: string;
    duration?: number;
    conditions?: Condition[];
  };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  condition?: string;
}

export interface Condition {
  field: string;
  operator: 'equals' | 'not_equals' | 'greater' | 'less' | 'contains';
  value: string | number;
}

export interface KPI {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: string;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  type: 'info' | 'warning' | 'success' | 'recommendation';
  category: 'recruitment' | 'payroll' | 'absence' | 'general';
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}
