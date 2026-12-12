import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

// Copy robots.txt and sitemap.xml to root
fs.copyFileSync(path.join(ROOT, 'public', 'robots.txt'), path.join(ROOT, 'robots.txt'));
if (fs.existsSync(path.join(DIST, 'sitemap.xml'))) {
  fs.copyFileSync(path.join(DIST, 'sitemap.xml'), path.join(ROOT, 'sitemap.xml'));
}

let html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

// dist/index.html already has ./_astro/, ./favicon.svg, ./recommend/index.html, etc.
// For root index.html, map ./ -> ./dist/ (except ./index.html -> ./index.html and ./favicon.svg -> ./public/favicon.svg)
const parts = html.split(/(<script\b[^>]*>[\s\S]*?<\/script>)/gi);
for (let i = 0; i < parts.length; i++) {
  if (i % 2 === 1) continue;
  parts[i] = parts[i].replace(/href="\.\/([^"]*)"/g, (full, sub) => {
    if (sub === 'index.html' || sub.startsWith('index.html#')) {
      return `href="./${sub}"`;
    }
    if (sub === 'favicon.svg') {
      return 'href="./public/favicon.svg"';
    }
    if (sub.startsWith('dist/')) {
      return full;
    }
    return `href="./dist/${sub}"`;
  });
}

fs.writeFileSync(path.join(ROOT, 'index.html'), parts.join(''), 'utf8');
console.log('Synced root index.html (with ./dist/ relative paths), robots.txt, and sitemap.xml.');
