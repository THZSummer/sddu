# 问题 · 用户打开详情页后先看到了内部规则

## 目标与差距

首次接触 SDDU 的用户想知道它能解决什么问题、怎样开始、怎样判断工作有效。用户从 [skills.sh](https://www.skills.sh/thzsummer/sddu/sddu) 复制的开头先解释“唯一权威”、三原则与状态字段，实际委托方式排在后面。

## 依据

对照[首次上线的入口文件](https://github.com/THZSummer/sddu/blob/beac2ebd2050ebcfcb86e17995c9fe502d3faa90/.agents/skills/sddu/SKILL.md#L12-L26)，复制内容与该文件正文的 16 个标题顺序一致。页面描述元数据使用 YAML 中的 `description`。可见正文从 Markdown 标题开始。原有仓库 README 已有面向用户的说明，页面未展示这段文字。

原文来自 v6.20.0 合并前的内核。入口只需一份，既要让用户看懂用途，也要让 Agent 找到原有规则。
