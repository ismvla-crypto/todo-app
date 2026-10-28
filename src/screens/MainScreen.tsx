import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { FAB, Title, Chip, IconButton, Searchbar } from 'react-native-paper';
import { Task, Quadrant, Priority, TaskFilter } from '../types/task';
import { TaskItem } from '../components/TaskItem';
import { EmptyState } from './EmptyState';
import { useTasks } from '../context/TaskContext';

// Mock data for learning purposes
const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Подготовить презентацию',
    description: 'Для совещания завтра',
    completed: false,
    category: 'work',
    priority: 'high',
    quadrant: 'q1',
    createdAt: '2026-10-19T10:00:00Z',
  },
  {
    id: '2',
    title: 'Изучить React Native',
    description: 'Документация и примеры',
    completed: false,
    category: 'personal',
    priority: 'medium',
    quadrant: 'q2',
    createdAt: '2026-10-19T11:00:00Z',
  },
  {
    id: '3',
    title: 'Сдать анализ крови',
    description: 'Утром натощак',
    completed: true,
    category: 'health',
    priority: 'low',
    quadrant: 'q1',
    createdAt: '2026-10-18T08:00:00Z',
  },
];

const quadrantColors: Record<Quadrant, string> = {
  q1: '#D32F2F',
  q2: '#1976D2',
  q3: '#F57C00',
  q4: '#757575',
};

const quadrantLabels: Record<Quadrant, string> = {
  q1: '🔥 Сделай первым',
  q2: '📅 Назначь план',
  q3: '🤝 Поручить',
  q4: '🗑️ Удалить',
};

export const MainScreen: React.FC = () => {
  const { state, toggleTask, deleteTask, setFilter, setSort, setSearch } = useTasks();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const activeCount = state.tasks.filter((t) => !t.completed).length;
  const completedCount = state.tasks.filter((t) => t.completed).length;

  const filteredTasks = state.tasks
    .filter((task) => {
      if (state.filter === 'active') return !task.completed;
      if (state.filter === 'completed') return task.completed;
      return true;
    })
    .filter((task) =>
      task.title.toLowerCase().includes(state.searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      // Приоритет сортировки: сначала по режиму приоритета
      // В режиме quadrant — сортируем по квадрантам (Q1 > Q2 > Q3 > Q4)
      // В режиме classic — сортируем по priority (high > medium > low)
      const quadrantOrder: Record<Quadrant, number> = { q1: 0, q2: 1, q3: 2, q4: 3 };
      const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

      // Квадранты имеют больший приоритет в сортировке
      const quadDiff = quadrantOrder[a.quadrant] - quadrantOrder[b.quadrant];
      if (quadDiff !== 0) return quadDiff;

      // Затем по дате
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <View style={styles.container}>
      {/* Заголовок */}
      <View style={styles.header}>
        <Title style={styles.title}>Мои задачи</Title>
        <View style={styles.badgeRow}>
          <Chip compact style={styles.badge}>
            Все {state.tasks.length}
          </Chip>
          <Chip compact style={styles.badge}>
            Активные {activeCount}
          </Chip>
          <Chip compact style={styles.badge}>
            Выполнено {completedCount}
          </Chip>
        </View>
      </View>

      {/* Поиск */}
      <Searchbar
        placeholder="Поиск задач..."
        value={state.searchQuery}
        onChangeText={setSearch}
        style={styles.searchBar}
      />

      {/* Фильтры по статусу */}
      <View style={styles.filterRow}>
        {(['all', 'active', 'completed'] as TaskFilter[]).map((f) => (
          <Chip
            key={f}
            selected={state.filter === f}
            onPress={() => setFilter(f)}
            style={styles.filterChip}
          >
            {f === 'all' ? 'Все' : f === 'active' ? 'Активные' : 'Выполненные'}
          </Chip>
        ))}
      </View>

      {/* Фильтры по квадрантам */}
      <View style={styles.quadrantFilterRow}>
        {(['q1', 'q2', 'q3', 'q4'] as Quadrant[]).map((q) => (
          <Chip
            key={q}
            selected={false}
            onPress={() => {}}
            style={[
              styles.quadrantFilterChip,
              { backgroundColor: quadrantColors[q] + '20' },
            ]}
          >
            <Text style={{ fontSize: 10, color: quadrantColors[q] }}>
              {quadrantLabels[q]}
            </Text>
          </Chip>
        ))}
      </View>

      {/* Список задач */}
      {filteredTasks.length > 0 ? (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={toggleTask}
              onEdit={() => {}}
              onDelete={(id) => {
                Alert.alert('Удалить задачу?', 'Это действие нельзя отменить.', [
                  { text: 'Отмена', style: 'cancel' },
                  {
                    text: 'Удалить',
                    style: 'destructive',
                    onPress: () => deleteTask(id),
                  },
                ]);
              }}
            />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={<EmptyState filter={state.filter} />}
        />
      ) : (
        <EmptyState filter={state.filter} />
      )}

      {/* FAB для создания задачи */}
      <FAB
        style={styles.fab}
        icon="plus"
        label="Добавить задачу"
        onPress={() => Alert.alert('Создание задачи', 'Здесь будет экран создания')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    marginRight: 0,
  },
  searchBar: {
    margin: 8,
    elevation: 2,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  filterChip: {
    marginRight: 0,
  },
  quadrantFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    gap: 4,
  },
  quadrantFilterChip: {
    marginRight: 0,
    height: 24,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    paddingHorizontal: 8,
  },
  sortText: {
    fontSize: 12,
    color: '#666',
  },
  list: {
    paddingBottom: 100,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2196F3',
  },
});
