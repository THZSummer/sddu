# 技术计划：specs-tree-v6.01.0-layout-flat-split

> **文档定位**: SDDU 技术计划 — 变更树 / 文件影响 / ADR 引用 / 验证策略入口  
> **前置依赖**: spec.md（v1.0）、ADR-029、ADR-030  
> **创建人**: SDDU Plan Agent · 2026-12-05 · v1.0

## 1. 方案总览

零运行时件、纯文件迁移（设计态即运行态不变）。三个改动面：
1. **模板树换布局**（结构 mv + 路径改写 sed）；
2. **安装器三分纪律重写**（bash + ps1，含 v6/pre-v6 迁移、冲突防护）；
3. **钩子注释头注入**（20 文件 ×5 行注释）。

## 2. 架构决策

| ADR | 决策 | 状态 |
|---|---|---|
| ADR-029 | 顶层三分平级（方案 A），消除 `.sddu/.sddu` 双段名 | 已采纳 |
| ADR-030 | 钩子注释头 = 功能空文档非空，精化 ADR-011 | 已采纳 |

## 3. 新布局（目标态）

```
sddu-project-template/            # = 用户项目根镜像
├── .agents/skills/sddu/SKILL.md  # 入口索引（随本体更新）
├── .sddu/                        # 本体（删了重建）
│   ├── sddu.md                   # 唯一权威内核（入口）
│   ├── modules/sddu-<stage>/     # ×10 指令 + 31 契约
│   ├── README.md · LICENSE
├── .sddu-config/                 # 用户配置（只读；缺失才建）
│   └── modules/sddu-<stage>/{sddu-<stage>-before.md, -after.md}  # ×10×2，含注释头
└── workspace/                    # 用户产物（缺失才建）
    ├── ROADMAP.md · specs-tree-root/ · docs-tree-root/
```

## 4. install.sh 目标逻辑（伪码）

```
若 TARGET/.sddu 存在 且 不含 sddu.md（非新布局）:
    备份 .sddu → .sddu-migration-backup-<ts>（失败即中止）
    v6 布局: .sddu/workspace/* → workspace/；.sddu/workspace/.sddu-config → .sddu-config/
    pre-v6:  .sddu/* 全部 → workspace/（.sddu-config 子目录 → .sddu-config/）
若 TARGET/workspace 非空 且 无 SDDU 特征(specs-tree-root|ROADMAP.md|docs-tree-root):
    中止 + 提示（FR-004）
本体: rm -rf TARGET/.sddu ; cp 模板/.sddu
索引: cp 模板/.agents/skills/sddu → TARGET/.agents/skills/（仅该子树）
用户区: .sddu-config、workspace 各自 [ -d ] || cp 模板对应目录
```

## 5.1 变更树（文件影响清单）

| # | 路径 | 变更 |
|---|---|---|
| T1 | `sddu-project-template/.sddu/.sddu/*` | mv → `.sddu/*`（本体上提一层） |
| T2 | `sddu-project-template/.sddu/workspace/.sddu-config` | mv → `.sddu-config/`（出产物区） |
| T3 | `sddu-project-template/.sddu/workspace/*` | mv → `workspace/` |
| T4 | 本体 137 行 + 模板 `.agents` 3 行路径引用 | sed：`.sddu/.sddu/`→`.sddu/`；`.sddu/workspace/`→`workspace/`；`workspace/.sddu-config/`→`.sddu-config/` |
| T5 | `scripts/install/install.sh` / `install.ps1` | 三分纪律重写 + v6 迁移 + 冲突防护 |
| T6 | `.sddu-config` 20 钩子文件 | 注释头注入（ADR-030 格式） |
| T7 | `e2e/structure-regression.mjs` | 路径断言 + 钩子「仅注释」断言 + 字节级重装比对 |
| T8 | dogfooding 本仓 | `.sddu/workspace/*`→`workspace/`；`.sddu/` 重建本体；补 `.sddu-config/` |

## 5.2 载体引用不转写核对

- 注释头只写「参考 `.sddu/modules/sddu-<stage>/sddu-<stage>.md`」路径引用，不复述阶段职责全文；
- install 提示语与 e2e 断言消息各为独立表达，不含内核口径转写。

## 6. 风险与缓解

| 风险 | 缓解 |
|---|---|
| 路径改写漏网（137 行 sed） | 改写后全树 grep `.sddu/.sddu`、`workspace/.sddu-config` 归零断言（e2e） |
| sed 误伤（如 `.sddu/sddu.md` 中已有的单段引用） | 仅替换精确串，改写后 diff 抽查 + 计数核对 |
| install 重写引入平台分支 | 保持 bash + 存在性判断；ps1 镜像同逻辑 |
| dogfooding 迁移丢产物 | git 受控（mv 保留历史），迁移前后 find 计数核对 |

## 7. 验证策略入口

见 validate.md（V1~VN：结构断言 / install 三分纪律 / 迁移演练 / 冲突防护 / 钩子仅注释 / 字节级重装 / 路径归零 / dogfooding 一致性）。

## 8. 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：8 变更项 / 2 ADR / 验证策略入口 | 2026-12-05 | SDDU Plan Agent |
