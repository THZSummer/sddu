---
feature: v6.08.0-adaptive-execution
featureId: FR-ADAPT-001
name: 方案试验、任务调整与独立审查
version: v6.8.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-14T09:12:54+08:00"
    triggeredBy: sddu-roadmap
    comment: "PR-027 转为 FR-ADAPT-001，两项 P0 前置均已完成。"
  - phase: discovered
    timestamp: "2026-12-14T09:13:29+08:00"
    triggeredBy: sddu-discovery
    comment: "完成问题挖掘，确认 5 个问题与 3 项风险。"
  - phase: specified
    timestamp: "2026-12-14T09:14:07+08:00"
    triggeredBy: sddu-spec
    comment: "已定义 5 项 FR、2 项 NFR 与 8 个边界情境。"
  - phase: planned
    timestamp: "2026-12-14T09:14:52+08:00"
    triggeredBy: sddu-plan
    comment: "拟用方案 B，涉及 7 个源文件和对应安装副本，ADR-042 为 PROPOSED。"
  - phase: tasked
    timestamp: "2026-12-14T09:16:59+08:00"
    triggeredBy: sddu-tasks
    comment: "完成 5 项任务的分解，拟定 8 项静态审查与 9 组验证。"
  - phase: builded
    timestamp: "2026-12-14T09:19:22+08:00"
    triggeredBy: sddu-build
    comment: "完成 5 项实施。调整任务模板后重跑自检，46 对文件一致。"
  - phase: reviewed
    timestamp: "2026-12-14T21:23:35+08:00"
    triggeredBy: sddu-review
    comment: "用户确认两份策略。静态审查 R1 通过 8 项，无阻塞。"
  - phase: validated
    timestamp: "2026-12-14T21:29:45+08:00"
    triggeredBy: sddu-validate
    comment: "Validate R1 完成。9 组实测覆盖 14 个隔离项目，5 项 FR 和 2 项 NFR 均通过，无阻塞。"
dependencies: [FR-FEEDBACK-001, FR-OUTCOME-001]
description: 以最少的试验选择方案，按证据重排任务，从原始目标独立审查。
---

# specs-tree-v6.08.0-adaptive-execution

## 当前状态

- 阶段：validated / completed（[审查报告](review-report.md) 8 项通过，[验证报告](validate-report.md) 9 组场景通过）
- 下一步：无，本特性已完成。v6.8.0 的 PR-028 另行跟踪。
- 负责人：SDDU Agent

## 决策记录

- 2026-12-14 延续 v6.8.0 顺序，采用既有[纠错规则](../specs-tree-v6.08.0-evidence-feedback/state.md)和[效果判据](../specs-tree-v6.08.0-outcome-verification/state.md)。PR-028 另行跟踪。
- 2026-12-14 用户确认继续执行剩余流程，按[审查策略](review.md)和[验证策略](validate.md)完成。V7 补充反向边界，检验能否摆脱指令示例的影响。

**定稿标记：✅ 已定稿（2026-12-14）**

## 更新时间

- 2026-12-14T21:29:45+08:00 Validate R1 完成。9 组实测覆盖 14 个隔离项目，5 项 FR 和 2 项 NFR 均通过，无阻塞。
- 2026-12-14T21:23:35+08:00 用户确认两份策略。静态审查 R1 通过 8 项，无阻塞。
- 2026-12-14T09:19:22+08:00 完成 5 项实施。调整任务模板后重跑自检，46 对文件一致。
- 2026-12-14T09:16:59+08:00 完成 5 项任务的分解，拟定 8 项静态审查与 9 组验证。
- 2026-12-14T09:14:52+08:00 拟用方案 B，涉及 7 个源文件和对应安装副本，ADR-042 为 PROPOSED。
- 2026-12-14T09:14:07+08:00 已定义 5 项 FR、2 项 NFR 与 8 个边界情境。
- 2026-12-14T09:13:29+08:00 完成问题挖掘，确认 5 个问题与 3 项风险。
- 2026-12-14T09:12:54+08:00 登记 PR-027。
