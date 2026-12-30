import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),L=(a,b,t)=>a+(b-a)*t;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(pointer:fine)').matches;
const eio=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const sine=t=>-(Math.cos(Math.PI*t)-1)/2;
function bez(x1,y1,x2,y2){const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
 const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
 return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;for(let i=0;i<8;i++){const e=X(t)-x;if(Math.abs(e)<1e-5)break;const d=dX(t);if(Math.abs(d)<1e-6)break;t-=e/d}
  if(Math.abs(X(t)-x)>1e-3){let a=0,b=1;t=x;for(let i=0;i<30;i++){X(t)<x?a=t:b=t;t=(a+b)/2}}return Y(t)}}
const glide=bez(.25,.75,.2,1),entr=bez(.16,1,.3,1);

/* the café's own menu, unchanged */
const IT=[
 {k:'latte',n:'Cappuccino',d:'Rich espresso topped with velvety steamed milk and a cloud of frothy foam.',pr:200,u:'',g:'Coffee',c:'#c9a17d'},
 {k:'matcha',n:'Iced Matcha',d:'Finely whisked matcha green tea, chilled milk and ice. Smooth, earthy and cool.',pr:180,u:'',g:'Drinks',c:'#9fbb86'},
 {k:'frappe',n:'Caramel Frappé',d:'Coffee, creamy milk and buttery caramel, topped with whipped cream and a golden drizzle.',pr:200,u:'',g:'Drinks',c:'#d3a566'},
 {k:'boba',n:'Iced Boba Latte',d:'Chilled coffee and milk with chewy tapioca pearls. Creamy, sweet and bold.',pr:180,u:'',g:'Drinks',c:'#b99c84'},
 {k:'pumpkin',n:'Pumpkin Spice',d:'Velvety pumpkin, warm cinnamon, nutmeg and a hint of clove in a buttery, flaky crust.',pr:180,u:'/ slice',g:'Desserts',c:'#d98f55'},
 {k:'lemon',n:'Lemon Tart',d:'A buttery, crisp crust filled with smooth, tangy lemon curd.',pr:180,u:'/ slice',g:'Desserts',c:'#d9bd55'},
 {k:'truffle',n:'Truffle Cake',d:'Layers of velvety chocolate sponge and silky ganache.',pr:200,u:'/ slice',g:'Desserts',c:'#9a7464'},
 {k:'flan',n:'Crème Caramel',d:'Silky custard under a layer of golden, glossy caramel.',pr:150,u:'',g:'Desserts',c:'#d2a15e'},
 {k:'short',n:'Cream Shortcake',d:'Soft sponge, fresh strawberries and fluffy whipped cream.',pr:250,u:'/ slice',g:'Desserts',c:'#db9ea6'},
 {k:'tira',n:'Matcha Tiramisu',d:'Matcha-soaked sponge, creamy mascarpone and fresh strawberries.',pr:200,u:'',g:'Desserts',c:'#a7b886'}];
const N=IT.length;
const price=it=>`₹${it.pr}${it.u?' '+it.u:''}`;
const hexRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(h,to,t)=>{const a=hexRGB(h),b=hexRGB(to);return `rgb(${a.map((v,i)=>Math.round(L(v,b[i],t))).join(',')})`};
const rgba=(h,a)=>`rgba(${hexRGB(h).join(',')},${a})`;

/* ---------- DOM refs ---------- */
const hero=$('#mhero'),arcEl=$('#arc'),titleEl=$('#mtitle'),priceEl=$('#mprice'),countEl=$('#mcount'),nextBtn=$('#mnext'),autoBtn=$('#mauto'),revealEl=$('#mhero .reveal');
const inside=$('#minside'),inBar=$('#inBar'),inFront=$('#inFront'),inBack=$('#inBack'),inFrameF=$('#inFrameF'),inDark=$('.in-dark'),inNum=$('.in-num .sx'),inHead=$('.in-head .sx'),inCap=$('.in-cap .sx'),icons=$$('.in-icons button'),storm=$('#minside .storm');
const shop=$('#mshop'),cardsEl=$('#cards');

/* ---------- cards ---------- */
cardsEl.innerHTML=IT.map((it,i)=>`<article class="card3" data-i="${i}" style="--c:${it.c};--c2:${mix(it.c,'#ffffff',.16)}"><h3>${it.n.replace(' ','<br>')}</h3><div class="pk"><img src="img/${it.k}.webp" alt="${it.n}" loading="lazy" decoding="async"></div><div class="pr mono">${price(it)}<small>${it.g}</small></div><button class="add" aria-label="Add ${it.n} to your order"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 2v12M2 8h12"/></svg></button></article>`).join('');
const cards=$$('.card3');

/* ---------- WebGL ---------- */
const cv=$('#gl');let R;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){R=null}
if(!R){document.documentElement.classList.add('nogl');cv.remove()}
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,10,5000);
let vw=innerWidth,vh=innerHeight,mob=vw<820;
if(R){R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.NoToneMapping;
 const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
 scene.add(new THREE.AmbientLight(0xffffff,.55));const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(-.6,.9,1.4);scene.add(dl)}
function size(){vw=innerWidth;vh=innerHeight;mob=vw<820;if(!R)return;R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));R.setSize(vw,vh,false);cv.style.width=vw+'px';cv.style.height=vh+'px';
 const D=C(1500*Math.min(vw/1440,vh/900),1000,2200);cam.position.set(0,0,D);cam.fov=2*Math.atan(vh/2/D)*180/Math.PI;cam.aspect=vw/vh;cam.near=10;cam.far=4*D;cam.updateProjectionMatrix()}

/* shadow texture */
const shC=document.createElement('canvas');shC.width=shC.height=128;{const g=shC.getContext('2d');const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(40,22,12,.55)');gr.addColorStop(1,'rgba(40,22,12,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}
const shTex=new THREE.CanvasTexture(shC);

const load=src=>new Promise(r=>{const i=new Image();i.decoding='async';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});

/* ---------- 3D menu cards: one shared design for the WebGL card and the HTML card ---------- */
const AR=.662,CHh=1/AR,DEP=.02,RAD=.085;
const lighten=(h,t)=>mix(h,'#ffffff',t);
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrapText(g,txt,maxW){const w=txt.split(' '),out=[];let l='';for(const x of w){const t=l?l+' '+x:x;if(g.measureText(t).width>maxW&&l){out.push(l);l=x}else l=t}if(l)out.push(l);return out}
function cardFace(img,it,back){const W=1024,H=Math.round(W*CHh),q=W/100;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 g.save();rr(g,1,1,W-2,H-2,RAD*W);g.clip();
 if(!back){
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,lighten(it.c,.16));bg.addColorStop(1,it.c);g.fillStyle=bg;g.fillRect(0,0,W,H);
  const gl=g.createRadialGradient(W/2,81*q,0,W/2,81*q,60*q);gl.addColorStop(0,'rgba(255,255,255,.22)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
  // photo, contained in the same box as the HTML card
  const bx=9*q,by=40*q,bs=82*q,ar=img.naturalWidth/img.naturalHeight;let dw=bs,dh=bs;ar>1?dh=bs/ar:dw=bs*ar;
  g.save();g.shadowColor='rgba(40,20,10,.30)';g.shadowBlur=3.2*q;g.shadowOffsetY=1.6*q;g.drawImage(img,bx+(bs-dw)/2,by+(bs-dh)/2,dw,dh);g.restore();
  g.fillStyle='#fbf7f2';g.textAlign='center';g.textBaseline='alphabetic';g.font=`700 ${11.6*q}px "Playfair Display"`;
  const parts=it.n.includes(' ')?[it.n.slice(0,it.n.indexOf(' ')),it.n.slice(it.n.indexOf(' ')+1)]:[it.n];parts.forEach((t,i)=>g.fillText(t,W/2,(9+9.6+i*11.6)*q));
  g.textAlign='left';g.font=`500 ${5.4*q}px "DM Mono"`;g.fillText(price(it),7*q,H-14*q);g.globalAlpha=.8;g.font=`400 ${4.2*q}px "DM Mono"`;g.fillText(it.g,7*q,H-8*q);g.globalAlpha=1;
  const ar2=8.5*q,acx=W-7*q-ar2,acy=H-7*q-ar2;g.beginPath();g.arc(acx,acy,ar2,0,7);g.fillStyle='#1c1411';g.fill();g.lineWidth=.8*q;g.strokeStyle='#fbf7f2';g.stroke();
  g.lineWidth=.8*q;g.lineCap='round';g.beginPath();g.moveTo(acx-3.2*q,acy);g.lineTo(acx+3.2*q,acy);g.moveTo(acx,acy-3.2*q);g.lineTo(acx,acy+3.2*q);g.stroke();
 }else{
  g.fillStyle='#fbf7f2';g.fillRect(0,0,W,H);const ink='#1c1411';
  g.strokeStyle=rgba(it.c,.9);g.lineWidth=.6*q;rr(g,4.5*q,4.5*q,W-9*q,H-9*q,5*q);g.stroke();
  // small round photo of the item
  const pr=17*q,pcx=W/2,pcy=30*q;g.save();g.beginPath();g.arc(pcx,pcy,pr,0,7);g.fillStyle=rgba(it.c,.35);g.fill();g.clip();const ar=img.naturalWidth/img.naturalHeight;let dw=pr*1.9,dh=pr*1.9;ar>1?dh=dw/ar:dw=dh*ar;g.drawImage(img,pcx-dw/2,pcy-dh/2,dw,dh);g.restore();
  g.fillStyle=mix(it.c,ink,.55);g.textAlign='center';g.font=`500 ${3.8*q}px "DM Mono"`;g.fillText('COZY CORNER CAFÉ',W/2,57*q);
  g.fillStyle=ink;g.font=`700 ${10.5*q}px "Playfair Display"`;const nl=wrapText(g,it.n,78*q);let y=70*q;nl.forEach(l=>{g.fillText(l,W/2,y);y+=10.5*q});
  g.font=`500 ${5.6*q}px "DM Mono"`;g.fillText(price(it),W/2,y+1*q);y+=6*q;g.fillStyle=rgba(it.c,1);g.fillRect(W/2-30*q,y,60*q,.5*q);y+=8*q;
  g.fillStyle='#4b3f37';g.font=`400 ${4.6*q}px Inter`;wrapText(g,it.d,72*q).slice(0,5).forEach(l=>{g.fillText(l,W/2,y);y+=6.6*q});
  g.fillStyle=mix(it.c,ink,.55);g.font=`500 ${3.4*q}px "DM Mono"`;g.fillText('MADE FRESH · 12 MAPLE STREET, BANDRA WEST',W/2,H-10*q);
 }
 g.restore();return c}
function cardShape(){const s=new THREE.Shape(),w=1,h=CHh,r=RAD,x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
let SIDE=null,FACE=null;
const OBJ=[];let ready=false;
async function build(){if(!R)return;
 try{await Promise.all([document.fonts.load('700 40px "Playfair Display"'),document.fonts.load('500 20px "DM Mono"'),document.fonts.load('400 20px "DM Mono"'),document.fonts.load('400 20px Inter')])}catch(e){}
 SIDE=new THREE.ExtrudeGeometry(cardShape(),{depth:DEP,bevelEnabled:false,curveSegments:10});SIDE.translate(0,0,-DEP/2);
 FACE=new THREE.ShapeGeometry(cardShape(),10);{const p=FACE.attributes.position,uv=FACE.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)+.5,(p.getY(i)+CHh/2)/CHh)}
 const imgs=await Promise.all(IT.map(it=>load(`img/${it.k}.webp`)));const maxA=R.capabilities.getMaxAnisotropy();
 imgs.forEach((img,i)=>{if(!img)return;const it=IT[i];
  const tex=cv2=>{const t=new THREE.CanvasTexture(cv2);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,maxA);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;return t};
  const mat=map=>new THREE.MeshPhysicalMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.56,roughness:.55,metalness:0,clearcoat:.25,clearcoatRoughness:.45,envMapIntensity:.2,transparent:true});
  const fm=mat(tex(cardFace(img,it,false))),bm=mat(tex(cardFace(img,it,true)));
  const sideM=new THREE.MeshPhysicalMaterial({color:new THREE.Color(mix(it.c,'#2a1a10',.25)),roughness:.6,metalness:0,envMapIntensity:.3,transparent:true});
  const capM=new THREE.MeshBasicMaterial({visible:false});
  const grp=new THREE.Group();grp.rotation.order='ZYX';
  const f=new THREE.Mesh(FACE,fm);f.position.z=DEP/2+.0004;const b=new THREE.Mesh(FACE,bm);b.rotation.y=Math.PI;b.position.z=-DEP/2-.0004;const sd2=new THREE.Mesh(SIDE,[capM,sideM]);
  grp.add(sd2,f,b);grp.children.forEach(m=>m.userData.i=i);
  const sm=new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false,opacity:0});const sp=new THREE.Mesh(new THREE.PlaneGeometry(1,1),sm);sp.renderOrder=-1;
  scene.add(sp,grp);OBJ[i]={grp,fm,bm,sideM,sm,sp}});
 ready=true}

function place(i,st){const o=OBJ[i];if(!o)return;const vis=!!(st&&st.op>.005);o.grp.visible=vis;o.sp.visible=vis&&(st.shadow??1)>0;if(!vis)return;
 const s=st.h/CHh;o.grp.position.set(st.x-vw/2,vh/2-st.y,st.z||0);o.grp.scale.set(s*(st.sx||1),s*(st.sy||1),s);
 o.grp.rotation.set((st.rx||0)*Math.PI/180,(st.ry||0)*Math.PI/180,-(st.rz||0)*Math.PI/180);
 const op=C(st.op);for(const m of [o.fm,o.bm,o.sideM]){m.opacity=op;m.depthWrite=op>.98}
 const cy=Math.abs(Math.cos((st.ry||0)*Math.PI/180));o.sp.position.set(st.x-vw/2,vh/2-st.y-.05*st.h,(st.z||0)-.3*st.h);o.sp.rotation.z=-(st.rz||0)*Math.PI/180;
 o.sp.scale.set(s*1.3*Math.max(.3,cy),st.h*1.08,1);o.sm.opacity=.45*op*(st.shadow??1)}


/* ---------- hero carousel state ---------- */
let entT=0,target=0,pos=-3.6,tw=null,entered=false,auto=!RM,lastI=performance.now(),cur=0;
const T=[[0,0,410,0,0],[262,26,318,4,16],[488,48,298,8,26],[705,84,282,12,34],[915,122,268,15,40]];
let HR={top:0,h:vh},U=1,CX=0,CY=0,SPR=1;
function heroGeo(){const r=hero.getBoundingClientRect();HR={top:r.top,h:r.height};
 if(mob){U=Math.min(vw/560,r.height/980);SPR=1.02;CX=vw/2;CY=r.top+r.height*.43}else{U=Math.min(vw/1440,r.height/900);SPR=1;CX=vw/2;CY=r.top+r.height/2-92*U}}
function arcState(k,j,now){const a=Math.min(Math.abs(k),4),i=Math.floor(a),f=a-i,A=T[i],B=T[Math.min(i+1,4)],sg=k<0?-1:1;
 const row=A.map((v,n)=>L(v,B[n],f));const b=RM?0:Math.sin(now/4600*2*Math.PI+1.37*j);
 return {x:CX+sg*row[0]*U*SPR,y:CY+row[1]*U-(.5*b+.5)*9*U,h:row[2]*U,rz:sg*row[3]+.4*b,ry:-sg*row[4],z:-a*34*U,op:1-C((Math.abs(k)-3.3)/.6),shadow:1}}
function goTo(to,dur){if(Math.abs(to-pos)<1e-4&&to===target)return;const from=pos,d=Math.abs(to-from);const old=((target%N)+N)%N;
 tw={from,to,t0:performance.now(),dur:dur??(RM?1:650+160*Math.max(0,d-1)),fired:false,old,dir:Math.sign(to-from)||1,ease:glide};target=to}

/* title, counter, price */
let titleSize=96;
const meas=document.createElement('canvas').getContext('2d');
function fitTitle(it){meas.font='700 100px "Playfair Display"';if(mob){const lw=Math.max(...it.n.split(' ').map(w=>meas.measureText(w).width));titleSize=Math.min(C(vw*.125,40,64),(vw-36)*100/lw)}
 else{const w=meas.measureText(it.n).width;titleSize=Math.min(104*U,760*U*100/w)}titleEl.style.fontSize=titleSize+'px'}
const letters=n=>n.split(' ').map(w=>`<span class="wd">${[...w].map(ch=>`<span class="lt">${ch}</span>`).join('')}</span>`).join(' ');
function setTitle(it,dir,instant){fitTitle(it);const old=titleEl.querySelector('.tw');const nw=document.createElement('span');nw.className='tw';nw.style.cssText='display:block';nw.innerHTML=letters(it.n);
 titleEl.setAttribute('aria-label',it.n);
 if(instant||RM||!old){titleEl.innerHTML='';titleEl.appendChild(nw);return}
 old.style.cssText='display:block;position:absolute;left:0;right:0;top:0';old.querySelectorAll('.lt').forEach((l,i)=>l.animate([{transform:'translateY(0)',opacity:1},{transform:`translateY(${-110*dir}%)`,opacity:0}],{duration:300,easing:'cubic-bezier(.45,0,.75,.3)',delay:i*11,fill:'forwards'}));
 setTimeout(()=>old.remove(),300+11*old.querySelectorAll('.lt').length+20);
 titleEl.appendChild(nw);nw.querySelectorAll('.lt').forEach((l,i)=>l.animate([{transform:`translateY(${110*dir}%)`,opacity:0},{transform:'translateY(0)',opacity:1}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)',delay:120+22*i,fill:'backwards'}))}
function soft(el,txt,instant,o={}){if(instant||RM){el.textContent=txt;return}
 const out=el.animate([{translate:'0 0',opacity:1},{translate:'0 -10px',opacity:0}],{duration:o.out||220,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
 setTimeout(()=>{el.textContent=txt;out.cancel();el.animate([{translate:'0 14px',opacity:0},{translate:'0 0',opacity:1}],{duration:o.in||380,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})},(o.out||220)+(o.gap||60))}
function softHTML(el,html,instant){if(instant||RM){el.innerHTML=html;return}
 const out=el.animate([{translate:'0 0',opacity:1},{translate:'0 -10px',opacity:0}],{duration:240,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
 setTimeout(()=>{el.innerHTML=html;out.cancel();el.animate([{translate:'0 14px',opacity:0},{translate:'0 0',opacity:1}],{duration:460,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})},280)}

/* colour reveal */
let rv=null;
function startReveal(col){if(rv)finishReveal();if(RM){document.documentElement.style.setProperty('--flav',col);return}
 const r=hero.getBoundingClientRect();const cx=CX,cy=CY-r.top;const far=Math.max(...[[0,0],[r.width,0],[0,r.height],[r.width,r.height]].map(([x,y])=>Math.hypot(x-cx,y-cy)));
 revealEl.style.setProperty('--rv',col);revealEl.style.background=col;rv={col,t0:performance.now(),R:1.45*far,cx,cy}}
function finishReveal(){if(!rv)return;document.documentElement.style.setProperty('--flav',rv.col);revealEl.style.background='transparent';revealEl.style.webkitMaskImage=revealEl.style.maskImage='';rv=null}
function stepReveal(now){if(!rv)return;const t=C((now-rv.t0)/420);const r=rv.R*glide(t),f=Math.max(60,.35*r);
 const m=`radial-gradient(circle at ${rv.cx}px ${rv.cy}px,#000 ${Math.max(0,r-f)}px,transparent ${r}px)`;revealEl.style.webkitMaskImage=revealEl.style.maskImage=m;if(t>=1)finishReveal()}

function onChange(idx,dir,instant){cur=idx;const it=IT[idx];
 cards.forEach((c,i)=>c.classList.toggle('live',i===idx&&!!R&&ready));
 if(instant){document.documentElement.style.setProperty('--flav',it.c)}else startReveal(it.c);
 setTitle(it,dir,instant);soft(priceEl,`${price(it)} · ${it.g}`,instant);
 const cs=countEl.querySelector('span');soft(cs,String(idx+1).padStart(2,'0'),instant);
 if(step===3)setStepText(3,instant)}

/* ---------- inside: steps, flip, storm ---------- */
const STEPS=[{h:['Made','to order'],c:['Pulled, poured or plated','the moment you ask.']},
 {h:["What's",'inside'],c:['Real ingredients.','Nothing to hide.']},
 {h:['Fresh','every day'],c:['Baked each morning.','Brewed until 10 PM.']},
 {h:null,c:null}];
const ANG=[0,180,360,720];let step=-1,flip={a:0,from:0,to:0,t0:0,dur:1};
const stepHTML=i=>{const s=STEPS[i];if(i===3){const it=IT[cur];return {h:it.n.split(' ').map(w=>w.length>9?`<span style="font-size:.72em">${w}</span>`:w).join('<br>'),c:`${price(it)}<br>Ask for it at the counter.`}}return {h:s.h.join('<br>'),c:s.c.join('<br>')}};
function setStepText(i,instant){const t=stepHTML(i);softHTML(inHead,t.h,instant);softHTML(inCap,t.c,instant);softHTML(inNum,String(i+1).padStart(2,'0'),instant);icons.forEach((b,k)=>b.classList.toggle('on',k===i))}
function goStep(i,instant){if(i===step)return;const first=step<0;step=i;const to=ANG[i];
 if(instant||RM||first){flip={a:to,from:to,to,t0:0,dur:1};setStepText(i,true);return}
 const half=C(Math.abs(to-flip.a)/180,.4,2);flip={a:flip.a,from:flip.a,to,t0:performance.now(),dur:720*half};
 setTimeout(()=>setStepText(i,false),.38*Math.min(flip.dur,720))}
icons.forEach((b,i)=>b.addEventListener('click',()=>{const r=inside.getBoundingClientRect();const top=scrollY+r.top;scrollTo({top:top+((i+.5)*.19)*(r.height-vh),behavior:RM?'auto':'smooth'})}));
/* storm pieces */
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const PIECES=[];
function buildStorm(){storm.innerHTML='';PIECES.length=0;sd=11;for(let i=0;i<22;i++){const im=document.createElement('img');im.alt='';im.src='img/bean.webp';const near=rnd();if(near>.78)im.style.filter='blur(2.5px)';else if(near<.3)im.style.filter='blur(1px)';storm.appendChild(im);
 PIECES.push({im,own:false,a:(i/22)*Math.PI*2+rnd()*.5,ph:rnd()*.35,spin:(rnd()<.5?-1:1)*(200+rnd()*260),sz:(.6+near*.9)})}}
buildStorm();let stormItem=-1;

/* ---------- traveller ---------- */
let tilt={x:0,y:0,i:-1},poke={i:-1,t0:0};
const rectC=el=>{const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}};
const lerpS=(A,B,t)=>{const o={};for(const k of ['x','y','h','rz','ry','rx','z','op','shadow','sx','sy'])o[k]=L(A[k]??(k==='sx'||k==='sy'?1:0),B[k]??(k==='sx'||k==='sy'?1:0),t);return o};

/* ---------- frame scaling for section 2 ---------- */
function frames(){const k=mob?Math.min(vw/390,vh/780):Math.min(vw/1440,vh/900);for(const f of [inBack,inFrameF])f.style.transform=`translate(-50%,-50%) scale(${k})`}

/* ---------- hero bits ---------- */
const BITS=[[.12,.2,120,-18],[.86,.18,96,22],[.07,.74,84,12],[.655,.15,78,-10],[.205,.885,70,30]];
const bitEls=$$('#mhero .bits img');
function layoutBits(){const r=hero.getBoundingClientRect();bitEls.forEach((b,i)=>{const [x,y,s,rot]=BITS[i];const sz=s*U*(mob?1.3:1);b.style.width=sz+'px';b.style.left=(x*r.width-sz/2)+'px';b.style.top=(y*r.height-sz/2)+'px';b.style.rotate=rot+'deg';b.style.display=mob&&[1,3,4].includes(i)?'none':''})}
function driftBits(){if(RM)return;bitEls.forEach((b,i)=>{b.style.transitionDelay=(300+90*i)+'ms';b.animate([{transform:'translate(0,0) rotate(0deg)'},{transform:`translate(${(i%2?-1:1)*(12+i%3)}px,${-(22+3*i)}px) rotate(${(i%2?-1:1)*(10+i%3)}deg)`},{transform:'translate(0,0) rotate(0deg)'}],{duration:7000+900*i,iterations:Infinity,easing:'ease-in-out',composite:'add'})})}

/* ---------- interactions ---------- */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
function hitItem(cx,cy){if(!R||!ready)return -1;ndc.set(cx/vw*2-1,-(cy/vh)*2+1);ray.setFromCamera(ndc,cam);const ms=[];OBJ.forEach(o=>{if(o&&o.grp.visible)ms.push(...o.grp.children)});const h=ray.intersectObjects(ms,false);
 for(const x of h){const uv=x.uv;if(!uv)continue;return x.object.userData.i}return -1}
const jOf=i=>i+N*Math.round((pos-i)/N);
let drag=null,vel=0;
arcEl.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x0:e.clientX,y0:e.clientY,p0:pos,on:false,id:e.pointerId,lx:e.clientX,lt:performance.now()};vel=0});
arcEl.addEventListener('pointermove',e=>{
 if(!drag){if(e.pointerType==='mouse'){const i=hitItem(e.clientX,e.clientY);arcEl.style.cursor=i>=0?'pointer':'grab'}return}
 const dx=e.clientX-drag.x0;if(!drag.on){if(Math.abs(dx)<=6)return;drag.on=true;tw=null;arcEl.setPointerCapture(drag.id);document.body.classList.add('dragging')}
 const slot=262*U*SPR;pos=drag.p0-dx/slot;const now=performance.now(),dt=Math.max(1,now-drag.lt);const v=-(e.clientX-drag.lx)/slot/dt;vel=L(vel,v,.4);drag.lx=e.clientX;drag.lt=now;lastI=now});
function endDrag(e,cancel){if(!drag)return;const d=drag;drag=null;document.body.classList.remove('dragging');lastI=performance.now();
 if(!d.on){if(cancel)return;const i=hitItem(e.clientX,e.clientY);if(i>=0){const k=jOf(i)-pos;goTo(target+Math.round(k))}return}
 if(cancel&&Math.abs(pos-Math.round(pos))<.02)return;
 const to=Math.round(pos+C(vel*220,-2,2));goTo(to,Math.max(380,650*Math.min(1,Math.abs(to-pos)+.35)))}
arcEl.addEventListener('pointerup',e=>endDrag(e,false));arcEl.addEventListener('pointercancel',e=>endDrag(e,true));
nextBtn.addEventListener('click',()=>{lastI=performance.now();goTo(target+1)});
addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const r=hero.getBoundingClientRect();const vis=(Math.min(r.bottom,vh)-Math.max(r.top,0))/r.height;if(vis<.5)return;e.preventDefault();lastI=performance.now();goTo(target+(e.key==='ArrowRight'?1:-1))});
function setAuto(v){auto=v;autoBtn.setAttribute('aria-pressed',v);autoBtn.querySelector('svg').innerHTML=v?'<rect x="1.5" y="1" width="2.4" height="8" rx="1"/><rect x="6.1" y="1" width="2.4" height="8" rx="1"/>':'<path d="M2.5 1.2v7.6L8.8 5z"/>';lastI=performance.now()}
autoBtn.addEventListener('click',()=>setAuto(!auto));setAuto(auto);

/* cards: tilt, press, poke, add */
cards.forEach((c,i)=>{
 if(FINE){c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`translateY(-8px) rotateX(${-y*12}deg) rotateY(${x*12}deg)`;c.style.boxShadow='0 24px 40px -18px rgba(40,30,20,.35)';tilt={x,y,i}});
  c.addEventListener('pointerleave',()=>{c.style.transform='';c.style.boxShadow='';tilt={x:0,y:0,i:-1}})}
 c.addEventListener('pointerdown',e=>{if(!e.target.closest('.add'))c.style.scale='.97'});
 for(const ev of ['pointerup','pointerleave'])c.addEventListener(ev,()=>{c.style.scale=''});
 c.addEventListener('click',e=>{if(e.target.closest('.add'))return;c.classList.remove('poke');void c.offsetWidth;c.classList.add('poke');poke={i,t0:performance.now()}});
 c.querySelector('.add').addEventListener('click',e=>{e.stopPropagation();addToOrder(i,c.querySelector('.pk img'))})});

/* order */
const bag=$('#bag'),bagN=$('#bagN'),orderEl=$('#order'),olist=$('#olist'),otot=$('#otot');const order=new Map();
const XSVG='<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
function renderOrder(bump=true){let n=0,t=0;olist.innerHTML=order.size?[...order].map(([i,q])=>{n+=q;t+=q*IT[i].pr;return `<li data-i="${i}"><span class="on-n">${IT[i].n}</span><span class="on-q"><button data-a="dec" data-i="${i}" aria-label="One less ${IT[i].n}">−</button><b>${q}</b><button data-a="inc" data-i="${i}" aria-label="One more ${IT[i].n}">+</button></span><span class="on-p">₹${q*IT[i].pr}</span><button class="on-x" data-a="del" data-i="${i}" aria-label="Remove ${IT[i].n} from order">${XSVG}</button></li>`}).join(''):'<li class="on-empty"><span>Nothing yet. Tap + on any item.</span></li>';
 otot.textContent='₹'+t;bagN.textContent=n;bagN.classList.toggle('on',n>0);if(bump&&n>0&&!RM)bagN.animate([{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:350,easing:'cubic-bezier(.3,1.6,.5,1)'})}
olist.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;e.stopPropagation();const i=+b.dataset.i,a=b.dataset.a;
 if(a==='inc'){order.set(i,(order.get(i)||0)+1);renderOrder()}
 else if(a==='dec'){const q=(order.get(i)||0)-1;q>0?order.set(i,q):order.delete(i);renderOrder(false)}
 else{const li=b.closest('li');if(RM||!li.animate){order.delete(i);renderOrder(false);return}
  li.style.overflow='hidden';const h=li.offsetHeight;
  li.animate([{opacity:1,transform:'none',height:h+'px',paddingTop:'8px',paddingBottom:'8px'},{opacity:0,transform:'translateX(24px)',height:h+'px',offset:.55},{opacity:0,transform:'translateX(24px)',height:'0px',paddingTop:'0px',paddingBottom:'0px',borderBottomWidth:'0px'}],{duration:380,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).onfinish=()=>{order.delete(i);renderOrder(false)}}});
bag.addEventListener('click',()=>{const o=!orderEl.classList.contains('open');orderEl.classList.toggle('open',o);bag.setAttribute('aria-expanded',o)});
addEventListener('pointerdown',e=>{if(orderEl.classList.contains('open')&&!e.target.closest('#order,#bag')){orderEl.classList.remove('open');bag.setAttribute('aria-expanded',false)}});
function addToOrder(i,src){const done=()=>{order.set(i,(order.get(i)||0)+1);renderOrder()};
 if(RM||!src){done();return}const r=src.getBoundingClientRect(),b=bag.getBoundingClientRect();const f=document.createElement('img');f.src=src.src;f.className='fly';
 f.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;document.body.appendChild(f);
 const dx=b.left+b.width/2-(r.left+r.width/2),dy=b.top+b.height/2-(r.top+r.height/2),k=Math.min(.2,30/r.height),lift=Math.min(160,.35*Math.abs(dy)+60);
 const a=f.animate([{transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1},{transform:`translate(${dx*.4}px,${dy*.4-lift}px) scale(${.45+k}) rotate(-10deg)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${k}) rotate(-18deg)`,opacity:.15}],{duration:900,easing:'cubic-bezier(.5,0,.2,1)'});
 a.onfinish=()=>{f.remove();bag.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:320});done()}}
renderOrder();

/* reveal-on-view for the menu grid */
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;if(t===shop){$('.sh-h').classList.add('in');$('.sh-cap').classList.add('in');cards.forEach((c,i)=>setTimeout(()=>c.classList.add('in'),80*i))}io2.unobserve(t)}),{threshold:.18});
io2.observe(shop);

/* hero entrance */
const io3=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!entered){entered=true;entT=performance.now();hero.classList.add('on');driftBits();
 tw={from:-3.6,to:0,t0:performance.now(),dur:RM?1:1700,fired:true,old:0,dir:1,ease:entr};pos=-3.6;target=0;lastI=performance.now()+1700;io3.disconnect()}}),{threshold:.3});
io3.observe(hero);

/* smooth wheel scrolling (desktop mouse/trackpad) */
let sT=scrollY,sOn=false,sLast=0;
if(false){addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();if(!sOn)sT=scrollY;sOn=true;
 const d=e.deltaMode===1?e.deltaY*40:e.deltaMode===2?e.deltaY*vh:e.deltaY;sT=C(sT+d,0,document.documentElement.scrollHeight-vh)},{passive:false});
 const stop=()=>{sOn=false};addEventListener('keydown',stop);addEventListener('pointerdown',stop)}

/* ---------- frame loop ---------- */
let lastT=performance.now(),cleared=false,centered=false,lastHU='';
const HUI=[titleEl,priceEl,$('.mh-eye'),nextBtn,countEl,autoBtn];
function frame(now){const dt=now-lastT;lastT=now;
 if(sOn){const c=scrollY;const n=c+(sT-c)*(1-Math.exp(-dt/120));if(Math.abs(sT-n)<.5){scrollTo(0,sT);sOn=false}else scrollTo(0,n)}
 // tween
 if(tw){const t=C((now-tw.t0)/tw.dur);pos=L(tw.from,tw.to,tw.ease(t));
  if(!tw.fired&&t>=.12){tw.fired=true;const ni=((Math.round(tw.to)%N)+N)%N;if(ni!==tw.old)onChange(ni,tw.dir,false)}
  if(t>=1){pos=tw.to;tw=null}}
 if(drag&&drag.on){}
 stepReveal(now);
 // autoplay
 const hr=hero.getBoundingClientRect();const hv=(Math.min(hr.bottom,vh)-Math.max(hr.top,0))/hr.height;
 if(auto&&entered&&!drag&&!tw&&!document.hidden&&hv>=.6&&now-lastI>3200){lastI=now;goTo(target+1)}
 // inside section progress
 const ir=inside.getBoundingClientRect();const ip=C(-ir.top/(ir.height-vh));const iVis=ir.top<vh&&ir.bottom>0;
 const st=Math.floor(Math.min(ip,.759)/.19);if(iVis||step<0)goStep(st);const q=C((ip-.76)/.24);
 if(flip.to!==flip.a||flip.t0){const t=C((now-flip.t0)/flip.dur);flip.a=L(flip.from,flip.to,RM?1:sine(t));if(t>=1){flip.a=flip.to;flip.t0=0}}
 inFront.style.visibility=iVis?'visible':'hidden';
 if(iVis){const pinY=ir.top>0?ir.top:(ir.bottom<vh?ir.bottom-vh:0);inFront.style.transform=`translateY(${pinY}px)`;
  inFrameF.style.opacity=1-C(4*q);inBack.querySelector('.in-num').style.opacity=1-C(4*q);inDark.style.opacity=C(3.5*q)*.42;
  
  const Rr=.55*Math.hypot(vw,vh),base=.075*Math.min(vw,vh);
  PIECES.forEach(p=>{const s=C((q-p.ph)/.6);if(RM||q<=0||q>=1||s<=0||s>=1){p.im.style.opacity=0;return}
   const e=1-Math.pow(1-s,2.2),rad=(.16+e*.9)*Rr,x=vw/2+Math.cos(p.a)*rad,y=vh/2+Math.sin(p.a)*rad*.78,sc=(.35+1.4*e)*p.sz*base/100;
   p.im.style.transform=`translate(${x-50}px,${y-50}px) rotate(${p.spin*s}deg) scale(${sc})`;p.im.style.opacity=(C(s*6)*C((1-s)*3)*C(6*(1-q))).toFixed(3)})}
 // render
 const sr=shop.getBoundingClientRect();const active=hr.bottom>0&&hr.top<vh||iVis||sr.top<vh&&sr.bottom>0;
 if(!entered&&(iVis||sr.top<vh&&sr.bottom>0)){entered=true;hero.classList.add('on');pos=target;tw=null}
 if(R&&ready&&active&&entered){cleared=false;heroGeo();
  const jT=Math.round(target),sel=((jT%N)+N)%N;
  const p1=C(1-ir.top/vh),p3=C((vh-sr.top)/(.7*vh));const fadeOthers=1-C(1.6*p1);
  const ent=1;
  for(let i=0;i<N;i++){if(i===sel)continue;const j=jOf(i),k=j-pos;if(Math.abs(k)>3.95||fadeOthers<=0){place(i,null);continue}const s=arcState(k,j,now);s.op*=fadeOthers*ent;place(i,s)}
  // traveller
  const A=arcState(jT-pos,jT,now);let S=A;
  if(p1>0){const b=rectC(inBar);const bob=RM?0:Math.sin(now/2600*2*Math.PI)*6;const B={x:b.x,y:b.y+bob,h:b.h,rz:6,ry:flip.a+(RM?0:720*q),rx:0,z:0,op:1,shadow:1};S=lerpS(A,B,eio(p1));
   if(p3>0){const card=cards[sel];const pk=rectC(card);const ti=tilt.i===sel?tilt:{x:0,y:0};const base=Math.round(B.ry/360)*360;
    let sx=1,sy=1;if(poke.i===sel){const t=(now-poke.t0)/500;if(t<1){const kf=[[0,1,1],[.3,1.06,.93],[.6,.97,1.04],[1,1,1]];for(let n=0;n<3;n++){const [a,ax,ay]=kf[n],[b2,bx,by]=kf[n+1];if(t>=a&&t<=b2){const f=(t-a)/(b2-a);sx=L(ax,bx,f);sy=L(ay,by,f)}}}}
    const Cs={x:pk.x,y:pk.y,h:pk.h,rz:0,ry:base+ti.x*14,rx:-ti.y*14,z:0,op:1,shadow:.7,sx,sy};S=lerpS(B,Cs,eio(p3))}}
  if(mob&&p3>0&&!centered){centered=true;const c=cards[sel];const cr=cardsEl.getBoundingClientRect(),r2=c.getBoundingClientRect();cardsEl.scrollTo({left:cardsEl.scrollLeft+r2.left+r2.width/2-(cr.left+cr.width/2),behavior:RM?'auto':'smooth'})}
  if(p3<=0)centered=false;
  const hu=(1-C(2.2*p1)).toFixed(3);if(hu!==lastHU){lastHU=hu;for(const el of HUI){if(performance.now()-entT>1600){el.style.transition=el===nextBtn?'transform .35s var(--ease)':'none'}el.style.opacity=hu;el.style.pointerEvents=+hu<.2?'none':''}}
  place(sel,S);
  R.render(scene,cam)}
 else if(R&&!cleared){R.clear();cleared=true}
 requestAnimationFrame(frame)}

/* ---------- boot ---------- */
size();heroGeo();frames();layoutBits();
onChange(0,1,true);goStep(0,true);
addEventListener('resize',()=>{size();heroGeo();frames();layoutBits();fitTitle(IT[cur])});
document.fonts.ready.then(()=>fitTitle(IT[cur]));
build().then(()=>{cards.forEach((c,i)=>c.classList.toggle('live',i===cur&&ready))});
requestAnimationFrame(frame);
}
