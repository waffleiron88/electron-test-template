/**
 * 01-launch.test.ts — App launch and shell smoke tests
 *
 * These are the baseline tests every Electron app should pass.
 * Adapt the selectors to match your app's actual DOM.
 */
import { test, expect, screenshot } from '../helpers/electron-fixture';

test.describe('App launch', () => {
  test('app window opens', async ({ page }) => {
    // Basic: window exists and has content
    await expect(page).not.toBeNull();
    await screenshot(page, '01-app-launch');
  });

  test('window has expected title', async ({ page, electronApp }) => {
    const title = await electronApp.evaluate(({ app }) => {
      const wins = app.getAllWindows();
      return wins[0]?.getTitle() ?? '';
    });
    // Update this to match your app's actual title
    expect(title.length).toBeGreaterThan(0);
    console.log(`Window title: "${title}"`);
  });

  test('no crash on startup', async ({ page }) => {
    // Wait a moment and verify the page hasn't shown an error
    await page.waitForTimeout(2000);
    const bodyText = await page.locator('body').innerText().catch(() => '');
    expect(bodyText).not.toContain('Uncaught Error');
    await screenshot(page, '01-no-crash');
  });
});
