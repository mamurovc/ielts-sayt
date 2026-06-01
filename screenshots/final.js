const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto('http://localhost:3000/dm-test', { waitUntil: 'networkidle', timeout: 20000 });

  // Light mode
  await page.screenshot({ path: 'screenshots/final-light.png' });

  // Click Dark toggle in sidebar
  await page.locator('button').filter({ hasText: 'Dark' }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'screenshots/final-dark.png' });

  // Collapse sidebar
  await page.locator('button').filter({ hasText: 'Hide sidebar' }).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'screenshots/final-collapsed.png' });

  await browser.close();
  console.log('done');
})();
