# review 策略 — v6.04.0-roadmap-register

静态审查策略（产物已完成，报告见 review-report.md）：
1. 逐 FR 对照 spec.md 验收标准与实际 diff；
2. 内核守恒：11 小节 0 增删、phase/status 枚举不变、零平台特定事实；
3. roadmap skill 守恒：H2 = 10、模板 8 H2 / 9 zone 零改动、增量合并机制未被新规程绕开；
4. 软联动语义：无新增阻断场景（[SDDU-GATE-DENY] 路径零新增）、state.md 单一落点不破坏；
5. 文档一致性：build.md 变更清单 ↔ 实际 git diff、ADR-037 论证完整性。
