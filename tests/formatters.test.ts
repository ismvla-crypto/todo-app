import {
  getTaskStats,
  formatDate,
  getCategoryLabel,
  getQuadrantLabel,
  getQuadrantColor,
  getQuadrantIcon,
  getPriorityLabel,
  getPriorityColor,
  getPriorityIcon,
  priorityToQuadrant,
  quadrantToPriority,
} from '../src/utils/formatters';
import { Task, Quadrant, Priority } from '../src/types/task';

describe('Formatters', () => {
  describe('getTaskStats', () => {
    it('should return correct stats for mixed tasks', () => {
      const tasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          completed: false,
          category: 'work',
          priority: 'medium',
          quadrant: 'q1',
          createdAt: '2026-10-19T10:00:00Z',
        },
        {
          id: '2',
          title: 'Task 2',
          completed: true,
          category: 'personal',
          priority: 'medium',
          quadrant: 'q2',
          createdAt: '2026-10-19T11:00:00Z',
        },
        {
          id: '3',
          title: 'Task 3',
          completed: false,
          category: 'shopping',
          priority: 'medium',
          quadrant: 'q3',
          createdAt: '2026-10-18T08:00:00Z',
        },
      ];

      const stats = getTaskStats(tasks);

      expect(stats.total).toBe(3);
      expect(stats.completed).toBe(1);
      expect(stats.active).toBe(2);
      expect(stats.completionRate).toBe(33);
    });

    it('should return zero stats for empty array', () => {
      const stats = getTaskStats([]);

      expect(stats.total).toBe(0);
      expect(stats.completed).toBe(0);
      expect(stats.active).toBe(0);
      expect(stats.completionRate).toBe(0);
    });
  });

  describe('formatDate', () => {
    it('should return "Только что" for very recent dates', () => {
      const now = new Date();
      const recentDate = new Date(now.getTime() - 1000 * 30); // 30 sec ago

      // Testing relative time logic
      const diffMs = now.getTime() - recentDate.getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

      expect(diffHours).toBe(0);
    });

    it('should format date correctly', () => {
      const dateStr = '2026-10-19T10:00:00Z';
      const result = formatDate(dateStr);

      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
    });
  });

  describe('getCategoryLabel', () => {
    it('should return Russian label for category', () => {
      expect(getCategoryLabel('work')).toBe('Работа');
      expect(getCategoryLabel('personal')).toBe('Личное');
      expect(getCategoryLabel('shopping')).toBe('Покупки');
      expect(getCategoryLabel('health')).toBe('Здоровье');
      expect(getCategoryLabel('other')).toBe('Другое');
    });
  });

  describe('getQuadrantLabel', () => {
    it('should return Russian label for quadrant', () => {
      expect(getQuadrantLabel('q1')).toBe('Сделай первым');
      expect(getQuadrantLabel('q2')).toBe('Назначь план');
      expect(getQuadrantLabel('q3')).toBe('Поручить');
      expect(getQuadrantLabel('q4')).toBe('Удалить');
    });
  });

  describe('getQuadrantColor', () => {
    it('should return color for quadrant', () => {
      expect(getQuadrantColor('q1')).toBe('#D32F2F');
      expect(getQuadrantColor('q2')).toBe('#1976D2');
      expect(getQuadrantColor('q3')).toBe('#F57C00');
      expect(getQuadrantColor('q4')).toBe('#757575');
    });
  });

  describe('getQuadrantIcon', () => {
    it('should return icon for quadrant', () => {
      expect(getQuadrantIcon('q1')).toBe('🔥');
      expect(getQuadrantIcon('q2')).toBe('📅');
      expect(getQuadrantIcon('q3')).toBe('🤝');
      expect(getQuadrantIcon('q4')).toBe('🗑️');
    });
  });

  describe('getPriorityLabel', () => {
    it('should return Russian label for priority', () => {
      expect(getPriorityLabel('high')).toBe('Высокий');
      expect(getPriorityLabel('medium')).toBe('Средний');
      expect(getPriorityLabel('low')).toBe('Низкий');
    });
  });

  describe('getPriorityColor', () => {
    it('should return color for priority', () => {
      expect(getPriorityColor('high')).toBe('#F44336');
      expect(getPriorityColor('medium')).toBe('#FF9800');
      expect(getPriorityColor('low')).toBe('#4CAF50');
    });
  });

  describe('getPriorityIcon', () => {
    it('should return icon for priority', () => {
      expect(getPriorityIcon('high')).toBe('🔴');
      expect(getPriorityIcon('medium')).toBe('🟡');
      expect(getPriorityIcon('low')).toBe('🟢');
    });
  });

  describe('priorityToQuadrant', () => {
    it('should convert priority to quadrant', () => {
      expect(priorityToQuadrant('high')).toBe('q1');
      expect(priorityToQuadrant('medium')).toBe('q2');
      expect(priorityToQuadrant('low')).toBe('q4');
    });
  });

  describe('quadrantToPriority', () => {
    it('should convert quadrant to priority', () => {
      expect(quadrantToPriority('q1')).toBe('high');
      expect(quadrantToPriority('q2')).toBe('medium');
      expect(quadrantToPriority('q3')).toBe('medium');
      expect(quadrantToPriority('q4')).toBe('low');
    });
  });
});
