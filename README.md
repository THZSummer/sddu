# SDDU — Spec-Driven Development Ultimate

[![Version](https://img.shields.io/badge/version-6.20.1-blue)](.agents/skills/sddu/SKILL.md)
[![Features](https://img.shields.io/badge/features-58-blue)](.sddu-workspace/ROADMAP.md)
[![Status](https://img.shields.io/badge/status-stable-green)](.sddu-workspace/ROADMAP.md)
[![License](https://img.shields.io/badge/license-MIT-green)](.agents/skills/sddu/LICENSE)

**SDDU 是一套让 AI Agent 解决问题并验证结果的七阶段方法。** 你说清目标和限制，Agent 先确定怎样才算解决，再制定方案、执行并核对实际结果。

例如，给三个人发通知，系统显示三次发送成功。三条送达回执却分别来自甲、乙、乙。SDDU 会按收件人核对，告诉你**甲和乙已收到，丙是否收到还无法确认**。只要求核对时，Agent 不会擅自重发。

[一分钟体验](#一分钟体验) · [三个使用场景](#三个使用场景) · [七阶段方法](#七阶段方法) · [如何保持轻量](#如何保持轻量) · [安装与升级](#安装与升级) · [深入阅读](#深入阅读)

## 一分钟体验

首次使用可在项目根目录通过 [skills.sh](https://www.skills.sh/thzsummer/sddu/sddu) 安装，选择当前项目和你使用的 Agent。已有安装请先看[升级指南](.agents/skills/sddu/README.md#升级与旧版迁移)。

```sh
npx skills add THZSummer/sddu --skill sddu
```

也可[手动安装](#安装与升级)。安装后，选择 `sddu` 技能，把下面的请求发给 Agent。无需准备文件。

```text
用 SDDU 帮我校对这条通知。开始时间和时长已确认，只改结束时间，直接在对话里给我修订稿。
“分享会 14:00 开始，持续 90 分钟，15:00 结束。”
```

修订稿应为「分享会 14:00 开始，持续 90 分钟，**15:30** 结束。」从 14:00 到 15:30 恰好 90 分钟，其他文字保持原样。

<details>
<summary>展开查看一条完整的 Fast 回复示例</summary>

🩺 问诊｜问题　原通知的起止时间只相差 60 分钟。

📋 药方｜标准　保留开始时间和 90 分钟时长，只改结束时间。

💊 疗法｜方案　用开始时间加上时长，算出结束时间。

📅 疗程｜步骤　计算时间 → 替换原文 → 对照检查。

💉 给药｜执行　“分享会 14:00 开始，持续 90 分钟，15:30 结束。”

🔍 医嘱｜自查　逐字对照，只有 15:00 变为 15:30。

🏥 复查｜实测　从修订稿反算，15:30 减去 14:00 等于 90 分钟，符合要求。

</details>

后文用 `/sddu` 表示调用 SDDU。没有快捷入口时，可以让 Agent 直接读取安装目录中的 `SKILL.md`。

## 三个使用场景

下面的请求改写自 [v6.8.0 本地实测](.sddu-workspace/specs-tree-root/specs-tree-v6.08.0-workflow-depth/validate-report.md)。排障和核算使用了模拟环境与样例数据，换成自己的任务时，请提供对应的入口或材料。

### 软件排障 · 数据库真的慢吗？

```text
/sddu 用户打开页面要等 10 秒，我怀疑是数据库慢。请让总等待严格低于 5 秒。
只允许调整本地工作进程数，数据库和观测程序只读。改完从用户入口复测。
```

样例里，查询只占 1 秒，排队却占了 8 秒。Agent 将工作进程从 1 个调到 2 个，排队缩短到 1 秒。**同一入口自检和复测的总等待都是 3 秒**，数据库未改动。

### 数据分析 · 这期达标了吗？

```text
/sddu 用本期成交笔数除以全渠道独立访客数，判断是否达到 8%，并列出成交金额。
只读核算。如果数据不足，请先告诉我能确定的部分。
```

可以先确认成交 12 笔、金额 960。原表给的是访问次数，两份访客统计的覆盖范围又不明确，暂时无法判断是否达标。补齐同周期全渠道独立访客数 240 后，**12 ÷ 240 = 5%，低于目标 3 个百分点**。

### 日常安排 · 给建议还是直接改期？

```text
/sddu 会议 A 要开 30 分钟，只能在 15:00 或 15:30 开始。
B 占用 15:00 到 15:30，C 占用 16:00 到 17:00。只给建议，不改日历。
```

**唯一可行的时段是 15:30 到 16:00。** 给出建议就完成了这次委托。如果另行授权实际改期，Agent 还要读回日历，确认 A 只有一场、时长正确、没有冲突，B 和 C 保持原样。

## 七阶段方法

以页面加载慢为例，七个阶段分别回答一个问题。

| 阶段 | 要回答的问题 | 这次排障怎么做 |
|---|---|---|
| 1 · Discovery 发现问题 | 用户遇到了什么？ | 拆开 10 秒等待，区分排队、查询和其他耗时 |
| 2 · Spec 定义需求 | 怎样才算解决？ | 用户总等待严格低于 5 秒，数据库和观测程序保持只读 |
| 3 · Plan 选择方案 | 什么办法能改变结果？ | 即使查询耗时归零仍要等 9 秒，优先处理排队 |
| 4 · Tasks 安排任务 | 先做什么，如何恢复？ | 记录基线和原配置，再调整进程数，保留恢复办法 |
| 5 · Build 执行与自检 | 改动是否生效？ | 仅调整进程数，运行原入口检查各项耗时 |
| 6 · Review 独立审查 | 有没有漏掉约束或反例？ | 核对改动范围和验收方法。只测查询会让旧配置也通过 |
| 7 · Validate 验证结果 | 用户的问题解决了吗？ | 同一负载下从原入口重新请求，确认总等待 3 秒且只读文件未变 |

**Review** 对照目标审查已有成果和验收方法。**Validate** 从实际使用入口核验效果。比如系统返回「已发送」，但用户要求确认签收，就必须查到回执才能结项。

<details>
<summary>用「看一次病」记住这七步</summary>

```mermaid
flowchart LR
    A["🩺 问诊<br/>哪里不舒服"] --> B["📋 药方<br/>怎样算好转"]
    B --> C["💊 疗法<br/>选什么办法"]
    C --> D["📅 疗程<br/>如何安排"]
    D --> E["💉 给药<br/>按计划执行"]
    E --> F["🔍 核对<br/>做法合适吗"]
    F --> G["🏥 复查<br/>症状改善了吗"]
    classDef plan fill:#e3f2fd,stroke:#1565c0,color:#0d47a1
    classDef build fill:#e8f5e9,stroke:#2e7d32,color:#1b5e20
    classDef check fill:#fff3e0,stroke:#ef6c00,color:#e65100
    class A,B,C,D plan
    class E build
    class F,G check
```

</details>

## 如何保持轻量

**先看这次工作是否需要留下过程记录，是否会改变项目特性。** 分析 20 份报告也能用 Fast。给产品新增一个小选项，则适合走完整流程。

| 本次委托 | 处理方式 |
|---|---|
| 比较方案、分析已有功能或交付独立报告，无需跟踪过程 | **Fast** 直接交付成果和核验依据，不创建流程文档 |
| 新增或改变功能、继续已有开发任务，或需要正式决策和交接记录 | **完整流程** 保留阶段成果、决策和实测记录。下次可以直接说「继续上次的排障」 |
| 从「比较导出方案」改为「把选定方案做成新功能」 | 明确要求实施就能在当前会话接续，复用已有分析，查找或建立对应档案 |

Fast 默认分七步展示。明确要求「一句话回答」时，Agent 可以只写结论和核验依据。两条流程都会根据未知因素、影响范围和可逆性决定调查深度。遇到反证或范围扩大，先核对事实与授权，再继续受影响的工作。

例如访客人数更正后，只需重算比率和达标结论。已经核实的成交金额可以保留。两种流程都遵守原授权，关键结果缺少证据时都不能宣称完成。

### 完整流程从 Roadmap 开始

第 0 阶段先查项目里有没有这件事。已有特性从原进度接着做。新特性由 Roadmap 建档，第一次使用会自动准备最小路线图，再进入七阶段。验证通过后，Agent 将交付结果汇总到路线图。

| 你说的话 | Agent 会做什么 |
|---|---|
| 比较几种导出格式 | Fast 给出对比，不建档 |
| 把 CSV 导出放进后续计划 | 只记录提案，暂不实施 |
| 在 v6.9.0 增加 CSV 导出 | 查找并转化已有提案，或直接注册新特性 |
| 继续做 CSV 导出 | 复用原档案和有效证据，不重复注册 |

连续委托时，每阶段只补新的决定或证据。计划完成后可以一次确认审查和验证策略。中断后先查哪些动作已经生效，再补做缺少的部分。例如导出成功后连接断开，先查已有文件和内容，避免重复生成。

**版本号表达规划先后和相对优先级。** 例如 `v6.9.0` 先于 `v6.10.0`。同一版本可以包含多项工作，执行时先核对依赖。本版承诺事项全部实施并验证通过，路线图即标为「已发布」。线下发布由项目自行安排。

## 安装与升级

**只安装一个 `sddu` 技能即可开始。** 如果使用技能管理器，选择本仓库的 `sddu`。手动安装时，将[模板里的 sddu 目录](sddu-project-template/.agents/skills/sddu/)完整复制到项目的 `.agents/skills/sddu/`。两种方式任选其一。已有安装请先看[升级与旧版迁移](.agents/skills/sddu/README.md#升级与旧版迁移)。

### 让 Agent 首次安装

在目标项目根目录发送这段话。

```text
请在当前项目安装 SDDU。将 https://github.com/THZSummer/sddu.git 克隆到项目外的临时目录。
检查目标位置、旧版 .sddu/ 和其他 SDDU 安装。发现已有安装或冲突时先停下，报告位置和版本。
只将 sddu-project-template/.agents/skills/sddu/ 完整复制到当前项目的 .agents/skills/sddu/。
保留其他技能、.sddu-config/ 和 .sddu-workspace/。逐文件核对来源与安装结果。
从安装后的 SKILL.md 读出版本，沿路由表打开 Fast、Roadmap 和状态模板，告诉我如何调用。
```

装好后可直接试用[开头的校对任务](#一分钟体验)。Fast 不创建流程档案。完整流程首次立项时自动准备工作区。

### 有项目规则或已有档案

- **新项目**可选用模板中的[配置](sddu-project-template/.sddu-config/)和[工作区](sddu-project-template/.sddu-workspace/)，分别复制到项目根，已有目录整项跳过。两条流程共享 [common](sddu-project-template/.sddu-config/common/) 规则，见[配置示例](.agents/skills/sddu/README.md#试用项目钩子)。
- **升级 v6.19.0** 时，先核对并备份原来的 `.sddu/` 和 `.agents/skills/sddu/`。旧版移出后只装新版技能。遇到定制、缺件或链接先核实再处理。管理器安装的副本交给原管理器处理。
- **升级和卸载**都保留项目根下的 `.sddu-config/`、`.sddu-workspace/` 和其他技能。步骤及失败恢复见[安装与升级指南](.agents/skills/sddu/README.md#安装与升级)。

## 深入阅读

- [使用指南](.agents/skills/sddu/README.md) 介绍如何开始、继续任务以及查看交付证据。
- [方法论内核](.agents/skills/sddu/SKILL.md) 定义七阶段职责、状态、纠错和完成条件。
- [版本路线图](.sddu-workspace/ROADMAP.md) 记录版本顺序、特性进度和开放问题。
- [v6.20.0 验证报告](.sddu-workspace/specs-tree-root/specs-tree-v6.20.0-standalone-skill/validate-report.md) 记录单目录技能的安装、项目数据隔离、旧版升级和回退实测。
- [v6.19.0 验证报告](.sddu-workspace/specs-tree-root/specs-tree-v6.19.0-seven-stages/validate-report.md) 对照 Fast 和完整流程的交付判断、纠错与接续。
- [v6.10.0 验证报告](.sddu-workspace/specs-tree-root/specs-tree-v6.10.0-roadmap-governance/validate-report.md) 记录 35 个开放问题的复核、提案归属与历史保全检查。
- [v6.9.1 验证报告](.sddu-workspace/specs-tree-root/specs-tree-v6.09.1-roadmap-consistency/validate-report.md) 覆盖异常判定、调版恢复、旧档兼容和首次登记。
- [v6.9.0 验证报告](.sddu-workspace/specs-tree-root/specs-tree-v6.09.0-roadmap-entry/validate-report.md) 记录 Roadmap 注册、断点接续、版本排序和验证回填等 12 组本地场景。
- [v6.8.0 验证汇总](.sddu-workspace/specs-tree-root/specs-tree-v6.08.0-workflow-depth/validate-report.md) 记录该版四项特性累计的 35 项审查和 40 组本地实测，以及首次未通过后的修订与复验。

[MIT 许可证](.agents/skills/sddu/LICENSE)
