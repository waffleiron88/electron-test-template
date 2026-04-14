# electron-test-template

Reusable Playwright E2E test scaffold for Electron apps. Point any Electron
app at this template to get: automated UI testing, screenshot capture, video
on failure, and GitHub Actions CI on a real Windows runner.

## How to use for a new app

1. Clone this repo alongside your app repo
2. Set `APP_DIR` to your app's root path (must have `dist/main/main.js` built)
3. Run tests: `APP_DIR=/path/to/your/app npm test`

## Structure

```
helpers/
  electron-fixture.ts    # Playwright fixture: launches Electron, provides page
tests/
  01-launch.test.ts      # Smoke tests: app opens, no crash
  02-shell-ui.test.ts    # Shell UI: tab bar, active tab, no JS errors
  # Add your app-specific tests here
.github/workflows/
  e2e-windows.yml        # CI: runs on windows-latest, uploads screenshots
playwright.config.ts
```

## Adding app-specific tests

Create `tests/03-your-feature.test.ts`:

```typescript
import { test, expect, screenshot } from '../helpers/electron-fixture';

test('my feature works', async ({ page }) => {
  await page.click('[data-testid="my-button"]');
  await expect(page.locator('.result')).toHaveText('expected');
  await screenshot(page, '03-my-feature');
});
```

## CI (GitHub Actions)

The workflow in `.github/workflows/e2e-windows.yml` runs on every push:
- Checks out your app repo
- Builds it
- Runs Playwright tests on `windows-latest` (real Windows, free)
- Uploads HTML report + screenshots as artifacts

Copy `e2e-windows.yml` into your app repo's `.github/workflows/` and adjust
`repository: waffleiron88/electron-test-template` to point at this template.

## Local VNC testing (Linux/VPS)

To view the app running live on the VPS virtual display:

```bash
testbench-launch /path/to/your/app
```

Then open: https://eva.hydraxai.com/testbench/vnc.html?path=testbench/websockify&resize=scale&autoconnect=1
