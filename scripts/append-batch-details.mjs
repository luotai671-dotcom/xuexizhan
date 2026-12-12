import fs from 'node:fs';

const [, , targetJson, patchJson] = process.argv;
if (!targetJson || !patchJson) {
  console.error('Usage: node scripts/append-batch-details.mjs <targetJson> <patchJson>');
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(targetJson, 'utf8'));
const patch = JSON.parse(fs.readFileSync(patchJson, 'utf8'));

let updated = 0;
for (const [slug, extras] of Object.entries(patch)) {
  if (!data[slug]) {
    console.error(`Missing slug ${slug} in ${targetJson}`);
    process.exit(1);
  }
  extras.forEach((extra, idx) => {
    if (extra && data[slug][idx]) {
      data[slug][idx].answer = data[slug][idx].answer + extra;
      updated++;
    }
  });
}

fs.writeFileSync(targetJson, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log(`Extended ${updated} FAQ answers in ${targetJson}.`);
