import { shell, icon, breadcrumbs, ctaBand } from '../layout.mjs';
import { CONTACTS } from '../data.mjs';

export function offersPage() {
  const moreOffers = [
    {
      id: 'birthday-package',
      image: 'assets/img/aqua-promo-04.webp',
      alt: 'Девушки отдыхают на надувных кругах в бассейне',
      badge: '2900 ₽',
      title: 'Тариф «Именинник»',
      text: '2 часа посещения аквацентра + 1 час в подарок и авторский массаж. Воспользоваться тарифом можно в течение 3 дней до дня рождения и 3 дней после.',
      action: { href: 'tel:+73414154808', label: 'Записаться по телефону' },
    },
    {
      id: 'lucky-steam',
      image: 'assets/img/aqua-promo-07.webp',
      alt: 'Пар-мастер за работой в парной',
      badge: '2450 ₽',
      title: '«С лёгким паром!»',
      text: '3 часа удовольствия: два часа свободного плавания, горок и джакузи, третий час — в подарок. Плюс классическое индивидуальное парение с профессиональным пар-мастером.',
      action: { href: 'tel:+73414154808', label: 'Записаться по телефону' },
    },
    {
      id: 'gift',
      image: 'assets/img/aqua-promo-14.webp',
      alt: 'Вручение подарочного сертификата на ресепшене',
      badge: 'Онлайн за пару минут',
      title: 'Подарочные сертификаты',
      text: 'Не знаете, что подарить? Выберите сертификат в VK-маркете сообщества и оплатите онлайн — он сразу придёт в личные сообщения. Бумажный вариант можно получить на ресепшене.',
      action: { href: CONTACTS.aqua.vkMarket, label: 'Открыть VK-маркет', external: true },
    },
    {
      id: 'birthday',
      image: 'assets/img/aqua-pools-06.webp',
      alt: 'Компания друзей отдыхает в бассейне с напитками',
      badge: 'Бесплатно',
      title: 'День рождения',
      text: 'В день рождения вход в аквацентр бесплатный при предъявлении документа, удостоверяющего личность. Акция действует только день в день — приходите отмечать!',
      action: { href: 'tel:+73414154808', label: 'Уточнить по телефону' },
    },
    {
      id: 'spa',
      image: 'assets/img/aqua-spa-09.webp',
      alt: 'Массажист выполняет расслабляющий массаж спины',
      badge: 'СПА-зона',
      title: 'СПА и восстановление',
      text: 'Индивидуальные парения на 1–3 человека, массажи лица и тела, детский массаж, камни-терапия, кофейный и медовый массаж, пилинг всего тела и турецкий мыльный массаж. Аромапарение и суставная гимнастика.',
      action: { href: 'tel:+73414154808', label: 'Цены и запись по телефону' },
    },
    {
      id: 'bowling',
      image: 'assets/img/aqua-promo-01.webp',
      alt: 'Дорожки обновлённого боулинга',
      badge: '2-й этаж',
      title: 'Обновлённый боулинг',
      text: 'Провести корпоратив или весело отдохнуть с друзьями теперь можно в обновлённом боулинге на 2-м этаже аквацентра. После купания поднимайтесь в ресторан и продолжайте вечер.',
      action: { href: 'tel:+73414154808', label: 'Узнать стоимость' },
    },
  ];

  const hotelOffers = [
    { icon: 'sparkle', title: 'Романтическое свидание', text: 'Идеальный вечер для двоих в гостинице «Кристалл».' },
    { icon: 'gift', title: 'День рождения в гостинице', text: 'Специальные предложения к знаменательной дате.' },
    { icon: 'kids', title: 'Детский клуб', text: 'Специальное предложение для жителей гостиницы.' },
    { icon: 'users', title: 'Корпоративная программа', text: 'Для компаний от 10 человек — вместе с аквацентром.' },
  ];

  const content = `
<section class="page-hero page-hero--compact page-hero--light">
  <div class="container">
    ${breadcrumbs([{ label: 'Главная', href: 'index.html' }, { label: 'Акции' }])}
    <div class="compact-hero" data-reveal>
      <div>
        <span class="kicker">Специальные предложения</span>
        <h1 class="display display--xl">Акции и <em>особые поводы</em></h1>
      </div>
      <div class="compact-hero__aside">
        <p class="lead">Предновогодние чудеса, корпоративы в аквацентре, подарочные сертификаты и дни рождения. Выбирайте повод — и приезжайте в «Кристалл».</p>
        <div class="compact-hero__chips">
          <a class="pill pill--link" href="#new-year">${icon('gift')} Предновогоднее</a>
          <a class="pill pill--link" href="#corporate">Корпоративам</a>
          <a class="pill pill--link" href="#more">Ещё предложения</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper promo-features">
  <div class="container promo-features__stack">
    <article class="promo-feature" id="new-year" data-reveal>
      <div class="promo-feature__media">
        <img src="assets/img/aqua-promo-18.webp" alt="Девушка в новогоднем головном уборе отдыхает в бассейне" loading="lazy" decoding="async">
        <span class="badge badge--amber promo-feature__badge">14–25 декабря · будни</span>
      </div>
      <div class="promo-feature__body">
        <span class="kicker">Предновогоднее предложение</span>
        <h2 class="display display--lg">Два ребёнка — <em>бесплатно</em></h2>
        <p class="promo-feature__lead">Декабрь чудесен тем, что в воздухе уже витает предновогоднее ожидание волшебства. Взрослые весь год ждут этого праздника, чтобы хоть на пару дней оставить взрослые проблемы и превратиться в озорных детишек.</p>
        <p>С <strong>14 по 25 декабря в будни</strong> при покупке тарифа от 3 часов <strong>два родных ребёнка до 14 лет включительно</strong> посещают аквацентр бесплатно. Акции не суммируются.</p>
        <ul class="promo-feature__list">
          <li>${icon('check')} Тариф от 3 часов — 970 ₽ в будни</li>
          <li>${icon('check')} Дети до 14 лет включительно — бесплатно</li>
          <li>${icon('check')} Только по будням, с 14 по 25 декабря</li>
        </ul>
        <div class="promo-feature__actions">
          <a class="btn btn--primary btn--lg" href="tel:+73414154808">${icon('phone')} Забронировать визит</a>
          <a class="link-arrow" href="prices.html#calculator">Рассчитать стоимость ${icon('arrow-right')}</a>
        </div>
      </div>
    </article>

    <article class="promo-feature promo-feature--reverse promo-feature--dark" id="corporate" data-reveal>
      <div class="promo-feature__media">
        <img src="assets/img/aqua-promo-08.webp" alt="Девушка в халате у бассейна" loading="lazy" decoding="async">
        <span class="badge badge--amber promo-feature__badge">Для компаний 4–10 человек</span>
      </div>
      <div class="promo-feature__body">
        <span class="kicker kicker--light">Корпоратив в аквацентре</span>
        <h2 class="display display--lg">Ломаем <em>стереотипы</em></h2>
        <p class="promo-feature__lead">Корпоративное мероприятие и аквацентр несовместимы? Мы разработали сразу несколько специальных предложений для компаний — от лёгкого ужина до полного перезапуска.</p>
        <div class="corp-plans">
          <div class="corp-plan">
            <span class="corp-plan__tag">Лёгкий корпоратив</span>
            <strong class="corp-plan__price">от 700 ₽ <small>с человека</small></strong>
            <p>Вкусно, просто, без суеты: еда на столе к вашему времени и персональный администратор. Для групп от 4 до 10 человек, воскресенье–пятница.</p>
          </div>
          <div class="corp-plan">
            <span class="corp-plan__tag">Полный перезагруз</span>
            <strong class="corp-plan__price">от 2000 ₽ <small>с человека</small></strong>
            <p>Коллективное парение (2 сеанса) или парение + звуковая терапия, еда и напитки, персональный администратор. Программу подстроим под вашу команду.</p>
          </div>
        </div>
        <p class="promo-feature__fine">Вход в аквацентр оплачивается отдельно. Меню согласовывается заранее через соцсети или лично. В субботу бронь не принимаем. Запись по телефону <a href="tel:+79124428603">+7 (912) 442-86-03</a>.</p>
        <div class="promo-feature__actions">
          <a class="btn btn--primary btn--lg" href="tel:+79124428603">${icon('phone')} +7 (912) 442-86-03</a>
          <a class="btn btn--ghost-light btn--lg" href="offers.html#hotel-offers">Предложения гостиницы</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section class="section section--cream more-offers" id="more">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <span class="kicker">Ещё предложения</span>
        <h2 class="display display--lg">Выбирайте <em>свой формат</em></h2>
      </div>
      <div class="section-head__aside">
        <p>Тихое СПА-восстановление, день рождения в кругу друзей или шумный вечер в боулинге — в «Кристалле» найдётся повод для любого настроения.</p>
      </div>
    </div>
    <div class="promo-cards">
      ${moreOffers.map((o) => `<article class="promo-card" id="${o.id}" data-reveal>
        <div class="promo-card__media">
          <img src="${o.image}" alt="${o.alt}" loading="lazy" decoding="async">
          <span class="badge badge--white">${o.badge}</span>
        </div>
        <div class="promo-card__body">
          <h3 class="display">${o.title}</h3>
          <p>${o.text}</p>
          <a class="link-arrow link-arrow--sm" href="${o.action.href}"${o.action.external ? ' target="_blank" rel="noopener"' : ''}>${o.action.label} ${icon(o.action.external ? 'arrow-up-right' : 'arrow-right')}</a>
        </div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--paper hotel-offers-section" id="hotel-offers">
  <div class="container">
    <div class="section-head section-head--row" data-reveal>
      <div>
        <span class="kicker">Предложения гостиницы</span>
        <h2 class="display display--lg">Остаться <em>с комфортом</em></h2>
      </div>
      <p class="section-head__note">Условия и стоимость уточняйте на ресепшн: <a href="tel:+79828198499">+7 (982) 819-84-99</a>.</p>
    </div>
    <div class="special-grid">
      ${hotelOffers.map((o) => `<article class="special-card" data-reveal><span class="special-card__icon">${icon(o.icon)}</span><h3 class="display">${o.title}</h3><p>${o.text}</p></article>`).join('\n      ')}
    </div>
    <div class="hotel-offers-section__band" data-reveal>
      <div>${icon('users')}<span><strong>Корпоративная программа для компаний от 10 человек</strong>Гостиница «Кристалл» и аквацентр в Глазове предлагают совместную программу для ваших сотрудников и гостей.</span></div>
      <a class="btn btn--aqua" href="tel:+79828198499">${icon('phone')} Обсудить программу</a>
    </div>
  </div>
</section>

${ctaBand({
  prefix: '',
  title: 'Есть повод отдохнуть',
  heading: 'Приходите <em>за впечатлениями</em>',
  text: 'Расскажем об условиях акций, подберём тариф и забронируем удобное время. Аквацентр работает ежедневно с 10:00 до 22:00.',
  primary: { href: 'tel:+73414154808', label: 'Позвонить в аквацентр' },
  secondary: { href: 'prices.html', label: 'Все тарифы' },
})}
`;

  return shell({
    title: 'Акции аквацентра и гостиницы «Кристалл» в Глазове',
    description: 'Акции аквацентра «Кристалл»: предновогоднее предложение, корпоративы от 700 ₽ с человека, подарочные сертификаты, тариф «Именинник» 2900 ₽, «С лёгким паром!» 2450 ₽ и бесплатный вход в день рождения.',
    page: 'offers',
    active: 'offers',
    content,
  });
}
