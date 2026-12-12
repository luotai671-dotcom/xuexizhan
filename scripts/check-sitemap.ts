import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const SITEMAP = path.join(DIST, 'sitemap.xml');
const ROBOTS = path.join(DIST, 'robots.txt');

let errors = 0;
function fail(msg: string) {
  console.error('❌ FAIL:', msg);
  errors++;
}

const forbiddenFiles = [
  'sitemap-index.xml',
  'sitemap-0.xml',
  'sitemap-1.xml',
  'post-sitemap.xml',
  'page-sitemap.xml',
  'ai-sitemap.xml',
  'software-sitemap.xml',
];

for (const f of forbiddenFiles) {
  if (fs.existsSync(path.join(DIST, f))) {
    fail(`Forbidden sub-sitemap found: dist/${f}`);
  }
}

if (!fs.existsSync(SITEMAP)) {
  fail('Missing unique dist/sitemap.xml');
} else {
  const xml = fs.readFileSync(SITEMAP, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  console.log(`Sitemap URL count: ${locs.length}`);
  if (locs.length === 0) fail('Sitemap has 0 URLs');
  if (locs.length > 50000) fail('Sitemap exceeds 50,000 URL limit');

  for (const u of locs) {
    if (!u.startsWith('https://jichangxxz.homes/')) {
      fail(`Non-canonical domain in sitemap: ${u}`);
    }
    if (u.includes('/go/') || u.includes('/go.html')) {
      fail(`Redirect URL leaked into sitemap: ${u}`);
    }
  }
}

if (!fs.existsSync(ROBOTS)) {
  fail('Missing dist/robots.txt');
} else {
  const robots = fs.readFileSync(ROBOTS, 'utf8');
  if (!robots.includes('Allow: /')) fail('robots.txt missing Allow: /');
  if (!robots.includes('Sitemap: https://jichangxxz.homes/sitemap.xml')) {
    fail('robots.txt does not reference unique https://jichangxxz.homes/sitemap.xml');
  }
  if (robots.includes('Disallow: /go')) {
    fail('robots.txt should NOT disallow /go (use noindex meta on redirect pages instead)');
  }
}

if (errors > 0) process.exit(1);
console.log('✅ Sitemap & robots.txt check passed.');
