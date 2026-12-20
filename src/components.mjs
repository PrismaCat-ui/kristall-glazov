import { icon } from './layout.mjs';
import { guestsLabel } from './data.mjs';

const CARD_DESC = {
  'delyuks-s-kukhney': 'Для семьи или долгого отдыха: две кровати, диван и собственная кухня.',
  'studiya': 'Самая просторная категория: двуспальная кровать, диван, кресло и кухня.',
  'delyuks': 'Две кровати, мягкий диван и большие окна с видом на город.',
  'komfort-dvukhkomnatnyy': 'Спальня и гостиная: личное пространство и комфорт на несколько дней.',
  'komfort': 'Светлый номер с балконом, двуспальной кроватью, диваном и кофемашиной.',
  'polulyuks': 'Балкон, двуспальная кровать, кресла и столик для долгих вечеров.',
  'standart-uluchshennyy-s-dvuspalnoy-krovatyu': 'Большая кровать, кресло-кровать и кофемашина — для пары или семьи.',
  'standart-uluchshennyy': 'Большая кровать, мягкое кресло и тихий вид во двор.',
  'standart-semeynyy': 'Семейный номер на троих: две кровати и большой рабочий стол.',
  'standart-s-dvumya-razdelnymi-krovatyami': 'Две раздельные кровати — удобно друзьям, коллегам или родственникам.',
  'standart-s-dvuspalnoy-krovatyu': 'Двуспальная кровать с ортопедическим матрасом и видом на город.',
  'odnomestnyy': 'Компактный номер для одного гостя с рабочей зоной.',
};

export function roomCard(room, prefix = '') {
  const title = room.shortName || room.name;
  return `<article class="room-card" data-room-card data-tags="${room.tags.join(' ')}" data-reveal>
  <a class="room-card__media" href="${prefix}rooms/${room.slug}.html" aria-label="${room.name} — подробнее">
    <img src="${prefix}assets/img/rooms/${room.slug}-cover.webp" alt="${room.coverAlt}" loading="lazy" decoding="async">
    ${room.badge ? `<span class="badge badge--white">${room.badge}</span>` : ''}
    <span class="room-card__arrow">${icon('arrow-up-right')}</span>
  </a>
  <div class="room-card__body">
    <div class="room-card__head">
      <h3 class="room-card__title"><a href="${prefix}rooms/${room.slug}.html">${title}</a></h3>
      <span class="room-card__area">${room.area}</span>
    </div>
    <p class="room-card__desc">${CARD_DESC[room.slug] || room.description}</p>
    <ul class="room-card__meta">
      <li>${icon('users')} ${guestsLabel(room)}</li>
      <li>${icon('bed')} ${room.bedsShort}</li>
    </ul>
    <div class="room-card__foot">
      <span class="room-card__incl">${icon('breakfast')} Завтрак включён</span>
      <a class="link-arrow link-arrow--sm" href="${prefix}booking.html?room=${room.slug}#request">Забронировать ${icon('arrow-right')}</a>
    </div>
  </div>
</article>`;
}

export function offerFeature(offer, prefix = '', light = true) {
  return `<a class="offer-feature" href="${prefix}offers.html#${offer.id}" data-reveal>
  <img src="${prefix}${offer.image}" alt="${offer.title}" loading="lazy" decoding="async">
  <span class="offer-feature__shade"></span>
  <span class="offer-feature__content">
    <span class="badge badge--amber">${offer.badge}</span>
    <span class="offer-feature__title display">${offer.title}</span>
    <span class="offer-feature__text">${offer.text}</span>
    <span class="link-arrow link-arrow--light">Подробнее об акции ${icon('arrow-right')}</span>
  </span>
</a>`;
}

export function offerMini(offer, prefix = '') {
  return `<a class="offer-mini" href="${prefix}offers.html#${offer.id}" data-reveal>
  <span class="offer-mini__media"><img src="${prefix}${offer.image}" alt="${offer.title}" loading="lazy" decoding="async"></span>
  <span class="offer-mini__body">
    <span class="offer-mini__badge">${offer.badge}</span>
    <span class="offer-mini__title display">${offer.title}</span>
    <span class="offer-mini__text">${offer.short}</span>
    <span class="link-arrow link-arrow--sm">Подробнее ${icon('arrow-right')}</span>
  </span>
</a>`;
}

export function stylizedMap(prefix = '') {
  return `<div class="map-card" data-reveal>
  <svg class="map-card__svg" viewBox="0 0 720 560" role="img" aria-labelledby="map-title map-desc">
    <title id="map-title">Гостиница и аквацентр «Кристалл» на карте Глазова</title>
    <desc id="map-desc">Гостиница находится на Советской, 55, аквацентр — напротив, на Советской, 46. Через дорогу, примерно минута пешком.</desc>
    <defs>
      <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="#0c2531" stroke-opacity=".055" stroke-width="1"/>
      </pattern>
      <filter id="map-shadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0c2531" flood-opacity=".18"/>
      </filter>
    </defs>
    <rect width="720" height="560" fill="#ece8df"/>
    <rect width="720" height="560" fill="url(#map-grid)"/>
    <!-- park zones -->
    <g fill="#d6dfcb">
      <circle cx="70" cy="470" r="72"/><circle cx="150" cy="515" r="52"/><circle cx="660" cy="95" r="66"/><circle cx="610" cy="55" r="42"/>
    </g>
    <g fill="#b9c9ac">
      <circle cx="48" cy="452" r="22"/><circle cx="96" cy="486" r="16"/><circle cx="658" cy="86" r="20"/><circle cx="630" cy="126" r="12"/>
    </g>
    <!-- road -->
    <rect x="308" y="0" width="104" height="560" fill="#d7d2c7"/>
    <path d="M308 0v560M412 0v560" stroke="#c3bdb0" stroke-width="2"/>
    <path d="M360 8V552" stroke="#fbf8f3" stroke-width="3" stroke-dasharray="20 18" opacity=".9"/>
    <!-- crosswalk -->
    <g fill="#fbf8f3">
      <rect x="316" y="300" width="88" height="6" rx="3"/><rect x="316" y="310" width="88" height="6" rx="3"/><rect x="316" y="320" width="88" height="6" rx="3"/><rect x="316" y="330" width="88" height="6" rx="3"/>
    </g>
    <!-- route -->
    <path d="M272 322h176" stroke="none"/>
    <!-- road label -->
    <text x="360" y="486" text-anchor="middle" transform="rotate(-90 360 486)" font-family="Manrope, sans-serif" font-weight="700" font-size="13" letter-spacing="3.2" fill="#8d877b">УЛ. СОВЕТСКАЯ</text>
    <!-- hotel block -->
    <a href="${prefix}hotel.html" aria-label="Гостиница «Кристалл», Советская, 55">
      <g filter="url(#map-shadow)">
        <rect x="38" y="112" width="236" height="208" rx="24" fill="#0c2531"/>
      </g>
      <rect x="60" y="112" width="66" height="5" rx="2.5" fill="#c98a4b"/>
      <text x="62" y="151" font-family="Manrope, sans-serif" font-weight="700" font-size="13" letter-spacing="2.4" fill="#9fc4cc">ГОСТИНИЦА 3★</text>
      <text x="58" y="251" font-family="'Cormorant Garamond', serif" font-weight="600" font-size="92" fill="#f2d3a7">55</text>
      <text x="164" y="206" font-family="Manrope, sans-serif" font-weight="600" font-size="14" fill="#ffffff">Кристалл</text>
      <text x="164" y="226" font-family="Manrope, sans-serif" font-weight="500" font-size="12" fill="#a9bcc3">заезд после 14:00</text>
      <text x="164" y="244" font-family="Manrope, sans-serif" font-weight="500" font-size="12" fill="#a9bcc3">завтрак включён</text>
      <g fill="none" stroke="#f2d3a7" stroke-width="1.8" stroke-linecap="round" opacity=".85">
        <path d="M62 291h12M80 291h12M62 300h12M80 300h12"/>
      </g>
      <text x="108" y="300" font-family="Manrope, sans-serif" font-weight="600" font-size="12" fill="#ffffff">Советская, 55</text>
    </a>
    <!-- aqua block -->
    <a href="${prefix}aqua.html" aria-label="Аквацентр «Кристалл», Советская, 46">
      <g filter="url(#map-shadow)">
        <rect x="446" y="160" width="236" height="208" rx="24" fill="#1a7a8c"/>
      </g>
      <rect x="468" y="160" width="66" height="5" rx="2.5" fill="#d9f0f2"/>
      <text x="470" y="199" font-family="Manrope, sans-serif" font-weight="700" font-size="13" letter-spacing="2.4" fill="#c4e8ec">АКВАЦЕНТР</text>
      <text x="466" y="297" font-family="'Cormorant Garamond', serif" font-weight="600" font-size="92" fill="#ffffff">46</text>
      <text x="570" y="250" font-family="Manrope, sans-serif" font-weight="600" font-size="14" fill="#ffffff">Кристалл</text>
      <text x="570" y="270" font-family="Manrope, sans-serif" font-weight="500" font-size="12" fill="#c4e8ec">10:00–22:00</text>
      <text x="570" y="288" font-family="Manrope, sans-serif" font-weight="500" font-size="12" fill="#c4e8ec">ежедневно</text>
      <g fill="none" stroke="#f2d3a7" stroke-width="1.8" stroke-linecap="round" opacity=".9">
        <path d="M470 337c5-5 10-5 15 0s10 5 15 0 10-5 15 0M470 346c5-5 10-5 15 0s10 5 15 0 10-5 15 0"/>
      </g>
      <text x="528" y="346" font-family="Manrope, sans-serif" font-weight="600" font-size="12" fill="#ffffff">Советская, 46</text>
    </a>
    <!-- dotted bridge route -->
    <path d="M278 321h164" fill="none" stroke="#c98a4b" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="1 10"/>
    <circle cx="278" cy="321" r="5" fill="#c98a4b"/><circle cx="442" cy="321" r="5" fill="#c98a4b"/>
    <g filter="url(#map-shadow)">
      <rect x="294" y="368" width="132" height="34" rx="17" fill="#fcfaf6"/>
    </g>
    <text x="360" y="390" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="700" font-size="12" letter-spacing=".4" fill="#0c2531">через дорогу</text>
    <!-- little orientation labels -->
    <text x="40" y="48" font-family="Manrope, sans-serif" font-weight="700" font-size="11" letter-spacing="2.2" fill="#8d877b">ГЛАЗОВ · ЦЕНТР</text>
    <g transform="translate(660 486)">
      <circle r="26" fill="#fcfaf6"/>
      <path d="M0 -14 6 7 0 3 -6 7Z" fill="#0c2531"/>
      <text x="0" y="21" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="700" font-size="9" fill="#0c2531">С</text>
    </g>
  </svg>
  <div class="map-card__actions">
    <a class="btn btn--small btn--ink" href="${prefix}contacts.html">Схема и контакты ${icon('arrow-right')}</a>
    <a class="btn btn--small btn--outline-dark" href="https://yandex.ru/maps/?text=%D0%93%D0%BB%D0%B0%D0%B7%D0%BE%D0%B2%2C%20%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%B0%D1%8F%2046" target="_blank" rel="noopener">Яндекс Карты ${icon('arrow-up-right')}</a>
  </div>
</div>`;
}
