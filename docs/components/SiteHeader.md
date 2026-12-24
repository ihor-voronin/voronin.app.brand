# SiteHeader

Шапка кожного сервісу сім'ї: знак проєкту 28 px, назва, `.voronin.app` моноширинним, пункти меню, акаунт.

- Висота `header-height` (56 px), тло `bg`, лінія `line` знизу. Липка (`vo-header-sticky`) на довгих сторінках.
- Знак: `assets/projects/<slug>/icon.svg` (на id і voronin.app — IV, `assets/icons/iv-app-icon.svg`). Назва — slug піддомену Onest 600 (`dnd`, `id`), за нею `.voronin.app` (`vo-header-domain`), який ховається вже на 640 px.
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

**Багато пунктів на телефоні — `vo-header-stack`.** Від 3 пунктів меню на телефоні (до 480 px) `vo-nav` переходить у другий ряд на всю ширину під знаком і акаунтом, пункти ділять ширину порівну, ряд 44 px з лінією `line` зверху. На ширших екранах — звичайна шапка. Прокручування меню вбік не лишаємо: прихований пункт ніхто не знайде. П'ять коротких пунктів («Зараз · Графік · Тривоги · Тиждень · Квест») влазять від 360 px; вужче пункти втрачають бічні відступи (4 px замість 8). Шостий пункт у ряд не додаємо — він іде в меню акаунта.

Праворуч на телефоні — лише аватар: «Вийти» й особисте («Мої сповіщення», налаштування) — у меню акаунта (`vo-menu`), не кнопками в шапці. У Telegram Mini App пункту «Вийти» нема: Mini App входить заново при кожному відкритті. Якщо в меню, крім «Вийти», нічого — `vo-header-end` у Mini App не рендеримо зовсім. Сервер без фреймворку відкриває його через Popover API: кнопка-аватар з `popovertarget`, меню `vo-menu vo-header-menu` з `popover` — воно стає під шапкою біля правого краю.

```html
<header class="vo-header vo-header-sticky vo-header-stack">
  <a class="vo-header-brand" href="/">
    <img src="/static/icon.svg" alt="" width="28" height="28">
    <span class="vo-header-name">home</span><span class="vo-header-domain">.voronin.app</span>
  </a>
  <nav class="vo-nav" aria-label="Розділи">
    <a href="/" aria-current="page">Зараз</a><a href="/schedule">Графік</a><a href="/alerts">Тривоги</a><a href="/week">Тиждень</a>
  </nav>
  <div class="vo-header-end">
    <button class="vo-avatar" type="button" popovertarget="account-menu" aria-label="Меню акаунта: Ігор">І</button>
    <ul class="vo-menu vo-header-menu" id="account-menu" popover>
      <li><a class="vo-menu-item" href="/me">Мої сповіщення</a></li>
      <li><hr class="vo-menu-sep"></li>
      <li><form method="post" action="/logout"><button class="vo-menu-item" type="submit">Вийти</button></form></li>
    </ul>
  </div>
</header>
```

React: `SiteHeader` (`name`, `domain`, `mark` — URL чи елемент, `links: [{ label, href, current }]`, `end`, `sticky`).
