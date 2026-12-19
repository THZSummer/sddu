---
name: sddu
description: "SDDU（Spec-Driven Development Ultimate）规格驱动开发工作流唯一入口——发起、继续或查询任一 Feature 的 discovery / spec / plan / tasks / build / review / validate 阶段，Fast（分析对比等无需沉淀过程且不改变项目特性的任务）、完整流程（特性增改或需要留档的任务），版本路线图 ROADMAP 规划与立项登记，项目全景文档，配置钩子与契约覆盖（.sddu-config）。本文件为薄启动器：能力本体在 .sddu/，按指针加载内核后执行。"
---

# SDDU 薄启动器（唯一宿主入口）

本 skill 是薄启动器——SDDU 能力本体在项目根的 `.sddu/`（harness 不扫描该层）。

**立即执行**：读取相对本 skill 目录的内核文件 `../../../.sddu/SKILL.md`（方法论唯一权威：7 阶段流程、门禁、状态协议、路由表、契约与配置读取规则），后续一切按内核执行。

若指针目标不存在（未安装本体 / 目录被移动），提示用户按 SDDU 仓库 `.sddu/README.md` 的手工复制命令安装能力层（一组两件：`.sddu/` 本体 + 薄启动器）。

## 精简路由表（指针失败时的兜底，正常情况直接读内核）

| 请求 | 内部单元（`.sddu/skills/`） |
|------|------|
| `<stage> <feature>`（discovery/spec/plan/tasks/build/review/validate） | `sddu-<stage>/SKILL.md` |
| Fast（无需沉淀过程且不改变项目特性，如一次性分析对比） | `sddu-fast/SKILL.md` |
| 版本规划 / ROADMAP / 立项登记 | `sddu-roadmap/SKILL.md` |
| 项目全景文档（docs-tree-root） | `sddu-docs/SKILL.md` |
| 配置（钩子 / 契约覆盖 / 初始化） | `sddu-config/SKILL.md` |
