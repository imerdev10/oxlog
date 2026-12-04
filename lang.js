// Dil seçimi: adresteki #tr / #en, yoksa tarayıcı dili. Hiçbir şey kaydedilmez, hiçbir yere gönderilmez.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  function pick() {
    var h = location.hash.slice(1);
    if (h === 'tr' || h === 'en') return h;
    return /^tr\b/i.test(navigator.language || '') ? 'tr' : 'en';
  }

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    document.querySelectorAll('.seg button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === lang));
    });
    // Diğer sayfaya giden bağlantılar seçili dili taşısın
    document.querySelectorAll('a[data-keep]').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('data-keep') + '#' + lang);
    });
  }

  apply(pick());

  document.addEventListener('DOMContentLoaded', function () {
    apply(pick());
    document.querySelectorAll('.seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.getAttribute('data-set');
        history.replaceState(null, '', '#' + lang);
        apply(lang);
      });
    });
  });
  window.addEventListener('hashchange', function () {
    apply(pick());
  });
})();
