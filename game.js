const settings = document.querySelector('#game-settings');
const ambientToggle = document.querySelector('#ambient-toggle');
const volume = document.querySelector('#ambient-volume');
const graphics = document.querySelector('#graphics-toggle');
const quality = document.querySelector('#graphics-quality');
const muteToggle = document.querySelector('#mute-toggle');
const audioStatus = document.querySelector('#audio-status');
let ambience;
let chime;

function getVolume() {
  return Number(volume.value) / 100;
}

document.querySelectorAll('[data-settings]').forEach(button => {
  button.addEventListener('click', () => {
    graphics.checked = !document.body.hasAttribute('data-static-world');
    settings.showModal();
  });
});
graphics.addEventListener('change', () => {
  document.body.toggleAttribute('data-static-world', !graphics.checked);
  window.portfolioWorld?.setEnabled(graphics.checked);
});
function applyGraphicsQuality() {
  window.portfolioWorld?.setQuality(quality.value);
}
quality.addEventListener('change', applyGraphicsQuality);
document.addEventListener('world-initialized', applyGraphicsQuality);
applyGraphicsQuality();

function startMusic() {
  if (!ambientToggle.checked || !window.Howl || ambience?.playing()) return;
  if (!ambience) {
    ambience = new Howl({
      src: ['Secunda.mp3'], loop: true, volume: getVolume(),
      onplay: () => { audioStatus.textContent = 'Sound on'; },
      onplayerror: () => { audioStatus.textContent = 'Sound starts when you interact with the scene.'; },
      onloaderror: () => { audioStatus.textContent = 'Audio could not load. Turn it on to retry.'; }
    });
    chime = new Howl({ src: ['selection.wav?v=skills3'], volume: getVolume() * .45 });
  }
  ambience.play();
}
function syncMuteButton() {
  const muted = !ambientToggle.checked;
  const label = muted ? 'Unmute sound' : 'Mute sound';
  muteToggle.setAttribute('aria-pressed', String(muted));
  muteToggle.setAttribute('aria-label', label);
  muteToggle.title = label;
}
muteToggle.addEventListener('click', () => {
  ambientToggle.checked = !ambientToggle.checked;
  ambientToggle.dispatchEvent(new Event('change'));
});
ambientToggle.checked = true;
syncMuteButton();
if (document.readyState === 'complete') startMusic();
else window.addEventListener('load', startMusic, { once: true });
document.addEventListener('pointerdown', startMusic);
document.addEventListener('keydown', startMusic);
ambientToggle.addEventListener('change', () => {
  syncMuteButton();
  if (ambientToggle.checked) startMusic();
  else {
    ambience?.pause();
    chime?.stop();
    audioStatus.textContent = 'Sound off';
  }
});
volume.addEventListener('input', () => {
  ambience?.volume(getVolume());
  chime?.volume(getVolume() * .45);
});
document.querySelector('#presentation').addEventListener('click', event => {
  if (ambientToggle.checked && event.target.closest('button, a')) chime?.play();
});
document.addEventListener('portfolio-key-navigation', () => {
  if (ambientToggle.checked) chime?.play();
});
