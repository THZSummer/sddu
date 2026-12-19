<!-- 权威来源：内核 skill（../SKILL.md）；字段语义以内核 §10 为准、格式以本文件为准，二者双向引用 -->
<!-- 协议状态文件：不开放用户覆盖（对「通用模板化判定标准」的显式例外）——门禁相邻性判定与 roadmap 投影解析均依赖本格式，格式即协议 -->
<!-- sddu:zone 无（本文件非 zone 化产物，为 YAML front-matter + Markdown 正文的直接模板） -->
# state.md 模板 — Feature 状态文件（唯一格式权威）

<!--
  编写期说明（不随产物写出）：
  · 本模板为 state.md 的唯一格式权威；完整流程第 0 阶段由 sddu-roadmap 按本模板初始化一次（front-matter 填实际值 + 正文骨架）。
  · 正文的「当前状态 / 下一步 / 更新时间」由执行 Agent 按完成协议第 3 步与标记命令同步，用户零人工更新（v6.4.1 作者契约）。
  · 初始 phase=registered，status=tracked，phaseHistory 以 sddu-roadmap 触发的 registered 开始。恢复不重复初始化。
  · 调版按内核 §3 更新 version 与正文决策，feature 和目录保留建档时的前缀。
  · YAML 字符串以 @ 开头时加引号，读取异常遵循内核 §8。
  · 定稿标记仅 phase=validated 时出现。
  · <<...>> 为占位符，落盘时全部替换为实际内容；未确定值写 TBD，不留空。
-->

---
feature: <version>-<slug>          # 与目录名 specs-tree-<version>-<slug> 对应
featureId: <FR-xxx>                # 立项编号（唯一，禁止别名 feature_id / metadata.featureId 等新写法）
name: <人类可读名>
version: <vX.Y.Z>                  # 当前规划版本，与路线图版本归属相同，独立于线下发布安排
phase: <registered|discovered|specified|planned|tasked|builded|reviewed|validated>
status: <tracked|completed|suspended|terminated|merged>
depth: <int>                       # 嵌套深度（specs-tree- 出现次数 - 1）
childrens: []                      # 子 Feature 摘要（path/featureName/phase/status）
phaseHistory:                      # 每项：phase/timestamp/triggeredBy/comment；只追加，不重写既有条目
  - phase: <phase>
    timestamp: "<ISO8601>"
    triggeredBy: <skill>
    comment: "<一句话>"
dependencies: []                   # 可选：本 Feature 依赖的其他 feature id
suspendedUntil: <YYYY-MM-DD>       # 可选：仅 status=suspended 有意义
mergedInto: <feature id>           # 可选：status=merged 时必填
description: <一句话摘要>
---

# <<feature 目录名>>

## 当前状态

- 阶段：<<phase>>（<<补充：推进语境或终态说明>>）
- 下一步：<<下一阶段 / 无（终态）>>
- 负责人：<<负责人>>

## 决策记录

- <<可选：用户拍板 / 关键决策；无则整节省略>>

**定稿标记：✅ 已定稿（<<日期>>）**（仅 phase=validated 时保留本行，否则整行省略）

## 更新时间

- <<ISO8601 + 时区>> <<本次动作摘要>>
- <<ISO8601 + 时区>> <<更早动作摘要>>（新条目在上）
