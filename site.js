// Keep all displayed ages synchronized with the local calendar.
function updateAge() {
  const today = new Date();
  const beforeBirthday = today.getMonth() < 8 || (today.getMonth() === 8 && today.getDate() < 20);
  const age = today.getFullYear() - 2012 - Number(beforeBirthday);
  document.querySelectorAll('[data-age]').forEach(element => {
    element.textContent = age;
  });
}
updateAge();
window.addEventListener('pageshow', updateAge);

const header = document.querySelector('header');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-navigation');
if (header && menu && nav) {
  const mobile = window.matchMedia('(max-width: 700px)');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  header.dataset.menuReady = 'true';
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  mobile.addEventListener('change', () => setMenu(false));
  window.addEventListener('pageshow', () => setMenu(false));
}
