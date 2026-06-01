const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // Visit demo page with AppShell (has sidebar + toggle)
  await page.goto('http://localhost:3000/auth/login', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'screenshots/dm-login-light.png' });

  // Inject dark class manually to test CSS
  await page.evaluate(() => document.documentElement.classList.add('dark'));
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'screenshots/dm-login-dark.png' });

  // Listening page in dark mode
  await page.goto('http://localhost:3000/listening', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.documentElement.classList.add('dark'));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'screenshots/dm-listening-dark.png' });

  // Vocabulary in dark
  await page.goto('http://localhost:3000/vocabulary', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.documentElement.classList.add('dark'));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'screenshots/dm-vocab-dark.png' });

  await browser.close();
  console.log('done');
})();
