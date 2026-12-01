# SEO і превʼю посилань

Пошук приводить людей лише туди, де незнайомцю є що взяти: довідник dnd, головна voronin.app, публічні картки homebrew. Решта (вхід, акаунти, приватні дані) закрита від індексації, щоб у пошуку не з'являлися порожні чи чужі сторінки.

## Що індексуємо

| Сервіс | Індексуємо | Закрито (`noindex` + `robots.txt`) |
| --- | --- | --- |
| voronin.app | головну, сторінки проєктів, політику конфіденційності, умови | — |
| id.voronin.app | нічого | усе: вхід, акаунт, консоль, OIDC |
| dnd.voronin.app | головну, довідник `/kb/**`, словник, посібники | вхід, листи персонажів, спільні листи, MCP, OAuth |
| homebrew.voronin.app | головну, опубліковані картки (коли будуть) | бібліотеку, чернетки, редактор, вхід |
| lol.voronin.app | статистику: «Трійка», «Пари», пари, гравці, «Слава», «Ганьба» (з 1 грудня 2026; вимикачі `LOL_INDEXABLE`, `LOL_ROAST_BANTER`) | картки матчів |
| media.voronin.app | нічого | усе |
| home.voronin.app | нічого | усе (приватний сервіс однієї сім'ї) |
| stats.voronin.app | нічого | усе (панель власника) |

Закритий сервіс віддає `X-Robots-Tag: noindex, nofollow` на всіх відповідях і `robots.txt` з `Disallow: /`. Відкритий закриває приватні шляхи в `robots.txt` **і** ставить `noindex` на самих сторінках (robots.txt не прибирає вже знайдене).

## Кожна сторінка, що індексується

```html
<html lang="uk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Вогняна куля (Fireball) — закляття D&amp;D 5e українською</title>
  <meta name="description" content="Закляття 3 рівня, школа втілення: …">
  <link rel="canonical" href="https://dnd.voronin.app/kb/spells/fireball">
  <meta name="theme-color" content="#0c111b">
  <!-- Open Graph / Telegram / Discord / X -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Лист персонажа · voronin.app">
  <meta property="og:locale" content="uk_UA">
  <meta property="og:url" content="https://dnd.voronin.app/kb/spells/fireball">
  <meta property="og:title" content="Вогняна куля (Fireball)">
  <meta property="og:description" content="Закляття 3 рівня, школа втілення: …">
  <meta property="og:image" content="https://dnd.voronin.app/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Лист персонажа · dnd.voronin.app">
  <meta name="twitter:card" content="summary_large_image">
</head>
```

- **`<title>`**: «Що це — уточнення · Сервіс». До 60 знаків, головне слово першим, назва сервісу в кінці (на головній — навпаки). Унікальний на кожній сторінці. Англійська назва в дужках там, де люди шукають обома мовами (терміни D&D).
- **description**: 120–160 знаків, людське речення про вміст саме цієї сторінки. Не список ключових слів, не однаковий на всіх сторінках.
- **canonical**: повна адреса без параметрів і `#`, з `https://`, без кінцевого `/` (крім головної). Дублікати (інша книга, старий slug) — 301 на канонічну.
- **Один `<h1>`**, що збігається за змістом з title. Адреси читабельні латиницею: `/kb/spells/fireball`, не `?id=123` і не `#/…`.
- **Мова**: усе українською, `lang="uk"`, `og:locale` `uk_UA`. Інших мов поки немає, тому `hreflang` не ставимо.

## Превʼю посилань (Open Graph)

Посиланнями діляться в Telegram і Discord частіше, ніж шукають — превʼю важливіше за позицію в Google.

- Зображення 1200×630 PNG, до 300 KB. Типове для сервісу — `assets/projects/<slug>/og.png` (для voronin.app та id — `assets/icons/og.png`): темне тло, сяйво проєкту, знак, назва, адреса. Сервіс може зробити своє, змістовніше (dnd показує лист персонажа), у тій самій граматиці.
- Кладіть файл у корінь сервісу як `/og.png` і посилайтеся абсолютною адресою.
- `og:title` — без назви сервісу (вона в `og:site_name`); `og:image:alt` обов'язковий.
- Перевірка: надіслати посилання собі в Telegram (`@WebpageBot` оновлює кеш превʼю).

## Структуровані дані (JSON-LD)

| Сторінка | Тип |
| --- | --- |
| головна voronin.app | `Person` (Ігор Воронін, `url`, `sameAs` на GitHub) + `WebSite` |
| головна сервісу | `WebApplication` (`applicationCategory`, `inLanguage: "uk"`, `isAccessibleForFree: true`) |
| сторінки довідника | `BreadcrumbList`; для статей і посібників — `Article` з `dateModified` |
| публічна картка homebrew | `CreativeWork` з автором (лише якщо автор погодився показувати ім'я) |

Без вигаданих рейтингів, відгуків і FAQ-розмітки під текст, якого на сторінці немає.

## Sitemap і robots

- `/sitemap.xml` у кожного відкритого сервісу; великі — індекс з частинами по розділах (як dnd). Лише канонічні адреси зі статусом 200 і без `noindex`.
- `lastmod` лише якщо дата правдива; інакше не ставимо.
- `robots.txt` посилається на sitemap. Для AI-пошуку — `/llms.txt` з коротким описом сервісу й головними розділами (як dnd).

## Технічне

- HTTPS, HSTS, один хост (без `www`), 301 з `http`. Помилки — справжні 404/410, а не 200 зі словами «не знайдено».
- Сторінки для пошуку — серверний HTML: вміст є без JavaScript. SPA-маршрути, що мають індексуватися, отримують справжні шляхи, не `#`.
- Швидкодія за `quality.md`: Core Web Vitals — частина ранжування.

## Кроки власника після запуску відкритого сервісу

1. Google Search Console: додати домен (DNS TXT через vps-infra), надіслати `sitemap.xml`.
2. Bing Webmaster Tools — так само (він же живить пошук ChatGPT і DuckDuckGo).
3. Посилання з українських спільнот (Telegram, Discord) і з головної voronin.app: на старті вони важать більше за все на сторінці.
