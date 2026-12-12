import fs from 'node:fs';
import path from 'node:path';

const [, , dirArg, jsonArg] = process.argv;
if (!dirArg || !jsonArg) {
  console.error('Usage: node scripts/apply-faqs.mjs <contentDir> <faqMapJson>');
  process.exit(1);
}

const dir = path.resolve(dirArg);
const map = JSON.parse(fs.readFileSync(path.resolve(jsonArg), 'utf8'));

function escapeYamlStr(s) {
  return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r?\n/g, ' ');
}

function buildFaqYaml(faqs) {
  const lines = ['faqs:'];
  for (const item of faqs) {
    lines.push(`  - question: "${escapeYamlStr(item.question)}"`);
    lines.push(`    answer: "${escapeYamlStr(item.answer)}"`);
  }
  return lines.join('\n');
}

let updated = 0;
for (const [slug, faqs] of Object.entries(map)) {
  const filePath = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    console.error(`Missing file: ${filePath}`);
    process.exit(1);
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---([\s\S]*)$/);
  if (!match) {
    console.error(`Invalid frontmatter in ${filePath}`);
    process.exit(1);
  }
  let fm = match[1];
  const rest = match[2];
  const faqYaml = buildFaqYaml(faqs);

  if (/^faqs:\r?\n[\s\S]*/m.test(fm)) {
    fm = fm.replace(/^faqs:\r?\n(?:[ \t]+.*\r?\n?)*/m, `${faqYaml}\n`).trimEnd();
  } else {
    fm = `${fm.trimEnd()}\n${faqYaml}`;
  }

  fs.writeFileSync(filePath, `---\n${fm}\n---${rest}`, 'utf8');
  updated++;
}

console.log(`Updated ${updated} files in ${dirArg}.`);
