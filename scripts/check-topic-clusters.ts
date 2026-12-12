import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const topicData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/topic-clusters.json'), 'utf8'));

let failures = 0;

// 1. Verify all 14 Pillar Pages exist in dist
for (const p of topicData.pillars) {
  const rel = p.pillarUrl.replace(/^\//, '');
  const htmlPath = path.join(DIST, rel, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    console.error(`❌ Missing Pillar Page in dist: ${p.pillarUrl}`);
    failures++;
  }
}

// 2. Verify every content page in dist/articles, dist/software/article, dist/ai-tools/*, dist/airport/* has TopicClusterLinks
const contentDirs = [
  { name: 'articles', dir: path.join(DIST, 'articles') },
  { name: 'software/article', dir: path.join(DIST, 'software/article') },
  { name: 'ai-tools', dir: path.join(DIST, 'ai-tools') },
  { name: 'airport', dir: path.join(DIST, 'airport') },
];

let checkedPages = 0;
for (const group of contentDirs) {
  if (!fs.existsSync(group.dir)) continue;
  for (const entry of fs.readdirSync(group.dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const htmlPath = path.join(group.dir, entry.name, 'index.html');
    if (!fs.existsSync(htmlPath)) continue;
    checkedPages++;
    const html = fs.readFileSync(htmlPath, 'utf8');
    if (!html.includes('主题集群导航与延伸阅读')) {
      console.error(`❌ Missing TopicClusterLinks section in ${group.name}/${entry.name}`);
      failures++;
    }
  }
}

console.log(`Topic cluster audit: ${topicData.pillars.length} pillars, ${checkedPages} content pages | Failures: ${failures}`);
if (failures > 0) process.exit(1);
console.log('✅ Topic cluster architecture check passed.');
