import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

const redirectsRaw = fs.readFileSync(path.join(ROOT, 'public/_redirects'), 'utf8');
const nginxRaw = fs.readFileSync(path.join(ROOT, 'nginx-redirects.conf'), 'utf8');
const sitemapRaw = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');

let failures = 0;

// 1. Verify FlashMouse 302 rule & exact invite code m28TvPVX
const expectedTarget = 'https://chenpin.shandianshuaff.com/#/?code=m28TvPVX';
const redirectsRegex = new RegExp(`^/go/shandianshu/?\\s+${expectedTarget.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+302$`, 'm');
if (!redirectsRegex.test(redirectsRaw)) {
  console.error('❌ public/_redirects missing exact 302 rule for /go/shandianshu');
  failures++;
}
if (!nginxRaw.includes(expectedTarget)) {
  console.error('❌ nginx-redirects.conf missing exact target for shandianshu');
  failures++;
}

// 2. Verify /go/shandianshu/index.html has noindex & exact target & no redirect loop
const goHtmlPath = path.join(DIST, 'go/shandianshu/index.html');
if (!fs.existsSync(goHtmlPath)) {
  console.error('❌ Missing dist/go/shandianshu/index.html');
  failures++;
} else {
  const goHtml = fs.readFileSync(goHtmlPath, 'utf8');
  if (!goHtml.includes('noindex, nofollow')) {
    console.error('❌ dist/go/shandianshu/index.html missing noindex, nofollow');
    failures++;
  }
  if (!goHtml.includes(expectedTarget)) {
    console.error('❌ dist/go/shandianshu/index.html missing exact invite code m28TvPVX');
    failures++;
  }
  if (goHtml.includes('/go/shandianshu')) {
    console.error('❌ Redirect loop detected in dist/go/shandianshu/index.html');
    failures++;
  }
}

// 3. Verify /go/ and /go.html do NOT appear in sitemap.xml
if (sitemapRaw.includes('/go/') || sitemapRaw.includes('/go.html')) {
  console.error('❌ /go/ or /go.html wrongly included in dist/sitemap.xml');
  failures++;
}

console.log(`Affiliate redirect audit: FlashMouse 302 + invite code m28TvPVX + noindex + sitemap exclusion | Failures: ${failures}`);
if (failures > 0) process.exit(1);
console.log('✅ Affiliate redirect & FlashMouse 302 isolation check passed.');
