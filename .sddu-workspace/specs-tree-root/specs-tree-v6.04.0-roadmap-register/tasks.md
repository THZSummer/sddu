# tasks — v6.04.0-roadmap-register

| ID | 任务 | 规模 | 依赖 | 验证 |
|----|------|------|------|------|
| TASK-001 | 内核 SKILL.md C1 六处编辑（版本注释 / §3 / §4 / §6 / §7） | M | — | 内核 11 小节守恒；文本无平台特定事实 |
| TASK-002 | sddu-roadmap SKILL.md C2 编辑（§1 / §2 / §5.0 新规程 / §5.4.1 豁免 / §7 / §8 / 修订记录） | L | TASK-001 | 8 H2 与 zone 集合不变；新规程引用既有 Step A~D |
| TASK-003 | contracts/roadmap.md 加转化 NOTE（C3） | S | TASK-002 | 模板结构零改动（diff 仅注释行） |
| TASK-004 | 模板 → 仓库 dogfood 同步（skills 组 + 契约） | S | TASK-001~003 | `diff -r` IDENTICAL |
| TASK-005 | e2e 新增 8 断言（C4） | M | TASK-004 | `node e2e/structure-regression.mjs` 全绿 |
| TASK-006 | ROADMAP.md 回填（v6.4.0 / FR-ROADMAP-002 / 修订 / meta） | M | TASK-005 | 行数 ≤600；zone 标记配对完整 |
| TASK-007 | review：逐 FR diff 审查 + review-report.md | M | TASK-006 | C1~C8 全 ✅ |
| TASK-008 | validate：e2e 全绿 + 复跑 + validate-report.md | M | TASK-007 | V1~V6 全 ✅，0 ❌ |
