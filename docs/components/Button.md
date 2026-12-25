# Button

Наші власні дії на спільних модулях: одна `primary` на екран, `secondary` для решти, `ghost` для скасування й тихих дій.

- Пропси: `variant` (`primary` | `secondary` | `ghost` | `danger` | `link`, типово `secondary`), `full` (на всю ширину) і будь-який атрибут `<button>`.
- `primary`: заливка `accent`, текст `on-accent`. `secondary`: рамка `field-line`. `ghost`: текст `ink-muted`. `danger`: тло `danger-soft`, текст `danger`, лише для незворотної дії (зазвичай у Dialog). `link`: кнопка, що виглядає як посилання.
- Розміри: типовий 44 px; `vo-btn-sm` 32 px для рядків і таблиць (на сенсорному екрані, `pointer: coarse`, — від 44 px заввишки, і `vo-btn-icon vo-btn-sm` від 44 px завширшки; так само кнопки `vo-seg`: пальцем у 32 px не влучити); `vo-btn-icon` квадратна з одним значком і обов'язковим `aria-label`.
- Очікування: `aria-busy="true"` ховає текст і показує спінер, ширина не стрибає.
- Посилання, що виглядає як кнопка: `<a class="vo-btn vo-btn-secondary">` (без підкреслення). Перехід деінде з рядка — `vo-link`, не кнопка.
- Висота `control-height` (44 px), радіус `radius-md`, стиль тексту `button`. Фокус: 2 px `focus-ring` з відступом 2 px.
- Підпис: дієслово в інфінітиві, з великої літери, без крапки: «Продовжити», «Прив'язати», «Вийти».

Для «Увійти через Google / Telegram» Button не використовується: для цього є ProviderButton.
