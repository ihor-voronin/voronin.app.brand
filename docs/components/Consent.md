# Consent

Банер згоди на cookies аналітики (Google Analytics 4) для сайтів, де аналітика є: voronin.app, dnd, homebrew, lol. На id.voronin.app, «Домі», media і stats аналітики й банера немає.

- Підключення — один скрипт `components/consent.js` (без залежностей) і стилі з `css/components.css`:

```html
<script defer src="/static/consent.js" data-ga="G-XXXXXXX" data-privacy="https://id.voronin.app/privacy"></script>
<!-- lol: data-voice="ty" -->
```

- Поки людина не натиснула «Дозволити аналітику», `gtag.js` не завантажується зовсім: жодного запиту до Google. Після згоди скрипт сам вантажить GA4 з Consent Mode v2 (`ad_*` завжди `denied`, `analytics_storage` `granted`), Google signals і персоналізація реклами вимкнені.
- Вибір — cookie `vo_consent=granted|denied` на `.voronin.app` на 365 днів: одна відповідь для всіх сайтів сім'ї. «Лише необхідні» після згоди видаляє cookies `_ga`, `_ga_*`.
- Знизу екрана, не модальне вікно: сторінкою можна користуватися й до відповіді. Дві кнопки однакового вигляду (`vo-btn-secondary`) — відмовитися так само легко, як погодитися. Фокус на першій кнопці, коли банер з'являється.
- Текст (на «ви»; `data-voice="ty"` — на «ти»): «Сайти voronin.app рахують відвідування через Google Analytics, щоб знати, що корисне. Cookies аналітики ставимо лише з вашої згоди; вибір діє на всіх сайтах voronin.app рік. Політика конфіденційності.»
- Відкрити знову: будь-який елемент з `data-consent-open`. У футері — `SiteFooter consent` (React) або кнопка вручну:

```html
<button class="vo-footer-btn" type="button" data-consent-open>Налаштування cookies</button>
```

- Перегляди: після згоди скрипт надсилає перший `page_view` без рядка запиту.
  - `data-path="/characters/:id"` і `data-title="Лист персонажа"` — шаблон шляху й назва замість справжніх (сторінки з ідентифікатором чи іменем).
  - `data-pageview="manual"` (SPA) — без автоматичного перегляду; на кожен маршрут `VoConsent.page("/e/:id", "Картка")`, події — `VoConsent.event("entry_publish", { kind })`. Обидва нічого не роблять до згоди.
  - Важливо: `dl`, `dt` і `dr` у кожному запиті до Google беруться з `page_location`, `page_title` і `page_referrer`, які скрипт ставить через `gtag("set")` (`config` тег може ігнорувати). Скрипт ніколи не ставить туди справжню адресу з ідентифікатором чи заголовок з іменем: у ручному режимі — «/» і назва сайту, доки сервіс не викличе `page()`; джерело переходу обрізається до домену. Перший `page_view` скрипт надсилає сам явною подією. Власний `page_view` і пошук тегу з адмінки треба вимкнути в налаштуваннях stream (`docs/guide/analytics.md`).
- JS: `window.VoConsent.get()` → `"granted" | "denied" | null`, `.open()`, `.set("granted" | "denied")`, `.page(path, title)`, `.event(name, params)`; подія `vo:consent` на `document` з вибором у `detail` (SPA може слухати, щоб надсилати події лише після згоди).
- CSP сайту з аналітикою: `script-src` і `connect-src` для `https://www.googletagmanager.com` і `https://*.google-analytics.com`.
