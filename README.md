# hana界面（dsh-hana-ui）

把 [HanaAgent / OpenHanako](https://github.com/liliMozi/openhanako) 的**界面设置**移植到 DeepSeek Harness（DSH）：Hana 的暖纸 / 青夜 / 珊瑚等 **11 套主题**、阅读字体、纸质纹理、聊天宽度与正文字号，全部装进 DSH 的「设置 → 界面」里，改动即时生效。

![主题预览](docs/preview.png)

## 功能

- **主题配色**：港口 11 套 Hana 色板（暖纸 / 新暖纸 / 青夜 / 青夜·高对比 / 高对比 / 青草香 / 静观 / 绝对 / 钻研 / 深思 / 珊瑚），映射到 DSH 官方 `--dsw-*` 令牌，含明暗两档；也可「跟随 DSH 默认」。
- **字体**：正文字体 / 代码字体都可从**系统字体**里选（Chromium 本机字体枚举）、**上传字体文件**（.ttf/.otf/.woff/.woff2，存 IndexedDB，重启仍生效），或用衬线 / 无衬线预设。
- **纸质纹理**：浅色主题叠加纸张颗粒（可调强度），深色主题自动禁用。
- **落叶浮层**：飘落的叶片装饰，颜色跟随主题，可调数量。
- **高级设置**：聊天内容宽度 640/720/800/不限、正文字号、行高，以及**自定义 CSS**（注入整页，微调任意细节）。

Hana 里 Electron 专有的项（硬件加速、会话列表单行、语音快捷键）在 DSH 没有对应物，故未移植。

## 安装

桌面版（Electron 托管 profile）：

```sh
dsh plugin --profile desktop add "link:D:/path/to/dsh-hana-ui"
```

或从 GitHub 安装（发布后）：

```sh
dsh plugin --profile desktop add "github:<your-name>/dsh-hana-ui"
```

安装后在「设置 → 界面」里出现 **hana界面** 分区；也可在「设置 → 插件」里看到本插件。**安装/升级后需重启 DSH**。

## 配置与数据

所有设置以 *volatile* 字段保存在本机 profile 的 `cordis.patch.yml`（命名空间 `hana-ui`），跨浏览器共享、随 profile 持久化。主题/字体/排版通过 `ctx.theme.overrideTokens` 应用；纸质纹理用一张带 `data-plugin` 标记的样式表实现。

## 开发

```sh
node --test test/verify.mjs    # 14 项自测
```

- Host 半 `index.js`：声明 Config、首屏注入字体样式。
- 浏览器半 `client.js`：主题 / 字体 / 纸质纹理 / 排版覆盖引擎 + 设置面板（`settings.section`）。

DSH 客户端插件是 lazy-CJS：顶层只注册 factory，平铺导出 `apply`/`inject`，样式表自打 `data-plugin`。

## License

MIT
