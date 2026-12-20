(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return document.querySelectorAll(s); };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function press(buttons, active) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === active)); });
  }

  // Seletor de idioma do site: só português por enquanto
  var status = $('.lang-status');
  var notes = {
    es: ['es', 'La versión en español llega pronto.'],
    en: ['en', 'The English version is coming soon.'],
    pt: ['pt-BR', '']
  };
  $$('[data-site-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var note = notes[b.dataset.siteLang];
      status.lang = note[0];
      status.textContent = note[1];
    });
  });

  // Voltar ao topo
  var toTop = $('.to-top');
  function showTop() { toTop.hidden = window.scrollY < window.innerHeight; }
  if (toTop) {
    window.addEventListener('scroll', showTop, { passive: true });
    showTop();
  }

  // Espécime: o título inteiro troca de idioma
  var word = $('.flex-word');
  var title = $('.specimen');
  var glyph = $('.glyph');
  var speakers = $$('[data-lines]');
  speakers.forEach(function (b) {
    b.addEventListener('click', function () {
      press(speakers, b);
      var lines = b.dataset.lines.split('|');
      title.querySelectorAll('span').forEach(function (line, i) { line.textContent = lines[i]; });
      title.lang = glyph.lang = b.lang;
      glyph.textContent = b.dataset.glyph;
    });
  });

  // O peso da palavra segue o ponteiro
  var hero = $('.hero');
  if (hero && !still) {
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var box = hero.getBoundingClientRect();
      var x = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
      var weight = Math.round(200 + x * 600);
      word.style.setProperty('--wght', weight);
      word.style.setProperty('--wdth', Math.round(75 + x * 25) + '%');
      glyph.style.fontWeight = 1000 - weight;
    });
  }

  // Copiar e-mail: se a área de transferência falhar, mostra o endereço
  var copy = $('#copy-email');
  if (copy) copy.addEventListener('click', function () {
    var label = copy.querySelector('[data-label]');
    var email = copy.dataset.email;
    function done(text) {
      label.textContent = text;
      setTimeout(function () { label.textContent = 'Copiar e-mail'; }, 4000);
    }
    if (!navigator.clipboard) return done(email);
    navigator.clipboard.writeText(email).then(
      function () { done('E-mail copiado'); },
      function () { done(email); }
    );
  });
})();
