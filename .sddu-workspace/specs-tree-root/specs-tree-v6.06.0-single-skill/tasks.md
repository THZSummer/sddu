# 任务分解：v6.06.0-single-skill

> **文档定位**: SDDU 任务清单 — 将技术方案分解为可并行执行的原子任务，作为 build 阶段的输入  
> **前置依赖**: plan.md（方案 A / 引用白名单 / 双 commit 策略）、spec.md（FR-001~007）  
> **创建人**: SDDU Tasks Agent  
> **创建时间**: 2026-12-13  
> **版本**: v1.0  
> **更新人**: SDDU Tasks Agent  
> **更新时间**: 2026-12-13  
> **更新说明**: 初始创建（9 任务 / 4 波次；Wave 1 = 纯移动零 diff commit，Wave 2+ = 内容改写 commit）

## 1. 依赖拓扑总览
> 任务依赖关系和执行顺序

```
Wave 1 ─── 纯移动（零内容改动，单独成 commit，git 保留 rename 历史）
  TASK-001 [M]  仓库侧：.agents/skills/sddu* 12 目录 git mv → .sddu/ 结构
  TASK-002 [M]  模板侧：sddu-project-template 同构 git mv + workspace 种子改名
  TASK-003 [S]  仓库 dogfood：workspace/ git mv → .sddu-workspace/ + ROADMAP meta/新卡片锚点

Wave 2 ─── 内容改写（依赖 Wave 1 落位）
  TASK-004 [M]  内核 SKILL.md 路由/路径改写 + FR-007 对齐约定 + 版本 v6.6.0
  TASK-005 [M]  11 个内部单元引用白名单改写（../sddu → ../../，workspace → .sddu-workspace）

Wave 3 ─── 入口与外围（依赖 Wave 2）
  TASK-006 [S]  薄启动器（仓库 + 模板两份）
  TASK-007 [M]  install.sh 重写（复制面 / ADR-039 三分支 / 产物备份迁移 / 头注释）

Wave 4 ─── 验证闭环（依赖全部）
  TASK-008 [L]  e2e 断言重写 + 全绿
  TASK-009 [M]  安装三场景实测（全新 / v6.3~v6.5 升级 / v6.1-v6.2 旧布局）+ grep 清零
```

## 2. 任务列表
> 每个任务的详细定义

### TASK-001: 仓库侧能力层纯移动
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | M |
| **前置依赖** | 无 |
| **执行波次** | 1 |
| **对应 FR** | FR-001 |

**描述**: `git mv .agents/skills/sddu .sddu`（内核本体整体出走）；`mkdir .sddu/skills && git mv .agents/skills/sddu-{11个} .sddu/skills/`。**本任务零内容改动**——任何文本修正留给 Wave 2；完成后单独 commit（R-005：纯移动与改写分离审）。

**涉及文件**:

| 操作 | 文件路径 |
|:--:|------|
| MOVE | `.agents/skills/sddu/` → `.sddu/`（SKILL.md/README/LICENSE/contracts/） |
| MOVE | `.agents/skills/sddu-*` ×11 → `.sddu/skills/sddu-*` |

**验收标准**:
- [ ] `git status` 全部为 rename、无内容修改（`git diff --stat -M` 零行变化）
- [ ] `.agents/skills/` 下仅剩 dev-guide、opencode-operator
- [ ] `.sddu/skills/` 恰 11 个 `sddu-*` 目录

**验证命令**:
```bash
git add -A && git diff --cached --stat -M | tail -1   # 0 insertions/deletions
ls .sddu/skills/ | wc -l                              # 11
```

### TASK-002: 模板侧同构移动 + 种子改名
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | M |
| **前置依赖** | 无 |
| **执行波次** | 1 |
| **对应 FR** | FR-001 / FR-004 |

**描述**: 对 `sddu-project-template/` 执行与 TASK-001 同构的 git mv（12 → `.sddu/` 结构）；`git mv sddu-project-template/workspace sddu-project-template/.sddu-workspace`（ROADMAP 桩、specs-tree-root / docs-tree-root 种子随迁）。模板暂不建薄启动器（TASK-006）。

**验收标准**:
- [ ] 模板 `.agents/skills/` 下无 `sddu-*` 平级目录
- [ ] `sddu-project-template/.sddu/skills/` 11 单元 + `.sddu-workspace/` 种子三件（ROADMAP.md / specs-tree-root / docs-tree-root）存在

**验证命令**:
```bash
ls sddu-project-template/.sddu/skills/ | wc -l && ls sddu-project-template/.sddu-workspace/
```

### TASK-003: 仓库 dogfood 产物区改名
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | S |
| **前置依赖** | 无 |
| **执行波次** | 1 |
| **对应 FR** | FR-004 |

**描述**: `git mv workspace .sddu-workspace`；改 ROADMAP meta「输出文件名」`workspace/ROADMAP.md` → `.sddu-workspace/ROADMAP.md`；本次新增的 v6.6.0 相关行 / entry / 卡片锚点（`workspace/specs-tree-root/…` → `.sddu-workspace/…`，约 6 处）；存量历史锚点不回溯（EC-002）。

**验收标准**:
- [ ] ROADMAP meta 输出文件名为新路径
- [ ] FR-SKILL-003 相关锚点全部新路径
- [ ] `git diff --cached -M` 显示移动 + 仅 ROADMAP 少量行改动

**验证命令**:
```bash
grep -n '输出文件名' .sddu-workspace/ROADMAP.md
grep -n 'workspace/specs-tree-root/specs-tree-v6.06' .sddu-workspace/ROADMAP.md   # 期望 0（应为 .sddu-workspace/）
```

### TASK-004: 内核 SKILL.md 路由与路径改写
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-003 / FR-007 |

**描述**: `.sddu/SKILL.md`：§3 阶段 0 行、§4 路由表 11 行、§5 门禁、§6 完成协议第 5 步、§8 仪表盘、§9 读取规则（含新增 FR-007 钩子目录对齐约定一句）、§11 安装范式——`../sddu-<x>/` → `skills/sddu-<x>/`、`workspace/` → `.sddu-workspace/`、复制契约基线改「`.sddu/` + 薄启动器一组」；版本头 `v6.5.0` → `v6.6.0`；`README.md` 安装说明同步。

**验收标准**:
- [ ] `grep -c '\.\./sddu' .sddu/SKILL.md` = 0；`workspace/`（功能性）= 0
- [ ] 路由表 11 行全部指向 `skills/sddu-<x>/SKILL.md`
- [ ] 版本头 v6.6.0；11 小节结构守恒；行数增量 ≤ +15（NFR-002）

**验证命令**:
```bash
grep -n 'version:' .sddu/SKILL.md && grep -c '^## ' .sddu/SKILL.md && wc -l .sddu/SKILL.md
```

### TASK-005: 内部单元引用白名单改写
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-003 / FR-004 |

**描述**: `.sddu/skills/*/SKILL.md` ×11 及其 contracts：指向内核 `../sddu/SKILL.md` → `../../SKILL.md`（含权威来源注释行）；产物路径 `workspace/` → `.sddu-workspace/`（13 文件）；**兄弟互指 `../sddu-<x>/` 一律不动**（白名单纪律，见 plan §2 表）。

**验收标准**:
- [ ] `grep -rn '\.\./sddu/SKILL' .sddu/skills/` = 0（全部变 `../../SKILL.md`）
- [ ] `grep -rn 'workspace/' .sddu/skills/`（功能性）= 0
- [ ] 兄弟互指保留（`grep -rn '\.\./sddu-' .sddu/skills/ | wc -l` 与改写前同量级且逐条属互指类）

**验证命令**:
```bash
grep -rn '\.\./sddu/SKILL' .sddu/skills/ | wc -l        # 0
grep -rln 'workspace/' .sddu/skills/ | wc -l             # 0（或仅历史注释性残留，逐条确认）
```

### TASK-006: 薄启动器
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | S |
| **前置依赖** | TASK-004 |
| **执行波次** | 3 |
| **对应 FR** | FR-002 |

**描述**: 新建 `.agents/skills/sddu/SKILL.md`（仓库 + 模板两份，内容一致）：front-matter（name/description，吸收原 12 个 skill 的触发关键词，宽口径）+ 正文 ≤30 行：指针 `../../../.sddu/SKILL.md`（相对 skill 基目录）+ 一句说明 + EC-001 兜底版精简路由表（指针 + 路由表共存，一次到位）。

**验收标准**:
- [ ] 两份启动器逐字节一致（diff）
- [ ] `wc -l` ≤ 30；含指针路径与 11 行精简路由表
- [ ] front-matter description 覆盖 discovery / spec / plan / tasks / build / review / validate / fast / roadmap / docs / config 触发词

**验证命令**:
```bash
diff .agents/skills/sddu/SKILL.md sddu-project-template/.agents/skills/sddu/SKILL.md && wc -l .agents/skills/sddu/SKILL.md
```

### TASK-007: install.sh 重写
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | M |
| **前置依赖** | TASK-002 / TASK-004 |
| **执行波次** | 3 |
| **对应 FR** | FR-005 |

**描述**: ① 复制面：`SKILLS_SRC` 逻辑改为复制 `$TEMPLATE/.sddu` → `$TARGET/.sddu`（删建可再生）+ 薄启动器目录；② ADR-039 三分支：`$TARGET/.sddu` 存在时按结构特征判旧（单文件 sddu.md）/ 判新本体（skills/）/ 判宿主自有（拒绝）；③ 既有 `workspace/` 含 SDDU 特征且 `.sddu-workspace/` 缺失 → 备份后 `mv` 迁移；`.sddu-workspace/` 已存在则跳过；④ 头注释三分纪律 / 完成输出文案更新；⑤ 前置校验改查 `$TEMPLATE/.sddu`。

**验收标准**:
- [ ] `bash -n` 语法通过
- [ ] 全新目标目录安装成功且落点正确（`.sddu/` + 薄启动器 + `.sddu-config/` + `.sddu-workspace/`）
- [ ] 升级 / 旧布局两场景由 TASK-009 实测

**验证命令**:
```bash
bash -n scripts/install/install.sh && bash scripts/install/install.sh /tmp/sddu-install-fresh && ls /tmp/sddu-install-fresh
```

### TASK-008: e2e 断言重写
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | L |
| **前置依赖** | TASK-004 / TASK-005 / TASK-006 / TASK-007 |
| **执行波次** | 4 |
| **对应 FR** | FR-006 |

**描述**: `e2e/structure-regression.mjs`：12-skill 结构断言组改为——薄启动器存在 + ≤30 行 + 与模板一致；`.sddu/skills/` 11 单元与 contracts 计数（33 不变）；内核版本 v6.6.0 + 11 小节守恒；钩子目录名 ↔ 内部单元名集合一致（FR-007）；dogfood diff 改 `diff -r .sddu sddu-project-template/.sddu`；内核无 `../sddu` / 功能性 `workspace/` 残留断言；版本断言 v6.5.0 → v6.6.0（含迁移组断言同步）。

**验收标准**:
- [ ] `node e2e/structure-regression.mjs` 全绿且断言总数 ≥84

**验证命令**:
```bash
node e2e/structure-regression.mjs
```

### TASK-009: 安装三场景实测 + 清零校验
> 单个任务的详细定义

| 属性 | 值 |
|------|-----|
| **复杂度** | M |
| **前置依赖** | TASK-008 |
| **执行波次** | 4 |
| **对应 FR** | FR-002 / FR-005 |

**描述**: ① 全新安装（FR-007 已含）复核薄启动器指针可读性；② 升级场景：手工构造 v6.5 布局目录（12 skill + workspace 产物）→ 安装 → 校验产物逐字节迁入 `.sddu-workspace/` + 备份存在；③ 旧布局场景：构造 `.sddu/sddu.md` 单文件 → 安装 → 走旧布局备份迁移分支；④ 全仓 grep 清零：`.agents/skills/` 无 `sddu-*` 平级残留、能力层无 `../sddu/SKILL` 与功能性 `workspace/` 引用。

**验收标准**:
- [ ] 三场景各自输出符合预期且无报错
- [ ] grep 清零四项全过
- [ ] 临时目录清理（/tmp/sddu-install-*）

**验证命令**:
```bash
grep -rn '\.\./sddu/SKILL' .sddu/ | wc -l                     # 0
grep -rln 'workspace/' .sddu/skills/ .sddu/SKILL.md | wc -l   # 0（功能性）
ls .agents/skills/                                            # 仅 dev-guide / opencode-operator / sddu
```

## 3. 任务汇总
> 任务数量、复杂度和波次的统计总览

| 统计项 | 数值 |
|--------|:--:|
| 总任务数 | 9 |
| S 级 (简单) | 2 |
| M 级 (中等) | 6 |
| L 级 (复杂) | 1 |
| 执行波次 | 4 |

## 4. 执行策略
> 各波次的执行说明

| 波次 | 任务 | 策略 |
|:--:|------|------|
| 1 | TASK-001, 002, 003 | 并行执行（三方互不触碰）；完成后单独 commit（纯移动零 diff，review 只看 rename 清单） |
| 2 | TASK-004, 005 | 并行执行（内核 / 内部单元文件集不相交）；白名单机械替换，完成后与 Wave 1 分开 commit |
| 3 | TASK-006, 007 | 顺序执行（启动器依赖内核定稿；install 依赖两侧落位） |
| 4 | TASK-008, 009 | 顺序执行（e2e 绿后再做场景实测）；全绿后进入 review |

## 修订记录
> 记录本文档的版本变更历史

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：9 任务 / 4 波次，Wave 1 纯移动双 commit 策略 | 2026-12-13 | SDDU Tasks Agent |
