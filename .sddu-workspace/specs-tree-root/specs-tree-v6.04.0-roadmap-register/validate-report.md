# validate-report — v6.04.0-roadmap-register（2026-12-05）

## 验证结论：✅ 通过（8 ✅ / 0 ❌ / 0 漂移）

| # | 验证项 | 命令 / 证据 | 结果 |
|---|--------|-------------|------|
| V1 | e2e 结构回归全量复跑 | `node e2e/structure-regression.mjs` | ✅ == 结构回归通过 ==（74 ✅ / 0 ❌；v6.3.0 基线 62 → +12：[2b] roadmap 软联动 9 + 内核软联动 4 − 迁移版本断言改写） |
| V2 | [2b] 断言逐项 | §5.0 规程在 / §2 双时态 / PR→FR 转化 / 两卡例外 / 零即时写 / 不自动创建 / 无 GATE-DENY / H2=10 | ✅ 9/9 |
| V3 | 内核守恒断言 | phase 8 值 / status 5 值 / 13 字段 / 门禁块 / STATE-SYNC / 版本 v6.4.0 / 零平台事实 | ✅ 全通过 |
| V4 | dogfooding 一致 | `diff -r sddu-project-template/.agents/skills .agents/skills --exclude=dev-guide --exclude=opencode-operator` | ✅ IDENTICAL（零输出） |
| V5 | 安装脚本连带回归 | `bash -n scripts/install/install.sh` | ✅ 语法通过（本 Feature 零改动，模板内容变化经既有复制链路生效） |
| V6 | ROADMAP 结构完整性 | zone 标记计数 18（9 对全配对）；行数 1208（>600 为 v6.3.0 前已存在的既有状态，非本次回填引入；增量收敛另行治理） | ✅ 配对完整 |
| V7 | 回填端口首次执行证据链 | §2 v6.4.0 表行 / §3 特性行 + pie 33→34 / §5 entry `v6.4.0` / §6 entry `FR-ROADMAP-002` / §8 v26.12.0 修订行 / meta（v26.12.0 · v6.4.0 · 36 特性 34 completed） | ✅ 六处一致，全部按 §5.0 端口规程生成（无手工发挥） |
| V8 | 软联动零阻断复核 | 全部新增动作为提示级：ROADMAP 缺失跳过 / 版本不一致仅提示 / 旧结构沿既有决策路径；无新增 `[SDDU-GATE-DENY]` 场景 | ✅ |

## 实测数据

- 断言总数 74（通过 74 / 失败 0）；e2e 双次运行输出一致（幂等）。
- 变更文件数：能力层 3（内核 / roadmap skill / roadmap 契约）× 模板同步 + e2e 1 + workspace 文档若干。
- 交付后按完成协议第 4 步执行回填触发——本 Feature 的 ROADMAP 六处更新即为该端口的首次实测。
