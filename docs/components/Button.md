# Button

Наші власні дії на спільних модулях: одна `primary` на екран, `secondary` для решти, `ghost` для скасування й тихих дій.

- Пропси: `variant` (`primary` | `secondary` | `ghost`, типово `secondary`), `full` (на всю ширину) і будь-який атрибут `<button>`.
- `primary`: заливка `accent`, текст `on-accent`. `secondary`: рамка `field-line`. `ghost`: текст `ink-muted`.
- Висота `control-height` (44 px), радіус `radius-md`, стиль тексту `button`. Фокус: 2 px `focus-ring` з відступом 2 px.
- Підпис: дієслово в інфінітиві, з великої літери, без крапки: «Продовжити», «Прив'язати», «Вийти».

Для «Увійти через Google / Telegram» Button не використовується: для цього є ProviderButton.
