# 机场学习站 · 全平台软件教程导航与专题分类架构规划（第一阶段）

- **正式域名**：`https://jichangxxz.homes`
- **顶部直达入口**：`/software/`（顶部导航「软件教程」直接进入，无多余中转页）
- **覆盖范围**：六大操作系统（Windows 7类 + macOS 7类 + Linux 9类 + iOS 7类 + Android 8类 + iPadOS 7类 = **45 个系统分类页**）+ 九大独立软件专栏（共 **56 个软件专属分类页**）

---

## 一、六大操作系统独立专题与分类架构

### 1. Windows（`/software/windows/` · 共 7 大分类，已全面发布 29 篇）

| 分类名称 | 独立分类 URL | 状态 | 核心文章数 |
| --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/windows/troubleshooting/` | 已发布 | 3 篇专题 + 6 篇关联 |
| 软件安装与卸载 | `/software/windows/install-uninstall/` | 已发布 | 3 篇专题 + 5 篇关联 |
| 网络与代理配置 | `/software/windows/network-proxy/` | 已发布 | 3 篇专题 + 7 篇关联 |
| 系统优化 | `/software/windows/system-optimization/` | 已发布 | 3 篇专题 + 3 篇关联 |
| 驱动与兼容性 | `/software/windows/drivers-compatibility/` | 已发布 | 3 篇专题 + 3 篇关联 |
| 安全与隐私 | `/software/windows/security-privacy/` | 已发布 | 3 篇专题 + 4 篇关联 |
| 软件使用教程 | `/software/windows/software-tutorials/` | 已发布 | 3 篇专题 + 7 篇关联 |

### 2. macOS（`/software/macos/` · 共 7 大分类）

| 分类名称 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/macos/troubleshooting/` | macOS 提示“应用已损坏无法打开”或来自未识别开发者的安全排查与 xattr 处理 | 故障排查 | `/software/article/macos-app-damaged-gatekeeper-fix/` |
| 常见问题与故障排查 | `/software/macos/troubleshooting/` | Mac 合盖休眠唤醒后 Wi-Fi 假连接与代理客户端断流标准排查步骤 | 故障排查 | `/software/article/macos-sleep-wifi-proxy-drop-fix/` |
| 常见问题与故障排查 | `/software/macos/troubleshooting/` | macOS 聚焦搜索索引异常与 mds_stores 后台高占用冷静排查指南 | 故障排查 | `/software/article/macos-spotlight-mds-high-cpu-fix/` |
| 软件安装与卸载 | `/software/macos/install-uninstall/` | macOS 新手安装软件规范：DMG、PKG 与 Apple Silicon 通用二进制区分指南 | 安装教程 | `/software/article/macos-dmg-pkg-clean-install/` |
| 软件安装与卸载 | `/software/macos/install-uninstall/` | Mac 软件如何彻底卸载？清理 Application Support、LaunchAgents 与偏好设置残留 | 卸载清理 | `/software/article/macos-clean-uninstall-library-files/` |
| 软件安装与卸载 | `/software/macos/install-uninstall/` | M 系列芯片 Mac 安装 x86 应用：Rosetta 2 工作机制与原生 Arm64 识别方法 | 安装配置 | `/software/article/macos-rosetta2-arm64-compatibility/` |
| 权限设置与安全 | `/software/macos/permissions-security/` | macOS 隐私与安全性设置：完全磁盘访问、辅助功能与局域网权限授权边界 | 权限设置 | `/software/article/macos-privacy-full-disk-access-guide/` |
| 权限设置与安全 | `/software/macos/permissions-security/` | Mac 安装代理 TUN 与防火墙时的“系统扩展已阻止”授权及重置流程 | 安全配置 | `/software/article/macos-network-extension-system-extension/` |
| 权限设置与安全 | `/software/macos/permissions-security/` | macOS 开启 FileVault 全盘加密与恢复密钥备份至 Bitwarden 安全指南 | 安全加固 | `/software/article/macos-filevault-keychain-backup/` |
| Homebrew软件管理 | `/software/macos/homebrew/` | Apple Silicon Mac 安装 Homebrew 后 brew command not found 环境变量修复 | 安装配置 | `/software/article/macos-homebrew-apple-silicon-path/` |
| Homebrew软件管理 | `/software/macos/homebrew/` | 用 Homebrew 统一管理 Mac 命令行工具（Formula）与桌面软件（Cask）实战 | 软件管理 | `/software/article/macos-homebrew-cask-formula-workflow/` |
| Homebrew软件管理 | `/software/macos/homebrew/` | Homebrew 日常维护：brew doctor 诊断、依赖树清理与旧版本空间释放 | 系统维护 | `/software/article/macos-homebrew-cleanup-doctor-guide/` |
| 终端工具 | `/software/macos/terminal-tools/` | macOS 终端高效配置：Zsh 环境文件加载顺序（.zshrc/.zprofile）与补全设置 | 使用教程 | `/software/article/macos-zsh-iterm2-starter-setup/` |
| 终端工具 | `/software/macos/terminal-tools/` | macOS 钥匙串托管 SSH 密钥：免重复输入密码连接 GitHub 与 Linux 服务器 | 安全配置 | `/software/article/macos-ssh-keychain-agent-setup/` |
| 终端工具 | `/software/macos/terminal-tools/` | Mac 新机开发环境初始化：Xcode Command Line Tools 与多版本工具链管理 | 环境搭建 | `/software/article/macos-xcode-clt-git-python-init/` |
| 网络与代理配置 | `/software/macos/network-proxy/` | macOS 系统代理与增强模式（TUN）原理解析：为什么终端默认不走系统代理 | 网络配置 | `/software/article/macos-system-proxy-vs-enhanced-mode/` |
| 网络与代理配置 | `/software/macos/network-proxy/` | macOS 域名解析异常与网络位置切换：dscacheutil 与 mDNSResponder 刷新实操 | 网络排障 | `/software/article/macos-dscacheutil-dns-flush-guide/` |
| 网络与代理配置 | `/software/macos/network-proxy/` | 在 Mac 终端配置 proxy_on / proxy_off 快捷函数加速 brew、git 与 curl 请求 | 网络配置 | `/software/article/macos-terminal-proxy-alias-zshrc/` |
| 系统维护与优化 | `/software/macos/system-maintenance/` | macOS“系统数据”暴涨占满硬盘？排查 Time Machine 快照、Xcode 与 Docker 缓存 | 空间优化 | `/software/article/macos-system-data-storage-cleanup/` |
| 系统维护与优化 | `/software/macos/system-maintenance/` | macOS 登录项与后台扩展精简：安全控制开机自启而不误删必要服务 | 系统调优 | `/software/article/macos-login-items-launchagents-audit/` |
| 系统维护与优化 | `/software/macos/system-maintenance/` | Mac 换机与系统升级前的数据安全策略：时间机器备份与本地知识库校验 | 系统维护 | `/software/article/macos-timemachine-migration-strategy/` |

### 3. Linux（`/software/linux/` · 共 9 大分类）

| 分类名称 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/linux/troubleshooting/` | Linux 服务器提示 No space left on device：空间占满与 Inode 耗尽排查流程 | 故障排查 | `/software/article/linux-disk-full-inode-cleanup/` |
| 常见问题与故障排查 | `/software/linux/troubleshooting/` | Linux 端口被占用与进程死锁定位：ss、lsof 与 fuser 标准排查手册 | 故障排查 | `/software/article/linux-port-conflict-ss-lsof-fix/` |
| 常见问题与故障排查 | `/software/linux/troubleshooting/` | Ubuntu/Debian apt update 提示 GPG 密钥失效或软件源连接超时解决方法 | 故障排查 | `/software/article/linux-apt-gpg-key-expired-fix/` |
| 软件包管理 | `/software/linux/package-management/` | Ubuntu 与 Debian apt 软件包管理实战：更新、依赖修复与旧内核安全清理 | 软件管理 | `/software/article/linux-ubuntu-debian-apt-guide/` |
| 软件包管理 | `/software/linux/package-management/` | Arch Linux pacman 核心命令与滚挂预防：镜像源排序、孤立包清理与缓存维护 | 软件管理 | `/software/article/linux-arch-pacman-paru-guide/` |
| 软件包管理 | `/software/linux/package-management/` | Linux 桌面跨发行版格式对比：DEB/RPM、Flatpak、AppImage 与 Snap 怎么选 | 软件选型 | `/software/article/linux-snap-flatpak-appimage-compare/` |
| Linux常用命令 | `/software/linux/common-commands/` | Linux 文本处理与日志检索实战：grep、tail、awk 与 journalctl 高效组合 | 命令教程 | `/software/article/linux-grep-awk-sed-log-analysis/` |
| Linux常用命令 | `/software/linux/common-commands/` | Linux 增量备份与远程文件传输：rsync 断点续传与 tar 排除规则实操 | 命令教程 | `/software/article/linux-rsync-scp-tar-backup/` |
| Linux常用命令 | `/software/linux/common-commands/` | 快速看懂 Linux 系统负载：top/htop、free、df 与 iostat 性能指标解读 | 运维基础 | `/software/article/linux-htop-iostat-resource-check/` |
| Docker容器管理 | `/software/linux/docker/` | Ubuntu/Debian 官方仓库安装 Docker Engine 与 Compose 插件标准化步骤 | 安装部署 | `/software/article/linux-docker-engine-compose-install/` |
| Docker容器管理 | `/software/linux/docker/` | 防止 Docker 容器日志撑爆系统盘：daemon.json 日志大小限制与镜像清理 | 系统优化 | `/software/article/linux-docker-log-rotation-storage/` |
| Docker容器管理 | `/software/linux/docker/` | Linux Docker 容器无法解析域名与宿主机代理互通配置解析 | 网络配置 | `/software/article/linux-docker-bridge-dns-network/` |
| 网络与代理配置 | `/software/linux/network-proxy/` | Linux 终端与 apt/dockerd 守护进程如何正确配置 HTTP/SOCKS5 代理 | 网络配置 | `/software/article/linux-cli-env-apt-curl-proxy/` |
| 网络与代理配置 | `/software/linux/network-proxy/` | Ubuntu systemd-resolved 占用 53 端口冲突排查与自定义 DNS 配置指南 | 网络排障 | `/software/article/linux-systemd-resolved-dns-config/` |
| 网络与代理配置 | `/software/linux/network-proxy/` | Linux 桌面与软路由透明代理基础：TUN 虚拟网卡与 nftables 转发概念 | 网络技术 | `/software/article/linux-tun-nftables-routing-basics/` |
| systemd服务管理 | `/software/linux/systemd/` | 从零编写可靠的 systemd 服务单元：sing-box 与自定义守护进程配置规范 | 服务管理 | `/software/article/linux-systemd-service-unit-guide/` |
| systemd服务管理 | `/software/linux/systemd/` | systemd 日志系统 journalctl 实战：按服务、时间段筛选错误与限制日志体积 | 故障排查 | `/software/article/linux-journalctl-log-filtering/` |
| systemd服务管理 | `/software/linux/systemd/` | Linux 定时任务选型：systemd timer 与传统 crontab 的适用场景与排障对比 | 运维教程 | `/software/article/linux-systemd-timer-vs-cron/` |
| 驱动与兼容性 | `/software/linux/drivers-compatibility/` | Linux 安装后找不到 Wi-Fi 无线网卡？lspci 硬件识别与 linux-firmware 补全 | 驱动排障 | `/software/article/linux-wifi-nic-firmware-check/` |
| 驱动与兼容性 | `/software/linux/drivers-compatibility/` | Ubuntu/Arch 桌面端 NVIDIA 显卡驱动选择与 Wayland/X11 兼容性说明 | 驱动配置 | `/software/article/linux-nvidia-driver-wayland-check/` |
| 驱动与兼容性 | `/software/linux/drivers-compatibility/` | Linux 升级内核后虚拟网卡或外设驱动失效：DKMS 与 linux-headers 排查 | 兼容性 | `/software/article/linux-kernel-headers-dkms-fix/` |
| 安全与权限管理 | `/software/linux/security-permissions/` | Linux 服务器安全基线：禁用 root 密码登录、仅允许 SSH 密钥与 Fail2ban 防护 | 安全加固 | `/software/article/linux-ssh-hardening-key-only/` |
| 安全与权限管理 | `/software/linux/security-permissions/` | Linux UFW 防火墙极简实战：只放行必要端口并防止 Docker 绕过规则 | 安全配置 | `/software/article/linux-ufw-firewall-rules-guide/` |
| 安全与权限管理 | `/software/linux/security-permissions/` | 彻底搞懂 Linux 文件权限（755/644）、属主变更与 visudo 最小权限分配 | 权限管理 | `/software/article/linux-chmod-chown-sudoers-guide/` |
| 服务器运维教程 | `/software/linux/server-ops/` | Linux 服务器开启 TCP BBR 拥塞控制与常用内核网络参数校验方法 | 运维优化 | `/software/article/linux-tcp-bbr-sysctl-tuning/` |
| 服务器运维教程 | `/software/linux/server-ops/` | 小内存 Linux 云服务器配置 Swap 交换文件与 ZRAM 防止 OOM 杀进程 | 运维教程 | `/software/article/linux-swapfile-zram-memory-setup/` |
| 服务器运维教程 | `/software/linux/server-ops/` | Linux 个人服务器月度运维巡检清单：安全补丁、证书续期与端口审计 | 运维规范 | `/software/article/linux-server-routine-audit-checklist/` |

### 4. iOS（`/software/ios/` · 共 7 大分类）

| 分类名称 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/ios/troubleshooting/` | iPhone 开启代理软件显示已连接却打不开网页？iOS 网络扩展与时间同步排查 | 故障排查 | `/software/article/ios-proxy-connected-no-internet/` |
| 常见问题与故障排查 | `/software/ios/troubleshooting/` | iOS 代理客户端导入机场订阅提示超时或解析失败的常见原因与处理 | 故障排查 | `/software/article/ios-subscription-download-timeout/` |
| 常见问题与故障排查 | `/software/ios/troubleshooting/` | App Store 下载软件频繁提示“需要验证”或无法连接商店的正常排查指南 | 故障排查 | `/software/article/ios-appstore-verification-billing-fix/` |
| 软件安装与卸载 | `/software/ios/install-uninstall/` | iOS 安装合规效率与网络工具原则：坚决不用共享 iCloud 账号 | 安装安全 | `/software/article/ios-appstore-official-install-safety/` |
| 软件安装与卸载 | `/software/ios/install-uninstall/` | iPhone“卸载应用（保留文稿）”与“删除应用”区别及 iOS 存储空间释放 | 系统管理 | `/software/article/ios-offload-vs-delete-app/` |
| 软件安装与卸载 | `/software/ios/install-uninstall/` | 苹果 TestFlight 官方内测渠道使用规范与名额过期注意事项 | 安装教程 | `/software/article/ios-testflight-official-beta-guide/` |
| 代理客户端配置 | `/software/ios/proxy-client/` | 2026 iOS 代理客户端怎么选？Shadowrocket 与 sing-box 官方版对比解析 | 客户端选型 | `/software/article/ios-proxy-client-selection-vless/` |
| 代理客户端配置 | `/software/ios/proxy-client/` | iPhone 代理客户端导入机场订阅、开启连通性测试与自动规则分流教程 | 配置教程 | `/software/article/ios-shadowrocket-subscription-rules/` |
| 代理客户端配置 | `/software/ios/proxy-client/` | 利用 iOS 快捷指令实现连接特定 Wi-Fi 自动切换代理或直连状态 | 进阶用法 | `/software/article/ios-shortcuts-proxy-automation/` |
| 网络与DNS设置 | `/software/ios/network-dns/` | 开启 iCloud 专用代理（Private Relay）与本地代理客户端冲突吗？ | 网络原理 | `/software/article/ios-private-relay-vs-proxy-conflict/` |
| 网络与DNS设置 | `/software/ios/network-dns/` | iPhone 无线局域网自定义 DNS 与运营商 5G 切换断流优化建议 | 网络配置 | `/software/article/ios-wifi-manual-dns-doh-setup/` |
| 网络与DNS设置 | `/software/ios/network-dns/` | iOS 使用 LocalSend 或 NAS 时提示找不到设备：开启“本地网络”权限指南 | 网络排障 | `/software/article/ios-localsend-local-network-permission/` |
| 隐私与安全 | `/software/ios/privacy-security/` | 保护核心数字身份：Apple ID 双重认证、防锁机原则与恢复联系人设置 | 安全加固 | `/software/article/ios-apple-id-2fa-recovery-key/` |
| 隐私与安全 | `/software/ios/privacy-security/` | 在 iPhone 上用 Bitwarden 替代原生密码填充与同步跨平台通行密钥（Passkey） | 隐私配置 | `/software/article/ios-bitwarden-autofill-passkey/` |
| 隐私与安全 | `/software/ios/privacy-security/` | iOS 隐私设置巡检：关闭跨应用跟踪、精简精确位置与相册部分访问权限 | 隐私保护 | `/software/article/ios-app-tracking-location-audit/` |
| 设备管理 | `/software/ios/device-management/` | 检查 iPhone“VPN 与设备管理”列表：如何识别并删除可疑企业证书描述文件 | 设备安全 | `/software/article/ios-vpn-profile-management-audit/` |
| 设备管理 | `/software/ios/device-management/` | iPhone 续航优化与后台 App 刷新设置：哪些效率工具需要保留后台同步 | 设备优化 | `/software/article/ios-battery-background-refresh-tuning/` |
| 设备管理 | `/software/ios/device-management/` | iOS 与 Mac/Windows 之间通过 iCloud、Git 或 WebDAV 同步 Obsidian 笔记方案 | 多端协同 | `/software/article/ios-icloud-drive-obsidian-sync/` |
| 软件使用教程 | `/software/ios/software-tutorials/` | iPhone 用 LocalSend 原画质无线传照片给 Windows/Mac 电脑完整教程 | 使用教程 | `/software/article/ios-localsend-photo-video-transfer/` |
| 软件使用教程 | `/software/ios/software-tutorials/` | iPhone 移动端 Obsidian 随手记配置：工具栏定制与离线仓库管理 | 使用教程 | `/software/article/ios-obsidian-mobile-quick-capture/` |
| 软件使用教程 | `/software/ios/software-tutorials/` | iPhone 安装与使用 ChatGPT、Claude 官方 iOS 客户端的合规网络与账号要点 | 使用教程 | `/software/article/ios-ai-official-apps-login-guide/` |

### 5. Android（`/software/android/` · 共 8 大分类）

| 分类名称 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/android/troubleshooting/` | 安卓手机锁屏几分钟代理就自动断连？各品牌后台保活与电池白名单设置 | 故障排查 | `/software/article/android-lockscreen-proxy-killed-fix/` |
| 常见问题与故障排查 | `/software/android/troubleshooting/` | Android 安装开源代理客户端提示“签名冲突”或“解析包错误”原因排查 | 故障排查 | `/software/article/android-apk-signature-conflict-fix/` |
| 常见问题与故障排查 | `/software/android/troubleshooting/` | 安卓开启个人热点时如何让连接热点的设备也走代理或排查断网 | 网络排障 | `/software/article/android-hotspot-proxy-sharing-issue/` |
| 软件安装与卸载 | `/software/android/install-uninstall/` | 拒绝安卓盗版软件：从 GitHub 与 F-Droid 获取 APK 并核对 arm64-v8a 架构 | 安装安全 | `/software/article/android-github-fdroid-apk-verify/` |
| 软件安装与卸载 | `/software/android/install-uninstall/` | Google Play 与本地侧载安装包的版本签名差异及覆盖更新注意事项 | 安装教程 | `/software/article/android-play-store-vs-sideload/` |
| 软件安装与卸载 | `/software/android/install-uninstall/` | Android 彻底卸载大型应用并清理遗留下载目录与无效分身数据指南 | 卸载清理 | `/software/article/android-clean-uninstall-obb-data/` |
| 代理客户端配置 | `/software/android/proxy-client/` | Android 开源代理客户端对比：sing-box、v2rayNG 与 Clash Meta 内核特点 | 客户端选型 | `/software/article/android-v2rayng-singbox-comparison/` |
| 代理客户端配置 | `/software/android/proxy-client/` | 安卓代理“分应用代理（白名单/黑名单）”实战：银行软件直连与 AI 走代理 | 配置教程 | `/software/article/android-per-app-proxy-split-tunnel/` |
| 代理客户端配置 | `/software/android/proxy-client/` | Android 客户端导入 VLESS 机场订阅、设置真连接测速与绕过局域网配置 | 配置教程 | `/software/article/android-vless-reality-subscription-import/` |
| 网络与DNS设置 | `/software/android/network-dns/` | Android 系统设置里的“私人 DNS”开着会导致代理分流失效吗？ | 网络原理 | `/software/article/android-private-dns-vs-proxy-clash/` |
| 网络与DNS设置 | `/software/android/network-dns/` | 安卓移动数据 IPv6 环境下代理规则不生效或部分 App 加载慢的排查方法 | 网络排障 | `/software/article/android-ipv6-leak-and-dual-stack/` |
| 网络与DNS设置 | `/software/android/network-dns/` | Android 连接家庭旁路由或自定义局域网网关时的静态 IP 与 DNS 配置 | 网络配置 | `/software/article/android-wifi-static-ip-dns-setup/` |
| 权限与后台管理 | `/software/android/permissions-background/` | 如何配置 Android“始终开启的 VPN”与无限制电池优化确保全天稳定在线 | 权限设置 | `/software/article/android-always-on-vpn-keepalive/` |
| 权限与后台管理 | `/software/android/permissions-background/` | 常见国产安卓系统（小米/OPPO/vivo/华为）关闭省电拦截与任务锁定位置汇总 | 后台管理 | `/software/article/android-oem-autostart-lock-app/` |
| 权限与后台管理 | `/software/android/permissions-background/` | 安卓密码管理器自动填充与无障碍权限的安全边界：只授予可信开源软件 | 权限安全 | `/software/article/android-accessibility-permission-safety/` |
| 系统优化 | `/software/android/system-optimization/` | 不刷机也能清爽用安卓：安全关闭各品牌系统内置广告推荐与内容推送 | 系统优化 | `/software/article/android-disable-system-ads-safely/` |
| 系统优化 | `/software/android/system-optimization/` | 使用电脑 ADB 工具安全停用非核心预装应用（pm disable-user）而不影响系统更新 | 系统调优 | `/software/article/android-adb-pm-disable-bloatware/` |
| 系统优化 | `/software/android/system-optimization/` | Android 手机存储空间告急：安全清理聊天缓存与相册缩略图索引而不误删文件 | 空间优化 | `/software/article/android-storage-cache-wechat-cleanup/` |
| 安全与隐私 | `/software/android/privacy-security/` | Android 端启用 Bitwarden 生物识别解锁与系统级自动填充服务设置教程 | 安全配置 | `/software/article/android-bitwarden-autofill-biometric/` |
| 安全与隐私 | `/software/android/privacy-security/` | 防止敏感订阅链接与密码被后台偷窥：管理安卓剪贴板通知与照片位置权限 | 隐私保护 | `/software/article/android-clipboard-photo-exif-privacy/` |
| 安全与隐私 | `/software/android/privacy-security/` | 开启开发者选项与 USB 调试后的安全收尾：公共充电桩防数据劫持提醒 | 安全加固 | `/software/article/android-usb-debugging-risk-checklist/` |
| 软件使用教程 | `/software/android/software-tutorials/` | 安卓手机用 LocalSend 向 Windows/Mac 批量传输大文件的完整操作步骤 | 使用教程 | `/software/article/android-localsend-fast-transfer-guide/` |
| 软件使用教程 | `/software/android/software-tutorials/` | Android 端 Obsidian 笔记库同步方案对比：官方 Sync、WebDAV 与 Git 工具 | 使用教程 | `/software/article/android-obsidian-git-foldersync/` |
| 软件使用教程 | `/software/android/software-tutorials/` | 在安卓手机使用 Termux 运行基础 Git 与 SSH 维护工具入门指南 | 进阶教程 | `/software/article/android-termux-git-ssh-basics/` |

### 6. iPadOS（`/software/ipados/` · 共 7 大分类）

| 分类名称 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/ipados/troubleshooting/` | iPad 开启台前调度或外接显示器时后台应用网络中断的排查方法 | 故障排查 | `/software/article/ipados-stage-manager-proxy-drop/` |
| 常见问题与故障排查 | `/software/ipados/troubleshooting/` | iPadOS 连接妙控键盘或第三方蓝牙键盘时的输入法切换与快捷键冲突解决 | 故障排查 | `/software/article/ipados-external-keyboard-ime-fix/` |
| 常见问题与故障排查 | `/software/ipados/troubleshooting/` | iPad 上 Obsidian 读取 iCloud 仓库卡在“正在等待”或出现冲突副本排查 | 故障排查 | `/software/article/ipados-obsidian-icloud-sync-stuck/` |
| 软件安装与卸载 | `/software/ipados/install-uninstall/` | iPadOS 选软件避坑：如何识别真正适配大屏横屏分屏的 iPad 原生应用 | 安装指南 | `/software/article/ipados-native-ipad-apps-vs-iphone/` |
| 软件安装与卸载 | `/software/ipados/install-uninstall/` | 把常用 AI 工具添加到 iPad 桌面（PWA 网页应用）：像原生客户端一样全屏运行 | 安装教程 | `/software/article/ipados-safari-pwa-web-apps/` |
| 软件安装与卸载 | `/software/ipados/install-uninstall/` | iPad 128GB/256GB 空间优化：清理视频剪辑缓存与浏览器离线下载包 | 系统管理 | `/software/article/ipados-storage-cleanup-large-docs/` |
| 代理客户端配置 | `/software/ipados/proxy-client/` | iPadOS 代理客户端配置指南：导入订阅、规则分流与大屏界面管理 | 配置教程 | `/software/article/ipados-proxy-client-setup-guide/` |
| 代理客户端配置 | `/software/ipados/proxy-client/` | 利用按需连接（On Demand）规则让 iPad 在校园网与家庭 Wi-Fi 自动切换策略 | 进阶配置 | `/software/article/ipados-on-demand-vpn-academic/` |
| 代理客户端配置 | `/software/ipados/proxy-client/` | iPad 分屏左手 PDF 文献 + 右手 AI 工具的稳定分流配置建议 | 效率配置 | `/software/article/ipados-splitview-browser-ai-workflow/` |
| 网络与DNS设置 | `/software/ipados/network-dns/` | 用 iPadOS 自带“文件”App 连接电脑共享文件夹或家庭 NAS 的局域网设置 | 网络配置 | `/software/article/ipados-files-app-smb-nas-connect/` |
| 网络与DNS设置 | `/software/ipados/network-dns/` | iPad 连接企业或高校认证 Wi-Fi 时代理软件导致认证页弹不出来的解决办法 | 网络排障 | `/software/article/ipados-wifi-dns-and-proxy-bypass/` |
| 网络与DNS设置 | `/software/ipados/network-dns/` | iPad Pro/Air 通过 USB-C 扩展坞直连有线网口（千兆以太网）与 DNS 配置 | 网络扩展 | `/software/article/ipados-usb-c-ethernet-adapter-guide/` |
| 多任务与系统优化 | `/software/ipados/multitasking-optimization/` | iPadOS 高效多任务：Split View、Slide Over 与台前调度（Stage Manager）适用场景 | 系统教程 | `/software/article/ipados-split-view-slide-over-mastery/` |
| 多任务与系统优化 | `/software/ipados/multitasking-optimization/` | M 系列芯片 iPad 外接 4K 显示器开启“扩展桌面”与常见分辨率适配技巧 | 系统优化 | `/software/article/ipados-external-display-extended-mode/` |
| 多任务与系统优化 | `/software/ipados/multitasking-optimization/` | 延长 iPad 生产力续航：控制高刷显示、蓝牙外设与后台刷新耗电 | 系统优化 | `/software/article/ipados-battery-pencil-standby-tuning/` |
| 权限与安全 | `/software/ipados/permissions-security/` | iPadOS 上配置 Bitwarden 浏览器扩展与系统密码自动填充安全指南 | 安全配置 | `/software/article/ipados-bitwarden-split-autofill/` |
| 权限与安全 | `/software/ipados/permissions-security/` | iPad 外借或给他人展示文档时如何用“引导式访问”锁定单一应用防乱翻 | 隐私保护 | `/software/article/ipados-guided-access-presentation-lock/` |
| 权限与安全 | `/software/ipados/permissions-security/` | iPad 外接移动固态硬盘读写权限与敏感工作目录加密归档建议 | 安全加固 | `/software/article/ipados-usb-external-drive-privacy/` |
| 软件使用教程 | `/software/ipados/software-tutorials/` | iPadOS Obsidian 结合手写批注 PDF 与分屏摘录的知识管理实战 | 使用教程 | `/software/article/ipados-obsidian-pencil-note-workflow/` |
| 软件使用教程 | `/software/ipados/software-tutorials/` | iPad 与 Windows 电脑跨生态互传大文件：LocalSend 安装与传输实测步骤 | 使用教程 | `/software/article/ipados-localsend-airdrop-alternative/` |
| 软件使用教程 | `/software/ipados/software-tutorials/` | 用 iPad 搭配 NotebookLM 与 Perplexity 构建移动学术阅读工作台 | 使用教程 | `/software/article/ipados-notebooklm-research-tablet/` |

---

## 二、九大独立软件专栏分类与规划文章架构

### 1. Clash Verge Rev（`/software/clash-verge-rev/` · 共 7 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/clash-verge-rev/troubleshooting/` | Clash Verge Rev 提示核心启动失败或端口 7897 被占用排查指南 | 故障排查 | `/software/article/cvr-core-start-failed-port-fix/` |
| 常见问题与故障排查 | `/software/clash-verge-rev/troubleshooting/` | Clash Verge Rev 订阅拉取报 TLS/timeout 错误的直连更新与 UA 排查 | 故障排查 | `/software/article/cvr-subscription-fetch-error-fix/` |
| 软件安装与卸载 | `/software/clash-verge-rev/install-uninstall/` | Clash Verge Rev 三平台官方安装包下载与 SHA256 校验规范 | 安装教程 | `/software/article/cvr-official-github-install-verify/` |
| 软件安装与卸载 | `/software/clash-verge-rev/install-uninstall/` | Clash Verge Rev 卸载前如何正确停用 Service Mode 与清理配置目录 | 卸载清理 | `/software/article/cvr-clean-uninstall-service-mode/` |
| 订阅导入与更新 | `/software/clash-verge-rev/subscription-sync/` | Clash Verge Rev 订阅导入完整操作与定时自动更新防覆盖设置 | 配置教程 | `/software/article/cvr-import-subscription-auto-update/` |
| 订阅导入与更新 | `/software/clash-verge-rev/subscription-sync/` | 更换电脑前如何迁移 Clash Verge Rev 全部订阅卡片与自定义规则 | 使用教程 | `/software/article/cvr-local-backup-profile-export/` |
| 代理规则配置 | `/software/clash-verge-rev/proxy-rules/` | 使用 Clash Verge Rev 全局 Merge 覆写为 Claude 与 GitHub 单独分组 | 规则配置 | `/software/article/cvr-merge-yaml-custom-rules/` |
| 代理规则配置 | `/software/clash-verge-rev/proxy-rules/` | Clash Verge Rev 扩展脚本 Script 入门：按地区正则筛选低倍率节点 | 进阶配置 | `/software/article/cvr-javascript-script-node-filter/` |
| TUN与系统代理 | `/software/clash-verge-rev/tun-system-proxy/` | Clash Verge Rev 安装系统服务并开启 TUN 虚拟网卡完整图解 | 配置教程 | `/software/article/cvr-service-mode-tun-setup/` |
| TUN与系统代理 | `/software/clash-verge-rev/tun-system-proxy/` | 开启系统代理后解除微软商店 UWP 回环限制与绕过局域网设置 | 网络配置 | `/software/article/cvr-uwp-loopback-bypass-lan/` |
| DNS与网络配置 | `/software/clash-verge-rev/dns-network/` | Clash Verge Rev 中 Fake-IP 与 Redir-Host 模式有什么区别？应该怎么选 | 技术对比 | `/software/article/cvr-fakeip-vs-redirhost-dns/` |
| DNS与网络配置 | `/software/clash-verge-rev/dns-network/` | 配置 Clash Verge Rev 加密上游 DNS 防止本地解析污染与泄露 | 安全配置 | `/software/article/cvr-custom-doh-dot-upstream/` |
| 软件使用教程 | `/software/clash-verge-rev/tutorials/` | 如何设置 Clash Verge Rev 真连接测速地址与自动测速容差阈值 | 使用教程 | `/software/article/cvr-url-test-latency-settings/` |
| 软件使用教程 | `/software/clash-verge-rev/tutorials/` | 学会看 Clash Verge Rev“连接”与“日志”面板：三步判断流量走直连还是代理 | 排障进阶 | `/software/article/cvr-connections-logs-debug/` |

### 2. Clash.Meta (Mihomo)（`/software/clash-meta/` · 共 6 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/clash-meta/troubleshooting/` | Mihomo 内核提示 GeoIP.dat / GeoSite.dat 下载失败的手动替换与镜像配置 | 故障排查 | `/software/article/mihomo-geodata-download-fail-fix/` |
| 常见问题与故障排查 | `/software/clash-meta/troubleshooting/` | 使用 mihomo -t 验证 YAML 配置文件语法错误与端口冲突 | 故障排查 | `/software/article/mihomo-config-yaml-syntax-check/` |
| 内核安装与切换 | `/software/clash-meta/core-install/` | MetaCubeX Mihomo 官方发布版本区分：v1/v2/v3 指令集与各平台对应包 | 安装教程 | `/software/article/mihomo-official-binary-releases/` |
| 内核安装与切换 | `/software/clash-meta/core-install/` | 客户端内升级 Mihomo 内核后出现异常如何安全回退稳定版本 | 维护教程 | `/software/article/mihomo-upgrade-rollback-strategy/` |
| YAML配置与规则集 | `/software/clash-meta/yaml-rulesets/` | Mihomo 新一代 MRS 二进制规则集（Rule-Providers）原理与低内存配置 | 配置教程 | `/software/article/mihomo-mrs-binary-ruleset-guide/` |
| YAML配置与规则集 | `/software/clash-meta/yaml-rulesets/` | 理解 Mihomo 域名嗅探（Sniffer）机制与解决 BT/局域网误嗅探问题 | 进阶配置 | `/software/article/mihomo-sniffer-domain-sniffing/` |
| 协议支持（VLESS/Reality） | `/software/clash-meta/protocols/` | Mihomo 配置文件中 VLESS + Reality 与 XTLS-Vision 关键字段核对说明 | 协议解析 | `/software/article/mihomo-vless-reality-fields/` |
| 协议支持（VLESS/Reality） | `/software/clash-meta/protocols/` | 在 Mihomo 中启用 Hysteria2 与 UDP 转发时的端口跳跃与带宽参数规范 | 协议配置 | `/software/article/mihomo-udp-quic-hysteria2-tuning/` |
| 系统服务与面板 | `/software/clash-meta/service-panel/` | 为 Mihomo 内核挂载 Metacubexd 网页管理面板与设置 external-controller 密钥 | 服务配置 | `/software/article/mihomo-metacubexd-webui-setup/` |
| 系统服务与面板 | `/software/clash-meta/service-panel/` | Linux 非 root 用户运行 Mihomo TUN 模式：赋予 cap_net_admin 最小权限 | 安全配置 | `/software/article/mihomo-linux-cap-net-admin/` |
| 使用教程 | `/software/clash-meta/tutorials/` | Mihomo 策略组选型指南：select、url-test 与 fallback 各自适合什么场景 | 使用教程 | `/software/article/mihomo-proxy-groups-strategy/` |
| 使用教程 | `/software/clash-meta/tutorials/` | 理解 Mihomo DNS 分流中的 nameserver、fallback 与 fake-ip-filter 作用 | 配置教程 | `/software/article/mihomo-dns-nameserver-fallback/` |

### 3. sing-box（`/software/sing-box/` · 共 7 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/sing-box/troubleshooting/` | sing-box 升级大版本后提示配置字段废弃（deprecated）如何对照迁移 | 故障排查 | `/software/article/singbox-deprecated-field-migration/` |
| 常见问题与故障排查 | `/software/sing-box/troubleshooting/` | 解决 sing-box 常见 DNS 解析环路与局域网无法互通排障步骤 | 故障排查 | `/software/article/singbox-dns-loop-timeout-fix/` |
| 软件安装与部署 | `/software/sing-box/install-deploy/` | sing-box 全平台官方客户端（GUI 与 CLI）获取渠道与系统要求汇总 | 安装教程 | `/software/article/singbox-official-clients-matrix/` |
| 软件安装与部署 | `/software/sing-box/install-deploy/` | Linux 服务器通过官方仓库安装与自动升级 sing-box 二进制包指南 | 部署教程 | `/software/article/singbox-apt-rpm-source-install/` |
| JSON配置文件 | `/software/sing-box/json-config/` | 看懂 sing-box 标准 JSON 配置结构：五大核心模块职责一图梳理 | 配置入门 | `/software/article/singbox-json-skeleton-explained/` |
| JSON配置文件 | `/software/sing-box/json-config/` | 使用 sing-box check 与 sing-box format 在上线前验证配置文件合法性 | 工具使用 | `/software/article/singbox-check-format-cli/` |
| 入站与出站配置 | `/software/sing-box/inbounds-outbounds/` | sing-box 配置 tun 虚拟网卡与 mixed 混合端口监听的标准参数说明 | 配置教程 | `/software/article/singbox-tun-mixed-inbound-setup/` |
| 入站与出站配置 | `/software/sing-box/inbounds-outbounds/` | sing-box vless 出站配置 tls、reality 与 multiplex 多路复用参数解析 | 协议配置 | `/software/article/singbox-vless-reality-outbound/` |
| 路由与分流规则 | `/software/sing-box/route-rules/` | sing-box rule_set 远程与本地 .srs 二进制规则集高效分流实践 | 分流配置 | `/software/article/singbox-srs-rule-set-guide/` |
| 路由与分流规则 | `/software/sing-box/route-rules/` | 在路由模块启用 auto_detect_interface 与 is_private 绕过局域网规则 | 路由教程 | `/software/article/singbox-auto-detect-interface/` |
| DNS配置 | `/software/sing-box/dns-config/` | sing-box DNS 分流核心逻辑：local 与 remote 解析服务器及 rules 匹配顺序 | DNS配置 | `/software/article/singbox-dns-servers-rules-guide/` |
| DNS配置 | `/software/sing-box/dns-config/` | sing-box 开启 FakeIP 时如何配合 rule_set 避免国内域名误解析 | DNS进阶 | `/software/article/singbox-fakeip-independent-cache/` |
| 服务管理与故障排查 | `/software/sing-box/service-management/` | Linux 服务器使用 systemd 托管 sing-box 并开启 Clash API 面板监控 | 服务管理 | `/software/article/singbox-systemd-clash-api-panel/` |
| 服务管理与故障排查 | `/software/sing-box/service-management/` | 利用 sing-box debug 日志追踪单条请求命中的路由规则与出站标签 | 故障排查 | `/software/article/singbox-log-level-debug-trace/` |

### 4. Bitwarden（`/software/bitwarden/` · 共 7 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 账户注册与登录 | `/software/bitwarden/account-auth/` | 注册 Bitwarden 时选 US 还是 EU 服务器？数据区差异与主密码设计规范 | 注册入门 | `/software/article/bitwarden-us-vs-eu-region-register/` |
| 账户注册与登录 | `/software/bitwarden/account-auth/` | Bitwarden 开启 TOTP 两步验证与必须离线备份恢复代码的操作指南 | 账号安全 | `/software/article/bitwarden-2fa-recovery-code-backup/` |
| 软件安装与同步 | `/software/bitwarden/install-sync/` | Bitwarden 全平台官方客户端与浏览器扩展安装及手动强制同步方法 | 安装同步 | `/software/article/bitwarden-multi-device-install-sync/` |
| 软件安装与同步 | `/software/bitwarden/install-sync/` | Bitwarden 修改密码后其他设备不同步？WebSocket 推送与网络代理排查 | 故障排查 | `/software/article/bitwarden-sync-delay-proxy-check/` |
| 密码库管理 | `/software/bitwarden/vault-management/` | Bitwarden URI 匹配规则（基础域/主机/完全匹配）详解，避免误填充子域名 | 功能配置 | `/software/article/bitwarden-uri-match-detection/` |
| 密码库管理 | `/software/bitwarden/vault-management/` | 将 Chrome/Edge 浏览器保存的密码安全导入 Bitwarden 并清空浏览器明文库 | 迁移教程 | `/software/article/bitwarden-import-from-chrome-cleanup/` |
| 自动填充配置 | `/software/bitwarden/autofill/` | 使用 Ctrl+Shift+L 快捷键安全触发 Bitwarden 填充，远离不安全的页面加载自动填充 | 使用教程 | `/software/article/bitwarden-browser-shortcut-autofill/` |
| 自动填充配置 | `/software/bitwarden/autofill/` | 用 Bitwarden 存储与跨平台同步网站通行密钥（Passkey）实操指南 | 进阶功能 | `/software/article/bitwarden-passkey-cross-platform/` |
| 安全与隐私 | `/software/bitwarden/security-privacy/` | Bitwarden 加密设置进阶：将 PBKDF2 升级为 Argon2id 提升抗暴力破解能力 | 安全加固 | `/software/article/bitwarden-argon2id-kdf-tuning/` |
| 安全与隐私 | `/software/bitwarden/security-privacy/` | 平衡安全与便利：Bitwarden 密码库锁定超时、PIN 码与生物识别配置 | 安全配置 | `/software/article/bitwarden-vault-timeout-pin-hello/` |
| 常见问题 | `/software/bitwarden/faq/` | Bitwarden 免费版够用吗？个人免费版与 10 美元/年高级版核心功能对比 | 选型对比 | `/software/article/bitwarden-free-vs-premium-features/` |
| 常见问题 | `/software/bitwarden/faq/` | 忘记 Bitwarden 主密码还能找回吗？零知识加密架构下的真实风险与预防 | 常见问题 | `/software/article/bitwarden-forgot-master-password-facts/` |
| 使用教程 | `/software/bitwarden/tutorials/` | 如何用 Bitwarden 生成高熵随机密码与易记密码短语（Passphrase） | 使用教程 | `/software/article/bitwarden-password-generator-passphrase/` |
| 使用教程 | `/software/bitwarden/tutorials/` | 使用 Bitwarden Send 加密分享一次性订阅信息或文本链接（支持阅后即焚） | 使用教程 | `/software/article/bitwarden-send-encrypted-text-share/` |

### 5. Docker Desktop（`/software/docker-desktop/` · 共 6 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/docker-desktop/troubleshooting/` | Docker Desktop 启动卡在 Starting the Docker Engine 或报 WSL 错误排查 | 故障排查 | `/software/article/docker-engine-failed-to-start-fix/` |
| 常见问题与故障排查 | `/software/docker-desktop/troubleshooting/` | docker pull 拉取镜像报 TLS timeout 或连接被重置时的代理核查步骤 | 故障排查 | `/software/article/docker-pull-tls-timeout-proxy-fix/` |
| 安装与虚拟化后端 | `/software/docker-desktop/install-virtualization/` | Docker Desktop 后端引擎选择：Windows WSL2 与 macOS VirtioFS 实测定位 | 安装配置 | `/software/article/docker-wsl2-vs-hyperv-macos-virtiofs/` |
| 安装与虚拟化后端 | `/software/docker-desktop/install-virtualization/` | Docker Desktop 个人免费使用范围与企业商业许可条款核对说明 | 合规说明 | `/software/article/docker-desktop-license-terms-note/` |
| 镜像与容器管理 | `/software/docker-desktop/images-containers/` | Docker 数据卷（Volume）与本地目录挂载（Bind Mount）使用边界与权限提示 | 使用教程 | `/software/article/docker-volume-bind-mount-guide/` |
| 镜像与容器管理 | `/software/docker-desktop/images-containers/` | 安全清理 Docker 悬空镜像与构建缓存：docker system prune 使用注意事项 | 系统维护 | `/software/article/docker-system-prune-safe-cleanup/` |
| 网络与代理配置 | `/software/docker-desktop/network-proxy/` | 在 Docker Desktop 图形界面配置 HTTP/HTTPS 代理加速拉取与容器内构建 | 网络配置 | `/software/article/docker-desktop-gui-proxy-settings/` |
| 网络与代理配置 | `/software/docker-desktop/network-proxy/` | 容器内部访问宿主机服务与代理：host.docker.internal 原理与端口放行 | 网络配置 | `/software/article/docker-container-access-host-proxy/` |
| 磁盘与资源优化 | `/software/docker-desktop/disk-resource/` | 控制 Docker.raw / ext4.vhdx 体积膨胀：设置虚拟磁盘上限与回收空闲块 | 系统优化 | `/software/article/docker-desktop-disk-image-resize/` |
| 磁盘与资源优化 | `/software/docker-desktop/disk-resource/` | 配合 .wslconfig 限制 Docker Desktop 后台 Vmmem 内存与 CPU 核数 | 性能调优 | `/software/article/docker-wslconfig-vmmem-limit/` |
| Compose开发实战 | `/software/docker-desktop/compose/` | Docker Compose v2 本地多容器编排实战：网络互通、健康检查与 .env 管理 | 实战教程 | `/software/article/docker-compose-v2-dev-workflow/` |
| Compose开发实战 | `/software/docker-desktop/compose/` | Dockerfile 多阶段构建与构建缓存优化：显著缩小镜像体积 | 开发进阶 | `/software/article/docker-dockerfile-multistage-cache/` |

### 6. Git（`/software/git/` · 共 6 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/git/troubleshooting/` | git clone 报错 GnuTLS recv error / OpenSSL SSL_connect 原因定位与修复 | 故障排查 | `/software/article/git-ssl-gnutls-recv-error-fix/` |
| 常见问题与故障排查 | `/software/git/troubleshooting/` | Git 推送大文件或历史仓库报 RPC failed / HTTP 400 的分步排查思路 | 故障排查 | `/software/article/git-push-large-pack-timeout-fix/` |
| 安装与环境配置 | `/software/git/install-config/` | 装好 Git 后必做的五项全局基础配置：user.name、init.defaultBranch 与核心编辑器 | 安装配置 | `/software/article/git-init-user-editor-defaultbranch/` |
| 安装与环境配置 | `/software/git/install-config/` | 同一台电脑区分工作与个人 GitHub 账号：利用 includeIf 条件配置自动切换 | 进阶配置 | `/software/article/git-multiple-accounts-includeif/` |
| SSH密钥与凭据管理 | `/software/git/ssh-credentials/` | 生成 Ed25519 SSH 密钥并配置 ssh.github.com:443 解决 22 端口超时 | 安全配置 | `/software/article/git-ed25519-ssh-443-config/` |
| SSH密钥与凭据管理 | `/software/git/ssh-credentials/` | HTTPS 方式推送如何配合 Git Credential Manager 与细粒度访问令牌（PAT） | 凭据管理 | `/software/article/git-credential-manager-pat-guide/` |
| HTTP/SOCKS5代理配置 | `/software/git/proxy-config/` | 精准代理配置：只为 https://github.com 启用本地代理而直连其他仓库 | 网络配置 | `/software/article/git-domain-specific-proxy-github/` |
| HTTP/SOCKS5代理配置 | `/software/git/proxy-config/` | Git 走 SSH 协议时如何在 Windows（connect.exe）与 macOS（nc）下配置代理 | 网络配置 | `/software/article/git-ssh-proxycommand-windows-mac/` |
| 分支与协作工作流 | `/software/git/branch-workflow/` | Git 协作中的 merge 与 rebase 区别：个人分支整理与团队主干合并规范 | 使用教程 | `/software/article/git-merge-vs-rebase-workflow/` |
| 分支与协作工作流 | `/software/git/branch-workflow/` | Git 常见后悔药：区分 checkout、restore、reset 与已推送提交的 revert | 使用教程 | `/software/article/git-undo-commit-reset-revert/` |
| 换行符与规范 | `/software/git/crlf-standards/` | 跨平台团队告别换行符冲突：core.autocrlf 与仓库级 .gitattributes 最佳实践 | 规范配置 | `/software/article/git-crlf-lf-gitattributes-rules/` |
| 换行符与规范 | `/software/git/crlf-standards/` | 用 .gitignore 与 pre-commit 防范误将 .env 密钥或机场配置推入公开仓库 | 安全规范 | `/software/article/git-gitignore-prevent-secret-leak/` |

### 7. Obsidian（`/software/obsidian/` · 共 6 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/obsidian/troubleshooting/` | Obsidian 打开越来越慢？启用启动时间分析器定位卡顿社区插件 | 故障排查 | `/software/article/obsidian-plugin-slow-startup-debug/` |
| 常见问题与故障排查 | `/software/obsidian/troubleshooting/` | 迁移笔记库后图片全部显示找不到？统一附件文件夹与相对路径修复办法 | 故障排查 | `/software/article/obsidian-broken-image-links-fix/` |
| 软件安装与库初始化 | `/software/obsidian/install-vault/` | 新建 Obsidian 知识库怎么建文件夹？PARA 与扁平双链结构对比建议 | 入门规划 | `/software/article/obsidian-vault-folder-structure-para/` |
| 软件安装与库初始化 | `/software/obsidian/install-vault/` | 揭秘 .obsidian 隐藏目录：哪些配置适合多端同步，哪些设备设置应该忽略 | 配置教程 | `/software/article/obsidian-dot-obsidian-config-explained/` |
| 多端同步方案 | `/software/obsidian/multi-device-sync/` | Obsidian 多端同步方案全景对比：官方 Sync、iCloud、Git 与第三方插件边界 | 方案选型 | `/software/article/obsidian-sync-methods-comparison/` |
| 多端同步方案 | `/software/obsidian/multi-device-sync/` | 为什么不建议同时混用多个网盘同步 Obsidian 仓库？冲突成因与防丢原则 | 避坑指南 | `/software/article/obsidian-avoid-onedrive-sync-conflicts/` |
| 插件与工作流 | `/software/obsidian/plugins-workflow/` | 不开社区插件也很强：Obsidian 原生“每日笔记、模板、画布与大纲”组合 | 使用教程 | `/software/article/obsidian-core-plugins-daily-notes/` |
| 插件与工作流 | `/software/obsidian/plugins-workflow/` | 用 Obsidian Git 插件实现定时自动提交与多设备拉取，留存完整版本历史 | 工作流 | `/software/article/obsidian-git-auto-backup-setup/` |
| 本地Markdown与附件管理 | `/software/obsidian/markdown-attachments/` | 用好 Obsidian 属性（Properties）面板：给笔记加上标准化标签、来源与状态 | 使用教程 | `/software/article/obsidian-properties-frontmatter-guide/` |
| 本地Markdown与附件管理 | `/software/obsidian/markdown-attachments/` | 防止笔记库膨胀到几十 GB：附件集中存放与本地图片自动转 WebP 压缩 | 效率优化 | `/software/article/obsidian-attachment-webp-compression/` |
| 安全与备份 | `/software/obsidian/security-backup/` | 安装 Obsidian 社区插件的安全注意事项：限制模式（Restricted Mode）与源码核查 | 安全规范 | `/software/article/obsidian-community-plugin-security/` |
| 安全与备份 | `/software/obsidian/security-backup/` | 纯文本笔记也要备份：建立本地硬盘 + 私有 Git 仓库的双重冷热备份习惯 | 数据安全 | `/software/article/obsidian-321-local-backup-rule/` |

### 8. LocalSend（`/software/localsend/` · 共 5 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/localsend/troubleshooting/` | LocalSend 互相搜不到设备？五分钟排查同一局域网、AP 隔离与多播端口 | 故障排查 | `/software/article/localsend-cannot-find-device-checklist/` |
| 常见问题与故障排查 | `/software/localsend/troubleshooting/` | 电脑开着 Clash Verge Rev TUN 模式导致 LocalSend 失联的绕过局域网配置 | 故障排查 | `/software/article/localsend-tun-proxy-bypass-guide/` |
| 全平台安装与权限 | `/software/localsend/install-permissions/` | LocalSend 六大操作系统官方下载渠道汇总（官网 / Store / GitHub / winget） | 安装教程 | `/software/article/localsend-all-platforms-official-links/` |
| 全平台安装与权限 | `/software/localsend/install-permissions/` | 手机首次打开 LocalSend 必开的几项权限：iOS 本地网络与安卓文件读写 | 权限设置 | `/software/article/localsend-mobile-permissions-setup/` |
| 局域网发现与防火墙 | `/software/localsend/lan-firewall/` | 详解 LocalSend 使用的 TCP/UDP 53317 端口与 Windows/Linux 防火墙放行规则 | 网络配置 | `/software/article/localsend-53317-port-firewall-rules/` |
| 局域网发现与防火墙 | `/software/localsend/lan-firewall/` | 组播发现受限时怎么传文件？使用 LocalSend“通过 IP 地址发送”直连技巧 | 实用技巧 | `/software/article/localsend-manual-ip-send-trick/` |
| 传输安全与加密 | `/software/localsend/security-encryption/` | LocalSend 不用互联网为什么还安全？TLS 本地加密与接收 PIN 码验证设置 | 安全配置 | `/software/article/localsend-tls-pin-verification-security/` |
| 传输安全与加密 | `/software/localsend/security-encryption/` | 在咖啡厅或学校公共 Wi-Fi 使用 LocalSend 传文件时如何防误发与防偷窥 | 隐私注意 | `/software/article/localsend-public-wifi-risk-notes/` |
| 高效传文件教程 | `/software/localsend/tutorials/` | 不只是传图片：用 LocalSend 发送整套文件夹、纯文本与一键保存到相册 | 使用教程 | `/software/article/localsend-folder-text-share-tutorial/` |
| 高效传文件教程 | `/software/localsend/tutorials/` | 如何让 LocalSend 跑满局域网百兆带宽？连接 5GHz Wi-Fi 与电脑有线网口搭配 | 性能优化 | `/software/article/localsend-wifi-5g-speed-tips/` |

### 9. Homebrew（`/software/homebrew/` · 共 6 个功能专属分类）

| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |
| --- | --- | --- | --- | --- |
| 常见问题与故障排查 | `/software/homebrew/troubleshooting/` | 运行 Homebrew 官方安装脚本提示 Failed to connect to raw.githubusercontent 排查 | 故障排查 | `/software/article/homebrew-install-curl-failed-fix/` |
| 常见问题与故障排查 | `/software/homebrew/troubleshooting/` | Mac 升级系统或迁移后 brew 报权限错误与 brew doctor 警告修复指南 | 故障排查 | `/software/article/homebrew-permission-denied-doctor/` |
| macOS与Linux安装 | `/software/homebrew/install-os/` | macOS Apple Silicon（/opt/homebrew）与 Intel（/usr/local）路径差异与 PATH 配置 | 安装配置 | `/software/article/homebrew-macos-intel-vs-m-series/` |
| macOS与Linux安装 | `/software/homebrew/install-os/` | Linux 与 Windows WSL2 子系统下安装 Linuxbrew 的依赖准备与环境初始化 | 安装教程 | `/software/article/homebrew-linux-wsl2-install-guide/` |
| Formula与Cask包管理 | `/software/homebrew/formula-cask/` | Homebrew 核心概念：Formula 与 Cask 有什么区别？常用 install/upgrade/uninstall 速查 | 使用教程 | `/software/article/homebrew-formula-vs-cask-commands/` |
| Formula与Cask包管理 | `/software/homebrew/formula-cask/` | 用 brew bundle dump 导出 Brewfile 清单，换新 Mac 时一条命令还原全部软件 | 效率工作流 | `/software/article/homebrew-brewfile-bundle-backup/` |
| 镜像源与终端代理 | `/software/homebrew/mirrors-proxy/` | 如何让 brew install 通过本地 Clash/sing-box 终端代理高速下载 Bottle 预编译包 | 网络配置 | `/software/article/homebrew-terminal-proxy-acceleration/` |
| 镜像源与终端代理 | `/software/homebrew/mirrors-proxy/` | 排查第三方镜像源同步延迟导致版本过旧：安全切换回 Homebrew 官方源步骤 | 配置维护 | `/software/article/homebrew-reset-official-remote/` |
| 服务管理与清理 | `/software/homebrew/services-cleanup/` | 用 brew services 管理本地开发服务（Redis/PostgreSQL/Nginx）的启停与日志查看 | 服务管理 | `/software/article/homebrew-brew-services-daemon-guide/` |
| 服务管理与清理 | `/software/homebrew/services-cleanup/` | 定期清理 Homebrew 旧版本缓存与孤立依赖：brew cleanup 与 autoremove 实操 | 系统维护 | `/software/article/homebrew-cleanup-autoremove-disk/` |
| 环境维护 | `/software/homebrew/maintenance/` | 生产开发环境防踩坑：使用 brew pin 锁定关键 CLI 工具避免随全量更新破坏依赖 | 环境维护 | `/software/article/homebrew-pin-prevent-breaking-upgrade/` |
| 环境维护 | `/software/homebrew/maintenance/` | 需要重装或彻底移除 Homebrew 时，官方卸载脚本与环境变量清理清单 | 卸载清理 | `/software/article/homebrew-uninstall-safely-guide/` |

---

> 注：本阶段仅完成全平台六大系统与九大软件专栏的独立分类架构、URL 规划、标题与搜索意图规划及非空白分类页面搭设；第二阶段命令下达后将按规划逐篇撰写 ≥ 2000 汉字正文与 5 条 ≥ 200 字专属 FAQ。
