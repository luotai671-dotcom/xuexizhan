---
title: "Clash.Meta (Mihomo) 内核核心特性与 Rule-Provider 规则集配置"
description: "解析 Mihomo 内核对 VLESS/Hysteria2 协议的原生支持、Geosite/GeoIP 规则集远程订阅以及 Fake-IP 工作原理。"
columnSlug: "clash-meta"
os: "Windows / macOS / Linux / Android"
topic: "功能教程"
updatedAt: "2026-12-12"
officialSource: "https://wiki.metacubex.one/"
faqs:
  - question: "Mihomo（原 Clash.Meta）内核和早就停更的原版 Clash 内核核心区别是什么？"
    answer: "原版 Clash 内核已于多年前停止官方维护，不仅不支持现代抗探测协议，规则加载方式也相对陈旧。而 Mihomo（Clash.Meta）作为开源社区接棒主力演化出的新一代内核，带来了四项关键升级：全面原生支持 VLESS（含 Reality/XTLS-Vision）、Hysteria2 与 TUIC v5；引入极低内存占用的 `.mrs` 二进制规则集；增强 TLS/HTTP 域名嗅探（Sniffer）；并支持 `tcp-concurrent` 并发建连，是目前兼容 23 家主流机场的最佳核心之一。正因如此，目前绝大多数机场下发的新一代订阅链接都已将 Mihomo 作为默认首选推荐桌面与安卓运行内核。凭借强大的协议兼容与轻量高性能特性，该开源核心已经成为当前桌面、安卓与软路由生态的事实标准。"
  - question: "Mihomo 的 `enhanced-mode: fake-ip` 是什么原理，开启后要注意什么？"
    answer: "在传统 `redir-host` 模式下，客户端必须先在本地向外部 DNS 服务器查询到真实 IP 才能继续连节点，存在 DNS 延迟和污染隐患。开启 `fake-ip` 模式后，系统向代理核心发起域名解析时，Mihomo 会瞬间返回一个 `198.18.0.1/16` 段内的虚假虚拟 IP 让应用立刻开始建连，随后把**原始域名**通过隧道送给海外节点在当地解析，速度极快且零 DNS 泄露。使用时务必配置好 `fake-ip-filter` 放行局域网域名（如 `*.local`、`*.lan`）和 NTP 时间服务器。如果您在局域网内同时运行了容器开发网桥或企业内网通道，还可以自定义调整虚拟网段避免地址路由冲突。在日常排查局域网设备失联或容器无法访问宿主机时，第一时间核对虚拟网段过滤列表往往能迅速定位根因。"
  - question: "配置 Mihomo 时什么是 `.mrs` 规则集（Rule-Provider），为什么建议替代旧规则？"
    answer: "早期 Clash 配置直接把上万行域名写进 `config.yaml` 或加载纯文本 `classical` 规则集，在路由器和手机上不仅启动慢，还会瞬间吃掉上百 MB 运行内存。Mihomo 推出的 `.mrs`（Mihomo Rule Set）是一种基于前缀树压缩的专用二进制规则格式，数万条域名规则加载进内存仅占几 MB，匹配检索复杂度接近常数级，配合 `geo-auto-update: true` 自动周期更新，能让低配设备同样流畅运行大规模精准分流。配合软件内置的自动更新机制，每周自动同步一次最新全球地域与域名库，能显著降低新网站被误分流的概率。对于内存只有一百二十八兆或二百五十六兆的嵌入式软路由，改用二进制压缩规则集更是能否稳定运行的关键。"
  - question: "为什么打开了 Mihomo 的 `sniffer` 域名嗅探后分流依然偶尔失灵？"
    answer: "如果您发现某些桌面应用（特别是直接通过 IP 连接或者内部自带 DoH 加密解析的软件）不走规则分流，请检查配置中的 `sniffer` 段是否正确开启了 `parse-pure-ip: true`，并确保在 `sniff` 列表中覆盖了 `TLS: { ports: [443, 8443] }`、`HTTP: { ports: [80, 8080-8880] }` 与 `QUIC`。同时留意某些内网特定非标准私有端口如果被误嗅探引起报错，可通过 `skip-domain` 将其排除。对于确实无法通过嗅探识别的私有加密端口，也可以直接利用进程名称或目标网段规则来显式指定出站策略。开启域名嗅探配合精准规则集后，即使面对复杂多变的现代桌面软件与手机应用也能实现极高的分流准确率。遇到特殊私有协议端口时结合进程名规则即可稳定接管实现精准分流。"
  - question: "在配置文件中开启 `tcp-concurrent: true` 会不会大幅增加机场流量或设备电量消耗？"
    answer: "不会明显增加流量或电量消耗。`tcp-concurrent` 的作用是在目标域名通过 DNS 返回多个 IP（例如同时有多个 CDN IPv4/IPv6 地址）时，由内核并发发起轻量 TCP SYN 握手并采纳最快响应的那一条通道，其余未选中的半开连接会立刻释放。实际数据传输依然只走最终胜出的单条通道，不会产生重复数据流量，反而能明显改善双栈宽带环境下偶发的网页首屏长时间卡死问题。开启并发建连后，在双栈网络或跨网宽带下浏览海外图文网页与拉取代码仓库的首包响应速度会有明显改善。如果您的宽带同时开启了双栈地址分配，并发建连还能自动屏蔽掉一条缓慢的线路，显著提升网页首开体验。"
---

**Mihomo（原 Clash.Meta）** 是当前规则代理领域生态最完整的开源核心引擎，为 Clash Verge Rev、FlClash、Clash Meta for Android 等众多客户端提供底层驱动。

## 一、Mihomo 相比旧版 Clash 内核的核心升级

1. **现代协议全覆盖**：原生支持 VLESS（含 Reality）、Hysteria2、TUIC v5 与 WireGuard 出站。
2. **高性能 Rule-Provider**：支持通过 `behavior: classical / domain / ipcidr` 远程加载并按周期自动更新精简规则集，大幅降低内存占用。
3. **Sniffer 域名嗅探**：当部分设备仅通过 IP 发起连接时，Mihomo 可从 TLS SNI 或 HTTP Host 头部嗅探真实域名，避免分流规则失效。

## 二、Fake-IP 模式下的 DNS 配置要点

启用 `enhanced-mode: fake-ip` 时，务必配置 `fake-ip-filter` 放行局域网发现域名（如 `*.lan`、`*.local` 与 NTP 时间服务器），防止影响内网打印机、NAS 或 LocalSend 的局域网设备发现。


## 三、Mihomo Rule-Provider 与域名嗅探实战配置示例

对于习惯手动维护简洁配置文件的用户，Mihomo 的 `rule-providers` 机制可以把成千上万条分流规则托管在远程规则集（`.mrs` 二进制格式或 `.yaml` 文本格式）中，大幅加快启动速度与内存效率。以下是一段典型的核心片段说明：

```yaml
sniffer:
  enable: true
  parse-pure-ip: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
  nameserver:
    - https://223.5.5.5/dns-query
    - https://119.29.29.29/dns-query
```

在这个配置里，`sniffer.parse-pure-ip: true` 极其关键：当某些桌面软件或手机 App 直接通过硬编码 IP（而不是域名）发起 TLS 连接时，Mihomo 能够自动提取握手包中的 SNI 域名重新参与规则匹配，防止原本应该直连或走特定 AI 分组的流量落入兜底策略 `MATCH`。

## 四、GEODATA 二进制规则库（.mrs）与内存优化技巧

早期 Clash 使用纯文本规则列表，加载几万条域名往往会吃掉上百 MB 内存，在低内存路由器和安卓手机上极易引发卡顿。Mihomo 引入了全新的 **`.mrs`（Mihomo Rule Set）** 二进制前缀树格式：
1. **极低内存与毫秒级加载**：十万级域名规则集加载进内存通常仅占用几 MB，查找复杂度接近常数级。
2. **建议配合 `geodata-mode: true` 与 `geo-auto-update: true`**：在配置文件顶部开启每周自动更新 `geoip.dat`、`geosite.dat` 与 `country.mmdb`，确保新上线的主流海外网站与国内 CDN 节点始终保持精准分流。

## 五、常见问题解答（FAQ）与故障排查

**问：开启 `fake-ip` 模式后，为什么局域网内的 LocalSend 找不到彼此，或者 Docker 容器无法解析宿主机域名？**
答：`fake-ip` 会为未放行的域名分配 `198.18.x.x` 段的虚假 IP。如果内网服务发现域名（如 `*.local`）或 Docker 容器网络依赖真实内网 DNS 解析结果，就会出现连接失败。解决方案是检查并补全 `fake-ip-filter` 白名单，同时在 Docker 与虚拟机环境下谨慎核对 `198.18.0.1/16` 是否与企业内网 VPN 路由段冲突（必要时可修改为 `198.19.0.1/16`）。

**问：为什么同一个配置在 Mihomo 上能跑 VLESS Reality，放到老版本 Clash 客户端里却报错无法启动？**
答：因为原版 Clash 内核早已停止开发，并不认识 `flow: xtls-rprx-vision`、`reality-opts` 以及 `hysteria2` 类型字段。请确保客户端底层使用的是 Mihomo 1.18+ 内核（如 Clash Verge Rev、FlClash 或 Clash Meta for Android），切勿再使用已停更的旧版客户端。

**问：启用了 `sniff` 域名嗅探后，会不会导致某些加密严格的网站（如部分银行或企业内网）报错？**
答：一般不会，因为嗅探仅读取明文 ClientHello 中的 SNI 信息，并不会解密或篡改加密载荷。但若遇到个别特殊私有协议端口被误嗅探，可通过 `skip-domain` 或 `skip-src-address` 将该内网目标或设备 IP 排除在嗅探列表之外。


## 六、Mihomo 内核核心参数调优：并发测速、TCP 并发与健康检查

相比早期功能单一的代理内核，Mihomo 提供了大量面向高并发开发和复杂网络环境的底层调优选项，合理开启能够明显改善网页首屏响应和长连接稳定性：
1. **开启 `tcp-concurrent: true`（TCP 并发连接）**：现代域名往往通过 DNS 解析出多个 IPv4/IPv6 地址。开启 TCP 并发后，当本机或代理服务端向目标发起连接时，Mihomo 会并发尝试多个解析出的 IP 并优先采用最快建立握手的那一条，在跨境移动网络或双栈网络环境下可显著降低偶发的连接转圈时间。
2. **启用 `find-process-mode: strict` 精确进程匹配**：在桌面端（Windows / macOS / Linux）下，如果您需要根据具体软件进程名称分流（例如让大型网盘客户端、游戏平台或特定本地编译工具强制走直连 `DIRECT`），需要依赖核心的进程嗅探能力。将其设为 `strict` 可以在不明显增加 CPU 占用的前提下精确识别发起请求的进程名，配合 `PROCESS-NAME` 规则实现细粒度控制。
3. **控制远程规则集更新频率与超时容错**：配置 `rule-providers` 时，建议将 `interval` 设为 `86400`（每天更新一次）并确保指向可靠的托管源；如果机场或规则源短期无法拉取，Mihomo 会自动保留并继续使用上一次成功缓存的本地规则文件，不会因为单次更新失败导致整个代理服务崩溃。

## 七、安全隐私边界与版本升级注意事项

虽然 Mihomo 支持极为强大的自定义脚本与外部控制接口，但在共享或生产环境中部署时，务必检查配置文件顶部的 `allow-lan` 与 `bind-address`：若不需要为同局域网的其他设备提供代理转发，应保持 `allow-lan: false`，仅监听本机 `127.0.0.1` 回环地址。此外，升级 Mihomo 内核版本时建议同步保留一份已知稳定的旧版二进制可执行文件和当前 `config.yaml` 备份，升级前查阅官方 Wiki 的变更说明，确认没有弃用参数冲突后再替换运行。


## 八、DNS 泄露防护与国内外分流防误判实战详解

在 Mihomo 内核的实战配置中，许多用户最担心“开启代理后 DNS 查询依然走本地运营商造成解析污染，或者国内网站却被解析到了海外 CDN 节点导致打开缓慢”。要彻底解决这一矛盾，关键在于正确理解并配置 `dns` 模块中的 `nameserver`、`fallback` 与 `nameserver-policy` 分流策略：
1. **国内域名由 `nameserver-policy` 定向直连解析**：在配置中使用 `geosite:cn` 与 `geosite:private` 规则，强制所有国内常见网站与内网域名直接向阿里公共 DNS（`223.5.5.5`）或腾讯 DNSPod（`119.29.29.29`）发起加密 DoH 查询，确保淘宝、视频网站与网盘始终拿到距离本地宽带最近的国内 CDN IP。
2. **海外及未命中域名交由代理远端解析或安全 DoH**：开启 `enhanced-mode: fake-ip` 时，浏览器访问海外域名在本地瞬间获得一个 `198.18.x.x` 虚拟 IP，随后 Mihomo 直接把**原始域名字符串**通过加密隧道发给机场节点落地服务器，由落地机在海外当地完成真实 DNS 解析，从物理机制上彻底杜绝本地 DNS 污染与域名信息泄露。
3. **验证分流是否健康**：打开命令行或浏览器访问国内测速站与海外 IP 归属检测站，确认国内站点走 `DIRECT` 且解析延迟在 20ms 以内，海外站点的 DNS 归属地与当前选中的落地节点地区一致，即说明整套 Mihomo 分流与 DNS 架构处于最佳工作状态。

对于同时维护多份配置的高级玩家，建议利用 `mihomo -t -f config.yaml` 命令在每次手动编辑规则或调整 DNS 策略后先行做离线语法检查，确认提示 `test is successful` 再覆盖生效，避免因为一个空格缩进错误导致本地断网。

如果在运行过程中遇到远程规则集（`.mrs`）拉取超时，可先在本地客户端切换至稳定节点后再点击“更新外部规则”，或将常用基础规则集以本地文件形式缓存在配置目录中，即可彻底消除冷启动阶段的规则加载等待时间，确保每次开机或重启网络后几秒内恢复全部智能分流能力。

如果您同时在桌面和手机端使用多个基于 Mihomo 内核的客户端，只需保持核心大版本一致，同一份规则集订阅与 DNS 策略思路即可跨设备直接通用，省去反复调试分流规则的精力。
