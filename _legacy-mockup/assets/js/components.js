/* ============================================================
   AAA SPORTZ — SHARED UI COMPONENTS
   Injects header, mobile menu, footer, page-transition veil,
   cursor and mobile CTA bar into every page so the mockup
   stays 100% consistent across the prototype.
   ============================================================ */
(function () {
  var A = window.AAA || (window.AAA = {});

  /* ---------- LOGO MARK ---------- */
  A.LOGO = '<img class="brand__logo" src="assets/images/AAA_Logo 1.png" alt="AAA Sportz logo">';

  A.BRAND_HTML = '<span class="brand__txt">'
    + '<span class="brand__name">' + A.LOGO + '</span>'
    + '<span class="brand__sub">Sports Event Management</span></span>';

  /* ---------- NAVIGATION ---------- */
  var NAV = [
    ['index.html', 'Home', 'home'],
    ['about.html', 'About', 'about'],
    ['services.html', 'Services', 'services'],
    ['work.html', 'Our Work', 'work'],
    ['journey.html', 'Our Journey', 'journey'],
    ['contact.html', 'Contact', 'contact']
  ];

  var SOCIALS = [
    ['Facebook', '<path d="M13.5 21v-8h2.7l.4-3h-3.1V8.2c0-.9.3-1.5 1.6-1.5h1.6V4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4V10H7.6v3h2.7v8h3.2z"/>'],
    ['Instagram', '<path d="M12 7.3c1.5 0 1.7 0 2.3.03 1.1.05 1.7.23 2.1.38.5.2.9.45 1.3.85.4.4.65.8.85 1.3.15.4.33 1 .38 2.1.03.6.03.8.03 2.3s0 1.7-.03 2.3c-.05 1.1-.23 1.7-.38 2.1-.2.5-.45.9-.85 1.3-.4.4-.8.65-1.3.85-.4.15-1 .33-2.1.38-.6.03-.8.03-2.3.03s-1.7 0-2.3-.03c-1.1-.05-1.7-.23-2.1-.38-.5-.2-.9-.45-1.3-.85-.4-.4-.65-.8-.85-1.3-.15-.4-.33-1-.38-2.1C7.3 13.7 7.3 13.5 7.3 12s0-1.7.03-2.3c.05-1.1.23-1.7.38-2.1.2-.5.45-.9.85-1.3.4-.4.8-.65 1.3-.85.4-.15 1-.33 2.1-.38C10.3 7.3 10.5 7.3 12 7.3m0-1.3c-1.6 0-1.8 0-2.4.03-1.2.06-2.1.25-2.8.53-.8.3-1.4.72-2 1.32-.6.6-1 1.2-1.32 2-.28.7-.47 1.6-.53 2.8C4.9 10.2 4.9 10.4 4.9 12s0 1.8.03 2.4c.06 1.2.25 2.1.53 2.8.3.8.72 1.4 1.32 2 .6.6 1.2 1 2 1.32.7.28 1.6.47 2.8.53 1.6.03 1.8.03 2.4.03s1.8 0 2.4-.03c1.2-.06 2.1-.25 2.8-.53.8-.3 1.4-.72 2-1.32.6-.6 1-1.2 1.32-2 .28-.7.47-1.6.53-2.8.03-.6.03-.8.03-2.4s0-1.8-.03-2.4c-.06-1.2-.25-2.1-.53-2.8-.3-.8-.72-1.4-1.32-2-.6-.6-1.2-1-2-1.32-.7-.28-1.6-.47-2.8-.53C13.8 6 13.6 6 12 6zm0 3.4a2.6 2.6 0 100 5.2 2.6 2.6 0 000-5.2zm0 4.3a1.7 1.7 0 110-3.4 1.7 1.7 0 010 3.4zm3.3-4.4a.6.6 0 11-1.2 0 .6.6 0 011.2 0z"/>'],
    ['LinkedIn', '<path d="M6.9 20h3.1v-9.3H6.9V20zM8.5 9.2a1.8 1.8 0 110-3.6 1.8 1.8 0 010 3.6zM20 20h-3.1v-4.9c0-1.2-.4-2-1.5-2-.8 0-1.3.6-1.5 1.1-.1.2-.1.5-.1.8V20h-3.1s.04-8.4 0-9.3h3.1v1.3c.4-.6 1.2-1.5 2.9-1.5 2.1 0 3.6 1.4 3.6 4.3V20z"/>'],
    ['YouTube', '<path d="M20.6 8.8c-.2-.9-.9-1.6-1.8-1.8C17.2 6.6 12 6.6 12 6.6s-5.2 0-6.8.4c-.9.2-1.6.9-1.8 1.8C3 10.4 3 12 3 12s0 1.6.2 3.2c.2.9.9 1.6 1.8 1.8 1.6.4 6.8.4 6.8.4s5.2 0 6.8-.4c.9-.2 1.6-.9 1.8-1.8.2-1.6.2-3.2.2-3.2s0-1.6-.2-3.2zM10 14.6V9.4l4.3 2.6-4.3 2.6z"/>']
  ];

  /* ---------- HEADER ---------- */
  function header(active) {
    var links = NAV.map(function (n) {
      return '<a class="nav__link' + (n[2] === active ? ' is-active' : '') + '" href="' + n[0] + '">' + n[1] + '</a>';
    }).join('');

    var menu = NAV.map(function (n, i) {
      return '<li class="menu__item"><a class="menu__link" href="' + n[0] + '">'
        + '<i>0' + (i + 1) + '</i>' + n[1] + '</a></li>';
    }).join('');

    var socials = SOCIALS.map(function (s) {
      return '<a class="soc" href="#" aria-label="' + s[0] + '"><svg viewBox="0 0 24 24">' + s[1] + '</svg></a>';
    }).join('');

    return ''
      + '<header class="nav" id="nav"><div class="nav__inner">'
      + '  <a class="brand" href="index.html" aria-label="AAA Sportz home">' + A.BRAND_HTML + '</a>'
      + '  <nav class="nav__links" aria-label="Primary">' + links + '</nav>'
      + '  <div class="nav__right">'
      + '    <a class="btn btn--sm nav__side-cta" href="contact.html"><span>Start a Project</span></a>'
      + '    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>'
      + '  </div>'
      + '</div></header>'
      + '<div class="menu" id="menu">'
      + '  <ul class="menu__list">' + menu + '</ul>'
      + '  <div class="menu__foot">'
      + '    <a class="btn" href="contact.html"><span>Start a Project</span></a>'
      + '    <div class="menu__meta">'
      + '      <a href="tel:+919953250306">+91 9953 250 306</a>'
      + '      <a href="mailto:info@aaasportz.com">info@aaasportz.com</a>'
      + '      <span>Noida · New Delhi · Kolkata · Patna</span>'
      + '    </div>'
      + '    <div class="menu__socials">' + socials + '</div>'
      + '  </div>'
      + '</div>';
  }

  /* ---------- FOOTER ---------- */
  function footer() {
    var quick = NAV.slice(1).map(function (n) {
      return '<a href="' + n[0] + '">' + n[1] + '</a>';
    }).join('');

    var svc = AAA.SERVICES.slice(0, 6).map(function (s) {
      return '<a href="services.html#' + s.slug + '">' + s.t + '</a>';
    }).join('');

    var socials = SOCIALS.map(function (s) {
      return '<a class="soc" href="#" aria-label="' + s[0] + '"><svg viewBox="0 0 24 24">' + s[1] + '</svg></a>';
    }).join('');

    return ''
      + '<footer class="footer">'
      + '  <div class="container">'
      + '    <div class="footer__top">'
      + '      <div class="footer__brandcell">'
      + '        <a class="brand" href="index.html">' + A.BRAND_HTML + '</a>'
      + '        <p class="footer__intro">Since 2009, India\u2019s biggest sporting properties have trusted AAA Sportz to build, brand and run their events \u2014 from venue management, overlays and branding to games operations, fan engagement, hospitality and match-day entertainment.</p>'
      + '        <div class="footer__socials">' + socials + '</div>'
      + '      </div>'
      + '      <div><h4 class="footer__h">Navigate</h4><div class="footer__list">' + quick + '</div></div>'
      + '      <div><h4 class="footer__h">What We Do</h4><div class="footer__list">' + svc + '<a href="services.html">All Services</a></div></div>'
      + '      <div><h4 class="footer__h">Get In Touch</h4><div class="footer__list">'
      + '        <span>Corporate Office \u2014 Plot No 2, Ground Floor, Hoshiyarpur, Sector 51, Noida, U.P. \u2013 201304</span>'
      + '        <span>Registered Office \u2014 99 G, H-Block, Phase 6, Aayanagar, New Delhi \u2013 110047</span>'
      + '        <a href="tel:+919953250306">+91 9953 250 306</a>'
      + '        <a href="mailto:info@aaasportz.com">info@aaasportz.com</a>'
      + '        <span>Mon\u2013Fri: 9am to 5pm</span>'
      + '      </div></div>'
      + '    </div>'
      + '  </div>'
      + '  <div class="footer__wm" aria-hidden="true">AAA Sportz</div>'
      + '  <div class="container">'
      + '    <div class="footer__bottom">'
      + '      <span>\u00a9 2026 AAA Sportz \u00b7 AAA Creative Solutions Pvt. Ltd. \u00b7 ISO 9001:2015 &amp; ISO 14001:2015 Certified</span>'
      + '      <span>Design mockup \u00b7 High-fidelity visual prototype</span>'
      + '      <a href="#">Privacy Policy</a>'
      + '    </div>'
      + '  </div>'
      + '</footer>';
  }

  /* ---------- BUILD ---------- */
  A.mountChrome = function () {
    var active = document.body.getAttribute('data-page') || 'home';
    var host = document.createElement('div');
    host.innerHTML = header(active);
    document.body.insertAdjacentHTML('afterbegin', host.innerHTML);

    var mob = '<div class="mobcta">'
      + '<a class="btn btn--ghost" href="work.html"><span>View Work</span></a>'
      + '<a class="btn" href="contact.html"><span>Start a Project</span></a></div>';
    var veil = '<div class="veil" id="veil"><span class="veil__lbl">AAA Sportz</span></div>';
    var cur = '<div class="cursor" id="cursor"></div>';
    var bar = '<div class="progress" id="progress"></div>';
    var ft = footer() + mob + veil + cur + bar;
    var fhost = document.createElement('div');
    fhost.innerHTML = ft;
    while (fhost.firstChild) document.body.appendChild(fhost.firstChild);
  };
})();
