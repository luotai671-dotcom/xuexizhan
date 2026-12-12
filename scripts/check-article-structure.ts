import fs from 'node:fs';
import path from 'node:path';
import { extractFrontmatter, getH2Headings, stripFrontmatter } from '../src/lib/content-quality.ts';

const ROOT = process.cwd();

function collectFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => path.join(dir, f));
}

let failures = 0;

// 1. Check 23 airport reviews
for (const file of collectFiles(path.join(ROOT, 'src/content/airports'))) {
  const raw = fs.readFileSync(file, 'utf8');
  const fm = extractFrontmatter(raw);
  const h2 = getH2Headings(stripFrontmatter(raw));
  if (!fm.airportSlug || !fm.title || !fm.updatedAt) {
    failures++;
    console.error(`❌ [airports] Missing required frontmatter in ${path.basename(file)}`);
  }
  if (h2.length < 4) {
    failures++;
    console.error(`❌ [airports] Too few H2 sections (${h2.length}) in ${path.basename(file)}`);
  }
}

// 2. Check 38 AI tool tutorials
for (const file of collectFiles(path.join(ROOT, 'src/content/ai-tools'))) {
  const raw = fs.readFileSync(file, 'utf8');
  const fm = extractFrontmatter(raw);
  const body = stripFrontmatter(raw);
  const h2 = getH2Headings(body);
  if (!fm.toolSlug || !fm.officialUrl || !fm.developer || !fm.updatedAt) {
    failures++;
    console.error(`❌ [ai-tools] Missing required frontmatter in ${path.basename(file)}`);
  }
  if (h2.length < 5) {
    failures++;
    console.error(`❌ [ai-tools] Too few H2 sections (${h2.length}) in ${path.basename(file)}`);
  }
  if (!body.includes('实战案例') && !body.includes('案例')) {
    failures++;
    console.error(`❌ [ai-tools] Missing practical case study in ${path.basename(file)}`);
  }
  if (!body.includes('最后核实时间')) {
    failures++;
    console.error(`❌ [ai-tools] Missing 最后核实时间 in ${path.basename(file)}`);
  }
}

// 3. Check software articles
for (const file of collectFiles(path.join(ROOT, 'src/content/software'))) {
  const raw = fs.readFileSync(file, 'utf8');
  const fm = extractFrontmatter(raw);
  const h2 = getH2Headings(stripFrontmatter(raw));
  if (!fm.columnSlug || !fm.os || !fm.officialSource) {
    failures++;
    console.error(`❌ [software] Missing required frontmatter in ${path.basename(file)}`);
  }
  if (h2.length < 2) {
    failures++;
    console.error(`❌ [software] Too few H2 sections in ${path.basename(file)}`);
  }
}

console.log(`Structure check completed | Failures: ${failures}`);
if (failures > 0) process.exit(1);
console.log('✅ All article structure checks passed.');
