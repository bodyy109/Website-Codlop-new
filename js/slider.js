(function () {
        var slider = document.querySelector('[data-slider]');
        if (!slider) return;

        var slides = Array.prototype.slice.call(slider.querySelectorAll('.phone'));
        var dots = Array.prototype.slice.call(slider.querySelectorAll('[data-dot]'));
        var n = slides.length;
        var active = 0;
        var timer = null;
        var DELAY = 4500;
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function render() {
            slides.forEach(function (s, i) {
                var off = (i - active + n) % n;
                s.setAttribute('data-pos', off === 0 ? 'center' : off === 1 ? 'right' : 'left');
            });
            dots.forEach(function (d, i) {
                d.classList.toggle('is-active', i === active);
            });
        }
        function go(i) { active = (i + n) % n; render(); }
        function stop() { clearInterval(timer); }
        function start() {
            if (reduce) return;
            stop();
            timer = setInterval(function () { go(active + 1); }, DELAY);
        }

        slider.querySelector('[data-next]').addEventListener('click', function () { go(active + 1); start(); });
        slider.querySelector('[data-prev]').addEventListener('click', function () { go(active - 1); start(); });
        dots.forEach(function (d, i) {
            d.addEventListener('click', function () { go(i); start(); });
        });
        slides.forEach(function (s, i) {
            s.addEventListener('click', function () { go(i); start(); });
        });

        // إيقاف مؤقت عند الوقوف بالماوس
        slider.addEventListener('mouseenter', stop);
        slider.addEventListener('mouseleave', start);

        // سحب بالإصبع على الموبايل
        var x0 = null;
        slider.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
        slider.addEventListener('touchend', function (e) {
            if (x0 === null) return;
            var dx = e.changedTouches[0].clientX - x0;
            if (Math.abs(dx) > 40) { go(dx < 0 ? active + 1 : active - 1); start(); }
            x0 = null;
        });

        render();
        start();
    })();
