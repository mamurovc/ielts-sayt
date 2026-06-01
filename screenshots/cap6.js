const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // 1. Sidebar expanded light
  await page.goto('http://localhost:3000/demo2', { waitUntil: 'networkidle', timeout: 20000 });
  await page.screenshot({ path: 'screenshots/s1-sidebar-light.png' });

  // 2. Dark mode
  await page.locator('button').filter({ hasText: 'Dark' }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'screenshots/s2-sidebar-dark.png' });

  // 3. Collapse
  await page.locator('button').filter({ hasText: 'Hide sidebar' }).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'screenshots/s3-collapsed.png' });

  // 4. Leaderboard
  await page.goto('http://localhost:3000/leaderboard', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'screenshots/s4-leaderboard-dark.png' });

  // 5. Feedback modal
  await page.goto('http://localhost:3000/demo2', { waitUntil: 'networkidle' });
  await page.locator('button').filter({ hasText: 'Feedback' }).click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'screenshots/s5-feedback.png' });

  await browser.close();
  console.log('done');
})();
