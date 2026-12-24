import { chromium } from 'playwright';

const viewports = [
  { width: 1440, height: 900, name: 'desktop' },
  { width: 390, height: 844, name: 'mobile' },
  { width: 360, height: 780, name: 'mobile-360' },
  { width: 430, height: 932, name: 'mobile-430' },
  { width: 768, height: 1024, name: 'tablet' },
  { width: 1024, height: 768, name: 'laptop' },
  { width: 1920, height: 1080, name: 'wide' },
];

const browser = await chromium.launch({ headless: true });
const errors = [];

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport });
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => errors.push(`${viewport.name}: ${error.message}`));
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'domcontentloaded' });
    await page.locator('.scene').first().waitFor();

    if (await page.locator('.scene').count() !== 4) errors.push(`${viewport.name}: expected 4 scenes`);
    if (viewport.name === 'desktop' || viewport.name === 'mobile') {
      await page.locator('#scene-2').evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
      if (viewport.name === 'desktop') await page.mouse.wheel(0, 100);
      else await page.locator('.letter-envelope').click();
      await page.waitForTimeout(1400);
      if (!(await page.locator('.letter-envelope').evaluate(el => el.classList.contains('is-open')))) errors.push(`${viewport.name}: letter did not open`);
      if (await page.locator('.letter-paper-layer').evaluate(el => getComputedStyle(el).visibility !== 'visible')) errors.push(`${viewport.name}: letter paper did not emerge`);
      if (await page.locator('.letter-copy-line').count() !== 4) errors.push(`${viewport.name}: letter copy is incomplete`);

      await page.locator('#scene-3').scrollIntoViewIfNeeded();
      await page.locator('#scene-3 .action-button').click();
      if (!(await page.locator('.cake-art').evaluate(el => el.classList.contains('is-blown')))) errors.push(`${viewport.name}: candles did not extinguish`);

      await page.locator('#scene-4').scrollIntoViewIfNeeded();
      await page.locator('.gift-box').click();
      await page.waitForTimeout(800);
      if (!(await page.locator('.gift-box').evaluate(el => el.classList.contains('opened')))) errors.push(`${viewport.name}: gift did not open`);
      if (await page.locator('.gift-item').evaluate(el => getComputedStyle(el).opacity !== '1')) errors.push(`${viewport.name}: gift item did not appear`);
      await page.locator('.replay').click();
      await page.waitForTimeout(500);
      if (await page.evaluate(() => scrollY > 10)) errors.push(`${viewport.name}: replay did not return to top`);
    }

    if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) errors.push(`${viewport.name}: horizontal overflow`);
    await page.close();
    console.log(`Checked ${viewport.name}`);
  }
} finally {
  await browser.close();
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Browser smoke passed: four scenes, letter, candle, gift, replay, and seven viewport widths.');
}
