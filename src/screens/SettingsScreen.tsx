import React, { useState, useEffect } from 'react';
import { ScrollView, View, StyleSheet, Switch } from 'react-native';
import {
  List,
  Title,
  Caption,
  Divider,
  Snackbar,
  Icon,
  Chip,
} from 'react-native-paper';
import { AppSettings, Priority, PriorityMode, Category } from '../types/task';

const defaultSettings: AppSettings = {
  darkMode: false,
  notificationsEnabled: true,
  defaultCategory: 'personal',
  defaultPriority: 'medium',
  priorityMode: 'quadrant',
};

export const SettingsScreen: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [showSnack, setShowSnack] = useState(false);

  const loadSettings = async () => {
    // TODO: загрузка из AsyncStorage
    setSettings(defaultSettings);
  };

  const saveSettings = async () => {
    // TODO: сохранение в AsyncStorage
    setShowSnack(true);
  };

  // Загрузка настроек (заглушка для учебной версии)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSettings();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Настройки</Title>
        <Caption>Версия 1.0.0 (учебный проект)</Caption>
      </View>

      {/* Раздел: Внешний вид */}
      <List.Section>
        <List.Subheader>Внешний вид</List.Subheader>
        <List.Item
          title="Тёмная тема"
          left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
          right={(props) => (
            <Switch
              value={settings.darkMode}
              onValueChange={(v) => setSettings((s) => ({ ...s, darkMode: v }))}
              {...props}
            />
          )}
        />
      </List.Section>

      <Divider />

      {/* Раздел: Уведомления */}
      <List.Section>
        <List.Subheader>Уведомления</List.Subheader>
        <List.Item
          title="Напоминания"
          description="Push-уведомления о задачах"
          left={(props) => <List.Icon {...props} icon="bell" />}
          right={(props) => (
            <Switch
              value={settings.notificationsEnabled}
              onValueChange={(v) =>
                setSettings((s) => ({ ...s, notificationsEnabled: v }))
              }
              {...props}
            />
          )}
        />
        <List.Item
          title="Звук уведомлений"
          description="Звуковой сигнал при напоминании"
          left={(props) => <List.Icon {...props} icon="volume-high" />}
          right={(props) => (
            <Switch value={false} disabled {...props} />
          )}
        />
      </List.Section>

      <Divider />

      {/* Раздел: Приоритизация */}
      <List.Section>
        <List.Subheader>Приоритизация</List.Subheader>
        <List.Item
          title="Режим приоритета"
          description={settings.priorityMode === 'quadrant' ? 'Матрица Эйзенхауэра' : 'Классический (низкий/средний/высокий)'}
          left={(props) => <List.Icon {...props} icon={settings.priorityMode === 'quadrant' ? 'grid-large' : 'trending-up'} />}
        />
        <View style={styles.modeSelector}>
          <Chip
            selected={settings.priorityMode === 'classic'}
            onPress={() => setSettings((s) => ({ ...s, priorityMode: 'classic' }))}
            style={styles.modeChip}
          >
            Классический
          </Chip>
          <Chip
            selected={settings.priorityMode === 'quadrant'}
            onPress={() => setSettings((s) => ({ ...s, priorityMode: 'quadrant' }))}
            style={styles.modeChip}
          >
            Матрица
          </Chip>
        </View>
      </List.Section>

      <Divider />

      {/* Раздел: Данные */}
      <List.Section>
        <List.Subheader>Данные</List.Subheader>
        <List.Item
          title="Экспорт задач"
          description="Выгрузить в JSON"
          left={(props) => <List.Icon {...props} icon="download" />}
          onPress={() => {}}
        />
        <List.Item
          title="Импорт задач"
          description="Загрузить из JSON"
          left={(props) => <List.Icon {...props} icon="upload" />}
          onPress={() => {}}
        />
        <List.Item
          title="Очистить все задачи"
          description="Удалить все задачи безвозвратно"
          left={(props) => <List.Icon {...props} icon="delete-forever" color="#F44336" />}
          onPress={() => {}}
          titleStyle={{ color: '#F44336' }}
        />
      </List.Section>

      <Divider />

      {/* Раздел: О приложении */}
      <List.Section>
        <List.Subheader>О приложении</List.Subheader>
        <List.Item
          title="Учебный проект Todo"
          description="React Native + Expo"
          left={(props) => <List.Icon {...props} icon="information" />}
        />
        <List.Item
          title="Использованные технологии"
          description="TypeScript, React Native Paper, AsyncStorage"
          left={(props) => <List.Icon {...props} icon="code-braces" />}
        />
      </List.Section>

      <View style={styles.spacer} />

      {/* Кнопка сохранения */}
      <List.Item
        title="Сохранить настройки"
        left={(props) => <List.Icon {...props} icon="content-save" />}
        onPress={saveSettings}
      />

      {/* Snackbar */}
      <Snackbar
        visible={showSnack}
        onDismiss={() => setShowSnack(false)}
        duration={2000}
        action={{
          label: 'OK',
          onPress: () => setShowSnack(false),
        }}
      >
        Настройки сохранены
      </Snackbar>
    </ScrollView>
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
  },
  modeSelector: {
    flexDirection: 'row',
    gap: 8,
    paddingLeft: 56,
    paddingTop: 8,
  },
  modeChip: {
    marginRight: 0,
  },
  spacer: {
    height: 80,
  },
});
