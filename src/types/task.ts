// Общие типы для Todo Mobile App

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  category: Category;
  priority: Priority;
  quadrant: Quadrant;
  reminderDate?: Date;
  createdAt: string;
  updatedAt?: string;
}

export type Priority = 'low' | 'medium' | 'high';

export type Quadrant = 'q1' | 'q2' | 'q3' | 'q4';

export type Category = 'work' | 'personal' | 'shopping' | 'health' | 'other';

export interface CustomCategory {
  id: string;
  name: string;
  color: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  category: Category;
  priority: Priority;
  quadrant: Quadrant;
  reminderDate?: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  completed?: boolean;
  category?: Category;
  priority?: Priority;
  quadrant?: Quadrant;
  reminderDate?: string;
}

export type TaskFilter = 'all' | 'active' | 'completed';
export type TaskSortBy = 'date' | 'priority' | 'alphabet';

export type PriorityMode = 'classic' | 'quadrant';

export interface AppSettings {
  darkMode: boolean;
  notificationsEnabled: boolean;
  defaultCategory: Category;
  defaultPriority: Priority;
  priorityMode: PriorityMode;
}
