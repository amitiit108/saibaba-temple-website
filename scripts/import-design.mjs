// One-time, mechanical conversion of the supplied static design into React markup.
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
const source = process.argv[2];
if (!source) throw new Error('Pass the supplied static design directory as the first argument. This one-time importer overwrites imported markup and CSS.');
const read = name => readFileSync(`${source}/${name}`, 'utf8');
function jsx(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\bclass=/g, 'className=')
    .replace(/\bstroke-width=/g, 'strokeWidth=')
    .replace(/\bstroke-linecap=/g, 'strokeLinecap=')
    .replace(/\bstroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/\bstyle="([^"]*)"/g, (_, style) => 'style={' + JSON.stringify(Object.fromEntries(style.split(';').filter(x => x.trim()).map(part => { const [key, value] = part.split(':'); return [key.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), value.trim()]; }))) + '}')
    .replace(/src="assets\//g, 'src="/assets/')
    .replace(/href="department.html\?d=([^"&]+)"/g, 'href="/departments/$1"')
    .replace(/href="index.html([^" ]*)"/g, 'href="/$1"')
    .replace(/href="about.html"/g, 'href="/about"')
    .replace(/href="#contact"/g, 'href="/contact"')
    .replace(/href="#patient-info"/g, 'href="/contact#patient-information"')
    .replace(/href="\/#patient-info"/g, 'href="/contact#patient-information"')
    .replace(/href="(?:\/)?#blood-centre"/g, 'href="/about#blood-centre"')
    .replace(/href="(?:\/)?#donate"/g, 'href="/contact#donation"')
    .replace(/href="#home"/g, 'href="/"')
    .replace(/href="#pmjay">Learn more/g, 'href="/contact#patient-information">Learn more');
}
function component(name, html) {
  writeFileSync(`components/${name}.tsx`, `// Markup imported from the supplied design package.\nexport default function ${name}() { return (${jsx(html)}); }\n`);
}
const home = read('index.html');
const about = read('about.html');
component('HomeContent', home.match(/<main>([\s\S]*?)<\/main>/)[0].replace(/\b12\.923/g, '12,923'));
component('AboutContent', about.match(/<main>([\s\S]*?)<\/main>/)[0].replace('class="about-facilities"', 'class="about-facilities" id="facilities"').replace('<h3>Blood bank</h3>', '<h3 id="blood-centre">Blood bank</h3>'));
component('Emergency', home.match(/<section class="emergency"[\s\S]*?<\/section>/)[0]);
component('DepartmentGrid', home.match(/<section class="departments"[\s\S]*?<\/section>/)[0]);
component('Footer', home.match(/<footer[\s\S]*?<\/footer>/)[0]);
mkdirSync('lib', { recursive: true });
const data = read('departments-data.js').replace('role =>', '(role: string) =>').replace('window.DEPARTMENTS =', 'export const departments =').replaceAll("'assets/", "'/assets/");
writeFileSync('lib/departments.ts', data + '\nexport type DepartmentSlug = keyof typeof departments;\n');
writeFileSync('app/globals.css', read('styles.css').replaceAll("'assets/", "'/assets/"));
mkdirSync('public/assets', { recursive: true });
cpSync(`${source}/assets`, 'public/assets', { recursive: true });
