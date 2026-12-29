'use strict'
const plates=Object.create(null), pending=new Map()
function fetchPlate(id){
 const group=packs[id]
 if(plates[id])return Promise.resolve(plates[id])
 if(!pending.has(group)){
  pending.set(group,new Promise((ok,fail)=>{
   const script=document.createElement('script')
   script.src='vistas/v'+group+'.js'+(group===26?'?v=6':'')
   script.onload=()=>{script.remove();ok()}
   script.onerror=()=>{pending.delete(group);script.remove();fail(new Error('Falha de conexão'))}
   document.head.append(script)
  }))
 }
 return pending.get(group).then(()=>plates[id])
}
function plateLabel(id){
 return schematic.has(id)?'Esquema · localização aproximada':''
}
