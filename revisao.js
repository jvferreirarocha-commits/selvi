'use strict'
;(()=>{
 const themes=['Ossos','Órgãos','Músculos','Articulações','Vasos','Sistema nervoso']
 function classify(r,chapter){
  if(/^(Ossos|Acidentes ósseos|Coluna vertebral|Costelas e esterno|Ombro, braço e mão)/.test(chapter))return 0
  if(/^(Músculos|Olho, língua e garganta|Pescoço)/.test(chapter))return 2
  if(chapter.startsWith('Articulações'))return 3
  if(/^(Vasos|Irrigação)/.test(chapter))return 4
  if(r===1||chapter.startsWith('Nervos'))return 5
  return 1
 }
 const topics=themes.map(()=>new Map())
 function addLevel(key,region,name,url){
  const group=topics[key]
  if(!group.has(region))group.set(region,[])
  group.get(region).push({name,url})
 }
 curso.forEach((r,ri)=>r.ls.forEach((l,i)=>{
  if([970,1020,1030].includes(l.first))addLevel(4,r.nome,(i+1)+' · '+l.nome,targets(ri,i).game)
  const key=classify(ri,l.parte)
  addLevel(key,r.nome,(i+1)+' · '+l.nome,targets(ri,i).game)
 }))
 const coreBones=[...topics[0].values()].reduce((sum,a)=>sum+a.length,0)
 for(const [slug,[title,levels]] of Object.entries(anatomy)){
  if(slug==='mao')continue
  levels.forEach(([name],i)=>addLevel(0,title+' · Ossos', (i+1)+' · '+name,'cranio.html?regiao='+slug+'&nivel='+(i+1)))
 }
 const dialog=document.querySelector('#reviewDialog'),region=document.querySelector('#reviewRegion'),level=document.querySelector('#reviewLevel')
 const list=document.querySelector('.themes')
 let active
 function links(){
  const item=topics[active].get(region.value)[Number(level.value)]
  document.querySelector('.roundLinks').innerHTML=['Reescreva o nome','Complete com duas iniciais','Identifique pela imagem'].map((label,i)=>
   `<a href="${item.url}&revisao=${i+1}&tema=${active}"><span>0${i+1}</span>${label}<i aria-hidden="true">→</i></a>`).join('')
 }
 function levels(){
  level.replaceChildren(...topics[active].get(region.value).map((item,i)=>new Option(item.name,i)))
  links()
 }
 region.onchange=levels
 level.onchange=links
 function openTopic(i){
  active=i
  dialog.style.setProperty('--position',i*20+'%')
  document.querySelector('#reviewName').textContent=themes[i]
  region.replaceChildren(...[...topics[i].keys()].map(name=>new Option(name,name)))
  levels()
  dialog.showModal()
 }
 themes.forEach((title,i)=>{
  const li=document.createElement('li')
  const n=[...topics[i].values()].reduce((sum,a)=>sum+a.length,0)
  li.innerHTML=`<button type="button" aria-haspopup="dialog" style="--position:${i*20}%"><span class="specimen" aria-hidden="true"></span><span class="themeName">${title}</span><small>${i===0?coreBones+' níveis + '+(n-coreBones)+' extras':n+' níveis'} <span aria-hidden="true">↗</span></small></button>`
  li.firstChild.onclick=()=>openTopic(i)
  list.append(li)
 })
 dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
 const back=new URLSearchParams(location.search)
 if(/^[0-5]$/.test(back.get('tema'))){
  openTopic(Number(back.get('tema')))
  const from=back.get('origem')
  for(const [group,items] of topics[active]){
   const index=items.findIndex(x=>x.url===from)
   if(index>=0){region.value=group;levels();level.value=index;links();break}
  }
  history.replaceState(null,'','anatomia.html#revisao')
 }
})()
