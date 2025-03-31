import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // Enable Playwright test environment
    environment: 'node',
    // Enable globals for test functions
    globals: true,
    // Increase timeout for all tests
    testTimeout: 60000,
    // Include test files
    include: ['tests/**/*.test.ts'],
  },
}) 