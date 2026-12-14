# 构建报告：跨场景复用与流程深度自适应

> **文档定位**: FR-DEPTH-001 · v6.8.0 · 构建报告
> **前置依赖**: [规格](spec.md)、[计划](plan.md)、[任务](tasks.md)
> **创建人**: SDDU Build Agent
> **创建时间**: 2026-12-14
> **版本**: v1.1
> **更新人**: SDDU Build Agent
> **更新时间**: 2026-12-14
> **更新说明**: 按 V2 反例修正 Fast 只读评估的授权说明，保持其他任务及范围。

## 1. 构建概要

| 维度 | 数值 |
|---|---|
| 完成任务数 | 5 / 5 |
| 复杂度分布 | S×0 / M×5 / L×0 |
| 新增文件 | 0 个运行文件 |
| 修改文件 | 10 个源文件及 10 个安装副本 |

与 PR-027 完成时相比，源文件合计减少 17 行。未增加评分表、运行依赖、路径、阶段或审批。

## 2. 文件变更

| 操作 | 文件路径 | 对应任务 | 说明 |
|---|---|---|---|
| MODIFY | `.sddu/SKILL.md` | TASK-001 | 内核 §4 统一路由与深度选择，保留 §4.1 和 §6 约束。 |
| MODIFY | `sddu-project-template/.sddu/SKILL.md` | TASK-001 | 对齐同路径源文件。 |
| MODIFY | `.sddu/skills/sddu-discovery/SKILL.md` | TASK-002 | Discovery 按关键未知选择调查范围，已有材料充分就停止。 |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-discovery/SKILL.md` | TASK-002 | 对齐同路径源文件。 |
| MODIFY | `.sddu/skills/sddu-spec/SKILL.md` | TASK-002 | Spec 按交付对象确定证据，避免让用户填写流程模板。 |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-spec/SKILL.md` | TASK-002 | 对齐同路径源文件。 |
| MODIFY | `.sddu/skills/sddu-plan/SKILL.md` | TASK-003 | Plan 按实际对象说明影响和恢复办法。 |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-plan/SKILL.md` | TASK-003 | 对齐同路径源文件。 |
| MODIFY | `.sddu/skills/sddu-tasks/SKILL.md` | TASK-003 | Tasks 用适合领域的对象、验收方法和工作量安排步骤。 |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-tasks/SKILL.md` | TASK-003 | 对齐同路径源文件。 |
| MODIFY | `.sddu/skills/sddu-build/SKILL.md` | TASK-004 | Build 在既有自检中纳入资料、日程等非代码成果。 |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-build/SKILL.md` | TASK-004 | 对齐同路径源文件。 |
| MODIFY | `.sddu/skills/sddu-review/SKILL.md` | TASK-004 | Review 按实际约束选择静态检查，独立审查结论。 |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-review/SKILL.md` | TASK-004 | 对齐同路径源文件。 |
| MODIFY | `.sddu/skills/sddu-validate/SKILL.md` | TASK-004 | Validate 用实际使用方式判定，区分未测、不适用和未受托的结果。 |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-validate/SKILL.md` | TASK-004 | 对齐同路径源文件。 |
| MODIFY | `.sddu/skills/sddu-fast/SKILL.md` | TASK-005 | Fast 扩展轻任务示例，按风险处理边界，保留七行和实际回读。 |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-fast/SKILL.md` | TASK-005 | 对齐同路径源文件。 |
| MODIFY | `.sddu/README.md` | TASK-005 | 在使用说明中展示同一问题的轻量处理与完整跟踪。 |
| MODIFY | `sddu-project-template/.sddu/README.md` | TASK-005 | 对齐同路径源文件。 |

按上表源文件顺序，再按相同顺序列安装副本。每项相对路径（正斜杠）、英文冒号、文件 SHA-256 小写十六进制和 LF 拼接后，对 UTF-8 全文计算 SHA-256 得 `8d2cc45280cb3acbafa31a7ff7f30ba9f586cb6da793aa221f9fa67d64b9138d`。

## 3. 任务完成清单

| 任务 | 名称 | 复杂度 | 状态 | 对应 FR |
|---|---|---|---|---|
| TASK-001 | 统一入口与投入判断 | M | completed | FR-001、FR-002、FR-004、FR-005、NFR-001、NFR-002 |
| TASK-002 | 按已知事实界定委托 | M | completed | FR-001、FR-002、FR-003、NFR-001 |
| TASK-003 | 按实际对象安排工作 | M | completed | FR-001、FR-003、FR-004、NFR-001 |
| TASK-004 | 按委托交付并核验 | M | completed | FR-002、FR-003、FR-004、FR-005、NFR-002 |
| TASK-005 | 落实 Fast 边界与使用指引 | M | completed | FR-001、FR-002、FR-003、FR-004、FR-005、NFR-001、NFR-002 |

执行清单内 5 组 PowerShell 自检，全通过。比对完整安装，46 对文件字节一致。检查七阶段与 G1～G7 仍在，删除一律要求用户填模板、文件路径和脚本的旧指令。独立复算 10/200 和 10/100 区分 5% 与 10%，核对时段包含及相接的边界。git diff --check 通过。

TASK-005 修订。R1 的只读排班答复未点明发布权限。Fast 第 117 行改为对高影响只读评估说明受影响对象、恢复办法和另需授权的动作，沿用现有回复，不要求用户先确认评估。只更新该行及其安装副本，净行数不变。复跑全部 5 组自检与 46 对文件比较通过。按 §2 相同算法，修订后摘要为 `ce59297a6489a396543efef481ec9491a20fea73c8a1b492eeb278060ba5f83b`。

## 4. 下一步

| 场景 | 操作 |
|---|---|
| 用户已确认两份策略 | 先按[审查策略](review.md)判断本轮成果，再按[验证策略](validate.md)执行实际任务。 |

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|---|---|---|---|
| v1.0 | 完成 10 对文件改动和自检。 | 2026-12-14 | SDDU Build Agent |
| v1.1 | 按 V2 反例修正 Fast 只读评估的授权说明，保持其他任务及范围。 | 2026-12-14 | SDDU Build Agent |
