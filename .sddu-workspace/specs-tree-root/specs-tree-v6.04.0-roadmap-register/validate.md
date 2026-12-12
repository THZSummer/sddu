# validate 策略 — v6.04.0-roadmap-register

动态验证策略（产物已完成，报告见 validate-report.md）：
1. `node e2e/structure-regression.mjs` 全量复跑（含 [2b] 新增 9 断言 + 内核 4 断言）；
2. `diff -r` 模板 ↔ 仓库 skills 组（dogfooding 逐字节一致）；
3. `bash -n scripts/install/install.sh` 语法复核（本 Feature 零改动，防连带回归）；
4. ROADMAP.md zone 标记配对完整性与增量合并兼容性（回填后产物仍可被 Step A 判定为增量更新）；
5. 回填端口首次执行的证据链自检（v6.4.0 行 / entry / 卡片 / 修订行四处一致性）。
