(() => {
  const toggle = document.getElementById('open-city-model');
  if (!toggle) return;
  const frame = toggle.closest('.at-map-frame');
  const shell = frame.closest('.at-cartography');
  const timeline = shell.querySelector('.at-timeline');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const icons = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',
    in: '<path d="M5 12h14M12 5v14"/>',
    out: '<path d="M5 12h14"/>',
    reset: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>'
  };
  function icon(key) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[key] + '</svg>';
  }
  function cameraButton(key, label) {
    return '<button type="button" data-city="' + key + '" disabled aria-label="' + label + '" title="' + label + '">' + icon(key) + '</button>';
  }
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-controls','city-stage');
  toggle.innerHTML = '<span>Explore in 3D</span>';
  const stage = document.createElement('section');
  stage.id = 'city-stage';
  stage.hidden = true;
  stage.setAttribute('aria-label','Interactive 3D harbour');
  stage.innerHTML = `
    <div class="city-scene"></div>
    <img class="city-still" alt="">
    <div class="city-about">
      <button type="button" aria-expanded="false" aria-controls="city-sources" title="Model details and credits">${icon('info')}<span></span></button>
      <div id="city-sources" hidden>
        <strong></strong>
        <p></p>
        <div></div>
      </div>
    </div>
    <div class="city-tools" role="group" aria-label="3D camera">
      ${cameraButton('in','Zoom in')}${cameraButton('out','Zoom out')}${cameraButton('reset','Reset view')}
    </div>
    <div class="city-feedback" role="status">
      <span></span><button type="button" hidden>Retry</button>
    </div>`;
  frame.append(stage);
  const scene = stage.querySelector('.city-scene');
  const poster = stage.querySelector('.city-still');
  const feedback = stage.querySelector('.city-feedback');
  const retry = feedback.querySelector('button');
  const about = stage.querySelector('.city-about button');
  const sources = stage.querySelector('#city-sources');
  const cameraTools = stage.querySelectorAll('[data-city]');
  let active = false, failed = false;
  let animation, hintTimer, previousHeight, previousScroll, engine, mounting;
  function current(){return window.tesseraEraForYear()}
  const onMap = () => document.querySelector('.atlas-page').classList.contains('harbour-panorama');
  const fromAbove = () => document.querySelector('.atlas-page').classList.contains('harbour-plan');

  function showSources(open) {
    sources.hidden = !open;
    about.setAttribute('aria-expanded', String(open));
  }
  about.addEventListener('click', () => showSources(sources.hidden));
  document.addEventListener('pointerdown', e => {
    if (!sources.hidden && !about.parentElement.contains(e.target)) showSources(false);
  });
  function report(message, error = false) {
    clearTimeout(hintTimer);
    feedback.hidden = !message;
    feedback.querySelector('span').textContent = message;
    retry.hidden = !error;
  }
  function enableCamera(ready) {
    cameraTools.forEach(b => { b.disabled = !ready; });
    scene.setAttribute('aria-busy', String(!ready));
    stage.classList.toggle('city-ready', ready);
  }
  function describe(era) {
    about.querySelector('span').textContent='Victoria Harbour · '+era.label;
    sources.querySelector('strong').textContent=era.label+' · Model sources';
    sources.querySelector('p').textContent=era.note;
    if (!sources.querySelector('div').childElementCount) sources.querySelector('div').innerHTML=era.credit;
  }
  async function refresh(era=current()) {
    const show=onMap();
    stage.hidden=!show;
    if (!show) {
      engine?.mode(false,false,false);
      return;
    }
    describe(era);
    if (!engine) {
      const fallback=fromAbove()?era.plan:era.poster;
      if (poster.getAttribute('src')!==fallback) poster.src=fallback;
      if(mounting||failed)return;
      mounting=true;
      report('Preparing the harbour…');enableCamera(false);
      try {
        const runtime=await import('./harbour-runtime.js');
        engine=await runtime.harbour(scene,era.year,report);
        report('');enableCamera(true);
        engine.mode(onMap(),fromAbove(),active);
        engine.setYear(current().year);
      } catch(error) {
        failed=true;
        console.warn(error);
        report('The interactive view is unavailable. Showing the closest Blender preview.',true);
      } finally {mounting=false}
      return;
    }
    engine.mode(show,fromAbove(),active);
    engine.setYear(era.year,era.drag);
  }
  retry.addEventListener('click',()=>{if(engine)engine.retry();else {failed=false;refresh()}});
  cameraTools.forEach(b=>b.addEventListener('click',()=>{report('');engine?.action(b.dataset.city)}));

  // Resize the WebGL canvas only once. Animate the viewport revealing it on both sides.
  function measure() {
    shell.style.setProperty('--city-width', document.documentElement.clientWidth + 'px');
  }
  function reveal(opening) {
    const offset = Math.max(0, (frame.offsetWidth - shell.offsetWidth) / 2);
    const rise = Math.max(0, frame.offsetHeight - previousHeight);
    const timing = {
      duration: opening ? 780 : 550,
      direction: opening ? 'normal' : 'reverse',
      easing:'cubic-bezier(.27,.05,.12,1)'
    };
    const frameMotion = frame.animate([
      {clipPath:`inset(0px ${offset}px ${rise}px round 22px)`},
      {clipPath:'inset(0px 0px 0px round 0px)'}
    ],timing);
    for (const tool of stage.querySelectorAll('.city-about,.city-tools,.city-feedback')) {
      tool.animate([{opacity:0}, {opacity:0,offset:.8}, {opacity:1}],timing);
    }
    const position = [{translate:'0px -' + rise + 'px'}, {translate:'0px 0px'}];
    timeline.animate(position,timing);
    toggle.animate(position,timing);
    return frameMotion;
  }
  function expand() {
    active = true;
    previousScroll = window.scrollY;
    previousHeight = frame.offsetHeight;
    measure();
    shell.classList.add('is-city-open');
    stage.hidden = false;
    toggle.setAttribute('aria-expanded','true');
    toggle.firstElementChild.textContent = 'Exit 3D view';
    if (!reduce.matches) animation = reveal(true);
    refresh();
    if(engine){
      report('Drag to orbit · Scroll or pinch to zoom');
      hintTimer=setTimeout(()=>report(''),3300);
    }
    // Wait for the new document height to be painted before instant scrolling.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (active) shell.scrollIntoView({behavior:reduce.matches ? 'instant' : 'smooth',block:'start'});
    }));
  }
  function collapse(animate = true) {
    active = false;
    showSources(false);
    toggle.setAttribute('aria-expanded','false');
    toggle.firstElementChild.textContent = 'Explore in 3D';
    function finish() {
      if (active) return;
      shell.classList.remove('is-city-open');
      refresh();
      if (animate) toggle.focus({preventScroll:true});
    }
    if (animate) window.scrollTo({top:previousScroll,behavior:reduce.matches ? 'instant' : 'smooth'});
    if (animate && !reduce.matches) {
      animation = reveal(false);
      animation.onfinish = finish;
    } else {
      animation?.cancel();
      finish();
    }
  }
  toggle.addEventListener('click', () => {
    if (active) collapse();
    else expand();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !active || document.querySelector('dialog[open]')) return;
    if (!sources.hidden) {
      showSources(false);
      about.focus({preventScroll:true});
    } else collapse();
  });
  window.addEventListener('resize', () => { if (active) measure(); });
  document.addEventListener('atlas:era',e=>refresh(e.detail));
  document.addEventListener('atlas:change',e=>{
    if (active && e.detail.view !== 'harbour') collapse(false);
    refresh();
  });
  refresh();
})();
