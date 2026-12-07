const modal=document.getElementById('finalModal');const finalLink=document.getElementById('finalAdventure');const stay=document.getElementById('stayButton');const go=document.getElementById('goButton');
const progressKey='gioVilu_adventures_visited';
function visited(){try{return JSON.parse(localStorage.getItem(progressKey)||'[]')}catch{return []}}
function mark(n){const a=visited();if(!a.includes(n)){a.push(n);localStorage.setItem(progressKey,JSON.stringify(a))}}
document.querySelectorAll('[data-adventure]').forEach(card=>{card.addEventListener('click',e=>{const n=Number(card.dataset.adventure);if(n===6){const firstFive=[1,2,3,4,5].every(x=>visited().includes(x));if(!firstFive){e.preventDefault();modal.hidden=false;go.onclick=()=>{modal.hidden=true;mark(6);location.href=card.href};return}}mark(n)})});
stay.addEventListener('click',()=>modal.hidden=true);modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.hidden=true});
const stars=document.querySelector('.stars');for(let i=0;i<70;i++){const s=document.createElement('span');s.textContent=Math.random()>.5?'✦':'·';s.style.cssText=`position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${Math.random()*9+5}px;color:#e5d4da;opacity:${Math.random()*.5+.12};`;stars.appendChild(s)}
