import fs from 'node:fs';
import path from 'node:path';
import { bigrams, jaccardSimilarity } from '../src/lib/content-quality.ts';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function countCjk(text: string): number {
  const m = text.match(/[\u4e00-\u9fff]/g);
  return m ? m.length : 0;
}

interface FaqPair {
  source: string;
  question: string;
  answer: string;
  qBigrams: Set<string>;
  aBigrams: Set<string>;
}

function parseFrontmatterFaqs(raw: string): Array<{ question: string; answer: string }> {
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) return [];
  const fm = fmMatch[1];
  const faqsBlockMatch = fm.match(/^faqs:\r?\n([\s\S]*?)(?=^[a-zA-Z0-9_]+:|(?![\s\S]))/m);
  if (!faqsBlockMatch) return [];

  const lines = faqsBlockMatch[1].split(/\r?\n/);
  const result: Array<{ question: string; answer: string }> = [];
  let currentQ = '';
  let currentA = '';
  let mode: 'q' | 'a' | null = null;

  for (const line of lines) {
    const qMatch = line.match(/^\s*-\s+question:\s*"?(.+?)"?\s*$/);
    if (qMatch) {
      if (currentQ && currentA) {
        result.push({ question: currentQ.trim(), answer: currentA.trim() });
      }
      currentQ = qMatch[1].replace(/\\"/g, '"');
      currentA = '';
      mode = 'q';
      continue;
    }
    const aMatch = line.match(/^\s+answer:\s*"?(.+?)"?\s*$/);
    if (aMatch) {
      currentA = aMatch[1].replace(/\\"/g, '"');
      mode = 'a';
      continue;
    }
    if (mode === 'a' && /^\s{4,}/.test(line)) {
      currentA += ' ' + line.trim().replace(/^"|"$/g, '');
    }
  }
  if (currentQ && currentA) {
    result.push({ question: currentQ.trim(), answer: currentA.trim() });
  }
  return result;
}

const groups = [
  { name: 'airports', dir: path.join(ROOT, 'src/content/airports') },
  { name: 'ai-tools', dir: path.join(ROOT, 'src/content/ai-tools') },
  { name: 'articles', dir: path.join(ROOT, 'src/content/articles') },
  { name: 'software', dir: path.join(ROOT, 'src/content/software') },
];

const allFaqs: FaqPair[] = [];
let failures = 0;

for (const g of groups) {
  const files = fs.readdirSync(g.dir).filter((f) => f.endsWith('.md')).sort();
  for (const file of files) {
    const full = path.join(g.dir, file);
    const raw = fs.readFileSync(full, 'utf8');
    const faqs = parseFrontmatterFaqs(raw);
    const rel = `${g.name}/${file}`;
    if (faqs.length < 5) {
      console.error(`❌ [${rel}] Expected >= 5 FAQs, found ${faqs.length}`);
      failures++;
    }
    for (let i = 0; i < faqs.length; i++) {
      const f = faqs[i];
      const cjk = countCjk(f.answer);
      if (cjk < 200) {
        console.error(`❌ [${rel} #${i + 1}] Answer CJK chars=${cjk} (< 200): "${f.question}"`);
        failures++;
      }
      allFaqs.push({
        source: rel,
        question: f.question,
        answer: f.answer,
        qBigrams: bigrams(f.question),
        aBigrams: bigrams(f.answer),
      });
    }
  }
}

// Also check hot-faqs.json
const hotFaqsPath = path.join(ROOT, 'src/data/hot-faqs.json');
const hotFaqs = JSON.parse(fs.readFileSync(hotFaqsPath, 'utf8')) as Array<{
  question: string;
  answer: string;
  articleUrl: string;
}>;
if (hotFaqs.length < 6 || hotFaqs.length > 10) {
  console.error(`❌ [hot-faqs.json] Expected 6-10 hot FAQs, found ${hotFaqs.length}`);
  failures++;
}
for (const hf of hotFaqs) {
  const cjk = countCjk(hf.answer);
  if (cjk < 200) {
    console.error(`❌ [hot-faqs.json] Answer CJK chars=${cjk} (< 200): "${hf.question}"`);
    failures++;
  }
}

// Check duplicate questions & high-similarity answers across all FAQs
let dupQuestions = 0;
let highSimAnswers = 0;
const seenQuestions = new Set<string>();
for (let i = 0; i < allFaqs.length; i++) {
  const a = allFaqs[i];
  if (seenQuestions.has(a.question)) {
    dupQuestions++;
    console.error(`❌ Duplicate FAQ question: "${a.question}" (${a.source})`);
  }
  seenQuestions.add(a.question);

  for (let j = i + 1; j < allFaqs.length; j++) {
    const b = allFaqs[j];
    const aSim = jaccardSimilarity(a.aBigrams, b.aBigrams);
    if (aSim > 0.68) {
      highSimAnswers++;
      console.error(
        `❌ High FAQ answer similarity (${(aSim * 100).toFixed(1)}%): ${a.source} <-> ${b.source} ("${a.question}")`
      );
    }
  }
}

// Check dist/*.html for leaked internal strings and FAQPage JSON-LD consistency
let leakedPages = 0;
let schemaMismatch = 0;
const leakPattern = /ranking-order\.json|services\.json|排名会随刷新变化|排名会随机刷新变化|禁止在重建/;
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
if (fs.existsSync(DIST)) {
  for (const htmlFile of walkHtml(DIST)) {
    const rel = path.relative(DIST, htmlFile).replace(/\\/g, '/');
    const html = fs.readFileSync(htmlFile, 'utf8');
    if (leakPattern.test(html)) {
      leakedPages++;
      console.error(`❌ Internal leak found in dist/${rel}`);
    }
    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of ldBlocks) {
      try {
        const parsed = JSON.parse(m[1]);
        if (parsed['@type'] === 'FAQPage' && Array.isArray(parsed.mainEntity)) {
          for (const item of parsed.mainEntity) {
            if (!html.includes(item.name)) {
              schemaMismatch++;
              console.error(`❌ FAQPage schema question not visible in dist/${rel}: ${item.name}`);
            }
          }
        }
      } catch {
        // handled by check-seo-geo
      }
    }
  }
}

console.log(
  `FAQ audit: ${allFaqs.length} content FAQs + ${hotFaqs.length} hot FAQs | Under-200/missing failures: ${failures} | Dup questions: ${dupQuestions} | High-sim answers (>68%): ${highSimAnswers} | Internal leaks: ${leakedPages} | Schema mismatches: ${schemaMismatch}`
);

if (failures > 0 || dupQuestions > 0 || highSimAnswers > 0 || leakedPages > 0 || schemaMismatch > 0 || allFaqs.length < 50) {
  process.exit(1);
}
console.log('✅ All FAQ quantity, length, uniqueness, GEO, and schema checks passed.');
