<p align="center">
  <img src="assets/hero.svg" width="100%" alt="包工头 baogongtou：像装修一样，把需求做到交付">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Claude%20Code-ready-FF7A1A?style=flat-square" alt="Claude Code">
  <img src="https://img.shields.io/badge/Codex-ready-30363D?style=flat-square" alt="Codex">
  <img src="https://img.shields.io/badge/Antigravity-ready-4285F4?style=flat-square" alt="Antigravity">
  <img src="https://img.shields.io/badge/license-MIT-3FB950?style=flat-square" alt="MIT">
</p>

<p align="center"><b>一句话唤起：“用包工头方式完成这套需求。”</b></p>

<p align="center">当前版本：<b>v2.7.0</b>（2026-12-14）· 更新记录见 <a href="CHANGELOG.md">CHANGELOG.md</a></p>

一个**与项目解耦**、面向 vibe coding 的 Agent Skill（适配 Claude Code、Codex 与 Antigravity）。包工头先和你（业主）把需求谈清楚、一次定清业务基线和交付包地图、先做可交互样板间给你看；过视觉确认门槛后再按批展开后端施工细则；施工阶段**高低档合理分工 + 依赖列独立副本真并行**——T3 轻快档探路，T2 施工队按依赖并行写代码并自测、做完一期直接接着派下一期，施工中途只在底座期派同等级**审核员**复查直修，高风险期次由 T1 **监理**只读把关（阻断项交全新审核员修），中途冒出的业务取舍按推荐先定、不打扰你；全部完工后审核员做一次最终全量复审，再打开程序交你最终验收。你只参与两处：视觉确认和最终验收。最后留交接单与 4 指标度量汇总。

## 它解决什么问题

| 你可能遇到过 | 包工头怎么做 |
|---|---|
| 讨论完需求，AI 按自己的理解写，越写越偏 | 你一说“就这么定了”就走流程：原话留证、唯一决策台账落盘，AI 不替你做主 |
| 改个小地方或顺口问一句，也被拉去读几万字规则 | 触发钩子排除否定句与纯询问；唤起后先分诊：小活直接做，中活只写任务书速办，大活才走完整流程 |
| 本以为是小改动，越改越大，AI 还在主会话里硬写 | 同一件事出现升级信号自动升包工头：已改保留，剩余派施工队 |
| 全新大项目拿到就从 0 搭，明明有现成的同类做法 | **复用摸底**：写需求前问你有没有做过同类项目，同时在 GitHub 快速搜一轮；只报业务逻辑逐条吻合的，经你同意再复用或参考 |
| 还没看原型就把后端细节全写死，页面一改全套返工 | **业务一次定清，后端细则过视觉门槛后按批展开**：先看可交互样板间，定稿后再写后端施工详图 |
| 并行名存实亡，两队共用目录编译互挂或按序号干等 | **底座代码契约先行 + 按依赖列调度 + 强制独立工作副本**：前置就绪且不撞文件立即真并行，等你答复时只停关联项 |
| 最贵的旗舰主会话背最重规则、亲自读大源码导致爆窗 | **人机文档分离 + 按节路由 + 轻快档探路**：历史事故迁出运行时，源码探查交给价差约 20 倍的 T3 验料员，要做判断的文档自检交 T2 只读执行 |
| 边看页面边提修改，每轮跑全套流程慢到卡顿 | **走查快改**：每轮只改界面、刷新就能看；截图、全套检查和文档留到“走查完了”统一收尾 |
| 期次越拆越细用不上 | 按期次与需求编号落地数报进度；拆分有熔断 |
| 要你拍板的事被刷屏顶走、以后的事提前问 | 开工前弹窗一次问清（情况、各选项后果、推荐）；全部登记在《待您决定》 |
| 过程中反复让你测试、确认，你一离开任务就卡住 | 你只参与视觉确认和最终验收；中途取舍按推荐先定、记为“待复核”，最终验收时一起看；只有花钱、全量发版、不可撤回删除这类红线才停下问，且只停依赖它的期次 |
| 想离开电脑让 AI 自己做完，又怕它乱来 | **全自动模式**：视觉确认后可开，红线操作跳过，做完自动关机，回来看《决策报告》+《验收报告》 |

## 一次对话长什么样

<p align="center">
  <img src="assets/demo-chat.svg" width="88%" alt="对话演示：确认需求后开启包工头模式，原型完成后自动打开试用并给出测试步骤">
</p>

## 全流程

<p align="center">
  <img src="assets/flow.svg" width="100%" alt="全流程：谈需求、出图纸、样板间、视觉确认门槛、分期施工、大功能试用、交付">
</p>

- **业务基线一次写完，后端施工细则滚动展开**：阶段一一次定清业务共识、范围、唯一决策台账、交付包地图、前置依赖与期 1 原型；视觉门槛后的后端期次先留摘要，过视觉确认门槛升 `v1.0` 后再按批展开，彻底避免提前写死引发双倍返工。
- **底座锁契约，按依赖真并行**：共享表结构与接口先排极小底座期写成可编译代码锁死，再按依赖列扇出多路独立副本并行施工，合并后补一次真实联调。
- **检查放在关键处**：施工队自测；施工中途审核员只在底座期出场；全部完工后派审核员做一次最终全量复审（重点查期与期之间的衔接、逐条核对全部承接的需求编号、全套自动测试跑一次，改动大时按模块拆给 2–3 名审核员）；高风险期次由 T1 监理只读把关，查出阻断项交全新审核员修 1 轮再复审（不退回上下文已很长的原施工队）；统一在所有审核与修复闭环后再打最终标签推送。
- **只在两处请你出场**：原型期做完唤起视觉确认；全部完工、最终复审通过后唤起最终验收，交《最终验收清单》（按功能块逐项的测试步骤、施工中按推荐先定的决定、需要你来测的项、已知限制）。中间不唤起试用、不请你确认阶段结果。

## 先分诊：小活、中活、大活

不是所有改动都要写需求文档（明确说“包工头 / 写需求文档 / 拆期 / 全自动 / 接手”时照做，不分诊）：

| 档位 | 怎么判断 | 怎么做 |
|---|---|---|
| **小活** | 同时满足：改动集中在一处（1–2 文件）、一次对话改得完；不新增页面或流程；不改钱 / 权限 / 删除 / 迁移规则；不推翻已定决定 | 不启动包工头、不写文档，直接改；第一句告诉你“判断为小改动” |
| **中活** | 不碰新页面新流程、不碰钱权限等规则，需求已说清，但跨多文件或前后端联动、一期做完 | **速办派工**：不写需求文档，写速办任务书派施工队，做完给你简报 |
| **大活** | 任一：新页面或新流程；改钱 / 权限 / 删除 / 迁移规则；推翻已定决定；需多轮取舍；一期做不完 | 完整流程（阶段一定基线与原型 → 问开工 → 阶段二并行施工） |

**中途自动升级**：只看**同一件事**有没有越做越大（多件不相关小事每件单独判断、不累计）。同一件事出现连续追加 3 轮以上且范围变大、跨前后端/数据库一次改不完、触及钱/权限/删除/迁移规则、或与已定决定冲突时，自动升级并说明理由，已改部分存档保留、已看过认可的页面不补做原型。

## 工地分工

<p align="center">
  <img src="assets/roles.svg" width="100%" alt="工地分工：业主、包工头、施工队、审核员、监理、验料员">
</p>

- **包工头（T1）**：规划、拆依赖、派活与放行、线上操作、打标签推送、交接；默认不写产品代码、不审代码（极窄豁免仅限已知位置、单文件、≤10 行纯文案或样式常量微调，绝不碰逻辑与规则）。
- **验料员（T3 轻快档，只读）**：常规探查主力——找代码入口、查旧引用、开工前核对文档与代码差异，只回传简短路径与结论，避免大源码撑爆包工头窗口（要做判断的文档自检不交它，交 T2）。
- **施工队（T2）**：默认中等思考档省额度提速，复杂期次升深度推理；按依赖列与独立工作副本并行开发并自测、写短交接，一次交清业务结论供复用。
- **审核员（T2 独立会话）**：只在底座期复查、全部完工后的最终全量复审，以及修监理查出的阻断项时出场；审代码并直接修复 1 轮。
- **监理（T1 只读）**：高风险必审（钱 / 鉴权 / 密钥 / 删除 / 迁移）、修 1 轮仍不过时诊断、争议仲裁；严格只读不写任何文件，直接回传结论。

## 两种运行模式

<p align="center">
  <img src="assets/modes.svg" width="100%" alt="两种运行模式：半自动（默认）与全自动">
</p>

- **半自动（默认）**：开工前弹窗一次问清；施工中途取舍按推荐先定、不打扰你，只有红线操作停下问；原型期唤起视觉确认，全部完工唤起最终验收。
- **全自动**：要长时间离开时说“全自动模式”。**视觉门槛未过禁止开启**；开启前逐条自检（含本批文档已展开、电脑不休眠）并经你回复“确认开启”；期间红线操作跳过、拍板自动落入决策台账并汇入《决策报告》，“确认开启”后全程不再请你确认任何动作；结束时交《决策报告》+《验收报告》+《最终验收清单》、推送通知，**收尾完成后自动关机**（2 分钟倒计时）。不想关机只能中途说“停 / 切回半自动”取消全自动；回来后说“唤起验收”开始最终验收。

## 适配对象

需求编写适用所有支持 Agent Skill 的工具；包工头施工完整适配三大工具（skill 内只写**模型系列名**，换代不卡死）：

| 工具 | 包工头 / 监理（T1） | 施工队 / 审核员（T2） | 验料员（T3） | 角色与并行隔离 |
|---|---|---|---|---|
| **Claude Code** | Opus | Sonnet | Haiku | `~/.claude/agents/` 角色文件内置系列别名与 `effort` 思考档；并行用 `isolation: "worktree"` |
| **OpenAI Codex** | Astra | Sol | Luna | `.codex/agents/` 角色文件（只读角色 `read-only` 且不写文件）；并行用 `git worktree add` |
| **Antigravity** | Gemini Carbon | Gemini Neon | Gemini Hydrogen | 全用 Gemini（目前 Gemini 4）；**双轨派工**：常规一对一 / 只读角色优先用原生子 agent（`define_subagent` 或插件 `agents/` 硬锁只读 + `Workspace: "share"`），需精准点名型号或查实时额度池时启用 `swarm` |

## 安装

### Claude Code

```bash
git clone https://github.com/yinweb49-sudo/baogongtou.git ~/.claude/skills/baogongtou
```
> Windows PowerShell：`git clone https://github.com/yinweb49-sudo/baogongtou.git "$env:USERPROFILE\.claude\skills\baogongtou"`

安装角色文件（固定纪律唯一正本，装一次跨项目通用；更新 skill 后角色文件有变化时重新复制，新会话生效）：
```bash
mkdir -p ~/.claude/agents && cp ~/.claude/skills/baogongtou/templates/claude-agents/*.md ~/.claude/agents/
```
> Windows PowerShell：`New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\agents"; Copy-Item "$env:USERPROFILE\.claude\skills\baogongtou\templates\claude-agents\*.md" "$env:USERPROFILE\.claude\agents\"`

### Codex

```bash
git clone https://github.com/yinweb49-sudo/baogongtou.git ~/.codex/skills/baogongtou
```
> Windows PowerShell：`git clone https://github.com/yinweb49-sudo/baogongtou.git "$env:USERPROFILE\.codex\skills\baogongtou"`

施工前复制角色文件进项目（随仓库共享，开工时包工头按系列名填当前最新型号）：
```bash
mkdir -p .codex/agents && cp ~/.codex/skills/baogongtou/templates/codex-agents/*.toml .codex/agents/
```

### Antigravity

```bash
git clone https://github.com/yinweb49-sudo/baogongtou.git ~/.gemini/config/skills/baogongtou
```
> Windows PowerShell：`git clone https://github.com/yinweb49-sudo/baogongtou.git "$env:USERPROFILE\.gemini\config\skills\baogongtou"`
> 也可打包为插件放 `~/.gemini/config/plugins/<插件名>/`，搭配 `agents/` 与 `hooks.json` 一体托管。

### 关键词强制唤起（推荐，需手动开启）

`hooks/baogongtou-trigger.cjs` 同时兼容 Claude Code（`UserPromptSubmit`）与 Antigravity（`PreInvocation`，带单轮去重）。已内置**两档触发 + 否定前缀与纯询问句过滤**：
- 说“先不要写需求文档，告诉我按钮在哪”“别用包工头”“这个 PRD 是什么意思”不会误触发；
- 顺口提“需求文档里按钮改文案”或确认词先由 AI 判是不是小活，小活不加载整本 skill；
- 明确说“包工头 / 全自动 / 拆期 / 从期 N 开工”等强指令才强制加载精简主入口。

**Claude Code**：在 `~/.claude/settings.json` 的 `hooks.UserPromptSubmit` 中添加：
```json
{
  "hooks": [
    {
      "type": "command",
      "command": "node \"C:/Users/<你>/.claude/skills/baogongtou/hooks/baogongtou-trigger.cjs\"",
      "timeout": 10
    }
  ]
}
```

**Antigravity**：在 `~/.gemini/config/hooks.json`（或插件根目录 `hooks.json`）中添加：
```json
{
  "baogongtou-trigger": {
    "PreInvocation": [
      {
        "type": "command",
        "command": "node ./skills/baogongtou/hooks/baogongtou-trigger.cjs",
        "timeout": 10
      }
    ]
  }
}
```

**Codex**：将 `SKILL.md` 简介里的触发约定写入全局 `~/.codex/AGENTS.md`。

## 使用

最稳的唤起方式是输入 `/baogongtou`（Claude Code / Antigravity）或 `$baogongtou`（Codex），也可以直接说“走包工头”“用包工头方式完成这套需求”。

1. **建项目档案（可选但推荐）**：复制 `references/project-profile-template.md` 为项目里的 `requirements-profile.md`（参考 `examples/example-profile.md`）。
2. **阶段一写需求**：先分诊；大活一次写完业务基线、唯一决策台账、交付包地图、依赖总览与期 1 原型文档，每条需求都分到交付包（未分配为零），T2 只读自检后问你开工。
3. **阶段二施工**：说“开工”；原型确认升 `v1.0` 后按批展开后端期次，底座锁契约、按依赖列独立副本真并行；每期交接记录 4 指标轻量度量；全部完工后最终全量复审，再自动唤起最终验收。
4. **交接接手**：会话变长或换电脑时，包工头写好《包工头工作记录》并给出开场提示词，开新窗口粘贴即续。

## 目录结构

<details>
<summary><b>展开查看目录结构</b></summary>

```text
baogongtou/
├── SKILL.md                              # 精简总控主入口：分诊、按阶段与工具精准路由、安全红线
├── docs/
│   └── DESIGN_NOTES.md                   # 【仅人类维护】历史实战事故依据与演进复盘（运行时 0 加载）
├── agents/openai.yaml                    # Codex 显示名称与默认提示
├── assets/                               # README 动态示意图
├── evals/                                # 维护用：25 条回归用例 + 真机 4 指标 A/B 对照基准
├── hooks/
│   └── baogongtou-trigger.cjs            # 【可选】防误伤关键词唤起钩子（Claude Code / Antigravity）
├── references/
│   ├── raw-requirements-template.md      # 需求证据与原话档案模板（唯一原话存放处）
│   ├── reuse-scan.md                     # 全新大型需求的复用摸底：问旧项目、GitHub 快速搜、经同意再复用
│   ├── visual-first-workflow.md          # 视觉先行与滚动细化（业务一次定清，后端过门槛按批展开）
│   ├── requirements-doc-template.md      # 主需求文档模板（含唯一决策台账 §2）
│   ├── phase-workload-planning.md        # 交付包切片、4 条单期硬边界与底座扇出并行规划
│   ├── phase-prompt-template.md          # README 依赖总览、无流程单期模板、≤60 行交接模板
│   ├── git-backup-workflow.md            # Git 代码检查点、单文件还原例外与业务回退
│   ├── foreman-workflow.md               # 【施工正本】每期循环、真并行、审查修复、试用、沟通、交接、熔断
│   ├── full-auto-mode.md                 # 【施工】全自动模式：自检、替代规则与精简报告
│   ├── pending-decisions-template.md     # 【施工】《待您决定》与弹窗模板
│   ├── model-roles.md                    # 【施工】按工具单节读取的角色与三端适配指南
│   ├── dispatch-brief-template.md        # 【施工】开发 / 探查 / 审核 / 监理 / 速办 / 走查任务书
│   ├── foreman-handoff-template.md       # 【施工】工作记录、4 指标汇总与开场提示词
│   ├── review-checklist.md               # 【自检子 agent / 维护专用】自检清单（包工头主会话不全文加载）
│   └── project-profile-template.md       # 【新项目填这个】项目档案模板
├── templates/claude-agents/              # Claude Code 角色正本（含 effort 档位，只读不写文件）
├── templates/codex-agents/               # Codex 角色正本（已与 Claude 版同步，修复只读死锁）
└── examples/example-profile.md           # 示例项目档案（虚构）
```

</details>

<details>
<summary><b>维护与发布策略</b></summary>

- 本仓库由单一维护者维护；用户明确要求“发布 / 同步”时直接提交并推送到 `main`。
- 改版后跑 `evals/evals.json` 回归并视改动幅度跑一次真机 4 指标对照；所有新规则的事故依据写入 `docs/DESIGN_NOTES.md`，不塞进运行时文档。
- 推送成功后同步本机 Claude Code、Codex 与 Antigravity 的安装目录及角色文件副本。

</details>

## 许可

MIT License，见 `LICENSE`。
