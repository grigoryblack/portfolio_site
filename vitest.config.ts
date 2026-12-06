import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov', 'json-summary'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{ts,tsx}', 'next.config.ts'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/test/**', '**/*.d.ts'],
    },
    projects: [
      {
        test: {
          name: 'frontend',
          environment: 'jsdom',
          testTimeout: 15000,
          include: ['src/**/*.test.{ts,tsx}'],
          exclude: ['src/**/*.node.test.ts'],
          setupFiles: ['./src/test/setup.ts'],
          server: {
            deps: {
              inline: ['next-intl'],
            },
          },
        },
      },
    ],
  },
});
