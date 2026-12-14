(() => {
  const switcher = document.getElementById('at-view-switcher');
  const select = document.getElementById('at-layer');
  if (!switcher || !select) return;

  const views = [
    { value: 'survey', label: 'Historical maps', icon: '<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16"/>'  },
    { value: 'region', label: 'Regional routes', icon: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'  },
    { value: 'harbour', label: '3D harbour', icon: '<path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>'  }
  ];
  const choices = document.createElement('div');
  choices.className = 'at-view-choices';
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', 'Map view');

  for (const view of views) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'at-view-choice';
    button.dataset.view = view.value;
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + view.icon + '</svg>';
    button.append(view.label);
    button.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('atlas:set-view', { detail: view.value, bubbles: true }));
    });
    choices.append(button);
  }
  switcher.replaceChildren(choices);
  select.closest('label')?.classList.add('at-view-native-fallback');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');

  function selectView(value) {
    for (const button of choices.children) {
      button.setAttribute('aria-pressed', String(button.dataset.view === value));
    }
  }
  const requested = new URLSearchParams(location.search).get('view');
  selectView(views.some(view => view.value === requested) ? requested : select.value);
  document.addEventListener('atlas:change', event => {
    if (event.detail?.view) selectView(event.detail.view);
  });
})();
