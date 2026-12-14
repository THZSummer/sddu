# 任务分解：从真实问题到实际效果的验证

> **文档定位**: FR-OUTCOME-001 · v6.8.0 · Build 实施清单
> **前置依赖**: [spec.md](spec.md) 和 [plan.md](plan.md)
> **创建人**: SDDU Tasks Agent
> **创建时间**: 2026-12-13
> **版本**: v1.1
> **更新人**: SDDU Build Agent
> **更新时间**: 2026-12-13
> **更新说明**: 6 项任务与 12 条验收标准已完成实施自检。

## 1. 依赖拓扑总览

```text
Wave 1    TASK-001 内核
              ↓
Wave 2    TASK-002 Discovery    TASK-003 Spec
              ↓ 两项均完成
Wave 3    TASK-004 Review       TASK-005 Validate    TASK-006 Fast
```

[ADR-041](ADR-041-outcome-verification.md) 处于 PROPOSED。各任务同时维护源文件和安装副本，按 M 级估算。正式审查和实测使用各自策略。

## 2. 任务列表

在仓库根目录加载以下 PowerShell 函数。命令核对文件、安装一致性和条款线索。语义及行为由[审查策略](review.md)和[验证策略](validate.md)覆盖。

```powershell
function Assert-SdduOutcome {
    param([string]$Path, [string[]]$Patterns)
    $body = Get-Content -LiteralPath $Path -Raw -Encoding UTF8 -ErrorAction Stop
    $a = Get-FileHash -LiteralPath $Path -Algorithm SHA256 -ErrorAction Stop
    $b = Get-FileHash -LiteralPath "sddu-project-template/$Path" -Algorithm SHA256 -ErrorAction Stop
    if ($a.Hash -ne $b.Hash) { throw "安装副本有差异 $Path" }
    foreach ($pattern in $Patterns) {
        if ($body -notmatch $pattern) { throw "需核对 $pattern in $Path" }
    }
    "OK $Path"
}
```

### TASK-001: 界定本次委托及交付判断

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | 无 |
| **执行波次** | 1 |
| **对应 FR** | FR-002、FR-004、FR-005、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　在 §6 用一句话关联原始问题、承诺范围、实际结果与关键约束。保留原有纠错和单次推进条件。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/SKILL.md` |

**验收标准**

- [x] 分析与改变结果两种委托使用各自判据，不因准确报告误判业务目标。
- [x] 不新增阶段、审批、状态、必填表格或重复的完成规则。

**验证命令**

```powershell
Assert-SdduOutcome -Path '.sddu/SKILL.md' -Patterns @('承诺范围|本次委托','副作用|不可破坏')
```

### TASK-002: 主动检验关键归因

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-001、FR-002、NFR-001 |
| **状态** | completed |

**描述**　在 §5 优先查现状和能推翻初始判断的事实。目标清楚时省去无关追问，保持原授权。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-discovery/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-discovery/SKILL.md` |

**验收标准**

- [x] 有日志时主动区分查询与总等待，不能将猜测直接写为已证实的原因。
- [x] 明确授权范围，已知条件不重复询问。

**验证命令**

```powershell
Assert-SdduOutcome -Path '.sddu/skills/sddu-discovery/SKILL.md' -Patterns @('反例|反证','主动|优先核对|先查')
```

### TASK-003: 把目标写成可观察的判据

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-002、FR-003、FR-005、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　在 §5.2～5.5 区分分析与改变结果、绝对值与相对变化，列出适用的观察口径和不可破坏的条件。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-spec/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-spec/SKILL.md` |

**验收标准**

- [x] 验收条件能说明本次谁用、观察什么、达到什么和不能损害什么。
- [x] 缺基线时区分绝对达标与相对改善。没有可比数据时不作幅度承诺。

**验证命令**

```powershell
Assert-SdduOutcome -Path '.sddu/skills/sddu-spec/SKILL.md' -Patterns @('基线','可比|同口径')
```

### TASK-004: 审查判据能否覆盖原始诉求

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-002、TASK-003 |
| **执行波次** | 3 |
| **对应 FR** | FR-002、FR-004、FR-005 |
| **状态** | completed |

**描述**　在 §5.2 静态追踪原始诉求到验收项，指出仅能证明局部成功的缺口。不得代做最终实测。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-review/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-review/SKILL.md` |

**验收标准**

- [x] 规格漏掉端到端等待时可从原始诉求识别缺口。
- [x] 审查只静态判断检查方法能否覆盖原问题，不执行最终测量。

**验证命令**

```powershell
Assert-SdduOutcome -Path '.sddu/skills/sddu-review/SKILL.md' -Patterns @('原始诉求|原问题','局部|替代指标')
```

### TASK-005: 从实际使用路径验证交付

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-002、TASK-003 |
| **执行波次** | 3 |
| **对应 FR** | FR-001、FR-002、FR-003、FR-004、FR-005、NFR-002 |
| **状态** | completed |

**描述**　在 §5～6 对照原始问题、关键规格、实际结果和副作用，区分可用、达标、未决和长期效果。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-validate/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-validate/SKILL.md` |

**验收标准**

- [x] 实测覆盖当前使用路径和关键副作用。9.2 秒不能通过 5 秒目标。
- [x] 明确哪些观察可支持完成，哪些仅支持局部改善。缺证或延迟效果按实际承诺处理。

**验证命令**

```powershell
Assert-SdduOutcome -Path '.sddu/skills/sddu-validate/SKILL.md' -Patterns @('副作用','基线|同口径')
```

### TASK-006: 在 Fast 中复用目标和实测依据

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-002、TASK-003 |
| **执行波次** | 3 |
| **对应 FR** | FR-002、FR-004、FR-005、NFR-001、NFR-002 |
| **状态** | completed |

**描述**　在 G1、G2 与 G7 保留目标、约束和回读结果，已充分的观察可复用，保持七步与会话边界。

**涉及文件**

| 操作 | 文件路径 |
|---|---|
| MODIFY | `.sddu/skills/sddu-fast/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-fast/SKILL.md` |

**验收标准**

- [x] G2 与 G7 可在既有七步中核对目标、冲突和无关对象。
- [x] 日程任务不建流程档案，已有观察足以判断时可直接复用。

**验证命令**

```powershell
Assert-SdduOutcome -Path '.sddu/skills/sddu-fast/SKILL.md' -Patterns @('复用|一次回读','约束|不得改变')
```

## 3. 任务汇总

| 统计项 | 数值 |
|---|---|
| 总任务数 | 6 |
| S 级 (简单) | 0 |
| M 级 (中等) | 6 |
| L 级 (复杂) | 0 |
| 执行波次 | 3 |

[机器可读清单](tasks.json)仅表达任务定义，进度以本文为准。

## 4. 执行策略

| 波次 | 任务 | 策略 |
|---|---|---|
| 1 | TASK-001 | 保存原始基线，先明确内核判据。 |
| 2 | TASK-002、TASK-003 | 在独立文件中分别处理证据来源和业务判据。 |
| 3 | TASK-004、TASK-005、TASK-006 | 统一静态审查、实际验证与快速处理的边界，核对 6 对文件后交接。 |

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|---|---|---|---|
| v1.0 | 拟定 6 项任务和检查方法。 | 2026-12-13 | SDDU Tasks Agent |
| v1.1 | 更新实施进度，任务定义未变。 | 2026-12-13 | SDDU Build Agent |
