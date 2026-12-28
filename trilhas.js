'use strict'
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
 root.className='library prep'
 root.innerHTML=`<div class="lead"><div class="label">${lesson.parte} · Nível ${li}</div><h1>${lesson.nome}</h1><div class="study"><b>Antes do treino</b><p>${lesson.dica}</p></div><p>${lesson.itens.length} para nomear · 3 rodadas ${timed(lesson)?'· 3 min por rodada':''}</p><p>Leia as pistas e tente lembrar o nome antes de tocar para conferir. Você pode digitar sem acentos.</p><a class="start" href="${targets(ri,li-1).game}">Começar treino →</a></div>
 <div><div class="toolbar"><h2>Pistas</h2><button id="all">Mostrar nomes</button></div>${lesson.itens.map(([name,clue],i)=>`<details><summary><small>${number(i+1)}</small>${clue}</summary><b>${name}</b></details>`).join('')}</div>`
 document.querySelector('#all').onclick=e=>{
 const on=!!root.querySelector('details:not([open])')
 root.querySelectorAll('details').forEach(d=>d.open=on)
 e.target.textContent=on?'Ocultar nomes':'Mostrar nomes'
 }
 return
 }
 const captions=[...new Set(reg.ls.map(l=>l.parte))]
 root.innerHTML=`<div class="title"><div class="label">Trilha ${number(ri+1)} · ${countDone(ri)} de ${reg.ls.length} concluídos</div><h1>${reg.nome}</h1><p>Inicie pelas dicas ou revise uma rodada.</p></div>
 <div class="filters"><input type="search" placeholder="Buscar nível ou estrutura" aria-label="Buscar nível ou estrutura"><select aria-label="Filtrar capítulo"><option value="">Todos os capítulos</option>${captions.map(t=>'<option>'+t+'</option>').join('')}</select></div><div id="rows"></div>`
 const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const filter=()=>{
 const val=clean(root.querySelector('input').value.trim()),chapter=root.querySelector('select').value
 let prev='',html=''
 reg.ls.forEach((l,i)=>{
 if(chapter&&l.parte!==chapter||!clean([l.parte,l.nome,l.dica,...l.itens].join(' ')).includes(val))return
 if(prev!==l.parte){html+='<h2>'+l.parte+'</h2>';prev=l.parte}
 const target=targets(ri,i)
 html+=`<article id="l${i+1}"><small>${number(i+1)}</small><div><h3>${l.nome}</h3><p>${l.itens.length} para nomear · ${l.link?'Ilustrado':'Por pistas'}${timed(l)?' · 3 min':''}</p></div><span class="state">${done(ri,i)?'✓ Concluído':'Não concluído'}</span><a class="start" href="${target.intro}">Iniciar</a><details><summary>Revisar</summary><div class="choices">${['Reescrever','Duas letras','Sem iniciais'].map((s,k)=>`<a href="${target.game}&revisao=${k+1}">Rodada ${k+1} · ${s}</a>`).join('')}</div></details></article>`
 })
 document.querySelector('#rows').innerHTML=html||'<p>Nenhum nível encontrado.</p>'
 }
 root.querySelector('input').oninput=filter
 root.querySelector('select').onchange=filter
 filter()
}
render()
window.addEventListener('pageshow',e=>{if(e.persisted&&!lesson)render()})
