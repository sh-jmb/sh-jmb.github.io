// Amplia as capturas de tela na própria página, com botões (ou setas do teclado)
// para passar as fotos. Fecha com clique, no × ou com Esc.
export function initLightbox(links) {
  const items = [...links];
  let current = 0;

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';

  // Ícones desenhados em SVG: ficam no centro exato, em qualquer fonte
  const icon = (d) => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    svg.append(path);
    return svg;
  };
  const button = (className, d, label) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = `lightbox__btn ${className}`;
    el.append(icon(d));
    el.setAttribute('aria-label', label);
    return el;
  };
  const close = button('lightbox__close', 'M6 6l12 12M18 6L6 18', 'Fechar imagem');
  const prev = button('lightbox__prev', 'M15 5l-7 7 7 7', 'Foto anterior');
  const next = button('lightbox__next', 'M9 5l7 7-7 7', 'Próxima foto');

  // Todas as fotos ficam lado a lado numa fita, que desliza para a escolhida
  const viewport = document.createElement('div');
  viewport.className = 'lightbox__viewport';
  const track = document.createElement('div');
  track.className = 'lightbox__track';
  const slides = items.map((link) => {
    const image = document.createElement('img');
    image.alt = link.querySelector('img').alt;
    track.append(image);
    return image;
  });
  viewport.append(track);
  const counter = document.createElement('p');
  counter.className = 'lightbox__count';
  counter.setAttribute('aria-live', 'polite');
  dialog.append(viewport, close, prev, next, counter);
  document.body.append(dialog);

  // Depois da última volta para a primeira, e vice-versa
  const show = (index) => {
    current = (index + items.length) % items.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== current)));
    dialog.setAttribute('aria-label', slides[current].alt);
    counter.textContent = `${current + 1} / ${items.length}`;
  };

  // No celular (ou arrastando com o mouse), deslizar o dedo também troca a foto
  let startX = null;
  let swiped = false;
  dialog.addEventListener('pointerdown', (event) => {
    startX = event.clientX;
    swiped = false;
  });
  dialog.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const distance = event.clientX - startX;
    startX = null;
    if (Math.abs(distance) < 50) return;
    swiped = true;
    show(current + (distance < 0 ? 1 : -1));
  });
  dialog.addEventListener('pointercancel', () => { startX = null; });

  dialog.addEventListener('click', (event) => {
    if (swiped) { swiped = false; return; }
    if (prev.contains(event.target)) show(current - 1);
    else if (next.contains(event.target)) show(current + 1);
    else dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  items.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      // Sem suporte a <dialog>, o link continua abrindo a imagem
      if (!dialog.showModal) return;
      event.preventDefault();
      // As imagens só são carregadas na primeira abertura
      slides.forEach((slide, i) => { if (!slide.src) slide.src = items[i].href; });
      // Abre direto na foto clicada, sem deslizar
      track.classList.remove('is-sliding');
      show(index);
      dialog.showModal();
      requestAnimationFrame(() => requestAnimationFrame(() => track.classList.add('is-sliding')));
    });
  });
}
