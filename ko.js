// 3面から：必殺技だけでは倒しきれない。耐えた敵は地面にダウンし、急降下斬りを当てると浮いて、追撃へつながる
const KO={keep:.25/*必ず残る体力の割合*/,lie:3.2/*倒れている秒*/,g:2600,run:.3/*その間の走り*/}
// 小さい魂と鋸は今まで通り倒せる。奥義（堕天変貌）と、ダウンからの追撃には、この加減をかけない
const spCap=f=>STAGE>1&&!TUT&&(f.k==='eye'||f.k==='knight')&&!f.ko&&!f.oi&&!(A.dark>0)&&!(A.atk&&(A.atk.k==='dark'||A.atk.rend))
const spLow=f=>spCap(f)?Math.max(.5,Math.min(f.hp,(f.big?HP.big:HP[f.k])*KO.keep)):.5
const koLive=()=>foes.some(f=>f.ko&&!f.dead)
function koOn(f){
 if(f.dead||f.ko)return;f.lift=f.vac=f.rush=f.low=f.grab=f.down=f.gm=null;f.hop=f.kb=f.hang=0;if(duty===f)duty=null;f.sp=1;f.sq=1;f.rt??=0
 const i=foes.filter(e=>e.ko&&!e.dead).length;f.ko={t:0,on:0,n:0,vy:Math.max(-200,Math.min(f.vy||0,0)),u:.56+[0,.2,.1,.3,.05,.25][i%6]}
}
function koStep(f,g){
 const K=f.ko,k=f.k==='knight',y0=k?0:f.big?-66:-36;f.t+=g;if(f.hit>0)f.hit-=g
 const B=A.atk,busyNow=B&&(B.gun&&!B.gun.fin||B.k==='spin'||B.k==='can'||B.k==='counter')
 if(busyNow){f.x+=cam.d;return}
 if(!K.on){
  f.x+=cam.d+(cam.x+K.u*VW-f.x)*Math.min(1,g*5);K.vy+=KO.g*g;f.y+=K.vy*g;f.rt+=g*13
  if(f.y>=y0&&K.vy>0){f.y=y0;f.sq=1;fx.push({k:'dust',x:f.x,y:0,t:0,d:.35});if(!K.n++){K.vy=-330;shake=Math.max(shake,.4);snd.play('cut',1)}else{K.on=1;f.rt=k?1.45:.5;if(koTold<3&&!foes.some(e=>e!==f&&e.ko&&e.ko.on))tip('上へ引いて急降下！',2),koTold++}}
  return}
 const up=A.mode==='line'||A.leap||B&&B.k==='dive'||trace&&trace.from
 if(up){f.x+=cam.d*.7;return}
 K.t+=g;if(K.t>KO.lie-.5)f.sq=Math.max(f.sq||0,.25*Math.abs(Math.sin(K.t*22)))
 if(K.t>=KO.lie){f.ko=null;f.sp=0;f.rt=0;f.soft=.8;f.cd=.7;f.hop=.45;f.sq=1}
}
// 急降下斬りが届いたら、倒れている敵がまとめて浮き上がる
function koFloat(){
 const l=foes.filter(f=>f.ko&&!f.dead&&f.x>cam.x-10&&f.x<cam.x+VW+20);if(!l.some(f=>Math.abs(f.x-A.x-22)<DIVE.wave+(f.big?30:0)))return
 l.sort((a,b)=>a.x-b.x).forEach((f,i)=>{f.ko=null;f.oi=1;lift(f,i,l.length);fx.push({k:'x',x:f.x,y:mid(f),t:0,d:.24,a:1.4})})
 zoom=1.2;freeze=.13;shake=1;snd.play('launch');buzz(50);fx.push({k:'ring',x:A.x+22,y:0,t:0,d:.45,r:330,col:'#ff4a4a'});oiGo(l)
}
// 追撃：ファーストが光の鎖で縛り、13が巨大化した鎌で、居合のように一閃して切り抜ける。背を向けたまま一拍おいて、鎖ごと砕け散る
const OI={bind:.34,lash:.16,go:.66,pre:.2/*いつもの鎌が震えて光る秒*/,grow:.66/*変形しきるまで*/,auto:1.3/*タップがなくても抜く*/,run:.12,rest:.66/*斬った後の静けさ*/,end:.42,z:4.5/*鎌の倍率*/,h:122}
let koTold=0,oiTold=0,oiC=[],oiP=[],oiB=-9
function oiGo(q){
 const n=q.length,cx=A.x+VW*.31,w=Math.min(VW*.42,(n-1)*82);A.leap=false;A.gunT=0;A.n=0;A.spin=0;A.rot=0;A.mode='ground';A.y=0;A.line=null;A.vx=A.vy=0;lines=[];clearBalls(1e4);lows=[];cancelTrace();oiC=[];oiP=[];fx=fx.filter(f=>f.k!=='dust'&&f.k!=='wave')
 q.forEach((f,i)=>{f.x0=f.x;f.y0=f.y;f.X=cx+(n>1?(i/(n-1)-.5)*w:0);f.Y=-OI.h+(n>1?(i&1?40:-44):0)+(f.k==='knight'?50:0)})
 A.atk={k:'counter',sky:1,t:9,d:99,n:9,asked:1,bx:A.x,f:{k:'pack',q},oi:{ph:0,t:0,q,cx,x0:A.x,L:A.x-14,R:Math.min(cx+w/2+70,A.x+VW*.5),r:-1.2,z:1,run:0,tap:0}};zoomTo=1.04
}
const oiTap=K=>{const S=K.oi;if(S.ph<2&&!S.run)S.tap=1}
function oiStep(K,g){
 const S=K.oi,q=S.q.filter(f=>!f.dead);S.t+=g;A.safe=Math.max(A.safe,.6);A.mode='ground';A.y=0;A.vx=A.vy=0
 if(S.ph<3&&!q.length){A.atk=null;A.mode='ground';zoomTo=1;return}
 q.forEach((f,i)=>{f.t+=g;if(f.hit>0)f.hit-=g;const u=S.ph?1:clamp(S.t/OI.bind,0,1),v=1-Math.pow(1-u,3),k=S.sh>0?S.sh*60:S.ph===2?1.2:0;f.x=mix(f.x0,f.X,v)+rnd(-k,k);f.y=mix(f.y0,f.Y,v)+(S.ph===1&&!S.run?Math.sin(T*3+i)*3:0)+rnd(-k,k);f.rt=u>=1?Math.sin(i*2.4)*.35:(1-v)*7})
 if(S.sh>0)S.sh-=g
 if(S.ph===0){A.x=S.x0;if(!S.l&&S.t>=OI.bind){S.l=1;S.lt=T;if(oiTold++<3)tip('タップ！',1.6);F.sw=.36;snd.play('lock',4);snd.play('aim')}
  if(S.l&&!S.b&&S.t>=OI.bind+OI.lash){S.b=1;S.sh=.12;freeze=.07;shake=.6;zoom=1.1;snd.play('parry');snd.play('lock',5);buzz(30);for(const f of q){f.sq=1;fx.push({k:'ring',x:f.x,y:mid(f),t:0,d:.26,r:95,col:'#ffd24a'});burst(f.x,mid(f),10,['#ffd24a','#fff6c8'],240,4)}}
  if(S.t>=OI.go){S.ph=1;S.t=0;zoomTo=1.14;snd.play('aim')}return}
 // 腰を落とし、うしろに引いた鎌がみるみる大きくなる。抜けば、一瞬で向こう側
 if(S.ph===1){
  if(!S.run){const u=clamp((S.t-OI.pre)/(OI.grow-OI.pre),0,1);S.m=u;S.z=mix(1,OI.z,1-Math.pow(1-u,3)*(1-.35*Math.sin(u*9)));S.r=mix(-1.2,-.62,ease(u))+(u?0:Math.sin(T*75)*.05);if(!S.f0&&S.t>=OI.pre){S.f0=1;freeze=.06;shake=Math.max(shake,.5);zoom=1.2;snd.play('change');buzz(25);const X=A.x+Math.sin(S.r)*52,Y=-54-Math.cos(S.r)*52;fx.push({k:'ring',x:X,y:Y,t:0,d:.3,r:130,col:'#ff2a3a'},{k:'x',x:X,y:Y,t:0,d:.22,a:.7});burst(X,Y,22,['#e3122c','#12060c','#fff'],420,6)}A.x=S.L-6*u;if(u<1&&Math.random()<g*80){const a=rnd(0,TAU),d=rnd(120,220);parts.push({x:A.x-60+Math.cos(a)*d,y:-70+Math.sin(a)*d*.6,vx:-Math.cos(a)*d*3,vy:-Math.sin(a)*d*1.8,r:5,col:Math.random()<.5?'#ff2a3a':'#ffb09a',t:0,life:.3})}
   if(u>.4&&Math.random()<g*90){const a=S.r-Math.PI/2,d=S.z*rnd(40,62),o=rnd(.05,.75);parts.push({x:A.x+Math.cos(a+o)*d,y:-54+Math.sin(a+o)*d,vx:rnd(-200,-60),vy:rnd(-150,-20),r:rnd(5,9),col:Math.random()<.5?'#e3122c':'#12060c',t:0,life:rnd(.25,.5)})}
   if(u>=1&&!S.gl){S.gl=1;shake=Math.max(shake,.35);snd.play('mark',7);fx.push({k:'ring',x:A.x,y:-58,t:0,d:.25,r:150,col:'#ff4a4a'})}
   if(S.tap&&u>=.7||S.t>=OI.auto){S.run=1;S.t=0;S.x1=A.x;zoomTo=1;snd.play('scythe',0);snd.play('sweep');J.lines=.4;oiC=[{t:T}]}return}
  const u=clamp(S.t/OI.run,0,1);A.x=mix(S.x1,S.R,ease(u));S.r=mix(-.62,1.6,ease(u));ghost(A.x,0,u<.5?'#ff2a3a':'#ff6e55')
  if(!S.hit&&u>=.5){S.hit=1;S.sh=.16;for(const f of q){f.hit=.12;f.sq=1;fx.push({k:'x',x:f.x,y:mid(f),t:0,d:.2,a:0});burst(f.x,mid(f),12,['#ff2a3a','#fff','#ffd24a'],420,5)}freeze=.1;shake=1;zoom=1.12;snd.play('slash',3);snd.play('cut',10);buzz(40)}
  if(u>=1){S.ph=2;S.t=0;A.sv=-3;fx.push({k:'dust',x:A.x+18,y:0,t:0,d:.28});snd.play('boss',1)}return}
 A.x=S.R
 if(S.ph===2){if(!S.f1&&S.t>.32){S.f1=1;const X=A.x+45,Y=-60;fx.push({k:'ring',x:X,y:Y,t:0,d:.2,r:80,col:'#ff4a4a'});burst(X,Y,10,['#e3122c','#12060c'],260,5);snd.play('aim')}S.z=mix(OI.z,1,ease(clamp((S.t-.14)/.2,0,1)));S.r=mix(1.6,-2.6,ease(clamp((S.t-.34)/.2,0,1)))
  if(S.t>=OI.rest){S.ph=3;S.t=0;oiB=T;J.cool=0;jImpact(S.cx,-OI.h,.4,'#8e1a22');for(const f of q){const y=mid(f),r=f.big?66:40;burst(f.x,y,16,['#ffd24a','#fff6c8','#ff2a3a'],480,6);fx.push({k:'ring',x:f.x,y,t:0,d:.4,r:180,col:'#ffd24a'});for(let i=0;i<14;i++)oiP.push({x:f.x+rnd(-r,r),y:y+rnd(-r,r)*.6,vx:rnd(-420,420),vy:rnd(-620,-60),a:rnd(0,TAU),w:rnd(-16,16),t:0});for(let i=1;i<6;i++)oiP.push({x:mix(F.x,f.x,i/6),y:mix(F.y,y,i/6),vx:rnd(-160,160),vy:rnd(-260,40),a:rnd(0,TAU),w:rnd(-12,12),t:0});f.lift=null;harm(f,999,'scythe')}freeze=.17;zoom=1.22;shake=1.4;snd.play('slam');snd.play('parry');snd.play('back');buzz([50,20,110])}return}
 K.bx=mix(S.x0,A.x,ease(clamp(S.t/OI.end,0,1)));if(S.t>=OI.end){A.atk=null;A.mode='ground';A.vx=RUN;A.auto=.2}
}
function oiGlow(d){for(const [w,col,a] of [[20,'#ffc53a',.35],[11,'#fff6c8',.75]]){c.save();c.globalAlpha=a*(.8+.2*Math.sin(T*30));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();d();c.stroke();c.restore()}}
// 大鎌の刃。柄はいつもの13の鎌のままで、刃だけが黒と赤の大きな刃に変わる。x,y は柄の先、k は変形の進み（0 で、いつもの赤い鎌の姿）
let oiTip=[0,0,0] // 描いた鎌の柄の先（人形の座標）と角度
function oiBlade(x,y,r,z,k=1){
 const n=Math.floor(T*15),J1=i=>{const v=Math.sin(i*127.1+n*311.7)*43758.5;return v-Math.floor(v)},P=(u,w)=>{ // 刃の中心線（u:0 根元→1 先端）と、そこからのふくらみ
  const q=1-u,X=q*q*2+2*q*u*42+u*u*66,Y=q*q*-49+2*q*u*-74+u*u*-14,dx=2*q*40+2*u*24,dy=2*q*-25+2*u*60,l=Math.hypot(dx,dy);return [2+(X-2)*k-dy/l*w,-49+(Y+49)*k+dx/l*w]}
 const body=(o,i,j)=>{c.beginPath();const N=13;for(let m=0;m<=N;m++){const u=m/N,f=Math.pow(1-u,.62)*Math.min(1,.55+u*3),t=m&1?j*(.35+J1(m)*.65)*(1-u*.55):0,p=P(Math.max(0,u-(t?.045:0)),-(o*f+t)*k-.01);c[m?'lineTo':'moveTo'](p[0],p[1])}for(let m=N;m>=0;m--){const u=m/N,p=P(u,i*Math.pow(1-u,.7)*k);c.lineTo(p[0],p[1])}c.closePath()}
 c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);c.translate(-2*k,47+4*k);c.lineJoin='miter';c.lineCap='butt';const e=1/z
 const fill=(col)=>{c.fillStyle=col;c.fill()}
 // 噴き出す力：外から 赤い炎 → 黒い刃 → 赤い芯 → 白熱した切っ先
 if(k>.03){body(11.5,7.5,13);fill('#7c0818');body(10.4,7,9.5);fill('#e3122c');body(9.6,5.6,4);fill('#12060c')
  for(let i=0;i<5;i++){const u=.1+i*.16,p=P(u,-7.4*(1-u)),q=P(u+.11,1.5),m=P(u+.03,-.6);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(m[0]+J1(i+40)*1.6,m[1]);c.lineTo(q[0],q[1]);c.strokeStyle='#e3122c';c.lineWidth=1.1*(1-u*.5);c.stroke()}
  body(-2.6,6.6,0);fill('#ff3040');body(-4.7,6.9,0);fill('#ffe9e4')}
 // いつもの赤い刃。根元へ畳まれながら、黒い刃と入れ替わる
 if(k<.6){const h=1-k/.6;c.save();c.translate(-4,-44);c.rotate(-k*1.5);c.scale(.35+.65*h,.35+.65*h);c.translate(4,44);const bl=(g,col)=>{c.beginPath();c.moveTo(-5-g,-48-g);c.quadraticCurveTo(26,-64-g*1.4,47+g*1.6,-30+g*1.4);c.quadraticCurveTo(24,-45+g*1.3,-4-g,-37+g);c.closePath();fill(col)};bl(4.4*e,'#0c0508');bl(0,k>0?'#ff3040':'#d8262f');c.beginPath();c.moveTo(-3,-47);c.quadraticCurveTo(24,-60,45,-31);c.quadraticCurveTo(24,-53,-3,-43);fill('#ff6a57');c.restore()}
 c.restore()
}
// 鎖の輪。縦向きと横向きを交互に並べる
function oiLink(x0,y0,x1,y1,z=1){const n=Math.max(1,Math.round(hyp(x1-x0,y1-y0)/(14*z))),a=Math.atan2(y1-y0,x1-x0);for(let i=0;i<=n;i++){c.save();c.translate(mix(x0,x1,i/n),mix(y0,y1,i/n));c.rotate(a);c.scale(z,z);c.beginPath();if(i&1){c.moveTo(-7,0);c.lineTo(7,0);strokes([['#8a4a1c',7.5],['#fff',4]])}else{c.ellipse(0,0,8,5.5,0,0,TAU);strokes([['#8a4a1c',7],['#ffd24a',4]])}c.restore()}}
// 光の鎖：ファーストの手元から一体ずつへ伸び、体に二重に巻きつく
function oiArt(){
 for(const p of oiP){p.t+=DT;p.x+=p.vx*DT;p.y+=p.vy*DT;p.vy+=1500*DT;p.a+=p.w*DT;if(p.y>-5&&p.vy>0){p.y=-5;p.vy*=-.45;p.vx*=.6}}oiP=oiP.filter(p=>p.t<.95)
 for(const p of oiP){if(p.t>.65&&Math.floor(p.t*24)&1)continue;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.beginPath();c.ellipse(0,0,8,5,0,0,TAU*.78);strokes([[INKC,8],['#ffd24a',4.5],['#fff6c8',2]]);c.restore()}
 const K=A.atk,S=K&&K.oi;if(!S)return
 if(S.ph<3&&S.l){const u=clamp((T-S.lt)/OI.lash,0,1),X0=F.x+10,Y0=F.y+18
  for(const f of S.q){if(f.dead)continue;const y=mid(f),x1=mix(X0,f.x,u),y1=mix(Y0,y,u);oiGlow(()=>{c.moveTo(X0,Y0);c.lineTo(x1,y1)});oiLink(X0,Y0,x1,y1)
   if(u>=1){const r=f.big?66:40;for(const [a,o] of [[-.22,r*.42],[.2,-r*.3]]){const X=Math.cos(a)*r,Y=Math.sin(a)*r,m=y+o;oiLink(f.x-X,m-Y,f.x+X,m+Y,.72)}}}}
 if(S.run&&S.ph===1)crescent(A.x-10,-62,255,-.75,S.r+.25,1,['#12060c','#e3122c','#fff'])
}
function oiBack(){const K=A.atk,S=K&&K.oi;if(!S||S.ph>2||J.imp>0)return;c.fillStyle='rgba(20,6,26,'+(S.ph?mix(.42,.72,S.ph>1?1:clamp(S.t*2.5,0,1)):.42*Math.min(1,S.t*4))+')';c.fillRect(cam.x-60,cam.y-60,VW+120,VH+120)}
// 刃は、いま描いた13の柄の先に付ける
function oiEdge(){const K=A.atk,S=K&&K.oi;if(!S||!oiBig(S))return;oiBlade(A.x+oiTip[0]*PX,A.y+(A.dy||0)+oiTip[1]*PX,oiTip[2],S.z,S.ph===1&&!S.run?ease(S.m):S.ph===2?clamp((S.z-1)/(OI.z-1),0,1):1)}
const oiBig=S=>S.ph===1&&S.f0||S.ph===2&&S.z>1.12
// 一閃の跡。静けさの間は細く残り、砕ける瞬間にはじける
function oiCuts(){
 const q=T-oiB,boom=q>=0&&q<.28,S=A.atk&&A.atk.oi;if(S&&S.ph>2&&!boom||!S&&!boom)oiC=[]
 for(const s of oiC){const u=T-s.t,w=boom?64*(1-q/.28):u<.22?mix(46,6,u/.22):6,L=VW*1.3*clamp(u/OI.run+.1,0,1);c.save();c.translate(cam.x-30,-OI.h+16);c.rotate(-.045);for(const [e,col] of [[1.6,'#170b1c'],[1,'#ff2a3a'],[.55,'#ff8a6a'],[.3,'#fff']]){const h=Math.max(col==='#fff'?PX*.6:0,w*e*.5);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-h*2,L,0);c.quadraticCurveTo(L*.5,h*2,0,0);c.fill()}c.restore()}
}
function oiPose(S,o){
 if(oiBig(S))o.big=true
 const low={h:58,lean:.4,head:-.28,lf:[1.4,-.1],lb:[-.8,-1.35]}
 if(S.ph===0){o.wind=[-900,-500];o.swing=-1.2;return{...low,h:58}}
 if(S.ph===1){o.swing=S.r;o.wind=S.run?[-5200,-200]:[-1500,-1900];if(!S.run){o.evil=S.gl?.01:null;return low}return{h:58,lean:.66,head:-.35,lf:[1.3,.2],lb:[-1.1,-1.5]}}
 if(S.ph===2){const u=ease(clamp((S.t-.34)/.2,0,1));if(u<.95)o.swing=S.r;o.wind=[-700,-300];return{h:mix(50,74,u),lean:mix(.45,.03,u),head:mix(.2,.12,u),lf:[mix(1.3,.3,u),mix(-.1,.1,u)],lb:[mix(-1,-.3,u),mix(-1.4,-.2,u)]}}
 o.wind=[-3200,-1200];return{h:74,lean:.03,head:.12,lf:[.35,.1],lb:[-.3,-.2]}
}
