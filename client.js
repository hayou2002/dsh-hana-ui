/* dsh-hana-ui — 浏览器半侧（lazy-CJS，无构建）
 * Hana 外观为主 + Codex 行式设置风格融合。
 * 主题配色走 theme.overrideTokens；字体/字号/行高/次要字号走 body 上的 DSH 真实变量覆盖；
 * 纸质纹理走自有叠加层；落叶浮层已移除（原作是 Hana 自带视频，非本插件手搓）。
 * 数字项可直填，改动在停止操作 2.5s 后统一应用（避免拖动/连打逐帧重排）。
 */
window.__ModuleLoader__.load({
  id: 'dsh-hana-ui',
  factory: function (require) {
    'use strict'
    var module = { exports: {} }
    var exports = module.exports
    var React = require('react')
    var h = React.createElement
    var useState = React.useState
    var useEffect = React.useEffect
    var useRef = React.useRef
    var useSyncExternalStore = React.useSyncExternalStore

    var ENTRY_ID = 'hana-ui'
    var OVERRIDE_SOURCE = 'hana-ui'
    var LOCALE_NS = 'hana-ui'
    var PAPER_STYLE_ID = 'dsh-hana-ui/paper'
    var TYPE_STYLE_ID = 'dsh-hana-ui/type'
    var CUSTOM_STYLE_ID = 'dsh-hana-ui/custom'

    var SERIF_STACK = "'EB Garamond', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif"
    var SANS_STACK = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif"
    var CURATED_UI = ['PingFang SC', 'Microsoft YaHei', 'Segoe UI', 'Noto Sans SC', 'Source Han Sans SC', 'LXGW WenKai', 'HarmonyOS Sans SC', 'Inter', 'Georgia', 'Arial']
    var CURATED_CODE = ['JetBrains Mono', 'Cascadia Code', 'Consolas', 'Fira Code', 'SF Mono', 'Menlo', 'Courier New']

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

    var VALID_FIELDS = ['theme', 'uiFont', 'codeFont', 'readingFont', 'paperTexture', 'paperStrength', 'bodySizePx', 'lineHeight', 'secondaryPx', 'codeSizePx', 'terminalSizePx', 'customCss', 'leaves', 'leavesCount', 'chatWidth', 'blockGapPx']
    function num(v, def, min, max, dec) { var n = Number(v); if (!isFinite(n) || v === '' || v === null || v === undefined) return def; n = Math.min(max, Math.max(min, n)); return dec ? Number(n.toFixed(dec)) : Math.round(n) }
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
        bodySizePx: num(src.bodySizePx, 0, 0, 22),
        lineHeight: num(src.lineHeight, 0, 0, 2.2, 2),
        secondaryPx: num(src.secondaryPx, 0, 0, 20),
        codeSizePx: num(src.codeSizePx, 0, 0, 16),
        terminalSizePx: num(src.terminalSizePx, 0, 0, 20),
        customCss: typeof src.customCss === 'string' ? src.customCss : '',
        // 兼容旧字段（不再渲染/应用）
        leaves: !!src.leaves,
        leavesCount: num(src.leavesCount, 12, 1, 30),
        chatWidth: chatWidth,
        blockGapPx: num(src.blockGapPx, 0, 0, 40)
      }
    }
    function quoteFamily(f) {
      var s = String(f || '').trim()
      if (!s) return ''
      if (/^["']/.test(s) || s.indexOf(',') >= 0) return s
      return '"' + s.replace(/"/g, '') + '", sans-serif'
    }
    function resolveTextFamily(v) {
      if (v.uiFont === 'serif') return SERIF_STACK
      if (v.uiFont === 'sans') return SANS_STACK
      if (v.uiFont) return quoteFamily(v.uiFont)
      return ''
    }
    /** 颜色令牌（走 theme.overrideTokens）。 */
    function buildTokens(value) {
      var values = normalize(value)
      var pairs = {}
      function put(name, val) { if (val === undefined || val === null || val === '') return; pairs[name] = { light: val, dark: val } }
      var theme = findTheme(values.theme)
      if (theme) { var tk = paletteToTokens(theme.palette, theme.mode); for (var k in tk) { if (Object.prototype.hasOwnProperty.call(tk, k)) put(k, tk[k]) } }
      return pairs
    }
    /** 排版 CSS（覆盖 body 上的 DSH 真实变量；用 !important 压过 ThemePresenter 的 body 内联值）。 */
    function buildTypeCss(value) {
      var v = normalize(value)
      var d = []
      if (v.bodySizePx > 0) d.push('--dsh-content-font-size:' + v.bodySizePx + 'px !important')
      if (v.codeSizePx > 0) d.push('--dsh-code-font-size:' + v.codeSizePx + 'px !important')
      if (v.terminalSizePx > 0) d.push('--dsh-terminal-font-size:' + v.terminalSizePx + 'px !important')
      var fam = resolveTextFamily(v); if (fam) d.push('--dsh-font-family-text:' + fam + ' !important')
      var cf = quoteFamily(v.codeFont); if (cf) d.push('--dsh-font-family-code:' + cf + ' !important')
      if (v.lineHeight > 0) d.push('--dsh-content-font-delta:calc(var(--dsh-content-font-size, 14px) * ' + v.lineHeight + ' - 24px) !important')
      if (v.secondaryPx > 0) { d.push('--dsh-content-font-size-secondary:' + v.secondaryPx + 'px !important'); d.push('--dsh-content-font-delta-secondary:calc(' + v.secondaryPx + 'px - 13px) !important') }
      if (d.length === 0) return ''
      return 'html body{' + d.join(';') + '}'
    }
    function resolvedMode(value) { var theme = findTheme(normalize(value).theme); if (theme) return theme.mode; try { return document.body && document.body.hasAttribute('data-ds-dark-theme') ? 'dark' : 'light' } catch (e) { return 'light' } }

    var PAPER_CSS = "body[data-hana-ui-paper]::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:2147483000;opacity:var(--hana-ui-paper-opacity,.32);background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\");background-size:180px 180px}"
    function ensureStyle(id, css) {
      if (typeof document === 'undefined') return null
      var tag = document.querySelector('style[data-plugin-css="' + id + '"]')
      if (!tag) { tag = document.createElement('style'); tag.dataset.plugin = 'dsh-hana-ui'; tag.dataset.pluginCss = id; document.head.appendChild(tag) }
      if (css !== undefined && tag.textContent !== css) tag.textContent = css
      return tag
    }
    function applyPaper(value) {
      if (typeof document === 'undefined' || !document.body) return
      var v = normalize(value)
      ensureStyle(PAPER_STYLE_ID, PAPER_CSS)
      var on = v.paperTexture && resolvedMode(value) !== 'dark'
      try { document.body.style.setProperty('--hana-ui-paper-opacity', String(v.paperStrength / 100)) } catch (e) {}
      if (on) document.body.setAttribute('data-hana-ui-paper', '1'); else document.body.removeAttribute('data-hana-ui-paper')
    }
    function applyType(value) { if (typeof document === 'undefined') return; ensureStyle(TYPE_STYLE_ID, buildTypeCss(value) || '') }
    function applyCustomCss(value) { if (typeof document === 'undefined') return; ensureStyle(CUSTOM_STYLE_ID, normalize(value).customCss || '') }

    function mergeUnique(a, b) { var out = []; var seen = {}; (a || []).concat(b || []).forEach(function (x) { if (x && !seen[x]) { seen[x] = 1; out.push(x) } }); return out }
    function idbOpen() { return new Promise(function (res, rej) { if (typeof window === 'undefined' || !window.indexedDB) return rej(new Error('no idb')); var req = window.indexedDB.open('dsh-hana-ui-fonts', 1); req.onupgradeneeded = function () { try { req.result.createObjectStore('fonts') } catch (e) {} }; req.onsuccess = function () { res(req.result) }; req.onerror = function () { rej(req.error) } }) }
    function idbPut(key, buf) { return idbOpen().then(function (db) { return new Promise(function (res, rej) { var tx = db.transaction('fonts', 'readwrite'); tx.objectStore('fonts').put(buf, key); tx.oncomplete = function () { res(true) }; tx.onerror = function () { rej(tx.error) } }) }) }
    function idbAll() { return idbOpen().then(function (db) { return new Promise(function (res, rej) { var tx = db.transaction('fonts', 'readonly'); var store = tx.objectStore('fonts'); var out = {}; var cur = store.openCursor(); cur.onsuccess = function (e) { var c = e.target.result; if (c) { out[c.key] = c.value; c.continue() } else res(out) }; cur.onerror = function () { rej(cur.error) } }) }) }
    function addFontFace(family, buf) { return new Promise(function (res, rej) { try { var ff = new FontFace(family, buf); ff.load().then(function (loaded) { try { document.fonts.add(loaded) } catch (e) {} res(true) }).catch(rej) } catch (e) { rej(e) } }) }
    function saveFont(family, buf) { return idbPut(family, buf).catch(function () { return false }).then(function () { return addFontFace(family, buf) }) }
    function registerStoredFonts() { if (typeof window === 'undefined' || !window.indexedDB) return; idbAll().then(function (map) { Object.keys(map).forEach(function (fam) { try { addFontFace(fam, map[fam]) } catch (e) {} }) }).catch(function () {}) }

    function createStore(read) { var snapshot = read(); var listeners = new Set(); return { get: function () { return snapshot }, subscribe: function (fn) { listeners.add(fn); return function () { listeners.delete(fn) } }, refresh: function () { snapshot = read(); listeners.forEach(function (fn) { try { fn() } catch (e) {} }) } } }

    var ZH = {
      nav: '界面', title: 'hana界面', subtitle: 'Hana 外观为主，融合 Codex 行式设置。配色/字体/排版/纸质纹理，数字可直接填写，停止操作约 2.5 秒后统一应用并保存在本机。',
      gTheme: '主题配色', gFont: '字体', gType: '阅读排版', gLook: '外观质感', gAdv: '高级设置',
      follow: '跟随 DSH 默认', followShort: '跟随', modeLight: '浅色', modeDark: '深色',
      fontFollow: '跟随 DSH 默认', fontSerif: '衬线（EB Garamond / 思源宋体）', fontSans: '无衬线（Inter / 苹方）',
      fontBody: '正文字体', fontBodyHint: '消息与界面文字。可选系统字体、上传字体或预设。', fontCode: '代码字体', fontCodeHint: '代码块与等宽文本。',
      loadSystem: '系统字体', loading: '载入中…', upload: '上传字体', fontUnsupported: '当前环境不支持字体枚举，可用内置列表或上传。', uploadFail: '字体上传失败',
      bodySize: '正文字号', bodySizeHint: '消息正文大小，10–22px；留空跟随 DSH 当前设置。', lineHeight: '行高', lineHeightHint: '正文行高倍数，1.2–2.2；留空跟随 DSH 当前设置。',
      secondarySize: '次要文字字号', secondarySizeHint: '工具名、时间等小字，11–20px；留空跟随 DSH 当前设置。', codeSize: '代码字号', codeSizeHint: '代码块字号，10–16px；留空跟随 DSH 当前设置。',
      terminalSize: '终端字号', terminalSizeHint: '终端面板字号，10–20px；留空跟随 DSH 当前设置。',
      paper: '纸质纹理', paperHint: '浅色主题叠加纸张颗粒；深色主题自动禁用。', paperStrength: '纹理强度', paperStrengthHint: '0–100%。',
      pendingApply: '待应用…', advancedHint: '给进阶用户的兜底：直接用 CSS 微调任意细节，普通用户无需改动。',
      customCss: '自定义 CSS', customCssHint: '注入整页的 CSS，停止输入约 1.2 秒后应用。', reset: '恢复默认', px: 'px'
    }
    var EN = {
      nav: 'Interface', title: 'Hana Interface', subtitle: 'Hana-first appearance with Codex-style rows. Colors, fonts, typography, texture. Numbers are typeable; changes apply ~2.5s after you stop.',
      gTheme: 'Theme', gFont: 'Fonts', gType: 'Reading typography', gLook: 'Texture', gAdv: 'Advanced',
      follow: 'Follow DSH default', followShort: 'Follow', modeLight: 'Light', modeDark: 'Dark',
      fontFollow: 'Follow DSH default', fontSerif: 'Serif (EB Garamond / Source Han Serif)', fontSans: 'Sans (Inter / PingFang)',
      fontBody: 'Body font', fontBodyHint: 'Messages and UI text. Pick a system font, upload, or use a preset.', fontCode: 'Code font', fontCodeHint: 'Code blocks and monospace.',
      loadSystem: 'System fonts', loading: 'Loading…', upload: 'Upload', fontUnsupported: 'Font enumeration unavailable here; use built-in list or upload.', uploadFail: 'Font upload failed',
      bodySize: 'Body font size', bodySizeHint: 'Message text, 10–22px; blank follows the current DSH setting.', lineHeight: 'Line height', lineHeightHint: 'Body line-height multiplier, 1.2–2.2; blank follows the current DSH setting.',
      secondarySize: 'Secondary text size', secondarySizeHint: 'Tool names, timestamps, 11–20px; blank follows the current DSH setting.', codeSize: 'Code font size', codeSizeHint: 'Code blocks, 10–16px; blank follows the current DSH setting.',
      terminalSize: 'Terminal font size', terminalSizeHint: 'Terminal panel, 10–20px; blank follows the current DSH setting.',
      paper: 'Paper texture', paperHint: 'Paper grain on light themes; disabled on dark themes.', paperStrength: 'Strength', paperStrengthHint: '0–100%.',
      pendingApply: 'Applying…', advancedHint: 'For power users: fine-tune anything with CSS. Most users can ignore this.',
      customCss: 'Custom CSS', customCssHint: 'CSS injected into the page; applies ~1.2s after you stop typing.', reset: 'Reset', px: 'px'
    }

    var S = {
      page: { maxWidth: 760, margin: '0 auto', padding: '4px 0 56px', display: 'flex', flexDirection: 'column', gap: 22, color: 'var(--dsw-alias-label-primary)', fontSize: 14, lineHeight: 1.6, fontFamily: 'inherit' },
      h1: { margin: 0, fontSize: 20, fontWeight: 600 }, lead: { margin: '4px 0 0', color: 'var(--dsw-alias-label-tertiary)', fontSize: 13 },
      group: { display: 'flex', flexDirection: 'column', gap: 8 }, groupLabel: { fontSize: 13, fontWeight: 600, color: 'var(--dsw-alias-label-secondary)' },
      card: { border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2))', borderRadius: 'var(--dsw-radius-lg, 12px)', padding: '4px 16px', display: 'flex', flexDirection: 'column' },
      row: { display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'space-between', minHeight: 60, padding: '10px 0', borderTop: '1px solid var(--dsw-alias-border-l1)' },
      rowControl: { display: 'flex', justifyContent: 'flex-end', alignItems: 'center', flex: '0 0 auto', marginLeft: 'auto' },
      rowFirst: { borderTop: 'none' },
      rowText: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }, rowTitle: { fontSize: 13, fontWeight: 500, color: 'var(--dsw-alias-label-primary)' }, rowHint: { fontSize: 12, color: 'var(--dsw-alias-label-tertiary)', lineHeight: 1.5 },
      grid: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10, padding: '10px 0' },
      themeCard: { display: 'flex', flexDirection: 'column', gap: 8, background: 'var(--dsw-alias-bg-layer-1)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: 8, cursor: 'pointer', textAlign: 'left' },
      themeCardOn: { borderColor: 'var(--dsw-alias-state-business-primary)', boxShadow: '0 0 0 1px var(--dsw-alias-state-business-primary)' },
      swatch: { display: 'flex', height: 22, borderRadius: 5, overflow: 'hidden', border: '1px solid var(--dsw-alias-border-l1)' },
      themeName: { fontSize: 12, color: 'var(--dsw-alias-label-primary)', fontWeight: 500 }, themeMode: { fontSize: 11, color: 'var(--dsw-alias-label-tertiary)' },
      select: { width: 210, boxSizing: 'border-box', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '6px 10px', fontSize: 13, fontFamily: 'inherit', cursor: 'pointer' },
      numWrap: { display: 'flex', alignItems: 'center', justifyContent: 'flex-end' },
      numBox: { display: 'flex', alignItems: 'center', gap: 6, height: 32, width: 104, boxSizing: 'border-box', padding: '0 10px', borderRadius: 'var(--dsw-radius-md, 10px)', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-1)' },
      numBoxPending: { borderColor: 'var(--dsw-alias-state-business-primary)' },
      numInput: { flex: '1 1 auto', width: '100%', minWidth: 0, border: 'none', outline: 'none', background: 'transparent', color: 'var(--dsw-alias-label-primary)', fontSize: 13, textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontFamily: 'inherit' },
      numUnit: { flex: '0 0 auto', width: 18, textAlign: 'right', fontSize: 12, color: 'var(--dsw-alias-label-tertiary)' },
      btns: { display: 'flex', gap: 6, width: 210 }, btn: { flex: '1 1 0', textAlign: 'center', boxSizing: 'border-box', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '6px 10px', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' },
      fileLabel: { flex: '1 1 0', textAlign: 'center', boxSizing: 'border-box', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '6px 10px', fontSize: 12, cursor: 'pointer' },
      fontRow: { display: 'flex', alignItems: 'flex-start', gap: 16, justifyContent: 'space-between', minHeight: 60, padding: '10px 0', borderTop: '1px solid var(--dsw-alias-border-l1)' }, fontRowText: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0, paddingTop: 4 }, fontRowControl: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 },
      softHint: { fontSize: 11, color: 'var(--dsw-alias-label-tertiary)', maxWidth: 260, textAlign: 'right' }, errText: { fontSize: 11, color: 'var(--dsw-alias-state-error-primary)', maxWidth: 260, textAlign: 'right' },
      toggle: { width: 36, height: 20, borderRadius: 999, border: 'none', cursor: 'pointer', position: 'relative', background: 'var(--dsw-alias-border-l3)', transition: 'background .15s', flex: '0 0 auto' }, toggleOn: { background: 'var(--dsw-alias-state-business-primary)' },
      knob: { position: 'absolute', top: 2, width: 16, height: 16, borderRadius: 999, background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,.3)', transition: 'left .15s', left: 2 }, knobOn: { left: 18 },
      seg: { display: 'inline-flex', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', overflow: 'hidden' }, segBtn: { padding: '5px 11px', fontSize: 12, background: 'transparent', color: 'var(--dsw-alias-label-secondary)', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }, segBtnOn: { background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)' },
      advToggle: { alignSelf: 'flex-start', background: 'transparent', border: 'none', color: 'var(--dsw-alias-label-secondary)', fontSize: 13, cursor: 'pointer', padding: '2px 0' },
      textarea: { width: '100%', boxSizing: 'border-box', minHeight: 110, resize: 'vertical', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-sm, 8px)', padding: 10, fontSize: 12, lineHeight: 1.55, fontFamily: '"SF Mono", Consolas, monospace' },
      footer: { display: 'flex', justifyContent: 'flex-end' }, dangerBtn: { background: 'transparent', color: 'var(--dsw-alias-state-error-primary)', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-md, 10px)', padding: '5px 12px', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }
    }

    function Card(props) { return h('section', { style: S.card }, props.children) }
    function Group(props) { return h('div', { style: S.group }, props.label ? h('div', { style: S.groupLabel }, props.label) : null, h(Card, null, props.children)) }
    function Row(props) { return h('div', { style: Object.assign({}, S.row, props.first ? S.rowFirst : null) }, h('div', { style: S.rowText }, h('div', { style: S.rowTitle }, props.title), props.hint ? h('div', { style: S.rowHint }, props.hint) : null), h('div', { style: S.rowControl }, props.children)) }
    function Toggle(props) { return h('button', { type: 'button', role: 'switch', 'aria-checked': props.on ? 'true' : 'false', style: Object.assign({}, S.toggle, props.on ? S.toggleOn : null), onClick: function () { props.onChange(!props.on) } }, h('span', { style: Object.assign({}, S.knob, props.on ? S.knobOn : null) })) }

    // 数字控件：可直接填写；停止输入/操作 2.5s 后统一提交（避免逐字/拖动重排造成卡顿）。
    function NumberRow(props) {
      var t = props.t
      function display(v) { return (props.zeroIsFollow && (v === 0 || v === '' || v === null || v === undefined)) ? '' : String(v) }
      var pair = useState(display(props.value)); var local = pair[0], setLocal = pair[1]
      var ps = useState(false); var pending = ps[0], setPending = ps[1]
      var timer = useRef(null)
      var ref = useRef(local); ref.current = local
      useEffect(function () { setLocal(display(props.value)); ref.current = display(props.value) }, [props.value])
      function clamp(n) { if (!isFinite(n)) n = 0; if (n < props.min) n = props.min; if (n > props.max) n = props.max; if (props.step && props.step < 1) n = Number(n.toFixed(2)); return n }
      function fire() { if (timer.current) { clearTimeout(timer.current); timer.current = null } setPending(false); var n = ref.current === '' ? 0 : Number(ref.current); props.onCommit(clamp(n)) }
      function schedule() { setPending(true); if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(function () { timer.current = null; setPending(false); var n = ref.current === '' ? 0 : Number(ref.current); props.onCommit(clamp(n)) }, 2500) }
      function onChange(e) { var raw = e.target.value; setLocal(raw); ref.current = raw; schedule() }
      function onBlur() { if (pending) fire() }
      function onKeyDown(e) { if (e.key === 'Enter') { e.currentTarget.blur() } }
      return h(Row, { title: props.title, hint: props.hint, first: props.first },
        h('div', { style: S.numWrap, title: pending ? t('pendingApply') : undefined },
          h('div', { style: Object.assign({}, S.numBox, pending ? S.numBoxPending : null) },
            h('input', { type: 'number', inputMode: 'decimal', style: S.numInput, value: local, min: props.min, max: props.max, step: props.step || 1, placeholder: props.zeroIsFollow ? t('followShort') : '', onChange: onChange, onBlur: onBlur, onKeyDown: onKeyDown }),
            h('span', { style: S.numUnit }, props.unit || ''))))
    }

    function DebouncedTextarea(props) {
      var pair = useState(props.value || ''); var local = pair[0], setLocal = pair[1]
      var timer = useRef(null); var ref = useRef(local); ref.current = local
      useEffect(function () { setLocal(props.value || ''); ref.current = props.value || '' }, [props.value])
      function onChange(e) { var v = e.target.value; setLocal(v); ref.current = v; if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(function () { timer.current = null; props.onCommit(ref.current) }, 1200) }
      function onBlur() { if (timer.current) { clearTimeout(timer.current); timer.current = null } props.onCommit(ref.current) }
      return h('textarea', { style: S.textarea, value: local, spellCheck: false, onChange: onChange, onBlur: onBlur })
    }

    function FontRow(props) {
      var t = props.t
      var pair = useState({ status: 'idle', families: [] }); var fonts = pair[0], setFonts = pair[1]
      var ep = useState(''); var err = ep[0], setErr = ep[1]
      function load() {
        if (typeof window === 'undefined' || typeof window.queryLocalFonts !== 'function') { setFonts({ status: 'unavailable', families: [] }); return }
        setFonts({ status: 'loading', families: fonts.families })
        try { window.queryLocalFonts().then(function (list) { var seen = {}; (list || []).forEach(function (f) { if (f && f.family) seen[f.family] = 1 }); setFonts({ status: 'ready', families: Object.keys(seen).sort() }) }).catch(function () { setFonts({ status: 'unavailable', families: [] }) }) } catch (e) { setFonts({ status: 'unavailable', families: [] }) }
      }
      var curated = props.mode === 'code' ? CURATED_CODE : CURATED_UI
      var list = mergeUnique(fonts.families, curated)
      var value = props.value || ''
      if (value && value !== 'serif' && value !== 'sans' && list.indexOf(value) < 0) list = [value].concat(list)
      function onUpload(e) {
        var file = e.target.files && e.target.files[0]; if (!file) return
        setErr('')
        var family = String(file.name || 'Custom').replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Custom'
        var reader = new FileReader()
        reader.onload = function () { saveFont(family, reader.result).then(function () { if (fonts.families.indexOf(family) < 0) setFonts({ status: fonts.status, families: fonts.families.concat([family]) }); props.onChange(family) }).catch(function () { setErr(t('uploadFail')) }) }
        reader.onerror = function () { setErr(t('uploadFail')) }
        reader.readAsArrayBuffer(file); e.target.value = ''
      }
      var options = [h('option', { key: '__f', value: '' }, t('fontFollow'))]
      if (props.mode === 'ui') { options.push(h('option', { key: '__s', value: 'serif' }, t('fontSerif'))); options.push(h('option', { key: '__n', value: 'sans' }, t('fontSans'))) }
      list.forEach(function (f) { options.push(h('option', { key: f, value: f }, f)) })
      return h('div', { style: S.fontRow },
        h('div', { style: S.fontRowText }, h('div', { style: S.rowTitle }, props.label), h('div', { style: S.rowHint }, props.hint)),
        h('div', { style: S.fontRowControl },
          h('select', { style: S.select, value: value, onChange: function (e) { props.onChange(e.target.value) } }, options),
          h('div', { style: S.btns },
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
      function w(field) { return function (v) { actions.write(field, v) } }

      return h('div', { style: S.page },
        h('header', null, h('h1', { style: S.h1 }, t('title')), h('p', { style: S.lead }, t('subtitle'))),

        h(Group, { label: t('gTheme') },
          h('div', { style: S.grid }, themeOptions.map(function (opt) {
            var on = values.theme === opt.id
            return h('button', { key: opt.id, type: 'button', style: Object.assign({}, S.themeCard, on ? S.themeCardOn : null), onClick: function () { actions.setTheme(opt.id) } },
              opt.palette ? h('span', { style: S.swatch }, h('span', { style: { flex: 3, background: opt.palette.bg } }), h('span', { style: { flex: 2, background: opt.palette.bgCard } }), h('span', { style: { flex: 2, background: opt.palette.accent } })) : h('span', { style: Object.assign({}, S.swatch, { background: 'var(--dsw-alias-bg-base)' }) }),
              h('span', { style: S.themeName }, opt.name), opt.mode ? h('span', { style: S.themeMode }, opt.mode) : null)
          }))),

        h(Group, { label: t('gFont') },
          h(FontRow, { t: t, mode: 'ui', label: t('fontBody'), hint: t('fontBodyHint'), value: values.uiFont, onChange: w('uiFont') }),
          h(FontRow, { t: t, mode: 'code', label: t('fontCode'), hint: t('fontCodeHint'), value: values.codeFont, onChange: w('codeFont') })),

        h(Group, { label: t('gType') },
          h(NumberRow, { t: t, first: true, title: t('bodySize'), hint: t('bodySizeHint'), min: 10, max: 22, step: 1, unit: t('px'), zeroIsFollow: true, value: values.bodySizePx, onCommit: w('bodySizePx') }),
          h(NumberRow, { t: t, title: t('lineHeight'), hint: t('lineHeightHint'), min: 1.2, max: 2.2, step: 0.05, zeroIsFollow: true, value: values.lineHeight, onCommit: w('lineHeight') }),
          h(NumberRow, { t: t, title: t('secondarySize'), hint: t('secondarySizeHint'), min: 11, max: 20, step: 1, unit: t('px'), zeroIsFollow: true, value: values.secondaryPx, onCommit: w('secondaryPx') }),
          h(NumberRow, { t: t, title: t('codeSize'), hint: t('codeSizeHint'), min: 10, max: 16, step: 1, unit: t('px'), zeroIsFollow: true, value: values.codeSizePx, onCommit: w('codeSizePx') }),
          h(NumberRow, { t: t, title: t('terminalSize'), hint: t('terminalSizeHint'), min: 10, max: 20, step: 1, unit: t('px'), zeroIsFollow: true, value: values.terminalSizePx, onCommit: w('terminalSizePx') })),

        h(Group, { label: t('gLook') },
          h(Row, { title: t('paper'), hint: t('paperHint'), first: true }, h(Toggle, { on: values.paperTexture, onChange: w('paperTexture') })),
          values.paperTexture ? h(NumberRow, { t: t, title: t('paperStrength'), hint: t('paperStrengthHint'), min: 0, max: 100, step: 5, unit: '%', value: values.paperStrength, onCommit: w('paperStrength') }) : null),

        h('div', null,
          h('button', { type: 'button', style: S.advToggle, onClick: function () { setAdv(!advOpen) } }, (advOpen ? '\u25be ' : '\u25b8 ') + t('gAdv')),
          advOpen ? h('div', { style: { marginTop: 8 } },
            h('p', { style: S.lead }, t('advancedHint')),
            h(Group, null,
              h('div', { style: { padding: '13px 0', display: 'flex', flexDirection: 'column', gap: 6 } },
                h('div', { style: S.rowTitle }, t('customCss')),
                h('div', { style: S.rowHint }, t('customCssHint')),
                h(DebouncedTextarea, { value: values.customCss, onCommit: w('customCss') }))))
          : null),

        h('div', { style: S.footer }, h('button', { type: 'button', style: S.dangerBtn, onClick: function () { actions.resetAll() } }, t('reset'))))
    }

    function apply(ctx) {
      var scope = ctx.configForms.get(ENTRY_ID)
      var t = ctx.locale && typeof ctx.locale.bind === 'function' ? ctx.locale.bind(LOCALE_NS) : function (k) { return k }
      ctx.effect(function () { return ctx.locale.register(LOCALE_NS, { zh: ZH, en: EN }) }, 'dsh-hana-ui: dictionaries')
      function readSnapshot() { var snap = scope.getSnapshot(); return { values: normalize(snap && snap.value), status: snap && snap.status } }
      var store = createStore(readSnapshot)
      function sync() {
        var snap = scope.getSnapshot(); var values = normalize(snap && snap.value)
        try { ctx.theme.overrideTokens(OVERRIDE_SOURCE, buildTokens(values)) } catch (e) { console.warn('[dsh-hana-ui] tokens', e) }
        try { applyType(values) } catch (e) { console.warn('[dsh-hana-ui] type', e) }
        try { applyPaper(values) } catch (e) { console.warn('[dsh-hana-ui] paper', e) }
        try { applyCustomCss(values) } catch (e) { console.warn('[dsh-hana-ui] css', e) }
        store.refresh()
      }
      ctx.effect(function () { sync(); return scope.subscribe(sync) }, 'dsh-hana-ui: tokens')
      ctx.effect(function () { return ctx.on('theme/change', function () { sync() }) }, 'dsh-hana-ui: theme change')
      ctx.effect(function () { registerStoredFonts() }, 'dsh-hana-ui: stored fonts')
      ctx.effect(function () { return function () { try { [PAPER_STYLE_ID, TYPE_STYLE_ID, CUSTOM_STYLE_ID].forEach(function (id) { var s = document.querySelector('style[data-plugin-css="' + id + '"]'); if (s && s.remove) s.remove() }); if (document.body) document.body.removeAttribute('data-hana-ui-paper') } catch (e) {} } }, 'dsh-hana-ui: cleanup')
      var actions = {
        write: async function (field, value) { if (value === '' || value === null || value === undefined) { if (typeof scope.unset === 'function') return await scope.unset(field); return await scope.set(field, '') } return await scope.set(field, value) },
        setTheme: function (id) { return actions.write('theme', id) },
        resetAll: async function () { if (typeof scope.mutate === 'function') return await scope.mutate(VALID_FIELDS.map(function (f) { return { op: 'unset', path: [f] } })); for (var i = 0; i < VALID_FIELDS.length; i += 1) { if (typeof scope.unset === 'function') await scope.unset(VALID_FIELDS[i]); else await scope.set(VALID_FIELDS[i], '') } }
      }
      ctx.effect(function () { return ctx.configForms.whileServed([ENTRY_ID], function () { return ctx.slots.inject('settings.section', function () { return ctx.slots.register({ name: 'settings.section', id: 'hana-ui', order: 13, label: function () { return t('nav') }, locale: LOCALE_NS, inject: function () { return { store: store, actions: actions, t: t } } }, Page) }) }) }, 'dsh-hana-ui: settings page')
    }

    exports.apply = apply
    exports.inject = ['slots', 'locale', 'theme', 'configForms']
    exports.__internals = { THEMES: THEMES, ENTRY_ID: ENTRY_ID, buildTokens: buildTokens, buildTypeCss: buildTypeCss, normalize: normalize, paletteToTokens: paletteToTokens, shade: shade, resolvedMode: resolvedMode, resolveTextFamily: resolveTextFamily, quoteFamily: quoteFamily, ZH: ZH, EN: EN, mergeUnique: mergeUnique }
    return module.exports
  }
})
