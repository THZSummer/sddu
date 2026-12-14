---
name: sddu
description: "当用户要在本项目中使用 SDDU（Spec-Driven Development Ultimate）规格驱动开发工作流时加载——包括发起、继续或查询任一 Feature 的 discovery / spec / plan / tasks / build / review / validate 阶段，查询 Feature 状态、版本路线图（.sddu-workspace/ROADMAP.md），或询问 SDDU 的用法、7 阶段流程、门禁与状态规则。本 skill 即方法论内核（唯一权威），按其路由表调度内部 skill 单元（skills/ 下 sddu-<stage> / sddu-fast / sddu-roadmap / sddu-docs），配置解析交 sddu-config。宿主侧由 `.agents/skills/sddu/` 薄启动器接入。"
---

<!--
  版本字段 = SDDU 唯一版本源。所有版本号以本文档头部为准。
-->
<!-- version: v6.8.0 -->

# SDDU — 方法论内核

> 本文档是 SDDU 的**唯一权威**：7 阶段流程、三原则、状态模型、文档契约、路由表、门禁/状态协议、读取规则，全部以本文档为准。
> 其余所有载体（内部 skill 单元、契约模板、README）仅**引用**本文档，不得转写方法论——改本文档一处，全体系生效。
> 本文档**零平台特定事实**：不绑定任何宿主平台、安装命令或平台路径。

## 1. 三原则

SDDU 的一切行为受三条原则约束，任何阶段不得违反：

1. **不跳步** — 里程碑按序推进。修正已做过的判断不回退阶段，也不能跳过未做的工作。
2. **不越界** — 每个阶段只产出本阶段的产物，不代做上下游的决策与内容。
3. **文档即状态** — 状态与产物都是文档，无独立的机器状态副本；目录与文件本身即真相。

## 2. 两字段状态模型

每个 Feature 的状态由两个字段描述，二者正交：

### 2.1 phase（8 值，单向不可逆）

```
registered → discovered → specified → planned → tasked → builded → reviewed → validated
```

- `phase` 记录已达到的里程碑。仅在 §5–6 条件满足时相邻推进。同阶段不重复推进，拒绝回退和跳跃（列出缺失阶段）。
- **父特性天花板**：父 Feature（有子 Feature）禁止推进超过 `planned`（其阶段操作在叶子 Feature 上进行）。
- **FR-006 语义**：推进到 `validated` 且 status=`tracked` 时，status 自动置 `completed`（无二次确认）。

### 2.2 status（5 值）

```
tracked（正常追踪，新建默认） / completed（终态） / suspended（搁置） / terminated（终止） / merged（迁出）
```

- **可逆表**：仅 `suspended → tracked` 可逆；`completed` / `terminated` / `merged` 为终态，不可离开。
- 标记命令见 §7；标记终态（terminated/merged）需**二次确认**。

## 3. 7 阶段流程与文档契约

| 阶段 | phase | 产物 | 前置产物（目录约定直查） |
|------|-------|------|--------------------------|
| 0 立项 | registered | Feature 目录 + state.md + ROADMAP 登记行（存在 `.sddu-workspace/ROADMAP.md` 时；承载单元 = `skills/sddu-roadmap/` 登记端口，见其 §5.0） | — |
| 1 问题挖掘 | discovered | discovery.md | — |
| 2 需求定义 | specified | spec.md | discovery.md |
| 3 技术设计 | planned | plan.md + ADR-XXX（可多个） | spec.md |
| 4 任务排布 | tasked | tasks.md | spec.md + plan.md |
| 5 实施构建 | builded | build.md + 实际产物 | spec.md + plan.md + tasks.md |
| 6 产物审查 | reviewed | review.md（策略）+ review-report.md（报告） | 执行需 build.md、当前成果及已确认的 review.md |
| 7 产物验证 | validated | validate.md（策略）+ validate-report.md（报告） | 执行需 build.md、当前有效的 review-report.md 及已确认的 validate.md |

直接读取特性目录中的约定文件，不维护注册副本。文件存在只能证明有记录。判定是否完成须看当前有效的证据（§6），用户覆盖模板、缺列或预填的结论均不能替代证据。

**Feature 目录命名**：`specs-tree-<version>-<slug>`（version 三段式、次段两位零填充保字典序；slug 为特性短名；字面示例：`specs-tree-v6.04.0-roadmap-register`、`specs-tree-v0.01.0-my-feature`——`v` 前缀必带，次段两位如 `04`/`01`）；state.md front-matter 的 `feature` = 去前缀的 `<version>-<slug>`。

**ADR 存储**：ADR 随 Feature 存储于其目录内（无独立 architecture/ 目录）。

## 4. 路由表

收到 `<stage> <feature>` 时读取相应单元，核对阶段前置。已跟踪的工作或明确要求正式记录时沿用完整流程。未指定路径的独立小任务，若目标清楚、影响局部、容易恢复且可当场核验，可直接按 [Fast §6](skills/sddu-fast/SKILL.md) 判断。快速处理不改变用户的授权，也不自动建立或迁移档案。

**按需调整投入。** 两条路径都要理解问题、明确标准、选方案、排步骤、执行、自查并验证。根据复杂度、不确定性、影响范围和可逆性，只加深会改变决定的部分。

- 已有事实足够就直接用。简单工作可一次简述行动与结果。完整流程在既有产物中引用依据，Fast 按原七步分行简写，不另建流程文档。
- 依赖交织时先理顺顺序。证据冲突时查原始来源。影响他人或难以撤销时，动手前核对授权、受影响对象和恢复条件，必要时先预览，事后核对影响范围。
- 新事实出现时按 §4.1 重新判断。只追问无法查明且会改变行动或结论的缺口。疑点消除后收回额外调查，保留已确认的审批、关键检查与 §6 交付条件。

这些判断无需评分或逐项汇报。对无关的工程检查说明不适用。缺少必需依据属于未测或待核实。

| skill | 阶段 | 二维时序 |
|------|------|----------|
| sddu-discovery | 问题挖掘 | — |
| sddu-spec | 需求定义 | — |
| sddu-plan | 技术设计 | — |
| sddu-tasks | 任务排布 | — |
| sddu-build | 实施构建 | — |
| sddu-review | 产物审查 | **策略**（review.md）plan 后即可；**报告**（review-report.md）build 后 |
| sddu-validate | 产物验证 | **策略**（validate.md）plan 后即可；**报告**（validate-report.md）构建完成且当前审查通过后 |
| sddu-fast | 快速模式 | 单会话、零流程文档，可交付实际成果，不推进 phase |
| sddu-roadmap | 版本规划与立项登记 | 登记（register 时点）/ 回填（validated 触发）/ 规划（独立随时） |
| sddu-docs | 项目全景 | 独立 |
| sddu-config | 配置调度 | 独立（配置解析 / 引导 / 初始化） |

**二维时序**　计划完成后可并行准备任务和两份策略。策略只定义检查方法，不推进阶段。执行各自报告前取得用户对该策略的确认。判据未变时沿用确认，实质变化只确认变化部分。

### 4.1 遇到偏差时

完整流程和 Fast 共用以下判断。常规任务直接继续，无需逐项填表。

1. **查证。** 区分观察、推断、假设与未知。预期与事实冲突时查原始依据。证据不足时说清已知范围。可靠观察证明判据未满足才判失败。例如预期 33 份而迁移前后均为 32 份，应先核对清单来源。已确认原有 33 份且交付缺一份，才按缺项处理。
2. **定位。** 从最早被动摇的判断查起。归因交 Discovery，判据交 Spec，方案、任务、执行、审查或测量问题交相应单元。保持原目标与授权，不为通过而降标。仅就需要改变的承诺、约束或权限向用户确认。
3. **限定影响。** 沿实际依赖查到相关决策、产物和检查。依据未变的复用，已失效的修正并按依赖顺序复核，影响不明的先查清再采信。仅测量出错且成果未变时，只重测相关项。
4. **决定下一步。** 有获授权且能区分原因的办法就继续。条件不变且重复动作无法获得新信息时停止该动作，继续独立工作。说明已知结果、缺口和最小恢复条件，条件改变后从受影响处继续。

## 5. 门禁协议

先识别请求。Fast 仅在会话内按 §4.1 和 §6 的交付判据处理。阶段推进和修订限 `tracked` 的进行中特性，遵守 §2 的父子和终态约束。终态后的新情况另行跟踪，不改旧交付。

- **普通推进**要求目标为相邻下一阶段（`+1`）。核实 §3 前置产物存在、非空且仍适用，按 §6 核对依赖。
- **策略准备**只需已完成计划和有效的规格、计划。**纠错**仅限有反证、用户更正或具体待核实偏差的已有工作。由原职责单元修订，仍须满足对应输入、权限、依赖与执行前置。两者不申请阶段迁移，不允许借此提前执行未到的阶段。
- **恢复**先读当前摘要与最新报告，核对其对应的成果和判据。旧标记与待复核项冲突时，先解决相关缺口。复审通过后若已是 `reviewed`，核对验证前置后继续，不重复推进审查。

普通推进按下列格式记录。入口条件不满足则拒绝本次请求，不改状态或产出目标产物。已进入执行后发现的问题按 §6 留证。

拒绝块（单行，进入会话日志可检索）：
```
[SDDU-GATE-DENY] {"feature":"<feature>","from":"<current>","to":"<target>","missing":["<缺失产物>"],"reason":"<跳步/回退/前置缺失或失效/依赖未就绪等>","action":"none"}
```
放行块：
```
[SDDU-GATE-ALLOW] {"feature":"<feature>","from":"<current>","to":"<target>","prereq":"<已确认产物>","action":"proceed"}
```

> 门禁为**软引导**：其约束力来自执行 skill 对协议的遵从，无宿主运行时强制点。

## 6. 状态同步协议（完成协议）

**先判断结果，再同步。** 对照原始问题和本次委托，核实实际结果满足哪些承诺、有无违反约束的副作用。例如，核算准确可以交付分析，提升指标还须实测达标。用户明确要求、必达结果及不可违反的约束都是关键条件。仅在无法查明且会改变交付判断时澄清。

- 各阶段须完成本阶段职责并有可核对的成果。审查通过须有适用于当前成果的逐项依据，必达条件符合、无阻塞。阻塞事实优先于“有条件通过”等标题。仅非阻塞建议不影响通过。
- 完整流程交付须有当前有效审查，Validate 对照约定目标核验最终实际状态。Fast 在 G7 核验。任一关键项失败、未测、证据失效或仍有实质冲突，均不宣称完成。延迟效果若为承诺须等实测，否则只报告约定范围并注明效果未知。
- 每轮实际执行都保留结果。发生实质变化时，在原产物修订记录或报告中保留原判断、反证、影响范围和最新结论。完整流程更新 `state.md` 正文的当前情况、下一步与时间，指向待复核依据。Fast 仅在会话说明。
- 条件未满足、修订已达里程碑或重复报告同一结果，均不改 `phase`、`status` 或 `phaseHistory`，不定稿、不回填。不得用失败轮次覆盖旧历史。

**唯一推进路径**　首次满足目标阶段条件时，重读当前状态并复核 §5 及下方依赖。每个里程碑只执行一次以下步骤。

1. 确认产物已落盘（非空）；
2. 更新 Feature 的 `state.md` front-matter：`phase` 改为目标阶段；`phaseHistory` **追加**一条（`phase` / `timestamp` / `triggeredBy` / `comment`），不重写既有条目；
3. 同步 `state.md` **正文摘要**（当前阶段 / 下一步 / 更新时间；推进到 `validated` 时补定稿标记）——正文面向人类阅读，但**由执行 Agent 按本协议维护，用户零人工更新**；
4. 输出同步记录（单行）：
```
[SDDU-STATE-SYNC] {"feature":"<feature>","from":"<current>","to":"<target>","artifact":"<产物文件名>","phaseHistoryAdded":true,"ts":"<ISO8601>"}
```
5. **回填触发**（仅目标 phase = `validated`）：完成上述同步后触发 roadmap 投影刷新——按 `skills/sddu-roadmap/SKILL.md` §5.0 回填端口执行（重投影特性清单 / 版本状态列，幂等）；`<项目根>/.sddu-workspace/ROADMAP.md` 不存在则跳过（软联动，不自动创建）。

**依赖校验**（推进时执行）：若本 Feature 声明了 `dependencies`，则每个依赖 Feature 的 phase 必须 ≥ 本 Feature 的目标 phase，否则阻断推进并列出未就绪依赖；依赖缺失仅警告不阻断；循环依赖检测发现环时报错。

## 7. 标记命令族

管理 Feature 流转状态（status）：

```
标记 <feature> suspended  [--until <YYYY-MM-DD>] [--note <文本>]
标记 <feature> terminated
标记 <feature> merged     --into <target-feature>
标记 <feature> tracked    （恢复追踪）
```

- `terminated` / `merged` 需**二次确认**（不可逆）；`merged` 缺 `--into` 报错。
- `--until` 写入 `suspendedUntil`（可选字段）；`--note` 写入 state.md 正文。
- 标记只写该 Feature 的 `state.md`（单一落点）。
- 标记后同步正文「当前状态」行（挂起 / 终止 / 迁出说明与 `--note` 一并落正文）；正文由执行 Agent 维护，用户零人工更新。
- **标记零即时写**：ROADMAP 特性行不随标记命令即时更新，依赖下次投影刷新收敛（见 `sddu-roadmap` §5.0 回填端口）。

## 8. 仪表盘读取规则

读状态时按 6 区分类输出：

| 区 | 筛选 |
|----|------|
| 🟢 进行中 | status=tracked 且 phase≠validated（按 phase 倒序；含停滞检测） |
| ✅ 已完成 | status=completed，或 phase=validated 且 status=tracked |
| 🟡 搁置 | status=suspended（含到期提醒：suspendedUntil ≤ 今日 → 🔔） |
| 🔴 终止 | status=terminated |
| 🔵 迁出 | status=merged（含目标存在性检查：mergedInto 目录不存在 → ⚠️） |
| ⚠️ 异常 | 缺 state.md、phase/status 非法、completed 但 phase≠validated 等 |

- **停滞检测**：由 phaseHistory 末条时间戳现算（默认 30 天阈值），零存储。
- **子随父归**：非 tracked 父 Feature 下的子 Feature 归入父节点展示，不独立分区、不参与计数。
- **下一步推荐**　仅对 `tracked` 且未结项的特性推荐下一步。优先显示当前摘要指向的未决项、依据与恢复条件，确认仍有效后才建议推进。

## 9. 读取规则

入口调度与资源读取的通用规则（能力层内部一律相对引用；项目数据一律相对项目根）：

1. **唯一入口**：`.sddu/SKILL.md`（本 skill）是唯一入口与路由权威；内部 skill 单元（`skills/sddu-<stage>` / `skills/sddu-fast` / `skills/sddu-roadmap` / `skills/sddu-docs` / `skills/sddu-config`）由本 skill 路由或按需加载；宿主入口 = `.agents/skills/sddu/` 薄启动器（指针指向本文件）。
2. **单元读取**：路由到 `sddu-<stage>` 后，读取内部单元 `skills/sddu-<stage>/SKILL.md`（阶段指令）。
3. **契约读取**：阶段产物格式遵循内部单元目录内 `contracts/<contract>.md`（相对该单元目录）；`state.md` 的格式唯一权威 = 本 skill 目录内 `contracts/state.md`（立项时按该模板初始化）。
4. **用户钩子**（执行阶段前/后按需读取，空则跳过）：`<项目根>/.sddu-config/sddu-<stage>/{before,after}.md`。
5. **用户契约覆盖**（优先，缺省回退内核契约）：`<项目根>/.sddu-config/sddu-<stage>/contracts/<contract>.md`。
6. **状态读取**：逐 Feature 读 `<项目根>/.sddu-workspace/specs-tree-root/**/state.md`（分布式状态，无单一根状态文件）。
7. **配置解析**：项目根 = 当前工作目录；有效配置视图、缺省值与初始化由 `sddu-config` skill 给出，其他 skill 不自行解释配置。
8. **复制契约**：能力层内部只用相对引用（`skills/<skill>/…`、本 skill 内 `contracts/…`），项目数据只用项目根相对路径（`.sddu-config/`、`.sddu-workspace/`）——因此 `.sddu/` 目录 + `.agents/skills/sddu/` 薄启动器可整组复制到任意宿主，无需改写。
9. **钩子目录对齐**：`.sddu-config/sddu-<x>/` 钩子目录名与 `.sddu/skills/sddu-<x>/` 内部单元名一一对应——**10 个带钩子单元**目录齐全对齐（sddu-config 为纯解析单元、无钩子，故不设目录）；任何单元改名须双侧同步。

## 10. state.md front-matter 字段契约

```yaml
---
feature: <version>-<slug>          # 与目录名 specs-tree-<version>-<slug> 对应
featureId: <FR-xxx>                # 立项编号
name: <人类可读名>
version: <vX.Y.Z>                  # 目标发布版本
phase: <registered|discovered|specified|planned|tasked|builded|reviewed|validated>
status: <tracked|completed|suspended|terminated|merged>
depth: <int>                       # 嵌套深度（specs-tree- 出现次数 - 1）
childrens: []                      # 子 Feature 摘要（path/featureName/phase/status）
phaseHistory: []                   # 每项：phase/timestamp/triggeredBy/comment
dependencies: []                   # 可选：本 Feature 依赖的其他 feature id（单向声明，反向视图由扫描推导）
suspendedUntil: <YYYY-MM-DD>       # 可选：仅 status=suspended 有意义
mergedInto: <feature id>           # 可选：status=merged 时必填
description: <一句话摘要>
---
```

- 正文承载人类可读摘要（当前阶段 / 下一步 / 负责人 / 更新时间 / 定稿标记）——**面向人类阅读，由执行 Agent 按完成协议第 3 步与标记命令同步，用户零人工更新**；立项时由内核初始化正文骨架。
- **格式唯一权威** = 本 skill 目录内 `contracts/state.md`（front-matter 13 字段 + 正文骨架）；**协议状态文件不开放用户覆盖**——对「通用模板化判定标准」的显式例外（门禁相邻性判定与 roadmap 投影解析均依赖本格式，开放覆盖即重新引入格式漂移）。
- 挂起原因（--note）进正文，不进 front-matter。
- **不维护**：产物注册字段（files）、文件反推 phase、隐式状态修复——均非状态本质，由「目录即真相」与「完成协议」取代。

## 11. 安装范式速览

- **三层**：能力层 = `.sddu/`（内核 + `skills/` 11 个内部单元，可重建，升级删建即恢复版本一致）+ `.agents/skills/sddu/` 薄启动器（harness 入口，随本体同步重建）；`.sddu-config/` = 用户配置（绝不触碰，缺失才初始化）；`.sddu-workspace/` = 用户产物（安装 / 升级绝不触碰）。
- **安装** = 纯复制一组两件（`.sddu/` 本体 + 薄启动器；源路径 = 安装后路径，零构建、零打包、零路径改写；具体命令见 `.sddu/README.md`）；用户区仅在缺失时初始化。
- **用户级复用** = 把 `.sddu/` + 薄启动器整组复制到任意宿主；项目数据仍落各项目根（缺失 = 缺省配置，需要时由 `skills/sddu-config/` 按需初始化）。
- **索引唯一**：内核 `.sddu/SKILL.md`（一份，全平台统一）；宿主唯一可见入口 = 薄启动器 `sddu` skill。
