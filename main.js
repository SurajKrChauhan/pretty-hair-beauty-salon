(() => {
  'use strict';

  // Edit these if the salon's hours or number change. Other places that show the hours are plain text in index.html.
  const SALON = {
    timeZone: 'Asia/Kolkata',
    opensAt: 10 * 60 + 30,   // 10:30 AM
    closesAt: 20 * 60 + 30,  // 8:30 PM
    closedDay: 1,            // 0 = Sunday, 1 = Monday
    whatsapp: '917021129353'
  };

  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const fmtTime = (mins) => {
    const h24 = Math.floor(mins / 60), m = mins % 60;
    const h = h24 % 12 || 12;
    return h + (m ? ':' + String(m).padStart(2, '0') : ':00') + ' ' + (h24 < 12 ? 'AM' : 'PM');
  };

  // ---------- Mobile menu ----------
  const menuBtn = document.getElementById('menu-btn');
  const drawer = document.getElementById('drawer');
  const setMenu = (open) => {
    drawer.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(drawer.hidden));
  drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  // ---------- Open now ----------
  const statusEl = document.getElementById('status');
  const statusText = document.getElementById('status-text');
  const updateStatus = () => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: SALON.timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t).value;
      const day = DAYS.indexOf(get('weekday'));
      const mins = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
      if (day < 0) return;

      const openToday = day !== SALON.closedDay;
      let state, text;
      if (openToday && mins >= SALON.opensAt && mins < SALON.closesAt) {
        state = 'open';
        text = 'Open now, until ' + fmtTime(SALON.closesAt);
      } else if (openToday && mins < SALON.opensAt) {
        state = 'closed';
        text = 'Closed now, opens today at ' + fmtTime(SALON.opensAt);
      } else {
        let next = (day + 1) % 7;
        if (next === SALON.closedDay) next = (next + 1) % 7;
        const label = next === (day + 1) % 7 ? 'tomorrow' : DAYS[next];
        state = 'closed';
        text = 'Closed now, opens ' + label + ' at ' + fmtTime(SALON.opensAt);
      }
      statusEl.dataset.state = state;
      statusText.textContent = text;
      statusEl.hidden = false;
    } catch (_) { /* leave the badge hidden if Intl is unavailable */ }
  };
  updateStatus();
  setInterval(updateStatus, 60 * 1000);

  // ---------- Scroll reels (reviews and gallery) ----------
  const initReel = (reel, prev, next) => {
    if (!reel || !prev || !next) return;
    const step = () => {
      const card = reel.firstElementChild;
      const gap = parseFloat(getComputedStyle(reel).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : reel.clientWidth * 0.8;
    };
    const sync = () => {
      const max = reel.scrollWidth - reel.clientWidth - 2;
      prev.disabled = reel.scrollLeft <= 2;
      next.disabled = reel.scrollLeft >= max;
    };
    prev.addEventListener('click', () => reel.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => reel.scrollBy({ left: step(), behavior: 'smooth' }));
    reel.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  };
  initReel(document.getElementById('reel'), document.getElementById('rev-prev'), document.getElementById('rev-next'));
  initReel(document.getElementById('strip'), document.getElementById('gal-prev'), document.getElementById('gal-next'));

  // ---------- Lightbox ----------
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const shots = Array.from(document.querySelectorAll('.shot button, .nail-photo'));
  let current = 0;
  const show = (i) => {
    current = (i + shots.length) % shots.length;
    const btn = shots[current];
    lbImg.src = btn.dataset.full;
    const thumb = btn.querySelector('img');
    lbImg.alt = thumb ? thumb.alt : (btn.dataset.cap || 'Nail art photo');
    lbCap.textContent = btn.dataset.cap || '';
  };
  shots.forEach((btn, i) => btn.addEventListener('click', () => {
    show(i);
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
  }));
  document.getElementById('lb-prev').addEventListener('click', () => show(current - 1));
  document.getElementById('lb-next').addEventListener('click', () => show(current + 1));
  document.getElementById('lb-close').addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  // ---------- Booking form (opens WhatsApp) ----------
  const form = document.getElementById('booking-form');
  const notice = document.getElementById('booking-notice');
  const dateInput = document.getElementById('f-date');
  const mondayWarning = document.getElementById('monday-warning');

  const pad = (n) => String(n).padStart(2, '0');
  const now = new Date();
  dateInput.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

  const dayOf = (value) => new Date(value + 'T00:00:00').getDay();
  dateInput.addEventListener('change', () => {
    mondayWarning.hidden = !(dateInput.value && dayOf(dateInput.value) === SALON.closedDay);
  });

  const say = (msg, isError) => {
    notice.textContent = msg;
    notice.className = 'notice ' + (isError ? 'notice--err' : 'notice--ok');
    notice.hidden = false;
    notice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const date = dateInput.value;
    const time = form.elements.time.value;
    const notes = form.elements.notes.value.trim();

    if (!name || !phone) { say('Please add your name and phone number so the salon can reach you.', true); return; }
    if (date && dayOf(date) === SALON.closedDay) { say('The salon is closed on Mondays. Please pick a date from Tuesday to Sunday.', true); return; }

    const services = Array.from(form.querySelectorAll('input[name="services"]:checked')).map((c) => c.value);
    const lines = [
      'Hello! I would like to book an appointment at Pretty Hair & Beauty Salon.',
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      'Services: ' + (services.length ? services.join(', ') : 'Not sure yet, would like advice'),
      'Preferred date: ' + (date || 'Flexible'),
      'Preferred time: ' + time
    ];
    if (notes) lines.push('Notes: ' + notes);
    lines.push('', 'Please confirm the slot. Thank you!');

    const url = 'https://wa.me/' + SALON.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
    say('Thanks, ' + name + '. Opening WhatsApp so you can send your request.', false);
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // ---------- Reveal on scroll ----------
  // Sections ease in as they come into view. Skipped for people who prefer reduced motion.
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll([
      '.sec__head', '.menu__col', '.rates', '.reviews__top', '.quote', '.shot',
      '.about__text', '.frame', '.about__note', '.book__side', '.form', '.visit__photo', '.visit__grid > div:last-child', '.map'
    ].join(','));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((el) => {
      const siblings = Array.from(el.parentElement.children).filter((c) => c.matches('.menu__col, .quote, .shot'));
      const i = siblings.indexOf(el);
      if (i > -1) el.style.setProperty('--d', (i % 4) * 0.1 + 's');
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // ---------- Footer year ----------
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
