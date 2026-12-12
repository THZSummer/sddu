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
- 下一步：discovery（逐文件清点三片候选 + 判定标准确立：何为「无用」——无引用 / 被取代 / 纯历史记录）
- 负责人：SDDU Agent

## 决策记录

- 2026-12-13 用户发起：「删除项目中无用的文件」。摸底结果：`docs/`（v3 检查清单 + v5 dsh 文档 + 4 份竞品调研，末次改动 2026-09-27）、`examples/`（旧树形模型 demo，末次 2026-06-13）、`e2e/` 旧三件套（multi-feature.test.ts + jest.config.ts + e2e/scripts/*.sh，末次 2026-06-21，仓库已无 package.json，jest 体系名存实亡）。
- 边界初判：`.sddu-workspace/`（458 件特性档案）与 `.sddu/`、`sddu-project-template/` 为活资产不动；`e2e/structure-regression.mjs`（122 断言）与 `sddu-workflow.test.ts` 的去留（后者 EC-004 已知降级态）交 discovery 判定。

## 更新时间

- 2026-12-13T01:40:00+08:00 FR 直立立项登记（FR-CLEANUP-001，v6.7.0），ROADMAP 登记行待写入
