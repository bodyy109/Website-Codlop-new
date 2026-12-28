/**
 * كود لوب | تفاعلات الصفحة الرئيسية
 * لا يعتمد على أي مكتبة خارجية، ويحترم تفضيل "تقليل الحركة" لدى المستخدم.
 */
(function () {
    'use strict';

    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. ظهور هادئ للعناصر اللي تحت الشاشة فقط ---------- */
    if ('IntersectionObserver' in window && !reduceMotion) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -5% 0px' });

        document.querySelectorAll('.reveal').forEach((el) => {
            if (el.getBoundingClientRect().top < window.innerHeight) return;
            el.classList.add('will-fade');
            io.observe(el);
        });
    }

    /* ---------- 3. Navbar: خلفية عند السكرول + إخفاء عند النزول ---------- */
    const navbar = document.getElementById('navbar');
    const progress = document.querySelector('.scroll-progress');
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;

        if (progress) root.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : 0);

        navbar.classList.toggle('is-scrolled', y > 24);

        lastY = y;
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });
    onScroll();

    /* ---------- 4. تمييز رابط القائمة حسب القسم الظاهر ---------- */
    const navLinks = document.querySelectorAll('.navbar__links a[href^="#"]');
    const sections = [...navLinks]
        .map((a) => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                navLinks.forEach((link) => {
                    link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach((s) => spy.observe(s));
    }

    /* ---------- 5. حالة القائمة (التحكم في header.js) ---------- */
    function navOpen() {
        const menu = document.getElementById('site-nav');
        return !!(menu && menu.classList.contains('is-open'));
    }

    /* ---------- 6. تبديل الوضع الداكن ---------- */
    const themeBtn = document.querySelector('[data-theme-toggle]');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('codlop-theme', next); } catch (e) { /* تجاهل */ }
        });
    }

    /* ---------- 11. شريط العملاء: تكرار متصل بدون فراغات ---------- */
    (function setupMarquee() {
        const track = document.querySelector('.marquee__track');
        if (!track) return;

        // نأخذ المجموعة الأصلية (بدون النسخ المخفية)، ثم نكررها 4 مرات
        const base = Array.from(track.children).filter((el) => !el.hasAttribute('aria-hidden'));
        track.innerHTML = '';
        for (let set = 0; set < 4; set++) {
            base.forEach((el) => {
                const clone = el.cloneNode(true);
                if (set > 0) {
                    clone.setAttribute('aria-hidden', 'true');
                    const img = clone.querySelector('img');
                    if (img) img.alt = '';
                }
                const pic = clone.querySelector('img');
                if (pic) pic.loading = 'eager';
                track.appendChild(clone);
            });
        }
    })();
})();
