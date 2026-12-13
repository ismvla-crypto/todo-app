import React, { useCallback, useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, Platform as RnPlatform, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Portal, Dialog, Button, HelperText, ProgressBar, Text as PaperText } from 'react-native-paper';
import { TaskForm } from '../components/TaskForm';
import { CreateTaskDto, PriorityMode } from '../types/task';
import { useTasks } from '../context/TaskContext';
import { RootStackParamList } from '../types/navigation';

type CreateTaskScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CreateTask'>;

export const CreateTaskScreen: React.FC = () => {
  const navigation = useNavigation<CreateTaskScreenNavigationProp>();
  const { addTask } = useTasks();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [errorDetails, setErrorDetails] = useState('');
  const [priorityMode, setPriorityMode] = useState<PriorityMode>('quadrant');

  // Сохраняем черновик при уходе с экрана
  useFocusEffect(
    useCallback(() => {
      return () => {
        // При уходе сохраняем черновик
        try {
          const draft = {
            priorityMode,
            timestamp: Date.now(),
          };
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (global as any).__createTaskDraft = draft;
        } catch {
          // ignore
        }
      };
    }, [priorityMode])
  );

  const showError = useCallback((message: string, details?: string) => {
    setErrorDetails(details || '');
    setShowErrorDialog(true);
  }, []);

  const handleSubmit = useCallback(
    async (dto: CreateTaskDto) => {
      if (isSubmitting) return;
      
      setIsSubmitting(true);
      setSubmitProgress(20);

      try {
        setSubmitProgress(40);
        
        const task = await addTask(dto);
        
        setSubmitProgress(80);
        
        if (task) {
          setSubmitProgress(100);
          setTimeout(() => navigation.goBack(), 200);
        } else {
          throw new Error('Задача не создана');
        }
      } catch (error) {
        const message = 'Не удалось создать задачу';
        const details = error instanceof Error ? error.message : 'Проверьте подключение к хранилищу';
        showError(message, details);
        setIsSubmitting(false);
        setSubmitProgress(0);
      }
    },
    [addTask, navigation, isSubmitting, showError]
  );

  const handleCancel = useCallback(() => {
    if (isSubmitting) return;
    
    Alert.alert(
      'Отменить создание?',
      'Все введённые данные будут потеряны',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Отменить',
          style: 'destructive',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  }, [navigation, isSubmitting]);

  const handleDismissError = useCallback(() => {
    setShowErrorDialog(false);
    setErrorDetails('');
  }, []);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={RnPlatform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TaskForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          priorityMode={priorityMode}
          onPriorityModeChange={setPriorityMode}
        />
      </ScrollView>

      {/* Прогресс-бар загрузки */}
      {isSubmitting && (
        <ProgressBar
          progress={submitProgress / 100}
          color="#2196F3"
          style={styles.progressBar}
        />
      )}

      {/* Dialog ошибки */}
      <Portal>
        <Dialog visible={showErrorDialog} onDismiss={handleDismissError}>
          <Dialog.Title>Ошибка создания задачи</Dialog.Title>
          <Dialog.Content>
            <PaperText variant="bodyMedium" style={{ marginBottom: 8 }}>
              Не удалось сохранить задачу
            </PaperText>
            {errorDetails ? (
              <HelperText type="error" numberOfLines={3}>
                {errorDetails}
              </HelperText>
            ) : null}
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={handleDismissError}>OK</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  progressBar: {
    height: 3,
    backgroundColor: '#f0f0f0',
  },
});
