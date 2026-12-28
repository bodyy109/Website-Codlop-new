/**
 * كود لوب | سلوك الهيدر
 * - مؤشر متحرك يتبع الرابط المحوم عليه أو النشط
 * - قائمة الموبايل: فتح/إغلاق، إغلاق بالـ Esc أو بالضغط خارجها، قفل السكرول
 * - إغلاق تلقائي عند تكبير الشاشة
 */
(function () {
    'use strict';

    var nav = document.getElementById('site-nav');
    var toggle = document.querySelector('[data-nav-toggle]');
    var backdrop = document.querySelector('[data-nav-close]');
    if (!nav || !toggle) return;

    var indicator = nav.querySelector('.nav-indicator');
    var links = Array.prototype.slice.call(nav.querySelectorAll('a:not(.navbar__mobile-cta)'));
    var activeLink = nav.querySelector('a.is-active');
    var MOBILE = window.matchMedia('(max-width: 960px)');

    function moveIndicator(link) {
        if (!indicator) return;
        links.forEach(function (l) { l.classList.toggle('is-covered', l === link && !MOBILE.matches); });
        if (!link || MOBILE.matches) {
            indicator.style.opacity = '0';
            return;
        }
        indicator.style.opacity = '1';
        indicator.style.width = link.offsetWidth + 'px';
        indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
    }

    links.forEach(function (link) {
        link.addEventListener('mouseenter', function () { moveIndicator(link); });
        link.addEventListener('focus', function () { moveIndicator(link); });
        link.addEventListener('blur', function () { moveIndicator(activeLink); });
    });
    nav.addEventListener('mouseleave', function () { moveIndicator(activeLink); });

    /* ----- زر الوضع الليلي داخل القائمة (الموبايل) ----- */
    var themeBtn = document.querySelector('[data-theme-toggle]');
    var cta = nav.querySelector('.navbar__mobile-cta');
    if (themeBtn && cta) {
        var themeRow = document.createElement('button');
        themeRow.type = 'button';
        themeRow.className = 'navbar__theme';
        themeRow.innerHTML = '<span>الوضع الليلي</span><i aria-hidden="true"></i>';
        var sync = function () {
            themeRow.setAttribute('aria-pressed', String(document.documentElement.getAttribute('data-theme') === 'dark'));
        };
        themeRow.addEventListener('click', function () { themeBtn.click(); sync(); });
        nav.insertBefore(themeRow, cta);
        sync();
    }

    /* ----- قائمة الموبايل ----- */
    function setOpen(open) {
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
        document.body.classList.toggle('nav-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    toggle.addEventListener('click', function () {
        setOpen(!nav.classList.contains('is-open'));
    });
    if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });
    nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
            setOpen(false);
            toggle.focus();
        }
    });

    function refresh() {
        if (!MOBILE.matches) setOpen(false);
        moveIndicator(activeLink);
    }
    window.addEventListener('resize', refresh);
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    refresh();
})();

/* ----- زر واتساب العائم برسالة حسب الصفحة ----- */
(function () {
    var page = location.pathname.split('/').pop() || 'index.html';
    if (page === 'plan.html') return; // صفحة الطلب لها زر إرسال خاص
    var messages = {
        'services.html': 'مرحباً، أبي أستفسر عن خدماتكم.',
        'work.html': 'مرحباً، شفت أعمالكم وعندي مشروع.',
        'project.html': 'مرحباً، أبي مشروع مشابه لمشروع ريق النحل.',
        'themes.html': 'مرحباً، أبي أستفسر عن الثيمات.',
        'team.html': 'مرحباً، أبي أتواصل مع فريقكم.'
    };
    var a = document.createElement('a');
    a.className = 'wa-float';
    a.href = 'https://wa.me/966558706532?text=' + encodeURIComponent(messages[page] || 'مرحباً، عندي مشروع وأبي أستفسر.');
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'تواصل معنا على واتساب');
    a.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/><path d="M8.8 8.2c-.6 2.800 3.800 7.200 6.6 6.600l.6-1.500-2-1-1 1c-1.200-.4-2.4-1.600-2.8-2.800l1-1-1-2z" fill="currentColor"/></svg>';
    document.body.appendChild(a);
})();
