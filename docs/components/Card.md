# Card

Блок з одним завданням: форма зміни пароля, пояснення «Є ще один акаунт?», доступ до консолі.

- `vo-card`: тло `surface`, рамка `line`, `radius-lg`, відступ 24 px (16 px на телефоні). Без тіні: глибину дає рамка, тінь має лише картка входу.
- Шапка `vo-card-head`: заголовок `vo-h3` і, за потреби, тег чи дія праворуч. Дочірні блоки йдуть з проміжком 12 px; картка з `vo-stack` чи `vo-form` бере свій проміжок.
- `vo-card-owner`: те, що бачить лише власник. Прозоре тло, пунктирна рамка `field-line`, поруч з заголовком `vo-tag-owner`.
- Одна основна кнопка на екран: у картці з формою — кнопка відправлення; в інших картках дії `secondary`.

```html
<section class="vo-card vo-card-owner" aria-labelledby="admin-h">
  <div class="vo-card-head"><h3 class="vo-h3" id="admin-h">Консоль ZITADEL</h3><span class="vo-tag vo-tag-owner">лише власник</span></div>
  <p class="vo-lead">Користувачі, ролі й налаштування id.voronin.app. Інші люди консолі не бачать.</p>
  <div class="vo-actions"><a class="vo-btn vo-btn-secondary" href="/ui/console">Відкрити консоль</a></div>
</section>
```

React: `Card` (`title`, `aside`, `owner`).
