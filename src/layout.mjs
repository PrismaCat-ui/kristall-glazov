import { sprite } from './icons.mjs';
import { CONTACTS } from './data.mjs';

export const icon = (name, cls = '') =>
  `<svg class="icon${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

export function logo(prefix = '', cls = '') {
  return `<a class="brand${cls ? ' ' + cls : ''}" href="${prefix}index.html" aria-label="Кристалл — гостиница и аквацентр">
    <svg class="brand__mark" viewBox="0 0 40 44" aria-hidden="true">
      <path d="M20 1.8 37.2 19.2 20 42.2 2.8 19.2 20 1.8Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M9.4 22.8c3.5-4.2 7.1-4.2 10.6 0s7.1 4.2 10.6 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M11.8 29c2.7-2.8 5.5-2.8 8.2 0s5.5 2.8 8.2 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
    </svg>
    <span class="brand__text">
      <span class="brand__name">Кристалл</span>
      <span class="brand__sub">гостиница · аквацентр</span>
    </span>
  </a>`;
}

const NAV = [
  { id: 'hotel', label: 'Гостиница', href: 'hotel.html' },
  { id: 'aqua', label: 'Аквацентр', href: 'aqua.html' },
  { id: 'prices', label: 'Тарифы', href: 'prices.html' },
  { id: 'offers', label: 'Акции', href: 'offers.html' },
  { id: 'contacts', label: 'Контакты', href: 'contacts.html' },
];

export function head({ title, description, prefix = '', page = '', ogImage = 'assets/img/og-cover.jpg' }) {
  const p = prefix;
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#0c2531">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${p}${ogImage}">
  <link rel="icon" href="${p}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="${p}assets/fonts/manrope-400-normal-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${p}assets/fonts/cormorant-600-normal-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${p}assets/css/fonts.css">
  <link rel="stylesheet" href="${p}assets/css/styles.css">
  <script>document.documentElement.classList.add('js');</script>
</head>`;
}

export function header({ active = '', prefix = '', over = false } = {}) {
  const p = prefix;
  const nav = NAV.map(
    (n) => `<a class="site-nav__link${active === n.id ? ' is-active' : ''}" href="${p}${n.href}"${active === n.id ? ' aria-current="page"' : ''}>${n.label}</a>`
  ).join('\n        ');
  return `<a class="skip-link" href="#main">Перейти к содержанию</a>
<header class="site-header ${over ? 'site-header--over' : 'site-header--solid'}" data-header>
  <div class="container site-header__inner">
    ${logo(p)}
    <nav class="site-nav" aria-label="Основная навигация">
        ${nav}
    </nav>
    <div class="site-header__actions">
      <a class="site-header__phone" href="tel:+79828198499" aria-label="Ресепшн гостиницы: +7 (982) 819-84-99">
        <span class="site-header__phone-label">Ресепшн · бронь</span>
        <span class="site-header__phone-num">+7 (982) 819-84-99</span>
      </a>
      <a class="btn btn--small btn--aqua site-header__cta" href="${p}booking.html">Забронировать</a>
      <button class="burger" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobile-menu" data-menu-open>
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" data-menu aria-hidden="true">
  <div class="container mobile-menu__top">
    ${logo(p, 'brand--menu')}
    <button class="mobile-menu__close" type="button" aria-label="Закрыть меню" data-menu-close>${icon('close')}</button>
  </div>
  <div class="container mobile-menu__body">
    <nav class="mobile-menu__nav" aria-label="Мобильная навигация">
      ${NAV.map((n, i) => `<a class="mobile-menu__link${active === n.id ? ' is-active' : ''}" href="${p}${n.href}"><span class="mobile-menu__num">0${i + 1}</span><span>${n.label}</span>${icon('arrow-up-right')}</a>`).join('\n      ')}
      <a class="mobile-menu__link${active === 'booking' ? ' is-active' : ''}" href="${p}booking.html"><span class="mobile-menu__num">0${NAV.length + 1}</span><span>Бронирование</span>${icon('arrow-up-right')}</a>
    </nav>
    <div class="mobile-menu__foot">
      <div class="mobile-menu__contact">
        <span class="mobile-menu__label">Гостиница · Советская, 55</span>
        <a href="tel:+79828198499">+7 (982) 819-84-99</a>
        <span>заезд после 14:00 · выезд до 11:00</span>
      </div>
      <div class="mobile-menu__contact">
        <span class="mobile-menu__label">Аквацентр · Советская, 46</span>
        <a href="tel:+73414154808">+7 (34141) 5-48-08</a>
        <span>ежедневно 10:00–22:00</span>
      </div>
    </div>
  </div>
</div>`;
}

export function footer(prefix = '') {
  const p = prefix;
  return `<footer class="site-footer">
  <div class="container site-footer__top">
    <div class="site-footer__brand">
      ${logo(p, 'brand--footer')}
      <p>Гостиница и аквацентр «Кристалл» — два адреса отдыха на Советской улице в Глазове. Номера, тёплые бассейны, сауны, СПА и забота о каждом госте.</p>
      <a class="site-footer__vk" href="${CONTACTS.aqua.vk}" target="_blank" rel="noopener">${icon('vk')}<span>Мы во «ВКонтакте»</span>${icon('arrow-up-right')}</a>
    </div>
    <div class="site-footer__col">
      <span class="site-footer__title">Отдых</span>
      <a href="${p}hotel.html">Гостиница</a>
      <a href="${p}aqua.html">Аквацентр</a>
      <a href="${p}prices.html">Тарифы и калькулятор</a>
      <a href="${p}offers.html">Акции</a>
    </div>
    <div class="site-footer__col">
      <span class="site-footer__title">Гостям</span>
      <a href="${p}booking.html">Бронирование</a>
      <a href="${p}contacts.html">Контакты и схема</a>
      <a href="${p}rules.html">Правила посещения</a>
      <a href="${p}privacy.html">Политика конфиденциальности</a>
    </div>
    <div class="site-footer__contacts">
      <div class="site-footer__contact">
        <span class="site-footer__label">${icon('bed')} Гостиница · Советская, 55</span>
        <a href="tel:+79828198499">+7 (982) 819-84-99</a>
        <a href="tel:+73414174703">+7 (34141) 7-47-03</a>
        <a class="site-footer__mail" href="mailto:hotelkristall_glazov@mail.ru">hotelkristall_glazov@mail.ru</a>
      </div>
      <div class="site-footer__contact">
        <span class="site-footer__label">${icon('waves')} Аквацентр · Советская, 46</span>
        <a href="tel:+73414154808">+7 (34141) 5-48-08</a>
        <span class="site-footer__hours">${icon('clock')} Ежедневно 10:00–22:00</span>
      </div>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <span>© <span data-year>2026</span> Гостиница и аквацентр «Кристалл»</span>
    <span>${CONTACTS.legal.name} · ИНН ${CONTACTS.legal.inn}</span>
    <a href="${p}privacy.html">Политика конфиденциальности</a>
  </div>
  <div class="site-footer__giant" aria-hidden="true">Кристалл</div>
</footer>
<div class="mobile-bar">
  <a class="mobile-bar__btn mobile-bar__btn--accent" href="${p}booking.html">${icon('calendar')} Забронировать</a>
  <a class="mobile-bar__btn" href="tel:+79828198499">${icon('phone')} Позвонить</a>
</div>
<div class="lightbox" data-lightbox role="dialog" aria-modal="true" aria-label="Просмотр изображения" hidden>
  <button class="lightbox__close" type="button" aria-label="Закрыть" data-lightbox-close>${icon('close')}</button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Предыдущее изображение" data-lightbox-prev>${icon('chevron-left')}</button>
  <figure class="lightbox__figure">
    <img src="" alt="" data-lightbox-img>
    <figcaption class="lightbox__caption" data-lightbox-caption></figcaption>
  </figure>
  <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Следующее изображение" data-lightbox-next>${icon('chevron-right')}</button>
</div>
<div class="cookie" data-cookie role="dialog" aria-label="Использование cookie">
  <p>Мы используем cookie, чтобы сайт работал корректно и был удобнее. Подробнее — в <a href="${p}privacy.html">политике конфиденциальности</a>.</p>
  <div class="cookie__actions">
    <button class="btn btn--small btn--primary" type="button" data-cookie-accept>Принять</button>
    <button class="cookie__link" type="button" data-cookie-decline>Только необходимые</button>
  </div>
</div>`;
}

export function shell({ title, description, prefix = '', page = '', active = '', over = false, bodyClass = '', content = '', ogImage }) {
  const solid = over ? '' : ' has-solid-header';
  return `${head({ title, description, prefix, page, ogImage })}
<body class="page page--${page}${solid}${bodyClass ? ' ' + bodyClass : ''}" data-page="${page}">
${sprite()}
${header({ active, prefix, over })}
<main id="main">
${content}
</main>
${footer(prefix)}
<script src="${prefix}assets/js/app.js" defer></script>
</body>
</html>`;
}

export function breadcrumbs(items, prefix = '', light = false) {
  return `<nav class="breadcrumbs${light ? ' breadcrumbs--light' : ''}" aria-label="Хлебные крошки">${items
    .map((it, i) => {
      const last = i === items.length - 1;
      const inner = it.href && !last ? `<a href="${prefix}${it.href}">${it.label}</a>` : `<span aria-current="page">${it.label}</span>`;
      return `${i ? '<span class="breadcrumbs__sep">/</span>' : ''}${inner}`;
    })
    .join('')}</nav>`;
}

export function ctaBand({ prefix = '', title = 'Пора отдохнуть', accent = 'свой «Кристалл»', heading = '', text = 'Выберите номер или приходите в аквацентр — мы позаботимся об остальном.', primary = { href: 'booking.html', label: 'Забронировать номер' }, secondary = { href: 'tel:+73414154808', label: '+7 (34141) 5-48-08' } } = {}) {
  const h = heading || `Забронируйте <em>${accent}</em>`;
  return `<section class="cta-band">
  <div class="container cta-band__inner">
    <div class="cta-band__copy" data-reveal>
      <span class="kicker kicker--light">${title}</span>
      <h2 class="display display--lg">${h}</h2>
      <p>${text}</p>
    </div>
    <div class="cta-band__actions" data-reveal>
      <a class="btn btn--primary btn--lg" href="${prefix}${primary.href}">${primary.label} ${icon('arrow-right')}</a>
      <a class="btn btn--ghost-light btn--lg" href="${secondary.href.startsWith('tel:') ? secondary.href : prefix + secondary.href}">${secondary.href.startsWith('tel:') ? icon('phone') + ' ' : ''}${secondary.label}</a>
    </div>
  </div>
</section>`;
}
