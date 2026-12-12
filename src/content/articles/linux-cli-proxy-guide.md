---
title: "Linux 桌面与服务器终端代理配置：sing-box、Mihomo 与 systemd 守护"
description: "面向 Ubuntu/Debian/Arch 用户，讲解如何在无图形界面或桌面环境下运行代理内核并配置 systemd 自动拉起。"
category: "Linux与移动设备教程"
tags: ["Linux教程", "sing-box", "Mihomo", "systemd"]
publishedAt: "2026-12-11"
updatedAt: "2026-12-12"
featured: false
readingMinutes: 7
faqs:
  - question: "在 Ubuntu/Debian 无图形界面服务器上，Clash Meta (Mihomo) 和 sing-box 怎么选？"
    answer: "两者都是无图形界面服务器上的顶级开源引擎，选型取决于您的配置习惯：如果您手里已经有一套现成的通用格式机场订阅，且希望直接在内网浏览器通过可视化网页面板快速测速切换节点，部署单文件核心配合系统守护进程最为省事；如果您习惯用标准结构化配置编写基础设施、追求极致的内存控制以及在上线前通过专用命令严格校验语法结构，那么后者官方源安装更具工程规范性。无论选用哪一款开源核心，都建议提前阅读其官方升级迁移文档，避免跨大版本更新后旧配置字段报语法错误。"
  - question: "为什么在 Linux 终端里配置好代理内核后，`sudo apt update` 依然走直连超时？"
    answer: "这是因为系统自带的包管理器默认忽略当前普通终端窗口的代理环境变量，而且在使用管理员提权指令时，系统出于安全隔离会重置大部分用户级环境变量。要让包管理器走本地代理端口，最干净的临时做法是在单次更新命令中显式传入代理选项参数；如果您需要这台主机长期通过代理拉取海外软件源，则应在包管理器全局配置目录下新建独立代理配置文件写入监听地址即可。同时切记在配置好包管理器代理后及时记录位置，日后如果停掉本地代理服务，记得同步取消以免更新系统卡死。"
  - question: "Linux 上配置 Docker daemon 走代理拉取镜像的正确步骤是什么？"
    answer: "很多人误以为在终端导出代理环境变量后执行拉取镜像就能走代理，实际上真正负责下载镜像的是后台常驻运行的容器引擎守护进程，它完全看不到您当前交互终端的变量。正确配置步骤是：运行系统服务编辑命令打开容器服务的覆盖配置文件，在服务段落下显式注入代理环境变量以及本地不走代理排除列表，保存退出后重新加载系统服务配置并重启容器守护进程即可流畅拉取镜像。如果容器同时需要访问宿主机本地服务或局域网私有镜像仓库，务必把对应内网网段写进不走代理列表当中。"
  - question: "用 systemd 运行代理核心时，为什么不能直接用 root 前台挂着 tmux 跑？"
    answer: "在终端复用会话里前台挂着运行代理程序一旦遇到服务器意外重启、系统内存回收或程序异常崩溃，服务就会彻底离线且没有任何标准持久化日志留存，远程主机若依赖它拉取关键更新就会彻底失联。采用系统服务守护单元管理不仅可以配置异常自动拉起与网卡就绪后启动依赖，还能通过系统日志命令统一追踪输出，同时借助能力位精确收敛最小网络权限，无需长期滥用最高管理员权限。此外建议把核心配置文件的权限收紧为仅管理员可读写，防止多用户共用服务器时泄露个人订阅凭证与密钥。"
  - question: "Linux 终端开启代理端口后，如何排查本地端口监听正常但无法出站？"
    answer: "当遇到终端走代理报错时，建议按由内向外三步命令行定位：第一步运行端口监听检查命令确认代理核心确实处于监听状态且绑定地址正确；第二步运行命令行网络探测工具通过本地代理端口请求外部测试页，若报连接拒绝是端口填错或服务未起，若卡在加密握手阶段多半是机场节点维护、订阅配置过期或服务器系统时间未同步，此时可用时间状态命令检查网络校时服务是否正常运行。掌握这套标准命令行诊断流后，几乎所有服务端无图形界面下的网络连通性与代理转发故障都能在几分钟内定位。"
---

在 Linux 研发环境中，通过 `sing-box` 或 `mihomo` 二进制文件配合 `systemd` 托管，是比桌面 GUI 更轻量且稳定的运行方式。

## 一、基础部署步骤

1. 下载对应 CPU 架构（`amd64` / `arm64`）的 `sing-box` 或 `mihomo` 官方发行版。
2. 将机场下载的配置文件存放至 `/etc/mihomo/config.yaml` 或 `/etc/sing-box/config.json`。
3. 编写 `/etc/systemd/system/mihomo.service`，配置 `Restart=on-failure` 确保进程异常退出后自动恢复。

## 二、仅对特定终端命令使用代理

若不想开启全局路由，只需在 `~/.bashrc` 或 `~/.zshrc` 中加入快捷函数：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
}
proxy_off() {
  unset http_proxy https_proxy
}
```


## 三、Linux `systemd` 服务托管完整配置示例（以 Mihomo 为例）

在 Ubuntu、Debian 或 Arch Linux 服务器上通过 `systemd` 守护代理内核时，一份规范的单元文件能够保障异常崩溃自动拉起与安全权限隔离：

```ini
[Unit]
Description=Mihomo Proxy Service
After=network.target nss-lookup.target

[Service]
Type=simple
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
Restart=on-failure
RestartSec=5s
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE

[Install]
WantedBy=multi-user.target
```

执行 `sudo systemctl daemon-reload && sudo systemctl enable --now mihomo` 后，即可通过 `journalctl -u mihomo -f` 实时查看分流日志与连接状态（更多 Linux 运维命令可参阅 [Linux 发行版与运维专题](/software/linux/)）。

## 四、Ubuntu `apt` 与 Docker 守护进程的独立代理设置

在无图形界面的 Linux 主机上，仅在 `~/.bashrc` 导出 `http_proxy` 并不能覆盖使用 `sudo` 执行的 `apt` 更新或后台 `dockerd` 服务：
1. **为 `apt` 单独配置代理**：新建 `/etc/apt/apt.conf.d/proxy.conf`，写入 `Acquire::http::Proxy "http://127.0.0.1:7890";` 与 `Acquire::https::Proxy "http://127.0.0.1:7890";`。
2. **为 `systemd` 托管的 Docker 配置代理**：创建 `/etc/systemd/system/docker.service.d/http-proxy.conf`，配置 `Environment="HTTP_PROXY=http://127.0.0.1:7890" "NO_PROXY=localhost,127.0.0.1"` 后执行 `systemctl daemon-reload && systemctl restart docker`（桌面端用户可直接参阅 [Docker Desktop 独立专栏](/software/docker-desktop/)）。

## 五、Linux 代理常见问题（FAQ）

**Q1：为什么执行 `sudo curl ...` 时没有走我刚刚 `export` 的代理？**
A：`sudo` 出于安全考虑默认重置当前用户的环境变量。若希望临时保留代理变量，可使用 `sudo -E curl ...`，或者在内核中直接启用 TUN 模式。

**Q2：没有外网桌面怎么切换机场节点？**
A：在 `config.yaml` 中启用 `external-controller: 127.0.0.1:9090`，通过 SSH 端口转发（`ssh -L 9090:127.0.0.1:9090 user@server`）到本地浏览器即可用 Web 面板可视化切换节点。


## 六、Linux 无图形界面服务器极简配置 `sing-box` / `mihomo` 全流程实战

对于刚接手一台全新 Ubuntu 24.04 / Debian 12 开发机的工程师而言，从零搭建一套安全可控的后台代理服务只需以下五步：
1. **下载官方对应架构二进制文件并校验**：确认架构 `uname -m`（`x86_64` 对应 `amd64`，`aarch64` 对应 `arm64`），从 GitHub 官方 Releases 拉取 [Mihomo](/software/clash-meta/) 或 [sing-box](/software/sing-box/) 核心程序并赋予执行权限（`chmod +x`）移至 `/usr/local/bin/`。
2. **建立专用配置目录与下载订阅**：创建 `/etc/mihomo` 目录，通过 `curl -L -o /etc/mihomo/config.yaml "您的订阅链接"` 拉取配置文件，并下载配套的 `Country.mmdb` 或 `.srs` 规则数据库。
3. **先在前台试运行验证语法**：不要直接托管给 `systemd`，先执行 `/usr/local/bin/mihomo -d /etc/mihomo` 观察终端输出是否有端口冲突（例如 `7890` 已被占用）或 YAML 格式报错。
4. **配置 `systemd` 守护与开机自启**：确认前台运行无报错后 `Ctrl+C` 退出，编写 `/etc/systemd/system/mihomo.service` 并执行 `systemctl enable --now mihomo`。
5. **配置终端快捷别名与免代理网段**：在 `~/.bashrc` 中添加 `proxy_on` / `proxy_off`，并务必导出 `NO_PROXY="localhost,127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"`，确保内网微服务调用与数据库连接绝对直连不受影响。


## 五、Linux 桌面端与无头服务器（Headless Server）部署实战

在 Linux 环境中运行代理客户端，通常分为桌面环境（Ubuntu Desktop、Arch KDE/GNOME）与纯终端无头服务器（Ubuntu Server、Debian）两种典型用法：

### 1. 下载内核与校验架构
首先确认设备 CPU 架构，在终端执行 `uname -m`：x86_64 对应 `amd64` 二进制包，aarch64 对应 `arm64` 二进制包。以 `sing-box` 或 `mihomo` 为例，从官方 GitHub Releases 拉取对应压缩包并解压至 `/usr/local/bin/`，赋予可执行权限 `chmod +x`。

### 2. 配置 systemd 守护进程实现开机自启
不要长期在 `screen` 或 `tmux` 里前台运行代理核心，规范做法是编写 `/etc/systemd/system/proxy-core.service`：
```ini
[Unit]
Description=Local Proxy Core Service
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=root
ExecStart=/usr/local/bin/sing-box run -c /etc/sing-box/config.json
Restart=on-failure
RestartSec=5s

[Install]
WantedBy=multi-user.target
```
保存后执行 `sudo systemctl daemon-reload && sudo systemctl enable --now proxy-core`，即可通过 `journalctl -u proxy-core -f` 实时查看代理日志与分流命中状态。

### 3. APT / Docker / Curl 终端工具适配
在 Linux 下仅启动本地混合端口（如 `127.0.0.1:7890`）还不够，包管理器与容器守护进程需要单独配置代理：
- **APT 代理**：在 `/etc/apt/apt.conf.d/95proxies` 中写入 `Acquire::http::Proxy "http://127.0.0.1:7890/";`。
- **Docker 拉取镜像代理**：通过 `systemctl edit docker` 为 `docker.service` 注入 `Environment="HTTP_PROXY=http://127.0.0.1:7890"` 与 `HTTPS_PROXY`，重载守护进程后即可顺畅拉取海外镜像。
- **排障命令**：使用 `ss -tulpn | grep 7890` 确认端口正常监听，并用 `curl -x http://127.0.0.1:7890 -I https://www.google.com` 验证出口连通性。


## 六、Linux 代理排障常用命令速查与 FAQ

在无图形界面的 Linux 终端环境中排查网络连通性时，建议不要盲目修改配置，而是用标准网络诊断工具逐层确认链路状态：
1. **检查守护进程存活与最近报错**：执行 `sudo systemctl status proxy-core` 确认状态为 `active (running)`；若处于 `activating (auto-restart)` 循环，说明配置文件存在 JSON/YAML 语法错误或端口冲突，应立即执行 `journalctl -u proxy-core -n 50 --no-pager` 查看具体行号报错。
2. **验证本地代理端口与目标出站**：在终端运行 `curl -v --proxy http://127.0.0.1:7890 https://cp.cloudflare.com/generate_204`，正常应返回 `HTTP/1.1 204 No Content`；若提示 `Connection refused`，说明本地监听端口未开启或端口填写错误；若提示 `Proxy CONNECT aborted`，则表明本地核心已收到请求，但远端机场节点握手失败，需检查服务器系统时间是否同步以及订阅配置是否过期。
3. **排查 TUN 模式与防火墙（UFW / firewalld / nftables）冲突**：在 Ubuntu Server 或 Debian 上启用 `tun` 虚拟网卡接口后，若本地容器或局域网转发流量被阻断，需检查 `ip route show` 与 `sysctl net.ipv4.ip_forward` 是否开启转发，并确认 `ufw` 未丢弃来自 `tun0` 接口的回包流量。

**问：Linux 服务器每次更新机场订阅都需要手动重启服务吗？**
答：不必手动重装配置。对于 `sing-box` 或 `mihomo`，您可以编写一个简单的定时脚本（配合 `systemd timer` 或 `crontab`），每周拉取一次官方订阅文件并校验语法合法性（例如 `sing-box check -c config.json`），校验通过后再执行 `systemctl reload` 或 `restart`，从而避免损坏的配置直接导致远程服务器断网失联。


**问：Ubuntu 或 Debian 上如何让 `sudo apt update` 临时走本地代理端口而不改动全局配置？**
答：如果只是临时拉取某个境外软件源或安全更新，不需要永久修改 `/etc/apt/apt.conf.d/` 目录，只需在单次命令中传入 `-o Acquire::http::Proxy="http://127.0.0.1:7890"` 参数即可（例如 `sudo apt -o Acquire::https::Proxy="http://127.0.0.1:7890" update`）。命令执行结束后不会对系统留下任何代理残留，非常适合在多台生产服务器之间快速做单次维护操作。


**问：在多用户共享的 Linux 服务器上，把个人机场订阅放在公共 `/etc/` 目录下安全吗？**
答：不安全。如果一台开发机有多名同事共用 SSH 登录，直接将包含个人账号 UUID 与密钥的配置文件存放在全员可读的 `/etc/sing-box/config.json` 中，会导致凭证泄露。规范做法是将配置文件权限严格收紧为 `chmod 600` 并仅归属管理员，或者在个人 `$HOME/.config/` 目录下以普通用户身份启动非特权混合端口供个人环境变量调用。
