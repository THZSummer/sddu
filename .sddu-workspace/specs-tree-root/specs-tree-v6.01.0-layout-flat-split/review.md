# 审查策略：specs-tree-v6.01.0-layout-flat-split

> **前置依赖**: plan.md（v1.0） · **创建人**: SDDU Review Agent · 2026-12-05 · v1.0 · 报告见 review-report.md（build 后）

## 审查清单（C1~C12）

| # | 审查项 | 判据 |
|---|---|---|
| C1 | 新布局结构正确 | 模板根 = `.sddu/`（sddu.md+modules+README+LICENSE）+ `.sddu-config/` + `workspace/` + `.agents/`，无 `.sddu/.sddu`、无 `workspace/.sddu-config` |
| C2 | 路径改写完整性 | 全树 grep 三旧串归零；`.sddu/sddu.md` 单段引用计数 ≥ 原；抽查 5 处上下文语义未损 |
| C3 | install 三分纪律 | 删重建只及 `.sddu/`；用户区仅缺失才建；`.agents` 只动 `skills/sddu` 子树 |
| C4 | 迁移无损语义 | v6/pre-v6 两布局分支均先备份后迁移；失败中止路径清晰；产物/配置去向正确 |
| C5 | 冲突防护 | 非 SDDU workspace 中止提示；空目录与 SDDU 特征目录放行 |
| C6 | ps1 镜像一致性 | 与 sh 逻辑等价（分支结构逐条对照） |
| C7 | 钩子注释头 | ×20 全含五要素（作用/时机/写法/留空语义/模块参考）；非注释内容为空；无内核内容转写 |
| C8 | 零平台事实 | 内核 + modules + 注释头关键词扫描零命中 |
| C9 | 计数不变 | 模块 10 / 契约 31 / 钩子 20 / e2e 断言全绿 |
| C10 | e2e 升级质量 | 字节级哈希比对覆盖 workspace + .sddu-config；「仅注释」断言实现正确（剥注释后空） |
| C11 | dogfooding 一致 | 仓内 workspace 产物计数不变（specs-tree 30 / docs-tree 5）；`.sddu/` 重建后与模板本体逐字节一致 |
| C12 | 完成协议 | state.md phase 推进 + phaseHistory 追加；ROADMAP 待回填项就绪 |

四维度：规范符合性（C1~C5/C7）、架构一致性（C2/C8/C11）、结构回归（C9/C10）、载体表达（C6/C12）。
