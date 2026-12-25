const cards = [...document.querySelectorAll('.photo-card')];
const dialog = document.querySelector('#lightbox');
const large = document.querySelector('#large-photo');
const title = document.querySelector('#photo-title');
let current = 0;
let language = 'uk';
function setLanguage(lang) {
  if (!Object.prototype.hasOwnProperty.call(translations, lang)) return;
  language = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.title = t.pageTitle;
  document.querySelector('meta[name="description"]').content = t.description;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t[el.dataset.i18nHtml]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = t[el.dataset.i18nAlt]; });
  cards.forEach(card => {
    const [name, alt] = t.photos[card.dataset.photo];
    card.dataset.title = name;
    card.querySelector('img').alt = alt;
    card.querySelector('span').firstChild.textContent = name + ' ';
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  if (dialog.open) showPhoto(current);
  try { localStorage.setItem('delice-language', lang); } catch (_) {}
}
document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});
let savedLanguage = 'uk';
try { savedLanguage = localStorage.getItem('delice-language') || 'uk'; } catch (_) {}
setLanguage(savedLanguage);
function showPhoto(index) {
  current = (index + cards.length) % cards.length;
  const card = cards[current];
  large.src = 'images/photo-' + card.dataset.photo + '.jpg';
  large.alt = card.querySelector('img').alt;
  title.textContent = card.dataset.title + ' · ' + (current + 1) + ' / ' + cards.length;
}
cards.forEach((card, index) => card.addEventListener('click', () => {
  showPhoto(index);
  dialog.showModal();
}));
document.querySelector('.close').addEventListener('click', () => dialog.close());
document.querySelector('#prev').addEventListener('click', () => showPhoto(current - 1));
document.querySelector('#next').addEventListener('click', () => showPhoto(current + 1));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
