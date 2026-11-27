import { defineConfig, devices } from '@playwright/test';

/**
 * Addresses of the _DEV stack. Overridable by env so CI can point at a
 * differently-mapped stack without editing tests.
 *
 * `origin` is the ONE first-party origin for the scanner console/API. Tests
 * never reach the scanner's internal services directly.
 *
 * `target` is the authorized, deliberately vulnerable Juice Shop instance.
 * Tests may touch it only because it is explicitly authorized for local use.
 */
export const URLS = {
  origin: process.env.APP_ORIGIN ?? 'http://localhost:4000',
  api: process.env.APP_API ?? 'http://localhost:4000/api',
  target: process.env.E2E_TARGET ?? 'http://127.0.0.1:3000',
};

/** Shape produced by `uniqueTargetName()`; teardown deletes only this shape. */
export const E2E_TARGET_RE = /^e2e-[a-z]+-\d{13}-\d{1,6}$/;

export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.ts',
  globalTeardown: './global-teardown.ts',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  // Shared server-side scan state (queues, runs) makes parallel flows interleave.
  workers: 1,
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: URLS.origin,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
