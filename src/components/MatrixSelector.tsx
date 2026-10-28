import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Quadrant } from '../types/task';

interface QuadrantOption {
  id: Quadrant;
  title: string;
  subtitle: string;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: string;
}

const quadrantOptions: Record<Quadrant, QuadrantOption> = {
  q1: {
    id: 'q1',
    title: 'Сделай первым',
    subtitle: 'Срочное + Важное',
    color: '#FFF',
    bgColor: '#D32F2F',
    borderColor: '#B71C1C',
    icon: '🔥',
  },
  q2: {
    id: 'q2',
    title: 'Назначь план',
    subtitle: 'Не срочное + Важное',
    color: '#FFF',
    bgColor: '#1976D2',
    borderColor: '#0D47A1',
    icon: '📅',
  },
  q3: {
    id: 'q3',
    title: 'Поручить',
    subtitle: 'Срочное + Не важное',
    color: '#FFF',
    bgColor: '#F57C00',
    borderColor: '#E65100',
    icon: '🤝',
  },
  q4: {
    id: 'q4',
    title: 'Отложить',
    subtitle: 'Сделаю позже',
    color: '#FFF',
    bgColor: '#757575',
    borderColor: '#424242',
    icon: '⏳',
  },
};

interface MatrixSelectorProps {
  selectedQuadrant: Quadrant;
  onQuadrantSelect: (quadrant: Quadrant) => void;
}

export const MatrixSelector: React.FC<MatrixSelectorProps> = ({
  selectedQuadrant,
  onQuadrantSelect,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Матрица Эйзенхауэра</Text>
      <Text style={styles.description}>
        Распредели задачи по срочности и важности
      </Text>

      <View style={styles.matrix}>
        {/* Верхний ряд */}
        <View style={styles.row}>
          <Pressable
            style={[
              styles.quadrant,
              quadrantOptions[selectedQuadrant].bgColor ===
                quadrantOptions.q1.bgColor && styles.selected,
            ]}
            onPress={() => onQuadrantSelect('q1')}
            android_ripple={{ color: '#B71C1C' }}
          >
            <Text style={styles.quadrantIcon}>🔥</Text>
            <Text style={styles.quadrantTitle}>Сделай первым</Text>
            <Text style={styles.quadrantSub}>Срочное + Важное</Text>
          </Pressable>

          <Pressable
            style={[
              styles.quadrant,
              quadrantOptions[selectedQuadrant].bgColor ===
                quadrantOptions.q2.bgColor && styles.selected,
            ]}
            onPress={() => onQuadrantSelect('q2')}
            android_ripple={{ color: '#0D47A1' }}
          >
            <Text style={styles.quadrantIcon}>📅</Text>
            <Text style={styles.quadrantTitle}>Назначь план</Text>
            <Text style={styles.quadrantSub}>Не срочное + Важное</Text>
          </Pressable>
        </View>

        {/* Нижний ряд */}
        <View style={styles.row}>
          <Pressable
            style={[
              styles.quadrant,
              quadrantOptions[selectedQuadrant].bgColor ===
                quadrantOptions.q3.bgColor && styles.selected,
            ]}
            onPress={() => onQuadrantSelect('q3')}
            android_ripple={{ color: '#E65100' }}
          >
            <Text style={styles.quadrantIcon}>🤝</Text>
            <Text style={styles.quadrantTitle}>Поручить</Text>
            <Text style={styles.quadrantSub}>Срочное + Не важное</Text>
          </Pressable>

          <Pressable
            style={[
              styles.quadrant,
              quadrantOptions[selectedQuadrant].bgColor ===
                quadrantOptions.q4.bgColor && styles.selected,
            ]}
            onPress={() => onQuadrantSelect('q4')}
            android_ripple={{ color: '#424242' }}
          >
            <Text style={styles.quadrantIcon}>🗑️</Text>
            <Text style={styles.quadrantTitle}>Удалить</Text>
            <Text style={styles.quadrantSub}>Не срочное + Не важное</Text>
          </Pressable>
        </View>
      </View>

      {/* Легенда осей */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#D32F2F' }]} />
          <Text style={styles.legendText}>Срочное</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#1976D2' }]} />
          <Text style={styles.legendText}>Важное</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#757575' }]} />
          <Text style={styles.legendText}>Не важное</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
  },
  matrix: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  row: {
    flexDirection: 'row',
  },
  quadrant: {
    flex: 1,
    padding: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  selected: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  quadrantIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  quadrantTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
  },
  quadrantSub: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    marginTop: 2,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 12,
    color: '#555',
  },
});
