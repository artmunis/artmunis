let currentLanguage = 'en';
const languageButton = document.getElementById('language');
languageButton.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'ru' : 'en';
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-en][data-ru]').forEach(element => {
    const value = element.dataset[currentLanguage];
    if (value !== undefined) element.innerHTML = value;
  });
  languageButton.textContent = currentLanguage === 'en' ? 'RU' : 'EN';
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.project').forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
    });
  });
});
const menuButton = document.getElementById('menu');
const nav = document.getElementById('nav');
menuButton.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
