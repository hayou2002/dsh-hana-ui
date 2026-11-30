# Changelog

## 0.2.0
- 移除「落叶浮层」：原功能是 Hana 自带的 mp4 视频叠层，本插件此前用手搓的 CSS 叶片替代，并非原作效果，按要求砍掉。
- 排版改为「可直接填数字」的数值输入（去掉满屏滑块），正文字号 / 行高 / 次要字号 / 代码字号 / 终端字号均可直接键入。
- 所有数字项改为「停止操作约 2.5 秒后统一应用」，拖动/连打不再逐帧重排，消除卡顿；输入框失焦或回车立即应用。
- 修正排版变量生效通道：改为覆盖 body 上的 DSH 真实变量（--dsh-content-font-size / -delta / -size-secondary / -font-family-text / -font-family-code 等），此前经 theme.overrideTokens 传入的字号会被 ThemePresenter 的 body 内联值覆盖而失效。
- 设置行右侧控件统一宽度并右对齐：字号/行高/强度等数值框统一 146px、字体下拉与按钮统一 210px，全部贴右缘对齐，去掉空占位导致的错位。
- 对照 Hana InterfaceTab / editor-typography 与 CodexHost appearance 设置页：补齐代码字号、终端字号；行高用 calc 跟随实际正文字号；新增字号/字族等映射均落在 DSH 真实变量上。聊天宽度、段落间距、标题字号 DSH 未暴露可靠变量（聊天宽度另有原生拖拽手柄），故不设假开关。

## 0.1.0
- 首个版本：移植 Hana 界面设置（主题 / 阅读字体 / 纸质纹理 / 排版字号）到 DSH，新增「hana界面」设置分区。