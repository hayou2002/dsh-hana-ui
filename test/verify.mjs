import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(here, '..')

function loadClient() {
  const code = readFileSync(join(repoRoot, 'client.js'), 'utf8')
  let captured = null
  const React = {
    createElement: function () { return {} },
    useEffect: function () {},
    useRef: function () { return { current: null } },
    useState: function (init) { return [typeof init === 'function' ? init() : init, function () {}] },
    useSyncExternalStore: function (_sub, get) { return get() }
  }
  const win = { __ModuleLoader__: { load: function (cfg) { captured = cfg } } }
  const body = { style: { setProperty: function () {}, removeProperty: function () {} }, _attrs: {}, hasAttribute: function (k) { return !!this._attrs[k] }, setAttribute: function (k, v) { this._attrs[k] = v }, removeAttribute: function (k) { delete this._attrs[k] }, appendChild: function () {} }
  const fakeDoc = {
    documentElement: { lang: 'zh-CN' }, body: body,
    querySelector: function () { return null }, getElementById: function () { return null },
    createElement: function () { return { dataset: {}, style: {}, setAttribute: function () {}, appendChild: function () {} } },
    head: { appendChild: function () {} }
  }
  const runner = new Function('window', 'document', code)
  runner(win, fakeDoc)
  assert.ok(captured, 'client must call __ModuleLoader__.load')
  const module = captured.factory(function (name) { return name === 'react' ? React : undefined })
  return { captured, module }
}

const { captured, module } = loadClient()
const I = module.__internals

test('module shape', function () {
  assert.equal(captured.id, 'dsh-hana-ui')
  assert.equal(typeof module.apply, 'function')
  for (const dep of ['slots', 'locale', 'theme', 'configForms']) assert.ok(module.inject.includes(dep))
  assert.equal(typeof module.__internals, 'object')
})

test('11 Hana themes with palettes and modes', function () {
  assert.equal(I.THEMES.length, 11)
  for (const th of I.THEMES) { assert.ok(th.palette && th.palette.bg && th.palette.accent, th.id); assert.ok(th.mode === 'light' || th.mode === 'dark') }
})

test('normalize defaults', function () {
  const d = I.normalize(undefined)
  assert.equal(d.theme, 'follow')
  assert.equal(d.uiFont, '')
  assert.equal(d.codeFont, '')
  assert.equal(d.paperTexture, false)
  assert.equal(d.paperStrength, 32)
  assert.equal(d.bodySizePx, 0)
  assert.equal(d.lineHeight, 0)
  assert.equal(d.secondaryPx, 0)
  assert.equal(d.codeSizePx, 0)
  assert.equal(d.terminalSizePx, 0)
  assert.equal(d.customCss, '')
})

test('normalize clamps', function () {
  const b = I.normalize({ theme: 'nope', bodySizePx: 99, paperStrength: 200, lineHeight: 9, secondaryPx: 99, codeSizePx: 99, terminalSizePx: 99 })
  assert.equal(b.theme, 'follow')
  assert.equal(b.bodySizePx, 22)
  assert.equal(b.paperStrength, 100)
  assert.equal(b.lineHeight, 2.2)
  assert.equal(b.secondaryPx, 20)
  assert.equal(b.codeSizePx, 16)
  assert.equal(b.terminalSizePx, 20)
})

test('buildTokens: concrete theme maps alias tokens', function () {
  const tokens = I.buildTokens({ theme: 'warm-paper' })
  assert.deepEqual(tokens['--dsw-alias-bg-base'], { light: '#F8F4ED', dark: '#F8F4ED' })
  assert.equal(tokens['--dsw-alias-state-business-primary'].light, '#537D96')
})

test('buildTokens: follow yields no color tokens', function () {
  assert.equal(I.buildTokens({ theme: 'follow' })['--dsw-alias-bg-base'], undefined)
})

test('buildTokens: dark theme', function () {
  assert.equal(I.buildTokens({ theme: 'midnight' })['--dsw-alias-label-primary'].light, '#E1EAF0')
})

test('buildTokens: no typography vars leak into tokens', function () {
  const tokens = I.buildTokens({ theme: 'warm-paper', bodySizePx: 18, lineHeight: 1.5, uiFont: 'serif', codeFont: 'JetBrains Mono', secondaryPx: 13 })
  assert.equal(tokens['--dsh-content-font-size'], undefined)
  assert.equal(tokens['--dsh-content-font-delta'], undefined)
  assert.equal(tokens['--dsw-font-family'], undefined)
  assert.equal(tokens['--ds-font-family-code'], undefined)
})

test('buildTypeCss: sizes and lines', function () {
  const css = I.buildTypeCss({ bodySizePx: 18, codeSizePx: 13, terminalSizePx: 15 })
  assert.ok(css.indexOf('--dsh-content-font-size:18px !important') >= 0)
  assert.ok(css.indexOf('--dsh-code-font-size:13px !important') >= 0)
  assert.ok(css.indexOf('--dsh-terminal-font-size:15px !important') >= 0)
  assert.ok(/^html body\{/.test(css))
})

test('buildTypeCss: line height uses calc on the real var', function () {
  const css = I.buildTypeCss({ lineHeight: 1.5 })
  assert.ok(css.indexOf('--dsh-content-font-delta:calc(var(--dsh-content-font-size, 14px) * 1.5 - 24px) !important') >= 0)
})

test('buildTypeCss: secondary size', function () {
  const css = I.buildTypeCss({ secondaryPx: 13 })
  assert.ok(css.indexOf('--dsh-content-font-size-secondary:13px !important') >= 0)
  assert.ok(css.indexOf('--dsh-content-font-delta-secondary:calc(13px - 13px) !important') >= 0)
})

test('buildTypeCss: font families', function () {
  assert.ok(I.buildTypeCss({ uiFont: 'serif' }).indexOf('--dsh-font-family-text:') >= 0)
  assert.ok(I.buildTypeCss({ uiFont: 'serif' }).indexOf('EB Garamond') >= 0)
  assert.ok(I.buildTypeCss({ uiFont: 'sans' }).indexOf('Inter') >= 0)
  assert.ok(I.buildTypeCss({ uiFont: 'LXGW WenKai' }).indexOf('"LXGW WenKai", sans-serif') >= 0)
  assert.ok(I.buildTypeCss({ codeFont: 'JetBrains Mono' }).indexOf('--dsh-font-family-code:"JetBrains Mono", sans-serif') >= 0)
})

test('buildTypeCss: empty when all follow', function () {
  assert.equal(I.buildTypeCss({}), '')
  assert.equal(I.buildTypeCss({ theme: 'warm-paper' }), '')
})

test('shade and resolvedMode', function () {
  assert.equal(I.shade('#000000', 10), '#0a0a0a')
  assert.equal(I.shade('rgba(0,0,0,.1)', 10), 'rgba(0,0,0,.1)')
  assert.equal(I.resolvedMode({ theme: 'midnight' }), 'dark')
  assert.equal(I.resolvedMode({ theme: 'warm-paper' }), 'light')
})

test('locale dictionaries', function () {
  assert.equal(I.ZH.nav, '界面')
  assert.equal(I.EN.nav, 'Interface')
  for (const key of ['title', 'gTheme', 'gFont', 'gType', 'gLook', 'gAdv', 'fontBody', 'fontCode', 'paper', 'paperStrength', 'bodySize', 'lineHeight', 'secondarySize', 'codeSize', 'terminalSize', 'customCss', 'reset', 'pendingApply']) { assert.ok(I.ZH[key], 'zh ' + key); assert.ok(I.EN[key], 'en ' + key) }
  // removed leaves keys
  assert.equal(I.ZH.leaves, undefined)
})

test('mergeUnique dedupes', function () {
  assert.deepEqual(I.mergeUnique(['a', 'b'], ['b', 'c']), ['a', 'b', 'c'])
})

test('client has flat exports, no export default, no leaves', function () {
  const code = readFileSync(join(repoRoot, 'client.js'), 'utf8')
  assert.equal(/export\s+default/.test(code), false)
  assert.ok(code.indexOf('exports.apply = apply') >= 0)
  assert.ok(code.indexOf('exports.inject =') >= 0)
  assert.equal(/applyLeaves/.test(code), false)
})

test('apply registers settings.section and applies theme tokens', function () {
  const regs = []
  const overrides = []
  const scope = {
    getSnapshot: function () { return { value: { theme: 'warm-paper', bodySizePx: 18, lineHeight: 1.5 }, status: 'served' } },
    subscribe: function () { return function () {} },
    set: async function () { return true }, unset: async function () { return true }, mutate: async function () { return true }
  }
  const ctx = {
    effect: function (fn) { const d = fn(); return typeof d === 'function' ? d : function () {} },
    on: function () { return function () {} },
    configForms: { get: function () { return scope }, whileServed: function (ns, fn) { return fn() } },
    theme: { overrideTokens: function (src, tokens) { overrides.push({ src: src, tokens: tokens }) } },
    slots: { inject: function (name, fn) { return fn() }, register: function (def) { regs.push(def); return function () {} } },
    locale: { register: function () { return function () {} }, bind: function () { return function (k) { return k } } }
  }
  module.apply(ctx)
  assert.ok(regs.some(function (r) { return r.name === 'settings.section' && r.id === 'hana-ui' }))
  const last = overrides[overrides.length - 1].tokens
  assert.equal(last['--dsw-alias-bg-base'].light, '#F8F4ED')
  assert.equal(last['--dsh-content-font-size'], undefined)
})

test('host half declares name, Config and new fields', function () {
  const code = readFileSync(join(repoRoot, 'index.js'), 'utf8')
  assert.ok(/export const name = 'dsh-hana-ui'/.test(code))
  assert.ok(/export const Config = Schema.object/.test(code))
  for (const f of ['uiFont', 'codeFont', 'paperStrength', 'bodySizePx', 'lineHeight', 'secondaryPx', 'codeSizePx', 'terminalSizePx', 'customCss']) assert.ok(code.indexOf(f) >= 0, f)
  assert.ok(code.indexOf('webserver/index-inject') >= 0)
  assert.ok(code.indexOf('--dsh-font-family-text') >= 0)
})
