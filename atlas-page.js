(() => {
  const guide = document.getElementById('at-guide');
  const guideLink = document.getElementById('at-guide-link');
  const share = document.getElementById('at-share');
  const label = share.querySelector('span');
  const status = document.getElementById('at-copy-status');
  let resetTimer;

  guideLink.addEventListener('click', () => guide.showModal());
  guide.addEventListener('click', event => {
    if (event.target !== guide) return;
    const rect = guide.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) guide.close();
  });
  if (location.hash === '#at-guide') guide.showModal();

  share.addEventListener('click', async () => {
    clearTimeout(resetTimer);
    const url = new URL(location.href);
    url.hash = '';
    try {
      await navigator.clipboard.writeText(url.href);
      label.textContent = 'Link copied';
      share.dataset.copied = 'true';
      status.textContent = 'Atlas link copied.';
      resetTimer = setTimeout(() => { label.textContent = 'Copy atlas link'; status.textContent = ''; delete share.dataset.copied; }, 2200);
    } catch {
      let box = document.getElementById('at-share-box');
      if (!box) {
        box = document.createElement('dialog');
        box.id = 'at-share-box';
        box.setAttribute('aria-labelledby', 'at-share-title');
        box.innerHTML = '<h2 id="at-share-title">Copy this atlas link</h2><label for="at-share-url">Link to this view</label><input id="at-share-url" type="url" readonly><form method="dialog"><button>Close</button></form>';
        document.body.append(box);
      }
      const input = box.querySelector('input');
      input.value = url.href;
      box.showModal();
      input.focus();
      input.select();
    }
  });
})();
