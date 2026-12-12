# spec — v6.04.0-roadmap-register（v1.0）

> FR-ROADMAP-002：roadmap 软联动——立项登记端口接入主流程。方案 A（用户 2026-12-05 拍板）。

## 1. 功能需求

| ID | 需求 | 验收标准（可测） |
|----|------|------------------|
| FR-001 | roadmap 升格为阶段 0 立项承载 skill | 内核 §4 路由表 `sddu-roadmap` 行改述为「版本规划与立项登记」，标注双时态（登记端口在 register 时点；规划能力保持独立，先例 = review/validate 策略/报告二维时序）；sddu-roadmap §2「不适用（独立辅助 skill）」改写为双时态定位 |
| FR-002 | 立项产物契约扩展（软） | 内核 §3 阶段 0 行产物 =「Feature 目录 + state.md + ROADMAP 登记行（存在 workspace/ROADMAP.md 时）」；ROADMAP 不存在时立项照常，输出提示「未入册」而非拒绝 |
| FR-003 | PR→FR 转化协议 | sddu-roadmap 新增「立项登记端口」规程：feature-list 行替换（类型 提案→特性、PR-xxx→FR-xxx）+ feature-detail 新增 FR entry、旧 PR entry 以转化标注收尾 + revision-log 追加一行；entry 键稳定性规则新增唯一豁免条款（PR→FR 身份升格） |
| FR-004 | validated 后回填触发 | 内核 §6 完成协议新增第 4 步：推进到 `validated` 后触发 roadmap 投影刷新（调用 sddu-roadmap 增量更新流程，重投影 feature-list / version-list 状态列，幂等：无变化不追加修订行）；ROADMAP 不存在则跳过 |
| FR-005 | 标记流转零即时写 | 标记命令族维持「只写 state.md 单一落点」；在 §7 或 roadmap 规程注明 roadmap 行依赖下次投影刷新（不在标记时点写 ROADMAP） |
| FR-006 | 立项时刻版本锚定（软） | 登记端口规程要求：立项登记时将 state.md `version` 与目标版本条目做对照，不一致时提示（不阻断）；无目标版本条目时提示入新版本或新建版本行 |
| FR-007 | 版本口径收敛 | 内核版本注释升至 v6.4.0；能力层 12 skill 布局 / 相对引用规则 / 钩子骨架 / 配置镜像零变化（`diff -r` 模板↔仓库 skills 组仍 IDENTICAL） |
| FR-008 | e2e 断言扩展 | structure-regression 新增 ≥6 断言：路由表 roadmap 行含「立项登记」；roadmap §2 不再含「不适用（独立辅助」；键稳定性豁免条款存在；完成协议含回填触发；内核版本 = v6.4.0；模板↔仓库 dogfood 一致性仍通过 |

## 2. 非功能需求

| ID | 约束 |
|----|------|
| NFR-001 | phase 枚举保持 8 值不变；不新增 / 改名任何 phase（A 方案硬约束） |
| NFR-002 | state.md 单一落点原则不破坏：主流程新增写入点仅 ROADMAP 登记行（立项）与投影刷新（回填触发），标记命令零新增写 |
| NFR-003 | 内核保持零平台特定事实；新增文本不含 `.opencode` / `.dsh` / npm / tsc / 绝对路径 |
| NFR-004 | 软联动语义统一：所有新增校验均为「提示 / 警告」，无 `[SDDU-GATE-DENY]` 新增场景 |
| NFR-005 | roadmap skill 修订记录追加 v6.4.0 行；8 H2 章节结构、zone 集合、合并机制零改动 |

## 3. 边界与例外

| ID | 场景 | 处置 |
|----|------|------|
| EC-001 | 立项时 workspace/ROADMAP.md 不存在 | 立项照常 + 提示「未入册」；不自动创建 ROADMAP（保持 lazy 哲学） |
| EC-002 | sddu-fast 模式 | 完全豁免：fast 不立项、不推进 phase、不触发登记 / 回填 |
| EC-003 | ROADMAP 为旧版 / 非模板结构（含旧 zone id） | 登记端口不写文件，沿 §8 既有「提示 + 等用户决策」路径，不做破坏性写入 |
| EC-004 | 回填触发时重投影无变化 | 幂等：不追加修订行、不改 meta（沿 §5.4.6 幂等要求） |

## 4. 明确不做（本 Feature 范围外）

- 不做 B 硬门禁（立项必须有 ROADMAP 条目才放行）——用户已否。
- 不做 C 新增 `roadmapped` phase——用户已否（类别错误：项目级聚合 vs Feature 级状态机）。
- 不改 ROADMAP 模板章节结构 / zone 机制（`contracts/roadmap.md` 仅允许为转化协议加说明性 NOTE，不改结构）。
- 不把 sddu-docs 归位（独立提案，另行登记）。
