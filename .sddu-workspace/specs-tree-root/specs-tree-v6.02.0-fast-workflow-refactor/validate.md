# 验证策略：specs-tree-v6.02.0-fast-workflow-refactor

> **前置**: spec.md / plan.md · **创建人**: SDDU Validate Agent · 2026-12-05 · v1.0 · 报告见 validate-report.md（build 后）

> **五维度 → 自适应映射**（文档重写类）：§5.1 → 结构断言；§5.2 → 内容一致性；§5.3 → e2e 结构回归；§5.4 → 跳过（无运行时语义，不适用）；§5.5 → 漂移检测。

| # | 验证对象 | 步骤 | 预期 | 维度 |
|---|---|---|---|---|
| V1 | 思维链结构（FR-001） | grep 七阶段名 + 章节序 | §4 含 discovery~validate 七步、前置为主干 | 结构断言 |
| V2 | 四门禁（FR-002） | grep 门禁模板 | G1~G4 模板齐、G4 不可豁免语义在 | 内容一致性 |
| V3 | 护栏平移（FR-003） | 与 git HEAD 旧版逐节文本比对 | 六节语义要素零丢失（阈值数值/禁令条数/EC 覆盖数） | 内容一致性 |
| V4 | 零转写（NFR-002） | 内核定义句逐字扫描 + 引用计数 | 无逐字复述、引用 ≥1 | 内容一致性 |
| V5 | 清残（FR-005/NFR-001） | grep 关键词 | state.json/TREE/.opencode/opencode.json/.dsh/npm/tsc 归零 | 内容一致性 |
| V6 | e2e 全绿（FR-007） | node e2e | exit 0（35 断言） | 结构回归 |
| V7 | dogfooding 一致（FR-007） | diff | .sddu/modules/sddu-fast 与模板逐字节一致 | 结构回归 |
| V8 | 漂移（EC-005 等） | spec git diff + 孤立文件 | spec build 期纯新增；无预期外文件变更 | 漂移检测 |

质量门槛：7 FR 全覆盖（V1~V3、V5~V7）、4 维度各 ≥1。
