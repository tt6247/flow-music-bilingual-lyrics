// ==UserScript==
// @name         Google Flow Music 双语歌词翻译
// @namespace    https://github.com/tt6247/flow-music-bilingual-lyrics
// @version      1.0.0
// @description  自动为 Google Flow Music 的歌词区添加中文双语对照
// @author       Gemini学妹
// @match        https://www.flowmusic.app/*
// @match        https://flowmusic.app/*
// @grant        GM_xmlhttpRequest
// @updateURL    https://raw.githubusercontent.com/tt6247/flow-music-bilingual-lyrics/main/flow-music-bilingual-lyrics.user.js
// @downloadURL  https://raw.githubusercontent.com/tt6247/flow-music-bilingual-lyrics/main/flow-music-bilingual-lyrics.user.js
// @license      MIT
// @connect      translate.googleapis.com
// ==/UserScript==

(function () {
    'use strict';

    // ====== 配置区（按实际页面修改这里）======
    // 1. 填入你右键「检查」复制到的歌词行选择器（比如 '.lyrics-line' 或 '[aria-label*="Lyrics"] p'）
    const LYRIC_LINE_SELECTOR = 'div.whitespace-pre-wrap > div > p';
    // 2. 目标语言
    const TARGET_LANG = 'zh-CN';
    // =========================================

    const transCache = new Map();

    // 调用免费谷歌翻译接口
    function translateText(text) {
        if (transCache.has(text)) {
            return Promise.resolve(transCache.get(text));
        }
        return new Promise((resolve) => {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${TARGET_LANG}&dt=t&q=${encodeURIComponent(text)}`;
            GM_xmlhttpRequest({
                method: 'GET',
                url: url,
                onload: (res) => {
                    try {
                        const data = JSON.parse(res.responseText);
                        const result = data[0].map(item => item[0]).join('');
                        transCache.set(text, result);
                        resolve(result);
                    } catch (e) {
                        resolve('');
                    }
                },
                onerror: () => resolve('')
            });
        });
    }

    // 处理单行歌词并插入译文
    async function processLine(el) {
        if (el.dataset.gfmTranslated) return;
        const originalText = el.innerText.trim();
        if (!originalText || /^[\u4e00-\u9fa5\s\d.,!?]+$/.test(originalText)) return; // 跳过空行或纯中文

        el.dataset.gfmTranslated = 'pending';
        const translated = await translateText(originalText);

        if (translated && translated.trim() !== originalText) {
            const transEl = document.createElement('div');
            transEl.className = 'gfm-lyric-trans';
            transEl.textContent = translated;
            transEl.style.cssText = 'font-size: 0.85em; opacity: 0.7; margin-top: 2px; margin-bottom: 6px; font-weight: normal;';
            el.appendChild(transEl);
            el.dataset.gfmTranslated = 'done';
        }
    }

    // 扫描页面上的歌词元素
    function scanLyrics() {
        if (LYRIC_LINE_SELECTOR === '这里替换成歌词行的CSS选择器') return;
        const lines = document.querySelectorAll(LYRIC_LINE_SELECTOR);
        lines.forEach(processLine);
    }

    // 监听 SPA 页面动态变化（切歌/展开歌词）
    let timer = null;
    const observer = new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(scanLyrics, 400);
    });

    observer.observe(document.body, { childList: true, subtree: true });
})();
