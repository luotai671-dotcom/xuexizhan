import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const osDefinitions = [
  {
    slug: 'macos',
    name: 'macOS',
    existingSwIds: ['os-macos-permissions', 'homebrew-install', 'homebrew-troubleshooting', 'clash-verge-rev-setup', 'git-setup-proxy'],
    existingBlogSlugs: ['macos-client-setup', 'ai-cli-proxy-setup'],
    relatedColumns: ['clash-verge-rev', 'sing-box', 'homebrew', 'bitwarden', 'git', 'obsidian'],
    categories: [
      {
        slug: 'troubleshooting',
        name: '常见问题与故障排查',
        desc: '排查 macOS 提示“应用已损坏无法打开”、代理断流、访达卡顿及终端权限受阻等高频问题。',
        keywords: ['macOS故障排查', 'Mac应用已损坏', 'macOS网络异常'],
        plans: [
          { slug: 'macos-app-damaged-gatekeeper-fix', title: 'macOS 提示“应用已损坏无法打开”或来自未识别开发者的安全排查与 xattr 处理', intent: '故障排查' },
          { slug: 'macos-sleep-wifi-proxy-drop-fix', title: 'Mac 合盖休眠唤醒后 Wi-Fi 假连接与代理客户端断流标准排查步骤', intent: '故障排查' },
          { slug: 'macos-spotlight-mds-high-cpu-fix', title: 'macOS 聚焦搜索索引异常与 mds_stores 后台高占用冷静排查指南', intent: '故障排查' },
        ],
      },
      {
        slug: 'install-uninstall',
        name: '软件安装与卸载',
        desc: '规范 DMG 镜像拖拽安装、PKG 安装包校验、App Store 与开源软件彻底卸载及残留清理。',
        keywords: ['macOS软件安装', 'Mac彻底卸载', 'DMG安装规范'],
        plans: [
          { slug: 'macos-dmg-pkg-clean-install', title: 'macOS 新手安装软件规范：DMG、PKG 与 Apple Silicon 通用二进制区分指南', intent: '安装教程' },
          { slug: 'macos-clean-uninstall-library-files', title: 'Mac 软件如何彻底卸载？清理 Application Support、LaunchAgents 与偏好设置残留', intent: '卸载清理' },
          { slug: 'macos-rosetta2-arm64-compatibility', title: 'M 系列芯片 Mac 安装 x86 应用：Rosetta 2 工作机制与原生 Arm64 识别方法', intent: '安装配置' },
        ],
      },
      {
        slug: 'permissions-security',
        name: '权限设置与安全',
        desc: '详解 macOS 隐私与安全性中的完全磁盘访问、网络扩展拦截、钥匙串授权与 FileVault 磁盘加密。',
        keywords: ['macOS权限设置', 'Gatekeeper安全性', 'FileVault加密'],
        plans: [
          { slug: 'macos-privacy-full-disk-access-guide', title: 'macOS 隐私与安全性设置：完全磁盘访问、辅助功能与局域网权限授权边界', intent: '权限设置' },
          { slug: 'macos-network-extension-system-extension', title: 'Mac 安装代理 TUN 与防火墙时的“系统扩展已阻止”授权及重置流程', intent: '安全配置' },
          { slug: 'macos-filevault-keychain-backup', title: 'macOS 开启 FileVault 全盘加密与恢复密钥备份至 Bitwarden 安全指南', intent: '安全加固' },
        ],
      },
      {
        slug: 'homebrew',
        name: 'Homebrew软件管理',
        desc: '覆盖 Homebrew 安装、Formula 与 Cask 区分、镜像与代理加速及定期清理缓存。',
        keywords: ['Homebrew教程', 'brew install', 'macOS包管理'],
        plans: [
          { slug: 'macos-homebrew-apple-silicon-path', title: 'Apple Silicon Mac 安装 Homebrew 后 brew command not found 环境变量修复', intent: '安装配置' },
          { slug: 'macos-homebrew-cask-formula-workflow', title: '用 Homebrew 统一管理 Mac 命令行工具（Formula）与桌面软件（Cask）实战', intent: '软件管理' },
          { slug: 'macos-homebrew-cleanup-doctor-guide', title: 'Homebrew 日常维护：brew doctor 诊断、依赖树清理与旧版本空间释放', intent: '系统维护' },
        ],
      },
      {
        slug: 'terminal-tools',
        name: '终端工具',
        desc: '围绕 Terminal、iTerm2、Zsh 配置、SSH 密钥管理与常用 CLI 效率工具链提供实战指导。',
        keywords: ['macOS终端工具', 'Zsh配置', 'Mac开发者终端'],
        plans: [
          { slug: 'macos-zsh-iterm2-starter-setup', title: 'macOS 终端高效配置：Zsh 环境文件加载顺序（.zshrc/.zprofile）与补全设置', intent: '使用教程' },
          { slug: 'macos-ssh-keychain-agent-setup', title: 'macOS 钥匙串托管 SSH 密钥：免重复输入密码连接 GitHub 与 Linux 服务器', intent: '安全配置' },
          { slug: 'macos-xcode-clt-git-python-init', title: 'Mac 新机开发环境初始化：Xcode Command Line Tools 与多版本工具链管理', intent: '环境搭建' },
        ],
      },
      {
        slug: 'network-proxy',
        name: '网络与代理配置',
        desc: '讲解 macOS 系统网络代理、TUN 增强模式、终端 HTTP_PROXY 变量与 DNS 缓存刷新。',
        keywords: ['macOS代理配置', 'Mac TUN模式', 'macOS DNS刷新'],
        plans: [
          { slug: 'macos-system-proxy-vs-enhanced-mode', title: 'macOS 系统代理与增强模式（TUN）原理解析：为什么终端默认不走系统代理', intent: '网络配置' },
          { slug: 'macos-dscacheutil-dns-flush-guide', title: 'macOS 域名解析异常与网络位置切换：dscacheutil 与 mDNSResponder 刷新实操', intent: '网络排障' },
          { slug: 'macos-terminal-proxy-alias-zshrc', title: '在 Mac 终端配置 proxy_on / proxy_off 快捷函数加速 brew、git 与 curl 请求', intent: '网络配置' },
        ],
      },
      {
        slug: 'system-maintenance',
        name: '系统维护与优化',
        desc: '涵盖“系统数据”体积分析、Time Machine 本地快照清理、开机登录项精简与电池健康维护。',
        keywords: ['macOS系统优化', 'Mac系统数据清理', 'Mac开机启动项'],
        plans: [
          { slug: 'macos-system-data-storage-cleanup', title: 'macOS“系统数据”暴涨占满硬盘？排查 Time Machine 快照、Xcode 与 Docker 缓存', intent: '空间优化' },
          { slug: 'macos-login-items-launchagents-audit', title: 'macOS 登录项与后台扩展精简：安全控制开机自启而不误删必要服务', intent: '系统调优' },
          { slug: 'macos-timemachine-migration-strategy', title: 'Mac 换机与系统升级前的数据安全策略：时间机器备份与本地知识库校验', intent: '系统维护' },
        ],
      },
    ],
  },
  {
    slug: 'linux',
    name: 'Linux',
    existingSwIds: ['os-linux-ops', 'clash-meta-systemd', 'sing-box-linux-server', 'homebrew-install'],
    existingBlogSlugs: ['linux-cli-proxy-guide', 'openwrt-side-router-basics'],
    relatedColumns: ['sing-box', 'clash-meta', 'docker-desktop', 'git', 'homebrew'],
    categories: [
      {
        slug: 'troubleshooting',
        name: '常见问题与故障排查',
        desc: '定位 Linux SSH 连接超时、磁盘爆满、端口占用及软件源签名失效等常见运维问题。',
        keywords: ['Linux故障排查', 'Linux磁盘满', 'SSH连接失败'],
        plans: [
          { slug: 'linux-disk-full-inode-cleanup', title: 'Linux 服务器提示 No space left on device：空间占满与 Inode 耗尽排查流程', intent: '故障排查' },
          { slug: 'linux-port-conflict-ss-lsof-fix', title: 'Linux 端口被占用与进程死锁定位：ss、lsof 与 fuser 标准排查手册', intent: '故障排查' },
          { slug: 'linux-apt-gpg-key-expired-fix', title: 'Ubuntu/Debian apt update 提示 GPG 密钥失效或软件源连接超时解决方法', intent: '故障排查' },
        ],
      },
      {
        slug: 'package-management',
        name: '软件包管理',
        desc: '系统对比 Ubuntu/Debian apt 与 Arch Linux pacman 的日常更新、依赖锁定与安全卸载。',
        keywords: ['apt教程', 'pacman命令', 'Linux包管理'],
        plans: [
          { slug: 'linux-ubuntu-debian-apt-guide', title: 'Ubuntu 与 Debian apt 软件包管理实战：更新、依赖修复与旧内核安全清理', intent: '软件管理' },
          { slug: 'linux-arch-pacman-paru-guide', title: 'Arch Linux pacman 核心命令与滚挂预防：镜像源排序、孤立包清理与缓存维护', intent: '软件管理' },
          { slug: 'linux-snap-flatpak-appimage-compare', title: 'Linux 桌面跨发行版格式对比：DEB/RPM、Flatpak、AppImage 与 Snap 怎么选', intent: '软件选型' },
        ],
      },
      {
        slug: 'common-commands',
        name: 'Linux常用命令',
        desc: '精讲文本检索、进程监控、日志追踪、文件同步（rsync）与压缩归档命令组合。',
        keywords: ['Linux常用命令', 'grep awk教程', 'rsync同步'],
        plans: [
          { slug: 'linux-grep-awk-sed-log-analysis', title: 'Linux 文本处理与日志检索实战：grep、tail、awk 与 journalctl 高效组合', intent: '命令教程' },
          { slug: 'linux-rsync-scp-tar-backup', title: 'Linux 增量备份与远程文件传输：rsync 断点续传与 tar 排除规则实操', intent: '命令教程' },
          { slug: 'linux-htop-iostat-resource-check', title: '快速看懂 Linux 系统负载：top/htop、free、df 与 iostat 性能指标解读', intent: '运维基础' },
        ],
      },
      {
        slug: 'docker',
        name: 'Docker容器管理',
        desc: '讲解 Linux 原生 Docker Engine 与 Compose v2 安装、日志轮转限制及容器网络排障。',
        keywords: ['Linux Docker教程', 'Docker Compose', '容器日志清理'],
        plans: [
          { slug: 'linux-docker-engine-compose-install', title: 'Ubuntu/Debian 官方仓库安装 Docker Engine 与 Compose 插件标准化步骤', intent: '安装部署' },
          { slug: 'linux-docker-log-rotation-storage', title: '防止 Docker 容器日志撑爆系统盘：daemon.json 日志大小限制与镜像清理', intent: '系统优化' },
          { slug: 'linux-docker-bridge-dns-network', title: 'Linux Docker 容器无法解析域名与宿主机代理互通配置解析', intent: '网络配置' },
        ],
      },
      {
        slug: 'network-proxy',
        name: '网络与代理配置',
        desc: '覆盖 Linux 环境变量代理、apt/curl 代理、Netplan/NetworkManager 配置与透明代理边界。',
        keywords: ['Linux代理配置', 'Linux环境变量', 'Netplan设置'],
        plans: [
          { slug: 'linux-cli-env-apt-curl-proxy', title: 'Linux 终端与 apt/dockerd 守护进程如何正确配置 HTTP/SOCKS5 代理', intent: '网络配置' },
          { slug: 'linux-systemd-resolved-dns-config', title: 'Ubuntu systemd-resolved 占用 53 端口冲突排查与自定义 DNS 配置指南', intent: '网络排障' },
          { slug: 'linux-tun-nftables-routing-basics', title: 'Linux 桌面与软路由透明代理基础：TUN 虚拟网卡与 nftables 转发概念', intent: '网络技术' },
        ],
      },
      {
        slug: 'systemd',
        name: 'systemd服务管理',
        desc: '深入学习 systemd unit 文件编写、开机自启、环境变量注入、自动重启策略与 journald 日志排查。',
        keywords: ['systemd教程', 'journalctl日志', 'Linux服务守护'],
        plans: [
          { slug: 'linux-systemd-service-unit-guide', title: '从零编写可靠的 systemd 服务单元：sing-box 与自定义守护进程配置规范', intent: '服务管理' },
          { slug: 'linux-journalctl-log-filtering', title: 'systemd 日志系统 journalctl 实战：按服务、时间段筛选错误与限制日志体积', intent: '故障排查' },
          { slug: 'linux-systemd-timer-vs-cron', title: 'Linux 定时任务选型：systemd timer 与传统 crontab 的适用场景与排障对比', intent: '运维教程' },
        ],
      },
      {
        slug: 'drivers-compatibility',
        name: '驱动与兼容性',
        desc: '解决 Linux 笔记本无线网卡驱动缺失、NVIDIA 开源/闭源驱动切换与内核头文件兼容问题。',
        keywords: ['Linux网卡驱动', 'Linux显卡驱动', 'DKMS内核兼容'],
        plans: [
          { slug: 'linux-wifi-nic-firmware-check', title: 'Linux 安装后找不到 Wi-Fi 无线网卡？lspci 硬件识别与 linux-firmware 补全', intent: '驱动排障' },
          { slug: 'linux-nvidia-driver-wayland-check', title: 'Ubuntu/Arch 桌面端 NVIDIA 显卡驱动选择与 Wayland/X11 兼容性说明', intent: '驱动配置' },
          { slug: 'linux-kernel-headers-dkms-fix', title: 'Linux 升级内核后虚拟网卡或外设驱动失效：DKMS 与 linux-headers 排查', intent: '兼容性' },
        ],
      },
      {
        slug: 'security-permissions',
        name: '安全与权限管理',
        desc: '围绕 sudo 最小权限、SSH 密钥登录禁用密码、UFW 防火墙及 chmod/chown 权限模型提供基线配置。',
        keywords: ['Linux安全加固', 'UFW防火墙', 'SSH密钥登录'],
        plans: [
          { slug: 'linux-ssh-hardening-key-only', title: 'Linux 服务器安全基线：禁用 root 密码登录、仅允许 SSH 密钥与 Fail2ban 防护', intent: '安全加固' },
          { slug: 'linux-ufw-firewall-rules-guide', title: 'Linux UFW 防火墙极简实战：只放行必要端口并防止 Docker 绕过规则', intent: '安全配置' },
          { slug: 'linux-chmod-chown-sudoers-guide', title: '彻底搞懂 Linux 文件权限（755/644）、属主变更与 visudo 最小权限分配', intent: '权限管理' },
        ],
      },
      {
        slug: 'server-ops',
        name: '服务器运维教程',
        desc: '汇总 BBR 拥塞控制开启、Swap 交换空间配置、系统自动安全更新与日常健康巡检清单。',
        keywords: ['Linux服务器运维', '开启BBR', 'Linux Swap配置'],
        plans: [
          { slug: 'linux-tcp-bbr-sysctl-tuning', title: 'Linux 服务器开启 TCP BBR 拥塞控制与常用内核网络参数校验方法', intent: '运维优化' },
          { slug: 'linux-swapfile-zram-memory-setup', title: '小内存 Linux 云服务器配置 Swap 交换文件与 ZRAM 防止 OOM 杀进程', intent: '运维教程' },
          { slug: 'linux-server-routine-audit-checklist', title: 'Linux 个人服务器月度运维巡检清单：安全补丁、证书续期与端口审计', intent: '运维规范' },
        ],
      },
    ],
  },
  {
    slug: 'ios',
    name: 'iOS',
    existingSwIds: ['os-ios-appstore-safety', 'bitwarden-onboarding', 'sing-box-intro', 'localsend-guide'],
    existingBlogSlugs: ['mobile-ios-android-guide'],
    relatedColumns: ['sing-box', 'bitwarden', 'obsidian', 'localsend'],
    categories: [
      {
        slug: 'troubleshooting',
        name: '常见问题与故障排查',
        desc: '解决 iPhone 开启代理后部分应用无网、订阅更新报错及 App Store 无法下载等高频问题。',
        keywords: ['iOS代理故障', 'iPhone断网排查', 'App Store无法下载'],
        plans: [
          { slug: 'ios-proxy-connected-no-internet', title: 'iPhone 开启代理软件显示已连接却打不开网页？iOS 网络扩展与时间同步排查', intent: '故障排查' },
          { slug: 'ios-subscription-download-timeout', title: 'iOS 代理客户端导入机场订阅提示超时或解析失败的常见原因与处理', intent: '故障排查' },
          { slug: 'ios-appstore-verification-billing-fix', title: 'App Store 下载软件频繁提示“需要验证”或无法连接商店的正常排查指南', intent: '故障排查' },
        ],
      },
      {
        slug: 'install-uninstall',
        name: '软件安装与卸载',
        desc: '讲解苹果官方商店应用获取、外区合规账号独立使用原则与卸载残留清理。',
        keywords: ['iOS软件安装', '苹果商店下载', 'iPhone卸载应用'],
        plans: [
          { slug: 'ios-appstore-official-install-safety', title: 'iOS 安装合规效率与网络工具原则：坚决不用共享 iCloud 账号', intent: '安装安全' },
          { slug: 'ios-offload-vs-delete-app', title: 'iPhone“卸载应用（保留文稿）”与“删除应用”区别及 iOS 存储空间释放', intent: '系统管理' },
          { slug: 'ios-testflight-official-beta-guide', title: '苹果 TestFlight 官方内测渠道使用规范与名额过期注意事项', intent: '安装教程' },
        ],
      },
      {
        slug: 'proxy-client',
        name: '代理客户端配置',
        desc: '梳理 iOS 端支持 VLESS/Reality 的合规客户端选型、订阅自动更新与分流规则导入。',
        keywords: ['iOS代理客户端', 'Shadowrocket配置', 'iPhone sing-box'],
        plans: [
          { slug: 'ios-proxy-client-selection-vless', title: '2026 iOS 代理客户端怎么选？Shadowrocket 与 sing-box 官方版对比解析', intent: '客户端选型' },
          { slug: 'ios-shadowrocket-subscription-rules', title: 'iPhone 代理客户端导入机场订阅、开启连通性测试与自动规则分流教程', intent: '配置教程' },
          { slug: 'ios-shortcuts-proxy-automation', title: '利用 iOS 快捷指令实现连接特定 Wi-Fi 自动切换代理或直连状态', intent: '进阶用法' },
        ],
      },
      {
        slug: 'network-dns',
        name: '网络与DNS设置',
        desc: '涵盖 iOS 无线局域网自定义 DNS、私有 Wi-Fi 地址、iCloud 专用代理冲突排查。',
        keywords: ['iOS DNS设置', 'iCloud专用代理', 'iPhone Wi-Fi设置'],
        plans: [
          { slug: 'ios-private-relay-vs-proxy-conflict', title: '开启 iCloud 专用代理（Private Relay）与本地代理客户端冲突吗？', intent: '网络原理' },
          { slug: 'ios-wifi-manual-dns-doh-setup', title: 'iPhone 无线局域网自定义 DNS 与运营商 5G 切换断流优化建议', intent: '网络配置' },
          { slug: 'ios-localsend-local-network-permission', title: 'iOS 使用 LocalSend 或 NAS 时提示找不到设备：开启“本地网络”权限指南', intent: '网络排障' },
        ],
      },
      {
        slug: 'privacy-security',
        name: '隐私与安全',
        desc: '围绕 Apple ID 双重认证、App 跟踪透明度、自动填充密码接管与剪贴板隐私进行加固。',
        keywords: ['iOS隐私保护', 'Apple ID安全', 'iPhone密码填充'],
        plans: [
          { slug: 'ios-apple-id-2fa-recovery-key', title: '保护核心数字身份：Apple ID 双重认证、防锁机原则与恢复联系人设置', intent: '安全加固' },
          { slug: 'ios-bitwarden-autofill-passkey', title: '在 iPhone 上用 Bitwarden 替代原生密码填充与同步跨平台通行密钥（Passkey）', intent: '隐私配置' },
          { slug: 'ios-app-tracking-location-audit', title: 'iOS 隐私设置巡检：关闭跨应用跟踪、精简精确位置与相册部分访问权限', intent: '隐私保护' },
        ],
      },
      {
        slug: 'device-management',
        name: '设备管理',
        desc: '讲解 VPN 与设备管理描述文件核查、电池健康充电优化与多设备接力协同边界。',
        keywords: ['iOS设备管理', '描述文件安全', 'iPhone电池管理'],
        plans: [
          { slug: 'ios-vpn-profile-management-audit', title: '检查 iPhone“VPN 与设备管理”列表：如何识别并删除可疑企业证书描述文件', intent: '设备安全' },
          { slug: 'ios-battery-background-refresh-tuning', title: 'iPhone 续航优化与后台 App 刷新设置：哪些效率工具需要保留后台同步', intent: '设备优化' },
          { slug: 'ios-icloud-drive-obsidian-sync', title: 'iOS 与 Mac/Windows 之间通过 iCloud、Git 或 WebDAV 同步 Obsidian 笔记方案', intent: '多端协同' },
        ],
      },
      {
        slug: 'software-tutorials',
        name: '软件使用教程',
        desc: '聚焦 Bitwarden、Obsidian、LocalSend 与正规 AI 官方应用在 iPhone 上的日常实操教程。',
        keywords: ['iOS软件教程', 'iPhone效率软件', 'LocalSend iOS'],
        plans: [
          { slug: 'ios-localsend-photo-video-transfer', title: 'iPhone 用 LocalSend 原画质无线传照片给 Windows/Mac 电脑完整教程', intent: '使用教程' },
          { slug: 'ios-obsidian-mobile-quick-capture', title: 'iPhone 移动端 Obsidian 随手记配置：工具栏定制与离线仓库管理', intent: '使用教程' },
          { slug: 'ios-ai-official-apps-login-guide', title: 'iPhone 安装与使用 ChatGPT、Claude 官方 iOS 客户端的合规网络与账号要点', intent: '使用教程' },
        ],
      },
    ],
  },
  {
    slug: 'android',
    name: 'Android',
    existingSwIds: ['os-android-install-battery', 'bitwarden-onboarding', 'sing-box-intro', 'localsend-guide'],
    existingBlogSlugs: ['mobile-ios-android-guide'],
    relatedColumns: ['sing-box', 'clash-meta', 'bitwarden', 'obsidian', 'localsend'],
    categories: [
      {
        slug: 'troubleshooting',
        name: '常见问题与故障排查',
        desc: '解决安卓锁屏代理断连、APK 安装拦截、厂商系统杀后台与局域网传输失败等痛点。',
        keywords: ['Android代理断连', '安卓杀后台排查', 'APK安装失败'],
        plans: [
          { slug: 'android-lockscreen-proxy-killed-fix', title: '安卓手机锁屏几分钟代理就自动断连？各品牌后台保活与电池白名单设置', intent: '故障排查' },
          { slug: 'android-apk-signature-conflict-fix', title: 'Android 安装开源代理客户端提示“签名冲突”或“解析包错误”原因排查', intent: '故障排查' },
          { slug: 'android-hotspot-proxy-sharing-issue', title: '安卓开启个人热点时如何让连接热点的设备也走代理或排查断网', intent: '网络排障' },
        ],
      },
      {
        slug: 'install-uninstall',
        name: '软件安装与卸载',
        desc: '强调从 GitHub Releases / F-Droid / Google Play 获取正版 APK，并校验 SHA256 与 ABI 架构。',
        keywords: ['Android开源下载', 'APK架构arm64', 'F-Droid教程'],
        plans: [
          { slug: 'android-github-fdroid-apk-verify', title: '拒绝安卓盗版软件：从 GitHub 与 F-Droid 获取 APK 并核对 arm64-v8a 架构', intent: '安装安全' },
          { slug: 'android-play-store-vs-sideload', title: 'Google Play 与本地侧载安装包的版本签名差异及覆盖更新注意事项', intent: '安装教程' },
          { slug: 'android-clean-uninstall-obb-data', title: 'Android 彻底卸载大型应用并清理遗留下载目录与无效分身数据指南', intent: '卸载清理' },
        ],
      },
      {
        slug: 'proxy-client',
        name: '代理客户端配置',
        desc: '覆盖 sing-box for Android、v2rayNG 与 Clash Meta for Android 的分应用代理与 VLESS 配置。',
        keywords: ['Android代理客户端', 'v2rayNG教程', 'sing-box安卓'],
        plans: [
          { slug: 'android-v2rayng-singbox-comparison', title: 'Android 开源代理客户端对比：sing-box、v2rayNG 与 Clash Meta 内核特点', intent: '客户端选型' },
          { slug: 'android-per-app-proxy-split-tunnel', title: '安卓代理“分应用代理（白名单/黑名单）”实战：银行软件直连与 AI 走代理', intent: '配置教程' },
          { slug: 'android-vless-reality-subscription-import', title: 'Android 客户端导入 VLESS 机场订阅、设置真连接测速与绕过局域网配置', intent: '配置教程' },
        ],
      },
      {
        slug: 'network-dns',
        name: '网络与DNS设置',
        desc: '解析 Android“私人 DNS（Private DNS）”与本地代理客户端 DNS 拦截之间的配合与冲突排查。',
        keywords: ['Android私人DNS', '安卓DoT设置', '安卓IPv6代理'],
        plans: [
          { slug: 'android-private-dns-vs-proxy-clash', title: 'Android 系统设置里的“私人 DNS”开着会导致代理分流失效吗？', intent: '网络原理' },
          { slug: 'android-ipv6-leak-and-dual-stack', title: '安卓移动数据 IPv6 环境下代理规则不生效或部分 App 加载慢的排查方法', intent: '网络排障' },
          { slug: 'android-wifi-static-ip-dns-setup', title: 'Android 连接家庭旁路由或自定义局域网网关时的静态 IP 与 DNS 配置', intent: '网络配置' },
        ],
      },
      {
        slug: 'permissions-background',
        name: '权限与后台管理',
        desc: '梳理“始终开启 VPN”、自启动权限、多任务锁定、通知栏常驻保活与无障碍服务安全。',
        keywords: ['Android后台保活', '始终开启VPN', '安卓权限管理'],
        plans: [
          { slug: 'android-always-on-vpn-keepalive', title: '如何配置 Android“始终开启的 VPN”与无限制电池优化确保全天稳定在线', intent: '权限设置' },
          { slug: 'android-oem-autostart-lock-app', title: '常见国产安卓系统（小米/OPPO/vivo/华为）关闭省电拦截与任务锁定位置汇总', intent: '后台管理' },
          { slug: 'android-accessibility-permission-safety', title: '安卓密码管理器自动填充与无障碍权限的安全边界：只授予可信开源软件', intent: '权限安全' },
        ],
      },
      {
        slug: 'system-optimization',
        name: '系统优化',
        desc: '理性优化安卓通知推送、关闭系统广告推荐、精简预装软件（ADB 停用）与存储整理。',
        keywords: ['Android系统优化', 'ADB停用预装', '安卓省电优化'],
        plans: [
          { slug: 'android-disable-system-ads-safely', title: '不刷机也能清爽用安卓：安全关闭各品牌系统内置广告推荐与内容推送', intent: '系统优化' },
          { slug: 'android-adb-pm-disable-bloatware', title: '使用电脑 ADB 工具安全停用非核心预装应用（pm disable-user）而不影响系统更新', intent: '系统调优' },
          { slug: 'android-storage-cache-wechat-cleanup', title: 'Android 手机存储空间告急：安全清理聊天缓存与相册缩略图索引而不误删文件', intent: '空间优化' },
        ],
      },
      {
        slug: 'privacy-security',
        name: '安全与隐私',
        desc: '覆盖 Play Protect 校验、限制应用剪贴板读取、照片位置信息抹除与 Bitwarden 安卓端安全配置。',
        keywords: ['Android安全隐私', '安卓密码自动填充', '剪贴板隐私'],
        plans: [
          { slug: 'android-bitwarden-autofill-biometric', title: 'Android 端启用 Bitwarden 生物识别解锁与系统级自动填充服务设置教程', intent: '安全配置' },
          { slug: 'android-clipboard-photo-exif-privacy', title: '防止敏感订阅链接与密码被后台偷窥：管理安卓剪贴板通知与照片位置权限', intent: '隐私保护' },
          { slug: 'android-usb-debugging-risk-checklist', title: '开启开发者选项与 USB 调试后的安全收尾：公共充电桩防数据劫持提醒', intent: '安全加固' },
        ],
      },
      {
        slug: 'software-tutorials',
        name: '软件使用教程',
        desc: '汇聚 Android 端 LocalSend 文件互传、Obsidian 移动端同步与开源软件实用工作流。',
        keywords: ['Android软件教程', '安卓LocalSend', '安卓Obsidian'],
        plans: [
          { slug: 'android-localsend-fast-transfer-guide', title: '安卓手机用 LocalSend 向 Windows/Mac 批量传输大文件的完整操作步骤', intent: '使用教程' },
          { slug: 'android-obsidian-git-foldersync', title: 'Android 端 Obsidian 笔记库同步方案对比：官方 Sync、WebDAV 与 Git 工具', intent: '使用教程' },
          { slug: 'android-termux-git-ssh-basics', title: '在安卓手机使用 Termux 运行基础 Git 与 SSH 维护工具入门指南', intent: '进阶教程' },
        ],
      },
    ],
  },
  {
    slug: 'ipados',
    name: 'iPadOS',
    existingSwIds: ['os-ipados-productivity', 'bitwarden-onboarding', 'obsidian-sync-guide', 'localsend-guide'],
    existingBlogSlugs: ['mobile-ios-android-guide'],
    relatedColumns: ['sing-box', 'bitwarden', 'obsidian', 'localsend'],
    categories: [
      {
        slug: 'troubleshooting',
        name: '常见问题与故障排查',
        desc: '解决 iPad 分屏或台前调度下网络断流、外接键鼠快捷键冲突与多端笔记同步延迟。',
        keywords: ['iPadOS故障排查', 'iPad断网排查', 'iPad同步冲突'],
        plans: [
          { slug: 'ipados-stage-manager-proxy-drop', title: 'iPad 开启台前调度或外接显示器时后台应用网络中断的排查方法', intent: '故障排查' },
          { slug: 'ipados-external-keyboard-ime-fix', title: 'iPadOS 连接妙控键盘或第三方蓝牙键盘时的输入法切换与快捷键冲突解决', intent: '故障排查' },
          { slug: 'ipados-obsidian-icloud-sync-stuck', title: 'iPad 上 Obsidian 读取 iCloud 仓库卡在“正在等待”或出现冲突副本排查', intent: '故障排查' },
        ],
      },
      {
        slug: 'install-uninstall',
        name: '软件安装与卸载',
        desc: '区分 iPad 专属大屏适配应用与 iPhone 兼容放大版软件，规范商店下载与空间管理。',
        keywords: ['iPadOS应用安装', 'iPad适配软件', 'iPad存储清理'],
        plans: [
          { slug: 'ipados-native-ipad-apps-vs-iphone', title: 'iPadOS 选软件避坑：如何识别真正适配大屏横屏分屏的 iPad 原生应用', intent: '安装指南' },
          { slug: 'ipados-safari-pwa-web-apps', title: '把常用 AI 工具添加到 iPad 桌面（PWA 网页应用）：像原生客户端一样全屏运行', intent: '安装教程' },
          { slug: 'ipados-storage-cleanup-large-docs', title: 'iPad 128GB/256GB 空间优化：清理视频剪辑缓存与浏览器离线下载包', intent: '系统管理' },
        ],
      },
      {
        slug: 'proxy-client',
        name: '代理客户端配置',
        desc: '针对 iPad 大屏阅读与学术研究场景，配置合规代理客户端的分流规则与按需连接。',
        keywords: ['iPad代理配置', 'iPadOS科学上网客户端', 'iPad规则分流'],
        plans: [
          { slug: 'ipados-proxy-client-setup-guide', title: 'iPadOS 代理客户端配置指南：导入订阅、规则分流与大屏界面管理', intent: '配置教程' },
          { slug: 'ipados-on-demand-vpn-academic', title: '利用按需连接（On Demand）规则让 iPad 在校园网与家庭 Wi-Fi 自动切换策略', intent: '进阶配置' },
          { slug: 'ipados-splitview-browser-ai-workflow', title: 'iPad 分屏左手 PDF 文献 + 右手 AI 工具的稳定分流配置建议', intent: '效率配置' },
        ],
      },
      {
        slug: 'network-dns',
        name: '网络与DNS设置',
        desc: '覆盖 iPad Wi-Fi 与蜂窝版网络切换、局域网共享访问（SMB）及自定义 DNS 排查。',
        keywords: ['iPadOS网络设置', 'iPad SMB局域网', 'iPad DNS配置'],
        plans: [
          { slug: 'ipados-files-app-smb-nas-connect', title: '用 iPadOS 自带“文件”App 连接电脑共享文件夹或家庭 NAS 的局域网设置', intent: '网络配置' },
          { slug: 'ipados-wifi-dns-and-proxy-bypass', title: 'iPad 连接企业或高校认证 Wi-Fi 时代理软件导致认证页弹不出来的解决办法', intent: '网络排障' },
          { slug: 'ipados-usb-c-ethernet-adapter-guide', title: 'iPad Pro/Air 通过 USB-C 扩展坞直连有线网口（千兆以太网）与 DNS 配置', intent: '网络扩展' },
        ],
      },
      {
        slug: 'multitasking-optimization',
        name: '多任务与系统优化',
        desc: '深入讲解 Slide Over 侧拉、Split View 分屏、台前调度内存分配与 Apple Pencil 延迟优化。',
        keywords: ['iPadOS台前调度', 'iPad分屏多任务', 'iPadOS优化'],
        plans: [
          { slug: 'ipados-split-view-slide-over-mastery', title: 'iPadOS 高效多任务：Split View、Slide Over 与台前调度（Stage Manager）适用场景', intent: '系统教程' },
          { slug: 'ipados-external-display-extended-mode', title: 'M 系列芯片 iPad 外接 4K 显示器开启“扩展桌面”与常见分辨率适配技巧', intent: '系统优化' },
          { slug: 'ipados-battery-pencil-standby-tuning', title: '延长 iPad 生产力续航：控制高刷显示、蓝牙外设与后台刷新耗电', intent: '系统优化' },
        ],
      },
      {
        slug: 'permissions-security',
        name: '权限与安全',
        desc: '覆盖面容/触控 ID 锁屏、引导式访问、外部存储读写权限与密码管理器自动填充。',
        keywords: ['iPadOS安全设置', 'iPad隐私权限', 'iPad Bitwarden'],
        plans: [
          { slug: 'ipados-bitwarden-split-autofill', title: 'iPadOS 上配置 Bitwarden 浏览器扩展与系统密码自动填充安全指南', intent: '安全配置' },
          { slug: 'ipados-guided-access-presentation-lock', title: 'iPad 外借或给他人展示文档时如何用“引导式访问”锁定单一应用防乱翻', intent: '隐私保护' },
          { slug: 'ipados-usb-external-drive-privacy', title: 'iPad 外接移动固态硬盘读写权限与敏感工作目录加密归档建议', intent: '安全加固' },
        ],
      },
      {
        slug: 'software-tutorials',
        name: '软件使用教程',
        desc: '汇总 iPad 上 Obsidian 知识库、LocalSend 无线传文件与云端轻量开发/阅读实战。',
        keywords: ['iPad软件教程', 'iPad Obsidian', 'iPad LocalSend'],
        plans: [
          { slug: 'ipados-obsidian-pencil-note-workflow', title: 'iPadOS Obsidian 结合手写批注 PDF 与分屏摘录的知识管理实战', intent: '使用教程' },
          { slug: 'ipados-localsend-airdrop-alternative', title: 'iPad 与 Windows 电脑跨生态互传大文件：LocalSend 安装与传输实测步骤', intent: '使用教程' },
          { slug: 'ipados-notebooklm-research-tablet', title: '用 iPad 搭配 NotebookLM 与 Perplexity 构建移动学术阅读工作台', intent: '使用教程' },
        ],
      },
    ],
  },
];

const softwareDefinitions = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    existingSwIds: ['clash-verge-rev-setup', 'clash-verge-rev-script', 'clash-verge-rev-win-troubleshooting'],
    categories: [
      { slug: 'troubleshooting', name: '常见问题与故障排查', desc: '解决订阅更新超时、核心启动失败、系统代理残留与局域网无法发现设备等常见问题。', plans: [
        { slug: 'cvr-core-start-failed-port-fix', title: 'Clash Verge Rev 提示核心启动失败或端口 7897 被占用排查指南', intent: '故障排查' },
        { slug: 'cvr-subscription-fetch-error-fix', title: 'Clash Verge Rev 订阅拉取报 TLS/timeout 错误的直连更新与 UA 排查', intent: '故障排查' },
      ]},
      { slug: 'install-uninstall', name: '软件安装与卸载', desc: '提供 Windows/macOS/Linux 官方 GitHub Releases 下载校验、安装与卸载清理服务步骤。', plans: [
        { slug: 'cvr-official-github-install-verify', title: 'Clash Verge Rev 三平台官方安装包下载与 SHA256 校验规范', intent: '安装教程' },
        { slug: 'cvr-clean-uninstall-service-mode', title: 'Clash Verge Rev 卸载前如何正确停用 Service Mode 与清理配置目录', intent: '卸载清理' },
      ]},
      { slug: 'subscription-sync', name: '订阅导入与更新', desc: '讲解一键导入、手动 URL 导入、自动更新间隔与本地备份订阅的方法。', plans: [
        { slug: 'cvr-import-subscription-auto-update', title: 'Clash Verge Rev 订阅导入完整操作与定时自动更新防覆盖设置', intent: '配置教程' },
        { slug: 'cvr-local-backup-profile-export', title: '更换电脑前如何迁移 Clash Verge Rev 全部订阅卡片与自定义规则', intent: '使用教程' },
      ]},
      { slug: 'proxy-rules', name: '代理规则配置', desc: '演示使用 Script 与 Merge 覆写脚本添加 AI 工具分流组、直连域名与去广告规则。', plans: [
        { slug: 'cvr-merge-yaml-custom-rules', title: '使用 Clash Verge Rev 全局 Merge 覆写为 Claude 与 GitHub 单独分组', intent: '规则配置' },
        { slug: 'cvr-javascript-script-node-filter', title: 'Clash Verge Rev 扩展脚本 Script 入门：按地区正则筛选低倍率节点', intent: '进阶配置' },
      ]},
      { slug: 'tun-system-proxy', name: 'TUN与系统代理', desc: '对比系统代理与 Wintun 虚拟网卡差异，讲解服务模式安装与 UWP 回环豁免。', plans: [
        { slug: 'cvr-service-mode-tun-setup', title: 'Clash Verge Rev 安装系统服务并开启 TUN 虚拟网卡完整图解', intent: '配置教程' },
        { slug: 'cvr-uwp-loopback-bypass-lan', title: '开启系统代理后解除微软商店 UWP 回环限制与绕过局域网设置', intent: '网络配置' },
      ]},
      { slug: 'dns-network', name: 'DNS与网络配置', desc: '讲解 Fake-IP 与 Redir-Host 差异、内置 DNS 覆写及关闭浏览器安全 DNS 的必要性。', plans: [
        { slug: 'cvr-fakeip-vs-redirhost-dns', title: 'Clash Verge Rev 中 Fake-IP 与 Redir-Host 模式有什么区别？应该怎么选', intent: '技术对比' },
        { slug: 'cvr-custom-doh-dot-upstream', title: '配置 Clash Verge Rev 加密上游 DNS 防止本地解析污染与泄露', intent: '安全配置' },
      ]},
      { slug: 'tutorials', name: '软件使用教程', desc: '汇总延迟测速、URL-Test 自动测速组、日志实时抓包与快捷键高效用法。', plans: [
        { slug: 'cvr-url-test-latency-settings', title: '如何设置 Clash Verge Rev 真连接测速地址与自动测速容差阈值', intent: '使用教程' },
        { slug: 'cvr-connections-logs-debug', title: '学会看 Clash Verge Rev“连接”与“日志”面板：三步判断流量走直连还是代理', intent: '排障进阶' },
      ]},
    ],
  },
  {
    slug: 'clash-meta',
    name: 'Clash.Meta (Mihomo)',
    existingSwIds: ['clash-meta-core', 'clash-meta-systemd', 'clash-meta-windows-kernel'],
    categories: [
      { slug: 'troubleshooting', name: '常见问题与故障排查', desc: '排查 Mihomo 内核启动报错、GeoIP/Geosite 数据库下载失败与内存占用过高问题。', plans: [
        { slug: 'mihomo-geodata-download-fail-fix', title: 'Mihomo 内核提示 GeoIP.dat / GeoSite.dat 下载失败的手动替换与镜像配置', intent: '故障排查' },
        { slug: 'mihomo-config-yaml-syntax-check', title: '使用 mihomo -t 验证 YAML 配置文件语法错误与端口冲突', intent: '故障排查' },
      ]},
      { slug: 'core-install', name: '内核安装与切换', desc: '讲解 MetaCubeX 官方仓库二进制下载、Alpha 与正式版差异以及客户端内切换内核方式。', plans: [
        { slug: 'mihomo-official-binary-releases', title: 'MetaCubeX Mihomo 官方发布版本区分：v1/v2/v3 指令集与各平台对应包', intent: '安装教程' },
        { slug: 'mihomo-upgrade-rollback-strategy', title: '客户端内升级 Mihomo 内核后出现异常如何安全回退稳定版本', intent: '维护教程' },
      ]},
      { slug: 'yaml-rulesets', name: 'YAML配置与规则集', desc: '解析 rule-providers 远程规则集、MRS 二进制规则格式与 GEOSITE 匹配优先级。', plans: [
        { slug: 'mihomo-mrs-binary-ruleset-guide', title: 'Mihomo 新一代 MRS 二进制规则集（Rule-Providers）原理与低内存配置', intent: '配置教程' },
        { slug: 'mihomo-sniffer-domain-sniffing', title: '理解 Mihomo 域名嗅探（Sniffer）机制与解决 BT/局域网误嗅探问题', intent: '进阶配置' },
      ]},
      { slug: 'protocols', name: '协议支持（VLESS/Reality）', desc: '详细介绍 Mihomo 对 VLESS、XTLS-Vision、Reality、Hysteria2 与 TUIC 的完整参数支持。', plans: [
        { slug: 'mihomo-vless-reality-fields', title: 'Mihomo 配置文件中 VLESS + Reality 与 XTLS-Vision 关键字段核对说明', intent: '协议解析' },
        { slug: 'mihomo-udp-quic-hysteria2-tuning', title: '在 Mihomo 中启用 Hysteria2 与 UDP 转发时的端口跳跃与带宽参数规范', intent: '协议配置' },
      ]},
      { slug: 'service-panel', name: '系统服务与面板', desc: '讲解 Linux systemd 守护进程部署以及 Metacubexd / Yacd Web 控制面板挂载。', plans: [
        { slug: 'mihomo-metacubexd-webui-setup', title: '为 Mihomo 内核挂载 Metacubexd 网页管理面板与设置 external-controller 密钥', intent: '服务配置' },
        { slug: 'mihomo-linux-cap-net-admin', title: 'Linux 非 root 用户运行 Mihomo TUN 模式：赋予 cap_net_admin 最小权限', intent: '安全配置' },
      ]},
      { slug: 'tutorials', name: '使用教程', desc: '汇总策略组（url-test / fallback / load-balance）选型与真实分流日志验证技巧。', plans: [
        { slug: 'mihomo-proxy-groups-strategy', title: 'Mihomo 策略组选型指南：select、url-test 与 fallback 各自适合什么场景', intent: '使用教程' },
        { slug: 'mihomo-dns-nameserver-fallback', title: '理解 Mihomo DNS 分流中的 nameserver、fallback 与 fake-ip-filter 作用', intent: '配置教程' },
      ]},
    ],
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    existingSwIds: ['sing-box-intro', 'sing-box-linux-server', 'sing-box-troubleshooting', 'sing-box-windows-config'],
    categories: [
      { slug: 'troubleshooting', name: '常见问题与故障排查', desc: '排查 sing-box 1.11/1.12 配置字段废弃、DNS 回环死锁及 TUN 路由冲突问题。', plans: [
        { slug: 'singbox-deprecated-field-migration', title: 'sing-box 升级大版本后提示配置字段废弃（deprecated）如何对照迁移', intent: '故障排查' },
        { slug: 'singbox-dns-loop-timeout-fix', title: '解决 sing-box 常见 DNS 解析环路与局域网无法互通排障步骤', intent: '故障排查' },
      ]},
      { slug: 'install-deploy', name: '软件安装与部署', desc: '覆盖 Windows、macOS、Linux、iOS 与 Android 各平台官方获取渠道与命令行部署。', plans: [
        { slug: 'singbox-official-clients-matrix', title: 'sing-box 全平台官方客户端（GUI 与 CLI）获取渠道与系统要求汇总', intent: '安装教程' },
        { slug: 'singbox-apt-rpm-source-install', title: 'Linux 服务器通过官方仓库安装与自动升级 sing-box 二进制包指南', intent: '部署教程' },
      ]},
      { slug: 'json-config', name: 'JSON配置文件', desc: '剖析 sing-box 统一 JSON 架构（log、dns、inbounds、outbounds、route、experimental）。', plans: [
        { slug: 'singbox-json-skeleton-explained', title: '看懂 sing-box 标准 JSON 配置结构：五大核心模块职责一图梳理', intent: '配置入门' },
        { slug: 'singbox-check-format-cli', title: '使用 sing-box check 与 sing-box format 在上线前验证配置文件合法性', intent: '工具使用' },
      ]},
      { slug: 'inbounds-outbounds', name: '入站与出站配置', desc: '详解 tun、mixed、socks 入站与 vless、hysteria2、direct、block 出站参数写法。', plans: [
        { slug: 'singbox-tun-mixed-inbound-setup', title: 'sing-box 配置 tun 虚拟网卡与 mixed 混合端口监听的标准参数说明', intent: '配置教程' },
        { slug: 'singbox-vless-reality-outbound', title: 'sing-box vless 出站配置 tls、reality 与 multiplex 多路复用参数解析', intent: '协议配置' },
      ]},
      { slug: 'route-rules', name: '路由与分流规则', desc: '围绕 SRS 二进制规则集（rule_set）、sniff 协议探测与 clash_mode 切换进行实战。', plans: [
        { slug: 'singbox-srs-rule-set-guide', title: 'sing-box rule_set 远程与本地 .srs 二进制规则集高效分流实践', intent: '分流配置' },
        { slug: 'singbox-auto-detect-interface', title: '在路由模块启用 auto_detect_interface 与 is_private 绕过局域网规则', intent: '路由教程' },
      ]},
      { slug: 'dns-config', name: 'DNS配置', desc: '讲解 servers、rules、final、fakeip 与 strategy（prefer_ipv4/ipv6_only）防泄露写法。', plans: [
        { slug: 'singbox-dns-servers-rules-guide', title: 'sing-box DNS 分流核心逻辑：local 与 remote 解析服务器及 rules 匹配顺序', intent: 'DNS配置' },
        { slug: 'singbox-fakeip-independent-cache', title: 'sing-box 开启 FakeIP 时如何配合 rule_set 避免国内域名误解析', intent: 'DNS进阶' },
      ]},
      { slug: 'service-management', name: '服务管理与故障排查', desc: '讲解 systemd 守护进程、Clash API 面板接入与实时连接追踪。', plans: [
        { slug: 'singbox-systemd-clash-api-panel', title: 'Linux 服务器使用 systemd 托管 sing-box 并开启 Clash API 面板监控', intent: '服务管理' },
        { slug: 'singbox-log-level-debug-trace', title: '利用 sing-box debug 日志追踪单条请求命中的路由规则与出站标签', intent: '故障排查' },
      ]},
    ],
  },
  {
    slug: 'bitwarden',
    name: 'Bitwarden',
    existingSwIds: ['bitwarden-onboarding', 'bitwarden-troubleshooting', 'bitwarden-windows-hello-passkey'],
    categories: [
      { slug: 'account-auth', name: '账户注册与登录', desc: '区分 US 与 EU 官方服务器区域、主密码强度设计以及两步验证恢复码保存。', plans: [
        { slug: 'bitwarden-us-vs-eu-region-register', title: '注册 Bitwarden 时选 US 还是 EU 服务器？数据区差异与主密码设计规范', intent: '注册入门' },
        { slug: 'bitwarden-2fa-recovery-code-backup', title: 'Bitwarden 开启 TOTP 两步验证与必须离线备份恢复代码的操作指南', intent: '账号安全' },
      ]},
      { slug: 'install-sync', name: '软件安装与同步', desc: '覆盖桌面客户端、浏览器扩展、iOS/Android App 下载渠道与跨端即时同步检查。', plans: [
        { slug: 'bitwarden-multi-device-install-sync', title: 'Bitwarden 全平台官方客户端与浏览器扩展安装及手动强制同步方法', intent: '安装同步' },
        { slug: 'bitwarden-sync-delay-proxy-check', title: 'Bitwarden 修改密码后其他设备不同步？WebSocket 推送与网络代理排查', intent: '故障排查' },
      ]},
      { slug: 'vault-management', name: '密码库管理', desc: '讲解文件夹分类、URI 精确匹配规则、安全笔记存放 API 密钥与 CSV 安全迁移。', plans: [
        { slug: 'bitwarden-uri-match-detection', title: 'Bitwarden URI 匹配规则（基础域/主机/完全匹配）详解，避免误填充子域名', intent: '功能配置' },
        { slug: 'bitwarden-import-from-chrome-cleanup', title: '将 Chrome/Edge 浏览器保存的密码安全导入 Bitwarden 并清空浏览器明文库', intent: '迁移教程' },
      ]},
      { slug: 'autofill', name: '自动填充配置', desc: '针对 Windows/macOS 浏览器、iOS 系统填充与 Android 无障碍填充提供实操步骤。', plans: [
        { slug: 'bitwarden-browser-shortcut-autofill', title: '使用 Ctrl+Shift+L 快捷键安全触发 Bitwarden 填充，远离不安全的页面加载自动填充', intent: '使用教程' },
        { slug: 'bitwarden-passkey-cross-platform', title: '用 Bitwarden 存储与跨平台同步网站通行密钥（Passkey）实操指南', intent: '进阶功能' },
      ]},
      { slug: 'security-privacy', name: '安全与隐私', desc: '解析 KDF 算法（Argon2id）、锁定超时设置、Emergency Access 紧急联系人与自托管边界。', plans: [
        { slug: 'bitwarden-argon2id-kdf-tuning', title: 'Bitwarden 加密设置进阶：将 PBKDF2 升级为 Argon2id 提升抗暴力破解能力', intent: '安全加固' },
        { slug: 'bitwarden-vault-timeout-pin-hello', title: '平衡安全与便利：Bitwarden 密码库锁定超时、PIN 码与生物识别配置', intent: '安全配置' },
      ]},
      { slug: 'faq', name: '常见问题', desc: '解答主密码遗忘后果、免费版与高级版（\$10/年）差异及自托管 Vaultwarden 提示。', plans: [
        { slug: 'bitwarden-free-vs-premium-features', title: 'Bitwarden 免费版够用吗？个人免费版与 10 美元/年高级版核心功能对比', intent: '选型对比' },
        { slug: 'bitwarden-forgot-master-password-facts', title: '忘记 Bitwarden 主密码还能找回吗？零知识加密架构下的真实风险与预防', intent: '常见问题' },
      ]},
      { slug: 'tutorials', name: '使用教程', desc: '实战演示用 Bitwarden 密码生成器、独立 TOTP 验证器与安全分享 Send 功能。', plans: [
        { slug: 'bitwarden-password-generator-passphrase', title: '如何用 Bitwarden 生成高熵随机密码与易记密码短语（Passphrase）', intent: '使用教程' },
        { slug: 'bitwarden-send-encrypted-text-share', title: '使用 Bitwarden Send 加密分享一次性订阅信息或文本链接（支持阅后即焚）', intent: '使用教程' },
      ]},
    ],
  },
  {
    slug: 'docker-desktop',
    name: 'Docker Desktop',
    existingSwIds: ['docker-desktop-setup', 'docker-desktop-troubleshooting', 'docker-desktop-windows-disk'],
    categories: [
      { slug: 'troubleshooting', name: '常见问题与故障排查', desc: '解决 Docker Engine failed to start、端口映射冲突与镜像拉取 EOF 超时报错。', plans: [
        { slug: 'docker-engine-failed-to-start-fix', title: 'Docker Desktop 启动卡在 Starting the Docker Engine 或报 WSL 错误排查', intent: '故障排查' },
        { slug: 'docker-pull-tls-timeout-proxy-fix', title: 'docker pull 拉取镜像报 TLS timeout 或连接被重置时的代理核查步骤', intent: '故障排查' },
      ]},
      { slug: 'install-virtualization', name: '安装与虚拟化后端', desc: '对比 Windows WSL2 vs Hyper-V 与 macOS Apple Virtualization vs VirtioFS 性能差异。', plans: [
        { slug: 'docker-wsl2-vs-hyperv-macos-virtiofs', title: 'Docker Desktop 后端引擎选择：Windows WSL2 与 macOS VirtioFS 实测定位', intent: '安装配置' },
        { slug: 'docker-desktop-license-terms-note', title: 'Docker Desktop 个人免费使用范围与企业商业许可条款核对说明', intent: '合规说明' },
      ]},
      { slug: 'images-containers', name: '镜像与容器管理', desc: '讲解常用容器生命周期命令、数据卷（Volume）持久化与无效镜像空间清理。', plans: [
        { slug: 'docker-volume-bind-mount-guide', title: 'Docker 数据卷（Volume）与本地目录挂载（Bind Mount）使用边界与权限提示', intent: '使用教程' },
        { slug: 'docker-system-prune-safe-cleanup', title: '安全清理 Docker 悬空镜像与构建缓存：docker system prune 使用注意事项', intent: '系统维护' },
      ]},
      { slug: 'network-proxy', name: '网络与代理配置', desc: '指导在 Docker Desktop Settings -> Resources -> Proxies 正确填写宿主机代理端口。', plans: [
        { slug: 'docker-desktop-gui-proxy-settings', title: '在 Docker Desktop 图形界面配置 HTTP/HTTPS 代理加速拉取与容器内构建', intent: '网络配置' },
        { slug: 'docker-container-access-host-proxy', title: '容器内部访问宿主机服务与代理：host.docker.internal 原理与端口放行', intent: '网络配置' },
      ]},
      { slug: 'disk-resource', name: '磁盘与资源优化', desc: '覆盖 Windows 虚拟磁盘迁移至 D 盘、.wslconfig 内存限制与 macOS 磁盘配额调整。', plans: [
        { slug: 'docker-desktop-disk-image-resize', title: '控制 Docker.raw / ext4.vhdx 体积膨胀：设置虚拟磁盘上限与回收空闲块', intent: '系统优化' },
        { slug: 'docker-wslconfig-vmmem-limit', title: '配合 .wslconfig 限制 Docker Desktop 后台 Vmmem 内存与 CPU 核数', intent: '性能调优' },
      ]},
      { slug: 'compose', name: 'Compose开发实战', desc: '演示使用 docker-compose.yml 编排多容器本地开发环境与环境变量隔离。', plans: [
        { slug: 'docker-compose-v2-dev-workflow', title: 'Docker Compose v2 本地多容器编排实战：网络互通、健康检查与 .env 管理', intent: '实战教程' },
        { slug: 'docker-dockerfile-multistage-cache', title: 'Dockerfile 多阶段构建与构建缓存优化：显著缩小镜像体积', intent: '开发进阶' },
      ]},
    ],
  },
  {
    slug: 'git',
    name: 'Git',
    existingSwIds: ['git-setup-proxy', 'git-troubleshooting', 'git-windows-crlf-credential'],
    categories: [
      { slug: 'troubleshooting', name: '常见问题与故障排查', desc: '解决 SSL certificate problem、SSH port 22 timeout 与大仓库 clone 断流问题。', plans: [
        { slug: 'git-ssl-gnutls-recv-error-fix', title: 'git clone 报错 GnuTLS recv error / OpenSSL SSL_connect 原因定位与修复', intent: '故障排查' },
        { slug: 'git-push-large-pack-timeout-fix', title: 'Git 推送大文件或历史仓库报 RPC failed / HTTP 400 的分步排查思路', intent: '故障排查' },
      ]},
      { slug: 'install-config', name: '安装与环境配置', desc: '指导 Windows Git for Windows、macOS Xcode CLT/Homebrew 与 Linux apt 安装及初始身份配置。', plans: [
        { slug: 'git-init-user-editor-defaultbranch', title: '装好 Git 后必做的五项全局基础配置：user.name、init.defaultBranch 与核心编辑器', intent: '安装配置' },
        { slug: 'git-multiple-accounts-includeif', title: '同一台电脑区分工作与个人 GitHub 账号：利用 includeIf 条件配置自动切换', intent: '进阶配置' },
      ]},
      { slug: 'ssh-credentials', name: 'SSH密钥与凭据管理', desc: '讲解 Ed25519 密钥生成、SSH over 443 绕过端口封锁以及 Git Credential Manager。', plans: [
        { slug: 'git-ed25519-ssh-443-config', title: '生成 Ed25519 SSH 密钥并配置 ssh.github.com:443 解决 22 端口超时', intent: '安全配置' },
        { slug: 'git-credential-manager-pat-guide', title: 'HTTPS 方式推送如何配合 Git Credential Manager 与细粒度访问令牌（PAT）', intent: '凭据管理' },
      ]},
      { slug: 'proxy-config', name: 'HTTP/SOCKS5代理配置', desc: '演示仅为 github.com 域名定向配置 http.proxy，避免影响国内私有 Git 仓库速度。', plans: [
        { slug: 'git-domain-specific-proxy-github', title: '精准代理配置：只为 https://github.com 启用本地代理而直连其他仓库', intent: '网络配置' },
        { slug: 'git-ssh-proxycommand-windows-mac', title: 'Git 走 SSH 协议时如何在 Windows（connect.exe）与 macOS（nc）下配置代理', intent: '网络配置' },
      ]},
      { slug: 'branch-workflow', name: '分支与协作工作流', desc: '涵盖 git status、rebase vs merge、stash 暂存与误提交安全回滚（revert/reset）。', plans: [
        { slug: 'git-merge-vs-rebase-workflow', title: 'Git 协作中的 merge 与 rebase 区别：个人分支整理与团队主干合并规范', intent: '使用教程' },
        { slug: 'git-undo-commit-reset-revert', title: 'Git 常见后悔药：区分 checkout、restore、reset 与已推送提交的 revert', intent: '使用教程' },
      ]},
      { slug: 'crlf-standards', name: '换行符与规范', desc: '解释 Windows CRLF 与 Linux/macOS LF 差异、.gitattributes 锁定与 .gitignore 隐私防护。', plans: [
        { slug: 'git-crlf-lf-gitattributes-rules', title: '跨平台团队告别换行符冲突：core.autocrlf 与仓库级 .gitattributes 最佳实践', intent: '规范配置' },
        { slug: 'git-gitignore-prevent-secret-leak', title: '用 .gitignore 与 pre-commit 防范误将 .env 密钥或机场配置推入公开仓库', intent: '安全规范' },
      ]},
    ],
  },
  {
    slug: 'obsidian',
    name: 'Obsidian',
    existingSwIds: ['obsidian-sync-guide', 'obsidian-troubleshooting', 'obsidian-windows-workflow'],
    categories: [
      { slug: 'troubleshooting', name: '常见问题与故障排查', desc: '解决多端同步冲突文件、第三方插件拖慢启动速度与图片路径丢失破图问题。', plans: [
        { slug: 'obsidian-plugin-slow-startup-debug', title: 'Obsidian 打开越来越慢？启用启动时间分析器定位卡顿社区插件', intent: '故障排查' },
        { slug: 'obsidian-broken-image-links-fix', title: '迁移笔记库后图片全部显示找不到？统一附件文件夹与相对路径修复办法', intent: '故障排查' },
      ]},
      { slug: 'install-vault', name: '软件安装与库初始化', desc: '讲解全平台安装、本地仓库（Vault）目录结构规划与 .obsidian 配置文件夹说明。', plans: [
        { slug: 'obsidian-vault-folder-structure-para', title: '新建 Obsidian 知识库怎么建文件夹？PARA 与扁平双链结构对比建议', intent: '入门规划' },
        { slug: 'obsidian-dot-obsidian-config-explained', title: '揭秘 .obsidian 隐藏目录：哪些配置适合多端同步，哪些设备设置应该忽略', intent: '配置教程' },
      ]},
      { slug: 'multi-device-sync', name: '多端同步方案', desc: '客观对比官方 Obsidian Sync、iCloud（仅苹果生态）、Git 仓库与 WebDAV 同步方案。', plans: [
        { slug: 'obsidian-sync-methods-comparison', title: 'Obsidian 多端同步方案全景对比：官方 Sync、iCloud、Git 与第三方插件边界', intent: '方案选型' },
        { slug: 'obsidian-avoid-onedrive-sync-conflicts', title: '为什么不建议同时混用多个网盘同步 Obsidian 仓库？冲突成因与防丢原则', intent: '避坑指南' },
      ]},
      { slug: 'plugins-workflow', name: '插件与工作流', desc: '精选核心插件与少量高价值社区插件（Templater、Dataview、Obsidian Git）实战用法。', plans: [
        { slug: 'obsidian-core-plugins-daily-notes', title: '不开社区插件也很强：Obsidian 原生“每日笔记、模板、画布与大纲”组合', intent: '使用教程' },
        { slug: 'obsidian-git-auto-backup-setup', title: '用 Obsidian Git 插件实现定时自动提交与多设备拉取，留存完整版本历史', intent: '工作流' },
      ]},
      { slug: 'markdown-attachments', name: '本地Markdown与附件管理', desc: '规范 YAML Frontmatter 属性、双向链接 [[WikiLink]] 与本地图片体积压缩。', plans: [
        { slug: 'obsidian-properties-frontmatter-guide', title: '用好 Obsidian 属性（Properties）面板：给笔记加上标准化标签、来源与状态', intent: '使用教程' },
        { slug: 'obsidian-attachment-webp-compression', title: '防止笔记库膨胀到几十 GB：附件集中存放与本地图片自动转 WebP 压缩', intent: '效率优化' },
      ]},
      { slug: 'security-backup', name: '安全与备份', desc: '说明社区插件安全审计边界、敏感信息脱敏存放与定期离线压缩归档习惯。', plans: [
        { slug: 'obsidian-community-plugin-security', title: '安装 Obsidian 社区插件的安全注意事项：限制模式（Restricted Mode）与源码核查', intent: '安全规范' },
        { slug: 'obsidian-321-local-backup-rule', title: '纯文本笔记也要备份：建立本地硬盘 + 私有 Git 仓库的双重冷热备份习惯', intent: '数据安全' },
      ]},
    ],
  },
  {
    slug: 'localsend',
    name: 'LocalSend',
    existingSwIds: ['localsend-guide', 'localsend-troubleshooting', 'localsend-windows-firewall'],
    categories: [
      { slug: 'troubleshooting', name: '常见问题与故障排查', desc: '排查设备彼此找不到、大文件传到一半中断、路由器 AP 隔离与 TUN 代理拦截。', plans: [
        { slug: 'localsend-cannot-find-device-checklist', title: 'LocalSend 互相搜不到设备？五分钟排查同一局域网、AP 隔离与多播端口', intent: '故障排查' },
        { slug: 'localsend-tun-proxy-bypass-guide', title: '电脑开着 Clash Verge Rev TUN 模式导致 LocalSend 失联的绕过局域网配置', intent: '故障排查' },
      ]},
      { slug: 'install-permissions', name: '全平台安装与权限', desc: '汇总六大平台官方下载入口，以及 iOS“本地网络”权限和 Android 存储权限授权。', plans: [
        { slug: 'localsend-all-platforms-official-links', title: 'LocalSend 六大操作系统官方下载渠道汇总（官网 / Store / GitHub / winget）', intent: '安装教程' },
        { slug: 'localsend-mobile-permissions-setup', title: '手机首次打开 LocalSend 必开的几项权限：iOS 本地网络与安卓文件读写', intent: '权限设置' },
      ]},
      { slug: 'lan-firewall', name: '局域网发现与防火墙', desc: '聚焦 TCP/UDP 53317 端口、Windows 专用网络切换与 macOS 应用防火墙放行。', plans: [
        { slug: 'localsend-53317-port-firewall-rules', title: '详解 LocalSend 使用的 TCP/UDP 53317 端口与 Windows/Linux 防火墙放行规则', intent: '网络配置' },
        { slug: 'localsend-manual-ip-send-trick', title: '组播发现受限时怎么传文件？使用 LocalSend“通过 IP 地址发送”直连技巧', intent: '实用技巧' },
      ]},
      { slug: 'security-encryption', name: '传输安全与加密', desc: '解析 LocalSend 本地 TLS 证书加密、PIN 码验证接收以及公共 Wi-Fi 下的传输风险。', plans: [
        { slug: 'localsend-tls-pin-verification-security', title: 'LocalSend 不用互联网为什么还安全？TLS 本地加密与接收 PIN 码验证设置', intent: '安全配置' },
        { slug: 'localsend-public-wifi-risk-notes', title: '在咖啡厅或学校公共 Wi-Fi 使用 LocalSend 传文件时如何防误发与防偷窥', intent: '隐私注意' },
      ]},
      { slug: 'tutorials', name: '高效传文件教程', desc: '演示文本剪贴板同步、整目录打包发送与跨生态批量传视频照片实战。', plans: [
        { slug: 'localsend-folder-text-share-tutorial', title: '不只是传图片：用 LocalSend 发送整套文件夹、纯文本与一键保存到相册', intent: '使用教程' },
        { slug: 'localsend-wifi-5g-speed-tips', title: '如何让 LocalSend 跑满局域网百兆带宽？连接 5GHz Wi-Fi 与电脑有线网口搭配', intent: '性能优化' },
      ]},
    ],
  },
  {
    slug: 'homebrew',
    name: 'Homebrew',
    existingSwIds: ['homebrew-install', 'homebrew-troubleshooting'],
    categories: [
      { slug: 'troubleshooting', name: '常见问题与故障排查', desc: '解决安装脚本连不上 GitHub、brew update 报错及权限冲突（Permission denied）。', plans: [
        { slug: 'homebrew-install-curl-failed-fix', title: '运行 Homebrew 官方安装脚本提示 Failed to connect to raw.githubusercontent 排查', intent: '故障排查' },
        { slug: 'homebrew-permission-denied-doctor', title: 'Mac 升级系统或迁移后 brew 报权限错误与 brew doctor 警告修复指南', intent: '故障排查' },
      ]},
      { slug: 'install-os', name: 'macOS与Linux安装', desc: '明确说明支持 macOS 与 Linux（WSL2），不支持原生 Windows，并对比不同芯片安装路径。', plans: [
        { slug: 'homebrew-macos-intel-vs-m-series', title: 'macOS Apple Silicon（/opt/homebrew）与 Intel（/usr/local）路径差异与 PATH 配置', intent: '安装配置' },
        { slug: 'homebrew-linux-wsl2-install-guide', title: 'Linux 与 Windows WSL2 子系统下安装 Linuxbrew 的依赖准备与环境初始化', intent: '安装教程' },
      ]},
      { slug: 'formula-cask', name: 'Formula与Cask包管理', desc: '区分命令行工具（Formula）与图形桌面应用（Cask），并演示常用搜索与卸载命令。', plans: [
        { slug: 'homebrew-formula-vs-cask-commands', title: 'Homebrew 核心概念：Formula 与 Cask 有什么区别？常用 install/upgrade/uninstall 速查', intent: '使用教程' },
        { slug: 'homebrew-brewfile-bundle-backup', title: '用 brew bundle dump 导出 Brewfile 清单，换新 Mac 时一条命令还原全部软件', intent: '效率工作流' },
      ]},
      { slug: 'mirrors-proxy', name: '镜像源与终端代理', desc: '演示通过终端代理变量加速 brew 拉取，以及切换官方或合规镜像源的注意事项。', plans: [
        { slug: 'homebrew-terminal-proxy-acceleration', title: '如何让 brew install 通过本地 Clash/sing-box 终端代理高速下载 Bottle 预编译包', intent: '网络配置' },
        { slug: 'homebrew-reset-official-remote', title: '排查第三方镜像源同步延迟导致版本过旧：安全切换回 Homebrew 官方源步骤', intent: '配置维护' },
      ]},
      { slug: 'services-cleanup', name: '服务管理与清理', desc: '讲解 brew services 启停后台守护进程，以及 brew autoremove / cleanup 空间清理。', plans: [
        { slug: 'homebrew-brew-services-daemon-guide', title: '用 brew services 管理本地开发服务（Redis/PostgreSQL/Nginx）的启停与日志查看', intent: '服务管理' },
        { slug: 'homebrew-cleanup-autoremove-disk', title: '定期清理 Homebrew 旧版本缓存与孤立依赖：brew cleanup 与 autoremove 实操', intent: '系统维护' },
      ]},
      { slug: 'maintenance', name: '环境维护', desc: '梳理 Xcode CLT 升级冲突、Homebrew 版本锁定（brew pin）与环境变量卫生。', plans: [
        { slug: 'homebrew-pin-prevent-breaking-upgrade', title: '生产开发环境防踩坑：使用 brew pin 锁定关键 CLI 工具避免随全量更新破坏依赖', intent: '环境维护' },
        { slug: 'homebrew-uninstall-safely-guide', title: '需要重装或彻底移除 Homebrew 时，官方卸载脚本与环境变量清理清单', intent: '卸载清理' },
      ]},
    ],
  },
];

// Build unified JSON
const output = {
  platforms: osDefinitions,
  software: softwareDefinitions,
};

fs.writeFileSync(path.join(ROOT, 'src/data/software-architecture.json'), JSON.stringify(output, null, 2) + '\n', 'utf8');

// Generate docs/software/software-architecture-plan.md
const md = [
  '# 机场学习站 · 全平台软件教程导航与专题分类架构规划（第一阶段）',
  '',
  '- **正式域名**：`https://jichangxxz.homes`',
  '- **顶部直达入口**：`/software/`（顶部导航「软件教程」直接进入，无多余中转页）',
  '- **覆盖范围**：六大操作系统（Windows 7类 + macOS 7类 + Linux 9类 + iOS 7类 + Android 8类 + iPadOS 7类 = **45 个系统分类页**）+ 九大独立软件专栏（共 **56 个软件专属分类页**）',
  '',
  '---',
  '',
  '## 一、六大操作系统独立专题与分类架构',
  '',
];

// Include Windows from windows-center.json
const wc = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/windows-center.json'), 'utf8'));
md.push('### 1. Windows（`/software/windows/` · 共 7 大分类，已全面发布 29 篇）', '');
md.push('| 分类名称 | 独立分类 URL | 状态 | 核心文章数 |');
md.push('| --- | --- | --- | --- |');
for (const c of wc.categories) {
  md.push(`| ${c.name} | \`/software/windows/${c.slug}/\` | 已发布 | ${c.plannedArticles.length} 篇专题 + ${c.existingSoftwareArticleIds.length + c.existingBlogSlugs.length} 篇关联 |`);
}
md.push('');

let osIdx = 2;
for (const os of osDefinitions) {
  md.push(`### ${osIdx}. ${os.name}（\`/software/${os.slug}/\` · 共 ${os.categories.length} 大分类）`, '');
  md.push('| 分类名称 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |');
  md.push('| --- | --- | --- | --- | --- |');
  for (const cat of os.categories) {
    for (const p of cat.plans) {
      md.push(`| ${cat.name} | \`/software/${os.slug}/${cat.slug}/\` | ${p.title} | ${p.intent} | \`/software/article/${p.slug}/\` |`);
    }
  }
  md.push('');
  osIdx++;
}

md.push('---', '', '## 二、九大独立软件专栏分类与规划文章架构', '');
let swIdx = 1;
for (const sw of softwareDefinitions) {
  md.push(`### ${swIdx}. ${sw.name}（\`/software/${sw.slug}/\` · 共 ${sw.categories.length} 个功能专属分类）`, '');
  md.push('| 软件专属分类 | 独立分类 URL | 规划文章标题 | 搜索意图 | 规划文章 URL |');
  md.push('| --- | --- | --- | --- | --- |');
  for (const cat of sw.categories) {
    for (const p of cat.plans) {
      md.push(`| ${cat.name} | \`/software/${sw.slug}/${cat.slug}/\` | ${p.title} | ${p.intent} | \`/software/article/${p.slug}/\` |`);
    }
  }
  md.push('');
  swIdx++;
}

md.push(
  '---',
  '',
  '> 注：本阶段仅完成全平台六大系统与九大软件专栏的独立分类架构、URL 规划、标题与搜索意图规划及非空白分类页面搭设；第二阶段命令下达后将按规划逐篇撰写 ≥ 2000 汉字正文与 5 条 ≥ 200 字专属 FAQ。',
  ''
);

fs.mkdirSync(path.join(ROOT, 'docs/software'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs/software/software-architecture-plan.md'), md.join('\n'), 'utf8');

const totalOsCats = wc.categories.length + osDefinitions.reduce((acc, o) => acc + o.categories.length, 0);
const totalSwCats = softwareDefinitions.reduce((acc, s) => acc + s.categories.length, 0);
const totalOsPlans = osDefinitions.reduce((acc, o) => acc + o.categories.reduce((a, c) => a + c.plans.length, 0), 0);
const totalSwPlans = softwareDefinitions.reduce((acc, s) => acc + s.categories.reduce((a, c) => a + c.plans.length, 0), 0);
console.log(`Generated software-architecture.json & plan.md | OS Cats: ${totalOsCats} | SW Cats: ${totalSwCats} | New OS Plans: ${totalOsPlans} | New SW Plans: ${totalSwPlans}`);
