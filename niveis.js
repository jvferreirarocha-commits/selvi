'use strict'
document.querySelector('h1').textContent=areaName
const dialog=document.querySelector('dialog')
const list=document.getElementById('list')
levels.forEach(({name,art,limit},i)=>{
 const n=i+1, url='cranio.html?nivel='+n+suffix
 const row=document.createElement('li')
 row.innerHTML=`<img src="ossos/${art}" alt=""><div class="topic"><div class="label">Nível ${n}${limit?' · 3 min por rodada':''}</div><h2>${name}</h2></div>
 <div class="actions"><a href="dicas.html?nivel=${n}${suffix}" aria-label="Iniciar nível ${n}"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 1Q2 0 3 1L14 8 3 15Q2 16 2 15Z"/></svg>Iniciar</a>
 <button aria-label="Revisar nível ${n}" aria-haspopup="dialog"><svg width="16" height="16" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a7 7 0 1 1 1 6M3 3v5h5"/></svg>Revisar</button></div>
 <div class="status"></div>`
 row.querySelector('button').onclick=()=>{
   document.getElementById('level').textContent=areaName+' · Nível '+n
   dialog.querySelectorAll('a').forEach((a,j)=>a.href=url+'&revisao='+(j+1))
   dialog.showModal()
 }
 list.append(row)
})
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
function refresh(){
 let count=0
 document.querySelectorAll('.status').forEach((s,i)=>{
   const done=completed(i+1)
   if(done)count++
   s.classList.toggle('done',done)
   s.textContent=done?'Concluído':'Não concluído'
 })
 document.getElementById('count').textContent=count+' de '+levels.length+' níveis concluídos'
 document.getElementById('track').innerHTML='<i class="fill"></i>'.repeat(count)+'<i></i>'.repeat(levels.length-count)
}
window.addEventListener('pageshow',refresh)
window.addEventListener('storage',refresh)
refresh()
