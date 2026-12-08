import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Button, Divider, HelperText, ToggleButton } from 'react-native-paper';
import { CreateTaskDto, Priority, Quadrant, Category, PriorityMode } from '../types/task';
import { MatrixSelector } from './MatrixSelector';

interface TaskFormProps {
  onSubmit: (task: CreateTaskDto) => void;
  onCancel: () => void;
  initialData?: Partial<CreateTaskDto>;
  priorityMode?: PriorityMode;
  onPriorityModeChange?: (mode: PriorityMode) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  onSubmit,
  onCancel,
  initialData = {},
  priorityMode = 'quadrant',
  onPriorityModeChange,
}) => {
  const [title, setTitle] = useState(initialData.title ?? '');
  const [description, setDescription] = useState(initialData.description ?? '');
  const [priority, setPriority] = useState<Priority>(initialData.priority ?? 'medium');
  const [quadrant, setQuadrant] = useState<Quadrant>(initialData.quadrant ?? 'q2');
  const [category, setCategory] = useState<Category>(initialData.category ?? 'personal');
  const [errors, setErrors] = useState<{ title?: string }>({});

  const priorities: { value: Priority; label: string; color: string; icon: string }[] = [
    { value: 'low', label: 'Низкий', color: '#4CAF50', icon: '🟢' },
    { value: 'medium', label: 'Средний', color: '#FF9800', icon: '🟡' },
    { value: 'high', label: 'Высокий', color: '#F44336', icon: '🔴' },
  ];

  const categories: { value: Category; label: string; icon: string }[] = [
    { value: 'work', label: 'Работа', icon: 'briefcase' },
    { value: 'personal', label: 'Личное', icon: 'account' },
    { value: 'shopping', label: 'Покупки', icon: 'cart' },
    { value: 'health', label: 'Здоровье', icon: 'heart' },
    { value: 'other', label: 'Другое', icon: 'dots-circle' },
  ];

  const handleSubmit = () => {
    if (!title.trim()) {
      setErrors({ title: 'Поле "Название" обязательно' });
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      quadrant,
      category,
    });
  };

  const handleModeToggle = () => {
    const newMode = priorityMode === 'classic' ? 'quadrant' : 'classic';
    onPriorityModeChange?.(newMode);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Название *</Text>
      <TextInput
        style={[styles.input, errors.title && styles.inputError]}
        placeholder="Введите название задачи"
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (errors.title) setErrors({});
        }}
        autoFocus
      />
      <HelperText type="error" visible={!!errors.title}>
        {errors.title}
      </HelperText>

      <Text style={styles.label}>Описание</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Добавьте описание (необязательно)"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
      />

      <Divider style={styles.divider} />

      {/* Переключатель режима приоритета */}
      <View style={styles.modeToggle}>
        <Text style={styles.label}>Приоритет:</Text>
        <View style={styles.toggleGroup}>
          <ToggleButton.Group
            onValueChange={handleModeToggle}
            value={priorityMode}
          >
            {React.createElement(ToggleButton, {
              key: 'classic',
              icon: 'trending-up',
              onPress: handleModeToggle,
            }, 'Классический')}
            {React.createElement(ToggleButton, {
              key: 'quadrant',
              icon: 'grid-large',
              onPress: handleModeToggle,
            }, 'Матрица')}
          </ToggleButton.Group>
        </View>
      </View>

      {priorityMode === 'classic' && (
        <View style={styles.section}>
          <Text style={styles.label}>Уровень приоритета</Text>
          <View style={styles.priorityRow}>
            {priorities.map((p) => (
              <TouchableOpacity
                key={p.value}
                style={[
                  styles.priorityChip,
                  priority === p.value && { backgroundColor: p.color },
                ]}
                onPress={() => setPriority(p.value)}
              >
                <View>
                  <Text style={{ fontSize: 16 }}>{p.icon}</Text>
                  <Text
                    style={[
                      styles.priorityChipText,
                      priority === p.value && styles.priorityChipTextActive,
                    ]}
                  >
                    {p.label}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {priorityMode === 'quadrant' && (
        <View style={styles.section}>
          {/* Матрица Эйзенхауэра */}
          <MatrixSelector
            selectedQuadrant={quadrant}
            onQuadrantSelect={setQuadrant}
          />
        </View>
      )}

      <Divider style={styles.divider} />

      {/* Категория */}
      <Text style={styles.label}>Категория</Text>
      <View style={styles.optionRow}>
        {categories.map((c) => (
          <TouchableOpacity
            key={c.value}
            style={[
              styles.categoryChip,
              category === c.value && styles.categoryChipActive,
            ]}
            onPress={() => setCategory(c.value)}
          >
            <View>
              <Text
                style={[
                  styles.categoryChipText,
                  category === c.value && styles.categoryChipTextActive,
                ]}
              >
                {c.label}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <Button mode="outlined" onPress={onCancel} style={styles.cancelButton}>
          Отмена
        </Button>
        <Button mode="contained" onPress={handleSubmit}>
          {initialData.title ? 'Сохранить' : 'Создать'}
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  inputError: {
    borderColor: '#F44336',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  divider: {
    marginVertical: 20,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modeToggle: {
    marginBottom: 12,
  },
  toggleGroup: {
    flexDirection: 'row',
    marginTop: 8,
  },
  toggleActive: {
    backgroundColor: '#2196F3',
  },
  toggleInactive: {
    backgroundColor: '#f5f5f5',
  },
  section: {
    marginBottom: 8,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  priorityChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: '#f0f0f0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priorityChipText: {
    fontSize: 14,
    color: '#555',
  },
  priorityChipTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  categoryChipActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#555',
  },
  categoryChipTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 30,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
  },
});
