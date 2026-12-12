# 机场学习站 · 闪电鼠品牌转化体系与隐私友好统计分析报告

- **品牌名称**：机场学习站（`https://jichangxxz.homes`）
- **主推品牌**：闪电鼠（Rank #1，`/airport/shandianshu/`）
- **推广目标白名单**：`/go/shandianshu/` → `https://chenpin.shandianshuaff.com/#/?code=m28TvPVX`（完整保留邀请码 `m28TvPVX`，优惠码 `sd88`）

---

## 一、全站转化路径设计

统一转化漏斗遵循自然阅读体验，无弹窗拦截、无自动跳转、不在无关文章强插推广：

`搜索引擎 / 站内导航进入文章` → `阅读文章内容与主题集群延伸` → `点击闪电鼠推荐卡片或测评入口（/airport/shandianshu/）` → `核对套餐价格、线路架构、优惠码与购买流程` → `通过 302 隔离入口（/go/shandianshu/，rel="nofollow sponsored noopener noreferrer"）前往注册`

---

## 二、全站闪电鼠推荐组件覆盖实测

由自动化脚本 `scripts/check-flashmouse-links.ts` 对 `dist/` 全站 267 个 HTML 页面扫描实测：

- **站内闪电鼠测评入口（`/airport/shandianshu/`）**：共 **831** 处有效内部链接（均未错误添加 `nofollow`）。
- **闪电鼠 302 推广入口（`/go/shandianshu/`）**：共 **299** 处外链入口（100% 携带 `rel="nofollow sponsored noopener noreferrer"` 与商业推广关系披露）。
- **主题精准推荐卡片（`FlashMouseRecommendation.astro`）**：共部署 **43** 张卡片，覆盖 **43 篇**与机场选购、IEPL/IPLC 线路、VLESS 协议、VPN/代理技术、代理客户端（Clash Verge Rev / Mihomo / sing-box）及系统网络排障直接相关的文章（每篇文章最多 1 张主要卡片；纯 AI 工具页与无关软件教程页覆盖数为 **0**）。

---

## 三、隐私友好型第一方点击统计机制说明

`src/components/FlashMouseRecommendation.astro` 内置轻量第一方统计脚本（不收集 IP、设备指纹、Cookie 等个人敏感信息，不向第三方平台发送数据）：

- **采集字段**：
  1. `pageUrl`：访客来源文章路径（如 `/articles/iepl-vs-iplc/`）
  2. `entryId`：点击入口类型（`review-internal` 站内测评按钮 / `affiliate-go` 推广注册按钮）
  3. `position`：推荐组件位置（`mid-article` / `end-article` / `sidebar`）
  4. `timestamp`：ISO 标准点击时间戳
- **存储方式**：第一方浏览器本地 `localStorage['jichangxxz_fm_clicks']` 队列（上限保留最近 200 条），用于本地验证点击归因与按钮交互。
- **统计口径声明**：点击统计仅反映前端推广入口点击行为，**绝不将点击次数冒充为实际注册或成交数量**；当前未接入线上外部后端数据库，暂无跨用户线上汇总点击报表（已如实说明，不伪造转化数据）。
