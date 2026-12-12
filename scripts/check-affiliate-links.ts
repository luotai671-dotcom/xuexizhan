import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const services = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/services.json'), 'utf8')).services;
const affiliateTargets = new Set<string>(services.map((s: any) => s.affiliateUrl));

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

// 1. Scan src/ (excluding services.json & affiliate-links.json) for raw external affiliate URLs
const srcFiles = walk(path.join(ROOT, 'src'), ['.md', '.mdx', '.ts', '.tsx', '.astro', '.json', '.html']);
let directLeaksInSrc = 0;
for (const file of srcFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (rel === 'src/data/services.json' || rel === 'src/data/affiliate-links.json') continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const url of affiliateTargets) {
    if (text.includes(url)) {
      directLeaksInSrc++;
      console.error(`❌ Raw affiliate URL found in ${rel}: ${url}`);
    }
  }
}

// 2. Scan dist/ public HTML (excluding dist/go/ and dist/go.html) for raw affiliate URLs and verify rel attributes on /go/ links
const distHtml = walk(path.join(ROOT, 'dist'), ['.html']);
let goLinksCount = 0;
let missingRelCount = 0;
let directLeaksInDist = 0;

for (const file of distHtml) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (rel.startsWith('dist/go/') || rel === 'dist/go.html') continue;
  const html = fs.readFileSync(file, 'utf8');

  for (const url of affiliateTargets) {
    if (html.includes(url)) {
      directLeaksInDist++;
      console.error(`❌ Raw affiliate URL leaked in public HTML ${rel}: ${url}`);
    }
  }

  const aTags = [...html.matchAll(/<a\b[^>]*href=["']([^"']*go\/[a-z0-9-]+[^"']*)["'][^>]*>/gi)];
  for (const m of aTags) {
    goLinksCount++;
    const tag = m[0];
    const relMatch = tag.match(/rel=["']([^"']+)["']/i);
    const relVal = relMatch ? relMatch[1] : '';
    for (const req of ['nofollow', 'sponsored', 'noopener', 'noreferrer']) {
      if (!relVal.includes(req)) {
        missingRelCount++;
        console.error(`❌ Missing rel="${req}" on ${m[1]} in ${rel}`);
      }
    }
  }
}

console.log(
  `Scanned ${srcFiles.length} src files & ${distHtml.length} dist HTML files | /go/ links: ${goLinksCount} | Src leaks: ${directLeaksInSrc} | Dist leaks: ${directLeaksInDist} | Missing rel: ${missingRelCount}`
);

if (directLeaksInSrc > 0 || directLeaksInDist > 0 || missingRelCount > 0) {
  process.exit(1);
}
console.log('✅ Affiliate link isolation check passed.');
