---
feature: v6.03.0-skillize
featureId: FR-SKILL-002
name: 能力 Skill 化——内核 + 10 模块 → 12 个平级 skill
version: v6.3.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-05T06:50:00.000Z"
    triggeredBy: sddu
    comment: "v6.3.0 立项（PR-023 转化，FR-SKILL-002；用户 2026-12-05 四项拍板：删 .sddu/、sddu-config 三合一、保留 20 钩子骨架、用户级复制走文档化 cp -r）"
  - phase: discovered
    timestamp: "2026-12-05T06:55:00.000Z"
    triggeredBy: sddu-discovery
    comment: "P1~P5：能力不可发现 / 不可整包复制 / 内核-模块寻址耦合 / 配置无助手 / 口径残留"
  - phase: specified
    timestamp: "2026-12-05T07:00:00.000Z"
    triggeredBy: sddu-spec
    comment: "12 FR / 5 NFR / 5 EC（含可复制性规则与配置镜像）"
  - phase: planned
    timestamp: "2026-12-05T07:05:00.000Z"
    triggeredBy: sddu-plan
    comment: "11 变更项 + ADR-035（平级 skill 化）+ ADR-036（可复制性边界）+ 6 组 e2e 断言设计"
  - phase: validated
    timestamp: "2026-12-05T07:10:00.000Z"
    triggeredBy: sddu-tasks
    comment: "12 任务（L×6 / M×5 / S×1），依赖图 TASK-001 → … → TASK-012"
dependencies: []
description: 把 SDDU 的能力单元从「模块」升级为「平级 skill」——内核 + 10 模块 → 12 个 skill（内核 sddu 与 sddu-xx 并列），新增 sddu-config 配置调度 skill，全部内部引用改 skill 相对路径以保留整包复制能力。
---

# 能力 Skill 化

当前阶段：**validated** · 状态：**tracked**

- 目标：`.sddu/` 退休，能力层 = `.agents/skills/sddu*`（12 个平级 skill）。
- 动因：宿主 skill 机制无法发现模块、用户无法整包复制复用（P-045）。
