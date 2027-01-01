'use strict'
// Sintomas, interpretação dos exames e comparação com o diferencial do roteiro.
const explanations={
 "p01": [
  "O músculo cardíaco recebe menos oxigênio do que precisa. A isquemia persistente explica o aperto que se estende ao braço esquerdo e ativa respostas nervosas que provocam suor frio e náusea.",
  "O supra de ST em DII, DIII e aVF aponta para lesão aguda na parede inferior, com alterações recíprocas em DI e aVL. Com apenas 40 minutos de dor, a troponina ainda pode estar abaixo do limite.",
  "A dor torácica intensa exige considerar dissecção, mas o aperto progressivo ao esforço e o padrão territorial do ECG favorecem infarto."
 ],
 "p02": [
  "Ao levantar, parte do sangue se acumula nas pernas. O aumento do diurético pode ter reduzido o volume circulante, dificultando a compensação e fazendo a vista escurecer pela queda transitória do fluxo cerebral.",
  "Em três minutos de pé, a pressão caiu de 132/82 para 103/65 mmHg e os sintomas reapareceram. A queda de 29 mmHg na sistólica e de 17 mmHg na diastólica supera os critérios de hipotensão ortostática.",
  "Uma arritmia pode provocar quase desmaio, mas a reprodução dos sintomas com a queda de pressão ao levantar favorece a causa postural."
 ],
 "p03": [
  "Sem a furosemida, a retenção de líquido ajuda a explicar os três quilos a mais e as pernas inchadas. Ao deitar, mais sangue volta ao tórax e a congestão pulmonar piora a falta de ar.",
  "As linhas B de Kerley indicam líquido nos septos pulmonares. O BNP de 1.230 pg/mL sugere distensão das paredes cardíacas e, junto das jugulares ingurgitadas, reforça a congestão de origem cardíaca.",
  "A pneumonia também pode reduzir a oxigenação, mas o ganho de peso, a congestão venosa e o padrão da radiografia favorecem descompensação cardíaca."
 ],
 "p04": [
  "Ver a agulha pode desencadear um reflexo que dilata os vasos e, às vezes, desacelera o coração. O fluxo cerebral cai por alguns segundos, o que explica o escurecimento da visão e o desmaio breve.",
  "O calor e a náusea antes da perda de consciência, seguidos de recuperação rápida, são típicos desse reflexo. O ECG sem bloqueios e a pressão estável em pé tornam outras causas menos evidentes.",
  "Uma arritmia pode causar desmaio breve, mas o gatilho visual, o episódio prévio ao ver sangue e os sintomas de aviso favorecem síncope reflexa."
 ],
 "p05": [
  "Na subida, o coração trabalha mais e o fluxo pelas coronárias não acompanha a demanda de oxigênio. Ao parar, a demanda cai e a dor cede em poucos minutos.",
  "No eco de estresse, a parede anterior se contraiu menos durante o esforço e voltou ao normal em repouso. Essa alteração reversível sugere isquemia mesmo com ECG de repouso sem alterações agudas.",
  "O refluxo pode causar dor atrás do esterno, mas o padrão previsível ao esforço e a alteração reversível no eco apontam para angina."
 ],
 "p06": [
  "A pressão nas artérias pode permanecer alta sem causar dor ou falta de ar. Por isso, a primeira pista foram as medidas repetidamente elevadas na farmácia.",
  "A pressão de 156/94 mmHg continuou alta após repouso, em 154/96 mmHg. A média de 146/91 mmHg nas 24 horas da MAPA confirma a elevação também fora do consultório.",
  "A pressão pode subir na consulta por ansiedade, mas isso não explica a média elevada da MAPA fora do consultório."
 ],
 "p07": [
  "A poeira pode provocar contração da musculatura dos brônquios sensíveis. Com as vias aéreas estreitas, fica mais difícil soltar o ar, a expiração se prolonga e surge tosse seca.",
  "O pico de fluxo passou de 62% para 83% do melhor valor pessoal após o broncodilatador. A melhora rápida mostra que parte importante da limitação ao fluxo era reversível.",
  "A anafilaxia também pode causar broncoespasmo, mas a piora com poeira sem outras manifestações sistêmicas descritas favorece asma."
 ],
 "p08": [
  "Anos de exposição à fumaça favorecem inflamação dos brônquios e produção de catarro. O ar preso na expiração deixa menos espaço para a próxima inspiração, sobretudo nas subidas.",
  "Mesmo após o broncodilatador, a relação VEF1/CVF de 0,54 mostra obstrução persistente. A hiperinsuflação na radiografia combina com o esvaziamento pulmonar lento observado no exame.",
  "A asma também dificulta a expiração, mas a exposição de 40 maços-ano e a obstrução persistente com sintomas crônicos favorecem DPOC."
 ],
 "p09": [
  "A infecção inflama os alvéolos e provoca febre e tosse com secreção. Quando a inflamação irrita a pleura próxima à base direita, respirar fundo pode causar dor naquele lado.",
  "A consolidação no lobo inferior direito indica que material ocupou espaços antes cheios de ar, facilitando a transmissão das vibrações da voz. Isso explica o frêmito aumentado e, com febre e neutrofilia, favorece pneumonia.",
  "A embolia pode provocar dor ao inspirar, mas a tosse produtiva febril e a consolidação lobar com neutrofilia tornam pneumonia mais provável."
 ],
 "p10": [
  "Após a cirurgia, a dor e o aumento da panturrilha sugerem trombose na perna. Se parte do coágulo migra para o pulmão, reduz a perfusão de áreas ventiladas e pode causar falta de ar súbita e dor ao inspirar.",
  "A falha de enchimento na artéria pulmonar direita indica que algo impede a passagem do contraste, como um êmbolo. O eco sem sobrecarga direita informa sobre a repercussão cardíaca e não descarta a embolia.",
  "O pneumotórax também causa dor súbita e falta de ar, mas o defeito dentro da artéria pulmonar e os sinais na panturrilha favorecem embolia."
 ],
 "p11": [
  "A infecção persistente do pulmão mantém a tosse por semanas. A resposta inflamatória prolongada ajuda a explicar o suor noturno e a perda de quatro quilos.",
  "A cavidade no ápice direito sugere destruição localizada do tecido pulmonar. A detecção de material genético de M. tuberculosis no escarro identifica o agente neste quadro compatível.",
  "Outras pneumonias bacterianas também podem causar cavitação, mas as seis semanas de sintomas, o contato domiciliar e o teste molecular favorecem tuberculose."
 ],
 "p12": [
  "Na crise de migrânea, ativam-se vias de dor ligadas ao nervo trigêmeo e aumenta a sensibilidade a estímulos. Isso ajuda a entender por que andar, ver luz ou ouvir barulho piora o desconforto.",
  "O diário registra crises recorrentes sem aura, com padrão estável. A dor unilateral pulsátil de oito horas com náusea é mais informativa que a fundoscopia normal, que por si só não confirma migrânea.",
  "A cefaleia tensional também pode recorrer, mas costuma ser em pressão e não piorar ao caminhar, ao contrário desta dor pulsátil com náusea."
 ],
 "p13": [
  "A redução súbita do fluxo no hemisfério esquerdo pode comprometer as vias que comandam os movimentos do lado direito. Isso explica a fraqueza no braço e na perna e o desvio da boca para o lado mais forte.",
  "A TC não mostra hemorragia e já sugere perda de contraste entre a substância cinzenta e a branca na ínsula esquerda. Esse sinal precoce de isquemia fica no lado esperado para o déficit motor.",
  "A hipoglicemia pode imitar um AVC, mas a glicemia de 108 mg/dL durante o déficit e a alteração focal na TC favorecem isquemia cerebral."
 ],
 "p14": [
  "A inflamação das membranas que envolvem o cérebro e a medula torna doloroso mover o pescoço e provoca cefaleia intensa. A mesma irritação pode vir com vômitos e incômodo à luz.",
  "No líquor, 2.300 células/mm³ com 92% de neutrófilos, glicose baixa e proteína alta sugerem fortemente infecção bacteriana. A hemocultura que depois revelou meningococo aponta para o agente.",
  "A meningite viral também causa febre e rigidez de nuca, mas a glicose baixa no líquor e o isolamento de meningococo no sangue pesam a favor da forma bacteriana."
 ],
 "p15": [
  "O nervo facial esquerdo comanda os músculos que fecham o olho e movem a boca. Ele também conduz parte do paladar, o que explica a mudança no gosto da comida.",
  "A fraqueza atinge a testa, a pálpebra e a boca do mesmo lado, indicando um padrão periférico. O comprometimento isolado do VII par, sem lesões visíveis na orelha, é compatível com paralisia de Bell.",
  "O início súbito exige considerar AVC, mas o envolvimento da testa com os membros preservados favorece lesão periférica em vez de um AVC cortical típico."
 ],
 "p16": [
  "Pequenos cristais deslocados no ouvido interno podem mover o líquido de um canal semicircular ao virar na cama. O cérebro recebe por segundos um sinal de rotação que não combina com o que os olhos veem, causando vertigem e enjoo.",
  "A manobra de Dix-Hallpike à direita provocou, após breve intervalo, nistagmo com componente rotatório e batidas para cima. A direção e a curta duração de 18 segundos apontam para o canal posterior direito.",
  "A neurite vestibular também causa vertigem e náusea, mas costuma gerar sintomas contínuos por horas a dias, em vez de crises posicionais de segundos."
 ],
 "p17": [
  "Quando a glicose no sangue sobe muito, parte passa para a urina e arrasta água. Isso explica as idas ao banheiro durante a noite e a sede para repor o líquido perdido.",
  "A glicemia de jejum de 182 mg/dL e a hemoglobina glicada de 8,4% estão na faixa de diabetes. A glicada mostra que a elevação se manteve nas últimas semanas, e a acantose no pescoço sugere resistência à insulina.",
  "O tipo 1 também causa sede e aumento da urina, mas a acantose cervical e o IMC de 32 favorecem o tipo 2 sem definir sozinhos a classificação."
 ],
 "p18": [
  "Sem insulina, o organismo produz cetonas ácidas a partir da gordura, e a respiração se aprofunda para eliminar mais gás carbônico e compensar a acidez. A glicose em excesso leva água pela urina e agrava a desidratação.",
  "A glicose de 380 mg/dL vem acompanhada de beta-hidroxibutirato de 5 mmol/L, indicando cetose importante. O pH de 7,16 e o bicarbonato de 10 mmol/L mostram que já há acidose metabólica.",
  "O jejum também eleva as cetonas, mas a hiperglicemia acentuada com acidose após interrupção da insulina favorece cetoacidose diabética."
 ],
 "p19": [
  "A falta de hormônio tireoidiano reduz o gasto de energia e a produção de calor. Isso ajuda a explicar o frio e o ganho de peso, enquanto a menor motilidade intestinal causa prisão de ventre.",
  "O T4 livre de 0,5 ng/dL está baixo apesar do TSH de 18 mUI/L. A hipófise aumenta o estímulo, mas a tireoide não produz hormônio suficiente, o que localiza o problema na própria glândula.",
  "A anemia também pode aumentar a sensibilidade ao frio, mas o TSH alto com T4 livre baixo e o relaxamento lento dos reflexos apontam para hipotireoidismo."
 ],
 "p20": [
  "Anticorpos estimulam a tireoide a liberar hormônios em excesso. O gasto energético aumenta, explicando o emagrecimento apesar da fome, e a maior sensibilidade à adrenalina favorece palpitações e tremor.",
  "O T4 livre elevado, de 3,2 ng/dL, explica por que a hipófise reduziu a liberação de TSH, medido abaixo de 0,01 mUI/L. O TRAb em título elevado e o aumento difuso da tireoide apontam para doença de Graves.",
  "A tireoidite também pode liberar hormônios em excesso, mas o TRAb fortemente reagente favorece estímulo contínuo da glândula por Graves."
 ],
 "p21": [
  "Sem o almoço, a dose habitual de insulina ficou excessiva para a glicose disponível. A resposta do organismo à queda do açúcar provoca tremor, suor e fome.",
  "A glicemia de 48 mg/dL coincidiu com os sintomas. A melhora quando ela chegou a 94 mg/dL após 15 minutos liga o mal-estar à queda da glicose.",
  "Uma arritmia pode provocar fraqueza e sudorese, mas a relação com a refeição omitida e a melhora ao corrigir a glicemia favorecem hipoglicemia."
 ],
 "p22": [
  "Ao deitar depois de jantar, a gravidade deixa de ajudar a manter o conteúdo gástrico no estômago. Quando ele retorna ao esôfago e chega à garganta, provoca queimação e gosto ácido.",
  "O diário liga os episódios às refeições em três noites por semana, sem relação com esforço. Esse padrão de regurgitação sem disfagia, anemia ou perda de peso sustenta a hipótese clínica de refluxo.",
  "A úlcera também pode causar queimação noturna, mas a sensação que sobe até a garganta com gosto ácido ao deitar favorece refluxo."
 ],
 "p23": [
  "A inflamação do pâncreas, localizado atrás do estômago, costuma provocar dor contínua no alto do abdome que se estende às costas. Os vômitos contribuem para a secura das mucosas.",
  "A lipase de 1.140 U/L equivale a 19 vezes o limite superior e, junto da dor típica, preenche dois critérios de pancreatite aguda. Os cálculos no ultrassom sugerem origem biliar mesmo sem dilatação da via biliar.",
  "Uma úlcera perfurada também provoca dor epigástrica intensa, mas a irradiação para as costas, a lipase muito elevada e a ausência de rigidez favorecem pancreatite."
 ],
 "p24": [
  "A resposta imune ao glúten danifica as vilosidades que absorvem nutrientes no intestino delgado. A menor absorção explica a diarreia volumosa e o emagrecimento e pode contribuir para a anemia por falta de ferro.",
  "Com consumo de glúten e IgA total normal, o anti-transglutaminase IgA fortemente positivo é uma pista importante. A biópsia mostra a lesão esperada, com vilosidades atrofiadas e mais linfócitos no epitélio.",
  "A intolerância à lactose também causa gases e diarreia, mas isoladamente não explica a combinação de sorologia celíaca positiva e atrofia das vilosidades."
 ],
 "p25": [
  "A mucosa inflamada do intestino grosso sangra com facilidade e libera muco. A inflamação do reto provoca urgência e a sensação de que ainda é preciso evacuar mesmo depois de ir ao banheiro.",
  "A inflamação é contínua desde o reto e a pesquisa de patógenos nas fezes foi negativa. Na biópsia, a distorção das criptas sugere inflamação crônica e a criptite indica atividade atual.",
  "Crohn também pode causar diarreia com sangue, mas a inflamação contínua desde o reto, em vez de áreas inflamadas intercaladas com áreas preservadas, favorece retocolite."
 ],
 "p26": [
  "O ácido em contato com a mucosa duodenal lesionada pode causar dor no alto do abdome durante o jejum, inclusive à noite. A comida neutraliza parte desse ácido por algum tempo, aliviando a dor.",
  "A endoscopia localizou uma úlcera de 8 mm no bulbo duodenal, sem sangramento. O teste da urease positivo aponta para H. pylori, bactéria que favorece a formação da úlcera.",
  "A gastrite pode causar a mesma dor epigástrica, mas a endoscopia mostra uma lesão ulcerada no duodeno que explica o padrão de dor em jejum."
 ],
 "p27": [
  "No início, os nervos das vísceras transmitem uma dor mal localizada perto do umbigo. Quando a inflamação do apêndice irrita o peritônio da parede abdominal, a dor passa a se concentrar embaixo à direita.",
  "A TC mostra apêndice dilatado de 11 mm e inflamação da gordura ao redor. Essa combinação localiza o processo inflamatório sugerido pelos 14.800 leucócitos/mm³ com neutrofilia e explica a defesa local.",
  "A cólica renal também pode causar dor de um lado e náusea, mas a migração da dor e a inflamação centrada no apêndice favorecem apendicite."
 ],
 "p28": [
  "O cálculo preso no colo da vesícula dificulta a saída de bile e a vesícula inflama. Quando ela desce na inspiração e toca a mão de quem examina, a dor interrompe a inspiração, o chamado sinal de Murphy.",
  "No ultrassom, o cálculo impactado explica a obstrução, enquanto a parede de 6 mm e o líquido ao redor sugerem inflamação. A febre de 38,4 °C e a neutrofilia reforçam esse processo.",
  "A cólica biliar também pode começar após fritura, mas 18 horas de dor contínua com febre e alterações inflamatórias na vesícula favorecem colecistite."
 ],
 "p29": [
  "As contrações intestinais contra um bloqueio provocam dor em ondas. O acúmulo de gases e líquidos antes do bloqueio explica a distensão e os vômitos, enquanto a obstrução impede a eliminação de gases.",
  "A TC mostra o intestino delgado dilatado até uma mudança de calibre no íleo. Esse ponto de transição localiza a obstrução e a cirurgia abdominal prévia torna uma aderência uma causa possível.",
  "O íleo paralítico também causa distensão e vômitos, mas um ponto de transição definido e os ruídos metálicos favorecem bloqueio mecânico."
 ],
 "p30": [
  "A inflamação de um divertículo do sigmoide irrita os tecidos próximos, causando dor fixa na parte inferior esquerda do abdome. A resposta inflamatória também explica a febre baixa.",
  "A TC localiza a inflamação na gordura ao redor dos divertículos do sigmoide, exatamente na região dolorosa. A ausência de abscesso ou ar livre na imagem e de rigidez no exame favorece a forma não complicada.",
  "A colite infecciosa também pode causar dor e febre, mas a inflamação focal em torno dos divertículos e a constipação favorecem diverticulite."
 ],
 "p31": [
  "Ao carregar peso, a pressão dentro do abdome aumenta e empurra conteúdo abdominal por uma área frágil da parede na virilha. Ao deitar, o conteúdo pode voltar e o volume desaparece.",
  "O abaulamento acima do ligamento inguinal direito aumenta com a manobra de Valsalva, que eleva a pressão abdominal. A possibilidade de fazê-lo retornar sem dor indica que a hérnia está redutível.",
  "Um linfonodo aumentado também forma um caroço na virilha, mas não costuma crescer com o esforço nem desaparecer ao deitar."
 ],
 "p32": [
  "A inflamação da mucosa da bexiga aumenta a sensibilidade ao enchimento, dando vontade de urinar mesmo com pouco volume. Essa irritação também causa ardor e desconforto acima do púbis.",
  "O nitrito positivo sugere bactérias capazes de transformar nitrato em nitrito, e os leucócitos na urina indicam inflamação. Em conjunto com os sintomas urinários, os dois achados sustentam infecção.",
  "A pielonefrite pode produzir as mesmas alterações na urina, mas o desconforto suprapúbico sem febre nem dor lombar favorece infecção limitada à bexiga."
 ],
 "p33": [
  "A inflamação das vias urinárias causa ardor ao urinar. Quando a infecção alcança o rim, pode provocar dor lombar, febre e calafrios.",
  "A piúria e o nitrito positivo sugerem infecção urinária, e a cultura identificou mais de 100.000 UFC/mL de E. coli. A febre de 38,9 °C e a dor à punho-percussão direita apontam para o rim.",
  "Uma pedra também pode provocar dor lombar e náusea, mas a febre e a cultura positiva indicam infecção, que pode coexistir com obstrução."
 ],
 "p34": [
  "O ureter se contrai contra a obstrução, provocando cólica que pode irradiar do flanco à virilha. A irritação da mucosa pelo cálculo explica a urina rosada.",
  "Na tomografia, o cálculo de 4 mm está no ureter proximal direito. A discreta dilatação acima dele indica dificuldade de escoamento da urina, e as numerosas hemácias confirmam o sangramento urinário.",
  "Dor no flanco e náusea também ocorrem na infecção renal, mas a ausência de febre e de piúria, junto ao cálculo visível, favorece a cólica ureteral."
 ],
 "p35": [
  "O crescimento da próstata ao redor da uretra dificulta a saída da urina. Isso explica a demora para começar, as interrupções do jato e parte da necessidade de urinar à noite.",
  "O toque mostra aumento liso e simétrico, e o ultrassom estima o volume prostático em 52 mL. Os 68 mL de urina que ficam após a micção indicam esvaziamento incompleto.",
  "Um tumor também pode dificultar a micção, mas o crescimento uniforme e a evolução lenta favorecem hiperplasia benigna, sem excluir câncer."
 ],
 "p36": [
  "A torção do cordão espermático compromete a circulação do testículo. A falta de sangue provoca dor súbita e intensa, que pode desencadear vômitos.",
  "O testículo esquerdo alto e horizontalizado e a ausência do reflexo cremastérico já fazem suspeitar de torção. O Doppler mostra ausência de fluxo no testículo, mas a avaliação cirúrgica urgente não deve esperar pelo exame.",
  "A epididimite também causa dor escrotal, mas costuma evoluir mais gradualmente e aumentar o fluxo local, ao contrário do que se observou."
 ],
 "p37": [
  "A gestação na tuba direita distende sua parede e provoca dor de um lado da pelve. Pode haver sangramento vaginal e também perda de sangue para o abdome, uma preocupação diante da tontura e da palidez.",
  "O beta-hCG de 3.500 mUI/mL indica gestação, mas é a vesícula vitelínica dentro do saco na tuba direita que define a localização. O líquido livre com taquicardia levanta suspeita de sangramento interno.",
  "Atraso menstrual, dor e sangramento também ocorrem no abortamento, mas a imagem identifica a gestação fora do útero."
 ],
 "p38": [
  "Na pré-eclâmpsia, alterações placentárias afetam os vasos maternos e podem elevar a pressão e comprometer vários órgãos. Cefaleia persistente e luzes piscando alertam para envolvimento neurológico, e a dor epigástrica pode indicar envolvimento hepático.",
  "Com 34 semanas, a pressão de 168/112 mmHg persistiu em faixa grave após 15 minutos, em 166/110 mmHg. A relação proteína/creatinina de 0,65 mg/mg supera o limite de 0,3 e indica perda significativa de proteína na urina.",
  "A pressão antes normal também cabe na hipertensão gestacional, mas a proteinúria e os sinais de gravidade apontam para pré-eclâmpsia."
 ],
 "p39": [
  "Uma infecção do colo uterino pode subir até o útero e as tubas. A inflamação explica o corrimento purulento e a dor pélvica que piora durante a relação.",
  "A dor à mobilização do colo e à palpação dos anexos sugere que a inflamação ultrapassou o colo. A detecção genital de Chlamydia trachomatis reforça a hipótese infecciosa.",
  "A gestação ectópica também causa dor pélvica, mas o teste de gravidez negativo e a secreção purulenta favorecem infecção."
 ],
 "p40": [
  "Lesões de endometriose respondem às variações hormonais e podem inflamar e formar fibrose. Quando ficam atrás do colo uterino, a pressão nessa região durante a relação ou a evacuação pode doer, sobretudo no período menstrual.",
  "O nódulo retrocervical no ultrassom corresponde à região dolorosa e à nodularidade uterossacra, sugerindo doença profunda. Os ecos homogêneos em vidro fosco no cisto ovariano sugerem um endometrioma.",
  "A adenomiose também causa cólicas intensas, mas as lesões atrás do colo e no ovário apontam para endometriose fora da parede uterina."
 ],
 "p41": [
  "A ovulação pouco frequente prolonga o intervalo entre as menstruações. O excesso de andrógenos estimula o crescimento de pelos no queixo e aumenta a oleosidade da pele, favorecendo acne.",
  "Ciclos de dois a três meses indicam disfunção ovulatória, e o hirsutismo com testosterona elevada indica hiperandrogenismo. Com teste de gravidez negativo e TSH, prolactina e 17-OHP normais, esses dois critérios sustentam a hipótese.",
  "O excesso de prolactina também pode espaçar as menstruações, mas a prolactina está normal e há sinais de excesso de andrógenos."
 ],
 "p42": [
  "Cristais de urato na articulação da base do dedão desencadeiam uma reação inflamatória intensa. O inchaço e a sensibilização das terminações nervosas fazem até o toque do lençol doer.",
  "A microscopia mostra cristais em forma de agulha com birrefringência negativa, típicos do urato monossódico. Eles explicam a crise aguda na primeira articulação metatarsofalângica.",
  "Uma articulação quente e dolorosa também sugere infecção, mas a cultura sem crescimento favorece gota neste caso, pois os cristais por si só não excluem infecção."
 ],
 "p43": [
  "A reação autoimune inflama a membrana que reveste as articulações. O inchaço nos punhos e nas mãos e a rigidez prolongada após o repouso dificultam fechar as mãos pela manhã.",
  "A sinovite simétrica dos punhos e da base dos dedos há quatro meses, com anti-CCP de 168 U/mL para limite de 20, favorece artrite reumatoide. A proteína C reativa de 32 mg/L indica inflamação ativa.",
  "A osteoartrose também pode limitar os movimentos das mãos, mas duas horas de rigidez matinal e a sinovite simétrica favorecem artrite inflamatória."
 ],
 "p44": [
  "A perda de cartilagem e as mudanças no osso alteram a distribuição de carga no joelho. Por isso a dor aumenta ao subir escadas ou levantar da cadeira e alivia com repouso.",
  "O menor espaço articular no lado medial sugere perda de cartilagem, e os osteófitos mostram remodelação óssea. A crepitação e a limitação da flexão combinam com essas alterações.",
  "A artrite reumatoide também pode afetar o joelho, mas a rigidez de apenas dez minutos e a dor ligada à carga favorecem osteoartrite."
 ],
 "p45": [
  "O nervo mediano fica comprimido em uma passagem estreita no punho, sobretudo quando o punho permanece dobrado durante o sono. Isso explica a dormência no polegar, indicador e médio, poupando o mínimo, que depende do nervo ulnar.",
  "A flexão do punho no teste de Phalen reproduziu o formigamento em 25 segundos. A eletroneuromiografia localizou a lentificação do nervo mediano no punho, sem sinais de perda axonal.",
  "Uma raiz cervical comprimida pode causar dormência nos mesmos dedos, mas o estudo de condução localiza a alteração no punho."
 ],
 "p46": [
  "A inflamação das articulações sacroilíacas e da coluna causa dor e rigidez que se acentuam na imobilidade. Isso ajuda a explicar os despertares de madrugada e a melhora ao se movimentar.",
  "A esclerose e a irregularidade das duas sacroilíacas na radiografia sugerem sacroiliíte crônica. A flexão lombar reduzida e a proteína C reativa de 21 mg/L, acima do limite de 5, reforçam a suspeita de doença inflamatória axial.",
  "A lombalgia mecânica também limita o movimento, mas a piora em repouso, a dor noturna e as alterações sacroilíacas bilaterais favorecem inflamação."
 ],
 "p47": [
  "Sem ferro suficiente, a medula produz menos hemoglobina, reduzindo o transporte de oxigênio e provocando fadiga mesmo em caminhadas curtas. A vontade de mastigar gelo também é uma pista de carência de ferro.",
  "A hemoglobina de 9,6 g/dL confirma anemia, e o VCM de 70 fL mostra que as hemácias são pequenas. A ferritina de 6 ng/mL indica que os estoques de ferro estão esgotados.",
  "A talassemia também produz hemácias pequenas, mas sozinha não explica a ferritina tão baixa."
 ],
 "p48": [
  "A cirurgia gástrica pode prejudicar a absorção de vitamina B12. A carência afeta a produção de células do sangue e a função das vias nervosas da sensibilidade, explicando o cansaço, a sensação de pisar em algodão e o desequilíbrio.",
  "Hemoglobina de 10 g/dL, VCM de 114 fL e neutrófilos hipersegmentados sugerem anemia megaloblástica. A B12 de 90 pg/mL e a perda de sensibilidade vibratória nos pés ligam a anemia ao quadro neurológico.",
  "A falta de folato também causa anemia megaloblástica, mas o folato normal e a perda de sensibilidade vibratória favorecem deficiência de B12."
 ],
 "p49": [
  "A imobilidade durante o voo de 14 horas pode ter favorecido a formação de um coágulo. Ao dificultar o retorno do sangue pela veia, o trombo aumenta a pressão local, causando inchaço, peso e dor na panturrilha.",
  "A panturrilha direita mede 4 cm a mais que a esquerda. No ultrassom, a veia poplítea direita contém um trombo e não se fecha sob pressão da sonda, confirmando obstrução venosa profunda.",
  "A celulite também pode provocar dor e edema em uma perna, mas o ultrassom demonstra um trombo na veia profunda."
 ],
 "p50": [
  "O vírus da catapora pode permanecer inativo em um gânglio sensitivo e voltar a se multiplicar anos depois. A inflamação do nervo causa queimação e dor ao toque da roupa antes mesmo do surgimento das bolhas.",
  "As vesículas agrupadas sobre pele avermelhada seguem uma faixa de um só lado do tórax e não cruzam a linha média. Esse território da pele ligado a uma raiz nervosa é chamado de dermátomo.",
  "A dermatite de contato também pode formar bolhas, mas a queimação antes das lesões e a distribuição em um único dermátomo favorecem zóster."
 ],
 "p51": [
  "A fissura entre os dedos pode ter servido de entrada para bactérias. A inflamação da pele e do tecido subcutâneo aumenta o fluxo de sangue e o extravasamento de líquido, causando calor, vermelhidão e dor.",
  "A vermelhidão quente, em expansão e com limites imprecisos sugere celulite. O ultrassom mostra edema no subcutâneo sem coleção, o que favorece a forma não purulenta.",
  "A trombose também pode causar dor e calor na perna, mas a fissura e a vermelhidão em expansão favorecem celulite, sem que o ultrassom de partes moles descarte trombose."
 ],
 "p52": [
  "O apêndice inflamado irrita o peritônio próximo, a membrana que reveste a parede abdominal. O movimento ao caminhar agrava essa irritação, explicando a dor à direita e a defesa muscular localizada.",
  "O ultrassom mostra uma estrutura em fundo cego de 9 mm que não se comprime, compatível com apêndice distendido e inflamado. A gordura mais brilhante ao redor indica que a inflamação atingiu os tecidos vizinhos.",
  "As duas causas ginecológicas podem provocar dor unilateral, mas o beta-hCG abaixo de 5 mUI/mL torna a gestação improvável e o ultrassom localiza a inflamação no apêndice."
 ],
 "p53": [
  "A infecção pode começar em um folículo da pele e formar uma bolsa de pus. À medida que ela cresce, a pressão e a inflamação tornam doloroso até o contato com a camiseta.",
  "O nódulo quente de 3 cm cede à pressão, sinal de líquido sob a pele. A drenagem de pus e o crescimento de Staphylococcus aureus na cultura sustentam a origem bacteriana.",
  "Um cisto inflamado também forma um nódulo doloroso, mas a coleção de pus com cultura positiva favorece abscesso, que pode até surgir sobre um cisto."
 ],
 "p54": [
  "A passagem de fezes duras pode rasgar o revestimento do canal anal. A lesão sangra um pouco e pode desencadear espasmo do esfíncter, prolongando a dor depois de evacuar.",
  "A inspeção revela uma pequena laceração linear posterior no local esperado de uma fissura. O sangue vivo apenas no papel combina com esse ferimento superficial recente.",
  "Uma hemorroida trombosada também dói, mas costuma formar um nódulo doloroso, enquanto aqui há uma laceração e a dor se concentra na evacuação."
 ],
 "p55": [
  "Na forma familiar, o organismo costuma retirar menos LDL do sangue. Mesmo sem dor no peito, o colesterol pode se acumular nos tendões de Aquiles e na periferia da córnea, formando nódulos e um arco visível.",
  "O LDL de 262 e depois 258 mg/dL mostra elevação persistente, com triglicerídeos de 126 mg/dL. O infarto do pai aos 41 anos, o colesterol alto da irmã e os achados nos tendões sugerem uma causa hereditária.",
  "O hipotireoidismo também eleva o LDL, mas o TSH normal e o histórico familiar favorecem a forma hereditária."
 ],
 "p56": [
  "Com as artérias estreitadas, o fluxo pode bastar em repouso, mas não acompanhar o consumo de oxigênio da panturrilha durante a caminhada. Isso explica o aperto após duas quadras e o alívio ao parar.",
  "O índice tornozelo-braquial compara a pressão no tornozelo com a do braço. O valor de 0,67 à esquerda, abaixo de 0,90, mostra perda de pressão na perna sintomática e explica os pulsos fracos, enquanto o lado direito mede 1,02.",
  "A estenose lombar também limita a caminhada, mas a queda de pressão no tornozelo e os pulsos diminuídos apontam para limitação arterial."
 ],
 "p57": [
  "O estado de alerta durante a consulta pode ativar o sistema nervoso simpático e elevar temporariamente a pressão, mesmo sem dor de cabeça ou palpitações. Essa reação pode diminuir fora do consultório.",
  "Mesmo após repouso, a pressão ficou em 148/90 mmHg na consulta. Sem uso de anti-hipertensivos, as médias de 117/72 mmHg na MAPA de 24 horas e 119/74 mmHg em casa mostram que a elevação ficou restrita ao consultório.",
  "Leituras altas em três consultas levantam essa suspeita, mas na hipertensão sustentada a pressão também estaria elevada fora do consultório."
 ],
 "p58": [
  "Durante o sono, a via aérea superior estreita pode se fechar repetidamente, provocando roncos e pausas respiratórias. As quedas de oxigênio e os breves despertares fragmentam o sono, explicando a sonolência mesmo após oito horas na cama.",
  "A pontuação de 17 em 24 na escala de Epworth indica sonolência excessiva. A polissonografia registrou 32 eventos obstrutivos por hora, na faixa grave, com queda de saturação até 81%.",
  "Dormir pouco também provoca cochilos diurnos, mas não explica os episódios repetidos de obstrução com queda de oxigênio."
 ],
 "p59": [
  "A poeira de farinha pode sensibilizar os brônquios. Com novas exposições, a inflamação e a contração da musculatura brônquica estreitam as vias aéreas, provocando tosse e chiado que melhoram longe da padaria.",
  "O VEF1 subiu de 2,10 para 2,50 L após o broncodilatador, ganho de 19% que demonstra reversibilidade. Por três semanas, o pico de fluxo foi menor no trabalho do que nas folgas, em média 310 contra 450 L/min, ligando a obstrução à exposição.",
  "Uma asma prévia também poderia piorar na padaria, mas os primeiros sintomas só apareceram após a mudança de setor, favorecendo asma de início ocupacional."
 ],
 "p60": [
  "Após o resfriado, a inflamação dos brônquios deixa as vias respiratórias mais sensíveis e pode aumentar a produção de muco. Isso explica a tosse de oito dias, seca no início e agora com pouco catarro.",
  "A frequência respiratória de 16 por minuto, a saturação de 98% e a ausência de sinais focais de consolidação favorecem inflamação limitada às vias aéreas. O quadro após um resfriado sugere origem viral.",
  "A pneumonia também causa tosse com catarro, mas a ausência de febre, taquipneia e alterações focais torna essa hipótese menos provável."
 ],
 "p61": [
  "A maior sensibilidade dos tecidos e músculos ao redor do crânio pode contribuir para a sensação de aperto bilateral. O estresse nas semanas de prazos curtos pode precipitar essas crises.",
  "O diário mostra dor em quatro dias por mês, de intensidade 4 em 10 e sem piora ao caminhar, compatível com a forma episódica frequente. A sensibilidade pericraniana e o exame neurológico sem déficits reforçam essa leitura.",
  "A migrânea também pode durar horas, mas o aperto bilateral sem piora ao caminhar, náusea ou incômodo com luz e som favorece cefaleia tensional."
 ],
 "p62": [
  "A perda de neurônios que produzem dopamina altera os circuitos que regulam os movimentos. Os gestos ficam menores e mais lentos, o que explica a letra pequena, a dificuldade para abotoar a camisa e os passos curtos.",
  "Ao repetir os movimentos com a mão direita, o paciente perde velocidade e amplitude, sinal de bradicinesia. A combinação com rigidez e tremor de repouso do mesmo lado, de evolução gradual, favorece doença de Parkinson.",
  "O tremor levanta as duas hipóteses, mas a lentidão progressiva é atípica no tremor essencial e não há relato de uso regular de antipsicóticos ou antieméticos que sugira causa medicamentosa."
 ],
 "p63": [
  "Oscilações nos circuitos que coordenam o movimento podem provocar contrações rítmicas involuntárias. Por isso as mãos tremem ao escrever ou sustentar a xícara, mas ficam estáveis quando apoiadas no colo.",
  "Na espiral e na escrita, as oscilações regulares aparecem nas duas mãos sem redução do tamanho das letras. Seis anos de tremor de ação sem rigidez ou lentidão favorecem tremor essencial, e o TSH de 2,1 mUI/L torna hipertireoidismo menos provável.",
  "O tremor das mãos também ocorre no Parkinson, mas o predomínio durante a ação e a ausência de bradicinesia e rigidez favorecem tremor essencial."
 ],
 "p64": [
  "A perda de ferro pelo fluxo menstrual intenso pode agravar a inquietação nas pernas ao repousar à noite. A necessidade de levantar e andar para obter alívio interrompe o sono e causa cansaço durante o dia.",
  "A ferritina de 14 ng/mL e a saturação de transferrina de 12% indicam pouco ferro disponível, mesmo sem anemia, com hemoglobina de 12,6 g/dL. Essa carência ajuda a explicar o quadro, cujo diagnóstico depende do padrão dos sintomas.",
  "Cãibras e neuropatias também incomodam à noite, mas a vontade irresistível de mover as pernas em repouso e o alívio ao caminhar são mais típicos desta síndrome."
 ],
 "p65": [
  "A insulina pode perder parte do efeito antes de aparecerem sintomas. Com elevações discretas da glicose, é comum que a sede e o volume de urina continuem iguais.",
  "Os dois jejuns, de 111 e 113 mg/dL, ficam na faixa de 100 a 125 mg/dL. A hemoglobina glicada de 6,0% também está na faixa de pré-diabetes e indica que a alteração não se limita ao dia da coleta.",
  "A história familiar aumenta o risco, mas os resultados ficam abaixo dos limiares de diabetes de 126 mg/dL em jejum ou 6,5% de glicada."
 ],
 "p66": [
  "O acúmulo de gordura abdominal explica o aumento da cintura e pode reduzir a resposta à insulina. O organismo tenta compensar produzindo mais insulina, o que pode favorecer a acantose na nuca.",
  "Além da cintura de 111 cm, há triglicerídeos altos (246 mg/dL) e HDL baixo (32 mg/dL). Esse conjunto já atende a três critérios da síndrome, e a glicemia de jejum de 109 mg/dL e a pressão de 136/86 mmHg também atingem os respectivos pontos de corte.",
  "O aumento da cintura poderia ocorrer isoladamente, mas as alterações simultâneas dos lipídios e da glicose mostram repercussão metabólica."
 ],
 "p67": [
  "A falta de cortisol contribui para o cansaço, a náusea e a perda de peso. A perda de sal por deficiência de aldosterona pode explicar tanto o desejo de sal quanto a queda da pressão ao se levantar.",
  "Com cortisol matinal de 1,8 µg/dL, a hipófise aumenta o estímulo às suprarrenais. O ACTH de 430 pg/mL e o pico de cortisol de apenas 4 µg/dL após estímulo mostram que as glândulas não respondem como deveriam.",
  "A forma secundária também causa cortisol baixo, mas o ACTH muito alto e a pigmentação das palmas e da boca apontam para falência das próprias suprarrenais."
 ],
 "p68": [
  "Quando o intestino fica mais sensível à distensão, até a presença habitual de gases pode causar dor. Mudanças no trânsito intestinal ajudam a explicar as fezes moles e o alívio ao evacuar.",
  "A dor duas vezes por semana há nove meses, relacionada à evacuação e à mudança na consistência das fezes, forma um padrão típico. A calprotectina fecal baixa (23 µg/g) torna menos provável inflamação intestinal ativa.",
  "Essas doenças também podem causar dor e diarreia, mas a calprotectina baixa e a antitransglutaminase negativa com IgA normal durante o consumo de glúten favorecem a hipótese principal."
 ],
 "p69": [
  "A lactose mal digerida retém água no intestino, o que amolece as fezes. Ao fermentá-la, as bactérias produzem gases que distendem o abdome e provocam cólica.",
  "Após a lactose, o hidrogênio expirado subiu 35 ppm e os sintomas reapareceram. O aumento indica fermentação do açúcar não absorvido e a reprodução dos sintomas liga esse achado à queixa.",
  "As duas condições podem causar sintomas digestivos, mas a melhora com leite sem lactose, que ainda contém proteínas do leite, e a resposta ao teste apontam para a lactose como gatilho."
 ],
 "p70": [
  "A Giardia se fixa no intestino delgado e pode prejudicar a absorção dos nutrientes. A gordura que permanece nas fezes explica o aspecto oleoso e o odor forte, enquanto a má absorção contribui para a perda de peso.",
  "A detecção do antígeno de Giardia nas fezes liga o quadro a um parasita que pode ser transmitido pela água do riacho. A ausência de sangue e febre combina com esse padrão de má absorção.",
  "A perda de peso e as fezes gordurosas também sugerem outras causas de má absorção, mas o início após a viagem e o antígeno fecal positivo favorecem giardíase."
 ],
 "p71": [
  "A clindamicina pode alterar a microbiota intestinal e facilitar a multiplicação do C. difficile. Suas toxinas inflamam o cólon, provocando cólicas, diarreia aquosa e febre baixa.",
  "A GDH indica a presença da bactéria e a detecção de toxinas A e B nas fezes não formadas, em meio a sete evacuações líquidas por dia, sustenta infecção sintomática.",
  "O antibiótico pode causar diarreia por si só, mas as toxinas detectadas e a febre baixa favorecem colite por C. difficile."
 ],
 "p72": [
  "O gonococo inflama a mucosa da uretra, que fica sensível à passagem da urina. O acúmulo de células de defesa na secreção dá a ela o aspecto amarelado e purulento.",
  "O teste molecular do primeiro jato de urina detectou o gonococo em uma amostra que recolhe material da uretra. O resultado identifica o agente e combina com a secreção purulenta observada.",
  "A clamídia também causa ardor e secreção, mas o teste molecular detectou apenas o gonococo entre os dois agentes pesquisados."
 ],
 "p73": [
  "Ao tossir ou carregar sacolas, a pressão no abdome sobe de repente. Se o suporte da uretra é insuficiente, a pressão na bexiga supera a de fechamento da uretra e um pouco de urina escapa.",
  "O teste reproduziu a perda no exato momento da tosse, com a bexiga confortavelmente cheia. A contração fraca do assoalho pélvico ajuda a explicar essa dificuldade de conter a urina.",
  "Ambas causam escapes, mas aqui o gatilho é o esforço e não há vontade súbita de urinar antes da perda."
 ],
 "p74": [
  "A inflamação da próstata causa dor no períneo e pode estreitar a passagem da urina pela uretra, enfraquecendo o jato. Febre e calafrios acompanham a resposta do organismo à infecção.",
  "A piúria e o nitrito positivo sugerem infecção bacteriana, e a cultura identificou E. coli. A próstata aumentada e dolorosa ao toque é a pista que localiza o foco.",
  "Outras infecções urinárias podem dar ardor e cultura positiva, mas a dor perineal e a sensibilidade da próstata favorecem prostatite."
 ],
 "p75": [
  "O antibiótico recente pode ter alterado a microbiota vaginal e favorecido a proliferação de Candida. A inflamação da vulva explica a coceira e a ardência quando a urina toca a pele.",
  "O pH de 4,2 mostra que o meio vaginal continua ácido, como é comum na candidíase. A cultura com Candida albicans ganha significado porque há também vermelhidão, coceira intensa e secreção grumosa.",
  "A dermatite pode causar prurido e a vaginose pode causar corrimento, mas os grumos, o pH ácido e a cultura positiva juntos favorecem candidíase."
 ],
 "p76": [
  "Quando os lactobacilos perdem espaço para outras bactérias, diminui a acidez vaginal. As aminas produzidas por essas bactérias dão à secreção fina o odor de peixe.",
  "A secreção homogênea, o pH de 5,4 e o odor acentuado pelo KOH preenchem três critérios de Amsel. O KOH torna o meio mais alcalino e facilita a liberação das aminas.",
  "A tricomoníase também pode causar odor e a candidíase pode causar corrimento, mas a combinação dos três critérios com pouca coceira favorece vaginose."
 ],
 "p77": [
  "O protozoário inflama a mucosa genital e pode irritar a uretra. Isso ajuda a explicar o corrimento amarelado e espumoso junto com o ardor ao urinar.",
  "O teste molecular vaginal identificou Trichomonas vaginalis. A inflamação vista no exame e a secreção espumosa são compatíveis com a infecção pelo agente detectado.",
  "O odor desagradável ocorre nas duas condições, mas a inflamação evidente e a detecção do protozoário apontam para tricomoníase."
 ],
 "p78": [
  "Na segunda metade da gestação, hormônios da placenta aumentam a resistência à insulina. Quando o pâncreas não consegue compensar, a glicose pode subir mesmo sem queixas e após um jejum inicial normal.",
  "No teste com 75 g às 26 semanas, a glicemia foi de 95 mg/dL em jejum, 184 após uma hora e 157 após duas horas. Os três valores superam os respectivos limites de 92, 180 e 153 mg/dL, e bastaria um deles alterado.",
  "A hiperglicemia pode revelar diabetes manifesto, mas o jejum ficou abaixo de 126 mg/dL e a glicemia de duas horas abaixo de 200 mg/dL."
 ],
 "p79": [
  "A inflamação ao redor dos ombros e quadris dificulta os primeiros movimentos após o repouso. A paciente precisa de apoio para se levantar pela dor e rigidez, apesar de manter a força.",
  "Aos 70 anos, rigidez matinal bilateral por mais de uma hora com VHS de 78 mm/h e proteína C reativa de 54 mg/L sugere um processo inflamatório proximal. A creatinoquinase normal (82 U/L) torna menos provável lesão muscular importante.",
  "As duas alternativas podem limitar os movimentos, mas a força preservada, a enzima muscular normal e a ausência de sinovite distal favorecem polimialgia."
 ],
 "p80": [
  "Alterações no processamento dos estímulos dolorosos podem amplificar a sensibilidade em várias partes do corpo. O sono pouco reparador pode agravar a dor, o cansaço e a dificuldade de concentração.",
  "A dor em braços, pernas e costas há quase dois anos, com índice de dor de 12/19 e gravidade de sintomas de 8/12, atende ao padrão clínico de fibromialgia. A força está preservada e não há sinovite.",
  "Dor e fadiga também ocorrem nessas doenças, mas o TSH e a CK normais, junto da força preservada, tornam essas explicações menos prováveis."
 ],
 "p81": [
  "A inflamação autoimune das glândulas reduz a produção de lágrimas e saliva. Os olhos ardem por falta de lubrificação e, com pouca saliva, fica mais difícil engolir alimentos secos e proteger os dentes de cáries.",
  "No teste de Schirmer, as tiras umedeceram apenas 3 e 4 mm em cinco minutos, documentando pouca produção de lágrimas em ambos os olhos. O anti-Ro/SSA reagente, junto da boca seca ao exame, favorece uma causa autoimune.",
  "Outras causas também reduzem as secreções, mas a ausência de medicamentos que ressequem a boca e o anti-Ro/SSA reagente reforçam a hipótese de Sjögren."
 ],
 "p82": [
  "No lúpus, a exposição solar pode desencadear inflamação na pele e acentuar a vermelhidão nas bochechas. A mesma doença pode inflamar as articulações dos dedos e causar úlceras indolores na boca.",
  "O FAN em título de 1 para 640 sugere autoimunidade, mas o anti-DNA de dupla hélice positivo e o C3 baixo tornam o conjunto mais sugestivo de lúpus ativo. O sedimento inativo e a relação proteína/creatinina de 0,08 g/g não sugerem nefrite ativa neste momento.",
  "A sinovite das mãos é compartilhada por várias doenças reumáticas, mas o eritema malar após o sol, a úlcera oral e o perfil de anticorpos favorecem lúpus."
 ],
 "p83": [
  "A resposta imune ao vírus Epstein-Barr inflama a garganta e aumenta os gânglios, sobretudo atrás do pescoço. A ativação do tecido linfático também pode aumentar o baço e vem acompanhada de febre e cansaço intenso.",
  "Os linfócitos atípicos, que correspondem a 18% dos leucócitos, refletem a resposta à infecção. O IgM contra o antígeno viral VCA já é positivo, enquanto o IgG contra EBNA ainda é negativo, padrão de infecção primária recente.",
  "Febre e faringite podem ocorrer nas outras infecções, mas os gânglios posteriores, o baço palpável e a sorologia apontam para infecção recente pelo Epstein-Barr."
 ],
 "p84": [
  "A infecção da faringe e das amígdalas torna dolorosa até a passagem da saliva. A resposta inflamatória provoca febre, forma o exsudato nas amígdalas e deixa sensíveis os gânglios que drenam a região.",
  "Febre de 38,4 °C, exsudato, gânglios cervicais anteriores dolorosos e ausência de tosse somam quatro critérios de Centor. Isso aumenta a suspeita clínica, e o teste rápido positivo identifica o estreptococo do grupo A.",
  "Vírus também causam exsudato, mas a ausência de coriza e tosse, os gânglios anteriores dolorosos e o antígeno estreptocócico positivo favorecem a causa bacteriana."
 ],
 "p85": [
  "O sangramento veio da perfuração do dedo pela agulha. Quarenta minutos após o acidente, a preocupação é a possível entrada de sangue pela pele perfurada, e a ansiedade não indica que tenha ocorrido transmissão.",
  "A agulha oca continha sangue visível de uma pessoa com carga viral detectável, o que caracteriza exposição de risco. O teste de HIV não reagente da profissional serve como referência inicial e ainda não avalia uma possível infecção por esse acidente.",
  "Se o sangue apenas tocasse a pele íntegra, a barreira estaria preservada, mas a perfuração visível no dedo documenta uma via de entrada."
 ],
 "p86": [
  "No ponto em que o Treponema pallidum penetra na pele ou mucosa, a inflamação pode formar uma ferida endurecida e indolor. A reação dos gânglios que drenam essa área explica os caroços na virilha.",
  "O teste treponêmico e o VDRL em título de 1 para 32 são reagentes em alguém sem tratamento prévio. É a úlcera única, limpa e endurecida após a exposição que orienta a classificação como fase primária.",
  "Herpes e cancroide também podem causar úlceras genitais, mas costumam ser dolorosas, e aqui a lesão indolor e as duas sorologias favorecem sífilis."
 ],
 "p87": [
  "Quando o sangue penetra na parede da aorta e separa suas camadas, a distensão repentina pode provocar dor intensa em rasgo. A localização na aorta torácica descendente combina com a dor entre as escápulas.",
  "A angio-TC mostra uma lâmina de tecido separando os canais de fluxo na aorta descendente. A lesão começa após a subclávia esquerda e poupa a aorta ascendente, o que define o tipo B mesmo com pulsos simétricos.",
  "Dor intensa com suor e náusea também sugere isquemia cardíaca, mas o início em rasgo nas costas e a separação das camadas da aorta na imagem identificam a dissecção."
 ],
 "p88": [
  "A inflamação do pericárdio pode provocar uma pontada que varia conforme a posição do corpo. A piora ao deitar e o alívio ao sentar e inclinar o tronco para a frente são pistas dessa origem.",
  "A elevação difusa de ST com depressão em aVR não segue o território de uma única coronária. A proteína C reativa de 38 mg/L apoia inflamação, e a troponina permaneceu em 5 ng/L nas duas coletas, sem sinal de lesão miocárdica nesses exames.",
  "Dor com elevação de ST exige considerar infarto, mas o padrão difuso, a dor posicional e a troponina baixa e estável favorecem pericardite."
 ],
 "p89": [
  "As oito evacuações líquidas reduziram o volume de sangue em circulação, causando boca seca e tontura ao levantar. Com menos fluxo de sangue nos rins, cai a filtração e o organismo tenta reter água, reduzindo o volume de urina.",
  "A creatinina dobrou de 0,9 para 1,8 mg/dL, sinal de queda da filtração. A urina concentrada, com densidade de 1,030 e sem cilindros granulosos, sugere que os túbulos ainda conseguem poupar água.",
  "A perda de volume prolongada também pode lesar os túbulos, mas a capacidade de concentrar a urina e a ausência de cilindros granulosos favorecem o mecanismo pré-renal."
 ],
 "p90": [
  "O excesso de cálcio dificulta a concentração da urina, causando perda de água e muita sede. Também reduz a atividade neuromuscular e a motilidade intestinal, o que explica a fraqueza e a prisão de ventre.",
  "O cálcio de 14,8 mg/dL com albumina normal indica hipercalcemia grave. O PTH suprimido (4 pg/mL) aponta para uma causa independente desse hormônio, e as metástases ósseas podem favorecer a liberação de cálcio dos ossos.",
  "O hiperparatireoidismo também eleva o cálcio, mas nesse caso se esperaria PTH alto ou inadequadamente normal em vez de suprimido."
 ],
 "p91": [
  "Um impulso elétrico que volta a circular em um circuito pode acelerar o coração de repente e parar de forma igualmente súbita. Com menos tempo para o coração se encher entre batimentos, pode surgir tontura.",
  "Durante a crise, o ECG mostrou ritmo regular a cerca de 181 bpm, QRS estreito e ondas P pouco distinguíveis. Esse padrão favorece uma taquicardia supraventricular, mas não define sozinho o circuito responsável.",
  "A ansiedade também pode acelerar o pulso, mas a taquicardia sinusal costuma variar gradualmente e mostrar ondas P antes dos complexos, ao contrário do padrão registrado na crise."
 ],
 "p92": [
  "A pressão muito baixa durante a cirurgia pode ter reduzido a oferta de oxigênio aos túbulos renais. A lesão das células tubulares compromete a filtração e ajuda a explicar por que a produção de urina continua baixa mesmo depois do soro.",
  "A creatinina subiu de 1,0 para 2,7 mg/dL e a diurese ficou em 0,3 mL/kg/h por dez horas. Os numerosos cilindros granulosos no sedimento são uma pista de que restos celulares se acumularam nos túbulos lesionados.",
  "A hipovolemia também reduz a diurese, mas a persistência da oligúria após correção da pressão e do volume, junto dos cilindros granulosos, favorece lesão tubular."
 ],
 "p93": [
  "A fibrose enrijece os pulmões e dificulta a passagem do oxigênio dos alvéolos para o sangue. Ao subir escadas, a demanda por oxigênio aumenta e o fôlego acaba mais cedo, enquanto a distorção das vias aéreas pode contribuir para a tosse seca.",
  "Na TC, a reticulação junto à pleura, os brônquios dilatados pela tração da fibrose e o faveolamento com predomínio nas bases formam o padrão de pneumonia intersticial usual (PIU), sem definir sua causa. A capacidade pulmonar total de 66% do previsto confirma restrição e a DLCO de 48% mostra dificuldade de transferência de gases.",
  "O tabagismo prévio e a DLCO baixa também sugerem enfisema, mas a relação VEF1/CVF preservada em 0,86, a restrição e o faveolamento favorecem fibrose como explicação principal."
 ],
 "p94": [
  "A glicose em excesso arrasta água para a urina, provocando muita sede e perda de líquido. Com a desidratação intensa, a diurese pode cair e o aumento da concentração de solutos no sangue contribui para a lentidão das respostas.",
  "A glicemia de 792 mg/dL e a osmolalidade efetiva de 336 mOsm/kg mostram hiperglicemia intensa com hiperosmolalidade. O pH de 7,37, o bicarbonato de 23 mmol/L e o beta-hidroxibutirato de 0,8 mmol/L indicam ausência de acidose e de cetonemia significativa.",
  "A cetoacidose também provoca sede e perda de água, mas o caso não apresenta a combinação de cetonemia importante e acidose necessária para esse diagnóstico."
 ],
 "p95": [
  "A inflamação do nervo óptico direito prejudica a transmissão das informações visuais, o que explica a mancha central e o vermelho desbotado. A movimentação do olho pode tracionar os tecidos inflamados e causar dor.",
  "O defeito pupilar aferente à direita indica que chega menos sinal luminoso desse olho ao cérebro. O hipersinal e o realce do nervo na órbita sustentam inflamação atrás do globo ocular, onde a fundoscopia pode não mostrar edema evidente.",
  "A isquemia também pode levar à perda visual unilateral, mas costuma ser súbita e indolor, enquanto aqui houve piora ao longo de três dias, dor ao mover o olho e realce do nervo na órbita."
 ],
 "p96": [
  "A hidroclorotiazida aumenta a perda de sódio e dificulta a eliminação de água livre. A queda do sódio pode prejudicar o equilíbrio e contribuir para a fraqueza mesmo sem perda de força de um lado do corpo.",
  "O sódio caiu de 139 para 126 mmol/L e a osmolalidade de 264 mOsm/kg confirma que o plasma está hipotônico. As duas marcas continham o mesmo diurético, somando 50 mg diários por uma semana, e o potássio baixo (3,3 mmol/L) reforça o efeito do tiazídico.",
  "A hiponatremia sem sinais claros de desidratação também ocorre nessa síndrome, mas o início após a duplicação da dose favorece o efeito do diurético, que pode imitar esse quadro."
 ]
}

function discussion(c){
 const pilot=c.id==='p01'
 const dx=pilot?'Infarto agudo do miocárdio com supra de ST na parede inferior':c.id==='p93'?'Doença pulmonar intersticial fibrosante com padrão de PIU':c.dx.split('/')[0]
 const [mechanism,interpretation,comparison]=explanations[c.id]
 const diff=pilot?'Dissecção aguda de aorta':c.diff
 const auscultation=pilot?answers.sounds.regular:soundChoices[c.audioKey]
 const priority=pilot?answers.priority.urgente:priorities[correctPriority(c)]
 const steps=pilot?['Acionar a equipe de emergência, monitorizar, obter acesso venoso e fazer o ECG de imediato','Acionar a hemodinâmica para angioplastia primária sem aguardar nova troponina. Registrar derivações direitas para avaliar o ventrículo direito sem atrasar a reperfusão']:[c.initial,c.next]
 const refs=pilot?`<a href="https://academic.oup.com/ehjacc/article/13/1/55/7280662">Diretriz ESC ↗</a> · <a href="https://linhasdecuidado.saude.gov.br/portal/infarto-agudo-do-miocardio/unidade-de-pronto-atendimento/acolhimento-triagem/">Ministério da Saúde ↗</a> · <a href="trilhas.html?r=3&n=20">Caminho do sangue ↗</a>`:`<a href="${esc(c.url)}" target="_blank" rel="noopener">Consultar referência clínica ↗</a>`
 const exams=Object.entries(tests).filter(([k])=>imageLessons[c.id+'.'+k]).sort(([a],[b])=>a.localeCompare(b))
 const period=t=>esc(t.trim().replace(/\.?$/,'.'))
 const results=pilot?['ECG de 12 derivações:'+answers.trace.inf,'Troponina I na chegada:9 ng/L, abaixo do percentil 99 do ensaio (26 ng/L)']:[c.first,c.second,...(tests.mri?['Ressonância da pelve:'+tests.mri[2].split('|')[1]]:[])]
 const finding=t=>`<p><b>${esc(t.split(':')[0])}</b> · ${period(t.slice(t.indexOf(':')+1))}</p>`
 return `<div class="label">Diagnóstico correto</div><h2>${esc(dx)}</h2>
 ${s.form.dx?.trim()?`<p class="given"><b>Sua hipótese</b> · ${esc(s.form.dx)}</p>`:''}
 <div class="reasoning">
 <div><b>Por que esses sintomas?</b><p>${esc(mechanism)}</p></div>
 <div><b>O que os exames mostram?</b><p>${esc(interpretation)}</p></div>
 </div>
 <details class="caseFacts"><summary>Achados do atendimento</summary>
 ${pilot?'<p>Aperto retroesternal iniciado ao esforço, persistente por 40 minutos, com irradiação para o braço esquerdo, sudorese e náusea.</p>':`<p>${period(c.start)} ${period(c.kind)} ${period(c.other)}</p><p><b>Exame físico</b> · ${period(c.inspection)} ${period(c.focus)}</p>`}
 ${results.map(finding).join('')}</details>
 <section class="answerKey"><h3>Gabarito comentado</h3>
 ${pilot?`<p><b>Interpretação do ECG</b>${answers.trace.inf}.</p>`:''}
 <p><b>Auscultas cardíaca e pulmonar</b>${period(auscultation)}</p>
 <p><b>Diagnóstico diferencial · ${esc(diff)}</b>${esc(comparison)}</p>
 <p><b>Próximo passo</b>${period(priority)}</p>
 <b>Conduta inicial</b><ol>${steps.map(t=>`<li>${period(t)}</li>`).join('')}</ol>
 </section>
 ${exams.length?`<section class="studyGuide"><div class="label">Leitura guiada</div>
 <h3>Como interpretar ${exams.length===1?'este exame':'estes exames'}?</h3>
 ${exams.map(([k,[name]])=>btn('explain-'+k,ic('eye')+'<span>'+esc(name)+'<small>Ver imagem explicada</small></span>'+ic('send'),'guideExam')).join('')}</section>`:''}
 ${evolutionCard(c)}
 <div class="note">${refs}</div>`
}
