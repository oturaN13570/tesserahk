(() => {
  const pages = [
    ['index.html#discover', 'Home'],
    ['atlas.html', 'Migration atlas'],
    ['community.html', 'Community projects'],
    ['journal.html', 'Blog & papers'],
    ['activities.html', 'Activities'],
    ['about.html', 'About'],
    ['volunteer.html', 'Volunteer']
  ];
  const pageName = location.pathname.split('/').filter(Boolean).pop() || 'index';
  const current = pageName.endsWith('.html') ? pageName : pageName + '.html';
  const brand = '<a class="wordmark" href="index.html" aria-label="Tessera home"><img src="media/tessera-mark.svg" width="35" height="35" alt=""><span>Tessera</span></a>';
  const heart = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 20.5 3.6 12A5.6 5.6 0 0 1 12 4.7 5.6 5.6 0 0 1 20.4 12Z"/></svg>';
  const links = pages.map(([file, name]) => `<a href="${file}"${current === file.split('#')[0] ? ' aria-current="page"' : ''}>${file === 'volunteer.html' ? heart : ''}${name}</a>`).join('');
  const header = document.getElementById('site-header');
  const main = document.querySelector('main');
  if (main && !main.id) main.id = 'main';
  header.innerHTML = `<a class="skip-link" href="#${main?.id || 'main'}">Skip to content</a>
    <div class="masthead">${brand}
    <button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false">Menu <i aria-hidden="true"></i></button>
    <nav id="main-nav" aria-label="Main navigation">${links}</nav></div>`;
  const toggle = header.querySelector('.menu-toggle');
  const nativeTitles={
    'community.html':'社區計劃','journal.html':'文章與論文','activities.html':'學生活動',
    'about.html':'創辦人','volunteer.html':'義工招募'
  };
  const kicker=main.querySelector('.rd-mast .rd-kicker');
  if(kicker&&nativeTitles[current]){
    const section=document.createElement('span');
    section.lang='zh-Hant';
    section.textContent=nativeTitles[current];
    kicker.prepend(section);
    document.body.dataset.section=current.split('.')[0];
  }
  header.querySelector('nav').addEventListener('click',closeMenu);
  function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', event => { if (!header.contains(event.target)) closeMenu(); });
  matchMedia('(min-width: 1051px)').addEventListener('change', closeMenu);
  document.getElementById('site-footer').innerHTML = `<div class="site-end"><div>${brand}<p>Mosaics of humanity.</p></div>
    <nav aria-label="Footer navigation">${links}</nav><small>Hong Kong · 香港</small></div>`;
})();
