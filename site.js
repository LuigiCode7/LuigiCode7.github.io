(() => {
  'use strict';

  const gate = document.getElementById('gate');
  const portfolio = document.getElementById('portfolio');
  const input = document.getElementById('pw-input');
  const error = document.getElementById('pw-error');
  const main = document.getElementById('main');

  function unlock(moveFocus) {
    gate.hidden = true;
    portfolio.hidden = false;
    const target = document.getElementById(location.hash.slice(1));

    if (moveFocus) (target || main).focus({ preventScroll: true });
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }

  try {
    if (sessionStorage.getItem('unlocked') === 'true') unlock(false);
  } catch (_) {}

  document.getElementById('gate-form').addEventListener('submit', event => {
    event.preventDefault();

    if (input.value !== 'Houdini2025') {
      error.textContent = 'Incorrect password. Please try again.';
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', 'pw-error');
      input.value = '';
      input.focus();
      return;
    }

    try {
      sessionStorage.setItem('unlocked', 'true');
    } catch (_) {}

    input.value = '';
    error.textContent = '';
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    unlock(true);
  });

  document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  const play = document.getElementById('play-reel');
  if (!play) return;

  const poster = document.getElementById('reel-poster');
  const player = document.getElementById('reel-player');
  const frame = player.querySelector('iframe');
  const close = document.getElementById('close-reel');

  play.addEventListener('click', () => {
    frame.src = frame.dataset.src;
    player.hidden = false;
    poster.hidden = true;
    close.hidden = false;
    frame.focus();
  });

  close.addEventListener('click', () => {
    frame.removeAttribute('src');
    player.hidden = true;
    close.hidden = true;
    poster.hidden = false;
    play.focus();
  });

  const copy = document.getElementById('copy-reel');
  const status = document.getElementById('copy-status');
  const reelLink = document.getElementById('open-reel');
  let timer;

  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(reelLink.href);
      status.textContent = 'Reel link copied.';
    } catch (_) {
      status.textContent = 'Open the reel in Google Drive to copy its link.';
    }
    timer = setTimeout(() => { status.textContent = ''; }, 4000);
  });
})();
