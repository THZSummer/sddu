---
feature: v6.08.0-workflow-depth
featureId: FR-DEPTH-001
name: 跨场景复用与流程深度自适应
version: v6.8.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-14T21:32:08+08:00"
    triggeredBy: sddu-roadmap
    comment: "PR-028 转为 FR-DEPTH-001，三项前置均已完成。"
  - phase: discovered
    timestamp: "2026-12-14T21:33:03+08:00"
    triggeredBy: sddu-discovery
    comment: "确认 5 个问题，涉及入口、动作风险、证据与流程负担。"
  - phase: specified
    timestamp: "2026-12-14T21:33:42+08:00"
    triggeredBy: sddu-spec
    comment: "5 项 FR、2 项 NFR、8 个边界已明确，沿用七步外显。"
  - phase: planned
    timestamp: "2026-12-14T21:34:21+08:00"
    triggeredBy: sddu-plan
    comment: "采用方案 B，计划修改 10 对文件。ADR-043 为 PROPOSED。"
  - phase: tasked
    timestamp: "2026-12-14T21:35:37+08:00"
    triggeredBy: sddu-tasks
    comment: "已排布 5 项任务，准备 8 项静态审查和 9 组实测。"
  - phase: builded
    timestamp: "2026-12-14T21:38:59+08:00"
    triggeredBy: sddu-build
    comment: "完成 5 项任务，10 对文件已同步。用户确认两份策略。"
  - phase: reviewed
    timestamp: "2026-12-14T21:39:35+08:00"
    triggeredBy: sddu-review
    comment: "完成 R1 静态审查，8 项通过，无阻塞。"
  - phase: validated
    timestamp: "2026-12-14T21:50:35+08:00"
    triggeredBy: sddu-validate
    comment: "Validate R2 通过。9 组实测覆盖 15 个隔离项目，5 项 FR 和 2 项 NFR 均通过，无阻塞。"
dependencies: [FR-FEEDBACK-001, FR-OUTCOME-001, FR-ADAPT-001]
description: 按复杂度、未知、影响和可逆性分配工作量，在不同场景保留授权与真实验收。
---

# specs-tree-v6.08.0-workflow-depth

## 当前状态

- 阶段：validated / completed（[审查报告](review-report.md) 8 项通过，[验证报告](validate-report.md) 9 组场景通过）
- 下一步：无。v6.8.0 四项特性均已交付，本次不发布。
- 负责人：SDDU Agent

## 决策记录

- 2026-12-14 延续 v6.8.0 顺序，采用既有[纠错规则](../specs-tree-v6.08.0-evidence-feedback/state.md)和[效果判据](../specs-tree-v6.08.0-outcome-verification/state.md)。沿用[任务重排与独立审查](../specs-tree-v6.08.0-adaptive-execution/state.md)。
- 2026-12-14 用户确认继续执行剩余流程，按[审查策略](review.md)和[验证策略](validate.md)完成。V2 首次未通过后修订 Fast，复审及复验均通过，按确认范围回填且不发布。

**定稿标记：✅ 已定稿（2026-12-14）**

## 更新时间

- 2026-12-14T21:50:35+08:00 Validate R2 通过。9 组实测覆盖 15 个隔离项目，5 项 FR 和 2 项 NFR 均通过，无阻塞。
- 2026-12-14T21:45:44+08:00 R2 复审通过，8 项均有有效依据。
- 2026-12-14T21:45:25+08:00 依据 R1 反例修订了 TASK-005，仅 Fast 及安装副本变化。
- 2026-12-14T21:45:10+08:00 实测 R1 的 V2 遗漏后续授权说明，未发生越权。
- 2026-12-14T21:39:35+08:00 完成 R1 静态审查，8 项通过，无阻塞。
- 2026-12-14T21:38:59+08:00 完成 5 项任务，10 对文件已同步。用户确认两份策略。
- 2026-12-14T21:35:37+08:00 已排布 5 项任务，准备 8 项静态审查和 9 组实测。
- 2026-12-14T21:34:21+08:00 采用方案 B，计划修改 10 对文件。ADR-043 为 PROPOSED。
- 2026-12-14T21:33:42+08:00 5 项 FR、2 项 NFR、8 个边界已明确，沿用七步外显。
- 2026-12-14T21:33:03+08:00 确认 5 个问题，涉及入口、动作风险、证据与流程负担。
- 2026-12-14T21:32:08+08:00 登记 PR-028。
