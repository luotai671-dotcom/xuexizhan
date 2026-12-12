---
title: "sing-box Linux 无头服务器与旁路由 systemd 生产级部署手册"
description: "手把手讲解如何在 Ubuntu/Debian 无图形界面环境下安装 sing-box、配置 systemd 守护进程、启用 TUN 模式与远程 SRS 规则集分流。"
columnSlug: "sing-box"
os: "Linux"
topic: "高级配置"
updatedAt: "2026-12-12"
officialSource: "https://sing-box.sagernet.org/installation/package-manager/"
faqs:
  - question: "在 Ubuntu/Debian 上是通过官方 APT 源安装 sing-box 好，还是手动下载二进制好？"
    answer: "强烈推荐使用官方提供的 APT 软件源安装（导入 `sagernet.asc` 公钥并添加 `deb.sagernet.org` 源）。相比自己从 GitHub 下载压缩包手工解压，官方 APT 包不仅会自动为您布置好规范的 `/etc/sing-box/` 配置目录以及经过安全权限调优的 `/lib/systemd/system/sing-box.service` 守护服务，后续还支持随系统 `apt update && apt upgrade` 统一平滑升级。不过升级前建议先看一眼变更说明避免大版本语法变动。同时官方仓库也提供了清晰的测试版与稳定版分支区分，生产级家庭软路由建议始终停留在稳定版仓库分支。采用官方软件源安装不仅便于后续统一安全升级，还能自动获取经过严格测试的系统守护服务配置文件模板。"
  - question: "为什么在 Ubuntu Server 启动 sing-box 后日志提示 `listen udp :53: bind: address already in use`？"
    answer: "因为现代 Ubuntu 系统自带的 `systemd-resolved` DNS 存根服务默认占用了本地 `127.0.0.53:53` 或 `53` 端口。在现代 `sing-box` 架构中，您完全不需要通过停用系统服务去抢占 53 端口：只需在 `inbounds` 中使用 `tun` 虚拟网卡，并在 `route.rules` 最前方加入 `{ \"action\": \"sniff\" }` 与 `{ \"protocol\": \"dns\", \"action\": \"hijack-dns\" }`，内核就能直接劫持所有经过虚拟网卡的 DNS 包，完美与 `systemd-resolved` 和平共存。这种基于路由动作直接劫持域名查询包的现代写法不仅兼容性更好，还完全保留了宿主机原本自带的解析稳定性。借助现代路由动作直接在内核层接管域名查询，无需停用系统自带解析服务就能实现零端口冲突的优雅部署。这种现代路由动作方案兼顾了系统原生稳定性与低端口冲突风险。"
  - question: "开启 `strict_route: true` 后突然连不上这台 Linux 主机的 SSH 了怎么办？"
    answer: "`strict_route` 会写入更严格的策略路由规则防止任何旁路流量泄露，但在多物理网口服务器、云服务器（如阿里云/AWS VPC 内网管理路由）或特殊内网子网中，它有时会把原本应走管理网卡回传给您电脑的 SSH 应答包也误导流进 TUN 接口导致连接瞬间中断。排查时可先将其改为 `strict_route: false`，并确认 `route.rules` 最顶部已包含 `{ \"ip_is_private\": true, \"outbound\": \"direct\" }` 或在 `route_exclude_address` 排除管理网段。因此初次在云服务器调试配置时，强烈建议先在控制台保留一个应急网页登录窗口再开启严格策略路由测试。在调整严格策略路由参数前做好管理网段排除与应急还原预案，能让您在云端与本地服务器运维中始终从容不迫。"
  - question: "把运行 sing-box 的 Debian 小主机做成家庭旁路由时，主路由和内核要改什么？"
    answer: "为了让家庭局域网内的手机、电视和电脑流量顺畅经由这台 Debian 旁路由转发，必须确认两项前提：第一，在 Debian 宿主机内核中开启 IPv4 数据包转发（在 `/etc/sysctl.conf` 写入 `net.ipv4.ip_forward=1` 并执行 `sysctl -p`）；第二，建议先拿自己的一台测试设备手动把 Wi-Fi 的网关和 DNS 指向 Debian 内网 IP 进行单机验证，确认 LocalSend 互传与国内直连均无异常后，再考虑在主路由修改 DHCP 下发。确认全家设备运行平稳无误后，记得把当前验证通过的完整配置文件备份到私有加密笔记中以备日后快速重装。遵循先单机验证、再全屋切换并保留主路由应急通道的部署节奏，就算全家都在用网也能放心折腾升级软路由。"
  - question: "Linux 服务器上如何实现安全自动化更新机场订阅而不怕拉取失败搞挂服务？"
    answer: "千万不要用 `curl` 直接把远程订阅下载并覆盖写入正在运行的 `/etc/sing-box/config.json`，因为万一官网临时维护返回了一段 HTML 报错页，紧接着重启服务就会直接断网。正确的自动化更新脚本应当包含三道保护：先把新配置下载到 `/tmp/sing-box-new.json`；接着用 `sing-box check -c /tmp/sing-box-new.json` 严格校验语法与结构合法性；仅当检查完全通过后，再将旧配置备份为 `.bak` 并覆盖目标文件、执行 `systemctl reload sing-box`。配合服务运行状态监控与定时旧备份清理，您的无头代理服务器就能真正达到数月无人值守依然稳健如初的水平。把配置备份、语法校验与平滑重载整合成标准定时脚本后，您的无头代理服务器几乎不需要人工日常干预维护。"
---

在家庭软路由（如运行 Debian/Ubuntu 的 x86 N100 小主机或树莓派）以及云端 Linux 开发服务器上，使用无图形界面的原生 **sing-box** 守护进程，能够在极低的内存占用下实现稳定的全局或分流网络转发。相比传统桌面客户端，Linux 服务端部署更强调权限隔离、配置语法校验与异常自恢复。

## 一、官方包管理器与二进制安装方式

为了方便后续平滑升级与保留 systemd 服务单元，建议优先使用官方软件源而非零散手工解压：

### 1. Debian / Ubuntu 官方 APT 源安装
在终端依次导入官方 GPG 密钥并添加软件源：
```bash
sudo mkdir -p /etc/apt/keyrings
sudo curl -fsSL https://sing-box.app/gpg.key -o /etc/apt/keyrings/sagernet.asc
sudo chmod a+r /etc/apt/keyrings/sagernet.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/sagernet.asc] https://deb.sagernet.org/ * *" | sudo tee /etc/apt/sources.list.d/sagernet.list
sudo apt-get update
sudo apt-get install sing-box -y
```
安装完成后，官方软件包会自动为您创建 `/etc/sing-box/` 配置目录以及标准化的 `/lib/systemd/system/sing-box.service` 服务单元。

### 2. Arch Linux 与通用二进制手动部署
Arch Linux 用户可以直接通过官方仓库或 AUR 获取；若处于离线内网或非 Debian 系发行版，可前往 GitHub Releases 下载对应架构（`linux-amd64` 或 `linux-arm64`）的 `.tar.gz` 压缩包，将 `sing-box` 可执行文件放入 `/usr/local/bin/` 并赋予执行权限 `chmod +x /usr/local/bin/sing-box`。

## 二、编写高可靠性 Linux 服务端 JSON 配置

在 Linux 服务器或旁路由上运行时，核心关注点是 `auto_detect_interface` 自动识别出口网卡、合理的 `tun` 虚拟接口配置以及本地/局域网端口放行：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      { "tag": "dns-remote", "address": "https://1.1.1.1/dns-query", "detour": "proxy" },
      { "tag": "dns-local", "address": "223.5.5.5", "detour": "direct" }
    ],
    "rules": [
      { "outbound": "any", "server": "dns-local" },
      { "rule_set": "geosite-cn", "server": "dns-local" }
    ],
    "final": "dns-remote"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true,
      "stack": "system"
    },
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7890
    }
  ],
  "outbounds": [
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "auto_detect_interface": true,
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "final": "proxy"
  }
}
```

如果该主机需要充当整个家庭局域网的**旁路由网关**，除了将 `inbounds` 里的 `tun` 开启之外，务必在 Linux 宿主机内核开启 IPv4 转发：
```bash
echo "net.ipv4.ip_forward=1" | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

## 三、启动前的语法校验、systemd 守护与日志追踪

在 Linux 上切忌改完配置文件就直接重启服务，尤其在远程 SSH 操作生产机器时，错误的配置可能导致服务退出进而引起连接中断。标准上线流程如下：
1. **强制语法与结构预检**：
   ```bash
   sudo sing-box check -c /etc/sing-box/config.json
   ```
   只有命令无报错（返回退出码 `0`）时才继续下一步。
2. **启动并设置开机自启**：
   ```bash
   sudo systemctl enable --now sing-box
   ```
3. **实时查看运行日志与分流命中**：
   ```bash
   sudo journalctl -u sing-box -f --no-pager
   ```
   观察日志中是否正常完成远程 `.srs` 规则集拉取，以及本地请求是否准确进入 `direct` 或目标代理 `outbound`。

## 四、高级安全加固与自动订阅更新方案

- **最小权限原则**：若只需要提供 `mixed` HTTP/SOCKS5 代理端口给本地终端、APT 或 Docker 使用而不需要开启 `tun` 虚拟网卡，可以让 `sing-box` 以普通低权限系统用户运行，无需授予 `CAP_NET_ADMIN` 特权能力。
- **结合 Clash API 面板实现远程可视化切节点**：在配置中添加 `"experimental": { "clash_api": { "external_controller": "127.0.0.1:9090", "secret": "强随机密码" } }`，即可通过 SSH 端口转发或内网安全通道用浏览器面板直观切换节点、查看并发连接数与实时网速。
- **安全自动化更新订阅脚本**：建议编写一个带备份与回滚逻辑的 Shell 更新脚本：先将新拉取的配置写入 `/tmp/sing-box-new.json`，运行 `sing-box check -c /tmp/sing-box-new.json` 校验通过后，再备份旧配置并覆盖 `/etc/sing-box/config.json`，最后执行 `systemctl reload sing-box`（或 `restart`）。这样即便机场订阅站点临时返回 HTML 报错页，也不会把原本正常运行的服务覆盖搞挂。

## 五、常见问题解答（FAQ）与故障排查

**问：开启 `strict_route: true` 后，同一局域网下原本可以 SSH 连上这台 Linux 主机，突然连不上了怎么办？**
答：`strict_route` 会向系统策略路由写入更严格的默认拦截规则以防止流量泄露，在某些多网卡或云服务器环境中，可能误把来自特定非默认网关的管理流量也导流进了 TUN 接口。排查时可先将 `strict_route` 设为 `false`，同时确保 `route.rules` 最前方包含 `{ "ip_is_private": true, "outbound": "direct" }`，或者在 `tun` 入站配置中通过 `route_exclude_address` 显式排除内网管理网段。

**问：Ubuntu 上运行 `sing-box` 时日志提示 `listen udp :53: bind: address already in use` 怎么办？**
答：这是 Ubuntu 自带的 `systemd-resolved` 服务占用了本地 53 端口导致的。在现代 `sing-box` 架构中，通常并不需要在本地监听 53 端口：只需保留 `tun` 入站并配合路由规则中的 `{ "protocol": "dns", "action": "hijack-dns" }`，TUN 网卡就能直接拦截所有经过的 DNS 查询包而无需占用系统的 53 端口，完美与 `systemd-resolved` 共存。

**问：Docker 容器在开启 `sing-box` TUN 模式后无法互相通信或无法访问外网怎么处理？**
答：检查 `route.rules` 中是否正确放行了 Docker 默认网桥网段（如 `172.17.0.0/16`、`172.18.0.0/16`）；`ip_is_private: true` 通常已涵盖私有地址段，但若使用了自定义非标内网段，需手动将其加入 `ip_cidr` 直连规则并在 `tun.route_exclude_address` 中排除。


## 六、旁路由场景下的客户端接入与性能实测检查清单

当您在 Debian/Ubuntu 主机上完成了 `sing-box` 的无头服务部署并打算让全屋手机、平板和电脑接入使用后，建议按照下面四步完成端到端上线验收，避免漏掉隐形瓶颈：
1. **单机先行验证**：先不要急着改全家主路由器的 DHCP 网关，先拿自己的一台笔记本或手机，在 Wi-Fi 高级设置里把 IP 改为手动静态配置，仅将“网关（Gateway）”和“DNS 服务器”这两项临时指向这台 Linux 旁路由的内网 IP（例如 `192.168.1.2`）。
2. **核对加密吞吐与 CPU 负载**：在笔记本上打开网页或下载一个测试文件，同时在 Linux 旁路由终端运行 `htop` 或 `top` 观察 `sing-box` 进程的 CPU 占用率。现代 x86 处理器（支持 AES-NI）跑满百兆甚至千兆带宽通常占用极低；如果使用的是老旧无硬件加密指令集的嵌入式开发板，遇到高并发 TLS 传输时 CPU 可能会成为瓶颈，此时应适当控制测速并发或升级硬件平台。
3. **验证局域网内网互传与国内直连不受影响**：确保开启旁路由接管后，手机与电脑之间依然能够通过 LocalSend 互相发现传输，国内主流视频与网盘下载速率依然能跑满本地宽带上限，证明 `ip_is_private` 与 `geosite-cn` / `geoip-cn` 直连分流规则已经精确生效。
4. **保留一键切回直连的应急预案**：确认单机稳定运行两三天无任何断流或 DNS 异常后，再考虑在主路由后台统一把 DHCP 默认网关调整为旁路由 IP；同时始终保留主路由自身的物理拨号和独立网口，万一未来旁路由需要停机维护或重装系统，只需把主路由 DHCP 改回默认即可在十秒内恢复全家网络。

## 七、版本升级与官方源维护提示

使用官方 APT 软件源安装的用户，每次执行 `sudo apt-get update && sudo apt-get upgrade` 时，`sing-box` 会随系统安全更新一起同步升级到最新稳定版。为了避免大版本跃迁带来配置字段弃用风险，建议在执行 `apt upgrade` 之前先看一眼待升级列表：如果看到 `sing-box` 跨越了次版本号（例如从 `1.11` 升到 `1.12`），先阅读官方迁移说明再重启服务最为稳妥。


## 八、Linux 环境下结合 systemd 定时器的无人值守核验

如果您的服务器需要长期运行而无人干预，除了主服务 `sing-box.service` 之外，还可以配置一个简单的守护健康检查思路：每周在业务低峰期（例如凌晨四点）自动拉取或校验一次规则集缓存，并在拉取失败时通过本地日志或邮件通知管理员，同时绝对保留上一份经过 `sing-box check` 校验通过的配置文件不动，真正做到线上环境“零人工中断”。

定期执行 `systemctl status sing-box` 核对服务内存占用和运行天数，并将 `/etc/sing-box/config.json` 纳入本地版本快照管理，就能让 Linux 软路由或服务器代理环境长期保持可预测、易维护、随时可回滚的工业级稳定性。

此外，在家庭软路由环境下还可以配合 `cron` 每周清理一次旧的临时备份，并将核心 JSON 模板同步到安全私有的局域网 Git 仓库中，确保即使硬件存储损坏也能在换盘后十分钟内原地满血复活。

借助原生 systemd 服务与精细的 JSON 分流规则，sing-box 在 Linux 服务器与家庭软路由上的表现足以胜任长期高强度转发需求。
