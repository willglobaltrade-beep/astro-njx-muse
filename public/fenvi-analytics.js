(() => {
  'use strict';
  const ID = 'G-K326ZN9W4Y';
  const KEY = 'fenvi-analytics-consent-v1';
  const LIFETIME = 180 * 24 * 60 * 60;
  const disabledKey = 'ga-disable-' + ID;
  const banner = document.getElementById('fenvi-consent-banner');
  if (!banner) return;
  const denied = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  const granted = { ...denied, analytics_storage: 'granted' };
  window[disabledKey] = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  const tag = (...args) => window.gtag(...args);
  tag('consent', 'default', denied);
  let allowed = false;
  let loaded = false;
  let focusBefore = null;
  let searchTimer;

  function readChoice() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || 'null');
      return v && typeof v.at === 'number' && Date.now() - v.at < LIFETIME * 1000 && Date.now() >= v.at && ['accept', 'reject'].includes(v.choice) ? v.choice : null;
    } catch { return null; }
  }
  function saveChoice(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })); } catch {}
  }
  function clearAnalyticsCookies() {
    // Clear only this GA4 property's analytics cookies; do not touch functional preferences.
    for (const name of ['_ga', '_ga_' + ID.slice(2)]) {
      const base = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
      document.cookie = base;
      document.cookie = base + '; Domain=fenvi.fun';
      document.cookie = base + '; Domain=' + location.hostname;
    }
  }
  function showBanner(interacted = false) {
    banner.hidden = false;
    if (interacted) {
      focusBefore = document.activeElement;
      banner.querySelector('button')?.focus();
    }
  }
  function hideBanner() {
    banner.hidden = true;
    if (focusBefore && focusBefore.isConnected) focusBefore.focus();
    focusBefore = null;
  }
  function skuForPage() {
    const m = location.pathname.match(/\/products\/(fenvi-[a-z]+-\d+)\/?$/i);
    return m ? m[1].toUpperCase() : '';
  }
  function itemFor(link) {
    const candidate = link?.closest('.product-card')?.querySelector('.product-model')?.textContent?.trim() || skuForPage();
    return /^FENVI-[A-Z]+-\d+$/.test(candidate) ? candidate : '';
  }
  function safeReferrer() {
    try {
      const ref = new URL(document.referrer);
      if (!['http:', 'https:'].includes(ref.protocol)) return '';
      return ref.origin === location.origin ? ref.origin + ref.pathname : ref.origin + '/';
    } catch { return ''; }
  }
  const canonicalPage = () => location.origin + location.pathname;
  function event(name, fields = {}) {
    if (!allowed || window[disabledKey] || !loaded) return;
    tag('event', name, { ...fields, page_location: canonicalPage(), page_referrer: safeReferrer(), send_to: ID });
  }
  function enable() {
    allowed = true;
    window[disabledKey] = false;
    if (loaded) return;
    loaded = true;
    tag('consent', 'update', granted);
    tag('js', new Date());
    // Avoid sending raw URL queries, including catalogue search text.
    tag('set', { page_location: canonicalPage(), page_referrer: safeReferrer(), page_title: document.title });
    tag('config', ID, {
      send_page_view: false,
      page_location: canonicalPage(), page_referrer: safeReferrer(),
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: LIFETIME, cookie_update: false
    });
    const loader = document.createElement('script');
    loader.async = true;
    loader.referrerPolicy = 'no-referrer';
    loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(loader);
    event('page_view');
    const sku = skuForPage();
    if (sku) event('view_item', { items: [{ item_id: sku }] });
  }
  function disable() {
    allowed = false;
    window[disabledKey] = true;
    clearTimeout(searchTimer);
    if (loaded) {
      tag('consent', 'update', denied);
      // Reload the first-party page so no Google library remains active after withdrawal.
      clearAnalyticsCookies();
      location.reload();
    } else clearAnalyticsCookies();
  }
  function choose(choice) {
    saveChoice(choice);
    hideBanner();
    if (choice === 'accept') enable();
    else disable();
  }

  document.addEventListener('click', e => {
    const el = e.target;
    if (!(el instanceof Element)) return;
    if (el.closest('[data-analytics-settings]')) { showBanner(true); return; }
    const button = el.closest('[data-analytics-choice]');
    if (button) { choose(button.dataset.analyticsChoice); return; }
    if (!allowed) return;
    const a = el.closest('a[href]');
    if (!a) return;
    const item = itemFor(a);
    const params = item ? { item_id: item } : {};
    const href = a.getAttribute('href') || '';
    let url;
    try { url = new URL(href, location.href); } catch { return; }
    if (url.protocol === 'https:' && ['wa.me', 'api.whatsapp.com'].includes(url.hostname)) {
      event('whatsapp_click', params);
      if (url.searchParams.has('text')) event('request_quote', { ...params, contact_channel: 'whatsapp' });
    } else if (url.protocol === 'mailto:') {
      event('email_click', params);
      if (a.closest('.detail-actions')) event('request_quote', { ...params, contact_channel: 'email' });
    }
  });
  // Count product searching, never transmit arbitrary search input or URL query strings.
  document.addEventListener('input', e => {
    if (!allowed || e.target?.id !== 'product-search') return;
    clearTimeout(searchTimer);
    if (e.target.value.trim()) searchTimer = setTimeout(() => event('product_search'), 700);
  });
  window.addEventListener('storage', e => {
    if (e.key !== KEY && e.key !== null) return;
    const value = readChoice();
    if (value === 'accept') { hideBanner(); enable(); }
    else { disable(); if (!value) showBanner(); else hideBanner(); }
  });
  const choice = readChoice();
  if (choice === 'accept') enable();
  else {
    clearAnalyticsCookies();
    if (choice === null) showBanner();
  }
})();
