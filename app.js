'use strict';
document.documentElement.classList.remove('no-js');
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    menuButton.focus();
  }
});
const filters = [...document.querySelectorAll('[data-filter]')];
const inventions = [...document.querySelectorAll('.invention')];
filters.forEach(button => button.addEventListener('click', () => {
  const group = button.dataset.filter;
  filters.forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  let count = 0;
  inventions.forEach(item => {
    item.hidden = group !== 'all' && item.dataset.group !== group;
    if (!item.hidden) count += 1;
  });
  document.querySelector('#filter-status').textContent = `Showing ${count} research ${count === 1 ? 'area' : 'areas'}.`;
}));
