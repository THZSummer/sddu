# 验证报告：v6.06.0-single-skill

> **文档定位**: SDDU 验证策略 — 指导 validate Agent 执行自主验证的场景和方法；验证结果见 validate-report.md  
> **前置依赖**: spec.md（FR-001~007 / NFR-001~004 / EC-001~005）、review-report.md（状态 passed）  
> **创建人**: SDDU Validate Agent  
> **创建时间**: 2026-12-13  
> **版本**: v1.0（策略态——二维时序：plan 后即可写；结果区待 build 后的报告阶段填充）  
> **更新人**: SDDU Validate Agent  
> **更新时间**: 2026-12-13  
> **更新说明**: 初始创建（策略版；V1~V14 场景定义，每个 FR ≥1 Vx，结构迁移类维度侧重）

## 1. 验证概要
> 验证结果的量化总览（待报告阶段回填）

| 维度 | 实测数据 | 达标？ |
|------|---------|:--:|
| FR 测试覆盖 | TBD%（TBD/7） | TBD |
| NFR 测试覆盖 | TBD%（TBD/4） | TBD |
| 构建 | 退出码 TBD | TBD |
| 接口一致性 | 不适用（结构迁移类） | — |
| 漂移项 | TBD 项 | TBD |
| 阻塞问题 | TBD 项 | TBD |

## 2. 自主验证场景（V1~V14）

**Feature 类型自适应**：**结构迁移类**——侧重构建完整性（安装三场景实测）+ 漂移检测（grep 清零 / 零 diff）+ 模板语法（SKILL.md 路径推演）；跳过接口数据与性能边界。

| # | 验证对象 | 验证步骤 | 预期结果 | 验证维度 | 验证方法 |
|---|---------|---------|---------|---------|---------|
| V1 | FR-001 本体结构 | ① 清点 `.sddu/` 目录树；② `git diff --stat -M` 复核纯移动 commit | 11 单元 + 33 契约 + 内核四件齐备；Wave 1 commit 零行变化 | 构建完整性 + 漂移检测 | ls / git log -M |
| V2 | FR-001 正文保真 | 逐单元比对迁移前后 SKILL.md | 11 个逐字节一致（NFR-001） | 漂移检测 | `git diff <move-commit>~1 <move-commit> -M` |
| V3 | FR-002 薄启动器 | ① `wc -l`；② `diff` 双份；③ 安装到 /tmp 项目后读取指针目标存在 | ≤30 行；双侧一致；`/tmp/…/.sddu/SKILL.md` 可读 | 构建完整性 + 模板语法 | wc / diff / cat |
| V4 | FR-002 触发链（A-001/A-002） | 宿主 skill 目录扫描 + 新会话 @sddu 触发后指针跟随 | skill 目录仅 sddu 一项；Agent 能顺指针读内核 | 构建完整性 | DSH 会话实测 |
| V5 | FR-003 引用白名单 | `grep -rn '\.\./sddu/SKILL' .sddu/skills/` 等 4 组清零命令 | 全部 0（功能性） | 漂移检测 | grep 四连 |
| V6 | FR-003 内核路由改写 | 抽 3 条路由（discovery / fast / roadmap）按新路径读目标文件 | 三条路径均可解析到存在的 SKILL.md | 模板语法 | 路径推演 + ls |
| V7 | FR-004 前缀化贯通（新装） | 全新目录安装 → 跑一次最小流程动作（如读 ROADMAP） | 产物落 `.sddu-workspace/`；流程可读 | 构建完整性 | install.sh + cat |
| V8 | FR-004 前缀化贯通（仓库自身） | 本仓库 ROADMAP / specs-tree 在新路径下完成一次状态读取 + 登记回填 | 可读写无路径报错 | 构建完整性 | 本 Feature validate 本身即实测 |
| V9 | FR-005 全新安装场景 | `install.sh /tmp/sddu-install-fresh` | 四落点齐备（`.sddu/` + 薄启动器 + `.sddu-config/` + `.sddu-workspace/`） | 构建完整性 | install + ls |
| V10 | FR-005 升级场景 | 构造 v6.5 布局（12 skill + workspace 产物）→ 安装 → 校验 | 产物逐字节迁入 `.sddu-workspace/`；备份存在；旧 skill 目录清理 | 构建完整性 + 漂移检测 | install + diff -r 备份 |
| V11 | FR-005 旧布局场景 | 构造 `.sddu/sddu.md` 单文件 → 安装 | 走旧布局备份迁移分支，无报错 | 构建完整性 | install + ls 备份 |
| V12 | FR-006 e2e 全绿 | `node e2e/structure-regression.mjs` | 全绿且断言数 ≥84 | 构建完整性 | node |
| V13 | FR-007 钩子对齐 | 内核 §9 含对齐约定 + 两套目录名集合比对 | 集合一致；约定在文 | 模板语法 + 漂移检测 | grep + 目录名 diff |
| V14 | 残留清零总检 | 4 组 grep（见 tasks TASK-009）+ dogfood diff | `.agents/skills/` 仅 3 目录；旧路径引用 0；`diff -r .sddu …` IDENTICAL | 漂移检测 | grep + diff |

> 质量门槛核对：FR×7 → V1/V2(001)/V3/V4(002)/V5/V6(003)/V7/V8(004)/V9~V11(005)/V12(006)/V13(007) 全覆盖；V14 兜底；相关维度（构建完整性 / 漂移检测 / 模板语法）各 ≥1 ✅

## 3. 测试覆盖验证
> 运行测试套件，统计覆盖率（待报告阶段回填）

### 3.1 功能需求 (FR) — 覆盖率 TBD%

| 需求 ID | spec 描述 | 测试结果 | 覆盖率 |
|---------|----------|:--:|:--:|
| FR-001~007 | 见 §2 场景映射 | TBD | TBD |

### 3.2 非功能需求 (NFR) — 覆盖率 TBD%

| 需求 ID | spec 描述 | 测试结果 | 覆盖率 |
|---------|----------|:--:|:--:|
| NFR-001（零 diff） | V2 | TBD | TBD |
| NFR-002（篇幅） | V3 / C4 | TBD | TBD |
| NFR-003（产物零丢失） | V10 | TBD | TBD |
| NFR-004（结构特征判别） | V10 / V11 | TBD | TBD |

## 4. 接口与数据实测
> 不适用（结构迁移类 Feature，无对外接口）

## 5. 构建与脚本验证
> 运行构建、脚本，确认可交付

| 检查项 | 命令 | 退出码 | 结果 |
|--------|------|:--:|:--:|
| 安装器语法 | `bash -n scripts/install/install.sh` | TBD | TBD |
| e2e 全量 | `node e2e/structure-regression.mjs` | TBD | TBD |

## 6. 性能与边界验证
> 边界条件 EC 抽验（性能不适用）

| 边界条件 EC | spec 要求 | 实测结果 | 达标？ |
|-----|----------|---------|:--:|
| EC-001 兜底路由表 | 启动器指针 + 路由表共存 ≤30 行 | TBD | TBD |
| EC-002 存量锚点不回溯 | ROADMAP 历史卡片锚点保留旧路径不报错 | TBD | TBD |
| EC-003 宿主自有 .sddu/ | 安装拒绝 + 提示 | TBD | TBD |
| EC-004 e2e 降级 | sddu-workflow.test.ts 走 mock 分支 | TBD | TBD |
| EC-005 私有 skill 不动 | dev-guide / opencode-operator 原位 | TBD | TBD |

## 7. 漂移检测
> 扫描仓库，检测实现与规范的偏离

| 漂移类型 | 检测结果 |
|---------|---------|
| 孤立代码（有能力无需求） | TBD（预期：无——dev-guide / opencode-operator 为显式豁免） |
| 需求缺失（有需求无落点） | TBD |
| 规格漂移（spec 被修改） | TBD（git diff spec.md 自 tasked 后零变化） |

## 8. 结论
> 验证最终结论（待报告阶段回填）

**结论**: TBD

| 指标 | 结果 |
|------|------|
| FR 覆盖率 | TBD |
| NFR 覆盖率 | TBD |
| e2e | TBD |
| 漂移 | TBD |
| 阻塞 | TBD |

**理由**: TBD

## 9. 修订记录
> 记录本文档的版本变更历史

| 版本 | 变更说明 | 日期 | 修订人 |
|------|---------|------|--------|
| v1.0 | 策略版初始创建：V1~V14（FR×7 全覆盖 + 三维度） | 2026-12-13 | SDDU Validate Agent |
