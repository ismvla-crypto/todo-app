import React, { useEffect, useState, useCallback } from 'react';
import { Alert, Platform, View, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { Portal, Dialog, Button, HelperText } from 'react-native-paper';
import { TaskForm } from '../components/TaskForm';
import { UpdateTaskDto, CreateTaskDto, PriorityMode } from '../types/task';
import { useTasks } from '../context/TaskContext';
import { RootStackParamList } from '../types/navigation';
import * as storage from '../services/storage';

type EditTaskScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'EditTask'
>;

type EditTaskRouteProp = RouteProp<RootStackParamList, 'EditTask'>;

export const EditTaskScreen: React.FC = () => {
  const navigation = useNavigation<EditTaskScreenNavigationProp>();
  const route = useRoute<EditTaskRouteProp>();
  const taskId = route.params?.taskId;

  const { updateTask, loadTasks } = useTasks();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [priorityMode, setPriorityMode] = useState<PriorityMode>('quadrant');
  const [initialData, setInitialData] = useState<Partial<CreateTaskDto>>({});

  const loadTask = useCallback(async () => {
    try {
      const tasks = await storage.getTasks();
      const task = tasks.find((t) => t.id === taskId);
      if (!task) {
        Alert.alert('Задача не найдена', 'Задача могла быть удалена');
        navigation.goBack();
        return;
      }
      setInitialData({
        title: task.title,
        description: task.description,
        priority: task.priority,
        quadrant: task.quadrant,
        category: task.category,
      });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Ошибка загрузки задачи:', error);
      setShowErrorDialog(true);
    } finally {
      setIsLoading(false);
    }
  }, [taskId, navigation]);

  // Загружаем задачу для редактирования
  useEffect(() => {
    if (!taskId) {
      navigation.goBack();
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadTask();
  }, [taskId, loadTask, navigation]);

  const handleSubmit = useCallback(
    async (dto: CreateTaskDto) => {
      if (!taskId) return;
      setIsSubmitting(true);
      try {
        const updateDto: UpdateTaskDto = {
          title: dto.title,
          description: dto.description,
          priority: dto.priority,
          quadrant: dto.quadrant,
          category: dto.category,
        };
        const task = await updateTask(taskId, updateDto);
        if (task) {
          await loadTasks();
          navigation.goBack();
        } else {
          setShowErrorDialog(true);
        }
      } catch (error) {
        setShowErrorDialog(true);
      } finally {
        setIsSubmitting(false);
      }
    },
    [taskId, updateTask, navigation, loadTasks]
  );

  const handleCancel = useCallback(() => {
    if (isSubmitting) return;
    if (Platform.OS === 'android') {
      Alert.alert('Отменить редактирование?', 'Изменения будут потеряны', [
        { text: 'Отмена', style: 'cancel' },
        { text: 'Отменить', onPress: () => navigation.goBack() },
      ]);
    } else {
      navigation.goBack();
    }
  }, [navigation, isSubmitting]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TaskForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        initialData={initialData}
        priorityMode={priorityMode}
        onPriorityModeChange={setPriorityMode}
      />

      {/* Dialog ошибки */}
      <Portal>
        <Dialog visible={showErrorDialog} onDismiss={() => setShowErrorDialog(false)}>
          <Dialog.Title>Ошибка</Dialog.Title>
          <Dialog.Content>
            <HelperText type="error" numberOfLines={2}>
              Не удалось обновить задачу. Попробуйте ещё раз.
            </HelperText>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowErrorDialog(false)}>OK</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {isSubmitting && (
        <ActivityIndicator
          size="large"
          style={styles.loader}
          accessibilityLabel="Сохранение..."
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loader: {
    position: 'absolute',
    bottom: 100,
    left: '50%',
    marginLeft: -20,
  },
});
