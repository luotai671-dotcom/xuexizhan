import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function walkHtml(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(full));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(DIST);

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel === 'go.html') continue;
  const depth = rel.split('/').length - 1;
  const prefix = depth === 0 ? './' : '../'.repeat(depth);

  let html = fs.readFileSync(file, 'utf8');

  // Rewrite CSS & favicon to depth-relative paths
  html = html.replace(/href="\/_astro\//g, `href="${prefix}_astro/`);
  html = html.replace(/href="\/favicon\.svg"/g, `href="${prefix}favicon.svg"`);

  // Rewrite internal <a href="/..."> outside <script> to depth-relative .../index.html
  const parts = html.split(/(<script\b[^>]*>[\s\S]*?<\/script>)/gi);
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) continue;
    parts[i] = parts[i].replace(/href="(\/[^"]*)"/g, (full, href) => {
      if (href.startsWith('//')) return full;
      if (href === '/') return `href="${prefix}index.html"`;
      const [rawPath, hash] = href.split('#');
      const clean = rawPath.replace(/^\//, '').replace(/\/$/, '');
      const hashSuffix = hash ? `#${hash}` : '';
      if (!clean) return `href="${prefix}index.html${hashSuffix}"`;
      if (clean.endsWith('.xml') || clean.endsWith('.json') || clean.endsWith('.html')) {
        return `href="${prefix}${clean}${hashSuffix}"`;
      }
      return `href="${prefix}${clean}/index.html${hashSuffix}"`;
    });
  }

  fs.writeFileSync(file, parts.join(''), 'utf8');
}

console.log(`Made ${htmlFiles.length} dist/*.html files portable for both HTTP and file://.`);
