// Estações 87–96. Cenários e evoluções fictícios, independentes dos exames de referência.
;(()=>{
 const stations=[
 {
 group:'Cardiologia',
 row:'m1 Joel Siqueira 58 3E|Dor entre as escápulas|Faz uns quarenta minutos, enquanto eu fechava a loja|Senti uma dor muito forte entre as escápulas, como se rasgasse por dentro|Fiquei suado e enjoado, mas não desmaiei|Tenho pressão alta há quinze anos e falhei com os comprimidos nesta semana|182/104 97 22 97 36.6|Alerta, inquieto e sudorético|Pulsos radiais e femorais palpáveis e simétricos. PA no outro braço de 178/102 mmHg. Sem déficit focal|Angio-TC de aorta:Flap intimal na aorta descendente. Nas demais séries simuladas, a lesão começa distalmente à subclávia esquerda e poupa a aorta ascendente. Sem ruptura ou sinais de má perfusão|Lactato e função renal:Lactato 1,4 mmol/L e creatinina 1,0 mg/dL|Dissecção aguda de aorta tipo B/dissecção aórtica tipo B/dissecção de aorta Stanford B/dissecção tipo B/dissecção da aorta descendente/dissecção de aorta tipo B/dissecção aórtica Stanford B|Síndrome coronariana aguda|Monitorizar, iniciar analgesia e acionar a equipe vascular em caráter emergencial|Instituir terapia anti-impulso com betabloqueador IV se elegível e vigiar perfusão em terapia intensiva|Iniciar trombólise para dor torácica antes de avaliar a aorta',
 context:'Não fiz esforço diferente. O que mudou foi que fiquei sem meu remédio de pressão.',
 background:'Tenho hipertensão há quinze anos.',meds:'Uso losartana. Acabou há quatro dias e ainda não comprei outra caixa.',diet:'Comi como de costume. A dor não começou depois de comer.',
 interview:[
 [/subit|brusc|repentin|de repente|aos poucos|pior momento/,'start','Foi de uma vez, já começou no máximo.'],
 [/irrad|espalh|caminh|local|onde doi|costas|peito/,'kind','Começou no alto das costas e desceu um pouco. Não foi para o braço.'],
 [/intens|escala|zero a dez|0 a 10|nota/,'kind','Nove de dez, nunca senti isso antes.'],
 [/respir|posicao|moviment|alivia|repouso/,'kind','Nem parado melhora. Puxar o ar não muda a dor.'],
 [/desmai|apag|tont/,'other','Não cheguei a apagar. Fiquei enjoado e suei frio.'],
 [/forca|fraqueza|formig|perna|dormenc/,'other','Consigo mexer os braços e as pernas e não sinto formigamento.'],
 [/trauma|batida|acidente|queda/,'history','Não caí nem bati as costas.'],
 [/pressao|hiperten/,'history','Tenho pressão alta e ela ficou sem controle. Na farmácia já chegou a dezoito por dez.'],
 [/falta de ar|dispneia/,'other','Não estou com falta de ar, é a dor que me deixa aflito.'],
 [/cocaina|drogas|estimulante/,'history','Não usei drogas nem estimulantes.']
 ],
 evolution:['Duas horas depois','Com analgesia e controle monitorizado, a dor cedeu. A pressão é de 116/72 mmHg, o pulso de 68 bpm e a diurese está preservada.','O que mudaria a estratégia?','Pulsos simétricos não excluem dissecção. Dor refratária, ruptura ou nova isquemia de órgão exigem reavaliação vascular imediata para intervenção.']
 },
 {
 group:'Cardiologia',
 row:'m1 Vítor Moraes 29 2U|Pontada ao respirar|Começou ontem à noite, uma semana depois de um resfriado|Sinto uma pontada no meio do peito que piora deitado|Estou cansado e ainda tenho um pouco de tosse seca|Não tenho doenças conhecidas e já estava melhor da gripe|118/72 74 16 99 37.2|Consciente, prefere permanecer sentado|Inclinar o tronco para a frente alivia a dor. Palpação da parede não reproduz a queixa. Sem turgência jugular|ECG de 12 derivações:Elevação difusa de ST em várias derivações, com depressão em aVR. Sem distribuição territorial típica|Troponina seriada e PCR:Troponina T ultrassensível de 5 e 5 ng/L em 3 h, abaixo do limite de 14 ng/L do ensaio. Proteína C reativa de 38 mg/L|Pericardite aguda/pericardite|Infarto agudo do miocárdio com supra de ST|Avaliar estabilidade e excluir causas graves de dor torácica, especialmente síndrome coronariana|Avaliar derrame e risco com ecocardiografia e considerar anti-inflamatório e colchicina se elegível|Indicar trombólise apenas pela elevação difusa de ST',
 context:'Fiquei resfriado na semana passada. Já tinha voltado ao trabalho quando veio a dor.',background:'Nunca tive doença crônica nem problema no coração.',meds:'Usei paracetamol no resfriado. Não tomo nada todo dia.',diet:'Estou comendo normalmente. Engolir e comer não mudam a dor.',
 interview:[
 [/posic|deit|sentad|inclin|frente|melhor|alivia/,'kind','Deitar de barriga para cima piora muito. Sentado, inclinado para a frente, alivia.'],
 [/respir|inspir|puxar|tosse/,'kind','Dói mais quando puxo o ar fundo ou quando tusso.'],
 [/irrad|braco|ombro|espalh/,'kind','Às vezes chega perto do ombro esquerdo.'],
 [/intens|nota|escala|0 a 10/,'kind','Deitado chega a sete de dez. Sentado fica em três.'],
 [/falta de ar|cansac|desmaio|palpita/,'other','Evito respirar fundo pela dor. Não perdi o fôlego nem desmaiei.'],
 [/febre|temperatura/,'other','Hoje não tive febre.'],
 [/gripe|resfri|virose|infecc/,'history','Tive coriza e dor de garganta há uma semana. Hoje não tive febre.'],
 [/esforco|escada|exercicio|caminh/,'kind','Começou quando fui dormir. Andar não faz piorar.'],
 [/trauma|batida|queda|operac|cirurg/,'history','Não levei pancada nem fiz cirurgia.']
 ],
 evolution:['Reavaliação em uma semana','Depois do tratamento e da avaliação de risco, a pontada quase desapareceu e a proteína C reativa caiu para 6 mg/L.','Uma troponina normal resolve a dúvida?','A troponina avalia lesão miocárdica. A dor posicional e o padrão difuso do ECG orientam a hipótese pericárdica. Persistência da dor ou aparecimento de dispneia exigem nova avaliação.']
 },
 {
 group:'Clínica médica',
 row:'m1 Renato Luz 39 2U|Tontura ao levantar|O intestino soltou há dois dias e hoje quase caí quando levantei|Estou tonto e fazendo muito pouco xixi|Estou com a boca seca e tive oito evacuações líquidas desde ontem|Voltei de uma excursão e dois amigos também ficaram com diarreia|106/68 103 18 98 36.8|Alerta, mucosas secas, sem edema|Tontura ao ortostatismo, abdome flácido sem defesa e bexiga não palpável|Função renal e eletrólitos:Creatinina 1,8 mg/dL, há duas semanas era 0,9 mg/dL. Ureia 82 mg/dL, sódio 140 mmol/L e potássio 3,6 mmol/L|Urina tipo 1:Densidade 1,030. Sem proteinúria, sangue ou cilindros granulosos|Lesão renal aguda pré-renal/lesão renal aguda pré renal/insuficiência renal aguda pré renal/ira pré renal/lra pré renal/azotemia pré renal/ira por hipovolemia/lra por desidratação|Lesão tubular aguda|Avaliar perfusão e repor volume com cristaloide isotônico conforme tolerância|Medir diurese, reavaliar creatinina e eletrólitos e repor perdas em curso|Prescrever diurético para aumentar o volume urinário antes da reposição',
 context:'Viajei com um grupo e mais duas pessoas estão com diarreia.',background:'Nunca me falaram de doença nos rins nem de doença crônica.',meds:'Não uso remédio de rotina. Não tomei anti-inflamatório.',diet:'Comi num buffet na excursão. Agora só consigo tomar alguns goles de água e beliscar torrada.',
 interview:[
 [/xixi|urin|diurese/,'kind','Hoje cedo saiu só um pouquinho de urina bem escura, sem ardor.'],
 [/sangue|muco|pus|preta/,'other','É só água, não vi sangue nem catarro nas fezes.'],
 [/evacu|vezes|fezes|diarreia/,'other','Fui umas oito vezes ao banheiro desde ontem, sempre bem líquido.'],
 [/vomit|febre|enjoo/,'other','Vomitei duas vezes ontem. Não tive febre.'],
 [/sede|liquido|agua|hidrat/,'other','Estou com sede. Bebi menos de meio litro hoje e nada de soro.'],
 [/posic|levant|deit|tont|desmai/,'kind','Escurece a vista quando levanto. Deitado passa e não cheguei a desmaiar.'],
 [/viag|viaj|contato|outros|alguem/,'history','Sim, voltei de uma excursão. Dois amigos também passaram mal.'],
 [/dor|colica/,'other','Uma cólica fraca antes de ir ao banheiro, depois passa.']
 ],
 evolution:['Após 24 horas','Com reposição das perdas, a tontura passou. A diurese alcançou 1 mL/kg/h e a creatinina caiu de 1,8 para 1,1 mg/dL.','O que sugere recuperação da perfusão?','A melhora da diurese e da creatinina após a reposição favorece um componente pré-renal. Se a oligúria persistisse, seria preciso investigar outras causas, inclusive lesão tubular e obstrução.']
 },
 {
 group:'Endocrinologia',
 row:'f1 Teresa Barreto 62 3E|Sede, fraqueza e constipação|Piorou muito nos últimos quatro dias|Estou tão fraca que preciso de ajuda para levantar|Bebo água toda hora, faço muito xixi e não evacuo há cinco dias|Trato um tumor de mama que se espalhou para os ossos|106/64 103 18 96 36.7|Acordada, orientada, lentificada e com mucosas secas|Fraqueza proximal simétrica e abdome levemente distendido sem defesa|Cálcio e função renal:Cálcio total 14,8 mg/dL, albumina 4,0 g/dL, creatinina 1,6 mg/dL e sódio 143 mmol/L|PTH intacto:4 pg/mL, intervalo de referência de 15 a 65 pg/mL|Hipercalcemia da malignidade/hipercalcemia maligna/hipercalcemia tumoral/hipercalcemia associada ao câncer/hipercalcemia grave/hipercalcemia neoplásica|Hiperparatireoidismo primário|Monitorizar e iniciar hidratação isotônica IV conforme função cardíaca, renal e volemia|Discutir calcitonina de curta duração associada a antirreabsortivo com a equipe oncológica, considerando função renal e metas de cuidado|Atribuir os sintomas apenas ao analgésico e liberar com laxante',
 context:'Precisei usar mais o analgésico por causa da dor nos ossos. Agora meu marido precisa me ajudar a levantar.',background:'Estou em tratamento de câncer de mama com metástases nos ossos.',meds:'Tomo letrozol e uso morfina para dor conforme a receita. Não tomo suplemento de cálcio.',diet:'Perdi o apetite e estou bebendo muita água. Não mudei o consumo de leite.',
 interview:[
 [/cancer|tumor|metast|mama|oncolo/,'history','O tumor começou na mama. Há três meses descobriram que atingiu os ossos.'],
 [/urina|xixi|noite|sede/,'other','Estou acordando quatro vezes à noite para urinar. Fico com sede mesmo depois de beber.'],
 [/evac|fezes|intestino|constip|prisao/,'other','Já são cinco dias sem evacuar. Antes eu ia quase todo dia.'],
 [/sono|sonol|confus|esquec/,'other','Tenho dormido muito. Minha filha percebeu que demoro a responder.'],
 [/morfina|analges|opioid/,'meds','Usei duas doses de resgate da morfina ontem, como a médica orientou.'],
 [/osso|dor|fratura/,'other','Dói na bacia há algum tempo. Não tive queda recente.'],
 [/fraque|forca|andar|lado/,'kind','É nos dois lados, principalmente nas coxas. Não consigo levantar sozinha da cadeira.'],
 [/medo|preocupa|objetivo|desej|prefer/,'fear','Tenho medo de ficar sonolenta demais para conversar com a minha família.']
 ],
 evolution:['Após 24 horas','Sob monitorização e tratamento, o cálcio caiu para 12,9 mg/dL. Teresa consegue se levantar com menos ajuda e quer conversar com a oncologista.','Por que ainda é preciso acompanhar?','O cálcio continua alto. O PTH suprimido direciona a investigação para causas independentes de PTH. A resposta inicial à calcitonina é transitória e o controle sustentado depende do restante do tratamento.']
 },
 {
 group:'Cardiologia',
 row:'f1 Mirela Campos 30 2U|Palpitação que passou|Hoje durou vinte minutos e parou no caminho para cá|Meu coração disparou de uma vez enquanto eu trabalhava e de repente voltou ao normal|Senti o pescoço pulsar e uma tontura leve, sem perder os sentidos|Já aconteceu duas vezes em seis meses. A equipe da ambulância fez um exame durante a crise|116/72 78 16 99 36.5|Confortável e assintomática no momento|Pulsos regulares no exame atual. Sem sinais de congestão ou hipoperfusão|ECG da ambulância durante a crise:Registro anterior à reversão. Taquicardia regular de QRS estreito a cerca de 181 bpm, sem ondas P claramente separadas dos complexos. O mecanismo exato requer correlação|Eletrólitos e TSH:Potássio 4,2 mmol/L, magnésio 1,9 mg/dL e TSH 1,8 mUI/L|Taquicardia supraventricular paroxística/taquicardia paroxística supraventricular/taquicardia supraventricular/tsvp/tpsv/tsv/trn/avnrt/taquicardia por reentrada nodal/taquicardia por reentrada atrioventricular|Taquicardia sinusal relacionada à ansiedade|Verificar estabilidade e ritmo atual e comparar com o registro da crise|Orientar manobras vagais em recorrência estável, sinais de alarme e avaliação com especialista em arritmias|Administrar adenosina agora apesar da reversão espontânea',
 context:'Estava sentada no trabalho, sem fazer esforço. A equipe que veio me buscar conseguiu registrar os batimentos antes de passar.',background:'Nunca recebi diagnóstico de cardiopatia nem problema de tireoide.',meds:'Não tomo remédios de rotina ou para emagrecer.',diet:'Tomei meu café da manhã normal. Não usei energético.',
 interview:[
 [/durou|tempo.*crise|demorou/,'start','Marquei no relógio. Foram vinte minutos hoje.'],
 [/repente|subit|gradual|parou|passou|comecou/,'start','Ligou e desligou de uma vez. Passou sozinho, antes de chegar.'],
 [/regular|ritmo|falha|batia|batimento|frequencia cardiaca/,'kind','Batidas muito rápidas e igualmente espaçadas. O socorrista falou em cento e oitenta.'],
 [/agora|ainda|momento/,'kind','Agora passou por completo.'],
 [/antes|outras vezes|quantas crises|outr[oa]s? episodio/,'history','Esta foi a terceira vez em seis meses. As duas primeiras duraram uns cinco minutos.'],
 [/eletro|ambulanc|registro|ecg/,'history','O socorrista fez o eletro enquanto meu coração ainda estava disparado e trouxe o papel.'],
 [/desmai|dor|falta de ar|tont/,'other','Fiquei meio tonta. Não tive dor no peito, falta de ar ou desmaio.'],
 [/cafe|drog|estimul|energet/,'history','Uma xícara pequena de café por dia. Não uso energético ou estimulante.'],
 [/nervos|ansied|ansios|estress/,'history','Eu estava tranquila. Fiquei assustada só depois que começou.']
 ],
 evolution:['Durante a observação','Em duas horas, o pulso permaneceu regular entre 74 e 82 bpm. Mirela recebeu orientações e foi encaminhada para discutir as recorrências.','Por que a ausculta não acompanha o ECG?','O traçado foi registrado durante a palpitação. A ausculta é da consulta, após reversão espontânea. Início e término abruptos favorecem reentrada, mas o mecanismo não fica comprovado só por esse registro.']
 },
 {
 group:'Clínica médica',
 row:'m1 Raul Ferraz 70 3U|Pouca urina após cirurgia|Operei o intestino há dois dias e desde ontem quase não sai urina|A bolsa da sonda fica quase vazia mesmo depois do soro|Estou sem apetite e um pouco enjoado, mas respiro bem|A equipe contou que minha pressão ficou muito baixa durante a cirurgia|122/74 84 18 97 36.9|Lúcido, ferida operatória limpa e sem sinais de congestão|Sonda pérvia. Sem globo vesical. Diurese de 0,3 mL/kg/h nas últimas 10 horas apesar da correção da pressão e da volemia|Função renal e eletrólitos:Creatinina basal 1,0, ontem 1,8 e hoje 2,7 mg/dL. Potássio 4,9 mmol/L e bicarbonato 21 mmol/L|Microscopia urinária:Cilindros granulosos numerosos. Sem predomínio de hemácias ou leucócitos no conjunto dos campos|Lesão tubular aguda isquêmica/lesão tubular aguda/necrose tubular aguda/nta/ira renal isquêmica/ira intrínseca/lra intrínseca|Azotemia pré-renal por hipovolemia persistente|Reavaliar volemia, perfusão e drenagem urinária e suspender nefrotóxicos evitáveis|Monitorar balanço, potássio e acidose, ajustar medicamentos e discutir com nefrologia indicações de diálise|Repetir grandes bolus de soro até normalizar a creatinina mesmo em euvolemia',
 context:'Fiz cirurgia do intestino. Na recuperação disseram que a pressão tinha caído muito e me deram soro.',background:'Trato a pressão alta. Antes da cirurgia disseram que meus rins funcionavam bem.',meds:'Tomava amlodipino em casa. Aqui a equipe está cuidando dos meus remédios e da dor.',diet:'Ainda estou na dieta líquida que liberaram depois da cirurgia.',
 interview:[
 [/sonda|bolsa|entup|obstru/,'kind','A enfermagem conferiu a sonda e disse que não estava entupida. A bolsa continua quase vazia.'],
 [/quando.*oper|cirurg|operou|operado/,'history','Tiraram um pedaço do intestino há dois dias.'],
 [/pressao|choque|sangrou/,'history','O anestesista me contou que minha pressão ficou bem baixa por um tempo durante a operação.'],
 [/soro|liquido|hidrat/,'history','Recebi soro e a pressão melhorou, mas a quantidade de urina mudou muito pouco.'],
 [/rim|rins|dialise|renal/,'history','Antes de operar meus exames estavam bons. Nunca precisei de diálise.'],
 [/xixi|diurese|urin/,'kind','Desde ontem sai bem pouco pelo tubo. Não vi sangue.'],
 [/falta de ar|incha|edema/,'other','Respiro bem, inclusive deitado. Não percebi inchaço.'],
 [/dor|bexiga|febre/,'other','Só dói perto dos pontos quando me mexo. Não sinto a bexiga cheia nem tive febre.']
 ],
 evolution:['No terceiro dia após a cirurgia','Mesmo com a pressão recuperada, a creatinina chegou a 2,9 mg/dL. A diurese começou a subir. Não houve hipercalemia refratária, edema pulmonar ou acidose grave.','É preciso iniciar diálise pelo valor da creatinina?','A decisão depende das complicações e da tendência clínica. A agressão isquêmica, os cilindros granulosos e a recuperação mais lenta favorecem lesão tubular. A creatinina pode demorar a acompanhar a melhora da diurese.']
 },
 {
 group:'Pneumologia',
 row:'m1 Frederico Prado 65 3A|Fôlego cada vez mais curto|Começou há um ano e piorou devagar|Antes eu subia dois andares sem parar. Agora preciso descansar no primeiro lance|Tenho uma tosse seca insistente, sem febre nem catarro|Fumei por vinte anos e parei há quinze. Trabalhei em escritório|128/76 84 20 95 36.4|Confortável em repouso, discreto baqueteamento digital|Expansão torácica bilateral discretamente reduzida. Sem edema periférico|TC de tórax de alta resolução:Reticulação subpleural, bronquiectasias de tração e faveolamento. Predomínio basal na série completa simulada, sem consolidação focal|Prova de função pulmonar:CVF 64% do previsto, VEF1/CVF 0,86, capacidade pulmonar total 66% e DLCO 48% do previsto. Volumes e difusão abaixo do limite inferior da normalidade|Doença intersticial fibrosante com padrão de PIU/doença pulmonar intersticial fibrosante/fibrose pulmonar/pneumonia intersticial usual/padrão de piu/piu/doença intersticial pulmonar fibrosante|Doença pulmonar obstrutiva crônica com enfisema|Investigar exposições, fármacos, sintomas autoimunes e dessaturação ao esforço|Encaminhar para discussão multidisciplinar de doença intersticial e planejar reabilitação|Tratar como obstrução brônquica isolada e dispensar investigação da fibrose',
 context:'Não mudei de trabalho nem de endereço. Só precisei parar de fazer minhas caminhadas longas.',background:'Nunca tive asma nem recebi diagnóstico de doença reumática.',meds:'Não tomo remédio contínuo. Nunca usei amiodarona nem nitrofurantoína.',diet:'Continuo comendo normalmente e meu peso não mudou.',
 interview:[
 [/passaro|ave\b|aves|pombo|mofo|bolor|poeira|amianto|silica|expos|trabalh/,'history','Eu trabalhava em escritório. Não crio aves, não notei mofo em casa nem trabalhava com poeira de obra.'],
 [/cigar|fum|tabag/,'smoke','Um maço por dia durante vinte anos. Parei há quinze anos.'],
 [/articul|reumat|dedo|raynaud|mancha|pele/,'history','Não tenho juntas inchadas, manchas nem mudança de cor dos dedos com o frio.'],
 [/tosse|catarro|sangue|febre/,'other','É uma tosse seca quase todo dia. Não tive catarro, sangue ou febre.'],
 [/escada|esforco|distanc|caminh|quadra|andando/,'kind','Preciso parar depois de uma quadra ou um lance de escada. Há um ano eu fazia tudo isso direto.'],
 [/repouso|dormir|deitad|acorda|travesseiro/,'kind','Em repouso fico bem e consigo dormir deitado com um travesseiro.'],
 [/inchac|incha|edema|chiado|peito/,'other','Não notei chiado, dor no peito ou pernas inchadas.'],
 [/amiodarona|nitrofurantoina|quimioterap/,'meds','Nunca usei esses remédios.']
 ],
 evolution:['No retorno à pneumologia','Durante a caminhada supervisionada, a saturação caiu de 95% para 86% e recuperou no repouso. A equipe iniciou avaliação da necessidade de oxigênio ao esforço.','O padrão na tomografia define a causa?','O padrão de pneumonia intersticial usual pode ter várias causas. É preciso investigar exposições, medicamentos e doenças autoimunes antes de classificar a fibrose como idiopática.']
 },
 {
 group:'Endocrinologia',
 row:'f1 Dalva Rosa 68 3E|Sede que não passa|Há uma semana, com muita piora desde ontem|Bebo água mas a sede não passa e estou ficando fraca demais para andar|Fiz muito xixi por vários dias e agora está saindo bem menos. Minha vista está embaçada|Tenho diabetes tipo 2 há doze anos. Recebi corticoide recentemente|98/62 113 20 97 36.8|Desidratada, desperta e com respostas lentas|Mucosas muito secas, sem déficit focal ou respiração profunda. Abdome indolor|Glicemia, eletrólitos e função renal:Glicose 792 mg/dL, sódio 146 mmol/L, potássio 4,5 mmol/L e creatinina 1,9 mg/dL. Osmolalidade efetiva calculada de 336 mOsm/kg|Gasometria venosa e cetonemia:pH 7,37, bicarbonato 23 mmol/L e beta-hidroxibutirato 0,8 mmol/L|Estado hiperglicêmico hiperosmolar/estado hiperosmolar hiperglicêmico/síndrome hiperglicêmica hiperosmolar/estado hiperosmolar/ehh/shh/ehhnc/hhs|Cetoacidose diabética|Iniciar suporte monitorizado e hidratação intravenosa isotônica ajustada à perfusão e às comorbidades|Acompanhar osmolalidade, glicose e potássio, investigar o gatilho e introduzir insulina IV conforme protocolo após avaliar volume e potássio|Administrar grande bolus de insulina antes de avaliar hidratação e potássio',
 context:'Recebi um corticoide para uma crise de alergia na pele. Depois disso o aparelho de medir o açúcar começou a mostrar HI.',background:'Tenho diabetes tipo 2 há doze anos.',meds:'Tomo metformina. Terminei cinco dias de prednisona ontem. Não uso insulina em casa.',diet:'Comi pouco desde ontem. Estou tomando água e suco para tentar matar a sede.',
 interview:[
 [/glic|acucar|aparelho|mediu/,'history','Nos últimos dois dias nem apareceu número no aparelho, só as letras HI.'],
 [/cortico|prednisona|esteroide/,'meds','Ontem foi o último dos cinco dias de prednisona para a pele.'],
 [/insulina|metformina/,'meds','Só uso metformina para diabetes. Nunca apliquei insulina em casa.'],
 [/xixi|urin|diurese/,'other','Eu levantava a noite inteira para fazer xixi. Hoje saiu muito pouco e não ardeu.'],
 [/sede|agua|bebe|liquido/,'kind','Estou bebendo o tempo todo e a boca continua seca.'],
 [/febre|tosse|infecc|ardor/,'other','Não tive febre, tosse ou ardência para urinar.'],
 [/vomit|dor|enjoo|falta de ar/,'other','Não vomitei, não tenho dor na barriga e estou respirando bem.'],
 [/visao|vista|enxerg|sonol|confus/,'other','A vista ficou embaçada dos dois lados. Estou com muito sono.']
 ],
 evolution:['Após quatro horas de suporte','A glicemia caiu para 504 mg/dL, o sódio está em 146 mmol/L e a osmolalidade efetiva chegou a 320 mOsm/kg. Dalva está mais atenta.','Por que seguir a osmolalidade?','A queda média foi de 4 mOsm/kg por hora. A recuperação depende da correção gradual da hiperosmolalidade e da hidratação. A glicemia isolada não indica resolução.']
 },
 {
 group:'Neurologia',
 row:'f1 Luísa Brandão 28 2U|Mancha no centro da visão|Percebi há três dias e foi ficando pior|Está embaçado no meio da visão do olho direito e dói quando olho para os lados|Até o vermelho parece desbotado desse lado|Nunca passei por isso e não tive trauma no olho|114/70 74 16 99 36.4|Alerta, sem hiperemia ocular ou secreção|Acuidade corrigida de 20/100 à direita e 20/20 à esquerda. Defeito pupilar aferente relativo à direita e escotoma central|Fundoscopia bilateral:Sem edema papilar exuberante que explique a perda de visão no olho sintomático|Ressonância de órbitas:Hipersinal no nervo óptico direito na sequência sensível a líquido. Na série simulada complementar há realce do segmento intraorbitário, sem massa compressiva|Neurite óptica direita/neurite óptica/neurite retrobulbar/neurite do nervo óptico/neurite optica retrobulbar|Neuropatia óptica isquêmica anterior|Organizar avaliação oftalmológica e neurológica urgente e documentar função visual|Investigar causas inflamatórias e desmielinizantes, avaliar encéfalo e discutir tratamento com especialistas|Aguardar a consulta de rotina porque o fundo de olho não mostra edema importante',
 context:'No trabalho achei que era um problema na tela. Quando tampei um olho de cada vez, percebi a diferença.',background:'Não tenho doença conhecida nem episódio neurológico anterior.',meds:'Não uso medicação contínua nem colírios.',diet:'Não mudei a alimentação e não faço dieta restritiva.',
 interview:[
 [/qual olho|qual lado|direit|esquerd|ambos|dois olhos|tamp/,'kind','Só o direito. Quando tampo o direito enxergo bem.'],
 [/mex|mov|olhar|dor|doi|dolor/,'kind','Dói atrás do olho direito quando mexo os olhos. Parada quase não sinto.'],
 [/vermelh[oa].*parece|\bcor\b|cores|desbot|tonalida/,'other','O vermelho fica parecendo rosa quando olho só com o direito.'],
 [/mancha|centro|campo|perifer|embac|visao|enxerg|vista/,'kind','A mancha fica bem no meio. Consigo perceber as coisas pelos cantos.'],
 [/clar[aã]o|luzes|flash|cortina|mosca/,'other','Não vi luzes, moscas voando nem uma cortina descendo.'],
 [/dupla|formig|dormenc|fraqueza|equilibr/,'other','Não vejo dobrado e não tive perda de força ou formigamento.'],
 [/trauma|pancada|machuc|lente|cirurg/,'history','Não machuquei o olho, não fiz cirurgia e não uso lente de contato.'],
 [/antes|outra vez|episodio/,'history','É a primeira vez que minha visão muda assim.']
 ],
 evolution:['Na revisão em três semanas','Após acompanhamento especializado, a visão à direita passou de 20/100 para 20/40. A percepção de vermelho ainda difere entre os olhos.','Por que a fundoscopia pode enganar?','Uma lesão atrás do globo pode preservar o aspecto do disco óptico no início. Dor à movimentação, perda de cor e assimetria pupilar ajudam a localizar o processo. Um episódio isolado não permite presumir esclerose múltipla.']
 },
 {
 group:'Clínica médica',
 row:'m1 Mauro Tanaka 73 2U|Instabilidade ao caminhar|Estou assim há cinco dias, logo depois que busquei meus comprimidos|Ando meio desequilibrado, como se pisasse em espuma|Estou sem apetite e fraco, sem desmaio nem dor de cabeça|Trato pressão alta. Recebi uma caixa nova e continuei usando a antiga|118/70 67 16 98 36.5|Orientado e colaborativo, sem edema ou sinais evidentes de desidratação|Marcha cautelosa, força simétrica, sem dismetria ou déficit focal. Sem hipotensão ortostática|Sódio e osmolalidade plasmática:Sódio 126 mmol/L, glicose 96 mg/dL, osmolalidade medida 264 mOsm/kg, potássio 3,3 mmol/L e creatinina 0,9 mg/dL|Conciliação dos medicamentos:Duas caixas de marcas diferentes contêm hidroclorotiazida de 25 mg. O paciente tomou um comprimido de cada por sete dias. Sódio prévio de 139 mmol/L|Hiponatremia associada a tiazídico/hiponatremia induzida por tiazídico/hiponatremia por hidroclorotiazida/hiponatremia hipotônica/hiponatremia por diurético/hiponatremia tiazídica/hiponatremia por tiazídico/hiponatremia por tiazídicos|Síndrome de secreção inapropriada de hormônio antidiurético|Suspender o tiazídico e avaliar gravidade neurológica, risco de quedas e volemia em observação|Monitorar sódio, diurese e potássio, evitar correção rápida e confirmar o esquema com o paciente usando as embalagens|Normalizar o sódio em poucas horas sem dosagens de controle',
 context:'Na farmácia trocaram a caixa do comprimido. Como a nova é de outra cor, achei que era para tomar junto com a antiga.',background:'Tenho pressão alta há alguns anos. Nunca me falaram de doença nos rins.',meds:'Estou tomando um comprimido de cada caixa de manhã. Trouxe as duas porque não enxergo bem as letras pequenas.',diet:'Quase só tenho comido torrada e chá. Estou bebendo uns três litros de água por dia porque achei que ajudava.',
 interview:[
 [/caixa|embal|marca|comprim|hidrocloro|dose|diuretic|troca|duplic/,'meds','Há uma semana tomo um de cada caixa de manhã. As caixas são diferentes e não entendi que era para substituir.'],
 [/leitura|ler\b|letras|entendeu|receita|orientaram/,'history','Tenho dificuldade com as letras pequenas. Se me mostrar nas caixas, consigo repetir como vou tomar.'],
 [/agua|cha\b|liquido|sede/,'history','Estou tomando uns três litros de água por dia, mesmo sem sede.'],
 [/gira|tont|vertig|andar|caminh|equilibr/,'kind','Não sinto o quarto rodar. Fico inseguro quando dou os primeiros passos.'],
 [/queda|caiu|desmai|convuls|confus/,'other','Quase caí no banheiro. Não apaguei nem tive convulsão.'],
 [/vomit|diarreia|febre|enjoo/,'other','Não vomitei, não tive diarreia nem febre.'],
 [/braco|fala|forca|lado|rosto/,'other','É uma fraqueza geral. A fala está normal e mexo igual os dois lados.'],
 [/mora|sozinho|ajuda|familia/,'history','Moro com minha esposa. Posso pedir para ela conferir os remédios comigo.']
 ],
 evolution:['Após 24 horas de observação','O sódio passou de 126 para 131 mmol/L, com melhora da marcha. Mauro apontou qual caixa foi suspensa e explicou com as próprias palavras o novo esquema.','Por que conferir as duas embalagens?','O mesmo princípio ativo apareceu com apresentações diferentes. A retirada do tiazídico pode aumentar rapidamente a eliminação de água, por isso a evolução do sódio e a diurese precisam ser acompanhadas.']
 }
 ]
 const references=[
  "https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2022/11/01/12/21/2022-Guideline-on-Aortic-Disease-2-gl-ad",
  "https://www.escardio.org/communities/councils/cardiology-practice/education/cardiopractice/tip-and-tricks-for-acute-pericarditis/",
  "https://www.msdmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki",
  "https://www.endocrine.org/clinical-practice-guidelines/hypercalcemia",
  "https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/reentrant-paroxysmal-supraventricular-tachycardias-svt?media=print",
  "https://www.msdmanuals.com/professional/nephrology/tubulointerstitial-diseases/acute-tubular-necrosis-atn",
  "https://www.msdmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/idiopathic-pulmonary-fibrosis-ipf",
  "https://pubmed.ncbi.nlm.nih.gov/39052901/",
  "https://www.msdmanuals.com/pt/profissional/dist%C3%BArbios-oftalmol%C3%B3gicos/dist%C3%BArbios-do-nervo-%C3%B3ptico/neurite-%C3%B3ptica",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC4854958/"
]
 stations.forEach((item,index)=>novos.push({
  ...item,url:references[index],
  interview:item.interview.map(([pattern,tag,text])=>({pattern,tag,text}))
 }))
})()
