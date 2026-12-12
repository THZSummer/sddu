# 构建报告：specs-tree-v6.03.0-skillize

> **创建人**: SDDU Build Agent · 2026-12-05 · v1.0

## 1. 构建总览

零运行时件、纯载体形态迁移：`.sddu/`（内核 + 10 模块 + 31 契约）→ `.agents/skills/` 下 **12 个平级 skill**；配置镜像 `.sddu-config/<skill>/{before,after}.md`；安装器与 e2e 全量改写；dogfooding 本仓同步。

| 维度 | 前（v6.2.2） | 后（v6.3.0） |
|---|---|---|
| 能力载体 | `.sddu/sddu.md` + `.sddu/modules/sddu-<x>/sddu-<x>.md` ×10 | `.agents/skills/sddu/SKILL.md` + `sddu-<x>/SKILL.md` ×10 + `sddu-config` |
| 宿主可发现 skill | 1（18 行空壳索引） | **12**（每个含 front-matter） |
| 契约 | `.sddu/modules/<x>/contracts/` ×31 | `sddu-<x>/contracts/` ×31 |
| 配置钩子 | `.sddu-config/modules/<x>/<x>-{before,after}.md` ×20 | `.sddu-config/<x>/{before,after}.md` ×20 |
| 内部引用 | 项目路径 `.sddu/...` 102 处 | 相对引用（`../sddu-x/…`、`contracts/…`） |
| 项目数据 | 三分（.sddu / .sddu-config / workspace） | 三分（.agents/skills / .sddu-config / workspace） |
| 可整包复制 | ❌（路径写死） | ✅（零绝对路径 + 项目根相对） |

规模：能力层 12 SKILL.md + 31 契约 + README/LICENSE = **5325 行**；install.sh 108 行 / install.ps1 114 行；e2e 273 行 / **62 断言**。

## 2. 实施清单

### T1~T2 模板树迁移（git mv 保历史）
- `.sddu/sddu.md` → `.agents/skills/sddu/SKILL.md`；`.sddu/README.md`、`.sddu/LICENSE` 随迁；
- `.sddu/modules/sddu-<x>/sddu-<x>.md` → `.agents/skills/sddu-<x>/SKILL.md` ×10；
- 31 契约随各 skill 迁入 `contracts/`；
- 删除旧 18 行索引 `.agents/skills/sddu/SKILL.md`（职责并入内核 skill）与 `.sddu/`。

### T3~T4 内核重写（192 行）
- 顶部注入 YAML front-matter（name: sddu / description 含触发场景与「内核即路由权威」）；
- §4 路由表：列名「模块」→「skill」，新增 `sddu-config` 行，路由说明改为「读取 `../<skill>/SKILL.md`」；
- §9 读取规则整节重写：唯一入口（内核 skill）/ skill 读取 / 契约读取 / 用户钩子（`<项目根>/.sddu-config/<skill>/{before,after}.md`）/ 用户契约覆盖 / 状态读取 / 配置解析（交 `sddu-config`）/ **复制契约**；
- §11 安装范式整节重写：三层（能力层 / 配置层 / 产物层）+ 用户级复用 = 整包复制；
- 版本源 `v6.0.0` → `v6.3.0`；术语「模块指令」→「兄弟 skill」。

### T5 阶段/独立 skill 化（10 个）
- 每个 `SKILL.md` 注入 front-matter（name / description，阶段 skill 注明「通常由 sddu 内核调度」）；
- 权威来源头 `sddu.md（.sddu/sddu.md）` → `内核 skill（../sddu/SKILL.md）`（契约内为 `../../sddu/SKILL.md`）；
- 路径改写：输出模板优先级块 → `用户自定义契约（.sddu-config/<skill>/contracts/…）` + `skill 内置契约（contracts/…）`；
- docs skill：模板库路径 → `contracts/`（相对本 skill）；§8.1「三 Agent 边界」重写为「两个独立流程 skill 边界（7 维度）」；完成协议删除 sddu-tree 死指令；排除表 `.opencode/` / `opencode.json` → `.agents/` / `.sddu-config/` / `workspace/`。

### T6 新增 `sddu-config`（93 行）
8 节：配置三层 / 项目根与配置根解析 / 有效配置视图（优先级 + `[SDDU-CONFIG]` 输出块）/ 钩子文件规范 / 引导式配置访谈（4 问）/ 按需初始化（最小骨架）/ 常见误写校验 / 边界（不改方法论、零新增配置项）。

### T7 配置镜像迁移（20 钩子）
`git mv .sddu-config/modules/<x>/<x>-{before,after}.md → .sddu-config/<x>/{before,after}.md`；注释头保留五要素（作用 / 时机 / 用法 / 留空语义 / 参考）并更新为「兄弟 skill <x> 的 SKILL.md」「由 sddu 内核按 `.sddu-config` 读取」。

### T8 install.sh / install.ps1 重写
`sddu*` skill 组重建（不动宿主其他 skill）· v6.1/v6.2 旧布局迁移（备份 + 废弃 `.sddu/`）· 配置镜像迁移（钩子内容无损）· pre-v6 兜底 · 冲突防护 · 用户区缺失才初始化。

### T9 e2e 重写（62 断言 / 8 组）
能力层结构 + front-matter 合规 · 内核契约（phase/status/13 字段/门禁块/路由表/零平台事实）· 相对引用可解析（60 处）+ 零 `.sddu/` + 零绝对路径 · 钩子镜像/仅注释/五要素 · 安装三分纪律 + 逐字节重装 + 宿主其他 skill 零触碰 · v6.2 迁移（钩子内容保留 + 产物无损 + 备份）· 冲突拒绝 · **复制演练**（12 skill 复制到临时用户级根，内核路由表 11/11 可解析）。

### T10 README / T11 dogfooding / T12 文档回填
README 重写（12 skill 一览 / 项目级与用户级安装 / 三层 / 术语）；本仓 `.sddu/` → `.agents/skills/sddu*`、`.sddu-config` 迁移、`workspace/` 不动；模板与本仓能力层 `diff -r` 逐字节一致。

## 3. 计划外补充（FR-013）

skill 化过程中暴露 v5 时代残留，一并清理（不新增能力，只让 skill 内容自洽）：
1. `@sddu-*` / `@sddu` 调用名 → `sddu-*` / `sddu`（全树 79 处 → 0）；
2. 删除 7 处指向已退役 `sddu-tree` 的死指令块；
3. `state.json` → `state.md`（docs / roadmap / spec / build / plan 读取口径，实改 20+ 处）；
4. docs 扫描排除表平台特定项 → v6 目录（`.agents/` / `.sddu-config/` / `workspace/`）；
5. 输出模板优先级块「插件内置模板」→「skill 内置契约」。

遗留 v5 用语（`Agent` 名词约 60 行、样例命令）不在本特性范围 → 登记 P-046 跟踪。

## 4. 验证

- `node e2e/structure-regression.mjs` → **62 断言全绿**（结构 / front-matter / 内核契约 / 相对引用 / 钩子 / 安装 / 迁移 / 复制演练）；
- 模板 vs 本仓能力层：`diff -r` → IDENTICAL；配置层 → IDENTICAL；
- 残留审计：能力层 `.sddu/` = 0；`@sddu` = 0；`sddu-tree` 仅历史修订行；`state.json` 仅历史修订行；
- 安装隔离演练（临时目录）：新装 → 12 skill 落位；重装 → 配置/产物逐字节不变、宿主其他 skill 零触碰；v6.2 迁移 → 钩子内容保留、产物不动、备份存在；冲突 → 拒绝。

## 5. 偏差与决策记录

| # | 偏差 | 处理 |
|---|---|---|
| D1 | 契约的权威来源头相对深度比阶段 skill 深一层 | 契约内用 `../../sddu/SKILL.md`（e2e 相对引用断言覆盖并放行） |
| D2 | 计划「35 断言」→ 实际 62 断言 | 覆盖 8 组（相对引用 / 复制演练为新增组） |
| D3 | 计划仅改路径 → 实际补充 FR-013 残留清理 | 走 spec v1.1 补充记录，不越界 |
| D4 | `sddu-config` 不铺 20 文件骨架 | 项目级安装仍铺（可发现性），用户级复制由 config skill 按需建（EC-001） |

## 6. 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：13 任务实施记录 + 62 断言验证 + 4 项偏差 | 2026-12-05 | SDDU Build Agent |
