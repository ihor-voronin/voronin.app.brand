# Tabs і Segmented

Перемикання подань на місці, без переходу на іншу сторінку.

- Tabs (`vo-tabs`, `vo-tab`, `vo-tabpanel`): різні набори тих самих даних («Мої», «Спільні», «Архів»). Обрана — `aria-selected="true"`, текст `ink`, риска `accent` знизу. Число поруч — `vo-tab-count`. Стрілки ←/→, Home, End переходять між вкладками (React-компонент робить це сам; у HTML додайте обробник).
- Вкладки-посилання: коли кожна вкладка — окрема сторінка зі своєю адресою (`/fame` і `/fame/shame`), це `nav.vo-tabs` з `a.vo-tab`, обрана — `aria-current="page"`. Без `role="tablist"`, без `vo-tabpanel` і без обробника стрілок: це навігація, сервер малює лише свою сторінку. Працює без JS, кожну вкладку індексують окремо.
- Для розділів однієї сторінки беріть не вкладки, а SectionNav (`vo-toc`), для сторінок сайту — меню шапки (`vo-nav`).
- Segmented (`vo-seg`): 2–4 короткі варіанти одного налаштування («Список» / «Таблиця»). Обраний — `aria-pressed="true"`, тло `surface-raised` і риска `accent` знизу.
- Segmented з посилань: коли вибір міняє адресу сторінки (фільтр періоду «Тиждень / Місяць / Усе»), сегменти — `a` з `href`, обраний — `aria-current="true"` (чи `"page"`). Працює без JS, і пошуковик проходить кожен варіант.

```html
<div class="vo-tabs" role="tablist" aria-label="Персонажі">
  <button class="vo-tab" role="tab" aria-selected="true" aria-controls="p-mine" id="t-mine" type="button">Мої <span class="vo-tab-count">3</span></button>
  <button class="vo-tab" role="tab" aria-selected="false" tabindex="-1" type="button">Архів</button>
</div>
<div class="vo-tabpanel" role="tabpanel" id="p-mine" aria-labelledby="t-mine" tabindex="0">…</div>

<nav class="vo-tabs" aria-label="Слава і ганьба">
  <a class="vo-tab" href="/fame" aria-current="page">Слава</a>
  <a class="vo-tab" href="/fame/shame">Ганьба</a>
</nav>

<div class="vo-seg" role="group" aria-label="Вигляд">
  <button type="button" aria-pressed="true">Список</button>
  <button type="button" aria-pressed="false">Таблиця</button>
</div>

<div class="vo-seg" role="group" aria-label="Період">
  <a href="?period=week" aria-current="true">Тиждень</a>
  <a href="?period=month">Місяць</a>
  <a href="?period=all">Усе</a>
</div>
```

React: `Tabs` (`tabs: [{ id, label, count, content }]`, `value`, `onChange`, `label`).
