(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),L=(a,b,t)=>a+(b-a)*t;
const seg=(p,a,b)=>C((p-a)/(b-a));
const eo=t=>1-Math.pow(1-t,3),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,ei=t=>t*t*t;
let sd=17;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

const CH=[
 {h:['Wake the','beans.'],c:'Freshly brewed coffee made with love, from the bean all the way to your cup.',a:0,b:.2},
 {h:['Pulled to','order.'],c:'Rich espresso, pulled fresh for every single cup. Nothing sits waiting.',a:.2,b:.41},
 {h:['Poured','slowly.'],c:'Velvety steamed milk and a cloud of frothy foam, folded in by hand.',a:.41,b:.6},
 {h:['Make time','taste better.'],c:'A calm, cozy corner that is perfect for relaxing. Stay as long as you like.',a:.645,b:.76},
 {h:['Dessert,','all day.'],c:'Handmade desserts baked daily, served from 8 AM until 10 PM.',a:.76,b:1.01}
];
$('#heads').innerHTML=CH.map(c=>`<div class="hd"><h2 aria-label="${c.h.join(' ')}">${c.h.map(l=>`<span class="m" aria-hidden="true"><span>${l}</span></span>`).join('')}</h2></div>`).join('');
$('#caps').innerHTML=CH.map(c=>`<p class="cap">${c.c}</p>`).join('');
const hds=$$('.hd'),hlines=hds.map(h=>[...h.querySelectorAll('.m>span')]),caps=$$('.cap');

/* layout: [x,y,width] desktop (1600x900) and mobile (900x1400) */
const LY={
 beans:{d:[830,440,500],m:[450,860,500]},
 b1:{d:[1130,250,110],m:[760,560,100]}, b2:{d:[560,690,80],m:[170,1130,80]}, b3:{d:[1040,700,60],m:[720,1150,62]},
 esp:{d:[810,650,500],m:[450,1010,500]},
 pf:{d:[0,0,760],m:[0,0,700]},
 pour:{d:[800,520,470],m:[450,900,460]},
 lat:{d:[930,450,560],m:[450,880,560]},
 truffle:{d:[760,170,300],m:[680,560,300]},
 lemon:{d:[1120,260,300],m:[235,930,300]},
 flan:{d:[860,600,330],m:[660,930,300]},
 matcha:{d:[420,730,230],m:[220,1260,200]},
 short:{d:[1170,760,300],m:[540,1250,280]},
 tira:{d:[1460,740,250],m:[820,1250,230]},
 k1:{d:[1000,330,60],m:[420,700,56]}, k2:{d:[560,420,52],m:[110,700,50]}
};
const LAT_END={d:[450,220,300],m:[250,580,300]};
const FROM={truffle:[0,-650],lemon:[700,-300],flan:[0,700],matcha:[-600,400],short:[650,350],tira:[700,0],k1:[0,-600],k2:[-500,0]};
const o={};$$('.sc .o').forEach(e=>o[e.id.slice(2)]=e);
const sh={beans:$('#s_beans'),cup:$('#s_cup'),lat:$('#s_lat')};
const sc=$('#sc'),cv=$('#cv'),cx=cv.getContext('2d'),lq=$('#lq'),lx=lq.getContext('2d');
let mob=false,SW=1600,SH=900,K=1;
const ldImg=src=>{const i=new Image();i.decoding='async';i.src=src;return i};
const CREMA=ldImg('img/crema.webp'),ART=ldImg('img/art.webp');
const artC=document.createElement('canvas');artC.width=artC.height=512;const ax=artC.getContext('2d');
const fit=()=>{mob=innerWidth<820;SW=mob?900:1600;SH=mob?1400:900;const st=$('#stage');const w=st.clientWidth,h=st.clientHeight;
 const s=mob?Math.min(w/SW,h/SH)*1.0:Math.max(Math.min(w/SW,h/SH),w/SW*.92);
 sc.style.width=SW+'px';sc.style.height=SH+'px';sc.style.transform=`scale(${s}) translate(-50%,${mob?'-44%':'-50%'})`;
 K=Math.min(1.5,Math.max(1,s*(devicePixelRatio||1)));
 for(const c of [cv,lq]){c.width=Math.round(SW*K);c.height=Math.round(SH*K);c.style.width=SW+'px';c.style.height=SH+'px'}
 for(const k in LY){if(o[k])o[k].style.width=LY[k][mob?'m':'d'][2]+'px'}
 
};
const P=k=>LY[k][mob?'m':'d'];
const put=(e,x,y,r=0,s=1,op=1)=>{e.style.transform=`translate(${(x-e.offsetWidth/2).toFixed(1)}px,${(y-e.offsetHeight/2).toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;e.style.opacity=op.toFixed(3)};
const shadow=(e,x,y,w,h,op)=>{e.style.width=w+'px';e.style.height=h+'px';e.style.transform=`translate(${x-w/2}px,${y-h/2}px)`;e.style.opacity=op.toFixed(3)};

/* particles sampled from the real beans photo */
let parts=[];
const sample=()=>{const im=o.beans;if(!im.naturalWidth)return;const [bx,by,bw]=P('beans');const W=Math.round(bw),H=Math.round(bw*im.naturalHeight/im.naturalWidth);
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(im,0,0,W,H);let d;
 try{d=g.getImageData(0,0,W,H).data}catch(e){d=null}
 parts=[];sd=29;let tries=0;
 while(parts.length<1400&&tries<90000){tries++;const x=Math.floor(rnd()*W),y=Math.floor(rnd()*H);let col='#4a2412';
  if(d){const i=(y*W+x)*4;if(d[i+3]<200)continue;col=`rgb(${d[i]},${d[i+1]},${d[i+2]})`}
  else if(Math.hypot(x-W/2,y-H/2)>W*.42)continue;
  const hx=bx-W/2+x,hy=by-H/2+y,ang=Math.atan2(hy-by,hx-bx)+(rnd()-.5)*1.2,dist=120+Math.pow(rnd(),.7)*520;
  const side=rnd()<.5?0:1;
  parts.push({hx,hy,dx:Math.cos(ang)*dist*1.25,dy:Math.sin(ang)*dist*.85-40,col,s:2+rnd()*4.5,d1:rnd()*.03,d2:rnd()*.035,tx:0,ty:0,side,ry:rnd()})}
};
/* one cup for the whole pour: geometry in the cup photo's pixels (820x701) */
const CUP={w:820,h:701,cx:358,cy:136,rxo:355,ryo:135,rx:338,ry:121};
const TH0=Math.asin(121/338);
/* cup pose: rim centre, scale (photo px -> stage px), and camera elevation (theta) for the 3D tip */
const latTarget=()=>{const [lxp,lyp,lw]=P('lat');return {x:lxp-80*lw/900,y:lyp,r:348*lw/900}};
const cupPose=p=>{const [ex,ey,ew]=P('esp');const ein=eo(seg(p,.19,.27)),tl=eio(seg(p,.6,.685));
 const z=1+.06*eio(seg(p,.27,.6)),f0=ew/CUP.w*z;const LT=latTarget(),f1=LT.r/CUP.rx;
 const ox0=ex+(CUP.cx-CUP.w/2)*f0,oy0=ey+(CUP.cy-CUP.h/2)*f0+(1-ein)*140;
 const th=L(TH0,Math.PI/2,tl);
 return {ox:L(ox0,LT.x,tl),oy:L(oy0,LT.y,tl),f:L(f0,f1,tl),sr:Math.sin(th),sy:Math.cos(th)/Math.cos(TH0),tl,ein,z,ew,op:ein*(1-seg(p,.645,.67))}};
const level=p=>.56*eio(seg(p,.29,.385))+.36*eio(seg(p,.455,.575));
const surface=(q,h)=>{const k=L(.8+.2*h,1,q.tl);
 return {x:q.ox,y:q.oy+(1-h)*250*q.f*q.sy,rx:CUP.rx*q.f*k,ry:CUP.rx*q.f*k*q.sr}};
const impact=(sf,sw)=>[sf.x+sw,sf.y-sf.ry*.18];
const streamX=()=>{const q=cupPose(.3);return [q.ox-4,q.ox+4]};
const PAL={esp:[[0,'#2a0f03'],[.16,'#5a2407'],[.3,'#8a4012'],[.4,'#b0662a'],[.47,'#c98a4c'],[.56,'#a2561e'],[.74,'#6a2a08'],[1,'#2a0f03']],
 milk:[[0,'#bdb5a8'],[.18,'#e6dfd4'],[.38,'#fbf8f2'],[.5,'#ffffff'],[.66,'#f3eee6'],[.86,'#d8d0c4'],[1,'#b3aa9c']]};
function stream(g,x,yTop,yA,yB,w0,w1,pal,t,sway,ph){
 // yTop..yImpact is the full path; liquid exists between yA (tail) and yB (head)
 if(yB-yA<1)return;const N=48,L1=[],R1=[],mid=[];
 for(let i=0;i<=N;i++){const y=L(yA,yB,i/N);const gg=C((y-yTop)/(yB0-yTop));
  let w=L(w0,w1,Math.pow(gg,.55))*(1+.07*Math.sin(y*.018-t*11+ph)+.02*Math.sin(y*.09-t*23));
  const ea=C((y-yA)/(w*2.2)),eb=C((yB-y)/(w*1.6));
  if(yA>yTop+2)w*=Math.sqrt(ea);if(yB<yB0-2)w*=.35+.65*Math.sqrt(eb);
  const xc=x+sway*Math.pow(gg,1.6)+Math.sin(y*.009-t*2.4+ph)*.6;mid.push([xc,y,w]);L1.push([xc-w/2,y]);R1.push([xc+w/2,y])}
 const W=Math.max(w0,w1)*.5+Math.abs(sway)+2;
 const gr=g.createLinearGradient(x-W,0,x+W,0);pal.forEach(([o,c])=>gr.addColorStop(o,c));
 g.beginPath();L1.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));for(let i=R1.length-1;i>=0;i--)g.lineTo(R1[i][0],R1[i][1]);g.closePath();
 g.fillStyle=gr;g.fill();
 // flowing highlights
 g.save();g.clip();g.lineCap='round';
 const hl=(off,wd,al,dash,sp)=>{g.beginPath();mid.forEach(([a,b,w],i)=>i?g.lineTo(a+w*off,b):g.moveTo(a+w*off,b));
  g.setLineDash(dash);g.lineDashOffset=-t*sp;g.lineWidth=wd;g.strokeStyle=`rgba(255,250,240,${al})`;g.stroke()};
 hl(-.18,Math.max(2,w0*.2),.10,[],0);hl(-.2,Math.max(1,w0*.06),.30,[],0);hl(-.2,Math.max(1.4,w0*.09),.28,[160,60,90,120,240,70],700);
 g.setLineDash([]);g.restore()}
let yB0=0,yTop0=0;
let lqDirty=true,cvDirty=true;
function liquid(p,t){
 const g=lx;g.setTransform(K,0,0,K,0,0);if(lqDirty){g.clearRect(0,0,SW,SH);lqDirty=false}
 if(p<.19||p>.7)return;lqDirty=true;
 const q=cupPose(p),h=level(p),tl=q.tl,tilt=tl>0;
 const sf=surface(q,h);
 const O={x:q.ox,y:q.oy,rx:CUP.rx*q.f,ry:CUP.rx*q.f*q.sr};
 const sro=L(CUP.ryo/CUP.rxo,1,(q.sr-Math.sin(TH0))/(1-Math.sin(TH0)));
 const RO={rx:CUP.rxo*q.f,ry:CUP.rxo*q.f*sro};
 const fade=1-seg(p,.672,.69);if(fade<=0)return;
 const sw=RM?0:Math.sin(t*7.5)*7*q.f*C((p-.47)/.02)*(1-seg(p,.56,.575));
 const [ix,iy]=impact(sf,sw);
 const ca=fade*q.ein;g.globalAlpha=ca;
 // porcelain lip, drawn live so it stays true while the cup tips
 g.beginPath();g.ellipse(O.x,O.y,RO.rx,RO.ry,0,0,7);
 const lg=g.createLinearGradient(O.x-RO.rx,0,O.x+RO.rx,0);lg.addColorStop(0,'#a9a8a8');lg.addColorStop(.12,'#dedcda');lg.addColorStop(.5,'#f3f1ee');lg.addColorStop(.88,'#e2e0dd');lg.addColorStop(1,'#b4b2b0');
 g.fillStyle=lg;g.fill();g.lineWidth=1.2*q.f/.6;g.strokeStyle='rgba(120,116,110,.35)';g.stroke();
 // empty porcelain interior
 g.save();g.beginPath();g.ellipse(O.x,O.y,O.rx,O.ry,0,0,7);g.clip();
 const ig=g.createLinearGradient(0,O.y-O.ry,0,O.y+O.ry);ig.addColorStop(0,'#efedea');ig.addColorStop(.55,'#dcd9d4');ig.addColorStop(1,'#b9b5ae');
 g.fillStyle=ig;g.fillRect(O.x-O.rx,O.y-O.ry,O.rx*2,O.ry*2);
 const sg2=g.createRadialGradient(O.x+O.rx*.15,O.y-O.ry*.2,O.rx*.3,O.x,O.y,O.rx*1.05);sg2.addColorStop(0,'rgba(0,0,0,0)');sg2.addColorStop(1,'rgba(60,50,40,.18)');
 g.fillStyle=sg2;g.fillRect(O.x-O.rx,O.y-O.ry,O.rx*2,O.ry*2);g.restore();
 // clip to the cup opening
 g.save();g.beginPath();g.ellipse(O.x,O.y,O.rx,O.ry,0,0,7);g.clip();
 if(h>.001&&CREMA.complete&&CREMA.naturalWidth){
  // crema
  g.save();g.translate(sf.x,sf.y);g.scale(sf.rx/256,sf.ry/256);g.rotate(RM?0:t*.025);g.drawImage(CREMA,-256,-256,512,512);g.globalCompositeOperation='soft-light';g.fillStyle='rgba(200,110,30,.55)';g.beginPath();g.arc(0,0,256,0,7);g.fill();g.globalCompositeOperation='source-over';g.restore();
  // milk clouding the crema
  const mk=seg(p,.455,.53);if(mk>0){g.save();g.translate(ix,iy);g.scale(1,sf.ry/sf.rx);const r=sf.rx*(.2+1.3*eo(mk));
   const mg=g.createRadialGradient(0,0,0,0,0,r);mg.addColorStop(0,`rgba(236,214,186,${.75*mk})`);mg.addColorStop(.6,`rgba(212,168,118,${.5*mk})`);mg.addColorStop(1,'rgba(212,168,118,0)');
   g.fillStyle=mg;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}
  // latte art blooming from the pour point
  const ag=eio(seg(p,.475,.6));if(ag>0&&ART.complete&&ART.naturalWidth){
   ax.globalCompositeOperation='source-over';ax.clearRect(0,0,512,512);ax.drawImage(ART,0,0,512,512);
   if(ag<1){ax.globalCompositeOperation='destination-in';const cxA=256+(sw/sf.rx)*256,cyA=256-.18*256;
    const R=40+ag*560;const m=ax.createRadialGradient(cxA,cyA+R*.25,R*.15,cxA,cyA+R*.25,R);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.7,`rgba(0,0,0,${.9*ag+.1})`);m.addColorStop(1,'rgba(0,0,0,0)');
    ax.fillStyle=m;ax.fillRect(0,0,512,512);ax.globalCompositeOperation='source-over'}
   g.save();g.translate(sf.x,sf.y);g.scale(sf.rx/256,sf.ry/256);g.globalAlpha=ca*C(ag*1.4);g.drawImage(artC,-256,-256,512,512);g.restore();g.globalAlpha=ca}
  // depth shading: darker where liquid meets the wall, soft sheen at the back
  g.save();g.translate(sf.x,sf.y);g.scale(1,sf.ry/sf.rx);
  const eg=g.createRadialGradient(0,0,sf.rx*.7,0,0,sf.rx);eg.addColorStop(0,'rgba(50,22,6,0)');eg.addColorStop(.85,`rgba(50,22,6,${.18*(1-tl)})`);eg.addColorStop(1,`rgba(40,16,4,${.45*(1-tl)})`);
  g.fillStyle=eg;g.beginPath();g.arc(0,0,sf.rx,0,7);g.fill();
  const sg=g.createRadialGradient(-sf.rx*.25,-sf.rx*.55,0,-sf.rx*.25,-sf.rx*.55,sf.rx*.7);sg.addColorStop(0,`rgba(255,250,240,${.16*(1-tl)})`);sg.addColorStop(1,'rgba(255,250,240,0)');
  g.fillStyle=sg;g.fill();g.restore();
  // shadow of the front lip and meniscus line on the back wall
  if(!tilt||tl<1){g.save();g.globalAlpha=ca*(1-tl);g.beginPath();g.ellipse(sf.x,sf.y,sf.rx,sf.ry,0,Math.PI,2*Math.PI);g.lineWidth=1.6*q.f/.6;g.strokeStyle='rgba(70,32,10,.35)';g.stroke();
   const fl=g.createLinearGradient(0,O.y+O.ry*.55,0,O.y+O.ry);fl.addColorStop(0,'rgba(40,20,8,0)');fl.addColorStop(1,'rgba(40,20,8,.22)');g.fillStyle=fl;g.fillRect(O.x-O.rx,O.y,O.rx*2,O.ry);g.restore()}
  // ripples where the stream lands
  const espOn=seg(p,.29,.3)*(1-seg(p,.385,.395)),milkHit=seg(p,.452,.458)*(1-seg(p,.585,.6));const on=Math.max(espOn,milkHit);
  if(on>0&&!RM){const milk=milkHit>espOn;g.save();g.translate(ix,iy);g.scale(1,sf.ry/sf.rx);
   for(let i=0;i<4;i++){const ph=(t*1.5+i/4)%1;const r=(milk?14:7)*q.f/.6+ph*sf.rx*.32;
    g.beginPath();g.arc(0,0,r,0,7);g.lineWidth=(milk?2.4:1.6)*(1-ph);g.strokeStyle=milk?`rgba(255,252,246,${.5*(1-ph)*on})`:`rgba(245,205,150,${.45*(1-ph)*on})`;g.stroke()}
   const fr=(milk?26:13)*q.f/.6;const fg=g.createRadialGradient(0,0,0,0,0,fr);fg.addColorStop(0,milk?`rgba(255,253,248,${.95*on})`:`rgba(235,180,110,${.8*on})`);fg.addColorStop(1,'rgba(255,240,220,0)');
   g.fillStyle=fg;g.beginPath();g.arc(0,0,fr,0,7);g.fill();g.restore()}
 }
 g.restore();
 // streams: visible above the rim line, or inside the opening
 const top=-260;
 const clipStream=()=>{g.beginPath();g.rect(-2000,-2000,SW+4000,O.y+2000);g.ellipse(O.x,O.y,O.rx,O.ry,0,0,2*Math.PI);g.clip()};
 const doStream=(a0,a1,b0,b1,w0,w1,pal,swy,ph)=>{const head=eio(seg(p,a0,a1)),tail=ei(seg(p,b0,b1));if(head<=0||tail>=1)return;
  yTop0=top;yB0=iy;g.save();clipStream();stream(g,ix-swy,top,L(top,iy,tail),L(top,iy,head),w0,w1,pal,t,swy,ph);g.restore()};
 g.globalAlpha=fade;doStream(.232,.268,.383,.398,40*q.f/.6,24*q.f/.6,PAL.esp,0,0);
 doStream(.43,.455,.58,.6,44*q.f/.6,27*q.f/.6,PAL.milk,sw,1.7);
 g.globalAlpha=1}


function draw(p,t){
 // headings
 CH.forEach((c,i)=>{const tin=i===0?1:eo(seg(p,c.a+.002,c.a+.042)),tout=i===CH.length-1?0:eio(seg(p,c.b-.042,c.b-.004));
  const vis=tin>0&&tout<1;hds[i].style.visibility=vis?'visible':'hidden';
  if(vis)hlines[i].forEach((l,k)=>{const ti=eo(C(tin*1.18-k*.18)),to=C(tout*1.18-k*.1);
   l.style.transform=`translate3d(0,${((1-ti)*38-to*26).toFixed(2)}%,0)`;l.style.opacity=(ti*(1-to)).toFixed(3);
   const bl=(1-ti)*7+to*7;l.style.filter=bl>.05?`blur(${bl.toFixed(2)}px)`:'none'});
  const co=tin*(1-tout);caps[i].style.opacity=co.toFixed(3);caps[i].style.transform=`translateY(${((1-tin)*16-tout*12).toFixed(1)}px)`;caps[i].style.visibility=co>0?'visible':'hidden'});
 $('#bar').style.transform=`scaleX(${p.toFixed(4)})`;$('#hint').style.opacity=(1-seg(p,0,.03)).toFixed(2);
 const fl=RM?0:Math.sin(t*1.2),fl2=RM?0:Math.cos(t*.9);
 // ch1 beans
 const [bx,by]=P('beans');const gone=seg(p,.14,.165);
 put(o.beans,bx,by+fl*10-p*120,-6+p*30+fl2*2,1+p*.4,1-gone);
 shadow(sh.beans,bx,by+P('beans')[2]*.52,P('beans')[2]*.9,60,.8*(1-gone));
 [['b1',1],['b2',-1],['b3',.6]].forEach(([k,dir],i)=>{const [x,y]=P(k);const out=eo(seg(p,.12,.24));put(o[k],x+dir*out*500,y+Math.sin(t*1.1+i*2)*14-p*300-out*200,i*70+p*200*dir+Math.sin(t*.7+i)*6,1,(1-out)*(.95-i*.1))});
 // particles
 cx.setTransform(K,0,0,K,0,0);if(cvDirty){cx.clearRect(0,0,SW,SH);cvDirty=false}
 if(p>.14&&p<.26&&parts.length){cvDirty=true;const [s1,s2]=streamX();const al=1-eio(seg(p,.226,.258));
  for(const q of parts){const b=eo(seg(p,.14+q.d1,.215)),c=.78*eio(seg(p,.2+q.d2,.262));
   const x=L(q.hx+q.dx*b,q.side?s2:s1,c),y=L(q.hy+q.dy*b+b*b*50,L(P('esp')[1]-P('esp')[2]*.6-260,P('esp')[1]-P('esp')[2]*.25,q.ry),c);
   cx.globalAlpha=al;cx.fillStyle=q.col;const r=q.s*(1-c*.4);cx.fillRect(x-r/2,y-r/2,r,r)}cx.globalAlpha=1}
 // one cup, filled live: espresso, then milk and latte art, then it tips to a top-down view
 const q=cupPose(p);const k2=q.f*CUP.w/q.ew;
 o.esp.style.transform=`translate(${(q.ox-CUP.cx*q.f).toFixed(2)}px,${(q.oy-CUP.cy*q.f*q.sy).toFixed(2)}px) scale(${k2.toFixed(4)},${(k2*q.sy).toFixed(4)})`;o.esp.style.opacity=q.op.toFixed(3);
 shadow(sh.cup,q.ox+30*q.f,q.oy+(CUP.h-CUP.cy)*q.f*q.sy*.97+10,CUP.w*q.f*1.02,L(70,CUP.w*q.f*.9,q.tl),q.op*.9*(1-q.tl*.4));
 liquid(p,t);
 // top-down latte takes over from the tipped cup, then glides to the corner
 const [lx0,ly0,lw]=P('lat');const lin=seg(p,.655,.685),lay=eio(seg(p,.76,.87));const LE=LAT_END[mob?'m':'d'];
 const lxx=L(lx0,LE[0],lay),lyy=L(ly0,LE[1],lay),ls=L(1,LE[2]/lw,lay);
 put(o.lat,lxx,lyy,L((RM?0:Math.sin(t*.3)*2)*seg(p,.69,.74),-18,lay),ls,lin);
 shadow(sh.lat,lxx+12,lyy+20,lw*ls*1.08,lw*ls*1.0,lin*.55);
 // ch5 spread
 ['truffle','lemon','flan','matcha','short','tira','k1','k2'].forEach((k,i)=>{const [x,y]=P(k);const f=FROM[k];const e=eo(seg(p,.77+i*.012,.87+i*.012));
  put(o[k],x+f[0]*(1-e),y+f[1]*(1-e)+(RM?0:Math.sin(t*.8+i)*3*e),(1-e)*(i%2?40:-40)+(k[0]==='k'?i*50:0),1,C(e*1.4))});
}

const story=$('#story');let tgt=0,cur=0;
const readP=()=>{const r=story.getBoundingClientRect();tgt=C(-r.top/(r.height-innerHeight))};
addEventListener('scroll',readP,{passive:true});
addEventListener('resize',()=>{fit();sample();readP()});
fit();readP();cur=tgt;
if(o.beans.complete)sample();else o.beans.addEventListener('load',sample);
Object.values(o).forEach(e=>{if(!e.complete)e.addEventListener('load',()=>draw(cur,performance.now()/1000))});
const nav=$('#nav');
let lastNow=0;const loop=now=>{const dt=Math.min(64,lastNow?now-lastNow:16);lastNow=now;cur=RM?tgt:L(cur,tgt,1-Math.exp(-dt/75));if(Math.abs(cur-tgt)<.00005)cur=tgt;
 const r=story.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)draw(cur,now/1000);
 nav.classList.toggle('s',scrollY>innerHeight*.5&&r.bottom<innerHeight*1.2);
 requestAnimationFrame(loop)};
draw(cur,0);requestAnimationFrame(loop);

/* marquee + menu */
const names=['Cappuccino','Iced Matcha','Caramel Frappé','Iced Boba Latte','Pumpkin Spice','Lemon Tart','Truffle Cake','Crème Caramel','Cream Shortcake','Matcha Tiramisu'];
const one=names.map(n=>`<span>${n}</span>`).join('');$('#mq').innerHTML=one+one;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('[data-r]').forEach((e,i)=>{e.style.transitionDelay=(i%3)*.08+'s';io.observe(e)});
const vph=$('#vph');if(vph&&!RM){const vi=vph.querySelector('img');const par=()=>{const r=vph.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const k=(r.top+r.height/2-innerHeight/2)/innerHeight;vi.style.transform='translate3d(0,'+(k*-60).toFixed(1)+'px,0) scale(1.14)'};addEventListener('scroll',par,{passive:true});par()}
})();
