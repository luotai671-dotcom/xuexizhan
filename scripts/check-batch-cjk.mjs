import fs from 'node:fs';

function countCjk(text) {
  const m = text.match(/[\u4e00-\u9fff]/g);
  return m ? m.length : 0;
}

const files = process.argv.slice(2);
let under = 0;
let total = 0;
for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [slug, faqs] of Object.entries(data)) {
    faqs.forEach((f, idx) => {
      total++;
      const cjk = countCjk(f.answer);
      if (cjk < 200) {
        under++;
        console.log(`${file} -> ${slug} #${idx + 1}: ${cjk} CJK (needs +${200 - cjk})`);
      }
    });
  }
}
console.log(`Checked ${total} FAQs across ${files.length} files | Under 200: ${under}`);
if (under > 0) process.exit(1);
