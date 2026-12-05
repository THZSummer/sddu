# 任务分解：specs-tree-v6.03.0-skillize

> **创建人**: SDDU Tasks Agent · 2026-12-05 · v1.0

## 依赖图

```
TASK-001（树迁移） ─→ TASK-002（front-matter） ─→ TASK-003（内核三节）
      │                        │
      ├─→ TASK-004（正文路径改写） ─→ TASK-005（契约头改写）
      │
      ├─→ TASK-007（配置镜像迁移）
      └─→ TASK-006（sddu-config 新增，可与 004/005 并行）

TASK-008（install 重写） ← 依赖 001/007 目标布局
TASK-009（e2e 重写）    ← 依赖 001~008 完成后定稿
TASK-010（README）      ← 依赖 002/003
TASK-011（dogfooding）  ← 依赖 001~010
TASK-012（文档 + ROADMAP 回填）← 最后
```

## 任务清单

| # | 任务 | 复杂度 | 对应 FR | 验收要点 |
|---|---|:--:|---|---|
| TASK-001 | 模板树迁移：`.sddu/modules/sddu-X/sddu-X.md` → `.agents/skills/sddu-X/SKILL.md`；契约随迁；`.sddu/sddu.md` → `sddu/SKILL.md`；README/LICENSE → `sddu/`；删除旧索引 `.agents/skills/sddu/SKILL.md` 与 `.sddu/` | L | FR-001/002/004/008 | 12 skill 目录齐；`.sddu/` 归零；git 历史保留（mv） |
| TASK-002 | front-matter 注入：12 个 SKILL.md 加 `name` / `description`（name==目录名；description 含触发场景；阶段 skill 注明「通常由 sddu 内核调度」） | M | FR-001/002/003 | e2e front-matter 合规断言 |
| TASK-003 | 内核 `sddu/SKILL.md` 改写：§4 路由表（skill 名 + `sddu-config` 行）、§9 读取规则（skill 相对 + 项目根 + config 解析）、§11 安装范式（三分新落点 + 用户级复制）；术语「模块」→「skill」；version v6.3.0 | L | FR-002/005/006 | 内核契约（phase 8 / status 5 / 12 字段 / 门禁块）保留；零平台事实 |
| TASK-004 | 阶段/独立 skill 正文路径改写：10 文件 116 处 `.sddu` 引用（含 41 处权威来源头、语义点 fast 4 / docs 5 / spec 1）；跨 skill 引用改 `../sddu-X/...` | L | FR-003/005 | `grep .sddu` 在能力层归零（白名单除外） |
| TASK-005 | 契约随迁 + 权威来源头改写（31 份：`sddu.md（.sddu/sddu.md）` → `内核 skill（../sddu/SKILL.md）`） | M | FR-004/005 | 契约 31；头注释新路径 |
| TASK-006 | 新增 `sddu-config/SKILL.md`：配置三分 / 项目根与配置根解析 / 有效配置视图 / 钩子规范 / 引导式配置 / 按需初始化 / 校验 / 边界 | L | FR-006 | 覆盖 FR-006 六项职责；不改写方法论 |
| TASK-007 | 配置镜像迁移：`.sddu-config/modules/<skill>/<skill>-{before,after}.md` → `.sddu-config/<skill>/{before,after}.md`；注释头（五要素）保留并更新「参考」路径 | M | FR-007 | 钩子 20；仅注释；五要素齐 |
| TASK-008 | `install.sh` / `install.ps1` 重写：`sddu*` 组重建、旧布局迁移（v6.1/v6.2 + pre-v6）、冲突防护、用户区缺失才初始化、提示语 | L | FR-009 | 安装断言 + 迁移内容保留 |
| TASK-009 | `e2e/structure-regression.mjs` 重写（6 组 40+ 断言）：结构 / front-matter / 内核契约 / 相对引用 / 钩子 / 安装 + 迁移 + 复制演练 | L | FR-010 | 全绿 |
| TASK-010 | `sddu/README.md` 更新（安装 / 使用 / 用户级复制 / 术语三分）+ 模板 workspace 核对 | S | FR-012 | 无旧路径残留 |
| TASK-011 | dogfooding 本仓同步：`.sddu/` → `.agents/skills/sddu*`、`.sddu-config` 迁移、`workspace` 不动；与模板逐字节比对 | M | FR-011 | 递归哈希一致 |
| TASK-012 | 文档与回填：build.md / review(+report) / validate(+report) / state 推进 / ROADMAP v26.11.0 交付回填 / 提交推送 | M | FR-012 | 报告全绿；ROADMAP 统计同步 |

| TASK-013 | 退役物残留清理（FR-013）：`@sddu-*` 调用名 → skill 名、删除 sddu-tree 死指令、state.json → state.md、docs 排除表平台化 → v6 目录、插件内置模板 → skill 内置契约 | M | FR-013 | `grep` 残留审计：sddu-tree/state.json 仅历史修订行 |

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：12 任务（L×6 / M×5 / S×1） | 2026-12-05 | SDDU Tasks Agent |
| v1.1 | build 期补充 TASK-013（FR-013 退役物残留清理） | 2026-12-05 | SDDU Tasks Agent |
