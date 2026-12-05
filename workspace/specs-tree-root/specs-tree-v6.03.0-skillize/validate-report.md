# 验证报告：specs-tree-v6.03.0-skillize（v6.3.0）

> **文档定位**: SDDU 验证报告 R1（工作流终点）· **前置**: validate.md（V1~V10）/ review-report.md（passed）· **创建人**: SDDU Validate Agent · 2026-12-05 · v1.0

## 1. 验证概要

| 维度 | 数值 |
|------|:--:|
| 验证项总数 | 10 |
| 通过 | 10 |
| 失败 | 0 |
| 无法执行 | 0（性能维度：类型自适应不适用） |
| 阻塞问题 | 0 |
| e2e 断言 | **62 全绿**（0 ❌） |

## 2. 逐项验证结果

| # | 验证对象 | 预期 | 实测 | 判定 |
|---|---|---|---|:--:|
| V1 | 12 平级 skill + front-matter（FR-001~004/008） | 12 目录 / front-matter 合规 / 契约 31 / `.sddu/` 归零 | 模板 skills = 12 个 `sddu*`；12/12 front-matter 合规；契约 31；`.sddu/` 不存在（e2e [1] 10 项） | ✅ |
| V2 | 内核契约与方法论守恒（FR-002/NFR-001/003） | 小节无增删；关键要素全在；零平台事实 | v6.2.2 内核 vs 新内核：11 小节 / 0 丢失 / 0 新增；三原则·7 阶段·两字段状态·13 字段·门禁 deny/allow·完成协议 sync·停滞检测·子随父归 全在；版本源 v6.3.0；平台关键词命中 0 | ✅ |
| V3 | 相对引用与残留（FR-005） | `.sddu/`=0、`@sddu`=0、绝对路径=0；引用可解析 | 能力层 `.sddu/` 0、`@sddu` 0、绝对路径 0；兄弟引用 60 处全部可解析；契约权威头 `../../sddu/SKILL.md` 正确（e2e [3] 4 项） | ✅ |
| V4 | 配置层镜像 + sddu-config（FR-006/007） | 10 镜像 / 20 钩子仅注释 / 六项职责 | 镜像目录 10（与 skill 名一一对应）；钩子 20、仅注释 20/20、五要素 20/20；`sddu-config` 8 节覆盖三层·项目根·有效视图·钩子规范·引导·按需初始化（e2e [4] 7 项） | ✅ |
| V5 | 安装三分纪律（FR-009/EC-002） | 用户区逐字节不变、能力层可重建、宿主 skill 不动 | 指纹 + 编辑钩子 + 宿主 my-skill 后重装：workspace 哈希不变、`.sddu-config` 哈希不变、内核与模板一致、my-skill 留存（e2e [5] 9 项） | ✅ |
| V6 | 旧布局迁移（FR-009/NFR-005） | 钩子内容无损、产物不动、备份 | v6.2 假项目（`.sddu/` + `.sddu-config/modules/`）：before/after 钩子内容保留、`.sddu/` 废弃、workspace ROADMAP/state 原样、能力层重建为 v6.3.0、备份目录存在（e2e [6] 7 项） | ✅ |
| V7 | 冲突防护（EC-002） | 拒绝且不动 | 退出码 ≠ 0 + 提示；`pnpm-workspace.yaml` 内容未动（e2e [7] 2 项） | ✅ |
| V8 | 复制演练（FR-005/EC-001/004） | 12 目录、路由表可解析、配置 skill 可用 | 复制到临时用户级 skills 根：12 目录齐；内核零 `.sddu/`；路由表 11/11 目标可解析；`sddu-config` 含项目根解析（e2e [8] 4 项 + 手工演练 12 copied / routing 11 resolved） | ✅ |
| V9 | dogfooding 一致（FR-011/NFR-004） | skills 组与配置层逐字节一致 | `diff -r` 模板 vs 本仓（排除宿主自有 dev-guide/opencode-operator）→ IDENTICAL；配置层 → IDENTICAL；本仓顶层 = `.agents` / `.sddu-config` / `workspace` | ✅ |
| V10 | 漂移检测（FR-012） | 工作树仅预期变更；记录一致 | `git status` 仅安装器健壮性修复 2 文件（预期）；spec v1.1（FR-013 补充）= build.md §3 记录；无孤立产物（`.sddu/` 空壳 / 旧索引已清） | ✅ |

## 3. 验证脚本执行记录（ADR-003）

| 脚本 / 命令 | 用途 | 结果 |
|---|---|---|
| `node e2e/structure-regression.mjs` | 结构回归主套件（8 组 62 断言） | 全绿（0 ❌），输出 `/tmp/final-e2e.log` |
| Python 逐文件 front-matter 解析 | V1 合规校验 | 12/12 |
| 内核小节/要素比对脚本 | V2 守恒校验 | 11 小节 / 0 增删 / 要素全在 |
| `grep -rn` 残留审计 | V3 `/tmp/sddu-copydrill` 复制演练 | `.sddu/` 0、`@sddu` 0、平台关键词 0；12 copied / routing 11 resolved |
| `diff -r` 模板 ↔ 本仓 | V9 dogfooding | IDENTICAL ×2 |
| `bash -n install.sh` | 安装器语法 | OK |

## 4. 阻塞问题

无。

## 5. 非阻塞备注

- **P-046（新登记）**：阶段 skill 中 v5 用语残留（`Agent` 名词约 60 行、`npm test`/`npx tsc` 通用示例）、仓库级 `dev-guide` skill 仍描述已退役 `src/`/`dist/`/`.opencode/` 旧插件形态、`e2e/scripts/*/README.md` 与 `docs/` 历史文档仍含 `.sddu/` 旧路径 → v6.3.1 候选。
- 9 处 `contracts/` 引用为模板内占位（`<contract>`），e2e 已按「非占位」过滤，不构成漏检。
- 用户级安装依赖宿主 skills 根约定（如 `~/.agents/skills/`），属宿主事实，内核以「skills 根」表述保持中立（NFR-001）。

## 6. FR 覆盖矩阵

| FR | 覆盖验证项 |
|---|---|
| FR-001 12 平级 skill | V1 / V5 / V8 |
| FR-002 内核成为 skill | V1 / V2 |
| FR-003 阶段/独立 skill 化 | V1 / V3 |
| FR-004 契约随迁（31） | V1 / V3 |
| FR-005 可复制性规则 | V3 / V8 |
| FR-006 sddu-config | V4 |
| FR-007 配置镜像迁移（20） | V4 / V6 |
| FR-008 `.sddu/` 退役 | V1 / V5 |
| FR-009 install/ps1 | V5 / V6 / V7 |
| FR-010 e2e 重写 | §1 / §3（62 断言） |
| FR-011 dogfooding | V9 |
| FR-012 文档同步 | V10 + ROADMAP 回填 |
| FR-013 残留清理 | V3 / V2 |
