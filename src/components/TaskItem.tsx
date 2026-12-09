import React, { useRef } from 'react';
import {
  View,
  Text,
  Animated,
  Pressable,
  StyleSheet,
} from 'react-native';
import { IconButton, Chip } from 'react-native-paper';
import { Task, Quadrant, Priority } from '../types/task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const quadrantConfig: Record<Quadrant, { color: string; label: string; icon: string }> = {
  q1: { color: '#D32F2F', label: 'Сделай первым', icon: '🔥' },
  q2: { color: '#1976D2', label: 'Назначь план', icon: '📅' },
  q3: { color: '#F57C00', label: 'Поручить', icon: '🤝' },
  q4: { color: '#757575', label: 'Удалить', icon: '🗑️' },
};

const priorityConfig: Record<Priority, { color: string; icon: string }> = {
  high: { color: '#F44336', icon: '🔴' },
  medium: { color: '#FF9800', icon: '🟡' },
  low: { color: '#4CAF50', icon: '🟢' },
};

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onEdit,
  onDelete,
}) => {
  /* eslint-disable react-hooks/refs */
  const slideAnim = useRef(new Animated.Value(0)).current;
  /* eslint-enable react-hooks/refs */
  const quadrant = quadrantConfig[task.quadrant];
  const priority = priorityConfig[task.priority];

  const handleDelete = () => {
    Animated.timing(slideAnim, {
      toValue: -100,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      onDelete(task.id);
    });
  };

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateX: slideAnim }] }]}
    >
      <View style={styles.row}>
        {/* Чекбокс */}
        <Pressable onPress={() => onToggle(task.id)}>
          <View
            style={[
              styles.checkbox,
              { borderColor: quadrant.color },
              task.completed && styles.checkboxCompleted,
            ]}
          >
            {task.completed && (
              <View style={[styles.check, { backgroundColor: quadrant.color }]} />
            )}
          </View>
        </Pressable>

        {/* Контент задачи */}
        <View style={styles.content}>
          <Text
            style={[styles.title, task.completed && styles.completedTitle]}
            numberOfLines={1}
          >
            {task.title}
          </Text>

          {task.description && (
            <Text
              style={[styles.description, task.completed && styles.completedText]}
              numberOfLines={2}
            >
              {task.description}
            </Text>
          )}

          {/* Priority и Quadrant */}
          <View style={styles.metaRow}>
            {/* Индикатор priority */}
            <View style={styles.priorityIndicator}>
              <View
                style={[
                  styles.priorityDot,
                  { backgroundColor: priority.color },
                ]}
              />
              <Text style={[styles.priorityText, { color: priority.color }]}>
                {priority.icon}
              </Text>
            </View>

            {/* Квадрант */}
            <Chip
              compact
              style={[styles.quadrantChip, { backgroundColor: quadrant.color + '20' }]}
              icon={() => <Text style={{ fontSize: 10 }}>{quadrant.icon}</Text>}
            >
              <Text style={[styles.quadrantText, { color: quadrant.color }]}>
                {quadrant.label}
              </Text>
            </Chip>
          </View>
        </View>

        {/* Кнопки действий */}
        <View style={styles.actions}>
          <IconButton
            icon="pencil"
            size={20}
            onPress={() => onEdit(task)}
            iconColor="#555"
          />
          <IconButton
            icon="delete"
            size={20}
            onPress={handleDelete}
            iconColor="#F44336"
          />
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#E0E0E0',
  },
  check: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  content: {
    flex: 1,
    marginLeft: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  completedText: {
    color: '#bbb',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  priorityIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '600',
  },
  quadrantChip: {
    height: 22,
  },
  quadrantText: {
    fontSize: 11,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
