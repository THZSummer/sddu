# Feature Specification：v6.07.0-repo-slim

> **文档定位**: SDDU 需求规范 — 定义功能需求、非功能需求和边界情况，作为 plan 阶段的输入  
> **前置依赖**: discovery.md（Q-001~Q-006）  
> **创建人**: SDDU Spec Agent  
> **创建时间**: 2026-12-13  
> **版本**: v1.0  
> **更新人**: SDDU Spec Agent  
> **更新时间**: 2026-12-13  
> **更新说明**: 初始创建（删除清单已与用户逐项对齐，直接落为可测需求）

## 1. 元数据

| 字段 | 值 |
|------|-----|
| Feature ID | FR-CLEANUP-001 |
| 名称 | 仓库瘦身——删除历史遗留死文件 |
| 优先级 | P1 |
| 目标版本 | v6.7.0 |

## 2. 上下文

v6.6.0 单 skill 归一后，仓库仍携带 v3~v5 时代死重（docs / examples / 旧 e2e / 停留 v6.3 形态的安装器），且 e2e/ 名实不符（结构 lint 冒名端到端）。用户 2026-12-13 逐项对齐拍板四项整删 + 三处连带改写；真 e2e 愿景另立 PR-024 提案（本 Feature 不实现）。

## 3. 目标与非目标

### 3.1 目标

| # | 目标描述 |
|---|---------|
| G-001 | 仓库收敛为六件套活资产（.agents/skills、.sddu、sddu-project-template、.sddu-workspace、.sddu-config、.gitignore），零死重 |
| G-002 | 安装路径唯一化：纯手工复制一组两件（README 命令），文档 / 启动器文案与之一致 |
| G-003 | 删除可回溯（git 历史留底），能力让渡显式记录（结构护栏 → PR-024） |

### 3.2 非目标

| # | 明确不做 |
|---|---------|
| NG-001 | 不实现真 e2e（PR-024 提案，v7.1.0 域） |
| NG-002 | 不回溯改写历史 Feature 档案 / ROADMAP preserve 区中的 e2e / install.sh 旧路径引用（EC-002 先例，git 历史可考） |
| NG-003 | 不动 `.sddu-workspace/`（458 件特性档案）、`.sddu/` 本体、`sddu-project-template/`、`.sddu-config/`、`.agents/skills/`（含 dev-guide / opencode-operator） |
| NG-004 | 不做 install.sh 的替代脚本（手工复制即安装，无新工具） |

## 4. 用户故事

| # | 作为… | 我想要… | 以便… |
|---|-------|---------|-------|
| US-001 | 仓库维护者 | 仓库根一眼见全活资产（六件套） | 认知零噪音 |
| US-002 | SDDU 使用者 | 按 README 一条命令复制完成安装 | 无脚本依赖、无平台分支 |
| US-003 | 未来贡献者 | 在 PR-024 卡片读到真 e2e 愿景与护栏能力去向 | 愿景不遗失 |

## 5. 功能需求 (FR)

| ID | 需求描述 | 验收标准 | 优先级 |
|----|---------|---------|--------|
| FR-001 | 删除 `docs/` 整目录（18 件）、`examples/` 整目录（26 件） | ① 两目录不存在；② `git rm` 留底可回溯；③ 全仓 grep 无活引用残留 | P0 |
| FR-002 | 删除 `e2e/` 整目录（structure-regression.mjs / sddu-workflow.test.ts / multi-feature.test.ts / jest.config.ts / scripts/ 五件） | ① e2e/ 不存在；② 历史 Feature 档案中 e2e 引用不回溯（悬空可接受，NG-002） | P0 |
| FR-003 | 删除 `scripts/` 整目录（install/ 含 sh + ps1，scripts 下无其他内容） | ① scripts/ 不存在；② 仓库根六件套 + e2e 前四件不再有其他顶层条目 | P0 |
| FR-004 | README 安装节重写：删 install.sh 引用，手工复制（本体 + 薄启动器 + 按需配置 / 产物种子）为唯一路径；补「v6.6 及以前旧布局升级迁移」说明段（workspace → .sddu-workspace 手工 mv + 旧平级 skill 删除） | ① README 无 install.sh 字样；② 复制命令可直接执行成功；③ 迁移说明覆盖旧 workspace / 旧 .sddu 两形态 | P0 |
| FR-005 | 薄启动器提示文案更新：指针失败提示改为「按 README 手工复制安装」 | ① 启动器无 install.sh 字样；② 指向 README（相对路径）；③ 行数仍 ≤30 | P0 |
| FR-006 | `.gitignore` 清理失效条目（coverage/ 等 jest 时代产物），保留通用条目 | 删除后条目全部对应现存或常见产物 | P2 |
| FR-007 | 能力让渡显式化：PR-024 卡片已含结构护栏并入声明（登记时已写）；本 Feature 的 validate 中复核该声明在档 | ROADMAP PR-024 卡片含「结构护栏并入」表述 | P1 |

## 6. 非功能需求 (NFR)

| ID | 类别 | 需求描述 | 验收标准 |
|----|------|---------|---------|
| NFR-001 | 可回溯性 | 全部删除走 `git rm`（历史留底），零静默丢失 | `git log --diff-filter=D` 可见删除记录 |
| NFR-002 | 简化刚性 | 清理后仓库根顶层条目 = 6（.agents/.sddu/.sddu-config/.sddu-workspace/sddu-project-template/.gitignore） | ls 校验 |
| NFR-003 | 文档一致性 | 能力层（.sddu / 启动器 / README）零 install.sh / e2e 旧路径的功能性引用 | grep 清零 |

## 7. 边界情况 (EC)

| ID | 场景 | 处理方式 |
|----|------|---------|
| EC-001 | 历史 Feature 档案引用被删路径（v6.6.0 的 build.md 引 install.sh / e2e 断言数等） | 不回溯（NG-002）；git 历史可考古 |
| EC-002 | 用户升级场景失去 install.sh 迁移便利 | README 迁移说明段承接（FR-004 ③） |
| EC-003 | 未来需要结构护栏时 | PR-024 承接（git 历史找回 structure-regression.mjs 即可复活） |

## 8. 开放问题

| # | 问题 | 状态 |
|---|------|:--:|
| 1 | PR-024 与 PR-011 同域归属（合并 / 分工） | 已决策：登记为待规划期裁决（本 Feature 范围外） |

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：7 FR / 3 NFR / 3 EC（删除清单源自用户逐项对齐） | 2026-12-13 | SDDU Spec Agent |
