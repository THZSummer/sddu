# 审查策略：specs-tree-v6.02.2-fast-exposure-linebreak

> **创建人**: SDDU Review Agent · 2026-12-05 · v1.0

| # | 审查项 | 判据 |
|---|---|---|
| C1 | 逐行规则在 | §4.0 含「每行独立成段/硬分段/禁止串联」 |
| C2 | 格式纪律同步 | §4.8 含逐行硬分段与串联禁令 |
| C3 | EC 同步 | EC-002 语义为连续输出但逐行 |
| C4 | ADR 增补 | ADR-034 在；ADR-033 指向 |
| C5 | 一致性 | dogfooding 逐字节一致；e2e 全绿 |
| C6 | 完成协议 | state 推进 + phaseHistory |
