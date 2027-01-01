'use strict'
function visualExam(name){
 if(/^(ultrass|doppler|ecocardi)/i.test(name))return 'Cine · imagem em movimento'
 if(/^(radiografia|tc |angio ?t|resson|endoscopia|fundoscopia|otoscopia|biopsia duodenal|microscopia (sinovial|urinaria))/.test(norm(name)))return 'Imagem de referência'
 if(name.startsWith('Prova de escrita'))return 'Registro gráfico'
 if(/^ECG/.test(name))return 'Traçado · 12 derivações'
 return ''
}
function mediaOf(c,name){
 const type=visualExam(name)
 if(c.id==='p01'&&type.startsWith('Traçado'))return {realECG:true,title:'12 derivações · 25 mm/s · 10 mm/mV'}
 if(type.startsWith('Cine'))return {...cineAssets[c.id],motion:true,clip:recordings[c.id]}
 if(type.startsWith('Registro'))return {title:'Espiral à mão livre · duas mãos',spiral:true}
 if(c.id==='p95'&&name.startsWith('Fundoscopia'))return staticAssets.p95f
 if(type.startsWith('Traçado')&&staticAssets[c.id]&&['p88','p91'].includes(c.id))return staticAssets[c.id]
 if(type.startsWith('Traçado'))return {title:'12 derivações · 25 mm/s · 10 mm/mV',strip:true}
 return staticAssets[c.id]
}
// Traçados ilustrativos de repouso das estações 2, 4 e 5.
// Cada coluna mostra 2,5 s de sinal. A tira inferior mostra dez segundos.
function sinusStrip(canvas){
 const ctx=canvas.getContext('2d')
 canvas.width=2160;canvas.height=1112
 ctx.fillStyle='#fffdf9';ctx.fillRect(0,0,2160,1112)
 for(let i=0;i<=270;i++){
  ctx.beginPath();ctx.strokeStyle=i%5?'#fbe5df':'#ecc2bc'
  ctx.moveTo(i*8,0);ctx.lineTo(i*8,1112);ctx.moveTo(0,i*8);ctx.lineTo(2160,i*8);ctx.stroke()
 }
 const leads=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6']
 function ecgValue(time,k){
  const t=(time+.12)%(60/78)-.40
  const wave=(pos,sd)=>Math.exp(-.5*((t-pos)/sd)**2)
  const p=.125*wave(-.16,.034),q=wave(-.026,.007),r=wave(0,.009),s=wave(.031,.011),u=wave(.229,.045)
  const I=p*.7-.07*q+.77*r-.14*s+.2*u,II=p-.06*q+1.14*r-.18*s+.30*u
  if(k<6)return [I,II,II-I,-(I+II)/2,I-II/2,II-I/2][k]
  const j=k-6
  return p*.7-(j>2?.06:0)*q+[.2,.42,.79,1.43,1.31,1.02][j]*r-[.94,1.25,.92,.52,.22,.09][j]*s+[-.08,.21,.37,.40,.31,.26][j]*u
 }
 ctx.strokeStyle=ctx.fillStyle='#22212d';ctx.font='bold 23px Arial';ctx.lineWidth=2.5
 for(let row=0;row<4;row++){
  const base=165+row*265
  ctx.beginPath();ctx.moveTo(10,base);ctx.lineTo(24,base);ctx.lineTo(24,base-80);ctx.lineTo(64,base-80);ctx.lineTo(64,base);ctx.lineTo(88,base);ctx.stroke()
  for(let col=0;col<(row===3?1:4);col++){
   const lead=row===3?1:row+3*col,x=100+col*500
   ctx.fillText(leads[lead],x+4,base-108);ctx.beginPath()
   for(let j=0;j<=(row===3?4000:1000);j++)ctx.lineTo(x+j/2,base-80*ecgValue(j/400+col*2.5,lead))
   ctx.stroke()
  }
 }
}
function openViewer(id,name,values,review=false){
 const c=patient(), a=mediaOf(c,name)
 const link=(url,text)=>`<a rel="noopener noreferrer" target="_blank" href="${esc(url)}">${esc(text)} ↗</a>`
 const credit=data=>`${esc(data.credit)} · ${link(data.source,'Fonte')} · ${link(data.licenseURL,data.license)}<br>${esc(data.note)}`
 const lesson=review&&s?.done&&imageLessons[c.id+'.'+id]
 const info=a.realECG?'ECG de referência':a.motion?'Simulação animada · 6 s':a.spiral?'Registro simulado':a.strip?'Traçado simulado':'Imagem de outro paciente'
 const tips=a.motion?'Pause e arraste a barra para examinar o movimento.':a.strip?'Observe o ritmo e compare as derivações.':'Observe a imagem e formule sua interpretação.'
 const source=a.realECG?link('https://physionet.org/content/ptb-xl/1.0.3/','Wagner et al. · PhysioNet, PTB-XL 1.0.3, registro 08075')+' · Trechos traçados pela Selvi.':a.spiral?'Exemplo ilustrativo da Selvi, sem escala diagnóstica.':a.motion?'Animação didática da Selvi. '+link(a.source,'Referência técnica'):a.strip?'Traçado de ritmo sinusal gerado para esta estação.':credit(a)
 const controls=a.motion?`<div class="transport"><button type="button" class="run"></button><input type="range" min="0" max="6000" step="10" value="0" aria-label="Posição no clipe"><output>0,0 s</output></div>`:''
 const picture=a.image?`<img alt="${esc(a.title)}" src="${a.image}">`:`<canvas width="${a.realECG?2700:800}" height="${a.realECG?1440:540}" role="img" aria-label="${esc(a.title)}"></canvas>`
 const reportText=a.realECG?'Supra de ST em DII, DIII e aVF com alterações recíprocas em DI e aVL.':values.split('|').slice(1).join(' ')
 pop(name,`<div class="viewGrid">
  <div class="monitor">
   <div class="viewTop"><span>${esc(a.title)}</span><button type="button" class="zoomToggle" aria-pressed="false">Ampliar</button></div>
   <div class="viewScroll" tabindex="0">${lesson?`<div class="guideLayer">${picture}<svg aria-hidden="true" preserveAspectRatio="xMidYMid meet"></svg></div>`:picture}</div>
   ${lesson?`<div class="markBar"><span>${a.motion?'Quadro de referência · 3 s':'Regiões de interesse'}</span><button type="button" class="showAreas"></button></div>`:''}
   ${a.realECG?'<div id="fail" role="alert"></div>':''}
   ${controls}
   <div class="viewBottom"><span>${info}</span><label>Contraste <input type="range" min="65" max="180" value="100" aria-label="Contraste da imagem"></label></div>
  </div>
  <div class="reader">
   ${lesson?guidedText(lesson,a.image):`<div class="label">Interpretação</div><h3>O que você observa?</h3>
   <p>${tips} ${a.image?'As medidas e a lateralidade do caso são as do laudo simulado.':''}</p>`}
   <details class="readReport"><summary>Laudo simulado</summary><p>${esc(reportText)}</p></details>
   ${a.clip?`<details class="realClip"><summary>Vídeo clínico de referência</summary><small>Outro paciente · ${esc(a.clip.note)}</small><video controls playsinline muted loop preload="none" aria-label="Vídeo de referência"></video><small>${credit(a.clip)}</small></details>`:''}
   <details><summary>Fonte e créditos</summary><small>${source}</small></details>
  </div></div>
  <div class="line viewExit">${review?'':btn('labs','Outros exames','soft')}${btn('close',review?'Voltar à nota':'Voltar à consulta','primary')}</div>`,true)
 const root=panel.querySelector('.monitor')
 if(!root)return
 const scroll=root.querySelector('.viewScroll'),media=scroll.querySelector('img,canvas')
 const guide=lesson?guidedOverlay(root,media,lesson):null
 const zoom=root.querySelector('.zoomToggle')
 zoom.onclick=()=>{
  const big=scroll.classList.toggle('magnified')
  zoom.setAttribute('aria-pressed',String(big));zoom.textContent=big?'Ajustar':'Ampliar'
  scroll.scrollLeft=(scroll.scrollWidth-scroll.clientWidth)/2
  scroll.scrollTop=(scroll.scrollHeight-scroll.clientHeight)/2
  if(big)guide?.center()
 }
 root.querySelector('.viewBottom input').oninput=e=>media.style.filter='contrast('+e.target.value+'%)'
 if(a.realECG)return ecg(media).then(()=>{if(root.querySelector('#fail').textContent)guide?.show(false)})
 if(a.image){
  media.onerror=()=>{
   if(guide)root.querySelector('.guideLayer svg').innerHTML=''
   const retry=document.createElement('button')
   retry.className='soft';retry.textContent='Tentar carregar a imagem novamente'
   retry.onclick=()=>{retry.replaceWith(media);media.src=a.image}
   media.replaceWith(retry)
  }
  return
 }
 if(a.spiral){
  const pen=media.getContext('2d')
  pen.fillStyle='#fffdf6';pen.fillRect(0,0,800,540)
  pen.strokeStyle='#dfe5ec';pen.lineWidth=1
  for(let j=0;j<=800;j+=20){pen.beginPath();pen.moveTo(j,0);pen.lineTo(j,540);pen.moveTo(0,j);pen.lineTo(800,j);pen.stroke()}
  pen.font='italic 25px Georgia';pen.textAlign='center';pen.fillStyle='#363440'
  for(let i=0;i<2;i++){
   pen.fillText(i?'Mão esquerda':'Mão direita',200+400*i,74)
   pen.beginPath()
   for(let k=0;k<=2400;k++){
    const u=k/2400,t=u*Math.PI*9,r=6+161*u,delta=7*Math.sin(109*Math.PI*u+i)*(.7+.3*Math.sin(t))
    pen.lineTo(200+400*i+Math.cos(t)*r+delta*.75,285+r*Math.sin(t)+delta)
   }
   pen.lineWidth=2.6;pen.strokeStyle='#283767';pen.stroke()
  }
  return
 }
 if(a.strip){sinusStrip(media);guide?.update();return}
 const ctx=media.getContext('2d'),play=root.querySelector('.run'),range=root.querySelector('.transport input'),out=root.querySelector('output')
 let position=guide?3000:0,started=0,frame,previous=-100,playing=false
 const paint=()=>{
  a.draw(ctx,position/6000)
  range.value=position
  out.textContent=(position/1000).toFixed(1).replace('.',',')+' s'
 }
 const animate=now=>{
  if(!root.isConnected||!panel.open||!playing)return
  if(now-previous>=45){position=(now-started)%6000;previous=now;paint()}
  frame=requestAnimationFrame(animate)
 }
 function run(enable){
  cancelAnimationFrame(frame)
  if(enable)guide?.show(false)
  playing=enable
  play.textContent=playing?'Ⅱ  Pausar':'▶  Iniciar'
  if(playing){started=performance.now()-position;frame=requestAnimationFrame(animate)}
 }
 play.onclick=()=>run(!playing)
 range.oninput=()=>{run(false);guide?.show(false);position=Number(range.value);paint()}
 if(guide)guide.locate=()=>{root.parentElement.querySelector('video')?.pause();run(false);position=3000;paint()}
 paint();run(!guide&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 if(a.clip){
  const clip=panel.querySelector('.realClip'),video=clip.querySelector('video')
  clip.ontoggle=()=>{
   if(!clip.open){video.pause();return}
   run(false)
   if(!video.hasAttribute('src'))video.src='osce/atlas/'+c.id+'.mp4'
   video.play().catch(()=>{})
  }
  video.onplay=()=>run(false)
  video.onerror=()=>{video.replaceWith(Object.assign(document.createElement('p'),{textContent:'Vídeo indisponível. Reabra o exame para tentar novamente.'}))}
  play.onclick=()=>{video.pause();run(!playing)}
 }
}

