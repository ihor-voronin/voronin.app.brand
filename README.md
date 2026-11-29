# voronin.app.brand

Особистий бренд voronin.app, напрямок «Сигнал»: знак IV, токени кольорів і типографіки, CSS і компоненти входу для спільних модулів (id.voronin.app, головна voronin.app, бот `@voronin_id_bot`, підпис у футерах). Проєкти (dnd, homebrew, lol, сховище) мають власні бренди й беруть звідси лише те, що описано в брендбуку в розділі «Правила для піддоменів».

- Брендбук: [`docs/brand-book.md`](docs/brand-book.md)
- Компоненти: [`docs/components/`](docs/components)
- Жива дизайн-система (приватний artifact): https://claude.ai/artifact/9SV1FNoU7uti3zAjyMBzj5

## Що тут

| Шлях | Що |
| --- | --- |
| `tokens/tokens.json` | джерело всіх значень: кольори для темної (основна) і світлої теми, шрифти, відступи, радіуси, тіні, розміри |
| `css/tokens.css` | CSS-змінні, згенеровані з `tokens/tokens.json` (`npm run build`). Темна тема типова, світла за системним налаштуванням або `data-theme="light"` на `<html>` |
| `css/components.css` | стилі компонентів (класи `vo-*`) |
| `css/fonts.css` | Onest, JetBrains Mono і Roboto 500 з Google Fonts |
| `components/voronin.js` | компоненти React 18 як `window.Voronin`: Mark, Button, ProviderButton, Notice, ServiceBadge, MethodRow, LoginCard, SiteFooter; типи в `components/index.d.ts` |
| `assets/logos/` | логотип, напис, одноколірна монограма (SVG, для темного й світлого тла) |
| `assets/icons/` | іконка IV, favicon 16/32, PNG 192/512/180, аватар Telegram 640×640 і маска обрізання, `site.webmanifest` |

## Як підключити

Як git-залежність (npm, без публікації в реєстр):

```sh
npm install github:ihor-voronin/voronin.app.brand
```

```css
@import "voronin.app.brand/fonts.css";
@import "voronin.app.brand/tokens.css";
@import "voronin.app.brand/components.css";
```

Без збирача: скопіюйте `css/` і потрібні файли з `assets/` у статику сервісу. Favicon і маніфест для спільних модулів описані в кінці брендбуку.

Для ZITADEL (id.voronin.app) значення беруться з `tokens/tokens.json` вручну в налаштуваннях брендингу: primary = `accent`, background = `bg`, warn = `danger`, font = `ink` для обох тем; logo `assets/logos/voronin-app-logo-dark.svg` і `assets/logos/voronin-app-logo-light.svg`, icon `assets/icons/iv-app-icon.svg`.

## Як змінювати

1. Значення міняються лише в `tokens/tokens.json`; потім `npm run build` перегенерує `css/tokens.css`.
2. `npm run check` перевіряє, що `css/tokens.css` актуальний, компоненти компілюються, SVG цілі, шляхи з документації існують і пари кольорів з брендбуку тримають контраст WCAG в обох темах. Те саме запускає CI.
3. Зміни в `main` лише через pull request.

Знак IV, логотип і напис «voronin.app» особисті: не використовуйте їх у сторонніх проєктах.
