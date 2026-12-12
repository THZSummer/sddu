# 构建报告：v6.06.0-single-skill

> **文档定位**: SDDU 构建产物 — 记录按 tasks.md 的实施过程、变更清单与实测结果  
> **前置依赖**: tasks.md（9 任务 / 4 波次）  
> **创建人**: SDDU Build Agent  
> **创建时间**: 2026-12-13  
> **版本**: v1.0  
> **更新人**: SDDU Build Agent  
> **更新时间**: 2026-12-13  
> **更新说明**: 初始创建（Wave 1~4 全部完成，e2e 122 断言全绿）

## 1. 执行摘要

按 tasks.md 四波次实施完毕，四个 commit（Wave1 纯移动 / Wave2 白名单改写 / Wave3 启动器与安装器 / Wave4 e2e 与清零）。任务完成率 9/9；e2e 结构回归 **122 断言全绿**（基线 84 → 122）；安装三场景实测全绿；dogfood diff 本体与启动器双 IDENTICAL。

## 2. 任务执行记录

| 任务 | 波次 | 状态 | 关键实测 |
|---|:--:|:--:|---|
| TASK-001 仓库侧纯移动 | 1 | ✅ | `git diff --stat -M` 零内容变化；`.agents/skills/` 仅剩 dev-guide / opencode-operator |
| TASK-002 模板侧同构移动 | 1 | ✅ | 11 单元 + `.sddu-workspace/` 三种子（后经 Wave4 同步仓库改写结果） |
| TASK-003 dogfood 产物区改名 | 1 | ✅ | ROADMAP meta 输出文件名 + v6.6.0 锚点新路径 |
| TASK-004 内核改写 | 2 | ✅ | 路由表 11 行 → `skills/<x>/`；§9 规则 9 钩子对齐；§11 单 skill 安装范式；版本 v6.6.0；198 行（+1 ≤ +15） |
| TASK-005 单元白名单改写 | 2 | ✅ | 42 文件改写（`../../SKILL.md` / `.sddu-workspace/`）；兄弟互指不动 |
| TASK-006 薄启动器 | 3 | ✅ | 22 行（≤30，指针 + 兜底路由表一次到位，EC-001 兜底直接内置）；双侧逐字节一致 |
| TASK-007 install.sh | 3 | ✅ | ADR-039 三分支 + 产物备份迁移 + 旧平级 skill 清理 + STAMP 前移 |
| TASK-008 e2e 重写 | 4 | ✅ | 122 断言全绿；新增 [2c] 单 skill 归一组（dogfood / 白名单清零 / 对齐断言） |
| TASK-009 三场景 + 清零 | 4 | ✅ | V9 全新 / V10 升级（逐字节 + 旧目录清零）/ V11 旧布局备份 全过；grep 四项清零 |

## 3. 变更文件清单

| 操作 | 路径 | 说明 |
|:--:|---|---|
| MOVE | `.agents/skills/sddu*` → `.sddu/`（仓库 + 模板） | git mv，12 目录 |
| MOVE | `workspace/` → `.sddu-workspace/`（仓库 + 模板） | git mv |
| NEW | `.agents/skills/sddu/SKILL.md`（仓库 + 模板） | 薄启动器 22 行 |
| MODIFY | `.sddu/SKILL.md` | 路由 / 路径 / §9 规则 9 / §11 / 版本 v6.6.0 |
| MODIFY | `.sddu/skills/**` 42 文件 | 白名单改写 |
| MODIFY | `.sddu/README.md` | 能力形态 / 安装命令 / 用户级复用 |
| MODIFY | `scripts/install/install.sh` | 复制面 + ADR-039 判别 + 迁移分支 |
| MODIFY | `e2e/structure-regression.mjs` | 整体重写（306 → ~360 行），断言 84 → 122 |
| MODIFY | `.sddu-workspace/ROADMAP.md` | meta 输出文件名 + 锚点（TASK-003） |

## 4. 实测过程中的修正（偏差记录）

1. **模板侧滞后**：Wave 2 只改了仓库 `.sddu/`，模板 `.sddu/` 保持旧内容——dogfood diff 断言如实拦截；修正 = 整目录同步（并确立「仓库改写 → 模板同步」为 dogfood 闭环顺序）。
2. **R-002 实际发生**：旧布局迁移分支的 pre-v6 兜底臂对新本体（无 sddu.md）误判，把整份本体倒进产物区（debug 复现 sizes 1→46）；修正 = 迁移分支加 `[ ! -d .sddu/skills ]` 守卫 + 判别器补 `.sddu/workspace` 旧特征。**这正是 ADR-039 防御设计要拦的事故，e2e [6]/[5] 断言已覆盖。**
3. STAMP 未定义先使用（set -u 报错）→ 定义前移。
4. V10 发现旧平级 `sddu-*` 目录残留 → 安装器加清理循环。

## 5. A-001 / A-002 实证（assumption → 事实）

- 能力移出 `.agents/skills/` 后，DSH skill 目录**即时消失** sddu 系条目（A-001 ✅）；
- 薄启动器落位后，目录**即时重现** `sddu` 单入口，description 生效（A-002 ✅，触发链由本会话自身连续两次目录刷新事件验证）。
- A-003 ✅：改写点全部可枚举（50+23+13 处，白名单机械替换 + grep 清零）。
- A-004 ✅：`e2e/sddu-workflow.test.ts` 未运行失败（命令缺失走 mock 降级，e2e 主套件不依赖）。

## 6. 交付物状态

- 仓库：`.sddu/`（内核 + 11 单元 + 32 契约）+ `.agents/skills/sddu/`（薄启动器）+ `.sddu-workspace/`
- 模板：与仓库本体 / 启动器逐字节一致（dogfood diff IDENTICAL）
- e2e：122 ✅ / 0 ❌

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：9/9 任务、4 commit、122 断言、3 场景实测、4 项过程修正 | 2026-12-13 | SDDU Build Agent |
