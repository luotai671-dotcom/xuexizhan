import fs from 'node:fs';
import path from 'node:path';
import { extractFrontmatter, stripFrontmatter } from '../src/lib/content-quality.ts';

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

function extractKeywords(title: string): string[] {
  // Extract English words/numbers and 2-char Chinese segments from title
  const eng = title.match(/[A-Za-z0-9][A-Za-z0-9.-]*/g) ?? [];
  const cjkBlocks = title.match(/[\u4e00-\u9fff]{2,}/g) ?? [];
  const tokens = new Set<string>();
  for (const e of eng) {
    if (e.length >= 2) tokens.add(e.toLowerCase());
  }
  for (const block of cjkBlocks) {
    tokens.add(block.slice(0, 2));
    if (block.length >= 4) tokens.add(block.slice(2, 4));
  }
  return [...tokens];
}

const files = collectFiles([
  path.join(ROOT, 'src/content/airports'),
  path.join(ROOT, 'src/content/ai-tools'),
  path.join(ROOT, 'src/content/articles'),
  path.join(ROOT, 'src/content/software'),
]);

let failures = 0;

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const fm = extractFrontmatter(raw);
  const title = fm.title || fm.name || path.basename(file, '.md');
  const body = stripFrontmatter(raw).toLowerCase();
  const tokens = extractKeywords(title);
  if (tokens.length === 0) continue;

  const matched = tokens.filter((t) => body.includes(t));
  const ratio = matched.length / tokens.length;
  if (ratio < 0.4) {
    failures++;
    console.error(
      `❌ Low title relevance (${(ratio * 100).toFixed(0)}%): ${path.relative(ROOT, file)} | Title: ${title}`
    );
  }
}

console.log(`Checked title relevance for ${files.length} files | Failures: ${failures}`);
if (failures > 0) process.exit(1);
console.log('✅ All articles match their title intent.');
