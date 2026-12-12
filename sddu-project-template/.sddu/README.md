<!-- 权威来源：内核 skill（SKILL.md）；本文件是内核的对外释义层，不转写方法论 -->

# SDDU — Spec-Driven Development Ultimate

SDDU 是一个 **spec-driven 开发框架**：把「想法 → 需求 → 设计 → 任务 → 实现 → 审查 → 验证」固化为 7 阶段流程，由 AI Agent 逐阶段执行，文档即状态。

## 一句话本质

> 不跳步、不越界、文档即状态——用文档承载开发全流程的每一次推进，让每个阶段都有唯一权威的产物。

## 能力形态：一个 `.sddu/` 本体 + 一个薄启动器

对外只暴露一个 `sddu` skill（薄启动器，harness 可发现）；能力本体全部在 `.sddu/`——内核 + 11 个内部 skill 单元（正文承载各阶段指令）：

| 内部单元（`.sddu/skills/`） | 定位 |
| `sddu-discovery` | 阶段 1 问题挖掘 |
| `sddu-spec` | 阶段 2 需求定义 |
| `sddu-plan` | 阶段 3 技术设计（+ ADR） |
| `sddu-tasks` | 阶段 4 任务排布 |
| `sddu-build` | 阶段 5 实施构建 |
| `sddu-review` | 阶段 6 产物审查 |
| `sddu-validate` | 阶段 7 产物验证 |
| `sddu-fast` | 快速模式（七阶段思维内化、零文档落地） |
| `sddu-roadmap` | 版本规划（ROADMAP） |
| `sddu-docs` | 项目全景文档 |
| `sddu-config` | 配置调度（解析 / 引导 / 初始化） |

## 如何安装

**项目级**（把提示词发给你的 AI Agent）：

```text
请为当前项目安装 SDDU 框架：
1. 获取安装源：git clone https://github.com/THZSummer/sddu.git sddu-repo（弱网可用镜像前缀或本地已有副本，纯文件复制源无所谓）
2. 复制能力本体：sddu-repo/sddu-project-template/.sddu → 项目根 .sddu/
3. 复制薄启动器：sddu-repo/sddu-project-template/.agents/skills/sddu → 项目根 .agents/skills/sddu/
4. 自检：两处 SKILL.md 均须存在，缺哪件补哪件（缺薄启动器时 @sddu 会静默找不到）
5. 完成后确认，并说明 @sddu 触发方式与产物落点（.sddu-workspace/specs-tree-root/specs-tree-v0.01.0-<slug>/，v 前缀 + 次段两位零填充）
6.（可选）一并复制钩子种子 .sddu-config/ 与产物骨架 .sddu-workspace/
```

**宿主兼容**：`@sddu` 触发依赖宿主 harness 扫描 `.agents/skills/`（DSH / opencode 等均支持）；其他宿主直接让 AI 读项目根 `.sddu/SKILL.md`。**产物落点**：`<你的项目>/.sddu-workspace/specs-tree-root/specs-tree-v0.01.0-<slug>/`（`v` 前缀 + 次段两位零填充）。

🔧 无 Agent / 手动兜底的等价命令：

```bash
git clone https://github.com/THZSummer/sddu.git sddu-repo
cp -r sddu-repo/sddu-project-template/.sddu                <你的项目>/.sddu                # ① 能力本体
mkdir -p <你的项目>/.agents/skills
cp -r sddu-repo/sddu-project-template/.agents/skills/sddu  <你的项目>/.agents/skills/sddu  # ② 薄启动器
test -f <你的项目>/.agents/skills/sddu/SKILL.md && test -f <你的项目>/.sddu/SKILL.md && echo OK   # 自检
cp -r sddu-repo/sddu-project-template/.sddu-config         <你的项目>/.sddu-config         # ③ 钩子种子（可选）
cp -r sddu-repo/sddu-project-template/.sddu-workspace      <你的项目>/.sddu-workspace      # ④ 产物种子（可选）
```

**旧布局升级迁移**（v6.6 及以前安装过 SDDU 的项目）：

- 旧 `workspace/` 产物区 → `mv workspace .sddu-workspace`（内容原样保留，建议先备份）；
- 旧平级 `sddu-*` skill 目录（v6.3~v6.5）→ 直接删除（可再生物），按上方命令重装本体 + 启动器；
- v6.1/v6.2 旧 `.sddu/`（内含单文件 sddu.md）→ 备份后整目录删除再重装；`.sddu-config/modules/` 钩子手工并入 `.sddu-config/<单元名>/{before,after}.md`。

**用户级（整组复制，跨项目复用）**：

```bash
cp -r <sddu 仓库>/sddu-project-template/.sddu ~/.sddu            # 本体
mkdir -p ~/.agents/skills && cp -r <sddu 仓库>/sddu-project-template/.agents/skills/sddu ~/.agents/skills/  # 薄启动器
```

复制后无需改写任何路径：能力层内部只用相对引用，项目数据仍落各项目的项目根（缺失 = 缺省配置，需要时由 `skills/sddu-config/` 按需初始化）。

## 安装后你获得什么（三层）

- **能力层**：`.sddu/`（内核 + 11 内部单元，可重建，升级删建即恢复版本一致）+ `.agents/skills/sddu/` 薄启动器（harness 唯一可见入口）
- **配置层**：`.sddu-config/sddu-<skill>/{before,after}.md`（你的钩子，安装 / 升级绝不触碰）
- **产物层**：`.sddu-workspace/`（ROADMAP + specs-tree-root + docs-tree-root，绝不触碰）

## 如何使用

1. 让 Agent 触发 `@sddu`——薄启动器把执行引到 `.sddu/SKILL.md`（方法论内核），按其路由表调度内部单元；
2. 用 `<stage> <feature>` 驱动阶段流转（如 `spec v6.03.0-skillize`），门禁校验前置产物与相邻性；
3. 需要配置钩子时请求调度内部单元 `sddu-config`（`@sddu` 后说明配置意图即可）。

## 7 阶段概览

```
问题挖掘 → 需求定义 → 技术设计 → 任务排布 → 实施构建 → 产物审查 → 产物验证
discovery   spec        plan        tasks       build       review      validate
```

## 核心术语（人话版）

- **Feature（特性）**：一个待开发的需求单元，对应一个 `.sddu-workspace/specs-tree-root/specs-tree-<version>-<slug>/` 目录。
- **phase（阶段）**：特性在 7 阶段流水线中的位置（8 个值，单向推进）。
- **status（状态）**：特性的流转标记（追踪中 / 已完成 / 搁置 / 终止 / 迁出，5 个值）。
- **契约（contract）**：每个阶段产物的格式模板（skill 内 `contracts/`），告诉你「这个阶段该产出什么、长什么样」。
- **能力层（capability）**：`.sddu/` 本体 + 薄启动器，框架自身，可删可重建、可整组复制。
- **钩子（hook）**：`.sddu-config/sddu-<skill>/` 下的前置 / 后置扩展点（目录名与 `.sddu/skills/sddu-<skill>/` 内部单元一一对应，10 个带钩子单元对齐；sddu-config 纯解析无钩子），空文件即扩展点，填入内容即生效。

> 更精确的定义以 `SKILL.md`（方法论内核）为准；本 README 是内核的通俗导读。

## 许可证

MIT，见同目录 `LICENSE`。
