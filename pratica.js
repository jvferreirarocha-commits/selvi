'use strict'
if(!lesson||lesson.link)location.replace('anatomia.html')
const original=false,areaName=reg.nome,menuHref=listUrl+'#l'+li
const selectedLevel=()=>li
const levels=reg.ls.map(l=>({ids:l.itens.map((_,i)=>i),limit:timed(l)?180:0}))
const bones=lesson.itens.map(([s,c])=>[s.toLowerCase(),c])
function markComplete(){
 try{localStorage.setItem(storageId(ri,li-1),'sim');return true}catch{return false}
}
document.querySelector('.back').href=menuHref
document.querySelector('.back').textContent=areaName
document.querySelector('#topic').textContent=lesson.nome
