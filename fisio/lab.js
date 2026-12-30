'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const names=['Ciclo cardíaco','Circulação','Débito e pressão','Barorreflexo','Caso integrado']
const ids=['ciclo','circulacao','debito','barorreflexo','caso']
const icons={
 pulse:'M1 13h5l3-6 4 12 4-16 2 10h4',
 play:'M6 4l13 8-13 8Z',pause:'M8 5v14M16 5v14',sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5L5 19',heart:'M12 21C-9 8 5-2 12 6c7-8 21 2 0 15Z',book:'M3 4q5-1 9 2 4-3 9-2v15q-4-1-9 2-4-3-9-2V4m9 2v15',loop:'M4 11a8 8 0 1 1 2 7M4 4v7h7',case:'M9 6H4v15h16V6h-5M9 3h6v5H9ZM8 14h8m-4-4v8',target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 11v2'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`
const fmt=(x,d=0)=>x.toFixed(d).replace('.',','),num=i=>String(i).padStart(2,'0')
const lab=$('#lab'),practice=$('#practice'),modal=$('#modal')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const storeKey='selvi:fisiologia:cv1'
let cleanup=()=>{},saved=true
function randomize(a){
 const v=a.slice()
 for(let i=v.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}
 return v
}
const home=$('#home'),station=$('#station'),desk=$('#desk')
const hero=`<div class="heroArt" aria-hidden="true"><div class="dial"></div>
 <svg viewBox="0 0 600 90" preserveAspectRatio="none"><path d="M0 47H48q9-15 18 0h15l6 10 9-49 10 76 7-37h42q14-24 29 0h243q10-14 20 0h18l6 10 8-49 10 76 7-37h25q14-24 29 0h50"/></svg>
 <img fetchpriority="high" src="cor.webp" alt=""></div>`
function popup(title,body){
 modal.innerHTML=`<div class="row"><h2 id="modalTitle">${title}</h2><button aria-label="Fechar" class="round" id="close">${icon('close')}</button></div>`+body
 $('#close').onclick=()=>modal.close()
 modal.showModal()
}
modal.onclose=()=>modal.querySelector('audio')?.pause()
const narrow=matchMedia('(max-width: 920px)')
function showTask(focus=false){
 station.classList.remove('inspect')
 desk.scrollTop=0
 if(focus){
  practice.querySelector('h3,h2')?.focus({preventScroll:true})
  if(narrow.matches||desk.getBoundingClientRect().top<0)desk.scrollIntoView({block:'start'})
 }
}
function inspect(){
 if(!narrow.matches)return
 station.classList.add('inspect')
 desk.scrollIntoView({block:'start'})
 $('#returnTask').focus({preventScroll:true})
}
const labNames=['gráfico','circuito','monitor','simulador','prontuário']
const key='selvi:fisiologia:cardio3'
const total=modules.reduce((n,m)=>n+m.items.length,0)
function retrieve(k){
 try{return JSON.parse(localStorage.getItem(k))||{}}catch{saved=false;return {}}
}
const raw=retrieve(key)
const historyData=raw&&typeof raw==='object'?raw:{}
const progress=modules.map(({items},i)=>{
 const r=historyData.rows?.[i]||{}
 const run=Array.isArray(r.run)&&r.run.length<=items.length&&r.run.every(v=>Number.isInteger(v)&&v>=0&&v<=4)?r.run:[]
 return {run, mastered:Array.isArray(r.mastered)?r.mastered.filter(j=>run[j]>0):[],best:Number.isInteger(r.best)?r.best:null}
})
let current=0,idx=0,review=null,round,selected,level
function startAt(){
 if(Number.isInteger(historyData.last)&&progress[historyData.last]&&progress[historyData.last].run.length<modules[historyData.last].items.length)return historyData.last
 return Math.max(0,progress.findIndex(r=>r.best===null))
}
function save(){
 try{historyData.rows=progress;historyData.last=current;localStorage.setItem(key,JSON.stringify(historyData))}catch{saved=false}
 refresh()
}
function refresh(){
 const done=progress.filter(r=>r.best!==null).length
 $('#progress').innerHTML=`<span class="ring" style="--p:${10*done}%">${icon('target')}</span><span><b>${done} de 10 módulos</b><small>Meu progresso</small></span>`
 if(!station.hidden){
  $$('#levels button').forEach((b,i)=>{b.classList.toggle('complete',progress[i].best!==null);b.setAttribute('aria-label','Módulo '+(i+1)+' · '+modules[i].name+(progress[i].best!==null?' · concluído':''))})
 }
}
function cover(){
 const next=startAt(),n=progress[next].run.length
 home.innerHTML=`<section class="feature">
 <div class="featureText"><div class="eyebrow">${icon('heart')}Sistema cardiovascular</div>
 <h2>Cardiologia</h2>
 <p>Do impulso elétrico à circulação. Interprete traçados, compare pacientes e teste o que muda a cada batimento.</p>
 <div class="facts"><span>10 módulos</span><span>${total} questões</span><span>Do fácil ao difícil</span></div>
 <div class="actions"><button class="primary" data-go="${next}">Questões <span>→</span></button><button id="how" class="pill">Como funciona?</button></div></div>`
 + hero + `</section>
 <div class="road"><div class="row"><span class="eyebrow">${n===modules[next].items.length?'Trilha concluída':n||next?'Continue de onde parou':'Ponto de partida'}</span><button class="see" id="openList">Ver módulos →</button></div>
 <h3>${num(next+1)} · ${modules[next].name}</h3>
 <div class="progressRail">${modules.map(({items},i)=>`<span><i style="width:${progress[i].best!==null?100:progress[i].run.length/items.length*100}%"></i></span>`).join('')}</div>
 <small>${saved?'Progresso salvo neste navegador.':'Armazenamento indisponível. O progresso vale só nesta página.'}</small></div>`
 $('#how').onclick=()=>popup('Como estudar',`<p>Abra <b>Questões</b> para seguir a sequência de Cardiologia. Os dez módulos combinam perguntas fáceis, intermediárias e difíceis. Você também pode escolher o módulo pelo número.</p><p>Consulte os dados ao lado da pergunta. No celular, use <b>Ver dados</b> ou o botão do simulador para abrir o painel. Nos módulos 2 a 10, use os botões A, B e C do laboratório para comparar as medidas.</p><p>Cada questão vale um acerto. A nota é a porcentagem de acertos na primeira resposta da rodada. Leia o comentário e, no fim, refaça os erros sem mudar a nota. Para tentar uma nota maior, refaça o módulo.</p>`)
 $('#openList').onclick=directory
}
function directory(){
 const old=[retrieve(storeKey),retrieve(storeKey+':desafio')].map(set=>ids.map((id,j)=>Number.isInteger(set[id]?.best)?names[j]+' · '+set[id].best+'%':'').filter(Boolean))
 popup('Cardiologia',`<p>${saved?'Melhor nota e questões respondidas neste navegador.':'O armazenamento local está indisponível.'}</p><div class="directory">${modules.map(({name,items},i)=>{
  const r=progress[i]
  return `<button data-go="${i}"><span>${num(i+1)}</span><b>${name}</b><small>${r.run.length}/${items.length}${r.best===null?'':' · '+r.best+'%'}</small></button>`
 }).join('')}</div>${old.some(a=>a.length)?'<details><summary>Histórico da versão anterior</summary>'+old.map((a,j)=>a.length?'<p>'+(j?'Questões':'Atividades guiadas')+'<br>'+a.join('<br>')+'</p>':'').join('')+'</details>':''}`)
}
$('#progress').onclick=directory
function go(i){
 const hash=i<0?'#inicio':'#modulo-'+num(i+1)
 if(location.hash!==hash)history.pushState(null,'',hash)
 openHash()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-go]')
 if(b)go(+b.dataset.go)
})
function openHash(){
 if(modal.open)modal.close()
 const hash=location.hash.slice(1)
 const n=ids.includes(hash.replace(/^tutorial-/,''))?0:modules.findIndex((_,i)=>hash==='modulo-'+num(i+1))
 const landing=n<0
 cleanup();cleanup=()=>{}
 home.hidden=!landing;station.hidden=landing
 document.body.classList.toggle('lesson',!landing)
 station.classList.remove('inspect')
 $('.back').href=landing?'./':'#inicio'
 $('.back').textContent=landing?'Menu inicial':'Fisiologia'
 $('#subtitle').innerHTML=icon('pulse')+(landing?'Selvi · Laboratórios':'Cardiologia · Questões')
 $('h1').textContent=landing?'Fisiologia interativa':modules[n].name
 document.title=$('h1').textContent+' · Selvi'
 home.innerHTML='';practice.innerHTML='';lab.innerHTML=''
 review=null
 if(landing){cover();refresh()}
 else{
  current=n;round=progress[n]
  $('#levels').innerHTML=modules.map(({name},i)=>`<button data-go="${i}" title="${name}" ${i===current?'aria-current="step"':''}>${num(i+1)}</button>`).join('')
  const here=$('#levels [aria-current]')
  $('#levels').scrollLeft=Math.max(0,here.offsetLeft-95)
  $('#related').innerHTML=`<a href="trilhas.html?r=3&n=20">${icon('book')}Anatomia · O caminho do sangue</a><a href="casos.html#fisiologia">${icon('case')}Caso clínico · Tontura ao levantar</a>`
  idx=round.run.length
  save()
  if(idx===modules[n].items.length)result()
  else ask()
 }
 window.scrollTo(0,0)
}
function missed(){
 return round.run.map((v,i)=>v&&!round.mastered.includes(i)?i:-1).filter(i=>i>=0)
}
function result(){
 cleanup();cleanup=()=>{}
 station.classList.remove('inspect');station.classList.add('done')
 lab.innerHTML=''
 const m=modules[current],count=round.run.filter(v=>v===0).length,score=Math.round(100*count/m.items.length)
 round.best=Math.max(round.best??0,score)
 save()
 const wrong=missed()
 practice.innerHTML=`<div class="result"><div class="eyebrow">Módulo ${num(current+1)} · ${count} de ${m.items.length} acertos</div>
 <div class="row"><h2 tabindex="-1">${score===100?'Tudo certo!':wrong.length?'Módulo concluído':'Revisão concluída'}</h2><strong>${score}%</strong></div>
 <p>Melhor nota · ${round.best}% · ${wrong.length?wrong.length+' para revisar':score===100?'Você acertou todas na primeira tentativa.':'Você corrigiu todos os erros. A nota registra a primeira tentativa.'}</p>
 <div class="actions">${wrong.length?`<button id="redo" class="primary">Revisar erros (${wrong.length})</button>`:''}
 <button class="${wrong.length?'pill':'primary'}" data-go="${current===9?-1:current+1}">${current===9?'Voltar à Fisiologia':'Próximo módulo'} →</button>
 <button id="again" class="pill">${icon('loop')}Refazer módulo</button></div>
 ${round.run.map((v,i)=>{const item=m.items[i];return v?`<details class="mistake"><summary>${round.mastered.includes(i)?'✓ ':''}${i+1}. ${item.q}</summary><p>Você marcou · ${item.options[v]}</p><p><b>${item.options[0]}</b> · ${item.why}</p></details>`:''}).join('')}</div>`
 if(wrong.length)$('#redo').onclick=()=>{review=randomize(wrong);idx=0;ask(true)}
 $('#again').onclick=()=>{round.run=[];round.mastered=[];go(current)}
 showTask(true)
}
function ask(focus=false){
 station.classList.remove('done','inspect')
 const m=modules[current],j=review?review[idx]:idx,item=m.items[j]
 const totalItems=review?review.length:m.items.length
 cleanup();cleanup=()=>{}
 level=item.lab
 selected=item.at
 if(current)comparison(m,item.at)
 else [cycle,route,balance,stand,patient][level](selected)
 const order=randomize([0,1,2,3,4])
 const title=`<div class="row"><div class="eyebrow">${review?'Revisão':'Questão'} ${idx+1} de ${totalItems}</div>
 <small class="difficulty d${item.difficulty}">${['','Fácil','Intermediária','Difícil'][item.difficulty]}</small>
 <button id="returnTask">Voltar</button></div>
 <div class="steps" aria-hidden="true">${Array.from({length:totalItems},(_,i)=>`<i class="${i<=idx?'lit':''}"></i>`).join('')}</div>
 <h3 tabindex="-1">${item.q}</h3>`
 function frame(body){
  practice.innerHTML=`<div class="task">${title}<div class="taskBody"><button id="inspect">Ver ${current?'dados':labNames[level]} ↗</button>${body}</div></div>`
  $('#inspect').onclick=inspect;$('#returnTask').onclick=()=>showTask(true)
 }
 frame(`<div class="answers">${order.map((v,i)=>`<button><span>${'ABCDE'[i]}</span><b>${item.options[v]}</b></button>`).join('')}</div>`)
 $$('.answers button').forEach((b,i)=>b.onclick=()=>{
  const chosen=order[i]
  if(review){if(!chosen)round.mastered.push(j)}
  else round.run.push(chosen)
  const last=idx+1===totalItems
  if(!review&&last)round.best=Math.max(round.best??0,Math.round(round.run.filter(v=>v===0).length*100/totalItems))
  save()
  const comment=`<div class="explanation"><div class="${chosen?'failure':'success'}">${chosen?'Vamos revisar':'✓ Resposta correta'}</div>
  ${chosen?`<p>Sua resposta · ${item.options[chosen]}</p>`:''}<b>${item.options[0]}</b><p>${item.why}</p></div>
  <button id="continue" class="primary">${last?'Ver resultado':'Próxima questão'} →</button>`
  frame(comment)
  $('#continue').onclick=()=>{if(last)result();else{idx++;ask(true)}}
  showTask(true)
 })
 showTask(focus)
 if(focus&&!narrow.matches)$('#workspace').scrollIntoView({block:'start'})
}
// Escalas comuns entre os três registros de cada módulo.
function illustration(view,v){
 const [a,b,c,d]=v
 const label=(x,y,s,size=14)=>`<text x="${x}" y="${y}" fill="#fff1ea" text-anchor="middle" stroke="none" font-size="${size}">${s}</text>`
 const line=(path,fill='none',color='#ffb9bb',width=3)=>`<path d="${path}" stroke="${color}" fill="${fill}" stroke-width="${width}" stroke-linejoin="round"/>`
 const grid=(dx,dy)=>`<defs><pattern id="dotsGrid" width="${dx}" height="${dy}" patternUnits="userSpaceOnUse"><path d="M${dx} 0H0V${dy}" stroke="#ffedeb" stroke-opacity=".24" stroke-width="1" fill="none"/></pattern></defs><rect width="540" height="200" fill="url(#dotsGrid)"/>`
 let drawing='',caption=''
 switch(view){
 case 1:{
  const path=[]
  // 0,25 unidade por ms. P de 80 ms. QRS de 80 ms.
  for(let x=10;x<540;x+=a/4){
   const q=x+b/4
   path.push(`H${x} q10 -28 20 0 H${q} l3 8 5 -81 6 96 6 -23 h7 q15 -42 30 0`)
  }
  drawing=grid(50,50)+'<clipPath id="ecgBox"><rect width="540" height="200"/></clipPath><g clip-path="url(#ecgBox)">'+line('M0 120'+path.join('')+'H800')+'</g>'+label(20,89,'P')+label(18+b/4,32,'R')+label(52+b/4,83,'T')+label(270,226,'Tempo · 200 ms por quadrado grande')
  caption='Registro de uma derivação simulada. A escala vertical é ilustrativa.'
  break
 }
 case 2:{
  const left=54+(b-30)*3.7,right=54+(a-30)*3.7,peak=194-c
  drawing=line('M54 20V194H506','none','#e6c9cc',1)+line(`M${right} 181V${peak+38} C${right-25} ${peak-13} ${left+44} ${peak-13} ${left} ${peak+24} V190Q${right-45} 190 ${right} 181Z`,'#ef8ba12b')+label(45,14,'mmHg',12)+label(left,214,b)+label(right,214,a)+label(488,214,'mL')+label((right+left)/2,128,'← ejeção')+label((right+left)/2,173,'enchimento →')
  caption='Pressão do ventrículo esquerdo no eixo vertical e volume no horizontal. Sentido anti-horário.'
  break
 }
 case 3:{
  const x=270-105*b,w=210*b,h=49*a
  drawing=`<rect x="${x}" y="${112-h}" height="${2*h}" width="${w}" rx="5" fill="#ec8c9f44" stroke="#ffc4c6" stroke-width="3"/>`+line(`M${x} 42h${w}m-${w} -5v10m${w} -10v10M270 112v-${h}`,'none','#ffecc0',2)+label(270,27,'Comprimento × '+fmt(b))+label(317,107,'r × '+fmt(a,1))+line('M15 112h31l-8 -8m8 8-8 8M494 112h31l-8 -8m8 8-8 8')+label(270,207,'ΔP = '+c+' mmHg')
  caption='A escala do raio é ampliada para facilitar a comparação. As setas indicam apenas o sentido.'
  break
 }
 case 4:{
  const base=190-(b-60)*1.6,amp=(a-b)*1.6
  let p='M40 '+base
  for(let x of [40,280])p+=` C${x+15} ${base} ${x+25} ${base-amp} ${x+53} ${base-amp} S${x+92} ${base-amp*.55} ${x+102} ${base-amp*.55} q5 ${-amp*.11} 12 ${-amp*.06} Q${x+144} ${base-amp*.15} ${x+240} ${base}`
  drawing=[60,80,100,120,140,160].map((n,i)=>label(18,195-32*i,n,12)+line('M40 '+(190-32*i)+'H520','none','#ffffff30',1)).join('')+line(p)+label(280,222,'Pressão aórtica (mmHg) · dois ciclos')
  caption='Observe a amplitude entre o pico e o fim da diástole. As ondas são ilustrativas.'
  break
 }
 case 5:{
  drawing='<rect x="24" y="75" width="492" height="82" rx="41" fill="#d5668344" stroke="#ffc4c9" stroke-width="2"/>'+label(270,117,'Capilar')+label(270,30,'Interstício')
  ;[a,b,c,d].forEach((n,i)=>{
   const x=72+i*131,dir=i===0||i===3?-1:1,y=75+dir*n*1.55
   if(n)drawing+=line(`M${x} 75V${y} l-5 ${-dir*7}m5 ${dir*7}l5 ${-dir*7}`,'none',i<2?'#ffb9bb':'#a6ddff')
   drawing+=label(x,184,['Pc','Pi','πc','πi'][i]+' = '+n)
  })
  drawing+=label(270,221,'Pressões em mmHg')
  caption='Setas para fora e para dentro representam o efeito de cada pressão no modelo clássico. Rosa indica força hidrostática e azul, oncótica.'
  break
 }
 case 6:{
  const len=60000/c*.56
  drawing=label(270,29,'Duração de um batimento')+`<rect x="46" y="57" width="${len}" height="52" rx="6" fill="#aad7f4"/><rect x="46" y="57" width="${d*.56}" height="52" rx="6" fill="#f196aa"/>`+label(116,135,'Sístole · '+d+' ms')+label(46+len-60,135,'Diástole')+line('M46 153H494','none','#fffbf566',1)+[0,200,400,600,800].map(n=>label(46+n*.56,173,n)).join('')+label(270,217,'Tempo · ms')
  caption='Rosa indica sístole e azul, diástole. A escala de tempo é a mesma nos três cenários.'
  break
 }
 case 7:{
  drawing=label(270,29,'Conteúdo de O₂ (mL/L)')+['Arterial','Venoso misto'].map((s,i)=>label(77,86+i*74,s)+`<rect x="148" y="${60+i*74}" width="${v[i+1]*1.65}" height="40" fill="${i?'#98d7ff':'#ffacba'}" rx="7"/>`+label(175+v[i+1]*1.65,86+i*74,v[i+1])).join('')+label(270,217,'Consumo · '+fmt(a)+' mL/min')
  caption='As barras representam a quantidade de oxigênio por litro de sangue. Não representam a saturação.'
  break
 }
 case 8:{
  drawing=[0,1,2,3,4].map(n=>label(22,195-n*40,n)+line('M47 '+(190-n*40)+'H508','none','#ffffff38',1)).join('')+line('M47 190 '+Array.from({length:81},(_,i)=>'L'+(47+i*b/80*1.1).toFixed(1)+' '+(190-a*40*Math.sin(Math.PI*i/80)).toFixed(2)).join(' ')+'Z','#ffa8b23d')+label(54,16,'m/s')+[0,100,200,300,400].map(n=>label(47+n*1.1,213,n)).join('')+label(524,213,'ms')
  caption='Velocidade em função do tempo. O eixo vertical indica o módulo da velocidade, sem codificar a orientação do transdutor.'
  break
 }
 case 9:{
  drawing=label(270,26,'Pressões medidas · mmHg')+['Média arterial','PVC','POAP'].map((s,i)=>{const n=[a,c,d][i];return label(78,75+i*60,s)+`<rect x="160" y="${51+i*60}" height="38" width="${5*n}" rx="6" fill="${['#ffa8b7','#99cef2','#f5d49f'][i]}"/>`+label(185+5*n,75+i*60,fmt(n))}).join('')
  caption='Mesmo eixo de pressão para as três medidas. Compare também o débito cardíaco de cada paciente.'
 }
 }
 return `<svg class="viz" role="img" aria-label="${caption}" viewBox="0 0 540 238">${drawing}</svg><p>${caption}</p>`
}
function comparison(m,at){
 lab.innerHTML=`<div class="panel reader">
 <div class="eyebrow">${icon('pulse')}Laboratório · ${num(current+1)}</div><h2>${m.view}</h2>
 <div class="scenarios">${m.cases.map(x=>`<button>${x.title}</button>`).join('')}</div>
 <div class="dark figure"></div>
 <div class="measurements"></div>
 <p class="hint">${m.description}</p></div>`
 const buttons=$$('.scenarios button')
 function show(i){
  const v=m.cases[i].values
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  $('.figure').innerHTML=illustration(current,v)
  $('.measurements').innerHTML=m.labels.map((name,j)=>`<div><small>${name}</small><strong>${fmt(v[j],Number.isInteger(v[j])?0:1)}</strong></div>`).join('')
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));show(at)
}
const pink='#c13562',blue='#397393',gold='#997032',plum='#5b375d'
function plot(samples,fields,min,max,h){
 const y=v=>h-5-(v-min)*(h-10)/(max-min)
 return `<svg class="graph" viewBox="0 0 500 ${h}" preserveAspectRatio="none" aria-hidden="true">
 ${fields.map(([k,color,dash])=>`<path d="${samples.map((p,i)=>(i?'L':'M')+(500*i/(samples.length-1)).toFixed(2)+' '+y(p[k]).toFixed(2)).join('')}" stroke="${color}" fill="none" stroke-width="2.1" vector-effect="non-scaling-stroke" ${dash?'stroke-dasharray="5 3"':''}/>`).join('')}</svg>`
}
function chart(){
 const samples=Array.from({length:401},(_,i)=>cardio.sample(i*2))
 const name=(color,k,label)=>`<span style="--c:${color}">${label} <b id="${k}"></b></span>`
 return `<div class="chart">
 <div class="tracing"><div class="key"><b>ECG</b><small>mV</small><span style="--c:#5b375d"><b id="ecg"></b></span></div><div class="track">
 ${plot(samples,[['ecg',plum]],-.4,1.27,68)}<i style="left:7%">P</i><i style="left:29%">QRS</i><i style="left:50%">T</i></div></div>
 <div class="tracing"><div class="key"><b>Pressão</b><small>mmHg</small>${name(blue,'ao','Aorta')}${name(pink,'lv','VE')}${name(gold,'la','AE')}</div><div class="track">
 ${plot(samples,[['lv',pink],['ao',blue],['la',gold,true]],-3,135,130)}</div></div>
 <div class="tracing"><div class="key"><b>Volume VE</b><small>mL</small>${name(pink,'vol','')}</div><div class="track">${plot(samples,[['vol',pink]],40,130,74)}</div></div>
 <div class="gridLayer"><span class="systole"><b>B1</b><b>B2</b></span><div class="cursor"></div>
 <input type="range" min="0" max="800" value="0" id="timeline" aria-label="Instante do ciclo em milissegundos"></div>
 <div class="ticks row"><span>0</span><span>200</span><span>400</span><span>600</span><span>800 ms</span></div></div>`
}
// O laço usa as mesmas amostras e o mesmo relógio do diagrama.
function loopChart(){
 const paths=cardio.phases.map(([t],i)=>{
  const end=cardio.phases[i+1]?.[0]||800
  let d=''
  for(let x=t;x<=end;x+=2){const m=cardio.sample(x);d+=(t===x?'M':'L')+(60+4*(m.vol-30)).toFixed(2)+' '+(235-m.lv*1.5).toFixed(2)}
  return `<path d="${d}" stroke="${[gold,plum,pink,blue,gold][i]}" stroke-width="3.6"/>`
 })
 return `<div id="loop" hidden><svg viewBox="0 0 462 290" role="img" aria-label="Laço pressão-volume do ventrículo esquerdo, em sentido anti-horário">
 <g stroke="#eadeda">${[0,40,80,120].map(y=>`<path d="M60 ${235-y*1.5}H440"/>`).join('')}<path d="M140 30V235M420 30V235"/></g>
 <g stroke="none" fill="#664b56" font-size="14"><text x="12" y="19">Pressão do VE (mmHg)</text>
 ${[0,40,80,120].map(y=>`<text x="49" y="${240-y*1.5}" text-anchor="end">${y}</text>`).join('')}
 <text x="140" y="254" text-anchor="middle">50</text><text x="420" y="254" text-anchor="middle">120</text>
 <text x="250" y="279" text-anchor="middle">Volume do VE (mL)</text>
 <text x="259" y="39" fill="${pink}">← Ejeção</text><text x="218" y="204">Enchimento →</text>
 <text x="281" y="125" text-anchor="middle" font-size="17" fill="#67253f" id="pvNow"></text>
 <text x="281" y="151" text-anchor="middle">Volume sistólico · 70 mL</text></g>
 ${paths.join('')}<circle id="pvDot" r="7" fill="#67253f" stroke="white" stroke-width="2"/></svg></div>`
}
function cycle(){
 const phases=cardio.phases
 lab.innerHTML=`<div class="deck">
 <div id="viewer">
  <div class="viewerTop row"><div class="switch" aria-label="Vista do coração"><button aria-pressed="true" id="surface">Exterior</button><button aria-pressed="false" id="inside">Em corte</button></div>
  <span class="rate">${icon('heart')}75 bpm</span></div>
  <div id="picture"><div class="orbit"></div><img src="cor.webp" alt="Coração em vista anterior" fetchpriority="high"></div>
  <div id="section" hidden>${ventricle()}</div>
  <div class="read"><div><small>Mitral</small><span id="mitral"></span></div><div><small>Aórtica</small><span id="aortic"></span></div></div>
 </div>
 <div class="panel monitor">
 <div class="row"><div><div class="eyebrow" id="diagram">Diagrama de Wiggers</div><h2>Ciclo cardíaco</h2></div>
 <button class="pill" id="listen" aria-haspopup="dialog">${icon('sound')}Ausculta</button></div>
 ${chart()}${loopChart()}
 <div class="transport row"><button id="run" class="round primary"></button><div class="time"><span id="now"></span> <small>/ 800 ms</small></div>
 <button class="pill" id="changeGraph">Pressão × volume</button>
 <select id="speed" aria-label="Velocidade de reprodução"><option value=".125">0,125×</option><option selected value=".25">0,25×</option><option value=".5">0,5×</option><option value="1">1×</option></select></div>
 <p class="hint" id="graphHelp"></p>
 </div></div>
 <section class="panel phases">
 <div class="row"><h3 id="phase"></h3><small id="interval"></small></div>
 <div class="phaseList">${phases.map((p,i)=>`<button data-at="${i}" aria-label="${p[1]}">${['Fim do enchimento','Contração','Ejeção','Relaxamento','Enchimento'][i]}</button>`).join('')}</div>
 <p id="explain"></p></section>`
 const viewer=$('#viewer'),section=$('#section'),run=$('#run'),timeline=$('#timeline'),phaseBtns=$$('[data-at]'),cursor=$('.cursor'),time=$('#now'),data=['ao','lv','la','vol','ecg'].map(k=>[k,$('#'+k)])
 const loop=$('#loop'),dot=$('#pvDot'),pvNow=$('#pvNow')
 let playing=!reduced.matches,ms=0,prev=-1,frameId,last=0,rate=.25
 function draw(){
  const m=cardio.sample(ms)
  time.textContent=Math.round(ms)+' ms'
  if(loop.hidden){
   timeline.value=Math.round(ms)
   cursor.style.left=ms/8+'%'
   for(const [k,v] of data)v.textContent=fmt(m[k],k==='ecg'?2:0)
  }else{
   dot.setAttribute('cx',60+4*(m.vol-30))
   dot.setAttribute('cy',235-m.lv*1.5)
   pvNow.textContent=fmt(m.lv)+' mmHg  ·  '+fmt(m.vol)+' mL'
  }
  if(!section.hidden)moveHeart(m,ms)
  else viewer.style.setProperty('--pulse',(.14+.68*(120-m.vol)/70).toFixed(2))
  const i=m.phase
  if(prev===i)return
  prev=i
  for(const k of ['mitral','aortic']){
   const v=$('#'+k)
   v.textContent=m[k]?'Aberta':'Fechada'
   v.classList.toggle('open',m[k])
  }
  $('#phase').textContent=phases[i][1]
  $('#interval').textContent=phases[i][0]+'–'+(phases[i+1]?.[0]||800)+' ms'
  $('#explain').textContent=phases[i][2]
  phaseBtns.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 }
 function step(t){
  if(narrow.matches&&!station.classList.contains('inspect')){frameId=0;last=0;return}
  if(!last)last=t
  if(t-last>=32){ms=(ms+Math.min(80,t-last)*rate)%800;last=t;draw()}
  frameId=requestAnimationFrame(step)
 }
 function play(next){
  cancelAnimationFrame(frameId)
  playing=next;last=0;run.innerHTML=icon(next?'pause':'play')
  run.setAttribute('aria-label',next?'Pausar':'Reproduzir')
  if(next)frameId=requestAnimationFrame(step)
 }
 function seek(t){play(false);ms=t;draw()}
 function changeGraph(pv){
  loop.hidden=!pv;$('.chart').hidden=pv
  $('#changeGraph').textContent=pv?'Ver Wiggers':'Pressão × volume'
  $('#diagram').textContent=pv?'Laço pressão-volume':'Diagrama de Wiggers'
  $('#graphHelp').textContent=pv?'Siga o ponto no sentido anti-horário. Os trechos verticais representam mudanças de pressão com volume constante.':'Arraste sobre o gráfico para pausar. VE e AE indicam o ventrículo e o átrio esquerdos.'
  draw()
 }
 $('#changeGraph').onclick=()=>changeGraph(loop.hidden)
 run.onclick=()=>play(!playing)
 timeline.onpointerdown=()=>play(false)
 timeline.oninput=()=>seek(+timeline.value)
 $('#speed').onchange=e=>rate=+e.target.value
 phaseBtns.forEach((b,i)=>b.onclick=()=>seek((phases[i][0]+(phases[i+1]?.[0]||800))/2))
 for(const [b,cut] of [[$('#surface'),false],[$('#inside'),true]]){
  b.onclick=()=>{
   $('#picture').hidden=cut;section.hidden=!cut
   $('#surface').setAttribute('aria-pressed',!cut)
   $('#inside').setAttribute('aria-pressed',cut)
   draw()
  }
 }
 function focusTime(t){changeGraph(false);$('#inside').click();seek(t)}
 $('#listen').onclick=()=>{
  play(false)
  popup('Ausculta cardíaca',`<p>Ouça os pares de bulhas com fones. A primeira, B1, marca o início da sístole ventricular. A segunda, B2, marca o início da diástole.</p>
  <audio controls preload="metadata" src="osce/beat72.mp3"></audio><p class="hint">Gravação real de aproximadamente 74 bpm. O gráfico usa um ciclo didático de 75 bpm e não acompanha o áudio. Fonte · PhysioNet, EPHNOGRAM.</p>
  <div class="actions"><button class="pill" id="b1">Localizar B1</button><button class="pill" id="b2">Localizar B2</button></div>`)
  for(const [id,t] of [['b1',180],['b2',500]])$('#'+id).onclick=()=>{modal.close();focusTime(t)}
 }
 const hide=()=>{if(document.hidden)play(false)}
 document.addEventListener('visibilitychange',hide)
 const resume=()=>{if(playing&&!frameId)play(true)}
 const observe=new MutationObserver(resume)
 observe.observe(station,{attributes:true,attributeFilter:['class']})
 narrow.addEventListener?.('change',resume)
 cleanup=()=>{play(false);observe.disconnect();narrow.removeEventListener?.('change',resume);document.removeEventListener('visibilitychange',hide)}
 changeGraph(false);play(playing)
 focusTime(selected)
}
function route(){
 const nodes=['Veias cavas','Átrio direito','Valva tricúspide','Ventrículo direito','Valva pulmonar','Artérias pulmonares','Capilares pulmonares','Veias pulmonares','Átrio esquerdo','Valva mitral','Ventrículo esquerdo','Valva aórtica','Aorta','Capilares sistêmicos']
 lab.innerHTML=`<div class="deck"><div class="dark circuit">
 <div class="eyebrow">Circulação pulmonar e sistêmica</div>
 <svg viewBox="0 0 340 330" role="img" aria-label="Trajeto pelo coração, pulmões e tecidos. O ponto dourado marca sua posição.">
 <g stroke-width="5" fill="none" stroke-linejoin="round">
 <path stroke="#91cfea" d="M170 296H28V109H109V215H68V53H170"/>
 <path stroke="#772d47" stroke-width="11" d="M68 120V98"/>
 <path stroke="#91cfea" d="M68 120V98"/>
 <path stroke="#ff9da6" d="M170 53H312V109H231V215H272V296H170"/>
</g>
 <g stroke="#ffccd0" fill="#461d35"><rect x="113" y="35" width="114" height="36" rx="18"/><rect x="113" y="278" width="114" height="36" rx="18"/></g>
 <g stroke="#91cfea" fill="#234762"><rect x="83" y="86" width="52" height="47" rx="16"/><path d="M87 182H131L154 247Q74 230 87 182Z"/></g>
 <g stroke="#ff9da6" fill="#892f47"><rect x="205" y="86" width="52" height="47" rx="16"/><path d="M209 182H253Q266 230 186 247Z"/></g>
 <path fill="none" stroke="#fff" stroke-width="2" d="M22 246l6-7 6 7M62 91l6-7 6 7M306 78l6 7 6-7M266 249l6 7 6-7M103 152l6 7 6-7M225 152l6 7 6-7"/>
 <g text-anchor="middle" font-size="14" fill="white">${['Pulmões','AD','VD','AE','VE','Tecidos'].map((v,i)=>`<text x="${[170,109,113,231,227,170][i]}" y="${[58,115,211,115,211,301][i]}">${v}</text>`).join('')}</g>
 <circle id="dot" r="8" fill="#ffe0a1" stroke="#bc7950" stroke-width="2"/></svg>
 <div class="row"><span style="color:#98d9ff">● Menos O₂</span><span style="color:#ffc1c8">● Mais O₂</span></div></div>
 <div class="panel routeInfo"><div class="eyebrow">Ponto dourado</div><h2>O caminho do sangue</h2>
 <div class="chain"></div><p>AD e AE são os átrios direito e esquerdo. VD e VE são os ventrículos.</p><p>O azul representa sangue com menos oxigênio. O rosa indica sangue mais oxigenado.</p></div></div>`
 const coords=[[28,180],[90,109],[109,159],[94,205],[73,215],[68,67],[144,53],[312,72],[250,109],[231,159],[245,205],[265,215],[272,250],[142,296]]
 function highlight(i){
  const [x,y]=coords[i]
  $('#dot').setAttribute('cx',x);$('#dot').setAttribute('cy',y)
  $('.chain').textContent=nodes[i]
 }
 $('.routeInfo').insertAdjacentHTML('beforeend','<input type="range" aria-label="Etapa da circulação" min="0" max="13" id="nodeIndex">')
 $('#nodeIndex').value=selected
 $('#nodeIndex').oninput=e=>highlight(+e.target.value)
 highlight(selected)
}
function balance(){
 const params=[['Frequência cardíaca','bpm',50,130,75],['Volume sistólico','mL/bat',40,105,70],['Resistência vascular sistêmica','mmHg·min/L',10,24,16]]
 lab.innerHTML=`<div class="deck"><div class="dark gauges">
 <div class="eyebrow">Monitor hemodinâmico</div>
 <div class="metric"><small>Débito cardíaco</small><div><b id="flow"></b> L/min</div><div class="meter"><i id="outBar"></i></div></div>
 <div class="metric"><small>Pressão arterial média</small><div><b id="map"></b> mmHg</div><div class="meter"><i id="mapBar"></i></div></div>
 <div class="equations"><div id="eq1"></div><div id="eq2"></div></div></div>
 <div class="panel controls"><div class="row"><h2>Débito e pressão</h2><button class="round" id="restore" aria-label="Restaurar valores">${icon('loop')}</button></div>
 ${params.map(([title,u,min,max,v],i)=>`<label class="parameter"><span class="row"><b>${title}</b><output id="out${i}" for="p${i}"></output></span>
 <input type="range" id="p${i}" min="${min}" max="${max}" value="${v}" aria-label="${title}"><span class="row labels"><span>${min}</span><span>${max}</span></span></label>`).join('')}
 <p class="hint">As variáveis são independentes neste experimento. No organismo, elas se influenciam. A pressão venosa central foi fixada em 5 mmHg. As barras indicam a escala do simulador.</p>
 </div></div>`
 const sliders=$$('.parameter input')
 const values=()=>sliders.map(b=>+b.value)
 function update(){
  const [h,v,r]=values(),{flow,map}=cardio.output(h,v,r)
  sliders.forEach((b,i)=>$('#out'+i).textContent=b.value+' '+params[i][1])
  if($('.readings'))$('.readings').textContent=fmt(flow,2)+' L/min · '+fmt(map,1)+' mmHg'
  $('#flow').textContent=fmt(flow,2)
  $('#map').textContent=fmt(map,1)
  $('#outBar').style.width=(flow/13.65*100)+'%'
  $('#mapBar').style.width=(map/333*100)+'%'
  $('#eq1').textContent='Débito = '+h+' × '+v+' ÷ 1.000'
  $('#eq2').textContent='Pressão média = 5 + '+fmt(flow,3).replace(/0$/,'')+' × '+r
 }
 sliders.forEach(b=>b.oninput=update)
 $('#restore').onclick=()=>{sliders.forEach((b,i)=>b.value=selected[i]);update()}
 $('#restore').click()
}
function stand(){
 const samples=Array.from({length:181},(_,i)=>{
  const t=-5+i/4,[m,h]=cardio.posture(t,0),[m2,h2]=cardio.posture(t,1)
  return {m,h,m2,h2}
 })
 const graph=(key,title,u,min,max)=>`<div class="post"><div class="row"><b>${title}</b><small>${u}</small></div><div class="track">${plot(samples,[[key,blue],[key+'2',pink,true]],min,max,90)}<div class="cursor"></div></div>
 <div class="leg"><span>Preservada <b id="${key}"></b></span><span>Insuficiente <b id="${key}2"></b></span></div></div>`
 lab.innerHTML=`<div class="deck">
 <div class="dark upright">
 <div class="eyebrow">Mudança de postura</div><h2 id="standingTitle"></h2>
 <svg viewBox="0 0 330 256" role="img" aria-label="Acúmulo de sangue nas pernas ao passar da posição deitada para a posição em pé">
 <defs><linearGradient id="pool" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffa4b8"/><stop offset=".48" stop-color="#ac5576"/><stop id="bottom" offset="1"/></linearGradient></defs>
 <g id="human">
 <circle cx="165" cy="33" r="19" fill="#eba5ac"/>
 <path d="M155 55Q134 57 130 68L113 140Q113 152 124 146L142 91L143 126Q139 134 140 145L145 232Q147 243 157 235L165 153L173 235Q184 242 185 233L190 143L187 91L206 146Q218 152 217 140L200 68Q195 57 175 55Z" fill="url(#pool)" stroke="#edacb8"/>
 <path id="veins" d="M150 224L154 154Q154 137 165 128L165 95M180 224L176 154Q176 137 165 128" stroke="#98d5ed" fill="none" opacity=".9"/>
 <path d="M170 98C144 78 164 71 170 80C183 68 193 82 170 98" fill="#9d153f" stroke="#fcd2c3"/></g>
 <path d="M34 247H296" stroke="#f8b4b4" opacity=".4"/></svg>
 <p id="standingText"></p></div>
 <div class="panel postMonitor">
 <div class="row"><h2>Barorreflexo</h2><button id="rise" class="primary">Levantar</button></div>
 ${graph('m','Pressão arterial média','mmHg',70,100)}${graph('h','Frequência cardíaca','bpm',65,94)}
 <label for="postTime" class="row"><b>Tempo desde a mudança</b><output id="seconds"></output></label>
 <input type="range" id="postTime" min="-5" max="40" step="0.25" value="-5">
 <div class="row labels"><span>−5 s</span><span>40 s</span></div>
 <p class="hint">Duas respostas simuladas à mesma mudança de posição. O tempo zero marca o momento de levantar. A reprodução está acelerada. Arraste para comparar os valores.</p>
 </div></div>`
 const slide=$('#postTime'),rise=$('#rise')
 let timer=0
 function stop(){
  clearInterval(timer);timer=0;rise.textContent=+slide.value>=40?'Repetir':+slide.value===-5?'Levantar':'Continuar'
 }
 function show(t){
  slide.value=t
  $('#seconds').textContent=fmt(t,2).replace(/,00$/,'')+' s'
  $('.postMonitor').style.setProperty('--moment',(t+5)/45*100+'%')
  const [m,h]=cardio.posture(t,0),[m2,h2]=cardio.posture(t,1)
  for(const [k,v] of Object.entries({m,h,m2,h2}))$('#'+k).textContent=fmt(v)
  $('#human').setAttribute('transform','rotate('+(t<0?-90:0)+' 165 128)')
  $('#veins').setAttribute('stroke-width',3+Math.min(Math.max(t/6,0),1)*6)
  $('#bottom').setAttribute('stop-color',t<=0?'#a15172':'#568cb9')
  $('#standingTitle').textContent=t<0?'Em repouso':t<7?'De pé':'Compensação'
  $('#standingText').textContent=t<0?'Antes de levantar, compare as duas curvas. O que vai acontecer com o retorno de sangue ao coração?':t<7?'Parte do sangue se acumula nas pernas. Cai o retorno venoso, o enchimento ventricular diminui e o coração ejeta menos sangue.':'Com o reflexo preservado, aumentam a frequência cardíaca e o tônus vascular. Na resposta insuficiente, a pressão permanece mais baixa.'
 }
 rise.onclick=()=>{
  if(timer)return stop()
  if(+slide.value>=40||+slide.value<0)show(0)
  if(reduced.matches){show(+slide.value<6?6:40);stop();return}
  rise.textContent='Pausar'
  timer=setInterval(()=>{show(Math.min(40,+slide.value+.25));if(+slide.value>=40)stop()},75)
 }
 slide.oninput=()=>{show(+slide.value);stop()}
 cleanup=stop
 show(selected);stop()
}
function patient(){
 lab.innerHTML=`<div class="deck clinical">
 <div class="dark profile"><img src="osce/fotos/m20.webp" alt="Paulo Reis, paciente simulado"><div><div class="eyebrow">Paciente simulado · 68 anos</div><h2>Paulo Reis</h2></div>
 <blockquote>“Minha vista escurece quando fico de pé e melhora ao deitar.”</blockquote></div>
 <div class="panel findings"><div class="eyebrow">Caso integrado · Pronto atendimento</div><h2>Tontura ao levantar</h2>
 <p>Há uma semana, Paulo sente tontura ao se levantar e quase caiu. A dose de um diurético aumentou há dez dias. Ele relata que bebe pouca água.</p>
 <table><caption>Pressão arterial</caption><thead><tr><th>Posição</th><th>Sistólica</th><th>Diastólica</th></tr></thead><tbody>
 <tr><td>Deitado</td><td>132</td><td>82</td></tr>
 <tr><td>Em pé, após 3 min</td><td>103</td><td>65</td></tr></tbody></table>
 <p class="hint">Valores em mmHg. A tontura reaparece durante a segunda medida.</p>
 </div></div>`
}
window.addEventListener('hashchange',openHash)
narrow.addEventListener?.('change',()=>showTask())
openHash()
