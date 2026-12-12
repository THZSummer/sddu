---
feature: v6.02.1-fast-step-exposure
featureId: FR-FAST-003
name: fast 全步骤外显——七步 G1~G7 双标签（治病流程格式）
version: v6.2.1
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-05T04:40:00.000Z"
    triggeredBy: sddu
    comment: "v6.2.1 立项（PR-021 转化，FR-FAST-003，用户 2026-12-05 体验反馈）"
  - phase: discovered
    timestamp: "2026-12-05T04:43:00.000Z"
    triggeredBy: sddu-discovery
    comment: "问题挖掘完成：四门禁盲区；修复方向三拍板（双标签/G1~G7/可合块不可省）"
  - phase: specified
    timestamp: "2026-12-05T04:46:00.000Z"
    triggeredBy: sddu-spec
    comment: "需求规范完成：6 FR / 4 NFR / 5 EC"
  - phase: planned
    timestamp: "2026-12-05T04:49:00.000Z"
    triggeredBy: sddu-plan
    comment: "技术规划完成：12 变更点 + ADR-033（增补/取代 ADR-031 外显粒度）"
  - phase: validated
    timestamp: "2026-12-05T04:52:00.000Z"
    triggeredBy: sddu-tasks
    comment: "任务分解：3 任务 / 2 波次；review/validate 策略文档就绪"
  - phase: validated
    timestamp: "2026-12-05T04:58:00.000Z"
    triggeredBy: sddu-build
    comment: "构建完成：12 变更点落地（七步双标签 G1~G7 + 可合块不可省 + 禁令/EC 同步 + ADR-033/ADR-031 增补）；222→234 行；e2e 全绿；dogfooding 一致"
  - phase: validated
    timestamp: "2026-12-05T05:05:00.000Z"
    triggeredBy: sddu-review
    comment: "R1 审查通过：C1~C8 全 ✅ / 0 ⚠️ / 0 阻塞；七步双标签齐、快进规则无内隐允许、禁令/EC 同步、ADR-033 与 ADR-031 增补到位"
  - phase: validated
    timestamp: "2026-12-05T05:12:00.000Z"
    triggeredBy: sddu-validate
    comment: "R1 验证通过：V1~V7 实测 7 ✅ / 0 ❌ / 0 阻塞 / 0 漂移；七步双标签结构确认、可合块不可省生效、ADR 增补到位、变更面收敛"
dependencies: []
description: fast 外显粒度由四门禁升级为七步全外显（G1~G7），采用旧版 README「看病流程」双标签格式；可合块不可省，零文档落地不变。
---

# fast 全步骤外显——七步 G1~G7 双标签（治病流程格式）

当前阶段：**validated** · 状态：**completed**

fast 外显粒度由四门禁升级为七步全外显（G1~G7），采用旧版 README「看病流程」双标签格式；可合块不可省，零文档落地不变。

产物：discovery.md / spec.md（6 FR）/ plan.md（12 变更点）/ ADR-033 / tasks.md（3 任务）/ review.md / validate.md。
