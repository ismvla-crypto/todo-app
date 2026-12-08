import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { IconButton, MD3LightTheme as DefaultTheme, Portal } from 'react-native-paper';
import { TaskProvider } from './src/context/TaskContext';
import { MainScreen } from './src/screens/MainScreen';
import { CreateTaskScreen } from './src/screens/CreateTaskScreen';
import { EditTaskScreen } from './src/screens/EditTaskScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { RootStackParamList } from './src/types/navigation';

const paperTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2196F3',
    accent: '#FF9800',
  },
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// Главный tab с MainScreen
const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
      }}
    >
      <Tab.Screen
        name="Main"
        component={MainScreen}
        options={{
          title: 'Задачи',
          tabBarIcon: ({ color, size }) => (
            <IconButton icon="clipboard-list" size={24} iconColor={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Настройки',
          tabBarIcon: ({ color, size }) => (
            <IconButton icon="cog" size={24} iconColor={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <TaskProvider>
        <NavigationContainer theme={paperTheme as any}>
          <StatusBar style="auto" />
          <Stack.Navigator
            screenOptions={{
              headerTitleStyle: { fontWeight: 'bold' },
              headerTintColor: '#2196F3',
            }}
          >
            <Stack.Screen
              name="Main"
              component={MainTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="CreateTask"
              component={CreateTaskScreen}
              options={{ title: 'Новая задача' }}
            />
            <Stack.Screen
              name="EditTask"
              component={EditTaskScreen}
              options={{ title: 'Редактирование' }}
            />
          </Stack.Navigator>
          <Portal />
        </NavigationContainer>
      </TaskProvider>
    </SafeAreaProvider>
  );
}
