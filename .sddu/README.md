<!-- 权威来源：内核 skill（SKILL.md）。本文件是随安装包分发的使用指南。 -->

# SDDU 使用指南

从你想解决的问题开始。告诉 Agent 想得到什么、可以使用哪些材料、哪些操作需要先停下来。它会根据任务选择处理方式，最后给出能核对的结果。

[开始使用](#开始使用) · [继续与纠错](#继续与纠错) · [核对交付](#核对交付) · [安装与升级](#安装与升级) · [常见问题](#常见问题) · [目录与配置](#目录与配置)

## 开始使用

在支持技能的工具中选择 `sddu`。以下用 `/sddu` 表示调用，实际入口可能是 `@sddu` 或技能菜单。也可以直接让 Agent 读取项目根目录的 `.sddu/SKILL.md`。

### 一次性任务

直接给出材料和限制。

```text
/sddu 本期成交 12 笔，独立访客 240 人。按成交笔数除以独立访客数核算，
判断是否达到 8%，只在对话中回答。
```

这里可以用 Fast。Agent 在一条回复里分七步简述行动和依据，核算出 5%，低于目标 3 个百分点。Fast 不创建流程文档，仍可按授权修改实际成果。

### 持续跟踪的任务

说明要保留记录和当前允许做的事。

```text
/sddu 请用完整流程跟踪“降低页面等待时间”，保留各阶段记录。
先只读检查请求日志和现有配置，给我定位依据，暂时不要改配置。
```

完整流程会在项目根的 `.sddu-workspace/specs-tree-root/` 下为任务建立独立目录，例如 `specs-tree-v0.01.0-page-latency/`。需要指定阶段时，用 `<stage> <feature>`，例如 `spec v0.01.0-page-latency`。Agent 会先核对前置材料和当前状态。

## 继续与纠错

| 你想做什么 | 可以直接这样说 |
|---|---|
| 接手已跟踪的工作 | 继续“降低页面等待时间”，先告诉我已验证什么、还缺什么。 |
| 更正材料 | 本期独立访客更正为 300 人，成交仍为 12 笔。只重算受影响的结论。 |
| 限定授权 | 只给改期建议，不改日历，也不通知参会人。 |
| 核对完成情况 | 对照最初目标和最新实测，列出已达成、未达成和还无法确认的部分。 |

前面的核算示例中，分母更正后比率从 5% 变成 4%，达标判断仍为「未达到 8%」。若已在完整流程中跟踪，Agent 会保留原判断和修订依据。Fast 只在当前会话说明变化。已结项任务的新情况另行跟踪。

## 核对交付

先看用户委托的是「核算指标」还是「提升指标」。前者只要核算准确、报告符合要求，即使指标未达标也可以交付。后者还需要同口径的基线和改善后的实际数据。

| 要核对的内容 | 完整流程中的依据 |
|---|---|
| 当前里程碑、下一步与待复核项 | `state.md` |
| 原始问题、目标和不可破坏的限制 | `discovery.md`、`spec.md` |
| 选了什么方案、如何安排和落实 | `plan.md`、`tasks.md`、`build.md` 和实际成果 |
| 准备怎样检查 | `review.md` 和 `validate.md` 两份策略 |
| 当前成果是否符合约定、有没有反例 | `review-report.md` 的逐项审查依据 |
| 用户目标是否达成、有没有副作用 | `validate-report.md` 的实测结果 |

计划完成后可以准备两份策略，各自执行前需要用户确认。判据不变时沿用已有确认。Fast 直接看回复最后的复查结果。关键结果无法观察时，Agent 应说明缺失的证据与恢复条件。

## 安装与升级

项目级安装只需从同一个版本的 [SDDU 项目模板](https://github.com/THZSummer/sddu/tree/main/sddu-project-template) 复制两处目录。

| 从模板复制到项目根的同名位置 | 作用 |
|---|---|
| `.sddu/` | 方法论内核、内部单元和文档模板 |
| `.agents/skills/sddu/` | 工具可发现的启动器，指向 `../../../.sddu/SKILL.md` |

**安装和升级都保留** `.sddu-config/`、`.sddu-workspace/` 和其他技能。普通使用不需要预先复制配置、路线图或工作区种子。

### 让 Agent 操作

在目标项目中发送下列请求。升级时把第一行改为「请升级当前项目的 SDDU」。

```text
请首次安装 SDDU 到当前项目。
从 https://github.com/THZSummer/sddu.git 获取新的项目外副本，使用 sddu-project-template/。
只处理 .sddu/ 和 .agents/skills/sddu/ 两处。先检查当前布局与版本。
首次安装发现任一目标存在时先停止。升级遇到定制、旧布局或缺件时暂停并报告差异。
升级前将旧的两处目录一起备份到项目外，再用新版成对替换，避免嵌套复制。
保留其他技能、.sddu-config/ 和 .sddu-workspace/。
核对两处内容与安装源一致，沿启动器读取实际内核版本，报告路径和验证结果。
```

### 手动首次安装

在**目标项目根目录**使用 Bash。以下假设项目旁边还没有 `sddu-source` 目录。已有可信仓库副本时跳过克隆，把下一段的 `src` 改为其中 `sddu-project-template` 的实际路径。

```bash
git clone https://github.com/THZSummer/sddu.git ../sddu-source
```

确认来源与版本后，整段执行。若任何目标已存在，命令会在复制前停止。

```bash
(
  set -eu
  src=../sddu-source/sddu-project-template
  launcher=.agents/skills/sddu
  for path in .sddu "$launcher"; do
    test -f "$src/$path/SKILL.md" || { echo "安装源缺少 $path/SKILL.md" >&2; exit 1; }
    if [ -e "$path" ] || [ -L "$path" ]; then
      echo "$path 已存在，请按升级说明处理" >&2
      exit 1
    fi
  done
  mkdir -p .agents/skills
  cp -R "$src/.sddu" .sddu
  cp -R "$src/$launcher" "$launcher"
  diff -qr "$src/.sddu" .sddu
  diff -qr "$src/$launcher" "$launcher"
  cd "$launcher"
  grep '^<!-- version: ' ../../../.sddu/SKILL.md
)
```

两次目录比对都应无差异，最后一行显示启动器指向的内核版本。核对它与预期安装版本一致，再让 Agent 处理一条只读请求，确认技能在当前项目可用。

### 手动升级已有项目

1. 获取新的安装源，核对 `sddu-project-template/.sddu/SKILL.md` 的版本头。确认当前项目使用上表中的两处目录。发现旧布局、本地定制或符号链接时，先查清来源与保留方式。
2. 在项目外建立独立备份目录。将原来的 `.sddu/` 和 `.agents/skills/sddu/` **按相对路径移到备份中**。只移动 `sddu` 这一项，保留其他技能。
3. 两个目标位置都空出后，运行上方的复制与核验代码块，让 `src` 指向新版来源。核对版本和实际调用后再决定何时清理备份。
4. 若升级失败，将本次装入的两处目录移开，按原路径成对恢复备份，再核对原版本。不要混用新旧文件。

直接向已有目录运行 `cp -R` 可能生成 `.sddu/.sddu/` 和 `.agents/skills/sddu/sddu/`。这时顶层两个文件仍存在，但启动器可能继续读取旧版。

<details>
<summary>旧布局迁移与用户级复用</summary>

- 旧项目若使用 `workspace/` 存放 SDDU 产物，先确认归属并备份，再迁移到 `.sddu-workspace/`。目标已有内容时逐项核对，保留两边的记录。
- 若 `.agents/skills/` 中有旧版平级 `sddu-*` 单元，先辨认并备份这些单元，移出扫描目录，再安装统一入口。若旧 `.sddu/` 里是单文件 `sddu.md`，先检查其中的用户资料与定制。
- 旧 `.sddu-config/modules/` 钩子按单元迁入 `.sddu-config/sddu-<单元名>/{before,after}.md`，已有文件手动合并。
- 支持用户级技能的工具可将同一对目录装到 `~/.sddu/` 和 `~/.agents/skills/sddu/`。两者仍需保持相对位置，配置与产物继续使用各项目根目录。若同时存在项目级安装，先核对工具实际加载的入口。

</details>

## 常见问题

| 现象 | 优先检查 |
|---|---|
| 工具找不到 SDDU | 检查是否能发现 `.agents/skills/sddu/SKILL.md`。也可让 Agent 直接读项目根的 `.sddu/SKILL.md`。 |
| 升级后仍是旧版本 | 从实际加载的启动器目录解析 `../../../.sddu/SKILL.md`，检查版本头、嵌套副本和用户级安装。 |
| 找不到阶段文档 | 先确认是否使用 Fast。完整流程的记录位于项目根的 `.sddu-workspace/specs-tree-root/`。 |
| 首次立项提示路线图格式不匹配 | 先保留现有文件。若只是未初始化的种子，可让 Agent 按路线图模板初始化。已有历史时先核对迁移方案。 |

## 目录与配置

在完整流程中，`state.md` 的 `phase` 表示已达到的阶段，`status` 表示任务处于追踪、完成、搁置、终止或迁出状态。判断能否继续时，还要看当前摘要中的待复核项。具体规则见[内核状态模型](SKILL.md#2-两字段状态模型)。

- [方法论内核](SKILL.md) 定义路由、阶段、纠错与交付条件。七个阶段依次为 `discovery → spec → plan → tasks → build → review → validate`。
- [Fast](skills/sddu-fast/SKILL.md) 说明轻量处理、七步呈现和升级边界。
- [配置](skills/sddu-config/SKILL.md) 管理项目级钩子与模板覆盖。缺少 `.sddu-config/` 时使用默认配置。需要定制时，例如在计划前补充项目约束，可使用 `.sddu-config/sddu-plan/before.md`。
- [路线图](skills/sddu-roadmap/SKILL.md) 负责规划和登记。没有 `.sddu-workspace/ROADMAP.md` 时，仍可开展任务。
- [项目文档](skills/sddu-docs/SKILL.md) 用于生成或更新项目全景文档。

[MIT 许可证](LICENSE)
