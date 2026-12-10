module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.(tsx?)$': ['ts-jest', {
      diagnostics: false,
    }],
  },
  testMatch: ['**/tests/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/types/**',
    '!src/screens/**/*.tsx',
    '!src/components/**/*.tsx',
    '!src/context/**/*.tsx',
  ],
};
