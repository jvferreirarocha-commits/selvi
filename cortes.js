// Diagramas vetoriais originais. Cada elemento é um alvo de estudo.
function corte(id,detalhe=false){
 const rosa='url(#rosa)',cor=(i,c)=>i===id?rosa:c
 let body='',box='0 0 500 500'
 const path=(d,fill,stroke='none',w=1,attr='')=>body+='<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+attr+'/>'
 const oval=(x,y,a,b,fill,stroke='none',w=1)=>body+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
 function tube(d,i,w,c='#945f4e',dash=false){
  const active=i===id,sz=w+(active?3:0)
  path(d,'none',active?'#8d1645':'#754739',sz+2,dash?'stroke-dasharray="8 8"':'')
  path(d,'none',active?'#ef387c':c,sz,dash?'stroke-dasharray="8 8"':'')
  if(w>6&&!dash)path(d,'none',active?'#ff9ac0':'#ffffff50',sz*.24,'transform="translate(0 -2)"')
 }
 const repeat=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 const capsule='M352 163C400 68 314 22 230 29C92 40 41 143 53 275C63 412 145 477 258 470C347 467 400 411 363 339C344 301 298 296 303 246C307 205 334 203 352 163Z'
 const ring='M296 193C344 145 320 86 250 83C156 78 99 148 106 258C112 367 184 426 262 410C338 396 341 351 293 324Q216 264 296 193Z'
 if(id<1030){
  const seg=id>=1020
  path(capsule,cor(1001,'url(#rim)'),cor(1000,'#985c49'),id===1000?11:5)
  path(capsule,'none','#ffffff75',2,'transform="translate(0 3)"')
  path(ring,'#ead0ab')
  const lobes=[[285,102,232,183,28],[183,108,210,197,-28],[126,197,189,225,-72],[129,303,195,279,-112],[181,380,226,316,-150],[292,383,268,320,155]]
  const pipe=(d,i,w)=>{path(d,'none','#ae835d',w+3);path(d,'none',cor(i,'#ffefcf'),w)}
  pipe('M304 256Q360 253 389 314C414 365 404 424 417 469',1009,18)
  pipe('M225 205Q258 217 274 251M206 249L275 250M232 302Q252 276 275 256',1007,21)
  path('M258 216Q291 240 324 245L343 256L327 271Q288 267 260 290Q278 253 258 216',cor(1008,'#fff0ce'),'#ba9164',2)
  lobes.forEach(([x,y,u,v,angle],j)=>{
   const tx=j<2?225:j<4?206:232,ty=j<2?205:j<4?249:302
   pipe('M'+u+' '+v+' L'+tx+' '+ty,1006,14)
   body+='<g transform="translate('+u+' '+v+') rotate('+angle+')">'
   path('M-23 -9Q-18 14 0 13Q19 12 22 -10L0 -2Z',cor(1006,'#fff2d7'),'#b79369',2)
   const h=Math.hypot(x-u,y-v)*.94
   path('M-44 -'+(h-9)+' Q-48 -'+(h+9)+' 0 -'+(h+10)+' Q48 -'+(h+10)+' 44 -'+(h-9)+' L10 0Q0 11 -10 0Z',id===1002||id===1003&&j===2?rosa:'url(#pyr)','#9b594d',1.4)
   repeat(16,i=>path('M'+(i*5-38)+' -'+(h-4)+' L'+(i*.82-6)+' -5','none','#fff0d555',1.6))
   if(id===1005&&j===2)oval(0,0,11,7,rosa)
   body+='</g>'
  })
  if(id===1004)path('M101 253Q132 233 180 251L187 260Q139 259 106 280Z',rosa)
  if(seg){
   const branches=['M396 235Q301 217 263 167T244 74','M373 238Q298 218 208 186L144 127','M353 249Q281 243 196 276L130 315','M385 252Q327 290 269 345L239 420','M375 245Q313 265 231 242L159 227']
   const draw=i=>tube(branches[i],1021+i,10,'#b77963',i===4)
   ;[4,0,1,2,3].filter(i=>i!==id-1021).forEach(draw)
   if(id>1020)draw(id-1021)
   tube('M461 244Q427 242 386 244L357 241',1020,21,'#ac6958')
  }
  if(detalhe)box=seg?'90 50 390 390':id===1009?'180 214 290 290':id===1000||id===1001||id===1002?'28 10 468 468':'70 112 288 288'
 }else if(id<1040){
  path('M25 119 Q250 -54 475 119L475 460H25Z','url(#rim)','#a96c52',5)
  for(const x of [135,365]){
   body+='<g transform="translate('+x+' 0)">'
   path('M-92 266Q0 162 92 266L14 447Q0 463 -14 447Z','url(#pyr)')
   repeat(21,i=>path('M'+(i*7-70)+' '+(231+(i-10)**2*.38)+'L'+(i*1.1-11)+' 433','none','#fff0d55e',2));body+='</g>'
  }
  tube('M250 465V261',1030,17)
  tube('M40 257 Q129 154 250 261 Q358 160 460 255',1031,12)
  ;[77,137,199,301,362,423].forEach((x,i)=>{
   const y=[226,208,226,226,211,228][i]
   tube('M'+x+' '+y+' q-5 -46 2 -112',1032,6)
   if(i!==2)for(let j=0;j<3;j++){
    path('M'+x+' '+(y-38-30*j)+'l'+(j%2?18:-17)+' -15','none','#925640',3)
    oval(x+(j%2?18:-17),y-53-30*j,6,6,'#9c6350')
   }
  })
  tube('M199 145Q225 143 238 117',1033,6)
  oval(253,97,32,30,'#fae4cc','#b48c71',3)
  repeat(7,i=>oval(253+12*Math.cos(i*.9),97+11*Math.sin(i*.9),10,10,cor(1034,'#b37a6a'),id===1034?'#b92258':'#824934',2))
  tube('M273 106Q288 121 282 159',1035,4)
  if(detalhe)box=id<1032?'98 165 311 311':'125 25 236 236'
 }else if(id<1050){
  path('M18 33H482V236Q228 212 18 236Z','#f4ddc8')
  path('M18 236Q228 212 482 236V469H18Z','#ecd2c3')
  repeat(24,i=>path('M'+(30+i*19)+' 245l-5 214','none','#cf9a8235',3))
  oval(106,121,59,55,cor(1041,'#fff2df'),'#996f56',4)
  oval(106,121,45,42,'#f0dac1')
  tube('M22 98L86 117',-1,9,'#af6454');tube('M85 130L25 157',-1,5)
  repeat(8,i=>oval(107+18*Math.cos(.8*i),121+17*Math.sin(.8*i),14,15,cor(1040,'#bc7568'),id===1040?'#ad1f52':'#975341',2))
  const duct=(d,k)=>tube(d,k,15,'#e9be85')
  duct('M157 123 C197 114 156 53 206 62S230 133 191 148S160 190 211 191Q236 192 231 222',1042)
  duct('M231 222Q244 312 231 405Q230 436 256 437',id===1045?1045:1043)
  duct('M256 437Q281 438 280 402L280 178',id===1045?1045:1044)
  duct('M280 178Q285 139 255 129C216 88 292 48 321 78S293 164 350 164Q389 166 415 197',1046)
  duct('M415 70V455M473 120Q440 135 415 177M468 246L415 286',1047)
  if(detalhe)box=id<1042?'5 25 204 204':id===1042||id===1046?'105 14 353 353':id===1047?'130 80 370 390':'114 136 340 340'
 }else if(id<1060){
  const outline='M54 318Q114 78 228 64C306 55 331 182 444 292Q484 349 437 390Q364 443 280 386Q210 338 120 390Q24 435 54 318Z'
  ;[[1,1050,'#966a50'],[.95,1051,'#edc48b'],[.82,1052,'#db995c'],[.57,1053,'#b46b5e'],[.42,1054,'#755052']].forEach(([s,k,c])=>{
   body+='<g transform="translate(246 250) scale('+s+') translate(-246 -250)">'
   path(outline,cor(k,c),'#73452c55',1)
   if(k===1052)repeat(120,i=>{let t=i*.05236;path('M246 250l'+(Math.cos(t)*260)+' '+(Math.sin(t)*260),'none','#ffebc252',2,'clip-path="url(#fibras)"')})
   body+='</g>'
  })
  body='<defs><clipPath id="fibras"><path d="'+outline+'"/></clipPath></defs>'+body
  if(detalhe)box=id===1054?'109 116 266 266':'78 40 298 298'
 }else{
  tube('M167 260C168 145 265 69 413 75',-1,31,'#87a3ad')
  tube('M319 246C319 84 308 34 244 44C172 55 249 115 198 142',-1,35,'#c78171')
  tube('M93 79V321',-1,32,'#87a3ad')
  tube('M324 142L452 121M324 162L459 168',-1,18,'#c78171')
  path('M67 242C22 119 174 76 230 143C304 76 461 127 435 277C422 369 363 424 306 465Q117 397 67 242Z','#ab685d','#834638',4)
  path('M84 222C40 109 238 99 217 217L166 254Z',cor(1060,'#abc2c6'))
  path('M96 251Q105 342 262 412L228 241Z',cor(1062,'#abc2c6'))
  path('M261 204C246 89 417 119 409 207L328 235Z',cor(1064,'#f6c6a9'))
  path('M262 239Q268 387 311 419Q384 360 402 243Z',cor(1066,'#f6c6a9'))
  const flap=(d,k)=>{path(d,'none','#774839',13);path(d,'none',k===id?'#ff3b87':'#fff2db',k===id?11:8)}
  flap('M105 232L141 262M202 229L177 260',1061);flap('M303 223L331 259M397 223L366 259',1065)
  flap('M186 194q8 24 19 5q6 23 16 6',1063);flap('M260 217q9 23 19 3q10 19 18 -4',1067)
  if(detalhe)box=id===1063?'125 140 160 160':id===1067?'212 159 155 155':id<1064?'28 77 323 329':'165 78 317 364'
 }
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'"><defs><linearGradient id="rosa" x2="0.3" y2="1"><stop stop-color="#ff76a5"/><stop offset=".6" stop-color="#e62673"/><stop offset="1" stop-color="#ab1347"/></linearGradient><radialGradient id="rim"><stop stop-color="#fff0d7"/><stop offset="1" stop-color="#d79677"/></radialGradient><linearGradient id="pyr" x2=".3" y2="1"><stop stop-color="#a65d53"/><stop offset="1" stop-color="#efb494"/></linearGradient></defs>'+body+'</svg>')
}
