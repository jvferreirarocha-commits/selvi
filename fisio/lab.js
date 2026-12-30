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
let level,records={},cleanup=()=>{},saved=true
function randomize(a){
 const v=a.slice()
 for(let i=v.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}
 return v
}
const home=$('#home'),station=$('#station'),desk=$('#desk')
const guide=[
 'Arraste o gráfico para pausar o ciclo. Use “Em corte” para comparar as valvas com as curvas de pressão e volume.',
 'Comece nas veias cavas. Acompanhe o ponto dourado no circuito e escolha por onde o sangue passa em seguida.',
 'Mova os controles e observe o monitor. Em cada meta, ajuste o único controle liberado e confira o valor.',
 'Toque em “Levantar” e compare as curvas. Arraste a linha do tempo para observar a pressão e o pulso no mesmo instante.',
 'Leia a história de Paulo e compare as duas medidas de pressão. Use esses dados para justificar cada resposta.'
]
const stepsByTopic={
 0:[guide[0],'Compare a pressão do átrio esquerdo (AE) com a do ventrículo esquerdo (VE) e a da aorta. Confira as duas valvas na vista em corte.','Alterne para “Pressão × volume” e compare os limites do laço.','Abra “Ausculta”, ouça a gravação e toque em “Localizar B2”. Observe o que muda nas valvas.'],
 3:[guide[3],'Examine os primeiros segundos em pé. Compare a pressão com a mudança na frequência cardíaca.','Compare as duas curvas de pressão aos 30 segundos. Pense no que muda para o cérebro.'],
 4:[guide[4],'Compare a queda de cada pressão com os critérios de hipotensão ortostática.','Relacione a mudança da medicação e a ingestão de água com o retorno de sangue ao coração.','Pense em qual sinal vital deveria acompanhar a pressão nas duas posições.']
}
const labNames=['gráfico','circuito','monitor','simulador','prontuário']
const descriptions=['Relacione as valvas ao ECG e às curvas de pressão.','Siga o sangue pelo coração, pulmões e tecidos.','Ajuste a frequência, o volume e a resistência.','Compare duas respostas ao ficar de pé.','Investigue a tontura de Paulo ao levantar.']
const artwork=[
 'M5 33h14l6-10 8 24 9-39 7 25h18l5-6 5 6h14M5 48h86',
 'M40 18H26a11 11 0 0 0-11 11v6a11 11 0 0 0 11 11h12m18 0h13a11 11 0 0 0 11-11v-6a11 11 0 0 0-11-11H56M30 41l7 5-7 5m34-28-7-5 7-5M48 43C21 27 44 21 48 29c5-8 27-2 0 14Z',
 'M17 43a31 31 0 0 1 62 0M48 43l18-20M21 27l6 3m5-14 3 6m13-10v7m28 9-7 3M28 49h40M52 43a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 'M7 15h11c10 0 8 29 20 29s9-30 28-30h23M7 25h9c9 0 9 28 22 28s15-10 31-10h20M50 9v46',
 'M30 16H19v37h54V16H62M35 10h22v12H35ZM27 37h10l5-8 7 16 5-8h11'
]
let tutorial=false
const challengeKey=storeKey+':desafio'
function loadScores(key){
 const dataOut={}
 try{
  const data=JSON.parse(localStorage.getItem(key))
  for(const k of ids)if(Number.isInteger(data?.[k]?.best))dataOut[k]={best:data[k].best,tries:Number(data[k].tries)||1}
 }catch{saved=false}
 return dataOut
}
const courses=[loadScores(challengeKey),loadScores(storeKey)]
function nav(){
 records=courses[+tutorial]
 const n=ids.filter(k=>courses[0][k]).length
 $('#progress').innerHTML=`<span class="ring" style="--p:${20*n}%">${icon('target')}</span><span><b>${n} de 5 desafios</b><small>Meu progresso</small></span>`
 if(level<0)return
 $('#levels').innerHTML=names.map((name,i)=>`<button data-go="${i}" ${level===i?'aria-current="step"':''}><span>${records[ids[i]]?icon('check'):num(i+1)}</span>${name}</button>`).join('')
 const active=$('#levels [aria-current]')
 $('#levels').scrollLeft=Math.max(0,active.offsetLeft-16)
 $('#tutorial').setAttribute('aria-pressed',tutorial)
 $('#challenge').setAttribute('aria-pressed',!tutorial)
}
function cover(){
 const next=t=>Math.max(0,ids.findIndex(k=>!courses[+t][k]))
 const target=next(false),start=next(true)
 home.innerHTML=`<section class="feature">
 <div class="featureText"><div class="eyebrow">${icon('heart')}Laboratório 01</div>
 <h2>Sistema <em>cardiovascular</em></h2>
 <p>Do primeiro batimento à consulta. Explore um coração em ação, teste suas hipóteses e resolva um caso clínico.</p>
 <div class="actions"><button class="primary" data-go="${start}" data-mode="tutorial">${icon('book')}${start?'Continuar tutorial':'Começar tutorial'}</button>
 <button class="pill" data-go="${target}" data-mode="challenge">${target?'Continuar desafio':'Ir para o desafio'} <span>→</span></button></div></div>
 <div class="heroArt" aria-hidden="true"><div class="dial"></div>
 <svg viewBox="0 0 600 90" preserveAspectRatio="none"><path d="M0 47H48q9-15 18 0h15l6 10 9-49 10 76 7-37h42q14-24 29 0h243q10-14 20 0h18l6 10 8-49 10 76 7-37h25q14-24 29 0h50"/></svg>
 <img fetchpriority="high" src="cor.webp" alt=""></div></section>
 <div class="row shelfTitle"><h2>Estude por tema</h2><button class="pill" id="how">Como funciona?</button></div>
 <div class="shelf">${names.map((v,i)=>`<article>
  <div class="row"><span class="serial">${num(i+1)}</span><svg aria-hidden="true" viewBox="0 0 96 64"><path d="${artwork[i]}"/></svg></div>
  <h3>${v}</h3><p>${descriptions[i]}</p>
  <div class="scoreline">${courses[0][ids[i]]?'Melhor nota · '+courses[0][ids[i]].best+'%':'5 questões'}</div>
  <div class="entry"><button data-go="${i}" data-mode="tutorial" aria-label="Tutorial de ${v}">${courses[1][ids[i]]?'✓ ':''}Tutorial</button><button data-go="${i}" data-mode="challenge" aria-label="Desafio de ${v}">Desafio ↗</button></div>
 </article>`).join('')}</div>`
 $('#how').onclick=()=>popup('Como estudar',`<p><b>1 · Escolha um tema.</b> O tutorial apresenta o simulador e propõe tarefas guiadas. Você também pode ir direto ao desafio.</p><p><b>2 · Consulte o laboratório.</b> Encontre a pergunta e as opções no mesmo painel. No celular, alterne entre a pergunta e os dados usando o botão do painel.</p><p><b>3 · Resolva o desafio.</b> São cinco perguntas por tema. Cada acerto vale 20 pontos. Confira a explicação antes de avançar.</p><p>Os resultados de tutorial e desafio ficam separados neste navegador. Trocar de tema ou modo inicia outra atividade.</p>`)
}
function popup(title,body){
 modal.innerHTML=`<div class="row"><h2 id="modalTitle">${title}</h2><button aria-label="Fechar" class="round" id="close">${icon('close')}</button></div>`+body
 $('#close').onclick=()=>modal.close()
 modal.showModal()
}
modal.onclose=()=>modal.querySelector('audio')?.pause()
$('#progress').onclick=()=>popup('Meu progresso',`<p>${saved?'Melhor resultado por tema neste navegador. Cada desafio tem cinco questões de 20 pontos. No tutorial, vale a primeira tentativa de cada etapa.':'Armazenamento indisponível. Resultados válidos nesta página.'}</p>
 <div class="scores"><b>Tema</b><b>Tutorial</b><b>Desafio</b>
 ${names.map((n,i)=>`<span>${n}</span>`+[1,0].map(t=>`<button aria-label="${t?'Tutorial':'Desafio'} de ${n}" data-go="${i}" data-mode="${t?'tutorial':'challenge'}">${courses[t][ids[i]]?courses[t][ids[i]].best+'%':'Iniciar'}</button>`).join('')).join('')}</div>`)
function renderPage(i,mode){
 if(modal.open)modal.close()
 cleanup()
 cleanup=()=>{}
 level=i;tutorial=mode
 const landing=i===-1
 home.hidden=!landing;station.hidden=landing
 document.body.classList.toggle('lesson',!landing)
 station.classList.remove('inspect')
 station.classList.toggle('graded',!tutorial)
 $('.back').href=landing?'./':'#inicio'
 $('.back').textContent=landing?'Menu inicial':'Fisiologia'
 $('#subtitle').innerHTML=icon('pulse')+(landing?'Selvi · Laboratórios':'Fisiologia interativa')
 $('h1').textContent=landing?'Fisiologia interativa':'Sistema cardiovascular'
 document.title=landing?'Fisiologia interativa · Selvi':names[i]+' · '+(mode?'Tutorial':'Desafio')+' · Selvi'
 nav()
 home.innerHTML='';practice.innerHTML='';lab.innerHTML=''
 if(landing)cover()
 else{
  const [a,title]=[[17,'Valvas'],[20,'O caminho do sangue'],[15,'Câmaras'],[6,'Aorta'],[20,'O caminho do sangue']][i]
  $('#related').innerHTML=`<a href="trilhas.html?r=3&n=${a}">${icon('book')}Anatomia · ${title}</a><a href="casos.html#fisiologia">${icon('case')}Caso clínico · Tontura ao levantar</a>`
  ;[cycle,route,balance,stand,patient][i]()
 }
 window.scrollTo(0,0)
}
function go(i,mode){
 const hash='#'+(mode?'tutorial-':'')+ids[i]
 if(hash!==location.hash)history.pushState(null,'',hash)
 renderPage(i,mode)
}
function openHash(){
 const hash=location.hash.slice(1)
 renderPage(ids.indexOf(hash.replace(/^tutorial-/,'')),hash.startsWith('tutorial-'))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-go]')
 if(b)go(+b.dataset.go,b.dataset.mode?b.dataset.mode==='tutorial':tutorial)
})
$('#tutorial').onclick=()=>{if(!tutorial)go(level,true)}
$('#challenge').onclick=()=>{if(tutorial)go(level,false)}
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
function frame(index,total,title,body,helper,review=false){
 practice.innerHTML=`<div class="task">
 <div class="row"><div class="eyebrow">${icon('target')}${tutorial?'Etapa':'Questão'} ${index} de ${total}</div>
 <button id="returnTask">${tutorial?'Voltar à tarefa':'Ver respostas'}</button></div>
 <div class="steps" aria-hidden="true">${Array.from({length:total},(_,i)=>`<i class="${i<index?'lit':''}"></i>`).join('')}</div>
 <h3 tabindex="-1">${title}</h3>
 <div class="taskBody">${helper?`<p class="instruction">${helper}</p>`:''}
 <button id="inspect">Ver ${labNames[level]} ↗</button>${body}</div></div>`
 $('#returnTask').onclick=()=>showTask(true)
 $('#inspect').onclick=inspect
 if(review)$('#inspect').textContent='Rever '+labNames[level]+' ↗'
 showTask()
}
function result(points,review){
 const id=ids[level],r=records[id]
 records[id]={best:Math.max(r?.best||0,points),tries:(r?.tries||0)+1}
 try{localStorage.setItem(tutorial?storeKey:challengeKey,JSON.stringify(records))}catch{saved=false}
 nav()
 const next=tutorial?`<button class="primary" data-go="${level}" data-mode="challenge">Fazer desafio →</button>`:level===4?'<a class="primary" href="casos.html#fisiologia">Atender Paulo →</a>':`<button class="primary" data-go="${level+1}">Próximo desafio →</button>`
 practice.innerHTML=`<div class="result"><div class="eyebrow">${tutorial?'Tutorial':'Desafio'} · ${names[level]}</div><div class="row"><h2 tabindex="-1">${points===100?'Tudo certo!':'Treino concluído'}</h2><strong>${points}%</strong></div>
 <p>${points===100?'Você acertou todas as etapas na primeira tentativa.':'Revise os itens abaixo e tente melhorar a pontuação.'} ${saved?'Melhor nota salva neste navegador.':'Armazenamento indisponível.'}</p>
 <div class="actions"><button class="pill" id="again" data-go="${level}">${icon('loop')}Refazer</button>${next}</div>
 ${tutorial&&level<4?`<button class="forward" data-go="${level+1}">Próximo tutorial →</button>`:'<a class="forward" href="#inicio">Voltar aos temas</a>'}
 ${review.map(([q,a])=>`<div class="mistake"><b>${q}</b><p>${a}</p></div>`).join('')}</div>`
 showTask(true)
}
function questions(easy,onSelect){
 const items=tutorial?easy:bank[level]
 let index=0,misses=[]
 function render(){
  const item=items[index],q=item[0],right=item[1],options=randomize(item.slice(1,tutorial?4:6))
  const why=item[tutorial?4:6],at=item[tutorial?5:7]
  if(!tutorial||level!==0||index>0)onSelect?.(at)
  const locate=level===0?'<button class="forward" id="locate">Localizar no gráfico ↗</button>':''
  frame(index+1,items.length,q,`${locate}<div class="answers">${options.map((a,i)=>`<button><span>${'ABCDE'[i]}</span><b>${a}</b></button>`).join('')}</div>`,tutorial?stepsByTopic[level][index]:'Escolha uma alternativa.')
  if(level===0){
   $('#locate').onclick=()=>{onSelect(at);$('.monitor').scrollIntoView({block:'nearest'})}
   if(tutorial&&index===0)$('#inspect').onclick=()=>{onSelect(at);inspect()}
  }
  $$('.answers button').forEach((el,i)=>el.onclick=()=>{
   const correct=options[i]===right
   if(!correct)misses.push([q,right+'. '+why])
   const last=index+1===items.length
   const response=`<div class="explanation"><div class="${correct?'success':'failure'}">${correct?'✓ Resposta correta':'Revise sua resposta'}</div>
    ${correct?'':`<p>Sua resposta · ${options[i]}</p>`}<b>${right}</b><p>${why}</p></div>
    <button id="continue" class="primary">${last?'Ver resultado':'Continuar'} →</button>`
   frame(index+1,items.length,q,response,'',true)
   $('#continue').onclick=()=>{
    if(!last){index++;render();showTask(true);return}
    result(Math.round(100*(1-misses.length/items.length)),misses)
   }
   showTask(true)
  })
 }
 render()
}
// Desenha as curvas uma vez. Só a leitura e o marcador mudam por quadro.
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
 questions([
  ['O complexo QRS aparece no ECG. O que ele representa?','Despolarização ventricular','Repolarização ventricular','Despolarização atrial','O início do QRS antecede o aumento rápido da pressão ventricular. A onda P corresponde à despolarização dos átrios e a T à repolarização ventricular.',172],
  ['A pressão do VE sobe, mas o volume permanece em 120 mL. Como estão as valvas esquerdas?','Ambas fechadas','Mitral aberta e aórtica fechada','Aórtica aberta e mitral fechada','Na contração isovolumétrica, a mitral já se fechou e a pressão ventricular ainda é insuficiente para abrir a aórtica.',210],
  ['O volume cai de 120 para 50 mL. Quanto sangue saiu nesse batimento?','70 mL','50 mL','120 mL','O volume sistólico é a diferença entre os volumes diastólico final e sistólico final. Aqui, 120 − 50 = 70 mL.',500],
  ['Qual evento está associado à segunda bulha, B2?','Fechamento das valvas aórtica e pulmonar','Abertura da valva mitral','Fechamento das valvas mitral e tricúspide','As valvas semilunares se fecham no fim da ejeção. Começa o relaxamento isovolumétrico.',506]
 ],focusTime)
}
function route(){
 const nodes=['Veias cavas','Átrio direito','Valva tricúspide','Ventrículo direito','Valva pulmonar','Artérias pulmonares','Capilares pulmonares','Veias pulmonares','Átrio esquerdo','Valva mitral','Ventrículo esquerdo','Valva aórtica','Aorta','Capilares sistêmicos']
 const why=['','As veias cavas desembocam na câmara superior direita.','A tricúspide separa as câmaras direitas.','O sangue chega à câmara que o impulsiona para os pulmões.','A saída do ventrículo direito é protegida pela valva pulmonar.','O tronco pulmonar se divide em duas artérias que levam sangue aos pulmões.','As trocas de gases ocorrem junto aos alvéolos.','O sangue oxigenado retorna pelas veias pulmonares.','Esse retorno chega à câmara superior esquerda.','A mitral fica entre as câmaras esquerdas.','O ventrículo esquerdo impulsiona o sangue para a circulação sistêmica.','A valva aórtica controla a saída do ventrículo esquerdo.','A aorta distribui o sangue em ramos arteriais.','Após artérias e arteríolas, o sangue chega aos capilares, onde ocorrem trocas com os tecidos.']
 let pos=1
 const misses=new Set()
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
  $('.chain').textContent=tutorial?(i>2?'… › ':'')+nodes.slice(Math.max(0,i-2),i+1).join('  ›  '):nodes[i]
 }
 if(!tutorial){questions(null,highlight);return}
 function redraw(){
  highlight(pos-1)
  if(pos===nodes.length){
   frame(13,13,'Trajeto completo',`<p>${why[13]}</p><button class="primary" id="finishPath">Ver resultado →</button>`,'')
   $('#finishPath').onclick=()=>result(Math.round(100*(13-misses.size)/13),[...misses].map(i=>[nodes[i-1]+' › '+nodes[i],why[i]]))
   return
  }
  const choices=randomize([nodes[pos],...randomize(nodes.filter((v,i)=>i!==pos&&i!==pos-1)).slice(0,3)])
  frame(pos,13,nodes[pos-1]+' · Qual é a próxima estrutura?',`<div id="routeAnswers">${choices.map(v=>`<button>${v}</button>`).join('')}</div><p id="routeFeedback" role="status"></p>`,pos===1?guide[level]:'Siga o sentido das setas no circuito.')
  $$('#routeAnswers button').forEach(b=>b.onclick=()=>{
   if(b.textContent!==nodes[pos]){
    misses.add(pos);b.disabled=true;b.classList.add('wrong')
    $('#routeFeedback').textContent='Tente outra vez. '+why[pos]
   }else{
    highlight(pos)
    if(pos===13){pos++;redraw();showTask(true);return}
    frame(pos,13,nodes[pos-1]+' → '+nodes[pos],`<div class="explanation"><div class="success">✓ Etapa concluída</div><p>${why[pos]}</p></div><button class="primary" id="continue">Continuar →</button>`,'')
    $('#continue').onclick=()=>{pos++;redraw();showTask(true)}
    showTask(true)
   }
  })
 }
 redraw()
}
function balance(){
 const params=[['Frequência cardíaca','bpm',50,130,75],['Volume sistólico','mL/bat',40,105,70],['Resistência vascular sistêmica','mmHg·min/L',10,24,16]]
 const missions=[
  ['Obtenha 6,00 L/min com 75 mL por batimento. Qual frequência é necessária?',[65,75,16],0,'flow',6,'Divida 6.000 mL/min por 75 mL/bat para encontrar a frequência em bpm.'],
  ['Com a frequência em 100 bpm, ajuste o volume sistólico para recuperar 5,00 L/min.',[100,40,16],1,'flow',5,'A cada minuto, os 100 batimentos devem ejetar juntos 5.000 mL.'],
  ['Com débito de 5 L/min e pressão venosa central de 5 mmHg, ajuste a resistência para atingir uma pressão média de 95 mmHg.',[100,50,12],2,'map',95,'Subtraia a pressão venosa da pressão arterial média e divida o resultado pelo débito.']
 ]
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
 let current=-1,misses=new Set()
 function load(){
  const cfg=missions[current]
  sliders.forEach((b,i)=>{b.value=cfg?cfg[1][i]:params[i][4];b.disabled=!!cfg&&cfg[2]!==i})
  update()
 }
 $('#restore').onclick=load
 if(!tutorial){
  questions(null,params=>{sliders.forEach((b,i)=>b.value=params[i]);update()})
  return
 }
 function task(){
  load()
  const m=missions[current]
  frame(Math.max(1,current+1),3,m?m[0]:'Como a frequência altera o débito?',`<div class="readings"></div><div class="actions"><button id="test" class="primary">${m?'Conferir valores':'Iniciar metas'} →</button>${m?'<button class="pill" id="free">Modo livre</button>':''}</div><p role="status" class="response"></p>`,m?'Ajuste o controle de '+params[m[2]][0].toLowerCase()+' e confira a resposta.':guide[level])
  update()
  $('#inspect').onclick=inspect
  if(m)$('#free').onclick=()=>{current=-1;misses.clear();task()}
  $('#test').onclick=()=>{
   if(!m){current=0;task();showTask(true);return}
   if(cardio.output(...values())[m[3]]!==m[4]){
    misses.add(current)
    $('.response').textContent='Ainda não. '+m[5]+' Ajuste e confira novamente.'
    return
   }
   sliders.forEach(b=>b.disabled=true)
   $('#restore').disabled=true
   $('.response').textContent='Meta alcançada. '+m[5]
   $('#test').textContent=current===2?'Ver resultado':'Próxima meta'
   $('#test').onclick=()=>{
    $('#restore').disabled=false
    if(current<2){current++;task();showTask(true);return}
    current=-1;sliders.forEach(b=>b.disabled=false)
    result(Math.round(100*(3-misses.size)/3),[...misses].map(i=>[missions[i][0],missions[i][5]]))
   }
  }
  $('#restore').disabled=false
 }
 task()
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
 questions([
  ['Ao levantar, antes da compensação, o que acontece com o retorno venoso?','Diminui','Aumenta','Permanece igual','A gravidade favorece o acúmulo de sangue abaixo do coração, reduzindo o volume que retorna ao tórax.',-5],
  ['Os barorreceptores detectam menos distensão. Qual é a resposta reflexa esperada?','Mais atividade simpática e menos atividade parassimpática cardíaca','Mais atividade parassimpática cardíaca e menos atividade simpática','Menor atividade dos dois ramos','A redução da frequência de disparos dos barorreceptores do seio carotídeo e do arco aórtico favorece taquicardia reflexa, maior contratilidade e vasoconstrição.',6],
  ['Na curva tracejada, por que a vista pode escurecer?','A pressão baixa pode diminuir a perfusão cerebral','O cérebro recebe sangue demais','A frequência cardíaca cai para menos de 40 bpm','A recuperação insuficiente da pressão pode reduzir transitoriamente a perfusão cerebral. As curvas ilustram um mecanismo possível.',30]
 ],t=>{show(t);stop()})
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
 questions([
  ['Qual foi a queda da pressão sistólica e da diastólica, respectivamente?','29 e 17 mmHg','17 e 29 mmHg','29 e 7 mmHg','Subtraia as medidas em pé das medidas em repouso. A queda é de 132 − 103 = 29 e 82 − 65 = 17 mmHg.'],
  ['O que melhor descreve a variação observada?','Queda compatível com hipotensão ortostática','Aumento da pressão por ortostatismo','Pressão preservada pela compensação','A queda sustentada de pelo menos 20 mmHg na sistólica ou 10 mmHg na diastólica em até 3 minutos em pé caracteriza o padrão clássico de hipotensão ortostática.'],
  ['Qual mecanismo pode relacionar o diurético e a baixa ingestão de água ao quadro?','Menor volume circulante e menor enchimento ventricular','Maior retorno venoso e maior volume ejetado','Aumento da pressão por retenção de água','A redução de volume é uma hipótese plausível. A história e as medidas não permitem concluir que o medicamento seja a única causa.'],
  ['Que comparação ajudaria a avaliar a compensação reflexa neste caso?','Frequência cardíaca deitado e em pé junto com as pressões','Apenas a frequência respiratória deitado','Apenas a temperatura após ficar em pé','Comparar o pulso nas duas posições ajuda a avaliar a resposta à queda de pressão. O gráfico de 40 segundos do nível anterior é um exemplo fisiológico independente das medidas de Paulo.']
 ])
}
window.addEventListener('hashchange',openHash)
narrow.addEventListener?.('change',()=>showTask())
openHash()
