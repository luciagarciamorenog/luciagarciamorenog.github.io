document.addEventListener('DOMContentLoaded', function () {

  var cursor = document.querySelector('.cursor');
  if (cursor && window.matchMedia('(hover: hover)').matches) {
    var mx = 0, my = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
    (function loop() {
      cx += (mx - cx) * 0.12;
      cy += (my - cy) * 0.12;
      cursor.style.left = cx + 'px';
      cursor.style.top  = cy + 'px';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .work-row').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('hover'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('hover'); });
    });
  }

  var nav = document.querySelector('nav');
  var isHeroPage = document.body.dataset.page === 'home';
  function updateNav() {
    if (!nav) return;
    var scrolled = window.scrollY > 20;
    if (isHeroPage) {
      nav.classList.toggle('dark-nav', scrolled);
    } else {
      nav.classList.add('light-nav');
    }
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  var btn = document.querySelector('.nav-hamburger');
  var links = document.querySelector('.nav-links');
  if (btn && links) {
    btn.addEventListener('click', function () { links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  var page = document.body.dataset.page;
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.dataset.page === page) a.classList.add('active');
  });

  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  var heroName = document.querySelector('.hero-name');
  if (heroName) {
    heroName.style.opacity = '0';
    heroName.style.transform = 'translateY(32px)';
    heroName.style.transition = 'opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1)';
    setTimeout(function () {
      heroName.style.opacity = '1';
      heroName.style.transform = 'none';
    }, 120);
  }

  var caseLinks = document.querySelectorAll('.case-side-nav a');
  if (caseLinks.length) {
    var sections = Array.from(caseLinks).map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);
    window.addEventListener('scroll', function () {
      var y = window.scrollY + 120;
      var active = 0;
      sections.forEach(function (s, i) { if (s.offsetTop <= y) active = i; });
      caseLinks.forEach(function (l, i) {
        l.classList.toggle('active', i === active);
      });
    }, { passive: true });
  }
});
