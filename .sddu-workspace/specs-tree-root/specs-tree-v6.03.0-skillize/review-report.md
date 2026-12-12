# 审查报告：specs-tree-v6.03.0-skillize（v6.3.0）

> **文档定位**: SDDU 审查报告 R1 · **前置**: review.md（C1~C10）· **创建人**: SDDU Review Agent · 2026-12-05 · v1.0

## 1. 结论

**✅ 通过**（10 项清单 10 ✅ / 0 ⚠️ / 0 ❌ / 0 阻塞；审查中当场修复 2 项安装器健壮性问题，见 §3）。

## 2. 逐项审查结果

| # | 审查项 | 结果 | 说明 |
|---|---|:--:|---|
| C1 | 能力层形态正确 | ✅ | 模板 skills 根 = 12 个平级 `sddu*`（sddu + 7 阶段 + fast/roadmap/docs + config）；本仓 skills 根 = 同 12 + 宿主自有 dev-guide / opencode-operator；12/12 front-matter 合规（name==目录名、命名正则、description 非空）；内核 skill 正文即方法论内核；`.sddu/` 归零（e2e [1] 10 项） |
| C2 | 路径纪律 | ✅ | 能力层 `.sddu/` 残留 0 / `@sddu` 0 / 绝对路径 0；兄弟引用 60 处全部可解析（阶段→`../sddu/SKILL.md`、内核→路由表目标）；契约权威头 `../../sddu/SKILL.md` 深度正确（build 期由 e2e 发现并修正 31 份） |
| C3 | 内核完整性 | ✅ | 与 v6.2.2 内核逐节比对：11 小节齐、0 增删；三原则 / 7 阶段表 / 两字段状态 / 门禁 deny-allow 块 / 完成协议 sync 块 / 13 字段契约 / 停滞检测 / 子随父归 全在；版本源 v6.3.0；零平台事实（`.opencode`/`.dsh`/npm/npx/tsc/`.agents` 命中 0） |
| C4 | 配置层与 sddu-config | ✅ | `.sddu-config/` 10 目录与 skill 名一一镜像；20 钩子仅注释（20/20）、五要素齐（20/20）、参考路径更新为「兄弟 skill <x> 的 SKILL.md」；`sddu-config` 8 节覆盖 FR-006 六项职责，且只引用内核不改写 |
| C5 | 安装与迁移 | ✅ | `bash -n` 通过；e2e [5]：新装 12 skill / 重装配置与产物逐字节不变 / 宿主其他 skill 零触碰；e2e [6]：v6.2 迁移钩子 before+after 内容无损、产物不动、备份存在、能力层重建为 v6.3.0；e2e [7] 冲突拒绝。审查追加 2 项健壮性修复（§3） |
| C6 | e2e 质量 | ✅ | 62 断言 / 8 组；迁移与复制演练为真实目录构造（非纸面）；相对引用断言按「目标文件是否存在」解析（非字符串匹配）；旧布局断言全部改写，无指向 `.sddu/` 的失效断言 |
| C7 | dogfooding 一致 | ✅ | `diff -r` 模板 vs 本仓 skills（排除宿主自有 2 个）→ IDENTICAL；配置层 → IDENTICAL；本仓顶层 = `.agents` / `.sddu-config` / `workspace` 三分 |
| C8 | sh ↔ ps1 一致性 | ✅ | 冲突防护 / 旧布局迁移（v6.2、pre-v6 两支）/ 配置镜像迁移 / `sddu*` 组重建 / 用户区初始化五段逐条对照等价；ps1 契约目录合并同步修正 |
| C9 | 计数与文本守恒 | ✅ | skill 12 / 契约 31 / 钩子 20（e2e）；阶段 skill 原文 5325 行（含新增 front-matter 与 config skill），角色 / 工作流 / 护栏未删节；仅路径 / 调用名 / 残留清理类改写 |
| C10 | 完成协议 | ✅ | state.md phase=builded + phaseHistory 追加 builded 条目；build.md 就绪；ROADMAP 回填（PR-023 转化 / FR-SKILL-002 入表 / P-045 关闭 / 统计同步）待 validate 后执行 |

## 3. 审查中发现并当场修复的问题

| # | 问题 | 处置 |
|---|---|---|
| 1 | `install.sh` / `install.ps1` 在模板缺失时无明确报错（`sddu*` glob 落空 → 静默不装能力层） | 增加模板存在性守卫（`$SKILLS_SRC/sddu` 不存在 → `[错误]` + exit 1） |
| 2 | 迁移用户契约覆盖目录时 `cp -r "$d/contracts" "$dst"` 在目标已存在时会嵌套复制（`contracts/contracts`） | 改为 `mkdir -p` + `cp -r src/. dst/`（sh）与等价 ps1 写法；e2e 复跑全绿 |
| 3 | （build 期）契约权威来源相对路径少一层（`../sddu/SKILL.md` → `../../sddu/SKILL.md`） | e2e [3] 相对引用断言发现，31 份契约头修正后全绿 |

## 4. 遗留（非阻塞，范围外 → 登记 P-046）

- 阶段 skill 中 v5 用语残留：`Agent` 名词（约 60 行，多为章节提示语 / 修订历史）、样例命令（`npm test` / `npx tsc --noEmit`，属对用户项目的通用示例）；
- 仓库级 `dev-guide` skill 仍描述已退役的 `src/`/`dist/`/`.opencode/` 旧插件形态；`e2e/scripts/*/README.md` 与 `docs/` 历史文档仍含 `.sddu/` 旧路径；
- 上述均不影响 v6.3.0 交付语义（能力层 / 安装 / 复制契约），列入 v6.3.1 候选。

## 5. 维度小结

规范符合性 100%（C1/C2/C5/C9）、架构一致性 100%（C3/C4/C7/C8）、结构回归 100%（C6）、载体表达 100%（C2/C10）。**可进入 validate。**
