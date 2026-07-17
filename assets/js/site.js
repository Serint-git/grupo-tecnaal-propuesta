(() => {
  let language = 'es';
  const lang = document.querySelector('#lang');
  const nav = document.querySelector('#nav');
  const menu = document.querySelector('#menu');
  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-es][data-en]').forEach(el => el.textContent = el.dataset[language]);
    lang.textContent = language === 'es' ? 'EN' : 'ES';
  }
  lang.addEventListener('click', () => { language = language === 'es' ? 'en' : 'es'; applyLanguage(); });
  menu.addEventListener('click', () => { nav.classList.toggle('open'); menu.textContent = nav.classList.contains('open') ? '×' : '☰'; });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.textContent = '☰'; }));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); }), { threshold: .14 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  applyLanguage();
})();
