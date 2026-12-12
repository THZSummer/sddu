# ADR-036: 能力层可复制性边界（相对引用 + 项目根解析）

> 状态: 已采纳（用户 2026-12-05 拍板「保留整套复制到用户目录的可能」） · 关联: PR-023 / FR-SKILL-002 / 依赖 ADR-035

## 背景

skill 化的收益不止「宿主可发现」，还有**可移植**：用户应能把整套 SDDU（12 个 skill 目录）复制到自己的 skills 根（用户级 / 另一个项目 / 另一个宿主）直接使用。若能力层内部出现绝对路径或项目私有路径，复制即失效。

## 决策

**两层路径纪律，零绝对路径：**

1. **能力层内部**（skill ↔ skill、skill ↔ 自己的资源）：
   - 兄弟 skill：`../<skill-name>/SKILL.md`
   - 自身资源：`contracts/<contract>.md`、`README.md`、`LICENSE`
   - 只用相对路径，**不出现**宿主根名（`.agents/skills` 等）与项目路径。
2. **项目数据**（所有 skill 共享）：
   - 用户钩子：`<项目根>/.sddu-config/<skill-name>/{before,after}.md`
   - 契约覆盖：`<项目根>/.sddu-config/<skill-name>/contracts/<contract>.md`
   - 产物：`<项目根>/workspace/specs-tree-root/...`、`<项目根>/workspace/ROADMAP.md`
   - **项目根 = 当前工作目录**（cwd）；不做向上查找（零魔法，避免与多项目/嵌套项目歧义）。配置解析协议由 `sddu-config` skill 承载。
3. **复制契约**：把 `sddu*` 目录组整体复制到任意 skills 根即可运行；项目数据可选（缺失 = 缺省配置，需要时由 `sddu-config` 按需初始化，见 EC-001）。

## 后果

- 用户级安装 = 纯复制（文档化 `cp -r`），零安装脚本、零路径改写；
- 内核零平台事实（NFR-001）与可复制性互相支撑：能力不认宿主，只认「相对自身」与「相对项目根」；
- 代价：项目根固定为 cwd → 在 monorepo 子目录运行时需显式 `cd` 到项目根；记录为已知约束（由 `sddu-config` 提示）。

## 备选方案

- **B 项目根向上查找（找 `.sddu-config` / `workspace`）**：便利但引入歧义与隐式状态 → 否决（零魔法优先）。
- **C 安装时把路径改写为绝对路径**：复制即失效，且产生「设计态 ≠ 运行态」→ 否决。
