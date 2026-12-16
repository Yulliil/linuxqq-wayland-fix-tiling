// 隐藏 QQ 自绘的 headerbar。
// 环境变量：QQ_HIDE_HEADERBAR_DISABLE=1 关闭。
'use strict';

const { app } = require('electron');

const TAG = '[qq-hide-headerbar]';
const RENDERER_PAGE = 'app://./renderer/index.html';

const CSS = `
.chat-container > .window-title-bar.window-title-bar--app {
    display: none !important;
}
`;

function install() {
    if (process.env.QQ_HIDE_HEADERBAR_DISABLE === '1') {
        console.log(TAG, '已由环境变量关闭');
        return;
    }

    app.on('web-contents-created', (_event, wc) => {
        // 页面导航或重新加载后重新注入。
        wc.on('dom-ready', async () => {
            if (wc.isDestroyed()) return;
            if (!wc.getURL().startsWith(RENDERER_PAGE)) return;

            try {
                await wc.insertCSS(CSS, { cssOrigin: 'user' });
            } catch (error) {
                console.error(TAG, '样式注入失败:', error);
            }
        });
    });

    console.log(TAG, '已加载');
}

module.exports = { install };
