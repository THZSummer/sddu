# 技术计划：v6.06.0-single-skill

> **文档定位**: SDDU 技术方案 — 记录架构设计、方案对比和 ADR，作为 tasks 阶段的输入  
> **前置依赖**: spec.md（FR-001~FR-007 / NFR-001~004 / EC-001~005）  
> **创建人**: SDDU Plan Agent  
> **创建时间**: 2026-12-12  
> **版本**: v1.0  
> **更新人**: SDDU Plan Agent  
> **更新时间**: 2026-12-12  
> **更新说明**: 初始创建（含 ADR-038 载体形态、ADR-039 判别与迁移）

## 1. 前置检查
> 启动技术规划前必须验证的前置条件
| 检查项 | 状态 |
|--------|:--:|
| spec.md 存在 | ✅ |
| 外部 API 文档缓存 | ✅（无外部依赖；宿主 skill 扫描行为已实测） |
| 前置依赖已满足 | ✅（discovery.md / spec.md / state.md=specified） |

## 2. 架构分析
> 分析现有架构影响和需要的新组件

**现状**（v6.5.0）：`.agents/skills/` 下 12 个平级 skill（sddu 内核 197 行 + 11 兄弟，共 45 文件 / 33 契约）；用户区 `.sddu-config/`（10×2 钩子）+ `workspace/`；安装器复制 12 目录循环。

**目标**（v6.6.0）：三层归一为——
- **能力层**：`.sddu/`（内核 SKILL.md + README/LICENSE + contracts/ + skills/ 11 单元）+ `.agents/skills/sddu/`（薄启动器 ≤30 行）；
- **配置层**：`.sddu-config/` 不动（钩子目录名与内部单元对齐，FR-007 成文化）；
- **产物层**：`.sddu-workspace/`（原 workspace/ 前缀化）。

**数据流变更**：harness 触发 @sddu → 薄启动器 → 指针读 `.sddu/SKILL.md` 内核 → 路由表 → 读 `skills/<x>/SKILL.md` → 契约 / 钩子 / 产物（`.sddu-workspace/`）。相对引用白名单（其余逐字节不动）：

| 引用形态 | 迁移前 | 迁移后 |
|---|---|---|
| 内核 → 内部单元 | `../sddu-<x>/SKILL.md` | `skills/sddu-<x>/SKILL.md` |
| 内部单元 → 内核 | `../sddu/SKILL.md` | `../../SKILL.md` |
| 内部单元互指 | `../sddu-<x>/…` | 不变（skills/ 内仍是兄弟） |
| 内核 / 单元 → 产物 | `workspace/…` | `.sddu-workspace/…` |
| 钩子 / 契约覆盖 | `.sddu-config/sddu-<x>/…` | 不变 |

**依赖关系**：`dev-guide` / `opencode-operator` 留 `.agents/skills/` 原位（EC-005）；本仓库自身 dogfood 的 `workspace/` 同步改名（FR-004）。

### 2.1 目标目录结构（全景，三侧）

**① 用户项目（安装后）**

```
my-project/                                ← 用户项目根
│
├── src/、package.json …                   ← 用户代码（SDDU 不碰）
│
├── .agents/
│   └── skills/
│       └── sddu/                          ← 薄启动器（harness 只扫这一层，保 @sddu 触发）
│           └── SKILL.md                   ≤30 行：description + 指针 ../../../.sddu/SKILL.md + 精简路由表
│
├── .sddu/                                 ← 能力本体（安装 = 复制这个目录）
│   ├── SKILL.md                           内核：流程主干 + 路由表（→ 读 skills/<x>/SKILL.md）
│   ├── README.md
│   ├── LICENSE
│   ├── contracts/
│   │   └── state.md                       状态模板（格式唯一权威）
│   └── skills/                            ← 内部单元层（harness 不可见，内核调度）
│       ├── sddu-discovery/  (SKILL.md + contracts/discovery.md)
│       ├── sddu-spec/       (SKILL.md + contracts/spec.md)
│       ├── sddu-plan/       (SKILL.md + contracts/{plan,adr}.md)
│       ├── sddu-tasks/      (SKILL.md + contracts/tasks.md)
│       ├── sddu-build/      (SKILL.md + contracts/build.md)
│       ├── sddu-review/     (SKILL.md + contracts/{review,review-report}.md)
│       ├── sddu-validate/   (SKILL.md + contracts/{validate,validate-report}.md)
│       ├── sddu-fast/       (SKILL.md)
│       ├── sddu-roadmap/    (SKILL.md + contracts/roadmap.md)
│       ├── sddu-docs/       (SKILL.md + contracts/ 20 个 sddu-docs-*.md)
│       └── sddu-config/     (SKILL.md)
│
├── .sddu-config/                          ← 用户配置（缺失才初始化，绝不覆盖；10 目录 × {before,after}.md = 20 钩子）
│   └── sddu-{discovery,spec,plan,tasks,build,review,validate,fast,roadmap,docs}/
│
└── .sddu-workspace/                       ← 用户产物（原 workspace/ 前缀化；缺失才初始化，绝不覆盖）
    ├── ROADMAP.md
    ├── specs-tree-root/
    └── docs-tree-root/
```

**② SDDU 仓库（交付物侧，v6.6.0）**

```
sddu/（仓库根）
├── .agents/
│   └── skills/
│       ├── sddu/                          ← 薄启动器（与模板①一致）
│       ├── dev-guide/                     └ 仓库私有，不进模板、不参与归一
│       └── opencode-operator/
├── .sddu/                                 ← 能力本体（与模板①一致，dogfood diff 验证对象）
│   ├── SKILL.md / README.md / LICENSE
│   ├── contracts/
│   │   └── state.md
│   └── skills/
│       └── sddu-{discovery,spec,plan,tasks,build,review,validate,fast,roadmap,docs,config}/
├── .sddu-workspace/                       ← 仓库自身 dogfood 产物（原 workspace/）
│   ├── ROADMAP.md
│   ├── specs-tree-root/
│   │   ├── …（历史特性目录，锚点不回溯）
│   │   └── specs-tree-v6.06.0-single-skill/
│   │       ├── state.md / discovery.md / spec.md / plan.md / ADR-038.md / ADR-039.md / tasks.md
│   │       └── （后续 build.md / review.md / review-report.md / validate.md / validate-report.md）
│   └── docs-tree-root/
├── sddu-project-template/                 ← 安装源
│   ├── .agents/
│   │   └── skills/
│   │       └── sddu/                      ← 薄启动器（与仓库一致）
│   ├── .sddu/                             ← 能力本体（与仓库一致）
│   │   └── （结构同① .sddu/）
│   ├── .sddu-config/                      ← 钩子种子（10 目录 × 2）
│   └── .sddu-workspace/                   ← 产物种子（ROADMAP 桩 + specs-tree-root/ + docs-tree-root/）
├── scripts/install/install.sh             ← 复制面 = .sddu/ + 薄启动器；ADR-039 三分支判别
├── e2e/
│   ├── structure-regression.mjs           ← 断言改单 skill 结构 + 新路径 + v6.6.0
│   └── sddu-workflow.test.ts              ← @sddu-<stage> 走 mock 降级（EC-004，不改语义）
└── scripts/、opencode-sddu-plugin/ 等     ← 其余仓库固有目录不动
```

**③ 落点对照（迁移映射）**

| v6.5.0 现位置 | v6.6.0 目标位置 | 方式 |
|---|---|---|
| `.agents/skills/sddu/`（内核） | `.sddu/`（SKILL.md/README/LICENSE/contracts） | git mv |
| `.agents/skills/sddu-{11}/` | `.sddu/skills/sddu-{11}/` | git mv |
| `.agents/skills/sddu/`（原位） | `.agents/skills/sddu/SKILL.md`（薄启动器重建） | 新建 |
| `workspace/`（仓库 + 模板） | `.sddu-workspace/` | git mv |
| `.sddu-config/`（仓库 + 模板） | 不动 | — |

## 3. 方案对比
> 2-3 个可行方案的对比分析

| 维度 | 方案 A：`.sddu/` 本体 + 薄启动器 | 方案 B：全部内嵌 `.agents/skills/sddu/` | 方案 C：`.sddu/` 本体不留启动器 |
|------|:--|:---|:---|
| 描述 | 本体出 skills 根，留 ≤30 行指针启动器 | skills/s… 全嵌在 sddu skill 目录内 | 本体出 skills 根，无入口 |
| 优点 | 用户拍板形态；安装 = 一组两件；触发链完整 | 不动 harness 约定；无新旧布局同名问题 | 目录最简 |
| 缺点 | `.sddu/` 同名冲突（ADR-039 处置）；指针依赖 Agent 跟随（EC-001 兜底） | skill 目录内嵌 skill 形态与规范摩擦；「复制 skill 目录」语义混入整本体 | @sddu 触发链断，每次手工指路径 |
| 风险 | 中（集中 ADR-039 / EC-001） | 低 | 高（可用性回退） |
| 工作量 | 中 | 中 | 小 |

## 4. 推荐方案
> 推荐方案及选择理由

**推荐**: 方案 A（`.sddu/` 本体 + 薄启动器）
**理由**: 用户 2026-12-12 两轮目录调整后拍板形态；三个已知缺点各有显式对策（ADR-039 判别三分支、EC-001 兜底路由表、e2e 断言压制）；方案 B 的「内嵌」形态正是用户否掉的复杂度来源，方案 C 牺牲可用性。

## 5. 文件影响分析
> 所有需要创建/修改/删除的文件

| 操作 | 文件路径 | 说明 |
|:--:|------|------|
| NEW | `.agents/skills/sddu/SKILL.md` | 薄启动器（替换原内核位置——原内核目录整体 git mv 走） |
| NEW | `.sddu/`（整目录，git mv 生成） | 原内核目录（SKILL.md/README/LICENSE/contracts/）+ 11 单元 git mv 入 `.sddu/skills/` |
| MODIFY | `.sddu/SKILL.md`（原内核） | §3/§4/§5/§6/§9/§11 路由与路径改写（23 处引用）+ FR-007 对齐约定 + 版本 v6.6.0 |
| MODIFY | `.sddu/skills/*/SKILL.md` ×11 | 仅指向内核 / 产物路径的引用改写（约 50 处 `../sddu` 白名单替换 + 13 文件 workspace 路径） |
| DELETE | `.agents/skills/sddu-{build,config,discovery,docs,fast,plan,review,roadmap,spec,tasks,validate}/` ×11 | git mv 平移（历史保留） |
| MODIFY | `scripts/install/install.sh` | 复制面 = `.sddu/` + 薄启动器；ADR-039 判别三分支；workspace→.sddu-workspace 备份迁移；头注释三分纪律更新 |
| MODIFY | `sddu-project-template/` | `.agents/skills/` 仅留 sddu 薄启动器 + 新 `.sddu/` 本体 + `.sddu-workspace/` 种子（含 ROADMAP 桩平移） |
| MODIFY | `e2e/structure-regression.mjs` | 12-skill 断言组 → 单 skill + 内部结构断言；dogfood diff 改 `.sddu/` 整目录；launcher 行数 / 对齐 / 判别断言；版本 v6.6.0 |
| MODIFY | `workspace/` → `.sddu-workspace/`（仓库自身 git mv） | ROADMAP meta 输出文件名、6 新卡片锚点更新；存量锚点不回溯（EC-002） |
| MODIFY | `.sddu/README.md` | 安装范式说明（复制一组两件）与版本号 |

## 6. 风险评估
> 识别技术、依赖和时间风险及缓解措施

| 风险 | 概率 | 影响 | 缓解措施 |
|------|:--:|:--:|----------|
| R-001 六处联动漏改（50+23+13 处引用 / install / e2e / 模板） | 中 | 高 | 白名单机械替换 + 全仓 grep 清零校验 + e2e 全绿门禁 |
| R-002 新旧布局误判误删 | 低 | 高 | ADR-039 三分支 + e2e 判别断言 + 备份先行 |
| R-003 薄启动器指针不被跟随 | 中 | 中 | EC-001 兜底（内联精简路由表，build 实测决定） |
| R-004 仓库自身 workspace 改名后 ROADMAP / 历史锚点漂移 | 高 | 低 | EC-002 显式不回溯；新投影走新路径；validate 抽查 |
| R-005 git mv 大规模重排导致 review diff 噪声 | 中 | 低 | mv 与内容改写分两个 commit（先纯移动零 diff，后引用改写），review 分离审 |

## 7. 生成的 ADR
> 本次规划产出的架构决策记录

| ADR | 标题 | 状态 |
|-----|------|:--:|
| ADR-038 | 能力载体归一为 `.sddu/` 本体 + 薄启动器 | PROPOSED |
| ADR-039 | `.sddu/` 新旧布局判别用结构特征法 + 用户产物迁移「备份先行」 | PROPOSED |

## 8. 修订记录
> 记录本文档的版本变更历史

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：方案 A 定稿、相对引用白名单 5 行、文件影响 10 组、ADR-038/039 | 2026-12-12 | SDDU Plan Agent |
