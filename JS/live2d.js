// JS/live2d.js —— 桌面端空闲时再加载看板娘，避免拖慢首屏
(function () {
    'use strict';

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 980) return;
    if (navigator.connection && navigator.connection.saveData) return;

    function load() {
        var script = document.createElement('script');
        script.src = 'https://fastly.jsdelivr.net/gh/stevenjoezhang/live2d-widget@0.9.2/autoload.js';
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.onerror = function () { /* 加载失败就安静地不显示 */ };
        document.body.appendChild(script);
    }

    if ('requestIdleCallback' in window) {
        window.requestIdleCallback(load, { timeout: 2500 });
    } else {
        window.setTimeout(load, 1600);
    }
})();
