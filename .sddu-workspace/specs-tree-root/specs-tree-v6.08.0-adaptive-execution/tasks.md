# 任务分解：方案试验、任务调整与独立审查

> **文档定位**: FR-ADAPT-001 · v6.8.0 · 任务分解
> **前置依赖**: [规格](spec.md)、[计划](plan.md)
> **创建人**: SDDU Tasks Agent
> **创建时间**: 2026-12-14
> **版本**: v1.1
> **更新人**: SDDU Build Agent
> **更新时间**: 2026-12-14
> **更新说明**: 完成 5 项实施自检，原任务定义不变。

## 1. 依赖拓扑总览

```text
Wave 1   TASK-001 选方案      TASK-002 排任务
Wave 2   TASK-003 执行（001、002）    TASK-004 审查（001）
Wave 3   TASK-005 Fast（003、004）
```

优先检查旧条款是否相互矛盾。各任务按实际前置逐项执行，涉及的模板由所属单元一并修改。

## 2. 任务列表

在仓库根目录先加载此函数。检查词用于辅助定位，行为见[实测策略](validate.md)。

```powershell
function Assert-SdduChoice {
    param([string[]]$Paths, [string[]]$Patterns)
    foreach ($path in $Paths) {
        $a = Get-FileHash -LiteralPath $path -Algorithm SHA256 -ErrorAction Stop
        $b = Get-FileHash -LiteralPath "sddu-project-template/$path" -Algorithm SHA256 -ErrorAction Stop
        if ($a.Hash -ne $b.Hash) {throw "安装文件不同 $path"}
    }
    $body = Get-Content -LiteralPath $Paths[0] -Raw -Encoding UTF8 -ErrorAction Stop
    foreach ($word in $Patterns) {
        if (-not $body.Contains($word)) {throw "缺少 $word"}
    }
    "OK $($Paths[0])"
}
```

### TASK-001: 按约束选择和核实路径

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | 无 |
| **执行波次** | 1 |
| **对应 FR** | FR-001、FR-002、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　在 §5.2～5.3、§8 比较复用与最小变更，说明试验条件、范围与停止依据。按真实选项调整列数，在原推荐栏保留选择依据。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-plan/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-plan/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-plan/contracts/plan.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-plan/contracts/plan.md` |

**验收标准**

- [x] 单一选择能记录真实限制，不强列备选。
- [x] 试验注明影响选择的条件与边界，涉及实施时留给后续任务。

**验证命令**

```powershell
Assert-SdduChoice -Paths @('.sddu/skills/sddu-plan/SKILL.md','.sddu/skills/sddu-plan/contracts/plan.md') -Patterns @('最小变更','推翻','只读','停止')
```

### TASK-002: 按就绪条件与价值安排任务

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | 无 |
| **执行波次** | 1 |
| **对应 FR** | FR-002、FR-003、FR-004、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　在 §5 与 §8 按依赖、风险、价值和成本安排顺序，保留历史并同步导出。用先排除风险再消费结果的例子替换整波并行示例。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-tasks/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-tasks/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-tasks/contracts/tasks.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-tasks/contracts/tasks.md` |

**验收标准**

- [x] 不绕过依赖，同写入对象有明确顺序。
- [x] 保留原编号，调整定义时同步导出，防止为数量凑任务。

**验证命令**

```powershell
Assert-SdduChoice -Paths @('.sddu/skills/sddu-tasks/SKILL.md','.sddu/skills/sddu-tasks/contracts/tasks.md') -Patterns @('就绪','价值','成本','写入','tasks.json')
```

### TASK-003: 按实际结果调整下一步

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001、TASK-002 |
| **执行波次** | 2 |
| **对应 FR** | FR-002、FR-003、FR-004、NFR-002 |
| **状态** | completed |

**描述**　在关键动作后核对预期，辨别局部修复与交还上游的条件。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-build/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-build/SKILL.md` |

**验收标准**

- [x] 一个阻塞不牵连其他就绪项。
- [x] 前提失效暂停受影响分支，试验结果和自检不自动结项。

**验证命令**

```powershell
Assert-SdduChoice -Paths @('.sddu/skills/sddu-build/SKILL.md') -Patterns @('预期','就绪','独立','重排')
```

### TASK-004: 独立推导预期并核对反例

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-005、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　在 §5 从约定推导预期，主动寻找反例和共同盲区。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-review/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-review/SKILL.md` |

**验收标准**

- [x] 上游测试与实现共同遗漏边界时仍可识别。
- [x] 静态证据不足保留未决，不触发实测或必需第二人。

**验证命令**

```powershell
Assert-SdduChoice -Paths @('.sddu/skills/sddu-review/SKILL.md') -Patterns @('独立','反例','复杂度','证据')
```

### TASK-005: 在 Fast 复用轻量判断

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-003、TASK-004 |
| **执行波次** | 3 |
| **对应 FR** | FR-001、FR-002、FR-003、FR-004、FR-005、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　在 G3～G6 复用证据和反例判断，保持七行及 G7。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-fast/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-fast/SKILL.md` |

**验收标准**

- [x] 简单操作使用已有证据，不额外追问、评分或建档。
- [x] 保留 G1～G7 与 G7 回读，发生冲突不强行执行。

**验证命令**

```powershell
Assert-SdduChoice -Paths @('.sddu/skills/sddu-fast/SKILL.md') -Patterns @('复用','反例','就绪','实际')
```

## 3. 任务汇总

| 统计项 | 数值 |
|---|---|
| 总任务数 | 5 |
| S 级 | 0 |
| M 级 | 5 |
| L 级 | 0 |
| 执行波次 | 3 |

[任务定义](tasks.json)与本表同步，进度只记在本文。

## 4. 执行策略

| 波次 | 任务 | 策略 |
|---|---|---|
| 1 | TASK-001、TASK-002 | 先处理可能使后续执行越界的试验条件，再处理任务调度。 |
| 2 | TASK-003、TASK-004 | 核实各自前置。审查规则不依赖执行单元的完成。 |
| 3 | TASK-005 | 复用前两项已成形的判断，检查轻量路径。 |

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|---|---|---|---|
| v1.0 | 定义五项任务、依赖和自检。 | 2026-12-14 | SDDU Tasks Agent |
| v1.1 | 记录 5 项实施和自检进度。 | 2026-12-14 | SDDU Build Agent |
