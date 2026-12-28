/** نافذة ترحيبية تظهر مرة واحدة لكل زائر */
(function () {
    'use strict';
    var KEY = 'codlop-popup-seen-2';
    try { if (localStorage.getItem(KEY)) return; } catch (e) {}
    var d = document.createElement('dialog');
    if (!d.showModal) return;
    d.className = 'welcome';
    d.setAttribute('aria-labelledby', 'welcome-title');
    d.innerHTML = '<div class="welcome__body"><h2 id="welcome-title" tabindex="-1" autofocus>اطلب مشروعك بكل سهولة</h2>' +
        '<p>جاوب على أسئلة بسيطة، واختر المميزات اللي تحتاجها، وأرسل طلبك كامل على واتساب.</p>' +
        '<a class="btn btn--primary" href="plan.html">خطّط مشروعك</a>' +
        '<form method="dialog"><button>أتصفح الموقع أول</button></form></div>';
    document.body.appendChild(d);
    function seen() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }
    d.addEventListener('close', seen);
    d.querySelector('a').addEventListener('click', seen);
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    setTimeout(function () { d.showModal(); }, 1200);
})();
