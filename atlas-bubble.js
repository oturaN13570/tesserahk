// One shared overlay stays outside Leaflet's transformed layers, including during zoom.
function createStoryBubble(map) {
  const frame = map.getContainer().closest(".at-map-frame");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const card = document.createElement("section");
  card.id = "story-bubble";
  card.hidden = true;
  card.innerHTML = `
    <div class="bubble-body">
      <strong class="bubble-date"></strong>
      <h3 id="bubble-title"></h3>
      <p></p>
      <button type="button" class="bubble-read">Read full story</button>
      <button type="button" class="bubble-close" aria-label="Close story preview">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg>
      </button>
    </div>`;
  const record = document.querySelector(".at-record");
  const storyClose = record.querySelector("#story-close");
  card.append(record);
  frame.append(card);
  const close = card.querySelector(".bubble-close");
  const body = card.querySelector(".bubble-body");
  let anchor;
  let pinned = false;
  let restoring = false;
  let leaveTimer;
  let closing;
  function cancelClose() {
    clearTimeout(leaveTimer);
    closing?.cancel();
    closing = null;
  }
  function dismiss(restore = false) {
    cancelClose();
    const old = anchor;
    old?.setAttribute("aria-expanded","false");
    anchor = null;
    pinned = false;
    card.hidden = true;
    card.classList.remove("full-story");
    record.hidden = true;
    if (restore && old?.isConnected) {
      restoring = true;
      old.focus({preventScroll:true});
      restoring = false;
    }
  }
  function retract(restore = false) {
    if (!anchor || reducedMotion.matches) return dismiss(restore);
    if (closing) return;
    const bounds = card.getBoundingClientRect();
    const point = anchor.getBoundingClientRect();
    const dx = point.left + point.width / 2 - bounds.left - bounds.width / 2;
    const dy = point.top + point.height / 2 - bounds.top - bounds.height / 2;
    closing = card.animate([
      {transform:"scale(1)",opacity:1},
      {transform:`translate(${dx}px,${dy}px) scale(.12,.18)`,opacity:0,borderRadius:"50%"}
    ], {duration:165,easing:"cubic-bezier(.5,0,.7,.3)",fill:"forwards"});
    closing.onfinish = () => dismiss(restore);
  }
  function leave() {
    if (!pinned) leaveTimer = setTimeout(() => retract(), 110);
  }
  function show(target, rec, expand, from) {
    if (!target) return;
    cancelClose();
    if (anchor === target && pinned === expand) return;
    anchor = target;
    record.hidden = true;
    card.classList.remove("full-story");
    pinned = expand;
    target.setAttribute("aria-expanded", String(expand));
    card.classList.toggle("expanded", expand);
    card.setAttribute("role", expand ? "dialog" : "tooltip");
    card.setAttribute("aria-labelledby", "bubble-title");
    card.querySelector(".bubble-date").textContent = rec.date || rec.year;
    card.querySelector("h3").textContent = rec.title;
    card.querySelector("p").textContent = rec.text.match(/^.*?[.!?](?=\s|$)/u)?.[0] || rec.text;
    card.hidden = false;
    card.scrollTop = 0;
    const frameRect = frame.getBoundingClientRect();
    const marker = target.getBoundingClientRect();
    const x = marker.left - frameRect.left + marker.width / 2;
    const y = marker.top - frameRect.top + marker.height / 2;
    const w = card.offsetWidth, h = card.offsetHeight;
    const fit = (value,max) => Math.max(9, Math.min(value, max - 9));
    let left = x - w / 2;
    let top = y - 23 - h;
    // Flip at the edges and prefer a side placement over hiding the point.
    if (top < 9) {
      if (y + h + 32 <= frameRect.height) top = y + 23;
      else {
        top = y - h / 2;
        if (frameRect.width - x > w + 32) left = x + 23;
        else if (x > w + 32) left = x - w - 23;
      }
    }
    // Leave the zoom controls clear on touch screens.
    if (expand && frameRect.width < 390) {
      left = 10;
      if (top < 55) top = frameRect.height - h - 10;
    }
    left = fit(left, frameRect.width - w);
    top = fit(top, frameRect.height - h);
    if (top < 136) left = Math.min(left,Math.max(9,frameRect.width - w - 56));
    card.style.left = left + "px";
    card.style.top = top + "px";
    card.getAnimations().forEach(a => a.cancel());
    body.getAnimations().forEach(a => a.cancel());
    if (reducedMotion.matches) return;
    // Start at the real size and centre of the preview, even when the card flips.
    const dx = (from ? from.left - frameRect.left + from.width / 2 : x) - left - w / 2;
    const dy = (from ? from.top - frameRect.top + from.height / 2 : y) - top - h / 2;
    card.animate([
      {transform: `translate(${dx}px,${dy}px) scale(${(from?.width || 14)/w},${(from?.height || 14)/h})`, borderRadius:"50%", opacity:from ? 1 : 0.3},
      {transform:"scale(1.025,1.04)",borderRadius:"24px 30px 26px 22px",opacity:1,offset:.7},
      {transform:"scale(.997,.994)",offset:.89},
      {transform:"scale(1)",borderRadius:"20px",opacity:1}
    ], {duration:expand?410:270,easing:"cubic-bezier(.2,.7,.28,1)"});
    body.animate([{opacity:0},{opacity:1}],{delay:expand?90:55,duration:150,fill:"backwards"});
  }
  function bind(node, rec, select) {
    node.setAttribute("aria-haspopup","dialog");
    node.setAttribute("aria-expanded","false");
    node.setAttribute("aria-controls",card.id);
    node.addEventListener("pointerenter", e => {
      if (!pinned && e.pointerType !== "touch") show(node, rec, false);
    });
    node.addEventListener("pointerleave",leave);
    node.addEventListener("focus",() => {
      if (!pinned && !restoring && node.matches(":focus-visible")) show(node,rec,false);
    });
    node.addEventListener("blur",leave);
    function open(keyboard) {
      if (pinned && anchor === node) return retract(keyboard);
      const from = anchor === node && !card.hidden ? card.getBoundingClientRect() : null;
      // Selecting a story redraws the markers. Anchor to the replacement.
      show(select(),rec,true,from);
      if (keyboard) close.focus({preventScroll:true});
    }
    node.addEventListener("keydown", e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      e.stopPropagation();
      open(true);
    });
    node.addEventListener("click", e => {
      e.stopPropagation();
      open(e.detail === 0);
    });
  }
  card.addEventListener("pointerenter", () => { if (!pinned) cancelClose(); });
  card.addEventListener("pointerleave", leave);
  card.addEventListener("click", () => { if (!pinned) anchor?.click(); });
  close.addEventListener("click", () => retract(true));
  function story() {
    const from = !card.hidden ? card.getBoundingClientRect() : null;
    cancelClose();
    anchor = frame.querySelector(".at-selected") || map.getContainer();
    anchor.setAttribute("aria-expanded","true");
    pinned = true;
    card.classList.add("expanded","full-story");
    card.setAttribute("role","dialog");
    card.setAttribute("aria-labelledby","at-record-title");
    record.hidden = false;
    card.hidden = false;
    card.scrollTop = 0;
    const frameRect = frame.getBoundingClientRect();
    const bounds = anchor.getBoundingClientRect();
    const w = card.offsetWidth;
    const x = bounds.left + bounds.width / 2 - frameRect.left;
    const rightFits = x + 26 + w < frameRect.width - 12;
    const leftFits = x - 26 - w > 12;
    const left = rightFits ? x+26 : leftFits ? x-26-w : (frameRect.width - w)/2;
    card.style.left = left + "px";
    card.style.top = Math.max(10,(frameRect.height - card.offsetHeight)/2) + "px";
    card.getAnimations().forEach(animation => animation.cancel());
    if (!reducedMotion.matches) {
      const dest = card.getBoundingClientRect();
      const dx = from ? from.left + from.width/2 - dest.left - w/2 : 0;
      const dy = from ? from.top + from.height/2 - dest.top - dest.height/2 : 10;
      card.animate([
        {opacity:.45,transform:`translate(${dx}px,${dy}px) scale(${from ? Math.min(1,from.width/w) : .94})`},
        {opacity:1,transform:"scale(1.015)",offset:.78},
        {opacity:1,transform:"scale(1)"}
      ],{duration:350,easing:"cubic-bezier(.2,.76,.3,1)"});
    }
    document.getElementById("at-record-title").focus({preventScroll:true});
    if (frameRect.bottom < 110 || frameRect.top > innerHeight - 110) {
      frame.scrollIntoView({block:"nearest",behavior:reducedMotion.matches?"instant":"smooth"});
    }
  }
  card.querySelector(".bubble-read").addEventListener("click",story);
  storyClose.addEventListener("click", () => dismiss(true));
  // Keep the reader inside the map when a source question or nearby list grows.
  new ResizeObserver(() => {
    if (!record.hidden) card.style.top = Math.max(10,(frame.clientHeight-card.offsetHeight)/2) + "px";
  }).observe(card);
  record.querySelectorAll("details").forEach(section => {
    section.addEventListener("toggle", () => {
      if (record.hidden || !section.open) return;
      const distance = section.getBoundingClientRect().bottom - card.getBoundingClientRect().bottom;
      if (distance > 0) card.scrollBy({top:distance+16,behavior:reducedMotion.matches?"instant":"smooth"});
    });
  });
  document.addEventListener("keydown", e => {
    if (!card.hidden && e.key === "Escape") record.hidden ? retract(pinned) : dismiss(true);
  });
  function outside(e) {
    if (!card.hidden && !card.contains(e.target) && !anchor?.contains(e.target)) dismiss();
  }
  document.addEventListener("pointerdown", outside, true);
  document.addEventListener("focusin", outside);
  map.on("movestart resize", () => dismiss());
  return {bind, dismiss, story};
}
