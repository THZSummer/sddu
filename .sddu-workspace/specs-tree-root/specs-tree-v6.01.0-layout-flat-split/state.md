---
feature: v6.01.0-layout-flat-split
featureId: FR-LAYOUT-001
name: 安装范式平级三分 + 钩子注释性引导
version: v6.1.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-05T03:30:00.000Z"
    triggeredBy: sddu
    comment: "v6.1.0 立项（PR-018/PR-019 转化，FR-LAYOUT-001/FR-HOOKDOC-001，承接 P-043）"
  - phase: discovered
    timestamp: "2026-12-05T03:35:00.000Z"
    triggeredBy: sddu-discovery
    comment: "问题挖掘完成：2 问题 / 3 假设 / 4 风险"
  - phase: specified
    timestamp: "2026-12-05T03:42:00.000Z"
    triggeredBy: sddu-spec
    comment: "需求规范完成：8 FR / 5 NFR / 6 EC"
  - phase: planned
    timestamp: "2026-12-05T03:48:00.000Z"
    triggeredBy: sddu-plan
    comment: "技术规划完成：8 变更项 + ADR-029/030（方案 A 平级三分、钩子注释头精化 ADR-011）"
  - phase: tasked
    timestamp: "2026-12-05T03:52:00.000Z"
    triggeredBy: sddu-tasks
    comment: "任务分解：10 任务 / 3 波次（W1 结构 → W2 安装器 → W3 验证与 dogfooding）；review/validate 策略文档同步就绪"
  - phase: builded
    timestamp: "2026-12-05T03:58:00.000Z"
    triggeredBy: sddu-build
    comment: "构建完成：模板三分换布局 + 137 行路径改写归零 + 钩子注释头×20 + install 三分纪律（含迁移/冲突防护）+ e2e 35 断言全绿 + dogfooding 迁移"
  - phase: validated
    timestamp: "2026-12-05T04:05:00.000Z"
    triggeredBy: sddu-review
    comment: "R1 审查通过：12 项清单（11 ✅ / 1 ⚠️ / 0 ❌ / 0 阻塞）；追加修复 40 处 v5 遗留失效路径（v6.0.0 漏检）；唯一警告为已知 modules .opencode/ 残留（范围外）"
  - phase: validated
    timestamp: "2026-12-05T04:12:00.000Z"
    triggeredBy: sddu-validate
    comment: "R1 验证通过：V1~V10 实测 14 ✅ / 0 ❌ / 0 阻塞 / 0 漂移；顺带修复重装覆盖用户区与 40+2 处 v5 遗留路径两个存量缺陷"
dependencies: []
description: 安装范式平级三分（.sddu 本体 / .sddu-config 配置 / workspace 产物顶层三分）+ 钩子文件 Linux config 风格注释头引导；v6 大版本内特性版本。
---

# 安装范式平级三分 + 钩子注释性引导

当前阶段：**validated** · 状态：**completed**

安装范式平级三分（.sddu 本体 / .sddu-config 配置 / workspace 产物顶层三分）+ 钩子文件 Linux config 风格注释头引导；v6 大版本内特性版本。

产物：discovery.md / spec.md（8 FR）/ plan.md（8 变更项）/ ADR-029~030 / tasks.md（10 任务）/ review.md（C1~C12）/ validate.md（V1~V10）。
