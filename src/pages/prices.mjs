import { shell, icon, breadcrumbs, ctaBand } from '../layout.mjs';
import { CONTACTS } from '../data.mjs';

export function pricesPage() {
  const tariffRows = (rows) =>
    rows.map(([name, price]) => `<li><span>${name}</span><strong>${price}</strong></li>`).join('');

  const content = `
<section class="page-hero page-hero--compact page-hero--dark">
  <div class="container">
    ${breadcrumbs([{ label: 'Главная', href: 'index.html' }, { label: 'Тарифы' }], '', true)}
    <div class="compact-hero" data-reveal>
      <div>
        <span class="kicker kicker--light">Аквацентр · Советская, 46</span>
        <h1 class="display display--xl">Тарифы <em>без сюрпризов</em></h1>
      </div>
      <div class="compact-hero__aside">
        <p class="lead">Платите только за то время, которое провели в аквацентре. В стоимость входит доступ к бассейнам, термальному комплексу и горкам. Выберите тариф в калькуляторе или посмотрите полный прайс ниже.</p>
        <div class="compact-hero__chips">
          <span class="pill pill--light">${icon('clock')} Ежедневно 10:00–22:00</span>
          <span class="pill pill--light">${icon('plus')} Доп. минута — 10 ₽</span>
          <span class="pill pill--light">${icon('kids')} Детям до 4 лет — 150 ₽</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--cream calculator-section" id="calculator">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <span class="kicker">Калькулятор</span>
        <h2 class="display display--lg">Соберите <em>свой визит</em></h2>
      </div>
      <div class="section-head__aside">
        <p>Ответьте на четыре простых вопроса — калькулятор посчитает стоимость по действующим тарифам аквацентра. Цены — за одного гостя.</p>
      </div>
    </div>

    <div class="calc" data-calc data-reveal>
      <div class="calc__controls">
        <div class="calc-step">
          <div class="calc-step__head"><span class="calc-step__num">01</span><h3>День посещения</h3></div>
          <div class="segmented" data-calc-day role="group" aria-label="День посещения">
            <button type="button" class="is-active" data-value="weekday" aria-pressed="true">Будни</button>
            <button type="button" data-value="weekend" aria-pressed="false">Выходные и праздники</button>
          </div>
        </div>
        <div class="calc-step">
          <div class="calc-step__head"><span class="calc-step__num">02</span><h3>Тариф</h3></div>
          <div class="calc-tariffs" data-calc-tariff role="group" aria-label="Тариф">
            <button type="button" class="calc-tariff is-active" data-value="standard" aria-pressed="true"><strong>Стандарт</strong><span>Бассейны, сауны, горки</span></button>
            <button type="button" class="calc-tariff" data-value="premium" aria-pressed="false"><strong>Премиум</strong><span>+ халат, полотенце, сланцы и удмуртский чай</span></button>
            <button type="button" class="calc-tariff" data-value="freestyle" aria-pressed="false"><strong>Свободное плавание</strong><span>08:00–09:30, только по будням</span></button>
          </div>
        </div>
        <div class="calc-step">
          <div class="calc-step__head"><span class="calc-step__num">03</span><h3>Сколько времени</h3></div>
          <div class="segmented segmented--wrap" data-calc-duration role="group" aria-label="Длительность посещения"></div>
          <div class="calc-options" data-calc-options></div>
        </div>
        <div class="calc-step">
          <div class="calc-step__head"><span class="calc-step__num">04</span><h3>Дополнительно</h3></div>
          <label class="calc-extra">
            <span>Дополнительные минуты сверх тарифа <small>10 ₽ за минуту</small></span>
            <span class="stepper">
              <button type="button" data-step="-10" aria-label="Уменьшить на 10 минут">${icon('minus')}</button>
              <input type="number" min="0" max="180" step="10" value="0" data-calc-extra aria-label="Дополнительные минуты">
              <button type="button" data-step="10" aria-label="Увеличить на 10 минут">${icon('plus')}</button>
            </span>
          </label>
        </div>
      </div>

      <aside class="calc-result" data-calc-result aria-live="polite">
        <span class="kicker kicker--light">Ваш визит</span>
        <div class="calc-result__label" data-calc-summary-label>Будни · Стандарт · 1 час</div>
        <div class="calc-result__price"><span data-calc-total>390</span><small>₽</small></div>
        <ul class="calc-result__breakdown" data-calc-breakdown>
          <li><span>Тариф «Стандарт», 1 час</span><span>390 ₽</span></li>
        </ul>
        <p class="calc-result__note" data-calc-note>Вход для одного гостя. Детям до 4 лет — 150 ₽, детям до 2 лет — специальный памперс.</p>
        <div class="calc-result__actions">
          <a class="btn btn--primary btn--block" href="tel:+73414154808">${icon('phone')} Забронировать по телефону</a>
          <a class="btn btn--ghost-light btn--block" href="${CONTACTS.aqua.vk}" target="_blank" rel="noopener">${icon('vk')} Написать во «ВКонтакте»</a>
        </div>
        <p class="calc-result__fine">Оплата на кассе перед входом. Акции не суммируются. Цены действительны с осени 2026 года.</p>
      </aside>
    </div>
  </div>
</section>

<section class="section section--paper tariffs-section" id="tariffs">
  <div class="container">
    <div class="section-head section-head--row" data-reveal>
      <div>
        <span class="kicker">Полный прайс</span>
        <h2 class="display display--lg">Режим работы <em>и стоимость услуг</em></h2>
      </div>
      <button type="button" class="link-arrow" data-lightbox-group="tariff" data-lightbox-src="assets/img/tariff.webp" data-lightbox-caption="Оригинал тарифов аквацентра «Кристалл»">${icon('expand')} Открыть оригинал тарифов</button>
    </div>

    <div class="tariff-grid">
      <article class="tariff-card tariff-card--featured" data-reveal>
        <header><span class="tariff-card__label">Будни</span><span class="tariff-card__hours">10:00–22:00</span></header>
        <ul class="tariff-card__rows">
          ${tariffRows([['1 час', '390 ₽'], ['2 часа', '690 ₽'], ['3 часа', '970 ₽'], ['Весь день', '1700 ₽']])}
        </ul>
        <div class="tariff-card__note">
          <strong>Пенсионерам и многодетным семьям</strong>
          <span>1 час — 320 ₽ · 2 часа — 560 ₽ · 3 часа — 840 ₽</span>
        </div>
      </article>

      <article class="tariff-card" data-reveal>
        <header><span class="tariff-card__label">Выходные и праздники</span><span class="tariff-card__hours">10:00–22:00</span></header>
        <ul class="tariff-card__rows">
          ${tariffRows([['1 час', '450 ₽'], ['Весь день', '2100 ₽']])}
        </ul>
        <div class="tariff-card__note"><span>В выходные и праздничные дни действуют отдельные тарифы.</span></div>
      </article>

      <article class="tariff-card tariff-card--dark" data-reveal>
        <header><span class="tariff-card__label">Премиум</span><span class="tariff-card__hours">будни / выходные</span></header>
        <ul class="tariff-card__rows">
          ${tariffRows([['1 час', '570 / 670 ₽'], ['Весь день', '2600 / 3400 ₽']])}
        </ul>
        <div class="tariff-card__note">
          <strong>В стоимость входит</strong>
          <span>Халат, полотенце, сланцы и удмуртский чай 800 мл (чайник). При выходе комплект сдаётся на кассу.</span>
        </div>
      </article>

      <article class="tariff-card" data-reveal>
        <header><span class="tariff-card__label">Абонементы</span><span class="tariff-card__hours">выгодно для регулярных визитов</span></header>
        <ul class="tariff-card__rows">
          ${tariffRows([['1 месяц · будни', '5200 ₽'], ['1 месяц · безлимит', '5900 ₽'], ['Пенсионный', '3400 ₽']])}
        </ul>
        <div class="tariff-card__note"><span>Подробности уточняйте у администратора аквацентра.</span></div>
      </article>
    </div>

    <div class="tariff-extras">
      <article class="tariff-extra" data-reveal>
        <span class="tariff-extra__icon">${icon('sun')}</span>
        <div><h3>Свободное плавание</h3><p>08:00–09:30, кроме выходных и праздничных дней. 30 минут — <strong>240 ₽</strong>, для пенсионеров — <strong>200 ₽</strong>.</p></div>
      </article>
      <article class="tariff-extra" data-reveal>
        <span class="tariff-extra__icon">${icon('waves')}</span>
        <div><h3>Полное погружение</h3><p>Тариф действует по понедельникам–воскресеньям. Стоимость — <strong>8000 ₽</strong>. Подробности у администратора аквацентра.</p></div>
      </article>
      <article class="tariff-extra" data-reveal>
        <span class="tariff-extra__icon">${icon('kids')}</span>
        <div><h3>Детям до 4 лет включительно</h3><p>Вход — <strong>150 ₽</strong> при предъявлении свидетельства о рождении, время пребывания не ограничено. Дети до 2 лет — строго в специальном памперсе.</p></div>
      </article>
      <article class="tariff-extra" data-reveal>
        <span class="tariff-extra__icon">${icon('gift')}</span>
        <div><h3>Именинникам — бесплатно</h3><p>Вход бесплатный в день рождения при предъявлении документа, удостоверяющего личность. Акция действует только день в день.</p></div>
      </article>
    </div>
    <div class="tariff-foot" data-reveal>
      <span>${icon('plus')} Дополнительная минута на любой тариф — 10 ₽</span>
      <span>${icon('clock')} Время пребывания считается с момента прохода через турникет до сдачи браслета</span>
      <span>${icon('calendar')} Цены действительны с осени 2026 года</span>
    </div>
  </div>
</section>

<section class="section section--sand know-section">
  <div class="container">
    <div class="know-grid">
      <div class="know-copy" data-reveal>
        <span class="kicker">Полезно знать</span>
        <h2 class="display display--lg">Перед походом <em>в аквацентр</em></h2>
        <ul class="know-list">
          <li><span>${icon('kids')}</span><p><strong>Дети.</strong> До 5 лет — вход по свидетельству о рождении, с 5 лет — по единому тарифу. Дети до 16 лет допускаются только в сопровождении взрослого. До 5 лет — лишь детский бассейн со взрослым.</p></li>
          <li><span>${icon('slide')}</span><p><strong>Горки.</strong> «Чёрная дыра» — для гостей от 10 лет, «Гидротруба» — от 12 лет. Правила безопасности находятся непосредственно у аттракционов.</p></li>
          <li><span>${icon('check')}</span><p><strong>С собой.</strong> Купальный костюм, сланцы или резиновые тапочки, полотенце и банные принадлежности. Надувные круги приносить можно.</p></li>
          <li><span>${icon('food')}</span><p><strong>Еда и напитки.</strong> Приносить с собой продукты и напитки нельзя — работают фудкорт и аквабар. Фото- и видеосъёмка разрешены.</p></li>
        </ul>
        <a class="link-arrow" href="rules.html">Полные правила посещения ${icon('arrow-right')}</a>
      </div>
      <div class="faq" data-reveal>
        <span class="kicker">Вопросы и ответы</span>
        <h2 class="display display--md">Коротко <em>о главном</em></h2>
        <details open>
          <summary>Что входит в стоимость стандартного тарифа? ${icon('plus')}</summary>
          <p>Бассейны, термальный комплекс, водные горки, джакузи, детская зона по возрасту и раздевалки. Премиум-тариф дополнительно включает халат, полотенце, сланцы и удмуртский чай 800 мл.</p>
        </details>
        <details>
          <summary>Как считается время пребывания? ${icon('plus')}</summary>
          <p>Время начинается с момента прохода через турникет и заканчивается сдачей браслета кассиру. При задержке оплачивается дополнительное время — 10 ₽ за минуту. При неполном использовании оплаченного времени возврат не производится.</p>
        </details>
        <details>
          <summary>Можно ли вернуть деньги за неиспользованное время? ${icon('plus')}</summary>
          <p>Нет. По правилам аквацентра при неполном использовании оплаченного времени денежное возмещение не производится, а при технических неполадках аттракционов стоимость пребывания не снижается.</p>
        </details>
        <details>
          <summary>Что будет, если потерять браслет? ${icon('plus')}</summary>
          <p>Электронный браслет нужно сохранять всё время нахождения в аквацентре и сдать на выходе. За утерю браслета предусмотрен штраф 1000 ₽.</p>
        </details>
        <details>
          <summary>Можно ли прийти с детьми до 2 лет? ${icon('plus')}</summary>
          <p>Да, дети до 2 лет допускаются в аквацентр строго в специальном памперсе. Детям до 4 лет включительно вход стоит 150 ₽ при предъявлении свидетельства о рождении, время пребывания не ограничено.</p>
        </details>
      </div>
    </div>
  </div>
</section>

${ctaBand({
  prefix: '',
  title: 'Ждём вас в аквацентре',
  heading: 'Приходите <em>за теплом</em>',
  text: 'Ежедневно с 10:00 до 22:00, Советская, 46. Если остались вопросы по тарифам — позвоните, мы подскажем.',
  primary: { href: 'tel:+73414154808', label: 'Позвонить в аквацентр' },
  secondary: { href: 'aqua.html', label: 'Локации аквацентра' },
})}
`;

  return shell({
    title: 'Тарифы аквацентра «Кристалл» в Глазове — цены и калькулятор',
    description: 'Цены аквацентра «Кристалл» в Глазове: будни от 390 ₽/час, выходные от 450 ₽/час, премиум-тариф, абонементы, дети до 4 лет — 150 ₽, именинникам бесплатно. Онлайн-калькулятор стоимости визита.',
    page: 'prices',
    active: 'prices',
    content,
  });
}
