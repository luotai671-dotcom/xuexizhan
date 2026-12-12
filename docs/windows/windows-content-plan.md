# 机场学习站 · Windows 专题中心内容规划清单（第一阶段）

- 所属域名：https://jichangxxz.homes
- 专题中心入口：/software/windows/
- 分类数量：7 大独立分类页面（每类 ≥ 3 篇规划文章，共 **21 篇** 专题规划文章）
- 独立软件专栏：8 款 Windows 核心软件独立入口（不混合、不占位）

---

## 一、七大 Windows 独立专题分类页面清单

| 序号 | 分类名称 | 独立分类 URL | 一级/二级核心关键词 | 已发布关联文章数 | 第二阶段规划文章数 | 专属 FAQ 数 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 常见问题与故障排查 | /software/windows/troubleshooting/ | Windows常见问题、Windows故障排查、Windows代理断网修复、Windows网络重置、WSL2网络异常 | 6 篇 | 3 篇 | 3 条 |
| 2 | 软件安装与卸载 | /software/windows/install-uninstall/ | Windows软件安装、Windows彻底卸载、winget教程、安装包SHA256校验、卸载残留清理 | 5 篇 | 3 篇 | 3 条 |
| 3 | 网络与代理配置 | /software/windows/network-proxy/ | Windows代理配置、Windows网络设置、TUN模式配置、终端代理环境变量、UWP回环解除 | 7 篇 | 3 篇 | 3 条 |
| 4 | 系统优化 | /software/windows/system-optimization/ | Windows系统优化、Windows性能调优、Windows开机启动项管理、WSL2内存限制、Windows磁盘清理 | 3 篇 | 3 篇 | 3 条 |
| 5 | 驱动与兼容性 | /software/windows/drivers-compatibility/ | Windows驱动管理、Windows兼容性、Wintun虚拟网卡驱动、Hyper-V与WSL2开启、网卡驱动更新 | 3 篇 | 3 篇 | 3 条 |
| 6 | 安全与隐私 | /software/windows/security-privacy/ | Windows安全设置、Windows隐私保护、Windows Defender设置、BitLocker加密、Windows密码安全 | 4 篇 | 3 篇 | 3 条 |
| 7 | 软件使用教程 | /software/windows/software-tutorials/ | Windows软件教程、Windows效率工具、Clash Verge Rev教程、Git Windows配置、Obsidian与LocalSend教程 | 7 篇 | 3 篇 | 3 条 |

---

## 二、21 篇 Windows 专题规划文章总表

| 编号 | 所属分类 | 规划文章标题 | 目标关键词 | 搜索意图 | 规划 URL |
| --- | --- | --- | --- | --- | --- |
| W01 | 常见问题与故障排查 | Windows 11 关闭代理后全网断连与 Winsock 目录重置完整排查指南 | Windows关闭代理后无法上网、Winsock重置、127.0.0.1代理残留 | 故障排查 | /software/article/win11-proxy-disconnect-fix/ |
| W02 | 常见问题与故障排查 | Windows 10/11 蓝屏死机与应用闪退：使用事件查看器与 Minidump 定位根因 | Windows蓝屏排查、事件查看器、Minidump分析 | 故障排查 | /software/article/win-event-viewer-bsod-guide/ |
| W03 | 常见问题与故障排查 | Windows WSL2 无法访问宿主机代理与 DNS 解析超时排查全流程 | WSL2网络异常、WSL2走宿主机代理、WSL2 DNS修复 | 故障排查 | /software/article/win-wsl2-dns-network-fix/ |
| W04 | 软件安装与卸载 | Windows 官方包管理器 winget 实战：命令行静默安装、升级与批量导出环境 | winget教程、Windows包管理器、winget批量装机 | 安装教程 | /software/article/win-winget-package-manager-guide/ |
| W05 | 软件安装与卸载 | 拒绝篡改与捆绑：Windows 下载软件前如何用 PowerShell 校验 SHA256 签名 | SHA256校验、Get-FileHash、Windows软件安全下载 | 安全核验 | /software/article/win-installer-hash-verification/ |
| W06 | 软件安装与卸载 | Windows 彻底卸载指南：清理 AppData 残留、后台服务与右键菜单顽固项 | Windows彻底卸载、AppData清理、清理后台服务 | 卸载清理 | /software/article/win-clean-uninstall-guide/ |
| W07 | 网络与代理配置 | Windows 系统代理（WinINET）与 TUN 虚拟网卡模式原理解析与选型建议 | Windows系统代理、TUN模式原理、WinINET与Wintun | 网络配置 | /software/article/win-system-proxy-vs-tun-mode/ |
| W08 | 网络与代理配置 | Windows PowerShell、CMD 与包管理器（npm/pip/uv）终端代理配置大全 | Windows终端代理、PowerShell代理设置、HTTP_PROXY环境变量 | 网络配置 | /software/article/win-terminal-proxy-env-setup/ |
| W09 | 网络与代理配置 | 解决 Windows 代理分流失效：关闭浏览器 DoH 安全 DNS 与解除 UWP 应用回环限制 | 浏览器安全DNS、UWP回环限制、Clash分流失效 | 网络配置 | /software/article/win-browser-doh-uwp-loopback/ |
| W10 | 系统优化 | 解决 Vmmem 内存暴涨：Windows 下 .wslconfig 限制 WSL2 与 Docker 内存 CPU 实操 | WSL2内存限制、Vmmem占用高、wslconfig配置 | 系统调优 | /software/article/win-wslconfig-memory-cpu-tuning/ |
| W11 | 系统优化 | Windows 11 开机提速与后台服务精简：只关“非必须项”而不误伤系统功能 | Windows开机启动项、Windows后台服务优化、任务管理器启动项 | 系统调优 | /software/article/win-startup-services-safe-tuning/ |
| W12 | 系统优化 | Windows C 盘空间告急安全瘦身：存储感知、Docker 虚拟磁盘迁移与休眠文件管理 | Windows C盘清理、存储感知、Docker镜像迁移 | 空间优化 | /software/article/win-c-drive-storage-sense-guide/ |
| W13 | 驱动与兼容性 | Windows 代理客户端 TUN 模式报错排查：Wintun 虚拟网卡驱动安装、冲突与残留清理 | Wintun驱动、TUN模式报错、虚拟网卡冲突 | 驱动排障 | /software/article/win-wintun-driver-conflict-fix/ |
| W14 | 驱动与兼容性 | Windows 10/11 启用虚拟化与 WSL2/Hyper-V：BIOS 设置、系统功能勾选与内核更新 | WSL2虚拟化开启、Hyper-V启用、Docker无法启动 | 兼容性配置 | /software/article/win-hyperv-wsl2-virtualization-guide/ |
| W15 | 驱动与兼容性 | 远离第三方驱动工具：Windows 网卡、显卡与主板芯片组驱动的官方获取与回滚策略 | Windows驱动更新、网卡驱动回滚、官方驱动下载 | 驱动维护 | /software/article/win-official-driver-update-guide/ |
| W16 | 安全与隐私 | Windows 安全中心实战：Defender 防护机制、受控文件夹访问与安全排除项边界 | Windows Defender、受控文件夹访问、SmartScreen | 安全加固 | /software/article/win-defender-smartscreen-baseline/ |
| W17 | 安全与隐私 | 笔记本防盗必备：Windows BitLocker 全盘加密启用与恢复密钥安全备份指南 | BitLocker加密、恢复密钥备份、Windows磁盘加密 | 安全设置 | /software/article/win-bitlocker-recovery-key-guide/ |
| W18 | 安全与隐私 | Windows 隐私与凭据安全：告别浏览器明文同步，迁移至 Bitwarden 与端到端加密工作流 | Windows凭据安全、Bitwarden密码管理、Windows隐私设置 | 隐私保护 | /software/article/win-privacy-browser-credential-safety/ |
| W19 | 软件使用教程 | Windows 11 新机开发与学习环境标准化装机指南：从终端美化到代理、Git 与容器协同 | Windows新机装机、Windows Terminal配置、开发环境搭建 | 实操指南 | /software/article/win-developer-starter-stack/ |
| W20 | 软件使用教程 | Windows 下 Clash Verge Rev 进阶实战：AI 工具专属分流组与自定义脚本覆写 | Clash Verge Rev分流、AI工具分流规则、Merge覆写脚本 | 进阶教程 | /software/article/win-clash-verge-rev-rules-workflow/ |
| W21 | 软件使用教程 | Windows 个人知识管理与跨设备传输组合：Obsidian + Git 自动备份与 LocalSend 传图 | Obsidian Git同步、LocalSend跨设备传输、Windows知识库工作流 | 效率工作流 | /software/article/win-obsidian-git-localsend-workflow/ |

---

## 三、七大分类规划文章详细大纲（H2 结构）

### 常见问题与故障排查（/software/windows/troubleshooting/）

#### 1. Windows 11 关闭代理后全网断连与 Winsock 目录重置完整排查指南
- **规划 URL**：/software/article/win11-proxy-disconnect-fix/
- **目标关键词**：Windows关闭代理后无法上网、Winsock重置、127.0.0.1代理残留
- **搜索意图**：故障排查
- **内容摘要**：详细解释代理客户端异常退出后注册表 ProxyEnable 残留的成因，提供设置界面关闭、PowerShell 清理与 netsh winsock reset 标准恢复流程。
- **正文大纲**：
  - 一、为什么退出代理软件后浏览器反而提示无法连接？
  - 二、图形界面快速排查：检查系统手动代理与 PAC 脚本状态
  - 三、命令行彻底清理：reg delete 与 netsh winsock reset 实操
  - 四、如何配合 Clash Verge Rev TUN 模式避免系统代理冲突

#### 2. Windows 10/11 蓝屏死机与应用闪退：使用事件查看器与 Minidump 定位根因
- **规划 URL**：/software/article/win-event-viewer-bsod-guide/
- **目标关键词**：Windows蓝屏排查、事件查看器、Minidump分析
- **搜索意图**：故障排查
- **内容摘要**：无需安装第三方检测软件，直接利用 Windows 事件查看器、可靠性监视程序与 WinDbg 定位导致死机或闪退的驱动及服务模块。
- **正文大纲**：
  - 一、发生蓝屏或无故重启后第一步应该收集哪些信息
  - 二、通过“可靠性监视程序”与“事件查看器”筛选关键错误
  - 三、读取 C:\Windows\Minidump 崩溃转储文件的常用方法
  - 四、常见硬件驱动、内存超频与虚拟网卡冲突的区分思路

#### 3. Windows WSL2 无法访问宿主机代理与 DNS 解析超时排查全流程
- **规划 URL**：/software/article/win-wsl2-dns-network-fix/
- **目标关键词**：WSL2网络异常、WSL2走宿主机代理、WSL2 DNS修复
- **搜索意图**：故障排查
- **内容摘要**：解决开启 WSL2 与 Docker Desktop 后终端 git/apt 无法解析域名或无法连通宿主机代理端口的问题，对比 mirrored 网络模式与传统 NAT 方案。
- **正文大纲**：
  - 一、WSL2 NAT 模式与宿主机回环网络隔离的底层原因
  - 二、Windows 11 22H2+ 开启 .wslconfig mirrored 镜像网络实操
  - 三、/etc/resolv.conf 自动覆盖导致 DNS 失败的修复方法
  - 四、配合 Clash Verge Rev 局域网允许连接与防火墙放行设置

### 软件安装与卸载（/software/windows/install-uninstall/）

#### 1. Windows 官方包管理器 winget 实战：命令行静默安装、升级与批量导出环境
- **规划 URL**：/software/article/win-winget-package-manager-guide/
- **目标关键词**：winget教程、Windows包管理器、winget批量装机
- **搜索意图**：安装教程
- **内容摘要**：教您用 Windows 10/11 原生内置的 winget 一条命令安装 Git、Bitwarden、Obsidian 等正版软件，并生成装机清单脚本。
- **正文大纲**：
  - 一、什么是 winget？为什么比第三方软件管家更安全
  - 二、常用命令速查：search、install、upgrade --all 与 uninstall
  - 三、使用 winget export / import 一键备份与恢复工作软件
  - 四、遇到国内下载源较慢或代理配置时的终端环境变量配合

#### 2. 拒绝篡改与捆绑：Windows 下载软件前如何用 PowerShell 校验 SHA256 签名
- **规划 URL**：/software/article/win-installer-hash-verification/
- **目标关键词**：SHA256校验、Get-FileHash、Windows软件安全下载
- **搜索意图**：安全核验
- **内容摘要**：针对代理客户端、密码管理器与开发工具，演示如何识别真假官网并用 Get-FileHash 核对 GitHub Releases 的 SHA256 哈希值。
- **正文大纲**：
  - 一、为什么搜索结果前几名的高仿下载站最容易中招
  - 二、一行 PowerShell 命令：Get-FileHash 核对安装包指纹
  - 三、检查数字签名属性：区分官方发行商与未签名文件
  - 四、绿色便携版（Portable）与安装版（Setup）的目录管理建议

#### 3. Windows 彻底卸载指南：清理 AppData 残留、后台服务与右键菜单顽固项
- **规划 URL**：/software/article/win-clean-uninstall-guide/
- **目标关键词**：Windows彻底卸载、AppData清理、清理后台服务
- **搜索意图**：卸载清理
- **内容摘要**：讲解如何按顺序结束进程、卸载主体程序、核查 AppData 与 ProgramData 残留目录，并清理多余的上下文右键菜单与开机服务。
- **正文大纲**：
  - 一、标准卸载前的准备：关闭驻留托盘与关联系统服务
  - 二、核查三大常见残留目录：Local、Roaming 与 ProgramData
  - 三、安全移除失效的 Windows 服务（sc delete）与计划任务
  - 四、使用开源工具或系统自带功能清理多余的右键菜单

### 网络与代理配置（/software/windows/network-proxy/）

#### 1. Windows 系统代理（WinINET）与 TUN 虚拟网卡模式原理解析与选型建议
- **规划 URL**：/software/article/win-system-proxy-vs-tun-mode/
- **目标关键词**：Windows系统代理、TUN模式原理、WinINET与Wintun
- **搜索意图**：网络配置
- **内容摘要**：对比传统 127.0.0.1 系统代理与基于 Wintun 驱动的三层虚拟网卡模式，明确日常办公、终端开发与游戏加速场景的正确选择。
- **正文大纲**：
  - 一、WinINET 系统代理的工作机制与三大局限性
  - 二、Wintun 虚拟网卡如何接管全系统 TCP/UDP 出站流量
  - 三、Service Mode 服务模式在 Windows 下的权限与安装要点
  - 四、常见场景建议：浏览器轻度用户 vs 全栈开发环境

#### 2. Windows PowerShell、CMD 与包管理器（npm/pip/uv）终端代理配置大全
- **规划 URL**：/software/article/win-terminal-proxy-env-setup/
- **目标关键词**：Windows终端代理、PowerShell代理设置、HTTP_PROXY环境变量
- **搜索意图**：网络配置
- **内容摘要**：梳理不使用 TUN 模式时，如何在 PowerShell、CMD、Git、npm、pip 与 Go/Cargo 中精准设置、验证与一键取消本地代理环境变量。
- **正文大纲**：
  - 一、PowerShell 与传统 CMD 设置临时代理命令对照表
  - 二、在 $PROFILE 中编写 proxy-on / proxy-off 快捷函数
  - 三、常见开发者工具（npm、pip、curl、winget）的独立代理参数
  - 四、为什么建议在不需要时及时清理全局环境变量

#### 3. 解决 Windows 代理分流失效：关闭浏览器 DoH 安全 DNS 与解除 UWP 应用回环限制
- **规划 URL**：/software/article/win-browser-doh-uwp-loopback/
- **目标关键词**：浏览器安全DNS、UWP回环限制、Clash分流失效
- **搜索意图**：网络配置
- **内容摘要**：解释 Edge/Chrome 开启安全 DNS（DoH）为何会跳过本地 Clash DNS 劫持，以及微软商店 UWP 应用无法走本地代理的解除办法。
- **正文大纲**：
  - 一、Fake-IP / Redir-Host 分流中浏览器内置 DoH 带来的干扰
  - 二、Edge 与 Chrome 关闭“使用安全 DNS”图文定位路径
  - 三、Windows UWP 应用网络隔离机制与 CheckNetIsolation 原理
  - 四、通过客户端内置回环工具一键放行 Microsoft Store 与常用 UWP

### 系统优化（/software/windows/system-optimization/）

#### 1. 解决 Vmmem 内存暴涨：Windows 下 .wslconfig 限制 WSL2 与 Docker 内存 CPU 实操
- **规划 URL**：/software/article/win-wslconfig-memory-cpu-tuning/
- **目标关键词**：WSL2内存限制、Vmmem占用高、wslconfig配置
- **搜索意图**：系统调优
- **内容摘要**：针对运行 Docker Desktop 或 WSL2 后物理内存被占满导致宿主机卡顿的问题，演示 .wslconfig 合理配额与 autoMemoryReclaim 自动回收。
- **正文大纲**：
  - 一、为什么 Vmmem 进程会随着容器运行不断吃掉可用内存
  - 二、在用户根目录创建 .wslconfig 并设置 memory 与 processors 上限
  - 三、启用 experimental.autoMemoryReclaim=gradual 自动释放空闲缓存
  - 四、配合 wsl --shutdown 生效与不同内存机型（16G/32G）推荐配置

#### 2. Windows 11 开机提速与后台服务精简：只关“非必须项”而不误伤系统功能
- **规划 URL**：/software/article/win-startup-services-safe-tuning/
- **目标关键词**：Windows开机启动项、Windows后台服务优化、任务管理器启动项
- **搜索意图**：系统调优
- **内容摘要**：区分哪些自启项可以安全禁用、哪些代理与输入法服务必须保留，并说明微软官方 Sysinternals Autoruns 的核查边界。
- **正文大纲**：
  - 一、使用任务管理器识别“高启动影响”的第三方驻留软件
  - 二、浏览器后台加速、云盘更新器与显卡托盘工具的取舍
  - 三、为什么不要随便用脚本禁用 Windows Update 与 Defender 服务
  - 四、电源模式与高性能/平衡计划在笔记本与台式机上的选择

#### 3. Windows C 盘空间告急安全瘦身：存储感知、Docker 虚拟磁盘迁移与休眠文件管理
- **规划 URL**：/software/article/win-c-drive-storage-sense-guide/
- **目标关键词**：Windows C盘清理、存储感知、Docker镜像迁移
- **搜索意图**：空间优化
- **内容摘要**：利用系统原生存储感知、Windows 更新清理以及安全的虚拟磁盘迁移方法释放数十 GB C 盘空间，绝不乱删 WinSxS 目录。
- **正文大纲**：
  - 一、严禁手动删除的文件夹：WinSxS、System32 与重要驱动缓存
  - 二、开启 Windows“存储感知”自动清理临时文件与旧更新包
  - 三、将 Docker Desktop 镜像数据目录安全迁移至非系统盘（D/E 盘）
  - 四、根据是否使用休眠功能决定休眠文件（hiberfil.sys）的保留或精简

### 驱动与兼容性（/software/windows/drivers-compatibility/）

#### 1. Windows 代理客户端 TUN 模式报错排查：Wintun 虚拟网卡驱动安装、冲突与残留清理
- **规划 URL**：/software/article/win-wintun-driver-conflict-fix/
- **目标关键词**：Wintun驱动、TUN模式报错、虚拟网卡冲突
- **搜索意图**：驱动排障
- **内容摘要**：详解 Wintun 驱动在设备管理器中的状态核查、多款代理软件同时安装虚拟网卡导致的冲突清理与管理员服务重装方法。
- **正文大纲**：
  - 一、什么是 Wintun 驱动？它与早期 TAP-Windows 驱动有何区别
  - 二、Clash Verge Rev 开启 TUN 失败的常见权限与杀毒拦截原因
  - 三、在设备管理器中查看隐藏的虚拟网卡并卸载残留适配器
  - 四、避免同时运行多款开启 TUN 模式的 VPN 或加速软件

#### 2. Windows 10/11 启用虚拟化与 WSL2/Hyper-V：BIOS 设置、系统功能勾选与内核更新
- **规划 URL**：/software/article/win-hyperv-wsl2-virtualization-guide/
- **目标关键词**：WSL2虚拟化开启、Hyper-V启用、Docker无法启动
- **搜索意图**：兼容性配置
- **内容摘要**：一步步核对主板 Intel VT-x / AMD-V、Windows“适用于 Linux 的 Windows 子系统”与“虚拟机平台”功能，解决 Docker 启动报错。
- **正文大纲**：
  - 一、在任务管理器性能选项卡确认“虚拟化：已启用”
  - 二、启用或关闭 Windows 功能中需要勾选的关键虚拟化组件
  - 三、Windows 11 家庭版与专业版在 Hyper-V 支持上的实际差异
  - 四、运行 wsl --update 确保内核与 Docker Desktop 保持兼容

#### 3. 远离第三方驱动工具：Windows 网卡、显卡与主板芯片组驱动的官方获取与回滚策略
- **规划 URL**：/software/article/win-official-driver-update-guide/
- **目标关键词**：Windows驱动更新、网卡驱动回滚、官方驱动下载
- **搜索意图**：驱动维护
- **内容摘要**：说明为何不推荐第三方驱动大师类软件，并演示如何通过品牌官网、Intel/Realtek 官方支持及设备管理器回滚问题驱动。
- **正文大纲**：
  - 一、为什么没有问题时不建议盲目追新升级主板与网卡驱动
  - 二、台式机主板品牌与笔记本厂商官方支持页面的正确检索方式
  - 三、Wi-Fi 断流或睡眠唤醒断网时的网卡节能设置与驱动检查
  - 四、更新驱动后出现异常时，如何在设备管理器中一键“回退驱动程序”

### 安全与隐私（/software/windows/security-privacy/）

#### 1. Windows 安全中心实战：Defender 防护机制、受控文件夹访问与安全排除项边界
- **规划 URL**：/software/article/win-defender-smartscreen-baseline/
- **目标关键词**：Windows Defender、受控文件夹访问、SmartScreen
- **搜索意图**：安全加固
- **内容摘要**：解析 Windows Defender 与 SmartScreen 的防护能力，教您如何正确使用排除项而不盲目关闭实时保护。
- **正文大纲**：
  - 一、Windows 10/11 原生 Windows 安全中心的防护覆盖范围
  - 二、启用“受控文件夹访问”防范勒索软件篡改文档与桌面目录
  - 三、开发编译目录或代理内核被误报时，最小范围添加排除项的原则
  - 四、如何防范钓鱼弹窗与假冒系统更新的社交工程攻击

#### 2. 笔记本防盗必备：Windows BitLocker 全盘加密启用与恢复密钥安全备份指南
- **规划 URL**：/software/article/win-bitlocker-recovery-key-guide/
- **目标关键词**：BitLocker加密、恢复密钥备份、Windows磁盘加密
- **搜索意图**：安全设置
- **内容摘要**：说明设备丢失时磁盘未加密的风险，演示开启设备加密/BitLocker 并在 Bitwarden 或纸质介质安全备份 48 位恢复密钥的规范步骤。
- **正文大纲**：
  - 一、为什么笔记本电脑即便设置了登录密码，未加密的硬盘仍可直接读取
  - 二、核对设备加密与 BitLocker 在 Windows 家庭版/专业版中的可用性
  - 三、最重要的一步：将 48 位恢复密钥备份至微软账号与密码管理器
  - 四、更换主板、更新 BIOS 或重装系统前暂停 BitLocker 的注意事项

#### 3. Windows 隐私与凭据安全：告别浏览器明文同步，迁移至 Bitwarden 与端到端加密工作流
- **规划 URL**：/software/article/win-privacy-browser-credential-safety/
- **目标关键词**：Windows凭据安全、Bitwarden密码管理、Windows隐私设置
- **搜索意图**：隐私保护
- **内容摘要**：对比浏览器默认密码库与独立开源密码管理器的安全差异，并梳理 Windows 诊断数据、剪贴板云同步与局域网发现隐私设置。
- **正文大纲**：
  - 一、为什么不建议把高价值账号与支付密码全部留在本地浏览器自动填充中
  - 二、用 Bitwarden Windows 客户端与浏览器扩展接管全平台密码与 TOTP
  - 三、检查 Windows 隐私设置：关闭跨设备剪贴板历史云同步与广告 ID
  - 四、敏感配置（订阅链接、API Key）的本地存放与脱敏习惯

### 软件使用教程（/software/windows/software-tutorials/）

#### 1. Windows 11 新机开发与学习环境标准化装机指南：从终端美化到代理、Git 与容器协同
- **规划 URL**：/software/article/win-developer-starter-stack/
- **目标关键词**：Windows新机装机、Windows Terminal配置、开发环境搭建
- **搜索意图**：实操指南
- **内容摘要**：为新入手 Windows 电脑的学生与开发者梳理一套干净可复现的装机顺序：Windows Terminal、winget、代理客户端、Git 与 Docker Desktop。
- **正文大纲**：
  - 一、装机第一步：更新系统、启用扩展名与配置 Windows Terminal
  - 二、网络与安全基线：部署 Bitwarden 与 Clash Verge Rev
  - 三、工程工具链：Git for Windows、Node/Python 与 WSL2 容器环境
  - 四、导出装机配置与知识库备份，实现跨设备快速迁移

#### 2. Windows 下 Clash Verge Rev 进阶实战：AI 工具专属分流组与自定义脚本覆写
- **规划 URL**：/software/article/win-clash-verge-rev-rules-workflow/
- **目标关键词**：Clash Verge Rev分流、AI工具分流规则、Merge覆写脚本
- **搜索意图**：进阶教程
- **内容摘要**：演示如何在不修改机场原始订阅的前提下，利用 Merge/Script 覆写规则让 Claude、ChatGPT 与 GitHub 自动锁定低风控干净地区节点。
- **正文大纲**：
  - 一、为什么不能每次更新订阅都手动去改下载下来的 YAML 文件
  - 二、Clash Verge Rev 全局扩展脚本（Script）与 Merge 的工作时机
  - 三、为 AI 对话工具与编程助手单独分配策略组与节点筛选正则
  - 四、保存规则模板并在多台 Windows 设备间快速复用

#### 3. Windows 个人知识管理与跨设备传输组合：Obsidian + Git 自动备份与 LocalSend 传图
- **规划 URL**：/software/article/win-obsidian-git-localsend-workflow/
- **目标关键词**：Obsidian Git同步、LocalSend跨设备传输、Windows知识库工作流
- **搜索意图**：效率工作流
- **内容摘要**：结合 Obsidian 本地 Markdown 仓库、Git 私有仓库版本备份以及 LocalSend 手机快速传图，打造零云盘限速的个人知识流。
- **正文大纲**：
  - 一、为什么本地 Markdown + Git 是长期保存技术笔记的最可靠组合
  - 二、Windows 端配置 Obsidian Git 插件定时提交与 SSH 免密推送
  - 三、手机拍照或录屏后通过 LocalSend 秒传至 Windows 笔记附件目录
  - 四、冲突合并排查与多端（Windows/iOS/Android）协同注意事项

---

## 四、8 款 Windows 核心软件独立专栏规划

| 软件名称 | 独立专栏 URL | Windows 重点覆盖方向 | 已有文章与第二阶段规划 |
| --- | --- | --- | --- |
| Bitwarden | /software/bitwarden/ | Windows 桌面客户端 + Edge/Chrome 扩展 + Windows Hello 生物识别解锁 | [已发布·安装与入门] Bitwarden 开源密码管理器新手入门与安全配置全指南 (/software/article/bitwarden-onboarding/)<br>[已发布·故障排查] Bitwarden 同步延迟、自动填充失效与两步验证异常排查指南 (/software/article/bitwarden-troubleshooting/)<br>[第二阶段规划·配置与安全] Windows 下 Bitwarden 启用 Windows Hello 指纹/PIN 解锁与 Passkey 通行密钥配置 (/software/article/bitwarden-windows-hello-passkey/) |
| Clash Verge Rev | /software/clash-verge-rev/ | Windows 10/11 桌面客户端 + Service Mode + Wintun 虚拟网卡 + Merge 覆写 | [已发布·安装与配置] Clash Verge Rev 桌面端安装与 TUN 模式完整配置教程 (/software/article/clash-verge-rev-setup/)<br>[已发布·使用与进阶] Clash Verge Rev 订阅覆写脚本（Script/Merge）编写与 AI 分流实战 (/software/article/clash-verge-rev-script/)<br>[第二阶段规划·故障排查] Windows Clash Verge Rev 订阅更新失败、TUN 断流与 UWP 回环放行排查 (/software/article/clash-verge-rev-win-troubleshooting/) |
| Clash.Meta (Mihomo) | /software/clash-meta/ | Windows 核心引擎架构、VLESS/Reality 传输参数与内核升级切换 | [已发布·核心配置] Clash.Meta（Mihomo）核心架构解析：VLESS、Reality 与规则集配置指南 (/software/article/clash-meta-core/)<br>[已发布·跨平台参考] Clash.Meta（Mihomo）在 Linux 服务器的 systemd 守护进程与面板部署 (/software/article/clash-meta-systemd/)<br>[第二阶段规划·Windows 使用] Windows 端如何切换 Mihomo Alpha/正式版内核与排查 GeoIP 数据库更新失败 (/software/article/clash-meta-windows-kernel/) |
| sing-box | /software/sing-box/ | Windows 命令行/GUI 接入、JSON 规则集（SRS）与 Clash 迁移对比 | [已发布·安装与入门] sing-box 全平台通用代理平台入门：核心概念与配置文件结构解析 (/software/article/sing-box-intro/)<br>[已发布·故障排查] sing-box 常见报错排查：DNS 环路、规则版本不兼容与 TUN 冲突解决 (/software/article/sing-box-troubleshooting/)<br>[第二阶段规划·Windows 配置] Windows 下运行 sing-box 客户端与 .srs 二进制规则集配置实践 (/software/article/sing-box-windows-config/) |
| Docker Desktop | /software/docker-desktop/ | Windows 10/11 WSL2 后端、Vmmem 内存限制、代理拉取镜像与磁盘迁移 | [已发布·安装与配置] Docker Desktop 安装、WSL2 后端调优与镜像代理配置完整教程 (/software/article/docker-desktop-setup/)<br>[已发布·故障排查] Docker Desktop 常见故障排查：镜像拉取超时、WSL2 内存溢出与端口占用 (/software/article/docker-desktop-troubleshooting/)<br>[第二阶段规划·使用与优化] Windows Docker Desktop 虚拟磁盘迁移至 D 盘与 Compose 本地开发实战 (/software/article/docker-desktop-windows-disk/) |
| Git | /software/git/ | Git for Windows 安装、SSH 多账号配置、HTTP/SOCKS5 代理与换行符规范 | [已发布·安装与配置] Git 安装、SSH 密钥配置与 HTTP/SOCKS5 代理加速完整教程 (/software/article/git-setup-proxy/)<br>[已发布·故障排查] Git 常见故障排查：SSL 证书报错、SSH 连接重置与代理端口冲突 (/software/article/git-troubleshooting/)<br>[第二阶段规划·Windows 使用] Git for Windows 换行符（autocrlf）规范与 Credential Manager 凭据管理 (/software/article/git-windows-crlf-credential/) |
| Obsidian | /software/obsidian/ | Windows 本地 Markdown 仓库、Git/WebDAV 同步、AI 插件与附件管理 | [已发布·安装与同步] Obsidian 本地优先双链知识库安装、多端同步与插件入门教程 (/software/article/obsidian-sync-guide/)<br>[已发布·故障排查] Obsidian 常见故障排查：同步冲突、插件卡顿与图片路径丢失修复 (/software/article/obsidian-troubleshooting/)<br>[第二阶段规划·Windows 使用] Windows 下 Obsidian 搭配 Git 自动备份与本地图片压缩插件工作流 (/software/article/obsidian-windows-workflow/) |
| LocalSend | /software/localsend/ | Windows 防火墙 53317 端口放行、局域网绕过 TUN 代理与高速传文件 | [已发布·安装与使用] LocalSend 开源局域网传输工具全平台安装与高速传文件指南 (/software/article/localsend-guide/)<br>[已发布·故障排查] LocalSend 找不到设备与传输中断排查：防火墙、AP 隔离与代理 TUN 冲突 (/software/article/localsend-troubleshooting/)<br>[第二阶段规划·Windows 配置] Windows 11 专用网络与防火墙放行 LocalSend 53317 端口标准配置 (/software/article/localsend-windows-firewall/) |

---

> 注：本阶段仅完成 Windows 专题中心架构升级、七大独立分类页面构建、8 款软件专栏路由对接与 21 篇深度文章规划清单，未生成任何占位正文，等待第二阶段指令后逐篇撰写并发布。
