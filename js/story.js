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
       
    }
    if (page === 'work.html') {
        section('قصص مشاريعنا', 'story-cases', (data.cases || []).map(function (c) {
            return '<article><h3>' + esc(c.name) + '</h3><h4>المشكلة</h4><p>' + esc(c.problem) + '</p><h4>الحل</h4><p>' + esc(c.solution) +
                '</p><h4>النتيجة</h4><p>' + esc(c.result) + '</p><div class="story-shots">' +
                (c.screens || []).map(function (src) { return '<img src="' + esc(src) + '" alt="' + esc(c.name) + '">'; }).join('') + '</div></article>';
        }));
    }
})();
