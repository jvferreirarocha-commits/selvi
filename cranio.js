'use strict'
const visual=typeof lessonFigures!=='undefined'
let loading=false,revision=0
const params=new URLSearchParams(location.search)
const levelNo=selectedLevel()
const level=levels[levelNo-1]
const practice=/^[123]$/.test(params.get('revisao'))?Number(params.get('revisao')):0
const limit=practice?0:level.limit||0
const $=s=>document.querySelector(s), input=$('input'),tiles=$('#tiles'),game=$('#game')
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const timeText=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
const names=['Reescreva','Complete','Identifique']
let revealed,round,idx,order,word,guess,fixed,help,miss,hint,waiting,review,historyList,total,timeStart,elapsed,clock
const images={}
function loadViews(id,priority){
 if(images[id])return
 images[id]=[0,1].map(v=>{
 const img=new Image()
 img.fetchPriority=priority
 img.src=viewSource(levelNo,id,v)
 return img
 })
}
$('h1 b').textContent='Nível '+levelNo
document.title='Nível '+levelNo+' · '+areaName+' | Selvi'
$('#summary .label').textContent=areaName+' · Nível '+levelNo
if(limit)$('.stats .tag').textContent='Tempo restante'
if(original&&levelNo===3)$('#primary span').textContent='Inferior'
if(original&&levelNo===5){
 $('#primary span').textContent='Conjunto'
 $('#other span').textContent='Detalhe'
 $('#bone').alt='Ossículo da audição em destaque'
}
const buttons=[$('#primary'),$('#other')]
function view(v){
 $('#bone').src=images[order[idx]][v].src
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===v)))
}
buttons.forEach((b,i)=>b.onclick=()=>view(i))
let advance, pausedAt, retry=false
function showTime(){
 $('time').textContent=timeText(limit?Math.max(0,limit-elapsed):elapsed)
 $('time').classList.toggle('urgent',!!limit&&limit-elapsed<=20)
}
function stopClock(){
 clearInterval(clock);clock=null
}
function tick(){
 if(clock==null||pausedAt!=null||loading)return
 elapsed=Math.floor((performance.now()-timeStart)/1000)
 showTime()
 if(limit&&elapsed>=limit){
 stopClock();clearTimeout(advance)
 game.hidden=true;$('#summary').hidden=false
 retry=true
 $('#summary h2').textContent='Tempo esgotado'
 $('#score').textContent='Rodada '+(round+1)+' · '+(idx+Number(waiting))+' de '+order.length+' respostas em 3 minutos.'
 $('#review').textContent='Repita esta rodada para avançar. As anteriores continuam valendo.'
 $('#next').textContent='Repetir rodada '+(round+1)
 $('#next').focus({preventScroll:true})
 }
}
function startClock(){
 if(clock!=null)return
 timeStart=performance.now()
 clock=setInterval(tick,500)
}
document.addEventListener('visibilitychange',()=>{
 if(clock==null)return
 if(document.hidden){tick();pausedAt=performance.now()}
 else if(pausedAt!=null){timeStart+=performance.now()-pausedAt;pausedAt=null;tick()}
})
function shuffle(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function makeOrders(){
 const first=level.ids.slice()
 const mixed=shuffle(first.slice())
 const shifted=k=>first.map(i=>mixed[(mixed.indexOf(i)+k)%mixed.length])
 return [first,shifted(1),shifted(2)]
}
function start(n){
 round=n
 if(!historyList||(!round&&!retry)||practice){historyList=makeOrders();total=[]}
 order=historyList[n];idx=0;review=[];elapsed=0;pausedAt=null;retry=false
 showTime()
 $('#summary').hidden=true;game.hidden=false
 document.querySelectorAll('.rounds span').forEach((s,i)=>{
 s.className=i===n?'here':!practice&&i<n?'done':''
 s.textContent=!practice&&i<n?'✓':i+1
 })
 $('#instruction').textContent=(practice?'Revisão · ':'')+'Rodada '+(n+1)+' de 3 · '+names[n]
 $('.assist').hidden=!n
 question()
}
async function showPlate(id){
 const token=++revision,figure=lessonFigures[id],caption=$('#caption'),retryBtn=$('#retryImage')
 loading=true
 $('#bone').removeAttribute('src')
 for(const b of buttons){b.disabled=true;b.querySelector('img').removeAttribute('src')}
 caption.textContent='Carregando imagem…'
 retryBtn.hidden=true
 const start=performance.now()
 try{
  const urls=await fetchPlate(figure)
  if(token!==revision)return
  buttons.forEach((b,v)=>b.querySelector("span").textContent=anglesFor(figure)[v])
  images[id]=urls.map(src=>({src}))
  buttons.forEach((b,v)=>{b.querySelector('img').src=urls[v];b.disabled=false})
  view(0)
  caption.textContent=plateLabel(figure)
  loading=false
  if(clock!=null)timeStart+=performance.now()-start
  if(idx+1<order.length)fetchPlate(lessonFigures[order[idx+1]]).catch(()=>{})
 }catch{
  if(token!==revision)return
  caption.textContent='A imagem não carregou.'
  retryBtn.hidden=false
  retryBtn.onclick=()=>{if(clock!=null)timeStart+=performance.now()-start;showPlate(id)}
 }
}
function question(){
 const name=bones[order[idx]][0];word=name.replace(/[- ]/g,'');fixed=round===1?2:0
 guess=word.slice(0,fixed);revealed=help=miss=waiting=false;hint=''
 if(visual){
 tiles.style.setProperty('--size',Math.min(8,79/(word.length+1))+'vw')
 showPlate(order[idx])

 }else{
 loadViews(order[idx],"high")
 buttons.forEach((b,v)=>b.querySelector('img').src=images[order[idx]][v].src)
 view(0)
 if(idx+1<order.length)loadViews(order[idx+1],"low")
 }
 $('#counter').textContent=(original?'Osso ':'Item ')+(idx+1)+' de '+order.length
 const progress=$('.progress')
 progress.classList.toggle('continuous',order.length>20)
 progress.style.setProperty('--fill',(idx+1)*100/order.length+'%')
 progress.innerHTML=order.length>20?'':order.map((_,i)=>'<i class="'+(i<idx?'past':i===idx?'now':'')+'"></i>').join('')
 tiles.className=round?'slots':'guided'
 tiles.classList.toggle('long',word.length>9)
 tiles.classList.toggle('verylong',word.length>14)
 tiles.innerHTML=name.split(/[- ]/).map((part,j)=>'<span'+(j?' data-space':'')+'></span>'+'<span></span>'.repeat(part.length-1)).join('')
 $('#hint').disabled=false;$('#reveal').disabled=false
 input.value='';input.disabled=false
 input.focus({preventScroll:true})
 paint()
}
function paint(){
 const wrong=!norm(word).startsWith(norm(guess))
 for(let i=0;i<word.length;i++){
 const s=tiles.children[i]
 const has=i<guess.length,bad=has&&norm(guess[i])!==norm(word[i])
 s.textContent=bad?guess[i]:has||!round||revealed?word[i]:''
 s.className=bad?'wrong':i<fixed?'given':has?'typed':i===guess.length?'current':''
 }
 const message=$('#message')
 message.dataset.status=waiting?'ok':wrong?'error':''
 message.textContent=waiting?'Correto! '+bones[order[idx]][0]+(visual?'':' · '+bones[order[idx]][1]):wrong?'Letra incorreta. Tente outra ou apague para corrigir.':hint||(!round?(visual?'Reescreva o nome da estrutura em destaque.':bones[order[idx]][1]):round===1?'Digite as letras que faltam.':'Identifique a estrutura em destaque.')
 $('#letter').disabled=waiting||revealed
 $('#reveal').disabled=waiting||revealed
 $('#hint').disabled=waiting||!!hint
}
function type(k){
 if(loading||waiting||game.hidden)return
 if(k==='Backspace'){
 if(guess.length>fixed)guess=guess.slice(0,-1)
 paint();return
 }
 if(!/^[a-záéíóúâêôãõüç]$/i.test(k))return
 startClock();tick();if(game.hidden)return
 if(!norm(word).startsWith(norm(guess)))guess=guess.slice(0,-1)
 guess+=k.toLowerCase()
 if(!norm(word).startsWith(norm(guess)))miss=true
 if(norm(word)===norm(guess)){
 waiting=true
 if(miss||help)review.push(bones[order[idx]][0])
 if(idx===order.length-1)stopClock()
 advance=setTimeout(()=>{if(++idx===order.length)finish();else question()},650)
 }
 paint()
}
function aid(mode){
 if(loading)return
 if(waiting||round===0)return
 help=true
 if(mode==='hint')hint=bones[order[idx]][1]

 else{
 if(!norm(word).startsWith(norm(guess)))guess=guess.slice(0,-1)
 if(mode==='reveal'||guess.length+1>=word.length){
 hint='Resposta revelada. Digite para continuar.'
 tiles.classList.replace('slots','guided')
 revealed=true
 }else{
 fixed=guess.length+1;guess=word.slice(0,fixed)
 }
 }
 paint();input.focus({preventScroll:true})
}
$('#hint').onclick=()=>aid('hint')
$('#letter').onclick=()=>aid('letter')
$('#reveal').onclick=()=>aid('reveal')
function finish(){
 stopClock()
 total.push({elapsed,review})
 game.hidden=true;$('#summary').hidden=false
 const last=round===2&&!practice,errors=last?total.flatMap(a=>a.review):review
 const count=order.length*(last?3:1),seconds=last?total.reduce((s,a)=>s+a.elapsed,0):elapsed
 const saved=!last||markComplete(levelNo)
 $('#summary h2').textContent=practice?'Revisão concluída!':last?'Nível '+levelNo+' concluído!':'Rodada '+(round+1)+' concluída!'
 $('#score').textContent=(count-errors.length)+' de '+count+' respostas de primeira'+(round?' e sem pedir ajuda':'')+' · '+timeText(seconds)
 $('#review').textContent=(errors.length?'Para revisar — '+[...new Set(errors)].join(', ')+'.':'Você acertou tudo de primeira!')+(saved?'':' Não foi possível salvar o progresso neste navegador.')
 $('#next').textContent=practice?'Repetir revisão':last?'Treinar novamente':'Iniciar rodada '+(round+2)
 $('#next').focus({preventScroll:true})
}
$('#next').onclick=()=>start(retry||practice?round:(round+1)%3)
function keyboard(on){
 $('#keyboard').hidden=!on;$('#toggle').setAttribute('aria-expanded',String(on))
}
keyboard(matchMedia('(pointer:coarse)').matches)
$('#toggle').onclick=()=>keyboard($('#keyboard').hidden)
for(const row of ['qwertyuiop','asdfghjkl','zxcvbnm<']){
 const line=document.createElement('div');line.className='keys'
 for(const c of row){
 const b=document.createElement('button')
 b.textContent=c==='<'?'⌫':c
 if(c==='<'){b.className='erase';b.setAttribute('aria-label','Apagar letra')}
 b.onclick=()=>type(c==='<'?'Backspace':c)
 line.append(b)
 }
 $('#keyboard').append(line)
}
input.oninput=e=>{
 if(e.isComposing)return
 let v=input.value;input.value=''
 if(v.length>1&&fixed&&norm(v).startsWith(norm(word.slice(0,fixed))))v=v.slice(fixed)
 for(const c of v)type(c)
}
document.addEventListener('keydown',e=>{
 if(document.querySelector('#expandido[open]'))return
 if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing||game.hidden)return
 if(e.key==='Backspace'||/^[a-záéíóúâêôãõçü]$/i.test(e.key)){
 e.preventDefault()
 if(!e.repeat||e.key==='Backspace')type(e.key)
 }
})
start(practice?practice-1:0)
if(!original){
 $('h1 span').textContent=areaName+' · '
 $('#bone').alt='Estrutura em destaque · '+areaName
 $('#summary a').href=menuHref
 input.setAttribute('aria-label','Nome da estrutura')
}
if(practice&&/^[0-5]$/.test(params.get('tema'))){
 const originUrl=location.pathname.split('/').pop()+location.search.split('&revisao=')[0]
 for(const link of [$('.back'),$('#summary a')]){
  link.href='anatomia.html?tema='+params.get('tema')+'&origem='+encodeURIComponent(originUrl)+'#revisao'
  link.textContent='Voltar à revisão'
 }
}
