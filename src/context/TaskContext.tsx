import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Task, CreateTaskDto, UpdateTaskDto, TaskFilter, TaskSortBy } from '../types/task';
import * as storage from '../services/storage';

// ========== Types ==========

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  filter: TaskFilter;
  sortBy: TaskSortBy;
  searchQuery: string;
}

type TaskAction =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; payload: Task[] }
  | { type: 'LOAD_ERROR'; payload: string }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_FILTER'; payload: TaskFilter }
  | { type: 'SET_SORT'; payload: TaskSortBy }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'RESET' };

// ========== Reducer ==========

const initialState: TaskState = {
  tasks: [],
  isLoading: false,
  error: null,
  filter: 'all',
  sortBy: 'date',
  searchQuery: '',
};

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, isLoading: true };

    case 'LOAD_SUCCESS':
      return { ...state, isLoading: false, tasks: action.payload };

    case 'LOAD_ERROR':
      return { ...state, isLoading: false, error: action.payload };

    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };

    case 'SET_FILTER':
      return { ...state, filter: action.payload };

    case 'SET_SORT':
      return { ...state, sortBy: action.payload };

    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };

    case 'RESET':
      return { ...initialState };

    default:
      return state;
  }
}

// ========== Context ==========

interface TaskContextType {
  state: TaskState;
  // CRUD actions
  loadTasks: () => Promise<void>;
  addTask: (dto: CreateTaskDto) => Promise<Task | null>;
  updateTask: (id: string, dto: UpdateTaskDto) => Promise<Task | null>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<boolean>;
  // Filter actions
  setFilter: (filter: TaskFilter) => void;
  setSort: (sortBy: TaskSortBy) => void;
  setSearch: (query: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

// ========== Provider ==========

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // CRUD actions
  const loadTasks = async () => {
    dispatch({ type: 'LOAD_START' });
    try {
      const tasks = await storage.getTasks();
      dispatch({ type: 'LOAD_SUCCESS', payload: tasks });
    } catch (error) {
      dispatch({
        type: 'LOAD_ERROR',
        payload: 'Не удалось загрузить задачи',
      });
    }
  };

  const addTask = async (dto: CreateTaskDto) => {
    try {
      const task = await storage.createTask(dto);
      dispatch({ type: 'ADD_TASK', payload: task });
      return task;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Ошибка при создании задачи:', error);
      return null;
    }
  };

  const updateTask = async (id: string, dto: UpdateTaskDto) => {
    try {
      const task = await storage.updateTask(id, dto);
      if (task) {
        dispatch({ type: 'UPDATE_TASK', payload: task });
      }
      return task;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Ошибка при обновлении задачи:', error);
      return null;
    }
  };

  const toggleTask = async (id: string) => {
    try {
      const task = await storage.toggleTaskCompletion(id);
      if (task) {
        dispatch({ type: 'UPDATE_TASK', payload: task });
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Ошибка при переключении задачи:', error);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const success = await storage.deleteTask(id);
      if (success) {
        dispatch({ type: 'DELETE_TASK', payload: id });
      }
      return success;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Ошибка при удалении задачи:', error);
      return false;
    }
  };

  // Загрузка задач при инициализации
  useEffect(() => {
    loadTasks();
  }, []);

  const value: TaskContextType = {
    state,
    loadTasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    setFilter: (filter: TaskFilter) => dispatch({ type: 'SET_FILTER', payload: filter }),
    setSort: (sortBy: TaskSortBy) => dispatch({ type: 'SET_SORT', payload: sortBy }),
    setSearch: (query: string) => dispatch({ type: 'SET_SEARCH', payload: query }),
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

// ========== Hook ==========

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
};
