(function () {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function onScroll() {
    if (window.scrollY > 80) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }

  function toggleMenu() {
    navLinks?.classList.toggle('open');
    navToggle?.setAttribute('aria-expanded', navLinks?.classList.contains('open'));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  navToggle?.addEventListener('click', toggleMenu);

  navLinks?.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      navLinks?.classList.remove('open');
    });
  });

  document.querySelector('.subscribe-form')?.addEventListener('submit', function (e) { e.preventDefault(); });
  document.querySelector('.search-form')?.addEventListener('submit', function (e) { e.preventDefault(); });
})();
