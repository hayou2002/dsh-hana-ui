# Hana Interface (dsh-hana-ui)

Port [HanaAgent / OpenHanako](https://github.com/liliMozi/openhanako)'s **Interface settings** into DeepSeek Harness (DSH): Hana's **11 themes** (Warm Paper / Midnight / Coral …), reading fonts, paper texture, chat width and body font size — all inside DSH's *Settings → Interface*, applied instantly.

![Theme preview](docs/preview.png)

## Features

- **Themes**: 11 Hana palettes mapped onto official `--dsw-*` tokens (light & dark slots), including Warm Paper, New Warm Paper, Midnight, Midnight Contrast, High Contrast, Grass Aroma, Contemplation, Absolutely, Delve, Deep Think, Coral — or "Follow DSH default".
- **Fonts**: body and code fonts can be picked from **system fonts** (Chromium local-font enumeration), **uploaded** (.ttf/.otf/.woff/.woff2, stored in IndexedDB and re-applied after restart), or set to serif / sans presets.
- **Paper texture**: paper grain on light themes with adjustable strength; auto-disabled on dark themes.
- **Falling leaves**: drifting-leaf decoration tinted by the theme, adjustable count.
- **Advanced**: chat content width 640/720/800/unlimited, body font size, line height, and **custom CSS** injected into the page.

Electron-only items from Hana (hardware acceleration, single-line session list, voice shortcut) have no DSH equivalent and are not ported.

## Install

```sh
dsh plugin --profile desktop add "link:D:/path/to/dsh-hana-ui"
# or, after publishing:
dsh plugin --profile desktop add "github:<your-name>/dsh-hana-ui"
```

After installing you'll see the **Hana Interface** section under *Settings → Interface*. **Restart DSH** after install/upgrade.

## Config & data

Preferences live as *volatile* fields in the profile's `cordis.patch.yml` (namespace `hana-ui`). Themes/fonts/typography use `ctx.theme.overrideTokens`; paper texture is a `data-plugin`-tagged stylesheet.

## Develop

```sh
node --test test/verify.mjs    # 14 tests
```

## License

MIT
