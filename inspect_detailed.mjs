import { chromium } from 'playwright';

async function capture() {
  const browser = await chromium.launch({
    headless: false,
    args: ['--disable-blink-features=AutomationControlled']
  });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();
  console.log('Opening Figma...');
  await page.goto('https://www.figma.com/design/M0rCezUwxT7izw9kyGbXdX/%E2%80%94-Shree-Sainath-Hospital-UI-Design--Copy-?node-id=0-1&p=f&t=ZChUuHkWW0MHhBsQ-0', {
    timeout: 45000,
    waitUntil: 'networkidle'
  }).catch(() => {});

  await page.waitForTimeout(6000);

  // Dismiss cookie banner if present
  try {
    const allowBtn = page.getByRole('button', { name: /allow all/i });
    if (await allowBtn.isVisible()) {
      await allowBtn.click();
      console.log('Clicked allow cookies');
    }
  } catch (e) {}

  await page.waitForTimeout(2000);

  // We can zoom by pressing '+' or zooming into specific areas.
  // First let's find the canvas or zoom level.
  // In the top right, there's the zoom dropdown (currently showing "8%").
  // Let's click on the zoom dropdown or select "Zoom to 100%" or "Zoom to selection"
  try {
    const zoomButton = page.locator('button:has-text("%")');
    if (await zoomButton.isVisible()) {
      await zoomButton.click();
      await page.waitForTimeout(1000);
      console.log('Zoom menu opened');
      await page.screenshot({ path: './public/figma_zoom_menu.png' });
    }
  } catch (e) {
    console.log('Zoom dropdown error:', e.message);
  }

  // Let's also see if we can click on the frame label "Medical Financial ..." or search for layers.
  await page.keyboard.press('Shift+1'); // Zoom to fit
  await page.waitForTimeout(2000);

  await page.screenshot({ path: './public/figma_full_view.png' });
  console.log('Captured figma_full_view.png');

  await browser.close();
}

capture();
