---
title: "sing-box 常见报错与版本迁移排查：规则集格式与 TUN 权限处理"
description: "解决 sing-box 升级大版本后旧版配置文件报错、SRS 规则集下载超时以及 Linux 下 TUN 网卡无法启动的问题。"
columnSlug: "sing-box"
os: "全平台"
topic: "故障排查"
updatedAt: "2026-12-12"
officialSource: "https://sing-box.sagernet.org/migration/"
faqs:
  - question: "升级新版 sing-box 1.12+ 后，导入老模板报错 `geoip/geosite is deprecated` 怎么办？"
    answer: "由于 `sing-box` 迭代非常积极，在 1.11 与 1.12 大版本中为了清理冗余的庞大 `.db` 规则库并规范路由执行顺序，官方正式淘汰了旧版 `geoip`、`geosite` 以及早期写法中的 `dns-out` 出站。解决方法是对照官方 Migration 迁移文档：将路由头部的 DNS 劫持改为 `{ \"action\": \"sniff\" }` 与 `{ \"protocol\": \"dns\", \"action\": \"hijack-dns\" }`，并把旧 `geosite` 替换为指向 `.srs` 二进制文件的 `rule_set` 数组。建议在每次通过包管理器或应用商店升级大版本前，先花两分钟浏览一眼官方迁移说明并备份当前配置副本。养成在系统包管理器或应用商店执行大版本升级前先阅读版本迁移日志的习惯，能避开九成配置字段不兼容报错。若提示特定字段已弃用，对照官方迁移表替换为新版标准写法即可立即启动。"
  - question: "iPhone 上运行 sing-box (SFI) 偶尔用着用着突然断网闪退，提示内存超限怎么处理？"
    answer: "苹果 iOS 操作系统对后台运行的 Network Extension（网络扩展进程）施加了极其严苛的 **50MB 物理内存硬上限**。如果您导入的配置文件加载了未经过精简的超全量规则集合、或者在配置里塞入了上万条纯文本正则匹配规则，扩展内存一旦突破 50MB 就会被 iOS 系统直接强杀导致断网。解决办法是在配置中仅保留 `geosite-cn`、`geoip-cn` 与核心广告拦截的精简 `.srs` 二进制规则集，内存立刻能压回十几 MB。同时把常用的远程规则集替换为经过精简优化的社区二进制规则包，能让苹果手机在锁屏待机一整天后依然稳健。对于内存受限的苹果手机与平板设备，只保留核心国内外分流与去广告规则集是确保后台常驻不闪退的黄金法则。"
  - question: "怎么利用 `sing-box check` 命令在修改 JSON 配置后防止把程序跑崩？"
    answer: "手写或微调 JSON 配置时，哪怕多了一个末尾逗号或拼错一个字段名，核心都会拒绝启动。养成每次保存配置后在终端执行 `sing-box check -c config.json` 的习惯：该命令会在不实际连接网络、不改动当前运行中服务的前提下，严格校验 JSON 语法合法性、规则动作是否过期以及出站引用是否存在循环依赖。只有终端返回退出码 0 且没有任何红色错误后，再重启客户端加载配置。对于使用自动化脚本定期拉取机场订阅的服务器，把这条配置预检命令写进脚本前置条件里是最保险的防错线。借助命令行预检指令在本地提前发现拼写或结构错误，可以彻底避免因为配置写错导致远程软路由重启后失联。"
  - question: "日志里一直循环打印远程 `.srs` 规则集下载超时，导致所有网页卡住怎么解围？"
    answer: "这是典型的“引导自举死锁（Bootstrap Loop）”：您配置了远程托管在 GitHub 上的 `.srs` 规则集文件，但规则集的 `download_detour` 没有正确指向可用的代理出口（或指向了还没初始化完的规则组），导致程序一直在等规则集下载而网络又还没通。解决方式是把 `download_detour` 明确指向一个可用的代理节点/分组，或者提前将 `.srs` 文件下载到本地磁盘，在配置中改为 `\"type\": \"local\"` 引用本地路径。为了彻底避免冷启动下载规则集超时，强烈建议把常用的几个核心二进制规则包提前下载缓存至本地配置目录。提前将核心规则集缓存到本地目录或为远程规则集明确指定可用代理出口，就能根治冷启动加载规则死锁问题。"
  - question: "Android 版 sing-box (SFA) 连上后浏览器能用但个别 App 卡死怎么调参数？"
    answer: "在部分安卓手机内核或特殊无线网络环境下，如果出现个别应用 TCP 建连假死、或者需要排除国内应用，可以进入 SFA 的 `tun` 配置与软件设置微调两处参数：第一，在软件设置利用“分应用代理（Per-App Proxy）”把国内银行、支付、微信与高德地图设为绕过；第二，如果在某些定制安卓 ROM 上 `stack: system` 表现不稳，尝试将其切换为 `mixed` 或 `gvisor` 协议栈，并把 `mtu` 调整为 `1500` 或 `9000` 对比测试。遇到顽固软件断连时，结合日志调试级别观察该应用发出的具体请求域名与出站走向，一分钟即可锁定根因所在。如果排查后依然无法定位某个安卓应用断流原因，可尝试在日志中观察该应用的连接走向并对比不同协议栈效果。"
---

由于 `sing-box` 迭代节奏较快，大版本更新时常会废弃旧版配置字段，导致部分机场提供的静态模板在最新版客户端中报错。

## 一、高频版本兼容报错排查

1. **`legacy geoip/geosite deprecated` 警告或报错**：sing-box 1.12+ 全面转向远程/本地 `.srs` 规则集（`rule_set`），若机场订阅仍使用旧版 `geoip.db`，建议在订阅转换或面板选择“sing-box 新版格式”。

## 二、TUN 虚拟网卡与系统权限处理

1. **Android / iOS 无法建立 TUN 接口**：检查系统是否同时开启了其他 VPN 配置文件，移动端同一时间仅允许一个应用激活系统的 VPN 通道。
2. **Linux 非 root 用户启动 TUN 失败**：执行 `sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/local/bin/sing-box` 授予网络管理权限，或通过 systemd 服务启动。


## 三、sing-box 1.11 / 1.12+ 配置字段迁移实操对照表

近年来 `sing-box` 为了清理历史包袱，在几个关键大版本中调整了路由动作与 DNS 规则写法。当您在终端执行 `sing-box check -c config.json` 遇到报错或弃用警告时，可对照下表直接替换更新：
1. **DNS 劫持与协议嗅探迁移（1.11+）**：旧版本习惯在 `inbounds` 内部写 `"sniff": true` 与 `"sniff_override_destination": true`，并靠 `route.rules` 中的 `"protocol": "dns", "outbound": "dns-out"` 来劫持 DNS；在新版规范中，请移除旧版 `dns-out` 出站，统一在 `route.rules` 头部使用 `{ "action": "sniff" }` 和 `{ "protocol": "dns", "action": "hijack-dns" }`。
2. **传统 `geoip` / `geosite` 数据库淘汰（1.12+）**：旧版依赖庞大的完整 `.db` 文件，新版全面强制使用按需下载的 `.srs` 二进制规则集。如果您手头有一份老配置文件报错 `geoip is deprecated`，请将 `"geosite": ["cn"]` 替换为 `"rule_set": ["geosite-cn"]`，并在 `route.rule_set` 数组中补充对应的远程 `.srs` 地址。
3. **出站 `dialer` 与 `detour` 参数校验**：若日志提示 `invalid outbound configuration`，检查 `outbounds` 中是否存在循环引用（例如出站 A 的 `detour` 指向出站 B，而出站 B 又指回出站 A），以及所有 `rule_set` 引用的 `tag` 名称是否已在规则集列表中正确定义。

## 四、移动端与桌面端高频连接故障排查清单

- **SFI / SFM 提示“Memory Limit Exceeded”导致 iOS 后台闪退**：iOS 系统对 Network Extension（网络扩展进程）严格限制了 **50MB 物理内存上限**。如果您的订阅配置文件加载了全量未精简的庞大规则或数千条明文正则规则，就会触发系统强杀进程导致断流。解决办法是仅保留必要的 `geosite-cn`、`geoip-cn` 与 `geosite-category-ads-all` 等精简 `.srs` 规则集，避免把数十万行纯文本规则塞进移动端配置。
- **Android 端开启后浏览器可访问但部分 App 报错**：在 Android 端 `SFA` 设置中核对“分应用代理（Per-App Proxy）”是否误勾选了拦截模式，同时确认 `tun` 入站的 `mtu`（推荐 `9000` 或 `1500`）与 `stack`（推荐 `system` 或 `mixed`）适配当前手机内核，在部分老旧安卓内核上将 `stack` 从 `system` 切换为 `gvisor` 可解决奇怪的丢包与假死问题。
- **桌面端开启 TUN 后本地 Docker 或虚拟机断网**：确保 `route.rules` 中在所有代理规则之前放行了 `{ "ip_is_private": true, "outbound": "direct" }`，并且排除 Docker 网桥网段（如 `172.17.0.0/16`），防止容器间内部通信被错误抓进虚拟网卡。

## 五、常见问题解答（FAQ）

**问：为什么用 `sing-box check` 检查提示配置完全合法，但启动后所有网页都打不开？**
答：`sing-box check` 仅校验 JSON 语法和字段结构，并不测试远端服务器连通性。此时应将配置顶部 `"log": { "level": "info" }` 临时改为 `"debug"`，重启核心后观察日志中具体请求的出站走向：如果日志显示 DNS 解析超时，检查 `dns.servers` 中的直连与远程 DNS 地址；如果显示节点握手报 `context deadline exceeded` 或 `TLS handshake timeout`，则说明是机场订阅节点过期、系统时间不准或本地运营商阻断了该入口。

**问：如何安全升级 sing-box 而不会导致远程 Linux 路由器失联？**
答：每次覆盖 `/usr/local/bin/sing-box` 二进制文件前，先保留旧版本备份（`cp /usr/local/bin/sing-box /usr/local/bin/sing-box.bak`），并用新版二进制执行 `sing-box-new check -c /etc/sing-box/config.json` 提前验证配置兼容性，确认零报错、零致命警告后再替换重启服务。


## 六、DNS 解析异常与远程规则集（SRS）下载卡死实战解围

在日常使用 `sing-box` 时，还有一类非常隐蔽的故障现象：“核心成功启动、没有任何语法报错，但一打开浏览器就一直转圈，日志里不断出现 `download rule_set` 超时或 `dns` 查询失败”。这通常是以下两处配置死锁引起的：
1. **规则集下载循环（Bootstrap Loop）**：配置文件中定义了远程 `.srs` 规则集托管在 GitHub 上，而 `download_detour` 又指向了需要等规则集加载完才能分流的代理组，或者直接走了直连导致部分地区网络超时。解决办法是给 `rule_set` 指定明确可用的代理出站作为 `download_detour`，或者干脆预先在电脑上下载好常用 `.srs` 文件并改用 `"type": "local"` 本地路径引用，彻底消除启动时对外部规则仓库的网络依赖。
2. **直连 DNS 与加密 DNS 混用导致的分流偏移**：在 `dns.rules` 中，请确保匹配 `geosite-cn` 等国内域名时使用延迟最低的本地/国内 DNS（如 `223.5.5.5` 或运营商下发 DNS），并加上 `"detour": "direct"`；而未命中直连的海外域名再走 `remote` DNS 并绑定代理出站。若把国内 DNS 和海外 DNS 的 `detour` 写反，就会导致国内外网站全线缓慢甚至解析到错误 CDN 节点。

## 七、客户端日志级别调节与高效求助规范

当自己排查无果需要向社区或机场技术支持求助时，切忌只发一句“连不上怎么办”。标准高效排查动作是：先在 `log` 中把 `level` 设为 `info`（排障时临时开 `debug`），复现一次打不开网页的操作，随后从日志中截取最先出现的红色 `ERROR` 或黄色 `WARN` 行（注意手动打码隐藏自己的真实节点域名、IP 和 UUID），对照错误提示即可在一分钟内定位究竟是本地 DNS 问题、系统时间偏差还是服务端节点临时维护。


## 八、跨平台进阶排障案例：Fake-IP 网段冲突、QUIC 阻断与证书校验

在日常排查 `sing-box` 疑难网络连接问题时，还有三类场景经常容易被误判为“机场节点挂了”，其实只需调整客户端配置参数即可迎刃而解：
1. **局域网游戏机、视频通话或部分运营商对 UDP / QUIC 限流**：如果您使用了基于 UDP 的 Hysteria2 或 TUIC 节点，在某些校园网、公司防火墙或严苛宽带环境下，运营商可能会对持续高并发的 UDP 数据包执行 QoS 丢包或限速，表现为测速延迟很低但实际网页打开缓慢。此时只需在节点策略组中切换回基于 TCP + TLS/Reality 的 VLESS 节点，通常即可立刻恢复流畅。
2. **iOS / macOS 启用 `tun` 后部分内网域名无法解析**：检查 `dns.fakeip` 配置与规则顺序，确保在 `route.rules` 最顶部已经配置了私有网段直连以及内网后缀域名直连，避免内网设备（如 NAS 的 `.local` 域名）被 `fakeip` 分配了虚假地址导致无法建立局域网直连。
3. **自建或冷门节点启用 TLS 时提示 `x509: certificate signed by unknown authority`**：这说明服务端使用了自签名证书或中间证书链不完整，或者本地系统根证书库过于陈旧（常见于多年未更新的老旧 Linux 发行版，执行 `sudo apt install ca-certificates && sudo update-ca-certificates` 即可补全系统受信任根证书库）。

同时养成在每次修改 JSON 配置后先执行 `sing-box check` 校验再重载服务的习惯，可以从源头上消灭绝大多数语法拼写错误和弃用字段引发的启动崩溃，大幅提升跨平台使用体验。

如果您在多台设备间同步配置，建议在升级任意一端客户端前先确认各端核心版本号尽量保持在同一大版本周期内，避免出现同一份机场模板在电脑端运行正常、而在手机旧版或超前测试版里报语法兼容错误的情况。

配合 debug 日志输出与清晰的分层排查思路，哪怕是刚接触 sing-box 的新手也能迅速定位 DNS 劫持或路由规则导致的连通性异常。

掌握了规则集迁移对照表、移动端的内存上限控制以及调试日志分析方法后，您在使用全平台 sing-box 客户端时便能从容应对绝大多数版本迭代带来的配置变化。
