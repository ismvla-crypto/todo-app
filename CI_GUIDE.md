# CI/CD Pipeline

## Архитектура

```
[Push/PR] → [CI: Lint + Test] → [Build: Android/iOS] → [EAS Build] → [Release]
```

## Локальная разработка

```bash
# Запуск dev server
npm start

# Запуск на Android
npm run android

# Запуск на iOS
npm run ios
```

## Локальный CI

```bash
# Полный пайплайн
npm run ci

# Отдельные шаги
npm run type-check   # TypeScript проверка
npm run lint         # ESLint
npm run test:coverage # Тесты с покрытием
```

## EAS Build (облачные билды)

```bash
# Установка EAS CLI
npm install -g eas-cli

# Логин
eas login

# Preview build (APK)
eas build --platform android --profile preview

# Production Android (AAB)
eas build --platform android --profile production-android

# Production iOS
eas build --platform ios --profile production-ios

# Auto-increment version
eas version
```

## GitHub Actions

### Workflow'ы:

1. **ci.yml** — Линтинг и тесты (на каждый PR/push)
2. **build.yml** — Сборка Android APK / iOS
3. **eas-build.yml** — EAS Build по тегам v*

### Ручной запуск билда:

```bash
# Создать тег и push
git tag v1.0.0
git push origin v1.0.0
```

### Настройка secret'ов в GitHub Repo:

Перейти: Settings → Secrets and variables → Actions

```
EAS_ACCESS_TOKEN    # Токен EAS (получить через eas credentials)
```

## Версионирование

```bash
# Увеличение версии
npx expo-version-bump patch  # 1.0.0 → 1.0.1
npx expo-version-bump minor  # 1.0.0 → 1.1.0
npx expo-version-bump major  # 1.0.0 → 2.0.0
```

## Troubleshooting

### Ошибка: "EAS CLI not found"
```bash
npm install -g eas-cli
```

### Ошибка: "Build failed on GitHub Actions"
- Проверьте логи в Actions tab
- Убедитесь, что JDK 17 для Android
- macOS-latest для iOS билдов (нужен Mac)

### Ошибка: "EAS Access Token expired"
```bash
eas login --refresh
eas credentials
```
