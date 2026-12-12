---
title: "Windows 11 新机开发与学习环境标准化装机指南：从终端美化到代理、Git 与容器协同"
description: "面向 Windows 11 新机用户，系统梳理 Winget 包管理、Windows Terminal、PowerShell 7、代理环境变量、Git SSH 认证与 WSL2/Docker 容器协同的标准化装机方案。"
columnSlug: "os-windows"
os: "Windows"
topic: "软件使用教程"
updatedAt: "2026-12-13"
officialSource: "https://learn.microsoft.com/zh-cn/windows/terminal/"
faqs:
  - question: "为什么建议在 Windows 11 上优先使用 PowerShell 7 与 Windows Terminal，而不是系统自带的旧版 cmd 或 PowerShell 5.1？"
    answer: "Windows 11 默认附带的控制台宿主（conhost）与 Windows PowerShell 5.1 基于传统的 .NET Framework，在 UTF-8 编码支持、真彩色渲染、跨平台脚本兼容性以及现代命令行补全方面存在明显局限。相比之下，Windows Terminal 支持 GPU 硬件加速文本渲染、多标签页与分屏窗格、透明背景及灵活的 JSON 配置文件；而 PowerShell 7（pwsh）基于跨平台的 .NET 运行时，原生支持并行管道、三元运算符与现代模块生态，并能与 oh-my-posh、PSReadLine 等插件无缝配合。将两者结合作为默认日常终端，能够显著降低中文路径乱码、长命令编辑困难以及跨设备脚本迁移失败的概率，是建立高效学习与开发工作流的基础步骤。建议在安装完成后第一时间将默认终端设置为 Windows Terminal，确保日常开发体验统一流畅。"
  - question: "开启系统代理后，为什么终端里的 git clone、winget 或 curl 仍然提示连接超时？"
    answer: "这是 Windows 环境下最常见的认知误区之一。代理客户端点击“开启系统代理”后，通常只是修改了 Windows 注册表中的 WinINet 代理设置，供浏览器以及原生读取系统代理的应用使用；而许多跨平台命令行工具（例如 Git、curl、npm、pip 或部分 Go/Rust 二进制程序）并不会自动继承系统注册表代理，它们默认直连网络或只读取进程环境变量。要让终端工具稳定走代理，通常需要在 PowerShell 会话中显式设置 HTTP_PROXY、HTTPS_PROXY 与 ALL_PROXY 环境变量，或者单独为 Git 配置 http.proxy，再或者启用代理客户端的 TUN 虚拟网卡模式，从网络层接管全部出站流量。通过配置文件封装一键开关函数，还能避免长期污染全局环境。"
  - question: "在 Windows 11 中使用 WSL2 时，应该把代码仓库放在 Windows 的 D 盘还是 WSL2 内部的 Linux 文件系统中？"
    answer: "如果日常开发主要在 WSL2 内部完成（例如运行 Linux 原生编译工具、Node.js 构建脚手架、Python 虚拟环境或 Docker 容器），强烈建议将项目源码存放在 WSL2 发行版自身的 ext4 文件系统目录（例如 `/home/用户名/projects`）中，而不是 `/mnt/c` 或 `/mnt/d` 挂载路径下。原因在于跨文件系统访问需要经过 9P 协议桥接，一旦遇到包含数万个小文件的依赖目录（如 node_modules），磁盘 I/O 吞吐量会急剧下降，导致安装依赖和热更新变得极其缓慢。相反，在 Windows Terminal 中直接进入 WSL2 主目录工作，并通过 VS Code 的 Remote-WSL 扩展连接编辑，既能享受原生 Linux 的极速文件性能，又能保留 Windows 桌面系统的图形界面体验，兼顾工程开发效率与日常桌面使用便利。"
  - question: "新机使用 winget 批量安装软件时，如何避免安装路径混乱或遭遇官网下载缓慢？"
    answer: "Windows 包管理器（winget）默认直接从各软件官方发布源拉取安装包并执行静默安装。为了避免系统盘空间被快速占满，建议在执行批量安装前先规划好默认配置：对于支持自定义路径的软件，可以通过 `--location` 参数指定安装目录，或通过 `winget settings` 配置文件调整默认下载与安装行为。如果在拉取微软商店源（msstore）或海外 GitHub Releases 安装包时速度不理想，应当先确保代理客户端已开启 TUN 模式，或在终端中为当前 PowerShell 会话导出代理环境变量后再运行 `winget install`。此外，完成一套环境搭建后，强烈建议运行 `winget export -o packages.json` 导出已安装软件清单，日后重装系统只需一条导入命令即可一键复现环境。"
  - question: "在 Windows 上配置 Git 时，HTTPS 协议与 SSH 协议各自适合什么场景，应该如何选择？"
    answer: "对于初学者或仅需拉取公开仓库的场景，HTTPS 协议配合 Git Credential Manager（GCM）非常省心，首次推送时通过浏览器完成 OAuth 授权即可自动保存凭据；但在频繁交互、多仓库自动化拉取或受限于网络代理的环境中，SSH 协议（推荐使用 Ed25519 算法生成密钥对）往往更加稳定，且免去了每次切换令牌的麻烦。如果所在网络环境对默认的 22 端口有限制，还可以在 `~/.ssh/config` 中将 GitHub 的主机配置为通过 443 端口（`ssh.github.com`）连接，并配合本地代理的 SOCKS5 或 HTTP 隧道参数转发流量。两种协议可以共存，针对不同远程仓库在本地分别设置即可。建议新机初始化时优先完成 SSH 密钥生成与连通性测试验证。"
---

拿到一台全新的 Windows 11 电脑，很多学习者和开发者习惯第一时间打开浏览器四处搜索安装包、一路点击“下一步”，结果用不到半年就发现系统盘爆满、环境变量冲突、终端输出乱码，重装系统时更是无从下手。实际上，借助微软官方提供的现代化工具链，完全可以用一套可复用、可迁移的标准化流程完成新机初始化。本教程将围绕包管理、终端美化、网络代理打通、版本控制以及 WSL2 容器协同五个核心环节，梳理一套兼顾稳定性与可维护性的 Windows 11 装机方案。

## 一、底层系统预备与 Winget 自动化装机

在安装任何第三方工具之前，建议先完成 Windows 11 系统的基础清理与核心组件确认。首先进入系统设置，确保系统更新已打齐最新补丁，同时打开“隐私和安全性 -> 开发者选项”，开启“开发人员模式”。开启该选项后，Windows 允许普通用户创建符号链接（Symlink）而无需每次提权，这对后续使用 Git、包管理器以及前端构建工具至关重要。此外，建议在文件资源管理器中勾选显示“文件扩展名”与“隐藏的项目”，便于日后直观排查配置文件。

Windows 11 已原生内置 `winget`（Windows 程序包管理器）。与传统网页下载安装包相比，命令行装机不仅能自动校验安装包哈希值、避免捆绑流氓软件，还能将软件清单记录为文本文件。打开系统自带的终端，我们可以先更新软件源缓存，再通过一条命令批量安装装机必备的基础组件，例如 PowerShell 7、Windows Terminal、Git、VS Code、7-Zip 以及常用字体。

```powershell
# 更新 winget 软件源并验证版本
winget --version
winget source update

# 批量安装核心基础工具链
winget install --id Microsoft.PowerShell -e
winget install --id Microsoft.WindowsTerminal -e
winget install --id Git.Git -e
winget install --id Microsoft.VisualStudioCode -e
winget install --id 7zip.7zip -e
```

如果在装机后希望保留环境快照，可以执行 `winget export -o D:\Backup\winget-packages.json` 导出清单。未来更换电脑或重装系统时，只需执行 `winget import -i winget-packages.json` 即可自动恢复绝大部分常用软件，彻底告别手动寻找安装包的重复劳动。

## 二、Windows Terminal 与 PowerShell 7 现代化改造

安装好 PowerShell 7 与 Windows Terminal 后，第一步是把终端的默认配置切换到现代化环境。打开 Windows Terminal 的设置界面，在“启动 -> 默认配置文件”中选择 `PowerShell`（注意图标为深色背景的新版 PowerShell 7，而非蓝色图标的 Windows PowerShell 5.1），同时将“默认终端应用程序”设为 `Windows Terminal`。这样无论是从开始菜单启动，还是在文件夹右键菜单中点击“在终端中打开”，都会直接进入高效的新版终端。

为了解决命令行中常见的箭头符号、Git 分支图标显示为方框的问题，需要安装一款包含图标字形的等宽字体。微软官方推荐并开源的 `CascadiaCode`（特别是 Nerd Font 衍生版 `CaskaydiaCove Nerd Font`）与中文阅读体验极佳的 `Sarasa Term SC`（更纱黑体）都是优秀选择。安装字体后，在 Windows Terminal 的“默认值 -> 外观 -> 字体”中选中该字体，并将行高调整为 `1.2`，开启亚克力半透明效果与合适的内边距，视觉舒适度会立刻提升一个台阶。

接下来需要配置 PowerShell 7 的启动脚本 `$PROFILE`。通过集成 `oh-my-posh` 提示符主题引擎与内置的 `PSReadLine` 历史命令预测功能，终端不仅能实时显示当前所在的 Git 分支、Python 虚拟环境与命令执行耗时，还能在输入前几个字母时以灰色幽灵文字提示历史常用命令，只需按一下右方向键即可瞬间补全整条长指令。

```powershell
# 安装 oh-my-posh 与常用终端图标模块
winget install JanDeDobbeleer.OhMyPosh -s winget
Install-Module -Name Terminal-Icons -Repository PSGallery -Scope CurrentUser

# 打开或创建 PowerShell 7 配置文件
if (!(Test-Path -Path $PROFILE)) { New-Item -ItemType File -Path $PROFILE -Force }
notepad $PROFILE
```

在打开的配置文件中写入初始化脚本，启用基于历史记录的行内预测视图与主题样式。这里建议选择信息密度适中、渲染速度快的简洁主题，避免在大型 Git 仓库中因状态计算过多导致每次回车出现卡顿。

```powershell
# 初始化 oh-my-posh 主题（可替换为本地下载的 omp.json 路径）
oh-my-posh init pwsh --config "$env:POSH_THEMES_PATH\atomic.omp.json" | Invoke-Expression

# 启用 PSReadLine 智能历史预测与常用快捷键
Import-Module PSReadLine
Set-PSReadLineOption -PredictionSource History
Set-PSReadLineOption -PredictionViewStyle InlineView
Set-PSReadLineKeyHandler -Key Tab -Function MenuComplete

# 挂载文件列表图标增强
Import-Module -Name Terminal-Icons
```

## 三、打通终端网络与代理环境变量协同

在学习编程与查阅海外技术文档的过程中，终端工具经常需要访问 GitHub、PyPI、npm 或 Docker Hub。很多新手在开启代理客户端的“系统代理”后，发现浏览器可以正常打开网页，但终端里的 `curl`、`git`、`winget` 或语言包管理器依然报错超时。这并非代理软件故障，而是因为桌面代理默认只接管系统级 WinINet 接口，命令行工具需要显式的环境变量或虚拟网卡（TUN）接管。

要彻底解决这一问题，最稳妥的做法是采用“双轨并行”策略。当需要临时、精准控制某个终端窗口的流量走向时，可以在 PowerShell 配置文件中封装两个轻量级辅助函数 `proxy_on` 与 `proxy_off`，按需注入或清理当前终端会话的 `HTTP_PROXY`、`HTTPS_PROXY` 和 `ALL_PROXY` 变量（端口号需与本地代理客户端保持一致，例如 Clash Verge Rev 默认的 `7897` 端口）。

```powershell
# 添加到 $PROFILE：一键开启与关闭当前终端代理变量
function proxy_on {
    $env:HTTP_PROXY = "http://127.0.0.1:7897"
    $env:HTTPS_PROXY = "http://127.0.0.1:7897"
    $env:ALL_PROXY = "socks5://127.0.0.1:7897"
    Write-Host "终端代理已开启 (127.0.0.1:7897)" -ForegroundColor Green
}

function proxy_off {
    Remove-Item Env:HTTP_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:HTTPS_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:ALL_PROXY -ErrorAction SilentlyContinue
    Write-Host "终端代理已关闭" -ForegroundColor Yellow
}
```

需要注意环境变量的作用范围：上述函数仅对当前 PowerShell 窗口生效，关闭窗口后自动失效，因此不会污染系统全局环境变量，也不会影响公司内网工具的正常直连。而当你需要运行某些完全忽略环境变量的特殊客户端、系统级包管理器或游戏更新器时，则应当在代理客户端中开启 **TUN 模式**（需先以管理员权限安装或启用系统服务），直接从虚拟网卡层透明转发所有流量。

## 四、Git 全局规范化配置与 SSH 密钥体系

安装 Git 后，切忌直接开始拉取和提交代码，应当先做好身份标识、换行符处理与认证凭据的标准化设置。Windows 系统默认使用回车加换行（CRLF）作为文本换行符，而 Linux、macOS 以及绝大多数开源项目采用纯换行（LF）。如果在团队协作或跨平台开发中不加以约束，很容易在提交代码时产生大量无意义的整文件空白符变更。在 Windows 环境下，推荐将 `core.autocrlf` 设为 `input` 或结合项目根目录的 `.gitattributes` 文件来统一规范，同时开启 `core.quotepath = false` 以确保终端能够正常显示中文文件名而非八进制转义序列。

```powershell
# 设置提交者基础身份信息
git config --global user.name "Your Name"
git config --global user.email "your_email@example.com"

# 统一默认主分支名称与中文路径正常显示
git config --global init.defaultBranch main
git config --global core.quotepath false
git config --global core.autocrlf input
```

在身份认证方面，强烈建议生成一对采用现代 Ed25519 算法的 SSH 密钥，取代老旧且密钥冗长的 RSA 算法。生成密钥后，将公钥（`.pub` 后缀文件）内容添加到 GitHub、Gitee 或 GitLab 账户设置中。如果遇到本地网络环境屏蔽了默认的 `22` 端口，或者希望 SSH 流量也经过本地代理通道，可以在用户目录下的 `.ssh\config` 文件中配置端口映射与代理转发参数。

```powershell
# 生成 Ed25519 密钥对（一路回车即可，或设置密码短语）
ssh-keygen -t ed25519 -C "your_email@example.com"

# 读取公钥内容并复制到剪贴板
Get-Content "$HOME\.ssh\id_ed25519.pub" | Set-Clipboard
```

完成配置后，运行 `ssh -T git@github.com` 进行握手测试。若终端返回包含你 GitHub 用户名的欢迎信息，说明密钥认证链路已经完全打通，后续无论是拉取私有仓库还是推送代码，都能实现稳定且免密的自动化交互。

## 五、WSL2 与容器化开发环境协同工作流

对于学习后端开发、人工智能框架、Linux 运维或需要运行 Docker 容器的用户而言，Windows 11 搭载的 WSL2（适用于 Linux 的 Windows 子系统第二代）提供了接近原生 Linux 内核的运行环境，同时无需像传统虚拟机那样预先切分固定内存与磁盘空间。在 PowerShell 管理员窗口中只需执行 `wsl --install`，系统便会自动启用所需的虚拟化平台组件并默认安装 Ubuntu 发行版。

为了防止 C 盘空间随着镜像体积增长而迅速耗尽，建议在首次初始化并安装好基础工具后，检查当前发行版的存储位置，必要时通过 `wsl --export` 与 `wsl --import` 将其迁移至空间充裕的非系统盘。在网络与代理协同方面，较新版本的 Windows 11 支持在用户主目录创建 `.wslconfig` 文件并开启 `networkingMode=mirrored`（镜像网络模式）与 `autoProxy=true`。开启镜像网络后，WSL2 子系统将直接共享宿主机的网络接口，不仅可以直接在 WSL2 内部通过 `127.0.0.1` 访问 Windows 宿主机上运行的代理客户端，还能让局域网内的其他设备直接访问 WSL2 内部启动的测试服务，大幅减少了过去桥接模式下的防火墙放行与端口转发烦恼。

```ini
# 保存为 C:\Users\<你的用户名>\.wslconfig
[wsl2]
memory=8GB
processors=4
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

在日常开发习惯上，建议遵循“代码在 WSL2，编辑在 Windows”的协同原则：将前端、Python 或后端项目的源码仓库直接克隆到 WSL2 内部的 `~/workspace` 目录，利用原生 ext4 文件系统实现极速依赖安装与热编译；随后在 WSL2 终端中直接输入 `code .`，Windows 端的 VS Code 会通过 Remote-WSL 插件自动拉起并连接至子系统内的服务端进程。至于容器编排，既可以直接在 Windows 安装 Docker Desktop 并勾选“使用基于 WSL2 的引擎”，也可以在 WSL2 Ubuntu 内部直接安装开源的 Docker Engine 守护进程，两者都能避免笨重的传统 Hyper-V 虚拟机内存常驻占用，让 Windows 11 在保持日常办公娱乐流畅的同时，拥有一套干净、高效且随时可复制的工程化环境。
