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

function amountRenderer(c,blit){
 const PI=Math.PI;return function paint(seconds,manual){
 const t=((seconds%5)+5)%5,lo=100,hi=50000
 const v=manual!=null ? manual : 5000-4900*smooth(.51,1.14,t)+49900*smooth(1.68,3.22,t)-45000*smooth(4.52,4.994,t)
 let money=clamp(Math.round(v/100)*100,lo,hi),position=(v-lo)/(hi-lo),x=327+882*position
 const press=manual!=null?0:sm(.367,.515,t)*(1-sm(3.247,3.44,t))
 c.clearRect(0,0,1600,1200);c.save();c.translate(800,600);c.scale(.96875,.96875);c.translate(-768,-506)
 blit('track',0,512)
 c.save();c.beginPath();c.rect(258,614.5,x-258,67);c.clip()
 c.fillStyle=vert(c,614.5,682,[[0,'#001471'],[.08,'#0025c6'],[.18,'#0033e4'],[.65,'#0448ff'],[1,'#0543ff']]);c.fillRect(257,614,x-255,69);c.restore()
 c.save();c.translate(x,647);let bump=1-.05*press+.039*Math.sin(PI*sm(3.27,3.54,t));c.scale(bump,bump);blit('knob',-170,-170);c.restore()
 bubble(c,x,blit)
 const many=manual!=null?Number(money>=10000):sm(2.088,2.242,t)*sm(4.956,4.81,t),sep=1-sm(.87,1.029,t)+sm(1.805,1.952,t)
 let amt='$'+money.toLocaleString('en-US'),len=0
 const advance=a=>a===','?46:133
 for(let a of amt)len+=advance(a)
 let scale=1-many*.097;const transitionWidth=manual!=null?len:4*133+179*sep+133*many
 c.save();c.translate(768,289);if(t>3.22&&t<3.68)scale*=1+.02*Math.sin(PI*sm(3.22,3.68,t));c.scale(scale,scale);c.translate((transitionWidth-33-301)/2-len,0)
 for(let a of amt){let step=advance(a);blit(a,step/2-91.5,-134);c.translate(step,0)}
 blit('MXN',33+150-177,-134);c.restore()
 if(manual!=null){c.restore();return money}
 const far=1-sm(.024,.392,t)+sm(3.395,3.846,t)
 let dx=far*131,dy=far*109
 c.save();c.translate(x+dx,684+dy+press*4);c.rotate(-.09*far);c.scale(1-.097*press,1-.097*press);c.shadowBlur=7+6*far;c.shadowColor='rgba(4,11,45,.4)';c.shadowOffsetY=7+far*6;c.shadowOffsetX=2;blit('cursor',-40,-24);c.restore();c.restore()

return money;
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
    displayed=drawFrame(0,n);
  };
  scene.paint=t=>{displayed=drawFrame(t);};
  if(scene.manual) el.paintAmount(input.valueAsNumber);
}
function interactive(scene,image) {
  const {kind,el}=scene;
  const canvas=document.createElement('canvas');
  canvas.width=960;
  canvas.height=720;
  canvas.setAttribute('aria-hidden','true');
  const c=canvas.getContext('2d');
  if (!c) return;
  c.scale(.6,.6);
  c.imageSmoothingQuality='high';
  function blit(name,x,y,w,h) {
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
    loadImage(dir+kind+'-layers.webp').then(image=>interactive(scene,image))
      .catch(()=>{scene.warmed=false;});
  }
}
function playback(scene,enabled) {
  if (sheetRects[scene.kind]) return;
  const {el,kind}=scene;
  if (enabled && !scene.requested) {
    scene.requested=true;
    const url=dir+kind+'.webp'+(kind==='reloj'?'?v=soft-loop-2':'');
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
      (t>1.18 && t<1.66) || (t>3.89 && t<4.5);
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
