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
    useState: function () { return [null, function () {}] },
    useSyncExternalStore: function () { return null }
  }
  const win = { __ModuleLoader__: { load: function (cfg) { captured = cfg } } }
  const body = { style: {}, _attrs: {}, hasAttribute: function (k) { return !!this._attrs[k] }, setAttribute: function (k, v) { this._attrs[k] = v }, removeAttribute: function (k) { delete this._attrs[k] }, appendChild: function () {} }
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
  assert.equal(d.leaves, false)
  assert.equal(d.leavesCount, 12)
  assert.equal(d.chatWidth, 'follow')
  assert.equal(d.bodySizePx, 0)
  assert.equal(d.lineHeight, 0)
  assert.equal(d.secondaryPx, 0)
  assert.equal(d.blockGapPx, 0)
  assert.equal(d.customCss, '')
})

test('normalize clamps', function () {
  const b = I.normalize({ theme: 'nope', chatWidth: '999', bodySizePx: 99, paperStrength: 200, leavesCount: 0, lineHeight: 9 })
  assert.equal(b.theme, 'follow')
  assert.equal(b.chatWidth, 'follow')
  assert.equal(b.bodySizePx, 28)
  assert.equal(b.paperStrength, 100)
  assert.equal(b.leavesCount, 1)
  assert.equal(b.lineHeight, 2.4)
  assert.equal(I.normalize({ secondaryPx: 99 }).secondaryPx, 20)
  assert.equal(I.normalize({ blockGapPx: 99 }).blockGapPx, 40)
})

test('buildTokens: concrete theme maps tokens', function () {
  const tokens = I.buildTokens({ theme: 'warm-paper' })
  assert.deepEqual(tokens['--dsw-alias-bg-base'], { light: '#F8F4ED', dark: '#F8F4ED' })
  assert.equal(tokens['--dsw-alias-state-business-primary'].light, '#537D96')
})

test('buildTokens: follow yields no color tokens', function () {
  const tokens = I.buildTokens({ theme: 'follow' })
  assert.equal(tokens['--dsw-alias-bg-base'], undefined)
})

test('buildTokens: dark theme', function () {
  const tokens = I.buildTokens({ theme: 'midnight' })
  assert.equal(tokens['--dsw-alias-label-primary'].light, '#E1EAF0')
})

test('buildTokens: fonts', function () {
  assert.ok(I.buildTokens({ uiFont: 'serif' })['--dsw-font-family'].light.indexOf('EB Garamond') >= 0)
  assert.ok(I.buildTokens({ uiFont: 'sans' })['--dsw-font-family'].light.indexOf('Inter') >= 0)
  assert.equal(I.buildTokens({ uiFont: 'LXGW WenKai' })['--dsw-font-family'].light, 'LXGW WenKai')
  assert.equal(I.buildTokens({ uiFont: '' })['--dsw-font-family'], undefined)
  assert.equal(I.buildTokens({ codeFont: 'JetBrains Mono' })['--ds-font-family-code'].light, 'JetBrains Mono')
})

test('buildTokens: chat width / body size / line height', function () {
  assert.equal(I.buildTokens({ chatWidth: '720' })['--dsh-chat-content-width'].light, '720px')
  assert.equal(I.buildTokens({ chatWidth: 'unlimited' })['--dsh-chat-content-width'].light, 'none')
  assert.equal(I.buildTokens({ bodySizePx: 18 })['--dsh-content-font-size'].light, '18px')
  // lineHeight 2 at default 14px -> 28 - 24 = 4px delta
  assert.equal(I.buildTokens({ lineHeight: 2 })['--dsh-content-font-delta'].light, '4px')
  assert.equal(I.buildTokens({ secondaryPx: 13 })['--dsh-content-font-size-secondary'].light, '13px')
  assert.equal(I.buildTokens({ blockGapPx: 20 })['--dsh-assistant-block-gap'].light, '20px')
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
  for (const key of ['title', 'gTheme', 'gFont', 'gType', 'gLook', 'gAdv', 'fontBody', 'fontCode', 'paper', 'leaves', 'chatWidth', 'bodySize', 'lineHeight', 'secondarySize', 'blockGap', 'customCss', 'reset']) { assert.ok(I.ZH[key], 'zh ' + key); assert.ok(I.EN[key], 'en ' + key) }
})

test('mergeUnique dedupes', function () {
  assert.deepEqual(I.mergeUnique(['a', 'b'], ['b', 'c']), ['a', 'b', 'c'])
})

test('client has flat exports, no export default', function () {
  const code = readFileSync(join(repoRoot, 'client.js'), 'utf8')
  assert.equal(/export\s+default/.test(code), false)
  assert.ok(code.indexOf('exports.apply = apply') >= 0)
  assert.ok(code.indexOf('exports.inject =') >= 0)
})

test('apply registers settings.section and applies theme tokens', function () {
  const regs = []
  const overrides = []
  const scope = {
    getSnapshot: function () { return { value: { theme: 'warm-paper' }, status: 'served' } },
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
})

test('host half declares name, Config and new fields', function () {
  const code = readFileSync(join(repoRoot, 'index.js'), 'utf8')
  assert.ok(/export const name = 'dsh-hana-ui'/.test(code))
  assert.ok(/export const Config = Schema.object/.test(code))
  for (const f of ['uiFont', 'codeFont', 'paperStrength', 'leaves', 'leavesCount', 'bodySizePx', 'lineHeight', 'secondaryPx', 'blockGapPx', 'customCss']) assert.ok(code.indexOf(f) >= 0, f)
  assert.ok(code.indexOf('webserver/index-inject') >= 0)
})
