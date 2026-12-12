import { Task, CreateTaskDto, UpdateTaskDto, Quadrant, Priority } from '../types/task';

const STORAGE_KEY = 'todo_tasks';

// ========== Helpers ==========

/** Lazy load expo-file-system with safe access */
function getFileSystem(): unknown {
  try {
    return require('expo-file-system');
  } catch {
    return null;
  }
}

/** Safe cache directory getter */
function getCacheDirectory(): string | null {
  const fs = getFileSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const anyFs = fs as any;
  return anyFs != null && anyFs.cacheDirectory != null ? anyFs.cacheDirectory : null;
}

/** Safe write to storage */
async function safeWrite(data: string): Promise<boolean> {
  const cacheDir = getCacheDirectory();
  if (cacheDir == null) {
    return false;
  }
  try {
    const FileSystem = getFileSystem();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const anyFs = FileSystem as any;
    const uri = cacheDir + STORAGE_KEY;
    await anyFs.writeAsStringAsync(uri, data);
    return true;
  } catch {
    return false;
  }
}

// ========== CRUD операции ==========

/** Получить все задачи */
export const getTasks = async (): Promise<Task[]> => {
  const cacheDir = getCacheDirectory();
  if (cacheDir == null) {
    return [];
  }
  try {
    const FileSystem = getFileSystem();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const anyFs = FileSystem as any;
    const uri = cacheDir + STORAGE_KEY;
    const data = await anyFs.readAsStringAsync(uri);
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

  await safeWrite(JSON.stringify(updatedTasks));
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

  await safeWrite(JSON.stringify(tasks));
  return tasks[index];
};

/** Удалить задачу */
export const deleteTask = async (id: string): Promise<boolean> => {
  const tasks = await getTasks();
  const filtered = tasks.filter((t) => t.id !== id);

  if (filtered.length === tasks.length) return false;

  await safeWrite(JSON.stringify(filtered));
  return true;
};

/** Переключить статус задачи */
export const toggleTaskCompletion = async (id: string): Promise<Task | null> => {
  const tasks = await getTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) return null;

  task.completed = !task.completed;
  task.updatedAt = new Date().toISOString();

  await safeWrite(JSON.stringify(tasks));
  return task;
};

/** Очистить все задачи */
export const clearAllTasks = async (): Promise<void> => {
  await safeWrite(JSON.stringify([]));
};
