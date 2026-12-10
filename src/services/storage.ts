import * as FileSystem from 'expo-file-system';
import { Task, CreateTaskDto, UpdateTaskDto, Quadrant, Priority } from '../types/task';

const STORAGE_KEY = 'todo_tasks';

// ========== CRUD операции ==========

/** Получить все задачи */
export const getTasks = async (): Promise<Task[]> => {
  try {
    const uri = FileSystem.cacheDirectory + STORAGE_KEY;
    const data = await FileSystem.readAsStringAsync(uri);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Ошибка при получении задач:', error);
    return [];
  }
};

/** Создать новую задачу */
export const createTask = async (taskDto: CreateTaskDto): Promise<Task> => {
  // Автоматически маппим priority в quadrant
  const quadrantMap: Record<Priority, Quadrant> = {
    high: 'q1',
    medium: 'q2',
    low: 'q4',
  };

  const task: Task = {
    id: Date.now().toString(),
    title: taskDto.title,
    description: taskDto.description,
    completed: false,
    category: taskDto.category,
    priority: taskDto.priority,
    quadrant: taskDto.quadrant || quadrantMap[taskDto.priority],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (taskDto.reminderDate) {
    (task as unknown as Record<string, unknown>).reminderDate = new Date(taskDto.reminderDate);
  }

  const existingTasks = await getTasks();
  const updatedTasks = [task, ...existingTasks];

  const uri = FileSystem.cacheDirectory + STORAGE_KEY;
  await FileSystem.writeAsStringAsync(uri, JSON.stringify(updatedTasks));
  return task;
};

/** Обновить задачу */
export const updateTask = async (
  id: string,
  updates: UpdateTaskDto
): Promise<Task | null> => {
  const tasks = await getTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) return null;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { reminderDate: _rd, ...safeUpdates } = updates;
  tasks[index] = {
    ...tasks[index],
    ...safeUpdates,
    updatedAt: new Date().toISOString(),
  } as Task;

  const uri = FileSystem.cacheDirectory + STORAGE_KEY;
  await FileSystem.writeAsStringAsync(uri, JSON.stringify(tasks));
  return tasks[index];
};

/** Удалить задачу */
export const deleteTask = async (id: string): Promise<boolean> => {
  const tasks = await getTasks();
  const filtered = tasks.filter((t) => t.id !== id);

  if (filtered.length === tasks.length) return false;

  const uri = FileSystem.cacheDirectory + STORAGE_KEY;
  await FileSystem.writeAsStringAsync(uri, JSON.stringify(filtered));
  return true;
};

/** Переключить статус задачи */
export const toggleTaskCompletion = async (id: string): Promise<Task | null> => {
  const tasks = await getTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) return null;

  task.completed = !task.completed;
  task.updatedAt = new Date().toISOString();

  const uri = FileSystem.cacheDirectory + STORAGE_KEY;
  await FileSystem.writeAsStringAsync(uri, JSON.stringify(tasks));
  return task;
};

/** Очистить все задачи */
export const clearAllTasks = async (): Promise<void> => {
  const uri = FileSystem.cacheDirectory + STORAGE_KEY;
  await FileSystem.writeAsStringAsync(uri, JSON.stringify([]));
};
