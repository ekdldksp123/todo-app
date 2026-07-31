import { defineConfig } from 'vitest/config'
import path from 'path'

// Unit tests for pure logic only (no DOM). Component/e2e coverage lives in Cypress.
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
