import { shell, icon, breadcrumbs } from '../layout.mjs';
import { stylizedMap } from '../components.mjs';
import { CONTACTS } from '../data.mjs';

export function contactsPage() {
  const { hotel, aqua, legal } = CONTACTS;
  const content = `
<section class="page-hero page-hero--compact page-hero--light contacts-hero">
  <div class="container">
    ${breadcrumbs([{ label: 'Главная', href: 'index.html' }, { label: 'Контакты' }])}
    <div class="compact-hero" data-reveal>
      <div>
        <span class="kicker">Глазов · улица Советская</span>
        <h1 class="display display--xl">Найти нас <em>просто</em></h1>
      </div>
      <div class="compact-hero__aside">
        <p class="lead">Гостиница и аквацентр «Кристалл» находятся в центре Глазова, на Советской улице, напротив друг друга. Выбирайте, куда хотите прийти сегодня.</p>
        <div class="compact-hero__chips">
          <span class="pill">${icon('bed')} Советская, 55 — гостиница</span>
          <span class="pill">${icon('waves')} Советская, 46 — аквацентр</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper contacts-cards">
  <div class="container">
    <div class="contact-grid">
      <article class="contact-card" data-reveal>
        <div class="contact-card__media">
          <img src="assets/img/hero-room.webp" alt="Номер «Делюкс» в гостинице «Кристалл»" loading="lazy" decoding="async">
          <span class="badge badge--white">${icon('bed')} Советская, 55</span>
        </div>
        <div class="contact-card__body">
          <span class="kicker">Гостиница 3★</span>
          <h2 class="display display--md">Гостиница «Кристалл»</h2>
          <ul class="contact-list">
            <li><span>${icon('pin')}</span><div><strong>Адрес</strong><span>${hotel.address}</span></div></li>
            <li><span>${icon('phone')}</span><div><strong>Ресепшн и бронирование</strong><span>${hotel.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join(' · ')}</span></div></li>
            <li><span>${icon('mail')}</span><div><strong>Email</strong><a href="mailto:${hotel.email}">${hotel.email}</a></div></li>
            <li><span>${icon('clock')}</span><div><strong>Заезд и выезд</strong><span>Заезд ${hotel.checkin}, выезд ${hotel.checkout}</span></div></li>
            <li><span>${icon('breakfast')}</span><div><strong>Завтрак «шведский стол»</strong><span>Включён в стоимость: пн–пт 07:00–10:00, сб–вс 08:00–11:00</span></div></li>
          </ul>
          <div class="contact-card__actions">
            <a class="btn btn--primary" href="booking.html">Забронировать номер ${icon('arrow-right')}</a>
            <a class="btn btn--outline-dark" href="${hotel.mapUrl}" target="_blank" rel="noopener">${icon('pin')} Маршрут ${icon('arrow-up-right')}</a>
          </div>
        </div>
      </article>

      <article class="contact-card contact-card--aqua" data-reveal>
        <div class="contact-card__media">
          <img src="assets/img/aqua-pools-01.webp" alt="Тёплый бассейн аквацентра «Кристалл»" loading="lazy" decoding="async">
          <span class="badge badge--white">${icon('waves')} Советская, 46</span>
        </div>
        <div class="contact-card__body">
          <span class="kicker">Аквацентр</span>
          <h2 class="display display--md">Аквацентр «Кристалл»</h2>
          <ul class="contact-list">
            <li><span>${icon('pin')}</span><div><strong>Адрес</strong><span>${aqua.address}</span></div></li>
            <li><span>${icon('phone')}</span><div><strong>Телефоны</strong><span>${aqua.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join(' · ')}</span></div></li>
            <li><span>${icon('clock')}</span><div><strong>Режим работы</strong><span>${aqua.hours}</span></div></li>
            <li><span>${icon('users')}</span><div><strong>${aqua.groups.label}</strong><span>${aqua.groups.name}: <a href="${aqua.groups.href}">${aqua.groups.phone}</a></span></div></li>
            <li><span>${icon('house')}</span><div><strong>Гостевой дом</strong><span>Бронирование: <a href="${aqua.guestHousePhone.href}">${aqua.guestHousePhone.label}</a></span></div></li>
          </ul>
          <div class="contact-card__actions">
            <a class="btn btn--aqua" href="prices.html#calculator">Тарифы и калькулятор ${icon('arrow-right')}</a>
            <a class="btn btn--outline-dark" href="${aqua.mapUrl}" target="_blank" rel="noopener">${icon('pin')} Маршрут ${icon('arrow-up-right')}</a>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--cream contacts-map">
  <div class="container">
    <div class="location__grid">
      <div class="location__copy" data-reveal>
        <span class="kicker">Схема расположения</span>
        <h2 class="display display--lg">Два адреса —<br><em>одна улица</em></h2>
        <p class="location__lead">Ориентир — центр Глазова, улица Советская. Гостиница и аквацентр стоят напротив друг друга: перешли дорогу — и вы на месте.</p>
        <div class="contacts-way">
          <div><span>${icon('car')}</span><p><strong>На автомобиле</strong>У гостиницы есть парковка для гостей и станция зарядки электромобилей.</p></div>
          <div><span>${icon('transfer')}</span><p><strong>Пешком</strong>От гостиницы до аквацентра — через дорогу, около минуты.</p></div>
          <div><span>${icon('phone')}</span><p><strong>Нужна помощь?</strong>Позвоните на ресепшн: <a href="tel:+79828198499">+7 (982) 819-84-99</a>.</p></div>
        </div>
        <div class="location__actions">
          <a class="btn btn--primary" href="${hotel.mapUrl}" target="_blank" rel="noopener">${icon('pin')} Гостиница на карте ${icon('arrow-up-right')}</a>
          <a class="btn btn--outline-dark" href="${aqua.mapUrl}" target="_blank" rel="noopener">${icon('pin')} Аквацентр на карте ${icon('arrow-up-right')}</a>
        </div>
      </div>
      ${stylizedMap()}
    </div>
  </div>
</section>

<section class="section section--paper requisites-section">
  <div class="container">
    <div class="requisites-grid">
      <div class="requisites-card" data-reveal>
        <span class="kicker">Реквизиты</span>
        <h2 class="display display--md">Данные организации</h2>
        <dl class="requisites-list">
          <div><dt>Организация</dt><dd>${legal.name}</dd></div>
          <div><dt>ИНН</dt><dd>${legal.inn}</dd></div>
          <div><dt>ОГРНИП</dt><dd>${legal.ogrnip}</dd></div>
          <div><dt>Юридический адрес</dt><dd>${legal.address}</dd></div>
          <div><dt>Email</dt><dd><a href="mailto:${hotel.email}">${hotel.email}</a></dd></div>
        </dl>
      </div>
      <div class="coop-card" data-reveal>
        <span class="kicker kicker--light">Сотрудничество</span>
        <h2 class="display display--md">Группам <em>и турагентствам</em></h2>
        <p>Организуем отдых для групп и сотрудничаем с турагентствами на взаимовыгодных условиях. Комплексные обеды для групп от 15 человек заказываются заранее.</p>
        <div class="coop-card__contact">
          <span>${icon('users')}</span>
          <div><strong>Наталия</strong><a href="tel:+79068187514">+7 (906) 818-75-14</a><small>групповые заявки и турагентства</small></div>
        </div>
        <a class="btn btn--primary" href="tel:+79068187514">${icon('phone')} Обсудить заявку</a>
      </div>
    </div>
  </div>
</section>
`;

  return shell({
    title: 'Контакты — гостиница и аквацентр «Кристалл» в Глазове',
    description: 'Контакты гостиницы «Кристалл» (Глазов, Советская, 55) и аквацентра (Советская, 46): телефоны, режим работы, схема расположения и реквизиты.',
    page: 'contacts',
    active: 'contacts',
    content,
  });
}
