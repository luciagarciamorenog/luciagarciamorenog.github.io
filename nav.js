document.addEventListener('DOMContentLoaded', function () {
  var nav = document.querySelector('nav');
  var btn = document.querySelector('.nav-hamburger');
  var links = document.querySelector('.nav-links');

  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  if (btn && links) {
    btn.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  var page = document.body.dataset.page;
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.dataset.page === page) a.classList.add('active');
  });

  var caseLinks = document.querySelectorAll('.case-nav a');
  if (caseLinks.length) {
    var sections = Array.from(caseLinks).map(function(a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);
    var onScroll = function() {
      var scrollY = window.scrollY + 100;
      sections.forEach(function(sec, i) {
        if (sec.offsetTop <= scrollY) {
          caseLinks.forEach(function(l) { l.style.borderLeftColor = 'transparent'; l.style.color = ''; });
          caseLinks[i].style.borderLeftColor = 'var(--accent)';
          caseLinks[i].style.color = 'var(--text)';
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
});
