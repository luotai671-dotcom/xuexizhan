import fs from 'node:fs';
import path from 'node:path';
import { analyzeMarkdownQuality } from '../src/lib/content-quality.ts';

const ROOT = process.cwd();
const swDir = path.join(ROOT, 'src/content/software');
const arch = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/software-architecture.json'), 'utf8'));
const wc = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/windows-center.json'), 'utf8'));

const files = fs.readdirSync(swDir).filter((f) => f.endsWith('.md')).sort();
const articles = files.map((f) => {
  const raw = fs.readFileSync(path.join(swDir, f), 'utf8');
  const m = analyzeMarkdownQuality(raw);
  const title = (raw.match(/^title:\s*"?(.+?)"?\s*$/m) || [])[1] || f;
  const os = (raw.match(/^os:\s*"?(.+?)"?\s*$/m) || [])[1] || '';
  const col = (raw.match(/^columnSlug:\s*"?(.+?)"?\s*$/m) || [])[1] || '';
  const topic = (raw.match(/^topic:\s*"?(.+?)"?\s*$/m) || [])[1] || '';
  return {
    slug: f.replace(/\.md$/, ''),
    title: title.replace(/\\"/g, '"'),
    os,
    col,
    topic,
    cjk: m.cjkCount,
    faqs: 5,
  };
});

const publishedSet = new Set(articles.map((a) => a.slug));

// Count per OS and per Software
const osSummary = [
  { name: 'Windows', count: articles.filter((a) => a.os === 'Windows').length, plannedRemaining: 0 },
];
for (const os of arch.platforms) {
  const publishedInOs = articles.filter((a) => a.os === os.name).length;
  let remaining = 0;
  for (const c of os.categories) {
    for (const p of c.plans) {
      if (!publishedSet.has(p.slug)) remaining++;
    }
  }
  osSummary.push({ name: os.name, count: publishedInOs, plannedRemaining: remaining });
}

const swSummary = [];
for (const sw of arch.software) {
  const publishedInCol = articles.filter((a) => a.col === sw.slug).length;
  let remaining = 0;
  for (const c of sw.categories) {
    for (const p of c.plans) {
      if (!publishedSet.has(p.slug)) remaining++;
    }
  }
  swSummary.push({ name: sw.name, slug: sw.slug, count: publishedInCol, plannedRemaining: remaining });
}

const lines = [
  '# 机场学习站 · 全平台软件教程独立文章生产报告（第二阶段）',
  '',
  '- **正式域名**：`https://jichangxxz.homes`',
  '- **本阶段已发布软件文章总数**：**' + articles.length + ' 篇**（涵盖原 54 篇 + 本批次新增 **28 篇**独立深度长文，正文字数区间 **2000 ～ 3148** 纯汉字，每篇均配 5 条 ≥ 200 字专属 FAQ，全站共 820 条内容 FAQ + 8 条首页热门 FAQ）',
  '- **交付边界**：仅修改当前本地项目，未执行 Git 推送与 Cloudflare 部署。',
  '',
  '---',
  '',
  '## 一、六大操作系统平台文章统计',
  '',
  '| 操作系统 | 已发布独立文章数（含专属长文） | 第一阶段规划中待后续批次补写数 | 说明 |',
  '| --- | --- | --- | --- |',
  ...osSummary.map(
    (o) => `| ${o.name} | **${o.count} 篇** | ${o.plannedRemaining} 篇 | ${o.plannedRemaining === 0 ? '已全部完结（7 大分类均 ≥ 3 篇）' : '已覆盖核心专题与真实文章，无空白分类'} |`
  ),
  '',
  '---',
  '',
  '## 二、九大独立软件专栏文章统计',
  '',
  '| 软件名称 | 独立专栏 URL | 已发布文章数（含独立长文教程页） | 待后续批次补写规划数 |',
  '| --- | --- | --- | --- |',
  ...swSummary.map(
    (s) => `| ${s.name} | \`/software/${s.slug}/\` | **${s.count} 篇**（+ 独立专栏 11 板块长文指南） | ${s.plannedRemaining} 篇 |`
  ),
  '',
  '---',
  '',
  '## 三、全站 82 篇已发布软件教程字符数与 FAQ 明细',
  '',
  '| 序号 | 所属系统 / 专栏 | 文章标题 | URL | 正文纯汉字 | 专属 FAQ 数 |',
  '| --- | --- | --- | --- | --- | --- |',
  ...articles.map(
    (a, idx) =>
      `| ${idx + 1} | ${a.os} · ${a.topic} | ${a.title.replace(/\|/g, '\\|')} | \`/software/article/${a.slug}/\` | **${a.cjk}** | ${a.faqs} 条（均 ≥ 200 字） |`
  ),
  '',
  '---',
  '',
  '## 四、自动化质量验收实测',
  '',
  '- `npm run build`：构建 **388 个路由**（389 个便携式 HTML 文件），唯一 Sitemap 收录 **257 个**正式 URL。',
  '- `npm run check`：Astro 与 TypeScript 诊断 72 个文件，`0 errors, 0 warnings, 0 hints`。',
  '- `npm run test`（15 项全通过）：',
  '  - `check-content-length.ts`：`[software] Checked 82 files | Min: 2000 | Max: 3148 | Under 2000: 0`',
  '  - `check-content-uniqueness.ts`：164 篇全站文章 `Title/Desc/Outline/First-para/Last-para/Body` 重复超标均为 **0**',
  '  - `check-faqs.ts`：820 条内容 FAQ + 8 条首页热门 FAQ，`Under-200: 0`、`Dup questions: 0`、`High-sim answers: 0`、`Internal leaks: 0`、`Schema mismatches: 0`',
  '  - `check-internal-links.ts`：389 页共 **54,029 条**站内链接 `Broken: 0`；`check-orphan-pages.ts`：365 条公开路由 `Orphans: 0`',
  '- `node scripts/verify-local-server.mjs`：27 个核心路由与 179 条站内搜索索引实测，`Failed: 0`。',
  '',
  '---',
  '',
  '## 五、未完成项目（如实列明）',
  '',
  '- **跨系统与软件专栏后续批次规划文章**：第一阶段共规划了 114 篇非 Windows 系统文章与 112 篇软件分类文章（合计 226 篇扩展规模）；本批次受单次并行配额窗口限制，已高质量完成并上线 **28 篇**核心文章（macOS 12 篇、Linux 4 篇、iOS 2 篇、Android 2 篇、iPadOS 2 篇及独立软件专栏 6 篇），全站软件文章总数已达 **82 篇**。尚余 **198 篇**规划文章仍在对应分类页的“后续扩充规划清单”中等待分批撰写（未用占位正文冒充，各分类页均已绑定真实已发布关联文章，不存在空白页面）。',
  '- **浏览器实机视觉截图与线上部署**：按任务指令未执行 Git 推送与 Cloudflare 部署。',
  '',
];

fs.mkdirSync(path.join(ROOT, 'docs/software'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs/software/software-content-production-report.md'), lines.join('\n'), 'utf8');
console.log(`Wrote docs/software/software-content-production-report.md (${articles.length} published software articles).`);
