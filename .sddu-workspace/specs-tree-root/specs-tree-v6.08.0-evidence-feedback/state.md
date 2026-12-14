---
feature: v6.08.0-evidence-feedback
featureId: FR-FEEDBACK-001
name: 基于证据的反馈与纠错
version: v6.8.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-13T13:42:49+08:00"
    triggeredBy: sddu-roadmap
    comment: "PR-025 转化为 FR-FEEDBACK-001，关联 P-048。"
  - phase: discovered
    timestamp: "2026-12-13T13:44:33+08:00"
    triggeredBy: sddu-discovery
    comment: "问题挖掘完成。7 个问题、3 个待验证假设、3 项风险。P-048 保持开放。"
  - phase: specified
    timestamp: "2026-12-13T18:30:45+08:00"
    triggeredBy: sddu-spec
    comment: "完成 Spec，覆盖 Q-001 至 Q-007，共 7 项功能需求、3 项非功能需求、8 个边界情境。"
  - phase: planned
    timestamp: "2026-12-13T18:33:46+08:00"
    triggeredBy: sddu-plan
    comment: "完成 Plan。比较 3 个方案，形成 ADR-040（PROPOSED），列明 14 个源文件及对应安装副本。"
  - phase: tasked
    timestamp: "2026-12-13T19:16:18+08:00"
    triggeredBy: sddu-tasks
    comment: "完成 Tasks，8 项任务分为 3 个波次。拟定 11 项静态审查和 13 个实测场景，策略待确认，尚未执行。"
  - phase: builded
    timestamp: "2026-12-13T19:42:14+08:00"
    triggeredBy: sddu-build
    comment: "完成 Build，8 项任务自检通过，14 对文件已同步。尚未正式审查和实测。"
  - phase: reviewed
    timestamp: "2026-12-13T19:49:31+08:00"
    triggeredBy: sddu-review
    comment: "按用户指示执行两份策略。Review R1 静态审查通过 11 项，阻塞 0 项。"
  - phase: validated
    timestamp: "2026-12-13T20:05:47+08:00"
    triggeredBy: sddu-validate
    comment: "Validate R1 通过。13 个场景，26 个隔离项目。7 项 FR 与 3 项 NFR 全部通过，0 个阻塞。"
dependencies: []
description: 梳理新证据与已有判断冲突时，七阶段流程如何纠错、复验并判断是否完成。
---

# specs-tree-v6.08.0-evidence-feedback

## 当前状态

- 阶段：validated / completed（[审查报告](review-report.md) 11 项通过，[验证报告](validate-report.md) 13 个场景通过）
- 下一步：无，本特性已完成。v6.8.0 的其他提案另行跟踪。
- 负责人：SDDU Agent

## 决策记录

- 2026-12-13 按 v6.8.0 里程碑先处理 PR-025。PR-026 至 PR-028 仍为提案。关联问题 [P-048](../../ROADMAP.md#p-048--验证结论与阶段完成条件缺少一致的判定规则) 保持开放。
- 2026-12-13 用户确认继续执行剩余阶段，按 [Review](review.md) 与 [Validate](validate.md) 的 v1.0 策略完成审查和验收。

**定稿标记：✅ 已定稿（2026-12-13）**

## 更新时间

- 2026-12-13T20:05:47+08:00 Validate R1 通过。13 个场景，26 个隔离项目。7 项 FR 与 3 项 NFR 全部通过，0 个阻塞。
- 2026-12-13T19:49:31+08:00 按用户指示执行两份策略。Review R1 静态审查通过 11 项，阻塞 0 项。
- 2026-12-13T19:42:14+08:00 完成 Build，8 项任务自检通过，14 对文件已同步。尚未正式审查和实测。
- 2026-12-13T19:16:18+08:00 完成 Tasks，8 项任务分为 3 个波次。拟定 11 项静态审查和 13 个实测场景，策略待确认，尚未执行。
- 2026-12-13T18:33:46+08:00 完成 Plan。比较 3 个方案，形成 ADR-040（PROPOSED），列明 14 个源文件及对应安装副本。
- 2026-12-13T18:30:45+08:00 完成 Spec，覆盖 Q-001 至 Q-007，共 7 项功能需求、3 项非功能需求、8 个边界情境。
- 2026-12-13T13:44:33+08:00 完成 Discovery，记录证据冲突、纠错与完成判定问题。
- 2026-12-13T13:42:49+08:00 立项登记，保留 PR-025 转化记录。
