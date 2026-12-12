import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walk(DIST);
let totalLinks = 0;
let brokenLinks = 0;

for (const file of htmlFiles) {
  const rawHtml = fs.readFileSync(file, 'utf8');
  const html = rawHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const hrefs = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);

  for (const href of hrefs) {
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('#') ||
      href.startsWith('mailto:')
    ) {
      continue;
    }
    totalLinks++;
    const rawPath = href.split('#')[0].split('?')[0];
    const decoded = decodeURIComponent(rawPath);

    const candidates = decoded.startsWith('/')
      ? [
          path.join(DIST, decoded.replace(/^\//, '')),
          path.join(DIST, decoded.replace(/^\//, ''), 'index.html'),
        ]
      : [
          path.resolve(path.dirname(file), decoded),
          path.resolve(path.dirname(file), decoded, 'index.html'),
        ];

    if (!candidates.some((c) => fs.existsSync(c))) {
      brokenLinks++;
      console.error(`❌ Broken internal link "${href}" in ${rel}`);
    }
  }
}

console.log(`Checked ${totalLinks} internal links across ${htmlFiles.length} pages | Broken: ${brokenLinks}`);
if (brokenLinks > 0) process.exit(1);
console.log('✅ Internal link integrity check passed.');
