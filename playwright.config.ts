import { defineConfig } from '@playwright/test';
import path from 'path';

/**
 * Reusable Playwright config for Electron apps.
 *
 * Point APP_DIR at your app's root (must have dist/main/main.js built).
 * Override via env var: APP_DIR=/path/to/app npm test
 */
const APP_DIR = process.env.APP_DIR ?? path.join(__dirname, '..', '..');

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: process.env.CI ? 2 : 0,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],
  use: {
    // Screenshots on failure
    screenshot: 'only-on-failure',
    // Video on first retry
    video: 'on-first-retry',
    // Trace on first retry
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'electron',
      use: {
        // Custom launch fixture defined in helpers/electron-fixture.ts
        // provides `electronApp` and `page` for each test
      },
    },
  ],
});

export { APP_DIR };
