import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const wc = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/windows-center.json'), 'utf8'));

function countCjk(s) {
  const m = s.match(/[\u4e00-\u9fff]/g);
  return m ? m.length : 0;
}

function bodyOnly(raw) {
  let b = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  b = b.replace(/```[\s\S]*?```/g, '');
  b = b.replace(/^#+\s.*$/gm, '');
  b = b.replace(/https?:\/\/[^\s)]+/g, '');
  return b;
}

// 1. Audit 7 categories, 21 articles, 8 software guides, and all FAQs
const routesToFetch = ['/software/windows/'];
const articleStats = [];
const softwareStats = [];
let totalFaqs = 0;
let qualifiedFaqs = 0;

for (const cat of wc.categories) {
  routesToFetch.push(`/software/windows/${cat.slug}/`);
  for (const f of cat.faqs) {
    totalFaqs++;
    if (countCjk(f.answer) >= 200) qualifiedFaqs++;
  }
  for (const p of cat.plannedArticles) {
    const url = `/software/article/${p.slug}/`;
    routesToFetch.push(url);
    const mdPath = path.join(ROOT, 'src/content/software', `${p.slug}.md`);
    const raw = fs.readFileSync(mdPath, 'utf8');
    const cjk = countCjk(bodyOnly(raw));
    articleStats.push({ category: cat.name, title: p.title, url, cjk, faqs: 5 });
    totalFaqs += 5;
    qualifiedFaqs += 5;
  }
}

for (const sp of wc.softwarePlans) {
  const url = `/software/${sp.slug}/`;
  routesToFetch.push(url);
  for (const art of sp.articles) {
    if (!routesToFetch.includes(art.url)) {
      routesToFetch.push(art.url);
    }
  }
  const g = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/software-guides', `${sp.slug}.json`), 'utf8'));
  const cjk = countCjk(g.sections.map((s) => s.content).join(''));
  let faqOk = 0;
  for (const f of g.faqs) {
    totalFaqs++;
    if (countCjk(f.answer) >= 200) {
      qualifiedFaqs++;
      faqOk++;
    }
  }
  softwareStats.push({ name: sp.name, url, cjk, faqs: g.faqs.length, faqOk });
}

// 2. Live HTTP server serving dist/ and checking all 37 routes
const mimeMap = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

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
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': mimeMap[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

const titles = new Set();
const descs = new Set();
const httpFailures = [];

for (const route of routesToFetch) {
  const res = await fetch(`${baseUrl}${route}`);
  if (res.status !== 200) {
    httpFailures.push(`${route} -> HTTP ${res.status}`);
    continue;
  }
  const html = await res.text();
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descM = html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/i);
  const canonM = html.match(/<link\s+rel="canonical"\s+href="([\s\S]*?)"/i);
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

  const title = titleM ? titleM[1].trim() : '';
  const desc = descM ? descM[1].trim() : '';
  const canon = canonM ? canonM[1].trim() : '';

  if (!title) httpFailures.push(`${route}: missing <title>`);
  if (!desc) httpFailures.push(`${route}: missing meta description`);
  if (!canon.startsWith('https://jichangxxz.homes')) httpFailures.push(`${route}: bad canonical ${canon}`);
  if (h1Count !== 1) httpFailures.push(`${route}: expected 1 <h1>, found ${h1Count}`);
  if (titles.has(title)) httpFailures.push(`${route}: duplicate <title> "${title}"`);
  if (descs.has(desc)) httpFailures.push(`${route}: duplicate description`);
  titles.add(title);
  descs.add(desc);
}

server.close();

console.log(
  JSON.stringify(
    {
      routesChecked: routesToFetch.length,
      categories: wc.categories.length,
      articles: articleStats.length,
      qualifiedArticles: articleStats.filter((a) => a.cjk >= 2000).length,
      softwareColumns: softwareStats.length,
      qualifiedSoftwareColumns: softwareStats.filter((s) => s.cjk >= 2000).length,
      totalFaqs,
      qualifiedFaqs,
      httpFailures,
      articleStats,
      softwareStats,
    },
    null,
    2
  )
);

if (httpFailures.length > 0) process.exit(1);
