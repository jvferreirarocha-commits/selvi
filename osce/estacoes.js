const original={physical,tests,actions}
const groups=['Cardiologia','Pneumologia','Neurologia','Endocrinologia','Gastroenterologia','Cirurgia geral','Urologia','Ginecologia e obstetrícia','Reumatologia','Clínica médica']
const digits=n=>String(n).padStart(2,'0')
Object.assign(cases[0],{title:'Dor no peito',place:'Pronto atendimento',name:'Carlos Henrique',age:54,sex:'Masculino',photo:'osce/carlos.webp',opening:'Oi… estou com uma dor muito forte no peito. Estou ficando preocupado.'})
;[...scripts,...novos.map(n=>n.row)].forEach((row,i)=>{
 const item=novos[i-scripts.length]
 const [meta,title,start,kind,other,history,vitals,inspection,focus,first,second,dx,diff,initial,next,unsafe]=row.split('|')
 const [img,a,b,age,mode]=meta.split(' '), level=+mode[0], environment=mode[1]
 cases.push({evolution:item?.evolution,context:item?.context,follow:item?.follow??followUps[i],id:'p'+digits(i+2),title,name:a+' '+b,age,sex:img[0]==='m'?'Masculino':'Feminino',photo:'osce/fotos/'+(item?'p'+(i+2):img)+'.webp',
 specialty:item?.group??groups[Math.floor(i/5)],difficulty:['','Iniciante','Intermediário','Avançado'][level],minutes:10,
 place:({E:'Emergência',U:'Pronto atendimento',A:'Ambulatório'})[environment],urgent:environment==='E',
 opening:['Oi, eu precisava de ajuda. ','Olá… ','Bom dia. ','Oi, vim porque estou preocupad'+(img[0]==='f'?'a':'o')+'. '][i%4]+kind+'.',start,kind,other,history,vitals,inspection,focus,first,second,dx,diff,initial,next,unsafe,url:item?.url??readings[i]})
})
const mix=items=>items.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(pair=>pair[1])
const patient=()=>cases[s.i]
function setupCase(i){
 if(!i){({physical,tests,actions}=original);return}
 const c=cases[i], [pa,pulse,rr,sat,temp]=c.vitals.split(' ')
 const cardiacRates={60:61,66:67,72:74,78:78,84:84,96:97,102:103,108:107,114:113,120:120}
 const beat=Object.keys(cardiacRates).sort((a,b)=>Math.abs(cardiacRates[a]-pulse)-Math.abs(cardiacRates[b]-pulse))[0]
 const fields={2:[59,60],6:[68,12],7:[108,110],8:[37,73],92:[59,60]}
 const normals=[[30,31],[49,51],[87,89],[86,75],[96,92],[32,94],[50,98],[50,73]]
 const pair=fields[i]||normals[i%normals.length]
 c.audioKey=[2,8,92].includes(i)?'crackles':[6,7].includes(i)?'wheeze':'clear'
 c.audioLabels=pair.map(n=>[30,31,49,51,87,89].includes(n)?'Região média '+([30,49,87].includes(n)?'direita':'esquerda'):[86,75].includes(n)?'Ápice '+(n===86?'direito':'esquerdo'):'Base '+(n===pair[0]?'direita':'esquerda')+([32,37].includes(n)?' anterior':''))
 c.clips=['beat'+beat,...pair.map(n=>'B_P'+n)]
 physical={
 vital:['Sinais vitais','pulse','Pressão arterial|'+pa+' mmHg;Pulso|'+cardiacRates[beat]+' bpm;Respiração|'+rr+' irpm;SpO₂ em ar ambiente|'+sat+'%;Temperatura|'+temp+' °C'],
 general:['Inspeção','eye',c.inspection+'.'],
 heart:['Cardíaca','heart','Ouça o ritmo no precórdio.',[c.clips[0]]],
 lung:['Pulmonar','lung','Compare os dois campos.',c.clips.slice(1)],
 pulse:['Perfusão','hand',i===2?'Edema bilateral.':['p89','p90','p94'].includes(c.id)?'Extremidades frias. Enchimento capilar em três segundos.':'Enchimento capilar de até dois segundos.'],
 focus:['Exame dirigido','plus',c.focus+'.'],
 neuro:['Neurológico','person',c.specialty==='Neurologia'||i===47?c.inspection+'. '+c.focus:'Responde às perguntas e compreende comandos.'],
 skin:['Pele','point',[49,50,16,40,20].includes(i)?c.inspection:'Sem cianose central evidente.']
 }
 const parse=v=>{const [name,...tail]=v.split(':');const value=tail.join(':');return [name,'Resultado simulado','Achados|'+value]}
 const options={first:parse(c.first),second:parse(c.second),coag:['Coagulograma','Plasma','INR|1,05;TTPa|30 s'],sodium:['Sódio sérico','Soro','Sódio|'+(i===29?134:138)+' mmol/L'],platelet:['Contagem de plaquetas','Sangue','Plaquetas|'+(i===37?'138.000':'249.000')+'/mm³'],calcium:['Cálcio total','Soro','Cálcio|9,3 mg/dL']}
 const adjuncts=[
 ['Cloro','Cloro sérico','Cloro|102 mmol/L'],
 ['Renal','Função renal','Creatinina|0,9 mg/dL'],
 ['Tireoide','TSH','TSH|1,8 mUI/L'],
 ['Urina','Urina tipo 1','Sedimento|Sem alterações relevantes'],
 ['Hepático','Enzimas hepáticas','ALT|24 U/L;AST|28 U/L'],
 ['Magnésio','Magnésio sérico','Magnésio|1,9 mg/dL']
 ]
 const byGroup=[[1,2],[1,4],[1,5],[1,4],[1,5],[1,3],[4,5],[1,0],[1,4],[1,5]]
 const chosen=byGroup[groups.indexOf(c.specialty)]
 for(const idx of chosen){
  const [,title,result]=adjuncts[idx]
  if(![c.first,c.second].some(x=>x.startsWith(title+':')||idx===1&&/creatinina|função renal|avaliação renal/i.test(x)||idx===2&&/TSH/i.test(x)))options['alt'+idx]=[title,'Resultado simulado',result]
 }
 if(/\bs[oó]dio\b|\bna\+? \d/i.test(c.first+c.second))delete options.sodium
 if(/plaquetas/i.test(c.first+c.second))delete options.platelet
 if(c.id==='p90')delete options.calcium
 if(c.id==='p91')delete options.alt5
 if(c.id==='p40')options.mri=['Ressonância da pelve','Planejamento especializado · imagem complementar','Achados|Lesão ovariana com conteúdo hemático, compatível com endometrioma.']
 tests=Object.fromEntries(mix(Object.entries(options)))
 const extra=c.urgent?'Aguardar todos os laudos antes de iniciar suporte':'Dar alta sem combinar reavaliação ou sinais de alerta'
 actions={initial:[c.initial],next:[c.next],unsafe:[c.unsafe],delay:[extra],partial:[c.urgent?'Reavaliar sinais vitais enquanto organiza a equipe':'Registrar evolução e orientar sinais de alerta'],neutral:['Solicitar revisão administrativa do cadastro']}
}
const soundChoices={clear:'Ritmo regular e campos sem ruídos adicionais evidentes',wheeze:'Ritmo regular e sibilos expiratórios',crackles:'Ritmo regular e estertores em um ou mais campos',irregular:'Ritmo irregular e campos sem ruídos adicionais'}
const priorities={E:'Ativar resposta de emergência',U:'Avaliar e tratar no atendimento de hoje',A:'Planejar acompanhamento ambulatorial'}
function correctPriority(c){return c.urgent?'E':c.place==='Ambulatório'?'A':'U'}
function stems(text){
 return [...new Set(norm(text).split(/\W+/).filter(w=>(w.length>3||/^(avc|tsh|tc|ecg|t4|hiv|hba|pcr|hcg|tr ab|hba1c|pao|dor|b12)$/.test(w))&&!/^(este|esta|esse|essa|hoje|meses|desde|anos|dias|pelo|pela|comeco|comecou|tenho|quando|tambem|apos|para|avaliar|iniciar|paciente|tratamento|planejar|conforme|quadro|clinico|direit[ao]|esquerd[ao]|sobre|apenas|minha|muito|minutos|durante|antes|caso|fazer|como|mais|possivel|exame|exames|achado|achados|depois|causa|sintoma|sintomas|presente|controle|investigar|outro|outra|outros|sinais|necessidade|protocolo|orientar|considerar)$/.test(w)).map(w=>w.slice(0,5)))]
}
function overlap(answer,source){
 const a=stems(answer)
 return stems(source).filter(w=>a.includes(w)).length
}
function diagnosis(answer,dx){
 const a=' '+norm(answer).replace(/\W+/g,' ').trim()+' '
 const variants=dx.split('/').map(d=>norm(d).replace(/\W+/g,' '))
 if(variants.includes(a.trim()))return true
 return variants.some(d=>{
  const at=a.indexOf(' '+d+' ')
  if(at<0)return false
  const before=a.slice(0,at).split(/\b(?:mas|porem)\b/).pop()
  const after=a.slice(at+d.length+2)
  return !/\b(?:nao|descarto|improvavel|excluid[oa]|afasto|sem|ausencia de|descartad[oa])\b/.test(before)&&!/^(?:esta |foi |e )?(?:excluid[oa]|improvavel|descartad[oa])\b/.test(after)
 })
}
function scoreCase(s){
 const c=cases[s.i], f=s.form, grouped=[],log=[],alerts=[]
 const seen=k=>Object.hasOwn(s.time,k)
 let g
 function area(name){g={name,rows:[],points:0,max:0};grouped.push(g)}
 function add(max,ok,text,note='',evidence='',earned=ok?max:0){
  g.max+=max;g.points+=earned;g.rows.push({max,ok:!!ok,earned,text,note,evidence})
 }
 function asked(n,keys,text){
  const evidence=evidenceFor(s.messages,keys)
  add(n,evidence,text,'',evidence)
 }
 area('Comunicação')
 asked(4,'intro','Apresentar-se e explicar seu papel')
 asked(3,'empathy','Acolher ou explicar os próximos passos')
 asked(3,'exam','Pedir autorização para examinar')
 area('Anamnese')
 asked(4,'start','Início e evolução')
 asked(4,'kind','Caracterizar a queixa')
 asked(4,'other','Sintomas associados')
 asked(3,'history family smoke drink','Antecedentes e contexto')
 asked(3,'meds','Medicamentos em uso')
 asked(2,'allergy','Alergias')
 area('Avaliação inicial')
 add(4,seen('vital'),'Verificar sinais vitais')
 add(3,seen('general'),'Inspeção',c.inspection)
 add(3,seen('focus'),'Exame dirigido',c.focus)
 add(2,seen('listen'+c.clips[0]),'Ouvir o coração')
 const heard=c.clips.every(k=>seen('listen'+k))
 add(3,c.clips.slice(1).every(k=>seen('listen'+k)),'Ouvir os dois campos pulmonares')
 area('Investigação')
 for(const k of ['first','second'])add(6,seen(k),c[k].split(':')[0],c[k].split(':')[1])
 add(3,seen('first')&&seen('second')&&Object.keys(tests).filter(seen).length<=4,'Selecionar as duas avaliações-alvo e até duas complementares','Critério de foco do jogo. Resultados prévios e de seguimento são simulados.')
 area('Raciocínio clínico')
 const hypothesis=assessHypothesis(s.i,f.dx)
 add(9,hypothesis.points===9,'Hipótese principal',hypothesis.note,f.dx,hypothesis.points)
 add(4,heard&&f.sounds===c.audioKey,'Interpretar após ouvir as três gravações',soundChoices[c.audioKey])
 const reason=f.reason||''
 add(4,reason.length>=24&&overlap(reason,[c.title,c.kind,c.other,c.inspection,c.focus].join(' '))>0,'Relacionar a apresentação ao diagnóstico',c.kind,reason)
 add(4,['first','second'].some(k=>seen(k)&&overlap(reason,c[k]))&&reason.length>=24,'Usar achado da investigação na justificativa',c.first)
 add(4,(f.diff||'').length>20&&overlap(f.diff,c.diff)>0,'Discutir o diferencial previsto','Exemplo do roteiro: '+c.diff+'. Outras hipóteses exigem revisão docente.',f.diff)
 area('Prioridades e conduta')
 const order=Object.keys(s.time).filter(k=>Object.hasOwn(actions,k))
 const good=seen('initial')&&(!c.urgent||s.time.initial<=120)&&(!seen('next')||order.indexOf('initial')<order.indexOf('next'))
 const expected={initial:good?6:3,next:5,partial:seen('initial')?0:1,unsafe:-5,delay:-3,neutral:0}
 const details={initial:good?'Prioridade respeitada.':'Crédito parcial pela sequência ou demora na emergência.',next:'Medida específica do caso.',partial:'Medida de apoio. Vale um ponto apenas se a prioridade inicial faltar.',unsafe:'Inadequada neste cenário. A alternativa esperada era '+c.next+'.',delay:'O plano deixou uma etapa de segurança de fora.',neutral:'Sem efeito clínico na rubrica.'}
 let penalty=0
 for(const id of order){
  const points=expected[id]
  penalty+=Math.max(0,-points)
  log.push({title:actions[id][0],at:s.time[id],detail:details[id],points})
 }
 add(6,good,c.initial,'Priorize essa ação. Em emergência, o jogo considera os primeiros dois minutos.','',seen('initial')?expected.initial:+seen('partial'))
 add(5,seen('next'),c.next)
 add(2,f.priority===correctPriority(c),'Prioridade do atendimento',priorities[correctPriority(c)])
 add(2,(f.plan||'').length>=14&&overlap(f.plan,c.next+' '+c.initial)&&!diagnosis(f.plan||'',c.unsafe),'Justificar o plano com uma medida prevista',c.next,f.plan)
 g.deducted=Math.min(penalty,g.points);g.points-=g.deducted
 if(c.urgent&&!good)alerts.push('Reveja a prioridade inicial desta emergência.')
 if(penalty)alerts.push('Confira as decisões com desconto na linha do tempo.')
 return {score:grouped.reduce((a,b)=>a+b.points,0),grouped,alerts,log,penalty,deducted:g.deducted}
}
function evolutionCard(c){
 if(!c.evolution)return ''
 const [when,change,question,explanation]=c.evolution
 return `<aside class="evolution">
  <div class="label">Evolução simulada</div>
  <h3>${when}</h3>
  <p>${change}</p>
  <small>Cenário possível com o cuidado indicado. Não altera sua nota.</small>
  <details><summary>${question}</summary><p>${explanation}</p></details>
 </aside>`
}
function discussion(c){
 return `<h2>${c.dx.split('/')[0]}</h2><p>${c.start}. ${c.kind}. ${c.other}.</p>
 <p><b>Exame físico.</b> ${c.inspection}. ${c.focus}. ${soundChoices[c.audioKey]}.</p>
 <p><b>Investigação.</b> ${c.first}. ${c.second}.</p>
 <p><b>Prioridades.</b> ${c.initial}. ${c.next}.</p>
 <p><b>Compare com</b> ${c.diff.toLowerCase()}. Que achado acima mais favorece a hipótese principal?</p>
 ${evolutionCard(c)}
 <a href="${c.url}" target="_blank" rel="noopener">Consultar referência clínica ↗</a>`
}
