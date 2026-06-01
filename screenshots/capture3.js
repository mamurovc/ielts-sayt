const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  // Demo page with sidebar
  await page.goto('http://localhost:3000/demo');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/08-sidebar-today.png' });

  // Click Leaderboard in sidebar
  await page.click('a[href="/leaderboard"]');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/09-sidebar-leaderboard-redirect.png' });

  // Back to demo, click Community
  await page.goto('http://localhost:3000/demo');
  await page.waitForLoadState('networkidle');
  await page.click('a[href="/community"]');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/10-community-redirect.png' });

  // Landing full
  await page.goto('http://localhost:3000');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/11-landing-hero.png' });

  // Register
  await page.goto('http://localhost:3000/auth/register');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/12-register.png' });

  await browser.close();
  console.log('done');
})();
