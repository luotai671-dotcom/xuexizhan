import fs from 'node:fs';
import path from 'node:path';
import {
  analyzeMarkdownQuality,
  bigrams,
  jaccardSimilarity,
  stripFrontmatter,
  getParagraphs,
} from '../src/lib/content-quality.ts';

const ROOT = process.cwd();

function collectFiles(dirs: string[]): string[] {
  const all: string[] = [];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (f.endsWith('.md')) all.push(path.join(dir, f));
    }
  }
  return all.sort();
}

function extractField(raw: string, field: string): string {
  const match = raw.match(new RegExp(`^${field}:\\s*"?([^"\\r\\n]+)"?`, 'm'));
  return match ? match[1].trim() : '';
}

function extractOutline(body: string): string {
  return body
    .split(/\r?\n/)
    .filter((line) => /^#{2,3}\s+/.test(line.trim()))
    .map((line) => line.replace(/^#{2,3}\s+/, '').trim())
    .join(' | ');
}

const files = collectFiles([
  path.join(ROOT, 'src/content/airports'),
  path.join(ROOT, 'src/content/ai-tools'),
  path.join(ROOT, 'src/content/articles'),
  path.join(ROOT, 'src/content/software'),
]);

const docs = files.map((file) => {
  const raw = fs.readFileSync(file, 'utf8');
  const metrics = analyzeMarkdownQuality(raw);
  const body = stripFrontmatter(raw);
  const title = extractField(raw, 'title');
  const desc = extractField(raw, 'description') || extractField(raw, 'summary');
  const outline = extractOutline(body);
  return {
    rel: path.relative(ROOT, file).replace(/\\/g, '/'),
    titleSet: bigrams(title),
    descSet: bigrams(desc),
    outlineSet: bigrams(outline),
    firstSet: bigrams(metrics.firstParagraph),
    lastSet: bigrams(metrics.lastParagraph),
    bodySet: bigrams(body),
    paragraphs: getParagraphs(body),
  };
});

let highTitleDup = 0;
let highDescDup = 0;
let highOutlineDup = 0;
let highFirstDup = 0;
let highLastDup = 0;
let highBodyDup = 0;

for (let i = 0; i < docs.length; i++) {
  for (let j = i + 1; j < docs.length; j++) {
    const a = docs[i];
    const b = docs[j];
    const sameGroup = a.rel.split('/')[2] === b.rel.split('/')[2];
    if (!sameGroup) continue;

    const titleSim = jaccardSimilarity(a.titleSet, b.titleSet);
    const descSim = jaccardSimilarity(a.descSet, b.descSet);
    const outlineSim = jaccardSimilarity(a.outlineSet, b.outlineSet);
    const firstSim = jaccardSimilarity(a.firstSet, b.firstSet);
    const lastSim = jaccardSimilarity(a.lastSet, b.lastSet);
    const bodySim = jaccardSimilarity(a.bodySet, b.bodySet);

    if (titleSim > 0.72) {
      highTitleDup++;
      console.warn(`⚠️ High title similarity (${(titleSim * 100).toFixed(1)}%): ${a.rel} <-> ${b.rel}`);
    }
    if (descSim > 0.72) {
      highDescDup++;
      console.warn(`⚠️ High description similarity (${(descSim * 100).toFixed(1)}%): ${a.rel} <-> ${b.rel}`);
    }
    if (outlineSim > 0.75) {
      highOutlineDup++;
      console.warn(`⚠️ High H2/H3 outline similarity (${(outlineSim * 100).toFixed(1)}%): ${a.rel} <-> ${b.rel}`);
    }
    if (firstSim > 0.72) {
      highFirstDup++;
      console.warn(`⚠️ High first-paragraph similarity (${(firstSim * 100).toFixed(1)}%): ${a.rel} <-> ${b.rel}`);
    }
    if (lastSim > 0.72) {
      highLastDup++;
      console.warn(`⚠️ High last-paragraph similarity (${(lastSim * 100).toFixed(1)}%): ${a.rel} <-> ${b.rel}`);
    }
    if (bodySim > 0.55) {
      highBodyDup++;
      console.warn(`⚠️ High overall body similarity (${(bodySim * 100).toFixed(1)}%): ${a.rel} <-> ${b.rel}`);
    }
  }
}

console.log(
  `Checked ${docs.length} documents | Title(>72%): ${highTitleDup} | Desc(>72%): ${highDescDup} | Outline(>75%): ${highOutlineDup} | First-para(>72%): ${highFirstDup} | Last-para(>72%): ${highLastDup} | Body(>55%): ${highBodyDup}`
);
if (highBodyDup > 0 || highTitleDup > 0) {
  process.exit(1);
}
console.log('✅ Content uniqueness check passed.');
