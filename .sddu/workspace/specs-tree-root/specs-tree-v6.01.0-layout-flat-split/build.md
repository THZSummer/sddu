# 构建报告：specs-tree-v6.01.0-layout-flat-split（v6.1.0）

> **文档定位**: SDDU 构建报告 · **创建人**: SDDU Build Agent · 2026-12-05 · v1.0

## 1. 执行摘要

10 任务 / 3 波次全部完成，e2e 结构回归 **35 项断言全绿**。零冲突、零回退。

## 2. 任务完成记录

| # | 任务 | 结果 |
|---|---|---|
| TASK-001 | 模板树换布局 | ✅ git mv：本体上提（`.sddu/.sddu/*`→`.sddu/*`）、`.sddu-config` 出产物区、`workspace` 上提；历史保留（R 记录） |
| TASK-002 | 路径全量改写 | ✅ 三串精确 sed；模板区旧串归零（grep = 0）；`.sddu/sddu.md` 单段引用 44 文件 |
| TASK-003 | 钩子注释头 ×20 | ✅ 五要素齐（作用/时机/写法/留空语义/模块参考）；非注释内容为空（e2e 20/20） |
| TASK-004 | install.sh 三分纪律 | ✅ 删重建仅 `.sddu/`；索引仅 `skills/sddu` 子树；用户区缺失才建 |
| TASK-005 | 旧布局迁移 | ✅ v6（`.sddu/.sddu`+`.sddu/workspace`）与 pre-v6 两分支，备份+回滚语义沿用，`.sddu-config` 自动迁出 |
| TASK-006 | 冲突防护 | ✅ 非 SDDU workspace（无三特征文件）→ 退出码 1 + 提示 + 内容不动 |
| TASK-007 | install.ps1 镜像 | ✅ 逻辑逐条等价（冲突/迁移/三分） |
| TASK-008 | e2e 升级 | ✅ 35 断言：三分结构 11 + 内核 3 + 钩子 3 + 安装 7 + 迁移 5 + 冲突 2 + 模板基线 4 |
| TASK-009 | dogfooding 迁移 | ✅ `workspace/` 上提（specs-tree 30 / docs-tree 5 领域不变）；`.sddu/` 与模板本体逐字节一致；`.sddu-config/` 补建；`.agents/skills/sddu/` 就位（skill 目录即时发现 `sddu` 技能，SKILL.md 元数据修复验证生效） |
| TASK-010 | 全量回归 + 勾稽 | ✅ 模块 10 / 契约 31 / 钩子 20 / 旧串归零（产品面） |

## 3. 关键实现决策

1. **install 从「单条 cp 全复制」改为三分纪律**——顺带修复存量缺陷：旧版重装会覆盖 workspace 同名文件（e2e 此前仅浅层目录名比对未测出）；新 e2e 以递归 sha256 哈希验证用户区逐字节不变。
2. **迁移判定锚点** = `.sddu/sddu.md` 存在性（新布局特征文件），替代旧版「`.sddu/.sddu` 存在性」。
3. **workspace 冲突特征** = `specs-tree-root / docs-tree-root / ROADMAP.md` 三者任一。
4. 历史文档（workspace 内 154 处旧路径引用）**不改写**——它们是对旧设计的正当历史记录。

## 4. 产物清单

- `sddu-project-template/`：新布局三平级（`.sddu/` + `.sddu-config/` + `workspace/` + `.agents/`）
- `scripts/install/install.{sh,ps1}`：三分纪律重写
- `e2e/structure-regression.mjs`：35 断言（含迁移演练 + 冲突演练 + 哈希比对）
- 仓根：`workspace/`（原 `.sddu/workspace`）、`.sddu/`（本体）、`.sddu-config/`、`.agents/skills/sddu/`

## 5. 遗留

无。v6.0.0 的 3 项 v6.0.1 候选（完成协议 7 模块转写 / modules 5 处 `.opencode/` 残留 / SKILL.md 元数据检查入 e2e）未纳入本 Feature（用户圈定范围 = PR-018/PR-019）；其中 SKILL.md 元数据已在 99e972b 单独修复。
