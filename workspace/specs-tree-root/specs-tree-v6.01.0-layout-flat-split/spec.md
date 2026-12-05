# Feature Specification：specs-tree-v6.01.0-layout-flat-split

> **文档定位**: SDDU 需求规范 — FR/NFR/EC 权威定义  
> **前置依赖**: discovery.md、ROADMAP（PR-018/PR-019/P-043，用户 2026-12-05 拍板）  
> **创建人**: SDDU Spec Agent · 2026-12-05 · v1.0

## 1. 功能需求（FR）

**FR-001 安装范式平级三分**
用户项目根（= `sddu-project-template/` 设计态镜像）为三个平级顶层目录，变更纪律由结构表达：
- `.sddu/` — 本体（`sddu.md` + `modules/` ×10 + README + LICENSE）：可删可重建；
- `.sddu-config/` — 用户配置（`modules/sddu-<stage>/` ×10，钩子 + 契约覆盖）：SDDU 绝不触碰既有内容；
- `workspace/` — 用户产物（ROADMAP 种子 + `specs-tree-root/` + `docs-tree-root/`）：仅在不存在时初始化。
消除 `.sddu/.sddu/` 双段名；`.sddu-config` 移出产物区。

**FR-002 install 三分纪律**
`install.sh`/`install.ps1` 按三句规则执行：① 本体 = 删旧拷新（`.sddu/` 整体重建）；② `.agents/skills/sddu/` 入口索引随本体更新；③ `.sddu-config/` 与 `workspace/` 仅在目标不存在时初始化（**修复存量缺陷：重装覆盖用户区**）。e2e 以字节级比对验证「重装逐字节不变」。

**FR-003 旧布局迁移**
安装器识别两类旧布局并无损迁移（备份 + 回滚语义沿用）：v6 布局（`.sddu/.sddu` + `.sddu/workspace` + `workspace/.sddu-config`）；pre-v6 布局（`.sddu/` 下混放产物）。迁移后：产物入 `workspace/`、配置入 `.sddu-config/`、旧本体废弃重建。

**FR-004 workspace 冲突防护**
目标已存在非 SDDU 的 `workspace/`（非空且不含 SDDU 特征文件如 `specs-tree-root/`）时，安装器中止并明确提示，不覆盖不合并。

**FR-005 路径全量切换**
内核、10 模块指令、31 契约中全部布局引用统一改写（约 137 行）：`.sddu/.sddu/` → `.sddu/`；`.sddu/workspace/` → `workspace/`；`workspace/.sddu-config/` → `.sddu-config/`。SKILL.md 引导路径同步。

**FR-006 钩子注释性引导（PR-019）**
`.sddu-config` 下 20 个钩子文件各含约 5 行注释头：本文件作用 / 读取时机 / 写什么有效 / 留空=默认无钩子 / 参考模块指令路径。正文零生效内容（仅注释）。注释只引用模块路径、不转写内核内容。

**FR-007 dogfooding 同步迁移**
本仓（用户项目视角）迁移到新布局：`.sddu/workspace/*` → `workspace/`；`.sddu/` 重建为本体；补建 `.sddu-config/`（从模板初始化，含注释头）。

**FR-008 e2e 断言升级**
structure-regression.mjs：路径断言切新布局；新增「钩子文件仅注释无生效内容」断言；「重装用户区逐字节不变」由浅层目录名比对升级为递归字节哈希比对。

## 2. 非功能需求（NFR）

- **NFR-001** 零 npm / 零构建 / 零平台分支不变（install 仍为纯 bash + 存在性判断）。
- **NFR-002** 本体零平台事实不变（关键词扫描零命中；注释头同受约束）。
- **NFR-003** 模块/契约计数不变（10 / 31）——本 Feature 纯迁移 + 注释，不增删模块契约。
- **NFR-004** 注释头跨版本稳定（与 ADR-011 精化口径一致：功能空、文档非空）。
- **NFR-005** 迁移零丢失：旧布局用户产物与配置在迁移后逐字节可寻回（备份目录留存）。

## 3. 边界条件（EC）

- **EC-001** 目标同时存在 v6 布局与散置 `workspace/` 目录 → 迁移优先、冲突检测拦截。
- **EC-002** `.sddu-config` 存在但 `workspace` 不存在（及反向） → 各自独立按缺失初始化。
- **EC-003** 本体被用户改过 → 迁移直接废弃重建（本体可再生，用户改动属越界使用，备份目录留底）。
- **EC-004** pre-v6 布局中 `.sddu/` 下存在 `.sddu-config`/`workspace` 子目录 → 整体迁入对应用户区。
- **EC-005** 钩子文件被用户写过内容 → 重装绝不覆盖（FR-002 ③）。
- **EC-006** 空 `.sddu/`（0 文件）或仅部分文件 → 视为非新布局，走迁移分支。

## 4. 验收标准

FR-001~008 全部由 e2e + 结构断言覆盖（见 plan §5）；NFR-005 由迁移演练（临时目录构造 v6 旧布局 → 安装 → diff 备份）覆盖。

## 5. 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：8 FR / 5 NFR / 6 EC | 2026-12-05 | SDDU Spec Agent |
