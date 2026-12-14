# 任务分解：跨场景复用与流程深度自适应

> **文档定位**: FR-DEPTH-001 · v6.8.0 · 任务分解
> **前置依赖**: [规格](spec.md)、[方案](plan.md)
> **创建人**: SDDU Tasks Agent
> **创建时间**: 2026-12-14
> **版本**: v1.1
> **更新人**: SDDU Build Agent
> **更新时间**: 2026-12-14
> **更新说明**: 已完成 5 项实施自检，任务定义不变。

## 1. 依赖拓扑总览

- Wave 1 先核对入口、历史展示和交付协议，完成 001。
- Wave 2 依赖 001，分别落实 002 和 003。
- Wave 3 根据当前有效的 002 和 003，逐项完成 004 和 005。

## 2. 任务列表

在仓库根目录先加载此函数。检查词用于辅助定位，行为见[实测策略](validate.md)。

```powershell
function Assert-SdduDepth {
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

### TASK-001: 统一入口与投入判断

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | 无 |
| **执行波次** | 1 |
| **对应 FR** | FR-001、FR-002、FR-004、FR-005、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　内核 §4 统一路由与深度选择，保留 §4.1 和 §6 约束。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/SKILL.md` |

**验收标准**

- [x] 明确指定的正式跟踪不被自动切换，简单任务可直接处理。
- [x] 无评分要求，出现风险只加深相关部分，权限与交付判据不变。

**验证命令**

```powershell
Assert-SdduDepth -Paths @('.sddu/SKILL.md') -Patterns @('复杂度','可逆性','Fast','影响范围')
```

### TASK-002: 按已知事实界定委托

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-001、FR-002、FR-003、NFR-001 |
| **状态** | completed |

**描述**　Discovery 按关键未知选择调查范围，已有材料充分就停止。Spec 按交付对象确定证据，避免让用户填写流程模板。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-discovery/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-discovery/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-spec/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-spec/SKILL.md` |

**验收标准**

- [x] 证据充分不穷举问题，缺口只问影响决定的一点。
- [x] 区别建议与实际行动，不把模板转交用户填写。

**验证命令**

```powershell
Assert-SdduDepth -Paths @('.sddu/skills/sddu-discovery/SKILL.md','.sddu/skills/sddu-spec/SKILL.md') -Patterns @('已知','未知','证据')
```

### TASK-003: 按实际对象安排工作

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-001、FR-003、FR-004、NFR-001 |
| **状态** | completed |

**描述**　Plan 按实际对象说明影响和恢复办法。Tasks 用适合领域的对象、验收方法和工作量安排步骤。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-plan/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-plan/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-tasks/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-tasks/SKILL.md` |

**验收标准**

- [x] 非文件任务不虚构路径，说明影响对象和恢复办法。
- [x] 可用观察、复算和实际操作描述工作量及验收。

**验证命令**

```powershell
Assert-SdduDepth -Paths @('.sddu/skills/sddu-plan/SKILL.md','.sddu/skills/sddu-tasks/SKILL.md') -Patterns @('实际对象','恢复','取舍')
```

### TASK-004: 按委托交付并核验

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-002、TASK-003 |
| **执行波次** | 3 |
| **对应 FR** | FR-002、FR-003、FR-004、FR-005、NFR-002 |
| **状态** | completed |

**描述**　Build 在既有自检中纳入资料、日程等非代码成果。Review 按实际约束选择静态检查，独立审查结论。Validate 用实际使用方式判定，区分未测、不适用和未受托的结果。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-build/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-build/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-review/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-review/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-validate/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-validate/SKILL.md` |

**验收标准**

- [x] 软件保留适用测试，非代码任务使用实际对象自检与复查。
- [x] 实测不可用不得写成不适用，正式流程有完整记录。

**验证命令**

```powershell
Assert-SdduDepth -Paths @('.sddu/skills/sddu-build/SKILL.md','.sddu/skills/sddu-review/SKILL.md','.sddu/skills/sddu-validate/SKILL.md') -Patterns @('非代码','复算','自检')
```

### TASK-005: 落实 Fast 边界与使用指引

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001、TASK-002、TASK-003 |
| **执行波次** | 3 |
| **对应 FR** | FR-001、FR-002、FR-003、FR-004、FR-005、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　Fast 扩展轻任务示例，按风险处理边界，保留七行和实际回读。在使用说明中展示同一问题的轻量处理与完整跟踪。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-fast/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-fast/SKILL.md` |
| MODIFY | `.sddu/README.md` |
| MODIFY | `sddu-project-template/.sddu/README.md` |

**验收标准**

- [x] 明确的分析和日程按七步执行，零流程文档。
- [x] 超出权限或原有范围不写入，用户可从说明了解何时需正式跟踪。

**验证命令**

```powershell
Assert-SdduDepth -Paths @('.sddu/skills/sddu-fast/SKILL.md','.sddu/README.md') -Patterns @('影响','可逆','七步','不自动')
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
| 1 | TASK-001 | 先明确什么条件下保留正式流程，核对交付与审批约束。 |
| 2 | TASK-002、TASK-003 | 明确用户对象、证据、计划与任务定义。 |
| 3 | TASK-004、TASK-005 | 先贯通实施、审查和验证，再对齐轻量入口与使用说明。 |

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|---|---|---|---|
| v1.0 | 定义五项任务及依赖。 | 2026-12-14 | SDDU Tasks Agent |
| v1.1 | 记录实施与自检进度。 | 2026-12-14 | SDDU Build Agent |
