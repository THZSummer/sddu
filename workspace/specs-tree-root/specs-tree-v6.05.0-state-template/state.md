---
feature: v6.05.0-state-template
featureId: FR-STATE-002
name: state.md 模板入内核 skill——格式唯一权威
version: v6.5.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-05T18:30:00.000+08:00"
    triggeredBy: sddu
    comment: "v6.5.0 立项（用户 2026-12-05 拍板：状态文件模板放 sddu skill 内、避免格式飘忽不定；方案 A 内置唯一权威、不开放用户覆盖）"
  - phase: discovered
    timestamp: "2026-12-05T18:35:00.000+08:00"
    triggeredBy: sddu-discovery
    comment: "P1~P3：字段契约无载体（凭记忆拼 YAML 产生别名漂移，R-4 回退链为实证）/ 正文骨架无契约 / 格式即协议未显式声明"
  - phase: specified
    timestamp: "2026-12-05T18:40:00.000+08:00"
    triggeredBy: sddu-spec
    comment: "6 FR / 1 NFR / 1 EC（模板=既有契约载体化，13 字段零增删；不开放覆盖）"
  - phase: planned
    timestamp: "2026-12-05T18:45:00.000+08:00"
    triggeredBy: sddu-plan
    comment: "4 变更项：新契约 + 内核 §9/§10 挂接 + e2e +7 断言 + ROADMAP 回填"
  - phase: tasked
    timestamp: "2026-12-05T18:50:00.000+08:00"
    triggeredBy: sddu-tasks
    comment: "4 任务线性依赖"
  - phase: builded
    timestamp: "2026-12-05T18:55:00.000+08:00"
    triggeredBy: sddu-build
    comment: "TASK-001~003：契约落盘 + 内核挂接 + e2e 84✅ + dogfood IDENTICAL"
  - phase: reviewed
    timestamp: "2026-12-05T19:00:00.000+08:00"
    triggeredBy: sddu-review
    comment: "静态审查 6✅/0阻塞（含自证：本 state.md 即模板形状）"
  - phase: validated
    timestamp: "2026-12-05T19:05:00.000+08:00"
    triggeredBy: sddu-validate
    comment: "动态验证 5✅/0❌：e2e 84 全绿、迁移含契约落位断言、双向引用闭环；FR-006 语义 status=completed"
dependencies: []
description: 新增 contracts/state.md 状态文件模板作为格式唯一权威，内核 §9/§10 挂接，协议状态文件对通用模板化规则显式例外。
---

# v6.05.0-state-template

## 当前状态

- 阶段：validated（2026-12-05，FR-006 语义 status=completed）
- 下一步：无（终态）。候选后续：v6.3.1 清 P-046；双真相源结构改版另案。
- 负责人：SDDU Team

## 决策记录

- 用户拍板方案 A：内置唯一权威、不开放用户覆盖（协议状态文件，格式即协议）。

**定稿标记：✅ 已定稿（2026-12-05）**

## 更新时间

- 2026-12-05 19:05 +08:00 交付定稿（validated / completed）
- 2026-12-05 18:30 +08:00 立项
