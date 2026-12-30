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
 const fixes={vc:'voce',vce:'voce',sr:'senhor',sra:'senhora',q:'que',oq:'o que',oque:'o que',quew:'que',ta:'esta',tava:'estava',pra:'para',qto:'quanto',qnt:'quanto',qnto:'quanto',qdo:'quando',qd:'quando',dps:'depois',tb:'tambem',tbm:'tambem',alg:'algum',hj:'hoje',icomecar:'comecar',abruto:'abrupto',abrubto:'abrupto',relasao:'relacao',relacoa:'relacao',semtindo:'sentindo',sintindo:'sentindo',sintomass:'sintomas',cmg:'comigo'}
 return norm(raw).replace(/\b[a-z]+\b/g,k=>Object.hasOwn(fixes,k)?fixes[k]:k)
}
function patientAnswer(c,raw,messages=[]){
 const last=messages.at(-1)
 const pilot=c.id==='p01'
 const facts={name:'Meu nome é '+c.name,age:'Tenho '+c.age+' anos',intro:'Prazer, pode me chamar de '+c.name.split(' ')[0],empathy:'Que bom que você está me ouvindo',exam:'Pode me examinar, sim',start:c.start,kind:c.kind,other:c.other,history:c.history,allergy:'Não conheço nenhuma alergia',meds:'Não uso medicação contínua',smoke:'Não fumo',drink:'Não costumo beber álcool',fear:'Quero entender se é algo sério',family:'Não sei de casos parecidos na família',hello:'Olá',thanks:'Agradeço a ajuda'}
 const detail=c.follow?.split('|')||[]
 facts.detail=detail.pop()
 const history=norm(c.history||'')
 if(/uso |tomo |medica|remedio|apliquei|bombinha|diuretico|furosemida|insulina|medicamento|losartana|analgesico|vitamina|anti.inflamatorio|ferro|paracetamol|antibiotico|anlodipino|hidroclorotiazida/.test(history))facts.meds=c.history
 if(/fumei/.test(history))facts.smoke=c.history
 if(/\b(pai|mae|irma)\b/.test(history))facts.family=c.history
 const answers=new Set(),tags=new Set()
 const say=(k,str=facts[k])=>{
  if(!str)return
  tags.add(k==='detail'?'other':k)
  answers.add(/[.?!]$/.test(str)?str:str+'.')
 }
 const scripted=k=>lines.find(([key])=>key===k)
 const matches=(k,t)=>scripted(k)[1].test(t)
 function part(t){
  if(!t)return
  const intro=matches('intro',t)||/vou (?:iniciar|comecar) (?:o |seu |o seu )?atendimento/.test(t)
  const exam=matches('exam',t)||/posso (?:te |lhe )?(?:tocar|examinar|apalpar|olhar)|examino|vou (?:te )?examinar/.test(t)
  if(intro){answers.delete('Olá.');say('intro')}
  if(exam)say('exam')
  if(!intro&&!exam&&matches('empathy',t))say('empathy',pilot?scripted('empathy')[2]:undefined)
  if(matches('name',t)&&!/nome (?:d[oa]|de) (?:remedio|medicamento|comprimido|doenca)/.test(t))say('name')
  if(matches('age',t)&&!/ha quantos anos|faz quantos anos/.test(t))say('age')
  if(matches('thanks',t))say('thanks')
  if(matches('hello',t)&&!tags.has('intro')&&!exam)say('hello')
  if((intro||exam||matches('hello',t))&&!/\b(que (?:te|voce|esta)|qual|quando|desde|como (?:esta|posso|voce|se)|onde|sente|sentindo|tem|teve|idade|anos|alerg|comecou|ha quanto)/.test(t))return
  if(/^(e )?(quando|faz quanto tempo|ha quanto tempo|quanto tempo|foi quando|a ultima vez|com quem|foi com protecao)$/.test(t)&&c.id==='p36'&&last&&intimacy.test(cleanQuestion(last.q))){
   say('history',/com quem/.test(t)?'Prefiro não dizer com quem.':'Foi há umas três semanas, com camisinha.')
   return
  }
  if(last&&/^(e )?(qual|quais|qual deles|quais sao|qual o nome|quanto|quantas vezes|com que frequencia)$/.test(t)&&!pilot){
   if(c.id==='p36'&&last.reply.includes('vomit'))return say('other','Vomitei uma vez.')
   if(last.tags.includes('meds'))return say('meds')
   if(last.tags.includes('history'))return say('history')
   if(last.tags.includes('other'))return say('other')
  }
  if(moreSymptoms.test(t)&&!/(?:mais algum|outr[oa]) (?:remedio|medicamento|doenca|problema de saude|lugar|local|parte)/.test(t)){
   return say('other',pilot?scripted('other')[2]:undefined)
  }
  const specific=scenes[c.id]?.find(([re])=>re.test(t))
  if(pilot){
   if(specific)return say(specific[1],specific[2])
   const r=respond(t,last)
   if(r.tags.length||!r.reply.startsWith('Não entendi')){
    r.tags.forEach(k=>tags.add(k))
    answers.add(r.reply)
   }
   return
  }
  const onset=/\b(desde quando|quando (?:foi|surgiu|isso|voce|que|a dor|teve inicio)|ha quanto|faz quanto|quanto tempo|duracao|comecou|iniciou|comeco\b|inicio\b|surgiu|subit|de repente|quando$|faz tempo|esta assim desde|comecaram|iniciaram|quanto dura)/.test(t)
  const follow=detail.some(key=>new RegExp('\\b'+key+(key.length<4?'\\b':'')).test(t))
  if(c.id==='p49'&&specific?.[1]==='history')return say('history')
  if(specific&&specific[1]==='start'&&specific[2])return say('start',specific[2])
  if(onset&&!/quanto tempo (?:demora|fuma|usa|toma)|ultima (?:vez|dose)|desde quando (?:fuma|usa|toma)/.test(t)){
   if(follow&&/duracao|duram|segundos/.test(t))return say('detail')
   say('start')
   if(!/como|onde|fazendo|o que (?:voce )?sentiu/.test(t))return
  }
  if(matches('allergy',t)){
   say('allergy')
   if(!/\b(toma|usa|tomou|faz uso)\b/.test(t))return
  }
  if(matches('family',t))return say('family')
  if(matches('smoke',t)&&!/fumaca|perfume/.test(t))return say('smoke')
  if(follow&&(!specific||!specific[2]&&specific[1]!=='start'))return say('detail')
  if(specific)return say(specific[1],specific[2])
  if(/\b(toma|tomou|medicacao|medicacoes|medicamento|remedio|comprimido|medicou|tratamento|faz uso|usa algo|uso continuo|utiliza|o que usa|receita|usa algum)/.test(t))return say('meds')
  if(matches('drink',t)&&!/\b(bebe agua|beber agua|bebe mexe)/.test(t))return say('drink')
  if(matches('fear',t))return say('fear')
  if(/\b(anteced|comorb|histor|doenca|saude|condicao medica|problema (?:de saude|cronico)|diagnostico previo|patolog|cirurg|ja (?:teve|sentiu|aconteceu|ocorreu)|outra vez|primeira vez|parecido|diabet|hipertens|pressao alta|gravid|gesta|operou|contracep)/.test(t))return say('history')
  if(unusual.test(t)||accident.test(t)||activity.test(t)||/estava fazendo|o que fazia|gatilho|desencade/.test(t)){
   if(/(?:desde que|acordei|estava |limpei|acord)/.test(norm(c.start)))return say('start')
   if(/viagem|cirurgia|operei|pulei|aumentaram|pancada|quedas|fiquei sem/.test(history))return say('history')
   return say('context','Não me lembro de nada diferente na rotina que eu consiga ligar a isso.')
  }
  if(intimacy.test(t))return say('privacy','É um assunto pessoal. Pode me explicar o que você precisa saber sobre a minha vida sexual?')
  // Only search the patient's own history. Never disclose the exam, lab, diagnosis or plan.
  const synonyms=[/vomit|enjo|nause/,/inch|edema/,/dispne|falta de ar|falta ar|sem ar|folego/,/arroxe|mancha|vermelh|rox[oa]|mudou de cor/,/palpita|coracao aceler/,/fezes|evacua|intestino/,/sangue|sangra|hemorr/,/tontur|desmai|apagou|apaguei/,/tosse|catarro|secrecao/,/febre|febril/,urine]
  const topic=synonyms.find(re=>re.test(t))
  if(topic){
   const field=['other','kind','history','start','detail'].find(k=>topic.test(norm(facts[k]||'')))
   if(field)return say(field)
   return say('uncertain','Não sei dizer com certeza. O que percebi foi isso mesmo. '+c.other)
  }
  if(/\b(sintomas associados|outros sintomas|mais alguma|algo junto|e mais|que acompanha|mais nada)/.test(t))return say('other')
  const terms=t.split(' ').filter(w=>w.length>=5&&!/^(quando|antes|tenho|tiver|tambem|depois|estou|muito|sentir|ficou|desde|ainda|primeiro|alguma|algum|minha|tempo|agora|hoje|outro|mesmo|fazer|sente|estava|tomou|assim|vezes|sobre|junto|durante|porque)$/.test(w))
  const field=['other','history','kind','start'].find(k=>norm(c[k]).split(/\W+/).some(w=>terms.includes(w)))
  if(field)return say(field)
  if(['open','place','kind','radiation','intensity','relief','pleuritic'].some(k=>matches(k,t))||/o que (?:voce )?(?:esta )?sentindo|queixa|conte mais|como (?:e|se sente)|detalh|sintoma|doendo|sentiu|motivo|o que houve|qual.*dor/.test(t))return say('kind')
 }
 const question=cleanQuestion(raw)
 // Preserve the article/verb "é" and split only at clear question boundaries.
 for(const chunk of question.split(/[?!.]+|, +(?=(?:e )?(?:qual|como|teve|tem|sente|onde|quando|usa|toma|ha quanto|voce|o que)\b)|\s+e\s+(?=(?:quando|onde|o que|como|qual|voce|teve|sentiu|toma|usa|tem |ha quanto|alguma alergia|febre|vomitou|desde quando)\b)/)){
  part(chunk.replace(/,/g,' ').replace(/ +/g,' ').trim())
 }
 const clarify=last&&!last.tags.length?'Ainda não entendi. Pode perguntar de um jeito mais simples?':'Não entendi bem. Pode me dizer a que parte você se refere?'
 return {tags:[...tags],reply:[...answers].join(' ')||clarify}
}
