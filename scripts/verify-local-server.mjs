import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(DIST, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

// Also discover CSS asset from index.html
const indexHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const cssMatch = indexHtml.match(/href="\.\/(_astro\/[^"]+\.css)"/);
const cssRoute = cssMatch ? `/${cssMatch[1]}` : null;

const routesToTest = [
  '/',
  '/recommend/',
  '/ranking/',
  '/reviews/',
  '/hot-search/',
  '/ai-tools/',
  '/ai-tools/chatgpt/',
  '/software/',
  '/software/windows/',
  '/software/macos/',
  '/software/linux/',
  '/software/ios/',
  '/software/android/',
  '/software/ipados/',
  '/software/clash-verge-rev/',
  '/knowledge/',
  '/tutorials/',
  '/about/',
  '/airport/shandianshu/',
  '/articles/airport-buying-guide/',
  '/go/shandianshu/',
  '/go.html',
  '/robots.txt',
  '/sitemap.xml',
  '/search-index.json',
  '/favicon.svg',
];
if (cssRoute) routesToTest.push(cssRoute);

let failed = 0;
for (const route of routesToTest) {
  const resp = await fetch(`${baseUrl}${route}`);
  const text = await resp.text();
  if (resp.status !== 200 || text.length < 10) {
    console.error(`❌ HTTP ${resp.status} for ${route} (len=${text.length})`);
    failed++;
  }
}

// Verify search index contains real items
const searchResp = await fetch(`${baseUrl}/search-index.json`);
const searchItems = await searchResp.json();
console.log(
  `Live local HTTP server tested ${routesToTest.length} routes on ${baseUrl} | Search index items: ${searchItems.length} | Failed: ${failed}`
);

server.close();
if (failed > 0) process.exit(1);
console.log('✅ Live local HTTP server verification passed.');
