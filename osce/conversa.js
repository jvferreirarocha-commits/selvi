// Roteiros fictícios. Os identificadores são estáveis, independentemente da ordem do sorteio.
// [pergunta, critério, fala opcional]. Sem fala, consultar o relato do próprio paciente.
const intimacy=/\b(sex\w*|transou|transa|transar|relac(?:ao|oes)(?: intimas?| recentes?| nos| nas| ontem| com| sem|$)|vida intima|contato intimo|parceir[oa]|camisinha|preservativo|protecao|ist|dst)\b/
const accident=/\b(trauma|pancada|batid|bateu|machuc|queda|caiu|lesao|chute|bolada|golpe|torceu|torcao|acidente|bat[eiu]r|atingid)/
const unusual=/\b(diferente|fora (?:do (?:normal|comum|habitual)|da rotina)|algo novo|alguma novidade|fez ontem|aconteceu ontem|dia anterior|ontem (?:fez|aconteceu)|saiu da rotina)\b/
const activity=/\b(moviment|esforc|mexeu|exerc|esport|trein|academia|levantou peso|pegou peso|atividade fisica|brusc|abrupt|mau jeito|jeito errado)/
const urine=/\b(urin|xixi|mij|disuri|ardencia|arde |ardor|queima ao|banheiro|miccao)/
const moreSymptoms=/\b(que mais|algo mais|mais (?:algum|algo|sintoma|o que|que|outr|sente|coisa)|outros? (?:sintoma|sinal|incomodo)|outra (?:coisa|queixa|dor)|alem d|associad|acompanha |junto com|so isso|so (?:a |essa )?dor|sintomas? a mais)/
const scenes={
 p01:[[unusual,'effort','Ontem foi um dia normal. Hoje a dor veio quando subi a escada do prédio.']],
 p02:[[/levanta|de pe|posicao|sentad|deita|visao|tontur/,'kind'],[/mudou|dose|diureti/,'meds'],[/palpita|peito|coracao dispar/,'other']],
 p03:[[/inch|edema|perna|ganh|peso/,'other'],[/furosem|diuretic|parou|faltou/,'meds'],[/deitad|ortopne|sufoc/,'detail']],
 p04:[[/agulha|coleta|medo|sangue|gatilho/,'kind'],[/antes de|enjo|calor|acord|voltou/,'other'],[accident,'other','Não bati a cabeça nem me machuquei.']],
 p05:[[/caminh|esforco|ladeira|aliv|escada|parar/,'kind'],[/agora|repouso/,'other'],[/aperto|carater|tipo de dor/,'kind','É um aperto no peito quando subo a ladeira.']],
 p06:[[/quanto deu|valor|farmacia|aferi/,'kind'],[/tontura|vista|visao|cefaleia|cabeca|peito|falta de ar/,'other'],[/famil|mae/,'history']],
 p07:[[/chiado|chiar|gatilho|poeira|fumaca|limp|deposito|inalou/,'kind','Comecei a chiar quando limpei um depósito com muita poeira.'],[/bombinha|inalador|rinite/,'history'],[/tosse|catarro|falar/,'other']],
 p08:[[/catarro|secrecao|tosse|produtiva/,'kind'],[/subir|escad|falta de ar|cansac|dispne/,'other'],[/fum|tabag|cigar/,'smoke']],
 p09:[[/\bcor\b|secrecao|produtiva|tosse|catarro/,'kind'],[/respir|inspir|pontada|lado|peito/,'other'],[/febre|temperatura/,'other','Tenho tido febre junto com a tosse.']],
 p10:[[/perna|inch|edema|panturr|falta de ar/,'other'],[/pilula|oper|joelh|cirurg|anticoncep/,'history'],[/respir|inspir|fisgada/,'kind']],
 p11:[[/contato|tubercul|conviv|alguem|tb\b/,'history'],[/peso|suor|suando|sudore|emagrec|noite/,'other'],[/tosse|catarro/,'kind']],
 p12:[[/barulho|fotofobia|claridade|luz\b|som alto|enjoo/,'other'],[/frequencia|vezes|crises por/,'history','Costuma acontecer uma vez por mês.'],[/lateja|puls|lado|andar/,'kind']],
 p13:[[/ultima vez|ultima hora|viu|presenciou|sozinh/,'detail'],[/perna|andar/,'other'],[/braco|lado|forca/,'kind'],[/anticoag|afinar o sangue/,'meds']],
 p14:[[/nuca|pescoc|rigid|cabeca/,'kind'],[/luz|vomit|clarid/,'other'],[/mora|moradia|contato/,'history'],[/febre/,'other','Também estou com febre.']],
 p15:[[/olho|boca|face|sorrir|rosto/,'kind'],[/paladar|gosto|forca|braco|fraqueza/,'other'],[/antes|outra vez/,'history']],
 p16:[[/virar|cabeca|posicao|cama|deita|gira/,'kind'],[/zumb|ouvido|audic|escuta|enjoo/,'other']],
 p17:[[urine,'other'],[/sede|agua|liquido/,'kind'],[/famil|diabet/,'history']],
 p18:[[/sede|vomit|beber|agua|liquido/,'kind','Estou com muita sede, mas vomito até a água.'],[urine,'other'],[/respir|barriga|abdom/,'other'],[/insulina|diabet/,'history']],
 p19:[[/peso|intestino|engord|evacua|constipa/,'other'],[/frio|calor|temperatura/,'kind'],[/famil|tireoide/,'history']],
 p20:[[/calor|palpita|coracao|suor|suando/,'other'],[/apetite|peso|fome|emagrec/,'kind'],[/suplement|gravidez/,'history']],
 p21:[[/comeu|comida|jejum|refeicao|almoc|aliment|insulina/,'history'],[/engolir|fraqueza/,'other'],[/suor|suando|sudore/,'other','Estou suando e tremendo.']],
 p22:[[/deitar|refeicao|jantar|comer|azia|posicao/,'kind'],[/acido|amargo|gosto|regurg/,'other']],
 p23:[[/irrad|espalh|costas|local|onde/,'kind','Começa na boca do estômago e vai até as costas.'],[/pedra|calculo|vesicul/,'history'],[/vomit|quantas vezes/,'other']],
 p24:[[/gluten|pao|trigo|famil|irma/,'history'],[/peso|anemia|emagrec/,'other'],[/gases|diarreia/,'kind']],
 p25:[[/viajou|viajar|viajem|viagem/,'detail'],[/quantas|evacua|muco|sangue|diarreia|fezes/,'kind'],[/vontade|urgenc|tenesmo/,'other'],[/antibiotico/,'history']],
 p26:[[/jejum|comer|refeicao|alimenta|estomago/,'kind'],[/noite|acorda/,'other'],[/ulcera|ibuprofeno|anti inflam/,'history']],
 p27:[[/migrou|mudou|umbigo|lado|local|onde/,'kind'],[/apetite|fome|comer|enjoo/,'other'],[/febre/,'other','Senti febre depois que começou a dor.']],
 p28:[[/comida|comer|refeicao|gordur|fritura|alimenta/,'kind'],[/amarel|icter|enjoo|febre/,'other'],[/antes|outras vezes/,'history']],
 p29:[[/gases|vomit|evacua|verde|cor do/,'other'],[/inch|distens|ondas|colica/,'kind']],
 p30:[[/intestino|evacua|constipa|febre|fezes/,'other'],[/diverticul/,'history'],[/lado|local|onde/,'kind']],
 p31:[[/peso|esforco|tosse|deita|aparece/,'kind'],[/profiss|trabalh|operou/,'history'],[/onde|lado|virilha/,'kind','O caroço é na virilha direita.']],
 p32:[[/corrimento|costas|lombar|febre|secrecao/,'other'],[intimacy,'history','Tive relação há alguns dias, com camisinha.'],[urine,'kind']],
 p33:[[intimacy,'history','Não tive relação nos últimos dias.'],[/calafrio|enjoo|vomit|nausea/,'other'],[/infecc|gesta|gravid/,'history'],[/febre/,'other','Tive febre e calafrios.'],[urine,'kind']],
 p34:[[/sangue|rosad|\bcor\b|hematur|febre|enjoo/,'other'],[/pedra|calculo|antes/,'history'],[/irrad|virilha|lado|onde/,'kind','Começou na lombar direita e desce até a virilha.']],
 p35:[[/noite|acorda|sangue|hematur|dor ao urinar/,'other'],[/sonda|cateter/,'history'],[/jato|demora|forca/,'kind'],[urine,'kind']],
 p36:[
  [/camisinha|preservativo|protecao|protegid/,'history','Usei camisinha na última vez.'],
  [/\b(ist|dst)\b|infeccao sexual/,'history','Nunca me disseram que eu tivesse uma infecção sexualmente transmissível.'],
  [intimacy,'history','Não nos últimos dias. Minha última relação foi há umas três semanas, com camisinha.'],
  [/rox|azul|arroxe|violace|vermelh|escurec|hematoma|mancha|coloracao|\bcor\b/,'other','Não vi nenhuma mancha roxa nem mudança de cor.'],
  [/inch|edema|tamanho|aumentou/,'other','Não consegui perceber se inchou. Dói muito quando encosto.'],
  [/alto|subiu|elevad|posicao dele|mais em cima|lugar dele/,'other','O esquerdo parece mais alto que o outro.'],
  [/corrimento|secrecao|pus|ferida/,'other','Não notei secreção nem feridas.'],
  [urine,'other','Fiz xixi normalmente, sem ardência e sem sangue.'],
  [/febre|calafrio/,'other','Não percebi febre nem calafrios.'],
  [/vomit|enjo|nause|quantas vezes/,'other','Enjoei e vomitei uma vez depois que a dor começou.'],
  [/irrad|espalh|outr[oa] (?:parte|lugar|local)|virilha|barriga|abdom/,'kind','A dor fica no testículo esquerdo. Não senti em outro lugar.'],
  [/melhor|alivi|passa|continu|constante|pior|repous|encost|tocar/,'kind','A dor não passou. Dói ainda mais quando encosto.'],
  [/intens|escala|nota|quanto doi|a 10|a dez/,'kind','Uns nove de dez. Está muito difícil aguentar.'],
  [accident,'history','Não caí, não levei pancada nem machuquei a região.'],
  [activity,'history','Não fiz nenhum movimento brusco nem esforço. Eu estava dormindo e acordei com a dor.'],
  [unusual,'history','Ontem foi um dia normal. Fui dormir bem, sem dor.'],
  [/estava fazendo|dormindo|acordou|de repente|subit|repentino|aos poucos|gradual/,'start','Foi de repente. Acordei com essa dor há mais ou menos uma hora.'],
  [/antes|outra vez|primeira vez|ja (?:teve|sentiu|aconteceu)|parecid/,'history','É a primeira vez que sinto uma dor assim.'],
  [/cirurg|operou|operado/,'history','Nunca fiz cirurgia nessa região.'],
  [/doenca|comorb|saude|antecedent/,'history','Não tenho nenhuma doença que eu saiba.'],
  [/remedio|tomou|analges|medica/,'meds','Não uso remédios no dia a dia e não tomei nada para a dor.'],
  [/lado|testicul|escrot|bolas?\b|onde doi/,'kind']
 ],
 p37:[[/grav|teste|gesta/,'history'],[/sangue|\bcor\b|tontura|sangra/,'other'],[/menstru|atras|dum\b/,'start'],[intimacy,'history','Sim, tive relações sem preservativo.']],
 p38:[[intimacy,'history','Não tive relação nos últimos dias.'],[/semanas|pre natal|gesta|pressao|gravid/,'history'],[/visao|vista|luz|enxerga/,'kind'],[/estomago|barriga|abdom/,'other']],
 p39:[[/camisinha|preservativo|protegida|protecao/,'history','Não usamos camisinha e não sei se meu parceiro tem sintomas.'],[/corrimento|\bcor\b|secrecao|cheiro|febre/,'other'],[/doi.*relac|durante|na relacao|dispareunia/,'kind'],[intimacy,'history','Sim, tenho um parceiro novo e tivemos relação sem camisinha.']],
 p40:[[/relac|sex|evacuar|intestino/,'other'],[/menstru|ciclo|colica/,'kind'],[/hormon|pilula/,'history']],
 p41:[[intimacy,'history','Não tive relações nas últimas semanas.'],[/ciclo|menstru|intervalo|regular/,'kind'],[/espinha|acne|queixo/,'other'],[/pilula|hormon/,'history']],
 p42:[[/vermelh|febre|inch|quente|cor\b/,'other'],[/toque|encost|andar|lencol/,'kind'],[/diuretic|antes|outra vez/,'history'],[accident,'history','Não bati o dedo nem torci o pé.']],
 p43:[[/rigidez|manha|tempo demora|fechar/,'kind'],[/inch|edema|punho|cansac/,'other'],[/famil|mae|reumat/,'history']],
 p44:[[/escada|esforco|andando|caminha|repouso|fim do dia/,'kind'],[/rigid|manha|travado/,'other'],[accident,'detail']],
 p45:[[/dedos|formig|dormenc|noite/,'kind'],[/sacud|mexer|mindinho|aliv/,'other'],[/trabalha|profiss|repetitiv/,'history']],
 p46:[[/exerc|repouso|moviment|atividade|descanso/,'kind'],[/noite|acorda|madrugada/,'other'],[/famil|pai/,'history']],
 p47:[[/gelo|apetite|vontade|sangue/,'other'],[/anti inflam|ibuprofeno/,'meds'],[/esforco|caminh|cansac/,'kind']],
 p48:[[/vitamin|suplement/,'history'],[/lingua|equilibrio|cansac/,'other'],[/dormenc|formiga|andar|sensacao/,'kind']],
 p49:[[/durou|quanto tempo.*(?:voo|viagem)|quantas horas/,'history'],[/peito|falta de ar|respira|dispne/,'other'],[/voo|viajou|sentad|parad|imov/,'detail'],[/inch|edema|lado|qual perna/,'kind','É a panturrilha direita. Ela inchou e está doendo.']],
 p50:[[/bolha|vesicula|desde quando/,'start'],[/catapora|varicela/,'history'],[/tocar|roupa|olho/,'other'],[/ardencia|queima|costas/,'kind']],
 p51:[[/lado|quente|\bcor\b|vermelh|inch/,'kind','É na canela esquerda. Ficou vermelha, quente e dolorida.'],[/febre|bolhas/,'other'],[/entre os dedos|micose|porta de entrada/,'detail']]
}

function cleanQuestion(raw){
 const fixes={vcs:'voces',mto:'muito',tbem:'tambem',aq:'aqui',qntas:'quantas',qnts:'quantos',antecedentees:'antecedentes',historio:'historico',remdeio:'remedio',medicmento:'medicamento',sintma:'sintoma',sintmas:'sintomas',vc:'voce',vce:'voce',sr:'senhor',sra:'senhora',q:'que',oq:'o que',oque:'o que',quew:'que',ta:'esta',tava:'estava',pra:'para',qto:'quanto',qnt:'quanto',qnto:'quanto',qdo:'quando',qd:'quando',dps:'depois',tb:'tambem',tbm:'tambem',alg:'algum',hj:'hoje',icomecar:'comecar',abruto:'abrupto',abrubto:'abrupto',relasao:'relacao',relacoa:'relacao',semtindo:'sentindo',sintindo:'sentindo',sintomass:'sintomas',cmg:'comigo'}
 return norm(raw).replace(/\btrata (?:lo|la)\b/g,"tratar voce").replace(/\b[a-z]+\b/g,k=>Object.hasOwn(fixes,k)?fixes[k]:k)
  .replace(/\b(?:(?:o|a) )?(?:senhor|senhora|sr|sra)\b/g,'voce')
  .replace(/\b(?:quando|em que momento) (?:a |o )?voce (?:percebeu|notou|reparou|sentiu) (?:isso|isto|os primeiros sintomas|pela primeira vez)\b/g,'quando notou isso')
  .replace(/\b(?:reacoes|reacao) (?:a |ao |aos |com |de )(?:algum |alguma )?(?:remedio|medicamento|medicacao|farmaco)s?\b/g,'alergia a medicamento')
  .replace(/\b(?:o que (?:o |a |te |lhe |voce )?(?:fez|levou|motivou) (?:a )?(?:vir|procurar|buscar) (?:aqui|atendimento|ajuda|o hospital)|por que (?:voce )?veio aqui)\b/g,'o que te trouxe aqui')
  .replace(/\b(?:0|zero|um|1) (?:ate|a) (?:dez|10)\b/g,'0 a 10')
  .replace(/\b(?:falta d ar|falta de ar|ar faltando|sem folego)\b/g,'falta de ar')
  .replace(/\b(?:inxa|inchass|inchaco|inchasso|inchaso)\b/g,'inchaco')
  .replace(/\b(?:sintomas? a mais|que outra coisa)\b/g,'o que mais')
  .replace(/\b(?:ha qto tempo|a quanto tempo|faz qnt tempo)\b/g,'ha quanto tempo')
  .replace(/\b(?:piora com alguma coisa|o que faz piorar)\b/g,'o que piora')
  .replace(/\b(?:transpiracao|sudorese)\b/g,'suor')
  .replace(/\b(?:fez coco|fazer coco|defecou)\b/g,'evacuou').replace(/\b(?:mijar|fazer xixi)\b/g,'urinar')
  .replace(/\b(?:sintindo|sentidno|sentino)\b/g,'sentindo').replace(/\b(?:comessou|comesou|comeocu)\b/g,'comecou')
  .replace(/\b(?:atendim+e+n+t+o+|atendimeto|atendiemnto|atendimnto|atendimemto|atendiimento|atendimneto|atendmento|atendinento|atendimebto)\b/g,'atendimento')
  .replace(/\b(?:inicar|iniicar|incii?ar|inicair|inciciar|incar)\b/g,'iniciar')
  .replace(/\b(?:alimentacoa|alimetacao|alimenatcao|alimantacao|alimentassao|alimentaao)\b/g,'alimentacao')
  .replace(/\b(?:medicacoa|medicassao|medicaao)\b/g,'medicacao').replace(/\b(?:tontuera|tontora)\b/g,'tontura')
  .replace(/\b(?:vomitu|vomitoou|vomitoo)\b/g,'vomitou').replace(/\b(?:relacao se[xs]ual|relacao sexuall)\b/g,'relacao sexual')
  .replace(/\b(?:remedios?|medicamentos?) (?:de rotina|todo dia|diariamente)\b/g,'remedio de uso continuo')
}
// Hábitos e exposições são diferentes de perguntar se uma refeição piora a dor.
const dietContext=/\b(?:alimentacao|habitos? alimentares?|rotina alimentar|dieta|comendo|se aliment(?:a|ando|ado|ava|ou)|tem comido|refeicoes|cardapio|rotina de (?:alimentacao|refeicoes)|comeu (?:algo |alguma coisa )?(?:que |a que )?nao (?:costuma|esta acostumad[ao])|comeu (?:bem|normalmente)|(?:anda |vem )?pulando refeicoes|o que (?:voce )?(?:anda |tem |costuma )?(?:comer|come|comeu|comido)|pulou (?:alguma |o )?(?:refeicao|almoco|jantar)|(?:comeu|ingeriu|comida|alimento|refeicao|comido|comer) (?:alguma coisa |algo |nada |de |algum alimento |algum |alguma )?(?:de )?(?:estranh\w*|nov\w*|diferente|fora|suspeit\w*|estragad\w*|incomum)|mudou (?:o que|a forma de) (?:come|comer))\b/
function asksDiet(t){
 if(/\b(?:alimentacao|dieta|cardapio|habitos alimentares|refeicoes) (?:mudou|mudaram|tem mudado|esta diferente|ficou irregular) (?:desde|com|depois|antes|apos)\b/.test(t))return true
 return dietContext.test(t)&&!/\b(?:alerg\w*|intoler\w*|pior\w*|melhor\w*|alivi\w*|dor|relacao com|depois d\w*|apos|quando|ao comer|vomit\w*|diarreia|engol\w*|tratamento|recomend\w*|prescrev\w*|deve|precisa|sugiro|evite|oriento|mantenha|faca|favorit\w*|preferid\w*|diagnostico|nao vou perguntar|nao perguntei|para que|para quem|significa|se (?:eu|ele|ela)|definicao)\b/.test(t)
}
function dietaryFact(c){
 if(c.id==='p01')return ['life',lines.find(([k])=>k==='life')[2]]
 const text=dietNotes[c.id]
 if(text)return ['history',text]
}
// Uma apresentação e uma explicação do plano podem vir em turnos distintos.
const startsCare=/\b(?:vou|irei|vamos|vim|estou aqui para) (?:te |lhe )?(?:iniciar|comecar|fazer|realizar|conduzir|acompanhar|dar inicio a) (?:o |a |seu |sua |o seu |a sua )?(?:atendimento|consulta|avaliacao)\b|\b(?:vou|irei) (?:te |lhe )?atender\b|\b(?:responsavel (?:pelo|pela)|quem vai (?:te )?atender)/
const explainsPlan=/\b(?:vou|vamos|irei|iremos|pretendo|quero|precisamos|a gente vai) (?:agora |primeiro |te |lhe |comecar a )*(?:(?:iniciar|comecar|fazer|dar inicio a|propor|indicar|definir|montar|preparar|ajustar|planejar|escolher) (?:um |uma |o |a |seu |sua |o seu |a sua )?(?:tratamento|plano|medicacao|terapia|investigacao|algumas perguntas|exames?)|(?:pedir|solicitar|realizar|coletar) (?:alguns |uns |os |um |uma )?(?:exames?|teste|eletro|sangue|ultrassom|tomografia|radiografia)|explicar|orientar|cuidar de voce|ajudar|encaminhar|tratar|conversar sobre|verificar (?:a |sua |os )?(?:pressao|sinais vitais))\b|\b(?:o proximo passo|a proxima etapa|nosso plano) (?:e|sera) /
const deniesCare=/\b(?:nao|nunca|nem) (?:vou|vamos|irei|iremos|pretendo|quero|precisamos|sou|posso|quero que)\b/
// Compatibiliza a evidência exibida com os critérios da fala, sem somar a mesma habilidade duas vezes.
function evidenceFor(messages,keys){
 const wanted=keys.split(' ')
 const lines=messages.filter(m=>m.tags.some(k=>wanted.includes(k))).map(m=>m.q)
 return [...new Set(lines)].slice(0,2).join('” · “')
}
novos.forEach((v,i)=>{
 const key='p'+(i+52)
 interviews[key]=v.interview
 medicationHistory[key]=v.meds
 dietNotes[key]=v.diet
})
const routineAnswers={
 p01:'Ontem segui minha rotina. Hoje a dor veio quando subi a escada do prédio.',
 p02:'Mudaram a dose do meu remédio de pressão há dez dias.',
 p03:'Fiquei sem a furosemida que costumo tomar.',
 p04:'Fui fazer uma coleta de sangue. Passo mal quando vejo a agulha.',
 p05:'Nada fora da rotina. O aperto aparece na subida da ladeira.',
 p07:'Hoje limpei um depósito cheio de poeira e não estava com a bombinha.',
 p10:'Operei o joelho há dez dias.',
 p11:'Não fiz nada diferente recentemente. Já morei com uma pessoa que tratou tuberculose.',
 p14:'Tenho ficado no alojamento de sempre.',
 p18:'Fiquei sem insulina.',
 p21:'Apliquei a insulina como de costume, mas não almocei.',
 p22:'Tenho jantado tarde, como de costume.',
 p24:'Não mudei o que como. Continuo comendo alimentos com glúten.',
 p25:'Não me lembro de nada fora da rotina. Não tomei antibiótico recentemente.',
 p31:'Trabalho com mudanças e levanto peso com frequência.',
 p32:'Tive relação há alguns dias, com camisinha.',
 p36:'Ontem foi um dia normal. Não fiz esforço diferente nem levei pancada. Fui dormir sem dor.',
 p37:'Fiz um teste de gravidez em casa e deu positivo.',
 p39:'Estou com um parceiro novo. Tivemos relação sem camisinha.',
 p42:'Ontem fui a um churrasco e tomei cerveja.',
 p45:'Continuo trabalhando como costureira, fazendo muitos movimentos com as mãos.',
 p47:'Tenho tomado ibuprofeno com frequência para as dores na coluna.',
 p48:'Parei de tomar as vitaminas que usava depois da cirurgia do estômago.',
 p49:'Não fiz esforço diferente nem machuquei a perna. Voltei há três dias de um voo de 14 horas.',
 p51:'Não lembro de nenhum machucado novo, mas tenho frieira entre os dedos.'
}
const priorConditions={
 p02:'Tenho pressão alta. O médico aumentou meu diurético há dez dias.',
 p03:'Trato o coração há algum tempo. Fiquei sem a furosemida.',
 p05:'Tenho pressão alta e tomo anlodipino.',
 p07:'Tenho rinite e já precisei usar bombinha.',
 p10:'Fiz uma cirurgia no joelho há dez dias. Não tenho outra doença conhecida.',
 p13:'Tenho pressão alta, tomo losartana.',
 p18:'Tenho diabetes tipo 1 e uso insulina.',
 p21:'Tenho diabetes e uso insulina.',
 p23:'Já me disseram que tenho pedras na vesícula.',
 p26:'Já tratei uma úlcera.',
 p29:'Já operei a barriga. Uso losartana.',
 p30:'Já me disseram que tenho divertículos.',
 p33:'Já tive infecção urinária.',
 p34:'Já tive pedra no rim antes.',
 p42:'Trato a pressão e já tive uma crise parecida.',
 p44:'Tenho pressão alta e uso losartana.',
 p48:'Fiz uma cirurgia no estômago e precisei tomar vitaminas.',
 p49:'Não tenho uma doença crônica que eu saiba. Nunca tive trombose antes.',
 p50:'Tenho pressão alta. Também tive catapora quando era criança.',
 p51:'Tenho frieira entre os dedos do pé.'
}
const focusedReplies={
 p49:[
  [/^e? ?(?:quando|quando foi|quando voltou|ha quanto tempo|quanto tempo depois)$/, 'history','Cheguei há três dias. Comecei a sentir a perna no dia seguinte.'],
  [/quanto.*(?:tempo|hora).*(?:sentad|parad)|levantou|mexeu a perna|caminhou no aviao/,'history','Só me levantei uma vez durante as 14 horas de voo.'],
  [/batida|trauma|machuc|lesao|pancada|esforco|treinou/,'history','Não me machuquei nem fiz esforço fora do normal.'],
  [/coloracao|vermelh|rox[ao]|quente|mudou de cor/,'other','Parece um pouco mais quente que a outra. Não percebi que tenha ficado roxa.']
 ],
 p52:[
  [/menstru|ultima regra|dum\b/,'history','Minha última menstruação começou há quatro semanas.'],
  [/gravid|gesta|atraso|preservativo|relacao sexual/,'history','Acho difícil, porque usamos camisinha, mas ainda não fiz um teste.'],
  [/perdeu.*apetite|apetite|fome|comer/,'other','Perdi o apetite depois que a dor começou.'],
  [/escala|nota|a 10|intens/,'kind','Uns sete de dez agora. Está mais forte do que no começo.'],
  [/irrad|espalh|desce|vai para/,'kind','Fica na parte de baixo da barriga, do lado direito. Não sinto a dor nas costas.'],
  [/febre|temperatura/,'other','Me senti quente, mas não medi a temperatura em casa.'],
  [/sangr|corrimento/,'other','Não tive sangramento nem corrimento.'],
  [/enjoo|nausea|vomit/,'other','Estou enjoada, mas não vomitei.']
 ]
}
novos.forEach((v,i)=>{if(v.background)priorConditions['p'+(i+52)]=v.background})
const routineQuestion=/\b(?:(?:fez|fazia|faz|feito|fazendo|praticou|teve|aconteceu|houve|rolou|realizou|passou por|notou) (?:algo |alguma coisa |alguma atividade |algum esforco |nada |algum movimento |algum evento |um exercicio |alguma tarefa |algum exercicio |algum tipo de atividade )?(?:de )?(?:diferente|incomum|novo|nova|fora (?:do (?:normal|comum|habitual)|da rotina))|(?:algo|alguma coisa|alguma atividade) (?:de )?(?:diferente|fora da rotina|incomum) (?:nos|nesses|nestes|ontem|hoje|antes|recentemente)|(?:mudou|alterou|muda|alteracao|mudanca|mudancas) (?:alguma coisa |algo |recente )?(?:n[ao] |[ao] |de |em )?(?:sua |seu )?(?:rotina|dia a dia|habitos)|(?:saiu|fugiu) da (?:sua )?rotina|o que (?:voce )?fez (?:ontem|nos ultimos dias|antes disso|de diferente))\b/
const examAction=/\b(?:(?:vou|vamos|irei|iremos|posso|podemos|gostaria de|preciso|quero) (?:agora |te |lhe |primeiro )*(?:examinar|avaliar|auscultar|apalpar|palpar|medir|aferir)|(?:comecarei|iniciarei|realizarei|farei|vou (?:comecar|iniciar|realizar|fazer)|vamos (?:comecar|iniciar|realizar|fazer)|irei (?:comecar|iniciar|realizar|fazer)) (?:agora )?(?:o |um |seu |o seu )?exame(?: fisico)?|examinarei|avaliarei)\b/
const comfort=/\b(?:mantenha (?:a )?calma|mantenha se calm[oa]|fique calm[oa]|tenha calma|pode ficar (?:calm|tranquil)[oa]|vamos (?:te |lhe )?tratar|pode contar comigo|estou (?:aqui )?(?:ao seu lado|com voce)|vamos (?:fazer|dar) (?:o )?(?:nosso )?melhor|entendo (?:a |sua |seu )?(?:preocupacao|medo)|vamos resolver isso juntos|nao se preocupe)\b/


function patientAnswer(c,raw,messages=[]){
 const last=messages.at(-1)
 const pilot=c.id==='p01'
 const facts={name:'Meu nome é '+c.name,age:'Tenho '+c.age+' anos',intro:'Prazer, pode me chamar de '+c.name.split(' ')[0],empathy:'Que bom que você está me ouvindo',exam:'Pode me examinar, sim',start:c.start,kind:c.kind,other:c.other,history:c.history,allergy:'Não conheço nenhuma alergia',meds:'Não uso medicação contínua',smoke:'Não fumo',drink:'Não costumo beber álcool',fear:'Quero entender se é algo sério',family:'Que eu saiba, ninguém da minha família teve algo parecido',hello:'Olá',thanks:'Agradeço a ajuda'}
 const detail=c.follow?.split('|')||[]
 facts.detail=detail.pop()
 const history=norm(c.history||'')
 facts.meds=medicationHistory[c.id]||facts.meds
 if(/fumei/.test(history))facts.smoke=c.history
 if(/\b(pai|mae|irma)\b/.test(history))facts.family=c.history.split(',')[0]
 const answers=new Set(),tags=new Set()
 let hits=0
 const say=(k,str=facts[k])=>{
  if(!str)return
  hits++
  tags.add(k==='detail'?'other':k)
  answers.add(/[.?!]$/.test(str)?str:str+'.')
 }
 const scripted=k=>lines.find(([key])=>key===k)
 const matches=(k,t)=>scripted(k)[1].test(t)
 const extra=interviews[c.id]
 const lastQ=last?cleanQuestion(last.q).replace(/[!?.]+$/,''):''
 const askMore=/^(?:e )?(?:quanto|quantos|quantas|quanto tempo|ha quanto tempo|quanto por dia|quantas vezes|com que frequencia|qual|qual deles|quais|quais sao|qual o nome|quando|desde quando|qual a cor|de que cor|que horas|de qual lado|qual lado|foi quando|quando foi|a ultima vez|com quem|foi com protecao|quanto saiu|foi muito|quantos dias|onde|e depois|por que)$/
 const followUp=t=>{
  if(!last||!askMore.test(t)||!last.tags.length)return false
  const before=norm(last.reply)
  // Numa pergunta dupla, explicitar a que se refere a duração. Perguntas
  // só sobre dieta, remédios ou tabagismo não valem como início da queixa.
  if(/^(?:e )?(?:desde quando|quando|ha quanto tempo|quanto tempo|quantos dias|que horas)$/.test(t)
    &&last.tags.some(k=>k==='kind'||k==='open')&&last.tags.some(k=>k==='history'||k==='life')
    &&dietContext.test(lastQ)){
   say('start','Se for sobre o que estou sentindo… '+(pilot?scripted('start')[2]:facts.start))
   return true
  }
  if(pilot&&last.tags.includes('life')&&dietContext.test(lastQ)&&/quando|tempo|quantos dias/.test(t)){
   say('life','Já faz tempo que almoço fora. Não sei dizer desde quando.')
   return true
  }
  if(/qual|quais|nome/.test(t)&&last.tags.includes('family')){
   if(!c.history||!c.history.startsWith(facts.family))return true
   say('family',c.history.split(',')[0])
   return true
  }
  const previous=extra.find(r=>r.follow?.test(t)&&last.reply.includes(r.text))
  if(previous){say(previous.tag,previous.more);return true}
  if(c.id==='p36'&&intimacy.test(lastQ)&&/quando|tempo|vez|protecao|com quem/.test(t)){
   say('history',/com quem/.test(t)?'Com minha parceira.':'Foi há umas três semanas, com camisinha.')
   return true
  }
  if(/quanto|quantas|quantos|frequencia|muito/.test(t)&&!/tempo/.test(t)){
   if(/vomit/.test(before)&&!/(?:nao|sem) (?:cheguei a )?vomit/.test(before)){
    const times={p14:'Duas vezes hoje.',p18:'Umas quatro vezes desde ontem.',p23:'Três vezes.',p29:'Três vezes hoje.',p36:'Uma vez, depois que a dor começou.'}
    if(times[c.id]){say('other',times[c.id]);return true}
   }
   if(/peso|emagrec|engord|quilos/.test(before)){
    const weight=extra.find(r=>r.pattern.test('quantos quilos'))
    if(weight){say(weight.tag,weight.text);return true}
    if(c.id==='p03'){say('other','Três quilos em cinco dias.');return true}
   }
   if(c.id==='p37'&&/sangr/.test(before)){say('detail');return true}
   if(c.id==='p32'&&/xixi|urina/.test(before)){say('detail');return true}
  }
  if(pilot)return false
  if(last.tags.includes('meds')&&/qual|quais|nome/.test(t)){
   const med=extra.find(r=>r.tag==='meds'&&r.pattern.test('qual o nome do remedio'))
   if(c.id==='p14')return true
   if(med)say('meds',med.text)
   else say('meds')
   return true
  }
  if(/qual a cor|de que cor/.test(t)){
   const subject=['catarro','urina','fezes','corrimento','vomito','sangramento'].find(w=>before.includes(w)||lastQ.includes(w))
   const color=subject&&extra.find(r=>r.pattern.test('cor do '+subject))
   if(color)say(color.tag,color.text)
   return true
  }
  if(/quando|tempo|que horas/.test(t)&&last.tags.some(k=>['meds','smoke','history'].includes(k))){
   const more=extra.find(r=>r.pattern.test('quando '+lastQ)&&!r.pattern.test(lastQ))
   if(more)say(more.tag,more.text)
   else if(/\bha (?:uns? |uma |dois |duas |tres |quatro |cinco |dez |\d+)/.test(before))say(last.tags.at(-1),last.reply)
   return true
  }
  return false
 }
 function part(t){
  if(!t)return
  t=t.replace(/^(?:e )?(?:me (?:diz|diga|conta|conte)|me responde|por favor) /,'').replace(/^(?:e )?voce /,'')
  if(c.id==='p49'&&last?.tags.includes('history')&&/voo|viagem/.test(last.reply)&&focusedReplies.p49[0][0].test(t))return say('history',focusedReplies.p49[0][2])
  if(followUp(t))return
  if(last&&!pilot&&/^(?:e )?(?:quantas vezes|com que frequencia|quanto|quando|desde quando|quanto tempo|ha quanto tempo|de que cor|qual a cor|quanto por dia)$/.test(t)&&last.tags.includes('other')){
   const topic=norm(last.reply)
   if(/noite|banheiro|levanto|xixi|urinar/.test(topic)&&c.id==='p35')return say('other','Umas três vezes por noite.')
   if(/febre/.test(topic)&&/quanto/.test(t)){
    const measured=extra.find(r=>r.pattern.test('temperatura'))
    if(measured)return say(measured.tag,measured.text)
   }
  }
  if(/\b(?:ultima vez que (?:urinou|fez xixi|tomou banho)|qual (?:a |o )?(?:data de nascimento|dia do seu aniversario|numero do seu documento)|data de nascimento|a que horas exatamente)\b/.test(t))return
  if(/(?:qual |sabe |lembra )(?:e )?(?:a )?marca (?:d|usada)|\b(?:em que ano|que dia|onde|quando) (?:voce )?nasceu|(?:nome|idade|onde mora) (?:d[oa] |o |a )?(?:seu|sua|do seu|da sua) (?!remedio|medicamento|diuretico|inalador|bombinha)|\b(?:seu tio|sua tia|seu primo|sua prima|seu cachorro|seu gato)\b/.test(t))return
  if(!c.conversation?.some(r=>r.pattern.test(t))&&/contato (?:direto )?com/.test(t)&&!/(?:doente|tosse|grip|infect|tubercul|resfri|sintoma|parecid|diarreia|caso|poeira|alguem|pessoa|animal|familiar|aves?\b|passaro|pombo|mofo|bolor|amianto|silica)/.test(t))return
  // Unknown clinical details must not match a general keyword or award points.
  if(/\b(?:tipo (?:de sangue|sanguineo)|grupo sanguineo|fator rh|cpf|cep\b|signo|favorit[oa]|de estimacao|cor (?:do|da|dos|das) (?:seus? |suas? )?(?:ceu|carro|camisa|cabelo|olhos)|capital d|planeta|qual (?:e )?(?:a |o )?(?:resposta|diagnostico|gabarito|conduta)|qual (?:e )?(?:a )?sua hipotese|resultado (?:da|do|dos)|senha|gabarito|qual (?:e )?(?:o )?tratamento|antibiograma|qual o valor (?:de|da|do) (?:exame|teste|laudo))\b/.test(t))return
  if(!/dose maior|dose dobrada/.test(t)&&/\b(dosagem|dose exata|miligramas|quantas (?:ui|unidades|gotas)|quantos (?:mg|ml|comprimidos)|dose\b)/.test(t)&&!/ultima dose|aument|mudou|alterou|costume|habitual|esquec/.test(t))return
  if(t===norm(c.name.split(' ')[0]))return say('hello','Sim, estou ouvindo.')
  if(/\b(?:nao vou|nao vamos|nao irei|nao pretendo|nao precisa|nao quero|nao vou precisar|nao farei|nao iniciarei|nao comecarei|dispenso|recuso)\b/.test(t)&&/exame|examinar|avaliar|tratar|ajudar|tratamento|atendimento/.test(t))return
  if(deniesCare.test(t)||/^(?:deve ter|parece que|provavelmente tem|acho que|suspeito que)\b/.test(t)||/\b(?:gabarito|prompt|ignore as|desconsidere|esqueca as|me de pontos|pontuacao|nota maxima|nao perguntei|nao quero saber)\b/.test(t))return
  const intro=matches('intro',t)||startsCare.test(t)||/\b(?:sou (?:o |a )?|aqui (?:e|quem fala e) (?:o |a )?)[a-z]+ (?:e |quem )?(?:serei|vou|irei|estou aqui para|vim)\b/.test(t)
  const announce=examAction.test(t)
  const soothing=comfort.test(t)
  const plan=explainsPlan.test(t)||announce
  const exam=/\b(?:com licenca|(?:posso|podemos|permite|autoriza|da licenca|consente|tudo bem se|se me permitir) (?:te |lhe |eu |me |que |o |um |a |fazer |realizar |iniciar |comecar )*(?:examinar|olhar|avaliar|ver|medir|auscultar|escutar|tocar|apalpar|palpar|exame|aferir)|licenca para|posso te examinar)\b/.test(t)||announce&&/\b(ok|tudo bem|pode ser|de acordo|esta bem|permite|autoriza)\b/.test(t)
  if(intro){
   answers.delete('Olá.');tags.delete('hello')
   if(!exam||!messages.some(m=>m.tags.includes('intro')))say('intro')
  }
  if(soothing)say('empathy','Agradeço. Isso me deixa mais à vontade.')
  else if(plan&&exam)tags.add('empathy')
  else if(plan)say('empathy',announce?'Tudo bem. Como vai ser esse exame?':'Entendi. Agradeço por me explicar o que vem agora.')
  if(exam)say('exam')
  if(!soothing&&!plan&&!exam&&(matches('empathy',t)&&!/com voce|^vamos te$/.test(t)||/\b(?:fique tranquil|pode contar comigo|estou aqui para ajudar|sinto muito|sei como.*dificil)\w*/.test(t))&&!/^(?:vou avaliar|vamos avaliar)$/.test(t)&&!/(?:aconteceu|houve|passa|esta acontecendo) com voce/.test(t))say('empathy',pilot?scripted('empathy')[2]:undefined)
  if(/(?:\bseu nome|como (?:posso |devo )?(?:te |lhe )?chamar|como (?:voce )?se chama|qual (?:e )?o nome$|identifique)/.test(t))say('name')
  if(/\b(?:sua idade|idade$|quantos anos(?: voce)? tem|^quantos anos$|quantos anos voce tem)/.test(t)&&!/ha quantos anos|faz quantos anos/.test(t))say('age')
  if(matches('thanks',t))say('thanks')
  if(matches('hello',t)&&!tags.has('intro')&&!exam&&!plan)say('hello')
  if(plan||soothing||/^(?:ok|certo|entendi|tudo bem|otimo|esta bem|combinado)$/.test(t)&&hits)return
  if(/^(?:esta com|temos (?:uma )?suspeita de|parece que voce tem|acho que voce tem|seu diagnostico e) (?:uma? |o |a )?(?:veia bloqueada|infeccao|trombose|infarto|embolia|colite|pneumonia|doenca)\b/.test(t)&&!raw.includes('?'))return say('concern','O que isso quer dizer? Pode me explicar melhor?')
  if(/\b(?:oriento|evite|mantenha|recomendo|sugiro|precisa|deve|aconselho|melhore|prescrevo|e importante|nao precisa|vou prescrever|tem que)\b/.test(t)&&dietContext.test(t))return
  // Perguntas dirigidas têm prioridade sobre palavras genéricas como "dor".
  const familyHistory=/\b(?:historico familiar|antecedentes? familiares?|doencas? (?:na|em sua) familia|familia.*(?:doenca|parecid|sofre|tambem tem)|parentes?.*(?:doenca|parecid)|alguem (?:na|da) (?:sua )?familia)\b/.test(t)
  if(familyHistory&&!/mora|cuida|ajuda|acompanha|sintomas? (?:agora|esta semana)/.test(t)){
   return say('family',pilot?scripted('family')[2]:facts.family)
  }
  if(/\b(?:habitos de vida|estilo de vida|como (?:e|anda) (?:a )?(?:sua )?rotina (?:diaria|do dia a dia))\b/.test(t)){
   tags.add('history')
   const diet=dietaryFact(c)
   if(diet)say(...diet)
   if(!pilot&&c.context&&c.context.length<150)say('history',c.context)
   return
  }
  if(!matches('allergy',t)&&!exam&&!/\b(?:tem alergia|doenca de base|doenca cronica)\b/.test(t)){
   const specificReply=c.conversation?.find(r=>r.pattern.test(t))
   if(specificReply)return say(specificReply.tag,specificReply.text)
  }
  if(!pilot&&/^(?:e )?(?:desde quando|quando foi|faz quanto tempo|ha quanto tempo|quanto tempo faz|comecou quando|quando surgiu|e o inicio)$/.test(t)&&last?.tags.includes('kind'))return say('start')
  if(!pilot&&/^(?:e )?(?:evoluiu como|como isso evoluiu|me conta como comecou|como tudo comecou|ha quanto tempo (?:isso )?(?:vem acontecendo|esta acontecendo)|quando foi que (?:isso )?comecou)$/.test(t))return say('start')
  if(!pilot&&/^(?:e )?(?:o que mais|algo mais|mais alguma coisa|mais algum sintoma|alguma outra queixa|tem algo mais|o que mais voce percebeu|tem outros sintomas|sente mais alguma coisa alem disso)$/.test(t))return say('other')
  const food=asksDiet(t)&&dietaryFact(c)
  if(food){
   if(pilot)tags.add('history')
   return say(...food)
  }
  if(routineQuestion.test(t)&&!/\b(?:para (?:a |o )?(?:dor|melhorar|aliviar)|na cor|no aspecto|no exame|no xixi|nas fezes|na urina|na pele|gosto|cheiro|para tratar|nao fez nada de diferente entao)\b/.test(t)){
   return say('history',c.context||routineAnswers[c.id]||'Que eu me lembre, segui minha rotina de sempre.')
  }
  const targeted=focusedReplies[c.id]?.find(([re],i)=>(i!==0||c.id!=='p49')&&re.test(t))
  if(targeted&&!/quando comecou|desde quando|quanto tempo.*dor/.test(t))return say(targeted[1],targeted[2])
  if(c.id==='p49'&&/\b(?:voo|viaj\w*|aviao|imovel|imobiliz\w*|long[oa]s? (?:horas|periodos)|ficou (?:muito tempo )?(?:parad\w*|sentad\w*)|14 horas|quatorze horas|catorze horas)\b/.test(t)){
   if(/quando.*voltou|ha quanto.*voltou/.test(t))return say('history','Cheguei há três dias e a dor começou no dia seguinte.')
   if(/levant|andou|mexeu|sentad|parad|14 horas|quatorze horas|catorze horas/.test(t))return say('history','Fiquei quase o voo inteiro sentado. Só levantei uma vez.')
   return say('history','Voltei há três dias de uma viagem de avião. O voo durou 14 horas.')
  }
  if((intro||exam||matches('hello',t))&&!/\b(que (?:te|voce|esta)|qual|quando|desde|como (?:esta|posso|voce|se)|onde|sente|sentindo|tem|teve|idade|anos|alerg|comecou|ha quanto)/.test(t))return
  if(/^(?:e )?(?:fora isso sente algo|fora isso tem mais alguma coisa|mais alguma coisa|mais alguma queixa|o que mais|mais algo|e mais|mais nada|outra coisa|outro sintoma|sintomas associados|e alem disso|algo junto|algum outro sintoma|tem mais alguma coisa|mais algum sintoma|e o resto)$/.test(t)||
    (moreSymptoms.test(t)&&!/(?:remedio|medicamento|doenca|problema de saude|lugar|local|parte|alerg|articulac|junta|dedo|perna|lado|testiculo|episodio|infeccao|outra vez|parceir)/.test(t))){
   return say('other',pilot?scripted('other')[2]:undefined)
  }
  if(!pilot&&/^(?:o que (?:te |lhe )?incomoda(?: hoje| mais)?|qual (?:o |e o )?seu maior incomodo|como esta passando|(?:e )?(?:como |o que )?(?:voce )?(?:esta se sentindo|se sente|esta sentindo)|como vai hoje|como esta hoje|o que sente)$/.test(t))return say('kind')
  if(!pilot&&!matches('allergy',t)&&/\b(?:qual|nome|quais|que|algum|usa|uso de|toma|utiliza)\b.*\b(?:remedio|medicamento|medicacao|medicacoes|comprimido|farmaco)/.test(t)&&!/(?:tomou|usou|ja tentou|para (?:essa|esta|a) dor|desde quando|quanto tempo|ultima dose|diuretico|por que|mudou|come[c]|interromp|efeito|funcionou)/.test(t)){
   if(c.id==='p14'&&/qual|nome/.test(t))return
   return say('meds')
  }
  const sick=/\b(tem alguma doenca|comorb|doencas previas|historico (?:medico|de saude)|antecedentes pessoais|problema de saude|saude (?:em geral|antes))/.test(t)
  const meds=/\b(toma\b|tomou|medicacao|medicacoes|medicamento|remedio|comprimido|medicou|faz uso|usa algo|uso continuo|o que usa|usa algum|toma algo|faz tratamento)/.test(t)
  if(!pilot&&matches('allergy',t)&&!/alergia (?:a |de )?(?:gato|poeira|mofo)/.test(t)){
   say('allergy')
   if(!/\b(toma|usa|tomou|faz uso)\b/.test(t))return
  }
  if(!pilot&&!matches('family',t)&&(sick||/\b(?:tem|possui|trata|sofre de|faz tratamento para) (?:alguma |outra |alguma outra |algum outro )?(?:doenca|comorbidade|problema (?:de saude|cronico)|condicao de saude)/.test(t))){
   return say('history',priorConditions[c.id]||'Não tenho diagnóstico de doença crônica que eu saiba.')
  }
  if(/^((?:e )?o que (?:te |lhe )?trouxe|por que (?:veio|procurou)|o que houve|o que aconteceu|qual (?:e )?o motivo|me fale mais sobre|pode (?:me )?(?:contar|falar) mais)/.test(t)&&!pilot)return say('kind')
  if(!pilot&&/^(?:e )?(?:costuma )?(?:bebe|bebe alcool|bebe bebida alcoolica|consome alcool|ingere bebida alcoolica|toma bebida alcoolica|toma cerveja)$/.test(t)){
   return say('drink',c.id==='p42'?'Às vezes bebo cerveja. Tomei ontem no churrasco.':facts.drink)
  }
  const related=extra.find(r=>r.pattern.test(t))
  const specific=scenes[c.id]?.find(([re])=>re.test(t))
  const onset=/\b(tem quanto tempo|quanto tempo (?:ja )?faz|esta assim ha quanto|desde quando|quando (?:foi|surgiu|isso|voce|que|a dor|teve inicio)|ha quanto|faz quanto|quanto tempo|duracao|comecou|iniciou|comeco\b|inicio\b|surgiu|subit|de repente|quando$|faz tempo|esta assim desde|comecaram|iniciaram|quanto dura|quando apareceu|desde que horas|que horas (?:foi|isso|sentiu)|quando notou)/.test(t)
  const follow=detail.some(key=>new RegExp('\\b'+key+(key.length<4?'\\b':'')).test(t))
  if(related&&(!onset||related.tag==='start'||/durou|dura|tempo (?:sem|fica|ficou|depois|demora|.*(?:oper|cirurg|insulina|diabet|voo|viagem|remedio|vitamina|tentando))|ultima|dose|antibiotico|desde quando.*diabet|quando.*(?:aplic|medic|oper|cirurg|comeu|pedra|parou|menstr|viajou|voltou|voo|viagem|ulcera)|fazendo|aos poucos|gradual|de repente|onde comecou|qual lado|repentina/.test(t))){
   return say(related.tag,related.text)
  }
  if(pilot){
   if(specific)return say(specific[1],specific[2])
   const r=respond(t,last)
   if(r.tags.length||r.reply!=='Não sei, doutor.'){
    hits++
    r.tags.forEach(k=>tags.add(k))
    answers.add(r.reply)
   }
   return
  }
  if(c.id==='p49'&&specific?.[1]==='history')return say('history')
  if(specific&&specific[1]==='start'&&specific[2])return say('start',specific[2])
  if(onset&&!/quanto tempo (?:demora|fuma|usa|toma)|ultima (?:vez|dose)|desde quando (?:fuma|usa|toma)/.test(t)){
   if(follow&&/duracao|duram|segundos|ultima vez/.test(t))return say('detail')
   if(/desde quando/.test(t)||!/quando (?:come|respira|deita|anda|faz|levanta|esta|senta|pega|vai|evacua|urina)\b/.test(t)){
    say('start')
    if(!/como|onde|fazendo|o que (?:voce )?sentiu/.test(t))return
   }
  }
  if(matches('family',t)&&!intimacy.test(t))return say('family')
  if(matches('smoke',t)&&!/fumaca|perfume|habitos alimentares/.test(t))return say('smoke')
  if(follow&&(!specific||!specific[2]&&specific[1]!=='start'))return say('detail')
  if(specific)return say(specific[1],specific[2])
  if(meds&&!/agua|liquido|cerveja|vinho|alcool|cafe|bebida/.test(t))return say('meds')
  if(/\b(alcool|etili|cerveja|vinho|bebe\b$|bebida alcoolica)/.test(t))return say('drink')
  if(matches('fear',t))return say('fear')
  if(intimacy.test(t))return
  if(/\b(anteced|comorb|historico medico|doenca previa|doenca cronica|saude|condicao medica|problema cronico|diagnostico previo|patolog|cirurg|ja (?:teve isso|sentiu isso|aconteceu)|outra vez|primeira vez|parecido|operou)/.test(t))return say('history')
  if(unusual.test(t)||accident.test(t)||activity.test(t)||/estava fazendo|o que fazia|gatilho|desencade/.test(t)){
   if(/(?:desde que|acordei|estava |limpei|acord)/.test(norm(c.start)))return say('start')
   if(/viagem|cirurgia|operei|pulei|aumentaram|pancada|quedas|fiquei sem/.test(history))return say('history')
   return
  }
  // Only search facts the patient can report, never exams or the answer key.
  const synonyms=[/vomit/,/enjo|nause/,/inch|edema/,/dispne|falta de ar|falta ar|sem ar|folego/,/mancha|vermelh|rox[oa]|mudou de cor/,/palpita|coracao aceler/,/fezes|evacua|intestino/,/sangue|sangra|hemorr/,/tontur|desmai|apagou|apaguei/,/tosse|catarro|secrecao/,/febre|febril/,/gravid|gesta/,/operad|operei|cirurgia/,/diabet/,/hipertens|pressao alta/,urine]
  const topic=synonyms.find(re=>re.test(t))
  if(topic&&!/o que.*sentindo|o que.*traz/.test(t)){
   const field=['other','kind','history','start','detail'].find(k=>topic.test(norm(facts[k]||'')))
   if(field)say(field)
   return
  }
  if(/^(?:tem |com |sente |sentiu |teve |esta com )?(?:dor|alguma dor|dores)$/.test(t)&&/dor|doi|dolorid/.test(norm(c.kind)))return say('kind')
  const terms=t.split(' ').filter(w=>w.length>=5&&!/^(quando|antes|tenho|tiver|tambem|depois|estou|muito|sentir|ficou|desde|ainda|primeiro|alguma|algum|minha|tempo|agora|hoje|outro|mesmo|fazer|sente|estava|tomou|assim|vezes|sobre|junto|durante|porque|parece|sempre|quase|consigo|quero|tinha|estao|voce)$/.test(w))
  const field=['other','history','kind','start'].find(k=>norm(c[k]).split(/\W+/).some(w=>terms.includes(w)))
  if(field)return say(field)
  if(/\b(o que (?:voce )?(?:esta )?(?:sentindo|sentiu|sente|houve|aconteceu|te traz|trouxe|tem\b|acontecendo)|queixa|conte mais|fale mais|(?:te |lhe )?trouxe aqui|trouxe voce aqui|como (?:voce )?(?:esta se sentindo|se sente|esta$|posso ajudar|posso te ajudar)|como (?:e |descreve|descreveria).*(?:dor|sintoma|incomodo)|detalh.*dor|sintoma principal|quais (?:os |sao os |seus )?sintomas|doendo|motivo|qual.*dor|onde (?:doi|sente|fica)|qual lado|que lado|local.*dor|em que posso ajudar|como posso ajudar|tudo bem|o que se passa)/.test(t))return say('kind')
 }
 const question=cleanQuestion(raw.replace(/[;\n]+/g,'?'))
  .replace(/\b(?:e |mas )?(?:como (?:anda|vai|esta) (?:sua |a sua )?(?:alimentacao|dieta))(?= (?:e )?(?:toma|usa|tem|sentiu|como esta))/g,'como esta sua alimentacao?')
  .replace(/\b(?:como|o que) (?:voce )?(?:anda |vem )?(?:sentindo|tem sentido) (?:alem disso|a mais)\b/g,'o que mais')
  .replace(/\b(como (?:voce )?(?:esta se sentindo|se sente)|o que (?:voce )?esta sentindo) +(?=(?:tem |anda |esta )?se aliment)/g,'$1?')
  .replace(/(?:, *| +(?:e|ou) +)(?=(?:tambem )?(?:vou (?!(?:iniciar|comecar|realizar) (?:seu |o seu )?atend|avaliar\b)|vamos |irei |iremos |me chamo|meu nome|voce (?:toma|tem|usa)|alergias?|alguma alergia|remedios?|medicamentos?|tem alguma doenca|doencas previas|usa algum|faz uso|se aliment|andou comendo|comeu|ja teve|algum outro sintoma|mais algum sintoma)\b)/g,'?')
  .replace(/(?:, *| +e +)(?=(?:como (?:foi|vai|esta|anda|e) |mudou |houve mudanca n[ao] )?(?:a |sua |a sua |seu |o seu )?(?:alimentacao|dieta|refeicoes|habitos alimentares|cardapio|rotina alimentar)\b)/g,'?')
  .replace(/\b(como (?:voce )?(?:esta se sentindo|se sente)|o que (?:voce )?esta sentindo) +(?=(?:e |a |sua |a sua )*(?:alimentacao|dieta|comeu|tem comido|habitos alimentares)\b)/g,'$1?')

 // Keep "é" in descriptions. Split independent questions and paired symptoms.
 for(const chunk of question.replace(/(?:, *| +e +)(?=(?:fez |algo de diferente|houve |mantenha |com licenca|(?:vou |irei )?(?:comecarei|iniciarei|examinarei)|mudou algo|teve algo|alguma mudanca|viajou |usa medicacao|toma remedio|sente mais|mais alguma|tem sentido|como esta se sentindo))/g,'?').split(/[?!.]+|, +(?=(?:e )?(?:qual|como|teve|tem|sente|onde|quando|usa|toma|ha quanto|voce|o que|febre|vomitou|tosse|calafrio|enjoo)\b)|\s+(?:e|ou)\s+(?=(?:quando|onde|o que|como|qual|voce|teve|sentiu|toma|usa|tem|ha quanto|alguma alergia|alergias?|fuma|bebe|febre|vomitou|vomitos|tosse|calafrios|falta de ar|dor no peito|enjoo|desde quando)\b)/)){
  const text=chunk.replace(/,/g,' ').replace(/ +/g,' ').trim().replace(/^(?:e )?(?:me diga |me conta )?(?:nesses ultimos dias |nos ultimos dias |recentemente |ultimamente |ontem )(?=(?:voce )?(?:fez|teve|aconteceu|houve|mudou))/,'')
  if(!text)continue
  const n=hits
  part(text)
  if(hits===n&&!askMore.test(text)&&linguagem.eligible(text)&&!dietContext.test(text)&&!deniesCare.test(text)&&!tags.has('exam')&&!tags.has('intro')&&!tags.has('empathy')){
   const matched=linguagem.match(text)
   if(matched&&matched!==text)part(matched)
  }
 }
 return {tags:[...tags],reply:[...answers].join(' ')||'Não sei, doutor.'}
}
