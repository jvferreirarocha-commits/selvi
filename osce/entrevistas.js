// Detalhes fictícios da anamnese. A ordem prioriza perguntas específicas.
// Cada fala indica o critério correspondente e, se necessário, uma continuação curta.
const interviews=(()=>{
 const rule=tag=>(pattern,text,follow,more)=>({tag,pattern,text,follow,more})
 const K=rule('kind'), H=rule('history'), S=rule('start'), O=rule('other'), M=rule('meds')
 const prior=/\b(primeira vez|aconteceu antes|outras? vezes?|parecid|ja (?:teve|sentiu|aconteceu|passou|ocorreu)(?: isso| algo assim| algo parecido| essa | esse | antes|$)|episodio anterior|recorrente|costuma ter|teve isso antes)/
 const severity=/\b(intens|escala|nota|nivel (?:de|da) dor|quanto doi|quao forte|de (?:0|1|zero|um) a|dor forte|muita dor|insuportavel|grau (?:da|de) dor)/
 const spread=/\b(irrad|espalh|outro (?:lugar|local)|outra (?:parte|regiao)|vai (?:para|aonde)|corre para|se estende|desce para|sobe para)/
 const relief=/\b(alivi|melhor|ameniz|diminui|faz passar|deixa de doer|o que ajuda|como passa|parar de doer|passa com)/
 const worse=/\b(pior|agrav|intensifica|aumenta a dor|desencade|provoca|gatilho|incomoda mais)/
 const duration=/\b(quanto (?:tempo )?(?:dura|demora)|duracao|demora muito|fica quanto tempo|por quanto tempo|quanto tempo fica|quanto tempo ficou)/
 const previousMed=/\b(tomou|tentou|usou|fez uso|passou algo|tomando algo|automedic|se medicou|tomado algo|fez algo|fez alguma coisa).*(?:remed|medic|dor|passar|melhorar|alivi|isso|alguma coisa|algo|nada)|\b(?:ja )?(?:tomou|tentou) (?:o )?que$/
 const pattern=/\b(continu[ao]|direto|constante|vai e (?:vem|volta)|intervalo|intermitente|sem parar|em ondas|nao passa|o tempo todo|sempre assim|todo dia|todos os dias)/
 const impact=/\b(rotina|atrapalh|atividades|trabalhar|dia a dia|consegue fazer|limit|impact|deixou de fazer|impede)/
 const vomiting=/\b(vomit|botou (?:para )?fora|colocou (?:para )?fora)/
 const fever=/\b(febre|febril|calafrio|temperatura|febr[eao]o)/
 const bleeding=/\b(sangue|sangr|hemorrag|hematur|sanguinolent)/
 const head=/\b(cabeca|cefaleia|enxaqueca)/
 const breathing=/\b(respira|ar (?:curto|falta)|falta (?:de )?ar|folego|dispne|ofegante|cansaco)/
 const faint=/\b(desmai|apagou|sincope|perdeu (?:a )?(?:consciencia|os sentidos)|inconsciente)/
 const cardiac=/\b(palpita|batedeira|taquicardia|coracao (?:dispar|aceler|bate|sai|bat|palpit))/
 const frequency=/quantas vezes|frequencia|quantos episodios|vezes por|de quanto em quanto|todo dia|todos os dias/
 const amount=/quanto|quantas|quantos|muito|quantidade|volume|pouco/
 const when=/quando|quanto tempo|faz tempo|que horas|qual horario|em que momento/
 const side=/\b(lado|direit[ao]|esquerd[ao]|amb[ao]s|bilateral|unilateral|onde (?:e |fica |doi|sente)|em que local|em qual (?:parte|regiao))/
 const injury=/\b(bateu|batida|pancada|lesao|trauma|queda|caiu|machuc|torceu|torcida|acidente|ferimento)/
 const sensory=/\b(formiga|dormen|sensibilidade|parestes|anestes)/
 const urinePain=/\b(disuria|arde|ardor|ardencia|queima ao|dor (?:ao|para) urin|doi (?:ao|para) (?:urin|fazer xixi))/
 const pregnancy=/\b(gravidez|gravida|gestante|teste de farmacia|gestacao|beta hcg)/
 const period=/\b(menstru|dum\b|ciclo|regra|atraso menstrual|ultima (?:vez que )?desceu)/
 const drugs=/\b(droga|cocaina|maconha|estimulante|anfetamina|energetico|substancia ilicita)/
 const family=/\b(familia|hereditar|parente|pai\b|mae\b|irmao|irma\b)/
 const food=/\b(comer|comida|refeicao|aliment|jantou|comeu|almoc|jejum)/
 const casesById={
 p01:[
  rule('effort')(/andar no plano|degrau|quantos lances|qual andar|quantos andares/,'Eu tinha acabado de subir o primeiro lance de escada. Nem estava carregando peso.'),
  rule('relief')(/quanto tempo.*(?:sentado|repouso|descans)|parou de subir/,'Sentei por uns dez minutos e o aperto continuou.'),
  rule('other')(/palido|palidez|cor da pele/,'Minha esposa disse que fiquei bem pálido.'),
  rule('meds')(/tomou.*(?:hoje|antes de vir|para a dor)|ultima dose/,'Hoje não tomei nem a losartana. Não tomei nada para esse aperto.'),
  rule('radiation')(/mao esquerda|dedos|cotovelo/,'O incômodo vai até o cotovelo esquerdo, não chega à mão.'),
  rule('previous')(/semana passada|da outra vez|episodio anterior/,'Da outra vez foi mais leve e passou em uns cinco minutos, assim que parei de andar.'),
  rule('drink')(drugs,'Não uso drogas nem estimulantes.'),
  rule('history')(/mede.*pressao|controle.*pressao|acompanha.*pressao/,'Não tenho medido em casa. Às vezes até esqueço o comprimido.')
 ],
 p02:[
  K(duration,'Dura uns segundos, menos de um minuto se eu sentar.'),
  K(/gira|rodando|vertigem|tudo roda|quarto roda/,'Não sinto o quarto girar. A vista escurece e parece que vou apagar.'),
  O(/agua|liquido|hidrat|sede/,'Tenho bebido pouca água para não ir tanto ao banheiro.',amount,'Uns três ou quatro copos por dia.'),
  O(/xixi|urin|banheiro/,'Depois que aumentaram o remédio passei a fazer mais xixi.'),
  M(/qual (?:e )?(?:o )?(?:nome do (?:remedio|diuretico)|remedio|diuretico)|dose|mudou.*remedio/,'É a hidroclorotiazida. O médico aumentou a dose há dez dias.'),
  O(/sangr|fezes|diarreia|vomit/,'Não tive diarreia nem vômitos e não notei sangue nas fezes.'),
  O(/fraqueza|fala|formiga/,'Não perdi força em nenhum lado e consigo falar normalmente.')
 ],
 p03:[
  O(/quantos quilos|engord|quanto.*peso|peso.*quanto/,'Ganhei três quilos em cinco dias.'),
  M(/acabou|parou|sem (?:o )?(?:remedio|furosemida)|ultima dose/,'A furosemida acabou há cinco dias e ainda não consegui comprar mais.'),
  K(/andar|caminh|esforco|banho|escada/,'Antes eu ia até a padaria. Hoje fico sem ar até para tomar banho.'),
  O(/tosse|catarro/,'Tenho uma tosse seca quando me deito. Não sai catarro.'),
  O(/dor.*peito|aperto.*peito|toracica/,'Não sinto dor no peito. É o ar que parece não vir.'),
  O(/dois lados|duas pernas|tornozelo|sapato|simetr/,'Inchou dos dois lados. Meus sapatos estão apertados.'),
  K(relief,'Consigo respirar um pouco melhor quando me sento na cama.'),
  H(prior,'Já tive esse cansaço antes, mas nunca tão forte.')
 ],
 p04:[
  S(duration,'Segundo a enfermeira, fiquei apagado só alguns segundos.'),
  O(/urina|xixi|esfincter|evacu/,'Não perdi urina nem fezes.'),
  O(cardiac,'Não senti o coração disparar antes de apagar.'),
  H(food,'Estava em jejum para a coleta desde a noite anterior.'),
  K(/em pe|sentado|posicao|deitado/,'Eu estava sentado na cadeira da coleta quando vi a agulha.'),
  K(relief,'Deitaram a cadeira e logo voltei a me sentir bem.'),
  H(family,'Não conheço ninguém na família que tenha morrido de repente.'),
  H(prior,'Já apaguei outra vez quando vi sangue.')
 ],
 p05:[
  K(severity,'Quando vem, é uns seis de dez. Agora estou sem dor.'),
  K(/onde (?:e|fica|doi|sente)|local|meio do peito/,'É no meio do peito, como se estivessem apertando aqui.'),
  K(/respirar fundo|toca|aperta com|posicao/,'Respirar fundo e apertar o peito com a mão não provocam a dor.'),
  S(/mudou|mais frequente|mais forte|progred|evolu/,'Continua igual há seis meses. Vem sempre no mesmo trecho da subida.'),
  O(/nause|enjo|suor|suou|sudore|vomit/,'Não fico enjoado nem suo frio.'),
  M(previousMed,'Só paro para descansar. Nunca precisei tomar algo para o aperto.'),
  K(frequency,'Acontece duas ou três vezes por semana, quando subo a ladeira.')
 ],
 p06:[
  H(/sal|dieta|alimentacao|comida/,'Como bastante comida pronta e costumo colocar mais sal no prato.'),
  H(/atividade fisica|exercicio|caminh/,'Passo o dia sentada e quase nunca faço exercício.'),
  K(/braco|repouso|como med|como afer|tecnica|sentada/,'Usei um aparelho de braço. Fiz as medidas sentada, depois de descansar.'),
  K(frequency,'Medi de manhã e à noite, durante uma semana.'),
  O(/palpita|incha|edema/,'Não percebi palpitação nem inchaço nas pernas.'),
  H(/rim|renal|diabet/,'Nunca me disseram que tenho diabetes ou problema nos rins.'),
  M(/anti inflam|descongestionante|pilula|anticoncep/,'Não tenho usado nenhum desses remédios.')
 ],
 p07:[
  K(/falar|frase|conversa/,'Consigo terminar as frases, mas preciso parar um pouco entre elas.'),
  O(fever,'Não tive febre nem calafrios.'),
  H(/animal|gato|mofo|poeira|alergeno/,'A poeira costuma atacar minha rinite e hoje comecei a chiar enquanto limpava o depósito.'),
  M(/qual.*(?:bombinha|inalador)|salbutamol|usou.*bombinha/,'É uma bombinha de salbutamol. Não usei hoje porque ficou em casa.'),
  K(/puxar|soltar|inspir|expir|botar o ar/,'O mais difícil é soltar o ar. Faz um chiado.'),
  H(prior,'Já tive outras crises, principalmente quando mexo com poeira.'),
  K(relief,'Saí do depósito e sentei, mas ainda estou chiando.')
 ],
 p08:[
  K(/cor|aspecto|amarelo|verde|espesso|volume/,'O catarro é esbranquiçado e sai um pouco de manhã, como de costume.'),
  O(bleeding,'Nunca vi sangue no catarro.'),
  H(/parou de fumar|ainda fuma|quando parou/,'Parei de fumar há dois anos. Antes disso, fumei um maço por dia por quarenta anos.'),
  H(/oxigenio|cilindro|bombinha|inalador/,'Não uso oxigênio nem bombinha em casa.'),
  O(/perda de peso|emagrec|febre/,'Não tive febre nem perdi peso nos últimos meses.'),
  K(impact,'No plano ainda caminho devagar. Na subida preciso parar para recuperar o fôlego.'),
  K(relief,'Se eu parar e descansar um pouco, o fôlego volta.')
 ],
 p09:[
  O(/quanto.*febre|mediu|temperatura|graus/,'Medi em casa e passou de 38 graus.'),
  K(/tosse seca|produtiva|secrecao|cor do catarro/,'Não é seca. Sai um catarro grosso, amarelado.'),
  O(breathing,'Fico um pouco sem fôlego andando. Respirar fundo dói à direita.'),
  M(/antibiotic|tomou|remedio para/,'Tomei paracetamol para a febre. Não comecei antibiótico.'),
  H(/contato|alguem|casa|doente perto/,'Meu filho estava resfriado na semana passada.'),
  K(severity,'A pontada é uns cinco de dez quando respiro fundo.'),
  K(spread,'A dor fica desse lado direito, não vai para o braço nem para as costas.')
 ],
 p10:[
  H(/quando.*(?:cirurg|oper)|qual.*(?:cirurg|oper)|ha quanto.*joelho/,'Operei o joelho há dez dias. Desde então quase não saio da cama.'),
  H(/trombose|embolia|coagulo/,'Nunca tive coágulo antes e não sei de nenhum caso na família.'),
  O(/tosse|catarro|hemopt|sangue/,'Não estou tossindo e não saiu sangue.'),
  O(faint,'Não cheguei a desmaiar.'),
  K(severity,'A fisgada é uns sete de dez, principalmente quando puxo o ar.'),
  O(/qual perna|qual lado|inch|edema/,'É a panturrilha esquerda. Parece mais grossa que a direita.'),
  M(/pilula|anticoncepcional|contraceptivo/,'Tomo pílula anticoncepcional todos os dias.'),
  O(fever,'Não notei febre nem calafrios.')
 ],
 p11:[
  O(/quantos quilos|quanto.*(?:peso|emagrec)|quanto perdeu/,'Perdi quatro quilos em umas seis semanas sem fazer dieta.'),
  H(/quem.*(?:tubercul|doente|morava)|contato|conviv|morava/,'Dividi a casa com um amigo que precisou se tratar de tuberculose.'),
  O(/suor|sudore|suando|molha/,'Às vezes tenho que trocar a camiseta de madrugada de tão molhada.'),
  O(fever,'No fim da tarde me sinto quente. Não medi em casa.'),
  O(/apetite|comer|fome/,'Ando sem vontade de comer.'),
  K(/cor do catarro|muito catarro|volume/,'Sai pouco catarro, meio claro. Ontem tinha um fio de sangue.'),
  H(/tratamento anterior|ja (?:teve|tratou).*tubercul|tratou antes/,'Eu nunca fiz tratamento para tuberculose.')
 ],
 p12:[
  K(severity,'No auge chega a oito de dez. Tenho que interromper o que estou fazendo.'),
  K(relief,'Ajuda ficar deitada no escuro, em silêncio.'),
  K(side,'Hoje é do lado direito, perto da têmpora. Em outras crises já foi do outro lado.'),
  H(/gatilho|dormiu|sono|estresse|desencade/,'Costuma acontecer depois de uma noite mal dormida.'),
  O(/forca|dormencia|fala|formiga/,'Não sinto fraqueza nem formigamento e consigo falar normalmente.'),
  O(/febre|nuca|pescoco/,'Não tive febre nem dificuldade para mexer o pescoço.'),
  S(/subit|repente|de uma vez|gradual|aos poucos/,'Vai ficando forte aos poucos, como nas outras vezes.'),
  S(duration,'Cada crise dura umas oito horas.')
 ],
 p13:[
  O(/fala|falar|entend|palavras|confus/,'Entendo o que você está dizendo e consigo responder.'),
  O(/rosto|boca|sorriso|face/,'Meu filho disse que minha boca ficou torta.'),
  O(head,'Não senti dor de cabeça.'),
  O(/visao|enxerga|vista|duplo/,'Não percebi mudança na visão.'),
  O(/desmai|convuls|apagou/,'Fiquei acordado o tempo todo e não tive tremores.'),
  H(/sangrou|sangramento|cirurg|operado|trauma/,'Não passei por cirurgia, não bati a cabeça nem tive sangramento recente.'),
  H(prior,'É a primeira vez. Antes disso eu andava e usava as duas mãos normalmente.'),
  S(/fazendo|comecou como|instalou|repente/,'Estava à mesa quando de repente deixei o copo cair da mão direita.')
 ],
 p14:[
  K(severity,'Nove de dez. Nunca senti uma dor de cabeça tão forte.'),
  K(/abaixar|queixo|dobrar|flexionar/,'Dói muito tentar encostar o queixo no peito.'),
  O(vomiting,'Vomitei duas vezes hoje.',frequency,'Duas vezes, as duas hoje.'),
  O(/desmai|convuls|confus|sonol/,'Não desmaiei nem tive convulsões. Sei onde estou.'),
  H(/colega|contato|convive|quantas pessoas/,'Divido o quarto com três colegas. Não sei de ninguém com os mesmos sintomas.'),
  H(/antibiotic|remedio para|tomou/,'Tomei um remédio para a febre, mas não usei antibiótico.'),
  S(/repente|gradual|de uma vez|evolu/,'Começou mais leve ontem e foi ficando muito pior ao longo do dia.')
 ],
 p15:[
  O(/perna|andando|andar|forca|braco/,'Consigo levantar os dois braços e andar como sempre.'),
  O(/fala|falar|entend/,'Entendo tudo e consigo falar. Sinto a boca puxar quando falo.'),
  K(/testa|sobrancelha|franzir/,'Não consigo levantar a sobrancelha esquerda como a direita.'),
  K(/beber|liquido|agua|saliva|baba/,'Escapa água pelo canto esquerdo da boca quando tento beber.'),
  O(/lacrime|seco|ardencia|ardendo/,'O olho esquerdo está ressecando porque não fecha direito.'),
  S(/dormir|ontem|ultima vez.*normal/,'Fui dormir bem ontem. Notei no espelho hoje de manhã.'),
  H(injury,'Não levei pancada na cabeça nem no rosto.')
 ],
 p16:[
  K(/gira|rodando|como e|tipo de tontura|escurec/,'Parece que o quarto inteiro roda. A vista não escurece.'),
  K(relief,'Se eu ficar bem quieta, passa em segundos.'),
  O(faint,'Não apaguei em nenhum momento.'),
  O(/fala|visao|forca|fraqueza|formiga|cabeca/,'Não tive dor de cabeça, visão dupla, fala enrolada nem fraqueza.'),
  K(/entre as crises|andar|equilibrio|fora da crise/,'Entre os episódios fico bem e consigo andar normalmente.'),
  H(injury,'Não caí nem bati a cabeça.'),
  K(frequency,'Acontece várias vezes se eu repetir o movimento de virar na cama.')
 ],
 p17:[
  K(/litro|quanto.*(?:agua|bebe)|quantidade de agua/,'Uns quatro litros de água por dia e ainda fico com sede.'),
  O(/volume|muito xixi|muita urina|muito ou pouco/,'Sai bastante urina de cada vez, inclusive à noite.'),
  O(urinePain,'Não arde nem dói para urinar.'),
  O(/vista|visao|enxerga/,'Às vezes a visão fica meio embaçada.'),
  O(/fome|apetite/,'Tenho sentido mais fome entre as refeições.'),
  H(/dieta|aliment|refrigerante/,'Tomo refrigerante quase todo dia, principalmente no almoço.'),
  H(/atividade fisica|exercicio|sedentar/,'Passo o dia sentado e não faço exercício regularmente.')
 ],
 p18:[
  M(/por que.*(?:insulina|aplic)|motivo|acabou|esqueceu/,'A insulina acabou e eu não consegui buscar outra ainda.'),
  O(vomiting,'Vomitei umas quatro vezes desde ontem. Não consigo segurar nem água.',frequency,'Quatro vezes desde ontem.'),
  O(/onde.*(?:barriga|doi|dor)|local.*dor/,'É uma dor espalhada pela barriga toda.'),
  O(/tosse|febre|ardor|ardencia/,'Não tive febre, tosse nem ardência para urinar.'),
  H(/desde quando.*diabet|quantos anos.*diabet|idade.*diabet/,'Descobri o diabetes aos doze anos.'),
  O(/respira|folego/,'Sinto que estou puxando o ar bem fundo mesmo parado.'),
  H(prior,'Já precisei ficar internado uma vez depois de ficar sem insulina.')
 ],
 p19:[
  O(/quanto.*(?:engord|peso)|quilos/,'Ganhei uns cinco quilos em seis meses. Minha alimentação não mudou.'),
  O(/pele|cabelo|unha/,'Minha pele está seca e o cabelo cai mais quando penteio.'),
  O(/sono|dorm|disposicao|cansac/,'Durmo a noite toda e mesmo assim passo o dia com sono.'),
  O(/evacua|banheiro|frequencia.*intestino/,'Às vezes fico quatro dias sem evacuar.'),
  O(/voz|rouq/,'Acho que estou um pouco mais rouca.'),
  H(/cirurg|operou|radioterapia/,'Nunca operei a tireoide nem fiz radioterapia.'),
  K(impact,'Tudo ficou mais lento. Até terminar as tarefas de casa me cansa.')
 ],
 p20:[
  O(/quanto.*(?:peso|perdeu|emagrec)|quilos/,'Perdi seis quilos em dois meses, mesmo comendo mais.'),
  O(/tremem|tremer|tremor|tremendo/,'Minhas mãos tremem até quando seguro uma xícara.'),
  O(/intestino|evacu|diarreia/,'Passei a ir mais vezes ao banheiro, mas não é diarreia líquida.'),
  O(/sono|dormir|ansied|nervos/,'Estou agitada e demoro para pegar no sono.'),
  O(/pescoco|garganta|nodulo/,'Percebi a frente do pescoço mais cheia, mas não dói.'),
  O(cardiac,'Mesmo parada sinto o coração bater rápido.'),
  M(/emagrecer|formula|hormonio|suplemento/,'Não tomo nada para emagrecer, nem hormônio ou suplemento.')
 ],
 p21:[
  H(/por que.*(?:almoc|comeu)|motivo|pulou/,'Fui resolver uma coisa na rua, demorei e acabei não almoçando.'),
  S(/que horas|ultima refeicao|ultima vez.*comeu/,'Só tomei café da manhã, por volta das sete.'),
  M(/quando.*(?:insulina|aplicou)|quanto tempo.*aplicou/,'Apliquei pouco antes do horário do almoço e depois não comi.'),
  O(faint,'Não desmaiei. Estou ouvindo e entendendo tudo.'),
  O(/acucar|doce|suco|comeu depois/,'Ainda não comi nem bebi nada desde que comecei a tremer.'),
  H(prior,'Já fiquei assim uma vez quando atrasei uma refeição.'),
  O(cardiac,'Sinto o coração bater rápido junto com a tremedeira.')
 ],
 p22:[
  K(relief,'Sentar na cama ou levantar ajuda. Se deito de novo, volta.'),
  K(/cafe|gordur|fritura|pimenta|alimento|gatilho/,'É pior depois de um jantar pesado, especialmente com fritura.'),
  K(frequency,'Acontece umas três noites por semana.'),
  O(/vomit|sangue|escura|pretas|melena/,'Não vomitei sangue nem notei fezes escuras.'),
  K(/esforco|exercicio|escad|caminh/,'Não acontece quando caminho ou subo escadas. É depois de comer e deitar.'),
  O(/tosse|rouq|rouc/,'Às vezes acordo rouco depois de uma noite ruim.'),
  M(previousMed,'Não tomei remédio. Tento levantar e beber um pouco de água.')
 ],
 p23:[
  K(severity,'Nove de dez. Está muito difícil achar uma posição boa.'),
  K(relief,'Inclinar o corpo para a frente ajuda um pouquinho. Vomitar não aliviou.'),
  K(food,'Começou depois de um jantar bem gorduroso.'),
  O(/amarel|icter|escura|urina/,'Não reparei em olhos amarelos nem em urina escura.'),
  O(/sangue|cor.*vomit/,'Primeiro saiu comida e depois líquido. Não vi sangue.'),
  H(/vesicula|pedra|ultrassom/,'No ano passado, um ultrassom mostrou pedras na vesícula. Não fiz cirurgia.'),
  H(prior,'Já tive dores mais curtas depois de comer. Assim, sem parar, é a primeira vez.')
 ],
 p24:[
  K(frequency,'Vou ao banheiro umas quatro vezes por dia.'),
  O(/sangue|muco|febre/,'Não vi sangue nem muco e não tive febre.'),
  O(/quilos|quanto.*(?:peso|emagrec|perdeu)/,'Perdi uns cinco quilos nos últimos meses sem tentar.'),
  H(/retirou|parou de comer|dieta|restricao/,'Ainda como pão e macarrão. Não cortei o glúten.'),
  O(/cansac|fraqueza|fadiga/,'Fico cansada com facilidade. Foi por isso que descobri a anemia.'),
  H(/viajou|viagem|agua de poco/,'Não viajei antes disso nem mudei a água que costumo beber.'),
  K(/dor|colica|estufa/,'Mais do que dor, é um estufamento depois das refeições.')
 ],
 p25:[
  H(/viag|viajou|contato|alguem.*(?:doente|diarreia|casa)/,'Não viajei e ninguém em casa teve diarreia.'),
  H(/bebe.*(?:liquido|agua)|ingerindo.*(?:liquido|agua)|hidrata|beber agua/,'Tenho conseguido beber água, sim.'),
  K(/diarreia|consistencia|fezes (?:liquidas|amolecidas)/,'Sim, as fezes estão mais soltas. Vou ao banheiro umas quatro vezes ao dia.'),
  K(/(?:pior|dor|colica).*(?:comer|aliment|refeicao)/,'Não reparei se tem relação com a comida. A cólica vem antes de ir ao banheiro.'),
  O(/\bcor\b|vivo|escuro|misturado|papel/,'É vermelho vivo, misturado às fezes e ao muco. Não fica só no papel.'),
  O(/acorda|noite|madrugada/,'Já precisei levantar de madrugada para evacuar.'),
  K(/onde|lado|local|colica|barriga/,'Tenho uma cólica leve embaixo, mais à esquerda, antes de ir ao banheiro.'),
  O(fever,'Não percebi febre.'),
  K(relief,'A cólica melhora um pouco depois de evacuar, mas a vontade continua.'),
  H(/antibiotico|internacao/,'Não tomei antibiótico nem fiquei internada nos últimos meses.'),
  H(prior,'Nunca tinha ficado tanto tempo com sangue nas fezes.')
 ],
 p26:[
  K(/queima|como e|tipo de dor|pontada/,'Parece uma queimação bem na boca do estômago.'),
  K(/depois de comer|quanto tempo.*(?:comer|refeicao)|volta/,'Melhora quando como, mas volta algumas horas depois, com o estômago vazio.'),
  M(/aas\b|aspirina|ibuprofeno|diclofenaco|anti inflam/,'Não uso aspirina, ibuprofeno nem outro anti-inflamatório.'),
  H(/endoscopia|como descobriu|quando.*ulcera/,'Foi numa endoscopia há alguns anos que disseram que eu tinha uma úlcera.'),
  O(/emagrec|peso|apetite/,'Continuo comendo bem e meu peso está igual.'),
  K(severity,'Uns cinco de dez. Chega a me acordar de madrugada.'),
  K(spread,'Fica na boca do estômago. Não vai para as costas.')
 ],
 p27:[
  S(/primeiro|antes da dor|ordem|depois da dor/,'Primeiro veio a dor perto do umbigo. Depois perdi a fome e fiquei enjoado.'),
  K(severity,'Agora está em oito de dez. Ontem era bem mais fraca.'),
  K(relief,'Ficar bem quieto, com as pernas dobradas, ajuda um pouco.'),
  O(vomiting,'Senti enjoo, mas não cheguei a vomitar.'),
  O(/diarreia|evacua|fezes/,'Evacuei normalmente ontem, sem diarreia.'),
  O(/urina|xixi|ardor/,'Não sinto ardência nem notei sangue no xixi.'),
  H(prior,'Nunca tive uma dor que mudasse de lugar assim.')
 ],
 p28:[
  K(spread,'Às vezes sinto a dor subir para perto do ombro direito.'),
  K(severity,'Está em oito de dez. Não deu trégua desde ontem.'),
  O(vomiting,'Fiquei enjoada, mas não vomitei.'),
  K(/respira|puxa.*ar|inspir/,'Quando puxo o ar fundo, dói mais embaixo da costela direita.'),
  H(prior,'Já senti isso depois de comer fritura, mas passava em uma ou duas horas.'),
  O(/temperatura|mediu|graus/,'Em casa passou dos 38 graus.'),
  K(relief,'Desta vez nem ficar em jejum fez a dor passar.')
 ],
 p29:[
  O(/ultima.*evacu|fezes|coco|intestino|evacuou/,'A última vez que evacuei foi há dois dias. Também parei de soltar gases.'),
  O(/quantas vezes|frequencia.*vomit/,'Vomitei três vezes hoje. Nas últimas duas saiu um líquido verde.'),
  K(pattern,'Vem uma cólica forte, dá uma trégua e logo começa de novo.'),
  K(relief,'Depois de vomitar melhora só por alguns minutos.'),
  O(/agua|beber|liquido|comer/,'Tentei tomar água, mas acabei vomitando.'),
  H(/hernia|caroco|virilha/,'Não percebi caroço na barriga nem na virilha.'),
  H(prior,'Nunca tinha ficado assim, sem conseguir nem soltar gases.')
 ],
 p30:[
  O(/sangue|muco|preta/,'Não vi sangue nem muco nas fezes.'),
  O(/quando.*evacu|ultima.*evacu|quantos dias.*banheiro/,'Faz uns três dias que não evacuo.'),
  O(vomiting,'Não vomitei. Consigo tomar líquidos.'),
  O(urinePain,'Não dói para fazer xixi.'),
  H(/colonoscopia|como descobriu|diverticulo/,'Os divertículos apareceram numa colonoscopia há alguns anos.'),
  K(severity,'Uns seis de dez. Dói mesmo parada.'),
  K(spread,'Fica na parte baixa da barriga do lado esquerdo. Não vai para outro lugar.')
 ],
 p31:[
  K(/tossir|tosse|forca|esforco/,'Quando tusso ou faço força o caroço aumenta. Deitado ele some.'),
  O(/cor|rox|vermelh|pele/,'A pele está da cor de sempre.'),
  K(/preso|travou|duro|nao voltou|nao entra/,'Nunca ficou preso. Até agora sempre sumiu quando me deitei.'),
  O(/intestino|evacua|gases/,'Evacuo e solto gases normalmente.'),
  K(severity,'Mais incômodo do que dor. Uns dois de dez quando levanto caixas.'),
  H(/trabalho|profissao|peso.*levanta/,'Trabalho carregando móveis e caixas de mudança.'),
  O(/testicul|escrot/,'Não notei nada diferente na bolsa nem dor nos testículos.')
 ],
 p32:[
  O(/cor|sangue|cheiro|odor|turva/,'Está meio turva e com cheiro forte, mas não vi sangue.'),
  K(/segurar|urgencia|vontade/,'Dá uma vontade de repente e preciso correr para o banheiro.'),
  K(/barriga|baixo ventre|pelve|pe da barriga/,'Sinto um peso bem embaixo da barriga, acima do osso da frente.'),
  O(/coceira|coce|prurido|ferida/,'Não tive coceira nem feridas.'),
  H(period,'Minha última menstruação foi há duas semanas, na data de sempre.'),
  H(prior,'Já tive ardência parecida uma vez, há mais ou menos um ano.'),
  M(/antibiotico|tomou|medicou/,'Ainda não tomei nada e não usei antibiótico nos últimos meses.')
 ],
 p33:[
  O(/graus|temperatura|mediu/,'Chegou a quase 39 graus em casa, com muita tremedeira.'),
  O(/frequencia|vontade|banheiro|toda hora/,'Tenho vontade de fazer xixi toda hora e sai pouco.'),
  O(/cor.*urina|sangue|cheiro/,'A urina está com cheiro forte. Não vi sangue.'),
  K(spread,'Fica nas costas, do lado direito. Não desce para a virilha.'),
  O(/liquido|beber|agua/,'Estou enjoada, mas consigo tomar água aos poucos.'),
  M(/antibiotico|tomou|medicou/,'Ainda não usei antibiótico para isso.'),
  H(/quando.*infeccao|outra infeccao|outra vez/,'Tive infecção urinária no ano passado, mas sem essa febre e sem dor nas costas.')
 ],
 p34:[
  K(severity,'Nas crises chega a dez de dez.'),
  K(pattern,'A dor aperta muito, alivia um pouco e volta em ondas.'),
  K(/posicao|repouso|parado|alivia|melhora/,'Nenhuma posição alivia. Não consigo ficar parado.'),
  O(vomiting,'Tenho enjoo, mas não vomitei.'),
  O(urinePain,'Não arde quando faço xixi. O que mudou foi a cor.'),
  H(/outra vez|como saiu|cirurgia|operou|quando.*pedra/,'Há uns três anos saiu uma pedra sozinha. Não precisei operar.'),
  H(/agua|hidrat|liquido/,'Costumo beber pouca água durante o trabalho.')
 ],
 p35:[
  O(/quantas vezes|vezes.*noite|nocturia/,'Levanto umas três vezes por noite para fazer xixi.'),
  K(/pinga|goteja|cueca|escapa/,'No fim fica pingando um pouco, mesmo depois de eu achar que terminou.'),
  K(/fazer forca|precisa.*forca|esforco/,'Preciso fazer força e esperar até começar a sair.'),
  H(/retencao|nao conseguiu|nao sai nada|pres[oa] a urina/,'Nunca fiquei totalmente sem conseguir urinar.'),
  O(/emagrec|perdeu peso|dor nos ossos/,'Não emagreci nem tive dores nos ossos.'),
  O(urinePain,'Não tenho ardência. O problema é que o jato é fraco e para.'),
  K(impact,'O que mais me atrapalha é levantar tantas vezes à noite. Fico cansado no dia seguinte.')
 ],
 p36:[
  K(/levantar.*(?:testiculo|bolsa)|eleva.*(?:testiculo|bolsa)|sustentar|segurar a bolsa/,'Tentei apoiar a bolsa com a mão, mas a dor não melhorou.'),
  K(/pontada|facada|aperto|tipo de dor|como (?:e|descreve).*dor/,'É como um aperto muito forte e contínuo no testículo esquerdo.'),
  O(/outro testiculo|direito|dois testiculos|ambos os lados/,'O direito está normal. Só o esquerdo dói.'),
  H(/desceu|nasceu com|infancia|criptorquid/,'Que eu saiba, os dois testículos sempre ficaram na bolsa.'),
  H(/bicicleta|pedal|moto|futebol|corrida|levantou peso/,'Ontem não andei de bicicleta, não joguei bola nem fiz esforço.'),
  O(/depois da dor|antes da dor|primeiro|ordem/,'A dor me acordou. Só depois fiquei enjoado e vomitei uma vez.'),
  O(/urina.*(?:cor|sangue)|sangue.*(?:xixi|urina)|hematuria/,'Não vi sangue. O xixi estava da cor de sempre.'),
  H(/ultima refeicao|comeu|jejum|se alimentou/,'Jantei ontem à noite. Desde que acordei não comi nada.'),
  K(/andar|caminhar|ficar em pe/,'Consigo andar, mas cada passo incomoda muito.'),
  H(/parceir[oa] (?:novo|nova|fixo|fixa)|quant[oa]s parceir/,'Tenho uma parceira fixa. Não tive outra parceira nos últimos meses.')
 ],
 p37:[
  K(severity,'A pontada está em sete de dez e vem piorando.'),
  H(/ultrassom|ultrassonografia|pre natal|consulta.*gestacao/,'Só fiz o teste de farmácia. Ainda não fiz ultrassom nem comecei o pré-natal.'),
  H(/filhos|outras gestacoes|gestacoes anteriores|primeira (?:gravidez|gestacao)|aborto|parto/,'É a primeira vez que tenho um teste positivo. Nunca tive parto nem aborto.'),
  O(/desmai|apagou|tontura/,'Senti que ia apagar quando levantei, mas não desmaiei.'),
  O(/coagulo|pedaco|tecido/,'Vi só um pouco de sangue escuro, sem pedaços ou coágulos.'),
  H(/diu\b|pilula|anticoncepcional|contraceptivo/,'Não uso DIU nem pílula.'),
  K(/ombro|irradia|espalha/,'A dor fica embaixo à direita. Não senti dor no ombro.')
 ],
 p38:[
  H(/primeira gestacao|outra gravidez|filhos|parto|aborto/,'É minha primeira gravidez.'),
  H(/pre natal|pressao antes|pressao.*(?:normal|alta)|hipertens/,'Faço pré-natal. Até a última consulta minha pressão estava normal.'),
  O(/sangramento|perdeu liquido|bolsa|contrac/,'Não perdi líquido nem sangue. Não estou sentindo contrações.'),
  K(severity,'A dor de cabeça é uns oito de dez e não passa.'),
  O(/inch|edema|anel/,'Minhas mãos estão inchadas. Até tirei a aliança.'),
  O(/convuls|desmai|apagou/,'Não desmaiei nem tive convulsão.'),
  O(/costela|barriga|onde.*estomago/,'Dói na parte alta da barriga, bem na boca do estômago.')
 ],
 p39:[
  O(/cheiro|odor|cor do corrimento/,'É amarelado e o cheiro está mais forte que o habitual.'),
  H(/ultima (?:relacao|vez que teve relacao)|quando.*(?:relacao|transou)/,'Tive relação há três dias. Doeu bastante.'),
  H(period,'Menstruei há duas semanas, como de costume.'),
  H(pregnancy,'Não fiz teste de gravidez. Minha menstruação ainda não atrasou.'),
  H(/\bist\b|\bdst\b|infeccao sexual/,'Nunca recebi diagnóstico de infecção sexualmente transmissível.'),
  O(urinePain,'Não sinto ardência quando faço xixi.'),
  K(side,'Dói dos dois lados, bem embaixo da barriga.'),
  O(/sangramento|sangrou/,'Notei umas gotinhas de sangue depois da última relação.')
 ],
 p40:[
  K(severity,'Chega a nove de dez nos primeiros dias da menstruação.'),
  K(impact,'Em alguns meses preciso faltar ao trabalho por causa da cólica.'),
  K(/quando.*(?:ciclo|menstr)|dias antes|quanto dura/,'Começa uns dois dias antes de menstruar e piora nos primeiros dias do fluxo.'),
  O(/fora do (?:ciclo|periodo)|entre as menstruacoes/,'Fora da menstruação melhora bastante, mas a relação ainda pode doer.'),
  H(/tempo.*tentando|ha quanto.*engravid|tentando ha/,'Já faz um ano e meio que tento engravidar.'),
  M(/qual.*(?:remedio|analgesico)|tomou|o que toma/,'Costumo tomar dipirona. Alivia um pouco, mas a dor volta.'),
  O(/febre|corrimento|secrecao/,'Não tenho febre nem corrimento diferente.')
 ],
 p41:[
  H(/ultima menstrua|dum\b|ultima vez.*desceu/,'Minha última menstruação foi há uns dois meses.'),
  H(/desde quando|sempre.*irregular|primeira menstrua/,'Desde os 17 anos passo dois ou três meses sem menstruar.'),
  O(/leite|mama|mamilo|secrecao/,'Nunca saiu leite ou secreção dos seios.'),
  O(/peso|engord/,'Ganhei peso aos poucos nos últimos anos.'),
  H(pregnancy,'Fiz um teste de farmácia na semana passada e deu negativo.'),
  O(/onde.*pelos|rosto|barba|buco/,'Principalmente no queixo e acima do lábio. Foram aparecendo devagar.'),
  M(/anabolizante|testosterona|corticoide/,'Não uso anabolizantes, testosterona nem corticoides.')
 ],
 p42:[
  K(side,'É na base do dedão do pé direito, onde ele dobra.'),
  K(severity,'Nove de dez. Até o peso do lençol machuca.'),
  K(/andar|calcado|sapato|pisar/,'Mal consigo apoiar o pé e não consegui calçar o sapato.'),
  H(/outra vez|crise anterior|quando.*parecido|antes disso/,'Aconteceu no mesmo dedão há uns seis meses. Melhorou em poucos dias.'),
  H(/churrasco|carne|comer|comida|refeicao|aliment|jantou|comeu|almoc|jejum/,'Ontem fui a um churrasco e tomei cerveja.'),
  O(/outra articulacao|outra junta|outro dedo/,'Desta vez só o dedão está doendo.'),
  O(/ferida|corte|pus|picada/,'Não vi corte, ferida nem saída de pus.')
 ],
 p43:[
  K(/quais dedos|onde.*(?:mao|dedo)|ponta dos dedos/,'Mais nos nós dos dedos e nos punhos. As pontas dos dedos quase não incomodam.'),
  K(/melhora|moviment|mexer|atividade/,'Depois que começo a mexer as mãos, vão soltando aos poucos.'),
  K(/potes|abotoar|camisa|vestir|rotina|atrapalh|trabalho|atividades|dia a dia/,'De manhã tenho dificuldade para abotoar a blusa e abrir potes.'),
  K(duration,'Leva umas duas horas até eu conseguir fechar as mãos direito.'),
  O(/febre|mancha|pele/,'Não tive febre nem manchas na pele.'),
  M(/qual.*(?:analgesico|remedio)|tomou/,'Tomo paracetamol quando dói muito. Só melhora um pouco.'),
  K(pattern,'Tenho sentido isso toda manhã, dos dois lados.')
 ],
 p44:[
  K(side,'O joelho direito incomoda mais, na parte da frente e por dentro.'),
  K(/estala|barulho|range|crepita/,'Sinto o joelho ranger quando subo ou desço escadas.'),
  K(/travou|trava|falha|falseia/,'De manhã fica duro por uns dez minutos, mas nunca ficou preso de vez.'),
  O(/incha|vermelh|quente|febre/,'Não notei calor, vermelhidão ou inchaço importante. Também não tive febre.'),
  K(severity,'Sentada é quase nada. Na escada vai a uns seis de dez.'),
  K(impact,'Evito escadas e preciso me apoiar para levantar da cadeira.'),
  M(previousMed,'Não tomei nada para o joelho. Geralmente sento e espero melhorar.')
 ],
 p45:[
  K(side,'É mais na mão direita, que é a que uso para trabalhar.'),
  K(/horario|noite|acorda|dormir/,'Acordo de madrugada com a mão formigando e tenho que sacudir para passar.'),
  O(/pescoco|cervical|ombro/,'Não sinto dor no pescoço nem no ombro.'),
  H(/maquina|costura|quantas horas|repetitiv/,'Costuro umas oito horas por dia. Seguro o tecido e faço os mesmos movimentos o tempo todo.'),
  K(worse,'Piora depois de passar muito tempo costurando ou segurando o celular.'),
  H(injury,'Não caí nem machuquei o punho.'),
  O(/pequeno|minimo|mindinho/,'O dedo mínimo fica normal.')
 ],
 p46:[
  K(/lado|nadega|gluteo|bumbum/,'Dói bem embaixo nas costas e às vezes nas nádegas, ora de um lado, ora do outro.'),
  K(/rigidez|manha|quanto.*travado/,'De manhã levo quase uma hora para destravar.'),
  O(/perna|formiga|fraqueza|dormencia/,'A dor não desce pela perna. Não perdi força nem sinto formigamento.'),
  O(/urina|fezes|esfincter/,'Consigo controlar a urina e as fezes normalmente.'),
  H(/pele|psoriase|diarreia/,'Não tive placas na pele nem diarreia prolongada.'),
  H(injury,'Não sofri queda nem machuquei as costas antes disso.'),
  S(/repente|gradual|aos poucos/,'Começou devagar, sem uma lesão específica.')
 ],
 p47:[
  M(/quanto tempo.*(?:ibuprofeno|anti inflam)|frequencia|vezes por semana/,'Tomo ibuprofeno quase todo dia há alguns meses para as costas.'),
  O(/pretas|escura|melena|vomitou sangue/,'Não notei fezes pretas nem vomitei sangue.'),
  O(/gelo|mastigar|pica\b/,'Todo dia tenho vontade de mastigar gelo, mesmo quando não está calor.'),
  O(/palpita|coracao|falta de ar/,'Quando caminho rápido, fico sem fôlego e sinto o coração acelerar.'),
  O(/unha|cabelo/,'As unhas estão quebrando com facilidade.'),
  H(/doa sangue|doou|doacao/,'Não doei sangue recentemente.'),
  S(/evolu|gradual|repente|piorando/,'Foi piorando aos poucos. Antes eu caminhava bem mais sem cansar.')
 ],
 p48:[
  K(/lado|ambos|dois pes|simetr/,'Sinto nos dois pés, principalmente nas pontas dos dedos.'),
  O(/andar|escuro|equilibrio|tropec/,'Tropeço mais e no escuro preciso me apoiar na parede.'),
  O(/boca|lingua|queima/,'Minha língua arde, especialmente quando como alguma coisa ácida.'),
  M(/quando.*(?:parou|vitamin)|quanto tempo.*vitamin|reposicao/,'Parei de tomar as vitaminas há mais de um ano.'),
  H(/carne|vegetarian|alimentacao|dieta/,'Como carne e ovos, mas em pequenas porções desde a cirurgia.'),
  H(/diabetes|acucar/,'Nunca me disseram que tenho diabetes.'),
  S(/subito|repente|gradual|evolu/,'Começou devagar nos dedos e foi se espalhando pelos dois pés.')
 ],
 p49:[
  O(/dormen|formiga|parestesi|sensibilidade|anestesi|sente a perna|sentindo a perna/,'Sinto a perna normalmente, sem dormência nem formigamento. O que sinto é peso e dor na panturrilha.'),
  H(/fez algo diferente|atividade diferente|fez esforco/,'Não fiz esforço nem machuquei a perna. Voltei de uma viagem de avião de 14 horas.'),
  S(/quando.*(?:voltou|voo|viagem)|depois.*(?:voo|viagem)|antes.*(?:voo|viagem)/,'Voltei há três dias. A perna começou a incomodar no dia seguinte.'),
  H(/trombose|coagulo|embolia/,'Nunca tive trombose nem conheço casos na minha família.'),
  H(injury,'Não bati a perna nem fiz esforço diferente.'),
  O(/outra perna|esquerda|duas pernas|bilateral/,'A esquerda está normal. Só a direita inchou.'),
  O(/febre|tosse|sangue/,'Não tive febre nem tosse com sangue.'),
  H(/cancer|tumor|cirurgia|internado/,'Não tive câncer nem passei por cirurgia ou internação recente.'),
  K(severity,'Uns cinco de dez. É mais um peso dolorido na panturrilha.')
 ],
 p50:[
  S(/primeiro|antes|ordem|apareceram|comecou como/,'Primeiro começou a queimar. Só no dia seguinte vi as bolhinhas.'),
  K(/\b(qual lado|esquerdo|direito|onde|que lado)/,'É do lado esquerdo das costas, numa faixa que vem até aqui perto das costelas.'),
  K(severity,'Uns sete de dez, principalmente quando a roupa encosta.'),
  O(/liquido|pus|conteudo|aspecto/,'São bolhinhas juntas com um líquido claro. Não notei pus.'),
  O(/coceira|coca|prurido/,'Coça um pouco, mas o que incomoda mesmo é a queimação.'),
  H(/quimio|imunidade|corticoide|imunossupress/,'Não faço quimioterapia nem uso remédio para baixar a imunidade.'),
  O(/ouvido|rosto|face|nariz/,'Não apareceu nada no rosto nem perto dos ouvidos.')
 ],
 p51:[
  S(/cresceu|espalh|aument|maior|progred|evolu/,'Ontem era uma área pequena. Hoje a vermelhidão já pega boa parte da canela.'),
  O(/pus|liquido|secrecao|dren/,'Não saiu pus nem outro líquido.'),
  H(/picada|mordida|inseto/,'Não vi picada nem levei mordida.'),
  O(/calafrio|graus|temperatura/,'Senti um pouco de febre, sem tremedeira forte.'),
  K(severity,'Uns quatro de dez. Incomoda principalmente quando encosto.'),
  H(prior,'É a primeira vez que a canela fica assim. A frieira eu já tinha.'),
  H(/diabetes|imunidade|corticoide/,'Não tenho diabetes que eu saiba e não uso corticoide.')
 ]
 }
 return casesById
})()
// O aluno deve investigar antecedentes, hábitos e medicamentos separadamente.
const medicationHistory={
 p02:'Uso hidroclorotiazida para a pressão. Aumentaram a dose há dez dias.',
 p03:'Costumo tomar furosemida, mas acabou há cinco dias.',
 p05:'Uso anlodipino para a pressão.',
 p07:'Tenho uma bombinha de salbutamol. Hoje ficou em casa.',
 p09:'Não tomo nada de rotina. Tomei paracetamol para a febre.',
 p10:'Tomo pílula anticoncepcional todos os dias.',
 p12:'Uso paracetamol quando vem a dor de cabeça.',
 p13:'Tomo losartana. Não uso remédio para afinar o sangue.',
 p14:'Não tomo nada regularmente. Tomei um remédio para a febre.',
 p18:'Uso insulina. A última aplicação foi ontem de manhã.',
 p20:'Não tomo remédios nem suplementos.',
 p21:'Uso insulina. Hoje apliquei a dose de sempre antes do horário do almoço.',
 p26:'Não tomo remédios, nem anti-inflamatórios.',
 p29:'Tomo losartana.',
 p36:'Não uso remédios no dia a dia e não tomei nada para a dor.',
 p38:'Tomo ferro durante a gravidez.',
 p40:'Costumo tomar dipirona. Alivia um pouco, mas a dor volta. Não uso hormônios.',
 p41:'Não uso anticoncepcional nem outros remédios.',
 p42:'Uso hidroclorotiazida.',
 p43:'Só tomo paracetamol quando a dor aperta.',
 p44:'Uso losartana para a pressão.',
 p47:'Uso ibuprofeno com frequência para as costas.',
 p48:'Eu tomava vitaminas, mas parei há mais de um ano.',
 p50:'Tomo anlodipino.'
}

// Contexto alimentar dos casos fictícios. Sem inferir uma causa para os sintomas.
const dietNotes={
 p02:'Tenho comido como de costume e bebido pouca água ultimamente.',
 p03:'Continuo com as refeições de sempre. Não mudei o que costumo comer.',
 p05:'Faço as refeições nos horários de sempre. Não comi nada fora do habitual.',
 p07:'Nada de diferente na comida. Tenho comido como sempre.',
 p08:'Minha alimentação continua a mesma de antes.',
 p09:'Tenho comido um pouco menos desde que comecei a passar mal.',
 p10:'Não percebi mudança na minha alimentação desde a operação.',
 p11:'Tenho comido menos do que costumava comer.',
 p12:'Não notei mudança na alimentação antes dessas crises.',
 p13:'Até hoje estava comendo como de costume.',
 p14:'Antes de ficar assim, eu estava comendo normalmente.',
 p15:'Antes de isso acontecer, minhas refeições estavam normais.',
 p16:'Tenho me alimentado normalmente, sem mudanças recentes.',
 p31:'Minha rotina de alimentação continua a mesma.',
 p32:'Não mudei minha dieta nem me lembro de alguma comida diferente.',
 p33:'Antes de ficar assim, eu vinha comendo normalmente.',
 p34:'Não lembro de ter comido nada diferente antes da dor.',
 p35:'Continuo comendo nos mesmos horários de sempre.',
 p37:'Tenho conseguido comer normalmente nos últimos dias.',
 p38:'Não mudei minha alimentação nos últimos dias.',
 p39:'Tenho comido o de sempre. Não lembro de nada diferente.',
 p40:'Não mudei o que como nesses últimos dias.',
 p41:'Não comecei nenhuma dieta nova recentemente.',
 p43:'Continuo me alimentando do mesmo jeito.',
 p44:'Minhas refeições não mudaram ultimamente.',
 p45:'Não percebi nenhuma mudança na minha alimentação.',
 p46:'Tenho mantido a mesma rotina de refeições.',
 p47:'Continuo comendo como antes, mas sinto muita vontade de mastigar gelo.',
 p49:'Comi no avião e depois voltei à minha rotina de sempre.',
 p50:'Não comi nada fora do comum esses dias.',
 p51:'Tenho me alimentado como de costume.',
 p04:'Estava em jejum para a coleta desde a noite anterior.',
 p06:'Como bastante comida pronta e costumo colocar mais sal no prato.',
 p17:'Tomo refrigerante quase todo dia, principalmente no almoço.',
 p18:'Tenho tentado comer e beber, mas vomito até a água.',
 p19:'Minha alimentação não mudou.',
 p20:'Estou com muita fome, mesmo perdendo peso.',
 p21:'Hoje só tomei café da manhã. Apliquei a insulina e acabei pulando o almoço.',
 p22:'Costumo jantar tarde. A queimação piora depois de um jantar pesado.',
 p23:'Antes de a dor começar, comi um jantar bem gorduroso.',
 p24:'Ainda como pão e macarrão. Não cortei o glúten.',
 p25:'Tenho comido como de costume. Não me lembro de ter comido nada diferente nos últimos dias.',
 p26:'Continuo comendo bem e meu peso está igual.',
 p27:'Desde que a dor começou, perdi a fome.',
 p28:'Comi fritura antes de começar a dor.',
 p29:'Tentei tomar água, mas acabei vomitando.',
 p30:'Consigo tomar água e comi um pouco de sopa.',
 p36:'Jantei ontem à noite. Desde que acordei não comi nada.',
 p42:'Ontem fui a um churrasco e tomei cerveja.',
 p48:'Como carne e ovos, mas em pequenas porções desde a cirurgia.'
}
