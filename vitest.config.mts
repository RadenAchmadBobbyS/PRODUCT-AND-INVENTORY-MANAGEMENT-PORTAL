import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    testTimeout: 15000,
    clearMocks: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: [
        'src/features/*/schemas/**/*.ts',
        'src/features/*/store/**/*.ts',
        'src/features/*/utils/**/*.ts',
        'src/features/*/api/**/*.ts',
        'src/features/*/constants/**/*.ts',
        'src/lib/**/*.ts',
        'src/store/**/*.ts',
      ],
      exclude: [
        '**/*.test.{ts,tsx}',
        '**/types/**',
        '**/index.ts',
        'src/store/hooks.ts',
        'src/test/**',
      ],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
    },
  },
});
