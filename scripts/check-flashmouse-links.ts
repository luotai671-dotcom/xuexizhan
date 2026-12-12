import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(full));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

let failures = 0;
let internalReviewLinks = 0;
let affiliateGoLinks = 0;
let fmCards = 0;
let pagesWithFmCard = 0;

for (const file of walkHtml(DIST)) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel.startsWith('go/') || rel === 'go.html') continue;
  const html = fs.readFileSync(file, 'utf8');

  const cardCount = (html.match(/data-fm-card/g) || []).length;
  if (cardCount > 1) {
    console.error(`❌ Multiple FlashMouseRecommendation cards (${cardCount}) in ${rel}`);
    failures++;
  }
  if (cardCount > 0) {
    pagesWithFmCard++;
    fmCards += cardCount;
    if (rel.startsWith('ai-tools/')) {
      console.error(`❌ Unexpected FlashMouseRecommendation card on pure AI tool page: ${rel}`);
      failures++;
    }
  }

  // Check /airport/shandianshu/ internal links do NOT carry nofollow
  for (const m of html.matchAll(/<a\s+[^>]*href="[^"]*airport\/shandianshu[^"]*"[^>]*>/gi)) {
    internalReviewLinks++;
    if (/rel="[^"]*nofollow[^"]*"/i.test(m[0])) {
      console.error(`❌ Internal FlashMouse review link wrongly has nofollow in ${rel}`);
      failures++;
    }
  }

  // Check /go/shandianshu/ links DO carry rel="nofollow sponsored noopener noreferrer"
  for (const m of html.matchAll(/<a\s+[^>]*href="[^"]*go\/shandianshu[^"]*"[^>]*>/gi)) {
    affiliateGoLinks++;
    const relAttr = m[0].match(/rel="([^"]*)"/i)?.[1] || '';
    for (const token of ['nofollow', 'sponsored', 'noopener', 'noreferrer']) {
      if (!relAttr.includes(token)) {
        console.error(`❌ FlashMouse /go/ link missing "${token}" in rel="${relAttr}" on ${rel}`);
        failures++;
      }
    }
  }
}

console.log(
  `FlashMouse link audit: ${internalReviewLinks} internal review links, ${affiliateGoLinks} /go/shandianshu/ links, ${fmCards} cards across ${pagesWithFmCard} proxy-relevant pages | Failures: ${failures}`
);
if (failures > 0 || internalReviewLinks === 0 || affiliateGoLinks === 0) process.exit(1);
console.log('✅ FlashMouse links & recommendation placement check passed.');
