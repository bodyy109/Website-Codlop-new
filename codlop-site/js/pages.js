/**
 * كود لوب | سكربت الصفحات الداخلية
 * - فلترة الأعمال والثيمات
 * - التحقق من نموذج التواصل وتجهيز رسالة واتساب
 */
(function () {
    'use strict';

    /* ---------- 1. فلترة الأعمال والثيمات ---------- */
    document.querySelectorAll('[data-filter-target]').forEach(function (bar) {
        var items = document.querySelectorAll(bar.getAttribute('data-filter-target'));
        var chips = bar.querySelectorAll('[data-filter]');

        chips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                var filter = chip.getAttribute('data-filter');

                chips.forEach(function (c) {
                    var active = c === chip;
                    c.classList.toggle('is-active', active);
                    c.setAttribute('aria-selected', String(active));
                });

                items.forEach(function (item) {
                    var show = filter === 'all' || item.getAttribute('data-cat') === filter;
                    item.hidden = !show;
                });
            });
        });
    });

    /* ---------- 2. نموذج التواصل ---------- */
    var form = document.getElementById('contact-form');
    if (!form) return;

    var status = form.querySelector('.form-status');
    var WHATSAPP = '966558706532';

    function setError(field, invalid) {
        field.classList.toggle('is-error', invalid);
    }

    function isValidPhone(value) {
        return /^[0-9+\s]{9,15}$/.test(value.trim());
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = form.elements['name'];
        var phone = form.elements['phone'];
        var email = form.elements['email'];
        var type = form.elements['type'];
        var details = form.elements['details'];

        var nameField = name.closest('.field');
        var phoneField = phone.closest('.field');
        var emailField = email.closest('.field');

        var nameBad = name.value.trim().length < 3;
        var phoneBad = !isValidPhone(phone.value);
        var emailBad = email.value.trim() !== '' && !/^\S+@\S+\.\S+$/.test(email.value.trim());

        setError(nameField, nameBad);
        setError(phoneField, phoneBad);
        setError(emailField, emailBad);

        if (nameBad || phoneBad || emailBad) {
            status.classList.remove('is-visible');
            var firstBad = form.querySelector('.field.is-error input, .field.is-error select, .field.is-error textarea');
            if (firstBad) firstBad.focus();
            return;
        }

        // تجهيز رسالة واتساب جاهزة بالبيانات
        var message = 'مرحباً، أنا ' + name.value.trim() +
            '\nالجوال: ' + phone.value.trim() +
            (email.value.trim() ? '\nالبريد: ' + email.value.trim() : '') +
            '\nنوع المشروع: ' + (type.value || 'غير محدد') +
            (details.value.trim() ? '\nالتفاصيل: ' + details.value.trim() : '');

        var link = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message);

        status.innerHTML = 'تم تجهيز طلبك. أرسله لنا عبر <a href="' + link + '" target="_blank" rel="noopener">واتساب</a> وهنرد عليك في أقرب وقت.';
        status.classList.add('is-visible');
        form.reset();
    });

    // إزالة علامة الخطأ أثناء الكتابة
    form.querySelectorAll('input, select, textarea').forEach(function (el) {
        el.addEventListener('input', function () {
            var field = el.closest('.field');
            if (field) field.classList.remove('is-error');
        });
    });
})();
