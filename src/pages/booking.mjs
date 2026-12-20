import { shell, icon, breadcrumbs } from '../layout.mjs';
import { ROOMS, CONTACTS } from '../data.mjs';

export function bookingPage() {
  const roomOptions = ROOMS.map((r) => `<option value="${r.slug}">${r.shortName} · ${r.area}</option>`).join('');

  const steps = [
    { n: '01', title: 'Выбираете номер и даты', text: 'Можно ориентироваться на категорию и площадь — точную стоимость подскажет администратор.' },
    { n: '02', title: 'Отправляете заявку', text: 'Подготовьте письмо на почту отеля, позвоните на ресепшн или напишите во «ВКонтакте».' },
    { n: '03', title: 'Подтверждаем наличие', text: 'Администратор проверит свободные номера на ваши даты и назовёт итоговую стоимость.' },
    { n: '04', title: 'Встречаем в «Кристалле»', text: 'Заезд после 14:00, выезд до 11:00. Завтрак «шведский стол» уже включён.' },
  ];

  const content = `
<section class="page-hero page-hero--compact page-hero--light booking-hero">
  <div class="container">
    ${breadcrumbs([{ label: 'Главная', href: 'index.html' }, { label: 'Бронирование' }])}
    <div class="compact-hero" data-reveal>
      <div>
        <span class="kicker">Гостиница «Кристалл» · Советская, 55</span>
        <h1 class="display display--xl">Забронировать <em>номер</em></h1>
      </div>
      <div class="compact-hero__aside">
        <p class="lead">Оставьте заявку — администратор проверит наличие на ваши даты и назовёт точную стоимость. Или позвоните на ресепшн: так обычно быстрее всего.</p>
        <div class="compact-hero__chips">
          <span class="pill">${icon('clock')} Заезд после 14:00</span>
          <span class="pill">${icon('clock')} Выезд до 11:00</span>
          <span class="pill">${icon('breakfast')} Завтрак включён</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--cream booking-section" id="request">
  <div class="container booking-grid">
    <div class="booking-form-card" data-reveal>
      <div class="booking-form-card__head">
        <span class="kicker">Заявка на бронирование</span>
        <h2 class="display display--md">Расскажите, <em>когда и как</em></h2>
        <p>Заполните форму — мы подготовим письмо с заявкой для администратора. Это не оплата: наличие и стоимость подтверждаются после ответа отеля.</p>
      </div>

      <div class="booking-prefill" data-booking-prefill hidden></div>

      <form class="request-form" data-request-form novalidate>
        <div class="request-form__row">
          <label class="input-field">
            <span class="input-field__label">Дата заезда</span>
            <span class="input-field__control"><input type="date" name="checkin" required>${icon('calendar')}</span>
          </label>
          <label class="input-field">
            <span class="input-field__label">Дата выезда</span>
            <span class="input-field__control"><input type="date" name="checkout" required>${icon('calendar')}</span>
          </label>
        </div>
        <div class="request-form__row">
          <label class="input-field">
            <span class="input-field__label">Взрослые</span>
            <span class="input-field__control"><select name="adults"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5 и больше</option></select>${icon('chevron-down')}</span>
          </label>
          <label class="input-field">
            <span class="input-field__label">Дети</span>
            <span class="input-field__control"><select name="children"><option value="0" selected>Без детей</option><option value="1">1 ребёнок</option><option value="2">2 ребёнка</option><option value="3">3 ребёнка</option><option value="4">4 и больше</option></select>${icon('chevron-down')}</span>
          </label>
        </div>
        <label class="input-field input-field--full">
          <span class="input-field__label">Категория номера</span>
          <span class="input-field__control"><select name="room"><option value="">Помогите выбрать номер</option>${roomOptions}</select>${icon('chevron-down')}</span>
        </label>
        <div class="request-form__row">
          <label class="input-field">
            <span class="input-field__label">Ваше имя</span>
            <span class="input-field__control"><input type="text" name="name" placeholder="Как к вам обращаться" autocomplete="name" required>${icon('users')}</span>
          </label>
          <label class="input-field">
            <span class="input-field__label">Телефон</span>
            <span class="input-field__control"><input type="tel" name="phone" placeholder="+7 (___) ___-__-__" autocomplete="tel" inputmode="tel" required>${icon('phone')}</span>
          </label>
        </div>
        <label class="input-field input-field--full">
          <span class="input-field__label">Комментарий <small>необязательно</small></span>
          <span class="input-field__control"><textarea name="comment" rows="3" placeholder="Например, нужна детская кроватка или поздний заезд"></textarea></span>
        </label>
        <label class="consent">
          <input type="checkbox" name="consent" required>
          <span>Согласен(на) на обработку персональных данных в соответствии с <a href="privacy.html" target="_blank" rel="noopener">политикой конфиденциальности</a>.</span>
        </label>
        <p class="request-form__error" data-request-error role="alert"></p>
        <div class="request-form__actions">
          <button class="btn btn--primary btn--lg" type="submit">Подготовить заявку ${icon('arrow-right')}</button>
          <a class="link-arrow" href="${CONTACTS.hotel.onlineBooking}" target="_blank" rel="noopener">Онлайн-подбор на сайте отеля ${icon('arrow-up-right')}</a>
        </div>
      </form>

      <div class="request-result" data-request-result hidden>
        <span class="request-result__icon">${icon('check')}</span>
        <span class="kicker">Заявка готова</span>
        <h2 class="display display--md">Осталось <em>отправить</em></h2>
        <p>Мы сохранили заявку в этом браузере и подготовили письмо администратору. Отправьте его удобным способом — или позвоните на ресепшн, если хотите подтвердить бронь быстрее.</p>
        <dl class="request-result__summary" data-request-summary></dl>
        <div class="request-result__actions">
          <a class="btn btn--primary btn--lg" href="#" data-request-mail>${icon('mail')} Отправить письмо</a>
          <a class="btn btn--aqua btn--lg" href="tel:+79828198499">${icon('phone')} Позвонить</a>
          <button class="btn btn--outline-dark" type="button" data-request-copy>${icon('ticket')} Скопировать текст</button>
        </div>
        <div class="request-result__foot">
          <span data-request-copy-status role="status"></span>
          <button class="link-arrow link-arrow--sm" type="button" data-request-edit>Изменить заявку ${icon('arrow-right')}</button>
        </div>
      </div>
    </div>

    <aside class="booking-aside">
      <div class="booking-help" data-reveal>
        <span class="kicker kicker--light">Быстрее всего</span>
        <h2 class="display display--md">Позвонить <em>на ресепшн</em></h2>
        <div class="booking-help__phones">
          <a href="tel:+79828198499">+7 (982) 819-84-99</a>
          <a href="tel:+73414174703">+7 (34141) 7-47-03</a>
        </div>
        <p>Администратор подберёт номер, проверит наличие на ваши даты и назовёт точную стоимость. Также можно написать на почту или во «ВКонтакте».</p>
        <div class="booking-help__links">
          <a href="mailto:hotelkristall_glazov@mail.ru">${icon('mail')} hotelkristall_glazov@mail.ru</a>
          <a href="${CONTACTS.aqua.vk}" target="_blank" rel="noopener">${icon('vk')} Мы во «ВКонтакте» ${icon('arrow-up-right')}</a>
        </div>
      </div>

      <div class="booking-widget-card" data-reveal>
        <span class="booking-widget-card__icon">${icon('bed')}</span>
        <h3 class="display">Онлайн-подбор номера</h3>
        <p>Хотите сразу увидеть список номеров, удобства и предварительный расчёт? Откройте онлайн-бронирование гостиницы — оно работает в новом окне.</p>
        <a class="btn btn--ink btn--block" href="${CONTACTS.hotel.onlineBooking}" target="_blank" rel="noopener">Проверить наличие онлайн ${icon('arrow-up-right')}</a>
      </div>

      <div class="booking-facts" data-reveal>
        <div>${icon('clock')}<span><strong>Заезд после 14:00</strong>Выезд до 11:00</span></div>
        <div>${icon('breakfast')}<span><strong>Завтрак включён</strong>«Шведский стол» на 1-м этаже</span></div>
        <div>${icon('baby')}<span><strong>Детская кроватка</strong>Предоставляется по запросу</span></div>
        <div>${icon('pin')}<span><strong>Советская, 55</strong>Напротив аквацентра</span></div>
      </div>
    </aside>
  </div>
</section>

<section class="section section--paper booking-steps">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <span class="kicker">Как это работает</span>
        <h2 class="display display--lg">Четыре шага <em>до отдыха</em></h2>
      </div>
      <div class="section-head__aside">
        <p>Никаких скрытых платежей и сложных форм. Всё можно обсудить голосом или письмом — как вам удобнее.</p>
      </div>
    </div>
    <div class="steps-grid">
      ${steps.map((s) => `<article class="step-card" data-reveal><span class="step-card__num">${s.n}</span><h3 class="display">${s.title}</h3><p>${s.text}</p></article>`).join('\n      ')}
    </div>
    <div class="booking-steps__note" data-reveal>${icon('sparkle')} <span>Гостям гостиницы доступны бассейн, термальный комплекс, гриль-бар, боулинг и детский городок в аквацентре напротив. <a href="aqua.html">Посмотреть аквацентр ${icon('arrow-right')}</a></span></div>
  </div>
</section>
`;

  return shell({
    title: 'Бронирование номеров — гостиница «Кристалл» в Глазове',
    description: 'Забронировать номер в гостинице «Кристалл» в Глазове: оставьте заявку на сайте или позвоните на ресепшн +7 (982) 819-84-99. Заезд после 14:00, выезд до 11:00, завтрак включён.',
    page: 'booking',
    active: 'booking',
    content,
  });
}
