# 技术计划：specs-tree-v6.03.0-skillize

> **文档定位**: SDDU 技术计划 — 变更树 / 文件影响 / ADR 引用 / 验证策略入口  
> **前置依赖**: spec.md（v1.0）、ADR-035、ADR-036  
> **创建人**: SDDU Plan Agent · 2026-12-05 · v1.0

## 1. 方案总览

零运行时件、纯载体形态迁移（设计态即运行态不变）。四个改动面：
1. **模板树重排**：`.sddu/` → 12 个 skill 目录（git mv 保历史 + 逐文件 front-matter 注入 + 路径改写）；
2. **内核重写**：§4 路由表 / §9 读取规则 / §11 安装范式三节改写 + 术语「模块」→「skill」；
3. **配置镜像迁移**：`.sddu-config/modules/<skill>/<skill>-{before,after}.md` → `.sddu-config/<skill>/{before,after}.md`；
4. **安装器 + e2e 全量改写**（含旧布局迁移与复制演练）。

## 2. 架构决策

| ADR | 决策 | 状态 |
|---|---|---|
| ADR-035 | 能力单元平级 skill 化（12 skills，内核即 skill，`.sddu/` 退役，配置镜像） | 已采纳 |
| ADR-036 | 可复制性边界：能力层相对引用 + 项目数据项目根 + 零绝对路径 | 已采纳 |

## 3. 目标布局（模板 = 用户项目根镜像）

```
sddu-project-template/
├── .agents/skills/                  # 能力层（唯一本体；可整包复制）
│   ├── sddu/                        # 内核 skill
│   │   ├── SKILL.md                 # 方法论内核（原 .sddu/sddu.md）
│   │   ├── README.md                # 人读入门（原 .sddu/README.md）
│   │   └── LICENSE
│   ├── sddu-discovery/{SKILL.md, contracts/discovery.md}
│   ├── sddu-spec/{SKILL.md, contracts/spec.md}
│   ├── sddu-plan/{SKILL.md, contracts/{plan.md, adr.md}}
│   ├── sddu-tasks/{SKILL.md, contracts/tasks.md}
│   ├── sddu-build/{SKILL.md, contracts/build.md}
│   ├── sddu-review/{SKILL.md, contracts/{review.md, review-report.md}}
│   ├── sddu-validate/{SKILL.md, contracts/{validate.md, validate-report.md}}
│   ├── sddu-fast/SKILL.md
│   ├── sddu-roadmap/{SKILL.md, contracts/roadmap.md}
│   ├── sddu-docs/{SKILL.md, contracts/×20}
│   └── sddu-config/SKILL.md         # 新增：配置调度
├── .sddu-config/                    # 配置层（镜像 skill 名；20 钩子骨架）
│   └── sddu-<skill>/{before,after}.md
└── workspace/                       # 产物层（不变）
    └── ROADMAP.md
```

## 4. 引用改写映射（全树一次性 sed + 语义点人工修）

| 旧 | 新 | 出现面 |
|---|---|---|
| `权威来源：sddu.md（.sddu/sddu.md）` | `权威来源：内核 skill（../sddu/SKILL.md）` | 10 模块 + 31 契约（41 处） |
| `.sddu/sddu.md` | `../sddu/SKILL.md` | 阶段/独立 skill 正文；内核内改「本 skill」 |
| `.sddu/modules/sddu-X/sddu-X.md` | `../sddu-X/SKILL.md` | 内核路由表 / 跨 skill 引用 |
| `.sddu/modules/sddu-X/contracts/<c>.md` | `contracts/<c>.md`（本 skill）/ `../sddu-X/contracts/<c>.md`（跨 skill） | 内核 §9 + 模块正文 |
| `.sddu-config/modules/sddu-X/sddu-X-{before,after}.md` | `.sddu-config/sddu-X/{before,after}.md` | 内核 §9 + 模块 + 钩子头 |
| `.sddu/README.md` / `.sddu/LICENSE` | `README.md` / `LICENSE`（sddu skill 内） | README / 内核 §11 |
| `.sddu/`（语义点：本体 / 裸项目 / 工作目录） | 「能力层 / skills 组」 / 「无 SDDU skills」 / 「workspace + .sddu-config」 | fast 4 处、docs 5 处、spec 1 处、内核 §11 |

**改写纪律**：先机械 sed（精确串），再逐条人工复核语义点（`grep -rn '\.sddu'` 归零为目标，白名单 = 迁移脚本、历史文档、本特性文档）。

## 5. install.sh 目标逻辑（伪码）

```
冲突防护: TARGET/workspace 非空且无 SDDU 特征 → 中止
旧布局迁移（任一命中即做，先备份）:
  ① v6.1/v6.2: TARGET/.sddu 存在 → 备份 .sddu-migration-backup-<ts>
     - .sddu-config 旧镜像: <skill>/<skill>-{before,after}.md → <skill>/{before,after}.md
       （若 .sddu-config/modules/ 存在则迁移；若 .sddu-config 不存在则跳过，稍后初始化）
     - 删除 .sddu/
  ② pre-v6: .sddu/workspace 存在 → workspace/ 迁出 + .sddu-config 迁出（沿用 v6.1 逻辑）
能力层重建: for d in 模板/.agents/skills/sddu*: rm -rf TARGET/.agents/skills/<d>; cp -r
用户区: [ -d TARGET/.sddu-config ] || cp -r 模板/.sddu-config
        [ -d TARGET/workspace ] || cp -r 模板/workspace
提示语: 能力层 / 配置 / 产物 / 内核入口（skills/sddu/SKILL.md）
```

## 6. e2e 断言设计（分 6 组）

| 组 | 断言 |
|---|---|
| ① 能力层结构 | 12 skill 目录齐；每个 SKILL.md 存在且 front-matter 合规（name 正则 / description 非空 / name == 目录名）；`.sddu/` 归零；契约 31 |
| ② 内核契约 | phase 8 / status 5 / 12 字段 / 门禁块 / 完成协议；零平台事实；路由表 12 行 |
| ③ 相对引用 | 能力层内无绝对路径（`/` 开头）与 `.sddu/` 残留；跨 skill 引用指向存在的兄弟目录 |
| ④ 钩子 | 20 文件、仅注释、注释头五要素、引用路径为新布局 |
| ⑤ 安装 | 安装后 12 skill / `.sddu-config` / `workspace` 落位；重装逐字节不变（配置 + 产物）；能力层可重建 |
| ⑥ 迁移 + 复制 | v6.2 旧布局迁移（钩子内容保留 + `.sddu` 废弃 + workspace 不动）；冲突拒绝；**复制演练**（12 目录复制到临时 skills 根，内核可定位全部兄弟 skill） |

## 7. 变更树（文件影响清单）

| # | 路径 | 变更 |
|---|---|---|
| T1 | 模板 `.sddu/modules/sddu-X/sddu-X.md` | git mv → `.agents/skills/sddu-X/SKILL.md` + front-matter + 路径改写 |
| T2 | 模板 `.sddu/modules/sddu-X/contracts/*` | git mv → `.agents/skills/sddu-X/contracts/*` + 权威来源头改写 |
| T3 | 模板 `.sddu/sddu.md` | git mv → `.agents/skills/sddu/SKILL.md` + 内核三节改写 |
| T4 | 模板 `.sddu/README.md`、`LICENSE` | git mv → `.agents/skills/sddu/` + README 内容更新 |
| T5 | 模板 `.agents/skills/sddu/SKILL.md`（原索引） | 删除（职责并入内核 skill） |
| T6 | 新增 `.agents/skills/sddu-config/SKILL.md` | 配置调度 skill（6 节） |
| T7 | 模板 `.sddu-config/modules/*` | git mv → `.sddu-config/<skill>/{before,after}.md` + 注释头路径更新 |
| T8 | `scripts/install/install.sh` / `install.ps1` | 全新布局重写 + 旧布局迁移 |
| T9 | `e2e/structure-regression.mjs` | 6 组断言重写（35 → 40+） |
| T10 | dogfooding 本仓 | `.sddu/` → `.agents/skills/sddu*`；`.sddu-config` 迁移；`workspace` 不动 |
| T11 | 本特性文档 + ROADMAP | build / review / validate 报告 + v26.11.0 回填 |

## 8. 风险与缓解

| 风险 | 缓解 |
|---|---|
| 路径改写漏网 / 误伤 | 机械 sed 后用 `grep -rn '\.sddu'` 全树核查（目标 0，白名单例外）；e2e 断言相对引用与归零 |
| front-matter 不合规（宿主忽略 skill） | e2e 断言 name 正则 + description 非空 + name==目录名 |
| 迁移丢钩子内容 | 迁移为「改目录名 + 文件名」，不做删除重建；e2e 断言内容保留 |
| 内核重写破坏方法论 | §1~§8、§10 内容原样保留；只改 §4 表格列名 / §9 / §11；e2e 断言 phase/status/字段/门禁块 |
| dogfooding 与模板漂移 | 迁移后递归哈希比对 |
| 12 skill 触发噪声 | description 统一含「通常由 sddu 内核调度」 |

## 9. 验证策略入口

见 validate.md（V1~V8：结构 / front-matter / 内核契约 / 相对引用 / 钩子 / 安装与迁移 / 复制演练 / dogfooding 一致性）。

## 10. 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：2 ADR / 11 变更项 / 6 组断言 | 2026-12-05 | SDDU Plan Agent |
