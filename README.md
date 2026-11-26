# Google Flow Music 双语歌词翻译

![Tampermonkey](https://img.shields.io/badge/Tampermonkey-UserScript-green)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

为 [Google Flow Music](https://www.flowmusic.app/) 网页版自动添加中文双语歌词对照的 Tampermonkey（油猴）脚本。无需切换窗口，听歌时即可同屏查看原歌词与译文。

---

## ✨ 功能特性

- **精准锁定歌词区**：仅翻译歌词内容（`div.whitespace-pre-wrap > div > p`），不影响页面上的按钮、菜单与其他 UI 元素。
- **原生级排版体验**：自动保留原歌词的换行格式，以半透明小字附在对应段落下方，视觉清爽不杂乱。
- **动态切歌监听**：基于 `MutationObserver` 实现，适配单页应用（SPA），切换歌曲或展开歌词时自动触发翻译。
- **内置翻译缓存**：自动缓存已翻译过的段落，减少重复网络请求；自动跳过纯中文及空行。
- **免配置即用**：通过 `GM_xmlhttpRequest` 调用免费的 Google 翻译接口，无需申请 API Key。

---

## 🚀 安装方式

1. 在浏览器中安装用户脚本管理器扩展（推荐 [Tampermonkey](https://www.tampermonkey.net/)）。
2. 点击下方链接一键安装脚本：
   👉 **[点击安装 flow-music-bilingual-lyrics.user.js](https://raw.githubusercontent.com/tt6247/flow-music-bilingual-lyrics/main/flow-music-bilingual-lyrics.user.js)**
3. 打开或刷新 [Google Flow Music](https://www.flowmusic.app/)，点开任意歌曲的歌词即可生效。

> **首次使用提示**：Tampermonkey 可能会弹出跨域请求安全提示，询问是否允许访问 `translate.googleapis.com`，点击 **「始终允许（Always allow）」** 即可正常显示翻译。

---

## ⚙️ 自定义配置

如需修改翻译目标语言，可在 Tampermonkey 编辑器中打开脚本，修改顶部的配置区：

```javascript
// ====== 配置区 ======
const LYRIC_LINE_SELECTOR = 'div.whitespace-pre-wrap > div > p';
const TARGET_LANG = 'zh-CN'; // 可按需改为 'zh-TW'、'ja'、'ko' 等语言代码
// ====================
```

---

## 📁 仓库结构与维护说明

```text
flow-music-bilingual-lyrics/
├── flow-music-bilingual-lyrics.user.js   # 油猴脚本本体（必须以 .user.js 结尾）
├── README.md                             # 项目说明文档
└── LICENSE                               # MIT 开源协议
```

### 给协作者 / 维护者的备忘
1. **仓库地址**：本项目位于 `tt6247/flow-music-bilingual-lyrics`。若日后改名或迁移，请同步修改本 `README.md` 与脚本头部（`@namespace`、`@updateURL`、`@downloadURL`）中的地址。
2. **仓库可见性**：请将仓库设为 **Public（公开）**，否则 Tampermonkey 无法通过 `raw.githubusercontent.com` 免登录拉取自动更新。
3. **发布更新**：每次优化代码并推送到 `main` 分支时，记得调高脚本头部的 `@version`（如 `1.0.0` → `1.0.1`），客户端即可自动检测更新。

---

## 🗺️ 后续优化计划 (TODO)

- [ ] 添加页面悬浮开关按钮，支持一键隐藏/显示译文
- [ ] 支持逐行交错双语排版模式（目前为按段落对照）
- [ ] 增加自定义译文字体大小、颜色与透明度的设置面板
- [ ] 支持接入自定义 LLM API（如 Gemini / OpenAI）以获得更具韵味的歌词翻译
- [ ] 优化页面改版时的选择器兜底策略

---

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源，欢迎提 Issue 或 Pull Request 一起完善！
