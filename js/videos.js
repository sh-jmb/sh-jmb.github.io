// Toca cada vídeo com data-auto só enquanto ele está na tela.
// Quem pediu menos movimento no sistema dá o play manualmente.
export function initVideos(videos) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    });
  }, { threshold: 0.35 });

  videos.forEach((video) => observer.observe(video));
}
