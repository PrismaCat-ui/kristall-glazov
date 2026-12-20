(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const localISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rub = (n) => `${Number(n).toLocaleString('ru-RU')} ₽`;
  const plural = (n, one, few, many) => {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  };

  /* ---------- Header on scroll ---------- */
  const header = $('[data-header]');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  const menu = $('[data-menu]');
  const menuOpen = $('[data-menu-open]');
  const menuClose = $('[data-menu-close]');
  if (menu && menuOpen) {
    const setMenu = (open) => {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      menuOpen.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
      if (open && menuClose) menuClose.focus();
      if (!open) menuOpen.focus();
    };
    menuOpen.addEventListener('click', () => setMenu(true));
    if (menuClose) menuClose.addEventListener('click', () => setMenu(false));
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- Hero slider ---------- */
  const hero = $('[data-hero]');
  if (hero) {
    const slides = $$('.hero__slide', hero);
    const dots = $$('[data-slide-to]', hero);
    let current = 0;
    let timer = null;

    const goTo = (index, byUser = false) => {
      if (!slides.length) return;
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
      dots.forEach((d, i) => {
        const active = i === current;
        d.classList.toggle('is-active', active);
        d.setAttribute('aria-selected', String(active));
      });
      if (byUser) restart();
    };
    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    const start = () => {
      stop();
      if (reduced || slides.length < 2) return;
      timer = setInterval(() => goTo(current + 1), 6500);
    };
    const restart = () => {
      stop();
      start();
    };

    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i, true)));
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });
    start();
  }

  /* ---------- Booking bar (home) ---------- */
  const bookingBar = $('[data-booking-bar]');
  if (bookingBar) {
    const tabs = $$('[data-btab]', bookingBar);
    const panels = $$('[data-bpanel]', bookingBar);
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.btab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          const active = p.dataset.bpanel === key;
          p.classList.toggle('is-active', active);
          p.hidden = !active;
        });
      });
    });

    const daySel = $('[data-quick-day]', bookingBar);
    const durSel = $('[data-quick-duration]', bookingBar);
    const quickPrice = $('[data-aqua-quick-price]', bookingBar);
    const quickLink = $('[data-aqua-quick-link]', bookingBar);
    if (daySel && durSel) {
      const prices = { weekday: { 60: 390, 120: 690, 180: 970, 0: 1700 }, weekend: { 60: 450, 0: 2100 } };
      const syncQuick = () => {
        const day = daySel.value === 'weekend' ? 'weekend' : 'weekday';
        const options = day === 'weekend' ? [[60, '1 час'], [0, 'Весь день']] : [[60, '1 час'], [120, '2 часа'], [180, '3 часа'], [0, 'Весь день']];
        const prev = parseInt(durSel.value, 10);
        durSel.innerHTML = options.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
        durSel.value = String(options.some(([v]) => v === prev) ? prev : 60);
        const dur = parseInt(durSel.value, 10);
        const price = (prices[day] && prices[day][dur]) || 390;
        if (quickPrice) quickPrice.textContent = rub(price);
        if (quickLink) quickLink.href = `prices.html?day=${day}&tariff=standard&duration=${dur}#calculator`;
      };
      daySel.addEventListener('change', syncQuick);
      durSel.addEventListener('change', syncQuick);
      syncQuick();
    }

    const form = $('[data-booking-form]', bookingBar);
    if (form) {
      const checkin = form.elements.checkin;
      const checkout = form.elements.checkout;
      const guests = form.elements.guests;
      const msg = $('[data-booking-msg]', form);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const iso = localISO(today);
      checkin.min = iso;
      checkout.min = iso;

      checkin.addEventListener('change', () => {
        if (checkin.value) {
          checkout.min = checkin.value;
          if (checkout.value && checkout.value <= checkin.value) checkout.value = '';
        }
        if (msg) msg.textContent = '';
      });
      checkout.addEventListener('change', () => {
        if (msg) msg.textContent = '';
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (msg) msg.textContent = '';
        if (!checkin.value) {
          if (msg) msg.textContent = 'Выберите дату заезда.';
          checkin.focus();
          return;
        }
        if (!checkout.value) {
          if (msg) msg.textContent = 'Выберите дату выезда.';
          checkout.focus();
          return;
        }
        if (checkout.value <= checkin.value) {
          if (msg) msg.textContent = 'Дата выезда должна быть позже даты заезда.';
          checkout.focus();
          return;
        }
        const params = new URLSearchParams({ checkin: checkin.value, checkout: checkout.value, guests: guests.value });
        window.location.href = `booking.html?${params.toString()}#request`;
      });
    }
  }

  /* ---------- Room filters (hotel page) ---------- */
  const filters = $('[data-room-filters]');
  const roomsGrid = $('[data-rooms-grid]');
  if (filters && roomsGrid) {
    const cards = $$('[data-room-card]', roomsGrid);
    const chips = $$('[data-filter]', filters);
    const empty = $('[data-rooms-empty]');
    const applyFilter = (id) => {
      chips.forEach((chip) => {
        const active = chip.dataset.filter === id;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
      let visible = 0;
      cards.forEach((card) => {
        const show = id === 'all' || card.dataset.tags.split(/\s+/).includes(id);
        card.classList.toggle('is-hidden', !show);
        if (show) {
          visible += 1;
          card.classList.add('is-visible');
        }
      });
      if (empty) empty.hidden = visible > 0;
    };
    chips.forEach((chip) => chip.addEventListener('click', () => applyFilter(chip.dataset.filter)));
    const reset = $('[data-filter-reset]');
    if (reset) reset.addEventListener('click', () => applyFilter('all'));
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$('[data-reveal]');
  if (revealEls.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------- Lightbox & galleries ---------- */
  const lightbox = $('[data-lightbox]');
  if (lightbox) {
    const lbImg = $('[data-lightbox-img]', lightbox);
    const lbCaption = $('[data-lightbox-caption]', lightbox);
    const lbPrev = $('[data-lightbox-prev]', lightbox);
    const lbNext = $('[data-lightbox-next]', lightbox);
    const lbClose = $('[data-lightbox-close]', lightbox);
    let items = [];
    let index = 0;
    let lastFocus = null;

    const renderLb = () => {
      const item = items[index];
      if (!item) return;
      lbImg.src = item.src;
      lbImg.alt = item.caption || '';
      lbCaption.textContent = item.caption || '';
      const multi = items.length > 1;
      lbPrev.classList.toggle('is-hidden', !multi);
      lbNext.classList.toggle('is-hidden', !multi);
    };
    const stepLb = (dir) => {
      if (items.length < 2) return;
      index = (index + dir + items.length) % items.length;
      renderLb();
    };
    const closeLb = () => {
      lightbox.hidden = true;
      lbImg.src = '';
      document.body.classList.remove('menu-open');
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    };
    const openLb = (group, src, caption, trigger) => {
      const gallery = document.querySelector(`[data-gallery="${CSS.escape(group)}"]`);
      const triggers = gallery ? $$('[data-gallery-thumb]', gallery) : $$(`[data-lightbox-group="${CSS.escape(group)}"]`);
      const seen = new Set();
      items = [];
      triggers.forEach((t) => {
        const s = t.dataset.lightboxSrc;
        if (!s || seen.has(s)) return;
        seen.add(s);
        items.push({ src: s, caption: t.dataset.lightboxCaption || '' });
      });
      index = Math.max(0, items.findIndex((it) => it.src === src));
      if (index < 0) index = 0;
      lastFocus = trigger || document.activeElement;
      renderLb();
      lightbox.hidden = false;
      document.body.classList.add('menu-open');
      lbClose.focus();
    };

    lbClose.addEventListener('click', closeLb);
    lbPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      stepLb(-1);
    });
    lbNext.addEventListener('click', (e) => {
      e.stopPropagation();
      stepLb(1);
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox__figure')) closeLb();
    });
    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') stepLb(1);
      if (e.key === 'ArrowLeft') stepLb(-1);
    });
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox-group]');
      if (!trigger || !trigger.dataset.lightboxSrc) return;
      if (trigger.hasAttribute('data-gallery-thumb')) return;
      e.preventDefault();
      openLb(trigger.dataset.lightboxGroup, trigger.dataset.lightboxSrc, trigger.dataset.lightboxCaption, trigger);
    });

    $$('[data-gallery]').forEach((gallery) => {
      const main = $('[data-gallery-main]', gallery);
      const mainImg = $('[data-gallery-main-img]', gallery);
      const thumbs = $$('[data-gallery-thumb]', gallery);
      if (!main || !mainImg) return;
      thumbs.forEach((thumb) => {
        thumb.addEventListener('click', () => {
          thumbs.forEach((t) => t.classList.toggle('is-active', t === thumb));
          const src = thumb.dataset.lightboxSrc;
          if (!src) return;
          mainImg.src = src;
          const img = thumb.querySelector('img');
          if (img) mainImg.alt = img.alt || '';
          main.dataset.lightboxSrc = src;
          main.dataset.lightboxCaption = thumb.dataset.lightboxCaption || '';
          if (!lightbox.hidden) openLb(main.dataset.lightboxGroup, src, main.dataset.lightboxCaption, main);
        });
      });
    });
  }

  /* ---------- Aqua working hours status ---------- */
  const statusEls = $$('[data-aqua-status]');
  if (statusEls.length) {
    try {
      const parts = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Samara', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      const hh = parseInt((parts.find((p) => p.type === 'hour') || {}).value || '12', 10);
      const mm = parseInt((parts.find((p) => p.type === 'minute') || {}).value || '0', 10);
      const mins = hh * 60 + mm;
      const open = mins >= 600 && mins < 1320;
      statusEls.forEach((el) => {
        el.classList.toggle('is-open', open);
        el.classList.toggle('is-closed', !open);
        const text = $('[data-aqua-status-text]', el);
        if (text) text.textContent = open ? 'Открыто · до 22:00' : 'Закрыто · откроемся в 10:00';
      });
    } catch (err) {
      /* keep static text */
    }
  }

  /* ---------- Aqua subnav scroll spy ---------- */
  const aquaNav = $('[data-aqua-subnav]');
  if (aquaNav) {
    const pairs = $$('a[href^="#"]', aquaNav)
      .map((link) => ({ link, sec: document.getElementById(link.getAttribute('href').slice(1)) }))
      .filter((p) => p.sec);
    if (pairs.length) {
      let spyTick = false;
      let pinnedLink = null;
      let pinnedUntil = 0;
      const setActiveLink = (active) => {
        pairs.forEach((p) => p.link.classList.toggle('is-active', p.link === active));
      };
      const updateSpy = () => {
        spyTick = false;
        if (pinnedLink) return;
        const headerH = header ? header.offsetHeight : 76;
        const navH = aquaNav.offsetHeight || 52;
        const line = headerH + navH + 96;
        let currentIndex = 0;
        for (let i = pairs.length - 1; i >= 0; i -= 1) {
          const top = pairs[i].sec.getBoundingClientRect().top;
          if (top <= line) {
            let j = i;
            while (j > 0 && Math.abs(pairs[j - 1].sec.getBoundingClientRect().top - top) < 8) j -= 1;
            currentIndex = j;
            break;
          }
        }
        setActiveLink(pairs[currentIndex].link);
      };
      const requestSpy = () => {
        if (spyTick) return;
        spyTick = true;
        window.requestAnimationFrame(updateSpy);
      };
      pairs.forEach((p) => {
        p.link.addEventListener('click', () => {
          pinnedLink = p.link;
          pinnedUntil = performance.now() + 1300;
          setActiveLink(p.link);
        });
      });
      window.addEventListener('scroll', () => {
        if (pinnedLink) {
          if (performance.now() < pinnedUntil) return;
          pinnedLink = null;
        }
        requestSpy();
      }, { passive: true });
      window.addEventListener('resize', () => {
        pinnedLink = null;
        requestSpy();
      });
      window.addEventListener('load', updateSpy);
      updateSpy();
    }
  }

  /* ---------- Aqua price calculator (prices page) ---------- */
  const calc = $('[data-calc]');
  if (calc) {
    const CALC = {
      weekday: {
        standard: { 60: 390, 120: 690, 180: 970, 0: 1700 },
        standardConc: { 60: 320, 120: 560, 180: 840 },
        premium: { 60: 570, 0: 2600 },
      },
      weekend: {
        standard: { 60: 450, 0: 2100 },
        premium: { 60: 670, 0: 3400 },
      },
      freestyle: { 30: 240 },
      freestyleConc: { 30: 200 },
    };
    const LABELS = { 30: '30 минут', 60: '1 час', 120: '2 часа', 180: '3 часа', 0: 'Весь день' };

    const state = { day: 'weekday', tariff: 'standard', duration: 60, concession: false, extra: 0 };

    const params = new URLSearchParams(window.location.search);
    const pDay = params.get('day');
    const pTariff = params.get('tariff');
    const pDur = params.get('duration');
    if (pDay === 'weekend') state.day = 'weekend';
    if (pTariff === 'standard' || pTariff === 'premium' || pTariff === 'freestyle') state.tariff = pTariff;
    if (state.day === 'weekend' && state.tariff === 'freestyle') state.tariff = 'standard';
    if (pDur !== null && /^\d+$/.test(pDur)) {
      const candidate = parseInt(pDur, 10);
      const allowed = state.tariff === 'freestyle' ? [30] : state.day === 'weekend' || state.tariff === 'premium' ? [60, 0] : [60, 120, 180, 0];
      if (allowed.includes(candidate)) state.duration = candidate;
    }

    const dayBox = $('[data-calc-day]', calc);
    const tariffBox = $('[data-calc-tariff]', calc);
    const durBox = $('[data-calc-duration]', calc);
    const optBox = $('[data-calc-options]', calc);
    const extraInput = $('[data-calc-extra]', calc);
    const totalEl = $('[data-calc-total]', calc);
    const labelEl = $('[data-calc-summary-label]', calc);
    const breakdownEl = $('[data-calc-breakdown]', calc);
    const noteEl = $('[data-calc-note]', calc);
    const dayBtns = $$('button', dayBox);
    const tariffBtns = $$('button', tariffBox);
    const stepBtns = $$('[data-step]', calc);

    const getOptions = () => {
      if (state.tariff === 'standard') {
        if (state.day === 'weekend') {
          return { prices: CALC.weekend.standard, durations: [60, 0], concession: null };
        }
        return {
          prices: state.concession ? CALC.weekday.standardConc : CALC.weekday.standard,
          durations: state.concession ? [60, 120, 180] : [60, 120, 180, 0],
          concession: { label: 'Льготный тариф — для пенсионеров и многодетных семей', checked: state.concession },
        };
      }
      if (state.tariff === 'premium') {
        return { prices: state.day === 'weekend' ? CALC.weekend.premium : CALC.weekday.premium, durations: [60, 0], concession: null };
      }
      return {
        prices: state.concession ? CALC.freestyleConc : CALC.freestyle,
        durations: [30],
        concession: { label: 'Пенсионерам — 200 ₽ за 30 минут', checked: state.concession },
      };
    };

    const tariffName = () => {
      if (state.tariff === 'standard') return state.concession ? 'Стандарт · льготный' : 'Стандарт';
      if (state.tariff === 'premium') return 'Премиум';
      return 'Свободное плавание';
    };

    const updateResult = () => {
      const opt = getOptions();
      const base = opt.prices[state.duration] || 0;
      const extra = clamp(parseInt(state.extra, 10) || 0, 0, 180);
      const extraCost = extra * 10;
      const total = base + extraCost;
      totalEl.textContent = total.toLocaleString('ru-RU');
      const dayName = state.tariff === 'freestyle' ? 'Будни · 08:00–09:30' : state.day === 'weekend' ? 'Выходные и праздники' : 'Будни';
      labelEl.textContent = `${dayName} · ${tariffName()} · ${LABELS[state.duration]}`;
      let rows = `<li><span>Тариф «${esc(tariffName())}», ${LABELS[state.duration].toLowerCase()}</span><span>${rub(base)}</span></li>`;
      if (extra > 0) rows += `<li><span>Дополнительные минуты: ${extra} × 10 ₽</span><span>${rub(extraCost)}</span></li>`;
      breakdownEl.innerHTML = rows;

      if (state.tariff === 'premium') {
        noteEl.textContent = 'Включено: халат, полотенце, сланцы и удмуртский чай 800 мл (чайник). При выходе комплект сдаётся на кассу.';
      } else if (state.tariff === 'freestyle') {
        noteEl.textContent = `Сеанс 30 минут. Действует по будням с 08:00 до 09:30, кроме выходных и праздничных дней.${state.concession ? ' Применён тариф для пенсионеров — 200 ₽.' : ''}`;
      } else if (state.day === 'weekend') {
        noteEl.textContent = 'Выходные и праздничные дни. Вход для одного гостя.';
      } else if (state.concession) {
        noteEl.textContent = 'Льготный тариф для пенсионеров и многодетных семей. Вход для одного гостя.';
      } else {
        noteEl.textContent = 'Вход для одного гостя. Детям до 4 лет — 150 ₽, детям до 2 лет — специальный памперс.';
      }
    };

    const render = () => {
      if (state.day === 'weekend' && state.tariff === 'freestyle') {
        state.tariff = 'standard';
        state.concession = false;
      }
      dayBtns.forEach((b) => {
        const active = b.dataset.value === state.day;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      tariffBtns.forEach((b) => {
        const active = b.dataset.value === state.tariff;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
        b.disabled = b.dataset.value === 'freestyle' && state.day === 'weekend';
      });

      const opt = getOptions();
      if (!opt.durations.includes(state.duration)) {
        state.duration = opt.durations.includes(60) ? 60 : opt.durations[0];
      }
      durBox.innerHTML = opt.durations
        .map((v) => `<button type="button" class="${v === state.duration ? 'is-active' : ''}" data-value="${v}" aria-pressed="${v === state.duration}">${LABELS[v]}</button>`)
        .join('');

      if (opt.concession) {
        optBox.innerHTML = `<label class="calc-check"><input type="checkbox" data-calc-concession${opt.concession.checked ? ' checked' : ''}><span>${opt.concession.label}</span></label>`;
        const cb = $('[data-calc-concession]', optBox);
        if (cb) {
          cb.addEventListener('change', () => {
            state.concession = cb.checked;
            if (state.tariff === 'standard' && state.concession && state.duration === 0) state.duration = 60;
            render();
          });
        }
      } else {
        optBox.innerHTML = '';
      }

      updateResult();
    };

    dayBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.day = btn.dataset.value === 'weekend' ? 'weekend' : 'weekday';
        if (state.day === 'weekend') state.concession = false;
        render();
      });
    });
    tariffBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const val = btn.dataset.value;
        if (val !== 'standard' && val !== 'premium' && val !== 'freestyle') return;
        state.tariff = val;
        state.concession = false;
        if (val === 'freestyle') state.duration = 30;
        else if (state.duration === 30) state.duration = 60;
        render();
      });
    });
    durBox.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-value]');
      if (!btn) return;
      state.duration = parseInt(btn.dataset.value, 10);
      render();
    });
    stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const step = parseInt(btn.dataset.step, 10) || 0;
        state.extra = clamp((parseInt(extraInput.value, 10) || 0) + step, 0, 180);
        extraInput.value = String(state.extra);
        updateResult();
      });
    });
    extraInput.addEventListener('input', () => {
      state.extra = clamp(parseInt(extraInput.value, 10) || 0, 0, 180);
      updateResult();
    });
    extraInput.addEventListener('blur', () => {
      extraInput.value = String(clamp(parseInt(extraInput.value, 10) || 0, 0, 180));
    });

    render();
  }

  /* ---------- Booking request form (booking page) ---------- */
  const requestForm = $('[data-request-form]');
  if (requestForm) {
    const card = requestForm.closest('.booking-form-card');
    const result = $('[data-request-result]');
    const prefill = $('[data-booking-prefill]');
    const errorEl = $('[data-request-error]', requestForm);
    const params = new URLSearchParams(window.location.search);

    const checkin = requestForm.elements.checkin;
    const checkout = requestForm.elements.checkout;
    const adults = requestForm.elements.adults;
    const children = requestForm.elements.children;
    const roomSel = requestForm.elements.room;
    const nameInput = requestForm.elements.name;
    const phoneInput = requestForm.elements.phone;
    const commentInput = requestForm.elements.comment;
    const consentInput = requestForm.elements.consent;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayISO = localISO(today);
    checkin.min = todayISO;
    checkout.min = todayISO;

    const validDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v);

    if (validDate(params.get('checkin') || '') && params.get('checkin') >= todayISO) checkin.value = params.get('checkin');
    if (validDate(params.get('checkout') || '')) checkout.value = params.get('checkout');
    if (checkin.value) checkout.min = checkin.value;
    if (params.get('guests')) {
      const g = clamp(parseInt(params.get('guests'), 10) || 2, 1, 5);
      adults.value = String(g);
    }
    if (params.get('room')) {
      const opt = Array.from(roomSel.options).find((o) => o.value === params.get('room'));
      if (opt) roomSel.value = opt.value;
    }

    const fmtDate = (iso, withYear = false) => {
      if (!validDate(iso)) return '';
      const d = new Date(`${iso}T00:00:00`);
      return d.toLocaleDateString('ru-RU', withYear ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long' });
    };

    const updatePrefill = () => {
      if (!prefill) return;
      const bits = [];
      if (validDate(checkin.value) && validDate(checkout.value)) bits.push(`${fmtDate(checkin.value)} — ${fmtDate(checkout.value)}`);
      else if (validDate(checkin.value)) bits.push(`заезд ${fmtDate(checkin.value)}`);
      const guestText = `${adults.value}${adults.value === '5' ? '+' : ''} ${plural(parseInt(adults.value, 10) || 0, 'взрослый', 'взрослых', 'взрослых')}`;
      bits.push(guestText);
      if (children.value !== '0') bits.push(children.options[children.selectedIndex].textContent.toLowerCase());
      if (roomSel.value) bits.push(`номер «${roomSel.options[roomSel.selectedIndex].textContent.split(' · ')[0]}»`);
      if (params.has('checkin') || params.has('checkout') || params.has('guests') || params.has('room') || bits.length > 1) {
        prefill.hidden = false;
        prefill.textContent = `Вы выбрали: ${bits.join(' · ')}. Данные можно изменить ниже.`;
      }
    };
    updatePrefill();

    checkin.addEventListener('change', () => {
      if (errorEl) errorEl.textContent = '';
      if (checkin.value) {
        checkout.min = checkin.value;
        if (checkout.value && checkout.value <= checkin.value) checkout.value = '';
      }
    });

    let requestText = '';
    const showError = (text, field) => {
      if (errorEl) errorEl.textContent = text;
      if (field && typeof field.focus === 'function') field.focus();
    };

    requestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (errorEl) errorEl.textContent = '';
      if (!validDate(checkin.value)) return showError('Выберите дату заезда.', checkin);
      if (checkin.value < todayISO) return showError('Дата заезда не может быть в прошлом.', checkin);
      if (!validDate(checkout.value)) return showError('Выберите дату выезда.', checkout);
      if (checkout.value <= checkin.value) return showError('Дата выезда должна быть позже даты заезда.', checkout);
      if (nameInput.value.trim().length < 2) return showError('Укажите имя — как к вам обращаться.', nameInput);
      const digits = phoneInput.value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) return showError('Укажите телефон в формате +7 (___) ___-__-__.', phoneInput);
      if (!consentInput.checked) return showError('Нужно согласие на обработку персональных данных.', consentInput);

      const nights = Math.round((new Date(`${checkout.value}T00:00:00`) - new Date(`${checkin.value}T00:00:00`)) / 86400000);
      const roomText = roomSel.value ? roomSel.options[roomSel.selectedIndex].textContent.split(' · ')[0] : 'Подберите вместе с администратором';
      const childText = children.options[children.selectedIndex].textContent;
      const adultText = `${adults.value}${adults.value === '5' ? '+' : ''} ${plural(parseInt(adults.value, 10) || 0, 'взрослый', 'взрослых', 'взрослых')}`;
      const comment = commentInput.value.trim();

      const lines = [
        'Заявка на бронирование — гостиница «Кристалл», Глазов',
        '',
        `Даты: ${fmtDate(checkin.value, true)} — ${fmtDate(checkout.value, true)} (${nights} ${plural(nights, 'ночь', 'ночи', 'ночей')})`,
        `Гости: ${adultText}, ${childText.toLowerCase()}`,
        `Номер: ${roomText}`,
        `Имя: ${nameInput.value.trim()}`,
        `Телефон: ${phoneInput.value.trim()}`,
      ];
      if (comment) lines.push(`Комментарий: ${comment}`);
      lines.push('', 'Прошу подтвердить наличие и стоимость. Спасибо!');
      requestText = lines.join('\n');

      const mail = `mailto:hotelkristall_glazov@mail.ru?subject=${encodeURIComponent('Заявка на бронирование — гостиница «Кристалл»')}&body=${encodeURIComponent(requestText)}`;
      const mailBtn = $('[data-request-mail]', result);
      if (mailBtn) mailBtn.href = mail;

      const summary = $('[data-request-summary]', result);
      if (summary) {
        summary.innerHTML = `
          <div><dt>Даты</dt><dd>${esc(fmtDate(checkin.value))} — ${esc(fmtDate(checkout.value))} · ${nights} ${plural(nights, 'ночь', 'ночи', 'ночей')}</dd></div>
          <div><dt>Гости</dt><dd>${esc(adultText)}, ${esc(childText.toLowerCase())}</dd></div>
          <div><dt>Номер</dt><dd>${esc(roomText)}</dd></div>
          <div><dt>Имя</dt><dd>${esc(nameInput.value.trim())}</dd></div>
          <div><dt>Телефон</dt><dd>${esc(phoneInput.value.trim())}</dd></div>
          ${comment ? `<div><dt>Комментарий</dt><dd>${esc(comment)}</dd></div>` : ''}`;
      }

      try {
        localStorage.setItem('kristall_request', JSON.stringify({ text: requestText, createdAt: new Date().toISOString() }));
      } catch (err) {
        /* storage may be unavailable */
      }

      requestForm.hidden = true;
      if (prefill) prefill.hidden = true;
      result.hidden = false;
      const top = card ? card.getBoundingClientRect().top + window.scrollY - 104 : 0;
      window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
    });

    const copyBtn = $('[data-request-copy]', result);
    const copyStatus = $('[data-request-copy-status]', result);
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(requestText);
          } else {
            const ta = document.createElement('textarea');
            ta.value = requestText;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          if (copyStatus) copyStatus.textContent = 'Текст заявки скопирован';
        } catch (err) {
          if (copyStatus) copyStatus.textContent = 'Не удалось скопировать — выделите текст письма вручную';
        }
      });
    }

    const editBtn = $('[data-request-edit]', result);
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        result.hidden = true;
        requestForm.hidden = false;
        if (copyStatus) copyStatus.textContent = '';
        updatePrefill();
        if (errorEl) errorEl.textContent = '';
        nameInput.focus();
      });
    }
  }

  /* ---------- Cookie banner ---------- */
  const cookie = $('[data-cookie]');
  if (cookie) {
    let stored = null;
    try {
      stored = localStorage.getItem('kristall_cookie');
    } catch (err) {
      stored = null;
    }
    if (!stored) {
      window.setTimeout(() => cookie.classList.add('is-visible'), 1100);
    }
    const closeCookie = (value) => {
      try {
        localStorage.setItem('kristall_cookie', value);
      } catch (err) {
        /* ignore */
      }
      cookie.classList.remove('is-visible');
    };
    const accept = $('[data-cookie-accept]', cookie);
    const decline = $('[data-cookie-decline]', cookie);
    if (accept) accept.addEventListener('click', () => closeCookie('all'));
    if (decline) decline.addEventListener('click', () => closeCookie('necessary'));
  }

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
