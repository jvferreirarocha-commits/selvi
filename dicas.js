'use strict'
const query=new URLSearchParams(location.search).get('nivel')
const n=selectedLevel()
const current=levels[n-1]
const english=['frontal','parietal','temporal','occipital','nasal','zygomatic','maxilla','mandible','sphenoid','ethmoid','lacrimal','palatine','inferior nasal concha','vomer','hyoid','malleus','incus','stapes']
const oldNames={5:'malar',6:'maxilar superior',7:'maxilar inferior',12:'corneto inferior'}
const associations={
 1:'Pense nas paredes laterais da cabeça.',
 2:'Associe o nome à região das têmporas.',
 8:'O nome lembra uma cunha.',
 9:'Pense nos furos de uma peneira.',
 10:'Associe o nome às lágrimas.',
 11:'O nome remete ao palato, o céu da boca.',
 12:'Observe a borda enrolada como uma concha.',
 13:'A forma lembra a lâmina de um arado.'
}
const paulo='Paulo Entra Em Toda Oficina Feliz'
const vovo='Vovó Corta Nove Mangas Maduras Para Zeca e Lia'
const cranium=[1,9,8,2,3,0]
const face=[13,12,4,6,7,11,5,10]
const guides=[
 {
 title:'Primeiro a caixa craniana, depois a face.',
 groups:[['Neurocrânio',[0,1,2,3]],['Face',[4,5,6,7]]],
 tip:'Associe cada nome a um lugar. Comece pela testa, passe pelo alto da cabeça e pelas têmporas até chegar à nuca. Na face, localize o nariz, as maçãs do rosto e as duas arcadas.'
 },
 {
 title:'Dois na caixa craniana, quatro na face.',
 groups:[['Neurocrânio',[8,9]],['Interior da face',[10,11,13,12]]],
 tip:'O esfenoide e o etmoide completam o neurocrânio com os quatro do nível 1. São seis nomes e oito ossos, pois parietal e temporal são pares.',
 reminder:paulo
 },
 {
 title:'A base do crânio vista de baixo.',
 groups:[['Base do crânio',[3,2,8]],['Palato e septo nasal',[6,11,13]],['Laterais e região inferior',[5,7,14]]],
 tip:'Encontre o forame magno, a grande abertura no occipital. Na frente, a maxila e o palatino formam o palato duro. Nas laterais, o zigomático e o temporal formam o arco zigomático.'
 },
 {
 title:'Duas frases, quatorze nomes.',
 groups:[['Neurocrânio',cranium,paulo],['Face',face,vovo]],
 tip:'Leia as iniciais de cada frase na ordem dos ossos. O relógio só começa quando você digitar a primeira letra.'
 },
 {
 title:'Do tímpano para dentro.',
 groups:[['Junto ao tímpano',[15]],['No meio da cadeia',[16]],['Na janela oval',[17]]],
 tip:'Imagine as ferramentas de um ferreiro e de um cavaleiro. O martelo bate na bigorna, que empurra o estribo. Os três ficam na orelha média.'
 }
]
const guide=original?guides[n-1]:{...current,title:current.name}
if(!original){for(const [id,row] of Object.entries(structures))english[id]=row[1];document.querySelector('.back').href=menuHref}
const $=s=>document.querySelector(s)
const controls=[...document.querySelectorAll('.angles button')]
const cards=new Map()
const cues=new Map()
let chosen,angle=0
function capitalize(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function select(id,v){
 const changed=id!==chosen
 if(changed&&chosen!=null){
  cards.get(chosen).setAttribute('aria-pressed','false')
  cues.get(chosen)?.classList.remove('active')
 }
 chosen=id;angle=v
 const [name,hint]=bones[id]
 $('#preview').src=viewSource(n,id,v)
 $('#preview').alt=capitalize(name)+' em rosa · '+controls[v].textContent
 controls.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===v)))
 if(!changed)return
 cards.get(id).setAttribute('aria-pressed','true')
 cues.get(id)?.classList.add('active')
 $('#selected').textContent=capitalize(name)
 const cue=n<=2?associations[id]:null
 const alias=oldNames[id]?'Outro nome é '+oldNames[id]+'.':null
 $('#about').textContent=[hint,cue,alias].filter(Boolean).join(' ')
}
function phrase(sentence,ids){
 const p=document.createElement('p')
 p.className='phrase'
 let i=0
 for(const part of sentence.split(' ')){
  if(part==='e'){p.append('e ');continue}
  const word=document.createElement('span')
  const initial=document.createElement('b')
  initial.textContent=part[0]
  word.append(initial,part.slice(1))
  cues.set(ids[i++],word)
  p.append(word,' ')
 }
 return p
}
document.body.dataset.level=original?n:0
document.title='Dicas · '+areaName+' · Nível '+n+' | Selvi'
$('#kicker').textContent=areaName+'  ·  Nível '+n+'  /  Antes do treino'
$('#title').textContent=guide.title
$('#tip').textContent=guide.tip
$('#details').textContent=current.ids.length+' nomes  ·  3 rodadas'+(current.limit?'  ·  3 min por rodada':'')
$('#play').href='cranio.html?nivel='+n+suffix
if(original&&n===3)controls[0].textContent='Inferior'
if(original&&n===5){controls[0].textContent='Conjunto';controls[1].textContent='Detalhe'}
controls.forEach((button,v)=>button.onclick=()=>select(chosen,v))
for(const [title,ids,clue] of guide.groups){
 const section=document.createElement('section')
 const label=document.createElement('h2')
 label.textContent=title
 section.append(label)
 if(clue)section.append(phrase(clue,ids))
 const items=document.createElement('div')
 items.className='items'
 for(const id of ids){
  const button=document.createElement('button')
  button.type='button'
  button.setAttribute('aria-pressed','false')
  const translation=document.createElement('small')
  translation.lang='en'
  translation.textContent=english[id]
  button.append(capitalize(bones[id][0]),translation)
  button.onclick=()=>select(id,n===5?angle:0)
  cards.set(id,button)
  items.append(button)
 }
 section.append(items)
 $('#groups').append(section)
}
if(guide.reminder){
 const reminder=document.createElement('div')
 reminder.className='reminder'
 reminder.append(phrase(guide.reminder,cranium))
 const names=document.createElement('p')
 names.textContent=cranium.map(i=>capitalize(bones[i][0])).join(' · ')
 reminder.append(names)
 $('#tip').after(reminder)
}
select(guide.groups[0][1][0],0)
