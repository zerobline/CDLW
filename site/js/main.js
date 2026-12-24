/* Club der lebenden Worte – Menü, Cookie-Hinweis, Karte, Formular, Galerie */
(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Tablet: ganze Desktop-Ansicht verkleinert zeigen ---------- */
  const viewport = $('meta[name=viewport]');
  const width = document.documentElement.clientWidth;
  if (width >= 768 && width < 1024) viewport.content = 'width=device-width, initial-scale=0.75';

  /* ---------- Sprungziele nicht unter der Kopfzeile verstecken ---------- */
  const header = $('.site-header');
  const toggle = $('.nav-toggle');
  document.documentElement.style.scrollPaddingTop = header.offsetHeight + 'px';
  $$('.nav-list a').forEach(a => a.addEventListener('click', () => { toggle.checked = false; }));
  toggle.addEventListener('keydown', e => { if (e.key === 'Enter') toggle.click(); });

  /* ---------- Einwilligung ---------- */
  const COOKIE = 'cdlw_consent';
  const GA_ID = 'G-6E3Q3Y4R44';
  const GTM_ID = 'GTM-P5W5ZWGR';
  const HOTJAR_ID = 5326620;

  const SERVICES = {
    analytics: {
      title: 'Website-Analyse (Google, Hotjar)',
      text: `<p>Mit Google Analytics, Google Tag Manager und Hotjar messen wir, wie unsere Website genutzt wird, um sie zu verbessern. Dabei werden Cookies gesetzt und Nutzungsdaten wie besuchte Seiten, Gerätetyp und IP-Adresse verarbeitet.</p>
        <p>Rechtsgrundlage: Ihre Einwilligung, Art. 6 Abs. 1 lit. a DSGVO.</p>
        <p><a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener">Datenschutzerklärung von Google</a><br>
        <a href="https://www.hotjar.com/legal/policies/privacy/" target="_blank" rel="noopener">Datenschutzerklärung von Hotjar</a></p>`,
      start: loadAnalytics,
    },
    maps: {
      title: 'Google Maps',
      text: `<p>Online-Kartendienst der Google Ireland Limited. Beim Anzeigen der Karte werden Ihre IP-Adresse und Standortinformationen an Google übertragen und Cookies gesetzt.</p>
        <p>Rechtsgrundlage: Ihre Einwilligung, Art. 6 Abs. 1 lit. a DSGVO.</p>
        <p><a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener">Datenschutzerklärung von Google</a></p>`,
      start: showMaps,
      stop: hideMaps,
    },
  };

  const readConsent = () => {
    const c = document.cookie.split('; ').find(x => x.startsWith(COOKIE + '='));
    return c === undefined ? null : c.slice(COOKIE.length + 1).split('.').filter(Boolean);
  };

  function saveConsent(names) {
    const before = readConsent() || [];
    document.cookie = `${COOKIE}=${names.join('.')}; max-age=${30 * 86400}; path=/; SameSite=Lax`;
    // Bereits laufende Analyse lässt sich nur durch Neuladen beenden.
    if (before.includes('analytics') && !names.includes('analytics')) { location.reload(); return; }
    applyConsent();
  }

  function applyConsent() {
    const consent = readConsent();
    banner.hidden = consent !== null;
    banner.style.display = consent === null ? '' : 'none';
    button.hidden = consent === null;
    document.body.style.paddingBottom = consent === null ? banner.offsetHeight + 'px' : '';
    for (const [name, s] of Object.entries(SERVICES)) {
      if (consent && consent.includes(name)) s.start();
      else if (s.stop) s.stop();
    }
  }

  let analyticsLoaded = false;
  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    const add = src => document.head.append(Object.assign(document.createElement('script'), { async: true, src }));
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', GA_ID);
    add('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
    // Tag Manager und Hotjar laufen nur auf diesen Seiten (wie bisher).
    if (document.body.dataset.tracking === 'full') {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      add('https://www.googletagmanager.com/gtm.js?id=' + GTM_ID);
      window.hj = window.hj || function () { (window.hj.q = window.hj.q || []).push(arguments); };
      window._hjSettings = { hjid: HOTJAR_ID, hjsv: 6 };
      add(`https://static.hotjar.com/c/hotjar-${HOTJAR_ID}.js?sv=6`);
    }
  }

  function showMaps() {
    $$('.map').forEach(map => {
      if ($('iframe', map)) return;
      const frame = document.createElement('iframe');
      frame.title = 'Karte: ' + map.dataset.address;
      frame.src = `https://www.google.com/maps?q=${encodeURIComponent(map.dataset.address)}&hl=de&z=15&output=embed`;
      map.append(frame);
      $('.map-notice', map).style.display = 'none';
    });
  }
  function hideMaps() {
    $$('.map').forEach(map => {
      const frame = $('iframe', map);
      if (frame) frame.remove();
      $('.map-notice', map).style.display = '';
    });
  }

  const COOKIE_ICON = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A9,9 0 0,0 21,12C21,11.5 20.96,11 20.87,10.5C20.6,10 20,10 20,10H18V9C18,8 17,8 17,8H15V7C15,6 14,6 14,6H13V4C13,3 12,3 12,3M9.5,6A1.5,1.5 0 0,1 11,7.5A1.5,1.5 0 0,1 9.5,9A1.5,1.5 0 0,1 8,7.5A1.5,1.5 0 0,1 9.5,6M6.5,10A1.5,1.5 0 0,1 8,11.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 5,11.5A1.5,1.5 0 0,1 6.5,10M11.5,11A1.5,1.5 0 0,1 13,12.5A1.5,1.5 0 0,1 11.5,14A1.5,1.5 0 0,1 10,12.5A1.5,1.5 0 0,1 11.5,11M16.5,13A1.5,1.5 0 0,1 18,14.5A1.5,1.5 0 0,1 16.5,16A1.5,1.5 0 0,1 15,14.5A1.5,1.5 0 0,1 16.5,13M11,16A1.5,1.5 0 0,1 12.5,17.5A1.5,1.5 0 0,1 11,19A1.5,1.5 0 0,1 9.5,17.5A1.5,1.5 0 0,1 11,16Z"/></svg>';

  document.body.insertAdjacentHTML('beforeend', `
    <div class="consent-banner" role="region" aria-label="Cookie-Hinweis"><div>
      <div class="message">${COOKIE_ICON}<p>Diese Website verwendet Website-Tracking-Technologien von Drittanbietern, um Dienstleistungen anzubieten, diese kontinuierlich zu verbessern und Werbung entsprechend der Benutzerinteressen anzuzeigen. Klicken Sie auf "Akzeptieren" wenn Sie damit einverstanden sind. Sie können Ihre Einwilligung jederzeit widerrufen oder ändern.<br><button type="button" class="link more">Mehr</button></p></div>
      <div class="choices"><button type="button" class="button grey accept">Akzeptieren</button><button type="button" class="button grey reject">Ablehnen</button></div>
    </div></div>
    <button type="button" class="consent-button" aria-label="Datenschutzeinstellungen" hidden>${COOKIE_ICON}<span>Datenschutzeinstellungen</span></button>
    <dialog class="consent-settings" aria-label="Datenschutzeinstellungen">
      <div class="body">
        <div class="side">${Object.entries(SERVICES).map(([n, s]) => `<p><a href="#dienst-${n}">${s.title}</a></p>`).join('')}</div>
        <div class="main">
          <button type="button" class="close" aria-label="Schliessen"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>
          <p>Datenschutzeinstellungen</p>
          <p>Mit diesen Einstellungen aktivieren oder deaktivieren Sie die Datenerfassung von Funktionalitäten die auf dieser Website eingesetzt werden.</p>
          <div class="all switch"><label><input type="checkbox" class="toggle-all"><i></i>Alle Dienste auswählen</label></div>
          <div class="services">${Object.entries(SERVICES).map(([n, s]) => `
            <div id="dienst-${n}"><div class="switch"><label><input type="checkbox" name="${n}"><i></i>${s.title}</label><button type="button" class="link details" aria-expanded="false">Mehr</button></div><div class="text" hidden>${s.text}</div></div>`).join('')}</div>
        </div>
      </div>
      <button type="button" class="save">Einstellungen speichern</button>
    </dialog>`);

  const banner = $('.consent-banner');
  const button = $('.consent-button');
  const dialog = $('.consent-settings');
  const boxes = $$('.services input', dialog);
  const all = $('.toggle-all', dialog);
  const syncAll = () => { all.checked = boxes.every(b => b.checked); };

  const openSettings = () => {
    const consent = readConsent() || [];
    boxes.forEach(b => { b.checked = consent.includes(b.name); });
    syncAll();
    dialog.showModal();
  };
  $('.accept', banner).onclick = () => saveConsent(Object.keys(SERVICES));
  $('.reject', banner).onclick = () => saveConsent([]);
  $('.more', banner).onclick = openSettings;
  button.onclick = openSettings;
  $('.close', dialog).onclick = () => dialog.close();
  all.onchange = () => boxes.forEach(b => { b.checked = all.checked; });
  boxes.forEach(b => { b.onchange = syncAll; });
  $('.save', dialog).onclick = () => { dialog.close(); saveConsent(boxes.filter(b => b.checked).map(b => b.name)); };
  $$('.details', dialog).forEach(b => {
    b.onclick = () => {
      const text = b.parentElement.nextElementSibling;
      text.hidden = !text.hidden;
      b.textContent = text.hidden ? 'Mehr' : 'Weniger';
      b.setAttribute('aria-expanded', String(!text.hidden));
    };
  });
  $$('.map-notice button').forEach(b => {
    b.onclick = () => saveConsent([...new Set([...(readConsent() || []), 'maps'])]);
  });
  applyConsent();

  /* ---------- Kontaktformular (Netlify Forms) ---------- */
  // Nicht über data-netlify suchen: Netlify entfernt dieses Attribut beim Veröffentlichen.
  $$('form[name^="kontakt"]').forEach(form => {
    const ok = $('.form-message.ok', form.parentElement);
    const fail = $('.form-message.fail', form.parentElement);
    const submit = $('button', form);
    const fieldValid = input => {
      const error = $('.error', input.closest('.field'));
      const empty = input.type === 'checkbox' ? !input.checked : !input.value.trim();
      const valid = !(input.required && empty) && input.checkValidity();
      if (error && !valid) error.textContent = empty ? error.dataset.required : error.dataset.email;
      input.closest('.field').classList.toggle('invalid', !valid);
      return valid;
    };
    const inputs = $$('.field input, .field textarea', form);
    form.noValidate = true;
    inputs.forEach(i => i.addEventListener('input', () => {
      i.closest('.field').classList.remove('invalid');
      ok.hidden = fail.hidden = true;
    }));
    form.addEventListener('submit', async e => {
      e.preventDefault();
      ok.hidden = fail.hidden = true;
      if (!inputs.map(fieldValid).every(Boolean)) { $('.invalid input, .invalid textarea', form).focus(); return; }
      submit.disabled = true;
      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString(),
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        ok.hidden = false;
      } catch {
        fail.hidden = false;
      }
      submit.disabled = false;
    });
  });

  /* ---------- Bildergalerie ---------- */
  const pictures = $$('.gallery a');
  if (pictures.length) {
    const box = document.createElement('dialog');
    box.className = 'lightbox';
    box.innerHTML = '<img alt="">';
    box.onclick = () => box.close();
    document.body.append(box);
    let current = 0;
    const show = i => { current = (i + pictures.length) % pictures.length; box.firstChild.src = pictures[current].href; };
    pictures.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); show(i); box.showModal(); }));
    box.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') show(current + 1);
      if (e.key === 'ArrowLeft') show(current - 1);
    });
  }
})();
