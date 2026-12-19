# 版本 Roadmap：SDDU

<!-- sddu:zone id="meta" mode="rewrite" -->
> **文档定位**: SDDU 版本路线图 — 跨版本 / 项目级顶层规划，是本文件格式的唯一权威来源  
> **输出文件名**: .sddu-workspace/ROADMAP.md  
> **前置依赖**: 无硬性前置依赖（可基于现有 spec/plan 或从零规划）  
> **创建人**: SDDU Roadmap Agent  
> **创建时间**: 2026-04-06  
> **版本**: v26.29.2
> **更新人**: SDDU Roadmap Agent  
> **更新时间**: 2026-12-19
> **更新说明**: v6.9.0 已发布。Roadmap 统一负责注册与接续，整版实施并验证通过即标为「已发布」。
> **当前项目版本**: v6.9.0
> **全局状态**: 进行中 — 45 个特性（按仪表盘口径，0 个进行中、42 个已完成、1 个搁置、1 个终止、1 个异常），15 项提案登记（PR-001 至 PR-012、PR-015、PR-016、PR-024），48 项问题记录。
> **生成方式**: 增量更新  
<!-- /sddu:zone -->

## 1. 项目愿景与定位

<!-- sddu:zone id="vision" mode="rewrite" -->
```mermaid
graph LR
    P[用户的实际问题] --> F[Fast 按需参考]
    P --> A[完整流程先由 Roadmap 注册或接续]
    A --> R[SDDU 七阶段]
    F --> U
    R --> U[按场景选择行动与验证方法]
    U --> G[核对原问题是否解决]
```

SDDU（Spec-Driven Development Ultimate）是一套面向 AI 辅助开发的规范驱动工作流框架，v6.6.0 起对外为单 skill 形态：能力本体 `.sddu/`（方法论内核 + 7 阶段单元 + sddu-fast / sddu-roadmap / sddu-docs / sddu-config 共 11 个内部单元）+ `.agents/skills/sddu/` 薄启动器（宿主唯一可见入口；v6.0.0 剥离 Agent / 插件 / 模板载体后一律降位为纯文档，v6.3.0 曾拆 12 平级 skill，v6.6.0 归一收束）。项目自 2026 年 3 月启动，已迭代至 v6.9.0，当前特性进度见[特性清单](#3-特性清单)。以「树形 Feature 嵌套」「增量保留区合并」「双层可扩展架构」形成差异化优势。

长期愿景是让 Agent 用一套轻量、通用的方法帮助用户解决不同场景的问题。v6.8.0 从软件开发出发，将七阶段提炼为理解问题、定义目标、制定方案、组织行动、执行方案、审视成果、验证效果。演进路径：v3.0.0 系列聚焦质量闭环；v3.3.0 的 FR-FAST-001 / FR-SKILL-001 使 SDDU 进入「固定引擎 + 可扩展能力」双层架构；v4.0.0 完成三域分层与平台适配器隔离。2026-09-27 按树形三段式模型重排后，重心为「走出 OpenCode」——**v5「多平台适配」大版本**下 v5.0.0「DSH 适配」、v5.1.0「dsh 安装流程优化」、v5.2.0「dsh 模板引擎」已交付、v5.2.1「dsh 模板引擎缺陷修复」已交付，「平台适配层抽象」于 2026-11-22 移出 v5、单列为 v12「多平台适配（二期）」大版本（v12.0.0），v5 一期就此收束；**v11「生态开放与推广」**大版本（custom-sddu 用户自定义钩子 / sddu 推广）已规划；2026-11-22 用户拍板**「回归方法论本质」**——新增 **v6「简化与本质化」**大版本（v6.0.0：方法论内核蒸馏 + 载体瘦身；模板 / Skill / 插件 / 平台适配等载体一律降位为可替换的附属品），原五组后移主题顺延为 v7 ~ v11；全部未实施提案重组为 v6 ~ v12 八个大版本下的特性版本（v6.0.0 ~ v12.0.0），版本清单按版本号递增排列。**v6 系列进展（2026-11-25 ~ 2026-12-05）**：v6.0.0 方法论内核蒸馏（FR-ESSENCE-001）、v6.1.0 安装范式平级三分 + 钩子注释引导（FR-LAYOUT-001）、v6.2.0 ~ v6.2.2 fast 工作流重构与外显（FR-FAST-002 ~ FR-FAST-004）已交付；**v6.3.0「能力 Skill 化」（PR-023 → FR-SKILL-002）已交付**——内核 + 10 模块 → 12 个平级 skill、新增 sddu-config、保留整包复制可能；**v6.4.0「roadmap 软联动」（FR-ROADMAP-002，FR 直立无 PR 来源）已交付**——立项登记端口接入主流程（阶段 0 承载 skill、PR→FR 两卡转化协议、validated 回填触发、标记零即时写，phase 枚举不变）；**v6.4.1「正文摘要 Agent 同步」（FR-STATE-001，缺陷修复）已交付**——完成协议显式含正文同步，SDDU 全部文档零人工同步）；**v6.5.0「state.md 模板入内核 skill」（FR-STATE-002）已交付**——格式唯一权威 `contracts/state.md`，状态文件格式不再飘忽；**v6.6.0「单 skill 归一」（FR-SKILL-003）已交付**——能力本体归位 `.sddu/`（内部 11 个 skill 单元平移零改动）+ 薄启动器保 @sddu 触发，安装 = 复制一组两件，产物区前缀化 `.sddu-workspace/`。
<!-- /sddu:zone -->

## 2. 版本清单

<!-- sddu:zone id="version-list" mode="rewrite" -->
```mermaid
timeline
    title 版本时间线（按版本号递增）
    v3.0.0 : 质量与工作流改进 : 已交付
    v4.0.0 : 源码架构重组 : 已发布
    v5 : 多平台适配（一期） : 已收束（v5.0.0~v5.2.1 已交付）
    v6 : 简化与本质化 : v6.9.0 Roadmap 前置注册已发布
    v10 : Agent 行为与主动性增强 : 提议中
    v11 : 生态开放与推广 : 提议中
    v12 : 多平台适配（二期） : 提议中
```

| 大版本 | 大版本主题 | 版本 | 版本主题 | 时间窗 | 状态 | 特性数 | 开放问题数 |
|------|------|------|------|--------|------|:--:|:--:|
| v1 | 插件基线与品牌升级 | v1.1.1 | Plugin Phase 1+ | 2026-03-30 | 已发布 | 1 | 0 |
| v1 | 插件基线与品牌升级 | v1.4.0 | SDD → SDDU 品牌升级 | 2026-04-20 | 已发布 | 2 | 0 |
| v2 | 树形结构、模板化与状态增强 | v2.4.0 | Feature 拆分与树形结构优化 | 2026-04-13 | 已发布 | 3 | 0 |
| v2 | 树形结构、模板化与状态增强 | v2.5.0 | Agent 输出模板化系统 | 2026-05-25 | 已发布 | 2 | 1 |
| v2 | 树形结构、模板化与状态增强 | v2.6.0 | SDDU 特性状态增强 | 2026-06-13 | 已发布 | 1 | 1 |
| v3 | 质量闭环与能力扩展 | v3.0.0 | 质量与工作流改进（A-F） | 2026-09-30 | 已交付 | 2 | 0 |
| v3 | 质量闭环与能力扩展 | v3.0.1 | 模板质量统一 | 2026-06-19 | 已发布 | 2 | 2 |
| v3 | 质量闭环与能力扩展 | v3.1.0 | Skill 化降级验证 | 2026-07-22 | 已交付 | 1 | 0 |
| v3 | 质量闭环与能力扩展 | v3.2.0 | 项目知识基础设施（H・I） | 2026-07-05 | 已交付 | 1 | 0 |
| v3 | 质量闭环与能力扩展 | v3.3.0 | Agent 行为强化 + 轻量入口 | 2026-07-19 | 已交付 | 2 | 0 |
| v4 | 源码架构重组（三域分层与适配器隔离） | v4.0.0 | 源码架构重组 | 2026-06-21 | 已发布 | 1 | 0 |
| v5 | 多平台适配 | v5.0.0 | DSH 适配（首个特性版本，`y=0`） | 2026-Q4 | 已交付 | 1 | 0 |
| v5 | 多平台适配 | v5.1.0 | dsh 安装流程优化（对齐 OpenCode 一键安装） | 2026-09-27 | 已交付 | 1 | 0 |
| v5 | 多平台适配 | v5.2.0 | dsh 模板引擎（输出格式强约束） | 2026-09-27 | 已交付 | 1 | 0 |
| v5 | 多平台适配 | v5.2.1 | dsh 模板引擎缺陷修复（4 条模板口径缺陷） | 2026-09-28 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.0.0 | 简化与本质化（回归方法论本质，载体降位为附属品） | 2026-11-25 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.1.0 | 安装范式平级三分 + 钩子注释性引导（`.sddu` / `.sddu-config` / `workspace` 顶层三分，破坏性结构变更；钩子文件 Linux config 风格注释头） | 2026-12-05 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.2.0 | fast 工作流重构——七阶段思维链全量内化（零文档落地）+ 门禁外显（推荐） | 2026-12-05 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.2.1 | fast 全步骤外显（四门禁 → 七步全外显；缺陷/改进版本，显式例外） | 2026-12-05 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.2.2 | fast 外显逐行呈现（可合块 = 连续输出但每行独立成段；缺陷/改进版本，显式例外） | 2026-12-05 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.3.0 | 能力 Skill 化——内核 + 10 模块 → 12 个平级 skill（本体迁入 `.agents/skills/`，可整包复制到用户级；新增 `sddu-config` 配置调度 skill） | 2026-12-05 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.4.0 | roadmap 软联动——立项登记端口接入主流程（阶段 0 承载 skill、PR→FR 转化协议、validated 回填触发、标记零即时写） | 2026-12-05 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.4.1 | state.md 正文摘要 Agent 同步——完成协议显式步骤，用户零人工同步（缺陷修复，显式例外） | 2026-12-05 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.5.0 | state.md 模板入内核 skill——格式唯一权威 contracts/state.md，不开放用户覆盖（格式即协议） | 2026-12-05 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.6.0 | 单 skill 归一——能力本体 `.sddu/`（内部 skill 化单元平移）+ `.agents/skills/sddu/` 薄启动器 + workspace 前缀化 `.sddu-workspace/` | 2026-12-13 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.7.0 | 仓库瘦身——git rm 四片 55 文件（docs / examples / e2e 整目录 / scripts-install），安装回归纯手工复制 | 2026-12-13 | 已交付 | 1 | 0 |
| v6 | 简化与本质化 | v6.8.0 | 轻量通用的七阶段问题解决流程 | 2026-12-14 | 已交付 | 4 | 0 |
| v6 | 简化与本质化 | v6.9.0 | Roadmap 前置注册与规划顺序 | 2026-12-19 | 已发布 | 1 | 0 |
| v7 | 质量与工程闭环收尾 | v7.0.0 | Build Agent Wave 一体化（含 phase 推断修复） | TBD | 提议中 | 2 | 2 |
| v7 | 质量与工程闭环收尾 | v7.1.0 | 框架级自验证流程 | TBD | 提议中 | 1 | 1 |
| v8 | 项目知识基础设施（续） | v8.0.0 | 全局项目配置 | TBD | 提议中 | 1 | 2 |
| v8 | 项目知识基础设施（续） | v8.1.0 | Feature 级共享语言 CONTEXT.md | TBD | 提议中 | 1 | 0 |
| v9 | Skill 化降级验证（续） | v9.0.0 | sddu-bug（Bug 流程 Skill 化） | TBD | 提议中 | 1 | 0 |
| v9 | Skill 化降级验证（续） | v9.1.0 | sddu-worktree（Worktree 隔离 Skill 化） | TBD | 提议中 | 1 | 0 |
| v10 | Agent 行为与主动性增强 | v10.0.0 | Agent 理性化对抗 | TBD | 提议中 | 1 | 0 |
| v10 | Agent 行为与主动性增强 | v10.1.0 | Discovery 访谈效率优化 | TBD | 提议中 | 1 | 0 |
| v10 | Agent 行为与主动性增强 | v10.2.0 | Agent 自动触发 | TBD | 提议中 | 1 | 0 |
| v10 | Agent 行为与主动性增强 | v10.3.0 | 自主模式重启评估（末位，风险最高） | TBD | 提议中 | 1 | 2 |
| v11 | 生态开放与推广 | v11.0.0 | custom-sddu（agent/skill-hook 用户自定义钩子） | TBD | 提议中 | 1 | 0 |
| v11 | 生态开放与推广 | v11.1.0 | sddu 推广（发布到 skill 市场） | TBD | 提议中 | 1 | 0 |
| v12 | 多平台适配（二期） | v12.0.0 | 平台适配层抽象（adapter 契约收敛） | TBD | 提议中 | 1 | 2 |

表结构（8 列）：`大版本 | 大版本主题 | 版本 | 版本主题 | 时间窗 | 状态 | 特性数 | 开放问题数`；`大版本` 列**只写版本号第一段（x 层）的具体值**，记法 `vx`（如 `v1` / `v5`），`大版本主题` 列为该段的聚合主题，二者段内各行填同一值并**前置**于版本级字段以便按大版本段阅读；`版本` 列**一律写三段全具体的版本号**（`vx.y.z`，如 `v5.0.0`）—— 规划时确定排序编号，发布日期和发布号另行决定；大版本两列仅作层级导航、**不参与排序**（排序键为 `版本` 列）。

排序依据：**按「版本号」升序**（`x.y.z` 逐段数值比较：先比第一段，相同再比第二段，再比第三段），全文口径一致；**时间窗列不参与排序**，故其取值不再单调（如 v2.4.0 早于 v1.4.0 发布、v3.0.1 早于 v3.1.0 / v3.2.0 / v3.3.0 落地）——此为该版本历史穿插发布的如实呈现，不做掩饰。已发布版本（v1.1.1 / v1.4.0 / v2.4.0 / v2.5.0 / v2.6.0 / v3.0.1 / v4.0.0）与已交付版本（v3.0.0 / v3.1.0 / v3.2.0 / v3.3.0）的版本号已随 package.json / npm 发布与交付事实固化，**不重编**；v3.1.0 / v3.2.0 的「时间窗」取该版本交付项落地日（v3.2.0 = FR-KB-002 交付日；v3.1.0 = FR-TREE-SKILL 交付日），因收束后原 `TBD` 无独立发布日。

**版本号编排规则（2026-12-19 统一为规划顺序）**：版本号三段式 `x.y.z`，呈**树形包含**结构 —— **大版本（`x` 段，记作 `vx`）⊃ 特性版本（`x.y`，以 `vx.y.0` 为规划基线）⊃ 缺陷版本（`x.y.z`）**。三条计数规则如下：① **`x`（大版本段）**：允许从 0 开始，即首个大版本允许写 0（`0.y.z` 合法）；② **`y`（特性版本段）**：允许从 0 开始，即大版本的首个特性版本允许写 `x.0.0`；③ **`z`（缺陷版本段）**：允许从 1 开始，即某个特性版本的首个缺陷版本写 `x.y.1`（`z = 0` 为特性版本的规划基线，不作为缺陷版本号使用）。规划表中未实施版本**同样写三段全具体的版本号**（如 `v5.0.0`，即大版本 v5 第 0 个特性版本、缺陷段取 0 作规划基线）。需要单独安排的修复按末段递增，沿用原有历史编号。

**规则自洽性佐证（引用已发布历史，不重编）**：v3.0.0 即大版本 v3 的首个特性版本（`y = 0` 的规划基线，`z = 0`），其后的 v3.0.1 即该特性版本的首个缺陷版本（`z = 1`）—— 与① ② ③ 三条规则完全一致；v1.1.1 ~ v4.0.0 全部历史版本号均符合本模型，保持原值不动。

版本号按三段数值升序表示规划先后与相对优先级，同版本内按依赖和事项优先级安排。自 v6.9.0 起，本版承诺事项全部实施并验证通过即标为「已发布」。线下发布独立进行，历史版本保留原有标记。

未实施版本编排结论（2026-09-27 按统一后规则重排）：v5「多平台适配」大版本下 —— **v5.0.0 = DSH 适配（PR-013，`y = 0` 的首个特性版本，已交付）**、**v5.1.0 = dsh 安装流程优化（FR-DSH-INSTALL-001，已交付）**、**v5.2.0 = dsh 模板引擎（FR-DSH-TEMPLATE-001，已交付）**；原「质量与工程闭环收尾 / 项目知识基础设施（续）/ Skill 化降级验证（续）/ Agent 行为与主动性增强」四组后移主题，按「一组特性划分到一个大版本中」重组为四个大版本（2026-11-22 重编号后为 **v7 / v8 / v9 / v10**），各特性版本自 `y = 0` 起编排。本表为全文时间轴的唯一住所；`特性数` / `开放问题数` 为 §5 关联特性与「归属本版本且仍开放」问题的投影；§5 版本详情按同一版本号升序排列。**例外（2026-09-27 用户拍板）**：v5.2.1 作为 v5.2.0 的首个缺陷版本（`z=1`）系「缺陷版本规划表不预排」规则的显式例外，已立项并交付为 FR-DSH-TEMPLATE-FIX-001（`特性数` 1、`开放问题数` 0）。**v10 编排（2026-09-28 新登记，2026-11-22 重编号为 v11）**：新增「生态开放与推广」大版本 —— custom-sddu（PR-015）编 **v11.0.0**、sddu 推广（PR-016）编 **v11.1.0**，各特性版本自 `y = 0` 起编排。**v6 编排（2026-11-22 用户拍板）**：新增「简化与本质化」大版本插编为 **v6**（PR-017 编 **v6.0.0**，回归方法论本质、载体降位为附属品）；原 v6~v10 五个大版本整体顺延一位为 **v7 ~ v11**（12 个未实施特性版本级联重编号，提案版本归属与缺陷版本锚点〔v6.0.1 → v7.0.1〕同步；已发布 / 已交付历史版本号零改动）。**v12 编排（2026-11-22 用户拍板）**：原 v5.3.0「平台适配层抽象」（PR-007，承接 P-041）移出 v5 —— v5 一期就此收束（v5.0.0~v5.2.1 已交付），单独立为「多平台适配（二期）」大版本，编 **v12.0.0**；v6.0.0「简化与本质化」就此成为号位最前的未实施版本（本质先行，多平台二期可随 v6.0.0 立项重估拉前）。
<!-- /sddu:zone -->

## 3. 特性清单

<!-- sddu:zone id="feature-list" mode="rewrite" -->
```mermaid
pie title 特性状态分布
    "已完成" : 42
    "异常" : 1
    "搁置 / 终止" : 2
```

| Feature ID | 名称 | 类型 | 状态 | 版本归属 |
|------------|------|:--:|------|:--:|
| FR-TEMPLATE-001 | Agent 输出模板化系统 | 特性 | completed | 1.0.0 |
| FR-DIR-001 | specs-tree-root 管理目录结构命名优化 | 特性 | completed | 1.0.0 |
| FR-PLUGIN-RENAME-SDDU | Plugin Rename SDDU — 从 SDD 全面迁移至 SDDU | 特性 | completed | 1.0.0 |
| FR-SDD-PLUGIN-ROADMAP | SDD Roadmap 规划专家 | 特性 | completed | 1.0.0 |
| FR-SDD-PLUGIN-BASELINE | SDD Plugin Phase 1 基线 | 特性 | completed | 1.1.0 |
| FR-SDD-MULTI-001 | SDD 子 Feature 化并行开发支持 | 特性 | completed | 1.2.11 |
| FR-PLUGIN-RENAME-SDDU-V2 | Plugin Rename SDDU V2 — 代码清理 | 特性 | completed | 2.0.0 |
| FR-SDD-WORKFLOW-STATE-OPTIMIZATION | SDD 工作流状态优化 | 特性 | completed | 2.0.0 |
| FR-TREE-STRUCTURE-OPTIMIZATION | v2.4.0 Feature 拆分与树形结构优化 | 特性 | completed | v2.1.0 |
| FR-TREE-STRUCTURE-OPTIMIZATION-V2 | 树形结构优化 v2 — 问题修复 | 特性 | completed | v2.1.0 |
| ETD-001 | ETD（Expert Tree Design） | 特性 | terminated | 2.2.0 |
| FR-AUTONOMY-001 | 自主模式（sddu-auto 自动调度） | 特性 | suspended | v3.0.0 |
| FR-DOCS-AGENT-OPTIMIZATION | @sddu-docs Agent 补全与优化 | 特性 | completed | v3.0.0 |
| FR-TREE-SKILL | @sddu-tree Agent 技能化 | 特性 | completed | v3.1.0 |
| FR-ROADMAP-STRUCT-001 | Roadmap 模板结构重构 v2 | 特性 | completed | v3.2.1 |
| FR-SKILL-001 | SDDU Skill 系统（用户级 + 框架级） | 特性 | completed | 3.3.0-early |
| FR-FAST-001 | @sddu-fast 快速模式 Agent | 特性 | completed | v3.3.0 |
| FR-FRAMEWORK-ARCH-001 | SDDU 框架源码架构重组 | 特性 | 异常（phase=reviewed，status=completed） | v4.0.0 |
| FR-DSH-ADAPT-001 | DSH 适配 | 特性 | completed | v5.0.0 |
| FR-DSH-INSTALL-001 | dsh 安装流程优化（对齐 OpenCode 一键安装） | 特性 | completed | v5.1.0 |
| FR-DSH-TEMPLATE-001 | dsh 模板引擎（输出格式强约束） | 特性 | completed | v5.2.0 |
| FR-DSH-TEMPLATE-FIX-001 | dsh 模板引擎缺陷修复（4 条模板口径缺陷） | 特性 | completed | v5.2.1 |
| FR-ROADMAP-TPL-001 | @sddu-roadmap 输出模板补全 | 特性 | completed | v5 |
| FR-AGENT-SCOPE-001 | plan/review/validate 职责回归改造 | 特性 | completed | 不适用 |
| FR-DEP-001 | 弃用旧版 SDD 工具 | 特性 | completed | 不适用 |
| FR-SDD-DISCOVERY-001 | SDD Discovery 需求挖掘能力增强 | 特性 | completed | 不适用 |
| FR-SDD-TOOLS-OPTIMIZATION | SDD 工具系统优化 | 特性 | completed | 不适用 |
| FR-STATUS-ENHANCE-001 | SDDU 特性状态增强 | 特性 | completed | 不适用 |
| FR-TPL-001 | 预置输出模板质量统一 | 特性 | completed | 不适用 |
| FR-ESSENCE-001 | 简化与本质化（原 PR-017） | 特性 | completed / validated（2026-11-25，⚠️ 有条件通过：2 项非阻塞载体偏差留 v6.0.1/v7.0.0） | v6.0.0 |
| FR-LAYOUT-001 | 安装范式平级三分 + 钩子注释性引导（原 PR-018/PR-019，含 FR-HOOKDOC-001） | 特性 | completed / validated（2026-12-05，✅ 通过：14 ✅ / 0 阻塞；顺带修复重装覆盖用户区与 40+2 处 v5 遗留路径） | v6.1.0 |
| FR-FAST-002 | fast 工作流重构——七阶段思维链全量内化 + 四门禁外显（原 PR-020） | 特性 | completed / validated（2026-12-05，✅ 通过：8 ✅ / 0 阻塞；护栏 17 要点零丢失、清残归零） | v6.2.0 |
| FR-FAST-003 | fast 全步骤外显——七步 G1~G7 双标签（治病流程格式，原 PR-021） | 特性 | completed / validated（2026-12-05，✅ 通过：7 ✅ / 0 阻塞；外显 4 门禁→7 步、可合块不可省） | v6.2.1 |
| FR-FAST-004 | fast 外显逐行呈现（可合块=连续输出但每行独立成段，原 PR-022） | 特性 | completed / validated（2026-12-05，✅ 通过：6 ✅ / 0 阻塞；逐行硬分段+串联禁令） | v6.2.2 |
| FR-SKILL-002 | 能力 Skill 化——内核 + 10 模块 → 12 个平级 skill + sddu-config（原 PR-023） | 特性 | completed / validated（2026-12-05，✅ 通过：10 ✅ / 0 阻塞；62 断言全绿、整包复制演练通过） | v6.3.0 |
| FR-ROADMAP-002 | roadmap 软联动——立项登记端口接入主流程（FR 直立，无 PR 来源） | 特性 | completed / validated（2026-12-05，✅ 通过：74 断言全绿、回填端口首次执行即本行来源） | v6.4.0 |
| FR-STATE-001 | state.md 正文摘要 Agent 同步——完成协议显式步骤，用户零人工更新 | 特性 | completed / validated（2026-12-05，✅ 通过：77 断言全绿） | v6.4.1 |
| FR-STATE-002 | state.md 模板入内核 skill——格式唯一权威，避免状态文件格式飘忽 | 特性 | completed / validated（2026-12-05，✅ 通过：84 断言全绿） | v6.5.0 |
| FR-SKILL-003 | 单 skill 归一——能力本体 `.sddu/` + 薄启动器；workspace → .sddu-workspace 前缀化（FR 直立，无 PR 来源） | 特性 | completed / validated（2026-12-13，✅ 通过：122 断言全绿、三安装场景实测、harness 触发链 live 实证） | v6.6.0 |
| FR-CLEANUP-001 | 仓库瘦身——删除 v3~v5 遗留死文件三片（docs / examples / 旧 e2e jest 三件套）（FR 直立，无 PR 来源） | 特性 | completed / validated（2026-12-13，✅ 通过：V1~V9 全过、六件套收敛、/tmp 复制走查指针闭环） | v6.7.0 |
| FR-FEEDBACK-001 | 基于证据的反馈与纠错（原 PR-025） | 特性 | completed | v6.8.0 |
| FR-OUTCOME-001 | 从真实问题到实际效果的验证（原 PR-026） | 特性 | completed | v6.8.0 |
| FR-ADAPT-001 | 方案试验、任务调整与独立审查（原 PR-027） | 特性 | completed | v6.8.0 |
| FR-DEPTH-001 | 跨场景复用与流程深度自适应（原 PR-028） | 特性 | completed | v6.8.0 |
| FR-ROADMAP-003 | Roadmap 前置注册与规划顺序 | 特性 | completed | v6.9.0 |
| PR-010 | Build Agent Wave 一体化（FR-QUALITY-001） | 保留 | build 阶段核心能力，与内核无冲突 | v7.0.0 |
| PR-012 | auto-updater phase 推断修复（FR-QUALITY-005） | 关闭 | 对象消失：auto-updater 随 ADR-018 退役 | v7.0.0 |
| PR-011 | 框架级自验证流程（FR-QUALITY-004） | 保留 | 验证能力，与 e2e 结构回归方向一致 | v7.1.0 |
| PR-024 | 真 e2e——agent 驱动全流程版本验证（新建项目 → 安装 → Agent 自主完成需求 → 验证功能；subagent dogfood 实证雏形） | 提案 | 提案 | v7.1.0 |
| PR-004 | 全局项目配置（FR-KB-001） | 保留（重估） | 配置能力，可能并入 .sddu-config | v8.0.0 |
| PR-005 | Feature 级共享语言 CONTEXT.md（FR-CONTEXT-001） | 搁置 | 非流程核心（知识基建） | v8.1.0 |
| PR-001 | Skill 化评估：FR-BUG-001 → sddu-bug | 搁置 | ADR-022 非核心机制不提供 | v9.0.0 |
| PR-002 | Skill 化评估：FR-WORKTREE-001 → sddu-worktree | 搁置 | ADR-022 非核心机制不提供 | v9.1.0 |
| PR-009 | Agent 理性化对抗（FR-RATIONAL-001） | 搁置 | 非流程核心 | v10.0.0 |
| PR-006 | Discovery 访谈效率优化（FR-DISCOVERY-002） | 保留 | 核心阶段优化 | v10.1.0 |
| PR-008 | Agent 自动触发（FR-AUTOTRIGGER-001） | 关闭 | 对象消失：插件事件驱动随 ADR-018 退役 | v10.2.0 |
| PR-003 | 自主模式重启评估（FR-AUTONOMY-001） | 搁置 | 非流程核心 | v10.3.0 |
| PR-015 | custom-sddu（agent/skill-hook 用户自定义钩子，FR-CUSTOM-001） | 合并 | 钩子扩展已由 .sddu-config 实现（ADR-011/012） | v11.0.0 |
| PR-016 | sddu 推广（发布到 skill 市场，FR-PUBLISH-001） | 搁置 | ADR-022 生态开放非核心 | v11.1.0 |
| PR-007 | 平台适配层抽象（FR-CROSSPLAT-001） | 保留（重估） | v12 多平台二期，按 ADR-018 收窄范围 | v12.0.0 |
| FR-KB-002 | 项目级知识自动沉淀 | 提案 | 已交付 | v3.2.0 |

排序依据：特性按规划版本逐段数值升序排列，同版先核对依赖及优先级，条件相同时保持原顺序（`版本归属 = 不适用` 归尾组）；提案块列于特性之后，按「版本归属升序 → PR 编号升序」；历史登记的已交付项 `FR-KB-002` 列于全部提案之后。本区按 `.sddu-workspace/specs-tree-root/` 下各 Feature `state.md` 在登记、回填或规划更新时汇总；`Feature ID` 与 `版本归属` 回退取值 / 推断均已就地标注来源；**`PR-013`「DSH 适配」与 `PR-014`「dsh 模板引擎」已分别立项转化为 `FR-DSH-ADAPT-001` / `FR-DSH-TEMPLATE-001`（均 completed / validated），原提案行已移除、不再计入提案统计**；未实施提案的「版本归属」按**树形三段式模型**（`x` / `y` 从 0 起、`z` 从 1 起）写**三段全具体的版本号**（`vx.y.z`），当前提案区间为 v7.0.0 / v7.1.0 / v8.0.0 / v8.1.0 / v9.0.0 / v9.1.0 / v10.0.0 ~ v10.3.0 / v11.0.0 / v11.1.0 / v12.0.0（v6.0.0 原为 2026-11-22 新增的「简化与本质化」提案 PR-017，已于 2026-11-25 立项交付为 FR-ESSENCE-001、移出提案统计；v6.1.0 原「安装范式平级三分 + 钩子注释引导」（PR-018/PR-019）已于 2026-12-05 立项交付为 FR-LAYOUT-001、移出提案统计；v6.2.0 原「fast 工作流重构」（PR-020）已于 2026-12-05 立项交付为 FR-FAST-002、移出提案统计；v6.2.1 原「fast 全步骤外显」（PR-021）已于 2026-12-05 立项交付为 FR-FAST-003、移出提案统计；v6.2.2 原「fast 外显逐行呈现」（PR-022）已于 2026-12-05 立项交付为 FR-FAST-004、移出提案统计；v6.3.0 原「能力 Skill 化」提案 PR-023 已于 2026-12-05 立项交付为 FR-SKILL-002、移出提案统计；v12.0.0 为 2026-11-22 自 v5.3.0 移出的「多平台适配（二期）」提案 PR-007；v6.4.0（FR-ROADMAP-002）为 FR 直立登记——无 PR 来源、不涉及提案区间变化，2026-12-05 交付；v6.4.1（FR-STATE-001）与 v6.5.0（FR-STATE-002）同为 FR 直立，2026-12-05 交付）。
<!-- /sddu:zone -->

## 4. 问题清单

<!-- sddu:zone id="issue-list" mode="preserve" -->
```mermaid
pie title 问题类型分布
    "问题" : 6
    "技术债" : 13
    "文档债" : 13
    "风险、依赖" : 13
    "决策" : 3
```

| ID | 类型 | 摘要 | 影响 | 归属 | 状态 |
|----|------|------|:--:|------|:--:|
| P-001 | 风险 | 无活跃 Feature 空窗期过长 | 高 | 项目级 | 已转化 |
| P-002 | 风险 | FR-AUTONOMY-001 自主边界定义模糊（过度自主 ↔ 过度谨慎） | 高 | 项目级 | 开放 |
| P-003 | 风险 | 不可逆操作缺少统一 HARD-GATE 强制确认 | 高 | 项目级 | 开放 |
| P-004 | 风险 | 框架级自验证流程缺失（Issue C 遗留） | 中 | 项目级 | 开放 |
| P-005 | 风险 | 4 个预存测试失败（2 timeout + 1 断言 + 1 OOM） | 中 | 项目级 | 开放 |
| P-006 | 风险 | 前沿 Feature 过早承诺（含 P2 远期） | 低 | 项目级 | 开放 |
| P-007 | 风险 | TUI 界面与 MCP 集成持续延期（v2.5.0 遗留） | 低 | 项目级 | 开放 |
| P-008 | 风险 | SDD→SDDU 迁移残留可能回归 | 低 | 项目级 | 开放 |
| P-009 | 风险 | 竞品借鉴结论时效性未定期复核 | 低 | 项目级 | 开放 |
| P-010 | 技术债 | 技术债台账约 45 项（Bug/质量 10 · 增强 17 · 技术债 9 · 文档配置 7 · 搁置关注 4） | 中 | 项目级 | 开放 |
| P-011 | 技术债 | 模板校验工具命令缺失（FR-014 / FR-015 / FR-016「未来」） | 低 | 项目级 | 开放 |
| P-012 | 技术债 | 旧 schema 文件 schema-v1.2.5.ts / schema-v2.0.0.ts 待清理 | 低 | 项目级 | 开放 |
| P-013 | 技术债 | `@deprecated` FeatureStateEnum 类型别名待移除 | 低 | 项目级 | 开放 |
| P-014 | 技术债 | 仪表盘分类 / 排序 / 过滤逻辑未迁入 src/state/，缺单测 | 中 | 项目级 | 开放 |
| P-015 | 技术债 | consistency-checker 缺真实 `.sddu/` 目录结构集成测试 | 中 | 项目级 | 开放 |
| P-016 | 文档债 | root state.json `features.completed` 命名空间陈旧（T-001~T-018） | 低 | 项目级 | 开放 |
| P-017 | 文档债 | COMPLETION_CERTIFICATE.json 第 47 行 `.sdd/` 路径引用 | 低 | 项目级 | 开放 |
| P-018 | 文档债 | `.sddu/docs/` 下 17+ 冗余 Wave1 迁移文件待归档 | 低 | 项目级 | 开放 |
| P-019 | 文档债 | docs 导航是否含 v3.0.0 内容待校验（DOC4/5/6） | 低 | 项目级 | 开放 |
| P-020 | 文档债 | specs-tree-agent-output-templating 的 stale spec.json 待同步 | 低 | 项目级 | 开放 |
| P-021 | 依赖 | ETD-001 迁出后独立仓库仍为「待创建」 | 低 | 项目级 | 开放 |
| P-022 | 依赖 | 外部参考依据 docs/research/*.md 需季度复核 | 低 | 项目级 | 开放 |
| P-023 | 依赖 | 关键路径 state.json + ADR 主集合（ADR-001~017） | 低 | 项目级 | 开放 |
| P-024 | 依赖 | discover.cjs 与 sync.cjs 互相独立，需保持解耦 | 低 | 项目级 | 开放 |
| P-025 | 决策 | 确认 FR-AUTONOMY-001 与 FR-DISCOVERY-002 的 scope 关系 | 中 | 项目级 | 已转化 |
| P-026 | 决策 | 决定剩余辅助 Agent 输出模板补全范围（S9） | 低 | 项目级 | 开放 |
| P-027 | 决策 | 下一启动 Feature 已拍板：v5.0.0「DSH 适配」（v5 多平台适配大版本首个特性版本）（原 候选确认） | 中 | v5.0.0 | 已转化 |
| P-028 | 技术债 | `src/skills/` 3 个框架级 Skill 文件 untracked 未入库（原 提交 src/skills/） | 中 | 项目级 | 开放 |
| P-029 | 技术债 | auto-updater phase 推断顺序错误：`inferCurrentPhaseFromFiles()` 中 `reviewed` 先于 `builded` 检查（原 B/FR-QUALITY-005） | 中 | 项目级 | 开放 |
| P-030 | 技术债 | coordinator bash 工具兼容性（Issue D）已修复待复核（原 D/FR-QUALITY-006） | 低 | 项目级 | 开放 |
| P-031 | 技术债 | specs-tree-sdd-workflow-state-optimization phaseHistory 去重（原 T-2） | 低 | 项目级 | 开放 |
| P-032 | 文档债 | specs-tree-sddu-status-enhancement stale spec.json（planned/tracked → validated/completed）（原 TD-5） | 低 | 项目级 | 开放 |
| P-033 | 文档债 | specs-tree-agent-output-templating plan.md 示例路径引用错误（原 TD-9） | 低 | 项目级 | 开放 |
| P-034 | 技术债 | 实机执行 `@sddu 状态` 比对 Agent 行为与模板描述一致性（原 TD-8） | 低 | 项目级 | 开放 |
| P-035 | 技术债 | 统一 validate.md / validation.md / validation-report.md 文件命名（v2.7.0 遗留）（原 S-7） | 低 | 项目级 | 开放 |
| P-036 | 文档债 | specs-tree-sdd-workflow-state-optimization 无 review/validation 文件，确认无需补（原 SUS-3） | 低 | 项目级 | 开放 |
| P-037 | 文档债 | SKILL.md 正文 §6 兜底路径 `.opencode/plugins/...` 与 dsh 侧实际落位 `<skill>/templates/output/` 口径分裂（header ④ 已声明、正文未同步） | 中 | v5.2.1 | 已转化 |
| P-038 | 文档债 | preserve 区投影图（issue-list pie / revision-log timeline）按「逐字保留」合并，增量更新时与表格数据脱节 | 中 | v5.2.1 | 已转化 |
| P-039 | 文档债 | issue-list pie「风险/依赖」合并一类，与 6 值类型枚举（问题/技术债/文档债/风险/依赖/决策）口径不一致 | 低 | v5.2.1 | 已转化 |
| P-040 | 文档债 | feature-list 状态列（4 值）与 pie（3 类）未覆盖 status=merged（迁出） | 中 | v5.2.1 | 已转化 |
| P-041 | 技术债 | 平台特定事实（路径/seam/命令注册/门禁/安装/模板落位）泄漏进共享 core，新增平台需逐处打补丁而非注册 adapter | 高 | v12.0.0 | 开放 |
| P-042 | 问题 | 载体复杂度膨胀、方法论本质被稀释：11 Agent / 45 模板 / Skill 体系 / 双平台适配等载体工程持续加码，本质（7 阶段 + 不跳步 / 不越界 / 文档即状态）被载体细节淹没 | 高 | v6.0.0 | 关闭（已由 FR-ESSENCE-001 承载，2026-11-25 交付） |
| P-043 | 问题 | 安装范式目录语义错位：① `.sddu-config`（用户配置）寄居 `workspace/`（产物区）——配置非产物，二分边界被混淆；② `.sddu/.sddu/` 双段名反直觉、路径冗长 | 中 | v6.1.0 | 关闭（已由 FR-LAYOUT-001 承载，2026-12-05 交付） |
| P-044 | 问题 | fast 方法论缺位：sddu-fast 现行组织围绕任务类型边界表而非 SDDU 思维链——只知 SDDU 目录长什么样、不按 SDDU 思路做事；且模块内含 state.json / TREE.md / .opencode 等 v6.0.0 退役物残留引用 | 中 | v6.2.0 | 关闭（已由 FR-FAST-002 承载，2026-12-05 交付） |
| P-045 | 问题 | 能力载体错位：SDDU 能力以 `.sddu/modules/*.md` 模块形式存在，宿主 skill 机制无法发现、用户也无法把整套能力复制到自己目录复用（内部引用绑定 `.sddu/` 项目路径，能力层与配置/产物层未解耦） | 中 | v6.3.0 | 关闭（已由 FR-SKILL-002 承载，2026-12-05 交付） |
| P-046 | 文档债 | v5 用语与旧插件文档残留：阶段 skill 中 `Agent` 名词约 60 行 / 通用 npm 示例；仓库级 `dev-guide` skill 仍描述已退役 `src/`、`dist/`、`.opencode/` 旧插件形态；`e2e/scripts/*/README.md` 与 `docs/` 历史文档仍含 `.sddu/` 旧路径；ROADMAP §6 特性卡片自 FR-ESSENCE-001 起断档 | 低 | v6.3.1 | 开放 |
| P-047 | 问题 | 种子 ROADMAP 无 sddu:zone 标记——install 复制的产物骨架在首次立项登记时被判「非模板结构」，触发三选项决策墙（正确但卡体验） | 中 | v6.8.0+ | 开放（README 三场景实测 agent B 第三次独立印证；修法 = 模板种子带合法 zone 标记，roadmap §5.4 Step A2 即可增量更新） |
| P-048 | 问题 | 验证结论与阶段完成条件缺少一致的判定规则 | 高 | v6.8.0 | 已关闭 |
<!-- /sddu:zone -->

## 5. 版本详情

<!-- sddu:zone id="version-detail" mode="preserve" -->
```mermaid
graph LR
    V[v1.1.1] --> F[关联特性]
    V --> P[关联问题]
```

<!-- sddu:entry id="v1.1.1" -->
### v1.1.1 — Plugin Phase 1+
- **目标**: 交付 SDD 插件 Phase 1 基线能力（基础架构、配置管理、生命周期管理、可观测性），上线 16 个 Agent。
- **关联特性**: FR-SDD-PLUGIN-BASELINE（specs-tree-sdd-plugin-baseline）
- **关联问题**: 无
- **里程碑**: 2026-03-30 发布
- **风险与依赖**: 无
<!-- /sddu:entry -->
<!-- sddu:entry id="v1.4.0" -->
### v1.4.0 — SDD → SDDU 品牌升级
- **目标**: 插件生态从 @sdd-* 全面迁移到 @sddu-*，实现双命名空间管理与向后兼容。
- **关联特性**: FR-PLUGIN-RENAME-SDDU（specs-tree-plugin-rename-sddu）、FR-PLUGIN-RENAME-SDDU-V2（specs-tree-plugin-rename-sddu-v2）
- **关联问题**: 无
- **里程碑**: 2026-04-20 发布（18 个迁移任务 T-001~T-018 完成，100% 向后兼容）
- **风险与依赖**: 迁移残留回归风险 → 见 P-008（项目级）
<!-- /sddu:entry -->
<!-- sddu:entry id="v2.4.0" -->
### v2.4.0 — Feature 拆分与树形结构优化
- **目标**: 支持无限层树形 Feature 嵌套与跨子树依赖检查，定义「轻量化父级 / 完整叶子」规范并统一 state.json schema；同步完成目录命名优化。
- **关联特性**: FR-TREE-STRUCTURE-OPTIMIZATION（specs-tree-tree-structure-optimization）、FR-TREE-STRUCTURE-OPTIMIZATION-V2（specs-tree-tree-structure-optimization-v2）、FR-DIR-001（specs-tree-directory-optimization）
- **关联问题**: 无
- **里程碑**: 2026-04-13 发布；v2 修复 2026-04-15
- **风险与依赖**: 无
<!-- /sddu:entry -->
<!-- sddu:entry id="v2.5.0" -->
### v2.5.0 — Agent 输出模板化系统
- **目标**: 将主流程 Agent 的输出固化为 Handlebars 标准化模板（模板引擎 + 7 个内置模板），支持用户自定义模板覆盖内置默认模板。
- **关联特性**: FR-TEMPLATE-001（specs-tree-agent-output-templating）、FR-SDD-PLUGIN-ROADMAP（specs-tree-sdd-plugin-roadmap）
- **关联问题**: P-020（stale spec.json）
- **里程碑**: 2026-05-25 发布（13 FR / 6 NFR / 8 EC 100% 通过）
- **风险与依赖**: TUI / MCP 集成依赖本模板系统，延期 → P-007（项目级）
<!-- /sddu:entry -->
<!-- sddu:entry id="v2.6.0" -->
### v2.6.0 — SDDU 特性状态增强
- **目标**: 状态模型从单字段混用重构为两字段隔离（phase 8 阶段 / status 5 状态），内置一致性检测、标记命令与分类仪表盘。
- **关联特性**: FR-STATUS-ENHANCE-001（specs-tree-sddu-status-enhancement）
- **关联问题**: P-014（仪表盘逻辑未迁入 src/）
- **里程碑**: 2026-06-13 发布（v3.0.0 状态模型）
- **风险与依赖**: 无
<!-- /sddu:entry -->
<!-- sddu:entry id="v3.0.0" -->
### v3.0.0 — 质量与工作流改进（A-F）
- **目标**: 解决 specs-tree-sddu-status-enhancement E2E 全流程验证（2026-06-13）暴露的框架级问题（A-F），并以职责回归作为 Issue F 的根本解法。2026-09-27 重排后本版本收束：仅保留已交付项，未实施项（PR-010 / PR-011 / PR-012）后移至 v7.0.0 / v7.1.0。
- **关联特性**: FR-AGENT-SCOPE-001（specs-tree-agent-scope-realignment，已交付 2026-08-01）、FR-AUTONOMY-001（specs-tree-autonomous-mode，已搁置）
- **关联问题**: 无（原 P-004 / P-005 随 PR-010 ~ PR-012 转入 v7.0.0 / v7.1.0）
- **里程碑**: FR-AGENT-SCOPE-001 于 2026-08-01 validated（62 项检查：58 pass / 3 warn / 0 fail）；2026-09-27 版本收束，未实施提案整体后移
- **风险与依赖**: 无（范围蔓延风险随未实施项后移，转由 v7.0.0 / v7.1.0 承接）
<!-- /sddu:entry -->
<!-- sddu:entry id="v3.0.1" -->
### v3.0.1 — 模板质量统一
- **目标**: 统一 17 个内置模板的格式与结构，明确全部 11 个 Agent 的职责边界；同步补全 @sddu-docs。
- **关联特性**: FR-TPL-001（specs-tree-template-quality-unification）、FR-DOCS-AGENT-OPTIMIZATION（specs-tree-docs-agent-optimization）
- **关联问题**: P-020、P-023
- **里程碑**: 2026-06-19 发布（22 FR + 3 NFR 100% 通过）；FR-DOCS-OPT-001 于 2026-07-05 完成
- **风险与依赖**: 模板质量回归风险 → 由 review/validate 结构化方法论缓解
<!-- /sddu:entry -->
<!-- sddu:entry id="v3.1.0" -->
### v3.1.0 — Skill 化降级验证
- **目标**: 将已规划独立 Feature 降级为框架级 Skill，验证 FR-SKILL-001 定义的「Agent→Skill 降级模型」。2026-09-27 重排后本版本收束（FR-TREE-SKILL 交付即视为完成），未实施提案 PR-001 / PR-002 后移至 v9.0.0 / v9.1.0。
- **关联特性**: FR-TREE-SKILL（specs-tree-tree-skill，已交付 2026-07-22 有条件通过）
- **关联问题**: 无
- **里程碑**: FR-TREE-SKILL 2026-07-22 有条件通过（首例降级验证完成）；2026-09-27 版本收束，剩余两项后移至 v9.0.0 / v9.1.0
- **风险与依赖**: 无（轻 / 重修复边界模糊、嵌套 worktree 兼容等风险随提案转入 v9.0.0 / v9.1.0）
<!-- /sddu:entry -->
<!-- sddu:entry id="v3.2.0" -->
### v3.2.0 — 项目知识基础设施（H・I）
- **目标**: 建立项目知识层 —— FR-KB-001 管「怎么做」（技术栈 / 命名规范 / 代码风格），FR-CONTEXT-001 管「说什么」（领域语言 / 术语表）。2026-09-27 重排后本版本收束（Issue H 交付即视为完成），未实施提案 PR-004 / PR-005 后移至 v8.0.0 / v8.1.0。
- **关联特性**: FR-KB-002（已由 @sddu-docs 实现并随 FR-DOCS-AGENT-OPTIMIZATION 交付，对应 Issue H）
- **关联问题**: 无（原 P-009 / P-026 随 PR-004 / PR-005 转入 v8.0.0）
- **里程碑**: FR-KB-002 交付（2026-07-05）；2026-09-27 版本收束，剩余两项后移至 v8.0.0 / v8.1.0
- **风险与依赖**: 无（全局配置 schema 争议、词汇表格式不一致等风险随提案转入 v8.0.0 / v8.1.0）
<!-- /sddu:entry -->
<!-- sddu:entry id="v3.3.0" -->
### v3.3.0 — Agent 行为强化 + 轻量入口
- **目标**: 轻重双模入口（@sddu-fast）+ Skill 系统双层架构（固定引擎 + 可扩展能力）已交付；「自主-约束」双翼（自主模式 × 理性化对抗）未实施部分于 2026-09-27 后移至 v10.0.0 ~ v10.3.0。
- **关联特性**: FR-FAST-001（specs-tree-sddu-fast，已交付 2026-07-12）、FR-SKILL-001（specs-tree-skill-system，已交付 2026-07-19）
- **关联问题**: P-001（已转化，2026-09-24）
- **里程碑**: 2026-07-19 两项提前交付（轻量入口 + Skill 双层架构）；2026-09-27 版本收束，剩余提案 PR-003 / PR-006 / PR-009 后移至 v10.0.0 ~ v10.3.0
- **风险与依赖**: 无（自主边界模糊、Skill 运营、版本空窗等风险随未实施提案转入 v10 大版本）
<!-- /sddu:entry -->
<!-- sddu:entry id="v4.0.0" -->
### v4.0.0 — 源码架构重组
- **目标**: 三域分层架构重组 + 平台适配器隔离，为跨平台扩展奠定基础。
- **关联特性**: FR-FRAMEWORK-ARCH-001（specs-tree-framework-architecture）
- **关联问题**: 无
- **里程碑**: 2026-06-21 发布（全部现有测试通过，npm build/pack 验证通过）
- **风险与依赖**: scope 膨胀与回归 → 已解决（测试通过）
<!-- /sddu:entry -->
<!-- sddu:entry id="v5.0.0" -->
### v5.0.0 — DSH 适配
- **目标**: 把 SDDU 适配到 DSH 平台，作为 v5「多平台适配」大版本下的**首个特性版本**（`y = 0`，即 `x.0.0`）。2026-09-27 按统一后的树形三段式规则确立。
- **关联特性**: FR-DSH-ADAPT-001（specs-tree-dsh-adaptation，completed / validated，2026-09-27 由 PR-013 立项转化并全流程交付）、FR-ROADMAP-TPL-001（specs-tree-roadmap-output-template，已交付，归属 v5 大版本容器）
- **关联问题**: P-027（已转化）
- **里程碑**: 已交付（2026-09-27 全流程 validated：discovery 12 问题 / spec 10 FR / plan 6 ADR / tasks 14 任务 / build 21 文件 / review 45 通过 / validate 层 A 17 项全过 + 层 B V1~V4 实机实测通过，V5 待 dsh 升级）；发布期首个缺陷版本为 v5.0.1
- **风险与依赖**: 依赖 FR-FRAMEWORK-ARCH-001（specs-tree-framework-architecture，已就绪，无阻塞）；dsh 侧门禁为显式软引导（FR-004b，非硬强制，与 OpenCode 能力落差已如实声明）；V5 升级跟随依赖 dsh 版本升级时机，登记为待办
<!-- /sddu:entry -->
<!-- sddu:entry id="v5.1.0" -->
### v5.1.0 — dsh 安装流程优化（对齐 OpenCode 一键安装）
- **目标**: 把 dsh 侧安装链路对齐 OpenCode 一键安装体验——统一 bootstrap 入口（`--platform` 区分 opencode/dsh）、install 脚本按平台分目录、镜像代理 gh-proxy.org、自动构建与启动引导。
- **关联特性**: FR-DSH-INSTALL-001（specs-tree-dsh-install-optimization，completed / validated）
- **关联问题**: 无
- **里程碑**: 已交付（2026-09-27 全流程 validated：6 FR / 5 NFR / 5 EC；bootstrap.sh/ps1 统一入口 + scripts/install/{opencode,dsh}/ 分目录 + bash/PowerShell 双通道与 gh-proxy 镜像全链路实机验证通过）
- **风险与依赖**: 依赖 FR-DSH-ADAPT-001（已交付）；Windows PowerShell 实机修复 4 处（iex 顶层误执行 / git clone 2>&1 / ExecutionPolicy / Test-Path 优先级）
<!-- /sddu:entry -->
<!-- sddu:entry id="v5.2.0" -->
### v5.2.0 — dsh 模板引擎（输出格式强约束）
- **目标**: 为 dsh 侧 SDDU 各流程输出建立模板强约束，解决「无模板渲染 → 输出格式不可控 → 影响体验」的问题；使 dsh 的 discovery/spec/plan/tasks/build/review/validate 各阶段产物与 opencode 侧模板输出对齐。
- **关联特性**: FR-DSH-TEMPLATE-001（specs-tree-dsh-template-engine，completed / validated）
- **关联问题**: 无
- **里程碑**: 已交付（2026-09-27 全流程 validated：30 个输出模板随 skill 落位、单一来源分发、skill-header 模板落位说明、install 自检计数；软约束方案 —— 模板文件落位 + 指令强化，未实现硬渲染）
- **风险与依赖**: 软约束效果有限（LLM 不严格遵循模板时输出仍可能漂移，约束力上限低于 opencode 代码渲染）—— 登记为已知边界；硬渲染依赖 dsh 提供模板渲染 seam（待 v12.0.0 多平台二期评估）
<!-- /sddu:entry -->
<!-- sddu:entry id="v5.2.1" -->
### v5.2.1 — dsh 模板引擎缺陷修复（4 条模板口径缺陷）
- **目标**: 修复 v5.2.0「dsh 模板引擎」交付物中 4 条 sddu-roadmap 输出模板 / SKILL.md 口径缺陷（P-037~P-040），不新增能力。
- **关联特性**: FR-DSH-TEMPLATE-FIX-001（specs-tree-dsh-template-engine-fix，缺陷修复特性，由 P-037~P-040 转化立项）
- **关联问题**: P-037、P-038、P-039、P-040
- **里程碑**: 已交付（2026-09-28 全流程 validated：4 FR / 3 NFR / 3 EC；C1~C8 审查全过；V1~V7 验证全过；30 模板计数 + 逐字节一致）
- **风险与依赖**: 无
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.0.0" -->
### v6.0.0 — 简化与本质化（回归方法论本质）
- **目标**: 把 SDDU 的重心从「载体工程」（Agent / 模板 / Skill / 插件 / 平台适配）拉回「方法论本质」——7 阶段问题解决流程（发现→定义→设计→拆解→执行→核验→验证）+ 不跳步 / 不越界 / 文档即状态。范围含两大支柱（2026-11-22 用户拍板）：① **方法论内核蒸馏** —— 提炼单一、最小、平台中立的方法论核心表达，作为唯一权威来源，Agent / Skill / 模板一律由它派生；② **载体瘦身** —— 按「载体可删可换、本质不可裁」标准评估削减 / 合并 11 个 Agent、45 个模板、Skill 体系与平台适配面，载体一律降位为可替换的附属品。承接 P-042。
- **关联特性**: FR-ESSENCE-001（原 PR-017，已立项交付：specs-tree-v6.00.0-essence-simplification，completed / validated 2026-11-25）
- **关联问题**: P-042
- **里程碑**: TBD — 建议「本质先行」：先于 v7~v12 载体类版本启动；discovery 立项时按「本质 vs 附属品」标准对 v7~v12 全部提案逐项重估（保留 / 搁置 / 合并，含多平台二期 v12.0.0），结论回填本表
- **风险与依赖**: 简化可能削减既有能力与已规划提案（v7~v12 共 13 个特性版本受重估影响）→ 每项裁撤需用户显式确认（类 HARD-GATE 语义）；需先定义「本质 / 附属品」判定标准，避免误裁平台可用性；不依赖多平台二期（v12.0.0），本质化先行、号位最前
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.1.0" -->
### v6.1.0 — 安装范式平级三分 + 钩子注释性引导
- **目标**: ①（PR-018）用户项目根安装布局由「`.sddu/` 单一领地嵌套二分」改为「三分平级」：`.sddu/`（本体，可删可重建）+ `.sddu-config/`（用户配置，绝不触碰）+ `workspace/`（用户产物，仅在不存在时初始化）。变更纪律由目录结构显式表达：install = 三句路径规则（删重建 / 只读 / 缺失才建）。语义收益：配置移出产物区；消除 `.sddu/.sddu/` 双段名，入口路径缩短为 `.sddu/sddu.md`。2026-12-05 用户拍板（方案 A 全额平级，曾对比 B 折中/C 最小三案后选 A）。②（PR-019）`.sddu-config` 钩子文件不再全空——参考 Linux 配置文件设计（全注释、无生效行），每个钩子文件头部写 5 行左右注释：本文件做什么、何时被读取、写什么有效、留空=默认无钩子、参考哪个模块指令。功能上仍为空（默认零行为），文档上提供引导。
- **关联特性**: FR-LAYOUT-001（原 PR-018/PR-019，已立项交付：specs-tree-v6.01.0-layout-flat-split，completed / validated 2026-12-05）
- **关联问题**: P-043
- **里程碑**: 已交付（2026-12-05）— dogfooding 本仓已迁移验证；e2e 35 断言全绿
- **风险与依赖**: ① `workspace/` 裸名与 monorepo / pnpm / VSCode 惯用名冲突 → install 需处理「已存在非 SDDU workspace/」歧义（注意保持零分支纯复制精神，或引入轻量冲突检测）；② 破坏性变更：SKILL.md 引导路径、内核与 41 处模块路径引用、install.sh 旧布局迁移、e2e 断言（workspace 重装逐字节不变）全量改写；③ v6.0.1 候选 3 项（完成协议 7 模块转写 / modules 5 处 `.opencode/` 残留 / SKILL.md 元数据检查入 e2e）可并入本特性一并交付；④ 顶层占地 1→3；⑤ PR-019 需精化 ADR-011（注释引导 ≠ 预设内容：功能空、文档非空）并将 e2e「.sddu-config 全空」断言改为「仅注释无生效内容」
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.2.0" -->
### v6.2.0 — fast 工作流重构：七阶段思维链全量内化
- **目标**: sddu-fast 从「轻量任务执行器」重构为「SDDU 方法论的内化形态」——七阶段（discovery→spec→plan→tasks→build→review→validate）全量映射为对话内思维步骤：理解问题本质 → 明确验收标准 → 方案与影响面 → 拆步执行 → 动手 → 自查 → 实测自验证。与完整流程的唯一差异 = **零文档落地**（不建 Feature 目录、不写 state、不产出流程 md）；「文档即状态」在 fast 退化为「对话即过程」。2026-12-05 用户三拍板对齐：① 七阶段全量内化（非五步压缩）；② 门禁外显——问题理解 / 验收标准 / 影响面 / 实测结果必须在对话中显式陈述，过程可审计但不留档；③ 现行任务边界表 / 升级阈值 / 禁止自动升级全量保留，作为思维流程之外的护栏（防 fast 接大活）。
- **关联特性**: FR-FAST-002（原 PR-020，已立项交付：specs-tree-v6.02.0-fast-workflow-refactor，completed / validated 2026-12-05）
- **关联问题**: P-044
- **里程碑**: 已交付（2026-12-05）— 七阶段思维链主干（§4）+ 四门禁 G1~G4；护栏 §6~§11 语义平移；退役物清零；ADR-031/032 固化
- **风险与依赖**: ① 思维链与边界护栏两套体系的模块组织方式需设计权衡（思维流程为主干、护栏为附属节的文档结构）；② 门禁外显的陈述格式需足够轻——不能把 fast 变成「对话内填表」；③ 内核七阶段与 fast 思维步骤的语义映射须写入 ADR，防止两套口径漂移
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.2.1" -->
### v6.2.1 — fast 全步骤外显（治病流程格式）
- **目标**: fast 外显粒度由「四门禁（G1~G4）」升级为「七步全外显（G1~G7）」——discovery / spec / plan / tasks / build / review / validate 每一步都有对话内可见输出行，不再允许任何步骤内隐。动因：2026-12-05 用户体验反馈——v6.2.0 交付后 tasks / build / review 三步「脑内完成」，过程审计有盲区。**外显格式（2026-12-05 对齐三拍板）**：采用旧版 SDDU README 的「看病流程」类比，双标签（类比词｜功能词）+ G1~G7 编号 + 可合块不可省：
  | # | 标签 | 必填内容 |
  |:--:|---|---|
  | G1 | 🩺 问诊｜问题 | 问题本质（病人哪里不舒服） |
  | G2 | 📋 药方｜标准 | 可判定的验收判据（什么算治好） |
  | G3 | 💊 疗法｜方案 | 改动方案与影响面（外敷还是内服） |
  | G4 | 📅 疗程｜步骤 | 执行步骤（一天两次，吃一周） |
  | G5 | 💉 给药｜执行 | 实际改动清单（按方配药） |
  | G6 | 🔍 医嘱｜自查 | 对照标准的核对结果（药吃对了吗） |
  | G7 | 🏥 复查｜实测 | 验证命令 + 数据 + 结论（病好了吗） |
  轻任务七行可合并为一块一次性输出，但七行具在、不可省略；保持零文档落地（对话内陈述 ≠ 文档）。
- **关联特性**: FR-FAST-003（原 PR-021，已立项交付：specs-tree-v6.02.1-fast-step-exposure，completed / validated 2026-12-05）
- **关联问题**: 无（体验改进型）
- **里程碑**: 已交付（2026-12-05）— `sddu-fast.md` v2.0.1（222→234 行）：§4.0 可合块不可省、§4.1~4.7 七步双标签、§4.8 七行汇总表、禁令第 10 条与 EC-002 同步；ADR-033 新增 + ADR-031 增补
- **风险与依赖**: ① 外显行数增至 7 → 轻任务速度感知下降，须以「单行、可合并成块但不可省」平衡；② 与「零文档落地」不冲突（对话内陈述非文档）；③ 需同步 ADR-031 修订（外显粒度定义）
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.2.2" -->
### v6.2.2 — fast 外显逐行呈现
- **目标**: 修正 v6.2.1「可合块不可省」的执行歧义——实际运行中 Agent 把七行合并成**一段连续散文**（用「；」串联、Markdown 软换行被渲染合并），七步外显名存实亡、可读性归零。v6.2.2 明确：**可合块 = 同一回复内连续输出，但每行独立成段**（行间空行分隔的硬分段）；禁止把两步及以上并入一行/一段；禁止用「；」「，」串联不同步骤。七行文本仍不可省。
- **关联特性**: FR-FAST-004（原 PR-022，已立项交付：specs-tree-v6.02.2-fast-exposure-linebreak，completed / validated 2026-12-05）
- **关联问题**: 无（体验缺陷修正）
- **里程碑**: 已交付（2026-12-05）— `sddu-fast.md` v2.0.2（234→236 行）：§4.0 逐行硬分段、§4.8 格式纪律、EC-002 同步；ADR-034 新增 + ADR-033 增补
- **风险与依赖**: 单行内容过长时行内分句允许，但不得并入他行；渲染环境差异（Markdown 软换行）须以空行硬分段规避
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.3.0" -->
### v6.3.0 — 能力 Skill 化
- **目标**: 把 SDDU 的能力单元从「模块（`.sddu/modules/*.md`，只能靠内核路由表寻址）」升级为「平级 skill（宿主可发现、可整包复制）」：① 内核 `.sddu/sddu.md` + 10 个 `sddu-<stage>.md` 模块 → 11 个平级 skill（`sddu` 内核 skill 与 `sddu-xx` 并列，front-matter 带 name / description 触发描述）；② 新增 `sddu-config` skill——配置调度（为内核 / 阶段提供「项目根 → 有效配置视图」解析协议）+ 引导用户完成钩子配置 + `.sddu-config` / `workspace` 缺失时按需初始化；③ 全部内部引用改 skill 相对路径（`../sddu-xx/SKILL.md`、`contracts/<name>.md`），项目数据一律相对项目根（`.sddu-config/`、`workspace/`），零绝对路径 → 整包复制到任意 skills 根（含用户级 `~/.agents/skills/`）即可运行；④ `.sddu/` 目录退役，README / LICENSE 迁入 `sddu/` skill 目录，顶层回归三分：`.agents/skills/sddu*` / `.sddu-config` / `workspace`；⑤ 配置目录改镜像布局 `.sddu-config/sddu-<skill>/{before,after}.md`（旧 `modules/sddu-X/sddu-X-before.md` 内容保留迁移）；⑥ 20 个钩子骨架保留（注释引导不变）。
- **关联特性**: FR-SKILL-002（原 PR-023，已立项交付：specs-tree-v6.03.0-skillize，completed / validated 2026-12-05）
- **关联问题**: P-045
- **里程碑**: 已交付（2026-12-05）— 12 个平级 skill（5325 行）+ 新增 `sddu-config`；`.sddu/` 退役；31 契约随迁；20 钩子镜像迁移；install.sh / ps1 重写（含 v6.2 迁移）；e2e 62 断言全绿；dogfooding 逐字节一致
- **风险与依赖**: ① 破坏性结构变更：`.sddu/` 退役、102 处 `.sddu/` 引用 + 14 处 `.sddu-config` 引用改写、install.sh / ps1 与 e2e（35 断言）全量改写、dogfooding 本仓同步；② 旧钩子内容须无损迁移（目录改名 + 文件改名）；③ 宿主 skill 根约定差异（`.agents/skills` vs 其他）→ 以「skill 相对引用 + 项目根解析」隔离，内核零平台事实；④ 12 个 skill 同时进 catalog 的触发噪声 → description 明确「通常由 sddu 内核调度」；⑤ 需新增 ADR（skill 化平级 + 可复制性，已落 ADR-035 / ADR-036）；⑥ 遗留 v5 用语与旧插件文档残留 → P-046（v6.3.1 候选）
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.4.0" -->
### v6.4.0 — roadmap 软联动：立项登记端口接入主流程
- **目标**: 把 `sddu-roadmap` 从「独立旁路 skill」升格为「阶段 0 立项承载 skill + 协议化端口」（方案 A 软联动，2026-12-05 用户三选一拍板；B 硬门禁 / C 新增 phase 被否——聚合层级与单向性论证见 ADR-037）：① **登记端口**（register 时点）：立项即入册，PR→FR 两卡转化协议（提案行替换 + FR entry 新增 + 旧 PR entry 转化标注保留可审计）/ FR 直立 / 版本锚定软提示（不一致仅提示）；② **回填端口**（validated 触发，完成协议第 4 步）：幂等重投影 feature-list / version-list（状态事实源单向 = specs-tree → ROADMAP）；③ **标记零即时写**：suspended / terminated / merged 仍只写 state.md，ROADMAP 行靠下次投影收敛；④ phase 枚举 8 值不变、ROADMAP 缺失警告不阻断（lazy）。
- **关联特性**: FR-ROADMAP-002（FR 直立，无 PR 来源；已交付：specs-tree-v6.04.0-roadmap-register，completed / validated 2026-12-05）
- **关联问题**: 无（由用户想法直接发起，非既有问题承载）
- **里程碑**: 已交付（2026-12-05）— 内核 5 处编辑（§3/§4/§6/§7/版本注释）+ roadmap skill §5.0 新规程（§1/§2/§5.4.1/§7/§8 联动）+ 契约 NOTE + e2e 62→74 断言全绿 + dogfooding 逐字节一致；本次 v6.4.0 行本身即回填端口首次执行的产物（替代此前手工回填）
- **风险与依赖**: ① PR→FR 两卡结构与 entry 键稳定性规则表面冲突 → §5.4.1 显式唯一例外（身份升格，非改键）；② 软联动接受「ROADMAP 缺失时特性不入册」与「标记后顶层视图短暂滞后」两代价（lazy 哲学 / 下次投影收敛）；③ 端口语义依赖执行 skill 遵从（门禁本为软引导，无宿主强制点）
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.4.1" -->
### v6.4.1 — state.md 正文摘要 Agent 同步（缺陷修复）
- **目标**: 消灭「协议未覆盖区」：完成协议步骤原本只管 front-matter，state.md 正文摘要（当前阶段 / 下一步 / 更新时间 / 定稿标记）不在任何一步，执行 Agent 按清单走必然跳过（实证：FR-ROADMAP-002 交付后正文残留 registered，与 front-matter validated 同文件打架，用户 2026-12-05 指出并定调：SDDU 全部文档零人工同步，front-matter 给机器读、正文给人类读是读者划分而非作者划分——作者恒为执行 Agent）。① 完成协议新增第 3 步正文摘要同步（原 3/4 步顺延为 4/5）；② 标记命令补正文「当前状态」行同步（挂起 / 终止 / 迁出说明与 --note 一并落正文）；③ §10 作者契约写明：面向人类阅读、由执行 Agent 按完成协议与标记命令同步、用户零人工更新，立项时内核初始化正文骨架。
- **关联特性**: FR-STATE-001（FR 直立；已交付：specs-tree-v6.04.1-state-body-sync，completed / validated 2026-12-05）
- **关联问题**: 无（用户直接发起的缺陷修复）
- **里程碑**: 已交付（2026-12-05）— 内核 4 处编辑 + roadmap skill 引用改号 ×2 + e2e 74→77 断言全绿 + dogfooding IDENTICAL；编号为缺陷修复显式例外（同 v5.2.1 / v6.2.1 先例）
- **风险与依赖**: 历史存量 Feature 的正文残留不回溯修复（协议向前生效）；正文派生字段与 front-matter 双真相源仍在，靠协议显式步骤压制（消灭重复承载为更大的结构改版，另案评估）
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.5.0" -->
### v6.5.0 — state.md 模板入内核 skill：格式唯一权威
- **目标**: 消灭状态文件格式漂移：13 字段契约原先只存在于内核 §10 的文字描述，各执行 Agent 凭记忆拼 YAML，历史产生别名漂移（featureId / feature / feature_id / metadata.featureId——roadmap R-4 回退链即为消化该漂移而生）。① 新增 `sddu/contracts/state.md` 作为格式唯一权威（front-matter 13 字段逐字段注释 + 禁止别名警示 + 正文骨架：当前状态 / 决策记录(可选) / 定稿标记(仅 validated) / 更新时间）；② 内核 §9 规则 3 / §10 挂接（立项时按模板初始化，对齐 v6.4.1 作者契约）；③ **协议状态文件不开放用户覆盖**（用户拍板方案 A）——对通用模板化判定标准的显式例外：门禁相邻性判定与 roadmap 投影解析均依赖本格式，格式即协议，开放覆盖即重新引入漂移。
- **关联特性**: FR-STATE-002（FR 直立；已交付：specs-tree-v6.05.0-state-template，completed / validated 2026-12-05）
- **关联问题**: 无（用户直接发起；R-4 别名漂移为其历史实证）
- **里程碑**: 已交付（2026-12-05）— 契约 32 个（+1）、e2e 77→84 断言全绿、dogfooding IDENTICAL、安装链路含契约落位断言
- **风险与依赖**: 契约与 §10 文字契约未来失同步 → 双向引用（字段语义归 §10 / 格式归契约）+ e2e 双侧断言；存量别名残留不回溯（R-4 继续消化历史，新 Feature 一律按模板）
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.6.0" -->
### v6.6.0 — 单 skill 归一 + .sddu-workspace 前缀化
- **目标**: 响应用户 2026-12-12 对 v6.3.0 拆分形态的复盘（「skill 化同时带来了复杂性，预期是浓缩到一个 skill 里」），目录形态经两轮调整定稿：① **能力本体归一至 `.sddu/`**（内核 SKILL.md + contracts + `skills/` 11 个内部单元原样平移、正文零改动，仅改路径引用），安装主体 = 复制 `.sddu/` 目录；② `.agents/skills/sddu/` 留**薄启动器** SKILL.md（触发描述 + 指向 `../../../.sddu/SKILL.md`），harness `@sddu` 自动触发不丢；③ 用户区 `workspace/` 前缀化为 `.sddu-workspace/`（与 `.sddu-config` 形态对称，项目根 SDDU 产物统一带 sddu 标识、全部隐藏系）。注意：`.sddu/` 与 v6.1/v6.2 旧布局同名，install.sh 旧布局迁移判别需重写（旧 = 单文件 sddu.md；新 = skills/ 结构）。
- **关联特性**: FR-SKILL-003（FR 直立；进行中：specs-tree-v6.06.0-single-skill，registered 2026-12-12）
- **关联问题**: 无（与 P-046 旧用语残留清理存在文本面交集，但归属不同特性）
- **里程碑**: 已交付（2026-12-13）— 当日立项 → 交付：4 commit（Wave1 纯移动零 diff / Wave2 白名单改写 / Wave3 启动器与安装器 / Wave4 e2e 122 断言）；e2e 84→122 断言全绿；三安装场景实测；ADR-039 判别三分支经 R-02 实际事故验证修正
- **风险与依赖**: 触发面收窄（原 11 个 skill 的细分触发并入薄启动器单入口）；`@sddu-<stage>` 直接命令语法失效；`.sddu/` 与旧布局同名（迁移判别重写）；e2e 12-skill 结构断言、install.sh 复制逻辑与内核「复制契约」相对引用基线（原 `../<skill>` → 现 `skills/<x>`）需同步改写
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.7.0" -->
### v6.7.0 — 仓库瘦身：删除历史遗留死文件
- **目标**: 响应用户 2026-12-13 发起「删除项目中无用的文件」：清除 v3~v5 时代遗留、与 v6.6.0 形态无关的死文件三片——① `docs/` 18 件（v3 检查清单 / state-schema v2 / v5 dsh 定位与竞品调研，末次改动 2026-09-27）；② `examples/` 26 件（旧树形模型 demo，末次 2026-06-13）；③ `e2e/` 旧 jest 三件套（multi-feature.test.ts + jest.config.ts + e2e/scripts/，末次 2026-06-21，仓库已无 package.json）。判定标准与逐文件去留（含 sddu-workflow.test.ts 降级态）由 discovery 确立。
- **关联特性**: FR-CLEANUP-001（FR 直立；进行中：specs-tree-v6.07.0-repo-slim，registered 2026-12-13）
- **关联问题**: 无（与 P-046 v5 用语残留有文本面交集但归属不同特性）
- **里程碑**: 已交付（2026-12-13 当日立项 → 交付）— git rm 55 文件 / 7191 行留底可回溯；README 手工复制 + 三形态迁移说明；PR-024 承接结构护栏愿景
- **风险与依赖**: 误删仍被引用的文件（e2e 断言 / install.sh / README 引用面需 grep 交叉）；删除属破坏性操作 → git 历史留底可回溯
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.8.0" -->
### v6.8.0 — 轻量通用的七阶段问题解决流程
- **目标**: 保留七阶段及各自职责，让 Agent 能以事实校正判断，按任务需要投入精力，最终验证用户的原始问题。沿用既有入口和记录方式，不增加阶段、必填文档或运行时依赖。
- **关联特性**: FR-FEEDBACK-001（specs-tree-v6.08.0-evidence-feedback，原 PR-025），FR-OUTCOME-001（specs-tree-v6.08.0-outcome-verification，原 PR-026），FR-ADAPT-001（specs-tree-v6.08.0-adaptive-execution，原 PR-027），FR-DEPTH-001（specs-tree-v6.08.0-workflow-depth，原 PR-028）。
- **关联问题**: P-048。P-047 仍为独立候选，未纳入本版。
- **里程碑**: 先统一证据、纠错和完成条件，再贯通七阶段，最后用以下场景检验完整流程与 Fast。
  1. 故障排查中，实测推翻“数据库慢”的初始归因，Agent 能转查实际瓶颈，修正受影响的方案，最终复测用户等待时间。
  2. 数据分析中，统计口径变化导致初步结论失效，Agent 能统一口径复算。缺少关键数据时明确未证实的结论，验证失败时不标记完成。
  3. 简单的日程调整通过 Fast 核对时间与冲突，不新建流程文档。复杂任务保留必要证据与修订记录。
- **风险与依赖**: 防止通用化增加用户负担或削弱验收。实际效果验证仍属 Validate，框架级重复可靠性评测留给 PR-011、PR-024，不要求用户逐次跑评测。
<!-- /sddu:entry -->
<!-- sddu:entry id="v6.9.0" -->
### v6.9.0 — Roadmap 前置注册与规划顺序

- **目标**　完整流程先查项目上下文，复用已登记特性，首次注册自动建立最小路线图。用版本号表达特性的优先顺序。
- **关联特性**　[FR-ROADMAP-003](specs-tree-root/specs-tree-v6.09.0-roadmap-entry/state.md)，目录 `specs-tree-v6.09.0-roadmap-entry`。
- **关联问题**　无新增问题。延续 v6.4.0 的提案转化与增量合并。
- **里程碑**　完成第 0 阶段注册与恢复，核对 Fast 隔离、版本排序和交付回填。[12 组本地验证](specs-tree-root/specs-tree-v6.09.0-roadmap-entry/validate-report.md)全部通过，版本已发布。
- **风险与依赖**　避免重复登记、覆盖历史、重置阶段、对同一结果重复回填。遇到冲突只暂停受影响的操作。
<!-- /sddu:entry -->
<!-- sddu:entry id="v7.0.0" -->
### v7.0.0 — Build Agent Wave 一体化（含 phase 推断修复）
- **目标**: 收尾原 v3.0.0 遗留的工程类议题 —— build agent 重构为单次调用完成全部 wave（Issue A），并修复 auto-updater phase 推断顺序（Issue B，缺陷修复挂靠本特性版本）。
- **关联特性**: PR-010（FR-QUALITY-001 Build Wave 一体化，未立项提案，无 specs-tree 目录）、PR-012（FR-QUALITY-005 phase 推断修复，未立项提案，无 specs-tree 目录；**缺陷修复层级**，随本特性版本发布后以缺陷版本 v7.0.1 起递增呈现）
- **关联问题**: P-005、P-029
- **里程碑**: TBD — 待 v5 大版本交付后评估启动；PR-010 先行原型验证 multi-wave 能力，PR-012 为低风险快项可先落地
- **风险与依赖**: PR-010 改动面大（build agent multi-wave）→ 提前原型验证；PR-012 须调整 `inferCurrentPhaseFromFiles()` 中 `reviewed` / `builded` 的检查顺序
<!-- /sddu:entry -->
<!-- sddu:entry id="v7.1.0" -->
### v7.1.0 — 框架级自验证流程
- **目标**: 建立标准化框架级自验证流程（Issue E）。
- **关联特性**: PR-011（FR-QUALITY-004 框架级自验证，未立项提案，无 specs-tree 目录）
- **关联问题**: P-004
- **里程碑**: TBD — 待 v7.0.0 交付后启动；分两步（最小可行 E2E runner → 完整框架）
- **风险与依赖**: 复杂度高 → 分两步推进，避免一次性铺开
<!-- /sddu:entry -->
<!-- sddu:entry id="v8.0.0" -->
### v8.0.0 — 全局项目配置
- **目标**: 承接原 v3.2.0 未实施项，以 `.sddu/project.json` 承载技术栈 / 命名规范 / 代码风格（FR-KB-001），并为 autonomyLevel 预留载体。
- **关联特性**: PR-004（FR-KB-001 全局项目配置，未立项提案，无 specs-tree 目录）
- **关联问题**: P-009、P-026
- **里程碑**: TBD — 先收拢需求并定 schema
- **风险与依赖**: 全局配置 schema 争议 → 参考主流框架实践 + v4.0.0 三域分层；为 FR-KB-002 的前提
<!-- /sddu:entry -->
<!-- sddu:entry id="v8.1.0" -->
### v8.1.0 — Feature 级共享语言 CONTEXT.md
- **目标**: 定义 Feature 级共享语言（领域语言 / 术语表，FR-CONTEXT-001）。
- **关联特性**: PR-005（FR-CONTEXT-001，未立项提案，无 specs-tree 目录）
- **关联问题**: 无
- **里程碑**: TBD — 可与 v8.0.0 并行互补推进
- **风险与依赖**: 各 Feature 词汇表格式不一致 → 定义标准格式模板（词条 + 定义）+ skill-creator 辅助生成 + @sddu-docs 聚合校验
<!-- /sddu:entry -->
<!-- sddu:entry id="v9.0.0" -->
### v9.0.0 — sddu-bug（Bug 流程 Skill 化）
- **目标**: 承接原 v3.1.0 未实施项，把 Bug 流程框架化为框架级 Skill（FR-BUG-001），验证轻量流程。
- **关联特性**: PR-001（FR-BUG-001 → sddu-bug，未立项提案，无 specs-tree 目录）
- **关联问题**: 无
- **里程碑**: TBD — Skill 化路径最成熟，建议作为该大版本首发
- **风险与依赖**: 共用 FR-TPL-001（Handlebars 模板引擎与分发机制，已交付，无阻塞）；轻 / 重修复边界模糊、Skill 化后 scope 漂移 → discovery 定义判定标准
<!-- /sddu:entry -->
<!-- sddu:entry id="v9.1.0" -->
### v9.1.0 — sddu-worktree（Worktree 隔离 Skill 化）
- **目标**: 把 Git Worktree Feature 隔离流程框架化为 Skill（FR-WORKTREE-001）。
- **关联特性**: PR-002（FR-WORKTREE-001 → sddu-worktree，未立项提案，无 specs-tree 目录）
- **关联问题**: 无
- **里程碑**: TBD — 待 v9.0.0 交付并复用 FR-TREE-SKILL 降级结论后启动
- **风险与依赖**: 共用 FR-TPL-001（已交付，无阻塞）；嵌套 worktree 检测与平台兼容 → 参考 Superpowers Step 0 检测逻辑 + 环境变量标记，优先平台原生工具、降级 `git worktree add`，E2E 覆盖多平台
<!-- /sddu:entry -->
<!-- sddu:entry id="v10.0.0" -->
### v10.0.0 — Agent 理性化对抗
- **目标**: 对抗 Agent 偷懒 / 走形式，强化理性化输出（FR-RATIONAL-001）。
- **关联特性**: PR-009（FR-RATIONAL-001，未立项提案，无 specs-tree 目录）
- **关联问题**: 无
- **里程碑**: TBD — 建议「Skill 知识库 + 模板强制约束」混合方案，作为该大版本首发
- **风险与依赖**: 需用户反馈 Agent 偷懒 / 走形式问题频发；可与 v10.1.0 并行启动
<!-- /sddu:entry -->
<!-- sddu:entry id="v10.1.0" -->
### v10.1.0 — Discovery 访谈效率优化
- **目标**: 降低 Discovery 交互轮次与耗时（FR-DISCOVERY-002）。
- **关联特性**: PR-006（FR-DISCOVERY-002，未立项提案，无 specs-tree 目录）
- **关联问题**: 无
- **里程碑**: TBD — 待 v10.0.0 交付 + 用户反馈 Discovery 交互轮次过多 / 耗时过长
- **风险与依赖**: 批量提问导致信息过载 → 每轮 ≤5 问 + 附 Agent 推荐答案 + 提供「一步步说」降级选项；与 v10.3.0（自主模式重启）scope 可能重叠 → 启动前明确边界
<!-- /sddu:entry -->
<!-- sddu:entry id="v10.2.0" -->
### v10.2.0 — Agent 自动触发
- **目标**: 提升 Agent 主动性，解决「忘记调用 @sddu」（FR-AUTOTRIGGER-001）。
- **关联特性**: PR-008（FR-AUTOTRIGGER-001，未立项提案，无 specs-tree 目录）
- **关联问题**: 无
- **里程碑**: TBD — 待用户反馈「忘记调用 @sddu」成为痛点
- **风险与依赖**: 触发误报 / 打扰用户 → 需明确触发边界
<!-- /sddu:entry -->
<!-- sddu:entry id="v10.3.0" -->
### v10.3.0 — 自主模式重启评估
- **目标**: 在「自主-约束」双翼下重新评估自主模式（FR-AUTONOMY-001）。
- **关联特性**: PR-003（FR-AUTONOMY-001 自主模式重启评估，未立项提案，无 specs-tree 目录）
- **关联问题**: P-002、P-003
- **里程碑**: TBD — 以四维边界模型（可逆性 / 影响半径 / 置信度 / 成本）+ HARD-GATE 为前提；因风险最高排于本大版本末位
- **风险与依赖**: 自主边界定义模糊 / 过度自主不可逆错误 → HARD-GATE 强制确认，任何自主级别不得豁免；与 v10.1.0 scope 可能重叠 → 启动前明确边界
<!-- /sddu:entry -->
<!-- sddu:entry id="v11.0.0" -->
### v11.0.0 — custom-sddu（agent/skill-hook 用户自定义钩子）
- **目标**: 为 SDDU 各流程（discovery / spec / plan / tasks / build / review / validate 及独立 Skill）预留 agent/skill-hook 机制，允许用户在各阶段执行前（before）/后（after）注入自定义逻辑（如 review 的 before.md 写额外审查要求与规范）。
- **关联特性**: PR-015（custom-sddu FR-CUSTOM-001，未立项提案，无 specs-tree 目录）
- **关联问题**: 无
- **里程碑**: TBD（待立项）
- **风险与依赖**: hook 执行需平台可执行 seam（dsh 侧 2026-08-14 快照无渲染/执行 seam，与 v12.0.0 硬渲染依赖同源）；需先定义 hook 契约（触发点 / 文件落位 / 失败语义）
<!-- /sddu:entry -->
<!-- sddu:entry id="v11.1.0" -->
### v11.1.0 — sddu 推广（发布到 skill 市场）
- **目标**: 将 SDDU 发布到各 skill/xxx 市场（dsh skill 市场、opencode 插件市场、各类 AI Agent skill 目录），让全世界用户一键安装使用。
- **关联特性**: PR-016（sddu 推广 FR-PUBLISH-001，未立项提案，无 specs-tree 目录）
- **关联问题**: 无
- **里程碑**: TBD（待立项）
- **风险与依赖**: 各市场发布规范 / 审核流程各异；依赖 v5.x 多平台适配与安装链路成熟（bootstrap / install 已就绪）
<!-- /sddu:entry -->
<!-- sddu:entry id="v12.0.0" -->
### v12.0.0 — 多平台适配（二期）：平台适配层抽象（adapter 契约收敛）
- **目标**: 把平台特定事实（路径 / seam / 命令注册 / 门禁 / 安装 / 模板落位）从共享 core 收敛到统一 adapter 契约（FR-CROSSPLAT-001）——平台适配层抽象，新增平台 = 注册 adapter、不动 core；承接 P-041。2026-11-22 用户拍板自 v5.3.0 移出 v5、单列为「多平台适配（二期）」大版本（v5 一期就此收束），v6.0.0「简化与本质化」成为号位最前的未实施版本。
- **关联特性**: PR-007（平台适配层抽象 FR-CROSSPLAT-001，未立项提案，无 specs-tree 目录）
- **关联问题**: P-006、P-041
- **里程碑**: TBD — 「先具体平台落地（v5.0.0~v5.2.1 已完成）、再收敛通用接口」的次序不变；可在 v6.0.0 立项重估中拉前
- **风险与依赖**: 依赖 FR-FRAMEWORK-ARCH-001（已就绪）；通用化时机取决于 v5.x 适配结论，避免在单平台样本上过早抽象；前瞻 Feature 过早承诺风险 → 见 P-006
<!-- /sddu:entry -->
<!-- /sddu:zone -->

## 6. 特性详情

<!-- sddu:zone id="feature-detail" mode="preserve" -->
```mermaid
graph LR
    F[FR-xxx / PR-xxx] --> V[版本归属]
    F --> P[关联问题]
```

<!-- sddu:entry id="FR-TEMPLATE-001" -->
### FR-TEMPLATE-001 — Agent 输出模板化系统
- **定位**: 主流程 Agent 输出固化为 Handlebars 标准化模板，支持用户自定义覆盖。**优先级**: P0；**版本归属**: v2.5.0；**状态与去向**: 已交付（2026-05-25）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-agent-output-templating/；**关联问题**: P-020
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-DIR-001" -->
### FR-DIR-001 — specs-tree-root 管理目录结构命名优化
- **定位**: 统一 specs-tree-root 管理目录结构命名。**优先级**: P1；**版本归属**: v1.0.0；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-directory-optimization/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-PLUGIN-RENAME-SDDU" -->
### FR-PLUGIN-RENAME-SDDU — Plugin Rename SDDU
- **定位**: 插件生态从 @sdd-* 全面迁移至 @sddu-*，100% 向后兼容。**优先级**: P0；**版本归属**: v1.0.0；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-plugin-rename-sddu/；**关联问题**: P-008
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-SDD-PLUGIN-ROADMAP" -->
### FR-SDD-PLUGIN-ROADMAP — SDD Roadmap 规划专家
- **定位**: 建立 @sddu-roadmap 跨版本规划 Agent。**优先级**: P1；**版本归属**: v1.0.0；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-sdd-plugin-roadmap/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-SDD-PLUGIN-BASELINE" -->
### FR-SDD-PLUGIN-BASELINE — SDD Plugin Phase 1 基线
- **定位**: 交付插件 Phase 1 基础架构、配置、生命周期与可观测性。**优先级**: P0；**版本归属**: v1.1.0；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-sdd-plugin-baseline/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-SDD-MULTI-001" -->
### FR-SDD-MULTI-001 — SDD 子 Feature 化并行开发支持
- **定位**: 支持子 Feature 化并行开发。**优先级**: P1；**版本归属**: v1.2.11；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-sdd-multi-module/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-PLUGIN-RENAME-SDDU-V2" -->
### FR-PLUGIN-RENAME-SDDU-V2 — Plugin Rename SDDU V2
- **定位**: 品牌迁移后的代码清理。**优先级**: P2；**版本归属**: v2.0.0；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-plugin-rename-sddu-v2/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-SDD-WORKFLOW-STATE-OPTIMIZATION" -->
### FR-SDD-WORKFLOW-STATE-OPTIMIZATION — SDD 工作流状态优化
- **定位**: 优化 SDD 工作流状态管理。**优先级**: P1；**版本归属**: v2.0.0；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-sdd-workflow-state-optimization/；**关联问题**: P-016 / P-031 / P-036
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-TREE-STRUCTURE-OPTIMIZATION" -->
### FR-TREE-STRUCTURE-OPTIMIZATION — v2.4.0 Feature 拆分与树形结构优化
- **定位**: 无限层树形 Feature 嵌套 + 跨子树依赖检查。**优先级**: P0；**版本归属**: v2.1.0；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-tree-structure-optimization/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-TREE-STRUCTURE-OPTIMIZATION-V2" -->
### FR-TREE-STRUCTURE-OPTIMIZATION-V2 — 树形结构优化 v2
- **定位**: 树形结构优化的问题修复。**优先级**: P2；**版本归属**: v2.1.0；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-tree-structure-optimization-v2/
<!-- /sddu:entry -->
<!-- sddu:entry id="ETD-001" -->
### ETD-001 — ETD（Expert Tree Design）
- **定位**: 独立的多专家树设计能力探索。**优先级**: P2；**版本归属**: 2.2.0；**状态与去向**: 已终止并迁出至独立仓库；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-solo-team-flow/；**关联问题**: P-021
- **风险与依赖**: 独立仓库仍为「待创建」。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-AUTONOMY-001" -->
### FR-AUTONOMY-001 — 自主模式
- **定位**: sddu-auto 自动调度，降低 Agent 频繁提问。**优先级**: P2；**版本归属**: v3.0.0；**状态与去向**: 2026-09-13 长期搁置（auto 效果不稳定，实施代码保留 feature/autonomous-mode，main 仅留设计文档）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-autonomous-mode/；**关联问题**: P-002 / P-003
- **风险与依赖**: 自主边界定义模糊 / 过度自主不可逆错误 → HARD-GATE 强制确认；不可逆操作（删数据 / 破坏 API / git 历史改写）任何自主级别不得豁免。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-DOCS-AGENT-OPTIMIZATION" -->
### FR-DOCS-AGENT-OPTIMIZATION — @sddu-docs Agent 补全与优化
- **定位**: 补全 @sddu-docs 并于模板质量统一中收尾。**优先级**: P1；**版本归属**: v3.0.0；**状态与去向**: 已交付（2026-07-05）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-docs-agent-optimization/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-TREE-SKILL" -->
### FR-TREE-SKILL — @sddu-tree Agent 技能化
- **定位**: Agent→Skill 降级模型的首个实战验证案例。**优先级**: P1；**版本归属**: v3.1.0；**状态与去向**: 已交付（2026-07-22 有条件通过）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-tree-skill/
- **风险与依赖**: 依赖 FR-SKILL-001 三元闭环（已交付）；降级后 TREE 格式不一致、模板引用更新遗漏、用户失去显式调用入口 → Skill body 定义严格格式模板 + validate 增 TREE 一致性检查；全局 grep 审计 @sddu-tree 引用；ROADMAP / CHANGELOG 说明变更。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-SKILL-001" -->
### FR-SKILL-001 — SDDU Skill 系统
- **定位**: 用户级 + 框架级双层 Skill 体系与三元自举闭环。**优先级**: P0；**版本归属**: v3.3.0；**状态与去向**: 已交付（2026-07-19）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-skill-system/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-FAST-001" -->
### FR-FAST-001 — @sddu-fast 快速模式 Agent
- **定位**: 轻量任务直接解决入口（无状态、零产物）。**优先级**: P1；**版本归属**: v3.3.0；**状态与去向**: 已交付（2026-07-12）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-sddu-fast/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-FRAMEWORK-ARCH-001" -->
### FR-FRAMEWORK-ARCH-001 — SDDU 框架源码架构重组
- **定位**: 三域分层架构 + 平台适配器隔离。**优先级**: P0；**版本归属**: v4.0.0；**状态与去向**: 已交付（2026-06-21）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-framework-architecture/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-ROADMAP-TPL-001" -->
### FR-ROADMAP-TPL-001 — @sddu-roadmap 输出模板补全
- **定位**: 为 @sddu-roadmap 建立唯一权威输出模板（zone/entry 增量合并机制）。**优先级**: P0；**版本归属**: v5（大版本容器）；**状态与去向**: 已交付（validated，含 R1~R5 修复；原 v4.1.0 → v5.0.0 容器，2026-09-27 按树形三段式模型归入 v5 大版本）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-roadmap-output-template/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-AGENT-SCOPE-001" -->
### FR-AGENT-SCOPE-001 — plan/review/validate 职责回归改造
- **定位**: 收敛 plan/review/validate 三 Agent 职责边界，作为 Issue F 的根本解法。**优先级**: P0；**版本归属**: 不适用；**状态与去向**: 已交付（2026-08-01 validated，62 项检查 58 pass；替换已取消的 FR-QUALITY-003）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-agent-scope-realignment/
- **风险与依赖**: 模板变更回归 → 逐个 Agent 修改 + 验证（不并行）。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-DEP-001" -->
### FR-DEP-001 — 弃用旧版 SDD 工具
- **定位**: 弃用旧版 SDD 工具链。**优先级**: P2；**版本归属**: 不适用；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-deprecate-sdd-tools/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-SDD-DISCOVERY-001" -->
### FR-SDD-DISCOVERY-001 — SDD Discovery 需求挖掘能力增强
- **定位**: 增强 Discovery 需求挖掘能力。**优先级**: P1；**版本归属**: 不适用；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-sdd-discovery-feature/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-SDD-TOOLS-OPTIMIZATION" -->
### FR-SDD-TOOLS-OPTIMIZATION — SDD 工具系统优化
- **定位**: 优化 SDD 工具系统。**优先级**: P2；**版本归属**: 不适用；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-sdd-tools-optimization/；**关联问题**: P-011
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-STATUS-ENHANCE-001" -->
### FR-STATUS-ENHANCE-001 — SDDU 特性状态增强
- **定位**: 状态模型从单字段混用重构为 phase/status 两字段隔离。**优先级**: P0；**版本归属**: 不适用；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-sddu-status-enhancement/；**关联问题**: P-014 / P-032
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-TPL-001" -->
### FR-TPL-001 — 预置输出模板质量统一
- **定位**: 统一 17 个内置模板格式与结构。**优先级**: P1；**版本归属**: 不适用；**状态与去向**: 已交付；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-template-quality-unification/
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-ROADMAP-STRUCT-001" -->
### FR-ROADMAP-STRUCT-001 — Roadmap 模板结构重构 v2
- **定位**: 把 ROADMAP 模板从扁平 8 章重构为概览/详情分层，消除「下一步行动」杂物箱与双时间轴。**优先级**: P1；**版本归属**: v3.2.1；**状态与去向**: 已交付（validated，2026-09-24；R1 修复表格 preserve 区行自然键合并后收尾）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-roadmap-structure-v2/
- **风险与依赖**: Mermaid 语法陷阱 / LLM 指令遵循度 → 静态校验 + 沙箱演练。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-DSH-ADAPT-001" -->
### FR-DSH-ADAPT-001 — DSH 适配
- **定位**: 把 SDDU 适配到 DSH 平台（Web 形态、无 CLI），作为 v5「多平台适配」大版本的首个特性版本 v5.0.0；承载 dsh Skill 包形态与 `/sddu` 路由及阶段命令入口的接入面适配。**优先级**: P0；**版本归属**: v5.0.0；**状态与去向**: 已交付（2026-09-27 全流程 validated；层 B V1~V4 实机实测通过，V5 升级跟随待 dsh 升级）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-dsh-adaptation/；**关联问题**: P-027（已转化）
- **风险与依赖**: 门禁为显式软引导（FR-004b，非硬强制，与 OpenCode 能力落差已如实声明）；V5 升级跟随依赖 dsh 版本升级时机（登记为待办）；通用化能力延至 v5.2.0。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-DSH-INSTALL-001" -->
### FR-DSH-INSTALL-001 — dsh 安装流程优化（对齐 OpenCode 一键安装）
- **定位**: 把 dsh 侧安装链路对齐 OpenCode 一键安装体验——统一 bootstrap 入口（`--platform` 区分 opencode/dsh）、install 脚本按平台分目录（`scripts/install/{opencode,dsh}/install.{sh,ps1}`）、镜像代理 gh-proxy.org、自动构建与启动引导。**优先级**: P0；**版本归属**: v5.1.0；**状态与去向**: 已交付（2026-09-27 全流程 validated）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-dsh-install-optimization/；**关联问题**: 无
- **风险与依赖**: 依赖 FR-DSH-ADAPT-001（已交付）；Windows PowerShell 实机修复 4 处（iex 顶层误执行 / git clone 2>&1 / ExecutionPolicy / Test-Path 优先级）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-001" -->
### PR-001 — Skill 化评估：FR-BUG-001 → sddu-bug
- **定位**: 把 Bug 流程框架化为框架级 Skill，验证轻量流程。**优先级**: P0；**版本归属**: v9.0.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无
- **状态与去向**: 提案待决（2026-09-27 由 v3.1.0 后移至 v9.0.0，隶属 v9「Skill 化降级验证（续）」大版本首个特性版本；Skill 化路径最成熟，建议作为该大版本首发）。
- **风险与依赖**: 共用 FR-TPL-001（Handlebars 模板引擎与分发机制，已交付，无阻塞）；轻 / 重修复边界模糊、Skill 化后 scope 漂移 → discovery 定义判定标准。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-002" -->
### PR-002 — Skill 化评估：FR-WORKTREE-001 → sddu-worktree
- **定位**: 把 Git Worktree Feature 隔离流程框架化为 Skill。**优先级**: P1；**版本归属**: v9.1.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无
- **状态与去向**: 提案待决（2026-09-27 由 v3.1.0 后移至 v9.1.0；待复用 FR-TREE-SKILL 降级结论、并随 PR-001 之后启动）。
- **风险与依赖**: 共用 FR-TPL-001（已交付，无阻塞）；嵌套 worktree 检测与平台兼容 → 参考 Superpowers Step 0 检测逻辑 + 环境变量标记，优先平台原生工具、降级 `git worktree add`，E2E 覆盖多平台。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-003" -->
### PR-003 — 自主模式重启评估（FR-AUTONOMY-001）
- **定位**: 在「自主-约束」双翼下重新评估自主模式。**优先级**: P2；**版本归属**: v10.3.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-002 / P-003 / P-025
- **状态与去向**: 提案待决（2026-09-27 由 v3.3.0 后移至 v10.3.0，因风险最高排于 v10 大版本末位；当前随 FR-AUTONOMY-001 搁置，重启需四维边界模型 + HARD-GATE）。
- **风险与依赖**: 与 PR-006（FR-DISCOVERY-002）scope 重叠 → 启动前明确边界（原 P-025 已随搁置作废，如重启另立需求）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-004" -->
### PR-004 — 全局项目配置（FR-KB-001）
- **定位**: `.sddu/project.json` 承载技术栈 / 命名规范 / 代码风格，并为 autonomyLevel 预留载体。**优先级**: P0；**版本归属**: v8.0.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-009
- **状态与去向**: 提案待决（2026-09-27 由 v3.2.0 后移至 v8.0.0，隶属 v8「项目知识基础设施（续）」大版本首个特性版本；需先收拢需求）。
- **风险与依赖**: 全局配置 schema 争议 → 参考主流框架实践 + v4.0.0 三域分层；为 FR-KB-002 的前提。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-005" -->
### PR-005 — Feature 级共享语言 CONTEXT.md（FR-CONTEXT-001）
- **定位**: 定义 Feature 级共享语言（领域语言 / 术语表）。**优先级**: P0；**版本归属**: v8.1.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无
- **状态与去向**: 提案待决（2026-09-27 由 v3.2.0 后移至 v8.1.0）；**启动条件**: 与 v8.0.0 并行互补启动。
- **风险与依赖**: 各 Feature 词汇表格式不一致 → 定义标准格式模板（词条 + 定义）+ skill-creator 辅助生成 + @sddu-docs 聚合校验。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-006" -->
### PR-006 — Discovery 访谈效率优化（FR-DISCOVERY-002）
- **定位**: 降低 Discovery 交互轮次与耗时。**优先级**: P2；**版本归属**: v10.1.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-025
- **状态与去向**: 提案待决（2026-09-27 由 v3.3.0 后移至 v10.1.0）；**启动条件**: v10.0.0 交付 + 用户反馈 Discovery 交互轮次过多 / 耗时过长（与 v10.3.0 明确边界后可并行）。
- **风险与依赖**: 批量提问导致信息过载 → 每轮 ≤5 问 + 附 Agent 推荐答案 + 提供「一步步说」降级选项；与 PR-003（自主模式）scope 可能重叠。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-DSH-TEMPLATE-001" -->
### FR-DSH-TEMPLATE-001 — dsh 模板引擎（输出格式强约束）
- **定位**: 为 dsh 侧 SDDU 各流程输出建立模板强约束——30 个输出模板（10 阶段 + 20 docs）随 skill 落位、单一来源分发、skill-header 模板落位说明。**优先级**: P0；**版本归属**: v5.2.0；**状态与去向**: 已交付（2026-09-27 全流程 validated）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-dsh-template-engine/；**关联问题**: 无
- **风险与依赖**: 软约束效果有限（无硬渲染，约束力上限低于 opencode 代码渲染）→ 登记为已知边界；硬渲染待 v12.0.0 多平台二期评估 dsh 模板渲染 seam。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-DSH-TEMPLATE-FIX-001" -->
### FR-DSH-TEMPLATE-FIX-001 — dsh 模板引擎缺陷修复（4 条模板口径缺陷）
- **定位**: 修复 v5.2.0「dsh 模板引擎」交付物中的 4 条 sddu-roadmap 输出模板 / SKILL.md 口径缺陷（P-037~P-040），不新增能力。**优先级**: P1；**版本归属**: v5.2.1；**状态与去向**: 已交付（2026-09-28 全流程 validated）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-dsh-template-engine-fix/；**关联问题**: P-037 / P-038 / P-039 / P-040
- **风险与依赖**: 依赖 FR-DSH-TEMPLATE-001（已交付）；修复范围限于模板与 SKILL.md 正文口径，不改动 dsh 侧渲染 seam（硬渲染仍留 v12.0.0）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-014" -->
### PR-014 — dsh 模板引擎（输出格式强约束）
- **定位**: 原为「dsh 模板引擎」提案（2026-09-27 登记，同日拍板为 v5.2.0），已立项转化为特性 **FR-DSH-TEMPLATE-001**。**优先级**: P0；**版本归属**: v5.2.0（承接实体：FR-DSH-TEMPLATE-001）；**详档锚点**: 见 FR-DSH-TEMPLATE-001（.sddu/workspace/specs-tree-root/specs-tree-dsh-template-engine/）；**关联问题**: 无
- **状态与去向**: 已转化（→ FR-DSH-TEMPLATE-001，2026-09-27 立项并全流程交付）；本卡片保留作溯源记录、不再计入提案统计。
- **风险与依赖**: 无（原风险与依赖已随立项迁移至 FR-DSH-TEMPLATE-001 卡片）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-007" -->
### PR-007 — 平台适配层抽象（FR-CROSSPLAT-001）
- **定位**: 把平台特定事实（路径 / seam / 命令注册 / 门禁 / 安装 / 模板落位）从共享 core 收敛到统一 adapter 契约——**平台适配层抽象**，新增平台 = 注册 adapter、不动 core；承接架构技术债 P-041。**优先级**: P1；**版本归属**: v12.0.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-006、P-041
- **状态与去向**: 提案待决（2026-09-27 按树形三段式模型编入 v5.3.0；2026-11-22 用户拍板移出 v5，单列为 **v12「多平台适配（二期）」大版本下的 v12.0.0** —— v5 一期收束，v6.0.0「简化与本质化」成为最前未实施版本）；**启动条件**: 已满足 —— OpenCode 之外出现明确平台需求（用户拍板）+ adapters/ 架构成熟。
- **风险与依赖**: 依赖 FR-FRAMEWORK-ARCH-001（已就绪）；收敛时机取决于 v5.x 适配结论，避免在单平台样本上过早抽象。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-008" -->
### PR-008 — Agent 自动触发（FR-AUTOTRIGGER-001）
- **定位**: 提升 Agent 主动性，解决「忘记调用 @sddu」。**优先级**: P2；**版本归属**: v10.2.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无
- **状态与去向**: 提案待决（2026-09-27 由原 v5 规划调整后移至 v10.2.0，隶属 v10「Agent 行为与主动性增强」大版本）；**启动条件**: 用户反馈「忘记调用 @sddu」成为痛点。
- **风险与依赖**: 触发误报 / 打扰用户 → 需明确触发边界。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-009" -->
### PR-009 — Agent 理性化对抗（FR-RATIONAL-001）
- **定位**: 对抗 Agent 偷懒 / 走形式，强化理性化输出。**优先级**: P2；**版本归属**: v10.0.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无
- **状态与去向**: 提案待决（2026-09-27 由 v3.3.0 后移至 v10.0.0，作为 v10 大版本首个特性版本）；**启动条件**: v10 大版本启动 + 用户反馈 Agent 偷懒 / 走形式问题频发；建议「Skill 知识库 + 模板强制约束」混合方案。
- **风险与依赖**: 版本空窗 → 可与 PR-006（v9.1.0）并行启动。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-010" -->
### PR-010 — Build Agent Wave 一体化（FR-QUALITY-001）
- **定位**: build agent 重构为单次调用完成全部 wave（Issue A）。**优先级**: P0；**版本归属**: v7.0.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无
- **状态与去向**: 提案待决（2026-09-27 由 v3.0.0 后移至 v7.0.0，隶属 v7「质量与工程闭环收尾」大版本首个特性版本；P0，L，3-5d）。
- **风险与依赖**: 改动大 → 提前原型验证 build agent 的 multi-wave 能力。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-011" -->
### PR-011 — 框架级自验证流程（FR-QUALITY-004）
- **定位**: 建立标准化框架级自验证流程（Issue E）。**优先级**: P1；**版本归属**: v7.1.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-004
- **状态与去向**: 提案待决（2026-09-27 由 v3.0.0 后移至 v7.1.0；P1，L，5-7d）。
- **风险与依赖**: 复杂度高 → 分两步：最小可行 E2E runner → 完整框架。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-012" -->
### PR-012 — auto-updater phase 推断修复（FR-QUALITY-005）
- **定位**: 修复 auto-updater phase 推断顺序（Issue B）。**优先级**: P2；**版本归属**: v7.0.0（缺陷修复层级）；**详档锚点**: 无（未立项提案）；**关联问题**: P-029
- **状态与去向**: 提案待决（2026-09-27 由 v3.0.0 后移至 v7.0.0 —— 按树形三段式模型属**缺陷修复**性质，挂靠该特性版本，随其发布后以缺陷版本 v7.0.1 起递增呈现；P2，S，1-2d，建议作为该特性版本内的首选修复项）。
- **风险与依赖**: `inferCurrentPhaseFromFiles()` 中 `reviewed` 先于 `builded` 检查，须调整顺序。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-013" -->
### PR-013 — DSH 适配（原提案，已转化）
- **定位**: 原为「DSH 适配」提案（2026-09-27 新登记，同日按树形三段式规则确立为 v5.0.0），已立项转化为特性 **FR-DSH-ADAPT-001**。**优先级**: P0；**版本归属**: v5.0.0（承接实体：FR-DSH-ADAPT-001）；**详档锚点**: 见 FR-DSH-ADAPT-001（.sddu/workspace/specs-tree-root/specs-tree-dsh-adaptation/）；**关联问题**: P-027（已转化）
- **状态与去向**: 已转化（→ FR-DSH-ADAPT-001，2026-09-27 立项）；本卡片保留作溯源记录、不再计入提案统计。
- **风险与依赖**: 无（原风险与依赖已随立项迁移至 FR-DSH-ADAPT-001 卡片）。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-KB-002" -->
### FR-KB-002 — 项目级知识自动沉淀
- **定位**: 由 @sddu-docs 实现项目级知识自动沉淀（Issue H）。**优先级**: P1；**版本归属**: v3.2.0；**状态与去向**: 已交付（随 FR-DOCS-AGENT-OPTIMIZATION）；**详档锚点**: .sddu/workspace/specs-tree-root/specs-tree-docs-agent-optimization/
- **风险与依赖**: 依赖 FR-KB-001（全局配置）为前提；KB-001 收拢需求后参考 v4.0.0 三域分层设计。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-015" -->
### PR-015 — custom-sddu（agent/skill-hook 用户自定义钩子）
- **定位**: 为 SDDU 各流程预留 agent/skill-hook，允许用户在各阶段执行前/后注入自定义逻辑（如 review 的 before.md 写额外审查要求与规范）。**优先级**: P1；**版本归属**: v11.0.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无
- **状态与去向**: 提案待决（2026-09-28 新登记，隶属 v11「生态开放与推广」大版本首个特性版本）。
- **风险与依赖**: hook 执行需平台可执行 seam（dsh 无 seam，与 v12.0.0 硬渲染依赖同源）；需先定义 hook 契约（触发点 / 文件落位 / 失败语义）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-016" -->
### PR-016 — sddu 推广（发布到 skill 市场）
- **定位**: 将 SDDU 发布到各 skill/xxx 市场，让全世界用户一键安装使用。**优先级**: P2；**版本归属**: v11.1.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无
- **状态与去向**: 提案待决（2026-09-28 新登记，隶属 v11「生态开放与推广」大版本第二个特性版本）。
- **风险与依赖**: 各市场发布规范 / 审核流程各异；依赖 v5.x 多平台适配与安装链路成熟。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-017" -->
### PR-017 — 简化与本质化（FR-ESSENCE-001）【已转化：交付为 FR-ESSENCE-001】
- **定位**: 回归方法论本质——7 阶段问题解决流程 + 不跳步 / 不越界 / 文档即状态是 SDDU 唯一核心，模板 / Skill / 插件 / 平台适配等载体一律降位为可替换的附属品。范围：① **方法论内核蒸馏**（单一、最小、平台中立的核心表达作为唯一权威来源，Agent / Skill / 模板由它派生）；② **载体瘦身**（按「载体可删可换、本质不可裁」标准削减 / 合并 11 Agent、45 模板、Skill 体系与平台适配面）。**优先级**: P0；**版本归属**: v6.0.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-042
- **状态与去向**: 已立项转化（2026-11-22 用户拍板新增；2026-11-25 交付为 FR-ESSENCE-001：completed / validated，⚠️ 有条件通过——2 项非阻塞载体偏差〔完成协议 7 模块转写 / modules 5 处 `.opencode/` 残留〕留 v6.0.1 或并入 v7.0.0；立项时已对 v7~v11 既有提案按「本质 vs 附属品」标准完成逐项重估，结论回填本表）。**详档锚点**: `specs-tree-root/specs-tree-v6.00.0-essence-simplification/`。
- **风险与依赖**: 简化可能削减既有能力与已规划提案 → 每项裁撤需用户显式确认（类 HARD-GATE 语义）；需先定义「本质 / 附属品」判定标准，避免误裁平台可用性；README / dev-guide / docs 等文档的载体叙事需同步降位表述。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-018" -->
### PR-018 — 安装范式平级三分（FR-LAYOUT-001）【已转化：交付为 FR-LAYOUT-001】
- **定位**: 用户项目根安装布局重构——`.sddu/`（本体）/ `.sddu-config/`（用户配置）/ `workspace/`（用户产物）三个顶层目录平级，按「可重建 / 只读配置 / 只读产物」三种变更纪律三分，替代现行「`.sddu/` 单一领地（内嵌 `.sddu/` 本体 + `workspace/` 产物 + 产物区内 `.sddu-config`）」。**优先级**: P1；**版本归属**: v6.1.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-043
- **状态与去向**: 已立项转化（2026-12-05 用户拍板新增并当日交付为 FR-LAYOUT-001：completed / validated，✅ 通过——14 ✅ / 0 阻塞；顺带修复重装覆盖用户区存量缺陷与 40+2 处 v5 遗留失效路径）。**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.01.0-layout-flat-split/`。
- **风险与依赖**: `workspace/` 裸名冲突风险（monorepo / pnpm / VSCode）→ 需冲突检测或用户改名指引；破坏性结构变更 → SKILL.md / 内核 / 模块 41 处路径引用 / install.sh / e2e / README / dev-guide 全量改写；v6.0.1 候选 3 项可搭车并入；SDDU 顶层领地从 1 个名字扩为 3 个（靠前缀约定维系归属）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-019" -->
### PR-019 — 钩子注释性引导（FR-HOOKDOC-001）【已转化：随 FR-LAYOUT-001 交付】
- **定位**: `.sddu-config/` 下 10×2 个钩子文件（`sddu-<stage>-before/after.md`）由全空改为「注释头引导」——参考 Linux 配置文件设计思路（如 `/etc` 下全注释、无生效行的默认配置）：每个文件头部写约 5 行注释（本文件作用 / 读取时机 / 写什么有效 / 留空=默认无钩子 / 参考哪个模块指令），正文保持零生效内容。**优先级**: P2；**版本归属**: v6.1.0；**详档锚点**: 无（未立项提案）；**关联问题**: 无（改进型，精化 ADR-011「空钩子非脚手架」——功能空、文档非空，不构成预设内容）
- **状态与去向**: 已立项转化（2026-12-05 当日随 FR-LAYOUT-001 一并交付：钩子注释头 ×20，e2e「仅注释 + 五要素」20/20 断言全绿；ADR-030 精化 ADR-011）。**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.01.0-layout-flat-split/`。
- **风险与依赖**: 精化 ADR-011 需在立项 spec 阶段出决策记录；e2e 断言「.sddu-config 全空（`find -size +0` = 0）」须改写为「仅注释、无生效内容」；注释文案 ×20 份需与内核钩子口径一致（注释也是载体，勿转写内核内容，只引用模块路径）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-020" -->
### PR-020 — fast 工作流重构（FR-FAST-002）【已转化：交付为 FR-FAST-002】
- **定位**: sddu-fast 重构为 SDDU 方法论的「内化形态」——与完整流程共用同一思维本质（七阶段：discovery 思考用户问题本质、spec 思考做到什么标准算解决、plan 方案影响面、build 动手、review 自查、validate 实测自验证），差异仅在零文档落地（无 Feature 目录 / 无 state / 无流程 md）。关键设计：思维步骤与内核七阶段同名锚定（引用不转写）；门禁外显（理解/标准/影响面/实测四门禁对话内显式陈述）；任务边界表 / 升级阈值 / 禁止自动升级全保留作护栏。**优先级**: P1；**版本归属**: v6.2.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-044
- **状态与去向**: 已立项转化（2026-12-05 用户三点拍板对齐并当日交付为 FR-FAST-002：completed / validated，✅ 通过——8 ✅ / 0 阻塞；sddu-fast.md v2.0.0，212→222 行）。**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.02.0-fast-workflow-refactor/`。
- **风险与依赖**: 思维链主干 + 边界护栏的模块文档结构需设计；门禁陈述格式须轻量（防「对话内填表」）；内核七阶段 ↔ fast 思维步骤的映射需 ADR 固化；顺带清除模块内 state.json / TREE.md / .opencode 残留引用（P-044 症状之一）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-021" -->
### PR-021 — fast 全步骤外显（FR-FAST-003）【已转化：交付为 FR-FAST-003】
- **定位**: v6.2.0 交付的 fast 四门禁（G1 问题理解 / G2 验收标准 / G3 影响面 / G4 实测结果）只覆盖 discovery、spec、plan、validate 四步；tasks / build / review 三步按 §4.0 快进规则允许内隐。用户体验反馈（2026-12-05）：期望「所有步骤都外显」——过程审计不留盲区。方案（2026-12-05 三拍板对齐）：七步各自单行外显，采用旧版 README「看病流程」类比双标签（🩺 问诊｜问题 / 📋 药方｜标准 / 💊 疗法｜方案 / 📅 疗程｜步骤 / 💉 给药｜执行 / 🔍 医嘱｜自查 / 🏥 复查｜实测），编号 G1~G7；可合并成块陈述但七行不可省；「零文档落地」不变。**优先级**: P2；**版本归属**: v6.2.1；**详档锚点**: 无（未立项提案）；**关联问题**: 无（体验改进型）
- **状态与去向**: 已立项转化（2026-12-05 用户体验反馈登记并当日交付为 FR-FAST-003：completed / validated，✅ 通过——7 ✅ / 0 阻塞；sddu-fast.md v2.0.1，七步 G1~G7 双标签外显）。**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.02.1-fast-step-exposure/`。
- **风险与依赖**: 七行外显的速度成本需控制在单行模板内；ADR-031 外显粒度定义需修订（G1~G4 → G1~G7，新增 T/B/R 三步格式）；与 §4.0 快进规则的冲突按「合并但不可省」处理；治病类比对非 bug 类任务（如写文档）略有牵强，以功能标签保证准确、类比词仅作记忆钩子。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-022" -->
### PR-022 — fast 外显逐行呈现（FR-FAST-004）【已转化：交付为 FR-FAST-004】
- **定位**: 修正 v6.2.1 执行歧义。用户 2026-12-05 实际体验反馈：七行外显被 Agent 合并为**一段连续散文**（如「🩺 问诊… 📋 药方… 💊 疗法…」全在一段内、以「；」串联），可读性归零。方案：§4.0「可合块不可省」增补硬性规则——可合块 = 同一回复内连续输出，**但每行独立成段（空行分隔的硬分段）**，禁止两步及以上并入一行/一段，禁止用「；/，」串联不同步骤；七行文本不可省规则不变。**优先级**: P2；**版本归属**: v6.2.2；**详档锚点**: 无（未立项提案）；**关联问题**: 无（体验缺陷）
- **状态与去向**: 已立项转化（2026-12-05 用户体验反馈登记并当日交付为 FR-FAST-004：completed / validated，✅ 通过——6 ✅ / 0 阻塞）。**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.02.2-fast-exposure-linebreak/`。
- **风险与依赖**: 行内分句允许但不得并入他行；Markdown 软换行渲染合并须以空行硬分段规避；需同步 ADR-033 增补（呈现层规则）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-023" -->
### PR-023 — 能力 Skill 化：内核 + 10 模块 → 12 个平级 skill + sddu-config（FR-SKILL-002）【已转化：交付为 FR-SKILL-002】
- **定位**: 2026-12-05 用户发起。核心：把 SDDU 的能力单元从「模块」升级为「skill」——① `modules/` 内部逻辑全部按 skill 格式改写（YAML front-matter name / description + skill 正文）；② 内核 `.sddu/sddu.md` 也改造成一个 skill，与 `sddu-xx` 平级；③ 新增 `sddu-config` skill，方便内核调度、帮助用户完成配置；④ skill 设计保留「用户把整套 SDDU 复制到自己目录」的可能（全相对引用、零绝对路径）。**用户四项拍板（2026-12-05）**：(a) 删除 `.sddu/`，本体 = 12 个平级 skill 目录（README / LICENSE 迁入 `sddu/`）；(b) `sddu-config` 做配置助手 + 解析协议 + 按需初始化（零新增配置项）；(c) 保留 20 个钩子骨架，路径改 `.sddu-config/sddu-<skill>/{before,after}.md`；(d) 用户级复制走文档化 `cp -r` + 懒初始化（不加 `--user` 模式）。**优先级**: P0；**版本归属**: v6.3.0；**详档锚点**: 无（未立项提案）；**关联问题**: P-045
- **状态与去向**: 已立项转化（2026-12-05 用户发起并四项拍板 → 当日交付为 FR-SKILL-002：completed / validated，✅ 通过——10 ✅ / 0 阻塞，62 断言全绿）。**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.03.0-skillize/`。
- **风险与依赖**: 破坏性结构变更（`.sddu/` 退役）；旧钩子内容无损迁移；install.sh / ps1 与 e2e 全量改写；dogfooding 与 README / docs 路径同步；需 ADR 固化「能力层可复制」边界（能力层相对引用 / 项目数据项目根解析）。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-ROADMAP-002" -->
### FR-ROADMAP-002 — roadmap 软联动：立项登记端口接入主流程
- **定位**: 2026-12-05 用户想法「将 roadmap 纳入主流程、与 register 对应」评估后落地（方案 A 软联动）：`sddu-roadmap` 升格为阶段 0 立项承载 skill，暴露登记（register）/ 回填（validated 触发）两个协议化端口，标记流转零即时写；不新增 phase（8 值枚举不变）、不做立项硬门禁。双时态先例 = review / validate「策略 / 报告」二维时序。**优先级**: P1；**版本归属**: v6.4.0；**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.04.0-roadmap-register/`；**关联问题**: 无
- **状态与去向**: 已交付（2026-12-05 当日立项 → 交付：completed / validated，✅ 通过——74 断言全绿、内核 11 小节守恒、roadmap 8 H2 / zone 零改动、模板↔仓库 dogfooding IDENTICAL、本卡片与 §3 特性行 / §2 版本行 / §5 v6.4.0 entry 均按新回填端口规程生成）。ADR-037 落档（软联动而非阶段化：聚合层级 / 单向性 / 投影机制三论证）。
- **风险与依赖**: PR→FR 两卡例外与键稳定性规则的语义边界（已显式收窄为唯一场景）；软联动的两处可接受滞后（未入册 / 投影延迟）；门禁为软引导的既有约束不变。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-STATE-001" -->
### FR-STATE-001 — state.md 正文摘要 Agent 同步
- **定位**: 2026-12-05 用户定调（「SDDU 流程的所有文档都不应该由用户人工同步，每一步都应该由 agent 按照 sddu 协议执行」）：state.md front-matter 给机器读、正文给人类读是**读者**划分，不是**作者**划分。完成协议补正文同步显式步骤（第 3 步：当前阶段 / 下一步 / 更新时间 / validated 时定稿标记）、标记命令补正文「当前状态」行同步、§10 写明作者契约（执行 Agent 维护、用户零人工更新、立项时内核初始化正文骨架）。**优先级**: P1；**版本归属**: v6.4.1（缺陷修复显式例外，同 v5.2.1 先例）；**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.04.1-state-body-sync/`；**关联问题**: 无
- **状态与去向**: 已交付（2026-12-05 当日立项 → 交付：completed / validated，✅ 通过——77 断言全绿、dogfooding IDENTICAL；起因为 FR-ROADMAP-002 交付后正文残留 registered 的实证缺陷）。
- **风险与依赖**: 存量 Feature 正文残留不回溯修复（协议向前生效）；正文派生字段与 front-matter 双真相源仍在，靠协议显式步骤压制（消灭重复承载为更大结构改版，另案评估）。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-STATE-002" -->
### FR-STATE-002 — state.md 模板入内核 skill
- **定位**: 2026-12-05 用户发起「增加状态文件的模板，放到 sddu skill 里面，避免状态文件格式飘忽不定」。模板 = 既有 §10 契约的载体化（13 字段零增删），消灭凭记忆拼 YAML；方案 A 内置唯一权威、不开放用户覆盖（协议状态文件，格式即协议）。**优先级**: P1；**版本归属**: v6.5.0；**详档锚点**: `workspace/specs-tree-root/specs-tree-v6.05.0-state-template/`；**关联问题**: 无
- **状态与去向**: 已交付（2026-12-05 当日立项 → 交付：completed / validated，✅ 通过——84 断言全绿、dogfooding IDENTICAL、迁移含契约落位断言；本 Feature 自身 state.md 即按模板形状书写的首个实证）。
- **风险与依赖**: 契约 ↔ §10 失同步风险（双向引用 + e2e 双侧断言压制）；存量别名不回溯（R-4 兼容历史）。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-SKILL-003" -->
### FR-SKILL-003 — 单 skill 归一 + .sddu-workspace 前缀化
- **定位**: 2026-12-12 用户对 v6.3.0 形态复盘拍板（「内部保持 skill 化，对外表现为一个 sddu skill；用户安装只需复制这一个目录」），再经两轮目录调整定稿：能力本体 `.sddu/`（11 个内部单元 `skills/sddu-*` 原样平移零改动），`.agents/skills/sddu/` 薄启动器保 harness 触发；用户区 `workspace/` → `.sddu-workspace/`（隐藏点前缀，与 .sddu-config 对称）。**优先级**: P0；**版本归属**: v6.6.0；**详档锚点**: `.sddu-workspace/specs-tree-root/specs-tree-v6.06.0-single-skill/`；**关联问题**: 无
- **状态与去向**: 已交付（2026-12-12 立项 → 2026-12-13 交付：completed / validated，✅ 通过——122 断言全绿、dogfood 双 IDENTICAL、harness 目录消失/重现 live 实证、R-02 误判实测并修正）。ADR-038/039 落档。
- **风险与依赖**: 触发面收窄与 `@sddu-<stage>` 命令失效为已知代价（用户知情）；`.sddu/` 与 v6.1/v6.2 旧布局同名（安装器迁移判别重写）；e2e / install.sh / 内核复制契约（相对引用基线变化）为改动集中面；docs 契约 20 个文件名是否顺带去前缀待 discovery 阶段定。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-CLEANUP-001" -->
### FR-CLEANUP-001 — 仓库瘦身：删除历史遗留死文件
- **定位**: 2026-12-13 用户发起「删除项目中无用的文件」。摸底：死重三片 = `docs/`（18 件，末次 2026-09-27）、`examples/`（26 件，末次 2026-06-13）、`e2e/` 旧 jest 三件套（末次 2026-06-21，jest 体系名存实亡）；活资产 = `.sddu/` + `.sddu-workspace/`（458 件特性档案）+ `sddu-project-template/` + `scripts/install/` + `e2e/structure-regression.mjs`。**优先级**: P1；**版本归属**: v6.7.0；**详档锚点**: `.sddu-workspace/specs-tree-root/specs-tree-v6.07.0-repo-slim/`；**关联问题**: 无
- **状态与去向**: 已交付（2026-12-13 当日立项 → 交付：completed / validated，✅ 通过——V1~V9 全过、六件套收敛、/tmp 复制走查闭环）。删除范围经用户逐项对齐（四项整删）；结构护栏让渡 PR-024 显式在档。
- **风险与依赖**: 引用面交叉（README / e2e / install 对 docs/examples 的引用需 grep 核查后删除）；删除可回溯（git 历史）。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-024" -->
### PR-024 — 真 e2e：agent 驱动全流程版本验证
- **定位**: 2026-12-13 用户重申项目初期 e2e 愿景：端到端 = 新建项目 → 安装 SDDU 最新能力 → 用 Agent 打开 → Agent 自主使用 SDDU 完成一个需求 → 验证该版本功能；现状 structure-regression.mjs 实为结构 lint（已随 v6.7.0 仓库瘦身删除，护栏能力并入本提案）。雏形实证 = 2026-12-05 /tmp/sddu-test-lab 三 subagent dogfood（完整流程 / fast / roadmap 端口 + 体验报告）。与 PR-011（FR-QUALITY-004 框架级自验证）同域，规划期裁决合并或分工。**优先级**: TBD；**版本归属**: v7.1.0；**关联问题**: 无
- **风险与依赖**: agent 驱动验证的可重复性（subagent 编排 / 断言方式待设计）；结构护栏（122 断言形态）是否并入待裁决。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-025" -->
### PR-025 — 已转化为 FR-FEEDBACK-001（2026-12-13） · 基于证据的反馈与纠错
- **定位**: 贯穿七阶段区分事实、推断、假设和未知。新证据推翻判断时，定位最早需要修正的环节，说明影响范围，复用仍有效的成果，只重做受影响的工作与检查。
- **优先级**: P0 · **版本归属**: v6.8.0 · **关联问题**: P-048
- **状态与去向**: 转化记录，后续进展见 FR-FEEDBACK-001。
- **风险与依赖**: 区分阶段推进与纠错重试。保留原决策与修订历史，旧证据不能给已变更的结果背书。连续尝试没有新证据时，说明阻碍与继续所需条件。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-026" -->
### PR-026 — 已转化为 FR-OUTCOME-001（2026-12-13） · 从真实问题到实际效果的验证
- **定位**: Discovery 主动调查现状、约束与可能根因，用反例检验用户和 Agent 的初始归因。Spec 写清基线、期望结果、不可破坏的条件和可观察的成功判据。Validate 负责最终实测，逐项核对产物能否使用、规格是否满足、原问题是否解决、有无不可接受的副作用。
- **优先级**: P0 · **版本归属**: v6.8.0 · **关联问题**: P-048
- **状态与去向**: 转化记录，后续进展见 [FR-OUTCOME-001](specs-tree-root/specs-tree-v6.08.0-outcome-verification/state.md)。
- **风险与依赖**: 沿用 FR-FEEDBACK-001 的证据与纠错规则。关键验证失败或证据不足时不得宣称解决。效果需延后观察时，分开说明已交付的成果、尚未知的效果与复查办法。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-027" -->
### PR-027 — 已转化为 FR-ADAPT-001（2026-12-14） · 方案试验、任务调整与独立审查
- **定位**: Plan 比较复用现有成果、最小改动等方案，必要时用低成本试验验证关键假设。Tasks 结合依赖、风险、价值和成本安排顺序，优先消除可能推翻方案的不确定性。Build 每步观察结果，局部修正或反馈上游，按新事实重排任务。Review 独立检查正确性、完整性、一致性、复杂度和风险，主动寻找能推翻上游判断的反例。
- **优先级**: P1 · **版本归属**: v6.8.0 · **关联问题**: 无
- **状态与去向**: 已立项，后续见 [FR-ADAPT-001](specs-tree-root/specs-tree-v6.08.0-adaptive-execution/state.md)。
- **风险与依赖**: 依赖 FR-FEEDBACK-001 的纠错规则和 FR-OUTCOME-001 的成功判据。方案试验、执行自测和静态审查各有用途，最终效果由 Validate 实测。
<!-- /sddu:entry -->
<!-- sddu:entry id="PR-028" -->
### PR-028 — 已转化为 FR-DEPTH-001（2026-12-14） · 跨场景复用与流程深度自适应
- **定位**: 完整流程与 Fast 共用七项职责，按问题的复杂度、不确定性、影响范围和可逆性调整调查、交互、记录、呈现和验证深度。简单任务可合并表达，Fast 保持零流程文档。软件开发、调研分析和日常规划均可采用各自的产物与验证方式。
- **优先级**: P1 · **版本归属**: v6.8.0 · **关联问题**: 无
- **状态与去向**: 已立项，后续见 [FR-DEPTH-001](specs-tree-root/specs-tree-v6.08.0-workflow-depth/state.md)。
- **风险与依赖**: 结合 FR-FEEDBACK-001、FR-OUTCOME-001 和 FR-ADAPT-001 验证轻量路径。保留关键判断、授权边界和结果证据，避免强制非开发任务套用代码、编译和测试术语。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-FEEDBACK-001" -->
### FR-FEEDBACK-001 — 基于证据的反馈与纠错（原 PR-025）
- **定位**: 贯穿七阶段区分事实、推断、假设和未知。新证据推翻判断时，定位最早需要修正的环节，说明影响范围，复用仍有效的成果，只重做受影响的工作与检查。
- **优先级**: P0 · **版本归属**: v6.8.0 · **关联问题**: P-048
- **状态与去向**: 已完成（2026-12-13 由 PR-025 立项并交付）。**详档锚点**: [状态与记录](specs-tree-root/specs-tree-v6.08.0-evidence-feedback/state.md)。
- **风险与依赖**: 区分阶段推进与纠错重试。保留原决策与修订历史，旧证据不能给已变更的结果背书。连续尝试没有新证据时，说明阻碍与继续所需条件。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-OUTCOME-001" -->
### FR-OUTCOME-001 — 从真实问题到实际效果的验证（原 PR-026）
- **定位**: Discovery 主动调查现状、约束与可能根因，用反例检验用户和 Agent 的初始归因。Spec 写清基线、期望结果、不可破坏的条件和可观察的成功判据。Validate 负责最终实测，逐项核对产物能否使用、规格是否满足、原问题是否解决、有无不可接受的副作用。
- **优先级**: P0 · **版本归属**: v6.8.0 · **关联问题**: P-048
- **状态与去向**: 已完成（2026-12-13 由 PR-026 立项并交付）。**详档锚点**: [状态与记录](specs-tree-root/specs-tree-v6.08.0-outcome-verification/state.md)。
- **风险与依赖**: 沿用 FR-FEEDBACK-001 的证据与纠错规则。关键验证失败或证据不足时不得宣称解决。效果需延后观察时，分开说明已交付的成果、尚未知的效果与复查办法。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-ADAPT-001" -->
### FR-ADAPT-001 — 方案试验、任务调整与独立审查（原 PR-027）
- **定位**: Plan 比较复用现有成果、最小改动等方案，必要时用低成本试验验证关键假设。Tasks 结合依赖、风险、价值和成本安排顺序，优先消除可能推翻方案的不确定性。Build 每步观察结果，局部修正或反馈上游，按新事实重排任务。Review 独立检查正确性、完整性、一致性、复杂度和风险，主动寻找能推翻上游判断的反例。
- **优先级**: P1 · **版本归属**: v6.8.0 · **关联问题**: 无
- **状态与去向**: 见[状态与记录](specs-tree-root/specs-tree-v6.08.0-adaptive-execution/state.md)。
- **风险与依赖**: 依赖 FR-FEEDBACK-001 的纠错规则和 FR-OUTCOME-001 的成功判据。方案试验、执行自测和静态审查各有用途，最终效果由 Validate 实测。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-DEPTH-001" -->
### FR-DEPTH-001 — 跨场景复用与流程深度自适应（原 PR-028）
- **定位**: 完整流程与 Fast 共用七项职责，按问题的复杂度、不确定性、影响范围和可逆性调整调查、交互、记录、呈现和验证深度。简单任务可合并表达，Fast 保持零流程文档。软件开发、调研分析和日常规划均可采用各自的产物与验证方式。
- **优先级**: P1 · **版本归属**: v6.8.0 · **关联问题**: 无
- **状态与去向**: 见[状态与记录](specs-tree-root/specs-tree-v6.08.0-workflow-depth/state.md)。
- **风险与依赖**: 结合 FR-FEEDBACK-001、FR-OUTCOME-001 和 FR-ADAPT-001 验证轻量路径。保留关键判断、授权边界和结果证据，避免强制非开发任务套用代码、编译和测试术语。
<!-- /sddu:entry -->
<!-- sddu:entry id="FR-ROADMAP-003" -->
### FR-ROADMAP-003 — Roadmap 前置注册与规划顺序

- **定位**　由 Roadmap 统一建档或定位已有工作，内核负责调度、阶段推进与完成判定。单独规划不立项。
- **优先级**　P0 · **版本归属**　v6.9.0 · **关联问题**　无
- **状态与去向**　[状态与记录](specs-tree-root/specs-tree-v6.09.0-roadmap-entry/state.md)。
- **风险与依赖**　先核对身份与授权，复用现有档案。路线图损坏时保留原件，能独立进行的工作继续。
<!-- /sddu:entry -->

<!-- /sddu:zone -->

## 7. 问题详情

<!-- sddu:zone id="issue-detail" mode="preserve" -->
```mermaid
graph LR
    P[P-xxx] --> O[归属：版本/特性/项目级]
    P --> S[状态流转]
```

<!-- sddu:entry id="P-001" -->
### P-001 — 无活跃 Feature 空窗期过长
- **描述**: 当前仓库活跃（tracked / 进行中）Feature 数量长期偏低。
- **影响**: 高
- **归属**: 项目级
- **建议处置**: 立项 FR-ROADMAP-STRUCT-001 等候选 Feature，推进 discovery → spec
- **状态与流转**: 已转化（→ FR-ROADMAP-STRUCT-001，2026-09-24）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-002" -->
### P-002 — FR-AUTONOMY-001 自主边界定义模糊
- **描述**: 自主模式在「过度自主 ↔ 过度谨慎」之间缺少可判定边界。
- **影响**: 高（风险类：触发条件 = 重启自主模式时；概率 = 中高）
- **归属**: 项目级
- **建议处置**: 若重启，以四维边界模型（可逆性 / 影响半径 / 置信度 / 成本）为首要决策项
- **状态与流转**: 开放（随 FR-AUTONOMY-001 搁置）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-003" -->
### P-003 — 不可逆操作缺少统一 HARD-GATE 强制确认
- **描述**: 不可逆操作（删数据 / 破坏 API / git 历史改写）缺少统一强制确认，任何自主级别不得豁免。**影响**: 高；**归属**: 项目级；**状态**: 开放
- **建议处置**: 统一 HARD-GATE 强制确认，随 FR-AUTONOMY-001 重启时优先落地四维边界模型。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-004" -->
### P-004 — 框架级自验证流程缺失（Issue C 遗留）
- **描述**: Validate E2E 设计复杂度高，Issue C 已随 v3.0.5 模板重写解决，遗留框架级自验证。**影响**: 中；**归属**: 项目级；**状态**: 开放
- **建议处置**: 分两步 — 先最小可行 E2E runner，后完整框架（对应 FR-QUALITY-004）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-005" -->
### P-005 — 4 个预存测试失败
- **描述**: 存在 2 个 timeout + 1 个断言 + 1 个 OOM 预存失败测试。
- **影响**: 中
- **归属**: 项目级
- **建议处置**: 随质量闭环专项修复，标注为非本次引入
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-006" -->
### P-006 — 前沿 Feature 过早承诺
- **描述**: 前沿 / 远期 Feature（含 P2 项）在需求与启动条件未成熟时即进入路线图承诺范围。
- **影响**: 低（风险类：触发条件 = 远期项被当作近期承诺执行时；概率 = 低）
- **归属**: 项目级
- **建议处置**: 远期项保持「提议中 / TBD 时间窗」标注并季度回顾，条件未满足前不启动。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-007" -->
### P-007 — TUI 界面与 MCP 集成持续延期
- **描述**: TUI 界面与 MCP 集成自 v2.5.0 起持续延期，至今未纳入交付范围。
- **影响**: 低（风险类：触发条件 = 依赖 TUI / MCP 集成的使用场景落地时；概率 = 中）
- **归属**: 项目级
- **建议处置**: 随模板系统相关版本评估排期，或明确降级为不承诺项。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-008" -->
### P-008 — SDD→SDDU 迁移残留可能回归
- **描述**: 品牌迁移遗留的旧命名空间引用（路径 / 命令 / 文档）在新改动触及处存在回归风险。
- **影响**: 低（风险类：触发条件 = 模板 / 文档 / 脚本改动触及旧命名空间时；概率 = 低）
- **归属**: 项目级
- **建议处置**: 将迁移残留扫描纳入一致性检查项。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-009" -->
### P-009 — 竞品借鉴结论时效性未定期复核
- **描述**: 竞品借鉴所得结论缺少定期复核机制，时效性无保障。
- **影响**: 低（风险类：触发条件 = 竞品能力 / 生态发生变化时；概率 = 中）
- **归属**: 项目级
- **建议处置**: 纳入季度回顾复核范围。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-010" -->
### P-010 — 技术债台账约 45 项
- **描述**: 2026-06-13 深度扫描口径 48 项，现约 45 项（Bug/质量 10 · 增强 17 · 技术债 9 · 文档配置 7 · 搁置关注 4）。
- **影响**: 中
- **归属**: 项目级
- **建议处置**: 额度随交付递减，季度回顾复核
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-011" -->
### P-011 — 模板校验工具命令缺失
- **描述**: 三项标注为「未来」的模板校验工具命令（FR-014 / FR-015 / FR-016）尚未实现。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 随模板体系后续版本排期，或明确移出承诺范围。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-012" -->
### P-012 — 旧 schema 文件待清理
- **描述**: 旧版 schema 文件 schema-v1.2.5.ts 与 schema-v2.0.0.ts 仍留在代码库中。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 确认无引用后删除。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-013" -->
### P-013 — @deprecated FeatureStateEnum 类型别名待移除
- **描述**: 已标注 `@deprecated` 的 FeatureStateEnum 类型别名尚未移除。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 清理调用点后移除该别名。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-014" -->
### P-014 — 仪表盘逻辑未迁入 src/state/
- **描述**: 仪表盘分类 / 排序 / 过滤逻辑仍分散，缺少单元测试覆盖。
- **影响**: 中
- **归属**: 项目级
- **建议处置**: 迁入 src/state/dashboard-renderer.ts 以支持单测
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-015" -->
### P-015 — consistency-checker 集成测试缺失
- **描述**: 当前仅 28 用例单元测试，未含真实 `.sddu/` 目录结构。
- **影响**: 中
- **归属**: 项目级
- **建议处置**: 补充含真实目录结构的集成测试
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-016" -->
### P-016 — root state.json 命名空间陈旧
- **描述**: root state.json 的 `features.completed` 仍记录 T-001~T-018 迁移任务命名空间，与当前 Feature 命名口径不一致。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 同步为当前 Feature 命名口径，或就地标注为历史归档。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-017" -->
### P-017 — COMPLETION_CERTIFICATE.json 旧路径引用
- **描述**: COMPLETION_CERTIFICATE.json 第 47 行仍引用旧 `.sdd/` 路径。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 更正为 `.sddu/` 路径。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-018" -->
### P-018 — .sddu/docs/ 冗余 Wave1 迁移文件待归档
- **描述**: `.sddu/docs/` 下仍有 17+ 个 Wave1 迁移产物文件，属冗余内容。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 归档或移出 docs 目录。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-019" -->
### P-019 — docs 导航 v3.0.0 内容待校验
- **描述**: docs 导航是否已包含 v3.0.0 相关内容（DOC4 / DOC5 / DOC6）尚未校验。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 校验 docs 导航与 v3.0.0 内容的一致性。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-020" -->
### P-020 — agent-output-templating 的 stale spec.json 待同步
- **描述**: specs-tree-agent-output-templating 的 spec.json 内容陈旧，未与当前状态同步。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 同步该 spec.json 至当前状态。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-021" -->
### P-021 — ETD-001 迁出后独立仓库未创建
- **描述**: specs-tree-solo-team-flow 已终止并迁出，targetRepo 仍为「待创建」。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 创建 ETD 独立仓库
- **状态与流转**: 开放（SUS1）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-022" -->
### P-022 — 外部参考依据需季度复核
- **描述**: 竞品借鉴来源为 docs/research/superpowers-competitor-analysis.md、docs/research/grillme-competitor-analysis.md，计数 7 Feature + 2 内联改进，结论时效性需季度复核。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 季度回顾时同步核对结论是否仍适用。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-023" -->
### P-023 — 关键路径 state.json + ADR 主集合
- **描述**: .sddu/workspace/specs-tree-root/state.json 全局状态 v1.4.1；ADR 主集合 ADR-001~ADR-017（TREE.md 记 17 篇），Feature 目录下另有 ADR-018/019/020。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 特性索引实时投影依赖 state.json；架构决策以 ADR 为准并保持同步。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-024" -->
### P-024 — discover.cjs 与 sync.cjs 需保持解耦
- **描述**: discover.cjs 与 sync.cjs 目前为彼此独立的实现，两者解耦关系需持续保持。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 合并 / 重构任一脚本时须保留两者解耦。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-025" -->
### P-025 — FR-AUTONOMY-001 与 FR-DISCOVERY-002 scope 关系待拍板
- **描述**: 两项同改 discovery 模板提问行为，归属关系未决。
- **影响**: 中
- **归属**: 项目级
- **建议处置**: 拍板 Option A（并入 AUTONOMY-001）或 Option B（保留独立、明确边界）
- **状态与流转**: 已转化（随 AUTONOMY-001 搁置一并作废；如重启另立需求）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-026" -->
### P-026 — 剩余辅助 Agent 输出模板补全范围待定
- **描述**: agent-output-templating 仅覆盖 6 主流程 Agent，docs / roadmap / help 等辅助 Agent 缺模板。
- **影响**: 低
- **归属**: 项目级
- **建议处置**: 决定是否按统一模板化判定标准补全（S9）
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-027" -->
### P-027 — 下一启动 Feature 候选已拍板
- **描述**: 原候选为 FR-KB-001 / FR-BUG-001 / FR-RATIONAL-001；2026-09-27 按树形三段式模型重排，确定 v5「多平台适配」大版本下的**首个特性版本 v5.0.0 即「DSH 适配」**（PR-013）；同日经 discovery 立项为 **FR-DSH-ADAPT-001**（specs-tree-dsh-adaptation），并已全流程交付至 validated。
- **影响**: 中
- **归属**: v5.0.0
- **建议处置**: 已完成（FR-DSH-ADAPT-001 validated）；V5 升级跟随待 dsh 版本升级触发。
- **状态与流转**: 已转化（→ PR-013，2026-09-27；随后 → FR-DSH-ADAPT-001，2026-09-27 立项并全流程交付；归属经 v4.1.0 → v5.0.0 多轮记法收敛为 v5.0.0）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-028" -->
### P-028 — src/skills/ 未纳入版本控制
- **描述**: FR-SKILL-001 验证发现 3 个框架级 Skill 文件仅在磁盘、未入库（untracked）。**影响**: 中；**归属**: 项目级；**状态**: 开放
- **建议处置**: `git add src/skills/ && git commit` 提交。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-029" -->
### P-029 — auto-updater phase 推断顺序错误
- **描述**: `inferCurrentPhaseFromFiles()` 中 `reviewed` 先于 `builded` 检查，导致 phase 推断偏差。**影响**: 中；**归属**: 项目级；**状态**: 开放
- **建议处置**: 调整检查顺序（原 FR-QUALITY-005）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-030" -->
### P-030 — coordinator bash 工具兼容性待复核
- **描述**: Issue D 已修复（coordinator 与 sddu-roadmap.md.hbs 均 `bash: deny`），待复核确认。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 复核后关闭（原 FR-QUALITY-006）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-031" -->
### P-031 — 工作流状态 phaseHistory 去重
- **描述**: specs-tree-sdd-workflow-state-optimization 的 phaseHistory 存在重复记录。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 去重（原 T-2，XS ~10min）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-032" -->
### P-032 — status-enhancement stale spec.json
- **描述**: specs-tree-sddu-status-enhancement 的 spec.json 仍为 `phase: planned, status: tracked`，未同步为 validated/completed。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 同步为 validated/completed（原 TD-5）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-033" -->
### P-033 — plan.md 示例路径引用错误
- **描述**: specs-tree-agent-output-templating plan.md 的示例路径引用有误（审查报告改进项 #2，非阻塞）。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 修正示例路径（原 TD-9）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-034" -->
### P-034 — @sddu 状态需实机执行比对
- **描述**: 尚未在实际 opencode 环境执行 `@sddu 状态`，无法确认 AI Agent 行为与模板描述一致。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 实机执行 `@sddu 状态` 并比对（原 TD-8）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-035" -->
### P-035 — validate 相关文件命名待统一
- **描述**: validate.md / validation.md / validation-report.md 等命名不一致（v2.7.0 遗留）。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 统一文件命名（原 S-7）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-036" -->
### P-036 — 无 review/validation 文件确认
- **描述**: specs-tree-sdd-workflow-state-optimization 缺少 review/validation 文件（pre-SDDU 时代特征，功能已完成）。**影响**: 低；**归属**: 项目级；**状态**: 开放
- **建议处置**: 确认无需补交（原 SUS-3）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-037" -->
### P-037 — SKILL.md 正文 §6 兜底路径与 dsh 落位口径分裂
- **描述**: sddu-roadmap SKILL.md 正文 §6「输出模板」仍写插件内置兜底路径 `.opencode/plugins/sddu/templates/output/...`，与 header ④ 声明的 dsh 侧实际落位 `<skill>/templates/output/` 不一致；header ④ 已声明差异但正文未同步，按 §6 字面路径查找模板会落空。
- **影响**: 中
- **归属**: v5.2.1
- **建议处置**: 在 dsh 侧把 §6 兜底路径同步为 `<skill>/templates/output/`，或使正文 §6 平台中立（单一来源下由 header 承载平台落位差异）。
- **状态与流转**: 已转化（→ FR-DSH-TEMPLATE-FIX-001，2026-09-28）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-038" -->
### P-038 — preserve 区投影图逐字保留致增量漂移
- **描述**: issue-list pie（问题类型分布）与 revision-log timeline（修订时间线）为下方表格的实时投影，却位于 `mode="preserve"` 区并按「逐字保留」合并；增量更新追加新行后图表计数 / 时间线冻结不动，与表格实际内容逐渐脱节。
- **影响**: 中
- **归属**: v5.2.1
- **建议处置**: 将投影图改为随区重建，或明确其为「快照」并标注生成时点；同步修正 §5.7 自检「preserve 区图逐字保留」表述。
- **状态与流转**: 已转化（→ FR-DSH-TEMPLATE-FIX-001，2026-09-28）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-039" -->
### P-039 — issue-list pie 类型口径不一致
- **描述**: issue-list pie 将「风险/依赖」合并为一类（5 扇区），与 §5.5 类型枚举 6 值（问题/技术债/文档债/风险/依赖/决策）不一致，风险与依赖在图中无法区分。
- **影响**: 低
- **归属**: v5.2.1
- **建议处置**: 拆分「风险」「依赖」为两扇区，使图表扇区与枚举一一对应。
- **状态与流转**: 已转化（→ FR-DSH-TEMPLATE-FIX-001，2026-09-28）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-040" -->
### P-040 — feature-list 未覆盖 merged（迁出）状态
- **描述**: feature-list 状态列仅列 4 值（tracked 各 phase / completed / suspended / terminated）、pie 仅 3 类（进行中/已完成/搁置终止），未覆盖状态机 5 值中的 `merged`（迁出）；迁出特性在特性清单中不可见或被错误归并。
- **影响**: 中
- **归属**: v5.2.1
- **建议处置**: 在 feature-list 状态列与 pie 中补 `merged`（迁出）的表示与归类。
- **状态与流转**: 已转化（→ FR-DSH-TEMPLATE-FIX-001，2026-09-28）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-041" -->
### P-041 — 平台适配层未抽象（平台事实泄漏进共享 core）
- **描述**: v4.0.0「平台适配器隔离」未隔离干净：平台特定事实（§6 兜底路径、header ④ 覆盖、gate/state-sync 注入片段、`scripts/install/{opencode,dsh}`、seam 降级声明）散落在共享源；每新增一个平台需逐处打补丁（P-037 即一例，其「平台中立措辞」修复只是症状级补丁），而非注册一个 adapter。
- **影响**: 高
- **归属**: v12.0.0
- **建议处置**: 由 PR-007（v12.0.0）升级为「平台适配层抽象」——把平台事实收敛到统一 adapter 契约（路径 / seam / 命令注册 / 门禁 / 安装 / 模板落位），新增平台 = 注册 adapter、不动 core。
- **状态与流转**: 开放
<!-- /sddu:entry -->
<!-- sddu:entry id="P-042" -->
### P-042 — 载体复杂度膨胀，方法论本质被稀释
- **描述**: 11 个 Agent、45 个模板、Skill 体系、双平台适配等载体工程持续加码（ROADMAP 修订 25 版、技术债台账约 45 项、.sddu/docs 30 个文档均为症状）；方法论本质（7 阶段 + 不跳步 / 不越界 / 文档即状态）在交付物与路线图中被载体细节淹没，新增能力默认加载体而非先问本质。
- **影响**: 高
- **归属**: v6.0.0
- **建议处置**: 由 PR-017（v6.0.0）承载——蒸馏方法论内核并把载体降位为附属品；v7~v11 既有提案在 v6.0.0 立项 discovery 时按「本质 vs 附属品」标准逐项重估。
- **状态与流转**: 开放（2026-11-22 登记）→ 关闭（2026-11-25 已由 FR-ESSENCE-001 承载交付）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-043" -->
### P-043 — 安装范式目录语义错位
- **描述**: 现行安装布局把三种变更纪律不同的东西混在两层嵌套里：`.sddu-config`（用户配置，只读）寄居 `workspace/`（产物区），「workspace = 纯产物」不成立；本体路径 `.sddu/.sddu/` 双段名重复反直觉。
- **影响**: 中（语义边界靠文档而非结构表达；路径冗长；不影响功能正确性）
- **归属**: v6.1.0
- **建议处置**: 由 PR-018（FR-LAYOUT-001）承载——顶层三分平级 `.sddu/` / `.sddu-config/` / `workspace/`，变更纪律由目录结构显式表达。
- **状态与流转**: 开放（2026-12-05 登记）→ 关闭（2026-12-05 已由 FR-LAYOUT-001 承载交付）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-044" -->
### P-044 — fast 方法论缺位
- **描述**: sddu-fast 现行组织围绕任务类型边界表（bug 修复 / 配置调整 / ≤4 文件重构…）与升级阈值，主干不是 SDDU 思维链——fast 知道 SDDU 的目录长什么样（领域知识读取规则），但不按 SDDU 的思路做事（无「先理解问题本质 / 先定验收标准 / 实测自验证」的强制推理结构）。另含 state.json / TREE.md / .opencode 等 v6.0.0 退役物残留引用。
- **影响**: 中（fast 作为体系入口之一，方法论一致性缺口；残留引用误导执行）
- **归属**: v6.2.0
- **建议处置**: 由 PR-020（FR-FAST-002）承载——七阶段思维链全量内化为主干、边界表降为护栏、门禁外显；顺带清残留。
- **状态与流转**: 开放（2026-12-05 登记）→ 关闭（2026-12-05 已由 FR-FAST-002 承载交付）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-045" -->
### P-045 — 能力载体错位：模块而非 skill
- **描述**: SDDU 的能力单元以 `.sddu/modules/sddu-<stage>/sddu-<stage>.md` + `.sddu/sddu.md` 的形式存在，只能由内核路由表按项目内固定路径寻址：宿主 skill 机制无法发现（catalog 中仅 18 行索引 `sddu`），用户也无法把整套能力复制到自己目录复用（内部引用绑定 `.sddu/` 项目路径，能力层与 `.sddu-config` / `workspace` 未解耦）。
- **影响**: 中（能力被锁死在安装位置；与「载体可替换、可复制」方向相悖；用户级复用只能整仓复制）
- **归属**: v6.3.0
- **建议处置**: 由 PR-023（拟 FR-SKILL-002）承载——模块 → 平级 skill、内核 → skill、新增 `sddu-config`、全相对引用 + 项目根解析、`.sddu/` 退役。
- **状态与流转**: 开放（2026-12-05 登记）→ 关闭（2026-12-05 已由 FR-SKILL-002 承载交付）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-046" -->
### P-046 — v5 用语与旧插件文档残留
- **描述**: v6.0.0 载体瘦身与 v6.3.0 skill 化后仍存三处旧语料：① 阶段 skill 中 `Agent` 名词约 60 行（多为章节提示语与历史修订行）与通用 `npm test` / `npx tsc` 示例；② 仓库级 `dev-guide` skill 仍描述已退役的 `src/` / `dist/` / `.opencode/` 旧插件形态；③ `e2e/scripts/*/README.md` 与 `docs/` 历史文档仍含 `.sddu/` 旧路径；另 ROADMAP §6 特性卡片自 FR-ESSENCE-001 起断档（6 个特性无卡片）。
- **影响**: 低（不影响 v6.3.0 能力层 / 安装 / 复制契约；但会误导新读者与开发流程检索）
- **归属**: v6.3.1（候选）
- **建议处置**: 一次性批量清理：`Agent` → `skill`（保留历史修订行原文）、删通用示例平台绑定、dev-guide 按 skill 化后布局重写、e2e README / docs 历史路径归档、ROADMAP §6 补 6 张特性卡片。
- **状态与流转**: 开放（2026-12-05 登记）
<!-- /sddu:entry -->
<!-- sddu:entry id="P-047" -->
### P-047 — 种子 ROADMAP 无 zone 标记（首启登记决策墙）
- **描述**: `sddu-project-template/.sddu-workspace/ROADMAP.md` 种子仅 3 行文本、无任何 `sddu:zone` 标记；用户首次立项登记时 sddu-roadmap §5.4 Step A3 判定「非模板结构」，正确地拒绝写入并抛出「按新模板重构 / 保留现状 / 仅增量补充」三选项——协议行为自洽，但新用户首步即遇决策墙（与 EC-001 lazy 哲学相悖）。
- **影响**: 新用户首次体验；roadmap 软联动首轮即中断（立项照常但「未入册」）。
- **归属**: 待规划版本（候选 v6.8.0+，可与 §5.0 登记端口写入集矩阵一并处理）。
- **建议处置**: 模板种子改为带合法 zone 标记的空骨架（8 H2 + 9 zone 全配对、内容占位），使首次登记即走 A2 增量更新路径。
- **状态与流转**: 开放（2026-12-13 登记；实证链 = dogfood 体验报告 → README 三场景实测 agent B 独立复现）。
<!-- /sddu:entry -->
<!-- sddu:entry id="P-048" -->
### P-048 — 验证结论与阶段完成条件缺少一致的判定规则
- **描述**: Validate 允许“不通过”结论，完成协议以报告落盘推进到 validated，内核随后将 tracked 转为 completed。现有规则未明确关键验证失败、证据不足和修正后复验时的推进条件。
- **影响**: 高。Agent 可能把一次验证执行结束当作问题已解决。
- **归属**: v6.8.0
- **建议处置**: 由 FR-FEEDBACK-001、FR-OUTCOME-001 统一失败反馈、复验和完成条件，区分交付结果与尚待观察的效果。
- **状态与流转**: 2026-12-13 登记为开放。两项 P0 均实测通过，按用户确认于当日关闭。见[纠错与复验](specs-tree-root/specs-tree-v6.08.0-evidence-feedback/validate-report.md)及[效果验证](specs-tree-root/specs-tree-v6.08.0-outcome-verification/validate-report.md)。关键项未达标或未经核实时不结项，修复后只复核受影响的部分。
<!-- /sddu:entry -->

<!-- /sddu:zone -->

## 8. 修订记录

<!-- sddu:zone id="revision-log" mode="preserve" -->
```mermaid
timeline
    title 修订时间线
    v20.0.0 : 按 v3.1.4 完整重写
    v24.0.0 : 树形三段式版本树重排
    v25.0.0 : 新增 v6 简化与本质化大版本
    v26.19.0 : 规划 v6.8.0 通用问题解决流程
```

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v9.0.0 | 重大更新：反映 FR-FRAMEWORK-ARCH-001（v4.0.0）已完成交付 | 2026-06-21 | SDDU Roadmap Agent |
| v17.0.0 | 新增 FR-AGENT-SCOPE-001；FR-QUALITY-003 标记 superseded | 2026-07-25 | SDDU Roadmap Agent |
| v18.0.0 | 纳入 Grillme 竞品调研：新增 FR-CONTEXT-001 与 FR-DISCOVERY-002 | 2026-08-05 | SDDU Roadmap Agent |
| v19.0.0 | 新增 FR-AUTONOMY-001（P0 战略升格）；回补三项状态 | 2026-08-15 | SDDU Roadmap Agent |
| v19.0.1 | FR-AUTONOMY-001 长期搁置 | 2026-09-13 | SDDU Roadmap Agent |
| v20.0.0 | 按输出模板 v3.1.4 完整重写（旧 1382 行 → 8 章） | 2026-09-24 | SDDU Roadmap Agent |
| v21.0.0 | 按输出模板 v3.2.0 迁移为概览/详情分层 8 章（/tmp 沙箱演练） | 2026-09-24 | SDDU Roadmap Agent |
| v22.0.0 | 按 v3.2.1 模板完整重排：概览/详情分层、章首 Mermaid、问题登记制 P-xxx、提案 PR-xxx、表格 preserve 区行自然键合并（R1） | 2026-09-24 | SDDU Roadmap Agent |
| v22.0.1 | 内容补遗：恢复重排遗漏项（特性/提案卡片全覆盖、15+ 问题登记、3 风险依赖、事实恢复、旧 ID 溯源标注） | 2026-09-24 | SDDU Roadmap Agent |
| v23.0.0 | 版本重排：未实施提案统一后移（PR-001~PR-012 → v4.2.0~v4.5.0）；最近版本定为 v4.1.0「多平台适配」并新增首发特性 PR-013「适配 dsh」；v3.x 收束为已交付；P-027 转已转化 | 2026-09-27 | SDDU Roadmap Agent |
| v23.0.1 | 补齐 §7 问题详情：新增 P-006 / P-007 / P-008 / P-009 / P-011 / P-012 / P-013 / P-016 / P-017 / P-018 / P-019 / P-020 / P-024 共 13 条 entry，§4 与 §7 达成 1:1（36:36） | 2026-09-27 | SDDU Roadmap Agent |
| v23.0.2 | §2 版本清单改按「版本号」升序排列（替换原「按时间窗升序」，消除版本号穿插展示）；登记版本号编排固定三段式规则（x.x.x：大版本 / 特性版本 / 缺陷版本）；未实施版本 v4.1.0 ~ v4.5.0 经审视维持原编号；§5 详情层维持既有交付时序排列 | 2026-09-27 | SDDU Roadmap Agent |
| v23.1.0 | 按版本号编排规则升段重编号：v4.1.0~v4.5.0 → v5.0.0~v5.4.0（v5.0.0 取第一段「重大特性 / 一组特性」），全篇级联同步（§1 / §2 / §3 / §5 entry 键 / §6 卡片 / §4·§7 P-027）；§5 版本详情改为版本号升序排列 | 2026-09-27 | SDDU Roadmap Agent |
| v23.2.0 | §2 版本清单新增「大版本（聚合主题）」列（表结构 6 列 → 7 列，16 行逐行填充），为 v1.x~v5.x 各大版本段归纳聚合主题；同步更新 §2 表结构说明；其余章节未改动 | 2026-09-27 | SDDU Roadmap Agent |
| v23.2.1 | 格式纠正（v23.2.0 偏差修复）：§2 表结构 7 列 → 8 列，复合列「大版本（聚合主题）」拆为「大版本」与「大版本主题」两独立列，并按用户指定列序前置为 `大版本 \| 大版本主题 \| 版本 \| 版本主题`，原「主题」列更名「版本主题」；表结构说明同步 | 2026-09-27 | SDDU Roadmap Agent |
| v24.0.0 | 按树形三段式模型（大版本 ⊃ 特性版本 ⊃ 缺陷版本）重排版本树：v5.x.x = 多平台适配（v5.1.x = DSH 适配 / v5.2.x = 通用多平台适配），后移主题重组为 v6.x.x ~ v9.x.x 四个大版本下的 10 个特性版本；§2 表（23 行）/ §3 版本归属 / §5 entry 键（12 个）/ §6 卡片 / §1 叙述 / §4·§7 P-027 全篇级联；规则段改写为树形模型 | 2026-09-27 | SDDU Roadmap Agent |
| v24.1.0 | 统一三段式计数规则并全篇重编号：§2 规则段改写为「`x` 从 0 起 / `y` 从 0 起 / `z` 从 1 起」三条并补 v3.0.0→v3.0.1 自洽佐证；未实施特性版本按 `y` 从 0 起重排（v5.0.x ~ v9.3.x，12 项映射，原 y 整体减 1）；§2 表（23 行）/ §3 版本归属（13 格）/ §5 entry 键（12 个）/ §6 卡片（13 张）/ §1 叙述 / §4·§7 P-027 级联；历史版本 v1.1.1~v4.0.0 零改动 | 2026-09-27 | SDDU Roadmap Agent |
| v24.1.1 | §2 记法优化（呈现缺陷修正）：大版本列由 `vX.x.x` 段记法改为 `vx`（如 v1 / v5）；版本列由特性版本记法（v5.0.x）改为**三段全具体号**（v5.0.0 等 12 项，规划即锁定具体发布号）；§2 规则段记法条 / 表结构段 / 排序依据段 / timeline 与 §1 / §3 / §5（12 个 entry 键）/ §6（13 张卡片 + 大版本容器表述）/ §4·§7 P-027 全篇级联；历史版本零改动 | 2026-09-27 | SDDU Roadmap Agent |
| v24.2.0 | 锚点回填（有新增特性）：PR-013「DSH 适配」立项转化为 **FR-DSH-ADAPT-001**（.sddu/workspace/specs-tree-root/specs-tree-dsh-adaptation，tracked / discovered）；§3 提案行转特性行（26 特性 / 12 提案）、§5 v5.0.0 entry 关联特性与里程碑回填、§6 新增 FR-DSH-ADAPT-001 卡片（PR-013 卡转溯源）、§7 P-027 流转追加、§1 与 meta 全局统计同步；版本树结构 / 编号 / 规则未变 | 2026-09-27 | SDDU Roadmap Agent |
| v24.3.0 | v5 版本交付状态回填：v5.0.0「DSH 适配」（FR-DSH-ADAPT-001）与 v5.1.0「dsh 安装流程优化」（FR-DSH-INSTALL-001，本次新增）均 completed / validated；v5.1.0 原「通用多平台适配」顺延为 v5.2.0（PR-007 版本归属同步）；§2 版本清单（+1 行）/ §3 特性清单（FR-DSH-INSTALL-001 新增 + 状态回填）/ §5 entry（v5.1.0 改安装优化 + 新增 v5.2.0）/ §6 卡片（FR-DSH-ADAPT-001 更新 + FR-DSH-INSTALL-001 新增）/ §1 与 meta 统计同步 | 2026-09-27 | SDDU Roadmap Agent |
| v24.4.0 | 规划 v5.2.0「dsh 模板引擎（输出格式强约束）」：新增提案 PR-014（P0，用户拍板为下一特性版本）；原 v5.2.0「通用多平台适配」顺延为 v5.3.0（PR-007 版本归属同步）；§2 版本清单（+1 行）/ §3 特性清单（PR-014 新增 + PR-007 顺延）/ §5 entry（v5.2.0 改模板引擎 + 新增 v5.3.0）/ §6 卡片（PR-014 新增 + PR-007 版本归属）/ §1 与 meta 统计同步 | 2026-09-27 | SDDU Roadmap Agent |
| v24.5.0 | v5.2.0「dsh 模板引擎」交付回填（有新增特性）：PR-014 立项转化为 **FR-DSH-TEMPLATE-001**（.sddu/workspace/specs-tree-root/specs-tree-dsh-template-engine，completed / validated）；§3 提案行转特性行（28 特性 / 12 提案）、§5 v5.2.0 entry 里程碑回填、§6 新增 FR-DSH-TEMPLATE-001 卡片（PR-014 卡转溯源）、§1 与 meta 统计同步；版本树结构 / 编号 / 规则未变 | 2026-09-27 | SDDU Roadmap Agent |
| v24.6.0 | 规划缺陷版本 v5.2.1「dsh 模板引擎缺陷修复」：登记 4 条模板口径缺陷 P-037~P-040（文档债，归属 v5.2.1）—— P-037 §6 兜底路径口径分裂 / P-038 preserve 区投影图漂移 / P-039 issue-list pie 风险·依赖合并 / P-040 feature-list 缺 merged；§2 版本清单 +v5.2.1 行（提议中，特性数 0 / 开放问题数 4）、§5 新增 v5.2.1 entry、§4·§7 新增 4 条（§4 pie 文档债 8→12）、§1·meta 统计同步 | 2026-09-27 | SDDU Roadmap Agent |
| v24.7.0 | v5.2.1 缺陷版本立项（有新增特性）：P-037~P-040 转化立项为 **FR-DSH-TEMPLATE-FIX-001**（.sddu/workspace/specs-tree-root/specs-tree-dsh-template-engine-fix，registered / tracked）；§2 v5.2.1 行状态 提议中→进行中、特性数 0→1；§3 新增特性行（29 特性 / 12 提案）、§5 v5.2.1 entry 关联特性与里程碑回填、§6 新增 FR-DSH-TEMPLATE-FIX-001 卡片、§1 与 meta 统计同步 | 2026-09-28 | SDDU Roadmap Agent |
| v24.8.0 | v5.2.1「dsh 模板引擎缺陷修复」交付回填：FR-DSH-TEMPLATE-FIX-001 全流程 validated（completed）；§2 v5.2.1 行状态 进行中→已交付、时间窗回填、开放问题数 4→0；§3 特性行 tracked→completed；§4·§7 P-037~P-040 开放→已转化（→FR-DSH-TEMPLATE-FIX-001）；§5 里程碑回填；§6 卡片状态回填；§1 与 meta 统计同步（27 completed） | 2026-09-28 | SDDU Roadmap Agent |
| v24.9.0 | 规划 v10「生态开放与推广」大版本（有新增提案）：PR-015「custom-sddu（agent/skill-hook 用户自定义钩子）」（v10.0.0，P1）、PR-016「sddu 推广（发布到 skill 市场）」（v10.1.0，P2）；§2 版本清单 +2 行（v10.0.0/v10.1.0，提议中）+ timeline +v10、§3 特性清单 +2 提案行（14 提案）+ pie 已完成 26→27、§5 新增 2 entry、§6 新增 2 卡片、§1·meta 统计同步（29 特性 / 14 提案） | 2026-09-28 | SDDU Roadmap Agent |
| v24.10.0 | 登记架构技术债 P-041（平台特定事实泄漏进共享 core：路径/seam/命令注册/门禁/安装/模板落位散落，新增平台需逐处打补丁）；PR-007 定位升级为「平台适配层抽象（adapter 契约收敛）」——§2 v5.3.0 版本主题改名（开放问题数 1→2）/ §3 提案行改名 / §5 v5.3.0 目标与关联问题同步 / §6 PR-007 卡片定位升级 / §4 pie 技术债 12→13 / §1·meta 统计同步（问题台账 40→41） | 2026-09-28 | SDDU Roadmap Agent |
| v25.0.0 | 新增大版本 v6「简化与本质化」并登记提案 PR-017（P0，FR-ESSENCE-001，方法论内核蒸馏 + 载体瘦身，用户拍板「回归方法论本质」）与问题 P-042（载体复杂度膨胀、方法论本质被稀释，高）；未实施版本整体后移一位重编号——原 v6~v10 五个大版本顺延为 v7~v11（12 个特性版本级联：Build Wave v7.0.0 / 自验证 v7.1.0 / 全局配置 v8.0.0 / CONTEXT v8.1.0 / sddu-bug v9.0.0 / sddu-worktree v9.1.0 / 理性化 v10.0.0 / Discovery 效率 v10.1.0 / 自动触发 v10.2.0 / 自主重启 v10.3.0 / custom-sddu v11.0.0 / 推广 v11.1.0，缺陷版本锚点 v6.0.1→v7.0.1）；§1 愿景补「本质优先」定位、§2 timeline +v6 行 + 表 +1 行重编号、§3 +PR-017 行重编号、§4·§7 +P-042（pie +问题 1）、§5 +v6.0.0 entry 并重编号 12 个 entry、§6 +PR-017 卡片并重编号 13 张、§8 +本行；已发布/已交付历史版本号零改动 | 2026-11-22 | SDDU Roadmap Agent |
| v25.1.0 | v5.3.0「平台适配层抽象」（PR-007）移出 v5，单独立为 v12「多平台适配（二期）」大版本（v12.0.0）——v5 一期收束（v5.0.0~v5.2.1 已交付），v6.0.0「简化与本质化」成为号位最前的未实施版本；§1 愿景同步（含 v10 推广表述更正为 v11）、§2 timeline v5 行改已收束 +v12 行、表移除 v5.3.0 行并追加 v12.0.0 行、§3 PR-007 行移至提案块末位（v12.0.0）并修正提案区间（修复 v25.0.0 遗留的 v9 对重复 / v7 对缺失）、§4·§7 P-041 归属 v5.3.0→v12.0.0、§5 移除 v5.3.0 entry + 新增 v12.0.0 entry + v6.0.0 重估范围扩至 v7~v12、§6 PR-007 卡片改挂 v12.0.0 + 3 处硬渲染依赖指向更正（v5.2.0 entry / FR-DSH-TEMPLATE-001 / FR-DSH-TEMPLATE-FIX-001 / v11.0.0 entry / PR-015）、§8 +本行 | 2026-11-22 | SDDU Roadmap Agent |
| v26.0.0 | FR-ESSENCE-001 交付回填（validate R1，⚠️ 有条件通过）：§2 timeline v6.0.0 行改已交付（2026-11-25）、§3 PR-017 行转化 FR-ESSENCE-001 行（completed / validated，2 项非阻塞载体偏差留 v6.0.1/v7.0.0）并同步提案区间移出 v6.0.0、§4·§7 P-042 关闭（已由 FR-ESSENCE-001 承载交付）、§5 v6.0.0 entry 关联特性改已交付锚点、§6 PR-017 卡片标注已转化 + 详档锚点、§1·meta 统计同步（30 特性 28 completed / 14 提案 / PR-017 已转化）；另修排序说明中 state.json→state.md 术语残留（ADR-008） | 2026-11-25 | SDDU Roadmap Agent |
| v26.1.0 | 新增提案 PR-018「安装范式平级三分」（FR-LAYOUT-001，P1，2026-12-05 用户拍板：A 全额平级 / B 折中 / C 最小三案选 A，编 v6.1.0 特性版本属 v6 大版本）与问题 P-043（目录语义错位：.sddu-config 寄居产物区 + .sddu/.sddu 双段名，中）；§2 timeline +v6.1.0 行、§3 提案块 +PR-018 行（v6.1.0 组首）、§4·§7 +P-043（问题 pie 1→2）+ P-042 详情状态补关闭、§5 +v6.1.0 entry、§6 +PR-018 卡片、§8 +本行；§1·meta 统计同步（15 提案 / 台账 43）；附带修复 v26.0.0 遗漏的 feature pie 已完成 27→28 | 2026-12-05 | SDDU Roadmap Agent |
| v26.2.0 | 新增提案 PR-019「钩子注释性引导」（FR-HOOKDOC-001，P2，2026-12-05 用户想法 2：钩子文件参考 Linux 配置文件设计加注释头、正文零生效内容，精化 ADR-011）；v6.1.0 载体扩容——§2 timeline v6.1.0 行主题 + 钩子注释性引导（特性数 1→2）、§3 提案块 +PR-019 行（v6.1.0 组）、§5 v6.1.0 entry 目标扩 ② 并关联特性 +PR-019、风险 +⑤（ADR-011 精化 + e2e 全空断言改写）、§6 +PR-019 卡片、§8 +本行；§1·meta 统计同步（16 提案） | 2026-12-05 | SDDU Roadmap Agent |
| v26.3.0 | FR-LAYOUT-001 交付回填（validate R1，✅ 通过：14 ✅ / 0 阻塞）：§2 timeline v6.1.0 行改已交付（2026-12-25→2026-12-05，特性数 2→1 并档）、§3 PR-018/019 行移除、特性块 +FR-LAYOUT-001 行（原 PR-018/019 合并交付，含 FR-HOOKDOC-001）并同步提案区间移出 v6.1.0、§4·§7 P-043 关闭（详情状态同步）、§5 v6.1.0 entry 关联特性/里程碑交付回填、§6 PR-018/019 卡片标注已转化 + 详档锚点、feature pie 已完成 28→29、§8 +本行；§1·meta 统计同步（31 特性 29 completed / 14 提案） | 2026-12-05 | SDDU Roadmap Agent |
| v26.4.0 | 新增提案 PR-020「fast 工作流重构」（FR-FAST-002，P1，2026-12-05 用户想法 + 三点拍板对齐：七阶段思维链全量内化 / 门禁外显 / 边界表保留作护栏）与问题 P-044（fast 方法论缺位 + 退役物残留，中）；§2 timeline +v6.2.0 行、§3 提案块 +PR-020 行、§4·§7 +P-044（问题 pie 2→3）+ 详情 entry、§5 +v6.2.0 entry、§6 +PR-020 卡片、提案区间 +v6.2.0、§8 +本行；§1·meta 统计同步（15 提案 / 台账 44） | 2026-12-05 | SDDU Roadmap Agent |
| v26.5.0 | FR-FAST-002 交付回填（validate R1，✅ 通过：8 ✅ / 0 阻塞）：§2 timeline v6.2.0 行改已交付（2026-12-05）、§3 PR-020 行移除、特性块 +FR-FAST-002 行并同步提案区间移出 v6.2.0、§4·§7 P-044 关闭（详情状态同步）、§5 v6.2.0 entry 关联特性/里程碑交付回填、§6 PR-020 卡片标注已转化 + 详档锚点、feature pie 已完成 29→30、§8 +本行；§1·meta 统计同步（32 特性 30 completed / 14 提案） | 2026-12-05 | SDDU Roadmap Agent |
| v26.6.0 | 新增提案 PR-021「fast 全步骤外显」（FR-FAST-003，P2，2026-12-05 用户体验反馈：四门禁 → 七步全外显）→ 编 v6.2.1（缺陷/改进版本，显式例外，同 v5.2.1 先例）；§2 timeline +v6.2.1 行、§3 提案块 +PR-021 行、§5 +v6.2.1 entry、§6 +PR-021 卡片、提案区间 +v6.2.1、§8 +本行；§1·meta 统计同步（15 提案） | 2026-12-05 | SDDU Roadmap Agent |
| v26.6.1 | PR-021 外显格式定稿（2026-12-05 用户三拍板）：双标签（治病类比｜功能词）/ G1~G7 编号 / 可合块不可省；§5 v6.2.1 entry 目标重写并内嵌七行格式表、里程碑实施面同步、§6 PR-021 卡片定位/风险同步、§8 +本行 | 2026-12-05 | SDDU Roadmap Agent |
| v26.7.0 | FR-FAST-003 交付回填（validate R1，✅ 通过：7 ✅ / 0 阻塞）：§2 timeline v6.2.1 行改已交付（2026-12-05）、§3 PR-021 行移除、特性块 +FR-FAST-003 行并同步提案区间移出 v6.2.1、§5 v6.2.1 entry 关联特性/里程碑交付回填、§6 PR-021 卡片标注已转化 + 详档锚点、feature pie 已完成 30→31、§8 +本行；§1·meta 统计同步（33 特性 31 completed / 14 提案） | 2026-12-05 | SDDU Roadmap Agent |
| v26.8.0 | 新增提案 PR-022「fast 外显逐行呈现」（FR-FAST-004，P2，2026-12-05 用户体验反馈：七行被合并为一段散文）→ 编 v6.2.2（缺陷/改进版本显式例外）；§2 timeline +v6.2.2 行、§3 提案块 +PR-022、§5 +v6.2.2 entry、§6 +PR-022 卡片、提案区间 +v6.2.2、§8 +本行；§1·meta 统计同步（15 提案） | 2026-12-05 | SDDU Roadmap Agent |
| v26.9.0 | FR-FAST-004 交付回填（validate R1，✅ 通过：6 ✅ / 0 阻塞）：§2 timeline v6.2.2 行改已交付、§3 PR-022 行移除 + 特性块 +FR-FAST-004 行 + 提案区间移出 v6.2.2、§5 entry 关联特性/里程碑回填、§6 卡片标注已转化、feature pie 31→32、§8 +本行；meta 同步（34 特性 32 completed / 14 提案） | 2026-12-05 | SDDU Roadmap Agent |
| v26.10.0 | 新增提案 PR-023「能力 Skill 化」（拟 FR-SKILL-002，P0，2026-12-05 用户发起：modules 全量 skill 化 + 内核成 skill + 新增 sddu-config + 保留整包复制）→ 编 v6.3.0；同步登记问题 P-045；用户四项拍板（删 `.sddu/` / sddu-config 三合一 / 保留钩子骨架 / 文档化 cp -r）；§1 愿景载体表述与统计同步、§2 timeline v6 行改进度 + v6.3.0 行、§3 提案块 +PR-023 + 提案区间、§4 pie 问题 3→4 + P-045 行、§5 +v6.3.0 entry、§6 +PR-023 卡片、§7 +P-045 卡片、§8 +本行；meta 同步（34 特性 32 completed / 15 提案 / 45 问题，版本 v26.10.0，输出路径 workspace/ROADMAP.md） | 2026-12-05 | SDDU Roadmap Agent |
| v26.11.0 | FR-SKILL-002 交付回填（validate R1，✅ 通过：10 ✅ / 0 阻塞 / 62 断言全绿）：§1 愿景 12 skill 已交付 + 统计（35 特性 33 completed）· §2 timeline v6 行 + v6.3.0 行改已交付 · §3 PR-023 行移除 + FR-SKILL-002 特性行 + 提案区间移出 v6.3.0 + feature pie 32→33 · §4 P-045 关闭 + P-046 新增 + 文档债 pie 12→13 · §5 v6.3.0 entry 关联特性/里程碑/风险回填 · §6 PR-023 卡片标注已转化 + 详档锚点 · §7 P-045 关闭 + P-046 卡片 · §8 +本行；meta 同步（35 特性 33 completed / 14 提案 / 46 问题，版本 v26.11.0） | 2026-12-05 | SDDU Roadmap Agent |
| v26.12.0 | FR-ROADMAP-002 交付回填（validate ✅ 通过 / 74 断言全绿；**首次按 §5.0 回填端口规程执行，替代手工回填**）：§1 愿景统计（36 特性 34 completed）+ v6.4.0 交付表述 · §2 timeline v6 行进度 + v6.4.0 表行（已交付，1 特性 0 问题）· §3 +FR-ROADMAP-002 特性行（FR 直立无 PR 来源）+ feature pie 33→34 · §5 +v6.4.0 entry（目标含 A 软联动四要点 / ADR-037）· §6 +FR-ROADMAP-002 卡片 · §8 +本行；meta 同步（36 特性 34 completed / 14 提案 / 46 问题，版本 v26.12.0，当前项目版本 v6.4.0） | 2026-12-05 | SDDU Roadmap Agent |
| v26.13.0 | FR-STATE-001 交付回填（缺陷修复版本 v6.4.1，validate ✅ / 77 断言全绿）：§1 统计（37 特性 35 completed）+ v6.4.1 交付表述 · §2 timeline v6 行进度 + v6.4.1 表行 · §3 +FR-STATE-001 特性行（FR 直立）+ feature pie 34→35 · §5 +v6.4.1 entry · §6 +FR-STATE-001 卡片 · §8 +本行；meta 同步（37 特性 35 completed / 14 提案 / 46 问题，版本 v26.13.0，当前项目版本 v6.4.1） | 2026-12-05 | SDDU Roadmap Agent |
| v26.14.0 | FR-STATE-002 交付回填（validate ✅ / 84 断言全绿）：§1 统计（38 特性 36 completed）+ v6.5.0 交付表述 · §2 timeline v6 行进度 + v6.5.0 表行 · §3 +FR-STATE-002 特性行（FR 直立）+ feature pie 35→36 · §5 +v6.5.0 entry · §6 +FR-STATE-002 卡片 · §8 +本行；meta 同步（38 特性 36 completed / 14 提案 / 46 问题，版本 v26.14.0，当前项目版本 v6.5.0） | 2026-12-05 | SDDU Roadmap Agent |
| v26.15.0 | FR-SKILL-003 立项登记（FR 直立，无 PR 来源，用户 2026-12-12 发起，目录形态两轮调整后当日定稿——能力本体 `.sddu/` + `.agents/skills/sddu/` 薄启动器 + `.sddu-workspace/` 前缀化；按 §5.0 登记端口规程执行）：§1 统计 39 特性 + timeline v6 行 · §2 +v6.6.0 表行（规划中）· §3 +FR-SKILL-003 特性行 + feature pie +进行中 · §5 +v6.6.0 entry（目标 / 里程碑 / 风险）· §6 +FR-SKILL-003 卡片 · §8 +本行；meta 同步（39 特性 36 completed / 14 提案 / 46 问题，版本 v26.15.0，当前项目版本 v6.5.0 不变） | 2026-12-12 | SDDU Roadmap Agent |
| v26.16.0 | FR-SKILL-003 交付回填（validate ✅ / 122 断言全绿；按 §5.0 回填端口规程执行，重投影 rewrite 区幂等）：§1 统计（39 特性 37 completed）+ v6.6.0 交付表述 + timeline v6 行进度 · §2 v6.6.0 表行 → 已交付 · §3 FR-SKILL-003 特性行 → completed + feature pie 36→37（移除进行中）· §5 v6.6.0 entry 里程碑回填（4 commit / 122 断言 / R-02 事故修正）· §6 FR-SKILL-003 卡片状态回填 · §8 +本行；meta 同步（39 特性 37 completed / 14 提案 / 46 问题，版本 v26.16.0，当前项目版本 v6.6.0） | 2026-12-13 | SDDU Roadmap Agent |
| v26.17.0 | FR-CLEANUP-001 立项登记（FR 直立，无 PR 来源，用户 2026-12-13 发起）+ 用户对齐终版清单（四项整删：docs / examples / e2e 整目录 / scripts-install 整目录）+ 真 e2e 愿景登记 PR-024（agent 驱动全流程验证，v7.1.0，与 PR-011 同域）：§1 统计 40 特性 + timeline v6 行 · §2 +v6.7.0 表行（规划中）· §3 +FR-CLEANUP-001 特性行 + +PR-024 提案行 + feature pie +进行中 · §5 +v6.7.0 entry · §6 +FR-CLEANUP-001 卡片 + PR-024 卡片 · §8 本行更新；meta 同步（40 特性 37 completed / 15 提案 / 46 问题，版本 v26.17.0，当前项目版本 v6.6.0 不变） | 2026-12-13 | SDDU Roadmap Agent |
| v26.18.0 | FR-CLEANUP-001 交付回填（validate ✅ V1~V9 全过；按 §5.0 回填端口规程执行）：§1 统计（40 特性 38 completed）+ v6.7.0 交付表述 + timeline v6 行进度 · §2 v6.7.0 表行 → 已交付 · §3 FR-CLEANUP-001 特性行 → completed + feature pie 37→38（移除进行中）· §5 v6.7.0 entry 里程碑回填 · §6 FR-CLEANUP-001 卡片状态回填 · §8 +本行；meta 同步（40 特性 38 completed / 15 提案 / 47 问题，版本 v26.18.0，当前项目版本 v6.7.0） | 2026-12-13 | SDDU Roadmap Agent |
| v26.18.1 | v6.7.1 缺陷修复（sddu-fast 通道）：补回仓库根 README.md——v6.0.0 本质化时「README 入本体」按新视角裁剪，面向仓库访客的落地页内容（badges / 看病比喻 / 七阶段表 / 三原则 / 安装）丢失；现以旧 README 为基底复活并适配 v6.7.0 单 skill 形态，指向 .sddu/README.md 作深入阅读；内核版本头 bump v6.7.1（缺陷修复显式例外，同 v6.2.1/v6.4.1 先例）；+dogfood 模板同步 | 2026-12-13 | SDDU Fast Agent |
| v26.18.2 | v6.7.2 缺陷修复（sddu-fast，README 三场景实测驱动——A 全新项目 4/5 · B 已有项目 3.5/5 · C 断链排错 4.5/5）：根 README 安装节 + 自检命令 / 产物路径与命名示例（治实测命名分叉 0.01.0 vs v0.01.0）/ 宿主兼容 / 弱网提示；深入阅读 ROADMAP 链接加注；.sddu/README.md 同步；内核 §3 命名字面示例 + §9 规则 9 措辞改「10 带钩子单元对齐」；P-047 登记（种子 ROADMAP 无 zone 标记首启决策墙）；版本口径 v6.7.2 三处一致 | 2026-12-13 | SDDU Fast Agent |
| v26.18.3 | v6.7.3 措辞调整（sddu-fast）：两份 README 安装节主路径改为「复制提示词发给你的 AI Agent」（含获取源 / 两件复制 / 自检 / 确认与说明步骤），手工 cp 命令降级为无 Agent 兜底；版本口径 v6.7.3 三处一致 | 2026-12-13 | SDDU Fast Agent |
| v26.19.0 | 规划 v6.8.0「轻量通用的七阶段问题解决流程」，新增 PR-025 至 PR-028 和 P-048。保留当前项目版本 v6.7.3。修订区纳回 v26.3.0 至 v26.18.3 的 20 行历史，修正 v23.2.1 表格分隔符转义。 | 2026-12-13 | SDDU Roadmap Agent |
| v26.20.0 | v6.8.0 启动，PR-025 转为 FR-FEEDBACK-001「基于证据的反馈与纠错」，保留提案来源，更新关联引用。P-048 仍开放。 | 2026-12-13 | SDDU Roadmap Agent |
| v26.21.0 | FR-FEEDBACK-001 完成交付，回填特性清单和状态统计。v6.8.0 继续推进，P-048 保持开放。 | 2026-12-13 | SDDU Roadmap Agent |
| v26.22.0 | PR-026 转为 FR-OUTCOME-001，保留提案并更新 v6.8.0、PR-027、PR-028、P-048 的引用。同步 FR-FEEDBACK-001 详情中的已完成状态。 | 2026-12-13 | SDDU Roadmap Agent |
| v26.23.0 | 回填 FR-OUTCOME-001 的已完成状态。v6.8.0 仍有 PR-027、PR-028 两项提案。 | 2026-12-13 | SDDU Roadmap Agent |
| v26.24.0 | 两项 P0 的实测通过后关闭 P-048，保留原问题、修订历史及验收依据。同步特性详情，移除愿景段中已过期的重复计数。 | 2026-12-13 | SDDU Roadmap Agent |
| v26.25.0 | 转化 PR-027，保留来源卡片并登记 FR-ADAPT-001。同步版本与 PR-028 的依赖。 | 2026-12-14 | SDDU Roadmap Agent |
| v26.26.0 | 回填 FR-ADAPT-001 的交付状态。8 项静态审查和 9 组本地实测通过，保留 PR-027 转化记录。 | 2026-12-14 | SDDU Roadmap Agent |
| v26.27.0 | 转化 PR-028，保留来源卡片并登记 FR-DEPTH-001。同步 v6.8.0 的四项关联特性。 | 2026-12-14 | SDDU Roadmap Agent |
| v26.28.0 | 回填 FR-DEPTH-001 和 v6.8.0 的交付状态，同步时间线、特性统计和提案区间。全版累计 35 项审查、40 组实测通过，含授权提示修订后的复验。保留历史，未发布。 | 2026-12-14 | SDDU Roadmap Agent |
| v26.28.1 | 将项目版本从 v6.7.3 更新至 v6.8.0，同步内核版本头、安装模板及首页的版本徽章、特性统计和交付说明。 | 2026-12-14 | SDDU Roadmap Agent |
| v26.29.0 | 新增规划版本 v6.9.0，直接登记 FR-ROADMAP-003。按异常优先规则单列 FR-FRAMEWORK-ARCH-001，保留其原档。 | 2026-12-19 | SDDU Roadmap Agent |
| v26.29.1 | 回填 FR-ROADMAP-003 和规划版本 v6.9.0。8 项审查、12 组本地场景通过。保留历史，未执行软件发布。 | 2026-12-19 | SDDU Roadmap Agent |
| v26.29.2 | 更新框架版本至 v6.9.0。按用户确认的口径，整版实施并验证通过即为已发布，线下发布独立进行。 | 2026-12-19 | SDDU Roadmap Agent |
<!-- /sddu:zone -->
