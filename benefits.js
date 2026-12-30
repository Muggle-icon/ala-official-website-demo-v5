// Each rectangle in the WebP sprite sheets uses the original 1600 × 1200 motion coordinates.
(() => {
const sheetRects={"monto":{"0":[0,1204,183,268],"1":[195,1204,183,268],"2":[390,1204,183,268],"3":[585,1204,183,268],"4":[780,1204,183,268],"5":[975,1204,183,268],"6":[1170,1204,183,268],"7":[1365,1204,183,268],"8":[1560,1204,183,268],"9":[0,1484,183,268],"tex":[0,0,1536,540],"knob":[0,552,340,340],"track":[0,904,1536,288],"cursor":[1548,904,241,280],"$":[195,1484,183,268],",":[390,1484,183,268],"MXN":[585,1484,354,268]},"pago":{"base":[0,0,1600,1200],"active":[0,1212,324,336],"glass":[336,1212,324,336],"pointer":[672,1212,261,308],"press":[945,1212,288,296],"off14":[1245,1212,328,256],"on14":[0,1560,328,256],"off15":[340,1560,328,256],"on15":[680,1560,328,256],"off29":[1020,1560,328,256],"on29":[1360,1560,328,256],"off30":[0,1828,328,256],"on30":[340,1828,328,256],"d14":[680,1828,268,220],"d15":[960,1828,268,220],"d29":[1240,1828,268,220],"d30":[1520,1828,268,220],"jun":[0,2096,392,220],"vence":[404,2096,488,200]}};
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),sm=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)},smooth=(a,b,t)=>{let x=clamp((t-a)/(b-a));return x*x*x*(10+x*(6*x-15))}

const gradient=(c,bounds,stops)=>{let g=c.createLinearGradient(...bounds);stops.forEach(([t,color])=>g.addColorStop(t,color));return g}
const vert=(c,a,b,stops)=>gradient(c,[0,a,0,b],stops)

const silver=[[0,'#d1d9e6'],[.055,'#fdfdff'],[.19,'#b8bece'],[.31,'#f9faff'],[.44,'#ced3df'],[.65,'#f9fbff'],[.776,'#bcc4d1'],[.938,'#f9faff'],[1,'#b2bbd1']]

function bubble(c,tip,tex) {
 const outline=(d)=>{let x=122+d,r=130-d,b=476-d,y=101+d,z=1414-d,stop=560-1.27*d,half=77-d*.227
  c.beginPath();c.moveTo(x+r,y);c.lineTo(z-r,y);c.arcTo(z,y,z,y+r,r);c.lineTo(z,b-r);c.arcTo(z,b,z-r,b,r)
  c.lineTo(tip+half,b);c.quadraticCurveTo(tip+half-14,b,tip+half-22,b+11);c.lineTo(tip+5.0,stop-6);c.quadraticCurveTo(tip,stop+1,tip-5,stop-6);c.lineTo(tip-half+22,b+11);c.quadraticCurveTo(tip-half+14,b,tip-half,b)
  c.lineTo(x+r,b);c.arcTo(x,b,x,b-r,r);c.lineTo(x,y+r);c.arcTo(x,y,x+r,y,r);c.closePath()}
 const fill=(d,color)=>{outline(d);c.fillStyle=color;c.fill()}
 c.save();c.lineJoin='round'
 fill(-1,vert(c,100,528,[[0,'#c9cdd8'],[.28,'#c8d1e4'],[.73,'#929ab2'],[1,'#68728c']]))
 fill(.8,vert(c,103,507,[[0,'#b1b8c8'],[.22,'#f8fbff'],[.73,'#909ab0'],[1,'#626b82']]))
 fill(3.9,vert(c,103,483,[[0,'#fff'],[.5,'#cdd2dc'],[1,'#9da6b9']]))
 fill(8,gradient(c,[103,130,1415,334],silver))
 fill(8,vert(c,109,470,[[0,'#ffffff64'],[.14,'#ffffff0b'],[.44,'#bdc9e25e'],[.89,'#ebedff31'],[1,'#fcfdff87']]))
 fill(20.6,vert(c,105,476,[[0,'#aabcd7'],[.32,'#788699'],[.68,'#ffffff'],[1,'#fdfdff']]))
 fill(23.1,vert(c,125,457,[[0,'#021052'],[.25,'#052984'],[.74,'#1538b8'],[1,'#0056fa']]))
 outline(25);c.save();c.clip();tex('tex',0,0)
 c.translate(0,5)
 for(let [lw,opacity] of [[39,.055],[29,.08],[21,.12],[13,.19],[6,.34]]){outline(25);c.lineWidth=lw;c.strokeStyle='rgba(0,5,63,'+opacity+')';c.stroke()}
 c.restore()
 c.restore()
}

// Label artwork is shared with the approved five-second amount animation.
const amountLabels={"ask":[0,0,1560,144],"max":[0,144,1560,144],"need":[0,288,1560,144],"selected":[0,432,1560,144],"left":[0,576,456,132],"right":[0,720,645,132]};
function amountRenderer(c,blit) {
 const charWidth=a=>a===','?46:133
 const num=n=>'$'+n.toLocaleString('en-US')
 function amount(n,x,y,scale){
  const amt=num(n)
  let len=0
  for(const d of amt)len+=charWidth(d)
  c.save();c.translate(x,y);c.scale(scale,scale);c.translate(-(len+334)/2,0)
  for(const d of amt){const step=charWidth(d);blit(d,step/2-91.5,-134);c.translate(step,0)}
  blit('MXN',6,-134)
  c.restore()
 }
 const gloss=[[0,'#b2bbcd'],[.065,'#e1e7f1'],[.16,'#f8fbff'],[.26,'#dbe1ef'],[.43,'#f6f9ff'],[.6,'#d6deea'],[.76,'#f3f6ff'],[.92,'#d7deed'],[1,'#bdc9dc']]
 function tile(x,y,w,h,r,fill){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
 }
 function rail(x,pressure,chosen){
  const plate=(d,g)=>tile(88+d,592+d,1424-d*2,420-d*2,110-d,g)
  const accent=gradient(c,[92,990,1508,990],[[0,'#ffb400'],[.25,'#ff7026'],[.47,'#ff3949'],[.77,'#ff009b'],[1,'#df00cb']])
  tile(88,629,1424,397,110,accent)
  plate(0,vert(c,592,1012,[[0,'#c0c7d5'],[.015,'#edf3fc'],[.08,'#919db5'],[.39,'#eef2f7'],[.71,'#9fadc5'],[.95,'#ffffff'],[1,'#a2b0c1']]))
  plate(5,gradient(c,[80,627,1485,862],silver))
  plate(10,vert(c,601,1002,[[0,'#949eb6'],[.018,'#fefeff'],[.22,'#c9d4e3'],[.96,'#fff'],[1,'#f8fcff']]))
  plate(15,gradient(c,[103,602,1489,856],gloss))
  plate(15,vert(c,603,1000,[[0,'#adbcd369'],[.06,'#e5ebf950'],[.36,'#f8fbff2b'],[.82,'#dfe7f59c'],[.97,'#edf2f9a1'],[1,'#f9fbff']]))
  for(let j=0;j<80;j++){const y=636+4*j; c.fillStyle=j%2?'rgba(89,119,171,.023)':'rgba(255,255,255,.055)';c.fillRect(150,y,1300,1.2)}
  const cap=(x,y,w,h,color)=>tile(x,y,w,h,h/2,color)
  cap(288,711,1024,74,vert(c,711,785,[[0,'#a1b1cf'],[.55,'#c4d4e5'],[1,'#ffffff']]))
  cap(294,717,1012,61,vert(c,717,778,[[0,'#6586aa'],[.19,'#93bee1'],[.72,'#bbdafa'],[1,'#b6d3f7']]))
  c.save();c.beginPath();c.rect(294,717,x-294,62);c.clip()
  cap(294,717,1012,61,vert(c,718,777,[[0,'#052491'],[.16,'#093bd1'],[.65,'#174bff'],[1,'#095aff']]))
  c.restore()
  c.lineWidth=22;c.lineCap='round';c.strokeStyle='#08192f'
  c.beginPath();c.moveTo(168,747);c.lineTo(227,747);c.moveTo(1366,747);c.lineTo(1436,747);c.moveTo(1401,712);c.lineTo(1401,782);c.stroke()
  for(let i=0;i<=30;i++){
    const tx=378+i*844/30,h=i%5?11:22
    c.save();c.globalAlpha=.8036
    cap(tx-2.5,871,5,h,tx<=x?'#5d81f0':'#97a7bf')
    c.restore()
  }
  blit('left',226,901,304,88)
  blit('right',1007,901,430,88)
  c.save();c.translate(x,747)
  const k=.968-.06*pressure+.046*chosen;c.scale(k,k)
  blit('knob',-170,-170)
  c.restore()
 }
 return function draw(seconds,input=null,active=false){
  const t=seconds%5,manual=input!=null
  const a=smooth(.44,1.461,t),b=smooth(2.3,3.36,t)
  const v=manual?input:5000+45000*(a-b)
  const n=clamp(Math.round(v/100)*100,100,50000)
  const x=378+(v-100)/49900*844
  const press=manual?+active:sm(.218,.42,t)-sm(3.36,3.55,t)
  const end=manual?0:sm(3.36,3.55,t)-sm(3.55,3.82,t)
  const top=manual?0:sm(1.34,1.59,t)-sm(2.17,2.42,t)
  const picked=manual?0:sm(3.20,3.46,t)-sm(4.63,4.94,t)
  c.clearRect(0,0,1600,1200)
  rail(x,press,end)
  c.save();c.translate(32,24);c.scale(1,1.101)
  bubble(c,x-32,blit)
  c.restore()
  const show=(key,alpha,dy)=>{
   const opacity=sm(.5,1,alpha)
   if(opacity<=0)return
   c.save();c.globalAlpha=opacity;blit(key,280,183+dy,1040,96);c.restore()
  }
  if(manual) show(active?'ask':'selected',1,0)
  else {
    show('ask',1-top-picked,-16*(top+picked))
    show('max',top,18*(1-top))
    show('need',picked,18*(1-picked))
  }
  const big=manual?Number(n>=10000):sm(.54,.69,t)-sm(3.02,3.19,t)
  amount(n,800,386,(.935-.075*big)*(1+.028*end))
  if(!manual){
   const approach=sm(.016,.304,t),leave=sm(3.38,3.734,t)
   const alpha=approach-leave
   if(alpha>0){
    c.save();c.globalAlpha=alpha
    c.translate(x+31+100*(1-approach)+31*leave,771+62*(1-approach)+52*leave+6*press)
    c.rotate(-.065+.025*a)
    const k=.689-.045*press;c.scale(k,k)
    c.shadowBlur=11;c.shadowColor='rgba(12,27,68,.22)';c.shadowOffsetY=7
    blit('cursor',-40,-24)
    c.restore()
   }
  }
  return n
 }
}

// Same drawing routine for transparent WebP and the user-controlled canvas.
function calendarRenderer(c,blit){
 const clamp=x=>Math.max(0,Math.min(1,x))
 const S=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 const mix=(a,b,t)=>a+(b-a)*t
 const days=[14,15,29,30],centers=[[326,538],[612,538],[326,830],[612,830]]
 const keys=[
   {day:14,t:.405,x:375,y:582,ang:-.055,move:.39,ax:28,ay:-44},
   {day:29,t:1.245,x:381,y:865,ang:-.136,move:.388,ax:-26,ay:-8},
   {day:30,t:2.166,x:665,y:866,ang:-.14,move:.414,ax:7,ay:-21},
   {day:15,t:3.15,x:663,y:581,ang:-.049,move:.419,ax:25,ay:12}
 ]
 function im(k,x,y,w,h,o=1){
   if(o<.001)return
   c.globalAlpha=clamp(o);blit(k,x-w*.5,y-h*.5,w,h);c.globalAlpha=1
 }
 function keyDay(n,x,y,v,p,q,h){
  const cap=q*v,hov=h*(1-v),scale=1+v*q*.116-p*.1+.04*hov
  const off=-5.3*cap+6*p-2*hov
  im('active',x,y,324,336,v*(1-S(.1,.99,cap)))
  im('glass',x,y+off,324,336,cap)
  im('press',x,y,288,296,p*.9)
  im('off'+n,x,y+off,164*scale,128*scale,1-S(.27,1,v))
  im('on'+n,x,y+off,164*scale,128*scale,v)
  if(v>.44){
   const r=8.3*S(.44,.98,v)*(1+.12*q)
   c.fillStyle='#143bfa';c.beginPath();c.arc(x,y+62+off+3.6*cap,r,0,2*Math.PI);c.fill()
  }
 }
 // One two-digit drum rolls a single step. The currency and the month never scroll.
 function detail(a,b,t,q){
  const z=mix(.71,1,q),size=mix(.878,1,q)
  const x0=1095-(197*size+z*(27+84+16+145))/2
  const dy=824-4*q
  const x1=x0+197*size+(27+42)*z
  const x2=x1+(42+16+72.5)*z
  im('vence',x0+98.5*size,dy,244*size,100*size)
  im('jun',x2,dy,196*z,110*z)
  if(a===b||t<=0||t>=1){
   im('d'+(t>=1?b:a),x1,dy,134*z,110*z)
  }else{
   const sign=b>a?1:-1, len=77*z
   c.save();c.beginPath();c.rect(x1-56*z,dy-36*z,112*z,77*z);c.clip()
   let s=1-.22*Math.sin(t*Math.PI)
   im('d'+a,x1,dy-len*t*sign,134*z,110*z*s,1-S(.12,.76,t))
   im('d'+b,x1,dy+len*(1-t)*sign,134*z,110*z*s,S(.24,.87,t))
   c.restore()
  }
 }
 function pose(time){
   const v={day:15,t:-4,x:528,y:708,ang:-.148}
   let from=v,cur=v,prev=v,mp=0,x=v.x,y=v.y,angle=v.ang,hover=null
   for(const to of keys){
     if(time>=to.t){prev=cur;cur=to}
     const f=clamp((time-to.t+to.move+.042)/to.move)
     if(f>0){
       const u=f*f*f*(f*(6*f-15)+10)
       const arc=4*u*(1-u)
       x=mix(from.x,to.x,u)+arc*to.ax;y=mix(from.y,to.y,u)+arc*to.ay
       angle=mix(from.ang,to.ang,u)+.056*arc
       hover=to.day;mp=S(.61,1,f)
     }
     from=to
   }
   const release=S(3.61,4.025,time)
   x+=24*release;y+=100*release;angle-=.056*release
   const alpha=S(0,.155,time)*(1-S(3.67,3.94,time))
   const q=S(.17,.54,time)*(1-S(3.61,4.03,time))
   return {from:prev.day,to:cur.day,elapsed:time-cur.t,q,hover,mp:alpha*mp,pointer:{x,y,angle,alpha,release}}
 }
 function draw(state){
   const {from,to,elapsed:e,q,hover,mp,pointer}=state
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium'
   c.clearRect(0,0,1600,1200);blit('base',0,0)
   c.imageSmoothingQuality='high'
   const sel=S(.00,.155,e),roll=S(.015,.29,e)
   const pressure=S(0,.072,e)*(1-S(.071,.253,e))
   for(let i=0;i<4;i++){
      const n=days[i]
      let value=from===to?+(n===to):(n===to?sel:n===from?1-sel:0)
      let p=n===to?pressure:0
      keyDay(n,centers[i][0],centers[i][1],value,p,q,hover===n?mp:0)
   }
   detail(from,to,roll,q)
   if(pointer&&pointer.alpha>.001){
      const k=.603*(1-.142*pressure+.049*pointer.release)
      c.save();c.translate(pointer.x,pointer.y+5*pressure);c.rotate(pointer.angle);c.scale(k,k)
      c.globalAlpha=pointer.alpha;blit('pointer',-50,-33);c.restore()
   }
 }
 return {draw,pose}
}

// Small in-document posters stay visible until a complete frame can take over.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const network = navigator.connection;
const quiet = () => reduce.matches || network?.saveData === true;
const scenes = new Map();
const dir = 'assets/benefits/';
function loadImage(url, priority = 'auto') {
  return new Promise((resolve,reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.fetchPriority = priority;
    image.alt = '';
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}
function calendar(el,drawFrame,scene) {
  const buttons = [...el.querySelectorAll('[data-day]')];
  let selected=15, from=15, hover=0, change=-1000, action=0;
  let q=0, initialZoom=0, takeover=-1000;
  function paint(state) {
    drawFrame.draw(state);
    q = state.q;
    if (state.to === selected) return;
    selected = state.to;
    for (const button of buttons) button.setAttribute('aria-pressed', String(+button.dataset.day===selected));
  }
  function manual(now) {
    action=0;
    const dt = quiet() ? 1 : Math.max(0,(now-change)/1000);
    const v = quiet() ? 1 : clamp((now-takeover)/200);
    const zoom = initialZoom+(1-initialZoom)*v*v*(3-2*v);
    paint({from,to:selected,elapsed:dt,q:zoom,hover,mp:hover?1:0});
    if (dt<.31 || v<1) action=requestAnimationFrame(manual);
  }
  function take() {
    if (scene.manual) return;
    scene.manual=true;
    initialZoom=q;
    takeover=performance.now();
    from=selected;
    manual(takeover);
  }
  function choose(day) {
    take();
    cancelAnimationFrame(action);
    from=selected;
    change=performance.now();
    paint({from,to:day,elapsed:0,q,hover,mp:hover?1:0});
    manual(change);
  }
  buttons.forEach((button,i) => {
    const day=+button.dataset.day;
    button.disabled=false;
    button.addEventListener('pointerdown',take);
    button.addEventListener('focus',take);
    button.addEventListener('click',()=>choose(day));
    button.addEventListener('pointerenter',e=>{
      if (e.pointerType!=='mouse') return;
      hover=day;
      if (scene.manual && !action) manual(performance.now());
    });
    button.addEventListener('pointerleave',()=>{
      hover=0;
      if (scene.manual && !action) manual(performance.now());
    });
    button.addEventListener('keydown',e=>{
      const j={ArrowLeft:i^1,ArrowRight:i^1,ArrowDown:i^2,ArrowUp:i^2,Home:0,End:3}[e.key];
      if (!Number.isInteger(j)) return;
      e.preventDefault();
      buttons[j].focus({preventScroll:true});
      choose(+buttons[j].dataset.day);
    });
  });
  scene.paint=t=>paint(drawFrame.pose(t));
}
function amount(el,drawFrame,scene) {
  const input=el.querySelector('input');
  let displayed=input.valueAsNumber;
  function take() {
    if (scene.manual) return;
    scene.manual=true;
    input.value=displayed;
    // Transfer the on-screen value only when the visitor takes control.
    input.dispatchEvent(new Event('input',{bubbles:true}));
  }
  for(const event of ['pointerdown','focusin','keydown']) el.addEventListener(event,take,true);
  scene.manual=el.hasAttribute('data-used') || el.contains(document.activeElement);
  el.paintAmount=n=>{
    scene.manual=true;
    displayed=drawFrame(0,n,el.hasAttribute('data-moving'));
  };
  scene.paint=t=>{displayed=drawFrame(t);};
  if(scene.manual) el.paintAmount(input.valueAsNumber);
  document.addEventListener('ala:language',()=>{
    if (scene.manual) el.paintAmount(input.valueAsNumber);
    else scene.paint(scene.time/1000);
  });
}
function interactive(scene,image,labels) {
  const {kind,el}=scene;
  const canvas=document.createElement('canvas');
  const scale=kind==='monto' ? .7 : .6;
  canvas.width=1600*scale;
  canvas.height=1200*scale;
  canvas.setAttribute('aria-hidden','true');
  const c=canvas.getContext('2d');
  if (!c) return;
  if (kind==='monto' && !c.roundRect) return;
  c.scale(scale,scale);
  c.imageSmoothingQuality='high';
  function blit(name,x,y,w,h) {
    if (labels && amountLabels[name]) {
      if (el.amountLabelsZh[name] && document.documentElement.lang.startsWith('zh')) {
        c.save();
        c.fillStyle='#f9fcff';
        c.font='600 60px system-ui, sans-serif';
        c.textAlign='center';
        c.textBaseline='middle';
        c.fillText(el.amountLabelsZh[name],x+w/2,y+h/2);
        c.restore();
      } else c.drawImage(labels,...amountLabels[name],x,y,w,h);
      return;
    }
    const r=sheetRects[kind][name];
    c.drawImage(image,...r,x,y,w??r[2],h??r[3]);
  }
  if (kind==='monto') amount(el,amountRenderer(c,blit),scene);
  else calendar(el,calendarRenderer(c,blit),scene);
  if (!scene.manual) scene.paint(0);
  el.prepend(canvas);
  el.dataset.ready='';
  resume();
}
function warm(scene) {
  if (scene.warmed) return;
  scene.warmed=true;
  const {el,kind}=scene;
  const poster=el.querySelector('.benefit-poster');
  if (poster) {
    loadImage(poster.dataset.poster).then(image=>{
      image.className='benefit-poster';
      image.width=960; image.height=720;
      poster.replaceWith(image);
    }).catch(()=>{});
  }
  if (sheetRects[kind]) {
    const layers=[loadImage(dir+kind+'-layers.webp')];
    if (kind==='monto') layers.push(loadImage(dir+'monto-labels.webp'));
    Promise.all(layers).then(([image,labels])=>interactive(scene,image,labels))
      .catch(()=>{scene.warmed=false;});
  }
}
function playback(scene,enabled) {
  if (sheetRects[scene.kind]) return;
  const {el,kind}=scene;
  if (enabled && !scene.requested) {
    scene.requested=true;
    const url=dir+kind+'.webp'+(kind==='reloj'?'?v=relief-4':'');
    loadImage(url,'low').then(image=>{
      scene.image=image;
      image.className='benefit-playback';
      playback(scene,scene.visible && !quiet() && !document.hidden);
    }).catch(()=>{scene.requested=false;});
  }
  if (!scene.image) return;
  if (enabled && !scene.image.isConnected) {
    el.append(scene.image);
    el.dataset.ready='';
  } else if (!enabled && scene.image.isConnected) {
    delete el.dataset.ready;
    scene.image.remove();
  }
}
// Share a 30 fps clock between visible canvases. Do no work during holds.
let frame=0;
function tick(now) {
  frame=0;
  if (quiet() || document.hidden) return;
  let running=false;
  for (const scene of scenes.values()) {
    if (!scene.visible || scene.manual || !scene.paint) continue;
    running=true;
    if (scene.last && now-scene.last<31) continue;
    if (scene.last) scene.time=(scene.time+Math.min(100,now-scene.last))%5000;
    const t=scene.time/1000;
    scene.last=now;
    const hold=scene.kind==='pago' ? t>4.05 :
      (t>1.59 && t<2.17) || (t>3.82 && t<4.63);
    if (!hold || !scene.hold) scene.paint(t);
    scene.hold=hold;
  }
  if (running) frame=requestAnimationFrame(tick);
}
function resume() {
  cancelAnimationFrame(frame);
  frame=0;
  const enabled=!quiet() && !document.hidden;
  for (const scene of scenes.values()) {
    const play=enabled && scene.visible;
    if (!play) scene.last=0;
    playback(scene,play);
    if (quiet() && !scene.manual && scene.paint) {
      scene.time=0;
      scene.paint(0);
    }
  }
  if (enabled) frame=requestAnimationFrame(tick);
}
const available='IntersectionObserver' in window;
const nearby=available && new IntersectionObserver(entries=>{
  for (const e of entries) if(e.isIntersecting) warm(scenes.get(e.target));
},{rootMargin:'420px 0px'});
const viewed=available && new IntersectionObserver(entries=>{
  for (const e of entries) {
    const scene=scenes.get(e.target);
    scene.visible=e.isIntersecting && e.intersectionRatio>=.12;
    if (scene.visible) warm(scene);
  }
  resume();
},{threshold:[0,.12]});
for (const el of document.querySelectorAll('[data-benefit]')) {
  const scene={el,kind:el.dataset.benefit,manual:false,visible:!available,last:0,time:0};
  scenes.set(el,scene);
  if (available) { nearby.observe(el); viewed.observe(el); }
  else warm(scene);
}
document.addEventListener('visibilitychange',resume);
window.addEventListener('pageshow',resume);
window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));
window.addEventListener('online',()=>{
  for (const scene of scenes.values()) if (scene.visible) warm(scene);
  resume();
});
reduce.addEventListener?.('change',resume);
network?.addEventListener?.('change',resume);
resume();

})();
