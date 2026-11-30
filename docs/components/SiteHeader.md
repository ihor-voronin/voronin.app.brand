# SiteHeader

Шапка кожного сервісу сім'ї: знак проєкту 28 px, назва, `.voronin.app` моноширинним, пункти меню, акаунт.

- Висота `header-height` (56 px), тло `bg`, лінія `line` знизу. Липка (`vo-header-sticky`) на довгих сторінках.
- Знак: `assets/projects/<slug>/icon.svg` (на id і voronin.app — IV, `assets/icons/iv-app-icon.svg`). Назва — slug піддомену Onest 600 (`dnd`, `id`), за нею `.voronin.app` (`vo-header-domain`), який ховається вже 640 px.
- Меню `vo-nav`: сторінки сервісу. Поточна — `aria-current="page"`, текст `ink` і «сигнальна риска» `accent` знизу.
- Праворуч `vo-header-end`: аватар (`vo-avatar`) з меню акаунта чи кнопка «Увійти» (веде на id.voronin.app).

```html
<header class="vo-header vo-header-sticky">
  <a class="vo-header-brand" href="/">
    <img src="/static/icon.svg" alt="" width="28" height="28">
    <span class="vo-header-name">dnd</span><span class="vo-header-domain">.voronin.app</span>
  </a>
  <nav class="vo-nav" aria-label="Розділи сайту">
    <a href="/characters" aria-current="page">Персонажі</a>
    <a href="/rules">Правила</a>
  </nav>
  <div class="vo-header-end"><a class="vo-btn vo-btn-secondary vo-btn-sm" href="https://id.voronin.app/">Увійти</a></div>
</header>
```

React: `SiteHeader` (`name`, `domain`, `mark` — URL чи елемент, `links: [{ label, href, current }]`, `end`, `sticky`).
