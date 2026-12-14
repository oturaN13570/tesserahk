(() => {
  "use strict";
  const el = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const currentYear = new Date().getFullYear();
  const hk = [22.296,114.166];
  const commonBounds = [[22.191,114.039],[22.407,114.283]];
  const spaceBounds = [[22.16,113.94],[22.42,114.31]];
  const lands = '<a href="https://data.gov.hk/en-data/dataset/hk-landsd-openmap-historical-maps">Historical maps</a> © Government of the Hong Kong SAR, Lands Department, via DATA.GOV.HK. <a href="https://data.gov.hk/en/terms-and-conditions">Terms of use</a>.';
  const belcher = 'Edward Belcher, <a href="https://commons.wikimedia.org/wiki/File:Hong_Kong_Map_made_by_Edward_Belcher_in_1841.jpg">1841 Hong Kong survey</a>, public domain.';
  const weld = 'NASA, USGS and South Dakota State University. <a href="https://doi.org/10.5067/MEaSUREs/GWELD/GWELDYR.031">Global Web-Enabled Landsat Data v3.1</a> via NASA GIBS.';
  const hls = 'Contains modified Copernicus Sentinel data (2018 and 2025). <a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/">Sentinel-2 Level-2A</a>, 10-metre true colour, via Element 84 Earth Search.';
  const regional = '<a href="https://www.naturalearthdata.com/about/terms-of-use/">Natural Earth</a>, public-domain land outlines.';
  const sheets = [
    {year:1841,file:"chart-1841",bounds:[[22.167367,114.048097],[22.347270,114.308748]],title:"Belcher’s survey",detail:"This 1841 survey locates Hong Kong Island and nearby waters. The chart was aligned approximately using offshore islands. Its positions may differ from modern surveys by several hundred metres.",credit:belcher},
    {year:1889,file:"chart-1889",bounds:[[22.264,114.126],[22.303,114.193]],underlay:1841,title:"City of Victoria",detail:"The 1889 town plan covers the north shore of Hong Kong Island. The lighter surrounding chart is Belcher’s 1841 survey.",credit:lands+" "+belcher},
    {year:1927,file:"chart-1927",bounds:commonBounds,title:"Hong Kong survey",detail:"This 1927 survey records the shape of Victoria Harbour, the Kowloon Peninsula and Hong Kong Island. Its printed labels preserve place names in use when the sheet was made.",credit:lands},
    {year:1957,file:"chart-1957",bounds:commonBounds,title:"Hong Kong survey",detail:"The 1957 survey shows a post-war harbour. Look east of Kowloon for the airfield and west for Stonecutters Island, then compare the shapes in the later satellite views.",credit:lands},
    {year:1970,file:"chart-1970",bounds:[[22.286,114.131],[22.351,114.217]],underlay:1957,title:"Kowloon Peninsula",detail:"The detailed 1970 Kowloon sheet covers the peninsula. The lighter surrounding map is the 1957 Hong Kong survey.",credit:lands},
    {year:1990,file:"earth-1990",bounds:spaceBounds,title:"Landsat composite",detail:"This 30-metre annual composite combines satellite observations from December 1989 to November 1990. Compare the western edge of Kowloon with the next satellite sheet to find land added to the harbour.",credit:weld},
    {year:2000,file:"earth-2000",bounds:spaceBounds,title:"Landsat composite",detail:"This 30-metre annual composite combines satellite observations from December 1999 to November 2000. West Kowloon’s reclaimed land extends beyond the shoreline visible in the 1990 composite.",credit:weld},
    {year:2018,file:"earth-2018",bounds:spaceBounds,title:"Sentinel-2 image",detail:"Sentinel-2 captured this view on 21 March 2018. Sunlight, water colour and haze can change between images even when the shoreline stays in the same place.",credit:hls},
    {year:2025,file:"earth-2025",bounds:spaceBounds,title:"Sentinel-2 image",detail:"This satellite view was captured on 9 December 2025. Compare the two sides of Victoria Harbour with the 1841 chart to see how much of today’s waterfront was once water.",credit:hls}
  ];
  const footprints = '<svg viewBox="0 0 20 24" aria-hidden="true"><g transform="rotate(-17 6 10)"><ellipse cx="6" cy="7" rx="3" ry="5"/><ellipse cx="6.1" cy="14" rx="2.4" ry="2.1"/></g><g transform="rotate(15 14 16)"><ellipse cx="14" cy="13" rx="3" ry="5"/><ellipse cx="14" cy="20" rx="2.4" ry="2.1"/></g></svg>';
  const areaMark = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="5" fill="currentColor"/></svg>';
  const getGroup = key => Object.hasOwn(atlasGroups,key) ? key : "mainland";
  let group = getGroup(params.get("group"));
  const groupData = () => atlasGroups[group];
  const clampYear = y => Math.min(currentYear, Math.max(groupData().start, Math.trunc(y)));
  let year = clampYear(params.has("year") && Number.isFinite(+params.get("year")) ? +params.get("year") : Math.max(groupData().start,1949));
  let view = ["region","harbour"].includes(params.get("view")) ? params.get("view") : "survey";
  let perspective = params.get("camera") === "plan" ? "plan" : "oblique";
  let selected = 0;
  let lastSheet = "";
  const requestedMix=params.get("compare");
  let compareActive=requestedMix!==null && /^\d{1,3}$/.test(requestedMix) && Number(requestedMix)<=100;
  let mix=compareActive?Number(requestedMix):50;
  let compareLayer=null;
  let compareEdition=null;
  const planBounds = [[22.273132614,114.129976301],[22.312867386,114.194023699]];
  let cameraReady = false;
  let cameraCenter = null;
  let resizing = false;

  const map = L.map("at-map", {
    center:hk, zoom:12.5, minZoom:2.5, maxZoom:15, zoomSnap:.25, zoomDelta:1,
    maxBounds:[[-40,32],[76,178]], maxBoundsViscosity:.7, scrollWheelZoom:false,
    attributionControl:false, zoomControl:false, preferCanvas:true
  });
  map.createPane("paper");
  map.getPane("paper").style.zIndex=370;
  map.createPane("survey");
  map.getPane("survey").style.zIndex=390;
  map.createPane("comparison");
  map.getPane("comparison").style.zIndex=395;
  map.getPane("comparison").style.pointerEvents="none";
  L.control.scale({imperial:false,position:"bottomright",maxWidth:75}).addTo(map);
  L.polygon(atlasLand.map(ring=>[ring]),{pane:"paper", weight:.7, color:"#899687",fillColor:"#dce0c7", fillOpacity:1, interactive:false}).addTo(map);
  const bubble = createStoryBubble(map);
  const sheetLayers = L.layerGroup().addTo(map);
  const marks = L.layerGroup().addTo(map);
  const paths = L.layerGroup().addTo(map);
  const labels = L.layerGroup().addTo(map);
  const modernLabels = createAtlasLabels(map, el("at-labels"), params);
  const existingRecords = () => groupData().records.filter(rec=>rec.year<=year);
  const actualSheet = () => sheets.filter(s=>s.year<=year).at(-1) || sheets[0];
  const modernSheet=sheets.at(-1);
  const activeRec = () => groupData().records[selected];
  const local = () => map.getZoom()>=9.5;
  const isOblique = () => view==="harbour" && perspective==="oblique";
  const icon = (html, className, size) => L.divIcon({html,className,iconSize:[size,size],iconAnchor:[size/2,size/2]});
  const places = [
    [35,102,"CHINA"],[24,79,"INDIA"],[30,68,"PAKISTAN"],[28.4,83,"NEPAL"],[34,133,"JAPAN"],
    [9.2,125,"PHILIPPINES"],[-3,113,"INDONESIA"],[14,102,"THAILAND"],[26,89.8,"BANGLADESH"],
    [19.1,96,"MYANMAR"],[13,108,"VIETNAM"],[44,102,"MONGOLIA"],[24.1,121.4,"TAIWAN"],
    [22.75,113.17,"Pearl River Delta"],[22.28,114.15,"Hong Kong"],[23.13,113.26,"Guangzhou"],
    [22.54,114.04,"Shenzhen"],[22.198,113.54,"Macao"]
  ];

  function showLocal() {
    const edition = actualSheet().year;
    // These detail sheets cover a single shore. Frame their waterfront
    // alongside the harbour so the student can see the join with the base.
    if (edition === 1970 || edition === 1889) {
      const waterfront = edition === 1970
        ? [[22.280,114.151],[22.319,114.186]]
        : [[22.277,114.137],[22.297,114.175]];
      map.fitBounds(waterfront, {paddingTopLeft:[12,12], paddingBottomRight:[12,52], maxZoom:14, animate:false});
      return;
    }
    // Keep the chart itself across the full frame on wide screens. Leaflet's
    // default bounds fit can otherwise leave two large strips of locator map.
    const bounds = L.latLngBounds(actualSheet().bounds);
    const radius = Math.min(hk[1] - bounds.getWest(),bounds.getEast() - hk[1]);
    const widthZoom = Math.log2(map.getSize().x * 360 / (512 * radius));
    const centreZoom = map.getBoundsZoom(L.latLngBounds([[22.258,114.096],[22.337,114.226]]),false,[20,25]);
    map.setView(hk, Math.max(11.5,centreZoom,Math.ceil(widthZoom*4)/4), {animate:false});
  }
  function showRegion() {
    const points = [hk,...groupData().routes.filter(r=>r.year<=year).map(r=>r.from),...existingRecords().map(r=>r.pos)];
    if(points.every(([lat,lng])=>Math.abs(lat-hk[0])<3 && Math.abs(lng-hk[1])<3))points.push([27.5,107],[19,119]);
    map.fitBounds(points,{padding:[42,44],maxZoom:6,animate:false});
  }
  function showPlan() {
    const bounds = L.latLngBounds(planBounds);
    map.setView(bounds.getCenter(), Math.min(15,map.getBoundsZoom(bounds,true)), {animate:false});
  }
  function chooseView(next) {
    if(!["survey","region","harbour"].includes(next))return;
    view=next;
    if(view==="harbour")perspective="oblique";
    el("at-layer").value=view;
    if(view==="region")showRegion();
    else if(view==="survey")showLocal();
    refresh();
  }
  function centerLocalRecord(pos, zoom) {
    const sheet = actualSheet();
    const base = sheets.find(item => item.year === sheet.underlay) || sheet;
    if (view === "survey" && !L.latLngBounds(base.bounds).contains(pos)) {
      // Keep the harbour in view for boundary stories beyond the historical sheet.
      map.fitBounds([hk,pos], {paddingTopLeft:[26,72],paddingBottomRight:[26,48],maxZoom:11,animate:false});
    } else {
      map.setView(pos,zoom,{animate:false});
    }
  }
  function fitRecord(record) {
    if(isOblique())return;
    if(!map.getBounds().pad(-.08).contains(record.pos)) {
      const nearHK=L.latLng(record.pos).distanceTo(hk)<65000;
      if(!nearHK || view==="region"){view="region";el("at-layer").value=view;showRegion();}
      else{
        if(view==="harbour" && !L.latLngBounds(planBounds).contains(record.pos)){view="survey";el("at-layer").value=view;}
        centerLocalRecord(record.pos,Math.max(11.75,map.getZoom()));
      }
    }
  }
  function readRecord(index, focusMap=false) {
    selected=index;
    const rec=activeRec();
    if(rec.year>year)year=rec.year;
    if(focusMap)fitRecord(rec);
    refresh();
  }
  function goToRecord(index) {
    const rec=Number.isInteger(index) && groupData().records[index];
    if(!rec)return;
    year=rec.year;
    if (view==="harbour") chooseView("survey");
    readRecord(index,true);
    bubble.story();
  }
  function showStory() {
    const rec=activeRec();
    const nearby = el("at-nearby");
    if (nearby.dataset.story !== rec.id) {
      nearby.dataset.story = rec.id;
      nearby.open = false;
      const list = nearby.querySelector("div");
      list.replaceChildren();
      groupData().records.forEach((other, index) => {
        if (index === selected || L.latLng(rec.pos).distanceTo(other.pos) > 650) return;
        const link = document.createElement("button");
        link.type = "button";
        link.textContent = (other.date || other.year) + " · " + other.title;
        link.addEventListener("click", () => {
          goToRecord(index);
          el("at-record-title").focus({preventScroll:true});
        });
        list.append(link);
      });
      nearby.hidden = !list.childElementCount;
      nearby.querySelector("summary").textContent = "Nearby stories (" + list.childElementCount + ")";
    }
    el("at-community-label").textContent=groupData().label;
    el("at-record-date").textContent=rec.date || rec.year;
    const heading = el("at-record-title");
    if (heading.textContent !== rec.title) heading.closest(".at-record").scrollTop = 0;
    heading.textContent = rec.title;
    el("at-record-place").textContent=rec.place;
    el("at-record-text").textContent=rec.text;
    el("at-source").href=rec.url;
    el("at-source").textContent=rec.source;
    const sourceBlock = el("at-source").parentElement;
    sourceBlock.querySelectorAll(".at-extra-source").forEach(a => a.remove());
    for (const [title, url] of rec.references || []) {
      const link = document.createElement("a");
      link.className = "at-source-link at-extra-source";
      link.textContent = title;
      link.href = url;
      sourceBlock.append(link);
    }
    el("at-record-select").value=selected;
  }
  function setupControls() {
    const select=el("at-record-select");
    select.replaceChildren(...groupData().records.map((rec,i)=>new Option((rec.date || rec.year)+" · "+rec.title,i)));
    const slider=el("at-year");
    slider.min=groupData().start;
    slider.max=currentYear;
    el("at-min").textContent=slider.min;
    el("at-mid").textContent=Math.round((groupData().start+currentYear)/2);
    el("at-max").textContent=currentYear;
    document.querySelectorAll("[data-group]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.group===group)));
    document.querySelector(".atlas-page").style.setProperty("--trace-color",groupData().color);
    el("at-layer").value=view;
  }
  function setYear(next,center=false) {
    year=clampYear(next);
    selected=existingRecords().length-1;
    if(center && view!=="region")fitRecord(activeRec());
    refresh();
  }
  function switchGroup(next) {
    group=getGroup(next);
    setupControls();
    year=clampYear(year);
    selected=existingRecords().length-1;
    if(view==="region")showRegion();
    else if(view==="survey")showLocal();
    refresh();
  }
  function overlay(s,opacity=1) {
    const layer = L.imageOverlay("media/atlas/"+s.file+".webp",s.bounds,{pane:"survey",opacity,interactive:false});
    if (s.year >= 1990) layer.options.className = "at-satellite";
    layer.once("load",()=>layer.getElement().classList.add("at-scan-loaded"));
    return layer.addTo(sheetLayers);
  }
  // Both raster sources are aligned to Web Mercator. The historical sheet’s
  // alpha masks the modern image so its transparent margins remain uncovered.
  function createComparison(s) {
    const ns="http://www.w3.org/2000/svg";
    const make=(tag,attrs)=>{
      const node=document.createElementNS(ns,tag);
      for(const [name,value] of Object.entries(attrs))node.setAttribute(name,value);
      return node;
    };
    const extent=L.latLngBounds(modernSheet.bounds);
    const historic=L.latLngBounds(s.bounds);
    const origin=map.project(extent.getNorthWest(),12);
    const size=map.project(extent.getSouthEast(),12).subtract(origin);
    const topLeft=map.project(historic.getNorthWest(),12).subtract(origin);
    const bottomRight=map.project(historic.getSouthEast(),12).subtract(origin);
    const svg=make("svg",{viewBox:"0 0 "+size.x+" "+size.y,preserveAspectRatio:"none","aria-hidden":"true"});
    const defs=make("defs",{});
    const mask=make("mask",{id:"at-comparison-mask",maskUnits:"userSpaceOnUse",x:0,y:0,width:size.x,height:size.y,style:"mask-type:alpha"});
    mask.append(make("image",{href:"media/atlas/"+s.file+".webp",x:topLeft.x,y:topLeft.y,width:bottomRight.x-topLeft.x,height:bottomRight.y-topLeft.y,preserveAspectRatio:"none"}));
    defs.append(mask);svg.append(defs);
    svg.append(make("image",{href:"media/atlas/"+modernSheet.file+".webp",x:0,y:0,width:size.x,height:size.y,preserveAspectRatio:"none",mask:"url(#at-comparison-mask)"}));
    return L.svgOverlay(svg,extent,{pane:"comparison",className:"at-comparison-image",opacity:mix/100,interactive:false});
  }
  function setupComparison() {
    const mount=el("at-compare-mount");
    if(!mount)return;
    mount.innerHTML='<label class="at-compare-switch"><input type="checkbox" id="at-compare-on"><span>Compare 2025</span></label><div class="at-compare-settings" id="at-compare-settings" hidden><div class="at-compare-blend"><span id="at-compare-start"></span><input id="at-compare-range" type="range" min="0" max="100" step="1" value="50" aria-label="Opacity of the 2025 satellite image" aria-describedby="at-compare-hint"><span>2025</span></div><span id="at-compare-hint"></span></div>';
    el("at-compare-on").addEventListener("change",e=>{compareActive=e.target.checked;refresh();});
    el("at-compare-range").addEventListener("input",e=>{
      mix=Number(e.target.value);
      progress(e.target);
      compareLayer?.setOpacity(mix/100);
      e.target.setAttribute("aria-valuetext",mix+" percent 2025 satellite image");
      syncAddress();
    });
  }
  function hasVisibleCoverage(s) {
    if(!map.getBounds().overlaps(s.bounds))return false;
    if(s.year!==1889)return true;
    // This rectified town plan occupies a tilted strip inside its raster.
    const bounds=L.latLngBounds(s.bounds);
    const nw=map.project(bounds.getNorthWest(),12);
    const size=map.project(bounds.getSouthEast(),12).subtract(nw);
    const perimeter=[[0,269],[.25,326],[.5,387],[.75,453],[1,520],[1,1164],[.75,1105],[.5,1038],[.25,974],[0,917]];
    const points=perimeter.map(([x,y])=>nw.add(L.point(x*size.x,y/1164*size.y)));
    const screen=L.bounds(map.project(map.getBounds().getNorthWest(),12),map.project(map.getBounds().getSouthEast(),12));
    return L.PolyUtil.clipPolygon(points,screen).length>2;
  }
  function updateComparison(s) {
    const mount=el("at-compare-mount");
    if(!mount)return false;
    const allowed=view==="survey" && local() && s!==modernSheet && hasVisibleCoverage(s) && hasVisibleCoverage(modernSheet);
    mount.hidden=!allowed;
    const visible=allowed && compareActive;
    el("at-compare-on").checked=visible;
    el("at-compare-settings").hidden=!visible;
    if(!visible || compareEdition!==s.year){
      if(compareLayer)compareLayer.remove();
      compareLayer=null;
      compareEdition=null;
    }
    if(visible){
      if(!compareLayer){compareLayer=createComparison(s).addTo(map);compareEdition=s.year;}
      el("at-compare-start").textContent=String(s.year);
      el("at-compare-range").value=mix;
      el("at-compare-range").setAttribute("aria-valuetext",mix+" percent 2025 satellite image");
      const early=s.year===1841 || s.year===1889;
      el("at-compare-hint").textContent=s.year===1841
        ? (year===1840?"1840 is shown on an 1841 survey. ":"")+"The 1841 alignment is approximate by several hundred metres."
        : early?"Follow the Central shoreline within the 1889 town plan.":"Look for the change along Kowloon’s western shore.";
    }
    return visible;
  }
  function updateSheets() {
    const s=actualSheet();
    const era=window.tesseraEraForYear(year);
    const key=view==="harbour" ? "harbour-"+perspective : (view==="survey"&&local()?s.year:"region");
    if(key!==lastSheet){
      lastSheet=key;
      sheetLayers.clearLayers();
      if(view==="survey" && local()){
        if(s.underlay)overlay(sheets.find(other=>other.year===s.underlay),.72);
        overlay(s);

      }
    }
    const comparing=updateComparison(s);
    document.querySelector(".at-map-label").hidden=isOblique();
    el("at-oblique").hidden=!isOblique();
    el("at-map").inert=view==="harbour";
    el("at-legend").hidden=view==="harbour";
    const hasRoutes=view!=="harbour" && !local() && groupData().routes.some(r=>r.year<=year);
    el("at-legend").innerHTML='<span class="at-legend-mark">'+footprints+'</span> Place <span class="at-legend-mark area">'+areaMark+'</span> Area record'+(hasRoutes?' <span class="at-keyline"></span> Regional link':'');
    document.querySelector(".at-map-tools").hidden=view==="harbour";
    el("at-camera").hidden=view!=="harbour";
    el("open-city-model").hidden=view!=="harbour";
    el("at-camera").textContent=perspective==="oblique"?"From above":"Panorama";
    if(view==="harbour"){
      el("at-map-title").textContent="Victoria Harbour";
      el("at-map-edition").textContent=era.label;
    } else if(view==="region" || !local()){
      el("at-map-title").textContent="Regional routes";
      el("at-map-edition").textContent="Present-day locator";
      el("at-sheet-note").textContent="Present-day coastlines and location names help place the records across Asia. Each regional link appears by its first supporting record in the atlas. That date can be later than the journey itself.";
      el("at-sheet-credit").innerHTML=regional;
    } else {
      const underlay=sheets.find(sheet=>sheet.year===s.underlay);
      const shown=hasVisibleCoverage(s)?s:underlay && hasVisibleCoverage(underlay)?underlay:null;
      el("at-map-title").textContent=shown?shown.title:"Regional map";
      el("at-map-edition").textContent=shown?shown.year:"Present day";
      if (shown === s && underlay) el("at-map-edition").textContent = s.year + " detail · " + underlay.year + " base";
      el("at-sheet-note").textContent=(year===1840?"The earliest available sheet here is from 1841. ":"")+s.detail+" The sheet date stays visible between editions. Outside a sheet’s coverage, the atlas uses a present-day locator.";
      el("at-sheet-credit").innerHTML=s.credit+" "+regional;
      if(comparing){
        el("at-map-edition").textContent=s.year+" sheet / 2025 satellite image";
        el("at-sheet-credit").innerHTML=s.credit+" "+(s.credit===hls?"":hls+" ")+regional;
      }
    }
    window.tesseraUpdateHarbour(view==="harbour",year);
    el("at-zoom-in").disabled=map.getZoom()>=map.getMaxZoom();
    el("at-zoom-out").disabled=map.getZoom()<=map.getMinZoom();
  }
  function updateLabels() {
    modernLabels.draw(view === "survey" && local(), actualSheet().year >= 1990 || !!compareLayer, existingRecords(), selected);
  }
  function wireMarker(marker, index, focusKey, label) {
    const node=marker.getElement();
    node.setAttribute("aria-label",label);
    node.dataset.focusKey=focusKey;
    node.removeAttribute("title");
    const rec = groupData().records[index];
    bubble.bind(node, rec, () => {
      readRecord(index);
      return el("at-map").querySelector('[data-focus-key="' + focusKey + '"]') ||
             el("at-map").querySelector(".at-selected");
    });
  }
  function addFootprint(pos, index, isSelected) {
    const rec=groupData().records[index];
    const isArea=rec.scope==="area";
    const label=(rec.date||rec.year)+" · "+rec.title+(isArea?" · area record, representative location":" · documented place");
    const html='<span class="at-foot">'+(isArea?areaMark:footprints)+'</span>';
    const marker=L.marker(pos,{icon:icon(html,"at-marker"+(isArea?" at-area-marker":"")+(isSelected?" at-selected":""),isSelected?35:27),title:label,alt:label,keyboard:true,zIndexOffset:isSelected?1200:index});
    marker.addTo(marks);
    wireMarker(marker,index,"record-"+index,label);
  }
  function curvedRoute(a,b) {
    const lift=Math.max(0.04,Math.abs(a[1]-b[1])*.09);
    return Array.from({length:49},(_,i)=>{
      const t=i/48;
      return [a[0]+(b[0]-a[0])*t+lift*4*t*(1-t),a[1]+(b[1]-a[1])*t];
    });
  }
  function drawMap() {
    updateLabels();
    bubble.dismiss();
    marks.clearLayers();paths.clearLayers();labels.clearLayers();
    if(view==="harbour")return;
    const zoom=map.getZoom();
    const routes=groupData().routes.filter(route=>route.year<=year);
    const occupied=existingRecords().map(r=>map.project(r.pos,zoom)).concat(routes.map(r=>map.project(r.from,zoom)));
    if(!local() || view==="region"){
      places.forEach(([lat,lng,name],i)=>{
        const city=i>=12;
        if(city ? zoom<7.5 || zoom>=12 : zoom>=6.5)return;
        const point=map.project([lat,lng],zoom);
        if(occupied.some(p=>Math.abs(p.x-point.x)<96 && Math.abs(p.y-point.y)<41))return;
        occupied.push(point);
        L.marker([lat,lng],{icon:L.divIcon({className:"at-region-label"+(city?" place":""),html:name,iconSize:[120,20],iconAnchor:[60,8]}),keyboard:false,interactive:false}).addTo(labels);
      });
    }
    if(view!=="harbour" && !local()){
      routes.forEach((route,routeIndex)=>{
        const line=curvedRoute(route.from,hk);
        L.polyline(line,{color:groupData().color,weight:2,dashArray:"5 6",opacity:.85,interactive:false}).addTo(paths);
        if(zoom<9.5){
          const originPoint=map.project(route.from,zoom);
          const length=originPoint.distanceTo(map.project(hk,zoom));
          const nearbyOrigin=routes.slice(0,routeIndex).some(r=>originPoint.distanceTo(map.project(r.from,zoom))<90);
          const direction=length<110?"left":nearbyOrigin?"bottom":"top";
          const offset=direction==="left"?[-5,0]:direction==="bottom"?[0,5]:[0,-5];
          L.circleMarker(route.from,{radius:4,color:groupData().color,weight:1.5,fillColor:"#fcf8e9",fillOpacity:1,interactive:false}).bindTooltip(route.name,{permanent:true,direction,className:"at-origin-label",offset}).addTo(paths);
          const index=groupData().records.findLastIndex(rec=>rec.year<=(route.recordYear||route.year));
          if(index>=0 && length>=95){
            const angle=Math.atan2(hk[1]-route.from[1],hk[0]-route.from[0])*180/Math.PI;
            const rec=groupData().records[index];
            for(const fraction of (length>=220?[.32,.68]:[.5])){
              const label=route.name+" link · "+(rec.date||rec.year)+" · "+rec.title;
              const step=L.marker(line[Math.round(fraction*48)],{icon:icon('<span style="display:block;transform:rotate('+angle+'deg)">'+footprints+'</span>',"at-route-step",19),title:label,alt:label,keyboard:true}).addTo(marks);
              wireMarker(step,index,"route-"+routeIndex+"-"+Math.round(fraction*100),label);
            }
          }
        }
      });
    }
    // Keep a shared site on its actual coordinates and offer nearby dates in the story panel.
    const plotted = [];
    const visible = existingRecords();
    const order = [selected, ...visible.map((_,i) => i).reverse().filter(i => i !== selected)];
    for (const i of order) {
      const rec = visible[i];
      const point = map.project(rec.pos, zoom);
      if (local() && plotted.some(p => p.point.distanceTo(point) < 28 &&
          L.latLng(p.pos).distanceTo(rec.pos) <= 650)) continue;
      plotted.push({point, pos:rec.pos});
      addFootprint(rec.pos, i, i === selected);
    }
  }
  function syncAddress() {
    const url=new URL(location.href);
    modernLabels.sync(url);
    url.searchParams.set("group",group);url.searchParams.set("year",year);
    url.searchParams.set("record",activeRec().id);
    if(view==="survey")url.searchParams.delete("view");else url.searchParams.set("view",view);
    if(view==="harbour" && perspective==="plan")url.searchParams.set("camera","plan");else url.searchParams.delete("camera");
    if(view==="harbour")url.searchParams.set("era",window.tesseraEraForYear(year).year);
    else url.searchParams.delete("era");
    if(!isOblique()){
      const {lat,lng}=cameraCenter || map.getCenter();
      url.searchParams.set("map",[+lat.toFixed(5),+lng.toFixed(5),map.getZoom()].join(","));
    }else url.searchParams.delete("map");
    if(compareLayer)url.searchParams.set("compare",mix);else url.searchParams.delete("compare");
    try{history.replaceState(null,"",url);}catch{/* Direct local files can restrict URL replacement. */}
  }
  function announce() {
    document.dispatchEvent(new CustomEvent("atlas:change",{detail:{group,year,index:selected,view,edition:actualSheet().year}}));
  }
  function refresh() {
    el("at-year").value=year;
    el("at-year-readout").value=year;
    progress(el("at-year"));
    progress(el("at-compare-range"));
    updateSheets();drawMap();showStory();syncAddress();announce();
  }
  function progress(input) {
    const fraction=(Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min));
    input.style.setProperty("--fill",100*fraction+"%");
  }
  const timelinePlay=el("at-play");
  let playback=0;
  function setPlaying(active){
    clearInterval(playback);
    playback=0;
    timelinePlay.classList.toggle("playing",active);
    timelinePlay.title=(active?"Pause":"Play")+" migration timeline";
    timelinePlay.setAttribute("aria-label",timelinePlay.title);
    if(!active)return;
    bubble.dismiss();
    if(year===currentYear)setYear(groupData().start);
    playback=setInterval(()=>{
      if(view==="harbour" || document.hidden)return setPlaying(false);
      setYear(year+1);
      if(year>=currentYear)setPlaying(false);
    },Math.max(185,Math.min(470,32000/(currentYear-groupData().start))));
  }
  const pauseMigration=()=>{if(playback)setPlaying(false)};
  timelinePlay.addEventListener("click",()=>setPlaying(!playback));
  document.addEventListener("pointerdown",event=>{if(!timelinePlay.contains(event.target))pauseMigration()},true);
  document.addEventListener("keydown",event=>{if(!timelinePlay.contains(event.target)||event.key==="Escape")pauseMigration()},true);
  for(const name of ["atlas:go-record","atlas:set-view","visibilitychange"])document.addEventListener(name,pauseMigration);
  el("at-year").addEventListener("input",pauseMigration);
  document.addEventListener("atlas:go-record",event=>goToRecord(event.detail));
  document.addEventListener("atlas:set-view",event=>chooseView(event.detail));
  el("at-layer").addEventListener("change",e=>chooseView(e.target.value));
  document.querySelectorAll("[data-group]").forEach(b=>b.addEventListener("click",()=>switchGroup(b.dataset.group)));
  el("at-year").addEventListener("input",e=>setYear(+e.target.value));
  el("at-year").addEventListener("change", () => {
    if (view === "survey" && L.latLng(activeRec().pos).distanceTo(hk) < 65000) fitRecord(activeRec());
  });
  el("at-record-select").addEventListener("change",e=>goToRecord(+e.target.value));
  el("at-locate").addEventListener("click",()=>{
    bubble.dismiss();
    const record=activeRec();
    const nearHK=L.latLng(record.pos).distanceTo(hk)<65000;
    view=nearHK?"survey":"region";el("at-layer").value=view;
    if (nearHK) centerLocalRecord(record.pos,14.5);
    else map.setView(record.pos,6,{animate:false});
    refresh();
    if (matchMedia("(max-width: 900px)").matches) {
      el("at-map").focus({preventScroll:true});
      el("at-map").scrollIntoView({block:"center", behavior:"instant"});
    }
  });
  el("at-zoom-in").addEventListener("click",()=>map.zoomIn());
  el("at-zoom-out").addEventListener("click",()=>map.zoomOut());
  el("at-reset").addEventListener("click",()=>{if(view==="harbour"){showPlan();}else{view="survey";el("at-layer").value=view;showLocal();}refresh();});

  el("open-city-model").addEventListener("click", () => {
    if (view==="harbour" && perspective==="plan") el("at-camera").click();
  });
  el("at-camera").addEventListener("click",()=>{perspective=isOblique()?"plan":"oblique";if(perspective==="plan")showPlan();refresh();});
  map.on("moveend",()=>{
    if(resizing)return;
    cameraCenter=map.getCenter();
    if(cameraReady){updateSheets();updateLabels();syncAddress();}
  });
  map.on("zoomend",()=>{if(cameraReady)drawMap();});
  new ResizeObserver(()=>{
    // Leaflet rounds pixel offsets during resize. Keep the saved geographic
    // centre as the source of truth when controls reflow around the map.
    const centre=cameraCenter || map.getCenter();
    resizing=true;
    map.invalidateSize({pan:false});
    map.setView(centre,map.getZoom(),{animate:false,reset:true});
    resizing=false;
    cameraCenter=centre;
    if(cameraReady){updateSheets();updateLabels();syncAddress();}
  }).observe(el("at-map"));
  el("at-labels").addEventListener("change", () => {
    modernLabels.setPreference(el("at-labels").checked);
    updateLabels();
    syncAddress();
  });
  setupComparison();setupControls();
  const requestedRecord=groupData().records.findIndex(r=>r.id===params.get("record"));
  if(requestedRecord>=0){
    selected=requestedRecord;
    year=params.has("year")?Math.max(year,activeRec().year):activeRec().year;
  }else selected=existingRecords().length-1;
  const pose=params.get("map")?.split(",").map(part=>part.trim()===""?NaN:Number(part));
  const validPose=pose?.length===3 && pose.every(Number.isFinite) && pose[0]>=-40 && pose[0]<=76 && pose[1]>=32 && pose[1]<=178 && pose[2]>=map.getMinZoom() && pose[2]<=map.getMaxZoom();
  if(validPose && !isOblique()){
    map.setView([pose[0],pose[1]],pose[2],{animate:false});
    cameraCenter=map.getCenter();
  }
  else if(view==="region")showRegion();
  else if(view==="harbour" && perspective==="plan")showPlan();
  else{
    showLocal();
    if(view==="survey" && (requestedRecord>=0 || params.has("group") && !params.has("view")))fitRecord(activeRec());
  }
  cameraReady=true;
  refresh();
  if(view==="survey" && requestedRecord>=0 && params.get("read")==="1"){
    requestAnimationFrame(()=>requestAnimationFrame(()=>bubble.story()));
  }
  if(document.readyState!=="complete")document.addEventListener("DOMContentLoaded",announce,{once:true});
})();
