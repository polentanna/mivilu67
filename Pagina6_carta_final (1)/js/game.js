/* ===== MINIJUEGO · Encesta para desbloquear la carta =====
   Se juega ARRASTRANDO la pelota hacia atrás y SOLTANDO (como un tirachinas). Una línea punteada muestra la trayectoria.
   Al llegar a GOAL canastas: aparece el aviso "Llegó una carta", empieza la música y se muestra el botón de pausa.
   Para cambiar cuántas canastas se necesitan, edita GOAL (y el texto en index.html si lo mencionas). */
(() => {
  const GOAL = 8;
  const $ = id => document.getElementById(id);
  const game = $("game"), cv = $("court"), ctx = cv.getContext("2d");
  const dotsEl = $("dots"), countEl = $("count"), hint = $("hint"), toast = $("toast");
  const arrival = $("arrival"), stage = $("stage"), mBtn = $("musicBtn"), audio = $("music");

  // Colores de la paleta del proyecto
  const C = {plum:"#30263D", violet:"#49344F", mauve:"#76536F", rose:"#A8758D", dust:"#C69AAE", paper2:"#E5D4DA", paper:"#F5EDF0", accent:"#B77E99"};

  let W, H, R, g, K, maxDrag, hoop, bb, home, floorY;
  const ball = {x:0, y:0, vx:0, vy:0, rot:0, mode:"idle", t:0, scored:false, floorT:null, scoredT:null};
  let score = 0, misses = 0, drag = null, swingT = 0, finished = false, last = 0;

  // ---- Fondo espacial: puntitos y estrellitas que titilan + corazones que suben y se desvanecen ----
  (function space(){
    const sp = $("space"), rnd = (a,b) => a + Math.random()*(b-a);
    for(let i=0;i<70;i++){                                   // puntitos
      const s=document.createElement("span"), z=rnd(1.5,3.2);
      s.className="star"; s.style.cssText=`left:${rnd(0,100)}%;top:${rnd(0,88)}%;width:${z}px;height:${z}px;--d:${rnd(2.5,5.5)}s;--dl:${-rnd(0,5)}s`;
      sp.appendChild(s);
    }
    for(let i=0;i<16;i++){                                   // estrellitas con forma
      const s=document.createElement("span");
      s.className="glyph"; s.textContent=["✦","✧","✦"][i%3];
      s.style.cssText=`left:${rnd(2,96)}%;top:${rnd(2,80)}%;font-size:${rnd(10,20)}px;--d:${rnd(3,6)}s;--dl:${-rnd(0,6)}s`;
      sp.appendChild(s);
    }
    const place = h => {                                      // posición nueva cada vez que un corazón vuelve a salir
      h.style.left = rnd(4,94)+"%"; h.style.fontSize = rnd(12,26)+"px";
      h.style.setProperty("--sx", rnd(-50,50)+"px"); h.style.setProperty("--dur", rnd(8,14)+"s");
    };
    for(let i=0;i<14;i++){
      const h=document.createElement("span"); h.className="fheart"; h.textContent="♥";
      place(h); h.style.setProperty("--dl", -rnd(0,12)+"s");
      h.addEventListener("animationiteration", ()=>place(h));
      sp.appendChild(h);
    }
  })();

  // HUD: una bolita por canasta
  for(let i=0;i<GOAL;i++){ const d=document.createElement("span"); d.className="dot"; dotsEl.appendChild(d); }
  function hud(){ [...dotsEl.children].forEach((d,i)=>d.classList.toggle("on", i<score)); countEl.textContent = `${score} / ${GOAL}`; }
  hud();

  // ---- Tamaños según la pantalla (celular o computadora) ----
  function layout(){
    const dpr = Math.min(window.devicePixelRatio||1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W*dpr); cv.height = Math.round(H*dpr); ctx.setTransform(dpr,0,0,dpr,0,0);
    R = Math.max(18, Math.min(28, Math.min(W,H)*0.055));       // radio de la pelota
    g = H*1.45;                                                 // gravedad
    maxDrag = W<H ? Math.min(W*0.4,H*0.2) : Math.min(W,H)*0.32;                                // cuánto se puede estirar
    K = Math.sqrt(g*H)*1.4/maxDrag;                             // fuerza del lanzamiento
    floorY = H*0.9;
    const dist = Math.min(380, W*0.5, H*0.9);
    hoop = {x:Math.min(W*0.8, W*0.5+300), y:H*0.34, hw:R*2.4};  // aro (hw = mitad del ancho)
    bb = {x:hoop.x+hoop.hw+6, top:hoop.y-R*3.8, bottom:hoop.y+R*0.6, w:8}; // tablero
    home = {x:Math.max(W*0.15, hoop.x-dist), y:H*0.76};        // donde descansa la pelota
    if(ball.mode==="idle") resetBall();
  }
  function resetBall(){ Object.assign(ball,{x:home.x,y:home.y,vx:0,vy:0,rot:0,mode:"idle",t:0,scored:false,floorT:null,scoredT:null}); }

  // ---- Controles (ratón y dedo) ----
  function dragVec(){
    let dx = home.x-drag.x, dy = home.y-drag.y; const len = Math.hypot(dx,dy);
    if(len>maxDrag){ dx*=maxDrag/len; dy*=maxDrag/len; }
    return {dx, dy, len:Math.min(len,maxDrag)};
  }
  cv.addEventListener("pointerdown", e=>{
    if(finished || ball.mode!=="idle") return;
    if(Math.hypot(e.clientX-ball.x, e.clientY-ball.y) > R*3.2) return;   // hay que tocar la pelota
    drag = {x:e.clientX, y:e.clientY}; ball.mode="aim";
    if(cv.setPointerCapture) try{ cv.setPointerCapture(e.pointerId); }catch(_){}
    e.preventDefault();
  });
  cv.addEventListener("pointermove", e=>{ if(drag){ drag.x=e.clientX; drag.y=e.clientY; } });
  cv.addEventListener("pointerup", ()=>{
    if(!drag) return;
    const v = dragVec(); drag = null;
    if(v.len < R*0.8){ ball.mode="idle"; ball.x=home.x; ball.y=home.y; return; }  // arrastre muy corto: se cancela
    ball.mode="fly"; ball.vx=v.dx*K; ball.vy=v.dy*K; ball.t=0;
    hint.classList.add("gone");
  });
  cv.addEventListener("pointercancel", ()=>{ drag=null; ball.mode="idle"; ball.x=home.x; ball.y=home.y; });
  window.addEventListener("resize", layout);

  // ---- Física ----
  function rim(px){                     // rebote contra los bordes del aro
    const dx=ball.x-px, dy=ball.y-hoop.y, d=Math.hypot(dx,dy), min=R+4;
    if(d<min && d>0){
      const nx=dx/d, ny=dy/d; ball.x=px+nx*min; ball.y=hoop.y+ny*min;
      const vn=ball.vx*nx+ball.vy*ny;
      if(vn<0){ ball.vx-=1.5*vn*nx; ball.vy-=1.5*vn*ny; }
    }
  }
  function physics(dt){
    ball.t += dt; const n=4, h=dt/n;
    for(let i=0;i<n;i++){
      ball.vy += g*h; const py = ball.y;
      ball.x += ball.vx*h; ball.y += ball.vy*h; ball.rot += ball.vx*h/R;
      rim(hoop.x-hoop.hw); rim(hoop.x+hoop.hw);
      if(ball.y>bb.top && ball.y<bb.bottom && ball.vx>0 && ball.x+R>bb.x && ball.x<bb.x+bb.w){ ball.x=bb.x-R; ball.vx*=-0.55; } // tablero
      if(ball.y+R>floorY && ball.vy>0){ ball.y=floorY-R; ball.vy*=-0.5; ball.vx*=0.8; if(ball.floorT===null) ball.floorT=ball.t; }  // suelo
      if(!ball.scored && py<hoop.y && ball.y>=hoop.y && ball.vy>0 && Math.abs(ball.x-hoop.x)<hoop.hw){ // ¡canasta!
        ball.scored=true; ball.scoredT=ball.t; score++; swingT=1.2; hud();
        say(score>=GOAL ? `¡${GOAL} de ${GOAL}, Vilu! ♥` : ["¡Canasta! ♥","¡Qué puntería!","¡Otra más! ✦"][score%3]);
      }
    }
    const out = ball.y>H+R*3 || ball.x<-R*3 || ball.x>W+R*3;
    if(out || ball.t>6 || (ball.scoredT!==null && ball.t-ball.scoredT>1.1) || (ball.floorT!==null && ball.t-ball.floorT>1.2)) endThrow();
  }
  function endThrow(){
    if(!ball.scored){
      misses++; say(["¡Casi!","Un poquito más…","¡Tú puedes!"][misses%3]);
      if(misses===3){ hint.textContent="Pista: estira poco a poco y sigue la línea punteada hacia el aro"; hint.classList.remove("gone"); }
    }
    resetBall();
    if(score>=GOAL) finish();
  }
  let toastTimer; function say(t){ toast.textContent=t; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove("show"),1100); }

  // ---- Final: aviso de carta + música ----
  function finish(){
    if(finished) return; finished = true;
    setTimeout(()=>{
      game.classList.add("out");
      setTimeout(()=>{ game.hidden=true; showArrival(); }, 800);
    }, 1300);
  }
  function showArrival(){
    arrival.hidden = false; requestAnimationFrame(()=>arrival.classList.add("in"));
    if(typeof setMusic==="function") setMusic(true);       // intenta empezar la música ya (si el navegador la bloquea, empieza al pulsar "Abrir")
  }
  audio.addEventListener("play", ()=>{ if(finished) mBtn.hidden = false; });   // el botón de pausa aparece cuando la música ya suena
  $("openLetter").addEventListener("click", ()=>{
    arrival.classList.remove("in");
    stage.hidden = false; stage.classList.add("reveal");
    mBtn.hidden = false;
    if(audio.paused && typeof setMusic==="function") setMusic(true);
    setTimeout(()=>{ arrival.hidden = true; }, 600);
  });

  // ---- Dibujo ----
  function draw(ts){
    ctx.clearRect(0,0,W,H);
    // suelo de la cancha
    const fg = ctx.createLinearGradient(0,floorY,0,H); fg.addColorStop(0,C.violet); fg.addColorStop(1,C.plum);
    ctx.fillStyle = fg; ctx.fillRect(0,floorY,W,H-floorY);
    ctx.strokeStyle = C.dust; ctx.globalAlpha=.5; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(0,floorY); ctx.lineTo(W,floorY); ctx.stroke();
    ctx.beginPath(); ctx.arc(home.x, floorY+(H-floorY)*0.9, Math.min(W,H)*0.16, Math.PI, 2*Math.PI); ctx.stroke(); ctx.globalAlpha=1;
    // poste y tablero
    ctx.fillStyle = C.mauve; ctx.fillRect(bb.x+bb.w+R*0.5, bb.top+R, 10, floorY-bb.top-R);
    ctx.fillRect(bb.x+bb.w, bb.top+R*1.2, R*0.5+2, 8);
    ctx.fillStyle = C.paper; ctx.globalAlpha=.92; ctx.fillRect(bb.x, bb.top, bb.w, bb.bottom-bb.top);
    ctx.globalAlpha=1; ctx.strokeStyle=C.dust; ctx.lineWidth=2; ctx.strokeRect(bb.x, bb.top, bb.w, bb.bottom-bb.top);
    // sombra de la pelota
    const hgt = Math.max(0, floorY-ball.y-R), sc = Math.max(.35, 1-hgt/(H*.8));
    ctx.fillStyle="rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(ball.x, floorY+6, R*sc*1.1, R*sc*.32, 0, 0, 7); ctx.fill();
    // línea de puntería
    if(drag){
      const v = dragVec(); let x=home.x, y=home.y, vx=v.dx*K, vy=v.dy*K;
      ball.x = home.x - v.dx; ball.y = home.y - v.dy;
      for(let i=1;i<=70;i++){
        vy += g/60; x += vx/60; y += vy/60;
        if(i%3===0 && i<=66){ ctx.fillStyle=C.paper2; ctx.globalAlpha=Math.max(.15,1-i/70); ctx.beginPath(); ctx.arc(x,y,3,0,7); ctx.fill(); }
        if(y>floorY) break;
      }
      ctx.globalAlpha=1;
    } else if(ball.mode==="idle"){      // anillo que invita a tocar la pelota
      ctx.strokeStyle=C.dust; ctx.lineWidth=2; ctx.globalAlpha=.35+.25*Math.sin(ts/350);
      ctx.beginPath(); ctx.arc(home.x,home.y,R*1.7+3*Math.sin(ts/350),0,7); ctx.stroke(); ctx.globalAlpha=1;
    }
    drawBall();
    drawNet(ts);
    // aro (borde delantero)
    ctx.strokeStyle=C.accent; ctx.lineWidth=5; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(hoop.x-hoop.hw,hoop.y); ctx.lineTo(hoop.x+hoop.hw,hoop.y); ctx.moveTo(hoop.x+hoop.hw,hoop.y); ctx.lineTo(bb.x,hoop.y); ctx.stroke();
  }
  function drawBall(){
    ctx.save(); ctx.translate(ball.x,ball.y);
    const gr = ctx.createRadialGradient(-R*.35,-R*.4,R*.1,0,0,R); gr.addColorStop(0,C.dust); gr.addColorStop(.6,C.rose); gr.addColorStop(1,C.mauve);
    ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(0,0,R,0,7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0,0,R,0,7); ctx.clip(); ctx.rotate(ball.rot);   // costuras que giran
    ctx.strokeStyle=C.plum; ctx.lineWidth=Math.max(1.5,R*.09);
    ctx.beginPath(); ctx.moveTo(0,-R); ctx.lineTo(0,R); ctx.moveTo(-R,0); ctx.lineTo(R,0);
    ctx.arc(-R*1.25,0,R*.95,-.95,.95); ctx.moveTo(R*.3,0); ctx.arc(R*1.25,0,R*.95,Math.PI-.95,Math.PI+.95); ctx.stroke(); ctx.restore();
    ctx.strokeStyle=C.plum; ctx.globalAlpha=.6; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(0,0,R,0,7); ctx.stroke();
    ctx.restore();
  }
  function drawNet(ts){
    const sway = swingT>0 ? Math.sin(ts/60)*swingT*R*.35 : 0, n=6, topY=hoop.y, botY=hoop.y+R*2.3;
    ctx.strokeStyle=C.paper2; ctx.globalAlpha=.8; ctx.lineWidth=1.5; ctx.beginPath();
    const tx=i=>hoop.x-hoop.hw+i*(2*hoop.hw/n), bx=i=>hoop.x-hoop.hw*.55+i*(1.1*hoop.hw/n)+sway;
    for(let i=0;i<=n;i++){ ctx.moveTo(tx(i),topY); ctx.lineTo(bx(i),botY); }
    for(let i=0;i<n;i++){ ctx.moveTo(tx(i),topY); ctx.lineTo(bx(i+1),botY); ctx.moveTo(tx(i+1),topY); ctx.lineTo(bx(i),botY); }
    ctx.stroke(); ctx.globalAlpha=1;
  }

  function frame(ts){
    if(!last) last = ts;
    const dt = Math.min(0.033, (ts-last)/1000 || 0.016); last = ts;
    if(ball.mode==="fly") physics(dt);
    if(swingT>0) swingT = Math.max(0, swingT-dt);
    draw(ts);
    if(!game.hidden) requestAnimationFrame(frame);
  }
  layout(); requestAnimationFrame(frame);
})();
