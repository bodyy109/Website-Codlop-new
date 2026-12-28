/** خطّط مشروعك: عدّل STEPS لإضافة أسئلة أو اختيارات */
(function () {
    'use strict';
    var WHATSAPP = '966558706532';
    var APP = ['تطبيق جوال'], SHOP = ['تطبيق جوال', 'متجر إلكتروني'],
        CODE = ['تطبيق جوال', 'متجر إلكتروني', 'موقع أو نظام'];
    // on: أنواع المشاريع اللي يظهر لها السؤال أو الاختيار (بدونها يظهر للكل)
    var STEPS = [
        { key: 'type', title: 'وش حاب تبني؟', one: true, opts: CODE.concat('ثيم سلة أو زد') },
        { key: 'platform', title: 'على وش يشتغل؟', one: true, on: APP, opts: ['iOS و Android', 'iOS فقط', 'Android فقط'] },
        { key: 'field', title: 'مجال نشاطك؟', one: true, opts: ['تجارة وتجزئة', 'مطاعم وقهوة', 'صحة وتجميل', 'عقار', 'تعليم', 'مجال ثاني'] },
        { key: 'users', title: 'وش يحتاج المستخدم؟', opts: [
            ['حساب وتسجيل دخول', CODE], ['بحث وفلترة'], ['المفضلة', SHOP], ['تقييمات ومراجعات'], ['إشعارات', SHOP],
            ['محادثة مع الدعم', CODE], ['خرائط وتحديد موقع', CODE], ['حجز مواعيد', CODE], ['عربي وإنجليزي']] },
        { key: 'biz', title: 'وش تحتاج إدارة المشروع؟', opts: [
            ['لوحة تحكم', CODE], ['دفع إلكتروني', SHOP], ['شحن وتوصيل', SHOP], ['كوبونات وعروض'], ['تقارير وإحصائيات', CODE],
            ['ربط مع نظام محاسبي', CODE], ['صلاحيات للموظفين', CODE]] },
        { key: 'design', title: 'عندك هوية بصرية؟', one: true, opts: ['عندي هوية كاملة', 'عندي شعار فقط', 'أبي هوية من الصفر'] },
        { key: 'when', title: 'متى تبي تطلق؟', one: true, opts: ['في أقرب وقت', 'خلال 3 أشهر', 'خلال 6 أشهر', 'لسه أستكشف'] }
    ];
    var box = document.getElementById('wz');
    if (!box) return;
    var picked = {}, at = 0, lock = false;

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
    }
    function fits(on) { return !on || on.indexOf((picked.type || [])[0]) > -1; }
    function steps() { return STEPS.filter(function (s) { return fits(s.on); }); }
    function options(s) {
        return s.opts.filter(function (o) { return !Array.isArray(o) || fits(o[1]); })
            .map(function (o) { return Array.isArray(o) ? o[0] : o; });
    }
    function answers() {
        return steps().map(function (s) {
            var allowed = options(s);
            var v = (picked[s.key] || []).filter(function (x) { return allowed.indexOf(x) > -1; });
            return { title: s.title, value: v.join('، ') };
        }).filter(function (a) { return a.value; });
    }
    function button(cls, text, fn) {
        var b = el('button', cls, text);
        b.type = 'button';
        b.addEventListener('click', fn);
        return b;
    }
    function go(i, back) {
        at = i; lock = false;
        var list = steps(), done = at >= list.length;
        var pane = el('div', 'wz-pane' + (back ? ' is-back' : ''));
        var title = el('h2', '', done ? 'ملخص مشروعك' : list[at].title);
        title.tabIndex = -1;
        pane.appendChild(title);
        if (done) summary(pane); else question(pane, list[at]);
        var bar = el('div', 'wz-bar'), fill = el('i');
        fill.style.width = (Math.min(at, list.length) / list.length * 100) + '%';
        bar.appendChild(fill);
        box.replaceChildren(bar, pane);
    }
    function question(pane, s) {
        var grid = el('div', 'wz-opts');
        var nav = el('div', 'wz-nav');
        var next = button('btn btn--primary', 'التالي', function () { move(1); });
        options(s).forEach(function (name, i) {
            var on = (picked[s.key] || []).indexOf(name) > -1;
            var b = button('wz-opt', name, function () {
                if (lock) return;
                var cur = picked[s.key] || [];
                if (s.one) {
                    picked[s.key] = [name]; lock = true;
                    grid.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
                    setTimeout(function () { move(1); }, 280);
                    return;
                }
                var k = cur.indexOf(name);
                if (k > -1) cur.splice(k, 1); else cur.push(name);
                picked[s.key] = cur;
                b.setAttribute('aria-pressed', String(k < 0));
            });
            b.setAttribute('aria-pressed', String(on));
            b.style.animationDelay = (i * 35) + 'ms';
            grid.appendChild(b);
        });
        if (at > 0) nav.appendChild(button('wz-back', 'رجوع', function () { move(-1); }));
        if (!s.one || picked[s.key]) nav.appendChild(next);
        pane.append(el('p', 'wz-hint', s.one ? 'اختر واحد' : 'اختر كل اللي تحتاجه، أو كمّل بدون اختيار'), grid, nav);
    }
    function summary(pane) {
        var dl = el('dl', 'wz-sum');
        answers().forEach(function (a) { dl.append(el('dt', '', a.title), el('dd', '', a.value)); });
        var note = el('textarea', 'wz-note');
        note.placeholder = 'أي تفاصيل ثانية؟ (اختياري)';
        note.setAttribute('aria-label', 'تفاصيل إضافية');
        var send = el('a', 'btn btn--primary', 'أرسل الطلب على واتساب');
        send.target = '_blank'; send.rel = 'noopener';
        function link() {
            var msg = 'مرحباً، هذا طلب مشروعي:\n' +
                answers().map(function (a) { return '• ' + a.title + ' ' + a.value; }).join('\n') +
                (note.value.trim() ? '\nتفاصيل: ' + note.value.trim() : '');
            send.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
        }
        note.addEventListener('input', link);
        link();
        var nav = el('div', 'wz-nav');
        nav.append(button('wz-back', 'رجوع', function () { move(-1); }), send);
        pane.append(dl, note, nav);
    }
    function move(d) {
        go(at + d, d < 0);
        box.querySelector('h2').focus({ preventScroll: true });
    }
    go(0);
})();
