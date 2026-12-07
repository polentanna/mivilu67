const $=id=>document.getElementById(id);
const levels=[['Nuestro primer recuerdo','Memoria','Encontrá las ocho parejas de recuerdos.'],['Todo tiene su pareja','Pareo','Uní cada objeto con su pareja idéntica.'],['El camino hacia vos','Laberinto','Llevá a Gio hasta Vilu usando las flechas o WASD.'],['Una aventura de dos','Plataformas','Saltá los huecos y alcanzá a Vilu.'],['Nuestra conexión','Simon','Memorizá y repetí la secuencia de corazones.'],['Nuestro pequeño mundo','Ordená','Poné estos recuerdos en el orden correcto.'],['Atrapa mi cariño','Arcade','Atrapá 10 corazones; evitá los nubarrones.'],['La última sorpresa','Final','Respondé estas pequeñas preguntas sobre su aventura.']];
const pairs=[['GIO','assets/cards/glasses_girl.png'],['VILU','assets/cards/purple_hoodie_girl.png'],['PUSHEEN','assets/cards/cat.png'],['SNOOPY','assets/cards/snoopy.png'],['MAFALDA','assets/cards/mafalda.png'],['BÁSQUET','assets/cards/basket.png'],['CAUTÍN','assets/cards/solder.png'],['ESP32','assets/cards/console.png']];
const messages={you:['La bebé de mami♡','Ohhh esta es la boluda que tanto te ama','Acá tu tungtungcita.'],vilu:['Vilu, hacés que cualquier día sea especial. ♡','Si pudiera elegir otra vez, te elegiría a vos.','Un abrazo tuyo siempre me hace sentir como en casa.'],cat:['Un recuerdo chiquito que guarda mucho cariño.','Espero que siempre que la veas te acuerdes de mí.','Te amo más que a esta gata gorda.'],snoopy:['Nuestra complicidad es de mis cosas favoritas.','Siempre quiero más momentos con vos.','Qué suerte haber coincidido contigo.'],mafalda:['Me gusta descubrir cosas a tu lado.','Sos mi persona favorita para compartir ideas.','Con vos nunca faltan historias.'],basket:['Siempre hacemos un gran equipo.','Mi mejor jugada fue encontrarte.','Anhelo seguir construyendo algo contigo.'],solder:['Como este cautín, vos encendés mi alegría.','Juntas podemos crear cosas increíbles.','Gracias por soldar recuerdos conmigo.'],esp32:['Nuestra conexión es mi favorita.','Ni mil circuitos superan lo que siento por vos.','Sos mi señal favorita. ♡']};
let unlocked=Number(localStorage.getItem('gvUnlocked')||1),current=0,cleanup=()=>{},music=$('backgroundMusic');
function renderMap(){ $('mapScreen').hidden=false;$('playScreen').hidden=true;$('finishScreen').hidden=true; $('levelMap').innerHTML='';levels.forEach((l,i)=>{let b=document.createElement('button');b.className='level-tile '+(i+1<=unlocked?'open':'locked');b.disabled=i+1>unlocked;b.innerHTML=`<span class="tile-num">${String(i+1).padStart(2,'0')}</span><span class="tile-title">${l[0]}</span><span class="tile-type">${l[1]}</span><span class="tile-state">${i+1<unlocked?'✓ COMPLETADO':i+1===unlocked?'▶ JUGAR':'🔒 BLOQUEADO'}</span>`;b.onclick=()=>startLevel(i);$('levelMap').append(b);});}
function startLevel(i){current=i;$('mapScreen').hidden=true;$('playScreen').hidden=false;$('levelName').textContent='NIVEL '+String(i+1).padStart(2,'0');$('gameTitle').textContent=levels[i][0];$('gameDesc').textContent=levels[i][2];$('gameArea').innerHTML='';$('gameProgress').textContent='';cleanup();cleanup=()=>{};[memory,matching,maze,platform,simon,order,catchHearts,finalQuiz][i]();}
function win(text='¡Un recuerdo más para guardar! ♡'){cleanup();$('modalEyebrow').textContent=current===7?'SORPRESA FINAL':'DESAFÍO SUPERADO';$('modalTitle').textContent=current===7?'¡LO LOGRAMOS!':'¡NIVEL COMPLETADO!';$('modalText').textContent=text;$('modal').hidden=false;$('modalContinue').onclick=()=>{$('modal').hidden=true;if(current===7){$('playScreen').hidden=true;$('finishScreen').hidden=false;unlocked=8;localStorage.setItem('gvUnlocked',8);}else{unlocked=Math.max(unlocked,current+2);localStorage.setItem('gvUnlocked',unlocked);renderMap();}};}
function memory(){let area=$('gameArea'),deck=[...pairs,...pairs].sort(()=>Math.random()-.5),a=null,b=null,lock=false,found=0;area.className='game-area memory-grid';deck.forEach(([name,img])=>{let c=document.createElement('button');c.className='memory-card';c.innerHTML='<span class="back">♡</span>';c.onclick=()=>{if(lock||c.classList.contains('revealed')||c.classList.contains('done'))return;c.classList.add('revealed');c.innerHTML=`<img src="${img}"><small>${name}</small>`;if(!a){a={c,name};return;}b={c,name};lock=true;if(a.name===b.name){a.c.classList.add('done');b.c.classList.add('done');found++;$('gameProgress').textContent=found+'/8';let key=['you','vilu','cat','snoopy','mafalda','basket','solder','esp32'][pairs.findIndex(p=>p[0]===name)],opts=messages[key],txt=opts[Math.floor(Math.random()*opts.length)];setTimeout(()=>{if(found===8)win('¡Encontraste todos los recuerdos! '+txt);else{$('modalText').textContent=txt;$('modalTitle').textContent='¡ENCONTRASTE UNA PAREJA!';$('modal').hidden=false;$('modalContinue').onclick=()=>{$('modal').hidden=true;lock=false;};}},250);a=b=null;lock=true;}else setTimeout(()=>{[a.c,b.c].forEach(x=>{x.classList.remove('revealed');x.innerHTML='<span class="back">♡</span>';});a=b=null;lock=false;},750);};area.append(c);});$('gameProgress').textContent='0/8';}
function matching(){
 let area=$('gameArea'),done=0,selected=null,locked=false;
 const items=[
  {id:'gio',label:'TU BEBÉ',img:'assets/cards/glasses_girl.png',note:'¡Tu bebé apareció! La más bonita de esta aventura. ♡'},
  {id:'vilu',label:'MI MAMI',img:'assets/cards/purple_hoodie_girl.png',note:'¡Mi mami! Qué suerte tengo de compartir todo con vos. 💗'},
  {id:'food',label:'TU COMIDA FAV',img:'assets/cards/pork.png',note:'Se supone que es carne de chancho, amor. ♡'},
  {id:'dog',label:'TU FOKIM PERRO',img:'assets/cards/snoopy_custom.png',note:'¡Tu fokim perro! Snoopy tenía que estar acá. 🐶'},
  {id:'parrot',label:'PUTO LORO TRANS',img:'assets/cards/parrot.png',note:'¡El puto loro trans! Un recuerdo demasiado nuestro. 🦜'}
 ];
 const names=[...items].sort(()=>Math.random()-.5);
 const pictures=[...items].sort(()=>Math.random()-.5);
 area.className='game-area match-grid';
 area.innerHTML='<div class="match-instructions">UNÍ CADA RECUERDO CON SU IMAGEN ♡</div><div class="match-board"><div class="match-side" id="matchNames"></div><div class="match-side image-side" id="matchImages"></div></div>';
 const left=$('matchNames'),right=$('matchImages');
 names.forEach(item=>{
  const b=document.createElement('button');b.className='match-option match-name';b.textContent=item.label;b.dataset.id=item.id;
  b.onclick=()=>{if(locked||b.disabled)return;left.querySelectorAll('.match-name').forEach(x=>x.classList.remove('chosen'));selected={item,b};b.classList.add('chosen');};
  left.append(b);
 });
 pictures.forEach(item=>{
  const b=document.createElement('button');b.className='match-option match-picture';b.dataset.id=item.id;
  const img=document.createElement('img');img.src=item.img;img.alt='Ilustración '+item.label;b.append(img);
  b.onclick=()=>{
   if(locked||b.disabled||!selected)return;
   if(selected.item.id===item.id){
    locked=true;selected.b.disabled=true;b.disabled=true;selected.b.classList.remove('chosen');selected.b.classList.add('correct');b.classList.add('correct');done++;
    $('gameProgress').textContent=done+'/5';$('modalEyebrow').textContent='RECUERDO ENCONTRADO ♡';$('modalTitle').textContent='¡ASÍ SÍ!';
    $('modalText').textContent=item.note;$('modal').hidden=false;
    $('modalContinue').onclick=()=>{$('modal').hidden=true;selected=null;locked=false;if(done===5)win('¡Completaste todos los pareos! Cada recuerdo tiene su lugar en nuestra historia. ♡');};
   }else{
    b.classList.add('wrong');selected.b.classList.add('wrong');
    setTimeout(()=>{b.classList.remove('wrong');selected?.b.classList.remove('wrong');},500);
   }
  };
  right.append(b);
 });
 $('gameProgress').textContent='0/5';
}
/* =====================================================================
   NIVELES 3 · 4 · 5 · 6 — versión con animaciones y mecánicas nuevas
   (los textos y mensajes son los mismos de siempre)
   ===================================================================== */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- Sonidos retro suaves (se generan solos, no hay archivos) ---------- */
let actx=null;
function tone(freq,dur=.15,type='triangle',vol=.06,when=0,slide=0){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  actx=actx||new AC();if(actx.state==='suspended')actx.resume();
  const t=actx.currentTime+when,o=actx.createOscillator(),g=actx.createGain();
  o.type=type;o.frequency.setValueAtTime(freq,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,freq+slide),t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+dur+.03);
 }catch(e){}
}
const sfx={
 jump:()=>tone(300,.16,'square',.03,0,260),
 land:()=>tone(110,.08,'triangle',.05),
 heart:(n=0)=>{tone(660+n*45,.09,'square',.03);tone(990+n*45,.15,'square',.03,.07);},
 hurt:()=>tone(190,.32,'sawtooth',.04,0,-110),
 stomp:()=>{tone(220,.07,'square',.04);tone(330,.1,'square',.04,.06);},
 spring:()=>tone(240,.28,'triangle',.07,0,520),
 check:()=>{tone(523,.1,'triangle',.05);tone(784,.2,'triangle',.05,.09);},
 win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.06,i*.11)),
 bump:()=>tone(100,.05,'square',.03)
};

/* ---------- Estallido de corazoncitos / destellos (posición en CSS: px o %) ---------- */
function burstAt(parent,left,top,o={}){
 const {n=8,syms=['♥'],colors=['#ff8fbd','#ffd1e6','#c9a8f3'],dist=46}=o;
 for(let i=0;i<n;i++){
  const s=document.createElement('span'),a=Math.PI*2*i/n+Math.random()*.6,d=dist*(.6+Math.random()*.7);
  s.className='fx-bit';s.textContent=syms[i%syms.length];
  s.style.cssText=`left:${left};top:${top};color:${colors[i%colors.length]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-12}px`;
  parent.append(s);setTimeout(()=>s.remove(),850);
 }
}

/* =====================================================================
   NIVEL 3 · LABERINTO
   - Gio se desliza de casilla en casilla con saltitos, huellas de corazón
   - Mantené la tecla apretada para seguir caminando · swipe en celular
   - Nubarrones que patrullan: si te tocan volvés al inicio (los corazones se quedan)
   - Vilu te espera con un aura que brilla más si juntás los 5 corazones
   ===================================================================== */
function maze(){
 const area=$('gameArea');
 const map=[
  '###############',
  '#S....#.......#',
  '###.#.#.#####.#',
  '#...#...#...#.#',
  '#.#####.#.#.#.#',
  '#.....#...#...#',
  '#.###.#####.###',
  '#...#.....#...#',
  '###.#####.#.#.#',
  '#...#.....#...#',
  '#.###.#####.#.#',
  '#...........#V#',
  '###############'
 ];
 const rows=map.length,cols=map[0].length,start=[1,1],goal=[13,11];
 let pos=[...start],collected=0,done=false,locked=false,invuln=0,held=null,holdTimer=null,alt=0;const hist=[];
 const hearts=[[3,1],[5,3],[1,5],[7,7],[9,11]].map(([x,y])=>({x,y}));
 const timers=[];const later=(f,ms)=>{const id=setTimeout(f,ms);timers.push(id);return id;};
 area.className='game-area maze-game';
 area.innerHTML=`<div class="maze-top"><span>AYUDÁ A GIO A ENCONTRAR A VILU</span><span id="mazeCount">♡ 0/5</span></div><div class="maze-board mz2" id="mazeBoard" style="--maze-cols:${cols};--cols:${cols};--rows:${rows}"><div class="mz-grid" id="mzGrid"></div><div class="mz-layer" id="mzLayer"></div></div><div class="touch-pad"><div class="dpad"><button data-move="0,-1" aria-label="Arriba">▲</button><button data-move="-1,0" aria-label="Izquierda">◀</button><span class="dpad-center">♡</span><button data-move="1,0" aria-label="Derecha">▶</button><button data-move="0,1" aria-label="Abajo">▼</button></div></div><p class="controls">Usá las flechas, WASD o los controles táctiles. Juntá los 5 corazones.</p>`;
 const board=$('mazeBoard'),grid=$('mzGrid'),layer=$('mzLayer');
 map.forEach((row,y)=>[...row].forEach((v,x)=>{const c=document.createElement('div');c.className='mz-cell '+(v==='#'?'wall':'floor'+((x+y)%2?' alt':''));grid.append(c);}));
 const place=(el,x,y)=>{el.style.transform=`translate(${x*100}%,${y*100}%)`;};
 const mk=(cls,html='')=>{const e=document.createElement('div');e.className='mz-ent '+cls;e.innerHTML=html;layer.append(e);return e;};
 const pct=(x,y)=>[`${(x+.5)/cols*100}%`,`${(y+.5)/rows*100}%`];
 const free=(x,y)=>map[y]?.[x]!==undefined&&map[y][x]!=='#';

 hearts.forEach(h=>{h.el=mk('mz-heart','<span>♥</span>');h.el.firstChild.style.animationDelay=(Math.random()*1.2)+'s';place(h.el,h.x,h.y);});
 const goalEl=mk('mz-goal','<div class="mz-aura"></div><div class="mz-shadow"></div><div class="mz-body"><img class="mz-sprite" src="assets/cards/purple_hoodie_girl.png" alt="Vilu"><span class="mz-love">♥</span></div>');
 place(goalEl,goal[0],goal[1]);
 const clouds=[[9,5],[7,9]].map(([x,y])=>{const c={x,y,dir:[1,0]};c.el=mk('mz-cloud','<span class="mz-cloudshape"><i class="mz-eyes"></i></span>');place(c.el,x,y);return c;});
 const plEl=mk('mz-player','<div class="mz-shadow"></div><div class="mz-body"><img class="mz-sprite" src="assets/cards/glasses_girl.png" alt="Gio"></div>');
 place(plEl,pos[0],pos[1]);
 const body=plEl.querySelector('.mz-body'),sprite=plEl.querySelector('.mz-sprite');

 const hop=[{transform:'translateY(0) scale(1,1)'},{transform:'translateY(-26%) scale(.9,1.12)',offset:.45},{transform:'translateY(0) scale(1.1,.9)',offset:.85},{transform:'translateY(0) scale(1,1)'}];
 const bumpAnim=d=>[{transform:'translate(0,0)'},{transform:`translate(${d[0]*16}%,${d[1]*16}%)`},{transform:'translate(0,0)'}];

 function hit(){
  if(done||Date.now()<invuln)return;
  invuln=Date.now()+1500;locked=true;sfx.hurt();
  board.classList.remove('shake');void board.offsetWidth;board.classList.add('shake');
  const [l,t]=pct(pos[0],pos[1]);burstAt(layer,l,t,{n:8,syms:['✦','·'],colors:['#cdbbe0','#8d79a5','#fff']});
  const back=hist.length>=4?hist[hist.length-4]:start;hist.length=Math.max(0,hist.length-4);plEl.style.transition='none';pos=[...back];place(plEl,pos[0],pos[1]);void plEl.offsetWidth;plEl.style.transition='';
  plEl.classList.add('blink');later(()=>{locked=false;},380);later(()=>plEl.classList.remove('blink'),1500);
 }
 function arrive(){
  done=true;clearInterval(holdTimer);held=null;sfx.win();
  const [l,t]=pct(goal[0],goal[1]);burstAt(layer,l,t,{n:16,syms:['♥','✦'],dist:70});
  goalEl.classList.add('happy');
  later(()=>win(collected===5?'¡Encontraste todos los corazones y llegaste hasta Vilu! ♡':'¡Llegaste hasta Vilu! La próxima juntamos todos los corazoncitos. ♡'),1000);
 }
 function move(dx,dy){
  if(done||locked)return;
  const nx=pos[0]+dx,ny=pos[1]+dy;
  if(dx)sprite.style.setProperty('--f',dx);
  if(!free(nx,ny)){body.animate(bumpAnim([dx,dy]),{duration:140});sfx.bump();return;}
  const tr=mk('mz-trail','<span>♡</span>');place(tr,pos[0],pos[1]);setTimeout(()=>tr.remove(),800);
  hist.push([...pos]);if(hist.length>60)hist.shift();pos=[nx,ny];place(plEl,nx,ny);body.animate(hop,{duration:160});
  alt^=1;tone(300+alt*45,.05,'square',.02);
  const hi=hearts.findIndex(h=>h.x===nx&&h.y===ny);
  if(hi>=0){
   const [h]=hearts.splice(hi,1);h.el.remove();collected++;
   $('mazeCount').textContent='♥ '+collected+'/5';$('gameProgress').textContent=collected+'/5';
   sfx.heart(collected);const [l,t]=pct(nx,ny);burstAt(layer,l,t,{n:9,syms:['♥','✦']});
   if(collected===5){board.classList.add('all');goalEl.classList.add('shine');}
  }
  if(clouds.some(c=>c.x===nx&&c.y===ny)){hit();return;}
  if(nx===goal[0]&&ny===goal[1])arrive();
 }
 function cloudStep(){
  if(done)return;
  clouds.forEach(c=>{
   const all=[[1,0],[-1,0],[0,1],[0,-1]].filter(d=>{const x=c.x+d[0],y=c.y+d[1];return free(x,y)&&!(x===goal[0]&&y===goal[1])&&Math.abs(x-start[0])+Math.abs(y-start[1])>3;});
   if(!all.length)return;
   const fwd=all.find(d=>d[0]===c.dir[0]&&d[1]===c.dir[1]),nb=all.filter(d=>!(d[0]===-c.dir[0]&&d[1]===-c.dir[1]));
   const pool=nb.length?nb:all,d=(fwd&&Math.random()<.7)?fwd:pool[Math.floor(Math.random()*pool.length)];
   c.x+=d[0];c.y+=d[1];c.dir=d;place(c.el,c.x,c.y);
   if(c.x===pos[0]&&c.y===pos[1])hit();
  });
 }
 const cloudTimer=setInterval(cloudStep,760);

 const DIRS={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]};
 function press(d){held=d;move(d[0],d[1]);clearInterval(holdTimer);holdTimer=setInterval(()=>{if(held)move(held[0],held[1]);},150);}
 function release(d){if(held===d){held=null;clearInterval(holdTimer);}}
 function keydown(e){const d=DIRS[e.key.toLowerCase()];if(!d)return;e.preventDefault();if(e.repeat)return;press(d);}
 function keyup(e){const d=DIRS[e.key.toLowerCase()];if(d)release(d);}
 window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);
 area.querySelectorAll('[data-move]').forEach(b=>{
  const d=b.dataset.move.split(',').map(Number);
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);press(d);});
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>release(d)));
 });
 let sw=null;
 board.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;sw={x:e.clientX,y:e.clientY};});
 board.addEventListener('pointermove',e=>{
  if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(Math.max(Math.abs(dx),Math.abs(dy))<26)return;
  if(Math.abs(dx)>Math.abs(dy))move(dx>0?1:-1,0);else move(0,dy>0?1:-1);
  sw={x:e.clientX,y:e.clientY};
 });
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>board.addEventListener(ev,()=>{sw=null;}));
 cleanup=()=>{window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);clearInterval(holdTimer);clearInterval(cloudTimer);timers.forEach(clearTimeout);};
 $('gameProgress').textContent='0/5';
}

/* =====================================================================
   NIVEL 4 · AVENTURA (PLATAFORMAS)
   - Mundo largo con cámara que sigue a Gio y paisaje con profundidad
   - Salto más fino (salto corto/largo, margen para saltar justo al borde)
   - Plataformas que se mueven, resortes, banderitas de checkpoint
   - Nubarrones: saltales encima para aplastarlos; si te tocan volvés al último checkpoint
   - 8 corazones para juntar, polvito, destellos y estiramientos al saltar
   ===================================================================== */
function platform(){
 const area=$('gameArea');area.className='game-area platform-game';
 area.innerHTML='<div class="platform-hud"><span>GIO → VILU</span><span id="platformHint">LLEGÁ AL FINAL ♥</span></div><canvas id="platformCanvas" width="760" height="300" aria-label="Juego de plataformas"></canvas><div class="platform-controls"><button id="leftBtn">◀</button><button id="jumpBtn">SALTAR ▲</button><button id="rightBtn">▶</button></div><p class="controls">Teclado: A/D o ←/→ para moverte, espacio para saltar. En móvil usá los botones.</p>';
 const canvas=$('platformCanvas'),ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
 const VW=760,VH=300,WORLD=2260,SH=58,GW=22,VGW=23;
 const gio=new Image(),vilu=new Image();gio.src='assets/cards/glasses_girl.png';vilu.src='assets/cards/purple_hoodie_girl.png';
 const ok=im=>im.complete&&im.naturalWidth;

 const P=[
  {x:0,y:262,w:230,ground:1},{x:280,y:238,w:110},{x:440,y:208,w:100},{x:600,y:240,w:140},
  {x:800,y:228,w:90,mv:110},{x:1060,y:202,w:100},{x:1210,y:166,w:90},{x:1350,y:218,w:160},
  {x:1570,y:252,w:150},{x:1790,y:150,w:100},{x:1940,y:205,w:90},{x:2080,y:262,w:180,ground:1}
 ].map(p=>({...p,bx:p.x,dx:0}));
 const HEARTS=[[335,195],[490,165],[670,195],[870,172],[1110,158],[1255,120],[1840,105],[1985,160]].map(([x,y])=>({x,y}));
 const got=new Set();
 const springs=[{x:1655,w:30,y:252,t:0}];
 const CPS=[{x:660,y:240,on:false},{x:1440,y:218,on:false}];
 const clouds=[{x:1370,min:1362,max:1476,y:218-24,w:34,h:24,dir:1,alive:true,t:0},{x:1590,min:1580,max:1628,y:252-24,w:34,h:24,dir:1,alive:true,t:20}];
 const viluX=2160,viluY=262;
 const pl={x:40,y:262-56,w:18,h:56,vx:0,vy:0,onGround:false,standing:null,face:1,sx:1,sy:1,coyote:0,buffer:0,invuln:0,jumping:false};
 let rp={x:40,y:262-56},camX=0,frame=0,shake=0,finishing=0,raf=0,last=0,acc=0;
 const keys={left:false,right:false,jump:false},parts=[];

 function spawn(n,x,y,o={}){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*(o.sp||2)+(o.vx||0),vy:(Math.random()-.7)*(o.sp||2)+(o.vy||0),g:o.g??.07,life:o.life||32,max:o.life||32,c:o.c||'#fff',s:o.s||3,ch:o.ch||null});}
 function hearthit(x,y){spawn(10,x,y,{sp:4,c:'#ffb5d7',s:3,life:34});spawn(3,x,y,{sp:1.2,vy:-1.4,g:-.01,ch:'♥',c:'#ff8fbd',life:44});}
 function respawn(hurt){
  pl.x=rp.x;pl.y=rp.y;pl.vx=0;pl.vy=0;pl.invuln=100;pl.standing=null;shake=hurt?16:8;sfx.hurt();
  spawn(12,pl.x+9,pl.y+30,{sp:4,c:'#cdbbe0',life:30});
 }

 function step(){
  frame++;if(shake>0)shake--;if(pl.invuln>0)pl.invuln--;
  P.forEach(p=>{if(p.mv){const nx=p.bx+(Math.sin(frame*.022)*.5+.5)*p.mv;p.dx=nx-p.x;p.x=nx;}});
  const fin=finishing>0;
  const dir=fin?0:(keys.right?1:0)-(keys.left?1:0);
  const acc2=pl.onGround?.62:.4;
  if(dir){pl.vx=clamp(pl.vx+dir*acc2,-3.2,3.2);pl.face=dir;}
  else pl.vx=Math.abs(pl.vx)<.3?0:pl.vx-Math.sign(pl.vx)*(pl.onGround?.5:.16);
  if(pl.buffer>0)pl.buffer--;
  if(pl.onGround)pl.coyote=6;else if(pl.coyote>0)pl.coyote--;
  if(!fin&&pl.buffer>0&&pl.coyote>0){
   pl.vy=-10;pl.buffer=0;pl.coyote=0;pl.onGround=false;pl.jumping=true;pl.sx=.78;pl.sy=1.28;sfx.jump();
   spawn(5,pl.x+9,pl.y+pl.h,{sp:2,vy:-.4,c:'#f4cfe2',life:22});
  }
  if(pl.jumping&&!keys.jump&&pl.vy<-3.4)pl.vy=-3.4;
  pl.vy=Math.min(pl.vy+.48,11);
  pl.x=clamp(pl.x+pl.vx+(pl.standing?pl.standing.dx:0),0,WORLD-pl.w);
  const prevBottom=pl.y+pl.h;pl.y+=pl.vy;const bottom=pl.y+pl.h;
  let stand=null,sprung=false;
  if(pl.vy>=0){
   for(const s of springs){const top=s.y-10;if(pl.x+pl.w>s.x&&pl.x<s.x+s.w&&prevBottom<=s.y+2&&bottom>=top){pl.vy=-14.5;pl.jumping=false;pl.sx=.72;pl.sy=1.4;s.t=16;sfx.spring();spawn(8,s.x+s.w/2,top,{sp:3,c:'#ffe39a',life:28});sprung=true;break;}}
   if(!sprung)for(const p of P){if(pl.x+pl.w>p.x+3&&pl.x<p.x+p.w-3&&prevBottom<=p.y+6&&bottom>=p.y){pl.y=p.y-pl.h;stand=p;break;}}
  }
  if(stand){
   if(pl.vy>3.6){pl.sx=1.3;pl.sy=.72;sfx.land();spawn(7,pl.x+9,pl.y+pl.h,{sp:3,vy:-.3,c:'#f4cfe2',life:24});}
   pl.vy=0;pl.onGround=true;pl.standing=stand;pl.jumping=false;
  }else{pl.onGround=false;pl.standing=null;}
  pl.sx+=(1-pl.sx)*.2;pl.sy+=(1-pl.sy)*.2;
  if(pl.onGround&&Math.abs(pl.vx)>1.6&&frame%7===0)spawn(2,pl.x+9-pl.face*6,pl.y+pl.h,{sp:1.2,vy:-.5,c:'#e9b8d2',s:2,life:20});
  if(pl.y>345){respawn(false);}
  springs.forEach(s=>{if(s.t>0)s.t--;});

  clouds.forEach(c=>{
   if(!c.alive)return;
   c.x+=c.dir*.9;if(c.x<c.min){c.x=c.min;c.dir=1;}if(c.x>c.max){c.x=c.max;c.dir=-1;}c.t++;
   const cy=c.y+Math.sin(c.t*.08)*2;
   if(!fin&&pl.x+pl.w>c.x+5&&pl.x<c.x+c.w-5&&pl.y+pl.h>cy+4&&pl.y<cy+c.h){
    if(pl.vy>0&&prevBottom<=cy+12){c.alive=false;pl.vy=-8.5;pl.jumping=false;pl.sx=.8;pl.sy=1.2;sfx.stomp();spawn(14,c.x+c.w/2,cy+c.h/2,{sp:4,c:'#b6a8c9',s:4,life:30});spawn(3,c.x+c.w/2,cy,{sp:1,vy:-1.2,g:-.01,ch:'✦',c:'#fff0df',life:36});}
    else if(pl.invuln<=0)respawn(true);
   }
  });
  HEARTS.forEach((h,i)=>{if(!got.has(i)&&Math.abs(pl.x+pl.w/2-h.x)<22&&Math.abs(pl.y+pl.h/2-h.y)<36){got.add(i);$('gameProgress').textContent=got.size+'/'+HEARTS.length;sfx.heart(got.size);hearthit(h.x,h.y);}});
  CPS.forEach(c=>{if(!c.on&&pl.onGround&&Math.abs(pl.x+pl.w/2-c.x)<24){c.on=true;rp={x:c.x-pl.w/2,y:c.y-pl.h};sfx.check();spawn(14,c.x,c.y-30,{sp:4,c:'#a8e6cf',life:36});spawn(3,c.x,c.y-34,{sp:1,vy:-1.4,g:-.01,ch:'♥',c:'#ff8fbd',life:46});}});
  if(!fin&&pl.onGround&&pl.x+pl.w/2>viluX-26){finishing=1;sfx.win();pl.vx=0;spawn(18,viluX,viluY-30,{sp:5,c:'#ffb5d7',life:40});}
  if(finishing>0){
   finishing++;
   if(finishing%7===0)spawn(2,viluX+(Math.random()-.5)*40,viluY-50,{sp:1,vy:-1.6,g:-.01,ch:'♥',c:'#ff8fbd',life:48});
   if(finishing===80){
    const all=got.size===HEARTS.length;
    win(all?'¡Llegaste hasta Vilu y juntaste todos los corazones! Sos mi mejor compañera de aventuras. ♡':'¡Llegaste hasta Vilu! Cada salto valió la pena. ♡');
    return;
   }
  }
  const target=clamp(pl.x+pl.w/2-VW*.4,0,WORLD-VW);camX+=(target-camX)*.1;
  for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;if(--q.life<=0)parts.splice(i,1);}
 }

 /* ---------- dibujo ---------- */
 const sx0=()=>shake>0?(Math.random()-.5)*shake*.5:0;
 function hills(f,base,amp,col,seed){ctx.fillStyle=col;for(let x=0;x<=VW;x+=4){const wx=x+camX*f,h=Math.round((base-(Math.sin(wx*.012+seed)*amp+Math.sin(wx*.031+seed*2)*amp*.45))/4)*4;ctx.fillRect(x,h,4,VH-h);}}
 function pixCloud(x,y,s,col){ctx.fillStyle=col;ctx.fillRect(x,y+6*s,34*s,8*s);ctx.fillRect(x+6*s,y+2*s,14*s,8*s);ctx.fillRect(x+16*s,y,12*s,8*s);}
 function drawPlat(p,i){
  const x=Math.round(p.x-camX),y=p.y;if(x>VW+10||x+p.w<-10)return;
  if(p.ground){ctx.fillStyle='#8a5f94';ctx.fillRect(x,y+8,p.w,VH-y-8);ctx.fillStyle='#7a5286';for(let r=y+20;r<VH;r+=14)ctx.fillRect(x,r,p.w,3);}
  else{ctx.fillStyle=p.mv?'#7f76b8':'#a77aa8';ctx.fillRect(x,y+8,p.w,10);ctx.fillRect(x+6,y+18,p.w-12,6);ctx.fillRect(x+14,y+24,p.w-28,5);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x,y+14,p.w,4);}
  ctx.fillStyle=p.mv?'#c9c3ff':'#e9b8d2';ctx.fillRect(x,y,p.w,8);ctx.fillStyle=p.mv?'#e3e0ff':'#f7d6e7';ctx.fillRect(x,y,p.w,3);
  for(let k=0;k<Math.floor(p.w/26);k++){const fx=x+8+k*26+((i*7+k*5)%9);ctx.fillStyle=(k+i)%2?'#fff0df':'#ff8fbd';ctx.fillRect(fx,y-4,3,3);ctx.fillStyle='#a8e6cf';ctx.fillRect(fx+1,y-1,1,2);}
  if(p.mv){ctx.fillStyle='#fff';ctx.font='10px monospace';ctx.fillText('◂ ▸',x+p.w/2-10,y+16);}
 }
 function drawHeart(h,i){
  if(got.has(i))return;const x=h.x-camX;if(x<-20||x>VW+20)return;
  const by=h.y+Math.sin(frame*.07+i)*4,pulse=.5+.5*Math.sin(frame*.1+i);
  const g=ctx.createRadialGradient(x,by-6,1,x,by-6,20);g.addColorStop(0,`rgba(255,160,205,${.45+.25*pulse})`);g.addColorStop(1,'rgba(255,160,205,0)');ctx.fillStyle=g;ctx.fillRect(x-22,by-28,44,44);
  ctx.font='22px serif';ctx.fillStyle='#ffb5d7';ctx.fillText('♥',x-9,by);
 }
 function drawCloud(c){
  if(!c.alive)return;const x=Math.round(c.x-camX),y=Math.round(c.y+Math.sin(c.t*.08)*2);if(x<-50||x>VW+50)return;
  ctx.fillStyle='#8d79a5';ctx.fillRect(x,y+8,c.w,16);ctx.fillRect(x+4,y+2,12,10);ctx.fillRect(x+16,y,14,12);ctx.fillStyle='#5e4a76';ctx.fillRect(x,y+20,c.w,4);
  ctx.fillStyle='#1d1230';ctx.fillRect(x+9,y+11,4,5);ctx.fillRect(x+21,y+11,4,5);ctx.fillRect(x+7,y+9,8,2);ctx.fillRect(x+19,y+9,8,2);
 }
 function drawSpring(s){const x=Math.round(s.x-camX),k=s.t>0?s.t/16:0,h=10-6*k,top=s.y-h;ctx.fillStyle='#a07a30';ctx.fillRect(x+4,s.y-3,s.w-8,3);ctx.fillStyle='#f5d27a';for(let r=0;r<3;r++)ctx.fillRect(x+6,top+3+r*(h-5)/3,s.w-12,2);ctx.fillStyle='#ffe39a';ctx.fillRect(x,top-3,s.w,4);}
 function drawFlag(c){const x=Math.round(c.x-camX);if(x<-20||x>VW+20)return;ctx.fillStyle='#d9c6e8';ctx.fillRect(x,c.y-38,3,38);const w=Math.sin(frame*.15)*2;ctx.fillStyle=c.on?'#ff8fbd':'#6b5880';ctx.fillRect(x+3,c.y-38,16+w,10);ctx.fillRect(x+3,c.y-28,12+w,4);if(c.on){ctx.font='9px serif';ctx.fillStyle='#fff';ctx.fillText('♥',x+6,c.y-30);}}
 function draw(){
  const ox=sx0(),oy=sx0();
  ctx.save();ctx.translate(ox,oy);
  const grad=ctx.createLinearGradient(0,0,0,VH);grad.addColorStop(0,'#302047');grad.addColorStop(1,'#74547f');ctx.fillStyle=grad;ctx.fillRect(-10,-10,VW+20,VH+20);
  for(let i=0;i<60;i++){const sx=(((i*137.5)%900-camX*.06)%VW+VW)%VW,sy=(i*47)%170,tw=.35+.65*Math.abs(Math.sin(frame*.03+i));ctx.fillStyle=`rgba(246,207,226,${tw})`;ctx.fillRect(sx,sy,2+(i%2),2+(i%2));}
  ctx.fillStyle='#f7d9e8';ctx.fillRect(640,30,28,28);ctx.fillRect(652,22,28,28);ctx.fillStyle='#302047';ctx.fillRect(640,22,16,10);
  for(let i=0;i<5;i++){const cx=((i*230-camX*.28+frame*.15*(1+i%2*.4))%1000+1000)%1000-120;pixCloud(cx,40+(i*29)%90,1.5+(i%3)*.4,'rgba(246,207,226,.14)');}
  hills(.2,215,22,'#4b355e',1);hills(.45,238,16,'#654873',3);
  ctx.fillStyle='#f5a9cb';for(let i=0;i<14;i++){const fx=(((i*173-camX*.65)%820)+820)%820-30,fy=50+(i*53)%160+Math.sin(frame*.03+i)*8,a=.3+.7*Math.abs(Math.sin(frame*.05+i*2));ctx.globalAlpha=a;ctx.fillRect(fx,fy,3,1);ctx.fillRect(fx+1,fy-1,1,3);}ctx.globalAlpha=1;
  const mg=ctx.createLinearGradient(0,262,0,VH);mg.addColorStop(0,'rgba(245,169,203,0)');mg.addColorStop(1,'rgba(245,169,203,.3)');ctx.fillStyle=mg;ctx.fillRect(0,262,VW,VH-262);
  P.forEach(drawPlat);CPS.forEach(drawFlag);springs.forEach(drawSpring);
  HEARTS.forEach(drawHeart);clouds.forEach(drawCloud);
  /* Vilu */
  const vx=Math.round(viluX-camX);
  if(vx>-40&&vx<VW+40){
   const jump=finishing>0?Math.abs(Math.sin(finishing*.18))*14:Math.sin(frame*.06)*1.2;
   const ag=ctx.createRadialGradient(vx,viluY-28,2,vx,viluY-28,44);ag.addColorStop(0,'rgba(255,170,215,.4)');ag.addColorStop(1,'rgba(255,170,215,0)');ctx.fillStyle=ag;ctx.fillRect(vx-46,viluY-76,92,92);
   if(ok(vilu))ctx.drawImage(vilu,vx-VGW/2,viluY-SH-jump,VGW,SH);
   ctx.fillStyle='#fff0df';ctx.font='12px monospace';ctx.fillText('VILU',vx-14,viluY-SH-8-jump);
   ctx.font='16px serif';ctx.fillStyle='#ff8fbd';ctx.fillText('♥',vx-6,viluY-SH-22-jump-Math.abs(Math.sin(frame*.08))*5);
  }
  /* Gio */
  if(!(pl.invuln>0&&Math.floor(frame/4)%2)){
   const fx=pl.x-camX+pl.w/2,fy=pl.y+pl.h,run=pl.onGround&&Math.abs(pl.vx)>.6;
   ctx.fillStyle='rgba(20,10,35,.28)';if(pl.onGround){ctx.beginPath();ctx.ellipse(fx,fy+1,10,3,0,0,7);ctx.fill();}
   const bob=run?Math.abs(Math.sin(frame*.34))*3:0,tilt=run?Math.sin(frame*.34)*.07*pl.face:(pl.onGround?0:clamp(pl.vy*.02,-.15,.2)*pl.face);
   ctx.save();ctx.translate(fx,fy-bob);ctx.rotate(tilt);ctx.scale(pl.face*pl.sx,pl.sy);
   if(ok(gio))ctx.drawImage(gio,-GW/2,-SH,GW,SH);else{ctx.fillStyle='#f5a9cb';ctx.fillRect(-9,-pl.h,18,pl.h);}
   ctx.restore();
   ctx.fillStyle='#fff0df';ctx.font='12px monospace';ctx.fillText('GIO',fx-10,pl.y-7);
  }
  /* partículas */
  parts.forEach(q=>{ctx.globalAlpha=clamp(q.life/q.max,0,1);ctx.fillStyle=q.c;if(q.ch){ctx.font='14px serif';ctx.fillText(q.ch,q.x-camX-5,q.y);}else ctx.fillRect(q.x-camX-q.s/2,q.y-q.s/2,q.s,q.s);});ctx.globalAlpha=1;
  ctx.restore();
  /* HUD */
  ctx.font='14px serif';HEARTS.forEach((h,i)=>{ctx.fillStyle=got.has(i)?'#ff9fcb':'rgba(255,255,255,.18)';ctx.fillText('♥',12+i*17,24);});
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(300,14,160,5);ctx.fillStyle='#f5a9cb';ctx.fillRect(300,14,160*clamp(pl.x/viluX,0,1),5);ctx.font='11px serif';ctx.fillStyle='#ff8fbd';ctx.fillText('♥',456,22);
 }
 function loop(ts){
  raf=requestAnimationFrame(loop);if(!last)last=ts;acc+=Math.min(100,ts-last);last=ts;
  while(acc>=16.667){step();acc-=16.667;}
  draw();
 }

 function kd(e){
  const k=e.key,lk=k.toLowerCase();
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(k))e.preventDefault();
  if(k==='ArrowLeft'||lk==='a')keys.left=true;if(k==='ArrowRight'||lk==='d')keys.right=true;
  if(e.code==='Space'||k==='ArrowUp'||lk==='w'){if(!keys.jump)pl.buffer=7;keys.jump=true;}
 }
 function ku(e){
  const k=e.key,lk=k.toLowerCase();
  if(k==='ArrowLeft'||lk==='a')keys.left=false;if(k==='ArrowRight'||lk==='d')keys.right=false;
  if(e.code==='Space'||k==='ArrowUp'||lk==='w')keys.jump=false;
 }
 const clear=()=>{keys.left=keys.right=keys.jump=false;};
 window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);window.addEventListener('blur',clear);
 const hold=(id,k)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;b.setPointerCapture?.(e.pointerId);});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false));};
 hold('leftBtn','left');hold('rightBtn','right');
 const jb=$('jumpBtn');
 jb.addEventListener('pointerdown',e=>{e.preventDefault();keys.jump=true;pl.buffer=7;jb.setPointerCapture?.(e.pointerId);tone(440,.01,'sine',.0001);});
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>jb.addEventListener(ev,()=>{keys.jump=false;}));
 cleanup=()=>{cancelAnimationFrame(raf);window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);window.removeEventListener('blur',clear);};
 $('gameProgress').textContent='0/'+HEARTS.length;draw();raf=requestAnimationFrame(loop);
}

/* =====================================================================
   NIVEL 5 · RECUERDO RÍTMICO
   - Cada corazón tiene su propia nota y brilla con ondas
   - Corazón central que late con el ritmo, puntitos de rondas y de pasos
   - La secuencia se acelera ronda a ronda
   - Si te equivocás, tiembla y se repite la misma secuencia (no empezás de cero)
   - Se puede tocar o usar el teclado (1-2-3-4  ó  Q-W-A-S)
   ===================================================================== */
function simon(){
 const area=$('gameArea'),notes=[392,523,659,784],emo=['💗','💜','⭐','🌸'];
 let seq=[],input=[],round=0,listening=false;
 const T=[];const later=(f,ms)=>{const id=setTimeout(f,ms);T.push(id);return id;};
 area.className='game-area simon';
 area.innerHTML=`<div class="sm-stage" id="smStage"><div class="simon-grid sm-grid">${emo.map((c,i)=>`<button class="sm-pad p${i}" data-i="${i}"><span class="sm-emoji">${c}</span><small>${i+1}</small></button>`).join('')}</div><div class="sm-core" id="smCore">♥</div></div><div class="sm-rounds" id="smRounds">${'<i></i>'.repeat(5)}</div><div class="sm-steps" id="smSteps"></div><p id="simonMsg">Mirá la secuencia y repetila.</p><button class="start-button" id="simonStart">EMPEZAR</button>`;
 const pads=[...area.querySelectorAll('.sm-pad')],msg=$('simonMsg'),core=$('smCore'),stage=$('smStage'),dots=[...$('smRounds').children],stepsEl=$('smSteps');
 const cols=['#ff9fcb','#c9a8f3','#ffe39a','#a8f0d4'];
 function flash(i,ms=400){
  const b=pads[i];b.classList.add('lit');tone(notes[i],ms/1000+.12,'triangle',.09);
  const r=document.createElement('span');r.className='sm-ripple';b.append(r);later(()=>r.remove(),700);
  core.classList.remove('pulse');void core.offsetWidth;core.classList.add('pulse');
  burstAt(stage,b.offsetLeft+b.offsetWidth/2+'px',b.offsetTop+b.offsetHeight/2+'px',{n:5,syms:['♥','✦'],colors:[cols[i],'#fff'],dist:44});
  later(()=>b.classList.remove('lit'),ms);
 }
 function renderSteps(){stepsEl.innerHTML=seq.map((v,i)=>`<i class="${i<input.length?'ok p'+seq[i]:''}"></i>`).join('');}
 function play(){
  listening=false;input=[];renderSteps();stage.classList.remove('ready');msg.textContent='¡Mirá!';
  const gap=Math.max(380,660-round*50),on=Math.round(gap*.62);
  seq.forEach((v,i)=>later(()=>flash(v,on),600+i*gap));
  later(()=>{listening=true;stage.classList.add('ready');msg.textContent='Ahora repetí la secuencia ♡';},600+seq.length*gap);
 }
 function next(){round++;seq.push(Math.floor(Math.random()*4));$('gameProgress').textContent=round+'/5';dots.forEach((d,i)=>d.classList.toggle('now',i===round-1));play();}
 function victory(){
  stage.classList.remove('ready');sfx.win();
  [0,1,3,2,0,1,3,2].forEach((v,i)=>later(()=>flash(v,170),i*130));
  later(()=>{core.classList.add('happy');burstAt(stage,'50%','50%',{n:16,syms:['♥','✦'],dist:90});},400);
  later(()=>win('¡Nuestra conexión es increíble!'),1700);
 }
 function press(i){
  if(!seq.length){flash(i,260);return;}
  if(!listening)return;
  flash(i,300);
  if(i!==seq[input.length]){
   listening=false;stage.classList.remove('ready');msg.textContent='Casi... ¡intentemos de nuevo!';
   stage.classList.remove('shake');void stage.offsetWidth;stage.classList.add('shake');
   tone(120,.4,'sawtooth',.05,.08,-60);core.classList.add('sad');
   later(()=>{core.classList.remove('sad');play();},1600);return;
  }
  input.push(i);renderSteps();
  if(input.length===seq.length){
   listening=false;stage.classList.remove('ready');
   dots[round-1].classList.remove('now');dots[round-1].classList.add('done');
   if(round===5)victory();else later(next,850);
  }
 }
 pads.forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();press(+b.dataset.i);}));
 const KEYS={'1':0,'2':1,'3':2,'4':3,q:0,w:1,a:2,s:3};
 function keydown(e){const i=KEYS[e.key.toLowerCase()];if(i===undefined||e.repeat)return;press(i);}
 window.addEventListener('keydown',keydown);
 $('simonStart').onclick=()=>{$('simonStart').hidden=true;seq=[];round=0;dots.forEach(d=>d.className='');next();};
 cleanup=()=>{T.forEach(clearTimeout);window.removeEventListener('keydown',keydown);};
}

/* =====================================================================
   NIVEL 6 · ORDEN DE LAS IDEAS
   - Línea de tiempo con corazones; las tarjetas se acomodan con animación
   - Arrastrá desde el ⠿ (también en el celular) o usá las flechitas
   - Al comprobar: las tarjetas bien puestas se iluminan con ✓ y las otras tiemblan
   - Cuando está todo en orden, una ola de corazones recorre la historia
   ===================================================================== */
function order(){
 const area=$('gameArea'),correct=['SAP','CAMP ANIMADORES','RECHAZO XD','TECHO','CUMPLE DE MAMI','JUNTAS ALV'],n=correct.length,PITCH=62;
 let arr=[...correct];
 for(let tries=0;tries<60;tries++){for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}if(arr.filter((v,i)=>v===correct[i]).length<=1)break;}
 if(arr.every((v,i)=>v===correct[i]))arr.push(arr.shift());
 let busy=false,drag=null;
 const T=[];const later=(f,ms)=>{const id=setTimeout(f,ms);T.push(id);return id;};
 area.className='game-area order';
 area.innerHTML='<p>Ordená estos seis recuerdos en el orden de nuestra historia ♡</p><div class="ord-wrap"><div class="ord-line"></div><div class="ord-list" id="orderList"></div></div><button class="start-button" id="checkOrder">COMPROBAR</button><p class="order-note">Mové cada recuerdo con las flechitas hasta encontrar el orden correcto.</p>';
 const list=$('orderList');list.style.height=(n*PITCH-10)+'px';
 const rows={};
 function clearMarks(){Object.values(rows).forEach(r=>{r.classList.remove('ok','bad','wave');r.querySelector('.ord-node').textContent='♡';});}
 function layout(skip){arr.forEach((v,i)=>{const r=rows[v];r.querySelector('b').textContent=String(i+1).padStart(2,'0')+'. '+v;if(r!==skip)r.style.transform=`translateY(${i*PITCH}px)`;r.style.zIndex=r===skip?6:1;});}
 function shift(v,d){
  if(busy)return;const i=arr.indexOf(v),j=i+d;if(j<0||j>=n)return;
  [arr[i],arr[j]]=[arr[j],arr[i]];clearMarks();layout();tone(480+j*40,.06,'square',.03);
  rows[v].animate([{filter:'brightness(1)'},{filter:'brightness(1.25)'},{filter:'brightness(1)'}],{duration:260});
 }
 correct.forEach(v=>{
  const row=document.createElement('div');row.className='ord-row init';
  row.innerHTML='<div class="ord-card"><span class="ord-node">♡</span><span class="ord-grip" aria-hidden="true">⠿</span><b></b><span class="ord-arrows"><button data-d="-1" aria-label="Subir">↑</button><button data-d="1" aria-label="Bajar">↓</button></span></div>';
  list.append(row);rows[v]=row;
  row.querySelectorAll('.ord-arrows button').forEach(b=>b.onclick=()=>shift(v,+b.dataset.d));
  const grip=row.querySelector('.ord-grip');
  grip.addEventListener('pointerdown',e=>{
   if(busy)return;e.preventDefault();grip.setPointerCapture?.(e.pointerId);
   drag={v,startY:e.clientY,startIdx:arr.indexOf(v)};row.classList.add('dragging');clearMarks();tone(520,.05,'square',.03);
  });
  grip.addEventListener('pointermove',e=>{
   if(!drag||drag.v!==v)return;
   const y=clamp(drag.startIdx*PITCH+(e.clientY-drag.startY),0,(n-1)*PITCH);
   row.style.transform=`translateY(${y}px) scale(1.03)`;
   const t=clamp(Math.round(y/PITCH),0,n-1),c=arr.indexOf(v);
   if(t!==c){arr.splice(c,1);arr.splice(t,0,v);layout(row);tone(440,.04,'square',.02);}
  });
  const end=()=>{if(!drag||drag.v!==v)return;drag=null;row.classList.remove('dragging');layout();tone(330,.07,'triangle',.04);};
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>grip.addEventListener(ev,end));
 });
 layout();later(()=>Object.values(rows).forEach(r=>r.classList.remove('init')),60);
 $('checkOrder').onclick=()=>{
  if(busy)return;let all=true;
  arr.forEach((v,i)=>{const r=rows[v],good=v===correct[i];r.classList.remove('wave');r.classList.toggle('ok',good);r.classList.toggle('bad',!good);r.querySelector('.ord-node').textContent=good?'✓':'♡';if(!good)all=false;});
  if(all){
   busy=true;sfx.win();
   arr.forEach((v,i)=>later(()=>{rows[v].classList.add('wave');tone(523+i*70,.16,'triangle',.05);burstAt(list,'26px',i*PITCH+26+'px',{n:6,syms:['♥','✦'],dist:44});},i*140));
   later(()=>win('¡Seis recuerdos, seis pedacitos de nuestra historia! Lo importante es que todos nos trajeron hasta acá. ♡'),n*140+800);
  }else{$('gameHint').textContent='Casi, amor… pensá en cómo fueron pasando las cosas. ♡';tone(150,.28,'sawtooth',.04,0,-40);}
 };
 cleanup=()=>{T.forEach(clearTimeout);};
}

function catchHearts(){
 let area=$('gameArea'),count=0,miss=0,spawn=0;area.className='game-area catch';
 area.innerHTML='<div class="arcade-hud"><span>ATRAPÁ 10 CORAZONES</span><span id="arcadeScore">♡ 0/10</span></div><div class="catch-field" id="catchField"><div class="arcade-moon"></div><div class="arcade-cloud cloud-a"></div><div class="arcade-cloud cloud-b"></div><div class="arcade-hills"></div></div><p class="controls">Tocá los corazones pixelados y evitá las nubecitas oscuras.</p>';
 let field=$('catchField');
 let timer=setInterval(()=>{spawn++;let isHeart=Math.random()>.24,h=document.createElement('button');h.className='falling-heart '+(isHeart?'pixel-heart':'pixel-cloud');h.setAttribute('aria-label',isHeart?'Corazón':'Nube');h.innerHTML=isHeart?'<span class="pixel-heart-shape"></span>':'<span class="pixel-cloud-shape"></span>';h.style.left=(4+Math.random()*88)+'%';h.style.animationDuration=(2.5-Math.min(count*.06,0.7))+'s';h.onclick=()=>{if(isHeart){count++;$('gameProgress').textContent=count+'/10';$('arcadeScore').textContent='♡ '+count+'/10';h.classList.add('collected');if(count>=10){clearInterval(timer);win('¡Atrapaste diez pedacitos de cariño! Pero todavía me queda muchísimo más para darte. ♡');}}else{miss++;h.classList.add('bonk');setTimeout(()=>h.remove(),180); } };field.append(h);setTimeout(()=>{if(h.isConnected){if(isHeart)miss++;h.remove();}},2600);},720);
 cleanup=()=>clearInterval(timer);$('gameProgress').textContent='0/10';
}
function finalQuiz(){let area=$('gameArea'),qs=[['¿Quién preparó esta aventura?',['Gio','Vilu','Pusheen'],0],['¿Qué nos gusta construir juntas?',['Excusas','Recuerdos','Laberintos'],1],['¿Cuál es el mejor equipo?',['Gio & Vilu','Snoopy & Mafalda','ESP32 & cautín'],0]];let n=0;function ask(){if(n===3){win('¡Llegaste al final! Pero mi parte favorita siempre es compartir el camino con vos. ♡');return;}let q=qs[n];area.innerHTML=`<div class="quiz"><p>${q[0]}</p>${q[1].map((v,i)=>`<button class="quiz-option" data-i="${i}">${v}</button>`).join('')}</div>`;area.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(+b.dataset.i===q[2]){n++;$('gameProgress').textContent=n+'/3';ask();}else $('gameHint').textContent='¡Casi! Probá otra respuesta ♡';});}ask();$('gameProgress').textContent='0/3';}
$('backMap').onclick=()=>{cleanup();$('modal').hidden=true;renderMap();};$('modalContinue').onclick=()=>{};$('replayAll').onclick=()=>{unlocked=1;localStorage.setItem('gvUnlocked',1);renderMap();};$('musicToggle').onclick=()=>{if(music.paused)music.play().then(()=>{$('musicLabel').textContent='MÚSICA: ON';}).catch(()=>{});else{music.pause();$('musicLabel').textContent='MÚSICA: OFF';}};renderMap();
