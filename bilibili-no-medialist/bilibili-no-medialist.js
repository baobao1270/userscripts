// ==UserScript==
// @name         B站屏蔽合集推荐
// @description  屏蔽播放页合集推荐 | 防止自动连播跳转
// @version      1.1.1
// @license      WTFPL
// @author       Joseph Chris <me@josephcz.com>
// @icon         https://www.bilibili.com/favicon.ico
// @namespace    https://github.com/baobao1270/util-scripts/blob/main/tampermonkey/bilibili-no-medialist
// @homepageURL  https://git.josephcz.com/josephcz/userscripts/src/branch/main/bilibili-no-medialist
// @supportURL   https://github.com/baobao1270/userscripts/issues
// @compatible   firefox
// @compatible   safari
// @compatible   chrome
// @compatible   edge
// @match        https://www.bilibili.com/video/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    document.querySelectorAll(".video-page-special-card").forEach((x) => {
        console.warn("[B站屏蔽视频推荐中的合集] Hidden", x)
        x.hidden = true;
    });
})();
