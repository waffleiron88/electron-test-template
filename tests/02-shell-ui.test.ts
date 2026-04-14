/**
 * 02-shell-ui.test.ts — Shell UI element tests
 *
 * Template: adapt selectors to your app's actual component structure.
 * These are example tests for a tab-based Electron app.
 *
 * For llm-wa-dash specifically, the selectors below match the actual DOM.
 * For other apps: replace selectors with your own.
 */
import { test, expect, screenshot, assertVisible } from '../helpers/electron-fixture';

test.describe('Shell UI', () => {
  test('tab bar is visible', async ({ page }) => {
    // Adapt: find your tab bar container
    await assertVisible(page, '[data-testid="tab-bar"], .tab-bar, [role="tablist"]');
    await screenshot(page, '02-tab-bar');
  });

  test('at least one tab is active', async ({ page }) => {
    // Adapt: find active tab indicator
    const activeTab = page.locator('[aria-selected="true"], .tab-active, [data-active="true"]').first();
    await expect(activeTab).toBeVisible({ timeout: 5000 });
  });

  test('no JavaScript errors on load', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.waitForTimeout(2000);
    if (errors.length > 0) {
      console.warn('JS errors detected:', errors);
    }
    // Soft assertion — log errors but don't fail (remove .soft() to make it hard)
    expect.soft(errors).toHaveLength(0);
    await screenshot(page, '02-no-errors');
  });
});
