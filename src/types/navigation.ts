import { NavigatorScreenParams } from '@react-navigation/native';

// Типы для навигации
export type RootStackParamList = {
  Main: undefined;
  CreateTask: undefined;
  EditTask: { taskId: string };
  TaskDetail: { taskId: string };
  Settings: undefined;
};

// Экраны с параметрами
export type TaskDetailScreenProps = {
  route: { params: { taskId: string } };
};

export type EditTaskScreenProps = {
  route: { params: { taskId: string } };
};
