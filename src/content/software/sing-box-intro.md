---
title: "sing-box 全平台配置入门：JSON 结构解析与官方客户端下载指南"
description: "梳理 sing-box 通用代理平台在 Windows、macOS、Linux、iOS、Android 与 iPadOS 的官方获取方式与核心 JSON 字段。"
columnSlug: "sing-box"
os: "全平台"
topic: "新手入门"
updatedAt: "2026-12-12"
officialSource: "https://sing-box.sagernet.org/"
faqs:
  - question: "sing-box 和 Clash Verge Rev / Mihomo 有什么本质区别，新手该选哪一个？"
    answer: "两者都是当前顶尖的现代开源代理生态，选择主要看您的跨设备习惯：Clash Verge Rev（Mihomo）对机场现成 Clash YAML 订阅兼容性极佳、图形面板直观、还支持 JavaScript 覆写脚本，非常适合以 Windows/macOS 电脑为主力的用户；而 `sing-box` 采用统一的纯 JSON 结构、支持极轻量 `.srs` 二进制规则集，并在 iOS/iPadOS/macOS/Android 官方正规商店提供统一的原生客户端（SFI/SFM/SFA），极度省电轻量。如果您追求全家人苹果设备、安卓手机与家庭软路由全部共用同一套极简技术体系，它无疑是最理想的选择。对于追求跨苹果全家桶、安卓与软路由高度一致原生体验的用户而言，这套极简通用平台具备很强的长期生命力。"
  - question: "为什么不能直接把机场给的 Clash YAML 订阅链接粘贴进官方 sing-box App？"
    answer: "因为官方原生的 `sing-box` 核心仅识别严格符合其 Schema 规范的 **JSON 格式配置文件**，完全无法直接解析 Clash 的 YAML 语法。使用前请先登录您的机场官网用户中心，确认面板是否提供了“一键导入 sing-box”或“复制 sing-box 订阅链接”按钮；如果机场暂未直接下发 sing-box 格式，切勿把带隐私凭证的完整订阅随便贴给陌生公共在线转换站，建议在本地电脑使用开源转换工具离线转换或选用支持 Clash 的客户端。在购买机场前提前看一眼官网是否提供原生 JSON 格式订阅，能帮您省去后续自己手动折腾转换模板的麻烦。千万不要把包含个人节点密钥和唯一识别码的完整订阅地址随便粘贴进陌生人搭建的公共在线转换网站以免泄露。"
  - question: "sing-box 配置文件中的五大核心顶层对象分别负责什么功能？"
    answer: "一份标准的 `sing-box` JSON 配置结构非常清晰模块化，主要由五大顶层对象组成：`log` 控制日志输出级别（排障开 debug、日常保持 info）；`dns` 管理国内外分离加密 DNS 解析服务器与规则；`inbounds` 定义本机如何接收流量（例如移动端与桌面端常用的 `tun` 虚拟网卡或 `mixed` 混合端口）；`outbounds` 存放来自机场订阅的节点列表及 `direct`/`block` 出口；`route` 则决定每条流量最终命中哪条 `.srs` 规则并去往哪个出口。理解了这五大顶层模块的分工后，哪怕面对长达数百行的配置文件，您也能在十秒钟内精准定位需要调整的区域。掌握五大顶层模块的职责划分后，您可以随时对照官方最新文档清晰排查日志、域名解析或规则命中异常。"
  - question: "iOS 和 Android 在哪里下载官方正版 sing-box 客户端（SFI / SFA）？"
    answer: "官方原生 sing-box 在各大系统正规渠道均有上架：iPhone、iPad 与 Mac 用户直接前往非国区 App Store 搜索开发者 SagerNet 发布的 **sing-box VT**（即 SFI/SFM）免费下载安装；Android 用户可前往 Google Play 商店或直接在 GitHub `SagerNet/sing-box` Releases 页面下载对应的 `SFA` APK 安装包（切勿从非官方第三方下载站下载）。Windows 与 Linux 用户既可用官方裸核命令行，也可搭配社区开源图形前端。安装完成后建议打开应用内自动订阅更新并把间隔设为二十四小时，这样就能在后台静默保持节点列表处于最新。从各系统官方应用商店或开源代码仓库获取安装包，能够最大限度保证客户端没有被第三方恶意植入广告或后门。若发现自动更新失败，检查是否关闭了无效旧代理开关再重新刷新订阅。"
  - question: "在 sing-box 配置 `route` 时，为什么要开启 `auto_detect_interface: true`？"
    answer: "在笔记本电脑或双网卡 Linux 主机上，网络出口经常在有线网口 `eth0` 与无线 Wi-Fi `wlan0` 之间动态切换。如果在 `route` 中开启了 `auto_detect_interface: true`（在桌面客户端及无头服务器尤为关键），sing-box 会自动追踪并绑定操作系统当前的默认物理出口网卡，避免软件开启 TUN 模式接管路由后，节点加密数据包找不到真正的底层出口而陷入虚拟网卡自循环死锁。对于没有自动追踪物理网卡需求、且固定单网线直连的台式机用户，同样建议保留开启以防插拔网线时路由异常。保持自动检测物理出口网卡开启，能让笔记本用户在无线网络与有线网络之间频繁拔插切换时始终保持连接顺畅。"
---

**sing-box** 是采用 Go 语言编写的通用高性能代理平台，通过统一的 JSON 配置格式原生覆盖桌面端、移动端与路由器环境。

## 一、全平台官方客户端获取

- **iOS / iPadOS / macOS**：App Store 官方提供原生图形化应用 `sing-box`（SFA/SFM/SFI 系列）。
- **Android**：Google Play 或 GitHub Releases 官方提供 `SFA`（sing-box for Android）。
- **Windows / Linux**：可通过 GitHub Releases 下载核心二进制文件，或配合 GUI 前端工具运行。

## 二、核心 JSON 模块结构

一份标准 `sing-box` 客户端配置主要由五大顶层对象组成：`log`（日志级别）、`dns`（远程与直连 DNS 规则）、`inbounds`（如 `tun` 或 `mixed` 本地入站）、`outbounds`（节点出站及 `direct`/`block`）以及 `route`（基于 SRS 二进制规则集的路由分流）。相比传统文本规则，SRS 二进制规则集在移动端的加载速度与内存占用均更具优势。


## 三、全平台客户端（SFA / SFI / SFM）导入订阅与日常使用教程

与传统的 Clash 系前端相比，官方原生的 **sing-box GUI 客户端**（iOS/iPadOS 端俗称 SFI、macOS 端 SFM、Android 端 SFA）界面更加简洁克制，直接把配置管理与核心状态展示集成在移动端和桌面端原生态界面中：
1. **导入远程订阅配置文件**：打开客户端的 `Profiles` 标签页，点击右上角 `+` 号，选择 `Create New` -> 类型选 `Remote`（远程订阅）。将机场用户中心复制的 **sing-box 专用订阅链接** 粘贴进 URL 栏，开启 `Auto Update` 并建议将更新间隔设为 `1440` 分钟（24 小时自动同步一次）。
2. **首次启动与系统授权**：点击 `Create` 保存后回到 `Dashboard` 面板，打开顶部的 `Enabled` 开关。在 iOS 和 Android 首次启动时，系统会弹出“添加 VPN 配置”的权限请求框，输入锁屏密码或指纹确认后，状态栏即会出现 VPN 连接标识。
3. **切换节点与查看策略组**：进入 `Groups` 页面即可看到按地区或线路拆分的策略组（如 `Auto`、`HK`、`JP`、`SG`），点击右上角闪电图标可以对当前分组发起并发 URL-Test 延迟测速，点击任意节点名称即可手动切换出口。

## 四、进阶实战：基于 SRS 规则集的配置片段与路由优先级

在自定义或二次编写 `sing-box` 的 JSON 配置时，`route.rules` 是自上而下逐条匹配的，理解下面这份核心片段能帮您彻底掌握分流逻辑：

```json
{
  "route": {
    "auto_detect_interface": true,
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "proxy"
      }
    ],
    "final": "proxy"
  }
}
```

请特别留意两个容易被新手忽视的工程细节：
- **`auto_detect_interface: true`**：在桌面端和服务器开启后，sing-box 会自动绑定当前系统默认出口网卡，避免在笔记本电脑从有线网切换到 Wi-Fi 时发生网卡路由环路。
- **`download_detour`**：为远程 `.srs` 规则集指定一个可用的下载出口（通常指向代理组或国内镜像），避免初次离线启动时因无法拉取 GitHub 上的 `.srs` 文件而陷入死循环。

## 五、常见问题解答（FAQ）与安全建议

**问：机场面板没有提供 sing-box 订阅链接，只有 Clash YAML 订阅，能直接在官方 sing-box App 里用吗？**
答：不能直接粘贴 Clash YAML 到官方 sing-box 客户端中，因为官方 `sing-box` 仅识别严格的 JSON 格式配置。如果您选用的机场暂未提供原生 sing-box 订阅格式，可以先使用支持多内核的客户端（如支持 Clash 订阅的第三方工具），或者使用开源的本地配置转换工具在本地把 Clash 订阅转换成标准 sing-box JSON 后再作为本地文件导入。切勿把带有敏感 UUID 与密码的完整订阅链接随便粘贴到互联网上陌生人搭建的公共在线转换网站，以免造成订阅凭证泄露与流量被盗刷。

**问：在 Windows 上运行纯命令行版 `sing-box.exe`，如何确保它和普通软件一样开机自动后台运行？**
答：官方裸核 `sing-box.exe` 不自带托盘图标。Windows 用户可以使用社区开源的图形前端（如 Nekoray / NekoBox、GUI.for.SingBox），或者使用 NSSM / Windows 任务计划程序以系统服务方式注册 `sing-box run -c C:\sing-box\config.json`，实现开机静默运行且退出不中断终端连接。


## 六、sing-box 与 Clash 系生态差异及选型建议

很多刚接触多协议客户端的用户经常困惑：`sing-box` 和基于 Mihomo 的 `Clash Verge Rev` 到底该怎么选？两者在工程定位上各有优势，可根据您的设备组合来定：
1. **如果您偏爱图形界面丰富、覆写脚本生态成熟且全家人主要在 Windows/macOS 电脑上使用**：Clash Verge Rev 搭配 Mihomo 内核可以直接兼容市面上绝大多数机场现成的一键导入链接，遇到问题时也有极其丰富的社区中文脚本可直接借鉴，上手几乎零门槛。
2. **如果您追求“苹果全家桶 + 安卓 + Linux 路由器”统一使用官方原生极简客户端**：官方 `sing-box`（SFI / SFM / SFA）全部上架了各平台正规商店，界面与原生系统设计语言高度契合，没有任何冗余广告或臃肿动画；尤其是其独创的 `.srs` 二进制规则集在低内存移动端设备上的加载效率与省电表现非常突出。

## 七、日常运维、版本更新与隐私安全规范

- **升级前先检查配置兼容声明**：`sing-box` 处于积极演进期，几乎每个次版本号升级都会带来更优雅的新路由动作（Action）或逐步废弃旧语法。建议在 App Store 或服务器包管理器执行大版本更新前，先查阅官网的 `Migration` 迁移文档，确认机场下发的配置格式是否已同步适配新版规范；若机场尚未更新模板，可暂时开启兼容环境变量或等待模板更新后再升级核心。
- **合理保护远程订阅链接与面板密钥**：无论使用哪种客户端，都应把包含个人账号 UUID、密码与专属节点域名的 JSON 配置文件保存在受权限保护的本地目录中，避免开启面向公网 `0.0.0.0` 的无密码 Clash API 调试端口，防止本地设备成为被外部扫描利用的开放代理跳板。


## 八、各平台首次启用详细实操检查表（iOS / Android / 桌面端）

为了确保第一次安装 `sing-box` 的用户能够一次点亮连接并避开常见误区，以下列出跨平台首次运行的核对顺序：
1. **核对系统时间与时区**：无论在 iOS、Android 还是桌面电脑上，先确认系统时间设置为“自动获取网络时间”。现代机场主力协议（VLESS + Reality/TLS）对客户端与服务器时间差非常敏感，如果设备刚刷机或刚从电池耗尽恢复导致系统日期停留在过去，所有节点握手都会直接超时失败。
2. **确认官方配置已包含必要直连兜底规则**：导入机场下发的 sing-box 订阅 JSON 后，在 `Profiles` 中可以点击编辑或预览一眼检查 `route.rules` 中是否包含 `ip_is_private` 私有网段直连以及国内规则集 `geosite-cn` / `geoip-cn` 直连，否则开启后会发现微信、支付宝或家里的路由器后台也跟着走海外线路。
3. **在 `Dashboard` 中观察日志与当前活跃连接**：开启连接开关后，点击面板上的 `Logs` 或 `Connections` 视图，打开手机浏览器测试访问一个国内站点和一个海外站点。如果看到国内网站标注为 `direct` 而海外网站标注为具体节点名称（例如 `HK-01`），即说明全套配置已经在原生客户端中完美生效；遇到单个节点超时时，只需切到 `Groups` 页点击闪电测速并更换同分组内的其他可用节点即可。

对于需要同时管理手机、平板与多台电脑的进阶用户，建议将一份经过验证的干净基础 JSON 模板保存在私有加密笔记中，日后更换机场服务商时，只需替换其中的 `outbounds` 节点数组即可快速迁移全套个人路由习惯。

这种“核心与配置解耦”的维护思路，也能帮您在未来从手机迁移到平板或工作站时省去大量重复配置时间，真正做到一套熟悉的高效分流体系长期复用。
