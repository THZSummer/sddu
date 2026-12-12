<!-- 权威来源：内核 skill（SKILL.md）；本文件是内核的对外释义层，不转写方法论 -->

# SDDU — Spec-Driven Development Ultimate

SDDU 是一个 **spec-driven 开发框架**：把「想法 → 需求 → 设计 → 任务 → 实现 → 审查 → 验证」固化为 7 阶段流程，由 AI Agent 逐阶段执行，文档即状态。

## 一句话本质

> 不跳步、不越界、文档即状态——用文档承载开发全流程的每一次推进，让每个阶段都有唯一权威的产物。

## 能力层：12 个平级 skill

SDDU 的能力单元是 skill，全部平级，直接可被宿主发现 / 复制：

| skill | 定位 |
|---|---|
| `sddu` | 方法论内核（唯一权威：流程 / 状态 / 契约 / 路由 / 门禁 / 读取规则） |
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

**项目级**（推荐，含配置与产物骨架）：

```bash
git clone <repo-url> sddu
bash sddu/scripts/install/install.sh <你的项目目录>
# 或最小方式：把模板的 .agents/skills/ 与 .sddu-config/、workspace/ 复制进项目
```

**用户级（整套复制，跨项目复用）**：

```bash
cp -r <sddu 仓库>/sddu-project-template/.agents/skills/sddu* ~/.agents/skills/
```

复制后无需改写任何路径：能力层内部只用相对引用，项目数据仍落各项目的项目根（缺失 = 缺省配置，需要时由 `sddu-config` 按需初始化）。

## 安装后你获得什么（三层）

- **能力层**：宿主 skills 根下的 12 个 `sddu*` skill（可重建，升级删建即恢复版本一致）
- **配置层**：`.sddu-config/sddu-<skill>/{before,after}.md`（你的钩子，安装 / 升级绝不触碰）
- **产物层**：`workspace/`（ROADMAP + specs-tree-root + docs-tree-root，绝不触碰）

## 如何使用

1. 让 Agent 加载 `sddu` skill——它即方法论内核，按其路由表分发到兄弟 skill；
2. 用 `<stage> <feature>` 驱动阶段流转（如 `spec v6.03.0-skillize`），门禁校验前置产物与相邻性；
3. 需要配置钩子时加载 `sddu-config` skill。

## 7 阶段概览

```
问题挖掘 → 需求定义 → 技术设计 → 任务排布 → 实施构建 → 产物审查 → 产物验证
discovery   spec        plan        tasks       build       review      validate
```

## 核心术语（人话版）

- **Feature（特性）**：一个待开发的需求单元，对应一个 `workspace/specs-tree-root/specs-tree-<version>-<slug>/` 目录。
- **phase（阶段）**：特性在 7 阶段流水线中的位置（8 个值，单向推进）。
- **status（状态）**：特性的流转标记（追踪中 / 已完成 / 搁置 / 终止 / 迁出，5 个值）。
- **契约（contract）**：每个阶段产物的格式模板（skill 内 `contracts/`），告诉你「这个阶段该产出什么、长什么样」。
- **能力层（capability）**：12 个 `sddu*` skill，框架自身，可删可重建、可整包复制。
- **钩子（hook）**：`.sddu-config/sddu-<skill>/` 下的前置 / 后置扩展点，空文件即扩展点，填入内容即生效。

> 更精确的定义以 `SKILL.md`（方法论内核）为准；本 README 是内核的通俗导读。

## 许可证

MIT，见同目录 `LICENSE`。
