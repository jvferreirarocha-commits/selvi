'use strict'
const $=s=>document.querySelector(s), app=$('#app'), panel=$('#panel'), key='selvi:osce:1'
const paths={
 skip:'M5 5l10 7-10 7zM19 5v14',
 heart:'M12 21C-8 9 6-2 12 6c6-8 20 3 0 15M3 12h5l2-4 3 8 2-4h6',
 lung:'M12 2v7l-5 5m5-5 5 5M9 7C5 7 2 15 2 19c0 3 8 1 8-2v-6m5-4c4 0 7 8 7 12 0 3-8 1-8-2v-6',
 pulse:'M1 12h6l3-9 4 18 3-9h6',
 eye:'M2 12Q12-3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 hand:'M6 13V6a1.5 1.5 0 0 1 3 0v6-9a1.5 1.5 0 0 1 3 0v9-8a1.5 1.5 0 0 1 3 0v8-5a1.5 1.5 0 0 1 3 0v9c0 7-9 8-12 3L2 13q0-3 4 0',
 plus:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',point:'M12 15a3 3 0 1 1 0-6 3 3 0 1 1 0 6M12 21a9 9 0 1 1 0-18 9 9 0 1 1 0 18',
 person:'M12 11a4 4 0 1 1 0-8 4 4 0 1 1 0 8M4 21a8 7 0 0 1 16 0',
 clock:'M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20M12 6v6l4 2',
 shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 send:'M4 12h15m-6-6 6 6-6 6',sheet:'M6 3h12q2 0 2 2v15H4V5q0-2 2-2M8 8h8M8 12h8m-8 4h4',
 lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
 alert:'M12 3 2 20h20L12 3Zm0 6v5m0 3v.1',check:'m5 12 4 4L19 6',close:'m6 6 12 12M6 18 18 6'
}
const ic=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const stamp=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')
const btn=(action,label,cls='')=>'<button type="button" class="'+cls+'" data-act="'+action+'">'+label+'</button>'
const clock='<span class="clock">'+ic('clock')+'<time></time></span>'
let s,interval,pending,controller
function cancelReply(){
 clearTimeout(pending);pending=null
 controller?.abort();controller=null
}
try{s=JSON.parse(sessionStorage.getItem(key))}catch{}
if(s){
 // Earlier sessions only recorded whether the specialty was hidden.
 s.route??=caseRoute(s.blind?'all':'ordered')
 if(!s.waiting)setupCase(s.i)
}
const inConsultation=()=>s&&!s.waiting&&!s.done
function save(){try{sessionStorage.setItem(key,JSON.stringify(s))}catch{}}
const left=()=>Math.max(0,Math.ceil((s.end-Date.now())/1000))
const elapsed=()=>s.duration-left()
const has=id=>s.time[id]!=null
function mark(id){if(!has(id)){s.time[id]=elapsed();save()}}
function tick(){
 if(!inConsultation())return
 const l=left()
 document.querySelectorAll('time').forEach(e=>{e.textContent=stamp(l);e.parentElement.classList.toggle('low',l<=60)})
 if(!l)finish(true)
}
function screen(cls,back){
 app.className=cls;document.body.className=cls==='room'?'playing':''
 $('.back').textContent=back||'Menu inicial';$('.back').href=back?'casos.html':'./'
 window.scrollTo(0,0)
}
const specialtyIcons={
 'Cardiologia':paths.heart,
 'Pneumologia':paths.lung,
 'Neurologia':'M12 5a3 3 0 0 0-6-.3A4 4 0 0 0 3 11a4 4 0 0 0 1.7 7A3.8 3.8 0 0 0 12 18V5a3 3 0 0 1 6-.3 4 4 0 0 1 3 6.3 4 4 0 0 1-1.7 7A3.8 3.8 0 0 1 12 18M6 5q0 3 2.5 3M3 11q4-1 4 3m5-2q-3 0-3 4m9-11q0 3-2.5 3m5.5 3q-4-1-4 3m-5-2q3 0 3 4',
 'Endocrinologia':'M10 3v5m4-5v5m-4 8v5m4-5v5M9 5h6M10 19h4M10 11C9 7 6 4 4 6s0 6 0 8c0 6 5 6 6 1h4c1 5 6 5 6-1 0-2 2-6 0-8s-5 1-6 5z',
 'Gastroenterologia':'M10 2v5c0 3 3 3 4 1 2-4 8-3 8 3 0 7-6 11-12 8-3-1.5-4-1-4 3H2c0-7 3-9 7-8 2 .5 3-1 1-2-3-1-4-3-4-6V2M18 12q0 3-3 4',
 'Cirurgia geral':'M9 13 19 3a1.8 1.8 0 0 1 2.5 2.5L12 16zm0 0c-3 .5-3 6-7 7 4 2 8 0 10-4m0-6 2.5 2.5M14 8l2.5 2.5',
 'Urologia':'M9 11C8 9 12 6 9 4 5 1 1 7 2 13c.7 5 6 6 7 2zM15 11c1-2-3-5 0-7 4-3 8 3 7 9-.7 5-6 6-7 2zM7 11q4 0 4 5v5m6-10q-4 0-4 5v5',
 'Ginecologia e obstetrícia':'M11 21v-4c0-3-4-4-4-9 3-2 7-2 10 0 0 5-4 6-4 9v4M7 8C2 2 0 8 3 11m14-3c5-6 7 0 4 3M6 12a1.7 1.7 0 1 1-3.4 0 1.7 1.7 0 1 1 3.4 0m15.4 0a1.7 1.7 0 1 1-3.4 0 1.7 1.7 0 1 1 3.4 0M10 10h4l-2 3z',
 'Reumatologia':'M16 2l-5 4C6 5 5 11 9 12c0 5 7 5 7-1l6-4M2 16l4-4m-1 0c-1 4 3 8 7 7l-3 3M14 5l3 3',
 'Clínica médica':'M6 3H3v5a5 5 0 0 0 10 0V3h-3M6 2v2m4-2v2M8 13v2a5.5 5.5 0 0 0 11 0v-3m0 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5'
}
function specialtyShelf(group,index,items,expanded){
 const id='stations-'+index
 const shelf=document.createElement('section')
 shelf.className='sheet shelf'
 const count=items.length+' '+(items.length===1?'estação':'estações')
 shelf.innerHTML=`<div class="shelfHead">
   <h3 id="topic-${index}">${group}<span class="topicIcon"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${specialtyIcons[group]||paths.plus}"/></svg></span></h3>
   <button type="button" class="topicDraw" aria-label="Caso aleatório de ${group}">${ic('shuffle')}Caso aleatório</button>
   <button type="button" class="topicToggle" aria-labelledby="topic-${index} count-${index}" aria-controls="${id}" aria-expanded="${expanded}"><span id="count-${index}">${count}</span><span class="expandMark" aria-hidden="true"></span></button>
 </div>
 <div id="${id}" ${expanded?'':'hidden'}>${items.map(c=>`<div class="line listing"><img src="${c.photo}" alt="" loading="lazy"><div><h3>Estação ${digits(c.i+1)} · ${c.title}</h3><p>${c.difficulty} &nbsp; · &nbsp; ${c.minutes} minutos &nbsp; · &nbsp; ${c.place}</p></div>${btn('brief-'+c.i,'Ver estação'+ic('send'),'primary')}</div>`).join('')}</div>`
 const toggle=shelf.querySelector('.topicToggle'), list=shelf.querySelector('#'+id)
 toggle.onclick=()=>{
  list.hidden=!list.hidden
  toggle.setAttribute('aria-expanded',String(!list.hidden))
 }
 shelf.querySelector('.topicDraw').onclick=()=>brief(draw(items).i,caseRoute('specialty',$('#filter').value))
 return shelf
}
function lobby(){
 screen('lobby')
 const specialties=[...new Set(cases.map(x=>x.specialty))]
 app.innerHTML=`<div class="label">Selvi · Simulações OSCE</div><div class="howTitle"><h1>Casos clínicos</h1>${btn('guide-0','<b aria-hidden="true">?</b> Como jogar','soft')}</div><p>Converse com o paciente, investigue a queixa e justifique sua conduta antes que o tempo acabe.</p>
 <section class="surprise"><div><div class="label">Desafio às cegas</div><h2>Caso aleatório</h2><p>A especialidade só aparece na correção.</p></div>
 <svg class="wave" viewBox="0 0 400 90" aria-hidden="true"><path d="M0 55H80q9-18 18 0h27l6 12 9-61 9 77 8-28h24q20-32 40 0h35q8-15 16 0h20l6 10 9-55 9 71 8-26h21q20-30 38 0h30"/></svg>
 ${btn('random',ic('shuffle')+'Sortear caso','primary')}</section>
 <div class="line"><h2>Por especialidade</h2><select id="specialty" aria-label="Especialidade"><option value="">Todas as especialidades</option>${specialties.map(g=>`<option>${g}</option>`).join("")}</select><select id="filter" aria-label="Dificuldade"><option value="">Todas as dificuldades</option><option>Iniciante</option><option>Intermediário</option><option>Avançado</option></select></div>
 <div id="catalog"></div><p class="note">${cases.length} estações fictícias · O botão de cada especialidade sorteia entre as estações filtradas. Para uma tentativa às cegas, <a href="#sorteio" id="blind">abra o acesso direto</a>.</p>
 ${sources()}`
 const indexed=cases.map((c,i)=>({...c,i}))
 const update=()=>{
  const selected=$('#specialty').value, difficulty=$('#filter').value
  const catalog=$('#catalog')
  catalog.replaceChildren()
  specialties.forEach((group,index)=>{
   if(selected&&group!==selected)return
   const items=indexed.filter(c=>c.specialty===group&&(!difficulty||difficulty===c.difficulty))
   if(items.length)catalog.append(specialtyShelf(group,index,items,!!selected))
  })
  if(!catalog.childElementCount)catalog.innerHTML='<p class="empty">Ainda não há casos neste nível. Experimente outra especialidade.</p>'
 }
 $('#specialty').onchange=$('#filter').onchange=update;update()
 $('#blind').onclick=e=>{e.preventDefault();history.replaceState(null,'','#sorteio');blindDraw()}
}
function sources(){return `<details class="sources"><summary>Sobre a simulação e os materiais</summary>
<p>Uso educacional. Estações fictícias em teste, sem validação docente. O navegador interpreta a pergunta e seleciona falas do roteiro do paciente. Em dispositivos compatíveis, a IA local opcional pode ajudar com outras formas de perguntar. A conversa fica nesta aba e a nota segue os critérios da estação. A nota não certifica competência clínica. Use apenas dados fictícios. Retratos gerados por IA. Os resultados e as opções são recortes didáticos. A ordem do guia não é uma sequência clínica obrigatória.</p>
<p>Os sinais são de registros independentes e não pertencem ao personagem. Laboratório e sinais vitais simulados. O tempo dos exames foi abreviado.</p>
<p>ECG · Wagner et al., <a href="https://physionet.org/content/ptb-xl/1.0.3/">PTB-XL 1.0.3</a>, registro 08075, PhysioNet. Trechos traçados pela Selvi. Pulmões · M. Fraiwan (2020), <a href="https://data.mendeley.com/datasets/jwyy9np4gv/1">Mendeley Data</a>, amostras B_P12, 30, 31, 32, 37, 49, 50, 51, 59, 60, 68, 73, 75, 86, 87, 89, 92, 94, 96, 98, 108 e 110. Ambos sob <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
<p>Coração · Kazemnejad, Gordany e Sameni (2021), <a href="https://physionet.org/content/ephnogram/1.0.0/">EPHNOGRAM 1.0.0</a>, ECGPCG0001, ECGPCG0010 e ECGPCG0011, PhysioNet, <a href="https://opendatacommons.org/licenses/by/1-0/">ODC-By 1.0</a>. Áudios recortados, filtrados, normalizados e convertidos.</p></details>`}
// Keep the selection with the attempt, including while the briefing is open.
function caseRoute(mode,difficulty='',seen=[]){
 return {mode,difficulty,seen}
}
function draw(pool){
 return pool[Math.floor(Math.random()*pool.length)]
}
function blindDraw(){
 brief(Math.floor(Math.random()*cases.length),caseRoute('all'))
}
function nextPool(){
 const {mode,difficulty}=s.route
 const ids=cases.map((c,i)=>i).filter(i=>i!==s.i&&(mode==='all'||cases[i].specialty===patient().specialty))
 const filtered=difficulty?ids.filter(i=>cases[i].difficulty===difficulty):ids
 return {ids:filtered.length?filtered:ids,widen:!filtered.length&&!!difficulty}
}
function nextDescription(){
 const {mode,difficulty}=s.route
 if(mode==='all')return 'Novo sorteio entre todas as especialidades, às cegas.'
 const group=patient().specialty
 if(nextPool().widen)return 'Este é o único caso de '+group+' neste nível. O próximo será da mesma área, em outra dificuldade.'
 return (mode==='specialty'?'Novo sorteio em ':'Próxima estação de ')+group+(difficulty?' · '+difficulty:'')+'.'
}
function advance(){
 const {ids,widen}=nextPool()
 const {mode,difficulty,seen}=s.route
 if(!ids.length)return exit()
 const visited=[...seen,s.i]
 const remaining=ids.filter(i=>!visited.includes(i))
 const index=mode==='ordered'?(ids.find(i=>i>s.i)??ids[0]):draw(remaining.length?remaining:ids)
 const history=mode==='ordered'?[]:remaining.length?visited:[]
 brief(index,caseRoute(mode,widen?'':difficulty,history))
}
function confirmSkip(){
 pop('Pular este caso?',`<p>Tem certeza de que quer passar para o próximo caso? A tentativa atual será descartada e ficará sem nota.</p>
 <p class="skipScope">${nextDescription()}</p>
 <p class="note">O relógio continua até você confirmar.</p>
 <div class="line skipActions">${btn('close','Continuar caso','soft')}${btn('confirmSkip','Sim, pular'+ic('skip'),'primary')}</div>`)
 if(panel.open)panel.querySelector('[data-act="close"]').focus()
}
// Start fetching at selection time. Reuse the decoded element in the consultation.
let preparedPhoto
function portraitFor(c){
 if(preparedPhoto?.getAttribute('src')===c.photo)return preparedPhoto
 const img=new Image()
 img.alt=c.name
 img.fetchPriority='high'
 img.loading='eager'
 img.onerror=()=>{
  if(preparedPhoto===img)preparedPhoto=null
  if(img.isConnected){
   const retry=document.createElement('button')
   retry.className='soft'
   retry.textContent='Recarregar foto'
   retry.onclick=()=>retry.replaceWith(portraitFor(c))
   img.replaceWith(retry)
  }
 }
 img.src=c.photo
 img.decode?.().catch(()=>{})
 preparedPhoto=img
 return img
}
function brief(index,route){
 stopAttempt()
 s={i:index,route,blind:route.mode==='all',waiting:true}
 save()
 const c=cases[index]
 portraitFor(c)
 screen('brief','Casos clínicos')
 app.innerHTML=`<div class="sheet briefing"><div class="label">${s.blind?'Sorteio · Especialidade oculta':c.specialty+' · '+c.difficulty}</div><h1>Antes de entrar</h1><p>${index?c.place+' · Atenda um adulto e defina a prioridade do atendimento.':'Você está no pronto atendimento de um hospital com equipe de intervenção disponível. Atenda um adulto que acaba de chegar.'}</p><ol><li>Converse com o paciente e escolha os exames relevantes.</li><li>Em <b>Condutas médicas</b>, confirme as decisões na ordem em que você as tomaria. Escolhas inadequadas podem descontar pontos.</li><li>Em <b>Finalizar</b>, registre seu raciocínio e envie a resposta.</li></ol><div class="notice">${ic('clock')}<div><b>${c.minutes} minutos, incluindo a conclusão</b><br>Ao zerar, o sistema envia o que estiver preenchido. Use fones para ouvir as auscultas.</div></div>
 <aside class="deviceAi" hidden>
  <div role="status"><b></b><small></small></div><button type="button" class="soft"></button>
  <button type="button" class="soft aiRetry" hidden>Tentar novamente</button>
  <div class="aiSteps" hidden>
   <label>Modelo de IA <span></span><progress max="1" aria-label="Modelo de IA"></progress></label>
   <label>Tradução <span></span><progress max="1" aria-label="Tradução"></progress></label>
  </div>
 </aside>
 ${btn('start-'+index,'Iniciar atendimento'+ic('send'),'primary')}<p class="note">Paciente fictício · Respostas do roteiro em português · Correção automática por critérios. Não insira dados pessoais.</p></div>`
 linguagem.setup($('.deviceAi'))
}
function start(i){
 const duration=cases[i].minutes*60
 setupCase(i)
 s={i,blind:s.blind,route:s.route,order:shuffledActions(),duration,end:Date.now()+duration*1000,messages:[],time:{},form:{},done:false}
 save();room()
}
function room(){
 const c=patient()
 // Manter a mesma ativação e seus indicadores ao começar a consulta.
 const ai=$('.deviceAi:is([data-state="loading"],[data-state="active"],[data-state="stalled"],[data-state="error"])')
 if(!s.order){s.order=shuffledActions();save()}
 screen('room','Casos clínicos')
 app.innerHTML=`<section class="portrait"><figure></figure><div class="identity"><div class="label">Paciente simulado</div><h2>${c.name}</h2><p>${c.age} anos · ${c.sex}</p></div></section>
 <div class="middle">
 <section class="sheet record"><h2>${ic('sheet')}Ficha do paciente</h2><dl><dt>Atendimento</dt><dd>${c.place}</dd><dt>Queixa principal</dt><dd>${s.i?c.title:'“Uma dor forte no peito.”'}</dd><dt>Chegada</dt><dd>${s.i?'Triagem inicial':'Acompanhado da esposa'}</dd></dl>${btn('team',ic('sheet')+'Condutas médicas','soft full')}</section>
 <section class="sheet requests"><h2>${ic('lab')}Exames</h2><div id="requested"></div>${btn('labs','＋ Solicitar exames','primary full')}</section></div>
 <section class="sheet consult"><div class="line consultHead"><h2>Consulta</h2>${clock}${btn('skip',ic('skip')+'Pular caso','skipCase')}${btn('final','Finalizar'+ic('send'),'primary')}</div>
 <div id="chat" role="log" aria-label="Conversa com ${c.name}"></div>
 <form id="write"><input aria-label="Pergunta ao paciente" autocomplete="off" maxlength="350" placeholder="Pergunte ao paciente…" required><button aria-label="Enviar pergunta">${ic('send')}</button></form>
 <div class="exam"><div class="line"><div class="label">Exame físico</div><small id="nexam"></small></div><div id="tiles"></div></div></section>
 <div class="mobile">${btn('file',ic('sheet')+'Ficha')}${btn('labs',ic('lab')+'Exames')}${btn('team',ic('sheet')+'Condutas')}</div>`
 if(ai)$('#chat').before(ai)
 const frame=$('.portrait figure')
 const photo=portraitFor(c)
 frame.append(photo)
 frame.parentElement.style.setProperty('--photo','url("'+photo.src+'")')
 refresh();chat()
 $('#write').onsubmit=e=>{
  e.preventDefault();if(!left())return tick()
  const input=$('#write input'),q=input.value.trim()
  if(!q)return
  cancelReply()
  const attempt=s,misses=[]
  const message={q,at:elapsed(),...patientAnswer(c,q,s.messages,misses)}
  s.messages.push(message);save();input.value='';input.focus()
  const reveal=()=>{
   if(attempt!==s||!inConsultation()||s.messages.at(-1)!==message)return
   cancelReply();chat()
  }
  // Registrar a resposta padrão antes de tentar a IA. Pular, enviar outra
  // mensagem ou esgotar o tempo nunca altera uma nota já fechada.
  const assisted=linguagem.enabled&&misses.length>0
  pending=setTimeout(reveal,assisted?3500:520)
  chat()
  if(assisted){
   controller=new AbortController()
   const {signal}=controller
   linguagem.interpret(misses[0],signal).then(question=>{
    if(signal.aborted||s!==attempt||!inConsultation()||!left())return
    if(question){
     const answer=patientAnswer(c,question,s.messages.slice(0,-1))
     if(answer.tags.length&&!message.reply.includes(answer.reply)){
      message.reply=message.tags.length?message.reply+' '+answer.reply:answer.reply
      message.tags=[...new Set([...message.tags,...answer.tags])]
      save()
     }
    }
    reveal()
   }).catch(reveal)
  }
 }
 clearInterval(interval);interval=setInterval(tick,300);tick()
}
function refresh(){
 const req=Object.keys(tests).filter(has)
 $('#requested').innerHTML=req.map(id=>btn('test-'+id,ic('check')+tests[id][0]+' ↗','row')).join('')||'<p>Nenhum exame solicitado.</p>'
 $('#tiles').innerHTML=Object.entries(physical).map(([id,[label,icon]])=>btn('phys-'+id,ic(icon)+label,has(id)?'tile seen':'tile')).join('')
 $('#nexam').textContent=Object.keys(physical).filter(has).length+' de 8'
}
function chat(){
 const bubble=(q,self,at)=>'<div class="bubble '+(self?'out':'in')+'"><small>'+(self?'Você':patient().name.split(' ')[0])+' · '+stamp(at)+'</small><div>'+esc(q)+'</div></div>'
 const log=$('#chat')
 log.innerHTML=bubble(patient().opening,false,0)+s.messages.map(({q,at,reply},i)=>bubble(q,true,at)+bubble(pending&&i===s.messages.length-1?'…':reply,false,at)).join('')
 log.scrollTop=log.scrollHeight
}
function pop(title,html,wide=false){
 panel.querySelectorAll('audio').forEach(a=>a.pause())
 panel.className=wide?'wide':''
 panel.setAttribute('aria-label',title)
 panel.innerHTML=`<div class="line cap"><h2>${title}</h2>${clock}<button aria-label="Fechar" data-act="close">${ic('close')}</button></div><div class="content">${html}</div>`
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;tick()
}
panel.onclose=()=>{panel.querySelectorAll('audio').forEach(a=>a.pause());panel.innerHTML=''}
const rows=str=>'<dl class="rows">'+str.split(';').map(v=>{const [a,b]=v.split('|');return '<div><dt>'+a+'</dt><dd>'+b+'</dd></div>'}).join('')+'</dl>'
function examine(id){
 const [label,icon,txt,clips]=physical[id]
 mark(id);refresh()
 pop((clips?'Ausculta ':'')+label.toLowerCase().replace(/^./,l=>clips?l:l.toUpperCase()),(id==='vital'?rows(txt):'<p>'+txt+'</p>')+(clips?clips.map((f,i)=>`<div class="clip">${ic('pulse')} ${clips.length===1?'Precórdio':patient().audioLabels?.[i]||(i?'Base esquerda':'Base direita')}<audio controls preload="metadata" src="osce/${f}.mp3" data-clip="${f}"></audio></div>`).join('')+'<small>Amostras clínicas reais de fontes independentes. O ritmo pode variar em relação à ficha simulada.</small>':'')+btn('close','Voltar à consulta','soft full'))
 panel.querySelectorAll('audio').forEach(a=>a.onplaying=()=>{mark('listen'+a.dataset.clip);panel.querySelectorAll('audio').forEach(b=>{if(a!==b)b.pause()})})
}
function labs(){
 pop('Solicitar exames','<p>Selecione um exame para solicitar ou abrir o resultado. Os tempos de processamento são simulados.</p>'+Object.entries(tests).map(([k,[name,desc]])=>btn('test-'+k,'<span>'+name+'<small>'+desc+'</small></span>'+(has(k)?'Abrir ↗':'＋'),'row')).join(''))
}
function test(id){
 mark(id);refresh()
 const [name,desc,values]=tests[id]
 pop(name,'<div class="label">'+desc+'</div>'+(id==='ecg'?`<div class="trace" tabindex="0"><canvas width="2700" height="1440" role="img" aria-label="ECG de doze derivações e tira de ritmo DII"></canvas></div><div class="line"><small>25 mm/s · 10 mm/mV · 500 Hz</small>${btn('zoom','Ampliar','soft')}</div><p id="fail"></p>`:rows(values))+'<p class="note">Solicitado em '+stamp(s.time[id])+' de atendimento · '+(id==='ecg'?'Registro clínico didático':'Resultado fictício')+'</p><div class="line">'+btn('labs','Outros exames','soft')+btn('close','Voltar à consulta','primary')+'</div>',id==='ecg')
 if(id==='ecg')ecg($('canvas'))
}
async function ecg(canvas){
 try{
 const res=await fetch('osce/sinal.dat')
 if(!res.ok)throw Error()
 const data=new DataView(await res.arrayBuffer())
 const c=canvas.getContext('2d')
 c.fillStyle='#fffafa';c.fillRect(0,0,2700,1440)
 for(let i=0;i<=270;i++){
  c.fillStyle=i%5?'#f5d7da':'#e9a7ae';const w=i%5?1:2
  c.fillRect(i*10,0,w,1440);c.fillRect(0,i*10,2700,w)
 }
 c.strokeStyle='#251d27';c.fillStyle='#251d27';c.font='bold 29px Arial';c.lineWidth=2.7;c.lineJoin='round'
 for(let r=0;r<4;r++){const y=230+345*r;c.beginPath();c.moveTo(10,y);c.lineTo(20,y);c.lineTo(20,y-100);c.lineTo(70,y-100);c.lineTo(70,y);c.lineTo(90,y);c.stroke()}
 const names=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6','II']
 for(let i=0;i<13;i++){
  const x=i===12?100:100+Math.floor(i/3)*625,y=230+(i===12?3:i%3)*345
  c.fillText(names[i],x+6,y-175)
  c.beginPath()
  for(let j=0;j<(i===12?5000:1250);j++){
   let v=data.getInt16((i*1250+j)*2,true)
   c.lineTo(x+j*.5,y-v/10)
  }
  c.stroke()
 }
 }catch{if(canvas.isConnected){$('#fail').innerHTML='Falha ao carregar o ECG. '+btn('test-ecg','Tentar novamente','soft')}}
}
function team(last){
 const done=Object.keys(s.time).filter(id=>Object.hasOwn(actions,id))
 const available=s.order.filter(id=>!has(id))
 const cards=available.map(id=>btn('pick-'+id,'<span>'+actions[id][0]+'</span>'+ic('send'),'option')).join('')
 const history=done.map(id=>'<li><b>'+stamp(s.time[id])+'</b> '+actions[id][0]+'</li>').join('')
 pop('Condutas médicas',`<div class="context">${s.i?'Defina sua prioridade. Em emergências, o jogo considera os dois primeiros minutos para a ação inicial.':'O hospital dispõe de ECG e angioplastia imediata.'} Escolha uma conduta por vez. A ordem e o tempo contam. Decisões inadequadas podem reduzir a nota.</div>
 ${last?'<div class="recorded" role="status">Registrada em '+stamp(s.time[last])+' · '+actions[last][0]+'</div>':''}
 ${done.length?'<details class="history"><summary>Condutas registradas ('+done.length+')</summary><ol>'+history+'</ol></details>':''}
 <div class="options">${cards||'<p>Todas as opções foram registradas.</p>'}</div>
 ${btn('close','Voltar à consulta','soft full')}`)
 if(panel.open)panel.className='decisions'
}
function pick(id){
 if(has(id)||!s.order.includes(id))return
 pop('Confirmar conduta',`<div class="label">Decisão durante o atendimento</div><h3>${actions[id][0]}</h3>
 <p>Ao confirmar, a decisão entra na avaliação com o horário atual e não pode ser desfeita. Você poderá registrar outras condutas.</p>
 <div class="line">${btn('team','Voltar','soft')}${btn('act-'+id,'Confirmar','primary')}</div>`)
 if(panel.open)panel.querySelector('[data-act="team"]').focus()
}
function timeline(log,penalty,deducted){
 if(!s.order)return ''
 return `<section class="sheet timeline"><h2>Suas decisões</h2>
 <p class="note">Tempo decorrido desde o início. ${s.i?'Na emergência, o limite de dois minutos é um critério do jogo.':'Os limites de dois minutos para o suporte inicial e para acionar a hemodinâmica após o ECG são critérios do jogo, não prazos clínicos.'}</p>
 ${log.map(a=>`<div class="event"><b>${stamp(a.at)}</b><div><strong>${a.title}</strong><p>${a.detail}</p></div><span class="${a.points<0?'loss':a.points?'gain':''}">${a.points>0?'+':''}${a.points} pt</span></div>`).join('')||'<p>Nenhuma conduta registrada. Confira os itens que faltaram em Prioridades e conduta.</p>'}
 ${penalty?'<div class="notice">As decisões inadequadas somaram '+penalty+' pontos de penalidade. Desconto aplicado em Prioridades e conduta — '+deducted+' de 15. A nota da área não pode ficar negativa.</div>':''}</section>`
}
const answers={
 trace:{none:'Não avaliei o traçado',normal:'Sem alterações isquêmicas',ant:'Supra de ST em V1 a V4',inf:'Supra de ST em DII, DIII e aVF',other:'Infra difuso de ST sem supra'},
 sounds:{none:'Não interpretei as auscultas',wheeze:'Ritmo regular e sibilos difusos',regular:'Ritmo regular e sem ruídos pulmonares adicionais evidentes',irregular:'Ritmo irregular e estertores nas bases',murmur:'Sopro intenso e estertores bilaterais'},
 priority:{esperar:'Aguardar o próximo marcador para decidir',urgente:'Ativar estratégia imediata de reperfusão',alta:'Alta com acompanhamento ambulatorial',investigar:'Priorizar investigação de causa não coronariana'}
}
function finalForm(){
 const area=(id,label,ex)=>`<label>${label}<textarea rows="2" maxlength="900" name="${id}" required placeholder="${ex}">${esc(s.form[id])}</textarea></label>`
 const select=(id,label,options)=>`<label>${label}<select name="${id}" required><option value="">Escolha uma opção</option>${Object.entries(options).map(([k,v])=>'<option value="'+k+'" '+(s.form[id]===k?'selected':'')+'>'+v+'</option>').join('')}</select></label>`
 pop('Raciocínio clínico',`<p>O relógio continua. Volte à consulta se precisar rever um exame. Seu rascunho fica salvo nesta aba.</p>
 <form id="decision">
 ${area('dx','Hipótese principal','Diagnóstico provável e localização, se aplicável')}
 ${s.i?'':select('trace','Interpretação do ECG',answers.trace)}
 ${select('sounds','Auscultas cardíaca e pulmonar',s.i?soundChoices:answers.sounds)}
 ${area('reason','Justificativa','Relacione os sintomas aos achados dos exames.')}
 ${area('diff','Diagnóstico diferencial','Que outra hipótese considerou e por quê?')}
 ${select('priority','Próximo passo',s.i?priorities:answers.priority)}
 ${area('plan','Conduta inicial','O que faria agora e com qual objetivo?')}
 <div class="line">${btn('close','Voltar','soft')}<button class="primary">Enviar e finalizar ${ic('send')}</button></div></form>`)
 const form=$('#decision')
 for(const field of form.querySelectorAll('select')){field.onchange=()=>form.oninput()}
 form.oninput=()=>{s.form=Object.fromEntries(new FormData(form));save()}
 form.onsubmit=e=>{e.preventDefault();form.oninput();finish(!left())}
}
function finish(expired){
 if(s.done)return
 linguagem.cancelInstall()
 clearInterval(interval);cancelReply()
 s.used=elapsed();s.expired=expired;s.done=true;save();panel.close();report()
}
function report(){
 screen('report','Casos clínicos')
 const {score,grouped,alerts,log,penalty,deducted}=s.i?scoreCase(s):grade(s)
 const best=grouped.filter(g=>g.points<g.max).sort((a,b)=>a.points/a.max-b.points/b.max)[0]
 app.innerHTML=`<div class="label">${patient().specialty} · Estação ${digits(s.i+1)} · ${s.expired?'Tempo esgotado':'Atendimento concluído'} · ${stamp(s.used)}</div>
 <div class="scoreHead"><div><h1>Seu desempenho</h1><p>${best?'Na próxima tentativa, dê atenção a '+best.name.toLowerCase()+'.':'Você cumpriu todos os critérios deste roteiro.'}</p></div><div class="score" style="--score:${score}%"><div>${score}<small>/100</small></div></div></div>
 <div class="nextCase"><span>${ic(s.blind||s.route.mode==='specialty'?'shuffle':'sheet')}${nextDescription()}</span>${btn('next','Próximo caso'+ic('send'),'primary')}</div>
 ${alerts.length?'<div class="notice">'+ic('alert')+'<div><b>Pontos críticos</b><p>'+alerts.join(' ')+'</p></div></div>':''}
 <div class="two"><section class="sheet"><h2>Critérios da nota</h2><p class="note">Abra cada área para conferir os pontos e as evidências.</p>
 ${grouped.map(g=>`<details><summary>${g.name}<b>${g.points} / ${g.max}</b></summary>${g.rows.map(r=>`<div class="criterion ${r.ok?'ok':''}">${ic(r.ok?'check':'close')}<div>${r.text}${r.note?'<small>'+r.note+'</small>':''}${r.evidence?'<small>“'+esc(r.evidence)+'”</small>':''}</div><b>${r.earned??(r.ok?r.max:0)}/${r.max}</b></div>`).join('')}${g.deducted?'<p class="note">Desconto por condutas inadequadas · −'+g.deducted+'</p>':''}</details>`).join('')}
 <p class="note">Nota formativa da Selvi. A correção usa ações, escolhas e expressões reconhecidas. Pode não reconhecer sinônimos nem contradições e não avalia a técnica manual. O limite de 2 min é do jogo.</p></section>
 <section class="sheet review"><div class="label">Discussão do caso</div>${s.i?discussion(patient()):`<h2>Infarto com supra de ST inferior</h2>
 <p>O aperto retroesternal começou ao esforço e persistiu em repouso por 40 minutos. Irradiação para o braço esquerdo, sudorese e náusea reforçam a suspeita de isquemia.</p>
 <p><b>ECG.</b> O supra de ST em DII, DIII e aVF localiza a alteração na parede inferior. Há alterações recíprocas em DI e aVL. Uma primeira troponina abaixo do limite não afasta infarto precoce.</p>
 <p><b>Prioridade.</b> Acionar a equipe, monitorizar e obter ECG prontamente. Com esse traçado e o quadro clínico, ativar hemodinâmica para angioplastia primária sem esperar nova troponina. Considerar derivações direitas para avaliar o ventrículo direito.</p>
 <p><b>Diferencial.</b> Dissecção aórtica merece atenção pela gravidade. Ausência de dor em rasgo ou assimetria de pulsos não a exclui. As gravações ilustram bulhas regulares e respiração sem ruídos adventícios evidentes.</p>
 <a href="trilhas.html?r=3&n=20">Revisar o caminho do sangue ↗</a>
 <p class="note"><a href="https://academic.oup.com/ehjacc/article/13/1/55/7280662">Diretriz ESC sobre síndromes coronarianas agudas</a> · <a href="https://linhasdecuidado.saude.gov.br/portal/infarto-agudo-do-miocardio/unidade-de-pronto-atendimento/acolhimento-triagem/">Ministério da Saúde</a></p>`}</section></div>
 ${timeline(log,penalty,deducted)}<details class="sources"><summary>Minha resposta e conversa</summary>${['dx',...(s.i?[]:['trace']),'sounds','reason','diff','priority','plan'].map(k=>'<p>'+esc((s.i?{sounds:soundChoices,priority:priorities}:answers)[k]?.[s.form[k]]||s.form[k]||'—')+'</p>').join('')}${s.messages.map(m=>'<p><b>'+esc(m.q)+'</b><br>'+esc(m.reply)+'</p>').join('')}</details>
 <div class="line end">${btn('exit','Casos clínicos','soft')}${btn('again','Refazer estação','soft')}${btn('next','Próximo caso'+ic('send'),'primary')}</div>${sources()}`
}
function stopAttempt(){
 linguagem.cancelInstall()
 clearInterval(interval);cancelReply()
 if(panel.open)panel.close()
}
function exit(){
 stopAttempt();linguagem.stop();s=null;save();history.replaceState(null,'',location.pathname);lobby()
}
$('.back').onclick=e=>{
 if(!s&&app.className==='lobby')return
 e.preventDefault()
 if(inConsultation())pop('Sair da estação?','<p>Você perderá esta tentativa e o relógio continua até confirmar.</p><div class="line">'+btn('close','Continuar','soft')+btn('exit','Sair','primary')+'</div>')
 else exit()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const [a,k]=b.dataset.act.split('-')
 if(inConsultation()&&!left())return tick()
 switch(a){
 case 'guide':guide(+k);break
 case 'brief':brief(+k,caseRoute('ordered',$('#filter').value));break
 case 'random':blindDraw();break
 case 'start':start(+k);break
 case 'close':panel.close();break
 case 'phys':examine(k);break
 case 'team':team();break
 case 'pick':pick(k);break
 case 'act':if(s.order.includes(k)&&!has(k)){mark(k);team(k)}break
 case 'labs':labs();break
 case 'test':test(k);break
 case 'file':pop('Ficha do paciente',`<div class="person"><img src="${patient().photo}" alt=""><h3>${patient().name}<br>${patient().age} anos · ${patient().sex}</h3></div>`+$('.record dl').outerHTML+btn('close','Voltar','soft full'));break
 case 'zoom':b.textContent=$('.trace').classList.toggle('zoom')?'Ajustar':'Ampliar';break
 case 'final':finalForm();break
 case 'exit':exit();break
 case 'again':if(s?.done)brief(s.i,s.route);break
 case 'next':if(s?.done)advance();break
 case 'skip':if(inConsultation())confirmSkip();break
 case 'confirmSkip':if(inConsultation()&&panel.open)advance();break
 }
})
window.addEventListener('pageshow',tick)
if(s?.done)report()
else if(s?.waiting)brief(s.i,s.route)
else if(s)room()
else if(location.hash==='#fisiologia'){
 const paulo=cases.findIndex(c=>c.id==='p02')
 if(paulo>=0)brief(paulo,caseRoute('ordered'))
 else lobby()
}
else if(location.hash==='#sorteio')blindDraw()
else lobby()

function guide(i){
 const steps=[
 ['Paciente','Conheça seu paciente','À esquerda, a foto acompanha o nome, a idade e o sexo. Neste exemplo, você vai atender Carlos Henrique, de 54 anos. No celular, toque em Ficha para consultar esses dados.','Escolha uma estação ou toque em Caso aleatório ao lado de uma especialidade para sortear dentro dela. No desafio às cegas, a especialidade só aparece na correção.'],
 ['Ficha','Leia a ficha','À direita da foto, confira onde o paciente está, o motivo da consulta e como chegou. A ficha é o ponto de partida. Use a conversa para descobrir o restante.','Ao iniciar esta estação, você tem 10 minutos para atender e enviar sua resposta. Use Pular caso para trocar de paciente sem nota, após confirmar. Na tela de resultado, Próximo caso mantém o modo escolhido.'],
 ['Conversa','Converse com o paciente','Diga seu nome, explique seu papel e peça autorização antes de examinar. Use a seta para enviar. Você pode reunir mais de uma pergunta na mesma mensagem.','Experimente “Como você se sente? Quando isso começou?”. Cada assunto reconhecido conta uma vez na correção. Se o paciente não entender, tente outras palavras.'],
 ['Exame físico','Examine o paciente','Peça autorização pelo chat. Nos quadrados abaixo da conversa, toque em uma avaliação para ver o achado ou ouvir uma ausculta.','Use fones e ouça cada campo disponível. No fim, você vai interpretar o que ouviu.'],
 ['Exames','Solicite e interprete','Abra Solicitar exames e escolha um exame. Volte à lista para rever os resultados. Quando houver eletrocardiograma, toque em Ampliar para observar o traçado.','O momento do pedido também pode valer pontos. Você pode alternar entre conversa, exames e condutas.'],
 ['Condutas','Decida o que fazer','Em Condutas médicas, escolha uma ação, leia a confirmação e toque em Confirmar ou Voltar. Você pode tomar outras decisões ao longo da consulta.','A confirmação é definitiva. A ordem e o horário ficam registrados. Uma escolha pode render crédito total, parcial, zero ou desconto.'],
 ['Finalização','Explique seu raciocínio','Toque em Finalizar para abrir o formulário. Registre a hipótese, interprete os exames e as auscultas, justifique sua conclusão e considere outro diagnóstico. Indique o próximo passo e a conduta inicial.','O tempo continua correndo. Você pode voltar à consulta antes de tocar em Enviar e finalizar. Ao zerar, o jogo corrige o que ficou salvo.'],
 ['Pontuação','Entenda sua nota','A Selvi soma seis áreas. A correção mostra os itens cumpridos, o que faltou e o horário das decisões. A avaliação automática usa as ações e os termos reconhecidos nas respostas.','Em Prioridades e conduta, são até 11 pontos pelas decisões e 4 pelo plano final. Exemplo: 9 + 4 − 2 de penalidade = 11/15. O desconto só afeta essa área, que nunca fica negativa.']
 ]
 const scores=[['Comunicação',7,10,'Apresentação, acolhimento e autorização'],['Anamnese',16,20,'História da queixa e antecedentes'],['Avaliação inicial',12,15,'Sinais vitais, perfusão e auscultas'],['Investigação',11,15,'Escolha e momento dos exames'],['Raciocínio clínico',21,25,'Hipótese, interpretação e justificativa'],['Prioridades e conduta',11,15,'Decisões, sequência e plano final']]
 const zone=(n,html)=>btn('guide-'+n,html,'howZone z'+n+(n===i?' lit':''))
 const preview=`<div class="howRoom">
 ${zone(0,'<img src="osce/carlos.webp" alt="Paciente simulado"><span>Carlos Henrique<small>54 anos · Masculino</small></span>')}
 ${zone(1,'<strong>Ficha do paciente</strong><small>Pronto atendimento</small>“Uma dor forte no peito.”<small>Chegou com a esposa</small>')}
 ${zone(5,'<span>Condutas médicas</span>')}
 ${zone(4,'<strong>Exames</strong><span>＋ Solicitar exames</span>')}
 ${zone(6,'<b>10:00</b><span>Finalizar →</span>')}
 ${zone(2,'<strong>Consulta</strong><em>Estou com uma dor forte no peito.</em><em>Quando começou?</em><small>Pergunte ao paciente… '+ic('send')+'</small>')}
 ${zone(3,'<strong>Exame físico</strong><span>'+['pulse','heart','lung','hand'].map(k=>ic(k)).join('')+'</span>')}
 </div>`
 const result=`<div class="howScore"><div class="line"><b>Exemplo de correção</b><h3>${scores.reduce((a,v)=>a+v[1],0)}/100</h3></div>${scores.map(([name,pts,max,desc])=>`<div><div class="line"><b>${name}</b>${pts}/${max}</div><small>${desc}</small><div class="howBar"><div style="width:${100*pts/max}%"></div></div></div>`).join('')}</div>`
 const [label,title,body,tip]=steps[i]
 screen('how','Casos clínicos')
 app.innerHTML=`<div class="label">Selvi · Simulações OSCE</div><div class="line"><h1>Como jogar</h1>${btn('exit','Sair do guia','soft')}</div>
 <nav aria-label="Etapas do guia">${steps.map(([name],n)=>`<button data-act="guide-${n}" aria-label="${n+1}. ${name}" ${n===i?'aria-current="step"':''} class="${n<=i?'passed':''}"><span>${name}</span></button>`).join('')}</nav>
 <div class="howCard"><div class="howDemo">${i===7?result:preview}</div>
 <div class="howText"><div class="label">Passo ${i+1} de 8 · ${label}</div><h2 tabindex="-1">${title}</h2><p>${body}</p><aside>${tip}</aside>
 <div class="line">${i?btn('guide-'+(i-1),'← Voltar','soft'):btn('guide-7','Ver pontuação','soft')}${i===7?btn('exit','Voltar aos casos','primary'):btn('guide-'+(i+1),'Próximo →','primary')}</div></div></div>`
 $('.howText h2').focus({preventScroll:true})
}
