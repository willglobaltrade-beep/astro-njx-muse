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
  const startedForms = new WeakSet();
  const safeTypes = new Set(['quick', 'custom']);
  const safeChannels = new Set(['whatsapp', 'email']);
  const supportedLanguages = new Set(['en','de','fr','it','es','pt','nl','pl','ar','zh-cn']);
  const pageLanguage = () => {
    const value = document.documentElement.lang.toLowerCase();
    return supportedLanguages.has(value) ? value : 'en';
  };
  const quoteForm = () => document.querySelector('form[data-inquiry]:not([hidden])');
  const quoteItem = () => {
    const value = new URLSearchParams(location.search).get('model') || '';
    return /^FENVI-[A-Z]+-\d{4,6}$/.test(value) ? { item_id: value } : {};
  };
  function contactPlacement(link) {
    if (link.closest('.floating-contact')) return 'floating';
    if (link.closest('.site-header')) return 'header';
    if (link.closest('.site-footer')) return 'footer';
    if (link.closest('.detail-actions')) return 'product_detail';
    if (link.closest('.article-page')) return 'article';
    if (link.closest('.quote-page')) return 'quote_page';
    return 'other';
  }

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
  // A closed vocabulary prevents arbitrary UTM values (including contact details)
  // from being transmitted. Only complete, approved campaigns are attributed.
  const campaignPairs = new Set([
    'fenvi_sales|email', 'facebook|social', 'whatsapp|messaging',
    'instagram|social', 'linkedin|social', 'youtube|social', 'tiktok|social'
  ]);
  function campaignForPage() {
    const query = new URLSearchParams(location.search);
    const one = key => {
      const values = query.getAll(key);
      return values.length === 1 && values[0] === values[0].trim() ? values[0] : '';
    };
    const source = one('utm_source'), medium = one('utm_medium'), name = one('utm_campaign');
    if (!campaignPairs.has(source + '|' + medium) ||
        !/^(de|mx|global|us|uk|au|eu|fr|it|es|pt|nl|pl|ca|sa|ae|kr)_(outreach|stock|brand|catalog|guide)_20[0-9]{2}(0[1-9]|1[0-2])$/.test(name)) return null;
    const content = one('utm_content');
    const fields = { campaign_source: source, campaign_medium: medium, campaign_name: name };
    const params = new URLSearchParams({ utm_source: source, utm_medium: medium, utm_campaign: name });
    if (/^(batch_[0-9]{3,4}|profile|post|message|signature|story|bio|guide|catalog)$/.test(content)) {
      fields.campaign_content = content;
      params.set('utm_content', content);
    }
    return { fields, query: '?' + params.toString() };
  }
  // Use GA4's native source/medium/campaign dimensions without retaining a
  // first-party marketing cookie or adding UTM values to internal links.
  // The HTML canonical and sitemap URLs remain entirely unchanged.
  const campaign = campaignForPage();
  const analyticsPage = () => canonicalPage() + (campaign?.query || '');
  function event(name, fields = {}) {
    if (!allowed || window[disabledKey] || !loaded) return false;
    tag('event', name, { ...fields, site_language: pageLanguage(), page_location: analyticsPage(), page_referrer: safeReferrer(), send_to: ID });
    return true;
  }
  function enable() {
    allowed = true;
    window[disabledKey] = false;
    if (loaded) return;
    loaded = true;
    tag('consent', 'update', granted);
    tag('js', new Date());
    // Set documented campaign fields before the GA configuration and page view.
    // Never send raw queries, including catalog searches or unknown UTM values.
    if (campaign) for (const [key, value] of Object.entries(campaign.fields)) tag('set', key, value);
    tag('set', { page_location: analyticsPage(), page_referrer: safeReferrer(), page_title: document.title });
    tag('config', ID, {
      send_page_view: false,
      page_location: analyticsPage(), page_referrer: safeReferrer(),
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
    const form = quoteForm();
    if (form && safeTypes.has(form.dataset.inquiry)) {
      event('quote_form_view', { inquiry_type: form.dataset.inquiry, ...quoteItem() });
    }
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
      event('whatsapp_click', { ...params, contact_channel: 'whatsapp', contact_placement: contactPlacement(a) });
    } else if (url.protocol === 'mailto:') {
      event('email_click', { ...params, contact_channel: 'email', contact_placement: contactPlacement(a) });
    }
  });
  // Only a meaningful interaction with the visible inquiry form starts the funnel.
  // Never read form field values here or pass the message, address or external URL to analytics.
  function formStart(e) {
    if (!allowed || !(e.target instanceof Element)) return;
    const form = e.target.closest('form[data-inquiry]');
    if (!form || form.hidden || !safeTypes.has(form.dataset.inquiry) || startedForms.has(form)) return;
    if (event('quote_form_start', { inquiry_type: form.dataset.inquiry, ...quoteItem() })) startedForms.add(form);
  }
  document.addEventListener('input', formStart);
  document.addEventListener('change', formStart);

  // A valid form launches a draft in the selected app; it is not proof that a message was sent.
  // The only data supplied by the form is its fixed mode and channel. A bounded fallback
  // guarantees normal navigation if Analytics is slow, blocked, or not consented to.
  window.fenviTrackQuoteHandoff = (type, channel, proceed) => {
    if (!allowed || window[disabledKey] || !loaded || !safeTypes.has(type) || !safeChannels.has(channel) || typeof proceed !== 'function') return false;
    const form = quoteForm();
    if (!form || form.dataset.inquiry !== type) return false;
    let completed = false;
    let timer;
    const finish = () => {
      if (completed) return;
      completed = true;
      clearTimeout(timer);
      proceed();
    };
    timer = setTimeout(finish, 650);
    try {
      event('quote_handoff', {
        inquiry_type: type, contact_channel: channel, contact_placement: 'quote_form',
        ...quoteItem(), event_callback: finish, event_timeout: 600
      });
    } catch { finish(); }
    return true;
  };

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
