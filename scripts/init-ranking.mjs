import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const OUT = path.join(process.cwd(), 'src', 'data', 'ranking-order.json');

if (fs.existsSync(OUT)) {
  console.log('ranking-order.json already exists; skipping to preserve locked order.');
  process.exit(0);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const tier3to6 = shuffle(['liulianyun', 'huanqiuti', 'shenxing', 'yunjiexian']);
const tier8to23 = shuffle([
  'guangsuyun',
  'guangnianti',
  'yinxingren',
  'feiv',
  'ermaoyun',
  'shanyue',
  'lingdongyun',
  'tiziyun',
  'muguang',
  'langwang',
  'bianyuan',
  'sujie',
  'shunyun',
  'yuntu',
  'kunpeng',
  'xingdaomeng',
]);

const order = [
  'shandianshu',
  'dalaoyun',
  ...tier3to6,
  'jilianyun',
  ...tier8to23,
].map((slug, idx) => ({
  rank: idx + 1,
  slug,
  lockType: [1, 2, 7].includes(idx + 1) ? 'fixed' : 'initial-shuffle-locked',
}));

const data = {
  meta: {
    generatedAt: '2026-12-12T23:30:00+08:00',
    policy:
      '第1名闪电鼠固定，第2名大佬云固定，第3-6名(榴莲云/环球梯/神行加速/云界线)首次随机并永久锁定，第7名极连云固定，第8-23名首次随机并永久锁定。禁止在重建或更新时重新随机。',
    totalRanked: order.length,
  },
  order,
};

fs.writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Created locked ranking-order.json with', order.length, 'airports.');
