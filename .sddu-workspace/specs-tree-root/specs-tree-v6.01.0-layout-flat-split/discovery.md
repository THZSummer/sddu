---
feature: v6.01.0-layout-flat-split
featureId: FR-LAYOUT-001
name: 安装范式平级三分 + 钩子注释性引导
version: v6.1.0
phase: discovered
status: tracked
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
dependencies: []
description: 安装范式平级三分（.sddu 本体 / .sddu-config 配置 / workspace 产物顶层三分）+ 钩子文件 Linux config 风格注释头引导；v6 大版本内特性版本。
---

# 问题挖掘报告：specs-tree-v6.01.0-layout-flat-split

> **文档定位**: SDDU 问题挖掘 — 发现并定义本 Feature 要解决的问题  
> **前置依赖**: ROADMAP.md（PR-018/PR-019/P-043）  
> **创建人**: SDDU Discovery Agent · 2026-12-05 · v1.0

## 1. 问题定义

**P-A（结构语义）**：现行安装布局把三种变更纪律不同的东西混在两层嵌套里——
`.sddu-config`（用户配置，只读）寄居 `workspace/`（产物区），「workspace = 纯产物」不成立；
本体路径 `.sddu/.sddu/` 双段名重复反直觉。变更纪律靠文档解释而非目录结构表达（P-043）。

**P-B（引导缺失）**：`.sddu-config` 下 10×2 个钩子文件完全为空（0 字节）——用户不知道
文件做什么、何时被读、写什么有效。ADR-011「空钩子非脚手架」解决了「不预设行为」，但把
「零引导」也一并带入了。

## 2. 现状摸底（实测数据）

| 项 | 数据 |
|---|---|
| 模板布局 | `.sddu/.sddu/`（本体）+ `.sddu/workspace/`（含 `.sddu-config` 20 文件 + ROADMAP + docs-tree + specs-tree 种子） |
| `.sddu/.sddu` 路径引用 | 本体区内 137 行、`.agents` 模板 3 行、scripts 9 行、e2e 8 行 |
| install.sh | 单条 `cp -r TEMPLATE/. TARGET/` 纯复制 + 旧布局迁移备份；**重装会覆盖 workspace 同名文件**（e2e 仅浅层目录名比对，未测字节） |
| dogfooding 仓 | `.sddu/workspace/`（ROADMAP/docs/docs-tree/specs-tree，无 `.sddu-config`） |
| 钩子文件 | `find .sddu-config -type f -size +0` = 0（全空） |

## 3. 假设

1. 用户项目根同时存在 `.sddu/`（本体直接展开：`sddu.md` + `modules/` + README + LICENSE）、`.sddu-config/`、`workspace/` 三目录，不与 SDDU 既有语义冲突——除 `workspace/` 裸名外。
2. 钩子文件「全注释、无生效行」可被既有读取方（各阶段入口按需读取）安全忽略，功能上等价于空文件。
3. install 的三分纪律（本体删重建 / 用户区缺失才建）可保持零构建零平台分支，仅增加存在性判断。

## 4. 风险

1. `workspace/` 裸名与 monorepo（pnpm/yarn workspace）、VSCode 习惯冲突 → install 需冲突检测（已有非空非 SDDU workspace 时中止并提示）。
2. 破坏性结构变更：约 160 行路径引用全量改写，漏改即断链（靠 e2e 收口）。
3. 重装覆盖用户区是**存量缺陷**——本次若改 install 逻辑顺带修复，需在验收中明确（不属搭车改动，属本 Feature「三分纪律」的正题）。
4. 注释头 ×20 份是预设内容，需守住「只引导、不行为」边界（ADR 精化 ADR-011）。

## 5. 结论

两个问题均有明确成因与可验证的修复方向，且用户已拍板方案（PR-018 = A 全额平级案；PR-019 = Linux config 风格注释头）。进入 spec 阶段。
