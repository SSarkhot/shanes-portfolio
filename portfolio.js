const copyButton = document.querySelector('#copy');
const email = document.querySelector('#email').href.replace('mailto:', '');
const status = document.querySelector('#status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = email;
    }
  });
}
