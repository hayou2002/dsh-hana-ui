/**
 * dsh-hana-ui — 宿主（Node）半侧
 *
 * 只做两件事：
 *  1. 声明可编辑的 Config（volatile 字段可被设置页读写，并持久化进 profile 的
 *     cordis.patch.yml）；命名空间就是本插件 Loader 行 id（"hana-ui"）。
 *  2. 在服务端渲染 index 时注入一行首屏字体样式，让用户选的阅读字体在第一次绘制
 *     就生效，避免加载完成后再闪一下。
 *
 * 主题配色 / 纸质纹理 / 排版字号由浏览器半侧（client.js）通过
 * ctx.theme.overrideTokens 与注入样式应用。
 */
import Schema from '@deepseek-ai/schemastery'

export const name = 'dsh-hana-ui'

/** 全部字段 volatile：只有 volatile 字段才进入设置表单并可被用户修改。 */
export const Config = Schema.object({
  /** 主题 id（client.js THEMES 里的 id；'follow' = 跟随 DSH 默认） */
  theme: Schema.string().default('follow').volatile(),
  /** 阅读字体：follow / serif / sans */
  readingFont: Schema.string().default('follow').volatile(),
  /** 自定义界面字体栈（留空则跟随默认） */
  fontFamily: Schema.string().default('').volatile(),
  /** 代码 / 等宽字体栈（留空则跟随默认） */
  codeFont: Schema.string().default('').volatile(),
  /** 纸质纹理背景 */
  paperTexture: Schema.boolean().default(false).volatile(),
  /** 聊天内容宽度：follow / 640 / 720 / 800 / unlimited */
  chatWidth: Schema.string().default('follow').volatile(),
  /** 正文字号偏移：-2 ~ +2 */
  bodyFontSize: Schema.number().default(0).volatile(),
  /** 落叶浮层动效 */
  leaves: Schema.boolean().default(false).volatile(),
})

function readField(value) {
  if (value && typeof value.get === 'function') {
    try { return value.get() } catch { return undefined }
  }
  return value
}

const SERIF_STACK = "'EB Garamond', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif"
const SANS_STACK = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif"
const FONT_SEED = { follow: '', serif: SERIF_STACK, sans: SANS_STACK }

/**
 * 首屏字体样式。选择器用 html:root（特异度 0,1,1）压过 :root（0,1,0），
 * 保证在样式表加载后仍生效；插件加载完成后由主题覆盖层接管。
 */
export function bootFontCss(config) {
  const readingFont = String(readField(config?.readingFont) ?? 'follow')
  const custom = String(readField(config?.fontFamily) ?? '').trim()
  const codeFont = String(readField(config?.codeFont) ?? '').trim()
  const uiFont = custom || FONT_SEED[readingFont] || ''
  const declarations = []
  if (uiFont) declarations.push('--dsw-font-family:' + uiFont)
  if (codeFont) declarations.push('--ds-font-family-code:' + codeFont)
  if (declarations.length === 0) return ''
  return 'html:root{' + declarations.join(';') + '}'
}

export function apply(ctx, config) {
  // 本插件自带设置页，关掉同一批字段在内置插件里的自动表单。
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
