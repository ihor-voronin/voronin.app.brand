# MethodRow

Один спосіб входу на сторінці акаунта (id.voronin.app/account): провайдер, який акаунт прив'язано, і дія.

**Як збирати зараз:** список способів входу — одна група `vo-rows`, кожен спосіб — `vo-row` (див. Row). Не окрема картка на кожен рядок: група читається як один список. Старі класи `vo-method*` (кожен рядок окремою карткою з проміжком 8 px) і React-компонент `MethodRow` лишаються лише для сумісності; нові сторінки їх не беруть.

- Знак провайдера в `vo-row-lead` — офіційний з `assets/providers/` (Google, Telegram, Discord), 20 px.
- Назва провайдера — `vo-row-title`; прив'язаний акаунт (email, @username, id) — `vo-row-detail` моноширинним; не прив'язано — `vo-row-text` «Не прив'язано».
- Стан у `vo-row-end`: `vo-status vo-status-ok` «Прив'язано» (квадратна крапка + слово, не «●»).
- Дія: прив'язано — `vo-btn vo-btn-ghost vo-btn-sm` «Відв'язати»; не прив'язано — `vo-btn vo-btn-secondary vo-btn-sm` «Прив'язати».
- Останній спосіб відв'язати не можна: кнопка вимкнена (`disabled`) і підказка «Це єдиний спосіб входу» (`title` і `vo-row-text`).

```html
<ul class="vo-rows" aria-label="Прив'язані акаунти">
  <li class="vo-row">
    <span class="vo-row-lead" aria-hidden="true"><img src="/static/providers/google.svg" alt=""></span>
    <span class="vo-row-main"><span class="vo-row-title">Google</span><span class="vo-row-detail">ihor@example.com</span></span>
    <span class="vo-row-end"><span class="vo-status vo-status-ok">Прив'язано</span>
      <button class="vo-btn vo-btn-ghost vo-btn-sm" type="button">Відв'язати</button></span>
  </li>
  <li class="vo-row">
    <span class="vo-row-lead" aria-hidden="true"><img src="/static/providers/discord.svg" alt=""></span>
    <span class="vo-row-main"><span class="vo-row-title">Discord</span><span class="vo-row-text">Не прив'язано</span></span>
    <span class="vo-row-end"><button class="vo-btn vo-btn-secondary vo-btn-sm" type="button">Прив'язати</button></span>
  </li>
</ul>
```
