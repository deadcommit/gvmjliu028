/**
 * Единая шапка сайта — Справочный центр Т-Возврата
 *
 * Подключается во всех HTML-файлах:
 *   <div id="site-header" data-title="📘 Мануал"></div>
 *   <script src="header.js"></script>
 *
 * Атрибуты:
 *   data-title   — правый заголовок раздела (с эмодзи), обязателен
 *   data-updated — дата обновления, только для index.html (например "13 марта 2026")
 *
 * Чтобы изменить имя команды, дату или стиль — правь только этот файл.
 */
(function () {
  var el = document.getElementById('site-header');
  if (!el) return;

  var title   = el.getAttribute('data-title') || '';
  var updated = el.getAttribute('data-updated') || '';

  /* ── CSS ── */
  var style = document.createElement('style');
  style.textContent =
    '.header-wrap {' +
      'max-width:900px;margin:36px auto 0;padding:0 20px;' +
    '}' +
    '.header {' +
      'background:var(--yellow);border-radius:18px;padding:20px 32px;' +
      'display:flex;align-items:center;height:80px;' +
      'box-shadow:0 4px 20px rgba(255,221,45,0.35);' +
    '}' +
    '.header-left{flex:1;}' +
    '.header-divider{' +
      'width:1px;height:40px;background:rgba(0,0,0,0.15);' +
      'margin:0 32px;flex-shrink:0;' +
    '}' +
    '.header-right{text-align:right;}' +
    '.header .sector-label{' +
      'font-size:11px;font-weight:700;text-transform:uppercase;' +
      'letter-spacing:2px;color:var(--gray-medium);margin-bottom:2px;' +
    '}' +
    '.header h1{' +
      'font-size:22px;font-weight:800;color:var(--gray-dark);letter-spacing:-0.5px;' +
    '}' +
    '.header .right-title{' +
      'font-size:16px;font-weight:800;color:var(--gray-dark);letter-spacing:-0.3px;' +
    '}' +
    '.header-updated{' +
      'font-size:12px;font-weight:700;color:var(--gray-medium);' +
      'white-space:nowrap;flex-shrink:0;margin:0 32px;' +
    '}' +
    '@media(max-width:600px){' +
      '.header h1{font-size:18px;}' +
      '.header .right-title{font-size:14px;}' +
    '}';
  document.head.appendChild(style);

  /* ── HTML ── */
  var center = updated
    ? '<div class="header-updated">Обновлено: ' + updated + '</div><div class="header-divider"></div>'
    : '<div class="header-divider"></div>';

  el.innerHTML =
    '<div class="header-wrap">' +
      '<div class="header">' +
        '<div class="header-left">' +
          '<div class="sector-label">Сектор обслуживания</div>' +
          '<h1>Команда Елены Виниченко</h1>' +
        '</div>' +
        center +
        '<div class="header-right">' +
          '<div class="sector-label">Т-Возврат</div>' +
          '<div class="right-title">' + title + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
})();
