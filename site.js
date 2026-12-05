'use strict';

const menu = document.getElementById('menu');
const navegacao = document.getElementById('navegacao');

if (menu && navegacao) {
  document.documentElement.classList.add('com-menu');
  menu.hidden = false;

  function definirAberto(aberto) {
    menu.setAttribute('aria-expanded', String(aberto));
    navegacao.classList.toggle('open', aberto);
  }

  menu.addEventListener('click', () => definirAberto(menu.getAttribute('aria-expanded') !== 'true'));
  navegacao.addEventListener('click', evento => {
    if (evento.target.closest('a')) definirAberto(false);
  });
  document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      definirAberto(false);
      menu.focus();
    }
  });
  const telaAmpla = window.matchMedia('(min-width: 901px)');
  telaAmpla.addEventListener('change', () => definirAberto(false));
}
