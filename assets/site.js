(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return document.querySelectorAll(s); };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Voltar ao topo
  var toTop = $('.to-top');
  function showTop() { toTop.hidden = window.scrollY < window.innerHeight; }
  if (toTop) {
    window.addEventListener('scroll', showTop, { passive: true });
    showTop();
  }

  // Espécime: ao apontar um idioma, o bloco verde mostra letras dele
  var word = $('.flex-word');
  var glyph = $('.glyph');
  var rest = glyph && glyph.textContent;
  $$('[data-glyph]').forEach(function (link) {
    function show() { glyph.textContent = link.dataset.glyph; }
    function reset() { glyph.textContent = rest; }
    link.addEventListener('pointerenter', show);
    link.addEventListener('focus', show);
    link.addEventListener('pointerleave', reset);
    link.addEventListener('blur', reset);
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
