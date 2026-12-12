# 审查报告：specs-tree-v6.01.0-layout-flat-split（v6.1.0）

> **文档定位**: SDDU 审查报告 R1 · **前置**: review.md（C1~C12）· **创建人**: SDDU Review Agent · 2026-12-05 · v1.0

## 1. 结论

**✅ 通过**（12 项清单 11 ✅ / 1 ⚠️ / 0 ❌ / 0 阻塞）。

## 2. 逐项审查结果

| # | 审查项 | 结果 | 说明 |
|---|---|:--:|---|
| C1 | 新布局结构正确 | ✅ | 模板根 = `.sddu/`（sddu.md+modules+README+LICENSE）+ `.sddu-config/` + `workspace/` + `.agents/`；双段名/寄居归零（e2e [1] 11 项） |
| C2 | 路径改写完整性 | ✅ | 产品面三旧串归零（模板/.agents/本体/docs/examples = 0）；单段 `.sddu/sddu.md` 引用 44 文件；抽查 8 处上下文语义未损（sddu.md §读取规则 / SKILL.md / validate 依赖声明等）。**审查中追加发现并修复 40 处 v5 时代遗留失效路径**（`.sddu/ROADMAP.md`、`.sddu/docs-tree-root` 等，sddu-roadmap/fast 模块内，v6.0.0 漏检项），已并入 FR-005 修复 |
| C3 | install 三分纪律 | ✅ | 删重建仅 `.sddu/`；`.agents` 仅 `skills/sddu` 子树；用户区缺失才建（install.sh L54~68） |
| C4 | 迁移无损语义 | ✅ | v6/pre-v6 均先备份后迁移、失败中止；`.sddu-config` 自动迁出产物区；e2e [4] 5 项断言（产物/配置逐字节寻回、旧本体废弃重建、旧嵌套清除） |
| C5 | 冲突防护 | ✅ | 三特征文件判定；e2e [5]：退出码 1 + 内容未动 |
| C6 | ps1 镜像一致性 | ✅ | 冲突/迁移/三分三段逻辑逐条对照等价（Test-Path 锚点：kernelFile / hasSdduMark / targetConfig / targetWorkspace） |
| C7 | 钩子注释头 | ✅ | ×20 五要素齐（e2e 20/20）；非注释内容空串（20/20）；只引用模块路径无内核转写（样例核对 docs/fast 非典型 stage） |
| C8 | 零平台事实 | ⚠️ | **内核**零命中（含 e2e 断言）✅；modules 层 16 处命中 = 5 处已知 `.opencode/` 残留（v6.0.0 R1 已知，v6.0.1 候选，用户已圈定不在本 Feature 范围）+ 11 处通用项目工具示例（`npm test`/`npx tsc`——对**用户项目**的验证方法举例，非 SDDU 自身平台事实，语义上不违规） |
| C9 | 计数不变 | ✅ | 模块 10 / 契约 31 / 钩子 20（e2e [1][2b]） |
| C10 | e2e 升级质量 | ✅ | 35 断言；递归 sha256 哈希覆盖 workspace + .sddu-config + 本体重建；「仅注释」断言剥离注释后判空实现正确 |
| C11 | dogfooding 一致 | ✅ | specs-tree 31（30 + 本 feature）/ docs-tree 5 领域；本体与模板逐字节一致（含追加修复后 re-diff）；`.sddu-config` 10 模块就位；`.agents/skills/sddu` 就位且 skill 目录即时可发现（元数据修复实证） |
| C12 | 完成协议 | ✅ | state.md phase=builded + phaseHistory 追加；ROADMAP 回填项就绪（validate 后执行） |

## 3. 审查中发现并当场修复的问题

| # | 问题 | 处置 |
|---|---|---|
| 1 | `sddu-fast.md`、`sddu-roadmap.md` 及 roadmap 契约中 40 处 **v5 时代失效路径**（`.sddu/ROADMAP.md`、`.sddu/docs-tree-root/`、`.sddu/ROADMAP-COMPLETION.md` 等）——v6.0.0 路径迁移漏检项 | 归入 FR-005「路径全量切换」当场修复（`workspace/ROADMAP.md` 等），dogfooding 本体同步重 diff 一致，e2e 复跑全绿 |

## 4. 遗留（非阻塞，范围外）

- modules 5 处 `.opencode/` 残留（v6.0.0 传承的 v6.0.1 候选，用户圈定本 Feature = PR-018/PR-019，不含此项）。

## 5. 维度小结

规范符合性 100%（C1~C5/C7）、架构一致性 100%（C2/C8 内核部分/C11）、结构回归 100%（C9/C10）、载体表达 92%（C8 modules 层 1 项警告）。**可进入 validate。**
