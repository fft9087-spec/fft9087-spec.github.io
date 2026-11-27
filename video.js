const panel = document.querySelector('#webcam-demo');
const player = panel.querySelector('video');
panel.querySelectorAll('[data-time]').forEach(button => {
  button.addEventListener('click', () => {
    const playScene = () => {
      player.currentTime = Number(button.dataset.time);
      player.play().catch(() => player.focus());
    };
    if (player.readyState >= 1) playScene();
    else { player.addEventListener('loadedmetadata', playScene, { once: true }); player.load(); }
  });
});
panel.addEventListener('toggle', () => { if (!panel.open) player.pause(); });
