import { chromium } from 'playwright';

async function captureHomeFrame() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto('https://www.figma.com/design/M0rCezUwxT7izw9kyGbXdX/%E2%80%94-Shree-Sainath-Hospital-UI-Design--Copy-?node-id=0-1&p=f&t=ZChUuHkWW0MHhBsQ-0', {
    waitUntil: 'networkidle',
    timeout: 30000
  }).catch(() => {});
  await page.waitForTimeout(5000);
  
  // click allow cookies
  try {
    const allowBtn = page.getByRole('button', { name: /allow all/i });
    if (await allowBtn.isVisible()) await allowBtn.click();
  } catch (e) {}

  // In figma_full_view.png, "Home / Desktop / 1441" is around x: 1200, y: 418
  // Let's click there and zoom in!
  await page.mouse.click(1200, 418);
  await page.keyboard.press('Shift+2');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'C:/Users/amiti/.gemini/antigravity-ide/brain/137d3147-de1d-4c33-ad3e-d744faaad234/figma_home_frame.png' });
  console.log('Saved figma_home_frame.png');
  await browser.close();
}

captureHomeFrame();
