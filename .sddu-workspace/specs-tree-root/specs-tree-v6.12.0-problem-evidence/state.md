---
feature: v6.12.0-problem-evidence
featureId: FR-DISCOVERY-002
name: Discovery 问题理解能力
version: v6.12.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
- phase: registered
  timestamp: '2026-12-19T17:39:42+08:00'
  triggeredBy: sddu-roadmap
  comment: 由 PR-006 注册，沿用规划范围。
- phase: discovered
  timestamp: '2026-12-19T17:41:42+08:00'
  triggeredBy: sddu-discovery
  comment: 已有先查资料的原则，异常示例仍从一句话直接进入多轮追问。用户猜测可能掩盖真正差异。
- phase: specified
  timestamp: '2026-12-19T17:41:42+08:00'
  triggeredBy: sddu-spec
  comment: FR-001 以本版路线图的验收依据为准。
- phase: planned
  timestamp: '2026-12-19T17:41:42+08:00'
  triggeredBy: sddu-plan
  comment: 先找能区分不同解释的事实。未知原因不影响交付时保留未知，授权仍有缺口时只停相关工作。
- phase: tasked
  timestamp: '2026-12-19T17:41:42+08:00'
  triggeredBy: sddu-tasks
  comment: 用重复订单、错误归因和未知口径核对查证与追问边界。
- phase: builded
  timestamp: '2026-12-19T17:44:22+08:00'
  triggeredBy: sddu-build
  comment: 已修订Discovery 指令与 discovery.md，核对安装副本。
- phase: reviewed
  timestamp: '2026-12-19T17:46:05+08:00'
  triggeredBy: sddu-review
  comment: 静态审查通过。现象、假设、指定做法分别处理。对材料能直接回答的内容没有固定追问轮次。
- phase: validated
  timestamp: '2026-12-19T17:51:32+08:00'
  triggeredBy: sddu-validate
  comment: 本地验证通过，证据见 validate-report.md。
dependencies: []
description: 优先调查现有材料，区分现象、原因、用户目标和指定做法。只追问查不到且会改变行动的事实。
---

# Discovery 问题理解能力

## 当前状态

- 阶段：validated（FR-DISCOVERY-002 · completed）
- 本地验证通过，证据见 validate-report.md。
- 下一步：无（已交付）
- 负责人：SDDU 主会话


## 决策记录

由 PR-006 转化。用户委托连续完成九版，审查和实测由主会话负责，范围限本地。

**定稿标记：✅ 已定稿（2026-12-19）**，见 [验证报告](validate-report.md)。

## 更新时间

- 2026-12-19T17:51:32+08:00 本地验证通过，证据见 validate-report.md。
- 2026-12-19T17:46:05+08:00 静态审查通过。现象、假设、指定做法分别处理。对材料能直接回答的内容没有固定追问轮次。
- 2026-12-19T17:44:22+08:00 已修订Discovery 指令与 discovery.md，核对安装副本。
- 2026-12-19T17:41:42+08:00 用重复订单、错误归因和未知口径核对查证与追问边界。
- 2026-12-19T17:41:42+08:00 先找能区分不同解释的事实。未知原因不影响交付时保留未知，授权仍有缺口时只停相关工作。
- 2026-12-19T17:41:42+08:00 FR-001 以本版路线图的验收依据为准。
- 2026-12-19T17:41:42+08:00 已有先查资料的原则，异常示例仍从一句话直接进入多轮追问。用户猜测可能掩盖真正差异。
- 2026-12-19T17:39:42+08:00 由 PR-006 注册，沿用规划范围。
