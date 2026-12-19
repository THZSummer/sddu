---
feature: v6.20.0-standalone-skill
featureId: FR-PUBLISH-001
name: 标准 Skill 分发与市场发布准备
version: v6.20.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
- phase: registered
  timestamp: '2026-12-19T23:52:51+08:00'
  triggeredBy: sddu-roadmap
  comment: 从已规划的 PR-016 登记，下一步核实安装问题。
- phase: discovered
  timestamp: '2026-12-19T23:54:37+08:00'
  triggeredBy: sddu-discovery
  comment: 已复现维护工具被列出和只装启动器缺内核的问题。
- phase: specified
  timestamp: '2026-12-19T23:54:37+08:00'
  triggeredBy: sddu-spec
  comment: 确定完整性、唯一入口和资源与项目数据分离三项必达结果。
- phase: planned
  timestamp: '2026-12-19T23:54:37+08:00'
  triggeredBy: sddu-plan
  comment: 确定单目录布局，以当前技能入口定位资源，项目数据仍按当前项目读取。
- phase: tasked
  timestamp: '2026-12-19T23:55:05+08:00'
  triggeredBy: sddu-tasks
  comment: 已安排四项任务及两份策略，安装和恢复限隔离样本。
- phase: builded
  timestamp: '2026-12-20T00:03:18+08:00'
  triggeredBy: sddu-build
  comment: 四项任务已完成并自检，技能包与模板各 46 个文件，等待独立审查。
- phase: reviewed
  timestamp: '2026-12-20T00:04:59+08:00'
  triggeredBy: sddu-review
  comment: 六项审查通过。继续核验实际安装、项目隔离与恢复。
- phase: validated
  timestamp: '2026-12-20T00:16:13+08:00'
  triggeredBy: sddu-validate
  comment: 六项审查、八组本地实测通过。已说明卸载后管理器可能保留的锁记录。
dependencies: []
description: 将完整 SDDU 作为一个自包含技能分发，保留项目配置、档案和两条流程。
---

# 标准 Skill 分发与市场发布准备

## 当前状态

- 阶段：validated（FR-PUBLISH-001 · completed）
- 六项审查、八组本地实测通过。已说明卸载后管理器可能保留的锁记录。
- 下一步：无（已交付）
- 负责人：SDDU 主会话

## 决策记录

由 [PR-016](../../ROADMAP.md#pr-016) 转化。只解决公共市场独立分发所需的结构与路径问题。保留七阶段和 Fast，线下推广与上架另行安排。

**定稿标记：✅ 已定稿（2026-12-20）**，见 [验证报告](validate-report.md)。

## 更新时间

- 2026-12-20T00:16:13+08:00 六项审查、八组本地实测通过。已说明卸载后管理器可能保留的锁记录。
- 2026-12-20T00:13:36+08:00 复核使用指南，沿用原策略。
- 2026-12-20T00:10:47+08:00 记录卸载后的实际文件与管理器清单差异。
- 2026-12-20T00:04:59+08:00 六项审查通过。继续核验实际安装、项目隔离与恢复。
- 2026-12-20T00:03:18+08:00 四项任务已完成并自检，技能包与模板各 46 个文件，等待独立审查。
- 2026-12-19T23:55:05+08:00 已安排四项任务及两份策略，安装和恢复限隔离样本。
- 2026-12-19T23:54:37+08:00 确定单目录布局，以当前技能入口定位资源，项目数据仍按当前项目读取。
- 2026-12-19T23:54:37+08:00 确定完整性、唯一入口和资源与项目数据分离三项必达结果。
- 2026-12-19T23:54:37+08:00 已复现维护工具被列出和只装启动器缺内核的问题。
- 2026-12-19T23:52:51+08:00 从已规划的 PR-016 登记，下一步核实安装问题。
