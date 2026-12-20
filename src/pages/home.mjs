import { shell, icon, ctaBand } from '../layout.mjs';
import { roomCard, offerFeature, offerMini, stylizedMap } from '../components.mjs';
import { ROOMS, OFFERS } from '../data.mjs';

const roomBySlug = (slug) => ROOMS.find((r) => r.slug === slug);

export function homePage() {
  const featuredRooms = ['studiya', 'delyuks-s-kukhney', 'komfort', 'standart-uluchshennyy-s-dvuspalnoy-krovatyu'].map(roomBySlug).map((r) => roomCard(r)).join('\n');
  const [newYear, corporate, gift] = OFFERS;

  const content = `
<section class="hero" data-hero>
  <div class="hero__slides" aria-hidden="true">
    <img class="hero__slide is-active" src="assets/img/hero-pools.webp" alt="" fetchpriority="high" decoding="async">
    <img class="hero__slide" src="assets/img/hero-room.webp" alt="" loading="lazy" decoding="async">
    <img class="hero__slide" src="assets/img/hero-thermal.webp" alt="" loading="lazy" decoding="async">
  </div>
  <div class="hero__scrim" aria-hidden="true"></div>
  <div class="container hero__inner">
    <div class="hero__content">
      <span class="kicker kicker--light">Глазов · Советская, 55 / 46</span>
      <h1 class="hero__title display">Два берега<br><em>одного отдыха</em></h1>
      <p class="hero__lead">Гостиница «Кристалл» и аквацентр с тёплыми бассейнами, саунами и СПА — по разные стороны Советской улицы. Один отдых, один ритм, один «Кристалл».</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="booking.html">Забронировать номер ${icon('arrow-right')}</a>
        <a class="btn btn--ghost btn--lg" href="aqua.html">Открыть аквацентр ${icon('arrow-up-right')}</a>
      </div>
    </div>
    <div class="hero__meta">
      <div class="hero__facts">
        <div><strong>32–33°C</strong><span>тёплая вода<br>круглый год</span></div>
        <div><strong>5+ саун</strong><span>парных и хаммам</span></div>
        <div><strong>12</strong><span>категорий номеров</span></div>
      </div>
      <div class="hero__slides-nav" role="tablist" aria-label="Слайды главного экрана">
        <button type="button" class="is-active" data-slide-to="0" aria-label="Показать слайд: бассейны"><span class="hero__slide-num">01</span><span class="hero__slide-label">Бассейны</span></button>
        <button type="button" data-slide-to="1" aria-label="Показать слайд: номера"><span class="hero__slide-num">02</span><span class="hero__slide-label">Номера</span></button>
        <button type="button" data-slide-to="2" aria-label="Показать слайд: термальный комплекс"><span class="hero__slide-num">03</span><span class="hero__slide-label">Сауны</span></button>
      </div>
    </div>
  </div>
</section>

<div class="booking-wrap">
  <div class="container">
    <div class="booking-bar" data-booking-bar>
      <div class="booking-bar__tabs" role="tablist" aria-label="Подбор отдыха">
        <button type="button" class="booking-tab is-active" role="tab" aria-selected="true" data-btab="hotel">${icon('bed')} Отель</button>
        <button type="button" class="booking-tab" role="tab" aria-selected="false" data-btab="aqua">${icon('waves')} Аквацентр</button>
      </div>
      <form class="booking-form booking-panel is-active" data-bpanel="hotel" data-booking-form novalidate>
        <label class="field">
          <span class="field__label">Заезд</span>
          <span class="field__control"><input type="date" name="checkin" required aria-label="Дата заезда">${icon('calendar', 'field__ico')}</span>
        </label>
        <label class="field">
          <span class="field__label">Выезд</span>
          <span class="field__control"><input type="date" name="checkout" required aria-label="Дата выезда">${icon('calendar', 'field__ico')}</span>
        </label>
        <label class="field field--guests">
          <span class="field__label">Гости</span>
          <span class="field__control"><select name="guests" aria-label="Количество гостей"><option value="1">1 гость</option><option value="2" selected>2 гостя</option><option value="3">3 гостя</option><option value="4">4 гостя</option><option value="5">5 и больше</option></select>${icon('chevron-down', 'field__ico')}</span>
        </label>
        <button class="btn btn--primary booking-form__submit" type="submit">Проверить наличие ${icon('arrow-right')}</button>
        <p class="booking-form__msg" data-booking-msg role="alert"></p>
      </form>
      <div class="booking-calc booking-panel" data-bpanel="aqua" hidden>
        <label class="field">
          <span class="field__label">Когда</span>
          <span class="field__control"><select data-quick-day aria-label="День посещения"><option value="weekday">Будни</option><option value="weekend">Выходные и праздники</option></select>${icon('chevron-down', 'field__ico')}</span>
        </label>
        <label class="field">
          <span class="field__label">Сколько времени</span>
          <span class="field__control"><select data-quick-duration aria-label="Длительность посещения"><option value="60">1 час</option><option value="120">2 часа</option><option value="180">3 часа</option><option value="0">Весь день</option></select>${icon('chevron-down', 'field__ico')}</span>
        </label>
        <div class="booking-calc__price"><span>Стандарт · за человека</span><strong data-aqua-quick-price>390 ₽</strong></div>
        <a class="btn btn--primary booking-calc__btn" href="prices.html?day=weekday&duration=60#calculator" data-aqua-quick-link>Рассчитать визит ${icon('arrow-right')}</a>
      </div>
    </div>
  </div>
</div>

<section class="section section--cream intro" id="about">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <span class="kicker">01 — О комплексе</span>
        <h2 class="display display--lg">Один «Кристалл» —<br><em>два адреса отдыха</em></h2>
      </div>
      <div class="section-head__aside">
        <p>На Советской улице в Глазове наши двери открыты по разным сторонам дороги. В отеле — тишина, завтрак и мягкие кровати. В аквацентре — тёплая вода, пар и адреналин. Отдыхайте так, как хочется вам.</p>
        <a class="link-arrow" href="contacts.html">Как нас найти ${icon('arrow-right')}</a>
      </div>
    </div>
    <div class="worlds">
      <a class="world-card world-card--hotel" href="hotel.html" data-reveal>
        <img src="assets/img/hero-room.webp" alt="Номер «Делюкс» в гостинице «Кристалл»" loading="lazy" decoding="async">
        <span class="world-card__shade" aria-hidden="true"></span>
        <span class="world-card__top"><span class="badge badge--white">Советская, 55</span><span class="world-card__index">01</span></span>
        <span class="world-card__body">
          <span class="world-card__label">Гостиница 3★</span>
          <span class="world-card__title display">Номера, завтрак <em>и забота</em></span>
          <span class="world-card__text">12 категорий — от уютного стандарта до студии с кухней. Завтрак «шведский стол» уже включён в стоимость.</span>
          <span class="world-card__cta">Выбрать номер ${icon('arrow-up-right')}</span>
        </span>
      </a>
      <div class="worlds__bridge" aria-hidden="true">
        <span class="worlds__bridge-icon">${icon('transfer')}</span>
        <span>через дорогу</span>
      </div>
      <a class="world-card world-card--aqua" href="aqua.html" data-reveal>
        <img src="assets/img/aqua-pools-14.webp" alt="Девушка плавает на круге в бассейне аквацентра «Кристалл»" loading="lazy" decoding="async">
        <span class="world-card__shade" aria-hidden="true"></span>
        <span class="world-card__top"><span class="badge badge--white">Советская, 46</span><span class="world-card__index">02</span></span>
        <span class="world-card__body">
          <span class="world-card__label">Аквацентр</span>
          <span class="world-card__title display">Вода, тепло <em>и драйв</em></span>
          <span class="world-card__text">25-метровый бассейн под открытым небом, сауны, горки, СПА и летний пляж — для детей и взрослых.</span>
          <span class="world-card__cta">Перейти в аквацентр ${icon('arrow-up-right')}</span>
        </span>
      </a>
    </div>
    <div class="stats-row" data-reveal>
      <div class="stat"><strong>25 <small>м</small></strong><span>бассейн под открытым небом работает круглый год</span></div>
      <div class="stat"><strong>32–33<small>°C</small></strong><span>тёплая вода даже в мороз</span></div>
      <div class="stat"><strong>≈100 <small>м</small></strong><span>водных горок внутри и на улице</span></div>
      <div class="stat"><strong>12</strong><span>категорий номеров — от стандарта до студии</span></div>
    </div>
  </div>
</section>

<section class="section section--paper hotel-preview">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <span class="kicker">02 — Гостиница</span>
        <h2 class="display display--lg">Номера, в которые<br><em>хочется вернуться</em></h2>
      </div>
      <div class="section-head__aside">
        <p>В каждом номере — ортопедический матрас, кондиционер, Wi-Fi, сейф, телевизор и холодильник. А утром — завтрак «шведский стол» в ресторане на первом этаже.</p>
        <a class="link-arrow" href="hotel.html">Все 12 номеров ${icon('arrow-right')}</a>
      </div>
    </div>
    <div class="room-grid room-grid--four">
      ${featuredRooms}
    </div>
    <div class="amenity-strip" data-reveal>
      <span class="amenity-strip__title">Уже включено и доступно</span>
      <div class="amenity-strip__items">
        <span>${icon('breakfast')} Завтрак «шведский стол»</span>
        <span>${icon('wifi')} Wi-Fi на всей территории</span>
        <span>${icon('car')} Парковка</span>
        <span>${icon('room-service')} Room-service</span>
        <span>${icon('conference')} Конференц-зал</span>
        <span>${icon('zap')} Зарядка электромобиля</span>
      </div>
    </div>
  </div>
</section>

<section class="section section--ink aqua-preview" id="aqua">
  <div class="container">
    <div class="section-head section-head--split section-head--light" data-reveal>
      <div>
        <span class="kicker kicker--light">03 — Аквацентр</span>
        <h2 class="display display--lg">Вода, тепло и<br><em>никакой суеты</em></h2>
      </div>
      <div class="section-head__aside">
        <p>Через дорогу от гостиницы — 25-метровый бассейн под открытым небом, тёплая вода 32–33°C круглый год, гидромассаж, аквабар, сауны на любой вкус и почти 100 метров горок.</p>
        <a class="link-arrow link-arrow--light" href="aqua.html">Открыть аквацентр ${icon('arrow-right')}</a>
      </div>
    </div>
    <div class="aqua-bento">
      <a class="bento-card bento-card--pools" href="aqua.html#pools" data-reveal>
        <img src="assets/img/aqua-pools-01.webp" alt="Девушки отдыхают у тёплого бассейна" loading="lazy" decoding="async">
        <span class="bento-card__shade" aria-hidden="true"></span>
        <span class="bento-card__top"><span class="badge badge--white">Круглый год</span><span class="bento-temp"><strong>32–33°C</strong><span>вода</span></span></span>
        <span class="bento-card__body">
          <span class="bento-card__kicker">Бассейны на любой вкус</span>
          <span class="bento-card__title display">Бассейны</span>
          <span class="bento-card__text">25 метров под открытым небом, морская вода, гидромассаж, джакузи и аквабар</span>
        </span>
      </a>
      <a class="bento-card bento-card--thermal" href="aqua.html#thermal" data-reveal>
        <img src="assets/img/aqua-thermal-03.webp" alt="Гости отдыхают в деревянной сауне" loading="lazy" decoding="async">
        <span class="bento-card__shade" aria-hidden="true"></span>
        <span class="bento-card__body">
          <span class="bento-card__kicker">5+ саун и парных</span>
          <span class="bento-card__title display">Термальный комплекс</span>
          <span class="bento-card__text">Русская парная, хаммам, финская, соляная и арома-сауны</span>
        </span>
      </a>
      <a class="bento-card bento-card--slides" href="aqua.html#slides" data-reveal>
        <img src="assets/img/aqua-slides-09.webp" alt="Винтовая водная горка на улице" loading="lazy" decoding="async">
        <span class="bento-card__shade" aria-hidden="true"></span>
        <span class="bento-card__body">
          <span class="bento-card__kicker">≈100 метров</span>
          <span class="bento-card__title display">Горки</span>
        </span>
      </a>
      <div class="bento-side" data-reveal>
        <a class="bento-mini" href="aqua.html#spa">
          <span class="bento-mini__icon">${icon('lotus')}</span>
          <span class="bento-mini__text"><strong>СПА и массаж</strong><small>Авторские программы</small></span>
          ${icon('arrow-up-right')}
        </a>
        <a class="bento-mini" href="aqua.html#kids">
          <span class="bento-mini__icon">${icon('kids')}</span>
          <span class="bento-mini__text"><strong>Детская зона</strong><small>Игровой комплекс и сауна</small></span>
          ${icon('arrow-up-right')}
        </a>
        <a class="bento-mini" href="aqua.html#beach">
          <span class="bento-mini__icon">${icon('sun')}</span>
          <span class="bento-mini__text"><strong>Пляж и фудкорт</strong><small>Летом — шезлонги и барбекю</small></span>
          ${icon('arrow-up-right')}
        </a>
      </div>
    </div>
    <div class="aqua-price-row" data-reveal>
      <div class="aqua-price-row__heading">
        <span class="kicker kicker--light">Тарифы без сюрпризов</span>
        <h3 class="display display--md">От <em>390 ₽</em> за час</h3>
        <p>Будни — 390 ₽/час, выходные — 450 ₽/час. Детям до 4 лет — 150 ₽, именинникам вход бесплатный.</p>
      </div>
      <div class="aqua-price-row__cards">
        <div class="price-chip"><span>Будни</span><strong>390 ₽<small>/ час</small></strong></div>
        <div class="price-chip"><span>Выходные</span><strong>450 ₽<small>/ час</small></strong></div>
        <div class="price-chip"><span>Дети до 4 лет</span><strong>150 ₽</strong></div>
      </div>
      <div class="aqua-price-row__actions">
        <a class="btn btn--primary" href="prices.html#calculator">Рассчитать визит ${icon('arrow-right')}</a>
        <a class="btn btn--ghost-light" href="prices.html">Все тарифы</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--cream offers-preview">
  <div class="container">
    <div class="section-head section-head--row" data-reveal>
      <div>
        <span class="kicker">04 — Сейчас в «Кристалле»</span>
        <h2 class="display display--lg">Поводы прийти<br><em>в ближайшие дни</em></h2>
      </div>
      <a class="link-arrow" href="offers.html">Все акции ${icon('arrow-right')}</a>
    </div>
    <div class="offers-layout">
      ${offerFeature(newYear)}
      <div class="offers-layout__side">
        ${offerMini(corporate)}
        ${offerMini(gift)}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper location" id="location">
  <div class="container">
    <div class="location__grid">
      <div class="location__copy" data-reveal>
        <span class="kicker">05 — Как нас найти</span>
        <h2 class="display display--lg">Всё рядом —<br><em>через дорогу</em></h2>
        <p class="location__lead">Гостиница и аквацентр стоят напротив друг друга на Советской улице. Оставили машину у отеля, перешли дорогу — и вы уже у бассейна.</p>
        <div class="location__facts">
          <a href="hotel.html" class="location-fact">
            <span class="location-fact__icon">${icon('bed')}</span>
            <span><strong>Гостиница · Советская, 55</strong><small>Заезд после 14:00, выезд до 11:00</small></span>
          </a>
          <a href="aqua.html" class="location-fact">
            <span class="location-fact__icon location-fact__icon--aqua">${icon('waves')}</span>
            <span><strong>Аквацентр · Советская, 46</strong><small>Ежедневно 10:00–22:00</small></span>
          </a>
        </div>
      </div>
      ${stylizedMap()}
    </div>
  </div>
</section>

${ctaBand({
  prefix: '',
  title: 'Пора отдохнуть',
  accent: 'свой «Кристалл»',
  text: 'Забронируйте номер на ресепшн или приходите в аквацентр — тёплая вода и забота о вас уже ждут.',
  primary: { href: 'booking.html', label: 'Забронировать номер' },
  secondary: { href: 'tel:+79828198499', label: '+7 (982) 819-84-99' },
})}
`;

  return shell({
    title: 'Гостиница и аквацентр «Кристалл» в Глазове — официальный сайт',
    description: 'Гостиница «Кристалл» и аквацентр с тёплыми бассейнами, саунами, горками и СПА на Советской улице в Глазове. Номера от стандарта до студии, завтрак включён. Бронирование: +7 (982) 819-84-99.',
    page: 'home',
    active: '',
    over: true,
    content,
  });
}
