'use strict'
// As elipses delimitam regiões para comparação. Centro e raios em % da mídia original.
// Nos clipes simulados, as coordenadas se referem ao quadro de 3 segundos.
const imageLessons={
 'p01.ecg':['A parede inferior','Amplie DII e DIII à esquerda e aVF logo ao lado. Após o pico do QRS, compare o segmento ST com a linha de base anterior ao complexo.','O ST elevado nessas derivações vizinhas e as alterações em sentido oposto em DI e aVL formam um padrão inferior. Relacione-o com a dor persistente.',[15,39,11,10],[15,63,11,10],[38,63,11,10]],
 'p02.second':['O ritmo entre os episódios','Siga a tira longa de DII na base. Procure uma pequena onda P antes de cada QRS e compare a distância entre os picos.','A sequência regular mostra ritmo sinusal neste trecho. Para explicar a tontura ao levantar, compare a pressão deitada e em pé.',[32,82,24,11]],
 'p03.first':['Linhas B de Kerley','Amplie a margem lateral da base pulmonar à esquerda da tela. Procure pequenos traços quase horizontais que chegam à pleura, diferentes dos vasos que se ramificam.','Quando o líquido se acumula nos septos entre os lóbulos, eles ficam visíveis como linhas. Junto com os estertores e o edema, o achado apoia congestão.',[13,71,9,10]],
 'p04.first':['Uma onda P para cada QRS','Na tira inferior, veja se a pequena onda antes de cada pico é seguida por um complexo estreito, sem batimentos omitidos.','O traçado representa ritmo sinusal. O QT corrigido vem do laudo. Um ECG de repouso isolado não registra necessariamente o que houve durante a síncope.',[51,82,20,12]],
 'p05.first':['ECG entre crises','Compare o trecho logo após o QRS em derivações vizinhas, como V4 a V6 na coluna da direita. Use a linha anterior ao complexo como referência.','Não se vê desnível agudo evidente no traçado de repouso. Abra também o eco de estresse para ver o que muda quando o coração precisa de mais oxigênio.',[86,38,12,35]],
 'p05.second':['A parede sob esforço','Localize a parede anterior à direita da tela. Inicie o clipe e compare quanto ela se desloca para o centro em repouso, no esforço e na recuperação.','Durante o esforço, essa parede se move menos que a oposta e depois recupera a contração. Essa diferença dinâmica sugere isquemia induzida pelo esforço.',[62,43,6,19]],
 'p08.second':['Pulmões hiperinsuflados','Desça pelos dois campos escuros até as cúpulas do diafragma. Observe como elas parecem baixas e pouco arqueadas.','O ar retido ao fim da expiração mantém os pulmões expandidos. A radiografia sugere hiperinsuflação e a espirometria avalia a obstrução persistente.',[24,88,20,9],[77,88,19,9]],
 'p09.first':['Uma base mais branca','Nesta vista de perfil, siga a coluna para baixo. Atrás do coração, a base se torna mais branca quando normalmente ficaria mais escura.','O preenchimento dos alvéolos reduz a transparência local. Febre e tosse favorecem pneumonia. O lado direito vem do conjunto do exame descrito no caso.',[33,67,22,25]],
 'p10.first':['Falha de enchimento','Siga o contraste branco nas artérias pulmonares. No segmento destacado, parte do interior do vaso permanece mais escura que o contraste ao redor.','O material que impede a passagem do contraste corresponde ao êmbolo neste contexto. Procure a falha dentro da artéria, longe do ar preto dos brônquios.',[43,49,15,11]],
 'p10.second':['Comparação dos ventrículos','Na vista de quatro câmaras, o ventrículo direito está à esquerda da tela. Compare a largura das duas cavidades acima das valvas durante o ciclo.','O ventrículo direito não aparece dilatado em relação ao esquerdo. O eco ajuda a avaliar repercussão cardíaca. Ainda pode haver embolia, como mostra a angio-TC.',[39,47,8,18]],
 'p11.first':['Cavidades nos ápices','Examine o alto dos pulmões, em especial à esquerda da tela. Procure áreas arredondadas escuras com uma parede visível dentro de opacidades claras.','O ar ocupa cavidades em tecido pulmonar lesado. Esse padrão com tosse prolongada levanta suspeita de tuberculose e exige investigação microbiológica.',[33,21,14,16]],
 'p12.first':['Contorno da papila','Siga os vasos até o disco claro à esquerda. Observe sua borda e como os vasos cruzam a margem. A área escura mais central é a mácula.','Os limites preservados exemplificam uma papila sem edema evidente. Esse dado compõe o exame neurológico. A história das crises é que orienta a hipótese de migrânea.',[17,47,10,13]],
 'p13.first':['Compare as duas ínsulas','Compare os pontos indicados pelas setas. À direita da tela, a faixa de substância cinzenta junto à fissura lateral se distingue menos do tecido vizinho.','O edema isquêmico precoce pode apagar essa diferença. A alteração pode ser sutil mesmo com déficit intenso. A TC sem contraste também busca hemorragia.',[73,36,9,12],[27,36,9,12]],
 'p15.second':['A membrana timpânica','Procure o disco cinza translúcido no fundo do canal. Percorra sua borda e inspecione também a pele ao redor em busca de vesículas.','O exemplo mostra uma membrana preservada. Lesões vesiculares com otalgia mudariam a investigação da paralisia facial. A otoscopia sozinha não define a causa.',[36,57,25,27]],
 'p23.second':['O cálculo e sua sombra','Localize a vesícula escura. Na parte inferior há arcos muito brilhantes. Siga cada arco para baixo até a faixa preta que se forma atrás dele.','Os cálculos refletem e atenuam o som, criando sombra posterior. Eles apontam para uma possível causa biliar da pancreatite, avaliada com dor e lipase.',[42,72,12,15]],
 'p24.second':['Vilosidades encurtadas','Percorra o contorno superior da mucosa. Observe as projeções largas e baixas onde se esperariam vilosidades longas e finas.','A atrofia reduz a superfície de absorção. Correlacione com a sorologia. A contagem de linfócitos exige avaliação histológica em aumento adequado.',[48,26,30,21]],
 'p25.second':['Inflamação da mucosa','Compare a superfície avermelhada, irregular e com pequenas áreas de sangramento com as regiões em que ainda se percebe algum desenho vascular.','A mucosa inflamada explica o sangue nas fezes. A extensão contínua desde o reto vem do exame completo. A distorção das criptas e a criptite são da biópsia.',[56,49,29,29]],
 'p26.first':['A cratera da úlcera','Amplie a depressão arredondada à direita do centro, com borda avermelhada e fundo mais claro. Os pontos brancos muito brilhantes são reflexos da luz.','A perda localizada de mucosa forma uma cratera. A localização no bulbo e o tamanho descrito são dados do laudo da estação.',[71,30,13,23]],
 'p27.second':['Gordura inflamada junto ao ceco','À esquerda da tela, abaixo da alça cheia de ar, compare as estrias claras na gordura ao redor do ceco com a gordura mais uniforme do lado oposto.','A inflamação alcança a gordura vizinha. Junto ao apêndice de calibre aumentado descrito na série e à dor localizada, esse sinal favorece apendicite.',[27,44,13,14]],
 'p28.first':['Um cálculo no colo','Procure o arco branco com sombra escura na extremidade direita da vesícula. Compare a parede superior entre as marcas de medida com a linha fina esperada.','A obstrução do colo e o espessamento da parede com líquido ao redor apoiam colecistite. Um cálculo isolado também pode existir sem inflamação.',[71,53,8,14],[42,33,9,8]],
 'p29.first':['Alças de calibres diferentes','No painel da direita, observe as alças distendidas por líquido. Compare o calibre delas com segmentos mais finos nos cortes à esquerda.','Na obstrução, conteúdo se acumula antes do bloqueio. O ponto exato de transição no íleo é descrito após percorrer a série completa do caso.',[69,68,13,22]],
 'p30.first':['Inflamação fora do cólon','No corte à esquerda, olhe junto à parede do cólon à direita do quadro. Há pequenas bolsas e a gordura ao redor tem aspecto borrado, com estrias.','As estrias sugerem que a inflamação se estende além do divertículo. A avaliação de abscesso e ar livre depende da série completa.',[37,37,9,17]],
 'p34.first':['O foco branco junto ao rim','Siga a seta original até o pequeno ponto de alta densidade junto à saída do rim, à esquerda da tela. Compare seu brilho com o dos tecidos ao redor.','O cálculo é denso mesmo sem contraste. Na estação, a dilatação acima dele indica dificuldade de escoamento da urina e ajuda a explicar a cólica.',[41,46,6,9]],
 'p35.second':['Próstata e bexiga após urinar','A área preta superior é a urina que permaneceu na bexiga. Logo abaixo, identifique a próstata arredondada atravessada pela linha de medida.','A próstata aumentada pode dificultar o esvaziamento. A régua mostra uma dimensão. O volume prostático e o resíduo exigem outras medidas e constam no laudo.',[50,71,18,20]],
 'p36.second':['Dois lados, um ajuste de Doppler','Compare os sinais coloridos nos dois testículos durante o clipe. No lado marcado E, à direita da tela, falta sinal interno em comparação com o outro lado.','A assimetria de fluxo com dor súbita reforça a suspeita de torção testicular. A avaliação cirúrgica é urgente e não deve esperar pelo exame.',[71,46,22,25]],
 'p37.second':['Uma vesícula fora do útero','Na região anexial à esquerda da tela, localize um pequeno anel claro dentro da estrutura circular preta. Compare sua posição com a linha endometrial mais à direita.','A vesícula vitelínica no saco extrauterino identifica gravidez ectópica. A faixa escura curva abaixo representa líquido livre neste esquema.',[38,46,11,15]],
 'p40.first':['Ecos em vidro fosco','Observe o interior do cisto. Mesmo nas áreas escuras há ecos finos e distribuídos de modo relativamente uniforme. Compare com o preto do líquido simples.','O conteúdo hemático antigo pode produzir esse aspecto no endometrioma. O nódulo retrocervical do laudo exige avaliação em outros planos.',[48,52,22,28]],
 'p40.mri':['Conteúdo do cisto ovariano','Localize a formação arredondada avermelhada ao lado da bexiga azul. A figura combina sequências de RM com cores artificiais.','A cor é uma convenção desta composição. A caracterização do sangue depende dos sinais em diferentes sequências. Compare com o conteúdo do cisto no ultrassom.',[63,25,7,12]],
 'p42.first':['Cristal em forma de agulha','Amplie a estrutura fina, brilhante e alongada à esquerda do centro. Compare as pontas estreitas com as células arredondadas ao redor.','A forma em agulha sugere urato monossódico. A birrefringência negativa é avaliada com luz polarizada compensada e orientação conhecida, conforme o laudo.',[45,47,7,25]],
 'p44.second':['Espaço articular medial','Em cada joelho compare o espaço entre fêmur e tíbia no lado voltado para o outro joelho e no lado externo. Procure também saliências ósseas nas margens.','O espaço mais estreito no compartimento medial sugere perda de cartilagem. Com osteófitos e dor ao uso, favorece osteoartrite.',[30,49,9,8],[69,49,9,8]],
 'p46.first':['As articulações sacroilíacas','Encontre o sacro no centro e siga as duas interfaces oblíquas com os ossos da pelve. Procure irregularidade e aumento da densidade junto às margens.','Essas alterações estruturais bilaterais, com a história de dor inflamatória, apoiam sacroiliíte. A radiografia não estabelece sozinha a atividade atual.',[30,44,9,21],[70,44,9,21]],
 'p49.first':['A veia cede à pressão?','Acompanhe o vaso mais superficial, acima e à esquerda da artéria. Inicie o clipe e observe se a parede anterior encosta na posterior durante a compressão.','A veia permanece aberta sob pressão. Essa perda de compressibilidade sugere trombose. A cor do interior do vaso, isoladamente, é menos útil.',[45,36,13,16]],
 'p51.second':['Edema entre lóbulos de gordura','Examine a faixa superficial acima da linha horizontal brilhante. As pequenas faixas escuras entre blocos mais claros lembram um calçamento.','Líquido entre os lóbulos explica esse aspecto. Nesta simulação há edema difuso sem uma cavidade delimitada que sugira abscesso drenável.',[50,39,29,18]],
 'p52.second':['Uma estrutura em fundo cego','Siga o tubo da esquerda até a ponta fechada. Observe os limites externos na régua e reproduza a compressão para conferir se as paredes se aproximam.','O apêndice permanece distendido, com 9 mm no caso e gordura brilhante ao redor. O conjunto com dor localizada favorece apendicite.',[59,37,17,14]],
 'p63.first':['Oscilações no traço','Acompanhe as voltas externas das duas espirais. Procure pequenos desvios repetidos em torno da curva, presentes durante o movimento de ambas as mãos.','O padrão bilateral de ação apoia tremor essencial no contexto clínico. A espiral isolada não permite medir a frequência nem excluir outras causas.',[25,54,21,33],[75,54,21,33]],
 'p87.first':['Dois canais na aorta','Ache a vértebra branca na parte inferior do corte. À direita dela na tela, procure uma linha escura que atravessa o círculo da aorta contrastada.','A lâmina separa dois canais dentro da aorta. O início distal à subclávia esquerda e a ausência de acometimento da aorta ascendente vêm da série e definem o tipo B neste caso.',[64,71,10,14]],
 'p88.first':['O ST em vários territórios','Amplie as derivações dos membros à esquerda e as precordiais à direita. Compare o ST após o QRS com a linha de base e procure o sentido oposto em aVR.','O padrão descrito é difuso. A distribuição em várias regiões e a dor que muda com a posição sustentam pericardite. A forma de um único complexo é insuficiente.',[14,40,10,14],[85,39,12,28]],
 'p91.first':['Intervalos curtos e regulares','Na faixa inferior, percorra os picos de QRS. Veja como estão próximos, estreitos e quase igualmente espaçados. Tente separar uma onda P antes de cada um.','Durante a crise, a frequência de cerca de 181 bpm e o padrão regular de QRS estreito favorecem taquicardia supraventricular. O registro é anterior à reversão.',[45,87,30,11]],
 'p92.second':['Cilindros granulosos','Procure duas estruturas alongadas com bordas relativamente paralelas e grãos castanhos no interior. Compare com as partículas soltas ao redor.','O formato reproduz o interior dos túbulos. Em associação à queda de perfusão e à evolução da creatinina, numerosos cilindros assim apoiam lesão tubular.',[36,50,18,39],[64,54,14,31]],
 'p93.first':['Como reconhecer o faveolamento','Comece na borda do pulmão, junto às costelas. Procure pequenos espaços escuros agrupados, com paredes claras, como favos. Compare com as linhas finas em rede ao redor.','Os favos e a rede junto à pleura sugerem fibrose. Na série do caso, a tração dilata os brônquios e as alterações predominam nas bases. O conjunto sustenta o padrão de PIU, cuja causa ainda precisa ser investigada.',[86,72,8,12],[23,88,9,7]],
 'p95.first':['Por que o fundo de olho pode enganar?','Compare os discos claros de onde partem os vasos. Procure perda dos limites ou vasos encobertos por edema. A assimetria do brilho isolada não define o lado doente.','A inflamação pode estar atrás do globo, com pouca alteração visível na papila. Abra a ressonância e relacione a perda de visão à dor ao mover o olho.',[34,46,6,16],[63,46,6,16]],
 'p95.second':['Atrás do globo ocular','Na fileira de baixo, compare os nervos dentro das duas órbitas, em especial no quadro central. Observe o pequeno ponto mais brilhante à esquerda do observador.','O hipersinal do nervo direito e o realce descrito na série complementar apoiam neurite. As linhas vermelhas da fileira superior indicam planos de corte.',[46,73,3.5,5],[54,73,3.5,5]]
}

function guidedText([title,look,meaning],reference){
 return `<div class="label">Leitura guiada</div><h3>${esc(title)}</h3>
 <p><b>Onde olhar</b>${esc(look)}</p>
 <p><b>Como interpretar</b>${esc(meaning)}</p>
 ${reference?'<p class="note">A imagem é de referência. Para medidas, lado e extensão, use o laudo da estação.</p>':''}`
}
function guidedOverlay(root,media,lesson){
 const layer=root.querySelector('.guideLayer'),overlay=layer.querySelector('svg'),toggle=root.querySelector('.showAreas')
 const areas=lesson.slice(3)
 const update=()=>{
  const w=media.naturalWidth||media.width,h=media.naturalHeight||media.height
  if(!w||!h)return
  overlay.setAttribute('viewBox',`0 0 ${w} ${h}`)
  overlay.innerHTML=areas.map(([x,y,rx,ry])=>{
   const shape=`cx="${w*x/100}" cy="${h*y/100}" rx="${w*rx/100}" ry="${h*ry/100}" vector-effect="non-scaling-stroke"`
   return `<ellipse ${shape} stroke="#201319" stroke-width="4" opacity=".72"/><ellipse ${shape} stroke="#ffdb65" stroke-width="2.3"/>`
  }).join('')
 }
 const show=enabled=>{
  overlay.style.visibility=enabled?'visible':'hidden'
  toggle.setAttribute('aria-pressed',String(enabled))
  toggle.textContent=enabled?'Ocultar marcações':'Mostrar marcações'
 }
 function center(){
  const scroll=layer.parentElement
  if(!scroll.classList.contains('magnified'))return
  const [x,y]=areas[0],w=media.naturalWidth||media.width,h=media.naturalHeight||media.height
  const scale=Math.min(layer.clientWidth/w,layer.clientHeight/h)
  if(!Number.isFinite(scale))return
  scroll.scrollLeft=(layer.clientWidth-scroll.clientWidth)/2+(x/100-.5)*w*scale
  scroll.scrollTop=(layer.clientHeight-scroll.clientHeight)/2+(y/100-.5)*h*scale
 }
 toggle.onclick=()=>{
  const enabled=toggle.getAttribute('aria-pressed')!=='true'
  if(enabled){guide.locate?.();center()}
  show(enabled)
 }
 const guide={update,show,center}
 show(true)
 if(media.tagName==='IMG')media.onload=()=>{update();center()}
 if(media.naturalWidth||media.tagName==='CANVAS')update()
 return guide
}
