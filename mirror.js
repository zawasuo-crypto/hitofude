// 四つ目のステージ：鏡。光線は鏡で跳ねて、思わぬ方向から届く。引いた線は写し取られて、返ってくる
const WAVE4=[
 {tip:'光線は鏡で跳ねる。届く手前で防げ',f:[W1('eye',.82,200,'beam')]},
 {f:[W1('eye',.84,170,'beam'),W1('eye',.62,360,'fan'),...swarm(4)]},
 {low:1,f:[W1('eye',.6,350,'beam'),W1('eye',.86,190,'bow'),W1('knight',1.1,0),W1('knight',1.35,0)]},
 {pow:1,f:[W1('eye',.86,150,'beam'),W1('eye',.7,330,'ring'),W1('eye',.12,390,'toll'),...swarm(6,60,70)]},
 {low:1,f:[W1('eye',.78,280,'big',{big:1}),W1('eye',.46,430,'beam'),W1('knight',1.2,0)]},
 {pow:1,f:[W1('eye',.86,150,'beam'),W1('eye',.7,310,'toll'),W1('eye',.5,430,'rain'),W1('eye',.12,380,'beam'),...swarm(4,60,90)]},
 {pow:3,f:[W1('eye',.78,300,'big',{big:1}),W1('eye',.86,150,'beam'),W1('eye',.5,430,'toll'),W1('eye',.12,400,'beam'),W1('knight',1.1,0),W1('knight',1.4,0),...swarm(5,60,80)]}
]
const RAY={d:1.25/*予告の秒*/,turn:.36/*鏡が動く時*/,lock:.3,at:78/*線を引く位置*/,boss:10,dmg:14}
const MIR={order:['laser','low','shard','ram','copy','laser','ram','shard','copy'],copy:285/*写した線の速さ*/,wait:.6}
const PIERCE=.75/*破片を撃ち返せる、線を引いてからの秒*/
let volN=0
let rays=[],backs=[],shards=[],copies=[],lastLine=null,rayTurn=0
function mirrorReset(){rays=[];backs=[];shards=[];copies=[];lastLine=null}
// 光線の通り道。点は画面の中の位置（横の割合, 縦の割合。0は床）で持つ。最後の点が、届く向きになる
const PATHS=[
 [[.62,.56],[.04,.36]]/*背後の上*/,
 [[.12,.5],[.53,0]]/*左上から床で跳ねて、足元*/,
 [[.93,.54],[.29,.6]]/*真上*/,
 [[.5,.58],[.03,.13]]/*背中*/,
 [[.06,.52],[.93,.5]]/*左で跳ねて右上*/,
 [[.7,0],[.05,.5]]/*床から背後の上*/,
 [[.3,.58],[.6,0]]/*真上から床*/
]
function ray(f,n=0){ // n 0:道中 1:ボス 2:怒り（一枚多く跳ねる）
 const pt=q=>[q[0]*VW,q[1]?-q[1]*VH:-3],p=PATHS[rayTurn++%7],m=p.map(pt),r={f,m,t:0,X:A.x+4-cam.x,Y:A.y-54,pr:n>0}
 if(n>1)m.unshift(pt(p[0][0]>.4?[.1,.44]:[.8,.6]))
 // 途中で鏡が動き、届く向きが変わる
 if(n&&(rayTurn%2||n>1)){const d=PATHS[(rayTurn+2)%7].map(pt);r.a=m.map((q,i)=>i<m.length-2?q:d[i-m.length+2]);r.b=m;r.m=r.a}
 rays.push(r);snd.play('mark',5)
}
const rayPts=r=>[[r.f.x,mid(r.f)],...r.m.map(q=>[q[0]+cam.x,q[1]]),[r.X+cam.x,r.Y]]
function mirrorStep(g,W){
 const K=A.atk;for(const q of backs)q.t+=g;backs=backs.filter(q=>q.t<.38)
 if(K&&(K.k==='counter'||K.k==='spin'||K.gun)||boss&&boss.dead||ending){rays=[];shards=[];copies=[];return}
 // 少し早い短い線は、打ち返せないが防げる。使われなければ、次に残る前に消える
 if(rays.some(r=>!r.hit)||copies.length)for(const l of lines)if(l.done&&l.just&&!l.ride&&l.t>=JUST+.35&&l.hp>0){l.hp=0;for(let i=0;i<l.pts.length;i+=3)burst(l.pts[i].x,l.pts[i].y,1,['#7fe3ff','#fff'],70,4)}
 for(const r of rays){r.t+=g;if(r.hit){if(r.t>r.hit+.2)r.dead=1;continue}if(r.f.dead||r.f.k!=='boss'&&busy(r.f)||r.f.k==='boss'&&(r.f.mode==='stun'||r.f.mode==='down')){r.dead=1;continue}
  if(r.a){const k=ease(clamp((r.t-RAY.turn)/.16,0,1));r.m=r.a.map((q,i)=>[mix(q[0],r.b[i][0],k),mix(q[1],r.b[i][1],k)]);if(k>0&&!r.sw){r.sw=1;snd.play('aim')}}
  if(r.t<RAY.d-RAY.lock){r.X=A.x+4-cam.x;r.Y=A.y-54}if(r.t<RAY.d)continue
  const P=rayPts(r),a={x:P.at(-2)[0],y:P.at(-2)[1]},b={x:P.at(-1)[0],y:P.at(-1)[1]};r.hit=r.t;snd.play('beam');shake=Math.max(shake,.35);let L=null,u=9
  for(const l of W){if(l.ride||l.hp===0||l===trace&&l.from)continue;for(let i=1;i<l.pts.length;i++){const [d,k]=near(l.pts[i].x,l.pts[i].y,a,b);if(d<15&&k<u&&k>.02){u=k;L=l}}}
  const th=L&&r.pr&&!isJust(L);if(th){const x=mix(a.x,b.x,u),y=mix(a.y,b.y,u);shatter(L);burst(x,y,16,['#ff2a3a','#fff'],340,5);L=null} // 赤い光線は盾を貫く
  if(L){const ok=isJust(L);r.cut=[mix(a.x,b.x,u)-cam.x,mix(a.y,b.y,u)];const [x,y]=[r.cut[0]+cam.x,r.cut[1]];shatter(L);stat.guard++;burst(x,y,ok?26:12,ok?['#ffd24a','#fff']:['#7fe3ff','#fff'],ok?420:260,5)
   if(ok){hvGuard(L);r.dead=1;const f=r.f,B=f.k==='boss';stat.just=(stat.just||0)+1;pow=Math.min(POW,pow+TOLL.pow);backs.push({t:0,p:[...P.slice(0,-1).map(q=>[q[0]-cam.x,q[1]]),r.cut]});freeze=.1;shake=.9;zoom=1.14;snd.play('parry');snd.play('heel');buzz([20,20,60]);J.cool=Math.min(J.cool,.2);jImpact(f.x,mid(f),.25,'#8a4a1c');fx.push({k:'ring',x,y,t:0,d:.3,r:150,col:'#fff'},{k:'ring',x:f.x,y:mid(f),t:0,d:.4,r:260,col:'#ffd24a'},{k:'x',x:f.x,y:mid(f),t:0,d:.28,a:.6});burst(f.x,mid(f),26,['#ffd24a','#fff'],400,6);harm(f,B?RAY.boss:RAY.dmg,'back')}
  }else if(near(A.x+4,A.y-54,a,{x:b.x+(b.x-a.x)*.3,y:b.y+(b.y-a.y)*.3})[0]<34){if(!(A.dark>0))hurt()}
 }rays=rays.filter(r=>!r.dead)
 // 宙で止まった破片が、順に飛ぶ
 for(const s of shards){s.t+=g;const x=s.x+cam.x,y=s.y;if(s.t<s.d-.12)s.a=Math.atan2(A.y-54-y,A.x+4-x);if(s.t>=s.d||s.grab){s.dead=1;const n=balls.length;ball(x,y,s.a,400,2);if(balls.length>n)Object.assign(balls[n],{gl:1,pr:1,vol:s.vol,grab:s.grab,mk:s.mk})}}shards=shards.filter(s=>!s.dead)
 // 写し取られた線
 for(const q of copies){q.t+=g;if(q.t<MIR.wait){q.x+=cam.d;continue}q.x+=cam.d-MIR.copy*g;q.y+=(A.y-54-q.y)*Math.min(1,g*1.6);if(Math.random()<g*50){const p=q.p[Math.floor(Math.random()*q.p.length)];parts.push({x:q.x+p[0],y:q.y+p[1],vx:rnd(40,160),vy:rnd(-40,40),r:4,col:Math.random()<.5?'#3aa0ff':'#7fe3ff',t:0,life:.3})}
  const L=W.find(l=>!l.ride&&l.hp!==0&&!(l===trace&&l.from)&&q.p.some(p=>l.pts.some(z=>hyp(z.x-q.x-p[0],z.y-q.y-p[1])<18)))
  if(L){const ok=isJust(L);shatter(L);q.dead=1;stat.guard++;for(const p of q.p)burst(q.x+p[0],q.y+p[1],1,['#3aa0ff','#fff'],260,5);if(ok)tollBack({f:q.f},q.x,q.y);continue}
  if(!q.past&&q.p.some(p=>hyp(q.x+p[0]-A.x-4,(q.y+p[1]-A.y+54)*.7)<26)){q.past=1;if(A.dark>0)q.dead=1;else hurt()}if(q.x<cam.x-120)q.dead=1}
 copies=copies.filter(q=>!q.dead)
}
function copyLine(b){
 let p=(lastLine||[[0,-80],[0,-40],[0,0],[0,40],[0,80]]).map(q=>[-q[0],q[1]]);const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),cx=(Math.min(...X)+Math.max(...X))/2,cy=(Math.min(...Y)+Math.max(...Y))/2,h=Math.max(...Y)-Math.min(...Y),w=Math.max(...X)-Math.min(...X),k=clamp(130/Math.max(h,w,1),.5,1.8);p=p.map(q=>[(q[0]-cx)*k,(q[1]-cy)*k])
 copies.push({f:b,x:b.x-70,y:b.y,p,t:0});b.sq=1;snd.play('warp');fx.push({k:'ring',x:b.x-50,y:b.y,t:0,d:.3,r:130,col:'#7fe3ff'})
}
function mirBoss(b,g,go,next,rage,hx,by){
 if(b.mode==='laser'){go(hx,-215,3);const n=rage?4:3;if(b.k2<n&&b.mt>.3+b.k2*1.05){b.k2++;b.glow=1;ray(b,rage?2:1)}if(b.mt>.3+n*1.05+RAY.d-.2)next();return true}
 if(b.mode==='shard'){go(hx,-250);const n=rage?4:3;if(b.k2<n&&b.mt>.35+b.k2*1.05){const i=b.k2++,c0=[-1.2,-.5,-.85][(b.n+i)%3];b.glow=1;volN++;snd.play('aim');for(let j=0;j<6;j++){const a=c0+(j-2.5)*.17;shards.push({x:A.x+4-cam.x+Math.cos(a)*225,y:Math.max(cam.y+30,A.y-54+Math.sin(a)*225),a:a+Math.PI,t:0,d:1+j*.04,vol:volN,mk:j===2})}}if(b.mt>.6+n*1.05+.9)next();return true}
 if(b.mode==='copy'){go(hx,by-70,3);const n=rage?3:2;if(b.k2<n&&b.mt>.4+b.k2*1.15){b.k2++;b.glow=1;copyLine(b)}if(b.mt>.6+n*1.15+1.3)next();return true}
 return false
}
function mirFx(){
 // 破片にも、短い線を引く位置とタイミングの目印を出す
 for(const s of [...shards,...balls])if(s.mk&&!s.dead&&!s.grab){const X=A.x+4,Y=A.y-54,x=s.d?s.x+cam.x:s.x,a=Math.atan2(s.y-Y,x-X);justMark(X+Math.cos(a)*RAY.at,Y+Math.sin(a)*RAY.at,a+Math.PI/2,(s.d?s.d-s.t:0)+Math.max(-1,hyp(x-X,s.y-Y)-RAY.at)/400)}
 const path=(P,ls)=>{c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));strokes(ls)}
 for(const r of rays){const P=rayPts(r),k=clamp(r.t/RAY.d,0,1);
  const H=r.pr?['#ff2a3a','#ffb09a']:['#3aa0ff','#c8f4ff']
  for(const q of r.m){const x=q[0]+cam.x,y=q[1],z=Math.min(1,r.t/.15);if(r.eye){c.save();c.translate(x,y);hvEye(.5*z,r.t+q[0],{a:Math.atan2(A.y-54-y,A.x-x),rage:1});c.restore();continue}if(y>-20){fl(ell(x,-2,26*z,6*z),H[0]);fl(ell(x,-2,15*z,3*z),'#fff');continue}c.save();c.translate(x,y);c.rotate(.5+Math.sin(T*2+q[0])*.15);c.scale(z,z);grp([[D('M0 -30L17 0L0 30L-17 0Z'),'#c8f4ff','#5fa6dc','#fff']],3);fl('M-3 -18L6 -2L-1 12L-8 0Z','#fff');c.restore()}
  if(r.hit){const w=1-(r.t-r.hit)/.2;if(r.cut)P[P.length-1]=[r.cut[0]+cam.x,r.cut[1]];else{const a=P.at(-2),b=P.at(-1);P[P.length-1]=[b[0]+(b[0]-a[0])*2,b[1]+(b[1]-a[1])*2]}path(P,[[INKC,30*w+4],[H[0],26*w],[H[1],14*w],['#fff',7*w]]);continue}
  const lk=r.t>RAY.d-RAY.lock;c.save();c.setLineDash(lk?[]:[14,10]);c.lineDashOffset=-T*160;path(P,[[INKC,lk?9:7],[lk?'#fff':H[0],lk?5:3]]);c.restore()
  // どちらから届くか：最後の光の道を、光の粒が走る
  const a=P.at(-2),b=P.at(-1),e=(r.t*1.8)%1,X=mix(a[0],b[0],e),Y=mix(a[1],b[1],e);c.fillStyle='#ffd24a';c.beginPath();c.arc(X,Y,6,0,TAU);c.fill()
  const an=Math.atan2(a[1]-b[1],a[0]-b[0]);justMark(b[0]+Math.cos(an)*RAY.at,b[1]+Math.sin(an)*RAY.at,an+Math.PI/2,RAY.d-r.t)}
 for(const q of backs){const w=1-q.t/.38,P=q.p.map(p=>[p[0]+cam.x,p[1]]);path(P,[[INKC,40*w+4],['#dfab36',36*w],['#ffd24a',24*w],['#fff',12*w]])}
 for(const s of shards){const z=Math.min(1,s.t/.18),lk=s.t>s.d-.2;c.save();c.translate(s.x+cam.x,s.y);c.rotate(s.a);c.scale(z,z);glassArt(lk);c.restore()}
 for(const q of copies){const on=q.t>=MIR.wait||Math.sin(T*40)>0;c.beginPath();q.p.forEach((p,i)=>c[i?'lineTo':'moveTo'](q.x+p[0],q.y+p[1]));strokes([['#3aa0ff60',28],[INKC,18],[on?'#3aa0ff':'#c8f4ff',13],['#7fe3ff',7],['#fff',3]])}
}
const glassArt=lk=>{fl('M-22 0L-4 -10L26 0L-4 10Z',INKC);fl('M-18 0L-4 -7L21 0L-4 7Z',lk?'#ff2a3a':'#ff8a5a');fl('M-12 -1L-3 -5L14 -1Z','#fff')}
// 鏡。中には、裏返しの13が映る
const mirE={},refE={};let refCl
function glassFrame(k,t,o={}){
 c.save();c.scale(k,k);if(!o.small)for(const s of [-1,1])for(let i=0;i<4;i++){c.save();c.scale(s,1);c.rotate(-.75+i*.42+Math.sin(t*3+i)*.05);grp([[D(`M48 -9L${112-i*10} -3L${104-i*10} 6L46 9Z`),i&1?'#c8f4ff':'#7fe3ff','#5fa6dc','#fff']],2.4);c.restore()}
 const h=o.hit;grp([[ell(0,0,55,76),o.rage?'#ff6e55':'#ddd6db',o.rage?'#8e1a22':'#7b84ac','#fff'],[D('M-16 -72L0 -104L16 -72L0 -62Z'),'#ffd24a','#a8681c','#fff2a4'],[D('M-13 72L0 94L13 72L0 64Z'),'#ffd24a','#a8681c','#fff2a4']],3)
 const g=ell(0,0,42,62);fl(ell(0,0,45,65),INKC);fl(g,'#1d5f70');c.save();c.clip(g);{fl('M-60 70L-60 0L60 -70L60 0Z','#2c8c94');fl('M-60 20L-60 0L60 -70L60 -52Z','#5fa6dc');if(o.ref){c.imageSmoothingEnabled=false;const w=96;c.save();c.scale(-1,1);c.drawImage(o.ref,COX-24,COY-46,48,50,-w/2,-50,w,100);c.restore()}fl('M-34 -40L-22 -52L-30 4L-38 14Z','#c8f4ff');if(h){c.globalAlpha=.4;fl(g,'#fff');c.globalAlpha=1}}
 if(o.rage){ln('M-8 -60L2 -30L-14 -8L6 14L-6 60M2 -30L38 -18M6 14L40 34M-14 -8L-42 4',INKC,4);ln('M-8 -60L2 -30L-14 -8L6 14L-6 60M2 -30L38 -18M6 14L40 34M-14 -8L-42 4','#fff',1.8)}c.restore();for(let i=0;i<8;i++){const a=i*TAU/8+.39;fl(ell(Math.cos(a)*50,Math.sin(a)*70,4,4),'#7fe3ff')}c.restore()
}
let refT=0
function mirRef(b){
 const n=Math.floor(T*12);if(refT!==n||!refE.cv){refT=n;const q=DT;DT=.08;doll(refE,-9999,-9999,60,n+'',d=>p13({cloth:refCl??=new Cloth(3,5,4.4),dt:d,wind:[-1500,900],pose:b.mode==='ram'||b.mode==='dash'?runPose(T*14):['laser','shard','copy'].includes(b.mode)?POSE.g1||POSE.stand:runPose(T*8),glow:true}));DT=q
  const e=refE.o??=document.createElement('canvas');e.width=refE.cv.width;e.height=refE.cv.height;const x=e.getContext('2d');x.drawImage(refE.cv,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#7fe3ff66';x.fillRect(0,0,e.width,e.height)}return refE.o
}
const mirBossArt=b=>{const R=mirRef(b);sprite(mirE,b.x,b.y,330,330,165,165,14,(b.hit>0)+b.mode,()=>{c.save();c.translate(0,Math.sin(b.t*2)*4);c.rotate(b.mode==='down'?1.2+Math.sin(T*22)*.03:b.mode==='stun'?Math.sin(T*9)*.14:b.dead?b.t0*.6:b.mode==='ram'?.25*Math.min(1,b.mt*1.6):b.mode==='dash'?-.4:Math.sin(b.t*1.3)*.06);glassFrame(.98,b.t,{hit:b.hit>0,rage:b.hp<b.max*.45||b.dead,ref:R});c.restore()})}
// 磨かれた床に、上の景色が映る
function floorMirror(){
 if(STAGE!==3)return;const y=Math.round((22-cam.y)/PX)+0,top=Math.round(-cam.y/PX),h=Math.min(LH-y,top);if(h<4)return;const e=floorMirror.e??=document.createElement('canvas');if(e.width!==LW||e.height!==h){e.width=LW;e.height=h}const x=e.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(lo,0,top-h,LW,h,0,0,LW,h);x.globalCompositeOperation='source-over'
 c.save();c.setTransform(1,0,0,-1,0,y+h);c.globalAlpha=.42;c.imageSmoothingEnabled=false;c.drawImage(e,0,0);c.restore()
}
