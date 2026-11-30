# Dialog і Menu

Dialog — питання, яке зупиняє роботу: підтвердження незворотної дії, коротка форма. Menu — список дій з одним об'єктом.

- Dialog: рідний `<dialog class="vo-dialog">`, відкривається `showModal()`, закривається Esc і кліком по затемненню (`scrim`). Ширина до 480 px, тло `surface`, `radius-lg`, тінь `shadow-card`.
- Заголовок — питання з назвою об'єкта: «Видалити Еліру Тінь?». Тіло каже, що саме станеться і чи можна це повернути. Не «Ви впевнені?».
- Кнопки праворуч: дія останньою, «Скасувати» (`ghost`) перед нею. Незворотна дія — `vo-btn-danger` з точним дієсловом: «Видалити назавжди», «Об'єднати акаунти». На телефоні кнопки на всю ширину, дія зверху.
- Menu (`vo-menu`, `vo-menu-item`): тло `surface-raised`, пункти 40 px. Небезпечний пункт — `vo-menu-item-danger`, останнім, після `vo-menu-sep`. Підпис групи — `vo-menu-label`. Позиціонує й відкриває меню сам сервіс (popover, Floating UI).

```html
<dialog class="vo-dialog" aria-labelledby="del-h">
  <div class="vo-dialog-head"><h2 class="vo-h2" id="del-h">Видалити Еліру Тінь?</h2></div>
  <div class="vo-dialog-body"><p>Лист, інвентар і нотатки зникнуть. Повернути їх буде неможливо.</p></div>
  <div class="vo-dialog-actions">
    <button class="vo-btn vo-btn-ghost" type="button" value="cancel">Скасувати</button>
    <button class="vo-btn vo-btn-danger" type="button">Видалити назавжди</button>
  </div>
</dialog>
```

React: `Dialog` (`open`, `onClose`, `title`, `lead`, `actions`).
