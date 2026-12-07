/* ===== PÁGINA 5 · Jardín de 100 razones =====
   PARA EDITAR LAS RAZONES: modifica el texto de abajo (una razón por línea, deben seguir siendo 100). */
const REASONS = `Porque solo al verte todo vuelve a tener color.
Porque esos ojitos tan lindos me tienen atrapada.
Porque a tu lado el tiempo se vuelve tranquilo.
Porque tu risa es mi sonido favorito.
Porque me abrazas como si el mundo pudiera esperar.
Porque contigo puedo ser como no soy con nadie mas.
Porque recuerdas los detalles más pequeños.
Porque tu voz me calma.
Porque haces especial lo cotidiano.
Porque cada conversación contigo se me queda en el corazón.
Porque me escuchas de verdad.
Porque tu ternura no necesita ruido.
Porque contigo aprendí que la tranquilidad tiene nombre.
Porque tu mano de plastilina encaja perfecto con la mía.
Porque tus mensajes me cambian el día.
Porque me dices te amo de mil formas sin decirlo.
Porque haces que lo difícil parezca posible.
Porque tu compañía es mi lugar favorito.
Porque crees en mí incluso cuando yo dudo.
Porque tus ojos brillan siempre que estamos juntas.
Porque me enseñaste a disfrutar lo sencillo.
Porque tu corazón es enorme y generoso.
Porque me haces reír cuando menos lo espero.
Porque contigo hasta el silencio es cómodo.
Porque eres mi primer pensamiento al despertar.
Porque tu paciencia me ha enseñado a ser mejor.
Porque cuidas de mí sin hacer ruido.
Porque tu aroma me recuerda a casa.
Porque el mundo se ve más bonito a tu lado.
Porque eres valiente de maneras que quizá no notas.
Porque tus pequeñas manías me enamoran.
Porque nuestros planes improvisados son los mejores.
Porque cada reencuentro contigo es mi parte favorita del día.
Porque tu dulzura es de las que sanan.
Porque me haces querer ser una mejor persona y nunca rendirme.
Porque tu forma de tratar a los demas es tan gentil.
Porque jamás me haces sentir menos.
Porque siempre me haces lo que te pido.
Porque das tan buenos masajes crj.
Porque me regalas tu tiempo y me esperas.
Porque tienes un talento especial para animarme.
Porque sos tan adorable.
Porque me haces sentir en casa en cualquier lugar.
Porque tu cariño es sincero y se nota.
Porque contigo hasta el plan más simple es una aventura, como cuando me tiraron macumba.
Porque caminar a tu lado me da calma.
Porque miras el mundo con curiosidad.
Porque sabes cuándo necesito un abrazo sin que lo pida.
Porque has hecho de mis días un lugar más alegre.
Porque mis mejores recuerdos tienen tu nombre.
Porque me ayudaste a pasar mejor este año.
Porque me haces sentir elegida cada día.
Porque me sorprendes con gestos pequeños.
Porque compartes tus sueños conmigo.
Porque tus buenos días valen más que cualquier otra cosa.
Porque eres suave y firme a la vez.
Porque contigo aprendí a esperar con ilusión.
Porque incluso cuando discutimos buscas entendernos.
Porque siempre tratas de hacerme sentir mejor.
Porque haces hogar donde estés.
Porque me inspiras a cuidar lo que importa.
Porque tu mirada tranquila apaga mis tormentas.
Porque son sincera sin llegar a ser cruel y me estas enseñando a serlo tambien.
Porque contigo la felicidad es cotidiana.
Porque me dejas ser vulnerable.
Porque tus abrazos largos son mi refugio.
Porque amo tus tetas jojoj
Porque compartes conmigo hasta lo más tonto.
Porque tienes un modo único de decir mi nombre.
Porque me acompañas en mis días torpes.
Porque tus detalles no necesitan una fecha especial.
Porque tu ilusión me contagia.
Porque contigo todas las comidas saben mejor.
Porque me haces valorar el presente.
Porque tu bondad se nota en cómo tratas a los demás.
Porque crecer a tu lado es lo mejor que me pasó.
Porque tu presencia ordena mis pensamientos.
Porque eres mi persona favorita para contarle todo.
Porque tu sonrisa al verme llegar lo dice todo.
Porque gracias a ti volví a creer en las cosas bonitas.
Porque tu forma de amar es constante.
Porque sabes cuidar sin invadir.
Porque tienes un brillo propio que no se apaga.
Porque nuestros silencios compartidos dicen mucho.
Porque me regalaste calma cuando más la necesitaba.
Porque eres paciente con mis defectos.
Porque tu amor me hace sentir segura.
Porque cada foto contigo es un recuerdo que quiero guardar.
Porque me enseñaste que amar es algo mucho mas facil de lo que pensaba.
Porque contigo imagino un futuro bonito.
Porque eres tan tú, y eso es perfecto.
Porque me haces sonreír sin esfuerzo, incluso a distancia.
Porque hasta lo ordinario brilla contigo.
Porque eres el mejor «sí» que me ha dado la vida.
Porque nuestras bromas internas son un idioma secreto.
Porque cada día contigo vale la pena.
Porque eres lo mejor que me ha pasado.
Porque me elegiste, y yo te elijo y te amo y me amas y nos amamos.
Porque aun sin razones, te amaría igual.
Porque sos mi Vilu, y contigo todo mi mundo florece.`.split("\n");

const TYPES = ["rose","tulip","daisy","sunflower","small","lavender","cosmos","bell","peony"];
// Paleta botánica violeta, malva, rosa empolvado y pequeños acentos crema.
const PAL = {
  rose:["#C69AAE","#A8758D","#E5D4DA"],
  tulip:["#A58AAE","#765F83","#C9B6D0"],
  daisy:["#F5EDF0","#D9BD8F","#E5D4DA"],
  sunflower:["#E0C79E","#76536F","#C9A672"],
  small:["#A58AAE","#E5D4DA","#C69AAE"],
  lavender:["#B9A2C9","#80658F","#E5D4DA"],
  cosmos:["#D7AFC2","#A8758D","#F5EDF0"],
  bell:["#B7A0C9","#765F83","#E5D4DA"],
  peony:["#D8AFC0","#A8758D","#F5EDF0"],
  violet:["#8D68B1","#62417F","#E8D7F4"]
};

// Dibuja nueve variedades de flores, con capas, nervaduras y centros detallados.
function head(type, k){
  const [a,b,c] = PAL[type]; const x = 50, y = 46;
  const petals = (n,rx,ry,off,col,opacity=1)=>Array.from({length:n},(_,i)=>
    `<ellipse cx="${x}" cy="${y-off}" rx="${rx}" ry="${ry}" fill="${col}" opacity="${opacity}" stroke="#76536F55" stroke-width=".65" transform="rotate(${i*360/n} ${x} ${y})"/>`).join("");
  const center = `<circle cx="${x}" cy="${y}" r="8" fill="${b}" stroke="#76536F88" stroke-width="1.2"/><circle cx="${x-2}" cy="${y-2}" r="2" fill="${c}" opacity=".9"/><circle cx="${x+3}" cy="${y+2}" r="1.5" fill="${a}"/>`;
  if(type==="rose") return petals(10,10,14,13,c)+petals(8,9,11,9,a)+`<circle cx="${x}" cy="${y}" r="10" fill="${b}"/><path d="M43 47q7-12 14-1q-5 9-14 1zm5-2q4-8 9-2" fill="none" stroke="${c}" stroke-width="2"/>`;
  if(type==="tulip") return `<path d="M33 29Q25 65 50 68Q75 65 67 29L59 40L50 22L41 40Z" fill="${a}" stroke="${b}" stroke-width="1.2"/><path d="M50 23L59 40Q58 58 50 67Q42 58 41 40Z" fill="${b}" opacity=".8"/><path d="M50 29Q49 48 50 60" stroke="${c}" stroke-width="1.5" fill="none"/>`;
  if(type==="daisy") return petals(12,5,14,14,a)+center+`<circle cx="50" cy="46" r="12" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="1 3"/>`;
  if(type==="sunflower") return petals(20,4.5,15,16,c)+petals(20,4,12,14,a)+`<circle cx="50" cy="46" r="12" fill="${b}"/><circle cx="50" cy="46" r="8" fill="#49344F"/>${Array.from({length:12},(_,i)=>`<circle cx="${50+Math.cos(i*Math.PI/6)*5}" cy="${46+Math.sin(i*Math.PI/6)*5}" r="1" fill="${c}"/>`).join("")}`;
  if(type==="lavender") return `<path d="M50 65Q44 43 50 20" stroke="${b}" stroke-width="3" fill="none"/>`+Array.from({length:7},(_,i)=>`<ellipse cx="${i%2?44:56}" cy="${25+i*5}" rx="5" ry="8" fill="${i%2?a:b}" transform="rotate(${i%2?-28:28} ${i%2?44:56} ${25+i*5})"/>`).join("");
  if(type==="cosmos") return petals(8,8,17,15,a)+petals(8,4,11,10,c,.8)+center;
  if(type==="bell") return `<path d="M50 22Q31 22 33 43Q35 59 50 65Q65 59 67 43Q69 22 50 22Z" fill="${a}" stroke="${b}" stroke-width="1.2"/><path d="M50 25Q48 43 50 62M38 42Q50 49 62 42" stroke="${c}" stroke-width="1.5" fill="none"/><path d="M43 62l-3 7m10-7v8m7-8l3 7" stroke="${b}" stroke-width="1.5"/>`;
  if(type==="peony") return petals(12,10,15,13,c)+petals(10,9,12,9,a)+petals(7,6,8,5,b)+`<circle cx="50" cy="46" r="5" fill="${c}"/>`;
  if(type==="violet") return `<g stroke="${b}" stroke-width="1.1"><ellipse cx="50" cy="31" rx="10" ry="17" fill="${a}"/><ellipse cx="36" cy="42" rx="11" ry="16" fill="#A98BC8" transform="rotate(-48 36 42)"/><ellipse cx="64" cy="42" rx="11" ry="16" fill="#A98BC8" transform="rotate(48 64 42)"/><ellipse cx="41" cy="57" rx="11" ry="14" fill="${a}" transform="rotate(-22 41 57)"/><ellipse cx="59" cy="57" rx="11" ry="14" fill="${a}" transform="rotate(22 59 57)"/></g><path d="M50 39Q44 48 50 58Q56 48 50 39Z" fill="#F0D77A" stroke="#B58A43" stroke-width="1"/><circle cx="50" cy="47" r="3" fill="#FFF0B2"/><path d="M50 53Q45 58 43 61M50 53Q55 58 57 61" stroke="#E8D7F4" stroke-width="1.2" fill="none"/>`;
  return petals(5,7,8,8,k%2?a:c)+center;
}
function flowerSVG(type,i){
  const lean = (i%5-2)*2;
  return `<svg viewBox="0 0 100 170" aria-hidden="true">
   <path d="M30 168 Q32 154 28 146 M50 168 Q50 152 53 143 M70 168 Q68 156 74 149" stroke="#5C7A6B" stroke-width="3" fill="none" stroke-linecap="round"/>
   <path d="M50 66 Q${50+lean} 120 50 168" stroke="#6E8C7C" stroke-width="4" fill="none" stroke-linecap="round"/>
   <path d="M49 112Q34 92 19 103Q28 124 49 119Z" fill="#78977F" stroke="#A9B99A" stroke-width="1"/>
   <path d="M50 132Q70 109 84 119Q75 141 50 139Z" fill="#5C7A6B" stroke="#91A98C" stroke-width="1"/>
   <path d="M24 105Q36 110 46 116M78 121Q65 130 54 135" stroke="#C9D0B3" stroke-width="1" fill="none" opacity=".7"/>
   <path d="M50 150Q34 140 29 151Q40 163 50 157Q61 142 72 151Q64 164 50 160" fill="#78977F" opacity=".85"/>
   <g class="head"><circle cx="50" cy="46" r="35" fill="#C69AAE" opacity=".12"/>${head(type,i)}</g></svg>`;
}

const garden = document.getElementById("garden");
REASONS.forEach((txt,i)=>{
  const type = i === REASONS.length - 1 ? "violet" : TYPES[(i*7+Math.floor(i/3))%TYPES.length]; // la flor de la razón 100 siempre es una violeta
  const el = document.createElement("article");
  el.className = "plant";
  el.style.marginTop = ((i*37)%5)*16 + "px";          // alturas alternadas: aspecto natural
  el.style.setProperty("--s", (0.85 + ((i*13)%6)*0.05).toFixed(2)); // tamaños variados
  el.innerHTML = flowerSVG(type,i) + `<div class="num">${i+1}</div><p class="reason">${txt}</p>`;
  garden.appendChild(el);
});

// Destellos y corazones que flotan entre las flores (solo adorno)
["✦","♥","✧","✿"].forEach((s,k)=>{ for(let i=0;i<10;i++){
  const d=document.createElement("span"); d.className="deco"; d.textContent=s; d.setAttribute("aria-hidden","true");
  d.style.cssText=`left:${(i*37+k*23)%96}%;top:${(i*53+k*31)%97}%;animation-delay:${((i+k)%7)*.6}s;font-size:${11+(i%4)*5}px`;
  garden.appendChild(d); } });

// ---- Progreso y floración al desplazarse ----
const total = REASONS.length, pText = document.getElementById("pText"), pBar = document.getElementById("pBar");
let bloomed = 0;
function bloom(el){
  if(el.classList.contains("in")) return;
  el.classList.add("in"); io.unobserve(el); bloomed++;
  pText.textContent = `Razones descubiertas: ${bloomed} / ${total}`;
  pBar.style.width = (bloomed/total*100)+"%";
  if(bloomed===total) setTimeout(()=>finalIO.observe(document.getElementById("final")),400);
}
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting) bloom(en.target); });
},{threshold:.35, rootMargin:"0px 0px -8% 0px"});
const plants = [...document.querySelectorAll(".plant")];
plants.forEach(p=>io.observe(p));
// Si alguien salta rápido (arrastrando la barra), las flores que quedaron arriba también florecen
addEventListener("scroll",()=>plants.forEach(p=>{ if(p.getBoundingClientRect().bottom<0) bloom(p); }),{passive:true});

// ---- Dedicatoria final + lluvia de pétalos ----
const finalIO = new IntersectionObserver(en=>{
  if(en[0].isIntersecting){ en[0].target.classList.add("in"); rain(); finalIO.disconnect(); }
},{threshold:.4});
function rain(){
  const box = document.getElementById("petals");
  for(let i=0;i<28;i++){
    const p = document.createElement("i");
    p.style.left = Math.random()*100+"%";
    p.style.setProperty("--dx",(Math.random()*160-80)+"px");
    p.style.animationDuration = (6+Math.random()*6)+"s";
    p.style.animationDelay = (Math.random()*4)+"s";
    box.appendChild(p);
  }
  setTimeout(()=>box.replaceChildren(),14000);
}
document.getElementById("toTop").onclick = ()=>window.scrollTo({top:0,behavior:"smooth"});

// ---- Música de fondo (botón abajo a la derecha) ----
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
