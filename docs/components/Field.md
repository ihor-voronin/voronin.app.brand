# Field

Поле вводу з підписом, підказкою й помилкою: текст, пароль (з кнопкою «показати»), багаторядковий текст, список. Поруч: Checkbox, Radio, Switch.

- Пропси React: `label`, `note` («необов'язково»), `hint`, `error`, `as` (`input` | `textarea` | `select`), `options`, `type`, `mono` і будь-який атрибут поля. `type="password"` сам додає кнопку «Показати пароль».
- Порядок під полем: спершу помилка (`vo-error`, колір `danger` зі значком), потім підказка (`vo-hint`). Обидві пов'язані з полем через `aria-describedby`, поле з помилкою має `aria-invalid="true"` і червону рамку.
- Поле: висота `control-height`, тло `surface-raised`, рамка `field-line`, радіус `radius-md`, шрифт 16 px (щоб iOS не збільшував сторінку). Фокус: 2 px `focus-ring` з відступом 2 px.
- Лише для читання: `readonly`, пунктирна рамка `line`, прозоре тло. Ідентифікатори й ключі: клас `vo-input-mono`.
- Форма: `vo-form` (стовпчик до 420 px, проміжок 16 px). Кнопка відправлення в `vo-actions` під полями. Після невдалої відправки фокус іде на перше поле з помилкою, а загальний Notice стоїть у тій самій картці, над полями.
- Тексти помилок кажуть, що не так і як виправити: «Поточний пароль не підходить.», «Паролі не збігаються.», «Додайте цифру.». Кожна помилка під своїм полем: незбіг повтору під полем повтору.

```html
<form class="vo-form" method="post">
  <div class="vo-field">
    <label class="vo-label" for="pw-current">Поточний пароль</label>
    <div class="vo-input-wrap">
      <input class="vo-input" id="pw-current" name="current" type="password" autocomplete="current-password"
             aria-invalid="true" aria-describedby="pw-current-err">
      <button class="vo-input-btn" type="button" aria-pressed="false" aria-label="Показати пароль"><!-- eye icon 20 px --></button>
    </div>
    <p class="vo-error" id="pw-current-err">Поточний пароль не підходить.</p>
  </div>
  <div class="vo-field">
    <label class="vo-label" for="pw-new">Новий пароль</label>
    <input class="vo-input" id="pw-new" name="new" type="password" autocomplete="new-password" aria-describedby="pw-new-hint">
    <p class="vo-hint" id="pw-new-hint">Щонайменше 8 символів: великі й малі літери, цифра, символ.</p>
  </div>
  <div class="vo-actions"><button class="vo-btn vo-btn-primary" type="submit">Змінити пароль</button></div>
</form>
```

Кнопка «показати» перемикає `type` поля між `password` і `text`, `aria-pressed` і `aria-label` («Показати пароль» / «Сховати пароль»). Іконка ока є в `docs/specimen.html`.

## Checkbox, Radio, Switch

Рідні `<input>` з класами `vo-checkbox`, `vo-radio`, `vo-switch` усередині `<label class="vo-check">`. Позначене: заливка `accent`, знак `on-accent`. Switch має `role="switch"` і діє одразу, без кнопки «Зберегти»; Checkbox — для форм, що зберігаються кнопкою. Групи в `<fieldset class="vo-fieldset">` з `<legend>`.

```html
<label class="vo-check">
  <input class="vo-switch" type="checkbox" role="switch" checked>
  <span class="vo-check-text"><span>Показувати підказки правил</span><span class="vo-hint">Пояснення термінів просто в листі.</span></span>
</label>
```
