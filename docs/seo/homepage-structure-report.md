# 机场学习站 · 首页架构重构与全站检查报告（第一阶段）

- 品牌名称：机场学习站
- 正式域名：`https://jichangxxz.homes`
- 检查与重构日期：`2026-12-13`

---

## 一、全站现状核查与原首页问题分析

### 1. 现有项目资产核查（完整保留，未删除任何有效内容）
- **机场数据与测评**：`src/data/services.json`、`src/data/ranking-order.json`、`src/data/affiliate-links.json` 共 23 家机场资料及 23 篇独立测评（`/airport/<slug>/`），无缺失或空白页。
- **AI 工具库**：`src/content/ai-tools/` 共 38 款独立 AI 工具教程（`/ai-tools/<slug>/`），覆盖 14 大分类。
- **软件专题库**：`src/data/software-columns.json` 与 `src/content/software/` 涵盖 6 大系统专题（Windows / macOS / Linux / iOS / Android / iPadOS）、9 款独立软件专栏及 24 篇实操教程。
- **综合知识与教程**：`src/content/articles/` 共 21 篇指南与原理文章；`public/`、`docs/seo/`、`scripts/` 结构完整。

### 2. 原首页存在的主要问题
1. **三栏宽度比例失衡**：原最大容器宽度为 `1440px`，右侧栏宽达 `290px` 而左侧栏 `225px`，导致中央内容区在部分桌面视口下显得偏窄、信息密度不够饱满。
2. **左侧栏模块单一**：原左侧栏仅包含 10 个栏目入口与 1 张闪电鼠卡片，缺少“热门关键词”、“网络技术”、“AI工具分类”和“软件教程分类”快捷入口，导致页面下滚后左侧出现较大留白。
3. **缺少 20 大核心专题矩阵**：原首页仅展示了 8 个热门搜索短链接，未形成覆盖 Q1–Q20 的系统化专题总览入口，AI 工具大全（38 款）与软件独立专栏（6 系统 + 9 专栏）在首页首屏/中段也缺少直接展示卡片。
4. **模块间距偏松**：板块之间采用 `space-y-6` 与 `p-5/p-6`，造成首屏外下半部分视觉节奏偏散。

---

## 二、已完成的布局与结构调整

1. **三栏专业宽屏网格重构（`src/styles/global.css`）**：
   - 整体最大宽度调整为 **`1500px`**（`--layout-max-width: 1500px`）。
   - 桌面端（`>= 1180px`）采用 **`230px`（左侧栏） + `minmax(0, 1fr)`（中央内容区，在 1500px 视口下约 `943px`，符合 `750–950px` 宽幅要求） + `250px`（右侧栏）**。
   - 平板端（`768px–1179px`）右侧栏自动转为双列网格平铺于下方，消除单列拉长感；手机端自动折叠为单栏。
   - 收紧卡片内边距与模块纵向间距（`space-y-4` / `space-y-3.5`），使左中右三栏高度更均衡。

2. **左侧栏内容扩充（`src/components/LeftSidebar.astro`）**：
   - 新增完整 6 大板块：核心栏目与机场导航、Rank #1 闪电鼠主推卡、热门关键词（8 个标签直达）、网络技术（5 篇核心原理）、AI 工具分类（8 大高频分类直达）与软件教程分类（6 系统 + 6 专栏直达）。

3. **右侧栏内容升级（`src/components/RightSidebar.astro`）**：
   - 对齐规划：热门文章、机场排行榜（Top 10 速览 + 23 家总榜）、最新测评、AI 工具推荐（5 款精选直达）、软件教程推荐（专栏标签 + 4 篇教程）、最新发布内容、热门 FAQ。

4. **中央区域重构（`src/pages/index.astro`）**：
   - 整合品牌介绍与站内实时搜索 Hero、主推机场卡片、**20 大核心专题矩阵（Q1–Q20）**、23 家机场展示与固定排行榜、AI 工具精选入口（38 款）、全平台软件与 9 大独立专栏入口、网络技术知识与最新文章双栏模块。

---

## 三、20 个核心专题入口映射（Q1–Q20）

| 编号 | 核心专题名称 | 目标 URL | 状态 |
| --- | --- | --- | --- |
| Q1 | 机场推荐指南 | `/recommend/` | 已上线真实页面 |
| Q2 | 机场排行榜 | `/ranking/` | 已上线真实页面 |
| Q3 | 机场品牌深度测评 | `/reviews/` | 已上线真实页面 |
| Q4 | 便宜机场推荐 | `/recommend/#budget` | 已上线真实页面 |
| Q5 | 新手机场购买指南 | `/articles/airport-buying-guide/` | 已上线真实文章 |
| Q6 | 机场价格与套餐对比 | `/articles/budget-airports-guide/` | 已上线真实文章 |
| Q7 | IEPL与IPLC线路知识 | `/knowledge/#lines` | 已上线真实专题 |
| Q8 | VLESS与代理协议 | `/knowledge/#vless` | 已上线真实专题 |
| Q9 | 机场节点与地区选择 | `/articles/url-test-vs-tcp-ping/` | 已上线真实文章 |
| Q10 | 机场速度与稳定性分析 | `/articles/transit-vs-direct-lines/` | 已上线真实文章 |
| Q11 | VPN与代理知识 | `/knowledge/#vpn` | 已上线真实专题 |
| Q12 | Clash客户端专题 | `/software/clash-verge-rev/` | 已上线独立专栏 |
| Q13 | sing-box客户端专题 | `/software/sing-box/` | 已上线独立专栏 |
| Q14 | 全平台客户端配置 | `/tutorials/#clients` | 已上线真实专题 |
| Q15 | Windows常见问题 | `/software/windows/` | 已上线系统专题 |
| Q16 | macOS常见问题 | `/software/macos/` | 已上线系统专题 |
| Q17 | Linux技术知识 | `/software/linux/` | 已上线系统专题 |
| Q18 | AI工具大全 | `/ai-tools/` | 已上线38款大全 |
| Q19 | AI工具实战教程 | `/articles/ai-tools-directory-2026/` | 已上线真实文章 |
| Q20 | 全平台软件教程与网络技术 | `/software/` | 已上线软件中心 |

---

## 四、尚未完成的内容与下一阶段需要处理的数据

1. **尚未完成的内容（留待下一阶段深化）**：
   - Q9（机场节点与地区选择）、Q10（机场速度与稳定性分析）、Q15–Q17（Windows / macOS / Linux 专项深入问答）目前分别指向对应的综合技术文章与系统专题主页，后续阶段可按需为 Q1–Q20 中每一项细化更多长尾独立教程文章与专题聚合页。
   - Chrome 实机可视化截图因本机未启用远程调试端口仍待确认。
2. **下一阶段需要处理的数据**：
   - 持续核实 `src/data/services.json` 中标注“待核实”的条目（如第 14 位“边缘节点”的线路类型）及各家机场后续套餐价格/优惠码动态变更，并同步更新 `lastVerified` 字段。
   - 按需扩充各操作系统专题（尤其是 Windows、macOS、Linux、iOS、Android、iPadOS 下各子分类）的细分排错文章数量，保持 `content-map.csv` 与 `content-production-dashboard.md` 同步更新。
