// Keep the supplied originals, serving optimized copies of the same artwork.
import sharp from 'sharp';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
for (const file of readdirSync('public/assets')) {
  if (!file.endsWith('.png')) continue;
  const name = file.replace('.png', '.webp');
  const small = ['maps.png', 'whatsapp.png', 'logo.png', 'trust-logo.png'].includes(file);
  await sharp('public/assets/' + file).resize({ width: small ? 256 : 2400, withoutEnlargement: true }).webp({ quality: 90 }).toFile('public/assets/' + name);
}
for (const file of ['components/HomeContent.tsx', 'components/AboutContent.tsx', 'components/DepartmentGrid.tsx', 'components/Emergency.tsx', 'components/Footer.tsx', 'components/FloatingActions.tsx', 'components/Header.tsx', 'app/contact/page.tsx', 'app/departments/[slug]/page.tsx', 'app/[info]/page.tsx', 'app/globals.css', 'lib/departments.ts']) {
  writeFileSync(file, readFileSync(file, 'utf8').replace(/(\/assets\/[^"'\s)]+)\.png/g, '$1.webp'));
}
for (const file of ['components/HomeContent.tsx', 'components/AboutContent.tsx', 'components/DepartmentGrid.tsx']) {
  writeFileSync(file, readFileSync(file, 'utf8').replace(/<img src="(\/assets\/(?:dept-[^"]+|camp-[^"]+|about-entrance[^"]+))"/g, '<img loading="lazy" decoding="async" src="$1"'));
}
