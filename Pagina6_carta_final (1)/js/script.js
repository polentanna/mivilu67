/* ===== PÁGINA 6 · Carta final =====
   PARA EDITAR LA CARTA: cambia los párrafos del arreglo LETTER (una cadena = un párrafo).
   La firma y la dedicatoria final se editan en index.html (#sign y #dedic). */
const LETTER = [
 "No sé por dónde empezar, y ojala en lo que va de esta cartita virtual me quede hasta con ganas de dedicarte mas cosas, espero te guste a pesar de que solo sean unas pocas palabras que van viajando en una pantalla. Pero bueno te hice toda esta gran página interactiva con muchos de nuestros bellos recuerdos que tuvimos a lo largo del año porque se que tal vez no sea la mejor con las palabras asi que busque otra forma de que veas lo mucho que te amo, y quería que esto se sintiera como lo que sos para mí: algo íntimo, cálido y guardado con cariño.",
 "Mami, espero te haya gustado todas las cosas que puse sobre las dos, trate de que sea lo mas nuestro posible, colocando cosas que nos gustan a ambas, con las canciones que me recomendaste y agregando cosas que vos misma me pediste, espero te hayas dado cuenta de todos los pequeños detalles que fui agregandole, disculpa si no pude entregartelo antes por cuestion de tiempo, pero bueno, por fin pude terminar la sorpersa, me pregunto si te lo esperabas o si te sorprendi alv.",
 "Espero seguir aprendiendo cosas contigo, porque contigo me di cuenta que el amor no siempre llega con ruido,que a veces llega en una conversación larga, en un mensaje a mitad del día, en un abrazo que dura un poquito más y es mas calido que el de los demas. Esas pequeñas cosas son las que hoy sostienen mi felicidad.",
 "Gracias por tu paciencia, como cuando no encuentro las palabras adecuadas en muchos momentos, o ando de caprichosa y no quiero hablar y me vuelvo non verbal y me tratas como tu bebita asjajs como amo eso. También por tu acompañamiento y palabras tan reconfortantes cuando más las necesito, por creer en mí aun cuando yo dudo. Gracias por reír conmigo, por escucharme y por hacerme sentir que puedo ser yo misma, sin miedos y por elegirme.",
 "Me cambiaste de una forma que aun no logro expicarlo del todo. Me enseñaste que puedo sentir cosas que no sabia que yo también podia ser capaz, me mostraste lo facil que es amar a otra persona y que tambien puedo ser amada, sinceramente no se que iba a ser de mi año si es que vos no hubieras estado en el, contigo pude conllevarlo de mejor manera, en serio muchas gracias por haberme acompañado y seguir ahi a pesar de yo no darte bolaa.",
 "No te prometo un camino perfecto, pero sí que quiero recorrerlo contigo. Quiero seguir creando recuerdos contigo hasta que me sean imposibles ponerlos todos en una misma página web como ahora, quiero seguir siendo ese lugar a donde puedas acudir cuando tengas cualquier contratiempo, el lugar donde se te curen todos tus pesares, asi como lo sos para mi",
 "Si algún día dudas de lo que significas para mí, volve a esta carta. Aquí está escrito, con toda la sinceridad que tengo, que eres lo mejor que me ha pasado y que te elijo, hoy y todos los días, mi vilu <3."
];
const $ = id => document.getElementById(id);
const env = $("envelope"), reader = $("reader"), music = $("music"), mBtn = $("musicBtn");
let rendered = false;

// ---- Música (el navegador exige un clic para reproducir) ----
function setMusic(on){
  if(on){ music.play().then(()=>{ mBtn.classList.add("on"); mBtn.textContent="❚❚ Pausar música"; mBtn.setAttribute("aria-pressed","true"); })
         .catch(()=>{ mBtn.textContent="♪ Música no disponible"; }); }
  else { music.pause(); mBtn.classList.remove("on"); mBtn.textContent="♪ Reproducir música"; mBtn.setAttribute("aria-pressed","false"); }
}
mBtn.onclick = () => setMusic(music.paused);

// ---- Abrir el sobre: solapa → carta sube → se muestra la carta ----
env.onclick = () => {
  if(env.classList.contains("open")) return;
  env.classList.add("open");
  $("tap").style.display = "none";
  burst();                                      // corazones y destellos al abrir
  // (la música ya empezó al llegar la carta; ver js/game.js)
  setTimeout(()=>env.classList.add("flipped"), 450);
  setTimeout(showLetter, 1900);
};
$("again").onclick = showLetter;

function showLetter(){
  reader.hidden = false; reader.scrollTop = 0;
  if(!rendered){
    $("body").innerHTML = LETTER.map(t=>`<p class="line">${t}</p>`).join("");
    rendered = true;
  }
  // aparición progresiva: un párrafo cada ~1.4 s
  const items = [...document.querySelectorAll(".line"), $("sign"), $("dedic"), $("close")];
  items.forEach(el=>el.classList.remove("show"));
  items.forEach((el,i)=>setTimeout(()=>el.classList.add("show"), 700 + i*1400));
}
$("close").onclick = () => { reader.hidden = true; $("again").hidden = false; };
document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !reader.hidden) $("close").click(); });

// Corazones y destellos que salen del sobre al abrirlo (solo visual)
function burst(){
  const r = env.getBoundingClientRect();
  for(let i=0;i<16;i++){
    const s = document.createElement("span"); s.className="fly"; s.textContent=["♥","✦","✧"][i%3]; s.setAttribute("aria-hidden","true");
    s.style.left=(r.left+r.width/2)+"px"; s.style.top=(r.top+r.height/2)+"px";
    s.style.setProperty("--dx",(Math.random()*340-170)+"px"); s.style.setProperty("--dy",(-90-Math.random()*240)+"px");
    s.style.fontSize=(14+Math.random()*14)+"px"; s.style.animationDelay=(i*0.06)+"s";
    document.body.appendChild(s); setTimeout(()=>s.remove(),3200);
  }
}
