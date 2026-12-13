/**
 * `codexModelSelect` dictionaries.
 *
 * `trigger.*` repeats the shipped model seat's wording on purpose: the
 * compact trigger is the same control, so its accessible name must not change
 * when this plugin is installed.
 */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'trigger.fallback': '请选择模型',
  'trigger.loading': '正在加载模型…',
  'trigger.selectAria': '请选择模型',
  'trigger.aria': '选择模型，当前 {model}',
  'trigger.ariaEffort': '选择模型，当前 {model}，推理等级 {effort}',
  'menu.aria': '模型与推理等级',
  'select.title': '选择模型',
  'effort.reset': '恢复默认等级',
  'effort.providerDefault': '默认',
  'status.loading': '正在刷新模型列表…',
  'empty.models': '没有可用的模型。',
  'error.action': '模型操作失败：{message}',
  'error.sessionInUse': '当前会话已被占用，可能是其他正在运行的 DSH 导致的（如其他 dsh web、桌面端），请退出其他正在运行的 DSH 后重试。',
  'action.reload': '重新加载',
  'warning.groupLoad': '{name} 加载失败：{message}',
  'provider.account': 'DeepSeek 账号',
  'team.label': '智能体团队协作',
  'team.on': '智能体团队协作：已开启（点击关闭）',
  'team.off': '智能体团队协作：已关闭（点击开启）',
  'team.confirmTitle': '确认关闭智能体团队协作？',
  'team.confirmBody': '对话过程中关闭会停止共享任务工具与团队协调指令，可能影响缓存复用并增加后续 token 开销。',
  'team.confirmKeep': '保持开启',
  'team.confirmClose': '关闭对话框',
  'team.confirmDisable': '确认关闭',
  'team.failed': '无法保存智能体团队协作设置：{message}',
} satisfies Record<string, string>

/** The dictionary key union every locale must cover. */
export type CopyKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en: Record<CopyKey, string> = {
  'trigger.fallback': 'Select model',
  'trigger.loading': 'Loading models…',
  'trigger.selectAria': 'Select model',
  'trigger.aria': 'Select model, current {model}',
  'trigger.ariaEffort': 'Select model, current {model}, reasoning effort {effort}',
  'menu.aria': 'Model and reasoning effort',
  'select.title': 'Choose model',
  'effort.reset': 'Reset to the default effort',
  'effort.providerDefault': 'Default',
  'status.loading': 'Refreshing model list…',
  'empty.models': 'No models available.',
  'error.action': 'Model operation failed: {message}',
  'error.sessionInUse': 'This session is already in use, possibly by another running DSH instance (such as dsh web or the desktop app). Quit other running DSH instances and try again.',
  'action.reload': 'Reload',
  'warning.groupLoad': '{name} failed to load: {message}',
  'provider.account': 'DeepSeek Account',
  'team.label': 'Agent teamwork',
  'team.on': 'Agent teamwork: on (click to disable)',
  'team.off': 'Agent teamwork: off (click to enable)',
  'team.confirmTitle': 'Disable agent teamwork?',
  'team.confirmBody': 'Disabling it during a conversation stops shared task tools and team coordination, may affect cache reuse, and increases later token usage.',
  'team.confirmKeep': 'Keep it on',
  'team.confirmClose': 'Close dialog',
  'team.confirmDisable': 'Disable',
  'team.failed': 'Could not save the agent teamwork setting: {message}',
}
