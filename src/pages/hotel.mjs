import { shell, icon, breadcrumbs, ctaBand } from '../layout.mjs';
import { roomCard } from '../components.mjs';
import { ROOMS, ROOM_FILTERS } from '../data.mjs';

export function hotelPage() {
  const cards = ROOMS.map((r) => roomCard(r)).join('\n');
  const chips = ROOM_FILTERS.map((f, i) => {
    const count = f.id === 'all' ? ROOMS.length : ROOMS.filter((r) => r.tags.includes(f.id)).length;
    return `<button type="button" class="chip${i === 0 ? ' is-active' : ''}" data-filter="${f.id}" aria-pressed="${i === 0}">${f.label} <span>${count}</span></button>`;
  }).join('\n        ');

  const services = [
    { icon: 'breakfast', title: 'Завтрак «шведский стол»', text: 'Включён в стоимость. Ресторан на 1-м этаже: по будням 07:00–10:00, по выходным 08:00–11:00.' },
    { icon: 'room-service', title: 'Room-service', text: 'Обслуживание в номере — подробности на ресепшн.' },
    { icon: 'wifi', title: 'Wi-Fi', text: 'Доступ на всей территории гостиницы.' },
    { icon: 'car', title: 'Парковка', text: 'Своя парковка для гостей гостиницы.' },
    { icon: 'conference', title: 'Конференц-зал', text: 'Пространство для встреч, переговоров и мероприятий.' },
    { icon: 'laundry', title: 'Прачечная', text: 'Услуги прачечной для гостей.' },
    { icon: 'baby', title: 'Детская кроватка', text: 'Предоставляется по запросу.' },
    { icon: 'zap', title: 'Зарядка электромобиля', text: 'Станция для зарядки электромобилей на территории.' },
  ];

  const hotelOffers = [
    { icon: 'sparkle', title: 'Романтическое свидание', text: 'Идеальный вечер для двоих в гостинице «Кристалл».' },
    { icon: 'gift', title: 'День рождения в гостинице', text: 'Специальные предложения к знаменательной дате.' },
    { icon: 'kids', title: 'Детский клуб', text: 'Специальное предложение для жителей гостиницы.' },
    { icon: 'users', title: 'Корпоративная программа', text: 'Для компаний от 10 человек — вместе с аквацентром.' },
  ];

  const content = `
<section class="page-hero page-hero--hotel">
  <div class="container">
    ${breadcrumbs([{ label: 'Главная', href: 'index.html' }, { label: 'Гостиница' }])}
    <div class="page-hero__grid">
      <div class="page-hero__copy" data-reveal>
        <span class="kicker">Советская, 55 · гостиница 3★</span>
        <h1 class="display display--xl">Гостиница,<br><em>в которую возвращаются</em></h1>
        <p class="lead">12 категорий номеров — от компактного одноместного до студии с кухней. Завтрак «шведский стол» включён в стоимость, а аквацентр с бассейнами и саунами — через дорогу.</p>
        <div class="page-hero__actions">
          <a class="btn btn--primary btn--lg" href="#rooms">Выбрать номер ${icon('arrow-down')}</a>
          <a class="btn btn--outline-dark btn--lg" href="booking.html">Забронировать</a>
        </div>
        <dl class="page-hero__facts">
          <div><dt>Заезд</dt><dd>после 14:00</dd></div>
          <div><dt>Выезд</dt><dd>до 11:00</dd></div>
          <div><dt>Завтрак</dt><dd>включён</dd></div>
        </dl>
      </div>
      <div class="page-hero__mosaic" data-reveal>
        <figure class="page-hero__mosaic-main"><img src="assets/img/hero-room.webp" alt="Просторный номер «Делюкс» с двуспальной кроватью и диваном" fetchpriority="high"></figure>
        <figure class="page-hero__mosaic-a"><img src="assets/img/rooms/studiya-cover.webp" alt="Студия с кухонной зоной" loading="lazy"></figure>
        <figure class="page-hero__mosaic-b"><img src="assets/img/hotel-breakfast-table.webp" alt="Завтрак в гостинице «Кристалл»" loading="lazy"></figure>
        <div class="page-hero__stamp"><strong>3★</strong><span>12 номеров<br>завтрак включён</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper rooms-section" id="rooms">
  <div class="container">
    <div class="section-head section-head--row" data-reveal>
      <div>
        <span class="kicker">01 — Номера и цены</span>
        <h2 class="display display--lg">Выберите <em>свой номер</em></h2>
      </div>
      <p class="section-head__note">Цены зависят от даты и категории. Точную стоимость и наличие подтвердит администратор — или подберите номер онлайн.</p>
    </div>
    <div class="filter-chips" role="group" aria-label="Фильтр номеров" data-room-filters>
        ${chips}
    </div>
    <div class="room-grid room-grid--three" data-rooms-grid>
      ${cards}
    </div>
    <div class="rooms-empty" data-rooms-empty hidden>
      <p>В этой категории пока нет номеров.</p>
      <button class="btn btn--outline-dark btn--small" type="button" data-filter-reset>Показать все номера</button>
    </div>
    <div class="rooms-note" data-reveal>
      <span>${icon('bed')} Во всех номерах: ортопедические матрасы, кондиционер, Wi-Fi, телевизор, холодильник, сейф, телефон, фен, полотенца и тапочки.</span>
      <span>${icon('breakfast')} Завтрак «шведский стол» включён в стоимость проживания.</span>
    </div>
  </div>
</section>

<section class="section section--cream service-section" id="service">
  <div class="container">
    <div class="service-grid">
      <div class="service-media" data-reveal>
        <img class="service-media__main" src="assets/img/hotel-breakfast-table.webp" alt="Завтрак в ресторане гостиницы «Кристалл»" loading="lazy" decoding="async">
        <img class="service-media__small" src="assets/img/hotel-lobby.webp" alt="Зона отдыха в гостинице" loading="lazy" decoding="async">
        <div class="service-media__card">
          <span class="service-media__card-icon">${icon('breakfast')}</span>
          <div><strong>Завтрак включён</strong><span>пн–пт 07:00–10:00<br>сб–вс 08:00–11:00</span></div>
        </div>
      </div>
      <div class="service-copy" data-reveal>
        <span class="kicker">02 — Сервис</span>
        <h2 class="display display--lg">Всё для спокойного <em>отдыха</em></h2>
        <p class="service-copy__lead">Мы продумали мелочи, чтобы вы занимались только приятным: спали, гуляли, плавали и возвращались в тёплый номер.</p>
        <div class="service-list">
          ${services.map((s) => `<div class="service-item"><span class="service-item__icon">${icon(s.icon)}</span><div><strong>${s.title}</strong><p>${s.text}</p></div></div>`).join('\n          ')}
        </div>
        <div class="service-copy__note">
          ${icon('waves')}
          <p>Гостям гостиницы доступны бассейн, термальный комплекс, гриль-бар, боулинг и детский городок в аквацентре напротив. <a href="aqua.html">Посмотреть аквацентр ${icon('arrow-right')}</a></p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper hotel-specials">
  <div class="container">
    <div class="section-head section-head--row" data-reveal>
      <div>
        <span class="kicker">03 — Предложения гостиницы</span>
        <h2 class="display display--lg">Повод остаться <em>подольше</em></h2>
      </div>
      <a class="link-arrow" href="offers.html">Все акции ${icon('arrow-right')}</a>
    </div>
    <div class="special-grid">
      ${hotelOffers.map((o) => `<article class="special-card" data-reveal><span class="special-card__icon">${icon(o.icon)}</span><h3 class="display">${o.title}</h3><p>${o.text}</p></article>`).join('\n      ')}
    </div>
    <p class="special-note">Условия и стоимость предложений уточняйте на ресепшн по телефону <a href="tel:+79828198499">+7 (982) 819-84-99</a>.</p>
  </div>
</section>

${ctaBand({
  prefix: '',
  title: 'Ждём вас в «Кристалле»',
  accent: 'номер',
  text: 'Заезд после 14:00, выезд до 11:00. Завтрак «шведский стол» уже включён в стоимость.',
  primary: { href: 'booking.html', label: 'Забронировать номер' },
  secondary: { href: 'tel:+79828198499', label: '+7 (982) 819-84-99' },
})}
`;

  return shell({
    title: 'Гостиница «Кристалл» в Глазове — номера, цены и бронирование',
    description: 'Гостиница «Кристалл» на Советской, 55 в Глазове: 12 категорий номеров от стандарта до студии с кухней, завтрак «шведский стол» включён. Заезд после 14:00, выезд до 11:00.',
    page: 'hotel',
    active: 'hotel',
    content,
  });
}
