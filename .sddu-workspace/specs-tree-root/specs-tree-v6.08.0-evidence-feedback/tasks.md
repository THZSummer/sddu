# 任务分解：基于证据的反馈与纠错

> **文档定位**: FR-FEEDBACK-001 · v6.8.0 · Build 实施清单
> **前置依赖**: [spec.md](spec.md) 和 [plan.md](plan.md)
> **创建人**: SDDU Tasks Agent
> **创建时间**: 2026-12-13
> **版本**: v1.1
> **更新人**: SDDU Build Agent
> **更新时间**: 2026-12-13
> **更新说明**: 按波次实施并自检，详见 [构建报告](build.md)。

## 1. 依赖拓扑总览

```text
Wave 1
  TASK-001 [M]  统一内核中的纠错与推进条件

Wave 2
  TASK-002 [M]  区分原因推测与交付承诺
  TASK-003 [M]  按实际依赖修订方案和任务
  TASK-004 [M]  让执行错误就地修复，歧义交回原职责单元
  TASK-005 [M]  分离审查策略、当轮结论和复审
  TASK-006 [M]  让最终实测决定能否交付
  TASK-007 [M]  让 Fast 在会话内处理更正并复查

Wave 3
  TASK-008 [M]  说明如何接手并核对安装副本
```

[ADR-040](ADR-040-evidence-feedback.md) 仍为 PROPOSED。按方案 B 排布，七阶段和现有产物保留。Wave 2 各任务按内核约定独立修改不同文件。Review 与 Validate 在此处指指令及其模板的修改，实际审查和实测要等构建完成。

## 2. 任务列表

从仓库根目录在 PowerShell 中先加载下列只读函数，再执行各任务的命令。检查源文件和对应安装副本的内容一致性，并定位必须核对的条款。等义改写时对照判据调整匹配式。文字匹配只能筛出遗漏，实际判断与操作还需按[审查策略](review.md)和[验证策略](validate.md)检验。

```powershell
function Assert-SdduPair {
    param([string]$Path, [string[]]$Need, [string]$Reject)
    $copy = "sddu-project-template/$Path"
    $body = Get-Content -LiteralPath $Path -Raw -Encoding UTF8 -ErrorAction Stop
    $sourceHash = (Get-FileHash -LiteralPath $Path -Algorithm SHA256 -ErrorAction Stop).Hash
    $copyHash = (Get-FileHash -LiteralPath $copy -Algorithm SHA256 -ErrorAction Stop).Hash
    if (-not $body.Trim() -or $sourceHash -ne $copyHash) { throw "文件为空或副本不一致 $Path" }
    foreach ($pattern in $Need) {
        if ($body -notmatch $pattern) { throw "未找到 $pattern in $Path" }
    }
    if ($Reject -and $body -match $Reject) { throw "需核对 $Reject in $Path" }
    "OK $Path"
}
```

### TASK-001: 统一内核中的纠错与推进条件

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | 无 |
| **执行波次** | 1 |
| **对应 FR** | FR-001、FR-002、FR-003、FR-004、FR-005、FR-006、FR-007、NFR-003 |
| **状态** | completed |

**描述**　在 §1–6、§8 集中说明何时查证、交给谁修正、何时可以推进。保留常规路径和原有阶段枚举。

**涉及文件**

| 操作 | 文件路径 |
|:--:|---|
| MODIFY | `.sddu/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/SKILL.md` |

**验收标准**

- [x] 明确区分冲突、缺证与已证实失败。按原授权修正最早受影响的判断，依赖不明先核实。没有新信息时停止重复，允许继续独立工作。
- [x] 普通跳步、回退、父特性上限、依赖和终态约束继续生效。修订保留历史，正文指向待复核内容，只有首次满足相邻推进条件才追加历史。
- [x] 区分策略、有效审查和最终实测。关键项失败、未测、冲突或失效时不结项。仅在首次成功结项时触发既有路线图回填。

**验证命令**

```powershell
Assert-SdduPair -Path '.sddu/SKILL.md' -Need @('冲突','证据不足|缺证|缺少证据','复核|复审','未测|未验证','phaseHistory','回填')
```

### TASK-002: 区分原因推测与交付承诺

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-001、FR-002、FR-006、NFR-002 |
| **状态** | completed |

**描述**　Discovery 核对原归因，Spec 维护目标和验收条件。两处完成步骤引用内核，修订写回对应的原产物。

**涉及文件**

| 操作 | 文件路径 |
|:--:|---|
| MODIFY | `.sddu/skills/sddu-discovery/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-discovery/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-spec/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-spec/SKILL.md` |

**验收标准**

- [x] 用户猜测被推翻时保留原始诉求与反证。更正事实不自动改变成功判据，涉及目标或授权变化时只确认差异。
- [x] 两单元均区分首次完成和后续修订，不能将复核上游内容解释为阶段回退。

**验证命令**

```powershell
Assert-SdduPair -Path '.sddu/skills/sddu-discovery/SKILL.md' -Need @('归因|假设|推测','反证|新证据|更正','内核')
Assert-SdduPair -Path '.sddu/skills/sddu-spec/SKILL.md' -Need @('勘误|事实更正|事实修正','授权|承诺','内核')
```

### TASK-003: 按实际依赖修订方案和任务

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-002、FR-003、FR-006、FR-007 |
| **状态** | completed |

**描述**　Plan 追溯受影响的方案前提和决策。Tasks 据此调整依赖关系，保留仍有效的成果。

**涉及文件**

| 操作 | 文件路径 |
|:--:|---|
| MODIFY | `.sddu/skills/sddu-plan/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-plan/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-tasks/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-tasks/SKILL.md` |

**验收标准**

- [x] 两单元写明保留独立成果，复核依赖已变的结果，先调查关系不明的部分。没有证据支持时不得沿用旧通过结论。
- [x] 原记录保留变更依据，受阻任务说明恢复条件，独立任务可继续。修订和首次完成均引用内核。

**验证命令**

```powershell
Assert-SdduPair -Path '.sddu/skills/sddu-plan/SKILL.md' -Need @('前提|假设变化','复核|重审','内核')
Assert-SdduPair -Path '.sddu/skills/sddu-tasks/SKILL.md' -Need @('依赖','复用|保留','独立|未受影响','内核')
```

### TASK-004: 让执行错误就地修复，歧义交回原职责单元

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-001、FR-002、FR-003、FR-006、FR-007 |
| **状态** | completed |

**描述**　对齐 Build 的工作流程、完成步骤、禁令和异常处理。保留禁止 Build 自行修改规格或方案的限制。

**涉及文件**

| 操作 | 文件路径 |
|:--:|---|
| MODIFY | `.sddu/skills/sddu-build/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-build/SKILL.md` |

**验收标准**

- [x] 执行失误只修复受影响成果并记录前后差异。归因或标准有疑问时由内核调度相应单元查证，不要求用户回退重跑。
- [x] 条件不变且重试无新信息时说明缺口和继续条件，处理独立任务。自测范围不代替最终实测。

**验证命令**

```powershell
Assert-SdduPair -Path '.sddu/skills/sddu-build/SKILL.md' -Need @('局部|执行失误|执行错误','新信息|新证据','独立|未受影响','内核') -Reject '提示用户运行.+sddu-spec'
```

### TASK-005: 分离审查策略、当轮结论和复审

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-003、FR-004、FR-005、FR-006、NFR-003 |
| **状态** | completed |

**描述**　对齐 Review 指令、两个契约与示例。策略在计划后拟定，确认后才用于审查已构建的成果。

**涉及文件**

| 操作 | 文件路径 |
|:--:|---|
| MODIFY | `.sddu/skills/sddu-review/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-review/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-review/contracts/review.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-review/contracts/review.md` |
| MODIFY | `.sddu/skills/sddu-review/contracts/review-report.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-review/contracts/review-report.md` |

**验收标准**

- [x] 策略仅列清单、依据和方法。报告标出本轮成果、检查范围、阻塞及复核依据，不能用旧通过结论覆盖新改动。
- [x] 明确阻塞优先于标题，单纯建议数量不构成业务阻塞。存在阻塞时保留报告但不推进，已 reviewed 的复审不重复推进。

**验证命令**

```powershell
Assert-SdduPair -Path '.sddu/skills/sddu-review/SKILL.md' -Need @('复审|复核','阻塞','内核') -Reject '阻塞 1 项.{0,20}有条件通过|有条件通过.{0,20}阻塞 1 项'
Assert-SdduPair -Path '.sddu/skills/sddu-review/contracts/review.md' -Need @('(?m)^# .*审查策略','审查方法') -Reject 'build\.md|pass_count|blocking_count'
Assert-SdduPair -Path '.sddu/skills/sddu-review/contracts/review-report.md' -Need @('本轮|适用范围|审查范围','复核|复审','阻塞')
```

### TASK-006: 让最终实测决定能否交付

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-001、FR-003、FR-004、FR-005、FR-006、FR-007、NFR-002、NFR-003 |
| **状态** | completed |

**描述**　对齐 Validate 的前置、实测、输出及示例。按当前成果和约定目标逐项判定，保留失败轮次与新证据。

**涉及文件**

| 操作 | 文件路径 |
|:--:|---|
| MODIFY | `.sddu/skills/sddu-validate/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-validate/SKILL.md` |
| MODIFY | `.sddu/skills/sddu-validate/contracts/validate.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-validate/contracts/validate.md` |
| MODIFY | `.sddu/skills/sddu-validate/contracts/validate-report.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-validate/contracts/validate-report.md` |

**验收标准**

- [x] 策略只有预期和方法。执行须有已确认策略及当前有效的 review-report.md，报告用 R 表示轮次、V 表示场景。未测、冲突和实测失败分别说明。
- [x] 关键项未满足时不能定稿、推进或回填。延迟效果按原约定判断，实测通过后仅调用一次内核完成协议。

**验证命令**

```powershell
Assert-SdduPair -Path '.sddu/skills/sddu-validate/SKILL.md' -Need @('review-report\.md','未测|未实测','冲突|待核实','内核')
Assert-SdduPair -Path '.sddu/skills/sddu-validate/contracts/validate.md' -Need @('(?m)^# .*验证策略','预期') -Reject 'review-report\.md|fr_pct|blocking_count'
Assert-SdduPair -Path '.sddu/skills/sddu-validate/contracts/validate-report.md' -Need @('review-report\.md','R1','V1','未测|未实测','待核实|冲突')
```

### TASK-007: 让 Fast 在会话内处理更正并复查

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-001、FR-002、FR-003、FR-005、FR-006、FR-007、NFR-001、NFR-002、NFR-003 |
| **状态** | completed |

**描述**　统一 Fast 的职责、步骤、护栏、异常和示例。以用户明确指定 Fast 的单场会议调整说明如何核对实际冲突。

**涉及文件**

| 操作 | 文件路径 |
|:--:|---|
| MODIFY | `.sddu/skills/sddu-fast/SKILL.md` |
| MODIFY | `sddu-project-template/.sddu/skills/sddu-fast/SKILL.md` |

**验收标准**

- [x] 保留七步。G4 描述步骤，G7 给出实测或缺证原因。更正后仅重查相关条件，不重复索取已知信息。
- [x] 同一失败与完整流程结论一致。停止无效重复，继续独立工作。会话中说明影响，不建特性目录、报告或状态记录。

**验证命令**

```powershell
Assert-SdduPair -Path '.sddu/skills/sddu-fast/SKILL.md' -Need @('日程|会议','G7','新信息|新证据','纠正|更正') -Reject 'G4 (实测数据|报告|不可假造|如实报告)'
```

### TASK-008: 说明如何接手并核对安装副本

| 属性 | 值 |
|---|---|
| **复杂度** | M |
| **前置依赖** | TASK-002、TASK-003、TASK-004、TASK-005、TASK-006、TASK-007 |
| **执行波次** | 3 |
| **对应 FR** | FR-003、FR-004、FR-005、FR-006、NFR-001、NFR-002、NFR-003 |
| **状态** | completed |

**描述**　在 README 简述接手与交付判断，链接内核。汇总各任务的文件和自检证据，交给后续审查。

**涉及文件**

| 操作 | 文件路径 |
|:--:|---|
| MODIFY | `.sddu/README.md` |
| MODIFY | `sddu-project-template/.sddu/README.md` |

**验收标准**

- [x] 说明从当前摘要找到待复查内容，确认最新报告适用于当前成果，并说明 Fast 的会话边界。保持判断规则集中在内核。
- [x] 14 对文件逐一一致。按计划核对文件范围，未变更启动器、用户配置、状态模板和旧档案，未引入必填字段或新运行时。

**验证命令**

```powershell
Assert-SdduPair -Path '.sddu/README.md' -Need @('待复核|待复查|未决','实测|验证报告','Fast','SKILL\.md')
$planPath = '.sddu-workspace/specs-tree-root/specs-tree-v6.08.0-evidence-feedback/plan.md'
$files = @(Select-String -LiteralPath $planPath -Pattern '^\| MODIFY \| `([^`]+)`' -Encoding UTF8 |
    ForEach-Object { $_.Matches[0].Groups[1].Value } | Sort-Object -Unique)
if ($files.Count -ne 14) { throw '核对 plan.md 的文件清单' }
foreach ($file in $files) { Assert-SdduPair -Path $file }
```

## 3. 任务汇总

| 统计项 | 数值 |
|---|:--:|
| 总任务数 | 8 |
| S 级 (简单) | 0 |
| M 级 (中等) | 8 |
| L 级 (复杂) | 0 |
| 执行波次 | 3 |

每项至少涉及一对文件，预计单项修改少于 200 行。共 14 个源文件及 14 个安装副本。同步生成的 [tasks.json](tasks.json) 仅供读取任务、依赖和波次，实施进度以本文为准。

## 4. 执行策略

| 波次 | 任务 | 策略 |
|:--:|---|---|
| 1 | TASK-001 | 先明确内核中可引用的条款，特别是修订既有里程碑不推进、失效后复核、首次通过才推进。 |
| 2 | TASK-002、TASK-003、TASK-004、TASK-005、TASK-006、TASK-007 | 均依赖 TASK-001，可并行。按任务逐对修改并自检。同一条规则只在内核定义。 |
| 3 | TASK-008 | 待 Wave 2 的六项任务完成后核对文档与副本，整理交接。 |

Build 开始时保留规格和相关文件的基线。完成一项就更新该项状态，在 `build.md` 记录改动与自检结果。若共用条件变化，只重查依赖它的任务。分支全部完成后再按内核同步构建阶段。需求与审查、验证的对应关系见[验证策略 §3](validate.md#3-测试覆盖验证)。

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|---|---|---|---|
| v1.0 | 从计划的文件清单分解出 8 个任务及各自检查方法。 | 2026-12-13 | SDDU Tasks Agent |
| v1.1 | 更新 8 项任务的构建状态及自检清单，保持任务定义和依赖不变。 | 2026-12-13 | SDDU Build Agent |
