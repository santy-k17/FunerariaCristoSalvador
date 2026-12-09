const menu = document.querySelector('.menu');
const navigation = document.querySelector('#nav');
menu.addEventListener('click', () => {
  const expanded = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(expanded));
});
