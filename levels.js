'use strict'
const levels = original ? [
 {name:'Os 8 que você pode tocar', ids:[0,1,2,3,4,5,6,7], art:'0-1.webp'},
 {name:'Os 6 escondidos', ids:[8,9,10,11,12,13], art:'8-0.webp'},
 {name:'A base, vista de baixo + o hioide', ids:[3,2,8,6,11,13,5,7,14], art:'b3.webp'},
 {name:'O crânio inteiro, contra o relógio', ids:Array.from({length:14},(_,i)=>i), art:'1-0.webp', limit:180},
 {name:'Os 3 ossículos da audição', ids:[15,16,17], art:'16-0.svg'}
] : areaLevels
const storageKey=n=>'selvi:'+area+':concluido:'+n
function completed(n){
 try{return localStorage.getItem(storageKey(n))==='sim'}catch{return false}
}
function markComplete(n){
 try{localStorage.setItem(storageKey(n),'sim');return true}catch{return false}
}

const bones=[
 ['frontal','Forma a testa e a parte superior das órbitas.'],
 ['parietal','Este osso par forma o teto e parte das paredes laterais do crânio.'],
 ['temporal','Fica próximo à orelha e se articula com a mandíbula.'],
 ['occipital','Fica atrás e na base do crânio. Contém o forame magno.'],
 ['nasal','Com seu par, forma a ponte óssea do nariz.'],
 ['zigomático','Forma a maçã do rosto e parte da parede lateral da órbita.'],
 ['maxila','Sustenta os dentes superiores e forma parte do palato duro.'],
 ['mandíbula','É o osso móvel que sustenta os dentes inferiores.'],
 ['esfenoide','Lembra uma borboleta e ocupa o centro da base do crânio.'],
 ['etmoide','Sua lâmina cribriforme tem pequenos orifícios para os nervos olfatórios.'],
 ['lacrimal','É um pequeno osso da parede medial da órbita, perto do saco lacrimal.'],
 ['palatino','Sua lâmina horizontal forma a parte posterior do palato duro.'],
 ['concha nasal inferior','É um osso independente e curvo na parede lateral da cavidade nasal.'],
 ['vômer','Compõe a porção posteroinferior do septo nasal ósseo.'],
 ['hioide','Tem forma de U e fica no pescoço, entre a mandíbula e a laringe.'],
 ['martelo','Seu cabo se prende à membrana timpânica.'],
 ['bigorna','Faz a ligação entre o martelo e o estribo.'],
 ['estribo','Sua base se encaixa na janela oval da orelha interna.']
]
function viewSource(n,id,v){
 if(!original)return 'ossos/'+id+'-'+v+'.webp'
 const inferior=n===3&&id!==11&&v===0
 return 'ossos/'+(inferior?'b'+id:id+'-'+v)+(n===5?'.svg':'.webp')
}
if(!original)for(const [id,[name,en,hint]] of Object.entries(structures))bones[id]=[name,hint]
function selectedLevel(){
 const num=Number(new URLSearchParams(location.search).get('nivel'))
 return Number.isInteger(num)&&num>=1&&num<=levels.length?num:1
}
