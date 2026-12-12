# discovery — v6.04.1-state-body-sync

| ID | 问题 | 实证 |
|----|------|------|
| P1 | 完成协议未覆盖 state.md 正文：步骤只管 front-matter（phase/phaseHistory），「当前阶段 / 下一步 / 更新时间 / 定稿标记」不在任何一步，执行 Agent 按清单走必然跳过 | FR-ROADMAP-002 交付后正文残留「阶段：registered」，与 front-matter `validated` 同文件打架（用户 2026-12-05 指出） |
| P2 | §10 契约只说「正文承载人类可读摘要」，未写作者与同步时点，「给人类读」被误读为「由人类维护」 | 我自己的措辞「人工同步区」即该误读的产物 |
| P3 | 标记命令族同样只写 front-matter 语义字段 + --note 落正文，正文「当前状态」行无同步要求 | suspend/terminate/merge 后正文阶段行同样会滞后 |

## 用户定调（2026-12-05）

SDDU 流程所有文档零人工同步；每一步都由 Agent 按 SDDU 协议执行。front-matter 给机器读、正文给人类读是**读者**划分，不是**作者**划分——作者恒为执行 Agent。
