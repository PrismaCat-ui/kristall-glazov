import { shell, icon, breadcrumbs, ctaBand } from '../layout.mjs';
import { CONTACTS } from '../data.mjs';

const photo = (cls, src, alt, group, caption) =>
  `<button type="button" class="zone-photo ${cls}" data-lightbox-group="${group}" data-lightbox-src="assets/img/${src}" data-lightbox-caption="${caption}" aria-label="Открыть фото: ${caption}"><img src="assets/img/${src}" alt="${alt}" loading="lazy" decoding="async"></button>`;

export function aquaPage() {
  const saunas = ['Русская парная', 'Финская сауна', 'Турецкий хаммам', 'Арома-сауна', 'Соляная сауна', 'Можжевеловая парная', 'Детская сауна +50°C'];

  const content = `
<section class="page-hero page-hero--aqua">
  <div class="container">
    ${breadcrumbs([{ label: 'Главная', href: 'index.html' }, { label: 'Аквацентр' }], '', true)}
    <div class="aqua-hero">
      <div class="aqua-hero__copy" data-reveal>
        <div class="aqua-hero__meta">
          <span class="kicker kicker--light">Советская, 46 · Глазов</span>
          <span class="status-pill" data-aqua-status><span class="status-pill__dot"></span><span data-aqua-status-text>Ежедневно 10:00–22:00</span></span>
        </div>
        <h1 class="display display--xl">Аквацентр<br><em>«33 удовольствия»</em></h1>
        <p class="lead">Тёплые бассейны, сауны на любой вкус, почти 100 метров горок, СПА и летний пляж — всё в одном месте, через дорогу от гостиницы.</p>
        <div class="aqua-hero__actions">
          <a class="btn btn--primary btn--lg" href="prices.html#calculator">Рассчитать стоимость ${icon('arrow-right')}</a>
          <a class="btn btn--ghost btn--lg" href="#pools">Смотреть локации ${icon('arrow-down')}</a>
        </div>
      </div>
      <div class="aqua-hero__collage" data-reveal>
        ${photo('aqua-hero__photo aqua-hero__photo--main', 'aqua-pools-14.webp', 'Девушка плавает на круге в бассейне аквацентра', 'aqua-hero', 'Бассейн с тёплой водой')}
        ${photo('aqua-hero__photo aqua-hero__photo--tall', 'aqua-slides-09.webp', 'Винтовая водная горка на улице', 'aqua-hero', 'Водные горки почти 100 метров')}
        ${photo('aqua-hero__photo aqua-hero__photo--small', 'aqua-thermal-04.webp', 'Турецкий хаммам в термальном комплексе', 'aqua-hero', 'Турецкий хаммам')}
        <div class="aqua-hero__temp"><strong>32–33°C</strong><span>тёплая вода<br>круглый год</span></div>
      </div>
    </div>
  </div>
</section>

<div class="aqua-subnav" data-aqua-subnav>
  <div class="container">
    <nav class="aqua-subnav__inner" aria-label="Локации аквацентра">
      <a href="#pools" class="is-active">Бассейны</a>
      <a href="#thermal">Термальный комплекс</a>
      <a href="#slides">Горки</a>
      <a href="#spa">СПА</a>
      <a href="#kids">Детям</a>
      <a href="#beach">Пляж</a>
      <a href="#food">Фудкорт</a>
      <a href="#guesthouse">Гостевой дом</a>
      <a href="#plan">Карта</a>
      <a href="#tariffs">Тарифы</a>
    </nav>
  </div>
</div>

<section class="section zone zone--pools" id="pools">
  <div class="container zone__grid">
    <div class="zone__copy" data-reveal>
      <span class="kicker">Локация 01 — Бассейны</span>
      <h2 class="display display--lg">Бассейны <em>на любой вкус</em></h2>
      <p class="zone__lead">Релаксационные бассейны с тёплой водой и гидромассажем, бассейн с морской водой и тёплый 25-метровый бассейн под открытым небом. Вода в уличном бассейне держится на уровне 32–33°C — купаться здесь можно круглый год.</p>
      <p class="zone__text">В бассейне с аквабаром можно, не выходя из воды, заказать вкусный коктейль или прохладительный напиток. Для детей — отдельный бассейн с игровым комплексом. А для взрослых — джакузи, купели и фурако: традиционная японская купель из дерева с автономным подогревом для отдыха и прогрева в воде +45…+55°C.</p>
      <div class="zone-features">
        <div class="zone-feature"><strong>25 метров</strong><span>бассейн под открытым небом, работает круглый год</span></div>
        <div class="zone-feature"><strong>32–33°C</strong><span>комфортная температура воды даже зимой</span></div>
        <div class="zone-feature"><strong>Гидромассаж</strong><span>релаксационные бассейны и джакузи</span></div>
        <div class="zone-feature"><strong>Аквабар</strong><span>коктейли и напитки, не выходя из воды</span></div>
      </div>
      <div class="zone__link"><a class="link-arrow" href="prices.html#calculator">Рассчитать стоимость посещения ${icon('arrow-right')}</a></div>
    </div>
    <div class="zone__media zone__media--pools" data-reveal>
      ${photo('zone-photo--main', 'aqua-pools-01.webp', 'Тёплый бассейн с чистой голубой водой', 'pools-gallery', 'Тёплый бассейн аквацентра')}
      ${photo('zone-photo--top', 'aqua-pools-04.webp', 'Девушка с коктейлем у бассейна с аквабаром', 'pools-gallery', 'Аквабар: напитки прямо у воды')}
      ${photo('zone-photo--bottom', 'aqua-pools-03.webp', 'Гости в бассейне с гидромассажем', 'pools-gallery', 'Бассейн с гидромассажем')}
      <div class="zone__badge"><strong>32–33°C</strong><span>круглый год</span></div>
    </div>
  </div>
</section>

<section class="section zone zone--thermal" id="thermal">
  <div class="container zone__grid zone__grid--reverse">
    <div class="zone__copy" data-reveal>
      <span class="kicker kicker--light">Локация 02 — Термальный комплекс</span>
      <h2 class="display display--lg">Жар, пар и <em>полная перезагрузка</em></h2>
      <p class="zone__lead">Термальный комплекс — это многообразие саун на любой вкус. Финская сауна, турецкий хаммам, арома-сауна, соляная, можжевеловая парная и, конечно же, русская парная.</p>
      <p class="zone__text">Это идеальное место для релаксации и оздоровления после насыщенного дня. А для юных гостей работает детская сауна, где температура воздуха не превышает +50°C.</p>
      <div class="sauna-pills">
        ${saunas.map((s) => `<span class="sauna-pill">${icon('flame')} ${s}</span>`).join('\n        ')}
      </div>
      <div class="zone__link"><a class="link-arrow link-arrow--light" href="offers.html#lucky-steam">Банные программы и парения ${icon('arrow-right')}</a></div>
    </div>
    <div class="zone__media zone__media--thermal" data-reveal>
      ${photo('zone-photo--main', 'aqua-thermal-03.webp', 'Гости в деревянной сауне с каменкой', 'thermal-gallery', 'Русская парная')}
      ${photo('zone-photo--top', 'aqua-thermal-04.webp', 'Турецкий хаммам с тёплым камнем', 'thermal-gallery', 'Турецкий хаммам')}
      ${photo('zone-photo--bottom', 'aqua-thermal-19.webp', 'Панорамная сауна с деревянными полками', 'thermal-gallery', 'Панорамная сауна')}
      <div class="zone__badge"><strong>5+</strong><span>саун и парных</span></div>
    </div>
  </div>
</section>

<section class="section zone zone--slides" id="slides">
  <div class="container zone__grid">
    <div class="zone__copy" data-reveal>
      <span class="kicker">Локация 03 — Водные горки</span>
      <h2 class="display display--lg">Почти 100 метров <em>адреналина</em></h2>
      <p class="zone__lead">Водные горки — захватывающее дух развлечение: специальный трубопровод, по которому спускаются на надувных кругах или матрасах, преодолевая повороты и спуски.</p>
      <p class="zone__text">Общая длина горок — почти 100 метров. Они работают внутри комплекса, а в летний период к ним добавляются уличные спуски. Прилив энергии и адреналина гарантирован.</p>
      <div class="zone-features zone-features--three">
        <div class="zone-feature"><strong>«Чёрная дыра»</strong><span>аттракцион для гостей от 10 лет</span></div>
        <div class="zone-feature"><strong>«Гидротруба»</strong><span>для гостей от 12 лет</span></div>
        <div class="zone-feature"><strong>Круги и матрасы</strong><span>спуск на надувных плавсредствах</span></div>
      </div>
      <p class="zone__note">${icon('clock')} Летом уличные горки работают на пляжной территории. Перед посещением аттракционов ознакомьтесь с правилами — они расположены у входа.</p>
      <div class="zone__link"><a class="link-arrow" href="rules.html">Правила посещения ${icon('arrow-right')}</a></div>
    </div>
    <div class="zone__media zone__media--slides" data-reveal>
      ${photo('zone-photo--tall', 'aqua-slides-09.webp', 'Винтовая водная горка на улице', 'slides-gallery', 'Уличная винтовая горка')}
      ${photo('zone-photo--stack1', 'aqua-slides-05.webp', 'Надувные горки на улице', 'slides-gallery', 'Уличные горки летом')}
      ${photo('zone-photo--stack2', 'aqua-slides-02.webp', 'Мальчик на водной горке внутри комплекса', 'slides-gallery', 'Горка внутри комплекса')}
      <div class="zone__badge"><strong>≈100 м</strong><span>водных горок</span></div>
    </div>
  </div>
</section>

<section class="section section--cream more-zones" id="more">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <span class="kicker">Локации 04–07</span>
        <h2 class="display display--lg">Больше, чем <em>бассейн</em></h2>
      </div>
      <div class="section-head__aside">
        <p>После воды хочется тепла и заботы. В «Кристалле» есть СПА, детская зона, летний пляж и фудкорт — можно провести здесь целый день и не заметить, как он пролетел.</p>
      </div>
    </div>
    <div class="zones-grid">
      <article class="zone-card" id="spa" data-reveal>
        <button type="button" class="zone-card__media" data-lightbox-group="spa-gallery" data-lightbox-src="assets/img/aqua-spa-08.webp" data-lightbox-caption="СПА-зона: расслабляющий массаж" aria-label="Открыть фото СПА-зоны">
          <img src="assets/img/aqua-spa-08.webp" alt="Мастер делает расслабляющий массаж в СПА-зоне" loading="lazy" decoding="async">
          <span class="zone-card__tag">${icon('lotus')} СПА</span>
        </button>
        <button type="button" class="zone-card__thumb" data-lightbox-group="spa-gallery" data-lightbox-src="assets/img/aqua-spa-05.webp" data-lightbox-caption="СПА-зона: джакузи" aria-label="Открыть фото: джакузи"><img src="assets/img/aqua-spa-05.webp" alt="Джакузи в СПА-зоне" loading="lazy" decoding="async"></button>
        <button type="button" class="zone-card__thumb" data-lightbox-group="spa-gallery" data-lightbox-src="assets/img/aqua-spa-12.webp" data-lightbox-caption="СПА-зона: аромамасла" aria-label="Открыть фото: аромамасла"><img src="assets/img/aqua-spa-12.webp" alt="Аромамасла для массажа" loading="lazy" decoding="async"></button>
        <div class="zone-card__body">
          <h3 class="display">СПА и восстановление</h3>
          <p>Массажи, индивидуальные парения, аромапарение и суставная гимнастика — настоящий ритуал расслабления и оздоровления. В прайсе СПА-зоны: массажи лица и тела, детский массаж, камни-терапия, кофейный скраб-массаж, медовый массаж, пилинг всего тела и турецкий мыльный массаж.</p>
          <ul class="zone-card__list">
            <li>${icon('check')} Индивидуальные парения на 1–3 человека</li>
            <li>${icon('check')} Авторские СПА-программы и аромапарение</li>
            <li>${icon('check')} «С лёгким паром!» — 2450 ₽ · «Именинник» — 2900 ₽</li>
          </ul>
          <a class="link-arrow link-arrow--sm" href="offers.html#spa">Подробнее об СПА ${icon('arrow-right')}</a>
        </div>
      </article>

      <article class="zone-card" id="kids" data-reveal>
        <button type="button" class="zone-card__media" data-lightbox-group="kids-gallery" data-lightbox-src="assets/img/aqua-kids-02.webp" data-lightbox-caption="Детский бассейн с игровым комплексом" aria-label="Открыть фото детской зоны">
          <img src="assets/img/aqua-kids-02.webp" alt="Детский бассейн с ярким игровым комплексом" loading="lazy" decoding="async">
          <span class="zone-card__tag">${icon('kids')} Детям</span>
        </button>
        <button type="button" class="zone-card__thumb" data-lightbox-group="kids-gallery" data-lightbox-src="assets/img/aqua-kids-08.webp" data-lightbox-caption="Грибок-водопад в детском бассейне" aria-label="Открыть фото: грибок-водопад"><img src="assets/img/aqua-kids-08.webp" alt="Дети под грибком-водопадом" loading="lazy" decoding="async"></button>
        <button type="button" class="zone-card__thumb" data-lightbox-group="kids-gallery" data-lightbox-src="assets/img/aqua-kids-16.webp" data-lightbox-caption="Пенная вечеринка на пляже" aria-label="Открыть фото: пенная вечеринка"><img src="assets/img/aqua-kids-16.webp" alt="Пенная вечеринка на пляже аквацентра" loading="lazy" decoding="async"></button>
        <div class="zone-card__body">
          <h3 class="display">Детская зона</h3>
          <p>Ваш ребёнок почувствует себя как рыбка в воде: детский бассейн с игровым комплексом, детская сауна до +50°C и горки. Летом на улице работает ещё один детский бассейн с грибком-водопадом, а на пляже можно арендовать надувной бассейн для малышей.</p>
          <ul class="zone-card__list">
            <li>${icon('check')} Пенные вечеринки на пляже</li>
            <li>${icon('check')} Детям до 5 лет — только детский бассейн со взрослым</li>
            <li>${icon('check')} Дети до 16 лет — в сопровождении взрослого</li>
          </ul>
          <a class="link-arrow link-arrow--sm" href="prices.html#calculator">Детский вход — 150 ₽ до 4 лет ${icon('arrow-right')}</a>
        </div>
      </article>

      <article class="zone-card" id="beach" data-reveal>
        <button type="button" class="zone-card__media" data-lightbox-group="beach-gallery" data-lightbox-src="assets/img/aqua-beach-04.webp" data-lightbox-caption="Пляжная зона аквацентра" aria-label="Открыть фото пляжной зоны">
          <img src="assets/img/aqua-beach-04.webp" alt="Благоустроенная пляжная зона с водоёмом и шезлонгами" loading="lazy" decoding="async">
          <span class="zone-card__tag">${icon('sun')} Летом</span>
        </button>
        <button type="button" class="zone-card__thumb" data-lightbox-group="beach-gallery" data-lightbox-src="assets/img/aqua-beach-17.webp" data-lightbox-caption="Шезлонги и беседки на пляже" aria-label="Открыть фото: шезлонги"><img src="assets/img/aqua-beach-17.webp" alt="Шезлонги и беседки на пляжной зоне" loading="lazy" decoding="async"></button>
        <button type="button" class="zone-card__thumb" data-lightbox-group="beach-gallery" data-lightbox-src="assets/img/aqua-beach-01.webp" data-lightbox-caption="Фотозона на пляже" aria-label="Открыть фото: фотозона"><img src="assets/img/aqua-beach-01.webp" alt="Девушки в фотозоне на пляже" loading="lazy" decoding="async"></button>
        <div class="zone-card__body">
          <h3 class="display">Пляж</h3>
          <p>Пляжная зона — оазис среди жаркого лета, куда хочется возвращаться за комфортом и правильным отдыхом. Солнце, вода и благоустроенная территория с собственным фудкортом, площадкой для пляжного волейбола и зонами барбекю.</p>
          <ul class="zone-card__list">
            <li>${icon('check')} Шезлонги и зоны отдыха</li>
            <li>${icon('check')} Пляжный волейбол и барбекю</li>
            <li>${icon('check')} Пенные вечеринки в летний сезон</li>
          </ul>
          <a class="link-arrow link-arrow--sm" href="offers.html">Следить за летними событиями ${icon('arrow-right')}</a>
        </div>
      </article>

      <article class="zone-card" id="food" data-reveal>
        <button type="button" class="zone-card__media" data-lightbox-group="food-gallery" data-lightbox-src="assets/img/aqua-food-04.webp" data-lightbox-caption="Ресторанный дворик аквацентра" aria-label="Открыть фото фудкорта">
          <img src="assets/img/aqua-food-04.webp" alt="Светлый зал фудкорта с панорамными окнами" loading="lazy" decoding="async">
          <span class="zone-card__tag">${icon('food')} Фудкорт</span>
        </button>
        <button type="button" class="zone-card__thumb" data-lightbox-group="food-gallery" data-lightbox-src="assets/img/aqua-food-03.webp" data-lightbox-caption="Линия раздачи фудкорта" aria-label="Открыть фото: линия раздачи"><img src="assets/img/aqua-food-03.webp" alt="Линия раздачи фудкорта" loading="lazy" decoding="async"></button>
        <button type="button" class="zone-card__thumb" data-lightbox-group="food-gallery" data-lightbox-src="assets/img/aqua-food-12.webp" data-lightbox-caption="Коктейли в аквабаре" aria-label="Открыть фото: коктейли"><img src="assets/img/aqua-food-12.webp" alt="Девушки с коктейлями у панорамного окна" loading="lazy" decoding="async"></button>
        <div class="zone-card__body">
          <h3 class="display">Фудкорт и аквабар</h3>
          <p>В комплексе есть зона фудкорта: можно перекусить вкусной пиццей или выбрать блюда по меню. В аквабаре — алкогольные и безалкогольные коктейли и свежевыжатые соки. После аквацентра поднимитесь в ресторан боулинга на 2-м этаже.</p>
          <ul class="zone-card__list">
            <li>${icon('check')} Пицца, меню на выбор и свежие соки</li>
            <li>${icon('check')} Ресторан боулинга на 2-м этаже</li>
            <li>${icon('check')} Комплексные обеды для групп от 15 человек по предзаказу</li>
          </ul>
          <a class="link-arrow link-arrow--sm" href="contacts.html">Заказать обед для группы ${icon('arrow-right')}</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--sand guesthouse-section" id="guesthouse">
  <div class="container">
    <div class="guesthouse" data-reveal>
      <div class="guesthouse__media">
        <img class="guesthouse__main" src="assets/img/aqua-guest-01.webp" alt="Номер гостевого дома с двумя кроватями" loading="lazy" decoding="async">
        <img class="guesthouse__small" src="assets/img/aqua-guest-04.webp" alt="Номер с двухъярусными кроватями в гостевом доме" loading="lazy" decoding="async">
      </div>
      <div class="guesthouse__body">
        <span class="kicker">Локация 08 — Гостевой дом</span>
        <h2 class="display display--lg">Остановиться <em>у воды</em></h2>
        <p>Гостевой дом РЦ «Кристалл» — уютное место, где можно остановиться на ночь с семьёй или друзьями. Комфортабельные номера и прилегающая территория напоминают мини-отель на берегу Чёрного моря.</p>
        <div class="guesthouse__gift">${icon('gift')}<span><strong>Безлимитный аквацентр в подарок</strong>При проживании в гостевом доме и покупке завтрака «шведский стол» посещение аквацентра — безлимитное.</span></div>
        <div class="guesthouse__actions">
          <a class="btn btn--aqua btn--lg" href="tel:+79635465515">${icon('phone')} 8 (963) 546-55-15</a>
          <span>Бронирование гостевого дома</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper plan-section" id="plan">
  <div class="container">
    <div class="plan-grid">
      <div class="plan-copy" data-reveal>
        <span class="kicker">Карта аквацентра</span>
        <h2 class="display display--lg">Сориентироваться <em>на месте</em></h2>
        <p class="plan-copy__lead">Три уровня, 30 зон и ни одного лишнего шага. Посмотрите, где находятся бассейны, сауны, детская зона, фудкорт и стартовая площадка горок.</p>
        <div class="plan-legend">
          <div><strong>Вход и раздевалки</strong><span>1 Холл · 2 Женская раздевалка · 3 Мужская раздевалка</span></div>
          <div><strong>Вода и тепло</strong><span>4 Основной бассейн · 8 Бассейн с гидромассажем · 9 Бассейн с баром · 14 Детский бассейн · 15 Финская сауна · 16 Уличный бассейн · 17 Фурако · 21 Хаммам · 23 Соляная сауна · 27 Аромасауна · 28 Можжевеловая парная</span></div>
          <div><strong>Отдых и еда</strong><span>18 Детский бассейн · 19 Надувные горки · 29 Фудкорт · 30 Стартовая площадка</span></div>
        </div>
      </div>
      <div class="plan-media" data-reveal>
        <button type="button" class="plan-media__btn" data-lightbox-group="plan" data-lightbox-src="assets/img/plan.webp" data-lightbox-caption="План аквацентра «Кристалл»" aria-label="Открыть карту аквацентра в полном размере">
          <img src="assets/img/plan.webp" alt="Схема аквацентра «Кристалл» с 30 зонами" loading="lazy" decoding="async">
          <span class="plan-media__zoom">${icon('expand')} Открыть полную карту</span>
        </button>
      </div>
    </div>
  </div>
</section>

<section class="section section--cream tariff-teaser" id="tariffs">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <span class="kicker">Тарифы</span>
        <h2 class="display display--lg">Прозрачные <em>цены</em></h2>
      </div>
      <div class="section-head__aside">
        <p>Режим работы аквацентра — ежедневно с 10:00 до 22:00. Выбирайте удобный формат: на час, на весь день, абонемент или премиум с халатом и удмуртским чаем.</p>
        <a class="link-arrow" href="prices.html">Все тарифы и условия ${icon('arrow-right')}</a>
      </div>
    </div>
    <div class="teaser-grid">
      <div class="teaser-card" data-reveal><span>Будни · 10:00–22:00</span><strong>390 ₽<small>/ час</small></strong><p>1 час · 2 часа — 690 ₽ · 3 часа — 970 ₽ · весь день — 1700 ₽</p></div>
      <div class="teaser-card" data-reveal><span>Выходные и праздники</span><strong>450 ₽<small>/ час</small></strong><p>1 час — 450 ₽ · весь день — 2100 ₽</p></div>
      <div class="teaser-card" data-reveal><span>Премиум-тариф</span><strong>от 570 ₽<small>/ час</small></strong><p>Халат, полотенце, сланцы и удмуртский чай 800 мл включены</p></div>
      <div class="teaser-card teaser-card--accent" data-reveal><span>Детям и именинникам</span><strong>150 ₽<small>до 4 лет</small></strong><p>Именинникам вход бесплатный в день рождения по документу</p></div>
    </div>
    <div class="tariff-teaser__actions" data-reveal>
      <a class="btn btn--primary btn--lg" href="prices.html#calculator">Рассчитать стоимость визита ${icon('arrow-right')}</a>
      <span>Оплата на кассе перед входом. Цены действительны с осени 2026 года.</span>
    </div>
  </div>
</section>

<section class="bring-band">
  <div class="container bring-band__inner">
    <div class="bring-band__copy" data-reveal>
      <span class="kicker kicker--light">Собираясь в аквацентр</span>
      <h2 class="display display--md">Возьмите с собой</h2>
    </div>
    <ul class="bring-list" data-reveal>
      <li>${icon('check')} Купальный костюм</li>
      <li>${icon('check')} Сланцы или резиновые тапочки</li>
      <li>${icon('check')} Полотенце</li>
      <li>${icon('check')} Банные принадлежности</li>
      <li>${icon('check')} Резинка для волос</li>
    </ul>
    <a class="btn btn--ghost-light" href="rules.html">Правила посещения ${icon('arrow-up-right')}</a>
  </div>
</section>

${ctaBand({
  prefix: '',
  title: 'Ждём вас в аквацентре',
  heading: 'Приходите <em>за теплом</em>',
  text: 'Ежедневно с 10:00 до 22:00, Советская, 46. Возьмите купальник, полотенце и хорошее настроение — остальное уже готово.',
  primary: { href: 'prices.html#calculator', label: 'Рассчитать визит' },
  secondary: { href: CONTACTS.aqua.phones[0].href, label: CONTACTS.aqua.phones[0].label },
})}
`;

  return shell({
    title: 'Аквацентр «Кристалл» в Глазове — бассейны, сауны, горки и СПА',
    description: 'Аквацентр «Кристалл» на Советской, 46 в Глазове: тёплый 25-метровый бассейн под открытым небом 32–33°C, сауны и хаммам, горки почти 100 метров, СПА, детская зона, пляж и фудкорт. Ежедневно 10:00–22:00.',
    page: 'aqua',
    active: 'aqua',
    content,
  });
}
