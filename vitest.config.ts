import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['packages/*/src/**/*.test.ts', 'apps/*/src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      thresholds: 80,
      include: ['packages/*/src/**/*.ts', 'apps/*/src/**/*.ts']
    },
    environment: 'node'
  }
})
