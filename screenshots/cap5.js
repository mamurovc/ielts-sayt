const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // 1. Sidebar expanded (light mode)
  await page.goto('http://localhost:3000/demo2', { waitUntil: 'networkidle', timeout: 20000 });
  await page.screenshot({ path: 'screenshots/s1-sidebar-light.png' });

  // 2. Toggle dark mode
  await page.click('button:has-text("Dark")');
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'screenshots/s2-sidebar-dark.png' });

  // 3. Collapse sidebar
  await page.click('button:has-text("Hide sidebar")');
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'screenshots/s3-sidebar-collapsed.png' });

  // 4. Leaderboard — navigate from sidebar
  await page.click('button[title="Show sidebar"]');
  await page.waitForTimeout(300);
  await page.goto('http://localhost:3000/leaderboard', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'screenshots/s4-leaderboard.png' });

  // 5. Leaderboard dark mode
  await page.click('button:has-text("Light")');
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'screenshots/s5-leaderboard-light.png' });

  // 6. Feedback modal
  await page.goto('http://localhost:3000/demo2', { waitUntil: 'networkidle' });
  await page.click('button:has-text("Feedback")');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'screenshots/s6-feedback.png' });

  await browser.close();
  console.log('done');
})();
