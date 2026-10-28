import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';
import { TaskFilter } from '../types/task';

interface EmptyStateProps {
  filter: TaskFilter;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ filter }) => {
  const getMessage = () => {
    switch (filter) {
      case 'active':
        return 'Нет активных задач';
      case 'completed':
        return 'Нет выполненных задач';
      default:
        return 'Список задач пуст';
    }
  };

  const getSubMessage = () => {
    switch (filter) {
      case 'active':
        return 'Все задачи выполнены! 🎉';
      case 'completed':
        return 'Выполните хотя бы одну задачу';
      default:
        return 'Нажмите «+», чтобы добавить задачу';
    }
  };

  return (
    <View style={styles.container}>
      <IconButton
        icon="clipboard-outline"
        size={80}
        iconColor="#ccc"
        style={styles.icon}
      />
      <Text style={styles.title}>{getMessage()}</Text>
      <Text style={styles.subtitle}>{getSubMessage()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  icon: {
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#888',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 4,
  },
});
