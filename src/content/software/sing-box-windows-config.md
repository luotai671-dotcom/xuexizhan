---
title: "Windows 下运行 sing-box 客户端与 .srs 二进制规则集配置实践"
description: "介绍 Windows 10/11 环境下部署 sing-box 原生命令行与图形前端、配置 TUN 全局接管、迁移至新版 .srs 二进制规则集及自定义规则编译的完整实践。"
columnSlug: "sing-box"
os: "Windows"
topic: "Windows 配置"
updatedAt: "2026-12-13"
officialSource: "https://sing-box.sagernet.org/configuration/"
faqs:
  - question: "sing-box 在 Windows 上为什么强烈建议用 `.srs` 二进制规则集替代旧版的 `geoip.db` 和 `geosite.db`？"
    answer: "从 sing-box 1.8.0 版本开始，官方已经正式废弃了体积庞大、全量加载进内存的旧版 `geoip.db` 与 `geosite.db` 单体数据库，并在后续大版本中逐步移除相关字段支持。全新的 `.srs` 二进制规则集支持按需拆分加载，您只需订阅自己真正用到的 `geosite-cn`、`geoip-cn` 或 `geosite-openai` 等小型切片，内存占用可直降一半以上，启动耗时也从数秒缩短至毫秒级。此外，`.srs` 支持通过 `download_detour` 指定代理自动热更新，无需随内核版本捆绑升级，非常适合长期挂机运行的 Windows 桌面与后台服务，也能有效减少硬盘读写与内存峰值压力，避免老旧笔记本在开机时出现明显卡顿或系统资源抢占与网络响应延迟问题。"
  - question: "在 Windows PowerShell 中直接运行 `sing-box.exe` 开启 TUN 模式时，为什么报错权限不足或路由添加失败？"
    answer: "在 Windows 操作系统下，创建虚拟网卡接口（sing-tun）以及向系统内核注入 `auto_route` 默认路由表均属于高危底层网络操作，普通标准用户进程会被系统直接拒绝。要让 TUN 入站正常跑通，您必须右键选择“以管理员身份运行”PowerShell 或终端窗口，再执行启动命令；如果您使用图形前端或希望开机后台静默运行，则需要通过 Windows 任务计划程序配置“以最高权限运行”，或借助 NSSM 工具将 `sing-box.exe` 注册为具备 `LocalSystem` 权限的系统服务，从而彻底绕开每次手动弹窗提权的繁琐操作，确保开机即连不断网，同时避免普通权限下创建虚拟网卡失败或系统路由注入报错的问题。"
  - question: "配置远程 `.srs` 规则集后，第一次启动 sing-box 卡住或直接退出是什么原因？"
    answer: "这几乎都是因为远程规则集下载链路陷入了“无代理可用”的死锁。如果您在 `rule_set` 定义中把 `download_detour` 指向了某个代理出站，但该规则集本身又是路由表启动的必要前提，或者当前节点尚未连通；反过来，如果您把 `download_detour` 设成了直连（`direct`），而默认的 GitHub 规则集链接在国内宽带环境下被阻断超时，同样会导致启动失败。建议初次部署时优先使用镜像源直连拉取，或提前用浏览器下载好 `.srs` 文件放进本地目录，改用 `local` 类型加载后再配合定时更新机制逐步过渡到远程订阅模式，这样最稳妥，也能避免冷启动时出现长时间的卡死或意外退出。"
  - question: "Windows 下如何把一份自己整理的纯文本域名清单转换成 sing-box 专用的 `.srs` 二进制规则文件？"
    answer: "您无需依赖任何第三方在线转换网站，直接利用手头的 `sing-box.exe` 主程序即可在本地秒级完成编译。首先新建一个符合 sing-box 规则源格式（`version: 2` 或 `3`）的 `.json` 文本文件，在 `rules` 数组里按分类填入 `domain_suffix`、`domain_keyword`、`domain_regex` 或 `ip_cidr` 条目。接着打开终端进入文件所在目录，执行命令 `sing-box rule-set compile custom.json -o custom.srs`，内核就会自动校验语法并生成紧凑的二进制 `.srs` 文件供配置直接引用。如果您想反编译查看已有的二进制规则内容，也可以用 `rule-set decompile` 命令将其还原为可读文本进行排查，整个过程完全离线、安全且高效可控，特别适合企业内网与个人私有规则集的长期维护、团队协作共享和跨设备统一高效版本管理。"
  - question: "sing-box 的图形前端和纯命令行运行方式在 Windows 上该怎么选？"
    answer: "选择取决于您的使用习惯与对控制粒度的要求。如果您习惯手动编写完整的 `config.json`（精准掌控 DNS 分流、实验性 Clash API 面板以及精细的出站策略组），那么直接使用官方发布的 `sing-box-windows-amd64` 命令行核心配合任务计划或 NSSM 后台服务最为轻量稳定，没有任何前端转译带来的字段丢失风险。如果您更偏爱可视化的订阅导入、节点测速与一键开关体验，则可以选择 GUI.for.SingBox 或 NekoBox 等成熟桌面壳，将复杂 JSON 生成交给界面自动托管，后续有进阶需求时再导出配置微调，兼顾操作效率与配置灵活性，是目前多数 Windows 用户的折中首选且长期稳定易维护的使用方案。"
---

与传统代理内核相比，**sing-box** 以高度模块化的通用代理平台架构著称，不仅原生支持极简且统一的 JSON 配置规范，更在性能与内存控制上表现出色。对于习惯了 YAML 配置、刚从 [Clash.Meta 内核](/software/clash-meta/) 迁移过来的 Windows 玩家来说，理解如何在 Windows 10/11 上正确提权运行 `sing-box.exe`，并掌握官方主推的 **`.srs` 二进制规则集**实战写法，是彻底发挥其威力、摆脱旧版 `geoip/geosite` 报错的关键一步。更多跨平台基础概念可参阅[sing-box 专栏主页](/software/sing-box/)。

## 一、Windows 部署形态选择与环境准备

在 Windows 平台上运行 sing-box 主要有两种主流方式：
1. **原生 CLI 核心 + 后台托管（极客首选）**：从 GitHub Releases 下载 `sing-box-x.x.x-windows-amd64.zip`，解压后即可获得单个绿色的 `sing-box.exe` 文件。这种方式没有任何图形界面冗余开销，配置完全透明，特别适合追求极低内存占用或需要稳定挂机服务的用户。
2. **第三方图形前端（日常便捷）**：例如 `GUI.for.SingBox` 或 `NekoBox` 等桌面壳程序，内部同样封装了标准 `sing-box` 二进制核心，适合频繁切换多机场订阅、需要直观测速和托盘控制的用户。

无论采用哪种方式，如果您打算在 Windows 上启用 **TUN 虚拟网卡全局接管**，都必须注意权限边界：Windows 内核要求创建虚拟网卡及修改路由表必须具备管理员权限。若使用原生 CLI，建议将程序解压至固定无中文路径（如 `C:\\Tools\\sing-box`），并准备一份结构清晰的 `config.json`。

## 二、实战配置：TUN 入站与现代 DNS 分流骨架

在开始编写规则集之前，先搭建一个适用于 Windows 10/11 的现代 `sing-box` 最小可用骨架。与旧版不同，新版配置高度强调 `dns` 与 `route` 的协同配合，防止本地解析泄露或虚拟网卡回环。

以下是一份针对 Windows 优化的 `inbounds` 与 `route` 核心片段示例（假设已配置名为 `proxy` 和 `direct` 的出站）：

```json
{
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": [
        "172.18.0.1/30",
        "fdfe:dcba:9876::1/126"
      ],
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed",
      "sniff": true
    }
  ],
  "route": {
    "auto_detect_interface": true,
    "final": "proxy",
    "rules": [
      {
        "protocol": "dns",
        "action": "hijack-dns"
      },
      {
        "ip_is_private": true,
        "outbound": "direct"
      }
    ]
  }
}
```

**Windows 关键参数解析**：
- **`stack: "mixed"`**：在 Windows 上，纯 `system` 栈偶尔会受第三方防火墙干扰，而纯 `gvisor` 栈吞吐量略低。采用 `mixed` 混合栈（TCP 走系统原生协议栈、UDP 走 gVisor 用户态栈）能在流畅度与游戏/视频通话兼容性之间取得最佳平衡。
- **`auto_detect_interface: true`**：这是 Windows 环境下防止 TUN 流量死循环的救命开关，它能让 sing-box 自动绑定物理有线或无线网卡作为底层出口。
- **`dns` 分流协同逻辑**：在完整配置中，切记为 `dns.servers` 同时定义直连加密 DNS（如阿里或腾讯 DoH，出站设为 `direct`）与海外远程 DNS（如 Cloudflare 或 Google DoH，出站走 `proxy`）。随后在 `dns.rules` 中引用与路由表相同的 `geosite-cn` 规则集，使国内域名在本地毫秒级直连解析出真实就近 IP，而海外域名则经由代理隧道在远端完成无污染解析，同时配合 `fakeip` 地址池进一步消除网页首屏加载等待。

### 3. 配合 Clash API 面板实现可视化观测
虽然纯命令行运行 `sing-box.exe` 没有图形界面，但您只需在 `experimental.clash_api` 模块中开启本地控制端口（例如监听 `127.0.0.1:9090` 并配置 `external_ui`），即可直接在 Chrome 或 Edge 浏览器中打开现代化的在线管理面板（如 Zashboard 或 Yacd）。通过浏览器面板，您可以实时查看每一个节点的 TCP/UDP 延迟测速、切换策略组出口、甚至精确追踪 Windows 后台某个具体进程（例如 `chrome.exe` 或 `git.exe`）当前究竟命中了哪一条 `.srs` 规则。

## 三、告别旧数据库：`.srs` 二进制规则集配置实践

自 sing-box 1.8.0 起，官方正式将旧版庞大的 `geoip.db` 和 `geosite.db` 标记为过时（Deprecated），全面转向按需加载的 **`.srs`（sing-box rule-set）二进制规则集**。这一变化大幅降低了客户端冷启动时的内存峰值。

### 1. 声明远程与本地 `.srs` 规则集
在 `route.rule_set` 数组中，您可以按需引入社区维护的精细化规则切片（例如国内域名、国内 IP 段、广告屏蔽或特定 AI 服务域名）：

```json
{
  "route": {
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geosite/cn.srs",
        "download_detour": "direct",
        "update_interval": "3d"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geoip/cn.srs",
        "download_detour": "direct",
        "update_interval": "3d"
      },
      {
        "tag": "custom-local",
        "type": "local",
        "format": "binary",
        "path": "C:\\Tools\\sing-box\\rules\\custom.srs"
      }
    ],
    "rules": [
      {
        "rule_set": [
          "geosite-cn",
          "geoip-cn",
          "custom-local"
        ],
        "outbound": "direct"
      }
    ]
  }
}
```

### 2. 避坑要点：`download_detour` 的选择艺术
在配置远程 `.srs` 规则集时，最容易踩的坑就是 `download_detour`。如果您的 `url` 指向的是国内可直接访问的 CDN 镜像，务必将 `download_detour` 设为 `"direct"`，这样客户端开机无节点缓存时也能顺利拉取规则；反之，如果您直接使用 GitHub Raw 原链接且本地无法直连，则应先在配置里通过本地预置的 `"type": "local"` 规则集完成首次引导，或者借用已知可用的代理出站进行更新。

### 3. 将个人自定义规则编译为 `.srs` 二进制文件
如果您有一批公司内网域名或私有 IP 段需要长期直连，直接把几百行域名塞进主 `config.json` 会显得十分臃肿，也不利于多台 Windows 设备之间通过 Git 或网盘同步维护。更好的做法是编写一个独立的规则源 JSON 文件（例如 `custom.json`），再用官方命令行工具编译为高压缩率的 `.srs` 文件：

```json
{
  "version": 2,
  "rules": [
    {
      "domain_suffix": [
        "internal.corp.local",
        "dev-nas.home"
      ],
      "ip_cidr": [
        "10.20.0.0/16"
      ]
    }
  ]
}
```

在 PowerShell 中进入该目录执行编译与配置合法性校验：

```powershell
.\sing-box.exe rule-set compile custom.json -o custom.srs
.\sing-box.exe check -c config.json
```

只有当 `check` 命令无任何报错并正常返回（Exit Code 为 0）时，才代表整套配置与二进制规则集完全就绪。日后若需要核对某个二进制规则文件内部究竟包含了哪些域名或网段，也可以执行 `sing-box.exe rule-set decompile custom.srs` 将其无损反编译为明文 JSON 进行审计。

### 4. 常见规则集匹配失效的排查思路
在日常使用中，如果您发现明明已经将某个域名加入了 `.srs` 规则集，流量却依然走错了出口，通常可以从三个方向快速定位：第一是检查 `inbounds` 中的 `sniff: true`（域名嗅探）是否开启，若未开启嗅探，TUN 网卡捕获到的往往只有目标 IP 地址，导致基于 `geosite` 域名的规则完全无法命中；第二是核对 `dns.rules` 与 `route.rules` 的规则顺序是否自洽，避免 DNS 阶段就已经按海外解析返回了虚假 IP（FakeIP），进而干扰后续路由判断；第三是确认本地缓存目录中的 `.srs` 文件时间戳是否正常更新，防止因网络中断导致旧规则长期未刷新。

## 四、Windows 后台静默启动、服务托管与日常排障

调试通过后，为了避免每次开机都要手动打开黑色控制台窗口，或者担心误点控制台右上角关闭按钮导致断网，推荐使用 Windows 原生工具链实现后台无感托管：

1. **使用任务计划程序快速托管**：打开“任务计划程序”，点击右侧“创建任务”，常规选项卡中勾选 **“使用最高权限运行”** 与 **“不管用户是否登录都要运行”**。触发器设置为“启动时”，操作指向 `C:\\Tools\\sing-box\\sing-box.exe`，参数填写 `run -c C:\\Tools\\sing-box\\config.json`，并将起始目录设为程序所在文件夹。注意在“条件”选项卡中取消勾选“只有在计算机使用交流电源时才启动此任务”，防止笔记本拔掉电源后后台任务被系统挂起。
2. **使用 NSSM 注册标准 Windows 系统服务**：如果您希望像专业服务器软件一样，在“服务（`services.msc`）”中随时启停 `sing-box` 并自动重定向运行日志，可以下载轻量的 `nssm.exe`。在管理员终端执行 `nssm install sing-box` 后，在图形弹窗中填入可执行文件路径与启动参数，并在 `I/O` 选项卡将标准错误输出指向本地日志文件，即可实现崩溃自动拉起与彻底无黑框后台运行。
3. **跨版本升级与防火墙放行排障**：sing-box 迭代节奏极快，部分大版本会引入新字段或调整旧语法（例如 `outbound` 与 `action` 路由动作的演进）。每次替换新版 `sing-box.exe` 前，务必先执行一次 `sing-box.exe check -c config.json` 确认旧配置无废弃报错。若发现某些 Windows 系统应用在全局接管下依然解析异常，可结合[Windows 网络代理排障基础](/software/windows/network-proxy/)核查本地网卡 DNS 是否被其他 VPN 软件篡改，同时确认 Windows Defender 防火墙已放行新版本可执行文件的专用与公用网络权限，确保所有出站与 TUN 转发链路畅通无阻。
4. **多网络环境切换与热重载配置**：在笔记本电脑上频繁往返于家庭 Wi-Fi、手机热点与公司有线网之间时，若发现 TUN 虚拟网卡偶尔出现旧路由残留，可在管理员终端执行重启系统服务的命令快速刷新网络栈。此外，当您仅修改了部分节点参数或本地 `.srs` 规则文件而不想中断所有正在进行的下载连接时，推荐通过 `sing-box.exe format -c config.json -w` 先对配置文件做格式化和缩进清理，再借助管理面板的平滑重载接口触发配置更新，同时定期清理本地过期缓存目录，从而在 Windows 上获得接近企业级软路由的长期高可用与低延迟上网体验。
