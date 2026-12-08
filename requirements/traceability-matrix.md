# Traceability Matrix — Матрица трассировки требований

**Проект:** Todo Mobile
**Дата:** 2026-10-20
**Версия:** 1.0

---

## Назначение
Матрица трассировки обеспечивает сквозную связь между:
1. **Бизнес-требованием** → **User Story** → **Техническая задача** → **Код** → **Тест**

Позволяет ответить на вопросы:
- Все ли требования покрыты кодом?
- Все ли задачи покрыты тестами?
- Какие файлы кода реализуют конкретное требование?

---

## Матрица трассировки

### Уровень 1: Бизнес-требование → User Story

| Бизнес-требование | US | Название | Приоритет | Статус |
|-------------------|----|----------|-----------|--------|
| BR-01: Пользователь должен иметь возможность добавлять дела в список | US-001 | Создание задачи | Must Have | 🟡 В работе |
| BR-02: Пользователь должен видеть свои дела | US-002 | Просмотр списка | Must Have | ✅ Готово |
| BR-03: Пользователь должен отслеживать прогресс выполнения | US-003 | Обновление статуса | Must Have | ✅ Готово |
| BR-04: Пользователь должен иметь возможность удалить лишний элемент | US-004 | Удаление задачи | Must Have | ✅ Готово |
| BR-05: Пользователь должен иметь возможность исправить ошибку | US-005 | Редактирование | Should Have | ✅ Готово |
| BR-06: Пользователь должен фильтровать список | US-006 | Фильтрация | Must Have | ✅ Готово |
| BR-07: Пользователь должен группировать по контекстам | US-007 | Категории | Should Have | 🟡 В разработке |
| BR-08: Пользователь должен приоритизировать по матрице Эйзенхауэра | US-017 | Матрица Эйзенхауэра | Should Have | ✅ Готово |

### Уровень 2: User Story → Техническая задача → Код → Тест

#### BR-01 → US-001: Создание задачи

| Tech Task | Реализация (файл) | Тест | Покрытие |
|-----------|-------------------|------|----------|
| TASK-001.1: TaskForm с валидацией | `src/components/TaskForm.tsx` | `src/components/__tests__/TaskForm.test.tsx` | ✅ |
| TASK-001.2: CreateTaskScreen | `src/screens/CreateTaskScreen.tsx` | `src/screens/__tests__/CreateTaskScreen.test.tsx` | ⬜ |
| TASK-001.3: storage.createTask() | `src/services/storage.ts` (строка 14) | `tests/storage.test.ts` | ✅ |
| TASK-001.4: CreateTaskDto types | `src/types/task.ts` | — | N/A |
| TASK-001.5: Unit-тест валидации | — | — | ⬜ |
| TASK-001.6: Unit-тест storage | — | `tests/storage.test.ts` | ✅ |
| TASK-001.7: Slide-up анимация | `src/screens/CreateTaskScreen.tsx` | — | ⬜ |
| TASK-001.8: Ошибки валидации UI | `src/components/TaskForm.tsx` (строка 42) | `tests/formatters.test.ts` | ✅ |

**Линия трассировки:**
```
BR-01 → US-001 → TASK-001.1, TASK-001.2, TASK-001.3, TASK-001.4, TASK-001.5-8
    → Код: TaskForm.tsx, CreateTaskScreen.tsx, storage.ts, task.ts
    → Тесты: storage.test.ts, formatters.test.ts
```

#### BR-02 → US-002: Просмотр списка

| Tech Task | Реализация (файл) | Тест | Покрытие |
|-----------|-------------------|------|----------|
| TASK-002.1: MainScreen FlatList | `src/screens/MainScreen.tsx` | — | ⬜ |
| TASK-002.2: TaskItem component | `src/components/TaskItem.tsx` | `tests/components/TaskItem.test.tsx` | ⬜ |
| TASK-002.3: Empty state | `src/screens/EmptyState.tsx` | — | ⬜ |
| TASK-002.4: Pull-to-refresh | `src/screens/MainScreen.tsx` (строка 35) | — | ⬜ |
| TASK-002.5: Загрузка из storage | `src/context/TaskContext.tsx` (строка 78) | `tests/storage.test.ts` | ✅ |
| TASK-002.6: Адаптивная сетка | `src/screens/MainScreen.tsx` (StyleSheet) | — | ⬜ |

**Линия трассировки:**
```
BR-02 → US-002 → TASK-002.1-6
    → Код: MainScreen.tsx, TaskItem.tsx, EmptyState.tsx, TaskContext.tsx
    → Тесты: storage.test.ts
```

#### BR-03 → US-003: Обновление статуса

| Tech Task | Реализация (файл) | Тест | Покрытие |
|-----------|-------------------|------|----------|
| TASK-003.1: Checkbox toggle | `src/components/TaskItem.tsx` (строка 45) | — | ⬜ |
| TASK-003.2: toggleTaskCompletion() | `src/services/storage.ts` (строка 58) | `tests/storage.test.ts` | ✅ |
| TASK-003.3: Зачёркнутый текст | `src/components/TaskItem.tsx` (styles.completedTitle) | — | ⬜ |
| TASK-003.4: Анимация переключения | `src/components/TaskItem.tsx` (Animated) | — | ⬜ |
| TASK-003.5: Счётчик | `src/screens/MainScreen.tsx` (строка 50) | — | ⬜ |

**Линия трассировки:**
```
BR-03 → US-003 → TASK-003.1-5
    → Код: TaskItem.tsx, storage.ts, MainScreen.tsx
    → Тесты: storage.test.ts
```

#### BR-04 → US-004: Удаление задачи

| Tech Task | Реализация (файл) | Тест | Покрытие |
|-----------|-------------------|------|----------|
| TASK-004.1: Кнопка удаления | `src/components/TaskItem.tsx` (строка 68) | — | ⬜ |
| TASK-004.2: Alert подтверждение | `src/screens/MainScreen.tsx` (строка 43) | — | ⬜ |
| TASK-004.3: deleteTask() | `src/services/storage.ts` (строка 50) | `tests/storage.test.ts` | ✅ |
| TASK-004.4: Анимация исчезновения | `src/components/TaskItem.tsx` (Animated) | — | ⬜ |

**Линия трассировки:**
```
BR-04 → US-004 → TASK-004.1-4
    → Код: TaskItem.tsx, MainScreen.tsx, storage.ts
    → Тесты: storage.test.ts
```

#### BR-05 → US-005: Редактирование

| Tech Task | Реализация (файл) | Тест | Покрытие |
|-----------|-------------------|------|----------|
| TASK-005.1: EditTaskScreen | `src/screens/EditTaskScreen.tsx` | — | ⬜ |
| TASK-005.2: Загрузка данных | `src/screens/EditTaskScreen.tsx` (строка 35) | — | ⬜ |
| TASK-005.3: updateTask() | `src/services/storage.ts` (строка 33) | `tests/storage.test.ts` | ✅ |
| TASK-005.4: Отмена редактирования | `src/screens/EditTaskScreen.tsx` (строка 63) | — | ⬜ |

**Линия трассировки:**
```
BR-05 → US-005 → TASK-005.1-4
    → Код: EditTaskScreen.tsx, storage.ts
    → Тесты: storage.test.ts
```

#### BR-06 → US-006: Фильтрация

| Tech Task | Реализация (файл) | Тест | Покрытие |
|-----------|-------------------|------|----------|
| TASK-006.1: Filter tabs | `src/screens/MainScreen.tsx` (строка 68) | — | ⬜ |
| TASK-006.2: Filter logic | `src/screens/MainScreen.tsx` (строка 38) | — | ⬜ |
| TASK-006.3: SearchBar | `src/screens/MainScreen.tsx` (строка 61) | — | ⬜ |
| TASK-006.4: Сортировка | `src/screens/MainScreen.tsx` (строка 46) | — | ⬜ |

**Линия трассировки:**
```
BR-06 → US-006 → TASK-006.1-4
    → Код: MainScreen.tsx
    → Тесты: — (нет тестов UI)
```

#### BR-08 → US-017: Матрица Эйзенхауэра

| Tech Task | Реализация (файл) | Тест | Покрытие |
|-----------|-------------------|------|----------|
| TASK-017.1: Обновить типы (Quadrant) | `src/types/task.ts` | — | ✅ |
| TASK-017.2: Создать MatrixSelector | `src/components/MatrixSelector.tsx` | — | ⬜ |
| TASK-017.3: Обновить TaskForm | `src/components/TaskForm.tsx` | — | ✅ |
| TASK-017.4: Обновить TaskItem | `src/components/TaskItem.tsx` | — | ✅ |
| TASK-017.5: Обновить storage | `src/services/storage.ts` | `tests/storage.test.ts` | ✅ |
| TASK-017.6: Обновить MainScreen | `src/screens/MainScreen.tsx` | — | ⬜ |
| TASK-017.7: Обновить formatters | `src/utils/formatters.ts` | `tests/formatters.test.ts` | ✅ |
| TASK-017.8: Добавить BDD-сценарии | `requirements/user-story-eisenhower.md` | — | ⬜ |

**Линия трассировки:**
```
BR-08 → US-017 → TASK-017.1-8
    → Код: task.ts, MatrixSelector.tsx, TaskForm.tsx, TaskItem.tsx, storage.ts, MainScreen.tsx, formatters.ts
    → Тесты: storage.test.ts, formatters.test.ts
    → Документация: user-story-eisenhower.md
```

---

## Сводная таблица покрытия

| Требование | US | Задачи всего | Задачи реализованы | Код есть | Тесты есть | % покрытия |
|------------|----|------------|-------------------|----------|------------|-----------|
| BR-01 | US-001 | 8 | 2 | ✅ | ✅ | 25% |
| BR-02 | US-002 | 6 | 2 | ✅ | ✅ | 33% |
| BR-03 | US-003 | 5 | 2 | ✅ | ✅ | 40% |
| BR-04 | US-004 | 4 | 2 | ✅ | ✅ | 50% |
| BR-05 | US-005 | 4 | 3 | ✅ | ✅ | 75% |
| BR-06 | US-006 | 4 | 1 | ✅ | ❌ | 25% |
| BR-07 | US-007 | — | — | — | — | 0% |
| BR-08 | US-017 | 8 | 5 | ✅ | ✅ | 63% |

**Общее покрытие:** 54%

---

## Поддержка двух вариантов приоритизации

### Файлы, реализующие двойную модель:

| Файл | Классический (Priority) | Матрица (Quadrant) | Двойная |
|------|----------------------|-------------------|---------|
| `types/task.ts` | ✅ Priority | ✅ Quadrant | ✅ Оба |
| `storage.ts` | ✅ createTask | ✅ createTask | ✅ Авто-конвертация |
| `TaskForm.tsx` | ✅ ToggleButton | ✅ MatrixSelector | ✅ Переключатель |
| `TaskItem.tsx` | ✅ priorityDot | ✅ quadrantChip | ✅ Оба |
| `MainScreen.tsx` | ✅ priorityOrder | ✅ quadrantOrder | ✅ Сортировка по обоим |
| `EditTaskScreen.tsx` | ✅ priority | ✅ quadrant | ✅ Оба |
| `SettingsScreen.tsx` | — | — | ✅ priorityMode |
| `formatters.ts` | ✅ getPriority* | ✅ getQuadrant* | ✅ priorityToQuadrant |
| Тесты | ✅ getPriority* | ✅ getQuadrant* | ✅ priorityToQuadrant |

### Ключевые артефакты конвертации:

```
PriorityMode в AppSettings
    ↓
UI показывает соответствующий селектор (классический или матрица)
    ↓
При сохранении: ОБА поля priority И quadrant записываются
    ↓
При загрузке: оба поля доступны для отображения и сортировки
    ↓
Конвертация: priorityToQuadrant() и quadrantToPriority()
```

### Почему оба варианта?

| Критерий | Классический | Матрица | Оба (выбрано) |
|----------|-------------|---------|---------------|
| Простота | ✅ | ❌ | ✅ Базовый |
| Гибкость | ❌ | ✅ | ✅ Максимальная |
| Обучение | ✅ Легче | ⚠️ Сложнее | ✅ Постепенный |
| Бизнес-ценность | Средняя | Высокая | **Максимальная** |

---

## Зоны без покрытия (Coverage Gaps)

| Зона | Требование | Причина | Действие |
|------|-----------|---------|----------|
| UI-тесты | BR-01, BR-02, BR-03, BR-06 | Не начаты | Запланировать на Sprint 3 |
| Push-уведомления | BR-08 | US-012 в будущем | — |
| Dark mode | BR-09 | US-014 в будущем | — |
| Экспорт/импорт | BR-10 | US-016 в будущем | — |

---

## Визуальная схема трассировки

```
BR-01 ──▶ US-001 ──▶ TASK-001.1 ──▶ TaskForm.tsx ──▶ storage.test.ts
                           ├──▶ TASK-001.2 ──▶ CreateTaskScreen.tsx ──▶ (нет)
                           ├──▶ TASK-001.3 ──▶ storage.ts ──▶ storage.test.ts ✅
                           └──▶ TASK-001.4 ──▶ task.ts ──▶ N/A

BR-02 ──▶ US-002 ──▶ TASK-002.1 ──▶ MainScreen.tsx ──▶ (нет)
                           ├──▶ TASK-002.2 ──▶ TaskItem.tsx ──▶ (нет)
                           ├──▶ TASK-002.3 ──▶ EmptyState.tsx ──▶ (нет)
                           └──▶ TASK-002.5 ──▶ TaskContext.tsx ──▶ storage.test.ts ✅

BR-03 ──▶ US-003 ──▶ TASK-003.2 ──▶ storage.ts ──▶ storage.test.ts ✅
BR-04 ──▶ US-004 ──▶ TASK-004.3 ──▶ storage.ts ──▶ storage.test.ts ✅
BR-05 ──▶ US-005 ──▶ TASK-005.3 ──▶ storage.ts ──▶ storage.test.ts ✅
BR-06 ──▶ US-006 ──▶ TASK-006.1 ──▶ MainScreen.tsx ──▶ (нет)
```
