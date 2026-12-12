# build — v6.05.0-state-template

| # | 落地 |
|---|------|
| B1 | 新增 `.agents/skills/sddu/contracts/state.md`（仓库+模板）：权威头（字段语义归内核 §10 / 格式归本文件 / 不开放覆盖）+ front-matter 13 字段逐字段注释（含「禁止别名」警示）+ 正文骨架（当前状态 / 决策记录(可选) / 定稿标记(仅 validated) / 更新时间）+ 编写期说明（完成协议第 3 步同步义务、占位符约定） |
| B2 | 内核 SKILL.md：§9 规则 3 挂接（state.md 格式唯一权威 + 立项初始化）；§10 加「格式唯一权威 + 覆盖例外」两行；版本 v6.5.0 |
| B3 | e2e：EXPECTED_CONTRACTS 31→32；+7 断言（契约在 / 13 字段 / 骨架四要素 / 权威头 / §10 两声明 / 迁移落位）；版本断言 v6.5.0 |
| B4 | dogfood：`diff -r` IDENTICAL；e2e 84 ✅ / 0 ❌ |

守恒核对：front-matter 13 字段零增删（载体化非新契约）；配置镜像 / 钩子 / hook 目录零变化；roadmap 8 H2 不变。
