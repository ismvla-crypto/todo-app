import { Task, Quadrant, Category, Priority } from '../types/task';

const categoryLabels: Record<Category, string> = {
  work: 'Работа',
  personal: 'Личное',
  shopping: 'Покупки',
  health: 'Здоровье',
  other: 'Другое',
};

const quadrantLabels: Record<Quadrant, string> = {
  q1: 'Сделай первым',
  q2: 'Назначь план',
  q3: 'Поручить',
  q4: 'Удалить',
};

const quadrantColors: Record<Quadrant, string> = {
  q1: '#D32F2F',
  q2: '#1976D2',
  q3: '#F57C00',
  q4: '#757575',
};

const quadrantIcons: Record<Quadrant, string> = {
  q1: '🔥',
  q2: '📅',
  q3: '🤝',
  q4: '🗑️',
};

const priorityLabels: Record<Priority, string> = {
  high: 'Высокий',
  medium: 'Средний',
  low: 'Низкий',
};

const priorityColors: Record<Priority, string> = {
  high: '#F44336',
  medium: '#FF9800',
  low: '#4CAF50',
};

const priorityIcons: Record<Priority, string> = {
  high: '🔴',
  medium: '🟡',
  low: '🟢',
};

/** Получить русское название категории */
export const getCategoryLabel = (category: Category): string => {
  return categoryLabels[category] || category;
};

/** Получить русское название квадранта */
export const getQuadrantLabel = (quadrant: Quadrant): string => {
  return quadrantLabels[quadrant] || '';
};

/** Получить цвет квадранта */
export const getQuadrantColor = (quadrant: Quadrant): string => {
  return quadrantColors[quadrant] || '#999';
};

/** Получить иконку квадранта */
export const getQuadrantIcon = (quadrant: Quadrant): string => {
  return quadrantIcons[quadrant] || '';
};

/** Получить русское название приоритета */
export const getPriorityLabel = (priority: Priority): string => {
  return priorityLabels[priority] || '';
};

/** Получить цвет приоритета */
export const getPriorityColor = (priority: Priority): string => {
  return priorityColors[priority] || '#999';
};

/** Получить иконку приоритета */
export const getPriorityIcon = (priority: Priority): string => {
  return priorityIcons[priority] || '';
};

/** Конвертировать priority в quadrant */
export const priorityToQuadrant = (priority: Priority): Quadrant => {
  const map: Record<Priority, Quadrant> = {
    high: 'q1',
    medium: 'q2',
    low: 'q4',
  };
  return map[priority];
};

/** Конвертировать quadrant в priority */
export const quadrantToPriority = (quadrant: Quadrant): Priority => {
  const map: Record<Quadrant, Priority> = {
    q1: 'high',
    q2: 'medium',
    q3: 'medium',
    q4: 'low',
  };
  return map[quadrant];
};

/** Отформатировать дату для отображения */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return 'Только что';
  if (diffHours < 24) return `${diffHours} ч. назад`;
  if (diffDays === 1) return 'Вчера';
  if (diffDays < 7) return `${diffDays} дн. назад`;

  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
};

/** Получить статистику задач */
export const getTaskStats = (tasks: Task[]) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return { total, completed, active, completionRate };
};
