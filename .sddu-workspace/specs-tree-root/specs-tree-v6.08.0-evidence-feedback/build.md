# 构建报告：基于证据的反馈与纠错

> **文档定位**: FR-FEEDBACK-001 · v6.8.0 · 实施记录与构建自检
> **前置依赖**: [tasks.md](tasks.md)、[plan.md](plan.md) 和 [spec.md](spec.md)
> **创建人**: SDDU Build Agent
> **创建时间**: 2026-12-13
> **版本**: v1.0
> **更新人**: SDDU Build Agent
> **更新时间**: 2026-12-13
> **更新说明**: 按 [ADR-040](ADR-040-evidence-feedback.md) 的方案 B 实施。

## 1. 构建概要

| 维度 | 数值 |
|---|---|
| 完成任务数 | 8 / 8 |
| 复杂度分布 | S × 0，M × 8，L × 0 |
| 新增运行时文件 | 0 |
| 修改文件 | 14 个源文件与 14 个安装副本 |

## 2. 文件变更

每行同时修改同路径的 `sddu-project-template/` 安装副本。流程记录单列在本特性目录，不计入实现文件数。

| 操作 | 文件路径 | 对应任务 | 说明 |
|:--:|---|:--:|---|
| MODIFY | `.sddu/SKILL.md` | TASK-001 | 区分证据与结论，统一修订、复核和相邻推进的条件。 |
| MODIFY | `.sddu/skills/sddu-discovery/SKILL.md` | TASK-002 | 保留目标与旧归因，区分反证、勘误和授权变化。 |
| MODIFY | `.sddu/skills/sddu-spec/SKILL.md` | TASK-002 | 保留目标与旧归因，区分反证、勘误和授权变化。 |
| MODIFY | `.sddu/skills/sddu-plan/SKILL.md` | TASK-003 | 按方案前提和任务依赖复核，保留独立成果。 |
| MODIFY | `.sddu/skills/sddu-tasks/SKILL.md` | TASK-003 | 按方案前提和任务依赖复核，保留独立成果。 |
| MODIFY | `.sddu/skills/sddu-build/SKILL.md` | TASK-004 | 局部修复并记录影响，把上游问题交还原职责单元。 |
| MODIFY | `.sddu/skills/sddu-review/SKILL.md` | TASK-005 | 将策略与静态审查分开，修复阻塞、复审和建议的判断冲突。 |
| MODIFY | `.sddu/skills/sddu-review/contracts/review.md` | TASK-005 | 将策略与静态审查分开，修复阻塞、复审和建议的判断冲突。 |
| MODIFY | `.sddu/skills/sddu-review/contracts/review-report.md` | TASK-005 | 将策略与静态审查分开，修复阻塞、复审和建议的判断冲突。 |
| MODIFY | `.sddu/skills/sddu-validate/SKILL.md` | TASK-006 | 统一最终实测前置和判据，按轮次保留失败及未决依据。 |
| MODIFY | `.sddu/skills/sddu-validate/contracts/validate.md` | TASK-006 | 统一最终实测前置和判据，按轮次保留失败及未决依据。 |
| MODIFY | `.sddu/skills/sddu-validate/contracts/validate-report.md` | TASK-006 | 统一最终实测前置和判据，按轮次保留失败及未决依据。 |
| MODIFY | `.sddu/skills/sddu-fast/SKILL.md` | TASK-007 | 在 G7 复查实际结果，支持会话内更正与日程核对。 |
| MODIFY | `.sddu/README.md` | TASK-008 | 补充接手说明，核对全部源文件与安装副本。 |

## 3. 任务完成清单

| 任务 | 名称 | 复杂度 | 状态 | 对应 FR |
|---|---|:--:|:--:|---|
| TASK-001 | 统一内核中的纠错与推进条件 | M | completed | FR-001、FR-002、FR-003、FR-004、FR-005、FR-006、FR-007、NFR-003 |
| TASK-002 | 区分原因推测与交付承诺 | M | completed | FR-001、FR-002、FR-006、NFR-002 |
| TASK-003 | 按实际依赖修订方案和任务 | M | completed | FR-002、FR-003、FR-006、FR-007 |
| TASK-004 | 让执行错误就地修复，歧义交回原职责单元 | M | completed | FR-001、FR-002、FR-003、FR-006、FR-007 |
| TASK-005 | 分离审查策略、当轮结论和复审 | M | completed | FR-003、FR-004、FR-005、FR-006、NFR-003 |
| TASK-006 | 让最终实测决定能否交付 | M | completed | FR-001、FR-003、FR-004、FR-005、FR-006、FR-007、NFR-002、NFR-003 |
| TASK-007 | 让 Fast 在会话内处理更正并复查 | M | completed | FR-001、FR-002、FR-003、FR-005、FR-006、FR-007、NFR-001、NFR-002、NFR-003 |
| TASK-008 | 说明如何接手并核对安装副本 | M | completed | FR-003、FR-004、FR-005、FR-006、NFR-001、NFR-002、NFR-003 |

**构建自检**　原始版本的 8 组检查均能发现缺项。实施后按 [任务清单 §2](tasks.md#2-任务列表) 执行已完成任务的 PowerShell 检查，8 组通过。逐对检查源文件与安装副本 SHA-256，核对条款及旧指令残留。交付物为 Markdown 指令和契约，无应用编译或 npm 测试套件。

| 自检内容 | 构建观察 |
|---|---|
| 变更范围 | Git 差异与任务归属相符，14 个源文件及对应的 14 个安装副本。源文件合计新增 238 行、移除 585 行。 |
| 安装内容 | 递归比较两处 `.sddu/`，全部 46 个文件的相对路径与 SHA-256 一致。 |
| 结构与引用 | 两侧各 9 个技能头部、4 个契约的标题、占位符和表格列数检查通过。改动文件中 22 个相对文件链接均可解析。 |
| 流程约束 | 检查七阶段顺序、内核同步记录唯一性、策略与报告分离、轮次和场景编号、Fast 的 G1～G7。旧的 G4 实测提示已移除。 |
| 格式 | 首次 `git diff --check` 发现验证报告模板的 3 处行尾空格，两侧同步修正后复跑通过。 |

自检限于文件、结构与指令。未据此判定 Agent 的实际行为或交付效果。未更新发布版本、旧特性、用户配置和路线图。

## 4. 下一步

| 场景 | 操作 |
|---|---|
| 构建完成 | 按已拟定的[审查清单](review.md)，在用户确认策略后进行静态审查。审查有效且[验证策略](validate.md)获确认后，再执行最终实测。 |

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|---|---|---|---|
| v1.0 | 记录本次构建范围及自检结果。 | 2026-12-13 | SDDU Build Agent |
