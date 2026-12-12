import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const AFFILIATE_OUT = path.join(ROOT, 'src', 'data', 'affiliate-links.json');
const REDIRECTS_OUT = path.join(ROOT, 'public', '_redirects');
const NGINX_OUT = path.join(ROOT, 'nginx-redirects.conf');
const GO_HTML_OUT = path.join(ROOT, 'public', 'go.html');

function walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

const servicesRaw = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf8'));
const services = servicesRaw.services;

const whitelist = {};
const allowedTargets = new Set();

for (const s of services) {
  whitelist[s.slug] = {
    id: s.id,
    slug: s.slug,
    name: s.name,
    goPath: `/go/${s.slug}/`,
    targetUrl: s.affiliateUrl,
    backupTargetUrl: s.affiliateUrl,
    inviteCode: s.inviteCode,
    coupon: s.coupon,
    rel: 'nofollow sponsored noopener noreferrer',
    commercialDisclosure: '商业推广链接（含邀请返佣关系）',
  };
  allowedTargets.add(s.affiliateUrl);
}

// Scan all content, data, pages, components, and layouts for external links or /go/ links
const filesToScan = [
  ...walkFiles(path.join(ROOT, 'src'), ['.md', '.mdx', '.ts', '.tsx', '.astro', '.json', '.html']),
];

const scannedReferences = [];
const urlRegex = /https?:\/\/[^\s)"'<>]+/g;
const goRegex = /\/go\/([a-z0-9-]+)/g;

for (const file of filesToScan) {
  if (path.resolve(file) === path.resolve(AFFILIATE_OUT)) continue;
  const relFile = path.relative(ROOT, file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');

  const urls = [...text.matchAll(urlRegex)].map((m) => m[0]);
  const goSlugs = [...text.matchAll(goRegex)].map((m) => m[1]);

  const matchedAffiliates = urls.filter((u) => allowedTargets.has(u));
  if (matchedAffiliates.length > 0 || goSlugs.length > 0) {
    scannedReferences.push({
      file: relFile,
      directAffiliateUrls: [...new Set(matchedAffiliates)],
      goSlugs: [...new Set(goSlugs)].filter((slug) => Boolean(whitelist[slug])),
    });
  }
}

const affiliateJson = {
  meta: {
    generatedAt: new Date().toISOString(),
    totalWhitelisted: services.length,
    redirectStatus: 302,
    relAttribute: 'nofollow sponsored noopener noreferrer',
    arbitraryExternalRedirectAllowed: false,
    note: '仅允许跳转到已登记的23家机场白名单目标，禁止接受任意外部URL参数。',
  },
  whitelist,
  scannedReferences,
};

fs.writeFileSync(AFFILIATE_OUT, JSON.stringify(affiliateJson, null, 2) + '\n', 'utf8');

// Ensure public/ exists
fs.mkdirSync(path.join(ROOT, 'public'), { recursive: true });

// 1. public/_redirects
const redirectLines = [
  '# 机场学习站 AFF 302 白名单跳转规则（禁止任意外部URL跳转）',
  ...services.flatMap((s) => [
    `/go/${s.slug}  ${s.affiliateUrl}  302`,
    `/go/${s.slug}/  ${s.affiliateUrl}  302`,
  ]),
];
fs.writeFileSync(REDIRECTS_OUT, redirectLines.join('\n') + '\n', 'utf8');

// 2. nginx-redirects.conf
const nginxLines = [
  '# 机场学习站 Nginx 302 白名单跳转配置',
  '# 请在 server {} 块中 include 此文件',
  '',
  ...services.map(
    (s) =>
      `location ~ ^/go/${s.slug}/?$ {\n    return 302 ${s.affiliateUrl};\n}\n`
  ),
  'location ^~ /go/ {',
  '    return 404;',
  '}',
];
fs.writeFileSync(NGINX_OUT, nginxLines.join('\n') + '\n', 'utf8');

// 3. public/go.html (Whitelist-only client fallback)
const whitelistMapLiteral = JSON.stringify(
  Object.fromEntries(
    services.map((s) => [
      s.slug,
      { name: s.name, url: s.affiliateUrl, coupon: s.coupon },
    ])
  ),
  null,
  2
);

const goHtml = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
  <title>正在安全跳转 - 机场学习站</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #f4f6f9; color: #0f172a; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 1rem; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; max-width: 480px; width: 100%; padding: 2rem; box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06); }
    .badge { display: inline-block; background: #ecfdf5; color: #0f766e; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; margin-bottom: 12px; }
    h1 { font-size: 1.25rem; margin: 0 0 0.75rem; }
    p { font-size: 0.925rem; color: #475569; line-height: 1.6; margin: 0 0 1rem; }
    .btn { display: inline-block; background: #0f766e; color: #fff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 600; font-size: 0.9rem; }
    .err { color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; padding: 12px; border-radius: 8px; }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge">商业推广跳转 · 白名单校验</div>
    <h1 id="title">正在校验目标链接...</h1>
    <p id="desc">本站仅允许跳转至已登记的 23 家服务商官方推广页面，禁止任意外部 URL 参数跳转。</p>
    <div id="action"></div>
  </main>
  <script>
    (function () {
      var WHITELIST = ${whitelistMapLiteral};
      var params = new URLSearchParams(window.location.search);
      var slug = (params.get('id') || params.get('to') || params.get('slug') || '').trim().toLowerCase();
      var titleEl = document.getElementById('title');
      var descEl = document.getElementById('desc');
      var actionEl = document.getElementById('action');

      if (!slug || !Object.prototype.hasOwnProperty.call(WHITELIST, slug)) {
        titleEl.textContent = '无效或未授权的跳转目标';
        descEl.innerHTML = '<div class="err">目标标识不在本站 23 家白名单内，已拦截此次跳转。</div>';
        actionEl.innerHTML = '<a class="btn" href="/">返回机场学习站首页</a>';
        return;
      }

      var item = WHITELIST[slug];
      titleEl.textContent = '即将前往：' + item.name + '（商业推广入口）';
      descEl.textContent = '提示：该链接包含本站商业推广/邀请参数' + (item.coupon && item.coupon !== '无' ? '，可用优惠码：' + item.coupon : '') + '。';
      var link = document.createElement('a');
      link.className = 'btn';
      link.href = item.url;
      link.rel = 'nofollow sponsored noopener noreferrer';
      link.textContent = '立即前往 ' + item.name;
      actionEl.appendChild(link);

      setTimeout(function () {
        window.location.replace(item.url);
      }, 600);
    })();
  </script>
</body>
</html>
`;
fs.writeFileSync(GO_HTML_OUT, goHtml, 'utf8');

console.log(`AFF system generated: ${services.length} whitelisted targets, ${scannedReferences.length} scanned files.`);
