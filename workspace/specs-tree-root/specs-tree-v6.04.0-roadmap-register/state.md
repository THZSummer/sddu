---
feature: v6.04.0-roadmap-register
featureId: FR-ROADMAP-002
name: roadmap 软联动——立项登记端口接入主流程
version: v6.4.0
phase: validated
status: completed
depth: 0
childrens: []
phaseHistory:
  - phase: registered
    timestamp: "2026-12-05T17:20:00.000+08:00"
    triggeredBy: sddu
    comment: "v6.4.0 立项（用户 2026-12-05 拍板方案 A 软联动：roadmap 升格为阶段 0 立项承载 skill、PR→FR 转化协议化、validated 后回填触发、无 ROADMAP 警告不阻断、phase 枚举不变）"
  - phase: discovered
    timestamp: "2026-12-05T17:30:00.000+08:00"
    triggeredBy: sddu-discovery
    comment: "P1~P5：阶段0无承载skill / PR→FR转化无协议 / 交付后回填手工 / 版本锚定缺位 / 标记后投影滞后；根因=触发时机与端口缺位"
  - phase: specified
    timestamp: "2026-12-05T17:40:00.000+08:00"
    triggeredBy: sddu-spec
    comment: "8 FR / 5 NFR / 4 EC（软联动语义：全部提示不阻断，phase 枚举 8 值不变）"
  - phase: planned
    timestamp: "2026-12-05T17:50:00.000+08:00"
    triggeredBy: sddu-plan
    comment: "5 变更项 + ADR-037（软联动而非阶段化：聚合层级 / 单向性 / 投影机制三论证）+ 三端口设计（登记 / 回填 / 零即时写）"
  - phase: tasked
    timestamp: "2026-12-05T18:00:00.000+08:00"
    triggeredBy: sddu-tasks
    comment: "8 任务（L×1 / M×5 / S×2），TASK-001→…→TASK-008 线性依赖"
  - phase: builded
    timestamp: "2026-12-05T18:10:00.000+08:00"
    triggeredBy: sddu-build
    comment: "TASK-001~005 完成：内核 5 处编辑 + roadmap skill 7 处编辑 + 契约 NOTE + 模板同步（diff IDENTICAL）+ e2e 74✅/0❌"
  - phase: reviewed
    timestamp: "2026-12-05T18:25:00.000+08:00"
    triggeredBy: sddu-review
    comment: "静态审查 10✅/0阻塞：内核与 roadmap 结构守恒、软联动零阻断、两卡例外显式收窄"
  - phase: validated
    timestamp: "2026-12-05T18:35:00.000+08:00"
    triggeredBy: sddu-validate
    comment: "动态验证 8✅/0❌/0漂移：e2e 74 全绿、dogfood IDENTICAL、回填端口首次执行证据链六处一致；FR-006 语义 status=completed"
dependencies: []
description: 将 sddu-roadmap 的登记端口接入主流程与 register 对应（软联动），补齐阶段 0 承载 skill，闭环 PR→FR 转化与交付后回填两个手工断点。
---

# v6.04.0-roadmap-register

## 当前状态

- 阶段：validated（2026-12-05，FR-006 语义 status=completed）
- 下一步：无（终态）。候选后续：v6.3.1 清 P-046（v5 用语与旧插件文档残留），或 v7 质量闭环。

## 决策记录

- 用户三选一拍板：A 软联动（推荐项）；B 硬门禁与 C 新增 phase 被否（论证留档 ADR-037）。
- 验证：e2e 74 ✅ / 0 ❌；review 10 ✅ / 0 阻塞；validate 8 ✅ / 0 ❌ / 0 漂移；ROADMAP v26.12.0 回填（回填端口首次执行）。

**定稿标记：✅ 已定稿（2026-12-05）**

## 更新时间

- 2026-12-05 18:35 +08:00 交付定稿（validated / completed）
- 2026-12-05 17:20 +08:00 立项
