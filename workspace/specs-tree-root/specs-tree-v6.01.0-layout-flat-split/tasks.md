# 任务分解：specs-tree-v6.01.0-layout-flat-split

> **前置依赖**: plan.md（v1.0） · **创建人**: SDDU Tasks Agent · 2026-12-05 · v1.0

| # | 任务 | 复杂度 | 依赖 | 对应 FR/变更项 |
|---|---|:--:|---|---|
| TASK-001 | 模板树换布局：本体上提（`.sddu/.sddu/*`→`.sddu/*`）、`.sddu-config` 出产物区、`workspace` 上提（git mv 保留历史） | M | — | FR-001 / T1~T3 |
| TASK-002 | 路径全量改写：本体 + 模板 .agents（`.sddu/.sddu/`→`.sddu/` 等三串精确替换）+ 改写后归零 grep 核对 | M | TASK-001 | FR-005 / T4 |
| TASK-003 | 钩子注释头注入 ×20（ADR-030 格式，逐 stage 差异化时机描述） | S | TASK-001 | FR-006 / T6 |
| TASK-004 | install.sh 三分纪律重写（本体删重建 / 索引子树 / 用户区缺失才建） | M | TASK-001 | FR-002 / T5 |
| TASK-005 | install.sh v6 + pre-v6 旧布局迁移（备份 + 回滚语义） | M | TASK-004 | FR-003 |
| TASK-006 | install.sh workspace 冲突防护（非 SDDU 特征 → 中止提示） | S | TASK-004 | FR-004 |
| TASK-007 | install.ps1 镜像同逻辑 | M | TASK-004~006 | FR-002~004 |
| TASK-008 | e2e 断言升级：路径切换 / 钩子仅注释 / 字节级重装比对（workspace + .sddu-config 递归哈希） | M | TASK-004 | FR-008 / T7 |
| TASK-009 | dogfooding 本仓迁移：workspace 上提、`.sddu/` 重建本体、补 `.sddu-config/`；前后 find 计数核对 | M | TASK-001~003 | FR-007 / T8 |
| TASK-010 | 全量回归 + 勾稽（模块 10 / 契约 31 / 旧路径归零 / V1~VN 预跑） + build.md | M | 全部 | 验收 |

波次：W1 = TASK-001~003（结构）→ W2 = TASK-004~007（安装器）→ W3 = TASK-008~010（验证与 dogfooding）。
