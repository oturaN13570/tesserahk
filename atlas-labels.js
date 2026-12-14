// Current names are a removable locator layer, independent of the survey date.
function createAtlasLabels(map, input, params) {
  const places = [
    [22.2965,114.153,"Victoria Harbour"], [22.2785,114.155,"Central"],
    [22.3006,114.173,"Tsim Sha Tsui"], [22.2756,114.174,"Wan Chai"],
    [22.319,114.17,"Mong Kok"], [22.282,114.131,"Sai Ying Pun"],
    [22.305,114.189,"Hung Hom"], [22.279,114.186,"Causeway Bay"],
    [22.334,114.162,"Sham Shui Po"], [22.284,114.145,"Sheung Wan"],
    [22.309,114.169,"Yau Ma Tei"], [22.278,114.164,"Admiralty"],
    [22.332,114.19,"Kowloon City"], [22.28,114.202,"North Point"],
    [22.283,114.123,"Kennedy Town"], [22.27,114.185,"Happy Valley"],
    [22.286,114.217,"Quarry Bay"], [22.2623,114.144,"The Peak"],
    [22.248,114.155,"Aberdeen"], [22.314,114.224,"Kwun Tong"],
    [22.34,114.194,"Wong Tai Sin"], [22.38,114.189,"Sha Tin"],
    [22.37,114.113,"Tsuen Wan"], [22.355,114.128,"Kwai Chung"],
    [22.355,114.102,"Tsing Yi"], [22.381,114.271,"Sai Kung"],
    [22.309,114.261,"Tseung Kwan O"], [22.266,114.239,"Shau Kei Wan"],
    [22.263,114.13,"Pok Fu Lam"], [22.218,114.214,"Stanley"],
    [22.208,114.131,"Lamma Island"], [22.294,114.015,"Lantau Island"],
    [22.287,114.049,"Peng Chau"], [22.21,114.03,"Cheung Chau"],
    [22.323,114.212,"Kowloon Bay"], [22.289,114.018,"Discovery Bay"],
    [22.248,114.174,"Wong Chuk Hang"], [22.243,114.196,"Repulse Bay"],
    [22.26,114.167,"Wan Chai Gap"], [22.316,114.19,"To Kwa Wan"],
    [22.338,114.148,"Lai Chi Kok"], [22.33,114.177,"Kowloon Tong"],
    [22.264,114.251,"Chai Wan"], [22.308,114.233,"Lam Tin"]
  ];
  const pane = map.createPane("modernLabels");
  pane.style.zIndex = 440;
  pane.style.pointerEvents = "none";
  const canvas = L.DomUtil.create("canvas", "leaflet-zoom-hide", pane);
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  let preference = params.has("labels") ? params.get("labels") === "1" : null;

  function draw(local, imagery, records, selected) {
    input.parentElement.hidden = !local;
    input.checked = preference ?? imagery;
    canvas.hidden = !local || !input.checked;
    if (canvas.hidden) return;
    const {x:w, y:h} = map.getSize();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    L.DomUtil.setPosition(canvas, map.containerPointToLayerPoint([0,0]));
    ctx.scale(ratio, ratio);
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.lineJoin = "round";
    const project = point => map.latLngToContainerPoint(point);
    const used = [[0,0,165,55],[w-65,0,w,160],[0,h-48,w,h]];
    records.forEach((record, i) => {
      const {x,y} = project(record.pos);
      used.push(i === selected ? [x-54,y-58,x+54,y+22] : [x-19,y-19,x+19,y+19]);
    });
    const zoom = map.getZoom();
    const roads = [];
    if (zoom >= 12) {
      for (const [name, paths] of Object.entries(atlasRoads)) {
        const candidates = [];
        ctx.beginPath();
        for (const path of paths) {
          let prev = project(path[0]);
          ctx.moveTo(prev.x,prev.y);
          for (let i=1; i<path.length; i++) {
            const point = project(path[i]);
            ctx.lineTo(point.x, point.y);
            const mid = point.add(prev).divideBy(2);
            if (mid.x>0 && mid.y>0 && mid.x<w && mid.y<h) {
              candidates.push({mid, length:point.distanceTo(prev)});
            }
            prev = point;
          }
        }
        if (!candidates.length) continue;
        ctx.strokeStyle = "rgba(45,38,21,.65)";
        ctx.lineWidth = zoom >= 14 ? 3 : 2;
        ctx.stroke();
        ctx.strokeStyle = "#ffdf96";
        ctx.lineWidth = zoom >= 14 ? 1.65 : 1;
        ctx.stroke();
        candidates.sort((a,b) => b.length-a.length);
        roads.push([name,candidates]);
      }
    }
    function label(text, x, y, road) {
      ctx.font = road ? "bold 12px Arial" : "bold 15px Arial";
      const radius = ctx.measureText(text).width/2 + 7;
      const left=x-radius, right=x+radius, top=y-12, bottom=y+12;
      if (left<4 || right>w-4 || top<4 || bottom>h-4) return false;
      if (used.some(([a,b,c,d]) => left<c && right>a && top<d && bottom>b)) return false;
      used.push([left-6,top-5,right+6,bottom+5]);
      ctx.strokeStyle = "#142922";
      ctx.lineWidth = road ? 3 : 4;
      ctx.strokeText(text,x,y);
      ctx.fillStyle = road ? "#ffe5a9" : "#fffef8";
      ctx.fillText(text,x,y);
      return true;
    }
    for (const [lat,lng,name] of places) {
      const {x,y} = project([lat,lng]);
      if (!label(name,x,y,false)) {
        // Offset names slightly when a story pin occupies the centre of a neighbourhood.
        if (!label(name,x,y+24,false)) label(name,x,y-24,false);
      }
    }
    for (const [name, points] of roads) {
      for (const {mid} of points) {
        if (label(name,mid.x,mid.y-9,true) || label(name,mid.x,mid.y+10,true)) break;
      }
    }
  }
  return {
    draw,
    setPreference(value) { preference = value; },
    sync(url) {
      if (preference !== null) url.searchParams.set("labels", preference ? "1" : "0");
    }
  };
}
