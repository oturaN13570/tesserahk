(() => {
  const first=1927, last=2026, keyYears=[1927,1957,1970,1990,2000,2018,last];
  const query=new URLSearchParams(location.search);
  const control=document.getElementById('harbour-eras');
  const scrubber=document.getElementById('harbour-year');
  scrubber.min=first; scrubber.max=last; scrubber.step=1;
  scrubber.setAttribute('aria-label','Harbour year');
  const status=document.getElementById('harbour-date');
  const credits='<a href="https://data.gov.hk/en-data/dataset/hk-landsd-openmap-historical-maps">Historical maps</a>, <a href="https://data.gov.hk/en-data/dataset/hk-landsd-openmap-landsd-building">building footprints</a> and <a href="https://tools.csdi.gov.hk/csdi-webpage/apidoc/3d-visualisation-map-api">3D survey</a> © Government of the Hong Kong SAR, Lands Department. <a href="https://data.gov.hk/en-data/dataset/hk-bd-opendata-building-information">Building information</a> © Buildings Department. <a href="https://data.gov.hk/en/terms-and-conditions">Terms</a>. <a href="https://doi.org/10.5067/MEaSUREs/GWELD/GWELDYR.031">NASA WELD</a> Landsat composites, modified Copernicus Sentinel data (2018), and © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> via OpenFreeMap and <a href="https://download.geofabrik.de/asia/china/hong-kong.html">Geofabrik</a>. Tower heights cross-checked with <a href="https://www.skyscrapercenter.com/city/hong-kong">CTBUH</a>.';
  const explanation='The shoreline follows maps and imagery from 1927, 1957, 1970, 1990, 2000, 2018 and the present. The 1970 Hong Kong Island shore is partly reconstructed. Between these dates the coast moves gradually. Occupation dates guide the skyline where available. Roads, piers and parks follow modern maps. Many opening dates, building heights and construction sequences are estimates.';
  function edition(y){
    const year=Math.min(last,Math.max(first,Math.round(y)));
    const label=year===last?'Today':String(year);
    return {year,label,credit:credits,note:year===last ? 'This generated model uses mapped building footprints, estimated terrain and street layouts. Façades, roof shapes, trees, boats and traffic are illustrative. '+explanation:explanation,
      poster:year<1943?'media/harbour-1927.webp':year<1993?'media/harbour-1957.webp':'media/harbour-oblique.webp',
      plan:year<1943?'media/harbour-1927-plan.webp':year<1993?'media/harbour-1957-plan.webp':'media/harbour-plan.webp'};
  }
  window.TESSERA_ERAS=keyYears.map(edition);
  let chosen=query.has('era') && Number.isFinite(+query.get('era')) ? edition(+query.get('era')) : query.get('view')==='harbour'&&!query.has('year')?edition(last):null;
  window.tesseraEraForYear=(y=+document.getElementById('at-year').value)=>chosen||edition(y);
  const play=document.createElement('button');
  play.className='play-years';play.type='button';play.setAttribute('aria-label','Play harbour timeline');
  play.title='Play harbour timeline';control.before(play);
  let playing=false,animation,visibleYear=null,lastURL=0;
  const buttons=keyYears.map(y=>{
    const button=document.createElement('button');
    button.type='button'; button.textContent=edition(y).label;button.dataset.era=y;
    button.style.left=((y-first)/(last-first)*100)+'%';
    button.addEventListener('click',()=>{pause();choose(y,false)});
    control.append(button);return button;
  });
  function paint(era,drag=false){
    const {year,label}=era;
    if(visibleYear===year)return;
    visibleYear=year;
    scrubber.value=year; scrubber.setAttribute('aria-valuetext',label);
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.era===year)));
    control.style.setProperty('--era-progress',100*(year-first)/(last-first)+'%');
    status.textContent=year===last?'Today · 3D model':year+' · Reconstruction';
    document.getElementById('at-map-edition').textContent=label;
    document.getElementById('at-sheet-note').textContent=era.note;
    const panel=document.getElementById('at-sheet-credit');
    if(!panel.querySelector('a[href*="skyscrapercenter"]'))panel.innerHTML=era.credit;
    document.dispatchEvent(new CustomEvent('atlas:era',{detail:{...era,drag:playing?'play':drag}}));
  }
  function choose(y,drag){
    chosen=edition(y);
    paint(chosen,drag);
    if(drag&&performance.now()-lastURL<200)return;
    const url=new URL(location.href);
    url.searchParams.set('era',chosen.year);
    history.replaceState(null,'',url);lastURL=performance.now();
  }
  window.tesseraSetEra=era=>choose(era.year,false);
  const symbol=()=>{play.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(playing?'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>':'<path d="M6 3v18l15-9z"/>')+'</svg>';
    play.title=(playing?'Pause':'Play')+' harbour timeline';play.setAttribute('aria-label',play.title);};
  symbol();
  function pause(){if(!playing)return;playing=false;cancelAnimationFrame(animation);symbol();choose(visibleYear,false)}
  play.addEventListener('click',()=>{
    if(playing)return pause();
    playing=true;symbol();
    const origin=visibleYear===last?first:visibleYear;
    const start=performance.now();
    function step(now){
      if(!playing)return;
      const y=Math.min(last,origin+Math.floor(Math.max(0,now-start)/310));
      if(y!==visibleYear)choose(y,true);
      if(y===last)pause();else animation=requestAnimationFrame(step);
    }
    animation=requestAnimationFrame(step);
  });
  scrubber.addEventListener('pointerdown',pause);
  scrubber.addEventListener('input',()=>{const y=+scrubber.value;pause();choose(y,true)});
  scrubber.addEventListener('change',()=>choose(+scrubber.value,false));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  window.tesseraUpdateHarbour=(active,year)=>{
    const page=document.querySelector('.atlas-page');
    page.classList.toggle('harbour-panorama',active);
    page.classList.toggle('harbour-plan',active&&document.getElementById('at-oblique').hidden);
    if(active)paint(window.tesseraEraForYear(year));
    else{
      if(playing){playing=false;symbol();cancelAnimationFrame(animation)}
      visibleYear=null;
      if(document.getElementById('at-layer').value!=='harbour')chosen=null;
    }
  };
})();
