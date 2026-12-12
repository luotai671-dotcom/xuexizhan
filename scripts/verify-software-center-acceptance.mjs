import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { analyzeMarkdownQuality } from '../src/lib/content-quality.ts';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const swCols = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/software-columns.json'), 'utf8'));
const wc = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/windows-center.json'), 'utf8'));
const arch = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/software-architecture.json'), 'utf8'));

const swDir = path.join(ROOT, 'src/content/software');
const swFiles = fs.readdirSync(swDir).filter((f) => f.endsWith('.md')).sort();
const publishedSlugs = new Set(swFiles.map((f) => f.replace(/\.md$/, '')));

// 1. Collect all 199 Software Center routes
const routes = ['/software/'];
for (const p of swCols.platforms) routes.push(`/software/${p.slug}/`);
for (const c of swCols.columns) routes.push(`/software/${c.slug}/`);
for (const cat of wc.categories) routes.push(`/software/windows/${cat.slug}/`);
for (const os of arch.platforms) {
  for (const cat of os.categories) routes.push(`/software/${os.slug}/${cat.slug}/`);
}
for (const sw of arch.software) {
  for (const cat of sw.categories) routes.push(`/software/${sw.slug}/${cat.slug}/`);
}
for (const slug of publishedSlugs) routes.push(`/software/article/${slug}/`);

// 2. Check category article counts
let emptyCategories = 0;
let categoriesWith3Plus = 0;
const categoriesUnder3 = [];

for (const cat of wc.categories) {
  const count = cat.plannedArticles.length + cat.existingSoftwareArticleIds.length + cat.existingBlogSlugs.length;
  if (count === 0) emptyCategories++;
  if (count >= 3) categoriesWith3Plus++;
  else categoriesUnder3.push(`/software/windows/${cat.slug}/ (${count})`);
}

for (const os of arch.platforms) {
  for (const cat of os.categories) {
    const newPub = cat.plans.filter((p) => publishedSlugs.has(p.slug)).length;
    const totalPub = newPub + os.existingSwIds.length + os.existingBlogSlugs.length;
    if (totalPub === 0) emptyCategories++;
    if (newPub >= 3) categoriesWith3Plus++;
    else categoriesUnder3.push(`/software/${os.slug}/${cat.slug}/ (新篇:${newPub}, 关联:${os.existingSwIds.length + os.existingBlogSlugs.length})`);
  }
}

for (const sw of arch.software) {
  for (const cat of sw.categories) {
    const newPub = cat.plans.filter((p) => publishedSlugs.has(p.slug)).length;
    const totalPub = newPub + sw.existingSwIds.length;
    if (totalPub === 0) emptyCategories++;
    if (newPub >= 3) categoriesWith3Plus++;
    else categoriesUnder3.push(`/software/${sw.slug}/${cat.slug}/ (新篇:${newPub}, 专栏已有:${sw.existingSwIds.length})`);
  }
}

// 3. Live HTTP server check across all 199 routes
const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST, reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

const titles = new Set();
const descs = new Set();
const httpFailures = [];

for (const r of routes) {
  const res = await fetch(`${baseUrl}${r}`);
  if (res.status !== 200) {
    httpFailures.push(`${r} -> HTTP ${res.status}`);
    continue;
  }
  const html = await res.text();
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '';
  const desc = (html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/i) || [])[1]?.trim() || '';
  const canon = (html.match(/<link\s+rel="canonical"\s+href="([\s\S]*?)"/i) || [])[1]?.trim() || '';
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

  if (!title) httpFailures.push(`${r}: missing title`);
  if (!desc) httpFailures.push(`${r}: missing description`);
  if (!canon.startsWith('https://jichangxxz.homes')) httpFailures.push(`${r}: bad canonical ${canon}`);
  if (h1Count !== 1) httpFailures.push(`${r}: h1Count=${h1Count}`);
  if (titles.has(title)) httpFailures.push(`${r}: duplicate title`);
  if (descs.has(desc)) httpFailures.push(`${r}: duplicate desc`);
  titles.add(title);
  descs.add(desc);
}

server.close();

let qualifiedArticles = 0;
for (const f of swFiles) {
  const m = analyzeMarkdownQuality(fs.readFileSync(path.join(swDir, f), 'utf8'));
  if (m.cjkCount >= 2000) qualifiedArticles++;
}

console.log(
  JSON.stringify(
    {
      totalRoutesChecked: routes.length,
      osHubs: swCols.platforms.length,
      softwareColumns: swCols.columns.length,
      totalCategories: wc.categories.length + arch.platforms.reduce((a, o) => a + o.categories.length, 0) + arch.software.reduce((a, s) => a + s.categories.length, 0),
      emptyCategories,
      categoriesWith3PlusDedicatedNew: categoriesWith3Plus,
      categoriesUnder3DedicatedNewCount: categoriesUnder3.length,
      totalPublishedArticles: swFiles.length,
      qualifiedArticles,
      httpFailures,
    },
    null,
    2
  )
);

if (httpFailures.length > 0 || emptyCategories > 0) process.exit(1);
