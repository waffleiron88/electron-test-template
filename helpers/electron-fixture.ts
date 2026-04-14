/**
 * helpers/electron-fixture.ts
 *
 * Reusable Playwright fixture that launches any Electron app for testing.
 *
 * Usage in tests:
 *   import { test, expect } from '../helpers/electron-fixture';
 *
 *   test('app launches', async ({ page }) => {
 *     await expect(page).toHaveTitle(/My App/);
 *   });
 */
import { test as base, expect } from '@playwright/test';
import { _electron as electron, ElectronApplication, Page } from '@playwright/test';
import path from 'path';
import { APP_DIR } from '../playwright.config';

type ElectronFixtures = {
  electronApp: ElectronApplication;
  page: Page;
};

export const test = base.extend<ElectronFixtures>({
  electronApp: async ({}, use) => {
    const pkg = require(path.join(APP_DIR, 'package.json'));
    const entryPoint = pkg.main ?? 'dist/main/main.js';

    const app = await electron.launch({
      args: [path.join(APP_DIR, entryPoint), '--no-sandbox', '--disable-gpu'],
      env: {
        ...process.env,
        NODE_ENV: 'test',
      },
    });

    await use(app);
    await app.close();
  },

  page: async ({ electronApp }, use) => {
    // Wait for the first BrowserWindow
    const page = await electronApp.firstWindow();
    // Wait for the shell UI to finish rendering
    await page.waitForLoadState('domcontentloaded');
    await use(page);
  },
});

export { expect };

/**
 * Helper: take a labeled screenshot and save it to playwright-report/screenshots/
 */
export async function screenshot(page: Page, name: string) {
  await page.screenshot({
    path: `playwright-report/screenshots/${name}.png`,
    fullPage: false,
  });
}

/**
 * Helper: wait for an element and assert it's visible
 */
export async function assertVisible(page: Page, selector: string) {
  const el = page.locator(selector);
  await expect(el).toBeVisible({ timeout: 10_000 });
  return el;
}
