---
title: "Ubuntu/Debian 官方仓库安装 Docker Engine 与 Compose 插件标准化步骤"
description: "基于 Docker 官方 APT 仓库在 Ubuntu 与 Debian 服务器上安装 Docker Engine 与 Docker Compose v2 插件的标准流程，包含旧版清理、密钥配置、非 root 授权与日志轮转。"
columnSlug: "docker-desktop"
os: "Linux"
topic: "Docker容器管理"
updatedAt: "2026-12-13"
officialSource: "https://docs.docker.com/engine/install/ubuntu/"
faqs:
  - question: "为什么不建议直接执行 apt install docker.io 来安装 Docker？"
    answer: "乌班图与德班发行版自带软件仓库中的默认旧版容器软件包通常版本严重滞后，且缺乏最新版的第二代原生编排子命令以及现代构建缓存特性，更容易在运行现代容器编排模板时出现语法兼容报错或功能缺失。而从容器官方软件仓库安装最新社区版引擎、命令行客户端、容器运行时与官方编排插件，能够确保您获得经过官方完整测试的最新稳定版引擎与配套插件，后续通过标准的系统包管理器即可同步获取安全补丁与功能升级，维护周期也更加清晰可控、便于长期运维与自动化部署。"
  - question: "安装完成后运行 docker ps 提示 permission denied while trying to connect to the Docker daemon socket 怎么办？"
    answer: "这是因为容器守护进程默认监听的本地通信套接字仅对管理员用户和指定用户组成员开放读写权限。当使用普通运维账户直接执行容器查看或管理命令时就会被系统内核拒绝访问。标准解法是将当前普通用户加入对应的容器权限用户组，随后必须完全退出当前远程终端会话并重新登录，或者执行临时切换组命令刷新当前终端的组权限缓存即可生效。同时需要特别注意安全边界：加入该用户组在权限等价上几乎等于拥有宿主机最高管理员权限，因此切勿将不可信用户加入该权限组。"
  - question: "新版 docker compose（无连字符）与旧版 docker-compose（带连字符）有什么区别？"
    answer: "早期基于脚本语言编写的独立一代二进制编排工具已于二零二三年正式停止官方维护，不仅冷启动速度较慢，还经常在较新的容器网络模式、依赖等待条件或健康检查字段上报错不兼容。现代标准化部署统一使用基于编译语言重写的二代官方编排插件，它作为原生子命令直接集成在主命令行工具中，调用方式为空格分隔的两词指令。新版本完美支持多环境配置组合、更快的并发镜像构建以及完整的最新编排规范，日常编写部署文档与自动化脚本时请彻底告别带连字符的旧指令。"
  - question: "在国内或网络受限的云服务器上拉取 Docker 官方仓库密钥和镜像超时该如何处理？"
    answer: "如果在执行下载命令获取官方签名公钥或刷新软件源索引时发生连接超时，首先应当检查服务器自身的域名解析配置与出站网络连通性。在遵循合规网络环境的前提下，可以确认系统根证书包已更新到最新版本，或按官方文档规范配置适配当前区域的镜像加速器与系统代理通道。对于容器引擎运行时的守护进程网络代理，切勿直接依赖终端会话导出的环境变量（因为它们只影响终端进程自身），而应通过系统服务管理器的扩展覆盖配置文件为容器服务单独注入代理变量并重载生效。"
  - question: "为什么刚跑了几个容器没几天，宿主机的根目录磁盘空间就突然被 Docker 占满了？"
    answer: "最常见的隐形元凶并非容器镜像本身，而是默认处于完全无限制状态的容器标准输出运行日志。容器引擎默认使用文本文件日志驱动且不会自动限制单个日志文件体积与历史保留份数，一旦某个业务容器出现异常死循环打印报错堆栈，几天内就能在系统盘存储目录下生成几十吉字节的巨型日志文件。此外，频繁重新构建或拉取更新镜像还会留下大量没有标签的悬空镜像层与构建缓存，因此必须在装机初始化阶段就在守护进程配置文件中配好日志轮转上限与定期清理策略。"
---

在生产环境部署容器化服务时，许多新手为了图省事，习惯直接运行发行版自带的 `apt install docker.io` 或者从网上找来来路不明的一键脚本。前者往往导致引擎版本陈旧、缺少原生 `docker compose` v2 支持；后者则可能混入非官方源或留下难以审计的残留配置。遵循 Docker 官方文档推荐的 APT 仓库安装规范，不仅能确保获得原汁原味的 `Docker Engine`、`containerd` 与 `Compose` 插件，还能在后续通过标准的 `apt` 体系平滑升级。以下流程适用于 Ubuntu 22.04/24.04 及 Debian 11/12 等主流无图形服务器。

## 第一步：彻底清理冲突的旧版或第三方软件包

在引入官方仓库之前，必须先清除系统上可能预装的发行版维护包或早期残余组件，避免包管理器在升级时发生文件覆盖冲突。需要注意的是，下面这条卸载指令仅移除软件包本身，并不会删除 `/var/lib/docker/` 目录下已有的容器数据卷与镜像（若需全新抹除才需手动清理该目录）：

```bash
for pkg in docker.io docker-doc docker-compose docker-compose-v2 podman-docker containerd runc; do
  sudo apt-get remove -y $pkg 2>/dev/null
done
```

如果您对包管理器的依赖清理机制还不熟悉，可以先了解 [Ubuntu 与 Debian apt 软件包管理实战](/software/linux/) 中的底层逻辑，确保卸载动作干净利落。

## 第二步：配置官方 GPG 签名密钥与软件源

现代 Ubuntu 与 Debian 已全面弃用存在安全隐患的全局 `apt-key`，官方标准做法是将 Docker 仓库的公钥独立存放在 `/etc/apt/keyrings/` 目录，并在源文件中通过 `signed-by` 显式绑定。

先更新包索引并安装 HTTPS 传输与证书校验所需的基础工具：

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg
```

接着创建专用密钥目录并下载导入 Docker 官方 GPG 公钥（以下以 Ubuntu 为例；若使用 Debian 系统，只需将 URL 中的 `ubuntu` 替换为 `debian`）：

```bash
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

随后写入标准化的 APT 源配置文件。利用 `/etc/os-release` 中的 `VERSION_CODENAME` 变量动态适配当前系统代号（如 `noble`、`jammy` 或 `bookworm`），避免手动硬编码出错：

```bash
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
```

如果是 Debian 服务器，请将上面路径中的 `ubuntu` 改为 `debian` 即可，其余结构完全一致。

## 第三步：安装 Docker Engine 与核心插件全家桶

刷新本地软件源索引，确认能够正常拉取到 Docker 官方仓库的元数据后，一次性安装引擎本体、命令行客户端、容器运行时以及 Buildx 与 Compose v2 插件：

```bash
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

安装完成后，包管理器会自动注册并拉起 `docker.service` 与 `containerd.service` 两个系统服务，并默认设置为开机自启。可以通过以下命令验证服务状态与组件版本：

```bash
sudo systemctl status docker --no-pager
docker --version
docker compose version
```

正常情况下，`docker compose version` 会输出类似 `Docker Compose version v2.x.x` 的信息，表明现代原生编排插件已就绪。若希望深入了解后台服务单元的精细化控制，可参阅 [systemd 服务管理规范](/software/linux/systemd/)。

## 第四步：生产级初始化调优与非 root 授权

刚装好的 Docker 虽然已经能跑通 `hello-world`，但距离生产级长期稳定运行还有两项极其关键的初始化配置必须补全：普通用户免 `sudo` 授权，以及全局容器日志轮转限制。

### 1. 配置普通运维账户免 sudo 操作

在日常维护中频繁使用 `root` 或 `sudo` 运行容器命令并不方便，将当前受信任的运维用户加入 `docker` 用户组即可解决权限问题：

```bash
sudo usermod -aG docker $USER
newgrp docker
```

执行 `docker ps` 验证无需 `sudo` 也能正常列出容器列表。需要特别强调安全边界：由于容器默认可以挂载宿主机根目录并共享内核，能够调用 Docker Socket 的用户事实上等同于具备了宿主机的最高提权能力，因此仅可将该权限授予核心管理员账户，相关主机安全基线建议可同步参照 [Linux 服务器安全基线与 SSH 加固](/software/linux/security-permissions/)。

### 2. 配置 daemon.json 强制开启日志轮转

如前所述，未限制日志大小的容器是导致服务器硬盘爆满的头号杀手。强烈建议在部署第一个业务容器前，先创建或编辑 `/etc/docker/daemon.json`，强制将默认日志驱动设置为带体积上限与份数轮转的 `json-file` 模式，并开启 BuildKit 清理策略：

```bash
sudo tee /etc/docker/daemon.json > /dev/null <<'EOF'
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "50m",
    "max-file": "3"
  },
  "live-restore": true
}
EOF
```

其中 `"live-restore": true` 是一个非常实用的生产特性：当宿主机需要平滑升级 Docker Engine 或重载守护进程配置时，正在运行的业务容器可以继续保持存活而不会被连带重启。修改完成后验证 JSON 语法并重启服务使配置生效：

```bash
sudo systemctl daemon-reload
sudo systemctl restart docker
```

如果后续运维过程中还是因为历史构建缓存积累过多而触发磁盘空间预警，可随时结合 [磁盘空间与 Inode 耗尽排查流程](/software/linux/) 与 `docker system df` 命令进行精准瘦身。

## 第五步：验证 Compose 编排与开机自启

为了确认引擎网络、DNS 解析以及 Compose 插件均工作正常，可以在临时目录编写一个极简的 `compose.yaml` 进行端到端验证：

```bash
mkdir -p /tmp/docker-verify && cd /tmp/docker-verify
cat <<'EOF' > compose.yaml
services:
  probe:
    image: alpine:latest
    command: ["sh", "-c", "echo 'Docker & Compose OK' && sleep 2"]
EOF
docker compose up
docker compose down
cd ~ && rm -rf /tmp/docker-verify
```

当终端清晰打印出 `Docker & Compose OK` 并顺利退出清理后，整套 Docker Engine 与 Compose v2 运行环境便已达到标准化交付状态。您可以随时前往 [Docker 容器与环境管理专题](/software/docker-desktop/) 获取更多进阶编排与镜像构建最佳实践。

## 六、生产环境必做的三项收尾配置

在 Ubuntu 或 Debian 服务器上装好 Docker Engine 与 Compose 插件只是部署容器服务的起点。如果直接采用默认配置长期运行业务容器，很快就会遇到磁盘被日志撑爆、防火墙规则被容器端口暴露绕过，或者国内拉取海外基础镜像超时等问题。建议在正式上线服务前按顺序完成以下三项收尾加固：

### 1. 限制容器标准输出日志体积（防止磁盘写满）

Docker 默认的 `json-file` 日志驱动不会自动限制单个容器的日志大小。只要某个后端服务在后台持续打印异常堆栈，几个月后单个日志文件就可能膨胀到几十吉字节，最终导致整台服务器磁盘耗尽宕机。最稳妥的办法是在宿主机的 `/etc/docker/daemon.json` 中全局开启日志轮转：设置最大单文件体积为十兆字节、最多保留三个历史滚动文件，并顺手开启实时监控指标或自定义镜像加速代理地址。修改保存后执行配置重载与守护进程重启，此后所有新建容器都会自动继承该安全上限。

### 2. 配置守护进程级 HTTP/HTTPS 代理

与命令行工具不同，执行容器镜像拉取命令时，真正向外部镜像仓库发起网络请求的并非当前登录用户的 Shell 终端，而是后台以管理员身份运行的容器守护进程。因此仅仅在当前终端导出代理环境变量并不会对拉取动作生效。如果服务器需要通过本地代理端口加速拉取海外官方镜像，必须为容器服务创建独立的系统服务扩展目录与代理配置文件，在其中显式声明内部服务环境变量，再执行守护进程重载与服务重启使其生效。

### 3. 定期清理悬空镜像与构建缓存

在持续迭代更新镜像版本的服务器环境中，每次重新构建或升级镜像都会遗留大量没有标签的悬空中间层以及陈旧的构建缓存。建议每月通过系统巡检核查一次容器磁盘占用情况，确认无重要数据卷误删风险后，针对性清理已经停止的临时测试容器与过期构建缓存，同时注意切勿在未确认容器停止原因的情况下盲目使用带有数据卷删除参数的清理命令，以免误删尚未挂载备份的持久化数据库目录。更多系统维护知识可参考 [Linux 专题中心](/software/linux/)。

在实际服务器日常运维中，建议同时配合防火墙策略与非 root 用户组权限边界做好纵深防护，定期检查容器端口映射是否意外暴露至公网，确保本地开发与线上部署兼顾稳定与安全。
