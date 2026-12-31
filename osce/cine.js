// Original procedural teaching loops. Links are references for the findings, not image sources.
const cineAssets=(()=>{
 const pi=Math.PI,tau=2*pi,cos=Math.cos,sin=Math.sin
 const guide='https://www.acep.org/sonoguide/'
 const pmc=id=>'https://pmc.ncbi.nlm.nih.gov/articles/PMC'+id+'/'
 const W=400,H=270,N=W*H
 let g,layer,frame,noise
 function init(c){
  if(g)return
  layer=(c.canvas.ownerDocument||document).createElement('canvas')
  layer.width=W;layer.height=H
  g=layer.getContext('2d',{willReadFrequently:true})
  let seed=143,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  noise=new Float32Array(N*2)
  for(let j=0;j<2*N;j++)noise[j]=rand()+rand()+rand()-1.5
 }
 // Segments are cubic Bézier curves in the 800 × 540 acquisition field.
 const grey=x=>typeof x==='string'?x:'rgb('+x+','+x+','+x+')'
 function ink(v,w){
  if(w){g.strokeStyle=grey(v);g.lineWidth=w;g.stroke()}
  else{g.fillStyle=grey(v);g.fill()}
 }
 function path(v,w,x,y,...b){
  g.beginPath();g.moveTo(x,y)
  for(let i=0;i<b.length;i+=6)g.bezierCurveTo(...b.slice(i,i+6))
  ink(v,w)
 }
 function oval(x,y,a,b,v,r=0,w=0){g.beginPath();g.ellipse(x,y,a,b,r,0,tau);ink(v,w)}
 function line(x,y,a,b,v,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);ink(v,w)}
 function label(c,s,x,y,size=18,color='#c5edec',align='left'){
  c.font='500 '+size+'px system-ui,sans-serif';c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y)
 }
 function skin(y,phase){
  for(let i=0;i<4;i++){
   let h=y+i*8
   path([196,85,52,144][i],6,-20,h,180,h+6*phase,520,h-6*phase,820,h)
  }
 }
 function tissue(h=68){
  g.fillStyle=grey(h);g.fillRect(-80,-100,1000,800)
  for(let i=0;i<76;i++){
   const x=(i*97)%915-40,y=(i*53)%590-30
   oval(x,y,25+12*sin(i),7+3*cos(i),h+22*sin(i*17),0.5*sin(i))
  }
  for(let i=1;i<26;i++){
   let x=(i*257)%790-55,y=30+(i*139)%485
   path(79+i%4*12,3,x,y,x+49,y-5,x+71,y+15*sin(i),x+126,y+20*sin(i))
  }
 }
 function caliper(x,y,a,b,text){
  frame.push(c=>{
   const col='#ffdf80'
   c.strokeStyle=col;c.lineWidth=2
   c.setLineDash([2,5]);c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.setLineDash([])
   for(const [u,v] of [[x,y],[a,b]]){
    c.beginPath();c.moveTo(u-9,v);c.lineTo(u+9,v);c.moveTo(u,v-9);c.lineTo(u,v+9);c.stroke()
   }
   c.fillStyle='#0a1019e0';c.fillRect(a+12,b-21,text.length*11+8,27);label(c,text,a+16,b,17,col)
  })
 }
 function scan(c,t,mode,render){
  init(c);frame=[]
  const u=sin(t*tau),z=cos(t*tau)
  g.save();g.setTransform(.5,0,0,.5,0,0);g.lineCap='round'
  g.fillStyle='#000';g.fillRect(0,0,800,540)
  const note=render(t,u,z)
  g.restore()
  const img=g.getImageData(0,0,W,H),d=img.data
  const row=Math.floor(4*u)*W,shift=Math.floor(5*z)
  for(let y=1;y<H-1;y++){
   const start=y*W,offset=N/2+row+shift+start
   for(let x=2;x<W-2;x++){
    const j=start+x,k=j*4,q=offset+x
    // Axial and lateral scatter, beam attenuation and frame-to-frame decorrelation.
    const speckle=(noise[q-1]+noise[q+1]+1.6*noise[q])*.32+noise[j]*.31
    const gain=(mode.startsWith('echo')?.96:1.09)-.26*y/H
    const v=(d[k]*.48+d[k+4]*.13+d[k-4]*.13+d[k+4*W]*.13+d[k-4*W]*.13)
    const p=(v*(1+speckle)+speckle*16)*gain
    d[k]=p*.98;d[k+1]=p;d[k+2]=p*1.025
   }
  }
  g.putImageData(img,0,0)
  c.save();c.fillStyle='#06090e';c.fillRect(0,0,800,540);c.save()
  c.beginPath()
  if(mode==='linear')c.rect(28,50,744,450)
  else{
   const [y,a,r1,r2]=mode.startsWith('echo')?[22,.82,15,485]:mode==='tv'?[12,1.08,58,495]:[-102,.695,184,610]
   c.arc(400,y,r2,pi/2-a,pi/2+a)
   c.arc(400,y,r1,pi/2+a,pi/2-a,true)
  }
  c.closePath();c.clip()
  c.imageSmoothingEnabled=true;c.drawImage(layer,0,0,800,540)
  for(const f of frame)f(c)
  c.restore()
  label(c,mode==='echo2'?'A2C':mode==='echo'?'A4C':mode==='tv'?'TV':mode==='linear'?'L12':'C5',26,30,16)
  label(c,note,400,30,18,'#f1f5fd','center')
  label(c,'CINE',770,30,15,'#8db6bf','right')
  c.restore()
 }
 const make=(title,source,mode,draw)=>({title,source,draw:(c,t)=>scan(c,t,mode,draw)})
 function press(t){return Math.pow(sin(pi*t),4)}
 function appendice(t,u,z){
  let d=press(t),y=270-64*d
  tissue(69);skin(55,1-d)
  path(130,7,0,181-44*d,271,174-48*d,511,145-40*d,800,169-57*d)
  oval(328,y-5,309,115,123,-.04)
  for(let j=0;j<16;j++)oval(69+j*34,y+(j%2?68:-66),36,22,104+sin(j)*28,j)
  // Graded compression shifts the surrounding bowel and leaves the lumen patent.
  for(const [v,w] of [[166,94],[33,86],[153,59],[42,43],[11,30]]){
   path(v,w,-22,y+34,186,y+56,299,y-17,404,y-17,456,y-16,503,y-12,536+u*9,y-2)
  }
  path(143,6,64,435-52*d,283,341-63*d,473,411-61*d,789,348-69*d)
  oval(444,469-60*d,267,77,47,-.12)
  for(let i=0;i<6;i++)path(95,3,156,495+i*9-63*d,300,448+i*9-64*d,467,421+i*9-63*d,671,423+i*9-63*d)
  caliper(403,y-62,403,y+28,'9 mm')
  return 'Fossa ilíaca direita  ·  longitudinal  ·  '+(d>.35?'compressão':'repouso')
 }
 function poplitea(t,u,z){
  let d=press(t),y=262-d*72,a=62+sin(t*tau*9)*3
  tissue(74);skin(54,1-d)
  for(let j=0;j<12;j++){
   const b=130+j*34-d*(j<4?45:67)
   path(96,4,0,b+53,223,b+14,418,b-33,803,b+25)
  }
  oval(360,y,90,74-d*6,157,-.08)
  oval(360,y,85,68-d*6,11,-.08)
  oval(354,y+7,72,56-d*6,46,-.08)
  oval(366,y+23,52,34,52,-.2)
  oval(451,y+142,a+7,a+7-16*d,155)
  oval(451,y+142,a,a-16*d,5)
  for(let i=0;i<5;i++)oval(525+i%2*18,y-67+i*10,10,7,142)
  oval(559,y-42,60,34,118,.5,4)
  return 'Fossa poplítea direita  ·  transversal  ·  '+(d>.35?'compressão':'repouso')
 }
 function pele(t,u,z){
  tissue(48);skin(56,u)
  g.save();g.translate(67*u,5*z)
  for(let j=0;j<4;j++)for(let i=-2;i<10;i++){
   let x=25+104*i+49*(j%2),y=119+j*57+10*sin(i*5+j)
   oval(x,y,47+10*sin(j*7+i),24+4*cos(i),110+16*cos(i*6+j*3),.2*cos(i*j))
   oval(x+3,y,36,15,83,-.1)
  }
  path(161,9,-80,337,226,365,454,315,910,342)
  for(let j=0;j<13;j++)line(-90,393+j*11,910,324+j*11,76+j%3*13,2)
  g.restore()
  return 'Perna esquerda  ·  planos superficiais'
 }


 function vesicula(inflamed){
  return (t,u,z)=>{
   tissue(83)
   const dy=18*u
   g.save();g.translate(0,dy)
   for(const [v,w] of [[150,27],[13,18]])path(v,w,192,258,327,235,376,142,601,211)
   for(const [v,w] of [[157,17],[7,11]])path(v,w,359,203,414,157,447,122,493,118)
   if(inflamed)path(11,0,247,245,240,144,365,114,412,162,302,163,280,213,247,245)
   const shape=[211,340,189,267,235,183,318,182,443,176,483,240,560,236,651,225,638,317,567,317,411,318,426,401,287,394,249,393,222,377,211,340]
   path(7,0,...shape)
   if(inflamed){
    path(126,32,...shape);path(58,20,...shape);path(145,6,...shape)
   }else path(139,10,...shape)
   const stones=inflamed?[[560,278,25]]:[[312+13*z,366,19],[352+13*z,356,17],[397+13*z,344,16]]
   for(const [x,y,r] of stones){
    const d=(x-400)*.29
    path(10,2*r,x,y,x+d/3,y+66,x+d,y+190,x+d,y+300)
    oval(x,y,r,r,17)
    path(238,9,x-r,y-2,x-r*.5,y-r*1.4,x+r*.6,y-r*1.4,x+r,y-2)
   }
   g.restore()
   if(inflamed)caliper(331,166+dy,331,198+dy,'6 mm')
   return 'Hipocôndrio direito  ·  eixo longo'
  }
 }
 function escroto(t,u,z){
  tissue(54);skin(62,z)
  path(151,7,403,71,375,167,401,350,388,482)
  const pulse=(1+cos(t*tau*11))/2
  for(let i=0;i<2;i++){
   let x=i?568:235,y=i?239+u*7:278+u*7,a=i?163:138,b=i?119+u*7:105+u*7
   oval(x,y,a+10,b+9,14);oval(x,y,a+3,b+3,165);oval(x,y,a,b,i?59:79)
   if(i)for(let j=0;j<10;j++)oval(x+99*cos(j*8),y+55*sin(j*5.1),25,15,55+17*sin(j))
   path(170,5,x-66,y+b*.8,x-13,y+b*.87,x+29,y+b*.81,x+64,y+b*.69)
  }
  frame.push(c=>{
   c.strokeStyle='#75b8b8';c.lineWidth=1;c.strokeRect(63,98,674,329)
   for(let i=1;i<=30;i++){
    let x=236+112*sin(i*12)*cos(i),y=276+u*7+69*cos(i*5.2)
    if(i>24){x=558+109*sin(i*3);y=410+5*cos(i)}
    c.fillStyle=i%3?'#f04616':'#126ef8';c.globalAlpha=.55+.4*pulse
    c.beginPath();c.ellipse(x,y,3+6*pulse,2.6+2*pulse,i,0,tau);c.fill()
   }
   c.globalAlpha=1
   label(c,'D',88,140,22,'white');label(c,'E',684,140,22,'white')
  })
  return 'Bolsa escrotal  ·  transversal  ·  Doppler'
 }
 function prostata(t,u,z){
  tissue(79)
  if(t>=.55){
   g.save();g.translate(12*u,9*z)
   oval(400,299,218,104,137,-.32)
   oval(400,299,208,97,49,-.32)
   oval(400,300,142,43,136,-.32)
   for(let j=0;j<5;j++)oval(260+62*j,316-20*j,25,22,32,-.3)
   path(153,6,210,291,350,210,448,179,603,204)
   g.restore()
   return 'Rim '+(t<.775?'direito':'esquerdo')+'  ·  longitudinal'
  }
  oval(400,231,131-u*8,89,150)
  oval(400,232,125-u*8,82,6)
  oval(400,389,125,95,155)
  oval(400,388,119,88,61)
  oval(350,378,62,69,89,-.2);oval(450,378,62,69,93,.2)
  path(164,5,400,307,409,366,378,391,397,472)
  for(let i=0;i<11;i++)oval(400+51*cos(i*4),369+sin(i)*29,5,3,132)
  caliper(281,394,519,394,'50 mm')
  return 'Pelve  ·  pós-miccional  ·  transversal'
 }
 function pelve(ectopic){
  return (t,u,z)=>{
   tissue(94)
   g.save();g.translate(12*u,9*z)
   if(!ectopic && t>=.55){
    oval(414,204,188,104,67,-.21)
    path(137,9,234,249,383,234,424,182,530,175)
    path(30,0,310,350,340,305,375,261,436,285,473,298,464,318,505,338,439,301,446,397,374,362,339,346,358,340,310,350)
    path(161,5,220,355,332,379,391,420,563,357)
    g.restore()
    return 'Colo uterino  ·  plano sagital'
   }
   if(ectopic){
    path(9,0,222,337,316,411,464,375,593,327,482,459,281,473,222,337)
    oval(507,238,122,103,62,.21)
    oval(512,234,83,23,142,.3)
    oval(512,234,71,6,55,.3)
    oval(181,242,57,46,54,.2)
    for(let j=0;j<4;j++)oval(189+19*sin(j*2),238+20*cos(j*2),10,12,14)
    oval(305,256,84,76,134,-.21)
    oval(305,256,68+z*5,61,183,-.21)
    oval(305,256,53+z*6,46,5,-.21)
    oval(319,263,16,16,178);oval(319,263,10,10,6)
   }else{
    oval(392,288,202,164,67,.16)
    oval(382,288,163+u*14,144,145,.16)
    oval(382,288,156+u*14,137,39,.16)
    for(let j=0;j<4;j++)oval(533+26*sin(j*2),223+24*cos(j*2),10,12,14)
   }
   g.restore()
   return ectopic?'Anexo direito  ·  transversal':'Região ovariana  ·  transversal'
  }
 }
 function echo(stress){
  return (t,u,z)=>{
   const load=stress&&t>=.33&&t<.67
   const p=Math.pow((1-cos(t*tau*(stress?(load?12:9):12)))/2,1.35)
   tissue(29);g.translate(0,35);g.scale(1,.94)
   // A2C: inferior wall on screen left, anterior wall on screen right.
   const x=stress?400:457,b=312-26*p
   const left=x-87+32*p,right=x+87-(load?5:32)*p
   oval(x,261,124,183,112)
   oval(x,264,116,180,83)
   if(!stress){
    path(94,36,393,125,308,144,258,236,261,b,242,438,337,452,373,409,403,323,333,231,393,125)
    path(9,0,377,140,300+27*p,182,271+26*p,226,279+26*p,b,237,424,317,448,362,395,381,361,309,238,377,140)
    const h=b+14
    path(187,6,278+26*p,h,300,h+4,311,h-4,(310-15*(1-p)),h-49*(1-p))
    path(174,6,356,h,335,h,318,h,(313+13*(1-p)),h-58*(1-p))
   }
   path(9,0,x,108,left,134,left-12,b-71,left,b,x-46,b+34,x-85,393,x-48,424,x-18,457,x+80,436,x+72,385,x+63,328,right-5,328,right,b,right+8,239,right,127,x,108)
   oval(left+13,254,10,27,92,-.3);oval(right-13,252,10,26,82,.4)
   path(195,7,left,b,left+29,b-5,x-6,b+9,x-2-26*(1-p),b-57*(1-p))
   path(174,7,right,b,right-23,b-5,x+2,b+8,x+2+26*(1-p),b-45*(1-p))
   return stress?'Apical 2 câmaras  ·  '+(load?'esforço':t<.33?'repouso':'recuperação'):'Apical 4 câmaras'
  }
 }
 return {
  p05:make('Ecocardiograma de estresse','https://www.asecho.org/wp-content/uploads/2025/04/Stress-Echo-2020.pdf','echo2',echo(true)),
  p10:make('Ecocardiograma',guide+'basic/cardiac/','echo',echo(false)),
  p23:make('Ultrassom abdominal',guide+'basic/gallbladder','convex',vesicula(false)),
  p28:make('Ultrassom abdominal',guide+'basic/gallbladder','convex',vesicula(true)),
  p35:make('Ultrassom urinário',pmc(5269525),'convex',prostata),
  p36:make('Doppler escrotal',guide+'advanced/testicular','linear',escroto),
  p37:make('Ultrassom transvaginal',pmc(5769947),'tv',pelve(true)),
  p40:make('Ultrassom transvaginal',pmc(6808616),'tv',pelve(false)),
  p49:make('Ultrassom venoso compressivo',guide+'basic/dvt','linear',poplitea),
  p51:make('Ultrassom de partes moles',guide+'basic/soft-tissue-ultrasound','linear',pele),
  p52:make('Ultrassom da fossa ilíaca direita',guide+'advanced/appendicitis','linear',appendice)
 }
})()
