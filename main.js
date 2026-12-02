document.addEventListener('DOMContentLoaded', () => {
  const btnTr = document.getElementById('btn-tr');
  const btnEn = document.getElementById('btn-en');

  function setLanguage(lang) {
    document.documentElement.lang = lang;

    btnTr.classList.toggle('active', lang === 'tr');
    btnEn.classList.toggle('active', lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    localStorage.setItem('portfolio_lang', lang);
  }

  btnTr.addEventListener('click', () => setLanguage('tr'));
  btnEn.addEventListener('click', () => setLanguage('en'));

  const savedLang = localStorage.getItem('portfolio_lang') || 'tr';
  setLanguage(savedLang);
});
