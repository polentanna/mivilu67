from PIL import Image
from collections import deque
import numpy as np, os, shutil, zipfile
root='/mnt/data/p3edit/pagina3_memoria_pareja'
assets=root+'/assets/cards'
os.makedirs(assets,exist_ok=True)
# Process all existing jpgs: remove connected beige background sampled from corners, save transparent PNG and update paths.
for fn in os.listdir(assets):
 if not fn.lower().endswith(('.jpg','.jpeg','.png')): continue
 p=os.path.join(assets,fn); im=Image.open(p).convert('RGB'); a=np.array(im).astype(np.int16); h,w=a.shape[:2]
 # estimate background from four corners
 samples=np.array([a[0,0],a[0,w-1],a[h-1,0],a[h-1,w-1]])
 bg=np.median(samples,axis=0)
 # connected flood fill from border for pixels sufficiently close to background color
 dist=np.sqrt(((a-bg)**2).sum(axis=2)); candidate=dist<58
 seen=np.zeros((h,w),bool); q=deque()
 for x in range(w):
  if candidate[0,x]: seen[0,x]=1;q.append((0,x))
  if candidate[h-1,x] and not seen[h-1,x]: seen[h-1,x]=1;q.append((h-1,x))
 for y in range(h):
  if candidate[y,0] and not seen[y,0]: seen[y,0]=1;q.append((y,0))
  if candidate[y,w-1] and not seen[y,w-1]: seen[y,w-1]=1;q.append((y,w-1))
 while q:
  y,x=q.popleft()
  for yy,xx in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)):
   if 0<=yy<h and 0<=xx<w and candidate[yy,xx] and not seen[yy,xx]: seen[yy,xx]=1;q.append((yy,xx))
 alpha=np.where(seen,0,255).astype('uint8')
 # feather near-edge background pixels to avoid beige fringe
 near=(dist>=58)&(dist<88)&(~seen); alpha[near]=np.minimum(alpha[near],np.clip((dist[near]-58)*8,0,255).astype('uint8'))
 rgba=np.dstack([a.clip(0,255).astype('uint8'),alpha]); out=os.path.splitext(fn)[0]+'.png'
 Image.fromarray(rgba,'RGBA').save(os.path.join(assets,out),optimize=True)
 os.remove(p)
# replace Gio/Vilu using the user's latest combined image, crop each half and remove connected background
src=Image.open('/mnt/data/nosottras alv.jpg').convert('RGB')
for name,box in [('glasses_girl',(90,25,610,830)),('purple_hoodie_girl',(650,25,1175,830))]:
 im=src.crop(box); ar=np.array(im).astype(np.int16); h,w=ar.shape[:2]
 # sample background at corners (beige)
 samples=np.array([ar[0,0],ar[0,-1],ar[-1,0],ar[-1,-1]]); bg=np.median(samples,axis=0)
 d=np.sqrt(((ar-bg)**2).sum(axis=2)); cand=d<62; seen=np.zeros((h,w),bool); q=deque()
 for x in range(w):
  if cand[0,x]:seen[0,x]=1;q.append((0,x))
  if cand[-1,x] and not seen[-1,x]:seen[-1,x]=1;q.append((h-1,x))
 for y in range(h):
  if cand[y,0] and not seen[y,0]:seen[y,0]=1;q.append((y,0))
  if cand[y,-1] and not seen[y,-1]:seen[y,-1]=1;q.append((y,w-1))
 while q:
  y,x=q.popleft()
  for yy,xx in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)):
   if 0<=yy<h and 0<=xx<w and cand[yy,xx] and not seen[yy,xx]:seen[yy,xx]=1;q.append((yy,xx))
 alpha=np.where(seen,0,255).astype('uint8'); near=(d>=62)&(d<100)&(~seen);alpha[near]=np.clip((d[near]-62)*6.7,0,255).astype('uint8')
 out=Image.fromarray(np.dstack([ar.clip(0,255).astype('uint8'),alpha]),'RGBA')
 bbox=out.getbbox(); out=out.crop(bbox); out.thumbnail((560,760),Image.Resampling.LANCZOS);out.save(os.path.join(assets,name+'.png'),optimize=True)
# patch js image paths
js=open(root+'/script.js',encoding='utf8').read()
for n in ['glasses_girl','purple_hoodie_girl','cat','snoopy','mafalda','basket','solder','console']:
 js=js.replace(f'{n}.jpg',f'{n}.png')
# remove old message list; pair-specific defaults + local editable config
start=js.index('const sweetMessages=')
end=js.index(';',start)+1
msg="""const defaultMessages={
 you:['Gio, tu sonrisa es mi recuerdo favorito. ♡','Cada aventura es mejor cuando estás conmigo.','Me encanta ser tu compañera de equipo.'],
 vilu:['Vilu, hacés que cualquier día sea especial. ♡','Si pudiera elegir otra vez, te elegiría a vos.','Tu abrazo siempre se siente como hogar.'],
 cat:['Un recuerdo chiquito que guarda mucho cariño.','Hasta los días simples brillan con vos.','Con vos, todo tiene un poquito de magia.'],
 snoopy:['Nuestro humor raro es de mis cosas favoritas.','Siempre quiero más momentos así con vos.','Qué suerte coincidir en esta aventura.'],
 mafalda:['Me gusta descubrir el mundo a tu lado.','Sos mi persona favorita para compartir ideas.','Con vos nunca faltan historias que contar.'],
 basket:['Siempre hacemos un gran equipo.','Mi mejor jugada fue encontrarte. ♡','Que nunca nos falten aventuras juntas.'],
 solder:['Como este cautín, vos encendés mi alegría.','Juntas podemos crear cosas increíbles.','Gracias por construir recuerdos conmigo.'],
 esp32:['Nuestra conexión es mi favorita.','Ni mil circuitos superan lo que siento por vos.','Sos mi señal favorita, siempre fuerte. ♡']
};
let pairMessages=JSON.parse(localStorage.getItem('gioPairMessages')||'null')||JSON.parse(JSON.stringify(defaultMessages));"""
js=js[:start]+msg+js[end:]
# showMatchMessage function replaced with options UI
old="function showMatchMessage(){matchText.textContent=sweetMessages[(matchedPairs-1)%sweetMessages.length];matchMessage.hidden=false;continueButton.focus();}"
new="""function showMatchMessage(){
 const pairId=firstCard?.dataset.pair || lastMatchedPair;
 const choices=pairMessages[pairId]||defaultMessages[pairId];
 matchText.textContent='Elegí uno de estos tres mensajitos ♡';
 const old=matchCard.querySelector('.message-choices'); if(old)old.remove();
 const list=document.createElement('div');list.className='message-choices';
 choices.forEach((message,i)=>{const b=document.createElement('button');b.type='button';b.className='message-choice';b.textContent=message;b.addEventListener('click',()=>{list.remove();matchText.textContent=message;continueButton.hidden=false;});list.appendChild(b);});
 matchCard.insertBefore(list,continueButton);continueButton.hidden=true;matchMessage.hidden=false;
} """
# Need capture pair id before firstCard reset
js=js.replace('let pendingFinish=false;','let pendingFinish=false, lastMatchedPair=null;\nconst matchCard=document.querySelector(".match-card");')
js=js.replace('matchedPairs++;pairsEl.textContent=`${matchedPairs}/8`;firstCard=null;secondCard=null;', 'matchedPairs++;pairsEl.textContent=`${matchedPairs}/8`;lastMatchedPair=firstCard.dataset.pair;firstCard=null;secondCard=null;')
js=js.replace(old,new)
# editor UI initializer inserted before listeners
insert="""
function buildMessageEditor(){
 const host=$('messageEditor'); if(!host)return;
 host.innerHTML='';
 PAIRS.forEach(pair=>{const group=document.createElement('details');group.className='edit-pair';const sum=document.createElement('summary');sum.textContent=pair.name+' · 3 mensajes';group.appendChild(sum);
 (pairMessages[pair.id]||defaultMessages[pair.id]).forEach((value,i)=>{const label=document.createElement('label');label.textContent='Mensaje '+(i+1);const area=document.createElement('textarea');area.rows=2;area.maxLength=180;area.value=value;area.addEventListener('input',()=>{pairMessages[pair.id][i]=area.value;localStorage.setItem('gioPairMessages',JSON.stringify(pairMessages));});label.appendChild(area);group.appendChild(label);});host.appendChild(group);});
}
buildMessageEditor();
"""
needle='continueButton.addEventListener('
js=js.replace(needle,insert+'\n'+needle)
open(root+'/script.js','w',encoding='utf8').write(js)
# html add editor and hide continue initially? already hidden toggled on message. add section before game panel
html=open(root+'/index.html',encoding='utf8').read()
html=html.replace('<section class="game-panel">','<details class="message-editor"><summary>✎ PERSONALIZAR LOS 3 MENSAJES DE CADA RECUERDO</summary><p>Podés editar los textos ahora o después. Se guardan en este navegador para la próxima partida.</p><div id="messageEditor"></div></details>\n\n    <section class="game-panel">')
open(root+'/index.html','w',encoding='utf8').write(html)
# CSS for editor and transparent card artwork on colored card
css=open(root+'/style.css',encoding='utf8').read()
css += '''\n/* Mensajes editables por recuerdo */\n.message-choices{display:grid;gap:9px;margin:18px 0 22px}.message-choice{font-family:'VT323',font-size:24px;line-height:1.15;color:#382448;background:#f8dce9;border:2px solid #f5a9cb;padding:11px 13px;cursor:pointer;box-shadow:3px 3px 0 #100b19}.message-choice:hover{background:#d9f0e5;transform:translateY(-2px)}\n.message-editor{margin:16px 0 20px;padding:13px 15px;background:rgba(42,30,61,.92);border:2px solid #72568a;box-shadow:4px 4px 0 #100b19;color:#f6e8f5}.message-editor>summary{font-family:'Press Start 2P';font-size:8px;line-height:1.8;color:var(--pink);cursor:pointer}.message-editor p{font-size:20px;color:#cdbbdc}.edit-pair{border-top:1px solid #59436d;padding:9px 0}.edit-pair summary{font-family:'Press Start 2P';font-size:8px;color:var(--mint);cursor:pointer;padding:7px 0}.edit-pair label{display:block;font-size:18px;color:#e9d8f1;margin:8px 0}.edit-pair textarea{display:block;width:100%;margin-top:4px;resize:vertical;background:#171126;color:#fff0df;border:1px solid #8e6ca5;padding:9px;font:18px 'VT323';}.card-front{background:linear-gradient(145deg,#f3a9cb,#c9a8f3 55%,#a8e6cf);}\n.card-front .art{width:92%;height:82%;object-fit:contain;background:transparent;mix-blend-mode:normal}.card-front .caption{background:rgba(255,245,250,.82);border-radius:3px;padding:3px 5px}\n'''
open(root+'/style.css','w',encoding='utf8').write(css)
# README
open(root+'/LEEME.txt','w',encoding='utf8').write('MEMORIA DE PAREJA - GIO\nAbrí index.html en Chrome o Firefox.\nAntes o durante la partida, desplegá “Personalizar los 3 mensajes de cada recuerdo” para editar los tres textos de cada pareja. Los cambios quedan guardados en el navegador mediante localStorage. Al acertar una pareja, elegí uno de los tres mensajes para continuar. Las ilustraciones tienen fondo transparente y se muestran sobre el color de la carta.\n')
