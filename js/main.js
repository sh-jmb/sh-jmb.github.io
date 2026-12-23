// Ponto de entrada do JavaScript do site.
import { initTheme } from './theme.js';
import { initReveal, initActiveNav } from './animations.js';
import { initCursorLight, initTouchGlow } from './cursor.js';

initTheme(document.getElementById('tema'));
initReveal();
initActiveNav();
initCursorLight();
initTouchGlow();

// Chuva de código no topo da página inicial (só carrega onde existe o canvas)
const heroRain = document.getElementById('hero-chuva');
if (heroRain) import('./rain.js').then(({ initRain }) => initRain(heroRain));

// Vídeos dos projetos (só carrega nas páginas que têm)
const videos = document.querySelectorAll('video[data-auto]');
if (videos.length) import('./videos.js').then(({ initVideos }) => initVideos(videos));

// Zoom nas capturas de tela (só na página que as tem)
const shots = document.querySelectorAll('#capturas a');
if (shots.length) import('./lightbox.js').then(({ initLightbox }) => initLightbox(shots));

// Capa do projeto que vira vídeo com o mouse em cima
const previews = document.querySelectorAll('[data-preview]');
if (previews.length) import('./preview.js').then(({ initPreviews }) => initPreviews(previews));

// No celular, fecha o menu do Bootstrap ao clicar em um link
const menu = document.getElementById('menu');
if (menu && window.bootstrap) {
  menu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => window.bootstrap.Collapse.getInstance(menu)?.hide());
  });
}

const year = document.getElementById('ano');
if (year) year.textContent = String(new Date().getFullYear());

// Impede arrastar links, imagens e cards
document.addEventListener('dragstart', (event) => event.preventDefault());
