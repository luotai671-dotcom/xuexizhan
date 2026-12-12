import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(full));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const allHtmlFiles = walkHtml(DIST);
const publicRoutes = new Set<string>();
const inboundCount = new Map<string, number>();

for (const file of allHtmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel.startsWith('go/') || rel === 'go.html' || rel === '404.html') continue;
  const route = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  publicRoutes.add(route);
  inboundCount.set(route, 0);
}

for (const file of allHtmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel.startsWith('go/') || rel === 'go.html') continue;
  const fromRoute = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  for (const m of html.matchAll(/href="([^"#?]+)"/gi)) {
    const href = m[1];
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
    if (/\.(css|js|png|jpg|jpeg|svg|webp|xml|txt|json)$/i.test(href)) continue;

    // Resolve relative portable path back to canonical route
    const resolvedFile = path.posix.normalize(path.posix.join(path.posix.dirname(rel), href));
    const normRoute =
      resolvedFile === 'index.html' || resolvedFile === '.'
        ? '/'
        : '/' + resolvedFile.replace(/index\.html$/, '').replace(/\/+$/, '') + '/';

    if (normRoute !== fromRoute && inboundCount.has(normRoute)) {
      inboundCount.set(normRoute, (inboundCount.get(normRoute) || 0) + 1);
    }
  }
}

const orphans = [...inboundCount.entries()]
  .filter(([route, count]) => route !== '/' && count === 0)
  .map(([route]) => route);

if (orphans.length > 0) {
  for (const o of orphans) {
    console.error(`❌ Orphan page detected (0 inbound links): ${o}`);
  }
}

console.log(`Orphan page audit: ${publicRoutes.size} public routes | Orphans: ${orphans.length}`);
if (orphans.length > 0) process.exit(1);
console.log('✅ Zero orphan pages check passed.');
