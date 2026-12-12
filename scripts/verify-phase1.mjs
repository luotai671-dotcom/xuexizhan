import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function countChineseChars(text) {
  // Strip frontmatter
  const body = text.replace(/^---[\s\S]*?---\s*/, '');
  const matches = body.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

const services = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/services.json'), 'utf8')).services;
const ranking = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/ranking-order.json'), 'utf8')).order;
const affiliates = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/affiliate-links.json'), 'utf8'));

let errors = 0;
function fail(msg) {
  console.error('❌ FAIL:', msg);
  errors++;
}

if (services.length !== 23) fail(`Expected 23 services, got ${services.length}`);
if (ranking.length !== 23) fail(`Expected 23 ranking entries, got ${ranking.length}`);
if (Object.keys(affiliates.whitelist).length !== 23) fail(`Expected 23 affiliate whitelist entries`);

if (ranking[0]?.slug !== 'shandianshu') fail('Rank 1 must be shandianshu');
if (ranking[1]?.slug !== 'dalaoyun') fail('Rank 2 must be dalaoyun');
if (ranking[6]?.slug !== 'jilianyun') fail('Rank 7 must be jilianyun');

const rank3to6 = new Set(ranking.slice(2, 6).map((r) => r.slug));
for (const expected of ['liulianyun', 'huanqiuti', 'shenxing', 'yunjiexian']) {
  if (!rank3to6.has(expected)) fail(`Rank 3-6 missing ${expected}`);
}

console.log('--- Checking 23 airport review lengths (CJK characters) ---');
const under2000 = [];
for (const svc of services) {
  const mdPath = path.join(ROOT, 'src/content/airports', `${svc.slug}.md`);
  if (!fs.existsSync(mdPath)) {
    fail(`Missing airport review markdown: ${svc.slug}.md`);
    continue;
  }
  const content = fs.readFileSync(mdPath, 'utf8');
  const cjkCount = countChineseChars(content);
  if (cjkCount < 2000) {
    under2000.push({ slug: svc.slug, name: svc.name, cjkCount });
  }
}
if (under2000.length > 0) {
  console.log('⚠️ Reviews under 2000 CJK chars:', under2000);
} else {
  console.log('✅ All 23 airport reviews have >= 2000 CJK characters.');
}

// Check built dist/
const distDir = path.join(ROOT, 'dist');
if (fs.existsSync(distDir)) {
  const requiredPages = [
    'index.html',
    'hot-search/index.html',
    'recommend/index.html',
    'ranking/index.html',
    'reviews/index.html',
    'ai-tools/index.html',
    'tutorials/index.html',
    'knowledge/index.html',
    'about/index.html',
    'sitemap-index.xml',
    'search-index.json',
    '_redirects',
    'go.html',
    'robots.txt',
  ];
  for (const rel of requiredPages) {
    if (!fs.existsSync(path.join(distDir, rel))) {
      fail(`Missing built file: dist/${rel}`);
    }
  }
  for (const svc of services) {
    if (!fs.existsSync(path.join(distDir, 'airport', svc.slug, 'index.html'))) {
      fail(`Missing built airport page: dist/airport/${svc.slug}/index.html`);
    }
    if (!fs.existsSync(path.join(distDir, 'go', svc.slug, 'index.html'))) {
      fail(`Missing built go page: dist/go/${svc.slug}/index.html`);
    }
  }
  console.log('✅ All required dist/ pages verified.');
} else {
  console.log('ℹ️ dist/ not found yet; run npm run build first.');
}

if (errors > 0) {
  console.error(`\nVerification finished with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log('\n🎉 All structural checks passed!');
}
