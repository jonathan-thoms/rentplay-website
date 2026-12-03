/* =========================================================
   RentPlay Kerala — app.js
   100% client-side booking calculator. No dependencies.
   ========================================================= */

/* ---------------------------------------------------------
   CONFIG — single source of truth for all business data
   --------------------------------------------------------- */
const CONFIG = {
  brandName: 'RentPlay Kerala',
  currency: '₹',

  whatsapp: {
    number: '917012806955',
    display: '+91 70128 06955',
  },

  instagram: {
    handle: 'rentplay.ps5',
    profileUrl: 'https://instagram.com/rentplay.ps5',
    dmUrl: 'https://ig.me/m/rentplay.ps5',
  },

  // ₹ per extra controller, per day → extraControllers × 50 × days
  extraControllerRate: 50,
  maxControllers: 2,

  durations: [
    { id: '1d', label: '1 Day', sub: '24 Hrs', days: 1 },
    { id: '3d', label: '3 Days', sub: '72 Hrs', days: 3 },
    { id: '1w', label: '1 Week', sub: '7 Days', days: 7 },
  ],

  consoles: [
    {
      id: 'standard',
      tag: 'Console 1',
      name: 'GTA VI Solo Edition',
      badge: null,
      games: ['Grand Theft Auto VI', 'Astro Bot'],
      shortGames: ['GTA VI', 'Astro Bot'],
      art: 'assets/img/key-solo-800.webp',
      rates: { '1d': 899, '3d': 2399, '1w': 3999 },
    },
    {
      id: 'pro',
      tag: 'Console 2',
      name: 'Ultimate Party Edition',
      badge: 'Most Popular',
      games: ['Grand Theft Auto VI', 'Grand Theft Auto V', 'EA Sports FC 27 (FIFA 27)', 'Mortal Kombat', 'Astro Bot'],
      shortGames: ['GTA VI', 'GTA V', 'EA FC 27 / FIFA 27', 'Mortal Kombat', 'Astro Bot'],
      art: 'assets/img/key-party-800.webp',
      rates: { '1d': 1099, '3d': 2999, '1w': 4999 },
    },
  ],

  gameCatalog: {
    'Grand Theft Auto VI': {
      meta: 'Open World · Headliner',
      art: 'assets/img/gta6banner.jpeg',
      pos: '54% 66%',
      featured: true,
    },
    'Grand Theft Auto V': {
      meta: 'Open World · Story + Freeroam',
      art: 'assets/img/gta5banner.jpeg',
      pos: '50% 66%',
    },
    'EA Sports FC 27 (FIFA 27)': {
      meta: '2P Couch Versus · Football',
      art: 'assets/img/fc27banner.jpg',
      pos: '50% 50%',
    },
    'Mortal Kombat': {
      meta: '2P Local Versus · Fighting',
      art: 'assets/img/mortalkombatbanner.jpg',
      pos: '55% 32%',
    },
    'Astro Bot': {
      meta: '3D Platformer · DualSense Showcase',
      art: 'assets/img/astrobotbanner.jpg',
      pos: '58% 20%',
    },
  },

  boxContents: [
    { title: 'PS5 Console', note: 'Cleaned, updated & game-ready' },
    { title: '1 or 2 DualSense Controllers', note: 'Fully charged at handover' },
    { title: 'HDMI 2.1 Cable', note: '4K / 120Hz ready' },
    { title: 'Power Cord', note: 'Plug in and play' },
    { title: 'USB-C Charging Cable', note: 'Keep your controller topped up' },
  ],

  faqs: [
    {
      q: 'Can I connect to Wi-Fi?',
      a: 'Yes, you are free to connect to Wi-Fi — just keep our preloaded PSN account signed in.',
    },
    {
      q: 'Can I extend my booking?',
      a: 'Yes, message us at least 3 hours before your scheduled return time for discounted extension rates.',
    },
    {
      q: 'How does delivery work?',
      a: 'Doorstep delivery and pickup with quick Govt ID verification at handover.',
    },
  ],

  defaults: { console: 'pro', duration: '1d', controllers: 1 },
  scrollCollapseAt: 40,
  igRedirectDelayMs: 900,

  // Hero comic-panel carousel: images rotate through the 4 panels.
  heroPool: [
    'assets/img/panel-auto.webp',
    'assets/img/panel-delivery.webp',
    'assets/img/panel-fishingnets.webp',
    'assets/img/panel-backwaters.webp',
    'assets/img/key-solo-800.webp',
    'assets/img/key-party-800.webp',
  ],
  heroSwapMs: 3200,
};

/* ---------------------------------------------------------
   State & helpers
   --------------------------------------------------------- */
const state = { ...CONFIG.defaults };

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const formatINR = (n) => `${CONFIG.currency}${Number(n).toLocaleString('en-IN')}`;
const getConsole = (id = state.console) => CONFIG.consoles.find((c) => c.id === id);
const getDuration = (id = state.duration) => CONFIG.durations.find((d) => d.id === id);

function calcQuote() {
  const edition = getConsole();
  const duration = getDuration();
  const basePrice = edition.rates[duration.id];
  const extraControllers = Math.max(0, state.controllers - 1);
  const addOn = extraControllers * CONFIG.extraControllerRate * duration.days;
  return { edition, duration, basePrice, extraControllers, addOn, total: basePrice + addOn };
}

const ICONS = {
  controller:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.5 6h9a5.5 5.5 0 0 1 5.38 6.6l-.96 4.6A2.85 2.85 0 0 1 16.13 18l-2.05-2.05h-4.16L7.87 18a2.85 2.85 0 0 1-4.79-.8l-.96-4.6A5.5 5.5 0 0 1 7.5 6Zm-.5 3v1.5H5.5v1.5H7v1.5h1.5V12H10v-1.5H8.5V9H7Zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
};

/* ---------------------------------------------------------
   Rendering — option cards built from CONFIG
   --------------------------------------------------------- */
function renderConsoles() {
  $('#consoleOptions').innerHTML = CONFIG.consoles
    .map(
      (c) => `
      <label class="opt tile">
        ${c.badge ? `<span class="stamp">${c.badge}</span>` : ''}
        <input type="radio" name="console" value="${c.id}" ${state.console === c.id ? 'checked' : ''} />
        <span class="opt__body">
          <span class="tile__art">
            <span class="tile__selected">✕ SELECTED</span>
            <img src="${c.art}" alt="" loading="lazy" width="800" height="447" />
          </span>
          <span class="tile__text">
            <span class="tile__tag">${c.tag} · ${c.games.length} games</span>
            <span class="tile__name">${c.name}</span>
            <span class="tile__price">from <strong>${formatINR(c.rates['1d'])}</strong>/day</span>
          </span>
        </span>
      </label>`
    )
    .join('');
}

function renderEditionDetail() {
  const c = getConsole();
  const tracks = c.games
    .map((g, i) => {
      const info = CONFIG.gameCatalog[g] || {};
      const num = String(i + 1).padStart(2, '0');
      return `
      <li class="game-tab${info.featured ? ' game-tab--featured' : ''}">
        ${info.art ? `<img class="game-tab__bg" src="${info.art}" alt="" loading="lazy" width="800" height="450" style="object-position:${info.pos || 'center'}" />` : ''}
        <span class="game-tab__num" aria-hidden="true">${num}</span>
        <span class="game-tab__info">
          <span class="game-tab__title">${g}</span>
          ${info.meta ? `<span class="game-tab__meta">${info.meta}</span>` : ''}
        </span>
      </li>`;
    })
    .join('');
  $('#editionDetail').innerHTML = `
    <div class="caseback__head"><span>${c.name}</span><span>Preloaded · ${c.games.length}</span></div>
    <ol class="tracklist">${tracks}</ol>
    <p class="caseback__foot">+ 1 DualSense controller included</p>`;
}

function renderDurations() {
  const edition = getConsole();
  const dayRate = edition.rates['1d'];
  $('#durationOptions').innerHTML = CONFIG.durations
    .map((d) => {
      const price = edition.rates[d.id];
      const saving = dayRate * d.days - price;
      return `
      <label class="opt seg">
        <input type="radio" name="duration" value="${d.id}" ${state.duration === d.id ? 'checked' : ''} />
        <span class="opt__body">
          <span class="seg__label">${d.label}</span>
          <span class="seg__sub">${d.sub}</span>
          <span class="seg__price">${formatINR(price)}</span>
          <span class="seg__save">${saving > 0 ? `Save ${formatINR(saving)}` : ''}</span>
        </span>
      </label>`;
    })
    .join('');
}

function renderControllers() {
  const { days, label } = getDuration();
  const options = [];
  for (let n = 1; n <= CONFIG.maxControllers; n++) {
    const extra = n - 1;
    const addOn = extra * CONFIG.extraControllerRate * days;
    const priceText =
      extra === 0
        ? 'Included in your rental'
        : `+${formatINR(CONFIG.extraControllerRate)}/day · <strong>+${formatINR(addOn)}</strong> for ${label}`;
    options.push(`
      <label class="opt ctrl">
        <input type="radio" name="controllers" value="${n}" ${state.controllers === n ? 'checked' : ''} />
        <span class="opt__body">
          <span class="ctrl__icons">${ICONS.controller.repeat(n)}</span>
          <span>
            <span class="ctrl__title">${n} DualSense${n > 1 ? 's' : ''}${extra === 0 ? ' (Included)' : ''}</span>
            <span class="ctrl__price">${priceText}</span>
          </span>
          <span class="ctrl__box" aria-hidden="true"></span>
        </span>
      </label>`);
  }
  $('#controllerOptions').innerHTML = options.join('');
}

function renderStatic() {
  $('#boxList').innerHTML = CONFIG.boxContents
    .map(
      (b) => `
      <li class="box-item">
        <span><span class="box-item__title">${b.title}</span><span class="box-item__note">${b.note}</span></span>
      </li>`
    )
    .join('');

  $('#faqList').innerHTML = CONFIG.faqs
    .map(
      (f, i) => `
      <div class="faq__item">
        <button type="button" class="faq__q" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
          <span>${f.q}</span><span class="faq__icon" aria-hidden="true"></span>
        </button>
        <div class="faq__a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
          <div><p>${f.a}</p></div>
        </div>
      </div>`
    )
    .join('');

  const minDayRate = Math.min(...CONFIG.consoles.map((c) => c.rates['1d']));
  $('#heroFrom').textContent = formatINR(minDayRate);

  const waLink = `https://wa.me/${CONFIG.whatsapp.number}`;
  $('#footerWa').href = waLink;
  $('#footerWaText').textContent = CONFIG.whatsapp.display;
  $('#footerIg').href = CONFIG.instagram.profileUrl;
  $('#footerIgText').textContent = `@${CONFIG.instagram.handle}`;
  $('#igProfileFallback').href = CONFIG.instagram.profileUrl;
  $('#year').textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   Booking form data & message
   --------------------------------------------------------- */
const fields = {
  name: () => $('#fName'),
  phone: () => $('#fPhone'),
  location: () => $('#fLocation'),
  date: () => $('#fDate'),
};

function formatHandover(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true,
  });
}

function getCustomer() {
  return {
    name: fields.name().value.trim(),
    phone: fields.phone().value.replace(/\D/g, ''),
    location: fields.location().value.trim(),
    handover: formatHandover(fields.date().value),
  };
}

function buildBookingSummary() {
  const q = calcQuote();
  const c = getCustomer();
  const dash = '—';
  const controllerLine =
    q.extraControllers > 0
      ? `${state.controllers} DualSense (+${formatINR(q.addOn)})`
      : `${state.controllers} DualSense (Included)`;

  return [
    `🎮 *New PS5 Booking — ${CONFIG.brandName}*`,
    '',
    `*Console:* ${q.edition.name}`,
    `*Games:* ${q.edition.shortGames.join(', ')}`,
    `*Duration:* ${q.duration.label} (${q.duration.days} day${q.duration.days > 1 ? 's' : ''})`,
    `*Controllers:* ${controllerLine}`,
    '',
    `Base Rental: ${formatINR(q.basePrice)}`,
    q.extraControllers > 0
      ? `Extra Controller: ${formatINR(CONFIG.extraControllerRate)} × ${q.duration.days} day${q.duration.days > 1 ? 's' : ''} = ${formatINR(q.addOn)}`
      : null,
    `*Total Payable: ${formatINR(q.total)}*`,
    '',
    `*Name:* ${c.name || dash}`,
    `*Phone:* ${c.phone ? `+91 ${c.phone}` : dash}`,
    `*Location:* ${c.location || dash}`,
    `*Handover:* ${c.handover || dash}`,
    '',
    'Please confirm availability. Thanks!',
  ]
    .filter((line) => line !== null)
    .join('\n');
}

/* ---------------------------------------------------------
   Live quote update
   --------------------------------------------------------- */
let lastTotal = null;

function updateQuote() {
  const q = calcQuote();
  $('#qConsole').textContent = q.edition.name;
  $('#qDuration').textContent = `${q.duration.label} (${q.duration.sub})`;
  $('#qBase').textContent = formatINR(q.basePrice);
  $('#qControllers').textContent =
    q.extraControllers > 0 ? `${state.controllers} · +${formatINR(q.addOn)}` : `${state.controllers} · Included`;

  const totalEl = $('#qTotal');
  totalEl.textContent = formatINR(q.total);
  $('#mbTotal').textContent = formatINR(q.total);

  if (lastTotal !== null && lastTotal !== q.total) {
    totalEl.classList.remove('bump');
    void totalEl.offsetWidth; // restart animation
    totalEl.classList.add('bump');
  }
  lastTotal = q.total;

  $('#messagePreview').textContent = buildBookingSummary();
  updateStage();
  updateWantedLevel();
}

/* PS5-dashboard style: the booking backdrop swaps to the selected edition's art */
function updateStage() {
  $$('.stage__img').forEach((img) => img.classList.toggle('is-active', img.dataset.console === state.console));
}

/* GTA-style "wanted level": one star per completed step */
const touched = new Set();
function updateWantedLevel() {
  const detailsDone = getFieldChecks().every(([input, rule]) => !rule(input.value));
  const lit = { 1: touched.has('console'), 2: touched.has('duration'), 3: touched.has('controllers'), 4: detailsDone };
  $$('#wantedStars .star').forEach((star) => star.classList.toggle('is-lit', Boolean(lit[star.dataset.step])));
}

/* ---------------------------------------------------------
   Validation
   --------------------------------------------------------- */
function setError(input, msg) {
  const err = $(`[data-error-for="${input.id}"]`);
  if (msg) {
    input.setAttribute('aria-invalid', 'true');
    if (err) err.textContent = msg;
  } else {
    input.removeAttribute('aria-invalid');
    if (err) err.textContent = '';
  }
}

function getFieldChecks() {
  return [
    [fields.name(), (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name.')],
    [fields.phone(), (v) => (/^[6-9]\d{9}$/.test(v.replace(/\D/g, '')) ? '' : 'Enter a valid 10-digit Indian mobile number.')],
    [fields.location(), (v) => (v.trim().length >= 3 ? '' : 'Tell us where to deliver (area / city).')],
    [
      fields.date(),
      (v) => {
        if (!v) return 'Pick a handover date & time.';
        const d = new Date(v);
        if (Number.isNaN(d.getTime())) return 'Pick a valid date & time.';
        if (d.getTime() < Date.now() - 5 * 60 * 1000) return 'Handover time can’t be in the past.';
        return '';
      },
    ],
  ];
}

function validate() {
  const checks = getFieldChecks();
  let firstInvalid = null;
  checks.forEach(([input, rule]) => {
    const msg = rule(input.value);
    setError(input, msg);
    if (msg && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) {
    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => firstInvalid.focus({ preventScroll: true }), 350);
    showToast('Hold up', 'Fill in your delivery details to continue.', 'error');
    return false;
  }
  return true;
}

/* ---------------------------------------------------------
   Mission banner (toast)
   --------------------------------------------------------- */
let toastTimer;
function showToast(title, message, type = 'success', duration = 3200) {
  const el = $('#toast');
  $('#toastTitle').textContent = title;
  $('#toastMsg').textContent = message;
  el.classList.toggle('is-error', type === 'error');
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), duration);
}

/* ---------------------------------------------------------
   Clipboard (with legacy fallback for in-app browsers)
   --------------------------------------------------------- */
function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) { /* fall through */ }
  }
  return legacyCopy(text);
}

/* ---------------------------------------------------------
   Checkout actions
   --------------------------------------------------------- */
// Note: window.open(..., 'noopener') always returns null, so we null the opener manually
// to be able to detect blocked popups and fall back to in-place navigation.
function openExternal(url) {
  const win = window.open(url, '_blank');
  if (win) {
    try { win.opener = null; } catch (_) { /* cross-origin, ignore */ }
  } else {
    window.location.href = url; // popup blocked / in-app browser
  }
}

function bookViaWhatsApp() {
  if (!validate()) return;
  const text = buildBookingSummary();
  const url = `https://wa.me/${CONFIG.whatsapp.number}?text=${encodeURIComponent(text)}`;
  showToast('Mission Started', 'Opening WhatsApp with your booking…', 'success', 2400);
  openExternal(url);
}

async function bookViaInstagram() {
  if (!validate()) return;
  const btn = $('#btnInstagram');
  btn.disabled = true;

  const text = buildBookingSummary();
  // Try the synchronous copy first so it stays inside the user gesture
  // (most reliable inside Instagram's in-app browser), then the async API.
  let copied = legacyCopy(text);
  if (!copied) copied = await copyText(text);

  if (copied) {
    showToast('Mission Passed', 'Booking details copied! Paste in Instagram DM', 'success', 3600);
  } else {
    // Clipboard blocked: expose the text so the user can copy it manually.
    const preview = $('.preview');
    preview.open = true;
    preview.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Copy blocked', 'Long-press the message preview to copy it.', 'error', 4500);
    btn.disabled = false;
    return;
  }

  // Short pause so the toast is seen; stays within browsers' user-activation window.
  setTimeout(() => {
    openExternal(CONFIG.instagram.dmUrl);
    btn.disabled = false;
  }, CONFIG.igRedirectDelayMs);
}

/* ---------------------------------------------------------
   Navbar wordmark collapse + mobile bar
   --------------------------------------------------------- */
function initScrollEffects() {
  const nav = $('#navbar');
  const bar = $('#mobileBar');
  const book = $('#book');
  const quote = $('.quote');
  let ticking = false;

  const update = () => {
    // Show the mobile total bar while the user is inside the calculator but the quote box isn't visible.
    const bookRect = book.getBoundingClientRect();
    const quoteRect = quote.getBoundingClientRect();
    const vh = window.innerHeight;
    const inBooking = bookRect.top < vh * 0.6 && bookRect.bottom > vh * 0.4;
    const quoteVisible = quoteRect.top < vh && quoteRect.bottom > 0;
    const show = inBooking && !quoteVisible;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', String(!show));
    ticking = false;
  };

  const updateNav = () => nav.classList.toggle('is-scrolled', window.scrollY > CONFIG.scrollCollapseAt);

  window.addEventListener(
    'scroll',
    () => {
      updateNav(); // cheap class toggle — run immediately so the wordmark reacts without frame lag
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', update, { passive: true });
  updateNav();
  update();
}

/* ---------------------------------------------------------
   Events
   --------------------------------------------------------- */
function bindEvents() {
  const form = $('#bookingForm');

  form.addEventListener('change', (e) => {
    const { name, value } = e.target;
    if (name === 'console') {
      state.console = value;
      touched.add('console');
      renderDurations();
      renderEditionDetail();
    } else if (name === 'duration') {
      state.duration = value;
      touched.add('duration');
      renderControllers();
    } else if (name === 'controllers') {
      state.controllers = Number(value);
      touched.add('controllers');
    }
    updateQuote();
  });

  form.addEventListener('input', (e) => {
    if (e.target.id === 'fPhone') {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
    }
    if (e.target.hasAttribute('aria-invalid')) setError(e.target, '');
    updateQuote();
  });

  form.addEventListener('submit', (e) => e.preventDefault());

  $('#btnWhatsApp').addEventListener('click', bookViaWhatsApp);
  $('#btnInstagram').addEventListener('click', bookViaInstagram);

  $('#faqList').addEventListener('click', (e) => {
    const btn = e.target.closest('.faq__q');
    if (!btn) return;
    const item = btn.parentElement;
    const open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  // Smooth scroll for in-page CTAs (works even where CSS smooth-scroll is unsupported)
  $$('[data-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = $('#navbar').offsetHeight;
      const y = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}

function setMinHandover() {
  const input = fields.date();
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  input.min = now.toISOString().slice(0, 16);
}

/* ---------------------------------------------------------
   Hero comic-panel carousel (GTA loading-screen style)
   --------------------------------------------------------- */
function initHeroCarousel() {
  const panels = $$('#collage .panel');
  const pool = CONFIG.heroPool;
  if (!panels.length || pool.length <= panels.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const showing = panels.map((p) => $('.panel__layer.is-active', p).getAttribute('src'));
  let turn = 0;
  let visible = true;

  const swap = () => {
    if (!visible || document.hidden) return;
    const i = turn % panels.length;
    turn += 1;
    const candidates = pool.filter((src) => !showing.includes(src));
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    const panel = panels[i];
    const current = $('.panel__layer.is-active', panel);
    const incoming = $('.panel__layer:not(.is-active)', panel);
    const reveal = () => {
      incoming.classList.add('is-active');
      current.classList.remove('is-active');
      showing[i] = next;
    };
    incoming.onload = reveal;
    incoming.src = next;
    if (incoming.complete && incoming.naturalWidth) { incoming.onload = null; reveal(); }
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe($('#collage'));
  }
  setInterval(swap, CONFIG.heroSwapMs);
}

/* ---------------------------------------------------------
   Init
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderStatic();
  renderConsoles();
  renderEditionDetail();
  renderDurations();
  renderControllers();
  setMinHandover();
  bindEvents();
  updateQuote();
  initScrollEffects();
  initHeroCarousel();
});
