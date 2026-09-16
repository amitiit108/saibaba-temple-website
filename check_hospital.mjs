import { chromium } from 'playwright';

async function checkHospital() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3001/hospital', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'C:/Users/amiti/.gemini/antigravity-ide/brain/137d3147-de1d-4c33-ad3e-d744faaad234/preview_hospital_current.png', fullPage: true });
  await browser.close();
  console.log('Saved preview_hospital_current.png');
}

checkHospital();
