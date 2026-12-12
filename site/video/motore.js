// Motore dei video: ogni scena è fatta di animazioni CSS con un ritardo assoluto (--t, in secondi).
// In anteprima le animazioni scorrono da sole. Per l'esportazione, rendi.mjs chiama vai(ms)
// e fotografa un fotogramma alla volta: così il video è identico a ogni esportazione.

const palco = document.querySelector('.palco');
const parametri = new URLSearchParams(location.search);
const esporta = parametri.has('esporta');

window.durata = Number(palco.dataset.durata) * 1000;

window.vai = (ms) => {
  for (const animazione of document.getAnimations()) {
    animazione.pause();
    animazione.currentTime = ms;
  }
};

function adatta() {
  const scala = Math.min(innerWidth / 1920, innerHeight / 1080);
  palco.style.transform = `scale(${scala})`;
}

if (!esporta) {
  adatta();
  addEventListener('resize', adatta);

  // Anteprima: ?t=60 parte dal secondo 60. Spazio mette in pausa, le frecce saltano di 5 secondi.
  let fermo = false;
  const adesso = () => document.getAnimations()[0]?.currentTime ?? 0;
  const salta = (ms) => {
    const t = Math.max(0, Math.min(window.durata, ms));
    for (const a of document.getAnimations()) a.currentTime = t;
  };
  if (parametri.has('t')) salta(Number(parametri.get('t')) * 1000);
  addEventListener('keydown', (e) => {
    if (e.key === ' ') {
      fermo = !fermo;
      for (const a of document.getAnimations()) fermo ? a.pause() : a.play();
      e.preventDefault();
    }
    if (e.key === 'ArrowRight') salta(adesso() + 5000);
    if (e.key === 'ArrowLeft') salta(adesso() - 5000);
  });
}
