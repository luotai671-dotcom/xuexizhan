import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out.sort();
}

const files = walkHtml(DIST);
const titles = new Map<string, string>();
const descriptions = new Map<string, string>();

let publicPages = 0;
let goPages = 0;
let failures = 0;
let jsonLdCount = 0;

for (const file of files) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const isGo = rel.startsWith('go/') || rel === 'go.html';

  if (isGo) {
    goPages++;
    if (!/name="robots"\s+content="noindex,\s*nofollow,\s*noarchive,\s*nosnippet"/i.test(html)) {
      console.error(`❌ Redirect page missing strict noindex meta: ${rel}`);
      failures++;
    }
    continue;
  }

  publicPages++;

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    console.error(`❌ Missing <title>: ${rel}`);
    failures++;
  } else if (titles.has(title)) {
    console.error(`❌ Duplicate <title> ("${title}"): ${rel} <-> ${titles.get(title)}`);
    failures++;
  } else {
    titles.set(title, rel);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) {
    console.error(`❌ Missing meta description: ${rel}`);
    failures++;
  } else if (descriptions.has(desc)) {
    console.error(`❌ Duplicate meta description: ${rel} <-> ${descriptions.get(desc)}`);
    failures++;
  } else {
    descriptions.set(desc, rel);
  }

  if (!/<link\s+rel="canonical"\s+href="https:\/\/jichangxxz\.homes\//i.test(html)) {
    console.error(`❌ Missing or invalid canonical domain: ${rel}`);
    failures++;
  }

  if (!/<meta\s+name="author"\s+content="[^"]+"/i.test(html)) {
    console.error(`❌ Missing author meta tag: ${rel}`);
    failures++;
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    console.error(`❌ Expected exactly 1 <h1>, found ${h1Matches.length}: ${rel}`);
    failures++;
  }

  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    console.error(`❌ Missing JSON-LD structured data: ${rel}`);
    failures++;
  } else {
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
        jsonLdCount++;
      } catch {
        console.error(`❌ Invalid JSON-LD syntax in ${rel}`);
        failures++;
      }
    }
  }
}

for (const reqRoot of ['index.html', 'robots.txt', 'sitemap.xml']) {
  if (!fs.existsSync(path.join(ROOT, reqRoot))) {
    console.error(`❌ Missing required root file: ${reqRoot}`);
    failures++;
  }
}

for (const reqDist of ['_redirects', 'go.html', 'robots.txt', 'sitemap.xml', 'search-index.json']) {
  if (!fs.existsSync(path.join(DIST, reqDist))) {
    console.error(`❌ Missing required dist file: dist/${reqDist}`);
    failures++;
  }
}

console.log(
  `SEO & GEO check: ${publicPages} public pages, ${goPages} redirect pages, ${jsonLdCount} valid JSON-LD blocks | Failures: ${failures}`
);
if (failures > 0) {
  process.exit(1);
}
console.log('✅ All SEO, GEO, structured data, and root file checks passed.');
