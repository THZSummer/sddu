# 任务分解：specs-tree-v6.02.0-fast-workflow-refactor

> **前置**: plan.md（v1.0） · **创建人**: SDDU Tasks Agent · 2026-12-05 · v1.0

| # | 任务 | 复杂度 | 依赖 | 对应 FR |
|---|---|:--:|---|---|
| TASK-001 | 重写 sddu-fast.md：思维链主干（§4 七思维步 + 四门禁 + 快进规则） | L | — | FR-001/002 |
| TASK-002 | 护栏平移（§6~§11 六节，语义不变；state.json→state.md 语境；EC 新增 002/003/004） | M | TASK-001 | FR-003/004 |
| TASK-003 | 清残 + 布局对齐（平台引用/TREE/state.json 清零；workspace/ 前缀核对） | S | TASK-001 | FR-005/006 |
| TASK-004 | dogfooding 同步（.sddu/modules/sddu-fast 逐字节一致）+ e2e 全量回归 | S | TASK-001~003 | FR-007 |
| TASK-005 | 产出 build.md + 勾稽（模块 10/契约 31/钩子 20/残留归零） | S | TASK-004 | 验收 |

波次：W1 = TASK-001~003（单文件重写内三步）→ W2 = TASK-004~005（同步与回归）。
