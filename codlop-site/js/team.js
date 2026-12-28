/**
 * كود لوب | صفحة فريق العمل
 * عدّل قائمة TEAM لإضافة أو تعديل الموظفين:
 *   name  : الاسم الكامل
 *   role  : المسمى الوظيفي
 *   dept  : القسم (mgmt | dev | design | sales)
 *   photo : رابط الصورة (اختياري، مثال: images/team/ahmed.jpg)
 */
(function () {
    'use strict';

    var DEPTS = {
        mgmt: 'الإدارة',
        dev: 'التطوير',
        design: 'التصميم',
        sales: 'المبيعات والدعم'
    };

    var TEAM = [
        { name: 'اسم الموظف 1', role: 'المدير التنفيذي',            dept: 'mgmt',   photo: '' },
        { name: 'اسم الموظف 2', role: 'مدير المشاريع',              dept: 'mgmt',   photo: '' },
        { name: 'اسم الموظف 3', role: 'مطور تطبيقات الجوال',        dept: 'dev',    photo: '' },
        { name: 'اسم الموظف 4', role: 'مطور Laravel',              dept: 'dev',    photo: '' },
        { name: 'اسم الموظف 5', role: 'مطور واجهات أمامية',         dept: 'dev',    photo: '' },
        { name: 'اسم الموظف 6', role: 'مصمم واجهات UI/UX',          dept: 'design', photo: '' },
        { name: 'اسم الموظف 7', role: 'مصمم جرافيك',                dept: 'design', photo: '' },
        { name: 'اسم الموظف 8', role: 'مسؤول المبيعات والدعم',      dept: 'sales',  photo: '' }
    ];

    var USER_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>';

    var grid = document.getElementById('team-grid');
    if (!grid) return;

    var count = document.getElementById('team-count');
    var chips = document.querySelectorAll('#team-filters [data-dept]');

    function esc(text) {
        return String(text).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function render() {
        grid.innerHTML = TEAM.map(function (m, i) {
            var avatar = m.photo
                ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" loading="lazy">'
                : USER_ICON;
            return '<article class="card member" data-dept="' + m.dept + '" style="--d:' + ((i % 4) * 0.08).toFixed(2) + '">' +
                '<div class="member__avatar">' + avatar + '</div>' +
                '<h3>' + esc(m.name) + '</h3>' +
                '<p class="member__role">' + esc(m.role) + '</p>' +
                '<span class="member__dept">' + DEPTS[m.dept] + '</span>' +
                '</article>';
        }).join('');
        updateCount('all');
    }

    function updateCount(filter) {
        var shown = TEAM.filter(function (m) {
            return filter === 'all' || m.dept === filter;
        }).length;
        if (count) count.textContent = 'TEAM / ' + String(shown).padStart(2, '0');
    }

    chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
            var filter = chip.getAttribute('data-dept');
            chips.forEach(function (c) {
                var active = c === chip;
                c.classList.toggle('is-active', active);
                c.setAttribute('aria-selected', String(active));
            });
            grid.querySelectorAll('.member').forEach(function (card) {
                card.hidden = !(filter === 'all' || card.getAttribute('data-dept') === filter);
            });
            updateCount(filter);
        });
    });

    render();
})();
