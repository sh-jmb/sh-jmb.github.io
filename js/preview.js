// Ao passar o mouse na capa de um projeto, mostra o vídeo (sem controles).
// Ao tirar o mouse, a capa volta.
export function initPreviews(previews) {
  previews.forEach((box) => {
    let video = null;

    box.addEventListener('pointerenter', (event) => {
      // No toque não há "passar por cima": o toque só abre o projeto
      if (event.pointerType !== 'mouse') return;
      if (!video) {
        // Criado só na primeira vez, para não baixar o vídeo à toa
        video = document.createElement('video');
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute('aria-hidden', 'true');
        video.addEventListener('playing', () => {
          if (box.matches(':hover')) box.classList.add('is-playing');
        });
        video.src = box.dataset.preview;
        box.append(video);
      } else {
        video.currentTime = 0;
      }
      video.play().catch(() => {});
    });

    box.addEventListener('pointerleave', () => {
      box.classList.remove('is-playing');
      if (video) video.pause();
    });
  });
}
