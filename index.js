/**
 * dsh-hana-ui — 宿主（Node）半侧
 *
 * 1. 声明可编辑 Config（volatile 字段进设置页并持久化进 profile 的 cordis.patch.yml）。
 * 2. 首屏注入字体样式，让所选字体在第一次绘制就生效。
 *
 * 主题色走浏览器半侧的 theme.overrideTokens；字体/字号/行高等排版变量也由浏览器半侧
 * 覆盖到 body 上的 DSH 真实变量（--dsh-*）。纸质纹理由自有叠加层实现；落叶浮层已移除
 * （Hana 原作是自带视频，非本插件手搓）。
 */
import Schema from '@deepseek-ai/schemastery'

export const name = 'dsh-hana-ui'

export const Config = Schema.object({
  /** 主题 id（client.js THEMES；'follow' = 跟随 DSH 默认） */
  theme: Schema.string().default('follow').volatile(),
  /** 正文字体：''=跟随；'serif'/'sans'=预设；其余为字体家族名 */
  uiFont: Schema.string().default('').volatile(),
  /** 代码 / 等宽字体家族 */
  codeFont: Schema.string().default('').volatile(),
  /** 兼容旧字段：快速预设 */
  readingFont: Schema.string().default('follow').volatile(),
  /** 纸质纹理 */
  paperTexture: Schema.boolean().default(false).volatile(),
  /** 纸质纹理强度 0-100 */
  paperStrength: Schema.number().default(32).volatile(),
  /** 正文字号 px（0 = 跟随默认 14） */
  bodySizePx: Schema.number().default(0).volatile(),
  /** 行高倍数（0 = 跟随默认） */
  lineHeight: Schema.number().default(0).volatile(),
  /** 次要文字字号 px（0 = 跟随默认） */
  secondaryPx: Schema.number().default(0).volatile(),
  /** 代码字号 px（0 = 跟随默认 11） */
  codeSizePx: Schema.number().default(0).volatile(),
  /** 终端字号 px（0 = 跟随默认 13） */
  terminalSizePx: Schema.number().default(0).volatile(),
  /** 自定义 CSS（高级） */
  customCss: Schema.string().default('').volatile(),
  // —— 兼容旧安装遗留字段（不再渲染/应用，保留以免旧 profile 配置校验失败）——
  leaves: Schema.boolean().default(false).volatile(),
  leavesCount: Schema.number().default(12).volatile(),
  chatWidth: Schema.string().default('follow').volatile(),
  blockGapPx: Schema.number().default(0).volatile(),
})

function readField(value) {
  if (value && typeof value.get === 'function') {
    try { return value.get() } catch { return undefined }
  }
  return value
}

const SERIF_STACK = "'EB Garamond', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif"
const SANS_STACK = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif"

function quoteFamily(f) {
  const s = String(f || '').trim()
  if (!s) return ''
  if (/^["']/.test(s) || s.indexOf(',') >= 0) return s
  return '"' + s.replace(/"/g, '') + '", sans-serif'
}

function resolveTextStack(config) {
  const uiFont = String(readField(config?.uiFont) ?? '').trim()
  const readingFont = String(readField(config?.readingFont) ?? 'follow')
  if (uiFont === 'serif') return SERIF_STACK
  if (uiFont === 'sans') return SANS_STACK
  if (uiFont) return quoteFamily(uiFont)
  if (readingFont === 'serif') return SERIF_STACK
  if (readingFont === 'sans') return SANS_STACK
  return ''
}

/** 首屏字体样式：把字体变量挂到 html body，压过后续 ThemePresenter 的 body 内联值。 */
export function bootFontCss(config) {
  const text = resolveTextStack(config)
  const code = quoteFamily(readField(config?.codeFont))
  const declarations = []
  if (text) declarations.push('--dsh-font-family-text:' + text)
  if (code) declarations.push('--dsh-font-family-code:' + code)
  if (declarations.length === 0) return ''
  return 'html body{' + declarations.join(';') + '}'
}

export function apply(ctx, config) {
  ctx.inject(['settings'], (child) => {
    child.effect(
      () => child.settings.configure({ auto: false }, ctx.fiber),
      'dsh-hana-ui: settings page policy',
    )
  })

  ctx.on(
    'webserver/index-inject',
    (table) => {
      const css = bootFontCss(config)
      if (css) table.push({ kind: 'style', placement: 'head', text: css })
    },
    { prepend: true },
  )
}
