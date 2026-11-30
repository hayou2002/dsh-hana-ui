/* dsh-hana-ui — 浏览器半侧（lazy-CJS，无构建）
 *
 * 数据流：
 *   用户改动 -> ctx.configForms.get('hana-ui').set/unset
 *            -> Host 校验并写入 profile 的 cordis.patch.yml（volatile 字段）
 *            -> 快照回流 -> 我们重放一层 token 覆盖（ctx.theme.overrideTokens）
 *            -> 同时按需切换 body 上的纸质纹理属性
 *
 * 主题色、阅读字体、聊天宽度、正文字号全部走官方 --dsw-* / --dsh-* 令牌，
 * 天然明暗双态、可撤销、随插件卸载自动回收。纸质纹理不是令牌，用自己注入的
 * 一张带 data-plugin 的样式表实现。
 */
window.__ModuleLoader__.load({
  id: 'dsh-hana-ui',
  factory: function (require) {
    'use strict'
    var module = { exports: {} }
    var exports = module.exports
    var React = require('react')
    var h = React.createElement
    var useEffect = React.useEffect
    var useSyncExternalStore = React.useSyncExternalStore

    var ENTRY_ID = 'hana-ui'
    var OVERRIDE_SOURCE = 'hana-ui'
    var LOCALE_NS = 'hana-ui'
    var STYLE_TAG_ID = 'dsh-hana-ui/paper'

    var SERIF_STACK = "'EB Garamond', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif"
    var SANS_STACK = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif"

    // ------------------------------------------------------------------ 主题
    var THEMES = [
      { id: 'warm-paper', zh: '暖纸', en: 'Warm Paper', mode: 'light', palette: { bg: '#F8F4ED', bgCard: '#FCFAF5', sidebarBg: '#F4F0EA', accent: '#537D96', accentHover: '#456A80', text: '#3B3D3F', textLight: '#6B6F73', textMuted: '#8E9196', border: 'rgba(122, 96, 88, 0.18)', green: '#7BAE7F', coral: '#EC8F8D', danger: '#8B3A3A' } },
      { id: 'new-warm-paper', zh: '新暖纸', en: 'New Warm Paper', mode: 'light', palette: { bg: '#F5EFE4', bgCard: '#FBF7EE', sidebarBg: '#EFE8DB', accent: '#537D96', accentHover: '#3F6179', text: '#2A2622', textLight: '#4A433C', textMuted: '#6B6158', border: '#D8CFBE', green: '#4A6B4A', coral: '#8B2C1F', danger: '#8B2C1F' } },
      { id: 'midnight', zh: '青夜', en: 'Midnight', mode: 'dark', palette: { bg: '#3B4A54', bgCard: '#445560', sidebarBg: '#34424B', accent: '#C99AAF', accentHover: '#D8AFC0', text: '#E1EAF0', textLight: '#B7C5CE', textMuted: '#A3B5C0', border: 'rgba(170, 121, 141, 0.16)', green: '#8CC790', coral: '#EAB2A0', danger: '#C77070', link: '#B9E2FF' } },
      { id: 'midnight-contrast', zh: '青夜·高对比', en: 'Midnight Contrast', mode: 'dark', palette: { bg: '#26343D', bgCard: '#30414B', sidebarBg: '#202C34', accent: '#E6B1C4', accentHover: '#F0C4D3', text: '#F0F6FA', textLight: '#D3E0E8', textMuted: '#B7C8D3', border: 'rgba(230, 177, 196, 0.26)', green: '#A8DDAA', coral: '#F1BEAD', danger: '#E28B8B', link: '#B9E2FF' } },
      { id: 'high-contrast', zh: '高对比', en: 'High Contrast', mode: 'light', palette: { bg: '#FAF8F7', bgCard: '#FDFBFA', sidebarBg: '#F3F1F0', accent: '#3A6B85', accentHover: '#2E5870', text: '#1A1C1E', textLight: '#4A4E52', textMuted: '#6B6F73', border: 'rgba(92, 75, 70, 0.22)', green: '#5A9A5E', coral: '#D4716F', danger: '#7A3030' } },
      { id: 'grass-aroma', zh: '青草香', en: 'Grass Aroma', mode: 'light', palette: { bg: '#F5F8F3', bgCard: '#F9FBF7', sidebarBg: '#EFF3EC', accent: '#5BA88C', accentHover: '#4D9179', text: '#2E3832', textLight: '#5E6B63', textMuted: '#8A9490', border: 'rgba(91, 168, 140, 0.22)', green: '#7BAE7F', coral: '#D4887A', danger: '#8B4A3A' } },
      { id: 'contemplation', zh: '静观', en: 'Contemplation', mode: 'light', palette: { bg: '#F3F5F7', bgCard: '#F8F9FB', sidebarBg: '#ECEFF2', accent: '#7E99A8', accentHover: '#6B8594', text: '#2C3238', textLight: '#5A6570', textMuted: '#869098', border: 'rgba(126, 153, 168, 0.22)', green: '#6FA87E', coral: '#C4827C', danger: '#8B4040' } },
      { id: 'absolutely', zh: '绝对', en: 'Absolutely', mode: 'light', palette: { bg: '#F4F3EE', bgCard: '#FAF9F5', sidebarBg: '#EDEAE2', accent: '#B5846E', accentHover: '#A27460', text: '#2D2B28', textLight: '#6B6864', textMuted: '#9B9793', border: 'rgba(177, 173, 161, 0.28)', green: '#7BAE7F', coral: '#C4917E', danger: '#8B3A3A' } },
      { id: 'delve', zh: '钻研', en: 'Delve', mode: 'light', palette: { bg: '#FFFFFF', bgCard: '#F7F7F8', sidebarBg: '#F0F0F0', accent: '#1A1A1A', accentHover: '#000000', text: '#1A1A1A', textLight: '#6E6E6E', textMuted: '#999999', border: 'rgba(0, 0, 0, 0.10)', green: '#5CB85C', coral: '#D9746C', danger: '#8B3A3A' } },
      { id: 'deep-think', zh: '深思', en: 'Deep Think', mode: 'light', palette: { bg: '#FCFCFD', bgCard: '#F8F8FA', sidebarBg: '#F0F0F2', accent: '#636AE8', accentHover: '#5158D4', text: '#1D1D1F', textLight: '#65656B', textMuted: '#95959C', border: 'rgba(0, 0, 0, 0.09)', green: '#34A853', coral: '#D9746C', danger: '#8B3A3A' } },
      { id: 'coral', zh: '珊瑚', en: 'Coral', mode: 'light', palette: { bg: '#FDF6EC', bgCard: '#FFFBF3', sidebarBg: '#FCF1E4', accent: '#1A3049', accentHover: '#243A55', text: '#1A3049', textLight: '#314153', textMuted: '#727F89', border: 'rgba(243, 126, 99, 0.18)', green: '#6E8C7A', coral: '#F37E63', danger: '#A3483B' } }
    ]

    var THEME_IDS = {}
    for (var ti = 0; ti < THEMES.length; ti += 1) THEME_IDS[THEMES[ti].id] = THEMES[ti]

    function findTheme(id) { return id && id !== 'follow' ? (THEME_IDS[id] || null) : null }

    // ------------------------------------------------------------- 颜色工具
    function clamp255(n) { return Math.max(0, Math.min(255, Math.round(n))) }
    function parseHex(hex) {
      var m = /^#([0-9a-f]{6})$/i.exec(String(hex || ''))
      if (!m) return null
      var v = parseInt(m[1], 16)
      return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
    }
    function toHex(rgb) {
      return '#' + rgb.map(function (c) { return ('0' + clamp255(c).toString(16)).slice(-2) }).join('')
    }
    function shade(hex, amt) {
      var p = parseHex(hex)
      if (!p) return hex
      return toHex([p[0] + amt, p[1] + amt, p[2] + amt])
    }
    function colorOr(hex, fallback) { return parseHex(hex) ? hex : (parseHex(fallback) ? fallback : '#888888') }

    /** 一套 Hana 色板 -> DSH 令牌（浅/深两档同值，选择具体主题即锁定该外观）。 */
    function paletteToTokens(p, mode) {
      var card = colorOr(p.bgCard || p.bg, p.bg)
      var base = colorOr(p.bg, '#ffffff')
      var sidebar = colorOr(p.sidebarBg || card, card)
      var accent = colorOr(p.accent, '#4176E6')
      var ink = colorOr(p.text, '#1a1a1a')
      var secondary = colorOr(p.textLight || p.text, ink)
      var tertiary = colorOr(p.textMuted || p.textLight || p.text, secondary)
      var border = p.border || 'rgba(0,0,0,0.12)'
      var success = colorOr(p.green, '#3a8f27')
      var warn = colorOr(p.coral, '#d29922')
      var error = colorOr(p.danger, '#d20f39')
      var link = colorOr(p.link || p.accent, accent)
      var hover = colorOr(p.accentHover || p.accent, accent)
      var dir = mode === 'dark' ? 1 : -1
      var l2 = shade(card, dir * 8)
      var l3 = shade(card, dir * 14)
      var hoverFill = shade(card, dir * 10)
      var t = {}
      t['--dsw-alias-state-business-primary'] = accent
      t['--dsw-alias-brand-primary'] = accent
      t['--dsw-alias-button-primary-hover'] = hover
      t['--dsw-alias-link'] = link
      t['--dsw-alias-bg-base'] = base
      t['--dsw-alias-bg-layer-1'] = card
      t['--dsw-alias-bg-layer-2'] = l2
      t['--dsw-alias-bg-layer-3'] = l3
      t['--dsw-alias-label-primary'] = ink
      t['--dsw-alias-label-secondary'] = secondary
      t['--dsw-alias-label-tertiary'] = tertiary
      t['--dsw-alias-label-caption'] = tertiary
      t['--dsw-alias-border-l1'] = border
      t['--dsw-alias-border-l2'] = border
      t['--dsw-alias-border-l3'] = border
      t['--dsw-alias-border-l4'] = border
      t['--dsw-alias-state-success-primary'] = success
      t['--dsw-alias-state-warn-primary'] = warn
      t['--dsw-alias-state-error-primary'] = error
      t['--dsw-alias-markdown-code-block'] = card
      t['--dsw-alias-markdown-code-block-banner'] = l2
      t['--dsw-alias-markdown-inline-code'] = card
      t['--dsw-alias-button-elevated-fill'] = l2
      t['--dsw-alias-scrollbar-bg-l2'] = border
      t['--dsw-alias-scrollbar-hover-l2'] = secondary
      t['--dsw-specific-sidebar-fill'] = sidebar
      t['--dsw-alias-bg-module-platform'] = card
      t['--dsw-alias-interactive-bg-hover'] = hoverFill
      return t
    }

    var VALID_FIELDS = ['theme', 'readingFont', 'fontFamily', 'codeFont', 'paperTexture', 'chatWidth', 'bodyFontSize', 'leaves']

    function normalize(value) {
      var src = (value && typeof value === 'object') ? value : {}
      var theme = typeof src.theme === 'string' && (src.theme === 'follow' || THEME_IDS[src.theme]) ? src.theme : 'follow'
      var readingFont = ['follow', 'serif', 'sans'].indexOf(src.readingFont) >= 0 ? src.readingFont : 'follow'
      var chatWidth = ['follow', '640', '720', '800', 'unlimited'].indexOf(String(src.chatWidth)) >= 0 ? String(src.chatWidth) : 'follow'
      var bodyFontSize = Number(src.bodyFontSize)
      if (!isFinite(bodyFontSize)) bodyFontSize = 0
      bodyFontSize = Math.max(-2, Math.min(2, Math.round(bodyFontSize)))
      return {
        theme: theme,
        readingFont: readingFont,
        fontFamily: typeof src.fontFamily === 'string' ? src.fontFamily : '',
        codeFont: typeof src.codeFont === 'string' ? src.codeFont : '',
        paperTexture: !!src.paperTexture,
        chatWidth: chatWidth,
        bodyFontSize: bodyFontSize,
        leaves: !!src.leaves
      }
    }

    /** 把已存配置合成一层主题令牌。 */
    function buildTokens(value) {
      var values = normalize(value)
      var pairs = {}
      function put(name, val) { if (val === undefined || val === null || val === '') return; pairs[name] = { light: val, dark: val } }
      var theme = findTheme(values.theme)
      if (theme) {
        var tk = paletteToTokens(theme.palette, theme.mode)
        for (var k in tk) { if (Object.prototype.hasOwnProperty.call(tk, k)) put(k, tk[k]) }
      }
      var ui = ''
      if (values.fontFamily) ui = values.fontFamily
      else if (values.readingFont === 'serif') ui = SERIF_STACK
      else if (values.readingFont === 'sans') ui = SANS_STACK
      if (ui) put('--dsw-font-family', ui)
      if (values.codeFont) put('--ds-font-family-code', values.codeFont)
      if (values.chatWidth !== 'follow') put('--dsh-chat-content-width', values.chatWidth === 'unlimited' ? 'none' : values.chatWidth + 'px')
      if (values.bodyFontSize !== 0) put('--dsh-content-font-size', (14 + values.bodyFontSize) + 'px')
      return pairs
    }

    /** 解析当前实际明暗（具体主题优先，否则看 DSH 的 body 标记）。 */
    function resolvedMode(value) {
      var values = normalize(value)
      var theme = findTheme(values.theme)
      if (theme) return theme.mode
      try { return document.body && document.body.hasAttribute('data-ds-dark-theme') ? 'dark' : 'light' } catch (e) { return 'light' }
    }

    // --------------------------------------------------------------- 纸质纹理
    var PAPER_URI = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")"
    var PAPER_CSS = "body[data-hana-ui-paper]::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:2147483000;opacity:.32;background-image:" + PAPER_URI + ";background-size:180px 180px;mix-blend-mode:multiply}"

    function ensurePaperStyle() {
      if (typeof document === 'undefined') return
      if (document.querySelector('style[data-plugin-css="' + STYLE_TAG_ID + '"]')) return
      var tag = document.createElement('style')
      tag.dataset.plugin = 'dsh-hana-ui'
      tag.dataset.pluginCss = STYLE_TAG_ID
      tag.textContent = PAPER_CSS
      document.head.appendChild(tag)
    }

    function applyPaper(value) {
      if (typeof document === 'undefined' || !document.body) return
      ensurePaperStyle()
      var on = normalize(value).paperTexture && resolvedMode(value) !== 'dark'
      if (on) document.body.setAttribute('data-hana-ui-paper', '1')
      else document.body.removeAttribute('data-hana-ui-paper')
    }

    // --------------------------------------------------------------- 落叶浮层
    var LEAVES_ID = 'hana-ui-leaves'
    var LEAVES_STYLE_ID = 'dsh-hana-ui/leaves'
    var LEAVES_CSS = '#' + LEAVES_ID + '{position:fixed;inset:0;pointer-events:none;z-index:2147482000;overflow:hidden}' +
      '.' + LEAVES_ID + '-leaf{position:absolute;top:-28px;width:12px;height:12px;border-radius:50% 0 50% 0;opacity:.5;animation-name:hana-ui-fall;animation-timing-function:linear;animation-iteration-count:infinite}' +
      '@keyframes hana-ui-fall{0%{transform:translateY(-28px) rotate(0deg)}100%{transform:translateY(106vh) rotate(400deg)}}' +
      '@media (prefers-reduced-motion: reduce){.' + LEAVES_ID + '-leaf{animation:none;display:none}}'

    function ensureLeavesStyle() {
      if (typeof document === 'undefined') return
      if (document.querySelector('style[data-plugin-css="' + LEAVES_STYLE_ID + '"]')) return
      var tag = document.createElement('style')
      tag.dataset.plugin = 'dsh-hana-ui'
      tag.dataset.pluginCss = LEAVES_STYLE_ID
      tag.textContent = LEAVES_CSS
      document.head.appendChild(tag)
    }

    function applyLeaves(value) {
      if (typeof document === 'undefined' || !document.body) return
      var on = normalize(value).leaves
      var existing = document.getElementById ? document.getElementById(LEAVES_ID) : null
      if (!on) { if (existing && existing.remove) existing.remove(); return }
      if (existing) return
      ensureLeavesStyle()
      var theme = findTheme(normalize(value).theme)
      var palette = theme ? theme.palette : { accent: '#537D96', coral: '#EC8F8D', green: '#7BAE7F' }
      var colors = [palette.accent, palette.coral, palette.green].filter(Boolean)
      var wrap = document.createElement('div')
      wrap.id = LEAVES_ID
      wrap.setAttribute('data-hana-ui-leaves', '1')
      for (var i = 0; i < 9; i += 1) {
        var leaf = document.createElement('span')
        leaf.className = LEAVES_ID + '-leaf'
        leaf.style.left = (i * 11 + 4) + '%'
        leaf.style.animationDelay = (i * 1.2) + 's'
        leaf.style.animationDuration = (8 + (i % 4) * 2) + 's'
        leaf.style.background = colors[i % colors.length] || '#537D96'
        wrap.appendChild(leaf)
      }
      document.body.appendChild(wrap)
    }

    // ------------------------------------------------------------------ Store
    function createStore(read) {
      var snapshot = read()
      var listeners = new Set()
      return {
        get: function () { return snapshot },
        subscribe: function (fn) { listeners.add(fn); return function () { listeners.delete(fn) } },
        refresh: function () { snapshot = read(); listeners.forEach(function (fn) { try { fn() } catch (e) {} }) }
      }
    }

    // ------------------------------------------------------------------ 文案
    var ZH = {
      nav: '界面', title: 'hana界面', subtitle: '把 Hana 的配色、字体、纸质纹理与排版移植到 DSH。改动即时生效，并保存在本机配置。',
      sectionTheme: '主题配色', sectionFont: '阅读字体', sectionLook: '外观质感', sectionType: '排版与字号',
      follow: '跟随 DSH 默认', modeLight: '浅色', modeDark: '深色',
      one: '跟随 DSH', serif: '衬线', serifHint: 'EB Garamond / 思源宋体', sans: '无衬线', sansHint: 'Inter / 苹方',
      uiFont: '自定义界面字体', uiFontHint: '填入字体名或字体栈，留空跟随默认。', codeFont: '代码字体', codeFontHint: '留空跟随默认。',
      paper: '纸质纹理', paperHint: '在浅色主题上叠加纸张颗粒；深色主题自动禁用。',
      leaves: '落叶浮层', leavesHint: '轻轻飘落的叶片装饰动效（跟随主题配色）。',
      chatWidth: '聊天内容宽度', chatWidthHint: '可选 640 / 720 / 800 或不限。', bodyFont: '正文字号偏移', bodyFontHint: '在默认字号上 ±2 档。',
      reset: '恢复默认', followShort: '跟随', unlimited: '不限', applied: '已应用'
    }
    var EN = {
      nav: 'Interface', title: 'Hana Interface', subtitle: 'Port Hana themes, fonts, paper texture and typography into DSH. Changes apply instantly and are saved to this machine.',
      sectionTheme: 'Theme', sectionFont: 'Reading font', sectionLook: 'Texture', sectionType: 'Type & sizing',
      follow: 'Follow DSH default', modeLight: 'Light', modeDark: 'Dark',
      one: 'Follow DSH', serif: 'Serif', serifHint: 'EB Garamond / Source Han Serif', sans: 'Sans', sansHint: 'Inter / PingFang',
      uiFont: 'Custom UI font', uiFontHint: 'Font name or stack; leave empty to follow default.', codeFont: 'Code font', codeFontHint: 'Leave empty to follow default.',
      paper: 'Paper texture', paperHint: 'Overlay paper grain on light themes; disabled automatically on dark themes.',
      leaves: 'Falling leaves', leavesHint: 'Subtle drifting-leaf decoration (follows the theme palette).',
      chatWidth: 'Chat content width', chatWidthHint: '640 / 720 / 800 or unlimited.', bodyFont: 'Body font size offset', bodyFontHint: 'Shift the default size by up to ±2.',
      reset: 'Reset', followShort: 'Follow', unlimited: 'Unlimited', applied: 'Applied'
    }

    // ------------------------------------------------------------------ 样式
    function st(obj) { return obj }
    var S = {
      page: st({ maxWidth: 720, margin: '0 auto', padding: '4px 0 56px', display: 'flex', flexDirection: 'column', gap: 20, color: 'var(--dsw-alias-label-primary)', fontSize: 14, lineHeight: 1.6, fontFamily: 'inherit' }),
      h1: st({ margin: 0, fontSize: 20, fontWeight: 600, color: 'var(--dsw-alias-label-primary)' }),
      lead: st({ margin: '4px 0 0', color: 'var(--dsw-alias-label-tertiary)', fontSize: 13 }),
      card: st({ border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2))', borderRadius: 'var(--dsw-radius-lg, 12px)', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14 }),
      cardTitle: st({ fontSize: 13, fontWeight: 600, color: 'var(--dsw-alias-label-secondary)' }),
      grid: st({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }),
      themeCard: st({ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'stretch', background: 'var(--dsw-alias-bg-layer-1)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: 8, cursor: 'pointer', textAlign: 'left' }),
      themeCardOn: st({ borderColor: 'var(--dsw-alias-state-business-primary)', boxShadow: '0 0 0 1px var(--dsw-alias-state-business-primary)' }),
      swatch: st({ display: 'flex', height: 22, borderRadius: 5, overflow: 'hidden', border: '1px solid var(--dsw-alias-border-l1)' }),
      themeName: st({ fontSize: 12, color: 'var(--dsw-alias-label-primary)', fontWeight: 500 }),
      themeMode: st({ fontSize: 11, color: 'var(--dsw-alias-label-tertiary)' }),
      fontCard: st({ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start', background: 'var(--dsw-alias-bg-layer-1)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '10px 12px', cursor: 'pointer', width: '100%' }),
      fontSample: st({ fontSize: 16, color: 'var(--dsw-alias-label-primary)' }),
      fontDesc: st({ fontSize: 11, color: 'var(--dsw-alias-label-tertiary)' }),
      row: st({ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'space-between' }),
      rowText: st({ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }),
      rowTitle: st({ fontSize: 13, color: 'var(--dsw-alias-label-primary)' }),
      rowHint: st({ fontSize: 11, color: 'var(--dsw-alias-label-tertiary)' }),
      input: st({ background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-sm, 8px)', padding: '6px 10px', fontSize: 13, fontFamily: 'inherit', minWidth: 240 }),
      toggle: st({ width: 44, height: 24, borderRadius: 999, border: 'none', cursor: 'pointer', position: 'relative', background: 'var(--dsw-alias-border-l3)', transition: 'background .15s' }),
      toggleOn: st({ background: 'var(--dsw-alias-state-business-primary)' }),
      knob: st({ position: 'absolute', top: 3, width: 18, height: 18, borderRadius: 999, background: '#fff', transition: 'left .15s', left: 3 }),
      knobOn: st({ left: 23 }),
      seg: st({ display: 'inline-flex', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-sm, 8px)', overflow: 'hidden' }),
      segBtn: st({ padding: '4px 10px', fontSize: 12, background: 'transparent', color: 'var(--dsw-alias-label-secondary)', border: 'none', cursor: 'pointer' }),
      segBtnOn: st({ background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)' }),
      step: st({ display: 'inline-flex', alignItems: 'center', gap: 10 }),
      stepBtn: st({ width: 28, height: 26, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-sm, 8px)', cursor: 'pointer', fontSize: 15, lineHeight: 1 }),
      stepVal: st({ minWidth: 34, textAlign: 'center', fontSize: 13, color: 'var(--dsw-alias-label-primary)' }),
      dangerBtn: st({ background: 'transparent', color: 'var(--dsw-alias-state-error-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-sm, 8px)', padding: '5px 12px', fontSize: 13, fontFamily: 'inherit', cursor: 'pointer' }),
      footer: st({ display: 'flex', justifyContent: 'flex-end', marginTop: 2 })
    }

    // ---------------------------------------------------------------- 组件
    function Card(props) {
      return h('section', { style: S.card },
        props.title ? h('div', { style: S.cardTitle }, props.title) : null,
        props.children)
    }
    function Row(props) {
      return h('div', { style: S.row },
        h('div', { style: S.rowText },
          h('div', { style: S.rowTitle }, props.title),
          props.hint ? h('div', { style: S.rowHint }, props.hint) : null),
        h('div', null, props.children))
    }
    function Toggle(props) {
      return h('button', {
        type: 'button', role: 'switch', 'aria-checked': props.on ? 'true' : 'false',
        style: Object.assign({}, S.toggle, props.on ? S.toggleOn : null),
        onClick: function () { props.onChange(!props.on) }
      }, h('span', { style: Object.assign({}, S.knob, props.on ? S.knobOn : null) }))
    }
    function Seg(props) {
      return h('div', { style: S.seg }, props.options.map(function (o) {
        return h('button', {
          key: o.value, type: 'button',
          style: Object.assign({}, S.segBtn, props.value === o.value ? S.segBtnOn : null),
          onClick: function () { props.onChange(o.value) }
        }, o.label)
      }))
    }
    function Stepper(props) {
      return h('div', { style: S.step },
        h('button', { type: 'button', style: S.stepBtn, onClick: function () { props.onChange(Math.max(props.min, props.value - 1)) } }, '\u2212'),
        h('span', { style: S.stepVal }, (props.value > 0 ? '+' : '') + props.value),
        h('button', { type: 'button', style: S.stepBtn, onClick: function () { props.onChange(Math.min(props.max, props.value + 1)) } }, '+'))
    }

    function Page(props) {
      var store = props.store, actions = props.actions, t = props.t
      var snap = useSyncExternalStore(store.subscribe, store.get)
      var values = snap.values
      var isEn = /^en/i.test((typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '')
      var themeOptions = [{ id: 'follow', name: t('follow'), mode: '' }].concat(THEMES.map(function (th) {
        return { id: th.id, name: isEn ? th.en : th.zh, mode: th.mode === 'dark' ? t('modeDark') : t('modeLight'), palette: th.palette }
      }))

      return h('div', { style: S.page },
        h('header', null,
          h('h1', { style: S.h1 }, t('title')),
          h('p', { style: S.lead }, t('subtitle'))),

        h(Card, { title: t('sectionTheme') },
          h('div', { style: S.grid }, themeOptions.map(function (opt) {
            var on = values.theme === opt.id
            return h('button', {
              key: opt.id, type: 'button',
              style: Object.assign({}, S.themeCard, on ? S.themeCardOn : null),
              onClick: function () { actions.setTheme(opt.id) }
            },
              opt.palette ? h('span', { style: S.swatch },
                h('span', { style: { flex: 3, background: opt.palette.bg } }),
                h('span', { style: { flex: 2, background: opt.palette.bgCard } }),
                h('span', { style: { flex: 2, background: opt.palette.accent } })) : h('span', { style: Object.assign({}, S.swatch, { background: 'var(--dsw-alias-bg-base)' }) }),
              h('span', { style: S.themeName }, opt.name),
              opt.mode ? h('span', { style: S.themeMode }, opt.mode) : null)
          }))),

        h(Card, { title: t('sectionFont') },
          h('div', { style: S.grid, gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }, [
            { id: 'follow', name: t('one'), desc: '', family: 'inherit' },
            { id: 'serif', name: t('serif'), desc: t('serifHint'), family: SERIF_STACK },
            { id: 'sans', name: t('sans'), desc: t('sansHint'), family: SANS_STACK }
          ].map(function (opt) {
            var on = values.readingFont === opt.id
            return h('button', {
              key: opt.id, type: 'button',
              style: Object.assign({}, S.fontCard, on ? { borderColor: 'var(--dsw-alias-state-business-primary)', boxShadow: '0 0 0 1px var(--dsw-alias-state-business-primary)' } : null),
              onClick: function () { actions.setReadingFont(opt.id) }
            },
              h('span', { style: Object.assign({}, S.fontSample, { fontFamily: opt.family }) }, opt.name),
              opt.desc ? h('span', { style: S.fontDesc }, opt.desc) : null)
          })),
          h(Row, { title: t('uiFont'), hint: t('uiFontHint') },
            h('input', {
              style: S.input, type: 'text', value: values.fontFamily, placeholder: 'e.g. "LXGW WenKai", "PingFang SC"',
              onChange: function (e) { actions.write('fontFamily', e.target.value) }
            })),
          h(Row, { title: t('codeFont'), hint: t('codeFontHint') },
            h('input', {
              style: S.input, type: 'text', value: values.codeFont, placeholder: 'e.g. "JetBrains Mono", Consolas',
              onChange: function (e) { actions.write('codeFont', e.target.value) }
            }))),

        h(Card, { title: t('sectionLook') },
          h(Row, { title: t('paper'), hint: t('paperHint') },
            h(Toggle, { on: values.paperTexture, onChange: function (v) { actions.write('paperTexture', v) } })),
          h(Row, { title: t('leaves'), hint: t('leavesHint') },
            h(Toggle, { on: values.leaves, onChange: function (v) { actions.write('leaves', v) } }))),

        h(Card, { title: t('sectionType') },
          h(Row, { title: t('chatWidth'), hint: t('chatWidthHint') },
            h(Seg, {
              value: values.chatWidth,
              onChange: function (v) { actions.write('chatWidth', v) },
              options: [
                { value: 'follow', label: t('followShort') },
                { value: '640', label: '640' },
                { value: '720', label: '720' },
                { value: '800', label: '800' },
                { value: 'unlimited', label: t('unlimited') }
              ]
            })),
          h(Row, { title: t('bodyFont'), hint: t('bodyFontHint') },
            h(Stepper, { value: values.bodyFontSize, min: -2, max: 2, onChange: function (v) { actions.write('bodyFontSize', v) } }))),

        h('div', { style: S.footer },
          h('button', { type: 'button', style: S.dangerBtn, onClick: function () { actions.resetAll() } }, t('reset'))))
    }

    // ---------------------------------------------------------------- 装配
    function apply(ctx) {
      var scope = ctx.configForms.get(ENTRY_ID)
      var t = ctx.locale && typeof ctx.locale.bind === 'function' ? ctx.locale.bind(LOCALE_NS) : function (k) { return k }

      ctx.effect(function () {
        return ctx.locale.register(LOCALE_NS, { zh: ZH, en: EN })
      }, 'dsh-hana-ui: dictionaries')

      function readSnapshot() {
        var snap = scope.getSnapshot()
        return { values: normalize(snap && snap.value), status: snap && snap.status }
      }

      var store = createStore(readSnapshot)

      function sync() {
        var snap = scope.getSnapshot()
        var values = normalize(snap && snap.value)
        try { ctx.theme.overrideTokens(OVERRIDE_SOURCE, buildTokens(values)) } catch (e) { console.warn('[dsh-hana-ui] token override failed', e) }
        try { applyPaper(values) } catch (e) { console.warn('[dsh-hana-ui] paper failed', e) }
        try { applyLeaves(values) } catch (e) { console.warn('[dsh-hana-ui] leaves failed', e) }
        store.refresh()
      }

      ctx.effect(function () {
        sync()
        return scope.subscribe(sync)
      }, 'dsh-hana-ui: token overrides')

      ctx.effect(function () {
        return ctx.on('theme/change', function () { sync() })
      }, 'dsh-hana-ui: theme change')

      ctx.effect(function () {
        return function () {
          try {
            var el = document.getElementById ? document.getElementById('hana-ui-leaves') : null
            if (el && el.remove) el.remove()
            var ls = document.querySelector('style[data-plugin-css="dsh-hana-ui/leaves"]')
            if (ls && ls.remove) ls.remove()
            var ps = document.querySelector('style[data-plugin-css="' + STYLE_TAG_ID + '"]')
            if (ps && ps.remove) ps.remove()
            if (document.body) document.body.removeAttribute('data-hana-ui-paper')
          } catch (e) {}
        }
      }, 'dsh-hana-ui: cleanup')

      var actions = {
        write: async function (field, value) {
          if (value === '' || value === null || value === undefined) {
            if (typeof scope.unset === 'function') return await scope.unset(field)
            return await scope.set(field, '')
          }
          return await scope.set(field, value)
        },
        setTheme: function (id) { return actions.write('theme', id) },
        setReadingFont: function (id) { return actions.write('readingFont', id) },
        resetAll: async function () {
          if (typeof scope.mutate === 'function') {
            return await scope.mutate(VALID_FIELDS.map(function (f) { return { op: 'unset', path: [f] } }))
          }
          for (var i = 0; i < VALID_FIELDS.length; i += 1) {
            if (typeof scope.unset === 'function') await scope.unset(VALID_FIELDS[i])
            else await scope.set(VALID_FIELDS[i], '')
          }
        }
      }

      ctx.effect(function () {
        return ctx.configForms.whileServed([ENTRY_ID], function () {
          return ctx.slots.inject('settings.section', function () {
            return ctx.slots.register({
              name: 'settings.section',
              id: 'hana-ui',
              order: 13,
              label: function () { return t('nav') },
              locale: LOCALE_NS,
              inject: function () { return { store: store, actions: actions, t: t } }
            }, Page)
          })
        })
      }, 'dsh-hana-ui: settings page')
    }

    exports.apply = apply
    exports.inject = ['slots', 'locale', 'theme', 'configForms']
    exports.__internals = {
      THEMES: THEMES, ENTRY_ID: ENTRY_ID, STYLE_TAG_ID: STYLE_TAG_ID,
      paletteToTokens: paletteToTokens, buildTokens: buildTokens, normalize: normalize,
      shade: shade, resolvedMode: resolvedMode, ZH: ZH, EN: EN,
      applyLeaves: applyLeaves, LEAVES_ID: LEAVES_ID
    }
    return module.exports
  }
})
