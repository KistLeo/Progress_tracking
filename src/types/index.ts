export type Domain = 'Japanese' | 'C_Advanced_C' | 'ISTQB' | 'Physical_Training';
export type TaskType = 'Deep Work' | 'Review' | 'Practice' | 'Test';

export interface LogEntry {
  id?: string;
  userId: string;
  domain: Domain;
  minutes: number;
  taskType: TaskType;
  notes: string;
  difficulty: number;
  timestamp: any; // Firestore Timestamp
  createdAt: string; // ISO string for easier handling in UI
}

export const DOMAINS: Domain[] = ['Japanese', 'C_Advanced_C', 'ISTQB', 'Physical_Training'];

export const DOMAIN_LABELS: Record<Domain, string> = {
  'Japanese': 'Japanese',
  'C_Advanced_C': 'C / Advanced C',
  'ISTQB': 'ISTQB',
  'Physical_Training': 'Physical Training'
};

export const TASK_TYPES: TaskType[] = ['Deep Work', 'Review', 'Practice', 'Test'];
