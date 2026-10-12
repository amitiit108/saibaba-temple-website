import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const source = process.argv[2];
if (!source) throw new Error('Usage: node scripts/audit-design.mjs <supplied-design-directory>');
const sha = path => createHash('sha256').update(readFileSync(path)).digest('hex');
const assets = readdirSync(join(source, 'assets'));
const missing = assets.filter(name => !existsSync(join('public/assets', name)));
const changed = assets.filter(name => !missing.includes(name) && sha(join(source, 'assets', name)) !== sha(join('public/assets', name)));
function files(path) { return readdirSync(path, { withFileTypes: true }).flatMap(item => item.isDirectory() ? files(join(path, item.name)) : [join(path, item.name)]); }
const references = new Set();
const fontReferences = new Set();
for (const path of [...files('app'), ...files('components'), ...files('lib')].filter(path => /\.(css|tsx?|jsx?)$/.test(path))) {
  const text = readFileSync(path, 'utf8');
  for (const match of text.matchAll(/\/assets\/([a-z0-9-]+\.(?:png|webp|svg))/g)) references.add(match[1]);
  for (const match of text.matchAll(/\/fonts\/([a-z0-9-]+\.ttf)/g)) fontReferences.add(match[1]);
}
const broken = [...references].filter(name => !existsSync(join('public/assets', name)));
const brokenFonts = [...fontReferences].filter(name => !existsSync(join('public/fonts', name)));
const unoptimized = [...references].filter(name => name.endsWith('.png') && existsSync(join('public/assets', name.replace('.png', '.webp'))));
const normalize = text => text.replaceAll('/assets/', 'assets/').replace(/(assets\/[a-z0-9-]+)\.webp/g, '$1.png');
const cssRetained = normalize(readFileSync('app/globals.css', 'utf8')) === normalize(readFileSync(join(source, 'styles.css'), 'utf8'));
const expectedData = readFileSync(join(source, 'departments-data.js'), 'utf8')
  .replace('role =>', '(role: string) =>').replace('window.DEPARTMENTS =', 'export const departments =')
  .replaceAll("'assets/", "'/assets/").replace(/(\/assets\/[^"'\s)]+)\.png/g, '$1.webp')
  + '\nexport type DepartmentSlug = keyof typeof departments;\n';
const dataRetained = readFileSync('lib/departments.ts', 'utf8') === expectedData;
const sectionOrder = text => [...text.matchAll(/<section\b[^>]*\bclass(?:Name)?="([^"]+)"/g)].map(match => match[1]);
const anatomy = [
  ['index.html', 'components/HomeContent.tsx'],
  ['about.html', 'components/AboutContent.tsx'],
  ['department.html', 'app/departments/[slug]/page.tsx'],
].map(([original, current]) => {
  const sourceSections = sectionOrder(readFileSync(join(source, original), 'utf8'));
  const markup = readFileSync(current, 'utf8').replace('<Emergency />', readFileSync('components/Emergency.tsx', 'utf8'));
  const currentSections = sectionOrder(markup);
  return { page: original, sourceSections, currentSections, retained: JSON.stringify(sourceSections) === JSON.stringify(currentSections) };
});
const report = { originalAssets: assets.length, missing, changed, referencedAssets: references.size, brokenReferences: broken, referencedFonts: fontReferences.size, brokenFonts, unoptimizedImageReferences: unoptimized, originalCssRetained: cssRetained, originalDepartmentContentRetained: dataRetained, pageAnatomy: anatomy };
console.log(JSON.stringify(report, null, 2));
if (missing.length || changed.length || broken.length || brokenFonts.length || unoptimized.length || !cssRetained || !dataRetained || anatomy.some(page => !page.retained)) process.exitCode = 1;
