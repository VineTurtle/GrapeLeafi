// JS/site.js —— 全站通用交互：移动导航、二维码、复制、回到顶部、进场动画
(function () {
    'use strict';

    // 站点根路径：由本脚本的地址反推，兼容「域名根目录」和「子路径部署」
    var self = document.currentScript || document.querySelector('script[src*="JS/site.js"]');
    var siteRoot = './';
    if (self && self.src) {
        try {
            siteRoot = new URL('../', self.src).href;
        } catch (e) {
            siteRoot = './';
        }
    }

    window.GL = window.GL || {};
    window.GL.root = siteRoot;

    document.documentElement.classList.add('js');

    function ready(fn) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
        else fn();
    }

    function initHeader() {
        var header = document.getElementById('siteHeader');
        var nav = document.getElementById('siteNav');
        var toggle = document.getElementById('navToggle');
        if (!header) return;

        var ticking = false;

        function onScroll() {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(function () {
                header.classList.toggle('is-scrolled', window.scrollY > 8);
                ticking = false;
            });
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        if (!nav || !toggle) return;

        function setOpen(open) {
            nav.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
            toggle.textContent = open ? '✕' : '☰';
        }

        toggle.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(!nav.classList.contains('open'));
        });

        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) setOpen(false);
        });

        document.addEventListener('click', function (e) {
            if (!nav.classList.contains('open')) return;
            if (!nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('open')) {
                setOpen(false);
                toggle.focus();
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 820) setOpen(false);
        }, { passive: true });
    }

    function initQr() {
        var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-qr]'));

        function closeAll(except) {
            triggers.forEach(function (trigger) {
                var panel = document.getElementById(trigger.getAttribute('data-qr'));
                if (!panel || panel === except) return;
                panel.hidden = true;
                trigger.setAttribute('aria-expanded', 'false');
            });
        }

        triggers.forEach(function (trigger) {
            var panel = document.getElementById(trigger.getAttribute('data-qr'));
            if (!panel) return;

            trigger.setAttribute('aria-expanded', 'false');

            trigger.addEventListener('click', function (e) {
                e.stopPropagation();
                var willOpen = panel.hidden;
                closeAll(panel);
                panel.hidden = !willOpen;
                trigger.setAttribute('aria-expanded', String(willOpen));
            });

            document.addEventListener('click', function (e) {
                if (panel.hidden) return;
                if (!panel.contains(e.target) && !trigger.contains(e.target)) {
                    panel.hidden = true;
                    trigger.setAttribute('aria-expanded', 'false');
                }
            });

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && !panel.hidden) {
                    panel.hidden = true;
                    trigger.setAttribute('aria-expanded', 'false');
                    trigger.focus();
                }
            });
        });
    }

    function copyText(text) {
        var fallback = function () {
            var area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            var ok = false;
            try {
                ok = document.execCommand('copy');
            } catch (err) {
                ok = false;
            } finally {
                document.body.removeChild(area);
            }
            return ok ? Promise.resolve() : Promise.reject(new Error('copy failed'));
        };

        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(fallback);
        }
        return fallback();
    }

    function initCopy() {
        Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
            var label = btn.textContent;
            btn.addEventListener('click', function () {
                copyText(btn.getAttribute('data-copy')).then(function () {
                    btn.classList.add('is-done');
                    btn.textContent = '已复制';
                    window.setTimeout(function () {
                        btn.classList.remove('is-done');
                        btn.textContent = label;
                    }, 1600);
                }).catch(function () {
                    btn.textContent = '复制失败';
                    window.setTimeout(function () { btn.textContent = label; }, 1600);
                });
            });
        });
    }

    function initBackToTop() {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'back-to-top';
        btn.setAttribute('aria-label', '回到顶部');
        btn.textContent = '↑';
        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        document.body.appendChild(btn);

        var ticking = false;
        function onScroll() {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(function () {
                btn.classList.toggle('show', window.scrollY > 420);
                ticking = false;
            });
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    function initReveal() {
        var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
        if (!items.length) return;

        if (!('IntersectionObserver' in window)) {
            items.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

        items.forEach(function (el) { observer.observe(el); });
    }

    function initYear() {
        var year = String(new Date().getFullYear());
        Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
            el.textContent = year;
        });
    }

    ready(function () {
        initHeader();
        initQr();
        initCopy();
        initBackToTop();
        initReveal();
        initYear();
    });
})();
