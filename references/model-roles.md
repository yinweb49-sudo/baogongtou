# 角色分级与工具适配

本文件只写**模型系列名**，不写版本号。**按当前工具只读对应章节**：Claude Code 读一、二、三、六节；Codex 读一、二、四、六节；Antigravity 读一、二、五、六节。

## 一、角色与档位

| 档位 | 角色 | 思考深度 | 核心职责与边界 |
|---|---|---|---|
| **T1 前沿档** | **包工头** | 高 | 谈需求、定骨架、拆依赖、派活与放行、线上操作、打标签推送、交接；默认不写产品代码、不审代码（极窄豁免：单文件 ≤10 行纯文案 / 样式常量微调） |
| **T1 前沿档（只读）** | **监理** | 高 / 极高 | 高风险必审（钱 / 鉴权 / 密钥 / 删除 / 迁移）、修 1 轮仍不过时诊断、争议仲裁；**不改代码、不写状态文件、不跑测试**，直接回传结论 |
| **T2 主力档** | **施工队** | 默认中；复杂期升高 | 按任务书施工并自测、写短交接、本地提交；固定纪律以角色文件为唯一正本 |
| **T2 主力档（独立）** | **审核员** | 高 | 只在审核点出场（底座期、交付包最后一期整体复查），以及修监理查出的阻断项；审代码、跑短检查并直接修 1 轮 |
| **T3 轻快档（只读）** | **验料员** | 低 / 中 | **常规探查主力**（单次输入 10 万 token 以内单价约主力档的二十分之一，超过后涨价、只便宜约 4 倍，派给它的活要小而专）：找代码入口、搜旧引用、开工前核对文档与代码现状；要做判断、要读整套文档的自检不交它（交 T2）；**不写状态文件**，只回传 ≤200 字路径与事实结论，隔离包工头主窗口源码污染 |

## 二、适配对象与系列对照

| 档位 | Claude Code | Codex | Antigravity（全 Gemini，目前为 Gemini 4） |
|---|---|---|---|
| T1 前沿档（包工头 / 监理） | Opus | Astra | Gemini Carbon（旗舰） |
| T2 主力档（施工队 / 审核员） | Sonnet | Sol | Gemini Neon |
| T3 轻快档（验料员） | Haiku | Luna | Gemini Hydrogen |

> 某系列暂时不可用时先告诉用户并列出替代选项，由用户拍板，不自行降档或升档。Antigravity 下只用 Gemini，不跨家切模型。支持单会话的工具退回 `foreman-workflow.md` 第十三节手动方式。

## 三、Claude Code 用法

- **包工头**：Opus 会话中触发。
- **角色文件**：将 `templates/claude-agents/*.md` 复制到 `~/.claude/agents/`（跨项目推荐）或 `.claude/agents/`（随仓库）。文件已内置系列别名（`sonnet`/`opus`/`haiku`）、`effort` 思考档位（施工队默认 `medium`，复杂逻辑派活时可显式覆盖为 `high`；审核员 / 监理 `high`；验料员 `low`）和固定纪律。复制后新会话生效。
- **派活与并行隔离**：用 `Agent` 工具指定 `subagent_type`（`bgt-crew` / `bgt-reviewer` / `bgt-supervisor` / `bgt-checker`）；**2 支以上并行改代码时必须传入 `isolation: "worktree"`**，各自在独立工作副本编译提交（副本的运行环境由包工头先备齐，见 `foreman-workflow.md` 第七节），完工后无冲突由包工头合并、有冲突派施工队解决。没装角色文件时用通用子 agent 指定 `model` 系列别名，并把对应角色正文贴在任务书末尾同时提醒安装。
- **定时唤醒**：派活时同步启动一个后台定时命令（时长等于预计完成时间），到点自动唤醒主会话；醒来后若子 agent 已交回则忽略，未交回按“按时查一眼”查现场。
- **续派与用量**：已有上下文的短任务（两段派、走查快改）优先用 `SendMessage` 续派；监理查出的阻断项不续派原施工队，交全新审核员修；子 agent 交回通知中的耗时与 token 用量记入交接与工作记录。
- **状态文件**：施工队与审核员状态文件放会话临时目录（scratchpad）；**监理与验料员只读不写文件**。
- **别名不可用 / 权限拦截**：别名不认通常因工具版本过旧，请用户升级；自动模式拦截线上操作时按 `foreman-workflow.md` 第九节切确认模式点允许。

## 四、Codex 用法

- **包工头**：Astra 会话中启动。
- **角色文件**：将 `templates/codex-agents/*.toml` 复制到 `.codex/agents/`（推荐随仓库）或 `~/.codex/agents/`。`model` 为占位符，开工时包工头核对 `/model` 可选列表，按系列名（Sol / Astra / Luna）填入最新完整型号并告知用户（不放角色文件时子 agent 会继承最强模型导致额度激增）。
- **思考档位与沙箱**：`bgt_crew` 默认 `model_reasoning_effort = "medium"`（复杂期次可临时调 `high`）；`bgt_reviewer` 用 `high`；`bgt_supervisor` 用 `xhigh` 且 `sandbox_mode = "read-only"`；`bgt_checker` 用 `low` 且 `sandbox_mode = "read-only"`。**严禁要求只读沙箱角色写状态文件**，由其直接回传完整结论。勿给子 agent 设自动再委派的最高档（如 `ultra`）。
- **并行隔离与并发上限**：并行派活前确认 `config.toml` 的 `[agents]` 并发上限够用；**并行改代码前由包工头用 `git worktree add` 建独立目录和分支并备齐运行环境（见 `foreman-workflow.md` 第七节）**，在各自任务书把独立副本路径写为仓库根。
- **状态文件、续派与定时**：可写角色状态文件放仓库外临时目录；当前版本支持对已有子 agent 追加指令时优先续派；若当前版本无原生后台定时唤醒，在派活记录如实注明超时靠下一次事件或用户触发检查。

## 五、Antigravity 用法（双轨派工 + 原生定时唤醒）

Antigravity 下**全部角色只用 Gemini**（Carbon / Neon / Hydrogen），按场景分双轨：

- **首选默认（原生一对一子 agent）**：适用于常规一对一施工、速办、只读监理与验料员（无公共看板广播冗余，且能从底层锁死只读）：
  - **角色复用**：在会话内用 `define_subagent` 一次定义 `bgt-crew` / `bgt-reviewer` / `bgt-supervisor` / `bgt-checker`（或将本仓库作为插件安装，通过插件 `agents/<name>.md` 预置），无需每次在任务书重贴固定纪律；**监理与验料员设 `EnableWriteTools: false`** 从工具层硬锁只读。
  - **派活与并行隔离**：用 `invoke_subagent` 派活，**并行改代码时必须设 `Workspace: "share"`** 独立工作副本；续派用 `send_message` 传入已有 `conversationId`（监理查出的阻断项不续派原施工队，交全新审核员修）。注意原生子 agent 的 `Model` 参数为抽象档位（`pro` / `flash` / `flash_lite` / `inherit`），不能点名具体型号或查实时额度池。
- **按需启用（`swarm` 协作模式）**：仅在需要**精准点名具体 Gemini 型号、实时查看各额度池剩余百分比，或大规模多路并行看统一看板**时启用：
  - 开工前调用 `swarm{action:"models", all:true}` 查可用型号与实时剩余额度；
  - 用 `swarm{action:"add", name, model, workspace:"share", brief}` 指定对应型号派活（施工队 / 审核员 Neon、监理 Carbon、验料员 Hydrogen），并行改代码必带 `workspace:"share"`；空闲保持 `waiting` 不耗额度，完工合并回主工作区后再 `kill`；续派通过看板 `@角色名` 唤醒；
  - 某额度池耗尽时停下该角色并告知用户预计恢复时间，不跨家切换模型；
  - **看板安全红线**：`brief` 与看板全体可见，**严禁放任何真实凭据、密钥或敏感配置**。
- **定时唤醒（原生支持）**：派活后调用 `schedule` 工具设置一次性倒计时（`DurationSeconds` = 预计完成时间），并把 `TimerCondition` 设为该子 agent 的会话 ID——子 agent 提前交回时计时器自动取消，只有超时才会唤醒包工头查现场。
- **状态文件**：可写角色放 `<appDataDir>/brain/<conversation-id>/scratch/`；只读角色不写文件，直接回传结论。

## 六、三个工具的关键差异与覆盖

| 维度 | Claude Code | Codex | Antigravity |
|---|---|---|---|
| 并行写代码隔离 | `isolation: "worktree"` | 包工头 `git worktree add` | 原生 `Workspace: "share"` / `swarm` `workspace:"share"` |
| 只读角色落盘 | 不写文件，直接回传 | `read-only` 沙箱，直接回传 | `EnableWriteTools: false`，直接回传 |
| 定时唤醒防空转 | 后台定时命令 | 当前靠事件 / 用户触发（如实注明） | 原生 `schedule` + `TimerCondition` 自动取消 |
| 实时额度查看 | 需请用户看 `/usage` | 需请用户查看 | `swarm{action:"models"}` 可直查 |

- 项目档案可在“包工头施工”覆盖默认模型映射并写明理由；用户会话中临时指定模型以用户为准并记入工作记录。
