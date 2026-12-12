import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');

function walk(dir: string, exts: string[]): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full, exts));
    else if (exts.some((ext) => e.name.endsWith(ext))) out.push(full);
  }
  return out;
}

const htmlFiles = walk(DIST, ['.html']);
let missingAssets = 0;
let badSvgs = 0;
let missingAlts = 0;
const checkedAssets = new Set<string>();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DIST, file).replace(/\\/g, '/');

  // Check CSS/JS/Icon refs
  const assetMatches = [
    ...html.matchAll(/<link\b[^>]*rel=["'](?:stylesheet|icon)["'][^>]*href=["']([^"']+)["'][^>]*>/gi),
    ...html.matchAll(/<script\b[^>]*src=["']([^"']+)["'][^>]*>/gi),
    ...html.matchAll(/<img\b[^>]*src=["']([^"']+)["'][^>]*>/gi),
  ];

  for (const m of assetMatches) {
    const ref = m[1];
    if (ref.startsWith('http://') || ref.startsWith('https://') || ref.startsWith('data:')) continue;
    const cleanRef = ref.split('?')[0].split('#')[0];
    const targetPath = cleanRef.startsWith('/')
      ? path.join(DIST, cleanRef.replace(/^\//, ''))
      : path.resolve(path.dirname(file), cleanRef);
    checkedAssets.add(cleanRef);
    if (!fs.existsSync(targetPath)) {
      missingAssets++;
      console.error(`❌ Missing local asset ${cleanRef} referenced in ${rel}`);
    }
  }

  // Check img alt
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/alt=["'][^"']+["']/i.test(m[0])) {
      missingAlts++;
      console.error(`❌ <img> missing non-empty alt in ${rel}`);
    }
  }

  // Check SVG viewBox & explicit size
  for (const m of html.matchAll(/<svg\b[^>]*>/gi)) {
    const tag = m[0];
    if (!/viewBox=/i.test(tag)) {
      badSvgs++;
      console.error(`❌ <svg> missing viewBox in ${rel}`);
    }
    if (!/width=/i.test(tag) && !/w-\d/.test(tag)) {
      badSvgs++;
      console.error(`❌ <svg> missing explicit width constraint in ${rel}`);
    }
  }
}

// Measure CSS & JS bundle sizes in dist/_astro
const astroDir = path.join(DIST, '_astro');
let cssBytes = 0;
let jsBytes = 0;
if (fs.existsSync(astroDir)) {
  for (const f of fs.readdirSync(astroDir)) {
    const size = fs.statSync(path.join(astroDir, f)).size;
    if (f.endsWith('.css')) cssBytes += size;
    if (f.endsWith('.js')) jsBytes += size;
  }
}

console.log(
  `Checked ${htmlFiles.length} HTML files | Unique local assets: ${checkedAssets.size} | Missing: ${missingAssets} | Bad SVGs: ${badSvgs} | Missing img alts: ${missingAlts}`
);
console.log(`Bundle sizes: CSS ${(cssBytes / 1024).toFixed(2)} KB | JS ${(jsBytes / 1024).toFixed(2)} KB`);

if (missingAssets > 0 || badSvgs > 0 || missingAlts > 0) {
  process.exit(1);
}
console.log('✅ Local assets & SVG check passed.');
