# State, Countdown, Stats, Meter, Timeline, Bars, Chart, Cells

Живий стан і дані в часі. Уперше для home.voronin.app (світло, графік, EcoFlow, тривоги), але загальні: стан сервісу на stats, ліміти media теж сюди. Живий приклад: `docs/examples/home.html`.

Кольори станів тримають своє значення в усій сім'ї: `ok` — працює / є, `warn` — скоро / за планом, `danger` — тривога, нейтральний `ink` — вимкнено без тривоги. Колір проєкту (`accent`) стан не позначає ніколи.

## State — картка «що зараз»

Одна відповідь на головне питання сторінки, перша на екрані. Слово стану великим (32 px, на телефоні 28), квадрат кольору стану перед ним, під ним — відколи, внизу — наступна подія з відліком.

| Клас | Коли | Вигляд |
| --- | --- | --- |
| `vo-state-on` | є, працює | тло `ok-soft`, слово `ok` |
| `vo-state-soon` | скоро зміниться | тло `warn-soft`, слово `warn` |
| `vo-state-off` | вимкнено, без тривоги | тло `surface`, порожній квадрат |
| `vo-state-alert` | тривога, небезпека | тло `danger-soft`, слово `danger` |
| `vo-state-unknown` | даних нема чи застаріли | `ink-muted`, порожнє коло |

Картка має `aria-live="polite"`, якщо сторінка оновлює її сама. Слово стану — `h1`, коли картка головна на сторінці.

```html
<section class="vo-state vo-state-on" aria-labelledby="state-h" aria-live="polite">
  <h1 class="vo-state-word" id="state-h">Світло є</h1>
  <p class="vo-state-since">з 14:20, вже 3 год 05 хв</p>
  <div class="vo-state-next">
    <span class="vo-countdown-label">вимкнуть о 18:00, за графіком</span>
    <span class="vo-countdown vo-countdown-lg">через 1 год 20 хв</span>
  </div>
</section>
```

## Countdown

Час до події словами, як кажуть люди: «через 1 год 20 хв», «14 хв», «менше хвилини». Не `01:20:00`. Табличні цифри; `vo-countdown-lg` (40 px, на телефоні 30) — у картці стану, звичайний (24 px) — у рядках. Поруч завжди `vo-countdown-label` з точним часом: «вимкнуть о 18:00».

## Stats

`<dl class="vo-stats">` з `vo-stat`: велике значення (`dd.vo-stat-value`, 28 px) і короткий підпис (`dt.vo-stat-label`). Одиниці в значенні: «180 Вт», «4 год 10 хв», «+4 год». На телефоні (до 480 px) — два в ряд; довге значення переноситься за словами.

`vo-stats-lg` — коли числа й є головне на екрані (статистика гри): значення шрифтом заголовків проєкту, 32 px (на телефоні 28); чотири числа на телефоні стають 2 × 2. Клас на `dl`, не `vo-h1` всередині значення.

```html
<dl class="vo-stats vo-stats-lg">
  <div class="vo-stat"><dt class="vo-stat-label">Ігри</dt><dd class="vo-stat-value">48</dd></div>
  <div class="vo-stat"><dt class="vo-stat-label">Сер. місце</dt><dd class="vo-stat-value">2,4</dd></div>
</dl>
```

Картки, які порівнюють поруч (три пари), — у `div.vo-cards`: рівні колонки від 280 px, на телефоні одна; `vo-stats` у них — 2 × 2.

## Distribution — як кількість ділиться

Скільки разів кожне значення з кількох (місця 1–6): `vo-dist`, у рядку `vo-dist-label`, `vo-meter-bar` з `--value` — частка від усіх (`aria-hidden`, бо число поруч) і `vo-dist-value`. До 8 рядків; більше — це таблиця.

```html
<figure class="vo-dist" aria-label="Місця за іграми">
  <span class="vo-dist-label">1 місце</span><span class="vo-meter-bar" style="--value: 25%" aria-hidden="true"></span><span class="vo-dist-value">12</span>
  <span class="vo-dist-label">2 місце</span><span class="vo-meter-bar" style="--value: 19%" aria-hidden="true"></span><span class="vo-dist-value">9</span>
</figure>
```

## Meter

Рівень: заряд батареї, зайняте місце. `role="meter"` з `aria-valuemin/max/now` і `aria-label`, заповнення через `style="--value: 72%"`. Колір за рівнем: `vo-meter-ok` (від 30 %), `vo-meter-warn` (15–30 %), `vo-meter-danger` (до 15 %). Під смугою `vo-meter-text`: число й що воно означає («вистачить до 23:40»).

```html
<div class="vo-meter vo-meter-ok" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72" aria-label="Заряд EcoFlow" style="--value: 72%">
  <div class="vo-meter-bar"></div>
  <div class="vo-meter-text"><span><strong>72 %</strong> заряд</span><span>вистачить до <strong>23:40</strong></span></div>
</div>
```

`vo-meter-accent` — шкала поступу, а не рівня, що буває поганим: бали до стелі, гроші до цілі. Заливка `accent`; кольорів станів тут нема, бо ні рівень, ні його брак не небезпечні.

Позначки на шкалі (`vo-meter-mark`, `style="--at: 32%"` усередині `vo-meter-bar`) — опорні значення тієї самої величини: межі «зазвичай» (медіана й 75-й процентиль) для тривалості тривоги. Що вони означають, каже `vo-meter-text`; без підпису позначок не ставимо.

```html
<div class="vo-meter vo-meter-danger" role="meter" aria-valuemin="0" aria-valuemax="96" aria-valuenow="25" aria-valuetext="25 хв; зазвичай 31 хв" aria-label="Тривалість тривоги" style="--value: 26%">
  <div class="vo-meter-bar"><span class="vo-meter-mark" style="--at: 32%"></span><span class="vo-meter-mark" style="--at: 67%"></span></div>
  <div class="vo-meter-text"><span>зазвичай минає за <strong>20–40 хв</strong></span><span>за 90 днів</span></div>
</div>
```

## Timeline — доба

24 години, кілька рядів на одній шкалі: план, факт, події. Відрізок — `vo-span` з `style="--from: 6; --to: 9.5"` у годинах.

| Клас | Що |
| --- | --- |
| `vo-span-on` | є (суцільний `ok`) |
| `vo-span-off` | нема (тло `bg` з рамкою `field-line`: «темне вікно») |
| `vo-span-plan` | за планом (штрихування `warn`) |
| `vo-span-alert` | тривога (суцільний `danger`); рівень загрози червоний або невідомий |
| `vo-span-alert vo-span-alert-yellow` | тривога з жовтим рівнем загрози (суцільний `warn`): «будь напоготові», без повідомлення й сирени. Суцільний, тож не плутається зі штрихом `vo-span-plan` |
| `vo-span-unknown` | не знаємо: джерело мовчало (датчик, агент) — крапки `ink-muted` на `surface-raised`. Крапки, не штрих: штрих — це план |
| без відрізка | ще не настало чи даних нема (доріжка `surface-raised`) |

`vo-timeline-today` з `style="--now: 16.67"` малює «зараз» вертикальною лінією `ink`; ряд минулої доби в тому самому графіку («Вчора») — `vo-timeline-row vo-timeline-past`, без лінії. Вісь годин — `vo-timeline-axis`. Під графіком — `vo-legend`. Для читачів екрана — опис інтервалів словами в `figcaption class="vo-sr"`, кожен відрізок має `title`. На телефоні (до 480 px) підписи рядів стають над доріжкою.

```html
<figure class="vo-timeline vo-timeline-today" style="--now: 16.67">
  <figcaption class="vo-sr">Сьогодні за графіком без світла 18:00–21:00; насправді без світла 06:04–09:20.</figcaption>
  <div class="vo-timeline-row"><span class="vo-timeline-label">Графік</span>
    <div class="vo-timeline-track"><span class="vo-span vo-span-plan" style="--from: 18; --to: 21" title="За графіком без світла 18:00–21:00"></span></div></div>
  <div class="vo-timeline-row"><span class="vo-timeline-label">Насправді</span>
    <div class="vo-timeline-track"><span class="vo-span vo-span-off" style="--from: 6.07; --to: 9.33" title="Без світла 06:04–09:20"></span></div></div>
  <div class="vo-timeline-axis"><span></span><ol aria-hidden="true"><li>0</li><li>6</li><li>12</li><li>18</li><li>24</li></ol></div>
</figure>
```

## Bars — план і факт по днях

`vo-bars` з `style="--max: 12"`, у кожного `vo-bars-item` — `--plan` і `--fact` у тих самих одиницях. План — штрихування `warn`, факт — суцільний `ink-muted`. Під стовпчиками день і значення факту. Опис словами — у `figcaption class="vo-sr"`, сам графік `aria-hidden`.

### Місяць

`vo-bars vo-bars-month` з `style="--max: 11; --avg: 2.62"`: тонкий стовпчик на день, лише факт (`vo-bar-fact`). Підписи — 1, 8, 15, 22 і сьогодні; сьогодні — `aria-current="date"` на `vo-bars-item`, обведено `ink`. Пунктир — середнє (`--avg`). `vo-bars-long` — день з подією, довшою за звичайну: стовпчик `ink` замість `ink-muted`. Штрих тут не вживаємо: у сім'ї штрих означає «за планом». Якщо події мають рівні (тривоги: червоний і жовтий), стовпчик ділиться: `vo-bar vo-bar-split` з `--fact` (разом) і частинами `vo-bar-part vo-bar-red` (`--red`, знизу) та `vo-bar-part vo-bar-yellow` (`--yellow`, зверху) — приглушені `danger` і `warn`. Тоді `vo-bars-long` — риска `ink` над стовпчиком. Над графіком `vo-bars-head`: назва (`vo-bars-cap`) і праворуч `vo-bars-note` — день під курсором чи дотиком, типово сьогодні: «30.11 · 1 год 18 хв · 2 тривоги». Під графіком — `vo-legend`. Приклад: `docs/examples/home-alerts.html`.

## Tags з підписом

Ряд сигналів з тихим підписом попереду — `vo-tags` з першим `li.vo-tags-label` («По країні»). Підпис `aria-hidden`, а сам список має `aria-label` з тим самим текстом.

## Reading — одне велике значення

Виміряна величина зараз — температура, потужність: `vo-reading` з `vo-reading-value` (40 px, на телефоні 34) і `vo-reading-text` поруч на тій самій лінії — що ще треба знати одним реченням. Не для відліку часу (це `vo-countdown`) і не для кількох рівноправних чисел (це `vo-stats`).

```html
<p class="vo-reading"><span class="vo-reading-value">−5°</span><span class="vo-reading-text">відчувається <strong>−10°</strong> · ясно · вітер 2 м/с, пориви до 5</span></p>
```

## Hourly — кілька точок часу

Прогноз на решту дня рядком: `ol.vo-hourly` з `li` — `vo-hourly-time` над `vo-hourly-value`, за потреби `vo-hourly-note` (опади «сніг 60 %»). 3–8 точок; на телефоні ряд переноситься сам.

```html
<ol class="vo-hourly" aria-label="Сьогодні по годинах">
  <li><span class="vo-hourly-time">12:00</span><span class="vo-hourly-value">−4°</span></li>
  <li><span class="vo-hourly-time">15:00</span><span class="vo-hourly-value">−3°</span><span class="vo-hourly-note">сніг 60 %</span></li>
</ol>
```

## Chart — значення за останні години

Одна-дві величини в часі (заряд за 2 години, вхід і вихід у ватах): `figure.vo-chart`. Сервер малює SVG сам — `viewBox="0 0 W 100"` (W — хвилини вікна, `preserveAspectRatio="none"`), y = 100 − частка від шкали. Лінії й сітка мають `vector-effect: non-scaling-stroke`, тож не розтягуються. Підписи, крапки й перехрестя — HTML навколо SVG.

- `figcaption.vo-chart-head`: назва `vo-chart-cap` («Заряд», «Потужність, Вт»), праворуч `vo-chart-note` — останнє значення «зараз **72 %**», і `vo-sr` — що видно на графіку одним-двома реченнями.
- Дві величини — `ul.vo-chart-keys` (легенда з поточними значеннями, рядком під назвою): `li.vo-chart-ok` з `span.vo-chart-key` і «з мережі **0 Вт**». Одна величина — без легенди: назва вже каже, що це.
- `div.vo-chart-plot` (`aria-hidden`): `ol.vo-chart-y` — 3 підписи шкали (`style="--at: 50%"`); `div.vo-chart-canvas` з SVG (`path.vo-chart-grid` — горизонталі шкали, `path.vo-chart-area` — легка заливка під лінією, лише коли величина одна; `path.vo-chart-line`); `ol.vo-chart-x` — час: кругла година й пів, останній — «зараз», підпис ближче 15 хв до «зараз» не ставимо.
- Кольори: перша величина — колір проєкту, друга — `vo-chart-ok` (зелений «є живлення»). Обидва — на крок темніші за токени (OKLCH L 0.66), щоб лінії не сліпили. Третьої величини на одному графіку нема, і другої шкали теж: різні одиниці — різні графіки. `danger` на графіках нема.
- `span.vo-chart-dot` з `style="--x: 100%; --y: 72%"` — остання точка (для кожної лінії).
- Даних нема (станція мовчала) — розрив лінії (нове `M` у шляху) і `span.vo-chart-gap` з `--from`/`--to` у відсотках ширини та `title` «Не на зв'язку 18:40–18:46». Точок менше двох (лінії ще нема) — `p.vo-chart-empty` у полотні, без крапки; `vo-chart-note` уже каже поточне значення.
- Висота — `--chart-h` на полотні (типово 140 px; на телефоні × 0,85).
- Перехрестя (за бажанням, JS): `data-start`, `data-y="0,100"`, `data-unit` і `data-points` (`[[хвилина, значення, …], …]`) на `figure`. Палець чи курсор на полотні — `vo-chart-cross` і крапки на найближчій точці, у `vo-chart-note` — «18:31 · **88 %**», у легенді — значення в цю хвилину; ← / → з клавіатури (полотно має `tabindex="0"`). Скрипт — у `docs/examples/home-ecoflow.html`. Без JS видно останнє значення.

```html
<figure class="vo-chart">
  <figcaption class="vo-chart-head"><span class="vo-chart-cap">Заряд</span><span class="vo-chart-note">зараз <strong>72 %</strong></span>
    <span class="vo-sr">За 2 години заряд упав з 96 % до 72 %.</span></figcaption>
  <div class="vo-chart-plot" aria-hidden="true">
    <ol class="vo-chart-y"><li style="--at: 100%">100 %</li><li style="--at: 50%">50 %</li><li style="--at: 0%">0</li></ol>
    <div class="vo-chart-canvas">
      <svg class="vo-chart-svg" viewBox="0 0 120 100" preserveAspectRatio="none"><path class="vo-chart-grid" d="M0 0H120M0 50H120M0 100H120"/>
        <path class="vo-chart-area" d="M0 100 L0 4 … L120 28 L120 100Z"/><path class="vo-chart-line" d="M0 4 … L120 28"/></svg>
      <span class="vo-chart-dot" style="--x: 100%; --y: 72%"></span>
    </div>
    <ol class="vo-chart-x"><li style="--at: 13.33%">18:00</li><li style="--at: 63.33%">19:00</li><li style="--at: 100%">зараз</li></ol>
  </div>
</figure>
```

## Pips — кілька позначок із небагатьох

Скільки з малого незмінного числа вже є: три позначки закривають сферу квесту. `span.vo-pips` з `role="img"` і `aria-label` «2 з 3», усередині `span.vo-pip` (порожня — кільце `field-line`) і `vo-pip-on` (зафарбована `accent`). До 5 позначок; більше — це число чи `vo-meter`. Понад межу не малюємо зайвих: зафарбовані всі.

```html
<span class="vo-pips" role="img" aria-label="2 з 3"><span class="vo-pip vo-pip-on"></span><span class="vo-pip vo-pip-on"></span><span class="vo-pip"></span></span>
```

## Cells — багато однакових частин

Значення кожної з багатьох рівних частин одного цілого (16 комірок батареї): `ol.vo-cells` (типово 4 в ряд, `--cols`), у `li.vo-cell` — `vo-cell-n` (номер) над `vo-cell-value`. Найнижча й найвища — `vo-cell-min` / `vo-cell-max`: обведені, у номері «· мін» / «· макс». Під сіткою — різниця словами («Різниця 14 мВ»). Кольору за значенням нема.

```html
<ol class="vo-cells" aria-label="Напруга комірок, мВ">
  <li class="vo-cell"><span class="vo-cell-n">1</span><span class="vo-cell-value">3256</span></li>
  <li class="vo-cell vo-cell-min"><span class="vo-cell-n">7 · мін</span><span class="vo-cell-value">3251</span></li>
</ol>
```

## Legend і vo-sr

`vo-legend` — список зразків (`vo-span` 16×12) з підписами. `vo-sr` — візуально прихований текст для читачів екрана.
