# Table, Avatar, Breadcrumbs

- Table (`vo-table` у `vo-table-wrap`): дані, які порівнюють по стовпцях. Заголовки 13 px `ink-muted`, рядки розділені `line`, наведення — `surface-raised`. Числа праворуч з `vo-num` (табличні цифри). Обгортка прокручується вбік на вузькому екрані й не розширює сторінку (`contain: inline-size`): ширину вона бере від батька, тож у рядку flex їй потрібен `flex: 1`. Списки з однією дією на рядок — це Rows, не таблиця.
- Таблиця на телефон (`vo-table-fit` на `table`): до 480 px клітинки тісніші, шрифт 14 px — таблиця з назвою й трьома числами вміщається на 360 px без прокрутки. Другорядний стовпець, без якого рядок зрозумілий, — `vo-hide-sm` на `th` і всіх його `td`: на телефоні його нема. Ховаємо похідне (відсоток, коли поруч обидва числа), не головне.
- Таблиця з полями (`vo-table-stack` на `vo-table-wrap`): рядки, у яких поля вводу (список справ у налаштуваннях), до 720 px стають картками, бо в стовпцях поле назви стискається до двох літер. У кожному `td` — `data-label` з назвою стовпця: на картці вона стоїть над значенням (13 px `ink-muted`), а `thead` ховається. Перша клітинка — заголовок картки на всю ширину; `vo-td-wide` — ще одна клітинка на всю ширину (довгий `vo-select`); `vo-td-inline` — перемикач чи прапорець в один рядок із підписом ліворуч. Решта клітинок — по дві в ряд (числа). Поля й `vo-select` на картці — на всю ширину й від 44 px заввишки; `min-width` інлайн-стилем на полі не ставимо, бо він переможе. Для даних без полів — `vo-table-fit`, не це.
- Thumb (`img.vo-thumb`, 24 px, `radius-sm` проєкту): маленьке зображення речі — чемпіон, предмет, аугмент. Назва — в `alt` (і `title`, якщо поруч нема тексту). Кілька поспіль — у `span.vo-thumbs`. З назвою в клітинці — обгортка `span.vo-thumb-label`: зображення ліворуч, назва переноситься поруч, а не під ним. Коли зображень кілька (білд), назву можна сховати на телефоні (`vo-hide-sm`): вона лишається в `alt`. Не для людей: людина — це Avatar.
- Avatar (`vo-avatar`, `-sm` 24, 32, `-lg` 48): фото чи дві літери імені, форма — `radius-md` проєкту. Має `aria-label` з ім'ям або стоїть поруч з ім'ям текстом.
- Breadcrumbs (`vo-crumbs`): шлях на глибоких сторінках, розділювач «/» кольору `field-line`, поточна сторінка `aria-current="page"`.

```html
<div class="vo-table-wrap">
  <table class="vo-table">
    <thead><tr><th>Персонаж</th><th class="vo-num">Рівень</th></tr></thead>
    <tbody><tr><td>Еліра Тінь</td><td class="vo-num">5</td></tr></tbody>
  </table>
</div>

<div class="vo-table-wrap">
  <table class="vo-table vo-table-fit">
    <thead><tr><th>Чемпіон</th><th class="vo-num">Програли</th><th class="vo-num">Виграли</th><th class="vo-num vo-hide-sm">Програш</th></tr></thead>
    <tbody><tr><td><span class="vo-thumb-label"><img class="vo-thumb" src="/static/champ/Jinx.png" alt=""><span>Джинкс</span></span></td><td class="vo-num">7</td><td class="vo-num">2</td><td class="vo-num vo-hide-sm">78 %</td></tr></tbody>
  </table>
</div>
<div class="vo-table-wrap vo-table-stack">
  <table class="vo-table">
    <thead><tr><th>Справа</th><th>Сфера</th><th class="vo-num">Бали</th><th class="vo-num">На день</th><th>Активна</th></tr></thead>
    <tbody><tr>
      <td data-label="Справа"><input class="vo-input" name="t1-title" value="20 сторінок книжки" aria-label="Назва справи"></td>
      <td class="vo-td-wide" data-label="Сфера"><select class="vo-select" name="t1-sphere" aria-label="Сфера"><option>Розум</option></select></td>
      <td class="vo-num" data-label="Бали"><input class="vo-input vo-input-mono" name="t1-points" value="15" inputmode="numeric" aria-label="Бали"></td>
      <td class="vo-num" data-label="На день"><input class="vo-input vo-input-mono" name="t1-per" value="1" inputmode="numeric" aria-label="На день"></td>
      <td class="vo-td-inline" data-label="Активна"><input class="vo-switch" type="checkbox" role="switch" name="t1-on" checked aria-label="Активна"></td>
    </tr></tbody>
  </table>
</div>
<ol class="vo-crumbs" aria-label="Шлях"><li><a href="/">Персонажі</a></li><li><span aria-current="page">Еліра Тінь</span></li></ol>
```

React: `Avatar` (`name`, `src`, `size`).
