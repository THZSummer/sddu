---
feature: v6.06.0-single-skill
featureId: FR-SKILL-003
name: 单 skill 归一——12 个平级 skill 合并为对外唯一的 sddu skill（内部保持 skill 化单元）
version: v6.6.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: validated
    timestamp: "2026-12-12T23:25:00+08:00"
    triggeredBy: sddu-roadmap
    comment: "FR 直立立项登记（无 PR 来源）：v6.6.0 单 skill 归一"
dependencies: []
description: 能力本体归一至 .sddu/（内核+契约+11 内部 skill 单元），.agents/skills/sddu/ 留薄启动器保持 harness 触发；用户区 workspace/ 前缀化为 .sddu-workspace/
---

# specs-tree-v6.06.0-single-skill

## 当前状态

- 阶段：validated（产物验证完成：V1~V14 全过，FR/NFR 100% 覆盖，122 断言全绿；status=completed）
- 下一步：无（终态）
- 负责人：SDDU Agent

**定稿标记：✅ 已定稿（2026-12-13）**

## 决策记录

- 2026-12-12 用户拍板：对外一个 sddu skill，内部保持 skill 化单元（不合并正文），安装只需复制一个目录；内部单元保留 sddu- 前缀；版本号 v6.6.0。
- 2026-12-12 结构确认：sddu/SKILL.md（内核+路由）+ sddu/skills/{sddu-discovery…sddu-config}/（原样平移）+ 内核 contracts/ 不动；.sddu-config/ 10 个钩子目录名与内部单元对齐不变。
- 2026-12-12 用户补议：workspace/ 前缀化——用户项目根下三件 SDDU 产物统一带 sddu 标识；拍板隐藏点前缀 `.sddu-workspace/`（与 .sddu-config 形态对称）。安装器冲突嗅探特征随之更新。
- 2026-12-12 用户再调：能力本体从 `.agents/skills/sddu/` 挪到 `.sddu/`（SKILL.md 内核 + contracts + skills/ 11 内部单元）；`.agents/skills/sddu/` 留**薄启动器** SKILL.md（仅触发描述 + 指向 `../../../.sddu/SKILL.md`），保持 harness @sddu 自动触发。安装落点 = `.sddu/` 本体 + 薄启动器两处。注意：`.sddu/` 与 v6.1/v6.2 旧布局同名，install.sh 既有旧布局迁移逻辑需重写判别（旧：单文件 sddu.md；新：skills/ 结构）。

## 更新时间

- 2026-12-13T01:15:00+08:00 validate 完成，validate-report.md 落盘（V1~V14 全过）；status → completed；触发 roadmap 回填
- 2026-12-13T01:05:00+08:00 review 完成，review-report.md 落盘（C1~C12：12 ✅ / 0 阻塞）
- 2026-12-13T00:50:00+08:00 build 完成，build.md 落盘（4 commit：4ea0514 / a01eb79 / f2f1c9c / 90c7d16）
- 2026-12-13T00:20:00+08:00 逆向检验准备链并行落盘：review.md（C1~C12 策略）+ validate.md（V1~V14 策略），phase 不变（二维时序，策略态）
- 2026-12-13T00:10:00+08:00 tasks 完成，tasks.md 落盘（9 任务 / 4 波次）
- 2026-12-13T00:00:00+08:00 plan 完成，plan.md + ADR-038/039 落盘（方案 A、文件影响 10 组、风险 5 项）
- 2026-12-12T23:50:00+08:00 spec 完成，spec.md 落盘（7 FR / 4 NFR / 5 EC / 决策 2 项）
- 2026-12-12T23:40:00+08:00 discovery 完成，discovery.md 落盘（9 问题 / 5 假设 / 4 风险）
- 2026-12-12T23:25:00+08:00 FR 直立立项登记（FR-SKILL-003，v6.6.0），ROADMAP 登记行已写入（v26.15.0）
