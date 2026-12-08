const settings = document.querySelector('#game-settings');
const ambientToggle = document.querySelector('#ambient-toggle');
const volume = document.querySelector('#ambient-volume');
const graphics = document.querySelector('#graphics-toggle');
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
ambientToggle.addEventListener('change', () => {
  if (!ambientToggle.checked) {
    ambience?.pause();
    chime?.stop();
    audioStatus.textContent = 'Sound off';
    return;
  }
  if (!window.Howl) {
    ambientToggle.checked = false;
    audioStatus.textContent = 'Audio is unavailable.';
    return;
  }
  if (!ambience) {
    const fail = () => {
      ambientToggle.checked = false;
      audioStatus.textContent = 'Audio could not play. Turn it on to retry.';
    };
    ambience = new Howl({ src: ['ambience.wav'], loop: true, volume: getVolume(), onloaderror: fail, onplayerror: fail });
    chime = new Howl({ src: ['selection.wav?v=skills3'], format: ['wav'], volume: getVolume() * .45 });
  }
  ambience.play();
  audioStatus.textContent = 'Sound on';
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
