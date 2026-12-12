---
toolSlug: "openai-codex"
name: "OpenAI Codex"
developer: "OpenAI"
officialUrl: "https://openai.com/index/introducing-codex/"
category: "AI编程"
platforms: ["Web (ChatGPT Cloud)", "macOS", "Linux", "Windows (WSL2)"]
pricingModel: "包含于ChatGPT付费订阅 / API按量"
startingPrice: "ChatGPT Plus / Pro 起或 CLI 开源免费配API"
summary: "OpenAI 推出的云端异步软件工程智能体及开源终端 Codex CLI 工具，支持在隔离沙盒中并行完成编码、修 Bug 与提交 PR。"
updatedAt: "2026-12-12"
featured: false
faqs:
  - question: "开源的 OpenAI Codex CLI 工具和几年前 API 里已下线的旧 Codex 模型是一回事吗？"
    answer: "完全不是一回事！早期 2021 年的 Codex API 是面向 GPT-3 时代初代代码补全模型且早已退役；而 2025 年起 OpenAI 开源推出的 **OpenAI Codex CLI**（`github.com/openai/codex`）以及集成在 ChatGPT 中的云端 **Codex 软件工程智能体**，是基于新一代高推理能力模型（如 o3/o4-mini/GPT-5 代码系列）构建的现代命令行与异步研发代理，能够直接在本地终端或云端沙盒独立完成功能开发、写测试与提交 PR。对于原本就高度认可推理模型代码逻辑严密性的开发者而言，这一现代命令行智能体提供了一条极具生产力的新工作流。对于希望在本地终端与云端沙盒同时拥有高推理代码智能体的团队来说，这是一款非常值得尝试的工具。"
  - question: "在本地终端安装并使用 OpenAI Codex CLI 有哪些模式和安全权限管控？"
    answer: "通过 `npm install -g @openai/codex`（或 macOS Homebrew）安装后，Codex CLI 内置了三级极其注重工程安全的审批权限机制：**Suggest（仅建议）** 模式只读文件并在修改前逐一征求确认；**Auto Edit（自动编辑）** 允许直接读写代码文件但在执行终端命令前仍需您点头；**Full Auto（全自动沙盒）** 则会在网络隔离的操作系统沙盒（如 macOS Seatbelt / Linux 容器）中自主改代码跑测试，既高效又防误删主机文件。平时探索陌生开源项目或修改核心生产目录时建议保留审批确认，而把全自动模式放心地用在独立沙盒与测试分支跑自动化修复。合理根据任务风险程度切换建议、自动编辑或沙盒全自动模式，既能放开手脚提效又能牢牢守住主机安全。"
  - question: "OpenAI Codex CLI 是否也能像 Claude Code 一样直接用 ChatGPT Plus 账号登录免去单独充 API？"
    answer: "是的！OpenAI 同样打通了消费级订阅与终端工具的壁垒：安装最新版 `codex` CLI 后，您既可以填入自己的 `OPENAI_API_KEY` 按 API 用量付费，也可以直接选择 **Sign in with ChatGPT**，使用您的 **ChatGPT Plus ($20/月) 或 Pro 订阅账号** 在终端内完成授权登录，直接共享订阅内包含的代码智能体额度，大幅降低了日常开发者的测试成本。这种打通个人订阅账户的授权模式极大降低了入门门槛，让您用一份常规会员费用即可兼顾网页端对话与本地终端工程自动化。直接通过个人会员账号授权登录终端后，日常写代码改测试几乎不需要再额外去折腾接口充值与账单预警。无论是日常查错还是批量写单元测试都非常顺手划算。"
  - question: "在项目里配置 `AGENTS.md`（或指令文件）对 Codex CLI 有什么帮助？"
    answer: "`AGENTS.md` 是一种逐渐被多款开源编程智能体采纳的通用项目上下文规范文件。您可以在代码库根目录或特定子模块目录下创建 `AGENTS.md`，写明该模块的构建指令、类型校验脚本、环境变量约定以及代码提交规范。Codex CLI 在切入工作目录时会自动把各级 `AGENTS.md` 纳入指令系统，确保生成的代码一出手就符合工程架构标准而无需反复返工。保持项目说明文档简洁清晰且与实际脚本同步更新，不仅有助于命令行智能体一次写对代码，对团队人类新成员也是极好的入职文档。把项目核心目录结构、运行指令与编码约束写进标准指令文件，能大幅提升智能体一次性写对代码的概率。"
  - question: "运行 Codex CLI 报错网络超时或提示不支持当前国家地区如何排查？"
    answer: "OpenAI Codex CLI 及云端 Codex Agent 对网络出口所在地区要求与 ChatGPT 主站完全一致（不支持香港节点）。如果在终端里卡在授权回调或模型请求阶段，请确认桌面代理客户端已启用 **TUN 模式**（或在终端正确导出 `HTTP_PROXY`/`HTTPS_PROXY` 变量），并在客户端策略组中把 `openai.com`、`chatgpt.com` 与 `api.openai.com` 稳定指向美国、日本或新加坡节点。遇到授权跳转卡住时先排查当前节点是否属于官方支持国家地区，切换至低丢包美国或日本节点并清理缓存即可顺利完成认证。排查认证超时时先核对代理客户端是否完整接管终端流量，并切换至延迟稳定的受支持国家或地区节点。同时确认终端里没有残留旧的失效代理变量以免引起连接冲突。"
---

## 一、工具介绍与官方网站信息

**OpenAI Codex** 在 2025–2026 年完成了向**异步软件工程智能体（Software Engineering Agent）**的全面演进，官方发布与文档入口为 `https://openai.com/index/introducing-codex/`（开源终端版仓库为 `https://github.com/openai/codex`）。它分为两大形态：一是深度集成于 ChatGPT 界面中的**云端沙盒编程智能体**，可在后台同时并行处理多个编码与测试任务；二是轻量开源的本地终端工具 **Codex CLI**。

## 二、支持平台与安装方式

1. **云端版（ChatGPT Web 端内）**：在支持地区的海外网络环境下登录 `https://chatgpt.com/`，在左侧或导航栏进入 `Codex` 工作区并绑定 GitHub 账号。
2. **本地开源 Codex CLI（macOS / Linux / Windows WSL2）**：需安装 Node.js 22+（或对应 LTS 版本），在终端全局安装：
   ```bash
   npm install -g @openai/codex
   ```
   随后配置 `OPENAI_API_KEY` 环境变量（或使用 ChatGPT 账号 OAuth 登录）即可在任意本地项目目录运行 `codex`。

## 三、账号配置与 `AGENTS.md` 规范文件

1. **授权 GitHub 仓库（云端版）**：在 Codex 设置中勾选允许访问的特定 GitHub 仓库，并在环境配置脚本中预先安装项目依赖（如 `npm ci` 或 `pip install -r requirements.txt`），以便云端沙盒断网运行测试前依赖已就绪。
2. **编写 `AGENTS.md`**：在项目根目录放置 `AGENTS.md`，写明测试命令、Lint 规范与目录约定，Codex 智能体在执行任务前会自动遵循其中的工程指令。

## 四、核心功能与实操案例

### 1. 云端异步多任务并行（Code & Ask 模式）
**实战案例**：当您在项目看板上积压了 3 个互不冲突的小需求（例如：① 为登录页增加邮箱格式正则校验；② 修复导出 CSV 时的中文乱码；③ 为工具函数补充 5 个边界单元测试）。您可以在 ChatGPT Codex 界面一次性分派这 3 个独立任务并点击 `Code`。Codex 会同时启动 3 个独立的云端 Docker 沙盒环境，各自拉取代码、修改文件并反复运行测试，完成后为您展示详尽的终端测试日志与代码 Diff，您只需审核无误后点击 `Create PR` 合并回 GitHub。

### 2. 本地 Codex CLI 快速重构
在本地终端运行 `codex` 后，可根据安全偏好切换审批模式（如 `Suggest` 仅建议、`Auto Edit` 自动编辑文件或 `Full Auto` 在沙盒限制下自动执行测试命令）。

## 五、免费版与付费版价格核实

根据 OpenAI 官方开放政策（具体以 `https://openai.com/chatgpt/pricing/` 与 `https://platform.openai.com/docs/pricing` 实时页为准）：
- **云端 Codex 智能体**：向 **ChatGPT Pro、Plus、Team 与 Enterprise** 付费用户逐步开放，包含在对应订阅配额内（具体每日/每小时并行任务上限随套餐档位有所差异）。
- **开源 Codex CLI**：CLI 工具本身遵循 Apache-2.0 协议**免费开源**，运行消耗的算力支持关联 ChatGPT 订阅额度或通过 OpenAI Platform API 按 Token 计费。

## 六、优缺点与使用限制

- **优势**：云端异步并行处理多个编码任务不阻塞本地电脑、每次交付均附带真实沙盒测试日志、CLI 版本开源透明。
- **局限**：云端沙盒在执行编码任务期间通常断网（需提前在环境初始化阶段配置好依赖）；国内网络需配合稳定海外代理访问。

## 七、常见问题与故障排查

1. **云端 Codex 沙盒运行测试提示缺少依赖**：检查 Codex 环境设置中的 `Setup Script`，确保在联网初始化阶段完整执行了 `npm install` 或 `pip install`。
2. **本地 Codex CLI 报错连接失败**：检查终端是否配置了 `HTTP_PROXY`/`HTTPS_PROXY` 环境变量或已在代理软件开启 **TUN 模式**。

**官方资料来源**：`https://openai.com/index/introducing-codex/` 与 `https://github.com/openai/codex`（最后核实时间：2026-12-12）。


## 八、OpenAI Codex 安全沙盒机制与团队并发开发规范

在将云端异步智能体与本地 Codex CLI 融入日常研发流程时，建立清晰的工程边界能有效避免“AI 改乱主分支”的风险：
1. **云端沙盒的断网安全隔离设计**：OpenAI Codex 云端容器在完成依赖安装后，执行实际编码与测试阶段默认处于**完全断网隔离状态**，仅能操作克隆下来的仓库代码与本地测试数据库。这一设计从物理上杜绝了模型在执行未知测试脚本时意外访问外部敏感接口或泄露密钥的隐患。
2. **多任务拆分粒度建议**：向云端 Codex 派发任务时，最理想的粒度是“单个独立 Issue（预计修改 2–8 个文件，具备明确单测验收标准）”。与其让它一次性重写整个后台架构，不如拆分成 4 个互不耦合的小任务并行派发，再逐一审查生成的 PR Diff。
3. **本地 Codex CLI 与 Git 工作流配合**：在本地运行 Codex CLI 前，务必先确保工作区 `git status` 干净或已新建独立特性分支（`git checkout -b feat/ai-refactor`），以便随时用 `git diff` 审查或 `git reset` 回滚。

## 九、OpenAI Codex 选型定位总结

如果您已经订阅了 ChatGPT Plus/Pro，且代码托管在 GitHub 上，云端 Codex 非常适合处理**“积压的独立小 Bug、单元测试补全、文档同步更新”**这类可异步并行的工程琐事，把人类工程师的精力解放出来专注核心架构设计。


## 十、OpenAI Codex 实战排障、CI 联动与代码审查规范

在日常将 OpenAI Codex 云端异步智能体与本地 Codex CLI 结合使用时，掌握以下四项实战要点能进一步提高工程可靠性：
1. **利用 `Ask` 模式先行探索陌生代码库**：接手一个缺乏文档的遗留开源项目时，先不要急着点 `Code` 让云端 Codex 改代码，而是使用 `Ask` 模式提问：“请梳理用户认证从前端登录表单到后端 JWT 签发的完整调用链，列出涉及的核心文件路径。”快速建立全局认知后再派发修改任务。
2. **编写清晰的验收标准（Acceptance Criteria）**：向云端 Codex 分派任务时，描述得越像一份标准的 GitHub Issue（包含复现步骤、期望行为与必须通过的测试命令），生成 PR 的一次通过率就越高。
3. **本地 Codex CLI 搭配 `--approval-mode` 灵活切换**：在探索性原型目录可使用半自动或全自动模式加快迭代；而在核心生产分支，始终保持 `suggest` 人工审批模式，逐条确认文件变更。
4. **切勿跳过人工 Code Review**：无论沙盒测试日志多么绿灯，合并 AI 生成的 PR 前务必人工核对边界条件、数据库索引影响与安全鉴权逻辑。


## 十一、OpenAI Codex 异步研发节奏与团队文化适配
将云端异步软件工程智能体（Codex）融入日常研发节奏，需要团队在任务拆解与文档习惯上做轻微调整：越是拥有清晰 `AGENTS.md` 规范、完善自动化测试覆盖率以及模块化代码结构的仓库，Codex 并行交付的 PR 质量就越高。建议从非核心边缘 Bug 修复与测试补全开始试用，逐步建立起“人类负责架构设计与最终 Review、Codex 负责并行落地实现”的高效协作模式。

此外，对于同时使用本地开源 Codex CLI 与云端异步容器的工程团队来说，建立清晰的 `AGENTS.md` 规范与自动化测试基线，是让 AI 编程智能体稳定产出可合并代码的核心前提。

同时，随着 OpenAI Codex 云端沙盒与本地 CLI 的持续协同演进，研发团队可以通过不断完善项目测试用例与 `AGENTS.md` 工程约束，将更多重复性的分支修复、文档补全与测试编写安全地委托给异步智能体并行完成。

最后，建议开发者结合自身代码托管习惯灵活搭配云端异步 Codex 与本地开源 Codex CLI，并始终坚持以自动化测试和严格的人工 Review 把控最终代码质量。
同时建议研发团队在云端 Codex 沙盒配置中提前写好依赖安装脚本与常用测试命令，确保每次异步派发任务都能顺利完成自动化验证并返回高质量补丁。
同时建议根据任务风险等级灵活切换 Codex CLI 审批模式，在探索原型与生产修改之间保持合理安全边界。
确保云端与本地研发流程稳健协同。
同时定期更新工程测试用例与依赖缓存，保持异步审查高效顺畅。