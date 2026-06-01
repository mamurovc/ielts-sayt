const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();

  // Inject a fake session cookie to bypass auth and show sidebar pages
  const context = await browser.newContext();

  // First screenshot sidebar pages by temporarily removing auth redirect
  // We will do it by fetching static-looking pages that render something
  const page = await context.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  // Community page (no Supabase data needed beyond auth)
  await page.goto('http://localhost:3000/community');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/05-community-redirect.png' });

  // Leaderboard page
  await page.goto('http://localhost:3000/leaderboard');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/06-leaderboard-redirect.png' });

  // Landing full page
  await page.goto('http://localhost:3000');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/07-landing-full.png', fullPage: true });

  await browser.close();
  console.log('done');
})();
