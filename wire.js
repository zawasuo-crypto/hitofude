// ワイヤー：敵から13へ線を引くと、鎖鎌を撃ち込む。引き寄せて空中で激突、回転しながら蹴りを二発、素手でつかんで背負い投げ
const WIRE={ink:448/*使うゲージ。線の長さとは関係なく一定*/,r:46/*13に届いたとみなす距離*/,far:130/*これより近い敵には出ない*/,
 shot:.13,wait:.2/*鎖が張って、ためる*/,pull:.17,kick:[.15,.36]/*蹴りが当たる秒。どちらも一回転してから*/,turn:.13,kend:.47,grab:.17/*懐へもぐる*/,swing:.3/*背負い上げる*/,slam:.11,end:.34,dmg:14,boss:[2,3,5]/*蹴り、回し蹴り、叩きつけ*/,wave:240/*叩きつけの衝撃が届く距離*/}
const WIRE_A=-Math.PI*.9 // つかんだ時の敵の位置：13の背中
const wrHand=()=>({x:A.x+8,y:A.y-62})
// ジャスト反撃：斬り上げて宙に浮かせる。浮いている間はゲージなしでワイヤーが使える。何もしなければ、落ちた時にいつものダメージ
const FLOAT={hang:2.2/*浮いている秒*/,dmg:40/*浮いた敵を投げた時の威力*/},floats=()=>foes.filter(f=>f.lift&&!f.dead&&f.on)
function floatUp(K){
 const f=K.f,n=foes.filter(e=>e.jl&&e.lift).length;f.grab=null;f.rt=0;lift(f,0,1);f.jl=1;f.sp=0;f.su=[.62,.8,.45][n%3];f.sh=Math.min(255,VH*.42)+[0,50,-40][n%3]*Math.min(1,VH/800);if(TUT)f.sh=Math.min(f.sh,tutTop());f.vx=60;f.vy=-1050
 K.fl=1;K.asked=1;K.d=K.t+.3;A.mode='ground';A.y=ytop(A.x)??0;freeze=.12;shake=Math.max(shake,.7);zoom=1.16;zoomTo=1;snd.play('launch');buzz(35);fx.push({k:'ring',x:f.x,y:mid(f),t:0,d:.32,r:190,col:'#ffd24a'},{k:'twist',x:f.x,y:A.y,t:0,d:.5});burst(f.x,mid(f),16,['#ffd24a','#fff'],360,5);if(!TUT)tip('敵から13へ線を引け！',2.2)
}
// ジャストで浮いた敵：絵の形にそって金色の縁を脈打たせる
const RIM=[3,2].map(r=>{const l=[];for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=x*x+y*y;if(d<=r*r+1&&d>(r-1.5)*(r-1.5))l.push([x,y])}return l})
let rimC=null
function floatArt(f){
 const e=f.e,W=e.cv.width,H=e.cv.height;rimC??=document.createElement('canvas');if(rimC.width!==W||rimC.height!==H){rimC.width=W;rimC.height=H}
 const x=rimC.getContext('2d'),on=Math.sin(T*13)>0;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1
 for(const [l,col] of [[RIM[0],on?'#ff9a2e':INKC],[RIM[1],on?'#fff':'#ffd24a']]){x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(e.cv,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,W,H);for(const [a,b] of l)c.drawImage(rimC,e.X+a,e.Y+b)}
 c.drawImage(e.cv,e.X,e.Y);c.restore()
}
function floatEnd(f){f.y=0;f.lift=null;f.jl=0;f.rt=0;f.soft=.6;f.sq=1;fx.push({k:'dust',x:f.x,y:0,t:0,d:.4});burst(f.x,-10,12,['#ff6a57','#fff'],300,5);snd.play('boss',2);shake=Math.max(shake,.35);harm(f,CT.dmg,'scythe')}
// 描き始めに触れた敵。ボスには使えない
function wireFrom(p){if(TUT&&!(TUT.st==='try'&&(TUT.n===3||TUT.n===4&&floats().length)))return null;let t=null,m=1e9;for(const f of [...targets(),...floats()]){if(f.k==='boss')continue;const d=hyp(f.x-p.x,mid(f)-p.y)-(f.big?30:0);if(d<48&&d<m){m=d;t=f}}return t}
// 大技や突進の最中の門番たちには、かからない
const wireBoss=b=>!['dash','ram','big','tri','triw','trid','in','down','end'].includes(b.mode)
// 敵から13まで、ほぼまっすぐ引けているか
function wireOn(t){
 const f=t.wf,p=t.lp;if(!f||f.dead||!p||busy(f)&&!f.lift||t.from&&!f.lift||f.k==='boss'&&((f.of||f).hold||!wireBoss(f.of||f))||A.atk&&A.atk.k!=='slash'||ending)return false
 const D=hyp(f.x-A.x,mid(f)-A.y+58);return D>WIRE.far&&hyp(p.x-A.x-4,p.y-A.y+54)<WIRE.r&&(t.way||0)<D*1.7
}
function wireGo(t){
 const f=t.wf,up=f.lift;ink=Math.min(INK,ink+t.len);if(!up&&ink<WIRE.ink){ink=Math.max(0,ink-t.len);inkNo=.5;buzz(30);return false}
 if(up){f.lift=null;f.sp=0;f.hang=0}else{ink-=WIRE.ink;inkHit=.45}A.line=null;A.leap=false;A.gunT=0;A.n=0;A.spin=0;A.rot=0;A.mode='air';A.vx=A.vy=0
 if(duty===f){duty=null;rest=Math.max(rest,REST*.6)}f.rush=null;f.low=null;f.hop=0;const K=A.atk={k:'wire',t:0,d:9,f,B:f.k==='boss',ph:0,up,dmg:up&&f.jl?FLOAT.dmg:WIRE.dmg,cx:A.x,sm:0,x0:A.x,y0:A.y,s:f.x<A.x?-1:1};if(!K.B)f.grab=K
 snd.play('sweep');zoomTo=1.05;buzz(12);return true
}
// 天の目は重くて動かない。激突だけして戻る
function wireStep(K,g){
 const f=K.f,B=K.B,H=B&&(f.of||f),hv=B&&H.hv;A.safe=Math.max(A.safe,.5);A.mode='air';A.vx=A.vy=0;A.x+=cam.d;K.x0+=cam.d;K.cx+=cam.d
 if(f.dead&&K.ph<5){f.grab=null;wireDrop(K);return}
 if(K.ph<5&&(!B||H.hold)){f.x+=cam.d;f.t+=g;if(f.hit>0)f.hit-=g}
 const off=f.k==='knight'?50:0,R=B?135:92,put=(x,y)=>{f.x=x;f.y=Math.min(off?0:B?-88:-20,y+off)}
 if(K.ph===0){if(K.t<WIRE.shot)return
  K.ph=1;K.t=0;K.fx=f.x-cam.x;K.fy=mid(f);if(B&&!hv)H.hold=1;f.sq=1;f.hit=.1;freeze=.08;shake=Math.max(shake,.5);snd.play('lock',3);snd.play('parry');buzz(25);fx.push({k:'ring',x:f.x,y:mid(f),t:0,d:.25,r:B?150:95,col:'#ff2a3a'});burst(f.x,mid(f),12,['#ff2a3a','#fff'],280,4);zoomTo=1.1}
 else if(K.ph===1){ // 鎖が張って、ためる。敵はじりじり引かれる
  const u=clamp(K.t/WIRE.wait,0,1);A.y=K.y0;if(!hv)put(cam.x+K.fx+Math.sin(T*90)*4*u-K.s*10*u,K.fy);if(Math.random()<g*60)parts.push({x:A.x-K.s*20,y:A.y-4,vx:-K.s*rnd(40,220),vy:-rnd(20,120),r:4,col:'#ff6a57',t:0,life:.3})
  if(u>=1){K.ph=2;K.t=0;snd.play('sweep');snd.play('warp');const mx=hv?f.x-K.s*110:mix(A.x,f.x,.5),my=hv?mid(f)+60:Math.min(-150,mix(A.y-60,mid(f),.55))+58;K.mx=clamp(mx,cam.x+60,cam.x+VW-60)-cam.x;K.my=my;fx.push({k:'dust',x:A.x,y:A.y,t:0,d:.4},{k:'wave',x:A.x,y:A.y,t:0,d:.3})}}
 else if(K.ph===2){ // おたがいに引かれて、真ん中で激突
  const u=clamp(K.t/WIRE.pull,0,1),e=u*u*u;A.x=mix(K.x0,cam.x+K.mx,e);A.y=mix(K.y0,K.my,e);J.lines=Math.max(J.lines||0,.7);clearBalls(90);if(u>.3)ghost(A.x,A.y,'#ff2a3a');if(!hv)put(mix(cam.x+K.fx,cam.x+K.mx+K.s*R*.75,e),mix(K.fy,K.my-58,e))
  if(u>=1){const X=mix(A.x,f.x,.6),Y=mix(A.y-58,mid(f),.6);K.ph=2.5;K.t=0;K.kn=0;K.kx=f.x-cam.x;K.ky=mid(f);K.a0=K.s>0?0:-Math.PI;f.sq=1;f.hit=.12;freeze=.15;shake=1;zoom=1.26;zoomTo=1.08;flash=Math.max(flash,.05);buzz([30,15,50]);snd.play('boss',5);snd.play('heel');fx.push({k:'x',x:X,y:Y,t:0,d:.3,a:.7},{k:'x',x:X,y:Y,t:0,d:.3,a:-.8},{k:'ring',x:X,y:Y,t:0,d:.35,r:260,col:'#fff'},{k:'ring',x:X,y:Y,t:0,d:.45,r:360,col:'#ff2a3a'});burst(X,Y,34,['#ff6a57','#fff','#ffd769'],520,6)}}
 else if(K.ph===2.5)wireKick(K,f,H,hv,R,put)
 else if(K.ph===2.7){ // 敵の下をくぐって背中をつけ、素手でつかむ
  const u=clamp(K.t/WIRE.grab,0,1),e=u*u*(3-2*u);K.a=mix(K.a0,WIRE_A,e);const r=mix(K.gr,K.r,e);put(cam.x+K.px,K.py);A.x=f.x-Math.cos(K.a)*r;A.y=Math.min(-6,mid(f)-Math.sin(K.a)*r+58);clearBalls(120)
  if(u>=1){K.ph=3;K.t=0;K.mx=A.x-cam.x;K.my=A.y;f.sq=1;freeze=.1;shake=Math.max(shake,.5);zoom=1.2;zoomTo=1.12;snd.play('lock',1);snd.play('boss',1);buzz(30);fx.push({k:'ring',x:mix(A.x,f.x,.5),y:mix(A.y-58,mid(f),.5),t:0,d:.22,r:90,col:'#fff'})}}
 else if(K.ph===3){ // 背負い上げる。重く、ゆっくりから
  const u=clamp(K.t/WIRE.swing,0,1),e=u*u*u;K.a=mix(WIRE_A,-Math.PI/2,e);A.x=cam.x+mix(K.mx,K.cx-cam.x,u*u*(3-2*u));A.y=mix(K.my,Math.min(-120,K.my-24),ease(u));put(A.x+Math.cos(K.a)*K.r,A.y-58+Math.sin(K.a)*K.r);if(!B)f.rt=-(1-e)*.9;J.lines=Math.max(J.lines||0,.3+u*.5);clearBalls(150)
  if(u>=1){K.ph=4;K.t=0;K.y1=A.y;snd.play('sweep');K.gy=ytop(A.x+70)??ytop(A.x)??0}}
 else if(K.ph===4){ // 叩きつけ
  const u=clamp(K.t/WIRE.slam,0,1),e=u*u;K.a=-Math.PI/2+e*Math.PI*.5;if(!B)f.rt=e*1.6;if(Math.random()<g*140)parts.push({x:f.x+rnd(-20,20),y:mid(f)+rnd(-20,20),vx:-120,vy:-rnd(200,420),r:6,col:Math.random()<.5?'#ffd24a':'#fff',t:0,life:.3});A.y=mix(K.y1,K.gy,e);put(A.x+Math.cos(K.a)*(B?120:85),mix(K.y1-58-K.r,K.gy-(B?70:18),e));if(u>=1)wireSlam(K,H)}
 else if(K.ph===5){A.y=K.gy;if(K.t>=WIRE.end){A.atk=null;A.auto=.1;zoomTo=1;if(ytop(A.x)==null){A.vy=-360;A.vx=RUN}else{A.mode='ground';A.y=ytop(A.x)}}}
}
// 蹴り、一回転して回し蹴り
function wireKick(K,f,H,hv,R,put){
 A.x=cam.x+K.mx;const [a,b]=WIRE.kick,n=K.kn,push=n?(n===1?26*Math.exp(-(K.t-a)*9):R*.25*ease(clamp((K.t-b)/.08,0,1))+6):0;A.y=K.my-(n===2?8:0);clearBalls(90)
 if(!hv)put(cam.x+K.kx+K.s*push,mix(K.ky,K.my-58,.5)-(n===1?10*Math.exp(-(K.t-a)*9):0));if(n&&!K.B)f.rt=K.s*(n===1?.35:.8)
 if(n<2&&K.t>=WIRE.kick[n]){K.kn++;const big=n===1,X=mix(A.x,f.x,.72),Y=mid(f)+(big?-6:8);f.sq=1;f.hit=.1;freeze=big?.15:.09;shake=Math.max(shake,big?1.1:.65);zoom=big?1.28:1.17;J.lines=big?.8:.5;buzz(big?[20,15,50]:25);snd.play('boss',big?4:2);snd.play('cut',big?9:4);if(big)snd.play('heel')
  fx.push({k:'x',x:X,y:Y,t:0,d:.24,a:big?.2:-.7},{k:'ring',x:X,y:Y,t:0,d:big?.34:.24,r:big?230:130,col:big?'#ffd24a':'#fff'});if(big)fx.push({k:'ring',x:X,y:Y,t:0,d:.26,r:140,col:'#fff'});burst(X,Y,big?26:14,['#ff6a57','#fff','#ffd24a'],big?480:320,5);if(K.B)harm(f,WIRE.boss[n],'scythe');if(f.dead){H&&(H.hold=0);return}}
 if(K.t>=WIRE.kend){if(hv){wireDrop(K);return}K.ph=2.7;K.t=0;K.px=f.x-cam.x;K.py=mid(f);K.r=K.B?105:58;K.gr=hyp(f.x-A.x,mid(f)-A.y+58);K.a0=Math.atan2(mid(f)-A.y+58,f.x-A.x);if(K.a0>.5)K.a0-=TAU;snd.play('warp')}
}
// 途中で放す時は、そのまま下へ落ちて走り出す
function wireDrop(K){A.atk=null;A.mode='air';A.vx=RUN+clamp((K.cx-A.x)*1.6,-500,120);A.vy=-240;A.spin=.55;A.leap=false;A.safe=Math.max(A.safe,.9);zoomTo=1}
function wireSlam(K,H){
 const f=K.f,X=f.x,Y=K.gy;K.ph=5;K.t=0;A.y=Y;A.safe=Math.max(A.safe,.9);clearBalls(1e4);freeze=.17;shake=1.5;zoom=1.3;zoomTo=1;J.cool=0;jImpact(X,Y-30,.42,'#8e1a22');buzz([50,20,90]);snd.play('slam');snd.play('boss',6);snd.play('heel')
 fx.push({k:'wave',x:X,y:Y,t:0,d:.5},{k:'dust',x:X-50,y:Y,t:0,d:.5},{k:'dust',x:X+50,y:Y,t:0,d:.5},{k:'ring',x:X,y:Y-10,t:0,d:.5,r:430,col:'#ffd24a'},{k:'ring',x:X,y:Y-10,t:0,d:.38,r:270,col:'#fff'});burst(X,Y-10,44,['#ff6a57','#fff','#ffd769'],620,7)
 for(let i=0;i<14;i++)parts.push({x:X+rnd(-60,60),y:Y-4,vx:rnd(-260,260),vy:-rnd(220,640),r:rnd(5,10),col:LOOK[STAGE].g[i%3],t:0,life:.7})
 for(const e of targets())if(e!==f&&e.k!=='boss'&&Math.abs(e.x-X)<WIRE.wave&&mid(e)>Y-WIRE.wave)blow(e,DIVE.dmg,1)
 if(K.B){H.hold=0;H.mode='move';H.mt=0;f.sq=1;harm(f,WIRE.boss[2],'scythe')}else{f.grab=null;f.jl=0;fling(f,K.dmg,true)}
}
function wirePose(K,use,o,x,cy){
 const f=K.f;if(K.ph<3&&K.s<0)o.turn=-1
 if(K.ph===0){const C=clip('s1',K.t);use(C);o.swing=C.r;o.wind=[-900,-300]}
 else if(K.ph===1){const u=ease(clamp(K.t/WIRE.wait,0,1));use({h:mix(66,44,u),lean:mix(.1,-.3,u),head:.1,lf:[1.1*u,.1],lb:[-.5*u,-1.3*u]});o.swing=-2.2;o.wind=[-700,-200]}
 else if(K.ph===2){const u=clamp(K.t/WIRE.pull,0,1);use({h:60,lean:.4,head:-.1,lf:[-.35,-.9],lb:[-.8,-1.2]});o.swing=-2.5;o.rot=-K.s*clamp(Math.atan2(A.y-54-mid(f),Math.abs(f.x-A.x)+1),-.3,1)*.4;o.wind=[-5200*K.s,2600]}
 else if(K.ph===2.5){const n=K.t<WIRE.kick[0]+.07?0:1,h=WIRE.kick[n],t=K.t,u=clamp((t-h+WIRE.turn)/WIRE.turn,0,1),w=ease(clamp((u-.6)/.4,0,1)),k=Math.cos(u*TAU),b=clamp((t-h-.06)/.06,0,1)*(n?0:1);o.wind=[Math.sin(u*TAU)*5200-900*K.s,-700]
  o.turn=(Math.abs(k)<.34?.34*Math.sign(k||1):k)*(K.s<0?-1:1);o.hug=[mix(5,-6,w),mix(3,2,w),mix(-5,-8,w),mix(2,-3,w)]
  use({h:mix(54,66,w),lean:mix(.12,n?-.62:-.4,w),head:mix(-.1,.28,w),lf:[mix(.9,mix(n?1.9:1.55,.9,b),w),mix(-.9,mix(n?1.9:1.6,-.6,b),w)],lb:[-.3,-.7]});o.heel=w>.3&&b<.5
  if(w>.4){const col=n?['#ff9a2e','#ffe672','#fff']:['#ff2a3a','#ffb09a','#fff'];c.save();c.translate(x,cy+(n?8:18));c.scale(K.s,n?1:.62);crescent(0,0,n?104:92,n?-.9:-.2,n?1.7:2.1,clamp(1-(t-h)/.13,0,1),col);c.restore()}}
 else if(K.ph<5){const a=K.a??K.a0,hx=Math.cos(a),hy=Math.sin(a),v=K.ph===4?clamp(K.t/WIRE.slam,0,1):0,l=K.ph===3?clamp(K.t/WIRE.swing,0,1):0;o.turn=1;o.wind=K.ph===4?[-900,-5200]:[-1500,500]
  use(K.ph===2.7?{h:46,lean:.3,head:-.1,lf:[1.1,-.3],lb:[-.7,-1.3]}:{h:mix(mix(48,64,l),50,v),lean:mix(mix(.55,.2,l),1.05,v),head:mix(-.2,-.3,v),lf:[mix(.9,1.2,v),mix(-.4,-.1,v)],lb:[mix(-.5,-.9,v),mix(-1,-1.5,v)]})
  o.hug=[hx*9+1,hy*9,hx*8-1,hy*8+1];if(K.ph===4)crescent(x+8,cy,K.B?150:112,-1.5,a+Math.PI/2,1,['#ff9a2e','#ffe672','#fff'])}
 else{const u=clamp((K.t-.16)/.16,0,1);use({h:mix(46,62,u),lean:mix(1.05,.15,u),head:-.25*(1-u),lf:[mix(1.25,.4,u),-.1],lb:[mix(-.9,-.4,u),mix(-1.5,-.5,u)]});o.hug=[mix(8,5,u),mix(6,3,u),mix(6,-3,u),mix(7,5,u)];o.wind=[-600,-2600*(1-u)]}
}
// 鎖。先に小さな鎌の刃
function wireChain(x0,y0,x1,y1,al=1){
 const D=hyp(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0),n=Math.max(1,Math.floor(D/15));c.save();c.globalAlpha=al;c.translate(x0,y0);c.rotate(a)
 for(const [e,col] of [[2.6,INKC],[0,'#cbbccc']])for(let i=0;i<n;i++){const X=(i+.5)*D/n,fl2=i&1;c.beginPath();c.ellipse(X,0,9,fl2?1.6:4.6,0,0,TAU);c.lineWidth=2.8+e*2;c.strokeStyle=col;c.stroke()}
 c.translate(D,0);for(const [z,col] of [[1.28,INKC],[1,'#ff2a3a'],[.55,'#ffb09a']]){c.fillStyle=col;c.beginPath();c.moveTo(-10*z,-20*z);c.quadraticCurveTo(26*z,-16*z,20*z,20*z);c.quadraticCurveTo(10*z,-2*z,-10*z,-6*z);c.closePath();c.fill()}c.restore()
}
function wireArt(){
 const K=A.atk;if(K&&K.k==='wire'){if(K.ph<2.5){const h=wrHand(),u=K.ph?1:clamp(K.t/WIRE.shot,0,1);wireChain(h.x,h.y,mix(h.x,K.f.x,u),mix(h.y,mid(K.f),u))}return}
 // 敵から13へつながった時だけ、鎖に変わって見える
 if(trace&&trace.move&&trace.wf&&wireOn(trace)){const f=trace.wf,h=wrHand(),r=f.k==='boss'?84:f.big?62:40,no=!f.lift&&ink+trace.len<WIRE.ink;wireChain(h.x,h.y,f.x,mid(f),no?.3:.9);if(no)return;if(!trace.wk){trace.wk=1;snd.play('lock',2);buzz(10)}c.save();c.translate(f.x,mid(f));for(let k=0;k<4;k++){c.rotate(TAU/4);c.beginPath();c.moveTo(r,r*.45);c.lineTo(r,r);c.lineTo(r*.45,r);strokes([[INKC,9],['#ff2a3a',4.5]])}c.restore()}
}
