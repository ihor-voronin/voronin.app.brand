# Toast, EmptyState, Spinner, Skeleton, Progress

Як сервіс каже, що сталося, чого бракує і що триває.

- Notice (окремий документ) — для того, що треба прочитати на місці: помилка форми, попередження. Toast — коротке підтвердження щойно зробленого: «Пароль змінено.», «Персонажа видалено.» з дією «Повернути». Тост зникає сам через 5 с, якщо в ньому немає дії; помилок тостом не показуйте.
- Toast: `<ul class="vo-toasts" aria-live="polite">` унизу посередині, у ньому `<li class="vo-toast">`; стан — `vo-status` без слова поруч з текстом, що вже каже результат.
- EmptyState (`vo-empty`): значок 32 px, `vo-h3` що бракує, одне речення, одна основна дія. «Ще немає персонажів» + «Створити персонажа», не «Тут поки порожньо».
- Spinner (`vo-spinner`, `role="status"`, `aria-label`): дія до кількох секунд. Кнопка, що чекає відповіді, — `aria-busy="true"` на `vo-btn` (ширина лишається, текст ховається, підпис зміниться на «Зберігаємо»).
- Skeleton (`vo-skel`): місце під вміст, що вантажиться, у формі цього вмісту. Пульсує лише без `prefers-reduced-motion`.
- Progress (`<progress class="vo-progress">`): відома тривалість (завантаження файлу). Смуга 6 px без заокруглень, заливка `accent`.

```html
<ul class="vo-toasts" aria-live="polite">
  <li class="vo-toast" role="status"><span class="vo-status vo-status-ok"></span><span class="vo-toast-text">Пароль змінено.</span></li>
</ul>
<div class="vo-empty">
  <h3 class="vo-h3">Ще немає персонажів</h3>
  <p class="vo-lead">Створіть першого: майстер-клас проведе крок за кроком.</p>
  <div class="vo-actions"><a class="vo-btn vo-btn-primary" href="/new">Створити персонажа</a></div>
</div>
```

React: `Toast` (`tone`, `action`), `EmptyState` (`title`, `text`, `icon`, `action`), `Spinner` (`label`, `size`).
