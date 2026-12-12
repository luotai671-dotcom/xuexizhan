---
title: "Homebrew 安装与日常包管理指南（仅支持 macOS 与 Linux）"
description: "介绍 macOS Apple Silicon/Intel 与 Linux 下安装 Homebrew 的步骤、PATH 环境变量配置及常用 Formula/Cask 命令。"
columnSlug: "homebrew"
os: "macOS / Linux"
topic: "下载安装"
updatedAt: "2026-12-12"
officialSource: "https://brew.sh/"
faqs:
  - question: "Windows 11 电脑可以直接安装和使用 Homebrew 吗？有什么原生替代品？"
    answer: "不能在原生 Windows CMD 或 PowerShell 中直接运行 Homebrew，因为 Homebrew 的构建生态与路径架构强依赖类 Unix 系统（仅官方支持 **macOS 与 Linux**）。Windows 用户如果希望实现类似“一条命令行装软件”的体验，在原生系统下推荐直接使用微软官方内置的 `winget`（如 `winget install Git.Git`）或社区的 `scoop`；如果确实需要运行依赖 Linuxbrew 的开发链，则应先开启 WSL2 在 Ubuntu 子系统内安装 Linux 版 Homebrew。对于刚从其他系统转来苹果电脑的开发者，熟练使用包管理器安装命令行效率工具能让整套工作台迅速恢复顺手。相比自己在浏览器里一个个找官网下载安装包，用统一包管理器维护开发工具链能节省大量环境搭建时间。"
  - question: "为什么 M1/M2/M3/M4 芯片的 Mac 装完 Homebrew 后，重开终端提示 `brew: command not found`？"
    answer: "这是因为早期 Intel 芯片 Mac 把 Homebrew 装在系统默认 `PATH` 包含的 `/usr/local/bin` 下；而 Apple Silicon（ARM64）芯片 Mac 为了隔离架构冲突，将安装路径变更为了 `/opt/homebrew/bin`。如果您在官方安装脚本跑完后忽略了终端最后打印的那两行 `Next steps` 提示，系统就找不到 `brew` 命令。只需按照提示把 `eval \"$(/opt/homebrew/bin/brew shellenv)\"` 追加写入 `~/.zprofile` 并重启终端即可永久解决。写入配置文件后只需在终端执行一次重载配置命令或重开一个新标签页，输入版本号查询即可立刻验证安装成功。把路径初始化指令写对位置并重载终端配置后，后续安装任何命令行工具或桌面软件都能立刻在任意目录直接调用。配置完毕后输入版本号检查命令即可验证命令行工具是否正常响应。"
  - question: "用 Homebrew 装软件时，`brew install` 和 `brew install --cask` 到底有什么区别？"
    answer: "两者管理的软件类型截然不同：不带 `--cask` 的 `brew install` 用于安装**命令行工具、编译器、数据库和底层库（Formula）**，例如 `git`、`node`、`ripgrep`、`jq`；而加上 `--cask` 参数（macOS 专属，Linux 不支持）则是用于安装带图形界面的**桌面应用程序（Cask）**，例如 `visual-studio-code`、`obsidian`、`localsend`、`clash-verge-rev`，它会帮您自动校验哈希值并把 `.app` 拖进 `/Applications` 文件夹。通过这两套清晰的包分类机制，苹果电脑用户几乎可以把所有常用开源工具和桌面软件纳入统一的版本升级管理。平时需要查找某个软件究竟属于命令行配方还是桌面应用桶时，先用搜索指令看一眼分类标签就能准确下单安装。区分清楚命令行工具配方与图形界面应用桶之后，日常搜索安装软件就不会再敲错参数。"
  - question: "换新 MacBook 时怎么利用 `Brewfile` 一键迁移以前装过的几十款软件？"
    answer: "完全不需要自己手写记录软件清单！在旧 Mac 上打开终端执行 `brew bundle dump --describe --file=~/Brewfile`，Homebrew 会自动扫描当前所有通过它安装的命令行工具、桌面 Cask 软件以及配套 Tap 源并生成一份带有中文/英文注释的声明式清单文件。把这份极小的文本文件拷贝到新电脑并装好 Homebrew 后，运行一条 `brew bundle install` 即可全自动无人值守还原整套开发环境。建议每季度或者在准备升级系统大版本之前顺手重新导出覆盖一次清单文件，存入私有仓库确保环境备份永远最新。养成每次装完重要新工具就顺手导出更新一次清单文件的习惯，哪怕遇到电脑硬件突发故障也能快速重建全部环境。"
  - question: "执行 `brew cleanup` 清理磁盘缓存时，会不会误删我现在正在使用的工具？"
    answer: "完全不会。`brew cleanup` 的工作机制非常克制安全：它只负责扫描并清理那些**已经被新版本取代的旧版历史安装目录**（例如以前升级 Node 留下的老小版本文件夹）以及下载过程中存放在本地缓存目录里的 `.tar.gz` / `.dmg` 压缩安装包，当前激活正在运行的最新版本工具与您的个人配置文件会完整保留，长期未清理的电脑跑一次往往能轻松释放几个 GB 的 SSD 空间。如果您还希望连带清理那些因卸载主软件而变成孤立状态的残留依赖库，只需配合执行一次自动移除孤立依赖命令即可。定期执行清理指令不仅能释放宝贵的固态硬盘空间，还能让系统长期保持轻盈整洁，避免旧版本残留引发命令冲突。"
---

**Homebrew** 是 macOS 与 Linux 平台最受欢迎的开源包管理器（注意：不支持原生 Windows，Windows 用户需在 WSL2 Linux 中使用）。

## 一、安装与 Apple Silicon 路径配置

在 macOS 终端执行官方安装脚本后，**M 系列芯片（arm64）Mac** 的安装路径为 `/opt/homebrew`，因此安装结束时务必按终端提示将 `eval "$(/opt/homebrew/bin/brew shellenv)"` 写入 `~/.zprofile`，否则重新打开终端会提示 `brew: command not found`。

## 二、常用命令速查

- `brew install node`：安装命令行工具（Formula）
- `brew install --cask visual-studio-code`：安装图形界面桌面软件（Cask）
- `brew update && brew upgrade`：更新索引并升级已安装软件包
- `brew cleanup`：清理旧版本缓存释放磁盘空间


## 三、Linux 与 Intel Mac 路径差异及 Brewfile 团队环境迁移

除了 Apple Silicon Mac 安装在 `/opt/homebrew` 之外，**Intel 芯片 Mac** 会把 Homebrew 安装到 `/usr/local`，而 **Linux（Ubuntu / Debian / Fedora）** 则安装在 `/home/linuxbrew/.linuxbrew`。在 Linux 上使用 Homebrew 前，还需先通过系统原生包管理器安装编译依赖（如 Ubuntu 下执行 `sudo apt-get install build-essential procps curl file git`）。

换新电脑或团队新人入职时，不需要一条条手动敲命令重装几十个软件，Homebrew 原生内置了 **`Brewfile`** 声明式备份功能：
1. **在旧电脑导出现有软件清单**：执行 `brew bundle dump --describe --file=~/Brewfile`，系统会在当前目录生成包含所有已安装 Formula、Cask 桌面软件以及 Mac App Store 应用（配合 `mas`）的清单文件。
2. **在新电脑一键恢复环境**：把 `Brewfile` 拷贝到新电脑并装好 Homebrew 后，在同级目录执行 `brew bundle install`，即可无人值守完成整套开发环境重建。

## 四、高级功能：后台服务管理（`brew services`）与镜像源安全选择

很多数据库或本地服务（如 PostgreSQL、Redis、Nginx、Ollama）通过 Homebrew 安装后，无需手动记住复杂的守护进程启动参数，直接使用 `brew services` 即可优雅管理：
- `brew services start redis`：立即启动并注册为 macOS `launchd` 开机自启服务；
- `brew services list`：查看所有已注册服务的运行状态与所属用户；
- `brew services restart postgresql@16`：修改配置后快速重启数据库。

**关于安全与镜像源的建议**：Homebrew 官方索引与 Bottle 二进制包默认托管在 GitHub 与 GHCR，校验机制非常严格。如果本地网络可以配合稳定的代理环境，建议尽量保留官方源以获得最及时的安全更新与完整校验；若在无代理的纯内网服务器环境下需要切换国内镜像，务必只使用知名高校或云厂商提供的官方镜像站，并在升级完重要软件后核对软件签名。

## 五、常见问题解答（FAQ）与故障排查

**问：Windows 11 能不能直接用 `brew` 命令安装软件？**
答：不能在原生 Windows CMD 或 PowerShell 中安装 Homebrew。Homebrew 的构建体系强依赖类 Unix 环境（macOS 或 Linux）。Windows 用户如果希望使用类似的包管理体验，原生环境可以使用微软官方的 `winget` 或社区的 `scoop`；如果确需使用 Homebrew，请先安装 WSL2 Ubuntu 子系统，再在 Ubuntu 终端内部安装 Linuxbrew。

**问：用 `brew install --cask` 安装桌面软件时提示 `/Applications/xxx.app` 已存在怎么办？**
答：说明您之前曾手动下载 DMG 拖拽安装过该软件，Homebrew 默认不会覆盖非它管理的软件目录。若希望后续全部交由 Homebrew 统一升级管理，可先手动把 `/Applications` 里的旧版拖入废纸篓，再执行 `brew install --cask 软件名` 重新安装（用户个人配置通常存储在 `~/Library` 下不会丢失），或使用 `--force` 参数覆盖。

**问：`brew cleanup` 会不会把我正在使用的软件也删掉？**
答：不会。`brew cleanup` 只会清理已经升级完毕后遗留的**旧版本目录**以及下载缓存文件夹里的安装包，正在运行和最新激活的版本会完整保留。长期使用 Mac 半年以上未清理时，执行一次 `brew cleanup --prune=all` 通常能释放数 GB 的磁盘空间。


## 六、Homebrew 核心概念澄清：Formula、Cask 与 Tap 的分工

很多初学者在看教程时，经常搞混为什么有的软件直接写 `brew install git`，有的却必须加上 `--cask`。理解 Homebrew 的三个核心术语，能帮您在日常搜索与排障中准确判断软件包类型：
1. **Formula（配方）**：专门用于管理命令行工具、编译器、数据库和系统底层依赖库（例如 `node`、`python@3.12`、`ripgrep`、`ffmpeg`）。Homebrew 会优先从官方仓库下载已经预编译好的二进制“瓶装包（Bottles）”，实现秒级安装；只有极少数特殊或冷门版本才会在本地触发源码编译。
2. **Cask（酒桶，macOS 专属）**：专门用于安装带图形界面（GUI）的桌面应用程序（例如 `visual-studio-code`、`obsidian`、`bitwarden`、`clash-verge-rev`）。运行 `brew install --cask` 实质上是帮您自动从官方地址下载 `.dmg` 或 `.pkg` 安装包、校验 SHA256 哈希值并自动拖入 `/Applications` 目录，免去了手动打开浏览器一个个寻找官网的繁琐与误点广告的风险。注意 Linux 版的 Homebrew 不支持 Cask 桌面应用安装。
3. **Tap（第三方扩展源）**：当某款极其新锐的开源工具尚未被收进 Homebrew 官方核心仓库时，开发者往往会维护自己的 Tap 仓库，通过 `brew tap 作者名/仓库名` 即可接入安装。在添加第三方 Tap 前，请务必核实其 GitHub 主页是否可信，避免引入来源不明的未校验构建脚本。

## 七、日常多版本切换与安全卸载规范

对于开发者最常用的多版本语言或运行环境（例如需要同时维护需要 Node 18 与 Node 22 的老项目），可以通过 `brew install node@20` 安装指定次版本，再结合终端提示将该版本目录临时加入当前会话 `PATH`；或者直接用 Homebrew 安装专门的版本管理器（如 `fnm`、`pyenv` 或 `uv`）。当彻底不需要某款桌面应用或命令行工具时，使用 `brew uninstall --zap --cask 软件名` 可以连带清理部分应用在本地留下的偏好设置缓存，随后执行一次 `brew autoremove` 清理孤立依赖，让 Mac 或 Linux 开发机长久保持干净整洁。


## 八、Homebrew 安装后常用效率工具组合推荐（macOS / Linux）

成功配置好 Homebrew 后，您可以用一条命令快速武装自己的终端工作台，这些开源 CLI 工具体积小巧且与网络调试、代码检索高度契合：
- **现代命令行替代品**：安装 `ripgrep`（超快文本搜索）、`fd`（快速文件查找）、`bat`（带语法高亮的文本预览）与 `eza`（现代彩色目录列表）；
- **网络与接口调试**：安装 `curl`（Homebrew 最新版带 HTTP/3 支持）、`mtr`（结合路由追踪与丢包统计，非常适合测试机场落地路由质量）以及 `jq`（终端 JSON 解析格式化神器，配合编写 `sing-box` 配置文件极其顺手）；
- **环境变量与多版本隔离**：安装 `fnm` 管理 Node.js 版本、`uv` 管理 Python 虚拟环境，全部通过 `brew install` 一键装好并纳入 `Brewfile` 统一备份。以后重装系统或更换新电脑时，只需十五分钟即可无痛还原整套生产力工具链。


## 九、安全校验与 Homebrew 社区插件生态提醒

日常使用 `brew search` 查找软件时，对于同名的第三方工具，建议优先安装官方核心仓库（`homebrew/core` 与 `homebrew/cask`）收录的条目，这些软件由社区维护者定期审核并经过自动化沙盒构建与签名校验；遇到确实需要接入的第三方 `tap`，务必先在浏览器打开对应的 GitHub 仓库查看 Star 数量、最近提交活跃度与安装脚本逻辑，确认安全可靠后再执行安装，始终把系统权限与软件供应链安全放在首位。

无论您是刚入手第一台 MacBook 的新手，还是长期使用 Ubuntu/Debian 工作站的资深工程师，熟练掌握 `brew search`、`brew install`、`brew services` 与 `Brewfile` 备份体系，都能让日常软件安装、环境迁移与系统整洁度提升一个台阶，彻底告别零散手动下载安装包的混乱时代。

每次配置完新的开发机后，建议立刻运行一次导出命令生成最新软件清单，并把该清单文件存放在个人私有云盘或代码库中，这样无论未来遇到硬件故障还是换机升级，整套工具生态都能在短短十几分钟内精准重建。
定期检查官方更新日志并保持本地 Brewfile 同步即可长期省心。
始终通过官方仓库核对依赖来源与签名状态。
确保开发与学习环境长期可靠。