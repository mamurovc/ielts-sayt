const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // Demo page with new sidebar (dark + collapsible)
  await page.goto('http://localhost:3000/demo', { waitUntil: 'networkidle', timeout: 15000 }).catch(() => {});

  // Leaderboard (redirects to login — show login)
  await page.goto('http://localhost:3000/auth/login', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'screenshots/new-login.png' });

  // Create demo page temporarily with AppShell
  await page.goto('http://localhost:3000/leaderboard', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'screenshots/new-leaderboard-redirect.png' });

  await browser.close();
  console.log('done');
})();
