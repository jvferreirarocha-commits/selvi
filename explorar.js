;(()=>{
 const pic=document.querySelector('.prep figure img,#bone,#preview')
 if(!pic)return
 const views=[...document.querySelectorAll('.angles button,#primary,#other')].filter((b,i,a)=>a.indexOf(b)===i).slice(0,2)
 const open=document.createElement('button'),modal=document.createElement('dialog')
 open.className='ampliar'
 open.textContent='⤢ Ampliar'
 const parent=pic.parentElement
 if(getComputedStyle(parent).position==='static')parent.style.position='relative'
 parent.append(open)
 modal.id='expandido'
 modal.setAttribute('aria-label','Explorar imagem')
 modal.innerHTML='<div class="controls"><button>Trocar vista</button><button>Fechar ×</button></div><div class="zoomArea"><img alt="" draggable="false"></div><div class="controls"><button aria-label="Diminuir">−</button><button title="Centralizar">100%</button><button aria-label="Aumentar">+</button></div>'
 document.body.append(modal)
 const [swap,close,minus,reset,plus]=modal.querySelectorAll('button')
 const zoomArea=modal.querySelector('.zoomArea'),image=zoomArea.firstChild,pts=new Map()
 let z=1,x=0,y=0
 function paint(){
  const cap=(v,d)=>Math.max(-d,Math.min(d,v))
  x=cap(x,(z-1)*zoomArea.clientWidth/2);y=cap(y,(z-1)*zoomArea.clientHeight/2)
  image.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'
  reset.textContent=Math.round(100*z)+'%'
 }
 function zoom(f,a=0,b=0){
  const next=Math.min(6,Math.max(1,z*f))
  x=a+(x-a)*next/z;y=b+(y-b)*next/z;z=next;paint()
 }
 reset.onclick=()=>{x=y=0;z=1;paint()}
 plus.onclick=()=>zoom(1.4);minus.onclick=()=>zoom(1/1.4)
 close.onclick=()=>modal.close()
 function sync(){
  if(!pic.hasAttribute('src')){image.removeAttribute('src');return}
  image.src=pic.src;image.alt=pic.alt
  swap.disabled=views.length<2
 }
 new MutationObserver(()=>{if(modal.open)sync()}).observe(pic,{attributes:true,attributeFilter:['src']})
 swap.onclick=()=>{views.find(b=>b.getAttribute('aria-pressed')!=='true')?.click();reset.click()}
 open.onclick=pic.onclick=()=>{if(pic.hasAttribute('src')){modal.showModal();sync();reset.click()}}
 modal.onclose=()=>{pts.clear();image.removeAttribute('src')}
 zoomArea.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?.88:1.14)}
 zoomArea.onpointerdown=e=>{zoomArea.setPointerCapture(e.pointerId);pts.set(e.pointerId,e)}
 zoomArea.onlostpointercapture=zoomArea.onpointercancel=zoomArea.onpointerup=e=>pts.delete(e.pointerId)
 zoomArea.onpointermove=e=>{
  const old=pts.get(e.pointerId)
  if(!old)return
  pts.set(e.pointerId,e)
  if(pts.size===1){x+=e.clientX-old.clientX;y+=e.clientY-old.clientY;paint()}
  else if(pts.size===2){
   const p=[...pts.values()].find(q=>q!==e),r=zoomArea.getBoundingClientRect()
   const dist=q=>Math.hypot(p.clientX-q.clientX,p.clientY-q.clientY)
   zoom(dist(e)/Math.max(1,dist(old)),(p.clientX+e.clientX-r.width)/2-r.left,(p.clientY+e.clientY-r.height)/2-r.top)
  }
 }
})()
