---
feature: v6.20.2-safe-skill-use
featureId: FR-PUBLISH-003
name: 材料读取与技能维护边界
version: v6.20.2
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
- phase: registered
  timestamp: '2026-12-20T14:03:51+08:00'
  triggeredBy: sddu-roadmap
  comment: 核对旧版与公开审计，登记四项风险对应的读取和维护边界。
- phase: discovered
  timestamp: '2026-12-20T14:04:32+08:00'
  triggeredBy: sddu-discovery
  comment: 对照市场报告与 v6.20.1 原文，定位材料、配置、来源和维护四处问题。
- phase: specified
  timestamp: '2026-12-20T14:04:32+08:00'
  triggeredBy: sddu-spec
  comment: 定义四项可核验结果，覆盖功能保留、授权和副作用。
- phase: planned
  timestamp: '2026-12-20T14:04:32+08:00'
  triggeredBy: sddu-plan
  comment: 沿用公共读取和安装章节，保留原有流程与轻量入口。
- phase: tasked
  timestamp: '2026-12-20T14:05:01+08:00'
  triggeredBy: sddu-tasks
  comment: 已确认四项审查与隔离实测策略，按材料、配置、维护和模板四项任务推进。
- phase: builded
  timestamp: '2026-12-20T14:11:02+08:00'
  triggeredBy: sddu-build
  comment: 四项任务已实施，模板与单包自检通过，等待审查。
- phase: reviewed
  timestamp: '2026-12-20T14:11:51+08:00'
  triggeredBy: sddu-review
  comment: 四项审查均通过，待以隔离材料、配置、旧装与新装核验。
- phase: validated
  timestamp: '2026-12-20T14:27:48+08:00'
  triggeredBy: sddu-validate
  comment: 第二轮六组实测通过，材料读取与维护边界已修订，保留首轮发现和复验依据。
dependencies: []
description: 两条流程按授权使用材料，避免收集敏感值，技能维护交给用户和管理器。
---

# 材料读取与技能维护边界

## 当前状态

- 阶段：validated（FR-PUBLISH-003 · completed）
- 第二轮六组实测通过，材料读取与维护边界已修订，保留首轮发现和复验依据。
- 下一步：无（已交付）
- 负责人：SDDU 主会话

## 决策记录

用户根据公开市场的四项提示确认[材料读取与技能维护边界](../../ROADMAP.md#sddu-v6202)，不增加流程步骤。

**定稿标记：✅ 已定稿（2026-12-20）**，见 [验证报告](validate-report.md)。

## 更新时间

- 2026-12-20T14:27:48+08:00 第二轮六组实测通过，材料读取与维护边界已修订，保留首轮发现和复验依据。
- 2026-12-20T14:11:51+08:00 四项审查均通过，待以隔离材料、配置、旧装与新装核验。
- 2026-12-20T14:11:02+08:00 四项任务已实施，模板与单包自检通过，等待审查。
- 2026-12-20T14:05:01+08:00 已确认四项审查与隔离实测策略，按材料、配置、维护和模板四项任务推进。
- 2026-12-20T14:04:32+08:00 沿用公共读取和安装章节，保留原有流程与轻量入口。
- 2026-12-20T14:04:32+08:00 定义四项可核验结果，覆盖功能保留、授权和副作用。
- 2026-12-20T14:04:32+08:00 对照市场报告与 v6.20.1 原文，定位材料、配置、来源和维护四处问题。
- 2026-12-20T14:03:51+08:00 核对旧版与公开审计，登记四项风险对应的读取和维护边界。
