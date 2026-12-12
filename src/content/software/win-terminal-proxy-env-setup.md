---
title: "Windows PowerShell、CMD 与包管理器（npm/pip/uv）终端代理配置大全"
description: "全面梳理 Windows 终端下 PowerShell 与 CMD 的代理环境变量写法，详解 npm、pip、uv、Git 及国内镜像源配合 NO_PROXY 的实操与排错。"
columnSlug: "os-windows"
os: "Windows"
topic: "网络与代理配置"
updatedAt: "2026-12-13"
officialSource: "https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.core/about/about_environment_variables"
faqs:
  - question: "在 PowerShell 中设置 `$env:HTTP_PROXY` 后，关闭窗口为什么就失效了？怎样才能长期生效又方便随时开关？"
    answer: "在 PowerShell 中直接赋值 `$env:变量名` 修改的仅仅是当前终端进程及其派生子进程的临时环境变量，一旦关闭窗口或新开一个标签页，这些内存里的变量就会随之销毁。如果希望既能长期复用又不想把代理死死写死在系统全局环境变量里导致关闭代理软件后终端断网，最优雅的工程实践是利用 PowerShell 配置文件。通过编辑 `$PROFILE` 脚本文件，在里面定义两个简短的自定义函数分别用于一键注入和一键清理当前会话的代理变量，这样每次只需在终端输入开启或关闭指令即可秒级切换，兼顾灵活性与安全性，也完全不会污染其他无需代理的本地构建窗口。"
  - question: "为什么同时设置了 `HTTP_PROXY` 和 `HTTPS_PROXY`，在终端用 `pip` 或 `npm` 安装依赖时却依然报错连接超时？"
    answer: "造成环境变量看似写对了却依然超时的常见原因有三个。第一是大小写敏感差异，虽然 Windows 本身不区分环境变量大小写，但部分跨平台编译的命令行工具内部严格读取全小写的 `http_proxy` 与 `https_proxy`，建议两套或至少小写优先并确认代理端口真实可达；第二是协议头写错，很多人习惯在 `HTTPS_PROXY` 的值里也写成 `https://127.0.0.1:7890`，但本地代理端口通常监听的是明文 HTTP 代理协议而非 TLS 加密端口，必须统一填写 `http://` 开头；第三是工具自身配置文件覆盖了环境变量，例如 `npm` 此前若写入过错误的 `proxy` 配置项，优先级会高于终端环境变量，必须先清理旧配置再重新测试。"
  - question: "使用 `setx` 命令永久写入代理环境变量时有什么隐藏风险，为什么老手都不建议直接这么干？"
    answer: "`setx` 命令存在两个极易踩坑的缺陷。首先，`setx` 会将变量持久化写入 Windows 注册表的用户环境区域，这意味着以后哪怕你关闭了代理客户端，所有新开的命令行、IDE 内置终端甚至后台脚本依然会死盯着那个已经无人监听的本地端口，导致大量本地构建工具集体报拒绝连接错误。其次，`setx` 对变量值有 1024 个字符的硬性长度截断限制，如果你不小心用它操作了较长的 `PATH` 或繁杂的 `NO_PROXY` 列表，超长部分会被无声截断从而破坏系统原有环境。相比之下，按会话注入或写入各包管理器独立配置文件要安全得多，也更容易在排障时快速还原现场。"
  - question: "在终端里配置了本地代理后，`NO_PROXY` 变量究竟该怎么写才不会误伤国内镜像源和本地开发服务？"
    answer: "一旦在终端注入了全局代理环境变量，所有外发请求（包括访问本机调试接口 `localhost`、内网测试机以及阿里云、清华源等国内高速镜像）都会被强行送往本地代理端口，轻则多绕一圈拖慢速度，重则直接触发证书校验失败或代理拒绝访问。正确做法是同步设置 `NO_PROXY` 变量，将 `localhost,127.0.0.1,::1` 以及常见的局域网私有网段、公司内网域名后缀和国内镜像域名用英文逗号串联起来（注意不要包含多余空格）。部分旧版工具对 CIDR 网段掩码支持不佳，建议把高频使用的具体本机地址与顶级镜像域名明确列在最前面，避免规则匹配遗漏或解析出错。"
  - question: "当代理软件已经开启了 TUN 虚拟网卡模式，PowerShell 和包管理器还需要单独配置代理环境变量吗？"
    answer: "通常情况下不需要再重复配置环境变量，而且强烈建议在开启 TUN 模式前把此前手动写入系统的持久化代理环境变量清理干净。因为 TUN 模式工作在操作系统网络层，能够自动捕获 PowerShell、`pip`、`npm`、`uv` 以及 `git` 发出的全部直连请求并送入分流内核。如果你在开启 TUN 的同时又保留了指向 `127.0.0.1:7890` 的环境变量，虽然多数客户端能正常处理，但一旦更换了客户端监听端口，或者代理软件处于关闭状态时，残留的环境变量反而会劫持工具请求去连接一个死端口，导致莫名其妙的联网失败，白白增加日常开发与排障的时间成本，甚至影响正常本地编译。"
---

对于经常在 Windows 下写代码、跑脚本或部署环境的开发者来说，浏览器能顺利打开文档只是第一步，真正让人头疼的往往是终端里的那一长串红色报错：`npm error network timeout`、`pip` 卡死在 `Collecting packages`、或者 `uv` 与 `git clone` 长时间毫无反应。

究其原因，Windows 终端里的绝大多数命令行程序与跨平台包管理器，在设计上遵循的是类 Unix 环境的环境变量约定，而不会去读取 Windows 注册表里的 WinINET 系统代理开关。如果你还没有梳理过系统代理与虚拟网卡的区别，可以先参考[Windows 系统代理与 TUN 模式解析](/software/windows/network-proxy/)。本文则聚焦于**不使用 TUN 模式时**，如何精准、优雅地为 PowerShell、CMD 以及主流开发工具打通代理通道。

## 一、命令行工具为何普遍无视 Windows 系统代理开关？

Windows 的图形化浏览器依靠微软原生网络接口工作，而开发者日常接触的 `curl`、Node.js、Python、Rust Cargo 以及 Go 工具链，为了保持在 Linux、macOS 和 Windows 上行为一致，普遍选择直接调用底层套接字，并约定通过读取进程环境块中的四个标准变量来决定是否走代理：

- `HTTP_PROXY` / `http_proxy`：指定普通 HTTP 请求转发的代理地址。
- `HTTPS_PROXY` / `https_proxy`：指定 HTTPS 加密请求转发的代理地址。
- `ALL_PROXY` / `all_proxy`：兜底代理变量，常用于支持 `socks5://` 协议的客户端（如 `git`、`curl`）。
- `NO_PROXY` / `no_proxy`：排除列表，命中其中的主机或域名将跳过代理直接连接。

在动手配置前，请先确认你的代理客户端（如 [Clash Verge Rev](/software/clash-verge-rev/)）当前监听的混合端口（Mixed Port）是多少。假设本机混合端口为 `7897`，同时支持 HTTP 与 SOCKS5 协议，下面的所有实操都将以该端口为例（使用时请替换为你自己客户端的实际端口）。

## 二、PowerShell 与 CMD 临时及永久环境变量写法对照

在 Windows 中，传统 CMD 与现代 PowerShell 的变量语法完全不同，千万不要把教程里的 `export`（那是 Linux/macOS 的 Bash 语法）直接往 Windows 终端里粘贴。

### 1. 临时会话配置（关闭窗口即自动失效，最推荐）

如果你只是临时需要拉取几个海外依赖包，最安全的做法是只在当前终端窗口内注入环境变量，用完关掉窗口即可，绝不留后患：

```powershell
# PowerShell 临时设置（推荐协议头统一使用 http://）
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:NO_PROXY="localhost,127.0.0.1,::1,.cn,registry.npmmirror.com,pypi.tuna.tsinghua.edu.cn"

# 验证当前请求出口是否已通（PowerShell 中 curl 是 Invoke-WebRequest 的别名，建议调用 curl.exe）
curl.exe -I https://www.google.com
```

如果你习惯使用传统的命令提示符（CMD），则应使用 `set` 命令（注意等号两边**绝对不能加空格**）：

```cmd
set HTTP_PROXY=http://127.0.0.1:7897
set HTTPS_PROXY=http://127.0.0.1:7897
set NO_PROXY=localhost,127.0.0.1,::1,.cn
```

### 2. 利用 PowerShell `$PROFILE` 实现一键开关

很多用户觉得每次开新终端都要敲一遍太麻烦，于是随手运行 `setx` 把变量写死到系统注册表。但这么做一旦你哪天忘了开代理软件，所有本地工具都会因为连不上 `127.0.0.1:7897` 而集体罢工。更好的做法是在 PowerShell 配置文件中加入快捷开关函数：

```powershell
# 若配置文件不存在，先创建它
if (!(Test-Path -Path $PROFILE)) { New-Item -ItemType File -Path $PROFILE -Force }
notepad $PROFILE
```

在打开的记事本中粘贴以下两段函数并保存，重启 PowerShell 后即可随时输入 `pon` 开启终端代理、输入 `poff` 瞬间清理：

```powershell
function pon {
    $env:HTTP_PROXY="http://127.0.0.1:7897"
    $env:HTTPS_PROXY="http://127.0.0.1:7897"
    $env:ALL_PROXY="socks5://127.0.0.1:7897"
    $env:NO_PROXY="localhost,127.0.0.1,::1,192.168.0.0/16"
    Write-Host "Terminal Proxy ON (127.0.0.1:7897)" -ForegroundColor Green
}

function poff {
    Remove-Item Env:HTTP_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:HTTPS_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:ALL_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:NO_PROXY -ErrorAction SilentlyContinue
    Write-Host "Terminal Proxy OFF" -ForegroundColor Yellow
}
```

### 3. 真正需要全局持久化时的标准做法

若你的工作站处于全天候挂机运行代理服务的环境，确实需要为当前用户写入持久环境变量，建议使用 .NET 原生 API 替代存在长度截断风险的 `setx`：

```powershell
[Environment]::SetEnvironmentVariable("HTTP_PROXY", "http://127.0.0.1:7897", "User")
[Environment]::SetEnvironmentVariable("HTTPS_PROXY", "http://127.0.0.1:7897", "User")
```

清理时只需将第二个参数改为 `$null` 即可彻底删除注册表项。需要特别注意的是，通过 `.NET` 接口写入注册表后，当前已经打开的旧命令行窗口和 VS Code 编辑器并不会立刻感知到变化，你必须关闭并重新启动终端或 IDE 主程序，新进程才会从父进程环境中拉取到最新写入的代理变量。如果发现修改后依然无效，可以在 Windows 搜索“编辑系统环境变量”，打开图形化面板检查用户变量与系统变量两栏是否存在同名冲突，通常**用户变量**的优先级低于或覆盖顺序取决于具体运行时，保持同一套清晰配置尤为重要。

### 4. 为系统级命令行工具与 WinHTTP 同步代理（winget / 后台服务）

除了开发包管理器之外，Windows 11 自带的软件包管理器 `winget`、系统诊断工具以及部分运行在系统权限下的下载器，既不看环境变量，也不主动读取普通用户的 WinINET 开关，而是依赖 **WinHTTP** 通道。遇到 `winget install` 卡在进度条不动时，可以在管理员 PowerShell 中直接把当前的 WinINET 系统代理导入到 WinHTTP，用完后再重置：

```powershell
# 查看当前 WinHTTP 代理状态
netsh winhttp show proxy

# 一键导入当前系统代理设置到 WinHTTP
netsh winhttp import proxy source=ie

# 需要恢复直连时一键清除 WinHTTP 代理
netsh winhttp reset proxy
```

这种方式尤其适合在安装大型官方运行库（如 .NET SDK、Visual C++ Redistributable）时临时借用系统代理，避免每次都手动折腾端口参数。

## 三、主流开发工具与包管理器专属代理配置

除了依赖全局环境变量，很多包管理器拥有自己的配置体系。当你发现环境变量不生效，或者只想让某一个特定工具走代理时，使用它们的原生配置命令往往更稳妥。

### 1. Node.js 包管理器（npm / pnpm）

`npm` 和 `pnpm` 虽然会读取环境变量，但如果用户目录下 `.npmrc` 曾经写入过代理配置，配置文件的优先级往往更高。设置与清理命令如下：

```powershell
# 设置 npm 代理（注意 npm 对 socks5 支持不佳，建议始终用 http://）
npm config set proxy http://127.0.0.1:7897
npm config set https-proxy http://127.0.0.1:7897

# 日常更推荐保留代理通道的同时，直接切换国内镜像源或按需清理代理
npm config delete proxy
npm config delete https-proxy
```

### 2. Python 包管理器（pip 与新兴工具 uv）

Python 的 `pip` 对环境变量兼容性较好，也支持通过命令行参数单次指定，适合临时拉取海外冷门库：

```powershell
# pip 单次临时指定代理
pip install requests --proxy=http://127.0.0.1:7897

# 现代高速包管理器 uv（基于 Rust 编写，完整支持环境变量与原生参数）
$env:HTTPS_PROXY="http://127.0.0.1:7897"
uv pip install httpx
# 或者直接通过命令行标志指定
uv sync --native-tls
```

特别提醒：如果在公司内网或自签名代理环境下使用 `uv` 遇到证书校验报错，可以加上 `--native-tls` 让 `uv` 调用 Windows 系统受信任的根证书库，而不要轻易关闭 SSL 校验。

### 3. Git 版本控制工具

Git 在拉取 GitHub 仓库时，最好只针对 `github.com` 域名单独生效代理，这样就不会影响公司内网 GitLab 或 Gitee 的推送速度：

```powershell
# 仅对 GitHub 域名启用代理（极其优雅的局部代理方案）
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897

# 若需取消该局部配置
git config --global --unset http.https://github.com.proxy
git config --global --unset https.https://github.com.proxy
```

### 4. Rust Cargo、Go 模块与 Docker CLI 的终端代理协同

除了前端和 Python 生态，现代开发者经常还会遇到 Rust `cargo build` 与 Go `go get` 拉取海外依赖超时的情况：

- **Rust Cargo**：Cargo 完整支持 `HTTPS_PROXY` 环境变量，同时也支持在 `%USERPROFILE%\.cargo\config.toml` 中通过 `[http]` 段落持久写入 `proxy = "http://127.0.0.1:7897"`。如果只是拉取 crates.io 索引较慢，更推荐配合国内镜像源并把镜像域名加入 `NO_PROXY`。
- **Go 语言工具链**：Go 1.13 及以上版本默认通过 `GOPROXY=https://goproxy.cn,direct` 即可高速拉取绝大多数开源模块，无需强行绕道海外代理；仅在需要拉取私有 GitHub 仓库且配置了 `GOPRIVATE` 时，再在当前终端注入 `HTTPS_PROXY` 即可精准命中。
- **IDE 内置终端继承规律**：在 VS Code、Cursor 或 JetBrains 全家桶中打开集成终端时，终端进程会直接继承 IDE 启动那一刻的系统环境变量。如果你在打开编辑器之后才通过注册表修改了持久环境变量，或者刚把代理客户端端口从 `7890` 改成了 `7897`，仅仅关掉编辑器里的终端小标签页重新打开往往是不够的，必须彻底退出并重启整个编辑器窗口，或者在当前终端里运行 `pon` 手动刷新会话内存变量。

## 四、常见报错速查：SSL 握手失败、协议头误写与残留清理

在日常排障中，终端代理报错百分之八十集中在以下四个细节上：

1. **把 `HTTPS_PROXY` 的值误写成 `https://127.0.0.1:7897`**：这是最高频的笔误。这里的协议头指的是**你和本地代理客户端之间沟通的协议**，而不是目标网站的协议。本地代理端口监听的是明文 HTTP 代理，写成 `https://` 会导致工具尝试与本地端口进行 TLS 握手，立刻触发 `SSL: WRONG_VERSION_NUMBER` 或 `ProxyError`。正确写法永远是 `http://127.0.0.1:端口`。
2. **PowerShell 内置 `curl` 别名陷阱**：在 Windows PowerShell 5.1 中直接输入 `curl`，实际上调用的是 `Invoke-WebRequest`（它默认读取系统代理而非环境变量）。测试环境变量是否生效时，务必显式输入 `curl.exe -v https://example.com` 调用 Windows 10/11 自带的原生 `curl` 程序。
3. **关闭客户端后报错 `ECONNREFUSED`**：如果确认已经关掉了环境变量，但 `npm` 或 `git` 依然报错连不上旧端口，请检查用户目录下的 `.npmrc`、`pip.ini`（位于 `%APPDATA%\pip\pip.ini`）或 `.gitconfig` 中是否留有早期测试时写入的硬编码代理行，将其删除即可恢复。
4. **公司内网中间人证书与校验失败**：在企业网络或部分抓包调试环境下，Node.js 与 Python 不会自动信任 Windows 系统根证书存储区里导入的企业自签名证书，此时哪怕代理通道通畅，终端依然会报 `SELF_SIGNED_CERT_IN_CHAIN` 或 `certificate verify failed`。切忌直接设置环境变量去关闭全局 TLS 校验（存在严重中间人劫持风险），正确做法是通过 `NODE_EXTRA_CA_CERTS` 或 `REQUESTS_CA_BUNDLE` 环境变量精准指向受信任的根证书文件。如果希望彻底免去所有终端逐一折腾的烦恼，也可以参考[Windows 客户端进阶配置](/articles/windows-client-setup/)直接切换为 TUN 模式。

### 终端代理快速自检三步法

每次怀疑终端代理没有生效时，不要急着重装依赖或删配置，按以下顺序花三十秒即可精准定位：第一，在当前 PowerShell 窗口运行 `Get-ChildItem Env:*proxy*`，核对内存里是否存在多个相互冲突的大小写或残留变量；第二，运行 `Test-NetConnection 127.0.0.1 -Port 7897`，确认本地代理客户端确实正在监听且没有被本机防火墙拦截；第三，使用 `curl.exe -I https://github.com` 观察返回的响应头与代理客户端“连接”日志，只要终端能顺利收到状态码，就说明网络通道已经完全打通，剩下的工作只需交给包管理器安心下载即可。
