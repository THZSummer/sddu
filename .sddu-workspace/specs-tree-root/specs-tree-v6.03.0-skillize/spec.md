# Feature Specification：specs-tree-v6.03.0-skillize

> **创建人**: SDDU Spec Agent · 2026-12-05 · v1.0

## 1. 功能需求（FR）

**FR-001 能力层 = 12 个平级 skill**
用户项目安装后，能力层形态为 `<skills 根>/` 下 12 个**平级**目录：`sddu`（内核）+ `sddu-discovery` / `sddu-spec` / `sddu-plan` / `sddu-tasks` / `sddu-build` / `sddu-review` / `sddu-validate`（7 阶段）+ `sddu-fast` / `sddu-roadmap` / `sddu-docs`（独立流程）+ `sddu-config`（新增）。每个目录含 `SKILL.md`；skill 名 = 目录名 = 路由名。

**FR-002 内核成为 skill**
`sddu/SKILL.md` = 方法论内核（原 `.sddu/sddu.md` 全部内容：三原则 / 两字段状态模型 / 7 阶段文档契约 / 路由表 / 门禁协议 / 完成协议 / 标记命令 / 仪表盘 / 读取规则 / 字段契约 / 安装范式），带 YAML front-matter（name / description）。原 18 行「纯索引」的引导职责与内核合并，索引空壳消除。

**FR-003 阶段/独立 skill 化**
10 个模块正文改写为 `sddu-<name>/SKILL.md`：加 front-matter（name / description，注明「通常由 sddu 内核调度」）+ 权威来源注释（指向 `../sddu/SKILL.md`）+ 原正文（角色 / 执行顺序 / 依赖 / 前置验证 / 工作流 / 护栏全保留）；正文内路径引用按 FR-005 改写。

**FR-004 契约随迁**
31 份契约模板从 `.sddu/modules/sddu-<name>/contracts/` 迁至 `sddu-<name>/contracts/`（内容除权威来源注释外不变），作为 skill 资源由阶段 skill 按需加载。

**FR-005 可复制性规则（核心）**
① 能力层内部一律**相对引用**：skill 间 `../sddu-<name>/SKILL.md`，本 skill 资源 `contracts/<name>.md` / `README.md` / `LICENSE`；
② 项目数据一律**相对项目根**：`.sddu-config/sddu-<skill>/{before,after}.md`、`workspace/specs-tree-root/...`；
③ **零绝对路径、零 `.sddu/` 残留**（迁移脚本与历史文档除外）；
④ 因此把 `sddu*` 目录组整体复制到任意宿主 skills 根（项目级 / 用户级）均可用，无需改写。

**FR-006 新增 sddu-config skill**
`sddu-config/SKILL.md` 承载：① 配置三分与优先级（用户契约覆盖 > 内核契约；before / after 钩子）；② 项目根与配置根解析协议（含缺省值）；③ 有效配置视图读取顺序（供内核 / 阶段 skill 调用）；④ 引导式配置访谈（把团队规范 / 偏好落进对应钩子）；⑤ 按需初始化（用户级安装场景下 `.sddu-config` / `workspace` 缺失时创建骨架）；⑥ 常见误写校验。不新增配置项、不改写方法论。

**FR-007 配置目录镜像布局 + 钩子迁移**
`.sddu-config/modules/sddu-<name>/sddu-<name>-{before,after}.md` → `.sddu-config/sddu-<name>/{before,after}.md`（20 文件）；Linux config 风格注释头（作用 / 时机 / 用法 / 留空语义 / 参考）保留并更新路径引用；旧路径安装升级时**内容无损迁移**（目录 + 文件改名，非丢弃重建）。

**FR-008 `.sddu/` 退役**
模板与本仓删除 `.sddu/` 目录；`README.md`、`LICENSE` 迁入 `sddu/` skill 目录（skill 资源，人读门户）。

**FR-009 install.sh / install.ps1 重写**
① 本体 = 12 个 `sddu*` skill 目录的删除重建（仅 `sddu*` 前缀，宿主内其他 skill 不动）；② 冲突防护（非 SDDU `workspace/` 拒绝）；③ 旧布局迁移：v6.1/v6.2 布局（`.sddu/` + `.sddu-config/modules/...`）→ 新布局（备份 `.sddu/`、迁移钩子内容、迁移 `workspace/`）；pre-v6 兜底；④ 用户区（`.sddu-config` / `workspace`）缺失才初始化、绝不覆盖；⑤ 提示语更新。

**FR-010 e2e 结构回归重写**
覆盖：12 skill 目录与 front-matter 合规（`^[a-z0-9]+(-[a-z0-9]+)*$` / description 非空）；内核契约字段（phase 8 / status 5 / 12 字段）与零平台事实；契约 31 / 钩子 20（仅注释 + 五要素）；相对引用断言（能力层无绝对路径、无 `.sddu/`）；安装三分纪律 + 逐字节重装不变；旧布局迁移（含钩子内容保留）；冲突拒绝；**复制演练**（把 `sddu*` 复制到临时「用户级 skills 根」后，内核能定位所有兄弟 skill）。

**FR-011 dogfooding 同步**
本仓 `.sddu/` → `.agents/skills/sddu*`（12 目录）、`.sddu-config/` 镜像迁移、`workspace/` 不动；模板与本仓能力层逐字节一致。

**FR-012 文档同步**
`sddu/README.md` 更新（安装 / 使用 / 用户级复制 / 术语）；仓库 ROADMAP 交付回填（v6.3.0 已交付、PR-023 转化、issue 关闭、统计同步）。

**FR-013 退役物残留清理（build 期补充，2026-12-05）**
skill 化过程中暴露的 v5 时代残留一并清理（不新增能力，只让 skill 内容自洽）：① skill 调用名 `@sddu-*` / `@sddu` → `sddu-*` / `sddu`（能力以 skill 形式存在，不再有 Agent 调用语法）；② 删除指向已退役 `sddu-tree` 的死指令块（7 处「完成后加载 sddu-tree Skill」）；③ `state.json` → `state.md`（docs / roadmap / spec / build / plan 的读取口径）；④ docs 扫描排除表 `.opencode/` / `opencode.json` → `.agents/` / `.sddu-config/` / `workspace/`；⑤ 输出模板优先级块「插件内置模板」→「skill 内置契约」。遗留的 v5 用语（如 `Agent` 名词、样例命令）不在本特性范围（另立问题跟踪）。

## 2. 非功能需求

- **NFR-001 内核零平台事实**：`sddu/SKILL.md` 不出现具体宿主路径 / 命令（`.agents/skills`、`.opencode`、npm 等）；「skills 根」以宿主约定表述。
- **NFR-002 单一权威**：路径规则只在内核 §9 定义一次；阶段 skill / 契约只引用不复述。
- **NFR-003 计数守恒**：skill 目录 12、契约 31、钩子 20、方法论文本零丢失（四原则 / 7 阶段 / 门禁块 / 完成协议在）。
- **NFR-004 dogfooding 逐字节一致**：模板 `.agents/skills/sddu*` 与本仓同名目录递归哈希一致。
- **NFR-005 迁移零丢失**：旧 `.sddu-config` 钩子内容升级后仍存在（内容比对断言）。

## 3. 边界条件

- **EC-001** 用户仅把 skills 复制到用户级根、项目内无 `.sddu-config` / `workspace`：按缺省配置运行；需要时由 `sddu-config` 初始化骨架。
- **EC-002** 目标 `.agents/skills/sddu` 已存在（重装 / 他版 SDDU）：`sddu*` 前缀整体删除重建（可再生物），宿主其他 skill 零触碰。
- **EC-003** 旧项目升级（v6.1/v6.2）：`.sddu/` 备份后废弃；钩子**内容保留**；产物区不动。
- **EC-004** 宿主 skills 根非 `.agents/skills`：整包复制到该根即可；内部相对引用不依赖根名。
- **EC-005** 用户自定义契约覆盖：`.sddu-config/sddu-<skill>/contracts/<contract>.md` 存在时优先于内核契约。

## 4. 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：12 FR / 5 NFR / 5 EC | 2026-12-05 | SDDU Spec Agent |
| v1.1 | build 期补充 FR-013（退役物残留清理，skill 化过程中暴露） | 2026-12-05 | SDDU Spec Agent |
