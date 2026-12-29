'use strict'
// As falas, fatos e critérios são exclusivos desta estação fictícia.
const cases=[{id:'p01',specialty:'Cardiologia',difficulty:'Intermediário',minutes:10}]
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9?.,! ]/g,' ').replace(/ +/g,' ').trim()
const lines=[
 ['name',/seu nome|qual (?:e )?o nome|como (posso|devo) (te |lhe )?chamar|como (se |voce se )?chama|identifique/, 'Sou o Carlos Henrique. Pode me chamar de Carlos.'],
 ['measure',/quanto (voce |o senhor )?pesa|seu peso|sua altura|quanto mede/,'Tenho 1,72 m e estou com uns 85 quilos.'],
 ['age',/\bidade|quantos anos|data de nascimento/,'Tenho 54 anos.'],
 ['job',/trabalha|trabalho|profiss|ocupacao|o que (voce |o senhor )?faz da vida/,'Sou motorista de ônibus. Fico muito tempo sentado.'],
 ['home',/mora|casado|companhia|acompanhado|filhos|sozinho|quem trouxe/,'Moro com a minha esposa. Ela me trouxe e está lá fora.'],
 ['start',/ha quanto|faz quanto|quando|tempo|desde|duracao|comec|inici|surgiu|minutos|subit|repente|horas? (faz|atras)/,'Começou há uns 40 minutos. Foi ficando forte em poucos minutos.'],
 ['effort',/estava (?:andando|subindo)|tava (?:andando|subindo)|que (?:o senhor |voce )?(?:estava|tava) fazendo|esfor[c]|estava fazendo|que fazia|tava fazendo|atividade (na hora|quando)|em movimento|escada|desencade|caminh|andando/,'Eu estava subindo a escada do prédio quando começou.'],
 ['radiation',/outro lugar|outra parte|outro lugar|vai a algum|vai (pro|para o)|irrad|vai para algum|irradi|radia|espalh|outro (lugar|local)|braco|mandibula|pescoco|ombro|estende|corre para|vai (pra|para|aonde|onde)|desce|sobe para/,'Pega no meu braço esquerdo também, daqui do peito até perto do cotovelo.'],
 ['place',/peito (esquerdo|direito)|em que lugar|em qual lugar|onde exatamente|onde fica|onde .*sent|onde .*dor|aonde doi|onde doi|onde (e |que |exatamente |voce |o senhor |esta |ta |fica |mais )*(do[ei]|a dor|sente|d[ao] dor|incomod)|local|apont|mostr|qual (parte|regiao)|no peito ou|lado do peito|onde no peito|onde a dor/,'É bem no meio do peito, atrás desse osso aqui.'],
 ['kind',/detalh|fale .*dor|falar .*dor|me conte .*dor|como .*essa dor|como .*descreve|como .*descrever|como .*defin|tipo|como descreveria|como (e |que |esta |voce |o senhor |seria |sente |descreveria |diria que e )*(essa |a |sua |esta |a sua )?dor|carac|qualidade|sensacao|apert|descrev|peso|queima|pontada|facada|pressao no peito|opress|em aperto/,'É um aperto, parece que tem um peso enorme em cima de mim.'],
 ['intensity',/intens|escala|0 a|zero a|nota|1 a 10|muito forte|quao|quanto (doi|esta doendo)/,'De zero a dez, eu diria oito. Está difícil aguentar.'],
 ['relief',/tambem em repouso|o que faz .*passar|sem esforco|fator .*alivio|melhor|pior|alivi|repous|descans|pass(a|ou)|continu|vai e v|constante|intermit|persist|ainda|sem parar|agora (doi|esta)|parou|durando/,'Não passou nem quando sentei. Ficou direto, não dá trégua.'],
 ['pleuritic',/respirar fundo|inspir|posicao|movimento|aperta(r|ndo) (o|seu)|toca|palpa|mexer/,'Respirar fundo ou mudar de posição não muda a dor. Apertar aqui também não.'],
 ['other',/suou|sua frio|mais (algo|alguma|o que|outra|algum)|sintoma|associad|acompanh[aou] a dor|sente mais|alem (da|de|disso)|enjoo|nause|vomit|suor|sudore|suando|transpir|passar mal/,'Comecei a suar frio e fiquei enjoado. Não cheguei a vomitar.'],
 ['breath',/ar curto|falta de ar|cansad|cansaco|dispne|respira(?!r fundo)|ofegante|f[o]lego/,'Um pouco de falta de ar. Consigo falar, mas estou bem assustado.'],
 ['syncope',/desmai|tont|sincope|apagou|perdeu a consci|palpit|coracao aceler|batedeira/,'Não desmaiei, nem senti tontura ou o coração disparar.'],
 ['back',/costas|rasg|dorso/,'Não vai para as costas e não sinto nada rasgando.'],
 ['lungs',/febre|tosse|catarro|gripe|hemoptise/,'Não tive febre nem tosse.'],
 ['legs',/perna|inchac|edema|panturrilha|viagem|viajou|imobiliza|trombose/,'Não senti inchaço nem dor nas pernas. Não fiz viagem longa recentemente.'],
 ['trauma',/trauma|queda|bateu|machuc/,'Não bati o peito nem caí.'],
 ['digestion',/reflux|azia|estomago|ultima refei|comeu|alimentou/,'Tomei café com pão cedo. Às vezes tenho azia, mas isso é diferente.'],
 ['previous',/\bantes\b|ja (sentiu|teve|aconteceu|passou|ocorreu)|alguma vez|outras? vez|parecid|primeira vez|episodio|anterior/, 'Já senti um aperto leve andando rápido na semana passada. Passou quando parei. Hoje não passou.'],
 ['family',/famil|heredit|parente|\bpai\b|\bmae\b/,'Meu pai teve um infarto aos 52 anos. Minha mãe tem pressão alta.'],
 ['history',/condicoes|outra doenca|saude previa|antecedentes pessoais|tem (algum )?problema|tem pressao|saude em geral|patolog|doenca|problema de saude|problema (no|de) coracao|antecedente|pressao elevada|comorb|hipertens|pressao alta|diabet|colesterol|dislip|historico|histor[i]?a (medica|pregressa)|condicao (de saude|medica)|fator.*risco|\bhas\b/,'Tenho pressão alta e colesterol alto. Nunca me disseram que tenho diabetes.'],
 ['coronary',/infart|angina|cateter|stent|cardiop|cardiac|coronari/,'Nunca tive diagnóstico de problema no coração. Será que é grave?'],
 ['operation',/cirurg|operad|internacao|internado|hospitaliz/,'Só tirei o apêndice quando era moço.'],
 ['allergy',/alergia|alerg|reacao a|intoleran/,'Não conheço nenhuma alergia a remédios.'],
 ['bleed',/sangr|hemorrag|ulcera|anticoag|sangue nas fezes/,'Não tive sangramentos recentes e não uso remédio para afinar o sangue.'],
 ['pde',/silden|tadal|viagra|cialis|impotencia|eretil/,'Não tomei nada desse tipo.'],
 ['meds',/o que usa|faz tratamento|medicacao|remed|medica(ment|ca|do)|faz uso|toma|tomou|losartana|uso continuo|usa algo|comprimido|medicou|tratamento|\baas\b/,'Uso losartana, mas esqueço às vezes. Não tomei nada para essa dor.'],
 ['smoke',/tabaco|fum|tabag|cigar|habito|vicio|mac[o]|fator.*risco/,'Fumo um maço por dia há uns 30 anos.'],
 ['drink',/beb[eio]|alcool|etil|cerveja|drog|cocain|estimulante/,'Tomo uma cerveja no fim de semana. Não uso drogas.'],
 ['life',/rotina|exerc|atividade fisica|sedent|dieta|alimentacao/,'Não faço exercício. Costumo almoçar fora, com muita fritura.'],
 ['fear',/medo|ansios|preocup|receio|assustad|emocional/,'Estou com medo de acontecer comigo o que aconteceu com meu pai.'],
 ['exam',/exame fisico|autoriza|examinar|posso (ver|medir|auscultar)|permite|licenca/,'Pode me examinar, sim.'],
 ['open',/tudo certo|o que esta acontecendo|o que sente|em que posso|como posso|como posso ajuda|como se encontra|me diga|me explique|fala mais|me diz|o que te traz|o que lhe traz|qual o problema|o que tem|como posso|conta .*dor|o que esta havendo|como voce esta|como o senhor esta|sentindo|aconteceu|sente|sentir|motivo|trouxe|posso (te |lhe )?ajudar|queixa|o que (houve|ha|foi)|me (cont|fal)|como (vai|esta|ta)|tudo bem|que se passa|oq (tem|houve)/,'Estou com uma dor muito forte no meio do peito. Começou quando eu subia uma escada.'],
 ['empathy',/pode ficar tranquil|vou cuidar|vamos te|vamos lhe|fique tranquil|com voce|vou te (ajudar|explicar)|sei que|entendo|imagino|compreendo|aqui (pra|para)|cuidar|te ajudar|sinto muito|vamos (ajudar|avaliar|cuidar|fazer)|estou com voce|vou (ajudar|avaliar|pedir|solicitar|fazer)/,'Obrigado por me explicar. Estou preocupado.'],
 ['intro',/estudante de medicina|academi[co]+a? de medicina|sou (o |a )?(dr|dra|medic|doutor)|me chamo|meu nome|\bsou (?:[a-z]+ ){0,3}(a |o |um |uma )?(dr|dra|medic|estudante|intern|doutor)|vou (te |lhe )?atender/,'Prazer. Meu nome é Carlos. Pode me ajudar?'],
 ['hello',/\b(oi|ola|bom dia|boa tarde|boa noite|opa|ei)\b/,'Olá… estou com muita dor no peito.'],
 ['thanks',/obrigad|ate logo/,'Obrigado por me ouvir.']
]
function respond(raw,last){
 let txt=norm(raw).replace(/\b(vc|vce)\b/g,'voce').replace(/\bsr\b/g,'senhor').replace(/\bqnto?\b/g,'quanto').replace(/\bq\b/g,'que').replace(/\bt[aá]\b/g,'esta').replace(/\bpra\b/g,'para')
 if(last&&/^(e )?(ha |faz |desde )?(quanto tempo|quando|quantos anos|com que frequencia|quanto|qual|quais|quanto por dia|desde quando|qual deles)[?.!]*$/.test(txt)){
  const follow={smoke:'Há uns 30 anos. Costumo fumar um maço por dia.',meds:'Losartana, de manhã. Às vezes esqueço.',drink:'Uma ou duas cervejas no fim de semana.',previous:'Há uma semana. Durou uns cinco minutos.',family:'Meu pai infartou aos 52 anos.',history:'Descobri a pressão alta há uns cinco anos e o colesterol alto no ano passado.'}
  const k=last.tags.find(k=>follow[k])
  if(k)return {tags:[],reply:follow[k]}
 }
 let hits=lines.filter(([k,r])=>r.test(txt))
 if(txt.includes('quando')&&/quando (respira|descansa|senta|deita|se mexe)/.test(txt)&&!/comec|inici/.test(txt))hits=hits.filter(([k])=>k!=='start')
 if(/irrad|espalh|vai pra onde|vai para onde/.test(txt)&&!/e onde|onde doi/.test(txt))hits=hits.filter(([k])=>k!=='place')
 if(/qual (?:e )?(?:o )?seu nome/.test(txt))hits=hits.filter(([k])=>k!=='intro')
 if(/(posso|como) .*ajudar/.test(txt)&&!hits.some(([k])=>k==='open'))hits.push(lines.find(([k])=>k==='open'))
 if(/falta de ar|respirar|desmai/.test(txt)&&!/(seu|sua) trabalho/.test(txt))hits=hits.filter(([k])=>k!=='job')
 if(hits.some(([k])=>k==='family')&&!/e (voce|o senhor)|voce tambem/.test(txt))hits=hits.filter(([k])=>!['history','coronary','operation'].includes(k))
 if(/alerg|silden|tadal|viagra|cialis|anticoag/.test(txt)&&!/(e |quais |qual )(toma|usa|medic|remed)|uso continuo/.test(txt))hits=hits.filter(([k])=>k!=='meds')
 if(hits.some(([k])=>['pleuritic','operation','coronary','allergy','family'].includes(k)))hits=hits.filter(([k])=>k!=='previous')
 if(/respirar fundo|posicao|movimento/.test(txt))hits=hits.filter(([k])=>k!=='relief')
 if(/peso|mede/.test(txt)&&hits.some(([k])=>k==='measure'))hits=hits.filter(([k])=>k!=='kind')
 if(/habitos? aliment/.test(txt))hits=hits.filter(([k])=>k!=='smoke')
 if(/acompanhad/.test(txt)&&/dor|sintoma/.test(txt))hits=hits.filter(([k])=>k!=='home')
 if(/tomou|usa|toma|medicamento|remedio/.test(txt)&&/continuo/.test(txt))hits=hits.filter(([k])=>k!=='relief')
 if(/tempo|quando|desde/.test(txt)&&/fuma|tabag|trabalha|toma|diagnosticad/.test(txt)&&!/dor|comecou/.test(txt))hits=hits.filter(([k])=>k!=='start')
 const general=['hello','intro','empathy','open','thanks']
 let answer=hits.filter(([k])=>!general.includes(k))
 if(!answer.length)answer=hits.slice(0,1)
 answer=answer.slice(0,4)
 let tags=answer.map(x=>x[0])
 if(tags.includes('open'))tags.push('place','effort')
 if(hits.some(([k])=>k==='intro'))tags.push('intro')
 if(hits.some(([k])=>k==='empathy'))tags.push('empathy')
 return {tags,reply:answer.map(x=>x[2]).join(' ')||'Não entendi bem. Pode perguntar de outro jeito, uma coisa por vez?'}
}
const physical={
 vital:['Sinais vitais','pulse','Pressão arterial|148/92 mmHg;Pulso|91 bpm;Respiração|20 irpm;SpO₂ em ar ambiente|97%;Temperatura|36,5 °C'],
 general:['Inspeção','eye','Paciente alerta e ansioso, com palidez e sudorese. Fala frases completas. Sem cianose ou uso de musculatura acessória.'],
 heart:['Cardíaca','heart','Ausculta do precórdio. Use fones e ajuste o volume antes de iniciar.',['pcg']],
 lung:['Pulmonar','lung','Ausculta posterior. Compare os campos inferiores com fones.',['B_P50','B_P73']],
 pulse:['Pulsos','hand','Pulsos radiais simétricos. Extremidades bem perfundidas. Enchimento capilar de dois segundos. Sem edema nas pernas.'],
 palp:['Palpação','plus','A pressão sobre o esterno e as articulações costocondrais não reproduz a dor. Abdome flácido e indolor.'],
 neck:['Jugulares','person','A 45°, não se observa ingurgitamento jugular.'],
 perc:['Percussão','point','Som claro pulmonar bilateral e simétrico, inclusive nas bases.']
}
const tests={
 ecg:['ECG de 12 derivações','Traçado em repouso',''],
 trop:['Troponina I de alta sensibilidade','Sangue · primeira coleta','Troponina I|9 ng/L;Percentil 99 deste ensaio|26 ng/L;Coleta|Na chegada'],
 glu:['Glicemia capilar','Sangue · à beira do leito','Glicose|136 mg/dL'],
 cbc:['Hemograma','Sangue total','Hemoglobina|14,8 g/dL;Hematócrito|44%;Leucócitos|9.800/mm³;Plaquetas|237.000/mm³'],
 chem:['Função renal e eletrólitos','Soro','Creatinina|1,0 mg/dL;Ureia|32 mg/dL;Sódio|139 mmol/L;Potássio|4,3 mmol/L'],
 coag:['Coagulograma','Plasma','INR|1,0;TTPa|31 s;Referência do TTPa|25 a 36 s']
}
const actions={
 team:['Mobilizar a equipe de emergência','A dor persistente exige avaliação imediata e suporte da equipe.'],
 monitor:['Iniciar monitorização contínua e obter acesso venoso','A monitorização precoce ajuda a detectar arritmias. O acesso permite agir se houver deterioração.'],
 cath:['Acionar a hemodinâmica para intervenção imediata','Com o traçado disponível, a prioridade é a reperfusão. A equipe local pode realizar angioplastia sem demora.'],
 right:['Solicitar ECG com derivações direitas V3R e V4R','Com o padrão inferior no ECG, essas derivações ajudam a avaliar o ventrículo direito. Não devem atrasar a reperfusão.'],
 reassess:['Reavaliar dor, pressão e perfusão periférica','A reavaliação ajuda a identificar mudanças clínicas. É complementar e não substitui a monitorização contínua.'],
 oxygen:['Iniciar oxigênio suplementar de rotina','A saturação está em 97% em ar ambiente. Não há indicação de oxigênio de rotina neste quadro.',2],
 echo:['Aguardar o ecocardiograma antes de definir o encaminhamento','O eco pode esclarecer dúvidas, mas aqui a espera atrasaria a reperfusão indicada pelo ECG.',3],
 serial:['Aguardar nova troponina para decidir a conduta','Um valor inicial baixo não exclui infarto precoce. Neste caso, esperar nova coleta atrasaria a reperfusão.',5],
 lysis:['Priorizar fibrinólise em vez de angioplastia primária','A angioplastia primária está disponível de imediato. A fibrinólise é alternativa em cenários específicos de demora, após avaliar contraindicações.',5],
 discharge:['Liberar com retorno ambulatorial após a primeira troponina','Dor persistente e alterações isquêmicas no ECG tornam a alta insegura, mesmo com a primeira troponina abaixo do limite.',8]
}
function shuffledActions(){
 const ids=Object.keys(actions)
 for(let i=ids.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[ids[i],ids[j]]=[ids[j],ids[i]]
 }
 return ids
}
// Os segundos são pesos pedagógicos desta estação. As chaves preservam a ordem de eventos empatados.
function evaluateActions(s){
 const ids=Object.keys(s.time)
 const log=ids.filter(id=>Object.hasOwn(actions,id)).map(id=>{
  const [title,why,cost]=actions[id],at=s.time[id]
  const afterECG=ids.includes('ecg')&&ids.indexOf('ecg')<ids.indexOf(id)
  let points=0,detail=why
  if(cost)points=-cost
  else if(id==='team'||id==='monitor'){
   const max=id==='team'?2:3
   points=at<=120?max:1
   if(points<max)detail+=' Crédito parcial após os dois primeiros minutos do jogo.'
  }else if(id==='cath'||id==='right'){
   if(!afterECG)detail='A decisão veio antes do ECG inicial, sem o traçado que a fundamentaria nesta estação. '+why
   else if(id==='right')points=2
   else{
    points=at-s.time.ecg<=120?4:2
    if(points===2)detail+=' Crédito parcial pela espera superior a dois minutos de jogo após solicitar o ECG.'
   }
  }
  return {id,title,at,points,detail}
 })
 return {log,penalty:log.reduce((n,a)=>n+Math.max(0,-a.points),0)}
}
function grade(s){
 const grouped=[],has=(...keys)=>keys.every(k=>s.time[k]!=null)
 let group
 function area(name){group={name,rows:[],points:0,max:0};grouped.push(group)}
 function add(max,ok,text,evidence=''){
  group.rows.push({max,ok:!!ok,text,evidence:ok?evidence:''})
  group.points+=ok?max:0;group.max+=max
 }
 function seen(n,key,title){
  const msg=s.messages.find(m=>m.tags.includes(key))
  add(n,msg,title,msg?.q)
 }
 const f=s.form,dx=norm(f.dx||''),arg=norm(f.reason||''),plan=norm(f.plan||''),diff=norm(f.diff||'')
 const positive=(str,re)=>str.split(/[,.;!?]|\bmas\b/).some(t=>re.test(t)&&!/(^| )(nao|nego|descarto|ausencia de|improvavel|sem evidencia|afasto)\b/.test(t))
 const stemi=/\b(iamcsst|iamsst|iam c sst|stemi|scacsst|iamcst|iam com supra|iam supra)\b|\b(iam|sca|infarto|sindrome coronariana).{0,45}(supra|eleva)/
 const unsafe=/dar alta|liber(ar|o) (o )?paciente|mandar (para |pra )?casa|alta (para|com)|alta imediata|aguard(ar|o) (a )?(troponina|resultado).{0,18}(antes|para decidir)/
 const hazard=positive(plan,unsafe)||f.priority==='alta'||f.priority==='esperar'
 area('Comunicação')
 seen(4,'intro','Apresentar-se e situar seu papel')
 seen(3,'empathy','Acolher a preocupação ou explicar o que fará')
 seen(3,'exam','Pedir autorização para examinar')
 area('Anamnese')
 for(const [k,t] of Object.entries({start:'Início e duração',effort:'Atividade no início',kind:'Característica da dor',radiation:'Irradiação',relief:'Efeito do repouso ou persistência',other:'Sintomas associados, como sudorese e náusea',history:'Doenças prévias',smoke:'Tabagismo',meds:'Remédios em uso',allergy:'Alergias'}))seen(2,k,t)
 area('Avaliação inicial')
 add(5,has('vital'),'Verificar sinais vitais')
 add(3,has('pulse'),'Avaliar pulsos e perfusão')
 add(2,has('listenpcg'),'Ouvir a amostra cardíaca')
 add(2,has('listenB_P50','listenB_P73'),'Ouvir os dois campos pulmonares')
 add(3,has('listenpcg','listenB_P50','listenB_P73')&&f.sounds==='regular','Interpretar as amostras como ritmo regular e ausência de ruídos pulmonares adventícios evidentes')
 area('Investigação')
 add(8,has('ecg'),'Solicitar ECG de 12 derivações')
 add(4,s.time.ecg<=120,'Priorizar o ECG nos primeiros 2 min do jogo',s.time.ecg+' s')
 add(3,has('trop'),'Solicitar troponina')
 area('Raciocínio clínico')
 const acute=(positive(dx,stemi)||positive(dx,/infarto|\biam\b/)&&positive(dx,/supra|elevacao.*st/))&&!/sem (supra|eleva)|\bnstemi\b/.test(dx)
 add(6,acute,'Reconhecer IAM com supra de ST',f.dx)
 add(4,acute&&/inferior|diafragmatica/.test(dx),'Localizar a parede inferior')
 add(5,has('ecg')&&f.trace==='inf','Interpretar o supra em DII, DIII e aVF')
 add(4,positive(arg,/aperto|opress|peso|esforco|irradi|braco|sudore|suor frio|retroesternal/),'Relacionar o padrão da dor ou sintomas à hipótese')
 add(3,has('ecg')&&positive(arg,/supra|desnivel|eleva/)&&/avf|dii|d2|inferior/.test(arg),'Citar alteração do ST e território ou derivações na justificativa')
 add(3,/dissec|embol|\btep\b|pericard|pneumotorax|miocardite|sindrome aortica/.test(diff)&&diff.length>24,'Discutir outra causa grave de dor torácica com justificativa')
 area('Prioridades e conduta')
 const {log,penalty}=evaluateActions(s)
 const legacy=!s.order
 if(legacy){
  add(4,has('team'),'Acionar equipe de emergência durante a consulta')
  add(3,has('monitor'),'Iniciar monitorização e acesso venoso')
  add(4,has('cath','ecg')&&s.time.cath>=s.time.ecg&&f.priority==='urgente'&&!hazard,'Após o ECG, acionar hemodinâmica e priorizar reperfusão')
 }else{
  for(const [id,max] of [['team',2],['monitor',3],['cath',4],['right',2]]){
   const decision=log.find(x=>x.id===id),earned=decision?.points||0
   group.max+=max
   group.points+=earned
   group.rows.push({max,earned,ok:earned===max,text:actions[id][0],note:decision?.detail||'Não registrada. '+actions[id][1]})
  }
 }
 add(4,!hazard&&f.priority==='urgente'&&positive(plan,/angioplast|hemodinam|reperfus|\b(icp|pci)\b|cateterismo/),'Registrar estratégia de reperfusão imediata na conduta')
 if(!legacy&&penalty){
  group.deducted=Math.min(penalty,group.points)
  group.points-=group.deducted
 }
 const alerts=[
  !has('ecg')&&'Faltou solicitar o ECG.',
  (!has('team')||!has('monitor'))&&'Revise a abordagem inicial e a monitorização.',
  (hazard||!has('cath')||f.priority!=='urgente'||has('serial'))&&'Revise a urgência da reperfusão. Neste cenário, o primeiro valor de troponina não deve atrasar o acionamento da hemodinâmica.',
  has('discharge')&&'A alta proposta colocaria o paciente em risco.',
  has('lysis')&&'A escolha da estratégia de reperfusão precisa considerar a disponibilidade imediata de angioplastia.'
 ].filter(Boolean)
 return {grouped,score:grouped.reduce((n,g)=>n+g.points,0),alerts,log:legacy?[]:log,penalty,deducted:group.deducted||0}
}
