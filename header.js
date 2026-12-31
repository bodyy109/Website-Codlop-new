(() => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const icon = d => `<svg class="hx-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const icons = {
    'index.html': 'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
    'services.html': 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    'work.html': 'M3 8h18v12H3zM9 8V4h6v4',
    'themes.html': 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
    'about.html': 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8v.1',
    'team.html': 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20c0-4 3-6 7-6s7 2 7 6M17 5a3 3 0 010 6M18 14c3 .5 4 2.500 4 6',
    'plan.html': 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
    'contact.html': 'M3 5h18v14H3zM3 6l9 7 9-7'
  };
  const page = location.pathname.split('/').pop() || 'index.html';

  const links = [...nav.querySelectorAll('.navbar__links a:not(.navbar__mobile-cta)')];
  links.forEach(a => {
    const href = a.getAttribute('href');
    const text = a.textContent.trim();
    a.innerHTML = icon(icons[href] || icons['index.html']) + `<span>${text}</span>`;
    a.title = text;
  });

  const cta = nav.querySelector('.navbar__actions .btn');
  if (cta) cta.innerHTML = `<i class="hx-c">${icon('M5 12h14M11 6l-6 6 6 6')}</i><span><b>ابدأ مشروعك</b><small>تواصل معنا</small></span>`;

  // شريط الموبايل
  const item = a => `<a href="${a.getAttribute('href')}"${a.getAttribute('href') === page ? ' class="on"' : ''}>${a.innerHTML}</a>`;
  const main = ['index.html', 'services.html', 'work.html', 'contact.html'];
  const dock = document.createElement('div');
  dock.className = 'hx-dock';
  dock.innerHTML = `<div class="hx-more" hidden>${links.filter(a => !main.includes(a.getAttribute('href'))).map(item).join('')}</div>
    <div class="hx-bar">${links.filter(a => main.includes(a.getAttribute('href'))).map(item).join('')}
    <button type="button" aria-expanded="false">${icon('M5 12h.1M12 12h.1M19 12h.1')}<span>المزيد</span></button></div>`;
  document.body.appendChild(dock);
  const more = dock.querySelector('.hx-more');
  const btn = dock.querySelector('button');
  btn.onclick = () => {
    more.hidden = !more.hidden;
    btn.setAttribute('aria-expanded', String(!more.hidden));
  };

  const style = document.createElement('style');
  style.textContent = `
  body header#navbar, body header#navbar.is-scrolled, body header#navbar.is-hidden {
    background: transparent !important; border: 0 !important; box-shadow: none !important;
    backdrop-filter: none !important; transform: none !important; padding-top: 12px !important; }
  body header#navbar .navbar__inner {
    width: max-content !important; max-width: calc(100% - 24px); height: auto !important; gap: 12px; padding: 0 !important;
    justify-content: center; background: none !important; border: 0 !important; box-shadow: none !important; backdrop-filter: none !important; }
  body header#navbar .navbar__logo, body header#navbar .navbar__links, body header#navbar .icon-btn, body header#navbar .navbar__actions .btn {
    background: rgba(255,255,255,.88) !important; border: 1px solid #fff !important; border-radius: 999px !important;
    box-shadow: 0 14px 34px -16px rgba(1,19,63,.35) !important; backdrop-filter: blur(16px) saturate(160%); transition: padding .35s, height .35s; }
  body header#navbar .navbar__logo { display: flex; align-items: center; height: 66px; padding: 0 20px; }
  body header#navbar .navbar__links { padding: 6px !important; gap: 2px; }
  body header#navbar .navbar__links .nav-indicator { display: none !important; }
  body header#navbar .navbar__links a:not(.navbar__mobile-cta) {
    display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 60px; padding: 6px 8px !important;
    border-radius: 999px !important; font-size: 12px; color: #33415f !important; background: transparent !important; box-shadow: none !important; }
  body header#navbar .navbar__links a.is-active { background: #ececf1 !important; color: #7c3aed !important; }
  .hx-i { width: 20px !important; height: 20px !important; fill: none; stroke: currentColor; stroke-width: 1.9; }
  body header#navbar .navbar__links a span { max-height: 20px; overflow: hidden; white-space: nowrap; transition: max-height .35s, opacity .25s; }
  body header#navbar .icon-btn { width: 56px; height: 56px; }
  body header#navbar .navbar__actions .btn { display: flex; align-items: center; gap: 10px; height: 66px; padding: 0 9px 0 20px !important; color: #01133f !important; text-align: right; }
  .hx-c { position: relative; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; color: #fff; background: linear-gradient(135deg,#2563eb,#8b5cf6); }
  .hx-c::after { content: ''; position: absolute; top: 0; left: 0; width: 11px; height: 11px; border-radius: 50%; background: #22c55e; border: 2px solid #fff; }
  .btn b { display: block; font-size: 14px; line-height: 1.3; } .btn small { display: block; font-size: 11px; color: #5a6785; }

  /* يصغر مع السكرول */
  body header#navbar.hx-small .navbar__links a span { max-height: 0; opacity: 0; }
  body header#navbar.hx-small .navbar__links a:not(.navbar__mobile-cta) { min-width: 46px; padding: 10px 8px !important; }
  body header#navbar.hx-small .navbar__logo, body header#navbar.hx-small .navbar__actions .btn { height: 54px; }
  body header#navbar.hx-small .icon-btn { width: 48px; height: 48px; }
  body header#navbar.hx-small .hx-c { width: 38px; height: 38px; }
  body header#navbar.hx-small .btn small { display: none; }

  [data-theme="dark"] body header#navbar .navbar__logo, [data-theme="dark"] body header#navbar .navbar__links,
  [data-theme="dark"] body header#navbar .icon-btn, [data-theme="dark"] body header#navbar .navbar__actions .btn,
  [data-theme="dark"] .hx-bar, [data-theme="dark"] .hx-more { background: rgba(20,28,66,.9) !important; border-color: #2c3a78 !important; }
  [data-theme="dark"] body header#navbar .navbar__links a:not(.navbar__mobile-cta), [data-theme="dark"] .hx-dock a, [data-theme="dark"] .hx-dock button,
  [data-theme="dark"] body header#navbar .navbar__actions .btn { color: #ebf6ff !important; }
  [data-theme="dark"] body header#navbar .navbar__links a.is-active, [data-theme="dark"] .hx-dock a.on { background: rgba(255,255,255,.14) !important; color: #c4b5fd !important; }

  .hx-dock { display: none; }
  @media (max-width: 1200px) {
    body header#navbar .navbar__links, body header#navbar .nav-toggle, body header#navbar .navbar__actions .btn { display: none !important; }
    body header#navbar .navbar__inner { width: calc(100% - 24px) !important; justify-content: space-between; }
    body header#navbar .navbar__logo { height: 54px; }
    body header#navbar .icon-btn { width: 50px; height: 50px; }
    .hx-dock { display: block; position: fixed; z-index: 60; left: 10px; right: 10px; bottom: calc(10px + env(safe-area-inset-bottom)); max-width: 460px; margin: auto; }
    .hx-bar, .hx-more { background: rgba(255,255,255,.93); border: 1px solid #fff; box-shadow: 0 14px 34px -12px rgba(1,19,63,.4); backdrop-filter: blur(16px); }
    .hx-bar { display: flex; justify-content: space-between; padding: 6px; border-radius: 999px; }
    .hx-more { display: grid; grid-template-columns: repeat(4,1fr); margin-bottom: 8px; padding: 8px; border-radius: 26px; }
    .hx-more[hidden] { display: none; }
    .hx-dock a, .hx-dock button { display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 60px; padding: 6px 4px; border: 0; background: none; border-radius: 999px; font: inherit; font-size: 11px; color: #33415f; }
    .hx-dock a.on { background: #ececf1; color: #7c3aed; }
    body { padding-bottom: 86px !important; }
  }
  /* مسافات أوسع وخط ثمانية */
  @font-face { font-family: 'TH Nav'; src: url('fonts/thmanyahserifdisplay-Medium.woff2') format('woff2'); font-display: swap; }
  body header#navbar, body header#navbar a, body header#navbar b, body header#navbar small, .hx-dock, .hx-dock a, .hx-dock button {
    font-family: 'Thmanyah Sans', 'TH Nav', sans-serif !important; }
  body header#navbar .navbar__inner { gap: 16px; }
  body header#navbar .navbar__links { padding: 8px 14px !important; gap: 10px; }
  body header#navbar .navbar__links a:not(.navbar__mobile-cta) { min-width: 78px; padding: 8px 14px !important; gap: 5px; font-size: 15px; }
  body header#navbar .navbar__links a span { max-height: 26px; }
  .hx-i { width: 22px !important; height: 22px !important; }
  body header#navbar .btn b { font-size: 16px; } body header#navbar .btn small { font-size: 13px; }
  .hx-dock a, .hx-dock button { font-size: 13px; }
  @media (min-width: 1201px) and (max-width: 1450px) {
    body header#navbar .navbar__inner { gap: 8px; }
    body header#navbar .navbar__links { padding: 8px !important; gap: 4px; }
    body header#navbar .navbar__links a:not(.navbar__mobile-cta) { min-width: 62px; padding: 8px !important; font-size: 14px; }
    body header#navbar .navbar__logo { padding: 0 14px; }
    body header#navbar .btn small { display: none; }
  }
  /* يصغر مع السكرول */
  body header#navbar.hx-small .navbar__links a span { max-height: 0; }
  body header#navbar.hx-small .navbar__links a:not(.navbar__mobile-cta) { min-width: 56px; padding: 11px 12px !important; }
`;
  document.head.appendChild(style);

  const shrink = () => nav.classList.toggle('hx-small', scrollY > 60);
  addEventListener('scroll', shrink, { passive: true });
  shrink();

  // رفع زر الواتساب العايم فوق الشريط
  if (innerWidth <= 1200) {
    document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
      if (getComputedStyle(a).position === 'fixed') a.style.bottom = '96px';
    });
  }
})();
