# SDDU — Spec-Driven Development Ultimate

[![Version](https://img.shields.io/badge/version-6.7.1-blue)](.sddu/SKILL.md)
[![Features](https://img.shields.io/badge/features-40-blue)](.sddu-workspace/ROADMAP.md)
[![Status](https://img.shields.io/badge/status-stable-green)](.sddu-workspace/ROADMAP.md)
[![License](https://img.shields.io/badge/license-MIT-green)](.sddu/LICENSE)

**规范驱动开发**（Specification-Driven Development Ultimate）——为任意 AI 编程助手提供结构化的 7 阶段工作流。从模糊想法到可交付代码，每一步都有专属阶段指令引导，产出标准化文档。

---

## 🎯 什么是 SDDU

SDDU 把「用 AI 做开发」从一个万能对话框，变成一条**结构化的七阶段流水线**。你不是在和无所不能的 AI 聊天——而是在调度 7 个各司其职的阶段专家 + 4 个独立流程单元。

| 阶段 | 单元 | 做什么 |
|:--:|-------|--------|
| 1/7 | `sddu-discovery` | 把模糊想法挖成清晰问题 |
| 2/7 | `sddu-spec` | 把问题定义成可测试的需求规范 |
| 3/7 | `sddu-plan` | 把需求设计成技术方案（含 ADR） |
| 4/7 | `sddu-tasks` | 把方案拆成可并行、可独立验证的原子任务 |
| 5/7 | `sddu-build` | 逐任务实现代码 |
| 6/7 | `sddu-review` | 静态审查——「看」：查代码质量、规范符合、架构一致、测试质量 |
| 7/7 | `sddu-validate` | 动态验证——「做」：跑测试、实测数据、查漂移 |

另有 4 个独立流程单元：`sddu-fast`（快速模式：小任务七步思维链内化，零文档）、`sddu-roadmap`（版本路线图与立项登记）、`sddu-docs`（项目全景文档）、`sddu-config`（配置钩子与契约覆盖）。

> 💡 术语速览：**静态审查** = 只读代码、不执行；**原子任务** = 拆到最小、可独立验证；**ADR** = 架构决策记录（解释「为什么这么设计」）

### 🎬 一个例子秒懂：七个阶段就像「看一次病」

把「做一个功能」想象成「看一次病」——SDDU 的七个阶段，就是诊疗流程中的每一个环节：

```mermaid
flowchart LR
    A["🩺 询问病情<br/><b>1/7 discovery</b><br/>病人哪里不舒服？"] --> B["📋 开具药方<br/><b>2/7 spec</b><br/>需要什么药能治好？"]
    B --> C["💊 确定疗法<br/><b>3/7 plan</b><br/>外敷还是内服？"]
    C --> D["📅 安排疗程<br/><b>4/7 tasks</b><br/>一天两次，吃一周"]
    D --> E["💉 配药给药<br/><b>5/7 build</b><br/>按方配药，交病人服用"]
    E --> F["🔍 核对医嘱<br/><b>6/7 review</b><br/>药吃对了吗？"]
    F --> G["🏥 复查体检<br/><b>7/7 validate</b><br/>病好了吗？"]

    classDef plan fill:#e3f2fd,stroke:#1565c0,color:#0d47a1
    classDef build fill:#e8f5e9,stroke:#2e7d32,color:#1b5e20
    classDef check fill:#fff3e0,stroke:#ef6c00,color:#e65100
    class A,B,C,D plan
    class E build
    class F,G check
```

> 🏷️ **图例**：🔵 方案期（想清楚要做什么）→ 🟢 执行期（把东西做出来）→ 🟠 检查期（验证做得对不对）

**一句话记住 review 和 validate 的区别**：`review` 核对**过程**——药吃对了吗？`validate` 验证**结果**——病好了吗？

**三个设计原则，用看病重说一遍**：

- 🚫 **不跳步**：没有问诊就开药是庸医——没有 discovery 不能 spec
- 🤝 **不越界**：医生不替药师配药——plan 不写代码
- 📄 **文档即状态**：病历、药方、服药记录就是整个诊疗——每份文档是下一环节的输入

## 📦 安装（把提示词发给你的 AI Agent）

在**你的项目**里，把下面这段话直接发给你的 AI Agent，它会完成安装：

```text
请为当前项目安装 SDDU 框架：
1. 获取安装源：git clone https://github.com/THZSummer/sddu.git sddu-repo
   （弱网可用镜像加速前缀，或改用任意已有的 sddu 仓库本地副本——安装是纯文件复制，源无所谓）
2. 复制能力本体：sddu-repo/sddu-project-template/.sddu → 项目根 .sddu/
3. 复制薄启动器：sddu-repo/sddu-project-template/.agents/skills/sddu → 项目根 .agents/skills/sddu/
4. 自检：两处 SKILL.md 均须存在，缺哪件补哪件（缺薄启动器时 @sddu 会静默找不到）
5. 完成后向我确认，并说明：之后对你说 @sddu 即进入 SDDU 工作流；
   特性产物将落在项目根 .sddu-workspace/specs-tree-root/ 下，目录名形如 specs-tree-v0.01.0-<slug>/
```

> 💡 依赖宿主 harness 扫描 `.agents/skills/` 的环境（DSH / opencode 等均支持）可直接 `@sddu`；其他宿主下让 Agent 读项目根 `.sddu/SKILL.md`（内核）即可。
>
> 🔧 无 Agent / 想自己动手时，等价命令：

```bash
git clone https://github.com/THZSummer/sddu.git sddu-repo
cp -r sddu-repo/sddu-project-template/.sddu               <你的项目>/.sddu                # ① 能力本体
mkdir -p <你的项目>/.agents/skills
cp -r sddu-repo/sddu-project-template/.agents/skills/sddu <你的项目>/.agents/skills/sddu  # ② 薄启动器
test -f <你的项目>/.agents/skills/sddu/SKILL.md && test -f <你的项目>/.sddu/SKILL.md && echo OK   # 自检
```

可选：`.sddu-config/`（钩子种子）与 `.sddu-workspace/`（产物骨架）同目录按需复制（Agent 提示词里可加一句「并复制 .sddu-config/ 与 .sddu-workspace/ 种子」）。旧版本升级迁移见 [`.sddu/README.md`](.sddu/README.md)。

## 🗂 仓库结构（六件套）

```
sddu/
├── .agents/skills/sddu/    # 薄启动器（宿主唯一可见入口，22 行）
├── .sddu/                  # 能力本体（内核 SKILL.md + skills/ 11 单元 + 32 契约）
├── sddu-project-template/  # 安装源（复制来源，与仓库本体逐字节一致）
├── .sddu-workspace/        # dogfood 产物（39 个特性的完整过程档案 + ROADMAP）
├── .sddu-config/           # dogfood 钩子配置
└── .gitignore
```

本仓库用 SDDU 开发 SDDU（dogfood）：每个版本的完整过程档案都在 `.sddu-workspace/specs-tree-root/` 下可查——包括 discovery 到 validate 的全部文档与决策记录。

## 📖 深入阅读

- **方法论内核**（唯一权威）：[`.sddu/SKILL.md`](.sddu/SKILL.md)——7 阶段流程、门禁协议、状态模型、路由表
- **能力导读**：[`.sddu/README.md`](.sddu/README.md)——安装细节、核心术语人话版
- **版本路线图**：[`.sddu-workspace/ROADMAP.md`](.sddu-workspace/ROADMAP.md)——40 特性 / 版本规划 / 问题台账（最小安装未含此件，见安装节可选件）
- **最新交付**：v6.7.0 仓库瘦身（六件套收敛）、v6.6.0 单 skill 归一（`.sddu/` 本体 + 薄启动器）

## 许可证

MIT，见 [`.sddu/LICENSE`](.sddu/LICENSE)。
