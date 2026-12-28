(function () {
    'use strict';
    var data = window.CODLOP || {};
    var footer = document.querySelector('footer');
    var page = location.pathname.split('/').pop() || 'index.html';
    function esc(t) { var d = document.createElement('div'); d.textContent = t || ''; return d.innerHTML.replace(/"/g, '&quot;'); }
    function section(title, cls, items) {
        if (!items.length || !footer) return;
        var s = document.createElement('section');
        s.className = 'page-section';
        s.innerHTML = '<div class="container"><h2 class="story-title">' + title + '</h2><div class="' + cls + '">' + items.join('') + '</div></div>';
        footer.parentNode.insertBefore(s, footer);
    }
    if (page === 'index.html') {
        section('كيف نشتغل', 'story-grid', [
            ['1. أول مكالمة', 'نسمع فكرتك ونفهم نشاطك.', 'ملخص المتطلبات'],
            ['2. الاتفاق', 'نحدد نطاق الشغل والمدة والتكلفة.', 'عرض مفصّل'],
            ['3. التصميم', 'نصمم الشاشات وتعتمدها قبل البرمجة.', 'تصميم الواجهات'],
            ['4. التطوير', 'نبرمج ونراجع معك أول بأول.', 'نسخ للتجربة'],
            ['5. الإطلاق والدعم', 'ننشر المنتج ونتابعه معك.', 'المنتج شغّال']
        ].map(function (x) { return '<article><h3>' + x[0] + '</h3><p>' + x[1] + '</p><small>تستلم: ' + x[2] + '</small></article>'; }));
        section('وش قالوا عملاؤنا', 'story-grid', (data.reviews || []).map(function (r) {
            return '<figure><img src="' + esc(r.logo) + '" alt=""><blockquote>' + esc(r.quote) + '</blockquote><figcaption>' + esc(r.name) + '</figcaption></figure>';
        }));
    }
    if (page === 'about.html') {
        section('رحلتنا', 'story-line', (data.timeline || []).map(function (t) {
            return '<article><h3>' + esc(t.year) + '</h3><p>' + esc(t.text) + '</p></article>';
        }));
    }
    if (page === 'work.html') {
        section('قصص مشاريعنا', 'story-cases', (data.cases || []).map(function (c) {
            return '<article><h3>' + esc(c.name) + '</h3><h4>المشكلة</h4><p>' + esc(c.problem) + '</p><h4>الحل</h4><p>' + esc(c.solution) +
                '</p><h4>النتيجة</h4><p>' + esc(c.result) + '</p><div class="story-shots">' +
                (c.screens || []).map(function (src) { return '<img src="' + esc(src) + '" alt="' + esc(c.name) + '">'; }).join('') + '</div></article>';
        }));
    }
})();
