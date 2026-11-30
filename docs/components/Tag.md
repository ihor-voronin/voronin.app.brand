# Tag, OwnerTag, Status, Chip

Короткі мітки. Tag — статична назва (роль, тип, стан запису). Status — стан словами з квадратною крапкою. Chip — фільтр, який натискають. OwnerTag — позначка того, що бачить лише власник.

- `vo-tag`: 24 px заввишки, `radius-sm`, Onest 13/18 500. Тони: без тону (`surface-raised`, звичайна роль), `vo-tag-accent` (головна роль: «Майстер», «Адміністратор»), `vo-tag-term` (друга барва проєкту: термін, змінене значення; у dnd латунь), `vo-tag-ok` / `vo-tag-warn` / `vo-tag-danger` (стани), `vo-tag-quiet` (рамка, без тла: «Звичайний користувач», архів).
- Кілька тегів: `<ul class="vo-tags">` з `<li class="vo-tag">`.
- `vo-tag-owner` («лише власник»; текст каже, хто саме бачить: на id — «лише адміністратор»): пунктирна рамка `field-line`, значок замка, JetBrains Mono 12. Пунктир у системі означає лише одне — зону, яку бачить тільки власник; так само `vo-card-owner`. Ставте біля заголовка розділу чи картки, не біля кожного рядка.
- `vo-status`: крапка 8 px (квадрат з радіусом 2, як у ServiceBadge) і слово. `vo-status-ok`, `-warn`, `-danger`, `-off` (порожня крапка), без модифікатора — нейтральний `ink-muted`. Стан ніколи не лише кольором.
- `vo-chip`: кнопка-фільтр 32 px з `aria-pressed`; натиснута — тло `accent-soft`, рамка `accent-text`. Група чипів у `<div class="vo-cluster" role="group" aria-label="…">`.

```html
<span class="vo-tag vo-tag-accent">Адміністратор</span>
<span class="vo-tag vo-tag-owner">лише власник</span>
<span class="vo-status vo-status-ok">Прив'язано</span>
<button class="vo-chip" type="button" aria-pressed="true">Чарівник</button>
```

React: `Tag` (`tone`), `OwnerTag`, `Status` (`tone`). Chip — звичайний `<button>` з класом.
