import React, { useCallback } from 'react';
import { Alert, Platform, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ActivityIndicator, Portal, Dialog, Button, HelperText } from 'react-native-paper';
import { TaskForm } from '../components/TaskForm';
import { CreateTaskDto } from '../types/task';
import { useTasks } from '../context/TaskContext';
import { RootStackParamList } from '../types/navigation';

type CreateTaskScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CreateTask'>;

export const CreateTaskScreen: React.FC = () => {
  const navigation = useNavigation<CreateTaskScreenNavigationProp>();
  const { addTask } = useTasks();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showErrorDialog, setShowErrorDialog] = React.useState(false);
  const [priorityMode, setPriorityMode] = React.useState<'classic' | 'quadrant'>('quadrant');

  const handleSubmit = useCallback(
    async (dto: CreateTaskDto) => {
      setIsSubmitting(true);
      try {
        const task = await addTask(dto);
        if (task) {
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
    [addTask, navigation]
  );

  const handleCancel = useCallback(() => {
    if (isSubmitting) return;
    if (Platform.OS === 'android') {
      Alert.alert('Отменить создание?', 'Созданная задача будет удалена', [
        { text: 'Отмена', style: 'cancel' },
        { text: 'Отменить', onPress: () => navigation.goBack() },
      ]);
    } else {
      navigation.goBack();
    }
  }, [navigation, isSubmitting]);

  return (
    <View style={styles.container}>
      <TaskForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        priorityMode={priorityMode}
        onPriorityModeChange={setPriorityMode}
      />

      {/* Dialog ошибки */}
      <Portal>
        <Dialog visible={showErrorDialog} onDismiss={() => setShowErrorDialog(false)}>
          <Dialog.Title>Ошибка</Dialog.Title>
          <Dialog.Content>
            <HelperText type="error" numberOfLines={2}>
              Не удалось создать задачу. Попробуйте ещё раз.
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
          accessibilityLabel="Загрузка..."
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
  loader: {
    position: 'absolute',
    bottom: 100,
    left: '50%',
    marginLeft: -20,
  },
});
