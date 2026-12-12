# 审查策略：specs-tree-v6.02.0-fast-workflow-refactor

> **前置**: plan.md（v1.0） · **创建人**: SDDU Review Agent · 2026-12-05 · v1.0 · 报告见 review-report.md（build 后）

## 审查清单（C1~C10）

| # | 审查项 | 判据 |
|---|---|---|
| C1 | 思维链主干结构 | §4 存在且前置；七思维步与内核阶段同名；快进规则明示「门禁不可跳」 |
| C2 | 门禁外显质量 | G1~G4 单行模板齐；G4 不可豁免语义明确（EC-002 对应） |
| C3 | 零转写 | 无内核方法论定义逐字复述；存在指向 sddu.md 的引用；思维步只写执行方式 |
| C4 | 护栏平移完整性 | §6~§11 六节与原 §6~§11 语义逐节比对（任务表/阈值/升级格式/禁令/消歧/错误处理/EC）零丢失 |
| C5 | 清残彻底 | state.json / TREE.md / .opencode / opencode.json 引用归零 |
| C6 | 零平台事实 | 模块关键词扫描零命中（NFR-001） |
| C7 | 布局对齐 | workspace/ 前缀路径全部正确（v6.1.0 布局） |
| C8 | 计数不变 | 模块 10 / 契约 31 / 钩子 20；仅 fast 模块一个文件变更 |
| C9 | dogfooding 一致 | .sddu/modules/sddu-fast 与模板逐字节 diff 一致；e2e 全绿 |
| C10 | 完成协议 | state.md 推进 + phaseHistory 追加 |

维度：规范符合性（C1~C5）、架构一致性（C3/C7/C9）、结构回归（C8）、载体表达（C2/C6/C10）。
