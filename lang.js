(function () {
  var KEY = 'lgm-lang';
  var lang = localStorage.getItem(KEY) || 'en';

  var NAV = {
    en: { home:'Home', agents:'AI Agents', projects:'Projects', about:'About', contact:'Contact',
          'footer.projects':'Projects', 'footer.about':'About', 'footer.contact':'Contact' },
    es: { home:'Inicio', agents:'Agentes IA', projects:'Proyectos', about:'Sobre mí', contact:'Contacto',
          'footer.projects':'Proyectos', 'footer.about':'Sobre mí', 'footer.contact':'Contacto' }
  };

  function setLang(l) {
    lang = l;
    localStorage.setItem(KEY, l);
    document.documentElement.lang = l;

    document.querySelectorAll('[data-lang-opt]').forEach(function(el) {
      el.classList.toggle('active', el.dataset.langOpt === l);
    });
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var v = NAV[l] && NAV[l][el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('a[data-anchor]').forEach(function(a) {
      a.setAttribute('href', 'index.html#' + a.dataset.anchor + (l === 'es' ? '-es' : ''));
    });
    document.querySelectorAll('[data-lang]').forEach(function(el) {
      el.style.display = el.dataset.lang === l ? '' : 'none';
    });
  }

  function init() {
    document.querySelectorAll('.nav-inner').forEach(function(navInner) {
      if (navInner.querySelector('.lang-toggle')) return;
      var btn = document.createElement('button');
      btn.className = 'lang-toggle';
      btn.setAttribute('aria-label', 'Switch language / Cambiar idioma');
      btn.innerHTML =
        '<span class="lang-opt" data-lang-opt="en">EN</span>' +
        '<span class="lang-sep">·</span>' +
        '<span class="lang-opt" data-lang-opt="es">ES</span>';
      btn.addEventListener('click', function() { setLang(lang === 'en' ? 'es' : 'en'); });
      var hamburger = navInner.querySelector('.nav-hamburger');
      if (hamburger) navInner.insertBefore(btn, hamburger);
      else navInner.appendChild(btn);
    });
    setLang(lang);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
