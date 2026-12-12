import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://jichangxxz.homes';
const KEY = 'a8f3c9d1e4b247f8901c2d3e4f5a6b7c';
const SITEMAP_PATH = path.join(process.cwd(), 'dist', 'sitemap.xml');

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error('dist/sitemap.xml not found. Run npm run build first.');
    process.exit(1);
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  const payload = {
    host: 'jichangxxz.homes',
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  };

  console.log(`Prepared IndexNow payload with ${urlList.length} URLs for ${SITE}.`);
  if (process.argv.includes('--dry-run') || !process.argv.includes('--submit')) {
    console.log('Dry-run mode (pass --submit after live deployment to send to api.indexnow.org).');
    return;
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log('IndexNow response status:', res.status);
}

main();
