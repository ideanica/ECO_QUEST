/* ============================================================
   ECO QUEST – navigation.js
   Router hash sederhana (#/home, #/map, ...) dengan penjaga
   agar pemain tidak meninggalkan level yang sedang berjalan
   tanpa konfirmasi.
   ============================================================ */
(function (EQ) {
  'use strict';

  var ROUTES = ['home', 'guide', 'about', 'learn', 'map', 'game', 'reward', 'leaderboard', 'quiz', 'profile'];
  var hooks = {};
  var current = null;
  var initialized = false;

  function isGameActive() {
    return !!(EQ.Game && typeof EQ.Game.isActive === 'function' && EQ.Game.isActive());
  }

  function parseRoute(hash) {
    var value = String(hash || '').replace(/^#\/?/, '').split('?')[0];
    return ROUTES.indexOf(value) !== -1 ? value : 'home';
  }

  function resolveRoute(route) {
    if (route === 'game' && !isGameActive()) return 'map';
    return ROUTES.indexOf(route) !== -1 ? route : 'home';
  }

  function updateNav(route) {
    var activeNav = route === 'game' ? 'map' : route;
    EQ.UI.qsa('[data-nav]').forEach(function (link) {
      var isActive = link.getAttribute('data-nav') === activeNav;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function closeMobileNav() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;
    nav.classList.remove('is-open');
    toggle.classList.remove('is-active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu navigasi');
  }

  function show(route, previous) {
    var target = resolveRoute(route);
    if (target !== route) {
      history.replaceState(null, '', '#/' + target);
      route = target;
    }
    EQ.UI.qsa('.screen').forEach(function (section) {
      var isTarget = section.id === 'screen-' + route;
      section.hidden = !isTarget;
      section.classList.toggle('is-active', isTarget);
    });
    updateNav(route);
    closeMobileNav();
    current = route;
    try { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
    if (typeof hooks[route] === 'function') hooks[route]({ route: route, previous: previous });
    document.dispatchEvent(new CustomEvent('eq:screen', { detail: { route: route, previous: previous } }));
  }

  function go(route, options) {
    options = options || {};
    if (ROUTES.indexOf(route) === -1) route = 'home';
    if (route === 'game' && !isGameActive()) route = 'map';
    if (!options.force && isGameActive() && route !== 'game') {
      if (EQ.Game && typeof EQ.Game.requestExit === 'function') {
        EQ.Game.requestExit(route);
        return;
      }
    }
    var hash = '#/' + route;
    if (options.replace) history.replaceState(null, '', hash);
    else if (window.location.hash !== hash) history.pushState(null, '', hash);
    if (current === route) {
      // tetap panggil hook agar data terbaru dirender
      if (typeof hooks[route] === 'function') hooks[route]({ route: route, previous: current });
      return;
    }
    show(route, current);
  }

  function handleLocationChange() {
    var raw = String(window.location.hash || '').replace(/^#\/?/, '').split('?')[0];
    var route = parseRoute(window.location.hash);
    if (isGameActive() && route !== 'game') {
      if (window.location.hash !== '#/game') history.replaceState(null, '', '#/game');
      if (EQ.Game && typeof EQ.Game.requestExit === 'function') EQ.Game.requestExit(route);
      return;
    }
    // Normalisasi hash yang tidak dikenal / kosong agar URL selalu sesuai layar.
    if (ROUTES.indexOf(raw) === -1) {
      var normalized = resolveRoute(route);
      route = normalized;
      history.replaceState(null, '', '#/' + normalized);
    }
    if (route === current) return;
    show(route, current);
  }

  function init() {
    if (initialized) return;
    initialized = true;
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    // Intersepsi tautan internal agar penjaga konfirmasi selalu berjalan
    document.addEventListener('click', function (event) {
      var link = event.target && event.target.closest ? event.target.closest('a[href^="#/"]') : null;
      if (!link) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      go(parseRoute(link.getAttribute('href')));
    });

    // Toggle menu mobile
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('primary-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('is-open');
        toggle.classList.toggle('is-active', isOpen);
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        toggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      });
      nav.addEventListener('click', function (event) {
        if (event.target.closest('a')) closeMobileNav();
      });
    }

    // Normalisasi hash awal (kosong / tidak dikenal) ke rute yang benar.
    var rawInitial = String(window.location.hash || '').replace(/^#\/?/, '').split('?')[0];
    var initial = parseRoute(window.location.hash);
    if (window.location.hash === '' || ROUTES.indexOf(rawInitial) === -1) {
      history.replaceState(null, '', '#/' + resolveRoute(initial));
    }
    show(initial, null);
  }

  EQ.Navigation = {
    ROUTES: ROUTES,
    init: init,
    go: go,
    show: show,
    register: function (route, hook) { hooks[route] = hook; },
    current: function () { return current; },
    closeMobileNav: closeMobileNav
  };
})(window.EcoQuest = window.EcoQuest || {});
