# voronin.app.brand

Особистий бренд voronin.app, напрямок «Сигнал»: знак IV, токени кольорів і типографіки, CSS і компоненти входу для спільних модулів (id.voronin.app, головна voronin.app, бот `@voronin_id_bot`, підпис у футерах). Проєкти (dnd, homebrew, lol, media) входять у сім'ю брендів: свій символ на спільній плитці й свій акцент, решта спільна. Правила сім'ї: [`docs/family.md`](docs/family.md).

- Брендбук: [`docs/brand-book.md`](docs/brand-book.md)
- Правила для сайтів (макет, фони, рух, елементи, якість, SEO, аналітика): [`docs/guide/`](docs/guide/README.md)
- Кожен сервіс окремо: [`docs/projects/`](docs/projects)
- Компоненти: [`docs/components/`](docs/components)
- Жива дизайн-система (приватний artifact): https://claude.ai/artifact/9SV1FNoU7uti3zAjyMBzj5

## Що тут

| Шлях | Що |
| --- | --- |
| `tokens/tokens.json` | джерело всіх значень: кольори (лише темна тема), шрифти, відступи, радіуси, тіні, розміри |
| `css/tokens.css` | CSS-змінні, згенеровані з `tokens/tokens.json` (`npm run build`). Лише темна тема |
| `tokens/projects.json` | проєкти сім'ї: акцент, друга барва, форма (радіуси), шрифт заголовків, бот, де лежать іконки |
| `css/projects/<slug>.css` | варіація проєкту, згенерована з `tokens/projects.json`; підключається після `css/tokens.css` |
| `css/components.css` | стилі компонентів (класи `vo-*`): вхід, а також набір інтерфейсу — шапка, розділи, поля, вкладки, теги, рядки, картки, таблиці, діалоги, меню, тости |
| `css/projects/<slug>-fonts.css` | шрифт заголовків проєкту (Alegreya для dnd і homebrew, Unbounded для lol) з `assets/fonts/` |
| `pages/<slug>/<code>.html` | готові сторінки помилок (400–504) і «оновлюється» для кожного сервісу, самодостатні; тексти в `tokens/status-pages.json`, генерує `scripts/status_pages.mjs` |
| `docs/specimen.html` | усі компоненти на одній сторінці з перемикачем сервісів; розмітка без React, як у серверних шаблонах |
| `css/fonts.css` | Onest, JetBrains Mono і Roboto 500 з власних файлів `assets/fonts/` (fontsource woff2, OFL); Google Fonts не підключаємо |
| `assets/fonts/<face>/` | woff2 (кирилиця й латиниця) і ліцензія `OFL.txt` кожного шрифту |
| `components/consent.js` | банер згоди на cookies аналітики: вантажить Google Analytics 4 лише після «Дозволити аналітику», вибір на всіх сайтах voronin.app рік |
| `components/voronin.js` | компоненти React 18 як `window.Voronin`: Mark, Button, ProviderButton, Notice, ServiceBadge, MethodRow, LoginCard, SiteFooter, SiteHeader, Section, SectionNav, Field, Checkbox, Radio, Switch, Tag, OwnerTag, Status, Rows, Row, Card, Tabs, Dialog, EmptyState, Avatar, Spinner, Toast; типи в `components/index.d.ts` |
| `assets/logos/` | логотип, напис, одноколірна монограма (SVG; варіанти `-light` лише для друку й чужого світлого тла) |
| `assets/icons/` | іконка IV (voronin.app, id), favicon 16/32, PNG 192/512/180, аватар Telegram 640×640 і маска обрізання, `site.webmanifest` |
| `assets/projects/<slug>/` | те саме для кожного проєкту: `icon.svg`, `icon-square.svg`, favicon 16/32, PNG 192/512/180, аватар Telegram, превʼю посилань `og.png` 1200×630 |
| `assets/icons/service*.svg` | нейтральний знак сервісу, якого ще немає в `tokens/projects.json` |
| `assets/providers/` | офіційні знаки Google, Telegram, Discord для входу й сторінки акаунта |
| `scripts/og_images.py` | малює `og.png` (`assets/icons/` і кожного проєкту) з токенів і знака через headless Edge/Chromium |

## Як підключити

Як git-залежність (npm, без публікації в реєстр):

```sh
npm install github:ihor-voronin/voronin.app.brand
```

```css
@import "voronin.app.brand/fonts.css";
@import "voronin.app.brand/tokens.css";
@import "voronin.app.brand/components.css";
/* у проєкті сім'ї, наприклад dnd: акцент, форма, шрифт заголовків */
@import "voronin.app.brand/projects/dnd-fonts.css";
@import "voronin.app.brand/projects/dnd.css";
```

Без збирача: скопіюйте `css/` і потрібні файли з `assets/` у статику сервісу. Favicon і маніфест для спільних модулів описані в кінці брендбуку.

Для ZITADEL (id.voronin.app) значення беруться з `tokens/tokens.json` вручну в налаштуваннях брендингу: primary = `accent`, background = `bg`, warn = `danger`, font = `ink`, ті самі значення для світлого варіанта ZITADEL; logo `assets/logos/voronin-app-logo-dark.svg` для обох варіантів, icon `assets/icons/iv-app-icon.svg`.

## Як змінювати

1. Значення міняються лише в `tokens/tokens.json` і `tokens/projects.json`; потім `npm run build` перегенерує `css/tokens.css` і `css/projects/`.
   Знаки проєктів малює `python scripts/project_icons.py`; PNG (192, 512, 180, аватар 640) з них робить будь-який браузер у headless-режимі, наприклад `msedge --headless=new --screenshot`.
2. `npm run check` перевіряє, що згенерований CSS актуальний, компоненти компілюються, SVG цілі, шляхи з документації існують, кожен клас `vo-*` з документації й specimen є в `css/components.css`, і пари кольорів з брендбуку тримають контраст WCAG для основи й кожного проєкту. Те саме запускає CI.
   Подивитися всі компоненти: `python -m http.server` у корені репозиторію й відкрити `/docs/specimen.html`.
3. Зміни в `main` лише через pull request.

Знак IV, логотип і напис «voronin.app» особисті: не використовуйте їх у сторонніх проєктах.
