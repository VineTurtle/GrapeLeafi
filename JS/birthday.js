// JS/birthday.js —— 读取 data/birthdays.json，渲染未来 30 天内的生日
(function () {
    'use strict';

    var WINDOW_DAYS = 30;

    function startOfDay(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    function daysUntil(month, day, today) {
        var target = new Date(today.getFullYear(), month - 1, day);
        if (target < today) target = new Date(today.getFullYear() + 1, month - 1, day);
        return Math.round((target - today) / 86400000);
    }

    function escapeHtml(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function row(item, diff) {
        var parts = String(item.birthday).split('-');
        var month = Number(parts[0]);
        var day = Number(parts[1]);
        var isToday = diff === 0;
        var hint = isToday ? '今天 🎂' : '还有 ' + diff + ' 天';

        return '<div class="birthday-item' + (isToday ? ' is-today' : '') + '">'
            + '<span class="birthday-date"><span class="m">' + month + ' 月</span>'
            + '<span class="d">' + String(day).padStart(2, '0') + '</span></span>'
            + '<span class="birthday-name">' + escapeHtml(item.name) + '</span>'
            + '<span class="birthday-days">' + hint + '</span>'
            + '</div>';
    }

    function render(list) {
        var container = document.getElementById('birthday-list');
        if (!container) return;

        var today = startOfDay(new Date());
        var rows = [];

        (Array.isArray(list) ? list : []).forEach(function (item) {
            if (!item || !/^\d{2}-\d{2}$/.test(String(item.birthday))) return;
            var parts = String(item.birthday).split('-');
            var diff = daysUntil(Number(parts[0]), Number(parts[1]), today);
            rows.push({ item: item, diff: diff });
        });

        if (!rows.length) {
            container.innerHTML = '<div class="birthday-empty">生日数据暂时不可用，稍后再来看看吧。</div>';
            return;
        }

        rows.sort(function (a, b) {
            return a.diff - b.diff || String(a.item.name).localeCompare(String(b.item.name), 'ja');
        });

        var upcoming = rows.filter(function (r) { return r.diff <= WINDOW_DAYS; });
        var note = document.querySelector('[data-birthday-note]');

        if (upcoming.length) {
            container.innerHTML = upcoming.map(function (r) { return row(r.item, r.diff); }).join('');
            if (note) note.textContent = '未来 ' + WINDOW_DAYS + ' 天里有 ' + upcoming.length + ' 位角色过生日';
            return;
        }

        // 30 天内没有生日：展示最近的下一个（同一天的都展示）
        var nearest = rows[0].diff;
        var next = rows.filter(function (r) { return r.diff === nearest; });
        container.innerHTML = next.map(function (r) { return row(r.item, r.diff); }).join('');
        if (note) note.textContent = '最近的下一个生日在 ' + nearest + ' 天后';
    }

    function init() {
        var container = document.getElementById('birthday-list');
        if (!container) return;

        var root = (window.GL && window.GL.root) || './';
        fetch(root + 'data/birthdays.json', { cache: 'no-cache' })
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(render)
            .catch(function () {
                container.innerHTML = '<div class="birthday-empty">生日数据暂时不可用，稍后再来看看吧。</div>';
            });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
