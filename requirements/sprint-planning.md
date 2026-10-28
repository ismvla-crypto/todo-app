# Sprint Planning: Game Session

**Sprint 1: «Первый запуск»**
**Дата:** 2026-10-20
**Время:** 2 часа
**Участники:** Dev (you), PO (you), SM (you)

---

## Част 1: Что будем делать? (Product Discussion)

### Product Goal для Sprint 1:
> Пользователь может открыть приложение, увидеть пустой список и создать первую задачу

### Какие User Stories подходят?

| Story | Приоритет (MoSCoW) | Points | Почему подходит для Sprint 1? |
|-------|-------------------|--------|------------------------------|
| US-001: Создание задачи | Must Have | 5 | 🔴 Базовая функция без неё приложение бесполезно |
| US-002: Просмотр списка | Must Have | 3 | 🔴 Пользователь должен видеть результат |
| US-003: Обновление статуса | Must Have | 2 | 🟡 Желательно, но можно в Sprint 2 (просто чекбокс) |
| US-004: Удаление | Must Have | 3 | 🟡 Можно в Sprint 2 (сначала создать → потом удалять) |
| US-005: Редактирование | Should Have | 5 | 🟢 Нет, требует больше времени |
| US-006: Фильтрация | Must Have | 3 | 🟢 Нет, после базового CRUD |

**Решение:**
- **В спринт:** US-001, US-002 (итого 8 точек)
- **В следующий спринт:** US-003, US-004, US-005, US-006

---

## Част 2: Сколько можем сделать? (Capacity Check)

### Доступная capacity:
- **1 разработчик** × **10 дней** × **6 часов/день** = **60 часов**
- Вычитаем (30% на баги/ревью): 60 × 0.7 = **42 часа**

### Оценка задач по US-001 (Создание задачи):

| Task | Оценка (часы) | Зависит от | Notes |
|------|--------------|-----------|-------|
| Настроить Expo + TS | 2 | — | Базовый setup |
| Создать типы (task.ts) | 1 | — | Простые интерфейсы |
| Создать TaskForm | 4 | types | Форма + валидация |
| Создать CreateTaskScreen | 2 | TaskForm | Экран + навигация |
| Реализовать storage.createTask() | 3 | — | CRUD CRUD |
| TaskContext (state management) | 3 | storage | useReducer pattern |
| Тесты для storage | 2 | — | Jest mocks |
| Тесты для formatters | 2 | — | Утилиты |
| **Итого US-001** | **19 часов** | | |

### Оценка задач по US-002 (Просмотр списка):

| Task | Оценка (часы) | Зависит от | Notes |
|------|--------------|-----------|-------|
| Создать TaskItem | 3 | types, storage | Карточка + чекбокс |
| Создать EmptyState | 2 | — | Заглушка |
| Создать MainScreen | 4 | TaskItem, storage, Context | FlatList + search + filter |
| TaskContext.loadTasks() | 1 | storage | Интеграция |
| Тесты для MainScreen | 3 | — | RTL тесты |
| **Итого US-002** | **13 часов** | | |

### Planning Poker:

| Story | Мой прогноз | Итого | Capacity | Fits? |
|-------|------------|-------|----------|-------|
| US-001 | 19h | 19h | 42h | ✅ |
| US-002 | 13h | 32h | 42h | ✅ |
| US-003 | 8h | 40h | 42h | ⚠️ (рискованно) |
| US-004 | +8h | 48h | 42h | ❌ (не влезает) |

**Решение:** US-001 + US-002 = 32 часа (76% capacity) — комфортно
US-003 можно взять как buffer (8h → 40h total, 95%)

---

## Част 3: Как будем делать? (Technical Planning)

### Архитектурные решения:

| Решение | Вариананты | Выбрано | Обоснование |
|---------|-----------|---------|-------------|
| State management | Redux / Context / Zustand | **Context + useReducer** | Просто для MVP, нет boilerplate |
| Хранилище | SQLite / AsyncStorage / Realm | **AsyncStorage** | Встроено в Expo, не требует setup |
| UI-фреймворк | Материал / кастомный / NativeBase | **React Native Paper** | Material Design out-of-the-box |
| Навигация | React Navigation / Expo Router | **React Navigation v6** | Стабильный, много туториалов |
| Тесты | Jest / Vitest / Detox | **Jest + RTL** | Стандарт для Expo |

### Технический стек (утверждён):
```
Expo 51 + React Native 0.74
TypeScript (strict mode)
React Native Paper 5.x
React Navigation 6.x
AsyncStorage
Jest + React Native Testing Library
```

---

## Част 4: Commitment (Обязательство)

### Sprint Backlog (утверждённый):

| # | Task | Story | Hours | Dependencies |
|---|------|-------|-------|-------------|
| 1 | Настроить Expo + TypeScript | Infra | 2 | — |
| 2 | Создать типы (task.ts, navigation.ts) | US-001 | 1 | #1 |
| 3 | Создать TaskItem component | US-002 | 3 | #2 |
| 4 | Создать EmptyState component | US-002 | 2 | — |
| 5 | Создать TaskForm с валидацией | US-001 | 4 | #2 |
| 6 | Создать CreateTaskScreen | US-001 | 2 | #5 |
| 7 | Создать MainScreen с FlatList | US-002 | 4 | #3, #4 |
| 8 | Реализовать TaskContext + useReducer | US-001 | 3 | #2 |
| 9 | Реализовать storage CRUD | US-001 | 3 | #2 |
| 10 | Написать unit-тесты (storage) | US-001 | 2 | #9 |
| 11 | Написать unit-тесты (formatters) | US-002 | 2 | — |
| 12 | Написать интеграционные тесты | US-001 | 3 | #8, #9 |
| 13 | Обновить документацию | All | 1 | — |
| 14 | Ручное тестирование + фиксы | All | 2 | All |
| **Итого** | | | **34 часа** | |

**Sprint Capacity:** 42 часа
**Sprint Commitment:** 34 часа (81% загрузки — комфортно)
**Buffer:** 8 часов (19%)

### Sprint Goal (утверждён):
> ✅ Пользователь может открыть приложение, увидеть пустой список и создать первую задачу

### Definition of Done для спринта:
- [ ] US-001 и US-002 реализованы
- [ ] Тесты проходят (Jest)
- [ ] Работает на iOS и Android эмуляторе
- [ ] Code Review проведён
- [ ] Demo проведено

---

## Retro Template (для конца спринта)

### Что прошло хорошо?
- 
- 

### Что можно улучшить?
- 
- 

### Action Items:
- 
- 

---

## Риски спринта

| Риск | Вероятность | Влияние | Mitigation |
|------|------------|---------|------------|
| Expo setup займёт больше времени | Средняя | Низкая | Buffer 2h в плану |
| AsyncStorage будет работать медленно | Низкая | Средняя | Monitor, при проблемах → SQLite |
| Тесты на React Native сложные | Средняя | Средняя | Готовые шаблоны из документации |
