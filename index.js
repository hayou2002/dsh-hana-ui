/**
 * dsh-hana-ui — 宿主（Node）半侧
 *
 * 1. 声明可编辑 Config（volatile 字段进设置页并持久化进 profile 的 cordis.patch.yml）。
 * 2. 首屏注入字体样式，让阅读字体在第一次绘制就生效。
 *
 * 主题/纸质纹理/落叶/排版/自定义 CSS 由浏览器半侧应用。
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
  /** 落叶浮层 */
  leaves: Schema.boolean().default(false).volatile(),
  /** 落叶数量 */
  leavesCount: Schema.number().default(12).volatile(),
  /** 聊天内容宽度：follow / 640 / 720 / 800 / unlimited */
  chatWidth: Schema.string().default('follow').volatile(),
  /** 正文字号 px（0 = 跟随默认） */
  bodySizePx: Schema.number().default(0).volatile(),
  /** 行高（0 = 跟随默认） */
  lineHeight: Schema.number().default(0).volatile(),
  /** 次要文字字号 px（0 = 跟随默认） */
  secondaryPx: Schema.number().default(0).volatile(),
  /** 段落间距 px（0 = 跟随默认） */
  blockGapPx: Schema.number().default(0).volatile(),
  /** 自定义 CSS（高级） */
  customCss: Schema.string().default('').volatile(),
})

function readField(value) {
  if (value && typeof value.get === 'function') {
    try { return value.get() } catch { return undefined }
  }
  return value
}

const SERIF_STACK = "'EB Garamond', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif"
const SANS_STACK = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif"

function resolveUiStack(config) {
  const uiFont = String(readField(config?.uiFont) ?? '').trim()
  const readingFont = String(readField(config?.readingFont) ?? 'follow')
  if (uiFont === 'serif') return SERIF_STACK
  if (uiFont === 'sans') return SANS_STACK
  if (uiFont) return uiFont
  if (readingFont === 'serif') return SERIF_STACK
  if (readingFont === 'sans') return SANS_STACK
  return ''
}

/** 首屏字体样式。html:root 压过 :root，避免加载后再闪一下。 */
export function bootFontCss(config) {
  const uiFont = resolveUiStack(config)
  const codeFont = String(readField(config?.codeFont) ?? '').trim()
  const declarations = []
  if (uiFont) declarations.push('--dsw-font-family:' + uiFont)
  if (codeFont) declarations.push('--ds-font-family-code:' + codeFont)
  if (declarations.length === 0) return ''
  return 'html:root{' + declarations.join(';') + '}'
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
