const $=selector=>document.querySelector(selector);
const hero=$('.harbour-opening'), stage=$('#opening-scene'), nav=$('#site-header');
const enter=$('.enter-home'), intro=$('#discover'), play=$('#film-play'), slider=$('#film-year');
const orbit=$('#explore-opening'), output=$('#film-date'), tools=$('.opening-tools'), note=$('#opening-note');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const yearChoices=document.querySelectorAll('.street-years button');
function selectStory(selected){
  for(const choice of yearChoices){
    const active=choice===selected;
    choice.setAttribute('aria-pressed',String(active));
    const panel=document.getElementById(choice.getAttribute('aria-controls'));
    panel.hidden=!active;
    if(active&&!reduced.matches)panel.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:310,easing:'ease-out'});
  }
}
for(const b of yearChoices)b.addEventListener('click',()=>selectStory(b));
selectStory(yearChoices[0]);
const year0=1927, year1=2026, length=17400;
const sky=$('.harbour-sky'), headline=$('.opening-headline'), view=$('.harbour-view');
const covers=[...document.querySelectorAll('.archive-entry')];
const heading=$('.archive-heading');
let engine, progress=reduced.matches?1:0, playing=false, exploring=false, played=0, previous=0;
let unattended=!reduced.matches&&!location.hash&&!scrollY, scrollFrame, cameraFrame, hint, startAllowed=true;
let shot=0, tail=0, replayFrame=0;
const clamp=x=>Math.min(1,Math.max(x,0));
const ease=x=>x*x*(3-2*x);
const ramp=(x,a,b)=>ease(clamp((x-a)/(b-a)));
function compose(position){
  shot=position;
  const travel=reduced.matches?0:shot;
  sky.style.setProperty('--travel',travel);
  headline.style.setProperty('--recede',ramp(travel,.16,.92));
  if(engine&&!exploring&&!cameraFrame)engine.frameCity(shot);
}
function tick(value,immediate=true){
  progress=clamp(value);
  const exact=year0+(year1-year0)*progress, year=Math.round(exact);
  slider.style.setProperty('--elapsed',progress*100+'%');
  if(output.value!==String(year)||+slider.value!==year){output.value=year;slider.value=year}
  if(engine)engine.setYear(exact,immediate&&!reduced.matches?'film':true);
  // Ease out of the establishing shot but keep moving beyond the final year.
  compose((.65*progress+.35*ease(progress))*.938);
}
function stop(){
  playing=false;
  cancelAnimationFrame(played);
  previous=0;
  play.classList.remove('playing');
  play.title=progress>=1?'Replay harbour history':'Play harbour history';
  play.setAttribute('aria-label',play.title);
}
function interrupt(){
  unattended=false;
  cancelAnimationFrame(replayFrame);
  cancelAnimationFrame(scrollFrame);
  scrollFrame=0;
  hero.classList.remove('departing');
}
function film(now){
  if(!playing)return;
  const step=previous?Math.min(160,now-previous):0;
  previous=now;
  if(progress<1)tick(progress+step/length);
  else{
    tail+=step;
    const t=clamp(tail/2850);
    compose(.938+.062*(1-(1-t)**2));
    if(tail>2240&&(engine.detailed||tail>3600)){
      stop();
      if(unattended&&!document.hidden&&scrollY<4)enterSite();
      return;
    }
  }
  played=requestAnimationFrame(film);
}
function start(){
  if(playing)return;
  playing=true;
  tail=0;
  if(progress>=1)tick(0);
  engine.prepareToday();
  play.classList.add('playing');
  play.title='Pause harbour history';play.setAttribute('aria-label',play.title);
  played=requestAnimationFrame(film);
}
function enterSite(){
  interrupt();stop();
  if(exploring)setOrbit(false);
  const from=scrollY, top=intro.getBoundingClientRect().top+scrollY-nav.offsetHeight;
  const duration=reduced.matches?0:1850*Math.sqrt(clamp(Math.abs(top-from)/hero.offsetHeight));
  if(from<top&&duration)hero.classList.add('departing');
  const t0=performance.now();
  function slide(now){
    const f=duration?clamp((now-t0)/duration):1;
    window.scrollTo(0,from+(top-from)*(.5-.5*Math.cos(Math.PI*f)));
    if(f<1)scrollFrame=requestAnimationFrame(slide);
    else{scrollFrame=0;hero.classList.remove('departing');intro.focus({preventScroll:true})}
  }
  scrollFrame=requestAnimationFrame(slide);
}
let h,bar,last;
function measure(){
  h=hero.offsetHeight;bar=nav.offsetHeight;
  document.body.style.setProperty('--nav-height',bar+'px');
  last=null;
  updateScroll();
}
function updateScroll(){
  const f=clamp(scrollY/(h-bar));
  if(f===last)return;
  last=f;
  document.body.classList.toggle('reading',f>.18);
  if(!reduced.matches){
    view.style.transform='translate3d(0,'+f*h*.34+'px,0)';
    headline.style.opacity=1-ramp(f,0,.115);
    headline.style.transform='translateY('+f*h*.8+'px)';
    hero.style.setProperty('--fade',ramp(f,.08,.9));
    const reveal=(node,amount)=>{
      node.style.opacity=amount;
      node.style.transform='translateY('+(1-amount)*22+'px)';
    };
    reveal(heading,ramp(f,.03,.33));
    covers.forEach((item,i)=>reveal(item,ramp(f,.16+i*.052,.61+i*.052)));
  }else{
    for(const node of [view,heading,...covers]){node.style.transform='';node.style.opacity=''}
    headline.style.opacity=headline.style.transform='';
    hero.style.setProperty('--fade',0);
  }
  if(scrollY>4){unattended=false;startAllowed=false}
  if(scrollY>h*.15&&playing)stop();
  if(scrollY>h*.25&&exploring)setOrbit(false);
}
function setOrbit(on){
  stop();exploring=on;
  document.body.classList.toggle('orbit',on);
  tools.hidden=!on;orbit.setAttribute('aria-expanded',String(on));
  orbit.querySelector('span').textContent=on?'Exit 3D':'Explore in 3D';
  clearTimeout(hint);note.textContent=on?'Drag to orbit · Pinch or scroll to zoom':'';
  if(on)hint=setTimeout(()=>note.textContent='',3300);
  engine.mode(true,false,on);
  cancelAnimationFrame(cameraFrame);
  const from=engine.capture();
  const t0=performance.now();
  function tilt(now){
    const f=reduced.matches?1:clamp((now-t0)/(on?800:1020));
    engine.frameCity(shot,on?0:1,from,ease(f));
    cameraFrame=f<1?requestAnimationFrame(tilt):0;
  }
  cameraFrame=requestAnimationFrame(tilt);
}
$('.opening-page .masthead .wordmark').addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!engine)return;
  event.preventDefault();
  interrupt();
  if(exploring)setOrbit(false);
  stop();tick(reduced.matches?1:0);
  history.replaceState(null,'',location.pathname);
  scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
  if(!reduced.matches){
    const replay=()=>{if(scrollY<=4)start();else if(performance.now()-begin<1800)replayFrame=requestAnimationFrame(replay)};
    const begin=performance.now();
    replayFrame=requestAnimationFrame(replay);
  }
});
for(const link of [enter,...document.querySelectorAll('a[href="index.html#discover"]')]){
  link.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();enterSite();
  });
}
function takeCamera(){
  if(exploring){cancelAnimationFrame(cameraFrame);cameraFrame=0}
}
for(const type of ['pointerdown','wheel','keydown'])stage.addEventListener(type,takeCamera,{capture:true,passive:true});
orbit.addEventListener('click',()=>{interrupt();setOrbit(!exploring)});
tools.addEventListener('click',e=>{takeCamera();if(e.target.dataset.action)engine.action(e.target.dataset.action)});
play.addEventListener('click',()=>{interrupt();if(playing)stop();else start()});
slider.addEventListener('pointerdown',stop);
slider.addEventListener('input',()=>{interrupt();stop();tick((+slider.value-year0)/(year1-year0),false)});
for(const event of ['pointerdown','wheel','keydown','touchstart'])window.addEventListener(event,interrupt,{passive:true});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(exploring){setOrbit(false);orbit.focus({preventScroll:true})}else stop()}
});
window.addEventListener('scroll',updateScroll,{passive:true});
window.addEventListener('resize',measure);
document.addEventListener('visibilitychange',()=>{if(document.hidden){interrupt();stop();startAllowed=false}});
reduced.addEventListener('change',()=>{interrupt();stop();startAllowed=false;measure();compose(shot)});
measure();tick(progress);
async function mount(){
  try{
    const {harbour}=await import('./harbour-runtime.js');
    engine=await harbour(stage,progress?year1:year0,(msg,err)=>{if(err)note.textContent=msg;else if(!msg&&!exploring)note.textContent=''},true);
    engine.mode(true,false,false);tick(progress);
    await engine.painted;
    hero.classList.add('ready');
    play.disabled=slider.disabled=orbit.disabled=false;
    if(startAllowed&&unattended&&!document.hidden)setTimeout(()=>{
      if(startAllowed&&unattended&&!document.hidden)start();
    },500);
    else stop();
  }catch(error){
    console.warn('Harbour preview',error);
    play.hidden=slider.hidden=orbit.hidden=true;
    output.value=year0;
    const link=document.createElement('a');
    link.textContent='Harbour atlas';link.href='atlas.html?view=harbour&era=2026';link.className='static-link';
    orbit.after(link);
  }
}
if(location.hash){
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.intersectionRatio>.2)){observer.disconnect();mount()}
  },{threshold:.2});
  observer.observe(hero);
}else mount();
