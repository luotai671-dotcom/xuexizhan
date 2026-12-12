---
toolSlug: "stable-diffusion"
name: "Stable Diffusion"
developer: "Stability AI & 开源社区"
officialUrl: "https://stability.ai/"
category: "AI绘画"
platforms: ["Windows", "macOS", "Linux", "Cloud API"]
pricingModel: "开源本地免费 / 云端API付费"
startingPrice: "本地开源免费"
summary: "最具生态深度的开源本地 AI 图像生成体系，配合 ComfyUI 节点流与 ControlNet/LoRA 插件可实现像素级精准控制。"
updatedAt: "2026-12-12"
featured: false
faqs:
  - question: "Stable Diffusion 和 Midjourney 最大区别是什么？普通笔记本电脑能跑得动吗？"
    answer: "最大区别在于 **“完全开源免费 + 本地可控部署”**：Midjourney 必须按月付费连云端；而 Stable Diffusion（配合 ComfyUI 或 WebUI）所有模型权重和插件完全开源，只要装在自己电脑上，生成十万张图也**零额外订阅费、完全离线且没有云端内容审查限制**。硬件门槛方面，流畅运行 SDXL 或 SD 3.5 建议配备至少 **8GB 至 12GB 显存的 NVIDIA RTX 独立显卡**（Mac M 系列统一内存 16GB+ 也可通过适配启动但速度慢于 N 卡）；若只有轻薄本集显，则建议改用云端算力平台。如果您注重绝对隐私创作安全、预算充足且电脑配备了中高端独立显卡，本地离线部署带来的自由度是云端工具无法替代的。只要显卡显存达标且愿意花点时间熟悉节点工作流，本地离线生图的自由度几乎没有上限。"
  - question: "新手入坑本地 Stable Diffusion 应该选 A1111 WebUI、Forge 还是 ComfyUI？"
    answer: "界面选型取决于您的动手偏好：如果您希望一打开就像常规修图软件一样，左边填词右边出图直观上手，基于传统 WebUI 深度优化且极度省显存的 **SD WebUI Forge** 是新手首选（对 6G–8G 显存优化极好）；但如果您看重长远生产力、想复现 B站/GitHub 上大神分享的一键换装、工作流串联视频与精细 ControlNet 控制，请直接学习 **ComfyUI**——它采用节点连线架构，把显存压榨到极致且一键拖入别人生成的 PNG 图片就能还原整套参数节点。刚起步的初学者建议先用直观界面熟悉采样器、步数与提示词权重，等跑通出图逻辑后再进阶节点流画布挖掘全部潜力。"
  - question: "什么是 LoRA 和 ControlNet，为什么它们是 Stable Diffusion 精准控制的核心？"
    answer: "如果说基础大模型（Checkpoint）是画师的基本功，**LoRA** 就是轻量级“画风/人物特征外挂包”（通常只有几十到几百 MB），挂载后能让模型瞬间学会特定电商产品质感、国风线稿或固定虚拟代言人长相；而 **ControlNet** 则是给画师的“构图骨架尺”，您可以塞入一张火柴人线稿（OpenPose）、建筑边缘图（Canny）或室内深度图（Depth），强迫 AI 严格按照指定动作姿势和透视结构上色渲染，彻底告别盲盒抽卡。通过组合基础模型、特定画风外挂包与骨架控制线稿，设计团队可以把出图结果精准控制在商业落地所需的构图范围之内。把基础模型、风格外挂与骨架控制线稿配合起来就能产出高度符合商业构图要求的图像。"
  - question: "从 Civitai 或 Hugging Face 下载开源模型时怎么防范恶意代码和安全风险？"
    answer: "开源生态早期曾流行过 `.ckpt` / `.pt` 格式的模型文件，由于其底层使用了 Python `pickle` 序列化机制，理论上有被恶意植入木马代码的风险。**安全铁律：下载 Checkpoint、LoRA 或 VAE 模型时，请一律优先选择 `.safetensors` 后缀的安全张量格式文件！** 同时安装未知的 ComfyUI 第三方自定义节点（Custom Nodes）前，先查看其 GitHub 仓库 Star 数和最近维护记录，不要随意运行来路不明的一键懒人整合包脚本。始终坚持安全张量格式并谨慎审查第三方脚本插件来源，是每一位本地部署开源生图玩家不可忽视的电脑安全防线。坚持只下载安全张量格式权重并仔细核对第三方扩展来源能切实保障本地电脑安全。"
  - question: "跑图时遇到 `CUDA out of memory`（显存溢出）报错有什么常见救场参数？"
    answer: "在 8GB 显存显卡上跑高分辨率出图或开高清修复（Hires.fix）极易触发显存不足报错。排查与调优顺序如下：第一，先把初始出图分辨率设为官方标准基数（SD1.5 用 512×768，SDXL 用 1024×1024），不要一上来直接生 4K；第二，在启动参数或界面开启 FP8/FP16 半精度量化与 `--medvram` 省显存模式；第三，使用 **Tiled VAE / Tiled Diffusion** 分块渲染大图功能，即可用中小显存稳定输出超高分辨率细节成图。遇到高分辨率放大显存吃紧时，学会开启半精度量化与分块渲染技术，同样能用八吉字节中端显卡稳定跑出精细商用大图。掌握半精度量化与分块渲染技巧后，中等显存显卡同样能稳定输出超高分辨率精美大图。"
---

## 一、工具介绍与官方网站信息

**Stable Diffusion** 是由 **Stability AI** 联合学术界与全球开源社区推动的开源图像扩散模型体系，官方主页为 `https://stability.ai/`，模型权重主要托管于 Hugging Face 开源社区。与闭源云端生图工具不同，Stable Diffusion 最大的价值在于**完全本地离线运行、零内容审查限制、可无限微调（LoRA）以及借助 ControlNet 实现工业级的构图与线稿精确控制**。

## 二、支持平台与本地部署方式（ComfyUI）

1. **Windows 端（最推荐）**：前往 GitHub `comfyanonymous/ComfyUI` 官方仓库下载便携整合包（Portable Standalone），解压后只需将模型权重放入 `ComfyUI/models/checkpoints/`，双击 `run_nvidia_gpu.bat` 即可在浏览器打开本地操作界面（`http://127.0.0.1:8188`）。
2. **Linux 端**：通过 Python 3.10+ 虚拟环境拉取源码安装 PyTorch（CUDA 版），适合部署在多卡计算服务器并通过局域网端口共享给团队使用。
3. **macOS 端**：支持通过 Git 克隆并在 Apple Silicon 芯片上启用 PyTorch MPS 后端运行，但高分辨率出图速度低于同价位 NVIDIA 独显主机。

## 三、基础配置与必备插件

1. **安装 ComfyUI Manager**：将开源插件管理器放入 `custom_nodes` 目录后，即可在网页界面一键搜索安装缺失节点与更新扩展。
2. **准备基础模型与 VAE/LoRA**：根据硬件显存选择 SDXL 或 SD 3.5 系列底模，配合专门训练的电商产品、二次元或建筑室内 LoRA 权重。

## 四、核心功能与实操案例

### 1. ControlNet 线稿上色与室内设计渲染
**实战案例**：建筑或室内设计师手头有一张黑白 CAD 平面布局线稿图。在 ComfyUI 中加载 **ControlNet（Canny 或 Depth 深度模型）** 节点，将线稿图接入控制条件，再在正向提示词中输入“modern minimalist living room, oak wood floor, soft natural daylight, architectural photography”。运行工作流后，Stable Diffusion 会严格贴合原线稿的每一根门窗与家具轮廓线进行光影材质渲染，完全不会出现构图乱跑的情况，这是纯文本生图工具难以企及的工程可控性。

### 2. 批量自动化换背景与局部修复（Inpainting）
通过搭建包含“自动抠图分割（SAM/RMBG）+ 背景重绘 + 色彩融合”的 ComfyUI 工作流，电商团队可以在本地零 API 费用地批量处理数百张商品白底图。

## 五、免费版与付费版价格核实

- **本地开源部署**：软件本身与社区开源权重**完全免费**，唯一成本是本地电脑硬件显卡与电费。
- **云端托管 API（Stability Platform）**：若无本地高性能显卡，可通过 `platform.stability.ai` 购买点数（Credits）按次调用官方托管接口。

## 六、优缺点与使用限制

- **优势**：本地完全隐私、无持续月费、ControlNet 与 LoRA 生态极其庞大、可高度定制自动化工作流。
- **局限**：新手学习曲线陡峭（需要理解节点流、采样器、CFG 与显存优化）；对本地显卡硬件有一定门槛。

## 七、常见问题与故障排查

1. **运行工作流报 `CUDA out of memory`（显存溢出）**：降低单次生成分辨率（如先出 `1024x1024` 再配合放大节点），或在启动脚本中加入 `--lowvram` 参数。
2. **ComfyUI 提示缺少自定义节点（Missing Nodes）**：打开右下角 `Manager -> Install Missing Custom Nodes`，一键补齐他人分享工作流所需的插件并重启服务。

**官方资料来源**：`https://stability.ai/` 与 `https://github.com/comfyanonymous/ComfyUI`（最后核实时间：2026-12-12）。


## 八、Stable Diffusion 显存优化与生产级工作流规范

在本地部署 Stable Diffusion（尤其是配合 ComfyUI）时，硬件资源调度与工作流模块化管理是决定产出效率的关键：
1. **消费级显卡（8GB–12GB）显存优化技巧**：在运行 SDXL、SD3.5 或大型 ControlNet 链条时，尽量选用 `fp8` 或 `bf16` 精度权重；在 ComfyUI 中合理使用 `Tiled VAE Decode` 分块解码节点，可以在不爆显存的前提下安全输出 2K/4K 高清大图。
2. **工作流版本管理与团队共享**：ComfyUI 生成的每一张 PNG 图片的元数据（Metadata）中都完整嵌入了当时的 JSON 节点流。看到团队同事或社区大神分享的优秀成品图时，只需把那张 PNG 图片直接拖进自己的 ComfyUI 浏览器画布，即可瞬间还原一模一样的全部节点、提示词与种子参数。
3. **LoRA 权重叠加克制原则**：同时挂载超过 3 个不同画风的 LoRA 时极易导致画面过饱和或肢体崩坏，建议将每个 LoRA 的权重控制在 `0.6–0.85` 之间逐步微调。

## 九、Stable Diffusion 在 AI 绘画体系中的不可替代性

虽然云端商业工具上手更快，但 **Stable Diffusion + ComfyUI** 凭借**本地零月费、绝对数据隐私、可训练专属商品/人物 LoRA 以及工业级 ControlNet 线稿/深度精准控制**，依然是专业设计工作室、游戏研发与电商批量出图无法被替代的底层生产力引擎。


## 十、Stable Diffusion 安全模型管理与自动化批处理规范

随着本地部署 Stable Diffusion（ComfyUI / WebUI）的深入使用，模型文件管理与系统安全性往往成为进阶用户必须面对的问题：
1. **只使用 `.safetensors` 格式权重，警惕 `.ckpt` / `.pt` 风险**：早期 `.ckpt` 模型基于 Python `pickle` 序列化，存在被恶意注入任意代码执行的安全隐患。从 Civitai 或 Hugging Face 下载任何底模与 LoRA 时，务必优先选择安全无执行风险的 `.safetensors` 格式。
2. **配置 ComfyUI API 模式实现批量自动化出图**：ComfyUI 支持在菜单启用 `Dev mode` 并点击 `Save (API Format)` 导出纯 JSON 工作流，开发者可以通过 Python 或 n8n 脚本循环替换其中的提示词与输入图片路径，在夜间无人值守状态下自动渲染数百张不同配色的商品展示图。
3. **SSD 存储空间规划与模型软链接**：一个完整底模往往占用 6GB–12GB 空间，建议将模型库存放在大容量高速固态硬盘的独立分区，并通过 `extra_model_paths.yaml` 配置文件让多个本地前端（如 ComfyUI 与 Forge）共享同一份模型目录，避免重复拷贝浪费数百 GB 空间。
4. **保持 PyTorch 与显卡驱动稳定**：非必要不盲目升级刚发布两天的显卡测试版驱动，确保 CUDA 环境稳定。


## 十一、Stable Diffusion 社区生态跟踪与硬件升级建议
由于 Stable Diffusion 与 ComfyUI 开源社区每周都有新节点、新量化格式与微调模型发布，建议养成定期备份稳定可用的 `ComfyUI` 工作流目录后再执行插件更新的习惯，避免某个第三方插件升级破坏已有生产管线。在硬件升级方面，如果未来计划长期在本地运行高分辨率视频生成或大型 Flux 工作流，优先选择 **16GB 以上显存** 的 NVIDIA 显卡并搭配 32GB–64GB 系统内存，能够获得最从容的本地创作空间。

此外，对于希望深入掌握扩散模型底层原理与自定义节点编排的设计师和技术人员来说，基于 Stable Diffusion 与 ComfyUI 的本地工作流不仅是一套工具，更是能够持续复用的数字视觉生产线，长期投入学习回报极高。

同时，在团队内部共享 ComfyUI 工作流时，建议随附一份清晰的模型与自定义节点版本清单，统一优先选用安全的 `.safetensors` 权重文件并做好显存分级测试，让本地 Stable Diffusion 生产线在多人协作环境下也能保持稳定高效。

最后，建议本地部署 Stable Diffusion 与 ComfyUI 的用户定期整理模型硬盘目录并备份稳定工作流 JSON，在保持系统安全与显存健康的前提下持续探索更多开源视觉可能。
同时建议善用 PNG 图片自带的元数据工作流还原机制与 ComfyUI API 批量自动化能力，将零散的创意实验逐步沉淀为稳定、可控、低成本的本地视觉生产力系统。
同时建议在本地硬件条件允许的情况下优先配置 16GB 以上显存显卡并做好模型文件分区管理，为复杂 ControlNet 与视频扩展工作流留足余量。
并持续优化本地显存与采样参数配置，提升日常出图效率。
同时关注社区开源插件安全公告，确保本地图形生成工作站始终安全稳定。