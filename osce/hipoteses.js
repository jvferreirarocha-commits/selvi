'use strict'
// Sinônimos específicos, conceitos parciais e qualificadores incompatíveis por estação.
// O diagnóstico diferencial e a justificativa são avaliados em campos independentes.
const assessHypothesis=(()=>{
 const clean=s=>norm(s).replace(/\btipo (um|dois)\b/g,(_,x)=>'tipo '+(x==='um'?'1':'2'))
  .replace(/\btipo (ii|i)\b/g,(_,x)=>'tipo '+x.length)
  .replace(/\bdiabete\b/g,'diabetes').replace(/\bdiabetes (?:mellitus )?tipo\s*2\b/g,'diabetes tipo 2')
  .replace(/\b(dm|avc|ave) (i|1|2)\b/g,'$1$2').replace(/\bb 12\b/g,'b12')
  .replace(/\bpre (diabetes|eclampsia)\b/g,'pre$1')
  .replace(/\b(de|do|da|dos|das|ao|em|na|no)\b/g,' ').replace(/\W+/g,' ').trim()
 const forms=s=>(s||'').split('/').map(clean).filter(Boolean)
 const has=(s,t)=>!!t&&(' '+s+' ').includes(' '+t+' ')
 const rules={"p01": ["IAM/infarto/SCA/síndrome coronariana aguda", "STEMI/IAMCSST/SCACSST/IAM C SST/IAMCST/IAM SST/IAM com supra/infarto com supra", "sem supra/sem elevação/NSTEMI/IAMSSST/SCASSST/IAM sem ST"],
 "p02": ["hipotensão/pressão baixa/queda de pressão", "queda de pressão ortostática/hipotensão ao ortostatismo", "hipertensão"],
 "p03": ["insuficiência cardíaca/IC/ICC/edema pulmonar", "ICC descompensada/insuficiência cardíaca aguda/IC aguda", "compensada"],
 "p04": ["síncope/desmaio reflexo", "síncope neurocardiogênica/reflexo vagal", "cardiogênica"],
 "p05": ["angina/doença coronariana/DAC/doença arterial coronariana", "angina pectoris estável/doença coronariana crônica", "instável/vasoespástica"],
 "p06": ["pressão alta/pressão elevada", "hipertensão arterial sistêmica/hipertensão essencial/HTA", "hipotensão/avental branco/jaleco branco"],
 "p07": ["asma/broncoespasmo", "crise de asma/asma exacerbada/crise asmática/exacerbação asmática", "asma cardíaca/estável"],
 "p08": ["doença pulmonar obstrutiva/enfisema/bronquite crônica/distúrbio obstrutivo", "doença obstrutiva pulmonar crônica/COPD", "asma"],
 "p09": ["pneumonia/broncopneumonia/infecção respiratória baixa/infecção pulmonar", "pneumonia adquirida na comunidade/broncopneumonia comunitária", "hospitalar/nosocomial"],
 "p10": ["tromboembolismo venoso/TEV/embolia", "tromboembolia pulmonar/embolia de pulmão", "gasosa/gordurosa"],
 "p11": ["tuberculose/TB", "tuberculose ativa pulmonar", "latente/extrapulmonar"],
 "p12": ["enxaqueca/migrânea/cefaleia primária", "enxaqueca sem aura", "com aura/tensional"],
 "p13": ["AVC/AVE/derrame/derrame cerebral/acidente vascular cerebral/acidente vascular encefálico", "derrame isquêmico/AVE isquêmico/AVEi/acidente vascular encefálico isquêmico/infarto cerebral", "hemorrágico/hemorragia/AIT/transitório"],
 "p14": ["meningite/síndrome meníngea", "meningite piogênica/meningite aguda bacteriana", "viral/asséptica/fúngica"],
 "p15": ["paralisia facial/paresia facial", "paralisia facial de Bell/paralisia periférica do facial", "central"],
 "p16": ["vertigem periférica/vertigem posicional/síndrome vestibular periférica", "vertigem paroxística posicional benigna/vertigem posicional benigna", "central"],
 "p17": ["diabetes/diabetes mellitus/DM/hiperglicemia crônica", "DM tipo 2/DM 2/diabetes mellitus 2", "tipo 1/DM1/gestacional/insipidus/pré diabetes"],
 "p18": ["cetoacidose/cetose diabética/crise hiperglicêmica/acidose metabólica com cetose/descompensação diabética", "cetoacidose do diabetes/DKA", "sem cetose/alcoólica"],
 "p19": ["hipotireoidismo/hipofunção tireoidiana", "hipofunção tireoidiana primária", "central/secundário/hipertireoidismo"],
 "p20": ["hipertireoidismo/tireotoxicose", "Basedow/bócio difuso tóxico", "hipotireoidismo"],
 "p21": ["hipoglicemia/glicemia baixa/hipoglicemia medicamentosa", "hipoglicemia induzida por insulina/hipoglicemia insulínica", "hiperglicemia"],
 "p22": ["refluxo/refluxo ácido", "doença do refluxo gastroesofágico/refluxo gastro esofágico", "vesicoureteral"],
 "p23": ["pancreatite/inflamação pancreática", "inflamação aguda do pâncreas", "crônica isolada"],
 "p24": ["síndrome de má absorção/má absorção intestinal", "enteropatia por glúten/enteropatia sensível ao glúten", "não celíaca/alergia ao trigo"],
 "p25": ["colite/doença inflamatória intestinal/DII/proctocolite", "retocolite ulcerosa/colite ulcerosa/RCUI", "infecciosa/Crohn/isquêmica"],
 "p26": ["úlcera péptica/doença ulcerosa péptica/úlcera gastroduodenal", "úlcera péptica duodenal/úlcera de duodeno", "gástrica"],
 "p27": ["abdome agudo inflamatório/abdômen agudo inflamatório/abdome agudo/abdômen agudo", "apendicite", "crônica"],
 "p28": ["colecistite/inflamação da vesícula/abdome agudo inflamatório", "inflamação aguda da vesícula", "crônica"],
 "p29": ["obstrução intestinal/oclusão intestinal/abdome agudo obstrutivo", "oclusão intestinal mecânica/íleo mecânico", "paralítico/funcional"],
 "p30": ["diverticulite/doença diverticular", "diverticulite simples/diverticulite aguda não complicada", "perfurada/com abscesso/diverticulite complicada"],
 "p31": ["hérnia/hérnia inguinal/hérnia de parede abdominal", "hérnia inguinal redutível", "estrangulada/encarcerada/femoral/umbilical"],
 "p32": ["infecção urinária/ITU/infecção do trato urinário", "infecção urinária baixa/infecção do trato urinário inferior/infecção da bexiga", "alta/pielonefrite/intersticial"],
 "p33": ["infecção urinária/ITU/infecção do trato urinário", "infecção urinária alta/infecção do trato urinário superior/infecção renal", "baixa/cistite"],
 "p34": ["nefrolitíase/pedra no rim/cálculo renal/litíase renal/litíase urinária/cólica renal", "cálculo no ureter/litíase ureteral", "vesical"],
 "p35": ["hiperplasia prostática/aumento prostático/prostatismo", "hiperplasia benigna prostática/hipertrofia prostática benigna", "maligna"],
 "p36": ["escroto agudo/síndrome escrotal aguda/isquemia testicular", "torção do testículo/torção de cordão espermático", "apêndice testicular/hidátide"],
 "p37": ["gestação de localização desconhecida/gravidez de localização indeterminada/hemorragia do primeiro trimestre", "gestação extrauterina/gravidez extrauterina/gravidez tubária/gestação tubária", "intrauterina/tópica"],
 "p38": ["pré-eclâmpsia/DHEG/síndrome hipertensiva da gestação/doença hipertensiva específica da gestação", "pré eclâmpsia grave/pré eclâmpsia com sinais de gravidade/pré eclâmpsia com critérios de gravidade", "sem gravidade/sem sinais de gravidade/leve"],
 "p39": ["infecção pélvica/salpingite/infecção genital alta", "doença pélvica inflamatória/salpingite aguda", ""],
 "p40": ["endometriose/endometrioma", "endometriose infiltrativa", "superficial isolada"],
 "p41": ["ovários policísticos/hiperandrogenismo/disfunção ovulatória", "síndrome do ovário policístico/SOPC", ""],
 "p42": ["artrite por cristais/monoartrite aguda/artrite microcristalina", "artrite por cristais de urato/gota aguda/podagra", "pseudogota/pirofosfato/séptica"],
 "p43": ["artrite inflamatória/poliartrite/artrite autoimune", "poliartrite reumatoide", "séptica/reativa/psoriásica"],
 "p44": ["artrose/osteoartrite/osteoartrose/doença articular degenerativa", "artrose de joelho/artrose no joelho/osteoartrose do joelho", "quadril/ombro"],
 "p45": ["neuropatia do mediano/compressão do nervo mediano/neuropatia compressiva", "compressão do nervo mediano no punho/síndrome do canal do carpo", "ulnar"],
 "p46": ["espondiloartrite/espondiloartropatia/lombalgia inflamatória", "espondiloartrite axial radiográfica", ""],
 "p47": ["anemia/anemia microcítica/ferropenia/deficiência de ferro", "anemia por deficiência de ferro/anemia por falta de ferro/anemia sideropênica", "hemolítica/megaloblástica"],
 "p48": ["anemia macrocítica/anemia megaloblástica/anemia", "deficiência de cobalamina/carência de B12", "ferropriva"],
 "p49": ["trombose venosa/trombose/tromboembolismo venoso/TEV", "trombose profunda/trombose de veias profundas", "superficial/arterial"],
 "p50": ["infecção herpética/herpes", "herpes zoster", "simples/genital/labial"],
 "p51": ["celulite/infecção de pele/infecção de partes moles", "celulite bacteriana não purulenta", "celulite purulenta/com abscesso"],
 "p52": ["abdome agudo inflamatório/abdômen agudo inflamatório/abdome agudo/abdômen agudo", "apendicite", "crônica"],
 "p53": ["infecção de pele/infecção cutânea purulenta/infecção de partes moles", "abscesso de pele/abscesso subcutâneo", "perianal/dentário"],
 "p54": ["fissura/lesão anal/ferida anal", "fissura anorretal", "crônica"],
 "p55": ["hipercolesterolemia/dislipidemia/hiperlipidemia", "hipercolesterolemia hereditária", "secundária"],
 "p56": ["insuficiência arterial/claudicação/claudicação intermitente/isquemia de membro", "doença arterial obstrutiva dos membros inferiores/arteriopatia periférica", "venosa/neurogênica"],
 "p57": ["hipertensão/HAS/pressão alta", "hipertensão de avental branco/hipertensão do jaleco/hipertensão isolada de consultório", "mascarada/sustentada"],
 "p58": ["apneia do sono/apneia/distúrbio respiratório do sono", "síndrome da apneia obstrutiva do sono/SAHOS", "central"],
 "p59": ["asma/broncoespasmo/doença respiratória ocupacional", "asma induzida pelo trabalho/asma laboral/asma associada ao trabalho", "cardíaca/asma prévia"],
 "p60": ["bronquite/traqueobronquite/infecção respiratória baixa", "bronquite infecciosa aguda", "crônica"],
 "p61": ["cefaleia primária/cefaleia por estresse", "cefaleia tipo tensão/cefaleia do tipo tensão/dor de cabeça tensional", "enxaqueca/em salvas"],
 "p62": ["parkinsonismo/síndrome parkinsoniana/síndrome extrapiramidal", "mal de Parkinson", "medicamentoso/atípico/secundário"],
 "p63": ["tremor de ação/tremor postural/tremor cinético", "tremor familiar essencial", "parkinsoniano"],
 "p64": ["transtorno de movimento relacionado ao sono/inquietação motora noturna", "doença de Willis Ekbom/síndrome da perna inquieta", ""],
 "p65": ["disglicemia/hiperglicemia/resistência à insulina", "hiperglicemia intermediária", "diabetes tipo 2/DM2"],
 "p66": ["resistência à insulina/obesidade abdominal", "síndrome X metabólica", ""],
 "p67": ["insuficiência adrenal/insuficiência suprarrenal/hipocortisolismo", "insuficiência adrenocortical primária/hipocortisolismo primário", "secundário/secundária/central"],
 "p68": ["transtorno intestinal funcional/distúrbio intestinal funcional/diarreia funcional", "síndrome do cólon irritável", "inflamatória"],
 "p69": ["intolerância alimentar/intolerância a carboidratos/má absorção de carboidratos", "hipolactasia", "alergia à lactose"],
 "p70": ["parasitose intestinal/protozoose intestinal/parasitose", "giardia lamblia", "amebíase"],
 "p71": ["diarreia associada a antibióticos/colite infecciosa/diarreia pós antibiótico", "colite por C difficile/infecção por clostridium difficile", "sem infecção"],
 "p72": ["uretrite/uretrite bacteriana/infecção sexualmente transmissível", "uretrite por gonococo/uretrite por neisseria gonorrhoeae", "não gonocócica/clamídia"],
 "p73": ["incontinência urinária/incontinência", "incontinência urinária aos esforços/incontinência urinária por esforço", "urgência/por transbordamento"],
 "p74": ["prostatite/infecção urinária/ITU/infecção prostática", "prostatite aguda bacteriana", "crônica/abacteriana"],
 "p75": ["vulvovaginite/vaginite/micose vaginal", "vulvovaginite candidiásica/monilíase vaginal", "bacteriana"],
 "p76": ["disbiose vaginal/infecção vaginal", "vaginose por gardnerella/disbiose vaginal bacteriana", "fúngica"],
 "p77": ["vaginite/vulvovaginite/infecção sexualmente transmissível", "tricomonose/trichomonas vaginalis", "fúngica"],
 "p78": ["diabetes/diabetes mellitus/hiperglicemia na gestação", "diabetes da gestação/diabetes na gravidez", "pré gestacional/tipo 1/tipo 2/manifesto"],
 "p79": ["polimialgia/síndrome inflamatória das cinturas", "polimialgia reumática provável", ""],
 "p80": ["síndrome dolorosa crônica/dor crônica generalizada/dor nociplástica", "síndrome da fibromialgia", ""],
 "p81": ["síndrome seca/síndrome sicca/doença autoimune sistêmica", "doença de Sjögren", ""],
 "p82": ["doença autoimune sistêmica/conectivite/lúpus cutâneo/lúpus", "lúpus eritematoso sistêmico", "discoide isolado"],
 "p83": ["síndrome mononucleósica/faringite viral/tonsilite viral", "infecção por epstein barr", ""],
 "p84": ["faringite/amigdalite/faringoamigdalite/faringite bacteriana/amigdalite bacteriana", "faringite por estreptococo/amigdalite por estreptococo/faringoamigdalite por estreptococo", "viral"],
 "p85": ["exposição ocupacional/exposição biológica/exposição ao HIV", "exposição percutânea ao hiv/acidente com agulha contaminada", "infecção confirmada/HIV confirmado"],
 "p86": ["sífilis/sífilis recente/úlcera genital infecciosa", "sífilis em fase primária/lues primária", "secundária/terciária/latente"],
 "p87": ["dissecção aórtica/dissecção de aorta/síndrome aórtica aguda", "dissecção da aorta tipo B/dissecção de aorta descendente/dissecção Stanford B", "tipo A/Stanford A"],
 "p88": ["pericardite/inflamação do pericárdio", "pericardite aguda viral", "crônica/constritiva"],
 "p89": ["lesão renal aguda/insuficiência renal aguda/IRA/LRA/azotemia", "insuficiência renal pré renal/lesão renal pré renal/IRA por desidratação/LRA por hipovolemia", "pós renal/intrínseca/obstrutiva"],
 "p90": ["hipercalcemia/hipercalcemia grave", "hipercalcemia por malignidade/hipercalcemia paraneoplásica/hipercalcemia do câncer", "hipocalcemia/por hiperparatireoidismo"],
 "p91": ["taquicardia regular de QRS estreito/taquicardia paroxística/taquiarritmia", "taquicardia de reentrada nodal", "sinusal"],
 "p92": ["IRA intrínseca/LRA intrínseca/lesão renal aguda/insuficiência renal aguda/IRA/LRA", "injúria tubular aguda/necrose tubular isquêmica", "pré renal/pós renal"],
 "p93": ["doença intersticial pulmonar/doença pulmonar intersticial/pneumopatia intersticial/fibrose pulmonar/doença pulmonar intersticial fibrosante/doença intersticial pulmonar fibrosante", "pneumopatia intersticial usual/UIP", "pneumonia intersticial não específica"],
 "p94": ["crise hiperglicêmica/descompensação diabética/hiperglicemia grave/diabetes descompensado", "síndrome hiperosmolar hiperglicêmica/estado hiperosmolar não cetótico", "cetoacidose isolada"],
 "p95": ["neuropatia óptica/neurite óptica/neurite retrobulbar/neurite do nervo óptico/neurite óptica retrobulbar", "neurite óptica do olho direito/neurite óptica à direita/neurite óptica OD/neurite retrobulbar direita/neurite do nervo óptico direito", "esquerda/bilateral/isquêmica"],
 "p96": ["hiponatremia/hiponatremia hipotônica/distúrbio do sódio", "hiponatremia induzida por hidroclorotiazida/hiponatremia por tiazida", "hipernatremia/hipertônica"]}
 const table=cases.map(c=>{
  const [partial,synonyms,opposite]=rules[c.id].map(forms)
  const full=[...new Set([...forms(c.dx),...synonyms])].filter(a=>!partial.includes(a))
  return {full,partial,opposite,name:c.dx?.split('/')[0]||'Infarto com supra de ST inferior'}
 })
 // Uma edição ou transposição em um termo longo. Preservar siglas, subtipos e números.
 function typo(a,b){
  if(Math.min(a.length,b.length)<6||Math.abs(a.length-b.length)>1||/\d/.test(a+b))return false
  if(a.length>b.length)return typo(b,a)
  let p=0
  while(p<a.length&&a[p]===b[p])p++
  if(a.length!==b.length)return a.slice(p)===b.slice(p+1)
  return a.slice(p+1)===b.slice(p+1)||(a[p]===b[p+1]&&a[p+1]===b[p]&&a.slice(p+2)===b.slice(p+2))
 }
 function approximate(words,form){
  const terms=form.split(' ')
  for(let j=0;j<=words.length-terms.length;j++){
   let errors=0
   if(terms.every((term,i)=>term===words[j+i]||(++errors===1&&typo(words[j+i],term))))return true
  }
  return false
 }
 const negative=/\b(?:descarto|descartad[ao]|afasto|afastad[ao]|nega|nego|excluo|excluir|excluid[ao]|improvavel|descartar|ausencia de|sem (?:sinais|evidencia|suspeita|criterios)|nao(?! (?:complicada|purulenta|cetotico|gonococica)\b))\b/
 function classify(raw,index){
  const {full,partial,opposite}=table[index]
  const text=norm(raw.replace(/\bc\/\s*/gi,'com ').replace(/\bs\/\s*/gi,'sem ').replace(/[;\n]+/g,'. ').replace(/\b([a-z])\./gi,'$1'))
   .replace(/\bnao (?:descarto|excluo|afasto|posso descartar|posso excluir)\b/g,'possivel')
   .replace(/\b(?:como )?(?:diagnostico )?diferencial\b.*$/,'')
  let points=0,why='missing',location=false
  for(const clause of text.split(/\b(?:mas|porem|contudo|e sim)\b|[,;!?]|\.(?: |$)/)){
   const answer=clean(clause).replace(/\b(?:falta|perda|entrada|saida|passagem|fluxo|via|pouco|sem) ar\b/g,'dispneia').trim(),words=answer.split(' ')
   if(!answer)continue
   const exact=full.some(x=>has(answer,x))
   const near=!exact&&!partial.some(t=>t===answer)&&full.some(x=>approximate(words,x))
   const general=partial.some(x=>has(answer,x)||approximate(words,x))
   const infarct=!index&&/\b(iam|infarto|sca|sindrome coronariana)\b/.test(answer)&&/\b(supra\w*|elevacao (?:segmento )?st)\b/.test(answer)
   if(!exact&&!near&&!general&&!infarct)continue
   if(negative.test(clause.trim())||/^(?:sem|nao)\b/.test(answer)||/\b(?:descart|negad|afastad|improvav|pouco provavel)/.test(answer.replace(/\bnao complicada\b/g,''))){
    if(!points)why='negative'
    continue
   }
   if(opposite.some(x=>has(answer,x))||(!index&&/\bsem (?:supra\w*|elevacao)/.test(answer))){
    if(!points)why='conflict'
    continue
   }
   if(/^(?:historia|historico|antecedente|antecedentes|familia|pai|mae)\b/.test(answer))continue
   const qualified=exact||near||infarct
   const score=index?(qualified?9:5):(qualified?6:3)
   if(score>=points){
    points=score
    why=qualified?(near&&!infarct?'spelling':'full'):'partial'
    location=!index&&/\b(inferior|diafragmatica|inferoposterior|inferolateral)\b/.test(answer)
   }
  }
  if(!index&&points&&/\b(?:iam|infarto|stemi|iamcsst)\b[^.?!]*,\s*(?:em |de )?(?:parede |regiao )?inferior\b/.test(text))location=true
  return {points,why,location}
 }
 return function(index,value=''){
  const result=classify(value||'',index)
  const {name}=table[index]
  const hints={
   13:'Indique o tipo de AVC que os dados sustentam.',
   17:'Especifique o tipo de diabetes.',
   25:'Indique a forma de doença intestinal sugerida pela endoscopia e pela biópsia.',
   27:'Localize a origem da inflamação abdominal.',
   32:'Especifique o segmento do trato urinário afetado.',
   33:'Relacione a dor lombar e os sinais sistêmicos à localização da infecção.',
   38:'Registre também os sinais de gravidade.',
   47:'Indique a causa da anemia usando os exames de ferro.',
   52:'Localize a origem da inflamação abdominal.',
   87:'Classifique a dissecção pela região da aorta envolvida.',
   89:'Especifique o mecanismo da lesão renal.',
   92:'Especifique o tipo de lesão sugerido pelo sedimento.',
   95:'Indique o nervo e o lado afetado.',
   96:'Relacione o distúrbio à medicação em duplicidade.'
  }
  const feedback={
   full:'Hipótese reconhecida.',spelling:'Hipótese reconhecida com uma pequena diferença de grafia.',
   partial:index?(hints[index+1]||'Você reconheceu parte do quadro. Compare a sua hipótese com o diagnóstico mais específico.'):'Você reconheceu a síndrome. Faltou caracterizar a alteração de ST.',
   negative:'A hipótese apareceu como negada ou descartada.',
   conflict:'Um detalhe da hipótese é incompatível com o quadro.',
   missing:value?'O roteiro não reconheceu a hipótese informada.':'Hipótese não preenchida.'
  }
  return {...result,note:feedback[result.why]+' Resposta de referência — '+name+'.'}
 }
})()
