'use strict'
const anatomy={
coluna:['Coluna',[
 ['De cima para baixo','Lembre a sequência 7, 12, 5. São sete vértebras cervicais, doze torácicas e cinco lombares. Encontre o sacro logo abaixo da lombar.',[['Regiões móveis','col0 col1 col2'],['Na pelve','col3']]],
 ['Três marcos no pescoço','Imagine o atlas sustentando o mundo. Ele sustenta a cabeça e gira em torno do dente do áxis. Conte até a última vértebra cervical para encontrar C7.',[['No alto','neck0 neck1'],['Na transição para o tórax','neck2']]],
 ['Da cabeça ao sacro','Alterne entre a coluna inteira e o detalhe do pescoço. Se apenas uma vértebra estiver em rosa, procure sua posição na sequência.',[['Regiões','col0 col1 col2 col3'],['Vértebras cervicais','neck0 neck1 neck2']],true]
]],
torax:['Tórax',[
 ['As três partes do esterno','Pense em uma espada vertical. De cima para baixo, procure o cabo, a parte longa e a pequena ponta na extremidade inferior.',[['Do pescoço ao abdome','rib0 rib1 rib2']]],
 ['Doze pares de costelas','Use a sequência 7, 3, 2. Sete pares se ligam diretamente ao esterno por cartilagens próprias, três têm ligação indireta e dois ficam livres na frente.',[['Ligação com o esterno','rib3 rib4'],['Extremidades anteriores livres','rib5']]],
 ['A caixa torácica completa','Observe a extensão do rosa. Uma área central marca parte do esterno. Arcos nas laterais indicam grupos de costelas.',[['Esterno','rib0 rib1 rib2'],['Costelas','rib3 rib4 rib5']],true]
]],
pelve:['Pelve',[
 ['O anel pélvico','Imagine uma ponte entre a coluna e as pernas. Dois ossos largos encontram o sacro atrás. Acima dele está a região lombar e, na lateral, a cabeça do fêmur se encaixa no quadril.',[['No anel','hip0 hip1'],['Acima e abaixo','hip2 hip3']]],
 ['Quadril em duas vistas','Alterne as vistas. Procure o triângulo central na vista posterior e o encaixe arredondado da coxa na vista anterior. A imagem mostra apenas o fêmur direito.',[['Eixo central','hip2 hip1'],['Nas laterais','hip0 hip3']],true]
]],
mao:['Mão',[
 ['Do punho à ponta dos dedos','Abra a mão. O carpo fica no punho, o metacarpo ocupa a palma e as falanges formam os dedos. O polegar não tem falange média.',[['Punho e palma','hand0 hand1'],['Falanges','hand2 hand3 hand4']]],
 ['Carpo, fileira proximal','Comece no lado do polegar e siga até o dedo mínimo. O pisiforme parece uma ervilha sobre o piramidal, do lado da palma.',[['Mais perto do antebraço','wrist0 wrist1 wrist2 wrist3']]],
 ['Carpo, fileira distal','O trapézio fica na base do polegar. Siga pelo trapezoide até o capitato, o maior do carpo. Termine no hamato, que tem um gancho.',[['Mais perto da palma','wrist4 wrist5 wrist6 wrist7']]],
 ['Os oito ossos do carpo','Leia cada fileira do polegar ao dedo mínimo. A primeira começa com o escafoide e a segunda com o trapézio.',[['Proximal','wrist0 wrist1 wrist2 wrist3'],['Distal','wrist4 wrist5 wrist6 wrist7']],true]
]],
pe:['Pé',[
 ['Do calcanhar aos dedos','O tarso inclui o calcanhar. Os cinco ossos longos à frente formam o metatarso. Conte as falanges a partir da base dos dedos. O hálux tem apenas duas.',[['Tarso e metatarso','foot0 foot1'],['Falanges','foot2 foot3 foot4']]],
 ['Os apoios do tarso','Imagine o tálus sobre o calcâneo. À frente deles, o navicular acompanha a borda do dedão e o cuboide acompanha a borda do dedo mínimo.',[['Retropé','ank0 ank1'],['Mediopé','ank2 ank3']]],
 ['Três cunhas e um cubo','Do lado do dedão para fora, encontre três cuneiformes. O cuboide fecha a fileira na borda lateral.',[['Do lado medial ao lateral','ank4 ank5 ank6 ank3']]],
 ['Os sete ossos do tarso','Na vista lateral, identifique primeiro o calcanhar. Na vista superior, localize as três cunhas em frente ao navicular.',[['Retropé','ank0 ank1'],['Mediopé','ank2 ank3 ank4 ank5 ank6']],true]
]],
membros:['Membros',[
 ['Do ombro ao antebraço','Com a palma voltada para frente, o rádio fica do lado do polegar e a ulna do lado do dedo mínimo. Acima do cotovelo há apenas um osso no braço.',[['Cintura escapular','arm0 arm1'],['Braço e antebraço','arm2 arm3 arm4']]],
 ['Da coxa à perna','A patela fica na frente do joelho. Abaixo dela, a tíbia forma a canela e a fíbula acompanha o lado externo da perna.',[['Coxa e joelho','leg0 leg1'],['Perna','leg2 leg3']]],
 ['Braços e pernas','Compare os pares. Rádio e ulna ficam entre cotovelo e punho. Tíbia e fíbula ficam entre joelho e tornozelo.',[['Membro superior','arm0 arm1 arm2 arm3 arm4'],['Membro inferior','leg0 leg1 leg2 leg3']],true]
]]
}
const structures={
col0:['cervical','cervical','As sete vértebras da região do pescoço.'],
col1:['torácica','thoracic','Região onde as costelas se articulam com a coluna.'],
col2:['lombar','lumbar','Cinco vértebras grandes entre o tórax e o sacro.'],
col3:['sacro','sacrum','Osso triangular formado pela fusão de cinco vértebras sacrais.'],
neck0:['atlas','atlas','Primeira vértebra cervical, em forma de anel.'],
neck1:['áxis','axis','Segunda vértebra cervical, reconhecida pelo dente que se projeta para cima.'],
neck2:['sétima cervical','seventh cervical','C7 também é chamada de vértebra proeminente.'],
rib0:['manúbrio','manubrium','Parte superior do esterno que se articula com as clavículas.'],
rib1:['corpo do esterno','sternal body','Parte mais longa do esterno.'],
rib2:['processo xifoide','xiphoid process','Pequena extremidade inferior do esterno.'],
rib3:['verdadeiras','true ribs','Os sete primeiros pares de costelas.'],
rib4:['vertebrocondrais','vertebrochondral ribs','Do oitavo ao décimo par, ligam-se ao esterno pela cartilagem da costela acima.'],
rib5:['flutuantes','floating ribs','Os dois últimos pares não têm conexão anterior com o esterno.'],
hip0:['ossos do quadril','hip bones','Cada um reúne ílio, ísquio e púbis.'],
hip1:['sacro','sacrum','Une os dois ossos do quadril na parte de trás.'],
hip2:['lombar','lumbar','Região da coluna imediatamente acima do sacro.'],
hip3:['fêmur','femur','A cabeça deste osso se articula com o acetábulo.'],
arm0:['clavícula','clavicle','Osso em forma de S que liga o esterno à escápula.'],
arm1:['escápula','scapula','Osso plano e triangular atrás do ombro.'],
arm2:['úmero','humerus','Vai do ombro ao cotovelo.'],
arm3:['rádio','radius','Osso do antebraço do lado do polegar.'],
arm4:['ulna','ulna','Seu olécrano forma a ponta do cotovelo.'],
leg0:['fêmur','femur','É o osso da coxa.'],
leg1:['patela','patella','Pequeno osso na frente do joelho.'],
leg2:['tíbia','tibia','Maior osso da perna, na posição medial.'],
leg3:['fíbula','fibula','Osso fino na lateral da perna.'],
hand0:['carpo','carpus','Conjunto de oito ossos do punho.'],
hand1:['metacarpo','metacarpus','Cinco ossos que formam a base da palma.'],
foot0:['tarso','tarsus','Sete ossos entre a perna e o metatarso.'],
foot1:['metatarso','metatarsus','Cinco ossos longos entre o tarso e os dedos.'],
wrist0:['escafoide','scaphoid','Tem forma de barco e fica do lado do polegar, junto ao rádio.'],
wrist1:['semilunar','lunate','Lembra uma lua crescente entre o escafoide e o piramidal.'],
wrist2:['piramidal','triquetrum','Fica junto ao semilunar, sob o pisiforme na vista palmar.'],
wrist3:['pisiforme','pisiform','Pequeno e arredondado como uma ervilha.'],
wrist4:['trapézio','trapezium','Articula-se com o primeiro metacarpal, na base do polegar.'],
wrist5:['trapezoide','trapezoid','Fica entre o trapézio e o capitato.'],
wrist6:['capitato','capitate','Maior osso do carpo, alinhado ao dedo médio.'],
wrist7:['hamato','hamate','Tem um gancho na face palmar.'],
ank0:['calcâneo','calcaneus','Forma o calcanhar.'],
ank1:['tálus','talus','Recebe o peso da tíbia e repousa sobre o calcâneo.'],
ank2:['navicular','navicular','Fica entre a cabeça do tálus e os cuneiformes.'],
ank3:['cuboide','cuboid','Fica à frente do calcâneo na borda lateral do pé.'],
ank4:['cuneiforme medial','medial cuneiform','O mais próximo do hálux.'],
ank5:['cuneiforme intermédio','intermediate cuneiform','Fica entre os outros dois cuneiformes.'],
ank6:['cuneiforme lateral','lateral cuneiform','Vizinho do cuboide.']
}
for(const key of ['hand','foot']){
 structures[key+2]=['falanges proximais','proximal phalanges','Primeira fileira de ossos dos dedos.']
 structures[key+3]=['falanges médias','middle phalanges','São quatro e não aparecem no primeiro dedo.']
 structures[key+4]=['falanges distais','distal phalanges','Formam as pontas dos dedos.']
}
const requested=new URLSearchParams(location.search).get('regiao')
const area=Object.hasOwn(anatomy,requested)?requested:'cranio'
const original=area==='cranio'
const areaName=original?'Crânio':anatomy[area][0]
const suffix=original?'':'&regiao='+area
const menuHref='niveis.html'+(original?'':'?regiao='+area)
const areaLevels=original?[]:anatomy[area][1].map(([name,tip,groups,timed])=>{
 const sections=groups.map(([label,keys])=>[label,keys.split(' ')])
 const ids=sections.flatMap(g=>g[1])
 return {name,tip,groups:sections,ids,art:ids[0]+'-0.webp',limit:timed?180:0}
})
if(!original){
 document.title=document.title.replace('Crânio',areaName)
 const back=document.querySelector('.back')
 if(back&&back.getAttribute('href')==='niveis.html'){
 back.href=menuHref
 back.textContent='Níveis · '+areaName
 }
}
