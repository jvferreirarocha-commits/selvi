'use strict'
// Um único relógio (ms) determina o estado das valvas, fluxos e traçados.
const cardio=(()=>{
 const phases=[
  [0,'Fim do enchimento','A contração do átrio completa o enchimento do ventrículo esquerdo. A onda P antecede a contração atrial.'],
  [180,'Contração isovolumétrica','A pressão ventricular supera a atrial e fecha a mitral. Com as duas valvas fechadas, a pressão sobe sem variar o volume. O fechamento das valvas atrioventriculares se associa à primeira bulha (B1).'],
  [240,'Ejeção','A pressão ventricular supera a da aorta e abre a valva aórtica. O sangue sai do ventrículo, cujo volume cai de 120 para 50 mL.'],
  [500,'Relaxamento isovolumétrico','A valva aórtica se fecha, evento associado à segunda bulha (B2). O ventrículo relaxa com as duas valvas fechadas. A pressão cai enquanto o volume permanece em 50 mL.'],
  [570,'Enchimento ventricular','A pressão no ventrículo cai abaixo da pressão atrial. A mitral se abre e o sangue passa do átrio ao ventrículo, primeiro rapidamente e depois mais devagar.']
 ]
 // Interpolação cúbica de Hermite, tangentes nulas nos extremos.
 function curve(points){
  const slope=points.slice(1).map(([x,y],i)=>(y-points[i][1])/(x-points[i][0]))
  const tangents=points.map((p,i)=>{
   const a=slope[i-1],b=slope[i]
   return a*b>0?2*a*b/(a+b):0
  })
  return x=>{
   let i=0
   while(i<points.length-2&&x>points[i+1][0])i++
   const [x1,y1]=points[i],[x2,y2]=points[i+1],dx=x2-x1,u=Math.max(0,Math.min(1,(x-x1)/dx))
   return y1+(y2-y1)*u*u*(3-2*u)+dx*u*(1-u)*((1-u)*tangents[i]-u*tangents[i+1])
  }
 }
 const ao=curve([[0,91],[180,83],[240,80],[305,112],[353,120],[440,111],[500,100],[509,97],[525,101],[630,98],[800,91]])
 const lv=curve([[0,5],[80,6],[147,9],[180,10],[202,26],[240,80],[305,117],[353,124],[440,113],[500,100],[533,45],[570,10],[610,3],[695,4],[800,5]])
 const la=curve([[0,7],[76,8],[135,12],[180,10],[203,12],[265,6],[335,4],[480,9],[553,11],[570,10],[615,6],[680,5],[800,7]])
 const vol=curve([[0,103],[68,104],[134,116],[180,120],[240,120],[295,102],[370,69],[446,54],[500,50],[570,50],[622,79],[680,95],[730,101],[800,103]])
 const ecg=curve([[0,0],[19,0],[54,.16],[94,0],[145,0],[156,-.12],[172,1.05],[190,-.32],[210,0],[312,0],[396,.32],[472,0],[800,0]])
 function sample(t){
  const phase=phases.reduce((ix,[at],i)=>t>=at?i:ix,0)
  return {phase,lv:lv(t),ao:ao(t),la:la(t),vol:vol(t),ecg:ecg(t),mitral:phase===4||phase===0,aortic:phase===2}
 }
 const posture=[
  curve([[0,93],[6,78],[15,91],[24,94],[40,93]]),
  curve([[0,72],[8,88],[20,79],[40,78]]),
  curve([[0,93],[6,74],[22,77],[40,76]]),
  curve([[0,72],[8,76],[20,75],[40,74]])
 ]
 function output(h,v,r){const flow=h*v/1000;return {flow,map:5+flow*r}}
 return {phases,sample,output,posture:(t,i)=>posture.slice(i*2,i*2+2).map(f=>f(t))}
})()

function ventricle(){
 return `<svg class="cut" role="img" aria-label="Corte esquemático do coração esquerdo" viewBox="0 0 360 310">
 <defs>
 <linearGradient id="muscle" x1="0" x2="1" y2=".5"><stop stop-color="#9c2747"/><stop offset=".5" stop-color="#ff9985"/><stop offset="1" stop-color="#76213f"/></linearGradient>
 <radialGradient id="blood"><stop stop-color="#d44460"/><stop offset="1" stop-color="#620d2b"/></radialGradient>
 <marker id="tip" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path fill="#ffebbe" d="M0 0L5 2.5 0 5Z"/></marker>
 </defs>
 <g stroke-linecap="round" stroke="#c85963" stroke-width="15"><path d="M135 44L126 20M156 37L158 13M178 43L188 23M238 87L292 65M237 95L298 102"/></g>
 <path d="M112 99Q66 48 66 127Q67 194 115 222L132 147" fill="#77334c" stroke="#ae5264" stroke-width="5"/>
 <path d="M103 161C74 36 118 8 174 22Q219 34 202 101L155 111Q179 47 145 68Q134 78 143 131Z" fill="url(#muscle)"/>
 <path d="M173 136Q140 57 204 54Q293 50 248 136Z" fill="url(#blood)" stroke="url(#muscle)" stroke-width="11"/>
 <path d="M108 116Q68 173 123 235Q174 278 235 289C302 298 300 161 238 125L157 128Z" stroke="#e98d81" stroke-width="2" fill="url(#muscle)"/>
 <path d="M102 158Q128 245 235 271M115 144Q138 214 185 248M249 149Q287 230 251 267" stroke="#ffb29e" stroke-width="1.6" opacity=".6" fill="none"/>
 <path id="cavity" fill="url(#blood)"/>
 <path d="M121 139Q98 22 157 46" fill="none" stroke="#640e2c" stroke-width="31" stroke-linecap="round"/>
 <g stroke="#ffe0b9" stroke-width="5" fill="none" stroke-linecap="round"><path id="mv"/><path id="av"/></g>
 <path id="stream" fill="none" stroke="#ffebbe" stroke-dasharray="3 7" stroke-linecap="round" stroke-width="2.5" marker-end="url(#tip)"/>
 <path d="M68 44H89L109 59M273 43H248L225 78M89 243H111L164 205" stroke="#ffebdf" fill="none"/>
 <g font-family="Arial" fill="#fff8ef" font-size="14"><text x="22" y="48">Aorta</text><text x="275" y="47">Átrio esq.</text><text x="8" y="245">Ventrículo</text><text x="23" y="261">esquerdo</text></g></svg>`
}
function moveHeart(m,t){
 const d=(m.vol-50)/70
 $('#cavity').setAttribute('d',`M107 120Q102 162 ${170-16*d} ${202+26*d}C${228+36*d} ${242+56*d} ${207+55*d} 176 232 126L163 126Q138 139 134 108Z`)
 $('#mv').setAttribute('d',m.mitral?'M173 128Q186 141 177 163M224 128Q215 141 224 152':'M173 128Q184 121 198 134Q212 121 224 128')
 $('#av').setAttribute('d',m.aortic?'M100 109Q109 98 99 88M133 104Q124 95 130 84':'M100 109Q105 114 117 104Q127 111 133 104')
 const stream=$('#stream')
 stream.setAttribute('d',m.mitral?'M201 90Q198 142 193 181':m.aortic?'M178 198Q111 148 116 83Q116 45 151 46':'')
 stream.setAttribute('stroke-dashoffset',-t/6)
}
