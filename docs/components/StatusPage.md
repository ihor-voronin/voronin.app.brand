# StatusPage

Сторінка помилки (400–504) чи «сервіс оновлюється». Правила, коди й хто що віддає — `docs/guide/errors.md`; готові файли для кожного сервісу — `pages/<slug>/<code>.html`.

- `<body class="vo-status-page">`: шапка, вміст, підпис — сітка на всю висоту екрана.
- Шапка: `vo-header` лише з `vo-header-brand` (знак проєкту 28 px, slug, `.voronin.app`), без меню.
- Вміст `vo-status-main`: колонка до 600 px по лівому краю, зверху відступ 14 % висоти екрана.
- `vo-signal` + `vo-signal-still` (4xx), `vo-signal-broken` (5xx), `vo-signal-live` (оновлення: відрізок `accent` біжить, з `prefers-reduced-motion` стоїть).
- `vo-eyebrow` з кодом («Помилка 404», «Оновлення»), `vo-h1` — що сталося, `vo-lead` — що робити.
- `vo-actions`: перша дія `vo-btn-primary`, решта `vo-btn-secondary`. На сторінці оновлення дій немає.
- `vo-status-check` (`role="status"`): спінер і «Перевіряємо, чи сервіс уже працює, минуло 0:12» на сторінках з автоповтором.
- `vo-status-details`: адреса, час, ідентифікатор запиту (лише 500) моноширинним під лінією `line`.
- Футер `vo-footer vo-footer-sig`.

```html
<body class="vo-status-page">
  <header class="vo-header">
    <a class="vo-header-brand" href="/"><img src="/icon.svg" alt="" width="28" height="28"><span class="vo-header-name">dnd</span><span class="vo-header-domain">.voronin.app</span></a>
  </header>
  <main class="vo-status-main">
    <div class="vo-signal vo-signal-still" aria-hidden="true"></div>
    <p class="vo-eyebrow">Помилка 404</p>
    <h1 class="vo-h1">Цієї сторінки немає в книзі</h1>
    <p class="vo-lead">Можливо, посилання застаріло або в адресі помилка.</p>
    <div class="vo-actions"><a class="vo-btn vo-btn-primary" href="/">На головну</a><button class="vo-btn vo-btn-secondary" type="button">Назад</button></div>
    <dl class="vo-status-details"><dt>Адреса</dt><dd>/kb/spells/fireballl</dd><dt>Час</dt><dd>30.11.2026, 10:45</dd></dl>
  </main>
  <footer class="vo-footer vo-footer-sig">…</footer>
</body>
```
