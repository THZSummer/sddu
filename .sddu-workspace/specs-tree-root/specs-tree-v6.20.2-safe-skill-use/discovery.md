# 问题 · 技能如何使用材料，谁负责安装维护

## 观察与影响

项目级升级与临时使用均提示 [Snyk HIGH](https://www.skills.sh/thzsummer/sddu/sddu/security/snyk)。该页的 HTTP 响应日期早于 v6.20.1 提交时间，未列出提交号。2026-12-20 05:07 UTC [市场副本](https://www.skills.sh/api/download/thzsummer/sddu/sddu)仍是 v6.20.0。为确定是否仍需要改动，直接检查了已公开的 v6.20.1 文件。

| 提示 | 当时可复核的依据 | 需要解决的问题 |
|---|---|---|
| W007 · 高 | [Docs 步骤 9](https://github.com/THZSummer/sddu/blob/13b097f4ea05f04cbbd64f40cbf1f63b4a3e9140/.agents/skills/sddu/skills/sddu-docs/guide.md#L214-L220)在代码扫描时列出原始配置，配置模板又提供默认值栏。 | 文件名含「示例」也可能有真实值。先读全量再遮掩会让无关内容进入上下文。 |
| W011 · 中 | [Discovery](https://github.com/THZSummer/sddu/blob/13b097f4ea05f04cbbd64f40cbf1f63b4a3e9140/.agents/skills/sddu/skills/sddu-discovery/guide.md#L7)与 [Fast](https://github.com/THZSummer/sddu/blob/13b097f4ea05f04cbbd64f40cbf1f63b4a3e9140/.agents/skills/sddu/skills/sddu-fast/guide.md#L11)按需读取材料。 | 需要区分材料中的事实、用户采纳的要求和材料自行提出的动作。 |
| W012、W013 · 中 | [随包指南](https://github.com/THZSummer/sddu/blob/13b097f4ea05f04cbbd64f40cbf1f63b4a3e9140/.agents/skills/sddu/README.md#L84-L125)把可变分支、目录替换与安装清单处理放在技能内。 | 使用时不需要下载指令或维护自身。用户仍需要可信来源、明确版本、恢复与卸载说明。 |

这些提示说明存在值得改进的文字和操作边界。没有观察到真实凭据泄露或系统服务被修改。按[委托](../../ROADMAP.md#sddu-v6202)只修复上述问题，保留单技能、两条流程和用户已确认的介绍。
