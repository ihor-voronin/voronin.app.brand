# Section і SectionNav

Розділи однієї довгої сторінки (акаунт, налаштування) і навігація якорями між ними.

- Заголовок сторінки `vo-h1` у `vo-page-head`, розділу `vo-h2`, картки чи групи `vo-h3`. h1 і h2 набрані шрифтом заголовків проєкту (`--font-display`), h3 завжди Onest: це вже інтерфейс.
- Між розділами 48 px (`space-7`), від заголовка розділу до вмісту 16 px. Під заголовком одне речення `vo-lead` про те, що тут і навіщо.
- Позначка біля заголовка (наприклад, `vo-tag-owner`) стоїть у `vo-cluster` разом з `h2`.
- SectionNav (`vo-toc`) — якорі, не вкладки: усі розділи лишаються на сторінці, помилки форми й пошук браузером працюють. Вкладки (Tabs) лише там, де розділи — різні подання тих самих даних.
- Від 880 px навігація стоїть зліва (`vo-with-toc`, ширина `nav-width`), липка, поточний розділ позначає «сигнальна риска» `accent` зліва. Вужче — рядок посилань над вмістом з рискою знизу, висота 40 px. Поточний розділ: `aria-current="true"`, його ставить IntersectionObserver (React-компонент робить це сам).
- Якорі не ховаються під липкою шапкою: у `vo-section` є `scroll-margin-top`.

```html
<main class="vo-page">
  <div class="vo-page-head">
    <span class="vo-eyebrow">Акаунт</span>
    <h1 class="vo-h1">Ігор Воронін</h1>
    <p class="vo-lead">Акаунт voronin.app, створений 29 листопада 2026.</p>
  </div>
  <div class="vo-with-toc">
    <nav class="vo-toc" aria-label="Розділи сторінки">
      <a href="#linked" aria-current="true">Прив'язані акаунти</a>
      <a href="#security">Пароль та безпека</a>
    </nav>
    <div>
      <section class="vo-section" id="linked" aria-labelledby="linked-h">
        <div class="vo-section-head">
          <h2 class="vo-h2" id="linked-h">Прив'язані акаунти</h2>
          <p class="vo-lead">Входьте будь-яким з них: це той самий акаунт.</p>
        </div>
        <!-- vo-rows, vo-card … -->
      </section>
    </div>
  </div>
</main>
```

React: `Section` (`id`, `title`, `lead`, `aside`), `SectionNav` (`items: [{ id, label }]`, `current`).
