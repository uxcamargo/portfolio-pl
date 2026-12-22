(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return document.querySelectorAll(s); };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cabeçalho fixo: mede a altura para as âncoras e, no celular, some ao descer
  var head = $('.top');
  var narrow = window.matchMedia('(max-width: 699px)');
  var lastY = window.scrollY;
  function measure() { document.documentElement.style.setProperty('--head', head.offsetHeight + 'px'); }
  if (head) {
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (!narrow.matches || y < head.offsetHeight) head.classList.remove('is-hidden');
      else if (y > lastY + 6) head.classList.add('is-hidden');
      else if (y < lastY - 6) head.classList.remove('is-hidden');
      lastY = y;
    }, { passive: true });
    head.addEventListener('focusin', function () { head.classList.remove('is-hidden'); });
  }

  // Menu e índice marcam a seção em que a pessoa está
  $$('.top nav, .toc').forEach(function (nav) {
    var links = [].slice.call(nav.querySelectorAll('a'));
    var base = links.filter(function (a) { return a.hasAttribute('aria-current'); })[0];
    var spots = links.map(function (a) {
      var hash = a.getAttribute('href').split('#')[1];
      var path = a.getAttribute('href').split('#')[0];
      var here = !path || location.pathname.split('/').pop() === path || (path === 'index.html' && /\/$/.test(location.pathname));
      return { a: a, el: hash && here ? document.getElementById(hash) : null };
    }).filter(function (s) { return s.el; });
    if (!spots.length) return;
    function spy() {
      var line = (head ? head.offsetHeight : 0) + window.innerHeight * 0.3;
      var current = null;
      spots.forEach(function (s) { if (s.el.getBoundingClientRect().top <= line) current = s.a; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = spots[spots.length - 1].a;
      if (!current) current = base;
      links.forEach(function (a) { if (a === current) a.setAttribute('aria-current', a === base ? 'true' : 'location'); else a.removeAttribute('aria-current'); });
    }
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    spy();
  });

  // Voltar ao topo
  var toTop = $('.to-top');
  function showTop() { toTop.hidden = window.scrollY < window.innerHeight; }
  if (toTop) {
    window.addEventListener('scroll', showTop, { passive: true });
    showTop();
    // O alvo #topo fica dentro do cabeçalho fixo, então a âncora sozinha sobe só um pouco
    toTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
      var first = document.querySelector('.top a');
      if (first) first.focus({ preventScroll: true });
    });
  }

  // Painel do hero: um número por vez e o atlas de projetos por país
  var panel = $('.panel');
  if (panel) {
    var stats = [].slice.call(panel.querySelectorAll('.stat'));
    var dots = [].slice.call(panel.querySelectorAll('.dot-btn'));
    var list = panel.querySelector('.stats');
    var numbers = panel.querySelector('.numbers');
    var atlas = panel.querySelector('.atlas');
    var pauseBtn = panel.querySelector('[data-pause]');
    var openBtn = panel.querySelector('[data-atlas-open]');
    var cur = 0;
    [].forEach.call(panel.querySelectorAll('[data-js]'), function (el) { el.hidden = false; });
    if (still) { pauseBtn.hidden = true; panel.classList.add('is-stopped'); }
    if (atlas) atlas.hidden = true;

    var show = function (i, announce) {
      cur = (i + stats.length) % stats.length;
      list.setAttribute('aria-live', announce ? 'polite' : 'off');
      stats.forEach(function (s, k) { s.classList.toggle('is-on', k === cur); });
      dots.forEach(function (d, k) {
        if (k === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
        d.classList.toggle('is-past', k < cur);
      });
    };
    // A barra de progresso do número atual dita o tempo: ao terminar, passa ao próximo
    panel.addEventListener('animationend', function (e) {
      if (e.animationName === 'dot-fill') show(cur + 1, false);
    });
    pauseBtn.addEventListener('click', function () {
      var stopped = panel.classList.toggle('is-stopped');
      pauseBtn.setAttribute('aria-label', stopped ? pauseBtn.dataset.lPlay : pauseBtn.dataset.lPause);
    });
    panel.querySelector('[data-next]').addEventListener('click', function () { show(cur + 1, true); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k, true); }); });
    // Para de girar enquanto a pessoa lê ou navega pelo painel
    numbers.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') panel.classList.add('is-held'); });
    numbers.addEventListener('pointerleave', function () { panel.classList.remove('is-held'); });
    numbers.addEventListener('focusin', function () { panel.classList.add('is-held'); });
    numbers.addEventListener('focusout', function (e) { if (!numbers.contains(e.relatedTarget)) panel.classList.remove('is-held'); });

    // O atlas é opcional: só liga quando existe no painel
    if (atlas && openBtn) {
    openBtn.addEventListener('click', function () {
      numbers.hidden = true; atlas.hidden = false;
      atlas.querySelector('.panel-title').focus();
    });
    panel.querySelector('[data-atlas-close]').addEventListener('click', function () {
      atlas.hidden = true; numbers.hidden = false;
      show(stats.length - 1, false);
      openBtn.focus();
    });

    // País aberto na lista acende a rota no mapa; tocar na rota abre o país
    var world = atlas.querySelector('.world');
    var places = [].slice.call(atlas.querySelectorAll('details[data-c]'));
    var mark = function (code) {
      world.classList.toggle('has-sel', !!code && code !== 'br');
      [].forEach.call(world.querySelectorAll('[data-c]'), function (g) { g.classList.toggle('is-sel', g.dataset.c === code); });
    };
    places.forEach(function (p) {
      p.addEventListener('toggle', function () {
        var open = places.filter(function (x) { return x.open; })[0];
        mark(open ? open.dataset.c : null);
        if (p.open) p.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
      });
    });
    world.addEventListener('click', function (e) {
      var g = e.target.closest('[data-c]');
      if (!g) return;
      var p = atlas.querySelector('details[data-c="' + g.dataset.c + '"]');
      p.open = true;
      p.querySelector('summary').focus({ preventScroll: true });
      p.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    });
    }
  }

  var word = $('.flex-word');
  // O peso da palavra segue o ponteiro
  var hero = $('.hero');
  if (hero && word && !still) {
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var box = hero.getBoundingClientRect();
      var x = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
      var weight = Math.round(200 + x * 600);
      word.style.setProperty('--wght', weight);
      word.style.setProperty('--wdth', Math.round(75 + x * 25) + '%');
    });
  }

  // Copiar e-mail: se a área de transferência falhar, mostra o endereço
  var copy = $('#copy-email');
  var original = copy && copy.querySelector('[data-label]').textContent;
  if (copy) copy.addEventListener('click', function () {
    var label = copy.querySelector('[data-label]');
    var email = copy.dataset.email;
    function done(text) {
      label.textContent = text;
      setTimeout(function () { label.textContent = original; }, 4000);
    }
    if (!navigator.clipboard) return done(email);
    navigator.clipboard.writeText(email).then(
      function () { done(copy.dataset.copied); },
      function () { done(email); }
    );
  });
})();
