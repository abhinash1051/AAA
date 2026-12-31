/* ============================================================
   AAA SPORTZ — INTERACTION LAYER
   Images, navigation, galleries, filters, timeline, forms,
   page transitions and dynamic page builders.
   ============================================================ */
(function () {
  var A = window.AAA || (window.AAA = {});
  var IMG = 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image';
  var STYLE = ', cinematic sports photography, dramatic stadium lighting, deep black background, high contrast, editorial magazine quality, ultra detailed, 35mm';

  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function imgUrl(prompt, size) {
    return IMG + '?prompt=' + encodeURIComponent(prompt + STYLE) + '&image_size=' + (size || 'landscape_4_3');
  }

  function media(prompt, size, cls) {
    return '<img class="' + (cls || 'cover') + '" loading="lazy" decoding="async" alt="" data-ph="'
      + String(prompt).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      + '" data-size="' + (size || 'landscape_4_3') + '">';
  }

  /* ============================================================
     01 · IMAGE HYDRATION
     Every <img data-ph="…" data-size="…"> is resolved to the
     image endpoint. Keeps markup readable and guarantees a
     consistent photographic treatment site-wide.
     If the endpoint returns its "generating" placeholder frame
     (a fixed 1832² fallback), the frame is swapped for a designed
     dark media plate so the mockup never reads as broken.
     ============================================================ */
  function plate(el) {
    if (el.dataset.plated) return;
    el.dataset.plated = '1';
    el.classList.add('is-plated');
    var host = el.parentElement;
    if (!host) return;
    host.classList.add('has-plate');
    host.setAttribute('data-plate', String(el.dataset.ph || '').split(',')[0].slice(0, 30));
  }

  function watchImage(el) {
    el.addEventListener('error', function () { plate(el); });
    el.addEventListener('load', function () {
      if (el.naturalWidth === 1832 && el.naturalHeight === 1832) plate(el);
    });
  }

  function hydrateImages(root) {
    qa('img[data-ph]', root).forEach(function (el) {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      watchImage(el);
      el.src = imgUrl(el.dataset.ph, el.dataset.size || 'landscape_4_3');
    });
  }

  /* ============================================================
     02 · NAVIGATION SHELL
     ============================================================ */
  function initNav() {
    var nav = q('#nav');
    var bar = q('#progress');
    var last = window.pageYOffset;
    function onScroll() {
      var y = window.pageYOffset;
      if (nav) {
        nav.classList.toggle('is-stuck', y > 40);
        if (y > 520 && y > last + 6) nav.classList.add('is-hidden');
        else if (y < last - 6) nav.classList.remove('is-hidden');
      }
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';

      // parallax rows
      qa('.frow[data-speed]').forEach(function (row) {
        var r = row.parentElement.getBoundingClientRect();
        var prog = (window.innerHeight / 2 - (r.top + r.height / 2)) / window.innerHeight;
        row.style.transform = 'translate3d(0,' + (prog * parseFloat(row.dataset.speed)).toFixed(2) + 'px,0)';
      });
      last = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMenu() {
    var burger = q('#burger'), menu = q('#menu');
    if (!burger || !menu) return;
    function set(open) {
      burger.classList.toggle('is-open', open);
      menu.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () { set(!menu.classList.contains('is-open')); });
    qa('a', menu).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }

  /* ============================================================
     03 · REVEAL / COUNTERS / ACCORDION
     ============================================================ */
  function initReveal() {
    var els = qa('[data-reveal]');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  function initCounters() {
    var els = qa('[data-count]');
    if (!els.length) return;
    function run(el) {
      var target = parseFloat(el.dataset.count), dec = (el.dataset.dec | 0), dur = 1500, t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / dur, 1);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.4 });
    els.forEach(function (e) { io.observe(e); });
  }

  function initAccordion() {
    qa('.acc__item').forEach(function (item) {
      var btn = q('.acc__btn', item), panel = q('.acc__panel', item);
      if (!btn || !panel) return;
      btn.addEventListener('click', function () {
        var open = item.classList.contains('is-open');
        qa('.acc__item', item.parentElement).forEach(function (o) {
          o.classList.remove('is-open');
          var p = q('.acc__panel', o); if (p) p.style.maxHeight = '0px';
        });
        if (!open) { item.classList.add('is-open'); panel.style.maxHeight = panel.scrollHeight + 60 + 'px'; }
      });
    });
    var first = q('.acc__item.is-open');
    if (first) { var p = q('.acc__panel', first); if (p) p.style.maxHeight = p.scrollHeight + 60 + 'px'; }
  }

  /* ============================================================
     04 · MARQUEES (tickers / logo strip / floating gallery)
     ============================================================ */
  function initTickers() {
    qa('.ticker__track, .logos__track').forEach(function (t) {
      if (t.dataset.cloned || !t.innerHTML.trim()) return;
      t.dataset.cloned = '1';
      var min = Math.max(window.innerWidth * 2, 2400), guard = 0;
      while (t.scrollWidth < min && guard < 5) { t.innerHTML += t.innerHTML; guard++; }
    });
  }

  /* Floating multi-row media gallery — the signature feature */
  function initFloatGallery() {
    var host = q('#floatGallery');
    if (!host) return;
    var rows = A.GALLERY;

    var html = rows.map(function (r) {
      var cards = r.items.map(function (it) {
        var mods = ' fcard--' + it[0] + (it[3] ? ' fcard--' + it[3] : '') + (it[4] ? ' fcard--' + it[4] : '');
        var inner = it[5]
          ? '<video autoplay muted loop playsinline preload="metadata"><source src="' + it[5] + '" type="video/mp4"></video>'
          : media(it[1], it[2]);
        return '<figure class="fcard' + mods + '">' + inner
          + '<figcaption class="fcard__tag">' + esc(it[3] || '') + '</figcaption></figure>';
      }).join('');
      return '<div class="frow" data-dir="' + r.dir + '" data-speed="' + r.speed + '" style="--row-h:' + r.h + 'px;--dur:' + r.dur + 's">'
        + '<div class="frow__track"><div class="frow__set">' + cards + '</div></div></div>';
    }).join('');

    host.innerHTML = '<div class="fgal__rows">' + html + '</div>';
    qa('.frow', host).forEach(fillRow);
    hydrateImages(host);
  }

  /* Duplicate a row's card set until the track always covers the viewport,
     then shift by exactly one set width for a perfectly seamless loop. */
  function fillRow(row) {
    var track = q('.frow__track', row);
    if (!track) return;
    var set = q('.frow__set', track);
    if (!set) return;
    var vw = Math.max(window.innerWidth, 1024);
    var setW = set.offsetWidth || 2200;
    var n = Math.max(2, Math.ceil(vw / setW) + 1);
    while (track.children.length < n && track.children.length < 7) track.appendChild(set.cloneNode(true));
    row.style.setProperty('--shift', setW + 'px');
    row.style.setProperty('--dur', Math.max(34, Math.round(setW / 60)) + 's');
  }

  /* ============================================================
     05 · SECTION BUILDERS FROM DATA
     ============================================================ */
  function buildTicker(el, items) {
    if (!el) return;
    el.innerHTML = items.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    el.innerHTML += el.innerHTML;
  }

  function buildClients() {
    var track = q('#clientTrack');
    if (!track) return;
    track.innerHTML = '<div class="logos__set">' + A.CLIENTS.map(function (c) {
      return '<div class="logo-pill">' + esc(c) + '</div>';
    }).join('') + '</div>';
    var set = q('.logos__set', track);
    track.appendChild(set.cloneNode(true));
    track.appendChild(set.cloneNode(true));
  }

  function buildServiceGrid() {
    var host = q('#svcGrid');
    if (!host) return;
    host.innerHTML = A.SERVICES.map(function (s, i) {
      return '<a class="svc-card" href="services.html#' + s.slug + '" data-reveal style="--d:' + (i % 3) * 90 + 'ms">'
        + '<span class="svc-card__img">' + media(s.ph, 'landscape_4_3') + '</span>'
        + '<span class="svc-card__c">'
        + '  <span><span class="svc-card__i">' + s.i + '</span>'
        + '  <h3 class="svc-card__t" style="margin-top:14px">' + s.t + '</h3>'
        + '  <p class="svc-card__d">' + s.d + '</p></span>'
        + '  <span class="svc-card__go">Explore Service <span class="arw">\u2192</span></span>'
        + '</span></a>';
    }).join('');
    hydrateImages(host);
  }

  function buildServiceRows() {
    var host = q('#svcRows');
    if (!host) return;
    host.innerHTML = A.SERVICES.map(function (s) {
      return '<a class="svc-row" href="#' + s.slug + '" data-reveal>'
        + '<span class="svc-row__i">' + s.i + '</span>'
        + '<span><h3 class="svc-row__t">' + s.t + '</h3>'
        + '<span class="tag-cloud" style="margin-top:14px">' + s.tags.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('') + '</span></span>'
        + '<p class="svc-row__d">' + s.d + '</p>'
        + '<span class="svc-row__m">' + media(s.ph, 'landscape_4_3') + '</span>'
        + '</a>';
    }).join('');
    hydrateImages(host);
  }

  function buildServiceBlocks() {
    var host = q('#svcBlocks');
    if (!host) return;
    host.innerHTML = A.SERVICES.map(function (s, i) {
      return '<div class="svc-block" id="' + s.slug + '">'
        + '<div class="svc-block__media media media--r4x3 media--hover" data-reveal="scale">'
        + media(s.ph, 'landscape_4_3') + '<span class="media__cap">' + s.i + ' \u00b7 ' + s.t + '</span></div>'
        + '<div data-reveal>'
        + '<span class="svc-block__no">' + s.i + '</span>'
        + '<h2 class="display d3" style="margin-bottom:18px">' + s.t + '</h2>'
        + '<p class="lead" style="margin:0">' + s.d + '</p>'
        + '<ul class="tick-list">' + s.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>'
        + '<div class="btn-row" style="margin-top:32px"><a class="link-explore" href="contact.html">Enquire about this service <span class="arw">\u2192</span></a></div>'
        + '</div></div>';
    }).join('');
    hydrateImages(host);
  }

  function buildWorkGrid() {
    var host = q('#workGrid');
    if (!host) return;
    host.innerHTML = A.PROJECTS.map(function (p, i) {
      return '<a class="pcard ' + p.span + '" href="project.html?p=' + p.slug + '" data-cat="' + p.cat + '" data-reveal style="--d:' + (i % 3) * 80 + 'ms">'
        + '<div class="pcard__media">' + media(p.ph, p.size)
        + '<span class="pcard__veil"></span></div>'
        + '<span class="pcard__arrow">\u2192</span>'
        + '<div class="pcard__body"><span class="pcard__cat">' + p.cat.replace('-', ' ') + ' \u00b7 ' + p.year + '</span>'
        + '<h3 class="pcard__t">' + p.title + '</h3>'
        + '<p class="body-sm" style="max-width:46ch;margin:0">' + p.short + '</p>'
        + '<span class="pcard__meta"><span class="chip">' + p.client + '</span></span></div></a>';
    }).join('');
    hydrateImages(host);
  }

  function buildFeaturedWork() {
    var host = q('#featuredWork');
    if (!host) return;
    var picks = A.PROJECTS.slice(0, 5);
    host.innerHTML = picks.map(function (p, i) {
      return '<a class="hitem pcard" href="project.html?p=' + p.slug + '" data-reveal style="grid-column:auto;--d:' + i * 70 + 'ms">'
        + '<div class="pcard__media" style="aspect-ratio:3/4">' + media(p.ph, 'portrait_4_3')
        + '<span class="pcard__veil"></span></div>'
        + '<span class="pcard__arrow">\u2192</span>'
        + '<div class="pcard__body"><span class="pcard__cat">' + p.year + '</span>'
        + '<h3 class="pcard__t" style="font-size:clamp(1.1rem,1.8vw,1.6rem)">' + p.title + '</h3>'
        + '<span class="pcard__y">' + p.client + '</span></div></a>';
    }).join('');
    hydrateImages(host);
  }

  function buildWorkRail() {
    var host = q('#workRail');
    if (!host) return;
    host.innerHTML = A.PROJECTS.map(function (p) {
      return '<a class="hitem pcard" href="project.html?p=' + p.slug + '" data-reveal style="grid-column:auto">'
        + '<div class="pcard__media" style="aspect-ratio:16/10">' + media(p.ph, 'landscape_4_3')
        + '<span class="pcard__veil"></span>'
        + '<span class="media__badge"><i class="dot-live"></i> Hover preview</span></div>'
        + '<span class="pcard__arrow">\u2192</span>'
        + '<div class="pcard__body"><span class="pcard__cat">' + p.cat.replace('-', ' ') + ' \u00b7 ' + p.year + '</span>'
        + '<h3 class="pcard__t" style="font-size:clamp(1.1rem,1.9vw,1.6rem)">' + p.title + '</h3>'
        + '<span class="pcard__y">' + p.client + '</span></div></a>';
    }).join('');
    hydrateImages(host);
  }

  function buildTimeline() {
    var host = q('#tlRail');
    if (host) {
      host.innerHTML = A.JOURNEY.map(function (j, i) {
        return '<article class="tl-item' + (i === A.JOURNEY.length - 1 ? ' is-active' : '') + '" data-reveal style="--d:' + (i % 4) * 70 + 'ms">'
          + '<span class="tl-item__y">' + j.y + '</span>'
          + '<p class="body-sm" style="margin:10px 0 0;color:var(--grey)">' + j.t + '</p>'
          + '<ul>' + j.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul></article>';
      }).join('');
    }
    var v = q('#vtlList');
    if (v) {
      v.innerHTML = A.JOURNEY.map(function (j) {
        return '<div class="vtl__row" data-reveal>'
          + '<span class="vtl__y">' + j.y + '</span>'
          + '<div class="vtl__card"><h3 class="display d4" style="margin:0 0 6px">' + j.t + '</h3>'
          + '<span class="mono" style="color:var(--faint)">' + j.items.length + ' milestone' + (j.items.length > 1 ? 's' : '') + '</span>'
          + '<ul>' + j.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul></div></div>';
      }).join('');
    }
  }

  /* ============================================================
     06 · PROJECT DETAIL PAGE
     ============================================================ */
  function buildProject() {
    var root = q('#projectRoot');
    if (!root) return;
    var slug = new URLSearchParams(location.search).get('p');
    var p = A.PROJECTS.filter(function (x) { return x.slug === slug; })[0] || A.PROJECTS[0];
    var next = A.PROJECTS.filter(function (x) { return x.slug === p.next; })[0] || A.PROJECTS[1];
    document.title = p.title + ' \u2014 AAA Sportz';

    root.innerHTML = ''
      + '<section class="phero">'
      + '  <div class="phero__media">' + media(p.ph, 'landscape_16_9') + '</div>'
      + '  <div class="phero__scrim"></div>'
      + '  <div class="phero__inner container">'
      + '    <div class="crumbs"><a href="work.html">Our Work</a><span>/</span><span>' + p.cat.replace('-', ' ') + '</span></div>'
      + '    <span class="eyebrow">Case Study \u00b7 ' + p.year + '</span>'
      + '    <h1 class="display d1 phero__title">' + p.title + '</h1>'
      + '    <p class="lead" style="margin:0">' + p.short + '</p>'
      + '    <div class="phero__meta"><span>Client \u2014 ' + p.client + '</span><span>Category \u2014 ' + p.cat.replace('-', ' ') + '</span><span>Duration \u2014 ' + p.year + '</span></div>'
      + '  </div></section>'

      + '<section class="section"><div class="container split">'
      + '  <div><span class="eyebrow">The Brief</span><h2 class="display d2" style="max-width:18ch">Built to be delivered right, on the day.</h2></div>'
      + '  <div><p class="lead" style="margin-bottom:26px">' + p.intro + '</p>'
      + '  <div class="kpi-strip">' + p.kpis.map(function (k) {
            return '<div class="kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>';
          }).join('') + '</div></div>'
      + '</div></section>'

      + '<section class="section section--char section--line"><div class="container">'
      + '  <span class="eyebrow">Scope of Delivery</span>'
      + '  <div class="grid g-2">'
      + '    <div><ul class="tick-list">' + p.scope.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>'
      + '    <div class="media media--r4x3" data-reveal="scale">' + media(p.gallery[0], 'landscape_4_3') + '</div>'
      + '  </div></div></section>'

      + '<section class="section"><div class="container">'
      + '  <div class="fgal__head"><div><span class="eyebrow">Visual Record</span><h2 class="display d3">From the ground.</h2></div>'
      + '  <span class="body-sm mono">Mockup gallery \u00b7 placeholder photography</span></div>'
      + '  <div class="grid g-2">'
      + '    <div class="media media--r4x3 media--hover" data-reveal>' + media(p.gallery[1], 'landscape_4_3') + '</div>'
      + '    <div class="media media--r4x3 media--hover" data-reveal style="--d:120ms">' + media(p.gallery[2], 'landscape_4_3') + '</div>'
      + '    <div class="media media--r16x9 media--hover" style="grid-column:1/-1" data-reveal>' + media(p.gallery[3] || p.ph, 'landscape_16_9') + '</div>'
      + '  </div></div></section>'

      + '<section class="section section--char section--line"><div class="container split">'
      + '  <div><span class="eyebrow">Services Deployed</span><h2 class="display d3" style="max-width:16ch">One partner, full delivery.</h2>'
      + '  <div class="tag-cloud" style="margin-top:26px">'
      + A.SERVICES.slice(0, 6).map(function (s) { return '<a class="pill" href="services.html#' + s.slug + '">' + s.t + '</a>'; }).join('')
      + '  </div></div>'
      + '  <div class="media media--r4x3" data-reveal="scale">' + media(p.gallery[0], 'landscape_4_3') + '</div>'
      + '</div></section>'

      + '<a class="ctaband" href="project.html?p=' + next.slug + '" style="display:block">'
      + '  <span class="ctaband__wm" aria-hidden="true">Next</span>'
      + '  <div class="container ctaband__in">'
      + '    <div><span class="eyebrow eyebrow--white" style="color:rgba(11,11,11,.7)">Next Project</span>'
      + '    <h2 class="display d1" style="max-width:16ch">' + next.title + '</h2></div>'
      + '    <div class="ctaband__side"><p class="lead">' + next.short + '</p>'
      + '    <span class="btn btn--ghost" style="border-color:rgba(11,11,11,.5)"><span>View Project</span><span class="arw">\u2192</span></span></div>'
      + '  </div></a>';

    hydrateImages(root);
  }

  /* ============================================================
     07 · FILTERS / H-SCROLL / CURSOR / TRANSITIONS / FORM
     ============================================================ */
  function initFilters() {
    var wrap = q('#filters');
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('.filter');
      if (!b) return;
      qa('.filter', wrap).forEach(function (x) { x.classList.remove('is-active'); });
      b.classList.add('is-active');
      var f = b.dataset.filter;
      qa('.pcard', q('#workGrid')).forEach(function (c) {
        var show = f === 'all' || c.dataset.cat === f;
        c.classList.toggle('pcard--hide', !show);
      });
    });
  }

  function initHScroll() {
    qa('[data-scroll]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var t = q(btn.dataset.scroll);
        if (t) t.scrollBy({ left: (btn.dataset.dir === 'prev' ? -1 : 1) * t.clientWidth * 0.8, behavior: 'smooth' });
      });
    });
  }

  function initCursor() {
    var c = q('#cursor');
    if (!c || window.matchMedia('(hover:none)').matches) return;
    var x = 0, y = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY; });
    (function loop() {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      c.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var hit = e.target.closest('a,button,.fcard,.pcard,.svc-card');
      c.classList.toggle('is-big', !!hit);
    });
  }

  function initTransitions() {
    var veil = q('#veil');
    if (!veil) return;
    qa('a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (!/\.html(\?|#|$)/.test(href) || href.indexOf('http') === 0 || a.target === '_blank') return;
      a.addEventListener('click', function (e) {
        var samePage = href.split('#')[0] === (location.pathname.split('/').pop() || 'index.html');
        if (samePage) return;
        e.preventDefault();
        veil.classList.add('is-on');
        setTimeout(function () { location.href = href; }, 520);
      });
    });
    window.addEventListener('pageshow', function () {
      veil.classList.remove('is-on');
      document.body.classList.add('is-ready');
    });
  }

  function initForms() {
    qa('.form').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = q('.form__note', f);
        if (ok) { ok.textContent = 'Mockup only \u2014 in the live build this submits to info@aaasportz.com and triggers an auto-response.'; ok.style.color = 'var(--accent)'; }
        var b = q('button[type="submit"] span', f);
        if (b) b.textContent = 'Enquiry Sent';
      });
    });
  }

  /* ============================================================
     BOOT
     ============================================================ */
  function boot() {
    if (A.mountChrome) A.mountChrome();
    buildTicker(q('#sportTicker'), ['Cricket', 'Football', 'Badminton', 'Kabaddi', 'Hockey', 'Basketball', 'Marathons', 'Stadium Events', 'Fan Parks', 'Live Production', 'Hospitality', 'Broadcast']);
    buildTicker(q('#ctaTicker'), ['Venue Management', 'Overlays', 'Branding', 'Fan Engagement', 'Hospitality', 'Match Entertainment', 'Games Operations', 'Live Production']);

    initFloatGallery();
    buildClients();
    buildServiceGrid();
    buildServiceRows();
    buildServiceBlocks();
    buildWorkGrid();
    buildWorkRail();
    buildFeaturedWork();
    buildTimeline();
    buildProject();

    hydrateImages(document);
    initTickers();
    initNav();
    initMenu();
    initReveal();
    initCounters();
    initAccordion();
    initFilters();
    initHScroll();
    initCursor();
    initForms();
    initTransitions();

    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        qa('.frow').forEach(function (row) {
          row.style.setProperty('--shift', '0px');
          fillRow(row);
        });
      }, 260);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
