# ADR-035: 能力单元平级 Skill 化（内核即 skill）

> 状态: 已采纳（用户 2026-12-05 拍板） · 关联: PR-023 / FR-SKILL-002 / 精化 ADR-029（三分平级）· 补充 ADR-036（可复制性）

## 背景

v6.0.0 把载体降位为纯文档后，能力单元仍是「内核 `.sddu/sddu.md` + 10 个模块 `.sddu/modules/sddu-<stage>/sddu-<stage>.md`」的私有格式：宿主 skill 机制不可见，用户无法整包复用。用户要求：`modules` 改 `skills`、内部逻辑按 skill 格式写、内核也做成 skill 与 `sddu-xx` 并列、新增 `sddu-config`。

## 决策

1. **能力单元 = 平级 skill**：一个能力 = 一个 `<skills 根>/<name>/SKILL.md` 目录；`name` ∈ {`sddu`, `sddu-config`, `sddu-discovery`…`sddu-validate`, `sddu-fast`, `sddu-roadmap`, `sddu-docs`}，共 12 个；目录名 = skill 名 = 路由名。
2. **内核即 skill**：`.sddu/sddu.md` 的全部内容迁入 `sddu/SKILL.md`，配 front-matter；原「18 行纯索引」取消（索引空壳被内核 skill 取代，消除一级跳转）。
3. **正文即 skill 正文**：阶段指令正文除路径引用外不改写（方法论口径仍只在 `sddu/SKILL.md`，序列零转写不变）；契约作为 skill 资源 `contracts/`。
4. **`.sddu/` 退役**：能力层不再占用项目私有目录；`README.md` / `LICENSE` 作为 `sddu/` skill 资源（人读门户）。
5. **配置镜像**：`.sddu-config/<skill>/{before,after}.md` 与能力层 skill 名一一镜像；旧 `.sddu-config/modules/` 路径迁移。
6. **三层回归三分**：能力层（skills 组）/ 配置（`.sddu-config`）/ 产物（`workspace`）——仍是 ADR-029 的「三分平级」，只是「本体」的落点由 `.sddu/` 换成 skills 组。

## 后果

- 宿主可发现 12 个能力，用户可按需触发或由内核调度；
- `sddu-config` 成为配置的唯一入口（解析协议 + 引导 + 按需初始化）；
- 列表噪声上升（12 条 description）→ 以「通常由 sddu 内核调度」措辞抑制误触发；
- 所有旧路径引用（102 处）必须一次改净，否则出现「skill 化不彻底」的双轨；
- 迁移必须内容保留（钩子 / 产物），不可重装即丢。

## 备选方案

- **B 保留 `.sddu/` 仅存 README/LICENSE**（四顶层）：多一个弱载体，且与「本体 = skills 组」语义分裂 → 否决（用户选 A）。
- **C `.sddu/skills/` 为包根 + 软链到 skills 根**：破坏跨平台（Windows）与宿主发现 → 否决。
