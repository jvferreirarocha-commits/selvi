'use strict'
const contexto={
 65:'De cada lado do pescoço, a carótida comum se divide em interna e externa. No perfil, os ramos estão afastados para facilitar a leitura.',
 66:'A carótida interna sobe até a base do crânio sem dar ramos no pescoço. No perfil, a separação foi ampliada.',
 67:'A carótida externa dá ramos para o pescoço, a face e o couro cabeludo. No perfil, a separação foi ampliada.',
 571:'Os dois ventres musculares ficam de cada lado da linha alba.',
 572:'Observe as fibras musculares nos flancos. A porção clara que segue até a linha alba é a aponeurose.',
 573:'Profundo ao oblíquo externo, o oblíquo interno participa da rotação do tronco para o mesmo lado.',
 574:'Na camada mais profunda da parede lateral, as fibras transversais ajudam a comprimir o abdome.',
 624:'A suprarrenal direita fica junto ao polo superior do rim direito, atrás do fígado.',
 625:'A suprarrenal esquerda acompanha a borda superior e medial do rim esquerdo.'
}
const root=document.querySelector('main')
const back=document.querySelector('.back')
const number=n=>String(n).padStart(2,'0')
function setBack(url,title){back.href=url;back.textContent=title}
function render(){
 if(!reg){location.replace('anatomia.html');return}
 document.title=reg.nome+' · Selvi'
 if(lesson){
 if(lesson.link){location.replace(targets(ri,li-1).intro);return}
 setBack(listUrl+'#l'+li,reg.nome)
 root.className='library prep'+(lesson.itens.length>20?' extensive':'')
 const ids=figureIds[ri][li-1]
 root.innerHTML=`<div class="lead"><div class="label">${lesson.parte} · Nível ${li}</div><h1>${lesson.nome}</h1>
 <p>${ids.length} para nomear · 3 rodadas ${timed(lesson)?'· 3 min por rodada':''}</p>
 ${ids.length>20?'<input id="lookup" type="search" placeholder="Localizar estrutura" aria-label="Localizar estrutura">':''}<div class="picker">${lesson.itens.map(([name],i)=>`<button type="button" data-index="${i}">${name}</button>`).join('')}</div>
 <div class="insight" aria-live="polite"></div><a class="start" href="${targets(ri,li-1).game}">Começar treino →</a></div>
 <figure><img alt=""><figcaption aria-live="polite"></figcaption><div class="angles"><button>Principal</button><button>Alternativa</button></div><button id="reload" hidden>Tentar novamente</button></figure>`
 const picture=root.querySelector('figure img'),caption=root.querySelector('figcaption'),reload=root.querySelector('#reload')
 const names=[...root.querySelectorAll('.picker button')],angles=[...root.querySelectorAll('.angles button')]
 let selected=0,angle=0,version=0
 async function choose(index,v){
  selected=index;angle=v
  const id=ids[index],token=++version
  angles.forEach((b,j)=>b.textContent=anglesFor(id)[j])
  root.querySelector('.insight').textContent=lesson.first?lesson.dica+' '+lesson.itens[index][1]:contexto[id]||''
  names.forEach((b,j)=>b.setAttribute('aria-pressed',j===index))
  angles.forEach((b,j)=>b.setAttribute('aria-pressed',j===v))
  picture.removeAttribute('src');picture.alt='';caption.textContent='Carregando imagem…';reload.hidden=true
  try{
   const pair=await fetchPlate(id)
   if(token!==version)return
   picture.src=pair[v];picture.alt=lesson.itens[index][0]
   caption.textContent=[picture.alt,plateLabel(id)].filter(Boolean).join(' · ')
  }catch{if(token===version){caption.textContent='Não foi possível abrir a imagem.';reload.hidden=false}}
 }
 const lookup=root.querySelector('#lookup')
 if(lookup){
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  lookup.oninput=()=>names.forEach(b=>b.hidden=!normalize(b.textContent).includes(normalize(lookup.value.trim())))
 }
 names.forEach((b,i)=>b.onclick=()=>choose(i,0))
 angles.forEach((b,i)=>b.onclick=()=>choose(selected,i))
 reload.onclick=()=>choose(selected,angle)
 choose(0,0)
 return
 }
 const captions=[...new Set(reg.ls.map(l=>l.parte))]
 root.innerHTML=`<div class="title"><div class="label">Trilha ${number(ri+1)} · ${countDone(ri)} de ${reg.ls.length} concluídos</div><h1>${reg.nome}</h1><p>Explore as imagens ou revise uma rodada.</p></div>
 <div class="filters"><input type="search" placeholder="Buscar nível ou estrutura" aria-label="Buscar nível ou estrutura"><select aria-label="Filtrar capítulo"><option value="">Todos os capítulos</option>${captions.map(t=>'<option>'+t+'</option>').join('')}</select></div><div id="rows"></div>`
 const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const filter=()=>{
 const val=clean(root.querySelector('input').value.trim()),chapter=root.querySelector('select').value
 let prev='',html=''
 reg.ls.forEach((l,i)=>{
 if(chapter&&l.parte!==chapter||!clean([l.parte,l.nome,...l.itens.map(x=>x?.[0])].join(' ')).includes(val))return
 if(prev!==l.parte){html+='<h2>'+l.parte+'</h2>';prev=l.parte}
 const target=targets(ri,i)
 html+=`<article id="l${i+1}">${l.first?'<img class="mini" alt="" src="'+corte(l.first===970?1020:l.first)+'">':`<span class="mini" aria-hidden="true" style="background-image:url(vistas/t${ri}.webp?v=7);background-size:500% ${Math.ceil(reg.ls.filter(x=>!x.first).length/5)*100}%;background-position:${i%5*25}% ${Math.floor(i/5)*100/(Math.ceil(reg.ls.filter(x=>!x.first).length/5)-1)}%"></span>` }<div><h3><small>${number(i+1)}</small>${l.nome}</h3><p>${l.itens.length} para nomear${timed(l)?' · 3 min':''}</p></div><span class="state">${done(ri,i)?'✓ Concluído':'Não concluído'}</span><a class="start" href="${target.intro}">Iniciar</a><details><summary>Revisar</summary><div class="choices">${['Reescrever','Duas letras','Sem iniciais'].map((s,k)=>`<a href="${target.game}&revisao=${k+1}">Rodada ${k+1} · ${s}</a>`).join('')}</div></details></article>`
 })
 document.querySelector('#rows').innerHTML=html||'<p>Nenhum nível encontrado.</p>'
 }
 root.querySelector('input').oninput=filter
 root.querySelector('select').onchange=filter
 filter()
}
render()
window.addEventListener('pageshow',e=>{if(e.persisted&&!lesson)render()})
