// JS/countdown.js —— 读取 data/countdown.json，渲染下一个纪念日倒计时
(function () {
    'use strict';

    var DEFAULTS = {
        title: '四季键子建群纪念日',
        month: 12,
        day: 6,
        startYear: 2022,
        note: '距离盛大庆典还有'
    };

    function fmtMonthDay(month, day) {
        return month + ' 月 ' + day + ' 日';
    }

    function startOfDay(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    function nextOccurrence(month, day, today) {
        var target = new Date(today.getFullYear(), month - 1, day);
        if (target < today) target = new Date(today.getFullYear() + 1, month - 1, day);
        return target;
    }

    function render(cfg) {
        var card = document.querySelector('[data-countdown]');
        if (!card) return;

        var month = Number(cfg.month) || DEFAULTS.month;
        var day = Number(cfg.day) || DEFAULTS.day;
        var today = startOfDay(new Date());
        var target = nextOccurrence(month, day, today);
        var days = Math.round((target - today) / 86400000);

        var years = cfg.startYear ? target.getFullYear() - Number(cfg.startYear) : 0;
        var title = cfg.title || DEFAULTS.title;
        if (years > 0) title += ' · ' + years + ' 周年';

        var titleEl = card.querySelector('[data-cd-title]');
        var subEl = card.querySelector('[data-cd-sub]');
        var valueEl = card.querySelector('[data-cd-value]');
        var numEl = card.querySelector('[data-cd-num]');
        var unitEl = card.querySelector('[data-cd-unit]');

        if (titleEl) titleEl.textContent = title;

        if (days === 0) {
            card.classList.add('is-today');
            if (valueEl) valueEl.classList.add('is-today');
            if (subEl) subEl.textContent = '就是今天，一起为小窝庆祝吧！';
            if (numEl) numEl.textContent = '🎉 生日快乐';
            if (unitEl) unitEl.textContent = fmtMonthDay(month, day);
            return;
        }

        if (subEl) subEl.textContent = (cfg.note || DEFAULTS.note) + ' ' + fmtMonthDay(month, day);
        if (numEl) numEl.textContent = String(days);
        if (unitEl) unitEl.textContent = '天';
    }

    function init() {
        if (!document.querySelector('[data-countdown]')) return;

        var root = (window.GL && window.GL.root) || './';
        fetch(root + 'data/countdown.json', { cache: 'no-cache' })
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function (cfg) {
                render(Object.assign({}, DEFAULTS, cfg || {}));
            })
            .catch(function () {
                render(DEFAULTS);
            });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
