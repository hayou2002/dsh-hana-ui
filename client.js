/* dsh-hana-ui — 浏览器半侧（lazy-CJS，无构建）
 * 主题色 / 字体 / 纸质纹理 / 落叶 / 排版 / 自定义 CSS 全部在此装配。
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
    var useState = React.useState
    var useSyncExternalStore = React.useSyncExternalStore

    var ENTRY_ID = 'hana-ui'
    var OVERRIDE_SOURCE = 'hana-ui'
    var LOCALE_NS = 'hana-ui'
    var PAPER_STYLE_ID = 'dsh-hana-ui/paper'
    var LEAVES_STYLE_ID = 'dsh-hana-ui/leaves'
    var CUSTOM_STYLE_ID = 'dsh-hana-ui/custom'
    var LEAVES_ID = 'hana-ui-leaves'

    var SERIF_STACK = "'EB Garamond', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif"
    var SANS_STACK = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif"

    var CURATED_UI = ['PingFang SC', 'Microsoft YaHei', 'Segoe UI', 'Noto Sans SC', 'Source Han Sans SC', 'LXGW WenKai', 'HarmonyOS Sans SC', 'Inter', 'Georgia', 'Arial']
    var CURATED_CODE = ['JetBrains Mono', 'Cascadia Code', 'Consolas', 'Fira Code', 'SF Mono', 'Menlo', 'Courier New']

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
    function parseHex(hex) { var m = /^#([0-9a-f]{6})$/i.exec(String(hex || '')); if (!m) return null; var v = parseInt(m[1], 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255] }
    function toHex(rgb) { return '#' + rgb.map(function (c) { return ('0' + clamp255(c).toString(16)).slice(-2) }).join('') }
    function shade(hex, amt) { var p = parseHex(hex); if (!p) return hex; return toHex([p[0] + amt, p[1] + amt, p[2] + amt]) }
    function colorOr(hex, fallback) { return parseHex(hex) ? hex : (parseHex(fallback) ? fallback : '#888888') }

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

    var VALID_FIELDS = ['theme', 'uiFont', 'codeFont', 'readingFont', 'paperTexture', 'paperStrength', 'leaves', 'leavesCount', 'chatWidth', 'bodySizePx', 'lineHeight', 'customCss']

    function num(v, def, min, max, dec) {
      var n = Number(v); if (!isFinite(n) || v === '' || v === null || v === undefined) return def
      n = Math.min(max, Math.max(min, n)); return dec ? Number(n.toFixed(dec)) : Math.round(n)
    }
    function normalize(value) {
      var src = (value && typeof value === 'object') ? value : {}
      var theme = typeof src.theme === 'string' && (src.theme === 'follow' || THEME_IDS[src.theme]) ? src.theme : 'follow'
      var readingFont = ['follow', 'serif', 'sans'].indexOf(src.readingFont) >= 0 ? src.readingFont : 'follow'
      var chatWidth = ['follow', '640', '720', '800', 'unlimited'].indexOf(String(src.chatWidth)) >= 0 ? String(src.chatWidth) : 'follow'
      return {
        theme: theme,
        uiFont: typeof src.uiFont === 'string' ? src.uiFont : '',
        codeFont: typeof src.codeFont === 'string' ? src.codeFont : '',
        readingFont: readingFont,
        paperTexture: !!src.paperTexture,
        paperStrength: num(src.paperStrength, 32, 0, 100),
        leaves: !!src.leaves,
        leavesCount: num(src.leavesCount, 12, 1, 30),
        chatWidth: chatWidth,
        bodySizePx: num(src.bodySizePx, 0, 0, 28),
        lineHeight: num(src.lineHeight, 0, 0, 2.4, 2),
        customCss: typeof src.customCss === 'string' ? src.customCss : ''
      }
    }

    function resolveUiStack(values) {
      if (values.uiFont === 'serif') return SERIF_STACK
      if (values.uiFont === 'sans') return SANS_STACK
      if (values.uiFont) return values.uiFont
      if (values.readingFont === 'serif') return SERIF_STACK
      if (values.readingFont === 'sans') return SANS_STACK
      return ''
    }

    function buildTokens(value) {
      var values = normalize(value)
      var pairs = {}
      function put(name, val) { if (val === undefined || val === null || val === '') return; pairs[name] = { light: val, dark: val } }
      var theme = findTheme(values.theme)
      if (theme) { var tk = paletteToTokens(theme.palette, theme.mode); for (var k in tk) { if (Object.prototype.hasOwnProperty.call(tk, k)) put(k, tk[k]) } }
      var ui = resolveUiStack(values)
      if (ui) put('--dsw-font-family', ui)
      if (values.codeFont) put('--ds-font-family-code', values.codeFont)
      if (values.chatWidth !== 'follow') put('--dsh-chat-content-width', values.chatWidth === 'unlimited' ? 'none' : values.chatWidth + 'px')
      var base = values.bodySizePx > 0 ? values.bodySizePx : 14
      if (values.bodySizePx > 0) put('--dsh-content-font-size', values.bodySizePx + 'px')
      if (values.bodySizePx > 0 || values.lineHeight > 0) {
        var lh = values.lineHeight > 0 ? values.lineHeight : 1.714
        var delta = Math.round(base * lh) - 24
        if (delta !== 0) put('--dsh-content-font-delta', delta + 'px')
      }
      return pairs
    }

    function resolvedMode(value) {
      var theme = findTheme(normalize(value).theme)
      if (theme) return theme.mode
      try { return document.body && document.body.hasAttribute('data-ds-dark-theme') ? 'dark' : 'light' } catch (e) { return 'light' }
    }

    // --------------------------------------------------------------- 纸质纹理
    var PAPER_CSS = "body[data-hana-ui-paper]::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:2147483000;opacity:var(--hana-ui-paper-opacity,.32);background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\");background-size:180px 180px;mix-blend-mode:multiply}"
    function ensureStyle(id, css, attr) {
      if (typeof document === 'undefined') return null
      var q = 'style[data-plugin-css="' + id + '"]'
      var tag = document.querySelector(q)
      if (!tag) { tag = document.createElement('style'); tag.dataset.plugin = 'dsh-hana-ui'; tag.dataset.pluginCss = id; document.head.appendChild(tag) }
      if (css !== undefined && tag.textContent !== css) tag.textContent = css
      return tag
    }
    function applyPaper(value) {
      if (typeof document === 'undefined' || !document.body) return
      var v = normalize(value)
      await_style()
      function await_style() { ensureStyle(PAPER_STYLE_ID, PAPER_CSS) }
      var on = v.paperTexture && resolvedMode(value) !== 'dark'
      try { document.body.style.setProperty('--hana-ui-paper-opacity', String(v.paperStrength / 100)) } catch (e) {}
      if (on) document.body.setAttribute('data-hana-ui-paper', '1'); else document.body.removeAttribute('data-hana-ui-paper')
    }

    // --------------------------------------------------------------- 落叶浮层
    var LEAVES_CSS = '#' + LEAVES_ID + '{position:fixed;inset:0;pointer-events:none;z-index:2147482000;overflow:hidden}' +
      '.' + LEAVES_ID + '-leaf{position:absolute;top:-30px;width:14px;height:14px;border-radius:50% 0 50% 0;opacity:.85;' +
      'box-shadow:0 1px 2px rgba(0,0,0,.12);animation-name:hana-ui-fall;animation-timing-function:linear;animation-iteration-count:infinite}' +
      '@keyframes hana-ui-fall{0%{transform:translateY(-30px) translateX(0) rotate(0deg)}50%{transform:translateY(50vh) translateX(28px) rotate(200deg)}100%{transform:translateY(106vh) translateX(-10px) rotate(400deg)}}' +
      '@media (prefers-reduced-motion: reduce){.' + LEAVES_ID + '-leaf{display:none}}'
    function applyLeaves(value) {
      if (typeof document === 'undefined' || !document.body) return
      var v = normalize(value)
      var existing = document.getElementById ? document.getElementById(LEAVES_ID) : null
      if (!v.leaves) { if (existing && existing.remove) existing.remove(); return }
      ensureStyle(LEAVES_STYLE_ID, LEAVES_CSS)
      if (existing) return
      var theme = findTheme(v.theme)
      var palette = theme ? theme.palette : { accent: '#537D96', coral: '#EC8F8D', green: '#7BAE7F' }
      var colors = [palette.accent, palette.coral, palette.green, palette.textMuted].filter(Boolean)
      var wrap = document.createElement('div')
      wrap.id = LEAVES_ID
      wrap.setAttribute('data-hana-ui-leaves', '1')
      var count = v.leavesCount
      for (var i = 0; i < count; i += 1) {
        var leaf = document.createElement('span')
        leaf.className = LEAVES_ID + '-leaf'
        leaf.style.left = (i * (100 / count) + 2) + '%'
        leaf.style.animationDelay = (i * 0.9) + 's'
        leaf.style.animationDuration = (9 + (i % 5) * 2) + 's'
        leaf.style.background = colors[i % colors.length] || '#537D96'
        wrap.appendChild(leaf)
      }
      document.body.appendChild(wrap)
    }

    function applyCustomCss(value) {
      if (typeof document === 'undefined') return
      var css = normalize(value).customCss || ''
      ensureStyle(CUSTOM_STYLE_ID, css)
    }

    // ------------------------------------------------------- 字体（系统 + 上传）
    function mergeUnique(a, b) { var out = []; var seen = {}; (a || []).concat(b || []).forEach(function (x) { if (x && !seen[x]) { seen[x] = 1; out.push(x) } }); return out }
    function idbOpen() { return new Promise(function (res, rej) { if (typeof window === 'undefined' || !window.indexedDB) return rej(new Error('no idb')); var req = window.indexedDB.open('dsh-hana-ui-fonts', 1); req.onupgradeneeded = function () { try { req.result.createObjectStore('fonts') } catch (e) {} }; req.onsuccess = function () { res(req.result) }; req.onerror = function () { rej(req.error) } }) }
    function idbPut(key, buf) { return idbOpen().then(function (db) { return new Promise(function (res, rej) { var tx = db.transaction('fonts', 'readwrite'); tx.objectStore('fonts').put(buf, key); tx.oncomplete = function () { res(true) }; tx.onerror = function () { rej(tx.error) } }) }) }
    function idbAll() { return idbOpen().then(function (db) { return new Promise(function (res, rej) { var tx = db.transaction('fonts', 'readonly'); var store = tx.objectStore('fonts'); var out = {}; var cur = store.openCursor(); cur.onsuccess = function (e) { var c = e.target.result; if (c) { out[c.key] = c.value; c.continue() } else res(out) }; cur.onerror = function () { rej(cur.error) } }) }) }
    function addFontFace(family, buf) { return new Promise(function (res, rej) { try { var ff = new FontFace(family, buf); ff.load().then(function (loaded) { try { document.fonts.add(loaded) } catch (e) {} res(true) }).catch(rej) } catch (e) { rej(e) } }) }
    function saveFont(family, buf) { return idbPut(family, buf).catch(function () { return false }).then(function () { return addFontFace(family, buf) }) }
    function registerStoredFonts() { if (typeof window === 'undefined' || !window.indexedDB) return; idbAll().then(function (map) { Object.keys(map).forEach(function (fam) { try { addFontFace(fam, map[fam]) } catch (e) {} }) }).catch(function () {}) }

    // ------------------------------------------------------------------ Store
    function createStore(read) { var snapshot = read(); var listeners = new Set(); return { get: function () { return snapshot }, subscribe: function (fn) { listeners.add(fn); return function () { listeners.delete(fn) } }, refresh: function () { snapshot = read(); listeners.forEach(function (fn) { try { fn() } catch (e) {} }) } } }

    // ------------------------------------------------------------------ 文案
    var ZH = {
      nav: '界面', title: 'hana界面', subtitle: '把 Hana 的配色、字体、纸质纹理与排版移植到 DSH。改动即时生效并保存在本机配置。',
      sectionTheme: '主题配色', sectionFont: '字体', sectionLook: '外观质感', sectionAdvanced: '高级设置',
      follow: '跟随 DSH 默认', modeLight: '浅色', modeDark: '深色',
      fontFollow: '跟随 DSH 默认', fontSerif: '衬线（EB Garamond / 思源宋体）', fontSans: '无衬线（Inter / 苹方）',
      fontBody: '正文字体', fontBodyHint: '消息与界面文字。可选系统字体、上传字体或预设。',
      fontCode: '代码字体', fontCodeHint: '代码块与等宽文本。', loadSystem: '系统字体', loading: '载入中…', upload: '上传字体',
      fontUnsupported: '当前环境不支持字体枚举，可用内置列表或上传。', uploadFail: '字体上传失败',
      paper: '纸质纹理', paperHint: '在浅色主题上叠加纸张颗粒；深色主题自动禁用。', paperStrength: '纹理强度',
      leaves: '落叶浮层', leavesHint: '轻轻飘落的叶片装饰（跟随主题配色）。', leavesCount: '叶片数量',
      advancedHint: '更细的排版与自定义 CSS，通常无需调整。',
      chatWidth: '聊天内容宽度', chatWidthHint: '可选 640 / 720 / 800 或不限。',
      bodySize: '正文字号', bodySizeHint: '0 表示跟随默认（约 14px）。', lineHeight: '行高', lineHeightHint: '0 表示跟随默认（约 1.7）。',
      customCss: '自定义 CSS', customCssHint: '注入整页的 CSS，可微调任意细节。谨慎使用。',
      reset: '恢复默认', followShort: '跟随', unlimited: '不限', px: 'px'
    }
    var EN = {
      nav: 'Interface', title: 'Hana Interface', subtitle: 'Port Hana themes, fonts, paper texture and typography into DSH. Changes apply instantly and save locally.',
      sectionTheme: 'Theme', sectionFont: 'Fonts', sectionLook: 'Texture', sectionAdvanced: 'Advanced',
      follow: 'Follow DSH default', modeLight: 'Light', modeDark: 'Dark',
      fontFollow: 'Follow DSH default', fontSerif: 'Serif (EB Garamond / Source Han Serif)', fontSans: 'Sans (Inter / PingFang)',
      fontBody: 'Body font', fontBodyHint: 'Messages and UI text. Pick a system font, upload one, or use a preset.',
      fontCode: 'Code font', fontCodeHint: 'Code blocks and monospace.', loadSystem: 'System fonts', loading: 'Loading…', upload: 'Upload',
      fontUnsupported: 'Font enumeration unavailable here; use the built-in list or upload.', uploadFail: 'Font upload failed',
      paper: 'Paper texture', paperHint: 'Overlay paper grain on light themes; disabled on dark themes.', paperStrength: 'Strength',
      leaves: 'Falling leaves', leavesHint: 'Subtle drifting leaves (follows the theme palette).', leavesCount: 'Leaf count',
      advancedHint: 'Finer typography and custom CSS. Usually no need to touch.',
      chatWidth: 'Chat content width', chatWidthHint: '640 / 720 / 800 or unlimited.',
      bodySize: 'Body font size', bodySizeHint: '0 follows default (~14px).', lineHeight: 'Line height', lineHeightHint: '0 follows default (~1.7).',
      customCss: 'Custom CSS', customCssHint: 'CSS injected into the page for any fine-tuning. Use with care.',
      reset: 'Reset', followShort: 'Follow', unlimited: 'Unlimited', px: 'px'
    }

    // ------------------------------------------------------------------ 样式
    var S = {
      page: { maxWidth: 760, margin: '0 auto', padding: '4px 0 56px', display: 'flex', flexDirection: 'column', gap: 22, color: 'var(--dsw-alias-label-primary)', fontSize: 14, lineHeight: 1.6, fontFamily: 'inherit' },
      h1: { margin: 0, fontSize: 20, fontWeight: 600 },
      lead: { margin: '4px 0 0', color: 'var(--dsw-alias-label-tertiary)', fontSize: 13 },
      group: { display: 'flex', flexDirection: 'column', gap: 8 },
      groupLabel: { fontSize: 13, fontWeight: 600, color: 'var(--dsw-alias-label-secondary)' },
      card: { border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2))', borderRadius: 'var(--dsw-radius-lg, 12px)', padding: '6px 16px', display: 'flex', flexDirection: 'column' },
      row: { display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'space-between', padding: '13px 0', borderTop: '1px solid var(--dsw-alias-border-l1)' },
      rowFirst: { borderTop: 'none' },
      rowText: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 },
      rowTitle: { fontSize: 13, color: 'var(--dsw-alias-label-primary)' },
      rowHint: { fontSize: 11, color: 'var(--dsw-alias-label-tertiary)', lineHeight: 1.5 },
      grid: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10, padding: '10px 0' },
      themeCard: { display: 'flex', flexDirection: 'column', gap: 8, background: 'var(--dsw-alias-bg-layer-1)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: 8, cursor: 'pointer', textAlign: 'left' },
      themeCardOn: { borderColor: 'var(--dsw-alias-state-business-primary)', boxShadow: '0 0 0 1px var(--dsw-alias-state-business-primary)' },
      swatch: { display: 'flex', height: 22, borderRadius: 5, overflow: 'hidden', border: '1px solid var(--dsw-alias-border-l1)' },
      themeName: { fontSize: 12, color: 'var(--dsw-alias-label-primary)', fontWeight: 500 },
      themeMode: { fontSize: 11, color: 'var(--dsw-alias-label-tertiary)' },
      select: { background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '6px 10px', fontSize: 13, fontFamily: 'inherit', minWidth: 190, maxWidth: 260, cursor: 'pointer' },
      num: { background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '6px 8px', fontSize: 13, width: 72, fontFamily: 'inherit' },
      range: { width: 150, accentColor: 'var(--dsw-alias-state-business-primary)' },
      rangeVal: { fontSize: 12, color: 'var(--dsw-alias-label-tertiary)', minWidth: 34, textAlign: 'right' },
      btn: { background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '6px 10px', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' },
      fileLabel: { display: 'inline-block', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '6px 10px', fontSize: 12, cursor: 'pointer' },
      fontRow: { display: 'flex', alignItems: 'flex-start', gap: 16, justifyContent: 'space-between', padding: '13px 0', borderTop: '1px solid var(--dsw-alias-border-l1)' },
      fontRowText: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0, paddingTop: 4 },
      fontRowControl: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 },
      fontBtns: { display: 'flex', gap: 6 },
      softHint: { fontSize: 11, color: 'var(--dsw-alias-label-tertiary)', maxWidth: 260, textAlign: 'right' },
      errText: { fontSize: 11, color: 'var(--dsw-alias-state-error-primary)', maxWidth: 260, textAlign: 'right' },
      toggle: { width: 44, height: 24, borderRadius: 999, border: 'none', cursor: 'pointer', position: 'relative', background: 'var(--dsw-alias-border-l3)', transition: 'background .15s', flex: '0 0 auto' },
      toggleOn: { background: 'var(--dsw-alias-state-business-primary)' },
      knob: { position: 'absolute', top: 3, width: 18, height: 18, borderRadius: 999, background: '#fff', transition: 'left .15s', left: 3 },
      knobOn: { left: 23 },
      seg: { display: 'inline-flex', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', overflow: 'hidden' },
      segBtn: { padding: '5px 11px', fontSize: 12, background: 'transparent', color: 'var(--dsw-alias-label-secondary)', border: 'none', cursor: 'pointer', fontFamily: 'inherit' },
      segBtnOn: { background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)' },
      advToggle: { alignSelf: 'flex-start', background: 'transparent', border: 'none', color: 'var(--dsw-alias-label-secondary)', fontSize: 13, cursor: 'pointer', padding: '2px 0', display: 'flex', alignItems: 'center', gap: 6 },
      textarea: { width: '100%', boxSizing: 'border-box', minHeight: 110, resize: 'vertical', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-sm, 8px)', padding: 10, fontSize: 12, lineHeight: 1.55, fontFamily: '"SF Mono", Consolas, monospace' },
      footer: { display: 'flex', justifyContent: 'flex-end' },
      dangerBtn: { background: 'transparent', color: 'var(--dsw-alias-state-error-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '5px 12px', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }
    }

    // ---------------------------------------------------------------- 组件
    function Card(props) { return h('section', { style: S.card }, props.children) }
    function Group(props) { return h('div', { style: S.group }, props.label ? h('div', { style: S.groupLabel }, props.label) : null, h(Card, null, props.children)) }
    function Row(props) {
      var style = Object.assign({}, S.row, props.first ? S.rowFirst : null)
      return h('div', { style: style },
        h('div', { style: S.rowText }, h('div', { style: S.rowTitle }, props.title), props.hint ? h('div', { style: S.rowHint }, props.hint) : null),
        h('div', null, props.children))
    }
    function Toggle(props) { return h('button', { type: 'button', role: 'switch', 'aria-checked': props.on ? 'true' : 'false', style: Object.assign({}, S.toggle, props.on ? S.toggleOn : null), onClick: function () { props.onChange(!props.on) } }, h('span', { style: Object.assign({}, S.knob, props.on ? S.knobOn : null) })) }
    function Seg(props) { return h('div', { style: S.seg }, props.options.map(function (o) { return h('button', { key: o.value, type: 'button', style: Object.assign({}, S.segBtn, props.value === o.value ? S.segBtnOn : null), onClick: function () { props.onChange(o.value) } }, o.label) })) }
    function Range(props) {
      return h('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
        h('input', { type: 'range', min: props.min, max: props.max, step: props.step || 1, value: props.value, style: S.range, onChange: function (e) { props.onChange(Number(e.target.value)) } }),
        h('span', { style: S.rangeVal }, props.value + (props.suffix || '')))
    }
    function NumberField(props) {
      return h('div', { style: { display: 'flex', alignItems: 'center', gap: 6 } },
        h('input', { type: 'number', min: props.min, max: props.max, step: props.step || 1, value: props.value, style: S.num, onChange: function (e) { var v = Number(e.target.value); if (isFinite(v)) props.onChange(v) } }),
        props.unit ? h('span', { style: S.rowHint }, props.unit) : null)
    }

    function FontRow(props) {
      var t = props.t
      var pair = useState({ status: 'idle', families: [] }); var fonts = pair[0], setFonts = pair[1]
      var ep = useState(''); var err = ep[0], setErr = ep[1]
      function load() {
        if (typeof window === 'undefined' || typeof window.queryLocalFonts !== 'function') { setFonts({ status: 'unavailable', families: [] }); return }
        setFonts({ status: 'loading', families: fonts.families })
        try {
          window.queryLocalFonts().then(function (list) { var seen = {}; (list || []).forEach(function (f) { if (f && f.family) seen[f.family] = 1 }); setFonts({ status: 'ready', families: Object.keys(seen).sort() }) }).catch(function () { setFonts({ status: 'unavailable', families: [] }) })
        } catch (e) { setFonts({ status: 'unavailable', families: [] }) }
      }
      useEffect(function () { load() }, [])
      var curated = props.mode === 'code' ? CURATED_CODE : CURATED_UI
      var list = mergeUnique(fonts.families, curated)
      var value = props.value || ''
      var hasValue = value === '' || value === 'serif' || value === 'sans' || list.indexOf(value) >= 0
      if (!hasValue) list = [value].concat(list)
      function onUpload(e) {
        var file = e.target.files && e.target.files[0]; if (!file) return
        setErr('')
        var family = String(file.name || 'Custom').replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Custom'
        var reader = new FileReader()
        reader.onload = function () { saveFont(family, reader.result).then(function () { if (fonts.families.indexOf(family) < 0) setFonts({ status: fonts.status, families: fonts.families.concat([family]) }); props.onChange(family) }).catch(function () { setErr(t('uploadFail')) }) }
        reader.onerror = function () { setErr(t('uploadFail')) }
        reader.readAsArrayBuffer(file)
        e.target.value = ''
      }
      var options = [h('option', { key: '__f', value: '' }, t('fontFollow'))]
      if (props.mode === 'ui') { options.push(h('option', { key: '__s', value: 'serif' }, t('fontSerif'))); options.push(h('option', { key: '__n', value: 'sans' }, t('fontSans'))) }
      list.forEach(function (f) { options.push(h('option', { key: f, value: f }, f)) })
      return h('div', { style: S.fontRow },
        h('div', { style: S.fontRowText }, h('div', { style: S.rowTitle }, props.label), h('div', { style: S.rowHint }, props.hint)),
        h('div', { style: S.fontRowControl },
          h('select', { style: S.select, value: value, onChange: function (e) { props.onChange(e.target.value) } }, options),
          h('div', { style: S.fontBtns },
            h('button', { type: 'button', style: S.btn, onClick: load }, fonts.status === 'loading' ? t('loading') : t('loadSystem')),
            h('label', { style: S.fileLabel }, t('upload'), h('input', { type: 'file', accept: '.ttf,.otf,.woff,.woff2', style: { display: 'none' }, onChange: onUpload }))),
          err ? h('div', { style: S.errText }, err) : null,
          fonts.status === 'unavailable' ? h('div', { style: S.softHint }, t('fontUnsupported')) : null))
    }

    function Page(props) {
      var store = props.store, actions = props.actions, t = props.t
      var snap = useSyncExternalStore(store.subscribe, store.get)
      var values = snap.values
      var ap = useState(false); var advOpen = ap[0], setAdv = ap[1]
      var isEn = /^en/i.test((typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '')
      var themeOptions = [{ id: 'follow', name: t('follow'), mode: '' }].concat(THEMES.map(function (th) { return { id: th.id, name: isEn ? th.en : th.zh, mode: th.mode === 'dark' ? t('modeDark') : t('modeLight'), palette: th.palette } }))
      var widthOptions = [{ value: 'follow', label: t('followShort') }, { value: '640', label: '640' }, { value: '720', label: '720' }, { value: '800', label: '800' }, { value: 'unlimited', label: t('unlimited') }]

      return h('div', { style: S.page },
        h('header', null, h('h1', { style: S.h1 }, t('title')), h('p', { style: S.lead }, t('subtitle'))),

        h(Group, { label: t('sectionTheme') },
          h('div', { style: S.grid }, themeOptions.map(function (opt) {
            var on = values.theme === opt.id
            return h('button', { key: opt.id, type: 'button', style: Object.assign({}, S.themeCard, on ? S.themeCardOn : null), onClick: function () { actions.setTheme(opt.id) } },
              opt.palette ? h('span', { style: S.swatch }, h('span', { style: { flex: 3, background: opt.palette.bg } }), h('span', { style: { flex: 2, background: opt.palette.bgCard } }), h('span', { style: { flex: 2, background: opt.palette.accent } })) : h('span', { style: Object.assign({}, S.swatch, { background: 'var(--dsw-alias-bg-base)' }) }),
              h('span', { style: S.themeName }, opt.name), opt.mode ? h('span', { style: S.themeMode }, opt.mode) : null)
          }))),

        h(Group, { label: t('sectionFont') },
          h(FontRow, { t: t, mode: 'ui', label: t('fontBody'), hint: t('fontBodyHint'), value: values.uiFont, onChange: function (v) { actions.write('uiFont', v) } }),
          h(FontRow, { t: t, mode: 'code', label: t('fontCode'), hint: t('fontCodeHint'), value: values.codeFont, onChange: function (v) { actions.write('codeFont', v) } })),

        h(Group, { label: t('sectionLook') },
          h(Row, { title: t('paper'), hint: t('paperHint'), first: true }, h(Toggle, { on: values.paperTexture, onChange: function (v) { actions.write('paperTexture', v) } })),
          values.paperTexture ? h(Row, { title: t('paperStrength') }, h(Range, { min: 0, max: 100, step: 5, value: values.paperStrength, suffix: '%', onChange: function (v) { actions.write('paperStrength', v) } })) : null,
          h(Row, { title: t('leaves'), hint: t('leavesHint') }, h(Toggle, { on: values.leaves, onChange: function (v) { actions.write('leaves', v) } })),
          values.leaves ? h(Row, { title: t('leavesCount') }, h(Range, { min: 1, max: 30, step: 1, value: values.leavesCount, onChange: function (v) { actions.write('leavesCount', v) } })) : null),

        h('div', null,
          h('button', { type: 'button', style: S.advToggle, onClick: function () { setAdv(!advOpen) } }, (advOpen ? '\u25be ' : '\u25b8 ') + t('sectionAdvanced')),
          advOpen ? h('div', { style: { marginTop: 8 } },
            h('p', { style: S.lead }, t('advancedHint')),
            h(Group, null,
              h(Row, { title: t('chatWidth'), hint: t('chatWidthHint'), first: true }, h(Seg, { value: values.chatWidth, options: widthOptions, onChange: function (v) { actions.write('chatWidth', v) } })),
              h(Row, { title: t('bodySize'), hint: t('bodySizeHint') }, h(NumberField, { value: values.bodySizePx, min: 0, max: 28, unit: t('px'), onChange: function (v) { actions.write('bodySizePx', v) } })),
              h(Row, { title: t('lineHeight'), hint: t('lineHeightHint') }, h(NumberField, { value: values.lineHeight, min: 0, max: 2.4, step: 0.05, onChange: function (v) { actions.write('lineHeight', v) } })),
              h('div', { style: { padding: '13px 0', display: 'flex', flexDirection: 'column', gap: 6, borderTop: '1px solid var(--dsw-alias-border-l1)' } },
                h('div', { style: S.rowTitle }, t('customCss')),
                h('div', { style: S.rowHint }, t('customCssHint')),
                h('textarea', { style: S.textarea, value: values.customCss, spellCheck: false, onChange: function (e) { actions.write('customCss', e.target.value) } }))))
          : null),

        h('div', { style: S.footer }, h('button', { type: 'button', style: S.dangerBtn, onClick: function () { actions.resetAll() } }, t('reset'))))
    }

    // ---------------------------------------------------------------- 装配
    function apply(ctx) {
      var scope = ctx.configForms.get(ENTRY_ID)
      var t = ctx.locale && typeof ctx.locale.bind === 'function' ? ctx.locale.bind(LOCALE_NS) : function (k) { return k }

      ctx.effect(function () { return ctx.locale.register(LOCALE_NS, { zh: ZH, en: EN }) }, 'dsh-hana-ui: dictionaries')

      function readSnapshot() { var snap = scope.getSnapshot(); return { values: normalize(snap && snap.value), status: snap && snap.status } }
      var store = createStore(readSnapshot)

      function sync() {
        var snap = scope.getSnapshot()
        var values = normalize(snap && snap.value)
        try { ctx.theme.overrideTokens(OVERRIDE_SOURCE, buildTokens(values)) } catch (e) { console.warn('[dsh-hana-ui] token override failed', e) }
        try { applyPaper(values) } catch (e) { console.warn('[dsh-hana-ui] paper failed', e) }
        try { applyLeaves(values) } catch (e) { console.warn('[dsh-hana-ui] leaves failed', e) }
        try { applyCustomCss(values) } catch (e) { console.warn('[dsh-hana-ui] custom css failed', e) }
        store.refresh()
      }

      ctx.effect(function () { sync(); return scope.subscribe(sync) }, 'dsh-hana-ui: token overrides')
      ctx.effect(function () { return ctx.on('theme/change', function () { sync() }) }, 'dsh-hana-ui: theme change')
      ctx.effect(function () { registerStoredFonts() }, 'dsh-hana-ui: stored fonts')
      ctx.effect(function () {
        return function () {
          try {
            var el = document.getElementById ? document.getElementById(LEAVES_ID) : null
            if (el && el.remove) el.remove()
            ;[PAPER_STYLE_ID, LEAVES_STYLE_ID, CUSTOM_STYLE_ID].forEach(function (id) { var s = document.querySelector('style[data-plugin-css="' + id + '"]'); if (s && s.remove) s.remove() })
            if (document.body) document.body.removeAttribute('data-hana-ui-paper')
          } catch (e) {}
        }
      }, 'dsh-hana-ui: cleanup')

      var actions = {
        write: async function (field, value) {
          if (value === '' || value === null || value === undefined) { if (typeof scope.unset === 'function') return await scope.unset(field); return await scope.set(field, '') }
          return await scope.set(field, value)
        },
        setTheme: function (id) { return actions.write('theme', id) },
        resetAll: async function () {
          if (typeof scope.mutate === 'function') return await scope.mutate(VALID_FIELDS.map(function (f) { return { op: 'unset', path: [f] } }))
          for (var i = 0; i < VALID_FIELDS.length; i += 1) { if (typeof scope.unset === 'function') await scope.unset(VALID_FIELDS[i]); else await scope.set(VALID_FIELDS[i], '') }
        }
      }

      ctx.effect(function () {
        return ctx.configForms.whileServed([ENTRY_ID], function () {
          return ctx.slots.inject('settings.section', function () {
            return ctx.slots.register({ name: 'settings.section', id: 'hana-ui', order: 13, label: function () { return t('nav') }, locale: LOCALE_NS, inject: function () { return { store: store, actions: actions, t: t } } }, Page)
          })
        })
      }, 'dsh-hana-ui: settings page')
    }

    exports.apply = apply
    exports.inject = ['slots', 'locale', 'theme', 'configForms']
    exports.__internals = { THEMES: THEMES, ENTRY_ID: ENTRY_ID, buildTokens: buildTokens, normalize: normalize, paletteToTokens: paletteToTokens, shade: shade, resolvedMode: resolvedMode, ZH: ZH, EN: EN, applyLeaves: applyLeaves, mergeUnique: mergeUnique }
    return module.exports
  }
})
