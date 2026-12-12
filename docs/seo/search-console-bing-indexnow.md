# Google Search Console、Bing Webmaster Tools 与 IndexNow 接入准备指南

> 本文件仅用于第三阶段接入准备（不提前执行线上部署，不虚报搜索引擎收录情况）。

## 一、正式域名与唯一站点地图
- 正式域名：`https://jichangxxz.homes`
- 唯一 Sitemap：`https://jichangxxz.homes/sitemap.xml`
- Robots 声明：`https://jichangxxz.homes/robots.txt`

## 二、Google Search Console (GSC) 接入步骤
1. 上线部署后，登录 Google Search Console，选择 **Domain（网域）** 或 **URL Prefix** 添加资源 `https://jichangxxz.homes`。
2. 推荐使用 DNS TXT 记录验证所有权（或上传 HTML 验证文件至 `public/` 后重新构建）。
3. 验证通过后，在左侧 **Sitemaps（站点地图）** 提交 `https://jichangxxz.homes/sitemap.xml`。
4. 定期检查“网页索引编制”报告，确认 `/go/` 跳转页均正确返回 `noindex`，且公开文章无 `404` 或规范网址冲突。

## 三、Bing Webmaster Tools 接入步骤
1. 登录 Bing Webmaster Tools，可通过 GSC 一键导入站点或使用 DNS CNAME / XML 验证文件。
2. 在 Sitemaps 面板提交唯一站点地图 `https://jichangxxz.homes/sitemap.xml`。

## 四、IndexNow 配置与推送脚本
- **IndexNow Key 文件**：已生成于 `public/a8f3c9d1e4b247f8901c2d3e4f5a6b7c.txt`（部署后对应 URL：`https://jichangxxz.homes/a8f3c9d1e4b247f8901c2d3e4f5a6b7c.txt`）。
- **推送脚本**：已准备 `scripts/submit-indexnow.ts`，待站点正式上线部署后，可通过 `node scripts/submit-indexnow.ts` 读取 `dist/sitemap.xml` 中的全部公开 URL 批量提交至 `https://api.indexnow.org/indexnow`。
