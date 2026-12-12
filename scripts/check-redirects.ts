import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const services = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/services.json'), 'utf8')).services;
const redirectsTxt = fs.readFileSync(path.join(ROOT, 'public/_redirects'), 'utf8');
const nginxTxt = fs.readFileSync(path.join(ROOT, 'nginx-redirects.conf'), 'utf8');
const goHtmlTxt = fs.readFileSync(path.join(ROOT, 'public/go.html'), 'utf8');

let errors = 0;
function fail(msg: string) {
  console.error('❌ FAIL:', msg);
  errors++;
}

if (!goHtmlTxt.includes('noindex, nofollow, noarchive, nosnippet')) {
  fail('public/go.html missing noindex, nofollow, noarchive, nosnippet');
}

for (const s of services) {
  const expected302 = `/go/${s.slug}  ${s.affiliateUrl}  302`;
  if (!redirectsTxt.includes(expected302)) {
    fail(`public/_redirects missing exact 302 rule for ${s.slug}`);
  }
  if (!nginxTxt.includes(`return 302 ${s.affiliateUrl};`)) {
    fail(`nginx-redirects.conf missing 302 rule for ${s.slug}`);
  }
  if (!goHtmlTxt.includes(s.affiliateUrl)) {
    fail(`public/go.html missing whitelisted URL for ${s.slug}`);
  }

  // Check built static fallback page
  const builtGo = path.join(ROOT, 'dist', 'go', s.slug, 'index.html');
  if (!fs.existsSync(builtGo)) {
    fail(`Missing built /go/${s.slug}/index.html`);
  } else {
    const html = fs.readFileSync(builtGo, 'utf8');
    if (!html.includes('noindex, nofollow, noarchive, nosnippet')) {
      fail(`/go/${s.slug}/index.html missing noindex, nofollow, noarchive, nosnippet`);
    }
    if (!html.includes(s.affiliateUrl)) {
      fail(`/go/${s.slug}/index.html missing target affiliate URL`);
    }
    if (html.includes(`url=/go/${s.slug}`)) {
      fail(`Redirect loop detected in /go/${s.slug}/index.html`);
    }
  }
}

if (errors > 0) process.exit(1);
console.log(`✅ 302 redirect & whitelist check passed for all ${services.length} airports.`);
