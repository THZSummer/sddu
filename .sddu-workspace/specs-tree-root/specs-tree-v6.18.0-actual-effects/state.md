---
feature: v6.18.0-actual-effects
featureId: FR-EFFECT-001
name: Validate 实际效果验证
version: v6.18.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
- phase: registered
  timestamp: '2026-12-19T17:39:42+08:00'
  triggeredBy: sddu-roadmap
  comment: 由 PR-035 注册，沿用规划范围。
- phase: discovered
  timestamp: '2026-12-19T17:41:42+08:00'
  triggeredBy: sddu-discovery
  comment: 旧规则同时要求关键项全部达标和非功能项覆盖 80%，容易混淆局部成功与整体交付。
- phase: specified
  timestamp: '2026-12-19T17:41:42+08:00'
  triggeredBy: sddu-spec
  comment: FR-001 以本版路线图的验收依据为准。
- phase: planned
  timestamp: '2026-12-19T17:41:42+08:00'
  triggeredBy: sddu-plan
  comment: 依据用户判据观察结果和禁止的副作用。按证据区分失败、未测、待核实与达标，复测只覆盖受影响部分。
- phase: tasked
  timestamp: '2026-12-19T17:41:42+08:00'
  triggeredBy: sddu-tasks
  comment: 检查返回成功却少交付、延迟、基线缺失、误改和成功对照，以及第 5 项关键约束。
- phase: builded
  timestamp: '2026-12-19T17:44:22+08:00'
  triggeredBy: sddu-build
  comment: 已修订Validate 指令和策略、报告模板，核对安装副本。
- phase: reviewed
  timestamp: '2026-12-19T17:46:05+08:00'
  triggeredBy: sddu-review
  comment: 静态审查通过。检查目标对象与保护对象，区分相对改善和绝对判据。单项关键约束不能被总通过率覆盖。
- phase: validated
  timestamp: '2026-12-19T17:51:32+08:00'
  triggeredBy: sddu-validate
  comment: 本地验证通过，证据见 validate-report.md。
dependencies: []
description: 按约定检查最终实际状态与副作用。区分执行成功、局部成功和目标达成，说明未测范围与延迟效果。
---

# Validate 实际效果验证

## 当前状态

- 阶段：validated（FR-EFFECT-001 · completed）
- 本地验证通过，证据见 validate-report.md。
- 下一步：无（已交付）
- 负责人：SDDU 主会话


## 决策记录

由 PR-035 转化。用户委托连续完成九版，审查和实测由主会话负责，范围限本地。

**定稿标记：✅ 已定稿（2026-12-19）**，见 [验证报告](validate-report.md)。

## 更新时间

- 2026-12-19T17:51:32+08:00 本地验证通过，证据见 validate-report.md。
- 2026-12-19T17:46:05+08:00 静态审查通过。检查目标对象与保护对象，区分相对改善和绝对判据。单项关键约束不能被总通过率覆盖。
- 2026-12-19T17:44:22+08:00 已修订Validate 指令和策略、报告模板，核对安装副本。
- 2026-12-19T17:41:42+08:00 检查返回成功却少交付、延迟、基线缺失、误改和成功对照，以及第 5 项关键约束。
- 2026-12-19T17:41:42+08:00 依据用户判据观察结果和禁止的副作用。按证据区分失败、未测、待核实与达标，复测只覆盖受影响部分。
- 2026-12-19T17:41:42+08:00 FR-001 以本版路线图的验收依据为准。
- 2026-12-19T17:41:42+08:00 旧规则同时要求关键项全部达标和非功能项覆盖 80%，容易混淆局部成功与整体交付。
- 2026-12-19T17:39:42+08:00 由 PR-035 注册，沿用规划范围。
