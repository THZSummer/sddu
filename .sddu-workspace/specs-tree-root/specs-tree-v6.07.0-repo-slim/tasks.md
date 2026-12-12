# 任务分解：v6.07.0-repo-slim

> **文档定位**: SDDU 任务清单 — 将技术方案分解为原子任务，作为 build 阶段的输入  
> **前置依赖**: plan.md（纯删除 + 文案改写）、spec.md（FR-001~007）  
> **创建人**: SDDU Tasks Agent  
> **创建时间**: 2026-12-13  
> **版本**: v1.0  
> **更新人**: SDDU Tasks Agent  
> **更新时间**: 2026-12-13  
> **更新说明**: 初始创建（5 任务 / 2 波次，改动面小不设并行复杂度）

## 1. 依赖拓扑总览

```
Wave 1 ─── 删除（无依赖，可并行；前置 grep 终核）
  TASK-001 [S]  git rm 四片（docs / examples / e2e / scripts）
  TASK-002 [S]  .gitignore 失效条目清理

Wave 2 ─── 连带改写（依赖 Wave 1 落位）
  TASK-003 [M]  README 安装节重写 + 迁移说明段
  TASK-004 [S]  薄启动器提示文案 + 双侧同步
  TASK-005 [S]  终检：grep 清零 + 六件套校验 + 走查
```

## 2. 任务列表

### TASK-001: git rm 四片

| 属性 | 值 |
|------|-----|
| **复杂度** | S |
| **前置依赖** | 无（先跑删除前 grep 终核） |
| **执行波次** | 1 |
| **对应 FR** | FR-001 / FR-002 / FR-003 |

**描述**: 删除前对 `docs/`、`examples/`、`e2e/`、`scripts/` 做全仓活引用 grep 终核（能力层 + README；历史档案豁免），确认零命中后 `git rm -r` 四片。

**涉及文件**: 四目录（49 文件）。

**验收标准**:
- [ ] 四目录不存在，`git log --diff-filter=D` 可见删除记录（NFR-001）
- [ ] 仓库根顶层 = 6 条目（NFR-002）

**验证命令**:
```bash
ls -A | sort   # 期望：.agents .git .gitignore .sddu .sddu-config .sddu-workspace sddu-project-template
```

### TASK-002: .gitignore 清理

| 属性 | 值 |
|------|-----|
| **复杂度** | S |
| **前置依赖** | TASK-001（e2e 删除后 coverage/ 等才成失效条目） |
| **执行波次** | 1 |
| **对应 FR** | FR-006 |

**描述**: 删除 coverage/ 等 jest 时代产物条目；保留日志 / OS / IDE / 临时文件通用条目。

**验收标准**:
- [ ] 剩余条目无 jest / coverage 相关

**验证命令**:
```bash
grep -i 'coverage\|jest' .gitignore   # 期望空
```

### TASK-003: README 安装节重写 + 迁移说明

| 属性 | 值 |
|------|-----|
| **复杂度** | M |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-004 |

**描述**: `.sddu/README.md`：① 删 install.sh 引用行；② 手工复制命令复核（本体 + 薄启动器，可直接执行）；③ 新增「旧布局升级迁移」段：v6.6 前旧 `workspace/` → `mv workspace .sddu-workspace`；旧平级 `sddu-*` skill 目录 → 删除（可再生）；v6.1/v6.2 `.sddu/sddu.md` 旧本体 → 备份后删除重装。

**验收标准**:
- [ ] `grep install.sh .sddu/README.md` 零命中
- [ ] 复制命令逐条可执行（抽验）
- [ ] 迁移说明覆盖三种旧形态

**验证命令**:
```bash
grep -n 'install' .sddu/README.md | grep -v installation || true
```

### TASK-004: 薄启动器文案 + 双侧同步

| 属性 | 值 |
|------|-----|
| **复杂度** | S |
| **前置依赖** | TASK-001 |
| **执行波次** | 2 |
| **对应 FR** | FR-005 |

**描述**: `.agents/skills/sddu/SKILL.md` 指针失败提示改为「按 SDDU 仓库 `.sddu/README.md` 的手工复制命令安装」；模板侧同步保持逐字节一致；行数 ≤30。

**验收标准**:
- [ ] `grep install.sh .agents/skills/sddu/SKILL.md` 零命中
- [ ] 双侧 diff 一致；`wc -l` ≤30

**验证命令**:
```bash
diff .agents/skills/sddu/SKILL.md sddu-project-template/.agents/skills/sddu/SKILL.md && wc -l .agents/skills/sddu/SKILL.md
```

### TASK-005: 终检

| 属性 | 值 |
|------|-----|
| **复杂度** | S |
| **前置依赖** | TASK-003 / TASK-004 |
| **执行波次** | 2 |
| **对应 FR** | FR-007 / NFR-003 |

**描述**: ① 能力层 + README grep 清零（install.sh / e2e 旧路径 / docs / examples 功能性引用）；② 仓库根六件套校验；③ PR-024 卡片「结构护栏并入」声明在档复核（FR-007）；④ 手工复制命令在 /tmp 走查一遍。

**验收标准**:
- [ ] grep 四项清零；六件套在位；PR-024 声明在档；/tmp 走查成功

**验证命令**:
```bash
grep -rn 'install\.sh\|examples/\|docs/dsh' .sddu/ .agents/skills/sddu/ .sddu/README.md | grep -v '.sddu-workspace' | wc -l   # 0
```

## 3. 任务汇总

| 统计项 | 数值 |
|--------|:--:|
| 总任务数 | 5 |
| S 级 | 4 |
| M 级 | 1 |
| 执行波次 | 2 |

## 4. 执行策略

| 波次 | 任务 | 策略 |
|:--:|------|------|
| 1 | TASK-001, 002 | grep 终核 → 删除 + gitignore（一并提交删除 commit） |
| 2 | TASK-003~005 | 文案改写 + 终检（改写 commit） |

## 修订记录

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 初始创建：5 任务 / 2 波次 | 2026-12-13 | SDDU Tasks Agent |
