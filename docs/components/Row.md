# Rows і Row

Список однотипних рядків в одній рамці: способи входу, ролі в сервісах, захист акаунта, файли. Ширший родич MethodRow.

- `vo-rows` — одна рамка `line`, `radius-lg`, тло `surface`; рядки розділені лінією `line`. Не кладіть кожен рядок в окрему картку: група читається як один список.
- Рядок: `vo-row-lead` (значок чи знак сервісу 20 px), `vo-row-main` (назва `vo-row-title` + опис `vo-row-text` чи значення моноширинним `vo-row-detail`), `vo-row-end` (стан і дія).
- Стан у `vo-row-end` — `vo-status` словами: «Прив'язано» (`vo-status-ok`), «2 ключі», «Не налаштовано» (`vo-status-off`, порожня крапка).
- Дія: кнопка `vo-btn-sm` (`secondary` — додати, `ghost` — прибрати), якщо вона змінює щось тут; посилання `vo-link`, якщо веде деінде («Керувати в консолі»).
- Значки: Google, Telegram, Discord — лише їхні офіційні знаки. Ключі доступу — ключ, двофакторна автентифікація — щит, пароль — замок (Lucide, штрих 1.75). Сервіс — його favicon з `assets/projects/<slug>/favicon-32.svg`.
- Ролі: назва рядка — назва сервісу, `vo-row-detail` — його адреса, у `vo-row-end` — `vo-tags` з `vo-tag`. Без ролей: `vo-tag-quiet` «Звичайний користувач». Ключі ролей з сервісу (`gm`, `player`) показуйте людською назвою, якщо вона є; інакше ключ у `vo-tag vo-tag-quiet` моноширинним.
- Рядок-посилання: `<a class="vo-row">` усередині `<li>`; обраний: `aria-current="true"` (тло `accent-soft`, риска `accent` зліва).
- Рядок-посилання з іншими діями всередині (`vo-row-link` на `li.vo-row`): коли весь рядок відкриває одне (картку в каталозі), а в ньому є ще посилання чи кнопка (автор, «До бібліотеки»). `a` не можна вкладати в `a`, тому посилання — сама назва: `<a class="vo-row-title" href>` (чи `a` всередині `vo-row-title`, якщо назва — заголовок). Його накладка вкриває весь рядок: натиск будь-де відкриває картку, кільце фокусу обводить увесь рядок, під курсором тло `surface-raised`. Будь-які інші `a`, `button`, поля всередині лежать над накладкою й натискаються окремо; посилання в `vo-row-text` / `vo-row-detail` мають вищу ціль (по 6 px згори й знизу). Читач екрана чує одне посилання — назву, тож у назві мусить бути все, що потрібно, щоб зрозуміти, куди воно веде. Обраний — так само `aria-current="true"` на `li`.
- На вузькому екрані (до 520 px) `vo-row-end` переходить на другий рядок під назвою.

```html
<ul class="vo-rows" aria-label="Захист акаунта">
  <li class="vo-row">
    <span class="vo-row-lead" aria-hidden="true"><!-- key icon --></span>
    <span class="vo-row-main">
      <span class="vo-row-title">Ключі доступу</span>
      <span class="vo-row-text">Вхід відбитком чи обличчям, без пароля.</span>
    </span>
    <span class="vo-row-end">
      <span class="vo-status vo-status-off">Не налаштовано</span>
      <a class="vo-link" href="/ui/console/users/me">Керувати в консолі</a>
    </span>
  </li>
  <li class="vo-row">
    <span class="vo-row-lead"><img src="/static/projects/dnd/favicon-32.svg" alt=""></span>
    <span class="vo-row-main">
      <span class="vo-row-title">Лист персонажа</span>
      <span class="vo-row-detail">dnd.voronin.app</span>
    </span>
    <span class="vo-row-end"><ul class="vo-tags"><li class="vo-tag vo-tag-accent">Майстер</li></ul></span>
  </li>
</ul>
```

```html
<ul class="vo-rows" aria-label="Чари">
  <li class="vo-row vo-row-link">
    <span class="vo-row-main">
      <a class="vo-row-title" href="/spells/fire-arrow">Вогняна стріла</a>
      <span class="vo-row-text">Чар 1 рівня · автор <a class="vo-link" href="/u/elira">Еліра</a></span>
    </span>
    <span class="vo-row-end"><button class="vo-btn vo-btn-sm vo-btn-secondary" type="button">До бібліотеки</button></span>
  </li>
</ul>
```

React: `Rows` (`label`) і `Row` (`title`, `text`, `detail`, `lead`, `end`, `href`, `current`, `stretch`). `href` без `stretch` — увесь рядок `<a>` (у `end` тоді не має бути посилань і кнопок); `href` зі `stretch` — `vo-row-link`, посиланням стає назва, а `end` і `text` можуть мати свої дії.
