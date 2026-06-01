const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // 1. Demo page (sidebar + content)
  await page.goto('http://localhost:3000/demo2', { waitUntil: 'networkidle', timeout: 20000 });
  await page.screenshot({ path: 'screenshots/s1-sidebar-light.png' });

  // 2. Leaderboard page  
  await page.goto('http://localhost:3000/leaderboard', { waitUntil: 'networkidle', timeout: 15000 });
  await page.screenshot({ path: 'screenshots/s4-leaderboard.png' });

  await browser.close();
  console.log('done');
})();
