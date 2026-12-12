---
feature: v6.07.0-repo-slim
featureId: FR-CLEANUP-001
name: 仓库瘦身——删除历史遗留死文件（docs / examples / 旧 e2e 三片）
version: v6.7.0
phase: registered
status: tracked
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-13T01:40:00+08:00"
    triggeredBy: sddu-roadmap
    comment: "FR 直立立项登记（无 PR 来源）：v6.7.0 仓库瘦身"
dependencies: []
description: 删除 v3~v5 时代遗留的死文件三片（docs 18 件 / examples 26 件 / e2e 旧 jest 三件套），仓库只留活资产
---

# specs-tree-v6.07.0-repo-slim

## 当前状态

- 阶段：registered（立项登记完成，FR 直立无 PR 来源）
- 下一步：discovery（问题清单已通过对齐基本成形：四项删除 + 三处连带改写 + 结构护栏能力缺口 → 可快速过，重心在 spec 验收标准）
- 负责人：SDDU Agent

## 决策记录

- 2026-12-13 用户发起：「删除项目中无用的文件」。摸底：`docs/`（v3 清单 + v5 dsh 文档 + 竞品调研）、`examples/`（旧树形 demo）、`e2e/` 旧 jest 三件套。
- 2026-12-13 与用户逐项对齐，终版删除清单**四项**：
  1. `docs/` 整目录（18 件）；
  2. `examples/` 整目录（26 件）；
  3. `e2e/` **整目录**（5 件：structure-regression.mjs 亦删——用户定调「名为 e2e 实为结构 lint，与项目初期 e2e 愿景已偏离」）；
  4. `scripts/install/` **整目录**（install.sh + install.ps1——安装回归纯手工复制一组两件）。
- 2026-12-13 真 e2e 愿景登记为未立项提案 **PR-024**（agent 驱动全流程验证：新建项目 → 安装 → Agent 自主完成需求 → 验证版本功能；雏形 = /tmp/sddu-test-lab 三 subagent dogfood 实证），与 PR-011（框架级自验证 v7.1.0）同域、待规划期裁决归属。
- 保留面（用户确认）：`.sddu/` 本体、`.sddu-workspace/`、`.sddu-config/`、`sddu-project-template/`、`.agents/skills/`（含 dev-guide / opencode-operator）、`.gitignore`（失效条目顺带清理由 spec 定）。
- 连带改写面：e2e/structure-regression 的结构护栏能力并入 PR-024 提案范围；README 安装节改纯手工复制 + 旧布局迁移说明；薄启动器 install.sh 提示文案改复制指引；ROADMAP / 历史档案中的 e2e 修订记录不回溯（EC-002 先例）。

## 更新时间

- 2026-12-13T01:40:00+08:00 FR 直立立项登记（FR-CLEANUP-001，v6.7.0），ROADMAP 登记行待写入
