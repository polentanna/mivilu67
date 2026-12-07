/* ===== PÁGINA 4 · Linternas de recuerdos =====
   PARA EDITAR: cambia los textos en el arreglo MEMORIES [título, nota, mensaje].
   PARA CAMBIAR FOTOS: reemplaza assets/images/recuerdo01.jpg ... recuerdo30.jpg (mismo nombre). */
const MEMORIES = [
 ["Nuestro comienzo","7 de diciembre de 2025","Ajahsaj ahí empezó todo, simpáico que sea la unica foto contigo de ese dia que tengo a pesar de haber hablado tanto tiempo, recuerdo cuando te recostaste sobre mi mientras leia tu chat con sol"],
 ["Camp animadores","12 de febrero de 2026","Recuerdo como me escribias en cursiva cosas que no entendia"],
 ["Primera fokim salida","31 de marzo de 2026","Sisisi sali con mi amiga a la tarde, volvi a la noche porque ya me obligaron a venir, si, mi amiga, si"],
 ["INSOLITOOO","10 de mayo de 2026","Cuando salimos al tour de ese teatro, tu compañera bailó y luego caminamos hasta la costanera."],
 ["Tu misa","21 de mayo de 2026","Cuando nos quedamos por la tarde hacia el colegio, acompañamos a Guille a su parada y luego hicimos hora hasta la misa donde tocabas."],
 ["San Juan del Cole","06 de junio de 2026","Ohh cuando me case 3 veces, y se dice que la 3ra es la vencida, recuerdo que te pusiste sad y te segui media cancha"],
 ["Inter","13 de junio de 2026","Que pena me dio que hayas venido y yo torta, no nos sacamos foto entre las dos, este es la unica foto de las dos que tengo de ese dia"],
 ["San Juan Techo","20 de junio de 2026","Hmm y tuvo lo suyo, lo mejor fue poder pasar contigo y leryn alv"],
 ["Los labios secosss","29 de junio de 2026","Que buena tarde/noche fue esa, gano Paraguay y luego nos fuimos y dimos picos en el parque o lo que sea eso"],
 ["Recuerdosss","8 de julio de 2026","Esto lo puse mas que nada para recordar una de las muchas veces que decidiste acompañarme y volver conmigo del cole a casa por bus"],
 ["CC de inviernoo","12 de julio de 2026","Muy divertido, lo pase muy bien, pero se que solo fue porque fue contigo"],
 ["And I remember i love you","14 de julio de 2026","Fuimos a ver toy storyyyy, que temazo ese de la taylor crj"],
 ["Las labubus","19 de julio de 2026","Cuando cumplimos con la labubu de la otra"],
 ["Museooo","23 de julio de 2026","Fuimos a ver as dizques piezas de arte griego,muy diver igual, muy rica la comida que me copiaste y mas rico el postre alv"],
 ["Ohhh el sentido arácnido","30 de julio de 2026","Spidermannn, la super hamburguesa que me dejo toda mal el dia siguiente, muy divertido hablar contigo luego de la peli"],
 ["Tu cummmm","2 de agosto de 2026","Ni idea pq haciamos un 1, pero me alegra mucho que hayas podido pasar tan bien en tu cumple mami."],
 ["Tu retiro","5 de agosto de 2026","Ni estuve esos dias, ni sali en la foto, pero estaba yo ahí a tu lado eheheh, y me quede solo para poder volver contigo ese dia."],
 ["Colectaaaaaa","4 de septiembre de 2026","No nos sacamos fotos entre las dos xdxd, me diverti mucho mendigando dinero a la gente porque pase contigo."],
 ["Dia del helado","9 de septiembre de 2026","Pude cumplir mi capricho de comer helado gratis ese dia, compramos el regalo pa Montiel y luego comimos asadito y yo mi hamburguesa sabor mcdonalds"],
 ["Semana de la Juventud","16 de septiembre de 2026","Ohhh cuando me puse ese vestido Mexa, que horrible siempre los desfiles, nunca se prende nadie alv, gracias por alentarme a ponerme esa ropita."],
 ["Una de las muchas veces que pasamos la tarde juntas","16 de septiembre de 2026","Jojojo q cute la foto."],
 ["Cierre de la semana de la juventud","21 de septiembre de 2026","De los 3 años, este fue el único donde no me sentí abandonada ese día, recuerdo pensar que el siguiente tal vez si reciba algun detalle de esa persona especial, al final termine siendo yo la que dio jajaj."],
 ["Mimooo","23 de septiembre de 2026","Cuando quisimos ver esa peli del loro, pero al final off y solo pasamos hablando ese dia."],
 ["Coheteria","25 de septiembre de 2026","Cuando me acompañaste a la reunion de coheteria ajshaj te amo."],
 ["Besitos","30 de septiembre de 2026","Te creiste aspiradora y solo chupabas mi labio de arriba y me dejaste moreton o qsy JASHJA"],
 ["Conceppp","2 y 3 de octubre de 2026","Ohh pasamos juntas 3 dia seguidos, te corriste, me corri, fuimos a comprar algo al super, cenamos y luego fuimos al voces un rato y ya fuimos rumbo a Concep, ganamos algo las dos y dormimos juntas."],
 ["Tu FECY","8 de octubre de 2026","Fue mi cum y expotec y luego me toco a mi acompañarte a tu fecytec, me encanto verte exponer sobre tu proyecto y muy ricas galletitas de las feisbook"],
 ["Ultima misa","20 de noviembre de 2026","Vinistee <3."],
 ["Confir de nuestra hija","28 de noviembre de 2026","Conoci a la inmensa de Hannaaaaaaaaaaaaaaaaaaaaa, muy rica la pizza."],
 ["Lo que se viene","Muy pronto","Lo mejor de nuestra historia aún no está escrito, Vilu677."]
];
const N = MEMORIES.length;               // 30
const MONTHS = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const pad = n => String(n+1).padStart(2,"0");
const imgSrc = i => `assets/images/recuerdo${pad(i)}.jpg`;
// Fecha de EJEMPLO. La fecha de cada recuerdo es el segundo texto de su línea.
const dateOf = i => MEMORIES[i][1] || `${(i*3)%27+1} de ${MONTHS[i%12]} de ${2024+Math.floor(i/15)}`;

const sky = document.getElementById("sky"), modal = document.getElementById("modal");
const seen = new Set(); let cur = 0, lastFocus = null;

MEMORIES.forEach((m,i)=>{
  const b = document.createElement("button");
  b.className = "lantern"; b.type = "button";
  b.setAttribute("aria-label", `Abrir recuerdo ${i+1}: ${m[0]}`);
  b.innerHTML = `<span class="frame"><img src="${imgSrc(i)}" alt="" loading="lazy"><span class="spark">✦</span></span><span class="cap">${m[0]}</span>`;
  b.addEventListener("click", ()=>openMemory(i));
  sky.appendChild(b);
});

function openMemory(i){
  cur = (i+N)%N; const m = MEMORIES[cur];
  if(modal.hidden) lastFocus = document.activeElement;
  const img = document.getElementById("mImg");
  img.style.visibility = ""; img.src = imgSrc(cur); img.alt = m[0];
  document.getElementById("mTitle").textContent = m[0];
  document.getElementById("mDate").textContent = dateOf(cur);
  document.getElementById("mMsg").textContent = m[2];
  document.getElementById("mNum").textContent = `${cur+1} / ${N}`;
  modal.hidden = false; document.body.style.overflow = "hidden";
  document.getElementById("mClose").focus();
  sky.children[cur].classList.add("seen"); seen.add(cur);
  document.getElementById("counter").textContent = `Linternas encendidas: ${seen.size} de ${N}`;
  if(seen.size===N) document.getElementById("finale").hidden = false;
}
function closeModal(){ modal.hidden = true; document.body.style.overflow = ""; if(lastFocus) lastFocus.focus(); }
document.getElementById("mClose").onclick = closeModal;
document.getElementById("mPrev").onclick = ()=>openMemory(cur-1);
document.getElementById("mNext").onclick = ()=>openMemory(cur+1);
modal.addEventListener("click", e=>{ if(e.target===modal) closeModal(); });
document.addEventListener("keydown", e=>{
  if(modal.hidden) return;
  if(e.key==="Escape") closeModal();
  if(e.key==="ArrowLeft") openMemory(cur-1);
  if(e.key==="ArrowRight") openMemory(cur+1);
});
// Si falta una imagen, se muestra un fondo degradado en su lugar
document.addEventListener("error", e=>{
  if(e.target.tagName==="IMG") e.target.style.visibility="hidden";
}, true);

// ---- Música de fondo (botón arriba a la derecha) ----
// El navegador solo permite sonido tras un clic, por eso empieza al pulsar el botón.
const music = document.getElementById("music"), mBtn = document.getElementById("musicBtn");
function setMusic(on){
  if(on){
    music.play().then(()=>{ mBtn.classList.add("on"); mBtn.textContent="❚❚ Pausar música"; mBtn.setAttribute("aria-pressed","true"); })
      .catch(()=>{ mBtn.textContent="♪ No se encontró la música"; });
  } else {
    music.pause(); mBtn.classList.remove("on"); mBtn.textContent="♪ Reproducir música"; mBtn.setAttribute("aria-pressed","false");
  }
}
mBtn.onclick = () => setMusic(music.paused);
