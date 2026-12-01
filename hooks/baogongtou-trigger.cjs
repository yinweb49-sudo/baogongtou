#!/usr/bin/env node
// 包工头关键词唤起：兼容 Claude Code（UserPromptSubmit）与 Antigravity（PreInvocation）钩子。
// 分两档：
// 1. STRONG（明确指令词）：排除否定前缀后，要求先加载 baogongtou skill。
// 2. CONTEXTUAL（需求顺口词与确认说法）：排除否定前缀与纯询问句后，先由 AI 判断是否纯咨询/小活，
//    小活直接处理不加载 skill，不是小活才加载。
// 没命中时 Claude Code 不输出、Antigravity 输出 {}。安装方式见 README「关键词强制唤起」。

// 明确指令类：命中即唤起（除非紧跟否定词）
const STRONG = [
  /包工头/, /baogongtou/i, /总指挥模式/, /接手总指挥/, /全自动模式/, /开全自动/,
  /转包工头/, /升级包工头/, /拆期/, /分期开发/, /开发提示词/, /[评复]审需求/,
  /按期次/, /从期\s*\d+\s*开工/,
];

// 需求顺口词与确认类：只在确实要做需求整理或中/大活开工时加载，纯咨询与小活不加载
const CONTEXTUAL = [
  /写需求/, /需求文档/, /整理需求/, /整理成需求/, /出需求/, /梳理需求/, /\bPRD\b/i,
  /需求确认/, /确认需求/, /需求(就)?(这么|这样)?定了/, /就这么定了/, /就这样定了/,
  /按这个(方案)?(来|做|执行)/, /按这个方案/, /方案(就)?(确定|定了|就这样)/,
  /整理成文档/, /落成文档/, /写成文档/, /可以开始写/, /可以开工/, /开工吧/,
];

// 紧邻命中词之前的否定表达（例如“先不要写需求文档”“别用包工头”“先不拆期”）
const NEGATION_BEFORE = /(?:不要|别|不用|先不|暂不|不必|无需|不需要|不是要|先别|别先|不写|别写|不开|别开|不走|别走|不启动|别启动|暂停|取消)[\s，,、]{0,2}(?:走|开|用|写|出|整理|梳理|启动|加载|生成)?$/;

// 纯询问 / 查找定位语境（不带明确写需求或开工改动意图）
const PURE_QUERY = /(?:在哪里|在哪儿|在哪|怎么看|是什么|什么意思|有没有|位于哪|哪个文件|告诉我|查一下|看看在哪)/;
const ACTION_INTENT = /(?:写一份|生成|整理成|梳理一下|帮我写|开始写|开工|新增|加一个|改成|修改|重做|重构|拆成)/;

// 在包工头自己的仓库或安装目录里（维护 skill 时）不触发
function insideSkillRepo(cwd) {
  const fs = require('fs');
  const path = require('path');
  let dir = cwd;
  for (let i = 0; dir && i < 30; i++) {
    try {
      const head = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8').slice(0, 300);
      if (/^name:\s*baogongtou\s*$/m.test(head)) return true;
    } catch {}
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return false;
}

function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (c) => { data += c; });
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', () => resolve(data));
  });
}

function emit(text, isAntigravity) {
  if (isAntigravity) {
    process.stdout.write(JSON.stringify(
      text
        ? { injectSteps: [{ systemMessage: { systemMessage: text } }] }
        : {}
    ));
    return;
  }
  if (!text) return;
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: text },
  }));
}

// Antigravity 的 PreInvocation 在单轮多步工具调用中会多次触发；按轮去重
function alreadyInjectedForTurn(input) {
  const fs = require('fs');
  const os = require('os');
  const path = require('path');
  const crypto = require('crypto');
  const convId = typeof input.conversationId === 'string' ? input.conversationId : '';
  if (!convId) return false;
  const turnKey = crypto
    .createHash('sha1')
    .update(`${input.initialNumSteps ?? ''}\0${input.lastUserInput ?? ''}`)
    .digest('hex');
  const statePath = path.join(os.tmpdir(), 'baogongtou-ag-hook-state.json');
  let state = {};
  try {
    state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    if (!state || typeof state !== 'object') state = {};
  } catch {}
  if (state[convId] === turnKey) return true;
  state[convId] = turnKey;
  const keys = Object.keys(state);
  if (keys.length > 50) {
    for (const k of keys.slice(0, keys.length - 50)) delete state[k];
  }
  try {
    fs.writeFileSync(statePath, JSON.stringify(state), 'utf8');
  } catch {}
  return false;
}

// 返回第一个未紧跟否定前缀的命中词；紧邻否定的跳过
function findValidHit(prompt, list) {
  for (const re of list) {
    const flags = re.flags.includes('g') ? re.flags : `${re.flags}g`;
    const globalRe = new RegExp(re.source, flags);
    let m;
    while ((m = globalRe.exec(prompt)) !== null) {
      const prefix = prompt.slice(Math.max(0, m.index - 12), m.index);
      if (!NEGATION_BEFORE.test(prefix)) {
        return m[0];
      }
    }
  }
  return null;
}

(async () => {
  let input = null;
  let isAntigravity = false;
  let prompt = '';
  let cwd = '';
  try {
    input = JSON.parse(await readStdin());
    isAntigravity = input.hookEventName === 'PreInvocation';
    prompt = isAntigravity
      ? (input.lastUserInput ?? '')
      : (input.prompt ?? input.user_message ?? input.message ?? '');
    cwd = typeof input.cwd === 'string' ? input.cwd : '';
  } catch {
    return;
  }
  if (typeof prompt !== 'string' || !prompt) {
    emit('', isAntigravity);
    return;
  }
  if (cwd && insideSkillRepo(cwd)) {
    emit('', isAntigravity);
    return;
  }
  if (isAntigravity && alreadyInjectedForTurn(input)) {
    emit('', isAntigravity);
    return;
  }

  const SMALL =
    '小活（同时满足：一处改动、一次对话改得完；不新增页面或流程；不改钱 / 权限 / 删除 / 迁移的规则；' +
    '不推翻已有需求文档里已确认的决定）';
  const UPGRADE =
    '做的过程中若同一件事（在前一次结果上接着改、为同一个目标）出现追加修改 3 轮以上且范围变大、要跨前后端或数据库、' +
    '这件事一次对话改不完、要改钱 / 权限 / 删除 / 迁移规则、与已定决定冲突之一，立即加载 baogongtou 按“中途升级”自动升级，' +
    '不必等用户同意；一个对话里接连做多件不相关的小事不算，每件单独判断、不累计。';
  const LOAD_HINT = isAntigravity
    ? '读取并加载 baogongtou skill（SKILL.md）'
    : '用 Skill 工具加载 baogongtou';

  const strong = findValidHit(prompt, STRONG);
  if (strong) {
    emit(
      `【包工头触发】用户消息命中明确指令「${strong}」。必须先${LOAD_HINT}（本会话已加载过就不重复加载），` +
      '严格按 skill 流程执行，不得按自己的理解直接写需求文档或代码。' +
      '回复第一句按 skill“开场声明”告诉用户当前阶段或分诊结果。',
      isAntigravity
    );
    return;
  }

  const contextual = findValidHit(prompt, CONTEXTUAL);
  if (contextual) {
    // 纯提问/定位且无开发或写文档动作意图，直接跳过不打扰
    if (PURE_QUERY.test(prompt) && !ACTION_INTENT.test(prompt)) {
      emit('', isAntigravity);
      return;
    }
    emit(
      `【包工头触发·语境判断】用户消息命中「${contextual}」。先判断语境：` +
      '① 若只是纯咨询、非开发话题，或用户并未要求写需求/开发 → 忽略本提示正常回复；' +
      `② 若属于${SMALL}（含顺口提到“需求文档里某个按钮改文案”这类局部小修）→ 不加载 skill、不写需求文档，` +
      '回复第一句说“判断为小改动，未启动包工头，直接处理”，然后正常处理；' + UPGRADE +
      `③ 若确实要写完整需求文档、拆期，或讨论完中/大功能确认开工 → 必须先${LOAD_HINT}（本会话已加载过就不重复加载），` +
      '按 skill“先分诊”进入对应阶段，不得按自己的理解跳过流程，回复第一句按 skill“开场声明”告知当前阶段。',
      isAntigravity
    );
    return;
  }

  emit('', isAntigravity);
})();
