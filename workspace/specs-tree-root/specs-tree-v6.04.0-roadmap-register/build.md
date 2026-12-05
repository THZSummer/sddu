# build — v6.04.0-roadmap-register

## 1. 变更清单（实际落地）

| # | 文件 | 落地内容 |
|---|------|----------|
| B1 | `.agents/skills/sddu/SKILL.md`（仓库 + 模板同步） | 版本注释 v6.4.0；§3 阶段 0 产物行 + ROADMAP 登记行（软）；§4 路由表 roadmap 行 =「版本规划与立项登记」+ 三时点；§6 完成协议新增第 4 步回填触发；§7 标记零即时写 |
| B2 | `.agents/skills/sddu-roadmap/SKILL.md`（仓库 + 模板同步） | §1 能力 6 + 职责边界登记端口；§2 双时态定位；新增 §5.0（登记端口：PR→FR 两卡 / FR 直立 / 版本锚定软提示；回填端口：幂等重投影 / 零即时写）；§5.4.1 键稳定性 PR→FR 例外；§7 规则 9–10；§8 异常 +3 行；修订记录 + v6.4.0 |
| B3 | `.agents/skills/sddu-roadmap/contracts/roadmap.md`（仓库 + 模板同步） | §3 编写期说明追加 PR→FR 转化落点指引（结构 / zone 零改动） |
| B4 | `e2e/structure-regression.mjs` | 新增 [2b] 组 9 断言 + 内核组 4 断言 + 迁移组版本断言 v6.3.0→v6.4.0；标题行更新 |
| B5 | dogfood | `diff -r` 模板↔仓库 skills 组 IDENTICAL；e2e 74 ✅ / 0 ❌ |

## 2. 契约与守恒核对

- 内核 11 小节 0 增删（§3 表内行扩展、§4 表内行改写、§6 列表 +1 步、§7 列表 +1 条，均为条目级）。
- phase 枚举 8 值不变、status 5 值不变（e2e [2] 断言复核）。
- roadmap skill H2 = 10（§1–§9 + 修订记录）不变；模板 8 H2 / 9 zone 不变。
- 内核新增文本零平台特定事实（e2e [2] 零平台断言复核通过）。

## 3. 自测记录

- `node e2e/structure-regression.mjs` → == 结构回归通过 ==（74 ✅ / 0 ❌，v6.3.0 基线 62 → +12）。
- `diff -r sddu-project-template/.agents/skills .agents/skills --exclude=dev-guide --exclude=opencode-operator` → IDENTICAL。
- 安装脚本零改动（`bash -n scripts/install/install.sh` 语法复核通过）。

## 4. 回填端口实践（本 Feature 自身入册）

本次 build 后按 §5.0 登记端口语义执行 ROADMAP 回填（见 TASK-006）：v6.4.0 版本行新增、FR-ROADMAP-002 特性行新增、修订行追加——即「交付后回填」不再手工发挥，按端口规程执行。
