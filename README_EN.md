![Hana Interface: Hana's warm paper, fonts and typography inside DSH](assets/readme/hero.svg)

# Hana Interface (dsh-hana-ui)

Port [HanaAgent / OpenHanako](https://github.com/liliMozi/openhanako)'s **Interface settings** into DeepSeek Harness (DSH): Hana's **11 themes** (Warm Paper / Midnight / Coral …), reading fonts, paper texture, chat width and body font size — all inside DSH's *Settings → Interface*, applied instantly.

![Theme preview: Warm Paper / Midnight / Coral / Grass Aroma](assets/screenshots/themes.png)

## Features

- **Themes**: 11 Hana palettes mapped onto official `--dsw-*` tokens (light & dark slots), including Warm Paper, New Warm Paper, Midnight, Midnight Contrast, High Contrast, Grass Aroma, Contemplation, Absolutely, Delve, Deep Think, Coral — or "Follow DSH default".
- **Fonts**: body and code fonts can be picked from **system fonts** (Chromium local-font enumeration), **uploaded** (.ttf/.otf/.woff/.woff2, stored in IndexedDB and re-applied after restart), or set to serif / sans presets.
- **Paper texture**: paper grain on light themes with adjustable strength; auto-disabled on dark themes.
- **Falling leaves**: drifting-leaf decoration tinted by the theme, adjustable count.
- **Advanced**: chat content width 640/720/800/unlimited, body font size, line height, and **custom CSS** injected into the page.

Electron-only items from Hana (hardware acceleration, single-line session list, voice shortcut) have no DSH equivalent and are not ported.

## Install

This is a **desktop app plugin**. The desktop profile is owned by the Electron app, so `dsh plugin --profile desktop ...` refuses to touch it. Either:

1. **Plugins page (recommended)** — install a local plugin and pick this directory, then restart DSH.
2. **Profile manifest** — add `"dsh-hana-ui": "link:<this-dir>"` to the desktop profile `package.json` dependencies, add `"dsh-hana-ui"` to `dsh.profile.bundles`, run `pnpm install` in the profile directory, restart DSH.

After installing you'll see the **Hana Interface** section under *Settings → Interface*. **Restart DSH** after install/upgrade.

## Config & data

Preferences live as *volatile* fields in the profile's `cordis.patch.yml` (namespace `hana-ui`). Themes/fonts/typography use `ctx.theme.overrideTokens`; paper texture is a `data-plugin`-tagged stylesheet.

## Develop

```sh
node --test test/verify.mjs    # 14 tests
```

## License

MIT
