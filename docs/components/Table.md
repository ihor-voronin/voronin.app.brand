# Table, Avatar, Breadcrumbs

- Table (`vo-table` у `vo-table-wrap`): дані, які порівнюють по стовпцях. Заголовки 13 px `ink-muted`, рядки розділені `line`, наведення — `surface-raised`. Числа праворуч з `vo-num` (табличні цифри). Обгортка прокручується вбік на вузькому екрані. Списки з однією дією на рядок — це Rows, не таблиця.
- Avatar (`vo-avatar`, `-sm` 24, 32, `-lg` 48): фото чи дві літери імені, форма — `radius-md` проєкту. Має `aria-label` з ім'ям або стоїть поруч з ім'ям текстом.
- Breadcrumbs (`vo-crumbs`): шлях на глибоких сторінках, розділювач «/» кольору `field-line`, поточна сторінка `aria-current="page"`.

```html
<div class="vo-table-wrap">
  <table class="vo-table">
    <thead><tr><th>Персонаж</th><th class="vo-num">Рівень</th></tr></thead>
    <tbody><tr><td>Еліра Тінь</td><td class="vo-num">5</td></tr></tbody>
  </table>
</div>
<ol class="vo-crumbs" aria-label="Шлях"><li><a href="/">Персонажі</a></li><li><span aria-current="page">Еліра Тінь</span></li></ol>
```

React: `Avatar` (`name`, `src`, `size`).
