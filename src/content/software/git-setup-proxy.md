---
title: "Git 安装与全局配置指南：SSH 密钥生成及 HTTP/SSH 代理加速"
description: "介绍 Git 在 Windows/macOS/Linux 的安装方式、Ed25519 SSH 密钥配置以及针对 GitHub 的 HTTP 与 SSH 代理设置。"
columnSlug: "git"
os: "Windows / macOS / Linux"
topic: "新手入门"
updatedAt: "2026-12-12"
officialSource: "https://git-scm.com/doc"
faqs:
  - question: "为什么给 Git 配代理推荐使用 `http.https://github.com.proxy` 而不是全局 `http.proxy`？"
    answer: "如果您同时需要拉取 GitHub 开源仓库以及公司内网 GitLab、国内 Gitee 私有仓库，一旦设置了全局 `git config --global http.proxy`，所有代码拉取流量都会被强行塞进代理端口——不仅公司内网仓库会因为绕道外部代理而直接超时打不开，国内高速仓库也会白白消耗宝贵的机场专线流量。采用精确匹配域名 `http.https://github.com.proxy` 的写法，代理规则仅对 GitHub 生效，其他一切国内及内网仓库全部自动直连，干净且免来回切换。如果日后临时不再需要走代理拉取代码，也只需运行取消对应域名代理配置一行命令即可干净清理，毫无残留负担。这种按域名精确隔离代理的做法，既保证了海外开源仓库的拉取速度，又完全不影响国内公司内网代码库的正常推送。"
  - question: "为什么按上面配好了 Git HTTP 代理，执行 `ssh -T git@github.com` 依然连接超时？"
    answer: "因为 `git config` 中的 `http.https://github.com.proxy` 仅仅对 `https://` 开头的仓库地址生效；当您使用 `git@github.com:user/repo.git` 这种 SSH 协议拉取或推送代码时，实际发起网络连接的是系统底层的 OpenSSH 客户端，它根本不看 `.gitconfig`。解决办法是在 `~/.ssh/config` 中为 `Host github.com` 单独配置 `ProxyCommand`（macOS/Linux 用 `nc -X 5 -x 127.0.0.1:7897 %h %p`，Windows Git Bash 用 `connect -S 127.0.0.1:7897 %h %p`），或直接开启代理客户端的 TUN 模式。配置好端口转发后记得先在终端执行一次连接测试命令，看到官方返回您的用户名欢迎提示即说明通道完全打通。配置完安全外壳代理参数后，日后无论是克隆私有仓库还是向开源社区提交合并请求都能享受同样的稳定加速效果。如果测试握手依然超时，检查本地客户端混合端口是否处于开启监听状态。"
  - question: "生成 Git SSH 密钥时为什么优先推荐 `Ed25519` 而不是传统的 `RSA`？"
    answer: "相比早期动辄需要 4096 位长度才算安全的传统 RSA 算法，现代椭圆曲线算法 **Ed25519** 不仅密钥长度极其短小紧凑（公钥只有短短一行，生成与每次握手校验速度快出数倍），在抗侧信道攻击与现代密码学安全强度上也更胜一筹，且已被 GitHub、GitLab 及所有主流 Linux 服务器原生支持。只需执行 `ssh-keygen -t ed25519 -C \"邮箱\"` 即可一键生成；若极少数老旧企业系统不支持，再回退到 4096 位 RSA。同时切记保护好生成的私钥文件不要上传到任何云盘或分享他人，并在类 Unix 系统上将私钥文件权限收紧至仅本人可读。选择现代椭圆曲线密钥不仅安全性远超早期传统长密钥，极短的公钥文本在网页端复制粘贴与校验时也更加清爽便捷。"
  - question: "公司防火墙封禁了 SSH 默认的 22 端口，用 `git@github.com` 怎么绕过限制？"
    answer: "GitHub 官方专门提供了一条走标准 HTTPS 加密常见端口 **443** 的备用 SSH 接入域名 `ssh.github.com`。由于几乎所有公司办公网与校园网都必须放行 443 端口供正常网页浏览使用，您只需在 `~/.ssh/config` 的 `Host github.com` 块中补充两行：`HostName ssh.github.com` 与 `Port 443`，配合本地代理或直连，就能顺畅穿过封锁 22 端口的严格防火墙完成代码推送。如果您所在的公司办公网既限制外网又屏蔽常用端口，把本地代理与四四三备用端口结合起来往往能一次性解决认证。把端口调整为四四三加密端口后，即便身处管控极其严格的校园网或公司办公网络也能顺畅完成代码版本同步。同时建议结合本地代理端口使用四四三加密通道即可稳定推送代码。"
  - question: "在同一台工作电脑上怎么自动隔离公司邮箱与个人 GitHub 账号的提交记录？"
    answer: "千万不要每次切换项目都手动敲 `git config user.email`，总有一天会把私人邮箱提交进公司仓库。最优雅的工程方案是利用 Git 内置的 `includeIf` 条件加载机制：在全局 `~/.gitconfig` 中配置 `[includeIf \"gitdir:~/work/\"] path = ~/.gitconfig-work`，只要进入工作目录树下的任何仓库，Git 就会自动覆盖加载工作配置里的姓名、公司邮箱与专属工作签名密钥；离开该目录则自动切回个人默认身份。此外建议把常用的全局忽略文件配置一并写入主配置，彻底告别不同电脑产生多余系统隐藏垃圾文件污染代码提交。借助条件配置自动切换工作与个人提交身份，能彻底杜绝把公司内部邮箱意外留在公开开源项目提交历史中的尴尬。"
---

**Git** 是软件开发中最核心的分布式版本控制工具（支持 Windows、macOS 与 Linux）。

## 一、基础身份与 SSH 密钥配置

安装 Git 后首先设置全局提交信息与现代 `Ed25519` 密钥：
```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
ssh-keygen -t ed25519 -C "you@example.com"
```
将生成的 `~/.ssh/id_ed25519.pub` 公钥内容粘贴到 GitHub `Settings -> SSH and GPG keys` 中即可免密推送代码。

## 二、针对 GitHub 的代理加速配置

如果未开启客户端 TUN 模式，可单独为 `github.com` 配置 HTTP 代理而不影响国内仓库：
```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7897
```
需要取消时执行 `git config --global --unset http.https://github.com.proxy` 即可。


## 三、全平台（Windows / macOS / Linux）安装与基础规范设置

- **Windows**：前往 Git 官网下载 `64-bit Git for Windows Setup`，安装过程中建议将默认分支名设为 `main`，编辑器根据习惯选 VS Code 或 Nano，换行符保持默认的 `Checkout Windows-style, commit Unix-style line endings`（跨平台团队协作尤其推荐统一在仓库内使用 `.gitattributes` 约束 LF）。
- **macOS**：在终端执行 `git --version` 即可触发苹果官方 Command Line Tools 安装，或通过 Homebrew 执行 `brew install git` 获取更新的社区版本。
- **Linux**：Ubuntu/Debian 执行 `sudo apt update && sudo apt install git -y`，Arch Linux 执行 `sudo pacman -S git`。

完成安装后，推荐补充几项提升日常效率的全局配置：
```bash
git config --global init.defaultBranch main
git config --global pull.rebase true
git config --global credential.helper store  # Linux 谨慎使用；Windows 推荐 manager，macOS 推荐 osxkeychain
```

## 四、SSH 协议走代理（解决 `ssh -T git@github.com` 超时）

前面配置的 `http.https://github.com.proxy` 只对 `https://` 开头的仓库地址有效；如果您习惯使用 `git@github.com:user/repo.git` 这种 SSH 克隆方式，在未开启桌面客户端 TUN 模式的情况下，需要单独为 SSH 配置代理隧道：
- **macOS / Linux**：编辑 `~/.ssh/config` 文件，写入：
```sshconfig
Host github.com
  HostName ssh.github.com
  Port 443
  User git
  IdentityFile ~/.ssh/id_ed25519
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```
- **Windows（Git Bash 自带 `connect.exe`）**：在 `C:\Users\你的用户名\.ssh\config` 中将最后一行替换为：
```sshconfig
  ProxyCommand connect -S 127.0.0.1:7897 %h %p
```
同时注意这里使用了 `ssh.github.com` 的 **443 端口**（HTTPS 常用端口），即使遇到屏蔽传统 22 端口的校园网或企业防火墙也能顺利握手，随后执行 `ssh -T git@github.com` 看到 `You've successfully authenticated` 即代表配置成功。

## 五、常见问题解答（FAQ）与安全建议

**问：我已经给 `github.com` 配好了代理，为什么执行 `git clone` 国内公司内网 GitLab 或 Gitee 仓库时反而报错？**
答：正因为使用了按域名精确匹配的 `http.https://github.com.proxy` 写法（而不是全局 `http.proxy`），您的代理规则**只会作用于 GitHub**，国内仓库流量会自动保持直连。如果您之前误配过全局 `http.proxy`，请执行 `git config --global --unset http.proxy` 和 `git config --global --unset https.proxy` 将其清除，只保留按域名定向的规则即可。

**问：如何在同一台电脑上区分工作账号（公司邮箱）和个人 GitHub 账号的提交身份？**
答：无需每次手动切换 `git config`。利用 Git 的 `includeIf` 条件配置功能，在 `~/.gitconfig` 中指定：当仓库位于 `~/work/` 目录下时自动加载 `~/.gitconfig-work` 中的公司姓名与邮箱，位于 `~/personal/` 目录时使用个人邮箱，彻底杜绝把公司代码用个人邮箱提交或反之的尴尬失误。


## 六、日常开发实战：高效安全的工作流与大型仓库加速技巧

配置好 Git 身份、Ed25519 密钥与按需代理后，掌握以下几项工程级实战习惯能让日常多人协作和拉取大型开源项目更加顺畅：
1. **善用全局 `.gitignore` 屏蔽系统垃圾文件**：在 macOS 上经常会无意间产生 `.DS_Store`，在 Windows 上会产生 `Thumbs.db`，以及各编辑器自带的 `.vscode/` 或 `.idea/` 目录。与其在每个新仓库里重复写一遍，不如新建一个 `~/.gitignore_global` 文件写入这些系统级临时文件规则，再执行 `git config --global core.excludesfile ~/.gitignore_global`，彻底保持每次 `git status` 清爽干净。
2. **用 `git switch` 与 `git restore` 替代令人困惑的 `git checkout`**：现代 Git（2.23+）已经将原本职责过载的 `checkout` 拆分成了语义更清晰的命令：切换或新建分支用 `git switch -c feat/new-ui`，丢弃工作区误改的某个文件用 `git restore filename`，新手再也不容易因为敲错参数而意外覆写分支历史。
3. **对超大开源仓库启用部分克隆（Partial Clone）与稀疏检出（Sparse Checkout）**：如果只是想查阅某个几十 GB 历史提交的知名开源框架（如 Chromium、LLVM 或大型内核源码）的某几个目录，不需要把全量历史文件下载到本地。执行 `git clone --filter=blob:none --sparse <repo_url>` 后再配合 `git sparse-checkout set docs/`，可以只下载目录树和您关心的那个子目录，几秒内完成检出，大幅节省本地磁盘空间与代理流量。

## 七、版本升级、凭证安全与备份建议

- **定期更新 Git 客户端修复安全漏洞**：Git 官方每隔几个月会发布针对子模块解析或凭证处理的安全更新。Windows 用户可通过 `winget upgrade Git.Git` 一键升级；macOS 用户通过 `brew upgrade git` 更新；Linux 用户通过系统包管理器保持同步。
- **保护私钥绝不上传与合理设置权限**：生成的 `~/.ssh/id_ed25519`（无 `.pub` 后缀的私钥文件）等同于您的数字签名印章，绝对不要复制到云盘、发给他人或误提交进代码库！在 macOS 和 Linux 上务必确保私钥文件权限为 `chmod 600 ~/.ssh/id_ed25519`，否则 OpenSSH 客户端会出于安全保护直接拒绝加载该密钥。


## 八、Git 常用高频实战命令与多平台交互工作流精要

很多开发者只记住了 `add`、`commit` 和 `push` 三个命令，遇到分支切换、临时保存现场或代码回溯时就容易手足无措。掌握下面这五个高频实战动作，足以覆盖日常九成以上的版本控制场景：
1. **临时切换分支前的现场保存（`git stash`）**：正在 `feat/login` 分支改到一半不想随便提交一个半成品 Commit，突然需要切回 `main` 修一个紧急问题。运行 `git stash push -m "login-wip"` 即可把未提交的改动干净收进暂存栈；修完问题切回来后再运行 `git stash pop`，改动立刻原样恢复。
2. **精确查看改动历史与代码归属（`git log` / `git diff`）**：使用 `git log --oneline --graph -n 15` 可以用极其紧凑的单行树状图查看最近十五次提交结构；在提交前养成先运行 `git diff --staged` 检查已暂存代码修改的习惯，能有效防止把调试用的 `console.log`、临时测试密钥或无关大文件误提交进历史。
3. **安全撤销工作区与提交而不破坏协作历史**：如果本地代码还没 `push` 到远程仓库，发现某次提交漏了一个文件，使用 `git commit --amend --no-edit` 即可把补加的文件悄悄并入上一次提交；如果错误提交已经推送到多人共用的 `main` 分支，千万不要用 `reset --hard` 强推改写公共历史，而应该使用 `git revert <commit_hash>` 生成一条全新的“反向抵消提交”，既修正了错误，又保证所有同事本地仓库平滑同步不冲突。
4. **验证多平台编码与终端中文提示**：在 Windows 下推荐使用 Git 自带的 Git Bash 或现代 Windows Terminal 运行所有 Git 命令，配合正确的 UTF-8 编码配置，可获得与 macOS 和 Linux 完全一致的命令行体验。


## 八、跨平台 Git 图形界面客户端搭配建议

除了纯命令行操作外，不少开发者更习惯用图形界面直观对比大段代码差异（Diff）或解决复杂的多行合并冲突。在 Windows、macOS 与 Linux 上，VS Code 内置的源代码管理面板、GitKraken、Fork 或开源的 Lazygit（终端 TUI 工具）都能完美复用您配置好的全局 `.gitconfig`、SSH 密钥与 `http.https://github.com.proxy` 代理设置，无需在图形软件里重复填写一遍网络参数，真正做到命令行与可视化工具无缝衔接、高效协作。

最后提醒一点：每次更换电脑或重装系统前，记得顺手把个人用户目录下的 `~/.gitconfig`、`~/.gitignore_global` 与 `~/.ssh/config`（注意**不要**把私钥放在明文网盘里，新电脑建议重新生成一对专属的 `Ed25519` 密钥并登记到 GitHub）整理备份，十分钟即可在新机器上恢复熟悉顺手的研发工作环境。

在实际团队项目中，建议所有成员在配置好基础代理后统一开启 `pull.rebase true` 与明确的提交身份校验，既能保证远程分支历史树线清晰易读，又能在跨国访问 GitHub 代码库时获得稳定的拉取与推送速率，显著提升日常研发协作的流畅度。

同时不要忘记定期检查个人 SSH 公私钥备份安全，并在更换新工作站时第一时间生成全新的独立密钥对进行绑定，从源头保障代码仓库访问安全。
确保远程协作安全有序。
养成提交前预览改动与定期轮换令牌的良好习惯。