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
  // 在隔离作用域里执行，令 window 指向 win
  const runner = new Function('window', 'document', code)
  const body = { _attrs: {}, hasAttribute: function (k) { return !!this._attrs[k] }, setAttribute: function (k, v) { this._attrs[k] = v }, removeAttribute: function (k) { delete this._attrs[k] }, appendChild: function () {} }
  const fakeDoc = { documentElement: { lang: 'zh-CN' }, body: body, querySelector: function () { return null }, getElementById: function () { return null }, createElement: function () { return { dataset: {}, style: {}, setAttribute: function () {}, appendChild: function () {} } }, head: { appendChild: function () {} } }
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
  assert.ok(Array.isArray(module.inject))
  for (const dep of ['slots', 'locale', 'theme', 'configForms']) assert.ok(module.inject.includes(dep))
  assert.equal(typeof module.__internals, 'object')
})

test('11 Hana themes present with palettes and modes', function () {
  assert.equal(I.THEMES.length, 11)
  const ids = I.THEMES.map(function (t) { return t.id })
  for (const id of ['warm-paper', 'midnight', 'coral', 'grass-aroma', 'deep-think']) assert.ok(ids.includes(id), id)
  for (const th of I.THEMES) {
    assert.ok(th.palette && th.palette.bg && th.palette.accent, th.id + ' palette')
    assert.ok(th.mode === 'light' || th.mode === 'dark')
  }
})

test('normalize defaults and clamps', function () {
  const d = I.normalize(undefined)
  assert.equal(d.theme, 'follow')
  assert.equal(d.readingFont, 'follow')
  assert.equal(d.paperTexture, false)
  assert.equal(d.chatWidth, 'follow')
  assert.equal(d.bodyFontSize, 0)
  const bad = I.normalize({ theme: 'nope', readingFont: 'x', chatWidth: '999', bodyFontSize: 9 })
  assert.equal(bad.theme, 'follow')
  assert.equal(bad.readingFont, 'follow')
  assert.equal(bad.chatWidth, 'follow')
  assert.equal(bad.bodyFontSize, 2)
})

test('buildTokens: concrete theme maps DSH tokens', function () {
  const tokens = I.buildTokens({ theme: 'warm-paper' })
  assert.deepEqual(tokens['--dsw-alias-bg-base'], { light: '#F8F4ED', dark: '#F8F4ED' })
  assert.equal(tokens['--dsw-alias-state-business-primary'].light, '#537D96')
  assert.equal(tokens['--dsw-alias-label-primary'].light, '#3B3D3F')
})

test('buildTokens: follow theme yields no color tokens', function () {
  const tokens = I.buildTokens({ theme: 'follow' })
  assert.equal(tokens['--dsw-alias-bg-base'], undefined)
  assert.equal(tokens['--dsw-alias-state-business-primary'], undefined)
})

test('buildTokens: dark theme uses dark palette', function () {
  const tokens = I.buildTokens({ theme: 'midnight' })
  assert.equal(tokens['--dsw-alias-label-primary'].light, '#E1EAF0')
  assert.equal(tokens['--dsw-alias-bg-base'].light, '#3B4A54')
})

test('buildTokens: reading font -> --dsw-font-family', function () {
  const serif = I.buildTokens({ readingFont: 'serif' })
  assert.ok(serif['--dsw-font-family'].light.indexOf('EB Garamond') >= 0)
  const sans = I.buildTokens({ readingFont: 'sans' })
  assert.ok(sans['--dsw-font-family'].light.indexOf('Inter') >= 0)
  const custom = I.buildTokens({ readingFont: 'serif', fontFamily: 'MyFont' })
  assert.equal(custom['--dsw-font-family'].light, 'MyFont')
})

test('buildTokens: code font -> --ds-font-family-code', function () {
  const tokens = I.buildTokens({ codeFont: 'JetBrains Mono' })
  assert.equal(tokens['--ds-font-family-code'].light, 'JetBrains Mono')
})

test('buildTokens: chat width and body font offset', function () {
  assert.equal(I.buildTokens({ chatWidth: '720' })['--dsh-chat-content-width'].light, '720px')
  assert.equal(I.buildTokens({ chatWidth: 'unlimited' })['--dsh-chat-content-width'].light, 'none')
  assert.equal(I.buildTokens({ bodyFontSize: 2 })['--dsh-content-font-size'].light, '16px')
  assert.equal(I.buildTokens({ bodyFontSize: -2 })['--dsh-content-font-size'].light, '12px')
  assert.equal(I.buildTokens({ bodyFontSize: 0 })['--dsh-content-font-size'], undefined)
})

test('shade adjusts hex and ignores non-hex', function () {
  assert.equal(I.shade('#000000', 10), '#0a0a0a')
  assert.equal(I.shade('rgba(0,0,0,.1)', 10), 'rgba(0,0,0,.1)')
})

test('resolvedMode: concrete theme wins, else document flag', function () {
  assert.equal(I.resolvedMode({ theme: 'midnight' }), 'dark')
  assert.equal(I.resolvedMode({ theme: 'warm-paper' }), 'light')
})

test('locale dictionaries cover navigation', function () {
  assert.equal(I.ZH.nav, '界面')
  assert.equal(I.EN.nav, 'Interface')
  for (const key of ['title', 'sectionTheme', 'sectionFont', 'sectionLook', 'sectionType', 'reset']) {
    assert.ok(I.ZH[key], 'zh ' + key)
    assert.ok(I.EN[key], 'en ' + key)
  }
})

test('client source has no export default (flat exports only)', function () {
  const code = readFileSync(join(repoRoot, 'client.js'), 'utf8')
  assert.equal(/export\s+default/.test(code), false)
  assert.ok(code.indexOf("exports.apply = apply") >= 0)
  assert.ok(code.indexOf("exports.inject =") >= 0)
})


test('apply registers settings.section and applies theme tokens', function () {
  const regs = []
  const overrides = []
  const scope = {
    getSnapshot: function () { return { value: { theme: 'warm-paper' }, status: 'served' } },
    subscribe: function () { return function () {} },
    set: async function () { return true },
    unset: async function () { return true },
    mutate: async function () { return true }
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
  assert.ok(regs.some(function (r) { return r.name === 'settings.section' && r.id === 'hana-ui' }), 'settings.section registered')
  assert.ok(overrides.length >= 1, 'overrideTokens called')
  const last = overrides[overrides.length - 1].tokens
  assert.equal(last['--dsw-alias-bg-base'].light, '#F8F4ED')
})

test('leaves is part of normalize + VALID reset set', function () {
  assert.equal(I.normalize({ leaves: true }).leaves, true)
  assert.equal(I.normalize({}).leaves, false)
})

test('host half declares name and Config', function () {
  const code = readFileSync(join(repoRoot, 'index.js'), 'utf8')
  assert.ok(/export const name = 'dsh-hana-ui'/.test(code))
  assert.ok(/export const Config = Schema.object/.test(code))
  assert.ok(code.indexOf('webserver/index-inject') >= 0)
})
