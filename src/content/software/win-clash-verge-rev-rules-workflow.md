---
title: "Windows 下 Clash Verge Rev 进阶实战：AI 工具专属分流组与自定义脚本覆写"
description: "深入讲解 Windows 平台 Clash Verge Rev 的核心分流架构，手把手配置 OpenAI、Claude、Gemini 专属 AI 策略组、JavaScript 全局扩展脚本覆写及 TUN 进程直连排错。"
columnSlug: "os-windows"
os: "Windows"
topic: "软件使用教程"
updatedAt: "2026-12-13"
officialSource: "https://github.com/clash-verge-rev/clash-verge-rev"
faqs:
  - question: "为什么在 Clash Verge Rev 中访问 ChatGPT 或 Claude 时，经常提示地区不支持或触发风控验证码？"
    answer: "海外 AI 服务对出口 IP 的归属地纯净度与稳定性极为敏感。如果您的代理客户端开启了基于 `url-test` 的自动测速切换，或者订阅规则将 AI 域名放进了包含香港节点、低质量广播 IP 或频繁轮询切换节点的普通默认分组，就极易在一次对话过程中发生出口 IP 跳跃，或直接命中被服务商拉黑的机房段，从而引发风控拦截、账号降级甚至封禁。正确的做法是通过 Clash Verge Rev 的扩展脚本单独创建一个名为 AI 的策略组，利用正则表达式过滤掉香港、澳门等受限地区以及高倍率节点，只保留美国、日本或新加坡等支持地区的稳定低延迟节点并固定手动选择，同时确保相关联的静态资源与认证域名全部统一走该分组。"
  - question: "在 Windows 上使用 Clash Verge Rev 的扩展脚本（Script）时，为什么不能直接修改订阅自带的 YAML 文件？"
    answer: "因为订阅提供商通常会定期在服务端调整节点端口、下线维护旧线路或新增中转节点，每次您在 Clash Verge Rev 的订阅界面点击“更新订阅”或触发定时自动更新时，远端拉取的新 YAML 配置文件会完整覆盖本地缓存的订阅文件，您此前手动添加的 AI 规则、局域网直连白名单或自定义策略组都会瞬间丢失。而扩展脚本（Script）与扩展配置（Merge）采用的是非破坏性的内存覆写机制：客户端先加载最新的订阅节点列表，再在内存中动态运行 `main(config)` 函数，将您的自定义策略组、规则和 DNS 修正注入进去。这样既能随时同步机场的最新节点，又能永久保留自己的个性化分流策略。"
  - question: "Windows 平台下，Clash Verge Rev 的“系统代理”和“TUN 模式”应该如何配合使用？"
    answer: "“系统代理”通过修改 Windows 的注册表代理开关，只对浏览器和明确支持读取系统代理的桌面软件生效，资源开销极低，日常仅浏览网页或使用普通办公软件时完全够用；而“TUN 模式”则会在 Windows 系统中创建一张虚拟网卡并安装服务模式（Service Mode），从操作系统网络层接管几乎所有出站 TCP 与 UDP 流量，非常适合命令行终端、WSL2 子系统、Docker 拉取镜像、不支持代理设置的游戏客户端以及各类桌面 AI 客户端。如果遇到开启 TUN 模式后本地局域网打印机无法连接或内网平台访问异常，可在内核配置或扩展脚本的 `tun` 与 `dns` 段落中添加私有网段跳过列表或绕过内网域名。"
  - question: "编写 JavaScript 全局扩展脚本时，如何避免因机场节点名称变更导致脚本报错、配置加载失败？"
    answer: "在编写 `main(config)` 扩展脚本时，最核心的防御性编程原则是“判空检查与兜底回退”。机场随时可能因为线路调整而增减某些地区的节点，如果脚本里使用正则表达式筛选节点后得到空数组，并直接将空数组塞入新建的策略组 `proxies` 字段，Mihomo 内核在校验配置时会直接报错并拒绝启动。因此，在脚本中应当先判断 `(config.proxies || []).length`，用正则过滤出目标地区节点后，务必检查 `filtered.length > 0`；一旦筛选结果为空，则自动回退到包含 `DIRECT` 或全量可用节点的备用数组。此外，插入到 `config.rules` 中的规则目标策略组名称必须与 `config['proxy-groups']` 里定义的名称大小写完全一致，保存后建议立即查看脚本控制台日志确认无语法错误。"
  - question: "开启了全局扩展脚本并配置好 AI 分流后，为什么电脑上的 Cursor 或 Claude 桌面端依然走错了线路？"
    answer: "桌面端 AI 编程工具或独立客户端除了请求核心接口域名外，往往还会连接身份验证域、遥测统计域、CDN 静态资源域甚至 WebSocket 长连接节点，且部分基于 Electron 的应用会优先尝试直连或依赖系统 DNS 缓存。排查时应当打开 Clash Verge Rev 左侧的“连接”实时监控面板，按进程名或目标域名关键字过滤当前活跃连接，观察究竟是哪个域名没有命中预期的 AI 策略组，或是因为开启了虚假 IP 缓存导致旧解析记录未刷新。补全遗漏的 `DOMAIN-SUFFIX` 规则并点击界面中的“刷新 DNS 缓存”或断开现有连接重新握手，通常就能让桌面端流量准确进入专属分流组。必要时开启 TUN 模式可确保这类独立客户端完全受控。"
---

在 Windows 平台上，随着桌面代理客户端生态的演进，基于 Mihomo（原 Clash.Meta）内核开发的 Clash Verge Rev 凭借现代化的界面交互、严谨的权限隔离以及强大的覆写机制，成为了当前工程与学习场景中的主力工具。不过，许多用户在使用时仅仅停留在“导入订阅、开启系统代理、全局测速”的初级阶段，一旦遇到访问 ChatGPT、Claude 或 Gemini 频繁触发风控，或者每次更新订阅就把本地辛苦修改的规则清空，便感到无所适从。本文将结合 Windows 系统的网络特性，完整拆解如何通过非破坏性的脚本覆写体系打造专属 AI 分流组，并理顺 TUN 模式、DNS 解析与常规排错流程。

## 一、理解 Clash Verge Rev 的配置覆盖架构

在动手写规则之前，必须先厘清 Clash Verge Rev 处理配置的加载顺序。软件本身并不鼓励用户直接用文本编辑器去修改订阅下载下来的原始 YAML 文件，因为订阅链接的本质是远端下发的动态节点清单，只要点击刷新就会覆盖本地改动。为了在“同步最新节点”与“保留个人定制”之间取得平衡，客户端设计了两层覆写机制：扩展配置（Merge）与扩展脚本（Script），并且它们都分为“全局（对所有订阅生效）”和“单订阅（仅对指定订阅卡片生效）”两个作用域。

扩展配置采用 YAML 语法，通过 `prepend-rules`、`append-rules` 或键值对覆盖的方式微调参数，适合只想增加几条公司内网直连规则的轻量用户。而真正能实现智能化节点分组、按正则自动剔除废节点与高倍率节点、并动态拼装策略组的，则是基于 JavaScript 的扩展脚本。每当用户切换订阅或刷新节点时，客户端都会先读取原始 YAML 解析为 JavaScript 对象 `config`，随后将其传入脚本暴露的 `main(config)` 函数中，待函数处理并返回修改后的对象后，再交给底层的 Mihomo 内核加载执行。这种内存级动态注入方式既安全又可迁移，一份脚本可以长期复用在不同设备上。

## 二、构建专属 AI 工具分流策略组与规则集

海外人工智能服务对网络出口的纯净度与地域连续性要求极高。常见的翻车原因主要有两类：一是直接使用了包含香港、澳门或俄罗斯节点的自动测速组，导致请求被服务商直接拒绝；二是自动测速组每隔几分钟就在不同国家或不同机房 IP 之间来回切换，触发了账号会话的风控机制。因此，在脚本中为 AI 服务单独辟出一个策略组是十分必要的。

在设计专属策略组时，我们需要完成三步逻辑：第一步是从 `config.proxies` 中提取所有代理节点名称，剔除“剩余流量”“到期时间”“官网”等非真实线路的信息节点，并排除香港（HK）、澳门以及常见的高倍率（如 `2x`、`3x`）节点，优先保留美国、日本、新加坡、台湾或韩国等常见支持的地区节点；第二步是构造一个类型为 `select`（手动选择）的策略组（例如命名为 `AI_Group`），避免因为自动测速引发的 IP 频繁跳跃，并做好空数组兜底，防止某次订阅更新异常导致内核启动失败；第三步是将主流 AI 平台及其配套认证、静态资源域名插入到 `config.rules` 的最顶部，确保它们享有最高匹配优先级。

```javascript
function main(config) {
  // 1. 提取可用节点名称并过滤无效信息节点与受限地区
  const allProxies = (config.proxies || []).map((p) => p.name);
  const infoRegex = /剩余|到期|套餐|官网|重置|流量|2x|3x|5x/i;
  const aiExcludeRegex = /香港|HK|Hong\s?Kong|澳门|MO|Macau|俄|RU/i;

  const aiCandidates = allProxies.filter(
    (name) => !infoRegex.test(name) && !aiExcludeRegex.test(name)
  );

  // 兜底保护：若筛选后为空，回退到至少包含 DIRECT 的列表，避免内核校验失败
  const finalAiProxies = aiCandidates.length > 0 ? aiCandidates : ["DIRECT"];

  // 2. 注入专属 AI 策略组到策略组列表顶部
  config["proxy-groups"] = config["proxy-groups"] || [];
  config["proxy-groups"].unshift({
    name: "AI_Group",
    type: "select",
    proxies: finalAiProxies,
  });

  // 3. 构造高优先级 AI 域名分流规则（覆盖 OpenAI、Claude、Gemini 等）
  const aiRules = [
    "DOMAIN-SUFFIX,openai.com,AI_Group",
    "DOMAIN-SUFFIX,chatgpt.com,AI_Group",
    "DOMAIN-SUFFIX,oaistatic.com,AI_Group",
    "DOMAIN-SUFFIX,oaiusercontent.com,AI_Group",
    "DOMAIN-SUFFIX,anthropic.com,AI_Group",
    "DOMAIN-SUFFIX,claude.ai,AI_Group",
    "DOMAIN-SUFFIX,gemini.google.com,AI_Group",
    "DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI_Group",
    "DOMAIN-SUFFIX,makersuite.google.com,AI_Group",
    "DOMAIN-SUFFIX,cursor.sh,AI_Group",
    "DOMAIN-SUFFIX,cursor.com,AI_Group",
  ];

  // 将自定义规则插入到原有规则的最前方
  config.rules = [...aiRules, ...(config.rules || [])];

  return config;
}
```

在日常维护层面，建议将这份自定义的 `main(config)` 扩展脚本同步备份到本地或借助 Clash Verge Rev 内置的 WebDAV 备份功能上传到私有云盘。当你在家里和公司的多台 Windows 电脑之间切换办公时，只需在另一台设备上恢复一次配置，就能立刻复现完全一致的 AI 分流策略组与本地直连白名单，无需重新排查域名和调试正则表达式。此外，随着各类新 AI 产品不断上线，只需在 `aiRules` 数组里追加一行新的域名规则并保存，新规则会在毫秒内热重载生效，真正做到一次搭建、长期免维护。

如果订阅本身已经足够丰富，或者你更希望使用社区维护的在线规则集（Rule Providers）以减少手动维护域名的工作量，也可以利用 Mihomo 内核原生支持的 `GEOSITE` 语法，或者在脚本中注入 `rule-providers` 配置。不过对于初学者和日常主力开发机而言，将最核心的十几个高频 AI 域名直接显式写在规则列表头部，不仅匹配延迟最低，而且在排查问题时一目了然，不会受到外部规则集更新延迟的影响。

## 三、Windows 进程分流、直连白名单与 DNS 调优

在 Windows 环境下，很多用户不仅需要按域名分流，还常常面临特定软件需要强制直连或强制走代理的场景。例如，在使用 Steam 下载游戏、使用迅雷或网盘进行大流量传输、或者运行公司内网财务系统时，如果不加区分地开启 TUN 模式，很容易把代理流量白白消耗在本地下载上，甚至导致内网域名无法解析。

借助 Mihomo 内核在 Windows 上的进程识别能力，我们可以直接在脚本的头部插入 `PROCESS-NAME` 规则。需要注意的是，Windows 可执行文件名必须包含 `.exe` 后缀（例如 `baidunetdisk.exe`、`WeChat.exe`）。此外，国内开发常见的局域网私有网段和本地域名（如 `*.local`、`*.lan`、以及公司内部办公网段）建议统一加入到 DNS 配置的 `fake-ip-filter` 列表中。因为当代理内核开启 `fake-ip` 模式以提升响应速度时，如果内网域名也被分配了 `198.18.x.x` 段的虚假 IP，部分对源地址敏感的 Windows 局域网服务或企业 VPN 客户端就会出现握手异常。

```javascript
// 在脚本中追加常见 Windows 进程直连与 Fake-IP 过滤优化
const localRules = [
  "PROCESS-NAME,baidunetdisk.exe,DIRECT",
  "PROCESS-NAME,Thunder.exe,DIRECT",
  "PROCESS-NAME,WeChat.exe,DIRECT",
  "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
  "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
];

config.rules = [...localRules, ...(config.rules || [])];

if (config.dns && Array.isArray(config.dns["fake-ip-filter"])) {
  const extraFilters = ["*.lan", "*.local", "+.msftconnecttest.com", "+.msftncsi.com"];
  config.dns["fake-ip-filter"] = Array.from(
    new Set([...config.dns["fake-ip-filter"], ...extraFilters])
  );
}
```

## 四、服务模式与 TUN 虚拟网卡协同排错

要在 Windows 上实现真正意义上的全系统无缝代理（让命令行工具、WSL2 以及不支持系统代理的桌面端 AI 软件都能正常走分流规则），开启 TUN 模式是必经之路。在 Clash Verge Rev 界面中，开启 TUN 模式前必须先在“设置 -> Clash 设置”中安装并启动“服务模式（Service Mode）”。这是因为 Windows 创建虚拟网卡接口并接管底层路由表需要系统级服务权限，安装一次服务后，平时即可在普通用户权限下随时一键切换 TUN 开关，无需每次都弹出 UAC 管理员提权窗口。

如果在日常使用中发现开启 TUN 模式后出现“网页打不开”“某款软件突然断网”或“配置脚本未生效”等现象，可以按照以下四步进行精准排错：

1. **查看脚本语法与运行日志**：在“订阅”页面右键点击你的扩展脚本，选择查看日志或控制台输出。任何细微的拼写错误、漏掉的逗号或不存在的策略组引用都会在此处给出明确报错提示。每次修改完脚本保存后，务必切回“代理”页面确认各个策略组是否正常显示且可点击测速。
2. **检查连接面板中的真实命中路径**：打开左侧“连接”页面，在搜索框输入目标域名（如 `claude.ai` 或 `openai.com`）或应用进程名。观察每一条活跃连接右侧显示的“规则”与“链路”，确认它确实命中了你设定的 `AI_Group` 而不是意外落入了 `MATCH` 默认兜底组。如果发现修改规则后旧连接依然走老线路，点击“关闭所有连接”即可强制客户端重新发起握手。
3. **排查端口冲突与多代理软件共存**：Clash Verge Rev 默认混合端口为 `7897`。如果电脑上同时残留或运行着其他代理客户端、网络加速器或校园网认证客户端，极易发生端口抢占或系统代理开关被反复覆盖的情况。排查时保持单一代理工具运行，并在 Windows“网络和 Internet -> 代理”设置中确认当前监听端口与客户端一致。
4. **重置系统网络状态与 DNS 缓存**：当异常退出软件（如强制杀进程或系统蓝屏重启）导致 Windows 系统代理或虚拟网卡路由未能正常清理时，最快的恢复方式是重新启动一次 Clash Verge Rev，在界面中开关一次系统代理与 TUN 模式，或在终端中执行 `ipconfig /flushdns` 清空本机 DNS 缓存，即可迅速恢复正常的直连与分流秩序。
