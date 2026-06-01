const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  // Landing page
  await page.goto('http://localhost:3000');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/01-landing.png', fullPage: false });

  // Auth login redirect
  await page.goto('http://localhost:3000/today');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/02-login.png', fullPage: false });

  // Register page
  await page.goto('http://localhost:3000/auth/register');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/03-register.png', fullPage: false });

  // Reading page (redirects to login if not auth)
  await page.goto('http://localhost:3000/reading');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/04-reading-redirect.png', fullPage: false });

  await browser.close();
  console.log('Screenshots done');
})();
