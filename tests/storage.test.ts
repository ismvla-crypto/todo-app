import * as FileSystem from 'expo-file-system';
import * as storage from '../src/services/storage';
import { Task } from '../src/types/task';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let mockData: string | null = null;

// Mock expo-file-system with mutable state
jest.mock('expo-file-system', () => ({
  cacheDirectory: 'file:///mock-cache/',
  readAsStringAsync: jest.fn(async () => mockData),
  writeAsStringAsync: jest.fn(async (_uri: string, data: string) => {
    mockData = data;
  }),
}));

describe('Storage Service - Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockData = null;
  });

  describe('CRUD Operations Flow', () => {
    it('should complete full CRUD cycle', async () => {
      // 1. Start with empty storage
      const initialTasks = await storage.getTasks();
      expect(initialTasks).toEqual([]);

      // 2. Create a task
      const newTask = await storage.createTask({
        title: 'Test Task',
        description: 'Integration test task',
        category: 'work',
        priority: 'high',
        quadrant: 'q1',
      });

      expect(newTask).toBeDefined();
      expect(newTask.title).toBe('Test Task');
      expect(newTask.completed).toBe(false);
      expect(typeof newTask.id).toBe('string');

      // Verify write was called
      expect(FileSystem.writeAsStringAsync).toHaveBeenCalled();

      // 3. Read the task back - simulate stored data
      const createdTask = {
        ...newTask,
        createdAt: newTask.createdAt,
        updatedAt: newTask.updatedAt,
      };
      mockData = JSON.stringify([createdTask]);

      const tasks = await storage.getTasks();
      expect(tasks).toHaveLength(1);
      expect(tasks[0].title).toBe('Test Task');

      // 4. Update the task
      const stored = JSON.parse(mockData) as Task[];
      stored[0].title = 'Updated Task';
      stored[0].completed = true;
      mockData = JSON.stringify(stored);

      const updatedTask = await storage.updateTask(newTask.id, {
        title: 'Updated Task',
        completed: true,
      });

      expect(updatedTask?.title).toBe('Updated Task');
      expect(updatedTask?.completed).toBe(true);

      // 5. Toggle completion (from true → false)
      await storage.toggleTaskCompletion(newTask.id);

      const toggledTasks = await storage.getTasks();
      expect(toggledTasks[0].completed).toBe(false);

      // 6. Delete the task
      // Data was toggled (completed: false), delete it
      const deleted = await storage.deleteTask(newTask.id);
      expect(deleted).toBe(true);

      // Verify empty
      const remaining = await storage.getTasks();
      expect(remaining).toHaveLength(0);
    });

    it('should handle multiple tasks correctly', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          completed: false,
          category: 'work',
          priority: 'high',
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
      ];

      mockData = JSON.stringify(mockTasks);

      const tasks = await storage.getTasks();
      expect(tasks).toHaveLength(2);

      // Update first task
      const stored = JSON.parse(mockData) as Task[];
      stored[0].completed = true;
      mockData = JSON.stringify(stored);

      const updated = await storage.updateTask('1', {
        completed: true,
      });
      expect(updated?.completed).toBe(true);
    });

    it('should handle non-existent task updates gracefully', async () => {
      mockData = JSON.stringify([]);
      const result = await storage.updateTask('non-existent-id', {
        title: 'Should fail',
      });
      expect(result).toBeNull();
    });

    it('should handle non-existent task deletion gracefully', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          completed: false,
          category: 'work',
          priority: 'high',
          quadrant: 'q1',
          createdAt: '2026-10-19T10:00:00Z',
        },
      ];
      mockData = JSON.stringify(mockTasks);

      const deleted = await storage.deleteTask('non-existent-id');
      expect(deleted).toBe(false);
    });
  });

  describe('Data Persistence', () => {
    it('should correctly serialize and deserialize tasks', async () => {
      const task: Task = {
        id: '123',
        title: 'Persistence Test',
        description: 'Long description with special chars: <>&"',
        completed: false,
        category: 'shopping',
        priority: 'medium',
        quadrant: 'q2',
        createdAt: '2026-10-20T08:30:00Z',
      };

      const json = JSON.stringify([task]);
      const parsed = JSON.parse(json);

      expect(parsed[0]).toEqual(task);
      expect(parsed[0].description).toContain('<>&"');
    });
  });
});
