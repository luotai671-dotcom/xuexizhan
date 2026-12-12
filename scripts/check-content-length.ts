import fs from 'node:fs';
import path from 'node:path';
import { analyzeMarkdownQuality } from '../src/lib/content-quality.ts';

const ROOT = process.cwd();

function collectMd(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => path.join(dir, f));
}

const groups = [
  { name: 'airports', dir: path.join(ROOT, 'src/content/airports'), minCjk: 2000 },
  { name: 'ai-tools', dir: path.join(ROOT, 'src/content/ai-tools'), minCjk: 2000 },
  { name: 'articles', dir: path.join(ROOT, 'src/content/articles'), minCjk: 1500 },
  { name: 'software', dir: path.join(ROOT, 'src/content/software'), minCjk: 2000 },
];

let failures = 0;

for (const g of groups) {
  const files = collectMd(g.dir);
  let underMin = 0;
  let minFound = Infinity;
  let maxFound = 0;

  for (const file of files) {
    const raw = fs.readFileSync(file, 'utf8');
    const metrics = analyzeMarkdownQuality(raw);
    if (metrics.cjkCount < minFound) minFound = metrics.cjkCount;
    if (metrics.cjkCount > maxFound) maxFound = metrics.cjkCount;
    if (metrics.cjkCount < g.minCjk) {
      underMin++;
      failures++;
      console.error(`❌ [${g.name}] ${path.basename(file)}: ${metrics.cjkCount} CJK chars (< ${g.minCjk})`);
    }
  }
  console.log(
    `[${g.name}] Checked ${files.length} files | Min: ${minFound} | Max: ${maxFound} | Under ${g.minCjk}: ${underMin}`
  );
}

if (failures > 0) {
  process.exit(1);
}
console.log('✅ All content length checks passed.');
