import { shell, icon, breadcrumbs } from '../layout.mjs';
import { roomCard } from '../components.mjs';
import { ROOMS, guestsLabel } from '../data.mjs';

export function roomPage(room) {
  const p = '../';
  const base = `${p}assets/img/rooms/${room.slug}`;
  const idx = ROOMS.findIndex((r) => r.slug === room.slug);
  const others = [1, 2, 3].map((k) => ROOMS[(idx + k) % ROOMS.length]);
  const thumbs = Array.from({ length: room.images }, (_, i) => {
    const n = i + 1;
    return `<button type="button" class="room-gallery__thumb${i === 0 ? ' is-active' : ''}" data-gallery-thumb="${i}" data-lightbox-group="room-${room.slug}" data-lightbox-src="${base}-${n}.webp" data-lightbox-caption="${room.name} · фото ${n} из ${room.images}" aria-label="Открыть фото ${n}">
          <img src="${base}-${n}.webp" alt="${room.name} — фото ${n}" loading="lazy" decoding="async">
        </button>`;
  }).join('\n        ');

  const content = `
<section class="room-page">
  <div class="container">
    ${breadcrumbs([{ label: 'Главная', href: 'index.html' }, { label: 'Гостиница', href: 'hotel.html' }, { label: room.name }], p)}
    <div class="room-hero">
      <div class="room-gallery" data-gallery="room-${room.slug}">
        <button type="button" class="room-gallery__main" data-gallery-main data-lightbox-group="room-${room.slug}" data-lightbox-src="${base}-1.webp" data-lightbox-caption="${room.name} · фото 1 из ${room.images}" aria-label="Открыть фото номера на весь экран">
          <img src="${base}-1.webp" alt="${room.coverAlt}" data-gallery-main-img fetchpriority="high" decoding="async">
          <span class="room-gallery__zoom">${icon('expand')} Увеличить</span>
          ${room.badge ? `<span class="badge badge--white room-gallery__badge">${room.badge}</span>` : ''}
        </button>
        <div class="room-gallery__thumbs">
        ${thumbs}
        </div>
      </div>
      <aside class="room-info">
        <span class="kicker">${room.categoryLabel}</span>
        <h1 class="display display--lg">${room.name}</h1>
        <p class="room-info__desc">${room.description}</p>
        <dl class="room-info__facts">
          <div><dt>Площадь</dt><dd>${room.area}</dd></div>
          <div><dt>Гости</dt><dd>${guestsLabel(room)}</dd></div>
          <div class="room-info__facts-wide"><dt>Кровати</dt><dd>${room.beds}</dd></div>
        </dl>
        <div class="room-info__incl">${icon('breakfast')} <span>Завтрак «шведский стол» включён в стоимость</span></div>
        <div class="room-info__actions">
          <a class="btn btn--primary btn--lg" href="${p}booking.html?room=${room.slug}#request">Забронировать ${icon('arrow-right')}</a>
          <a class="btn btn--outline-dark btn--lg" href="tel:+79828198499">${icon('phone')} +7 (982) 819-84-99</a>
        </div>
        <p class="room-info__note">Заезд после 14:00, выезд до 11:00. Точную стоимость и наличие номера на ваши даты уточняйте при бронировании.</p>
        <div class="room-info__chips">
          ${room.highlights.map((h) => `<span class="pill">${h}</span>`).join('')}
        </div>
      </aside>
    </div>

    <div class="room-details">
      <div class="room-details__features" data-reveal>
        <span class="kicker">В номере</span>
        <h2 class="display display--md">Всё продумано <em>для отдыха</em></h2>
        <ul class="feature-grid">
          ${room.features.map((f) => `<li><span class="feature-grid__icon">${icon(f.icon)}</span><span>${f.label}</span></li>`).join('\n          ')}
        </ul>
      </div>
      <aside class="room-booking-card" data-reveal>
        <span class="kicker kicker--light">Условия проживания</span>
        <h2 class="display display--md">Осталось выбрать <em>даты</em></h2>
        <ul class="room-booking-card__list">
          <li>${icon('clock')} <span><strong>Заезд после 14:00</strong>, выезд до 11:00</span></li>
          <li>${icon('breakfast')} <span>Завтрак «шведский стол» включён: пн–пт 07:00–10:00, сб–вс 08:00–11:00</span></li>
          <li>${icon('baby')} <span>Детская кроватка — по запросу</span></li>
          <li>${icon('wifi')} <span>Wi-Fi и парковка для гостей</span></li>
          <li>${icon('waves')} <span>Аквацентр — через дорогу, на Советской, 46</span></li>
        </ul>
        <div class="room-booking-card__actions">
          <a class="btn btn--primary btn--block" href="${p}booking.html?room=${room.slug}#request">Оставить заявку ${icon('arrow-right')}</a>
          <a class="btn btn--ghost-light btn--block" href="${p}hotel.html#rooms">Все номера</a>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="section section--cream room-others">
  <div class="container">
    <div class="section-head section-head--row" data-reveal>
      <div>
        <span class="kicker">Смотрите также</span>
        <h2 class="display display--lg">Другие <em>номера</em></h2>
      </div>
      <a class="link-arrow" href="${p}hotel.html#rooms">Все 12 номеров ${icon('arrow-right')}</a>
    </div>
    <div class="room-grid room-grid--three">
      ${others.map((r) => roomCard(r, p)).join('\n      ')}
    </div>
  </div>
</section>
`;

  return shell({
    title: `${room.name} — гостиница «Кристалл» в Глазове`,
    description: `${room.name} в гостинице «Кристалл» (Глазов, Советская, 55): ${room.area}, ${guestsLabel(room)}. ${room.description}`,
    prefix: p,
    page: 'room',
    active: 'hotel',
    content,
  });
}
