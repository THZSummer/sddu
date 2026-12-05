# plan — v6.04.0-roadmap-register

## 1. 方案总览

**软联动三端口**：roadmap 保持独立规划能力，同时向主流程暴露三个协议化端口——

```
主流程（Feature 状态机）                 sddu-roadmap（独立 + 端口）
────────────────────────                ─────────────────────────────
register ──────────── ①登记端口 ──────→ feature-list 行 + feature-detail entry
                        （PR→FR 转化 / FR 直立；版本锚定提示）
validated ─────────── ②回填端口 ──────→ 增量更新（重投影 feature-list / version-list）
                        （幂等；ROADMAP 缺失跳过）
suspended/terminated/  （零即时写）      ③状态行靠下次投影刷新
merged                ─────────────→   （单一落点保持 state.md）
```

双时态先例 = review/validate「策略 plan 后即可 / 报告 build 后」——roadmap 同理：**登记在 register 时点、规划随时独立、回填在 validated 时点**。

## 2. ADR-037 roadmap 与主流程的联结形态：软联动而非阶段化

- **决策**：roadmap 以「阶段 0 立项承载 skill + 协议化端口」接入主流程（方案 A）；不新增 `roadmapped` phase（方案 C），不做立项硬门禁（方案 B）。
- **理由**：`phase` 属于 Feature 状态机、ROADMAP 属于项目级聚合，二者聚合层级不同；phase 严格单向而 ROADMAP 双向长期演进，阶段化使回填成为「回写已过阶段」违反三原则；feature-list 本已是 state.md 实时投影，缺的只是触发时机协议而非同步机制。
- **后果**：接受「ROADMAP 缺失时特性不入册」（软警告）作为 lazy 哲学的代价；接受标记流转后 roadmap 行短暂滞后（下次投影收敛）。C 的全体系口径重写成本（内核 / fast G1~G7 / 门禁 / e2e 62 断言 / 全部历史文档）无对应增量收益。

## 3. 变更点清单

| # | 文件 | 变更 |
|---|------|------|
| C1 | `.agents/skills/sddu/SKILL.md`（模板 + 仓库同步） | 版本注释 → v6.4.0；§3 阶段 0 行产物扩展（+ ROADMAP 登记行，存在时）并注明承载 skill；§4 路由表 roadmap 行改「版本规划与立项登记」+ 二维时序列注登记 / 回填时点；§6 完成协议新增第 4 步（validated → 回填触发，ROADMAP 缺失跳过）；§7 注明标记零即时写、roadmap 行下次投影刷新 |
| C2 | `.agents/skills/sddu-roadmap/SKILL.md`（模板 + 仓库同步） | §1 职责边界加入「立项登记端口」；§2 双时态定位改写；§5 新增「5.0 立项登记端口（PR→FR 转化 / FR 直立 / 版本锚定 / 回填触发）」规程；§5.4.1 entry 键稳定性新增 PR→FR 豁免条款；§7 规则补登记端口两条（软联动不阻断 / 不自动创建 ROADMAP）；§8 异常表补 3 行（ROADMAP 缺失 / 旧结构 / 版本不一致）；修订记录追加 v6.4.0 |
| C3 | `.agents/skills/sddu-roadmap/contracts/roadmap.md` | 仅加编写期 NOTE：PR→FR 转化落点指引（不改章节 / zone 结构） |
| C4 | `e2e/structure-regression.mjs` | 新增 8 断言（FR-008）：路由行、双时态、豁免条款、回填触发、版本注释 v6.4.0、阶段 0 产物扩展、软语义（无新增 DENY 文本路径检查）、dogfood 一致性复跑 |
| C5 | 仓库 dogfood | `.agents/skills/`（模板↔仓库 diff IDENTICAL）；workspace 本 Feature 全套文档；ROADMAP.md 回填（v6.4.0 版本行 / FR-ROADMAP-002 特性行 / 修订行 / meta） |

## 4. 风险与对策

| 风险 | 对策 |
|------|------|
| 登记端口与既有合并机制（Step A~D）语义纠缠 | 端口定义为「受限的增量更新」：登记只做 feature-list 行 upsert + feature-detail entry upsert + revision 追加；其余沿 §5.4 既有裁决（冲突不静默） |
| 键稳定性豁免被滥用为任意改名 | 豁免条款限定唯一场景：PR-xxx → FR-xxx 身份升格，且旧 PR entry 保留为转化标注（不删除），可审计 |
| 回填触发被理解为「自动推进 / 自动写」 | 文本明确：触发的是**投影刷新动作**，不改任何 state.md；幂等语义沿 §5.4.6 |

## 5. 测试策略

- 静态（review）：逐 FR 对照变更点 diff；内核 11 小节守恒（0 增删）；roadmap 8 H2 / zone 集合零改动。
- 动态（validate）：`node e2e/structure-regression.mjs` 全绿（含新增 8 断言）；`diff -r` 模板↔仓库 skills 组 IDENTICAL；`bash -n` 安装脚本不受影响（零改动）。
