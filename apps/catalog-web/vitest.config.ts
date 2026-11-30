import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['src/**/*.test.tsx', 'src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      thresholds: 80,
      include: ['src/**/*.ts', 'src/**/*.tsx']
    },
    environment: 'jsdom'
  }
})
