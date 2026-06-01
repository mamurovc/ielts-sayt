const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto('https://miyagilabs.ai/sat/practice/leaderboard', { waitUntil: 'networkidle', timeout: 30000 });
  await page.screenshot({ path: 'screenshots/ref-leaderboard.png', fullPage: false });

  // Also get the sidebar/nav area
  await page.screenshot({ path: 'screenshots/ref-full.png', fullPage: true });

  await browser.close();
  console.log('done');
})();
