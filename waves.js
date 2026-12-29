// 敵の並びと弾幕。位置は画面の割合(横)と地面からの高さ。弾と盾は画面といっしょに進む
const W1=(k,u,h,p,o={})=>({k,u,h,p,...o}),swarm=(n,h=60,gap=52)=>Array.from({length:n},(_,i)=>W1('soul',1.06+i*gap/500,h+(i%3)*62))
// 三体続けて突っ込んでくる剣士（三連突進）
const swords=()=>[165,255,340].map((h,i)=>W1('eye',.84-i*.04,h,'sword'))
const WAVE1=[
 {tip:'弾が来たら、線を引け。引いた直後は跳ね返す',f:[W1('eye',.84,150,'aim')]},
 {tip:'赤い輪の突進は、寸前に短い線を引いて反撃',f:[W1('eye',.84,150,'aim'),W1('eye',.7,330,'fan'),...swarm(3)]},
 {tip:'地を走る赤い刃は盾を貫く。13から上へなぞってかわせ',low:1,f:[W1('eye',.6,290,'fan'),W1('eye',.86,200,'aim'),W1('knight',1.1,0),W1('knight',1.5,0)]},
 {tip:'○を描け！ 必殺「冥府円舞」',pow:1,f:[...swarm(9,50),W1('eye',.82,280,'ring'),W1('eye',.5,420,'rain')]},
 {tip:'地を走る刃は、寸前の短い線で打ち返せる',low:1,f:[W1('eye',.86,170,'spiral'),W1('eye',.3,430,'rain'),W1('eye',.7,360,'fan')]},
 {tip:'∨を描け！ 必殺「魂葬連弾」',pow:1,f:[W1('eye',.86,130,'aim'),W1('eye',.8,290,'ring'),W1('eye',.5,420,'rain'),W1('eye',.12,380,'aim'),W1('knight',1.3,0)]},
 {tip:'敵から13へ線を引くと、鎖で飛びついて投げる',f:[W1('eye',.76,260,'big',{big:1}),W1('eye',.14,400,'rain'),...swarm(4,60,170)]},
 {tip:'Zを描け！ 奥義「堕天変貌」',pow:3,f:[W1('eye',.86,150,'spiral'),W1('eye',.72,350,'ring'),W1('eye',.4,430,'rain'),W1('eye',.12,360,'fan'),W1('knight',1.1,0),W1('knight',1.4,0),...swarm(6,60,80)]}
]
let WAVES=WAVE1,STAGE=0
const WAVE_MAX=16/*倒しきれなくても次が来る秒*/,BALLS=150
const HUE=['#ff2a3a','#a678b8','#7fe3ff'],HUE2=['#8e1a22','#5a2266','#1d5f70'],ballE=[{},{},{}]
function sendWave(){
 const w=WAVES[wi];wt=0;duty=null;rest=.5;lowNext=!!w.low;if(w.tip)tip(w.tip,5);if(w.pow){if(justUsed())A.gift=w.pow;else pow=Math.max(pow,w.pow)}
 for(const q of w.f){const eye=q.k==='eye',h=q.h*Math.min(1,VH/800);foes.push({k:q.k,x:cam.x+(eye?(q.u<.6?q.u*VW:VW+60):q.u*VW),y:eye?(q.u<.6?cam.y-60:-h):-h,hp:q.big?HP.big:HP[q.k],big:q.big,p:q.p,u:q.u,h,t:rnd(0,5),a:0,n:0,cd:q.k==='eye'?1.1:.7,on:!0&&q.u<1.1})}
}
function ball(x,y,a,v,c=0){if(balls.length>=BALLS)return;v*=LEVEL[STAGE].v;balls.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,c});if(!(T-ball.s<.05)){ball.s=T;snd.play('shot')}}
const fan=(x,y,a,n,w,v,c)=>{for(let i=0;i<n;i++)ball(x,y,a+(n>1?(i/(n-1)-.5)*w:0),v,c)}
// 目玉は一体ずつ順番に撃つ。撃ち終わると、攻めるための間ができる
// 面ごとの手強さ。rest:道中の攻撃と攻撃の間(秒) gap:ボスの技と技の間(普段・怒り) rage:怒り始める体力の割合 v:弾の速さ
const LEVEL=[{rest:1.25,gap:[2.1,1.7],rage:0.35,v:1},{rest:1.1,gap:[1.9,1.4],rage:0.45,v:1},{rest:0.85,gap:[1.35,0.9],rage:0.55,v:1.06},{rest:0.7,gap:[1.3,0.85],rage:0.6,v:1.1},{rest:0.55,gap:[1.15,0.75],rage:0.65,v:1.14},{rest:0.45,gap:[1.8,1.3],rage:0.45,v:1}]
let REST=.95
let duty=null,rest=0,turn=0
// 地走り：地面を走る刃。盾は貫く。駆け上がって上へ逃げるか、短い線のジャストで撃った相手へ打ち返す
const JLEN=100/*ジャストになる線の長さ*/,isJust=l=>l.len<=JLEN&&(l.done?l.t<JUST:T-l.T0<.5)
const PARRY={kick:.46/*受け止めてから蹴るまで*/}
const LOW={aim:1.05/*構え*/,time:.8/*届くまで*/,top:66/*刃の高さ*/,at:74/*線を引く位置*/,dmg:14,boss:16,pow:.5}
let lows=[],lowNext=false
function lowFire(f){const x=f.x-30;lows.push({x,y:0,v:(x-A.x-LOW.at)/LOW.time,t:0,f});snd.play('sweep');shake=Math.max(shake,.4);buzz(20);fx.push({k:'wave',x,y:0,t:0,d:.4},{k:'dust',x,y:0,t:0,d:.5})}
function lowStep(f,g){
 const L=f.low;if(duty!==f){f.low=null;return}L.t+=g;const k=Math.min(1,g*6);f.x+=(cam.x+Math.max(.72,f.u)*VW-f.x)*k;f.y+=(-52-(L.t<LOW.aim?Math.sin(clamp(L.t/LOW.aim,0,1)*Math.PI)*34:0)-f.y)*k
 if(!L.go&&L.t>=LOW.aim){L.go=1;f.sq=1;lowFire(f)}if(L.t>LOW.aim+.35){f.low=null;f.soft=.5;duty=null;rest=REST}
}
function lowWaves(g,W){
 if(!lows.length)return;const K=A.atk;if(K&&(K.k==='counter'||K.k==='spin'||K.gun)){for(const w of lows)burst(w.x,-30,10,['#ff4a4a','#fff'],200,5);lows=[];return}
 for(const w of lows){w.t+=g
  // 打ち返し：刃が金色に変わって一瞬ためてから、大きくなって飛ぶ
  if(w.back&&w.hold>0){w.hold-=g;w.a=0
   if(w.par){const R=A.atk&&A.atk.k==='parry';w.y=0;w.x=R?A.x+66:w.x+cam.d;if(Math.random()<g*70)parts.push({x:w.x-8,y:-rnd(20,70),vx:rnd(-260,60),vy:rnd(-260,40),r:4,col:Math.random()<.5?'#fff':'#ffd24a',t:0,life:.28})}else w.x+=cam.d
   if(w.hold<=0){w.par=0;w.t=0;w.y=-52;w.x+=14;J.cool=0;jImpact(w.x,w.y,.3,'#8a4a1c');freeze=.13;zoom=1.22;zoomTo=1;shake=1;J.lines=.45;buzz([20,20,60]);snd.play('heel');snd.play('sweep');fx.push({k:'ring',x:w.x,y:w.y,t:0,d:.4,r:300,col:'#ffd24a'},{k:'dust',x:A.x-36,y:0,t:0,d:.5});burst(w.x,w.y,34,['#ffd24a','#fff'],460,6)}continue}
  if(w.back){(w.tr??=[]).push([w.x,w.y,w.a]);if(w.tr.length>7)w.tr.shift();for(const q of w.tr)q[0]+=cam.d;if(Math.random()<g*90)parts.push({x:w.x+rnd(-20,20),y:w.y+rnd(-40,40),vx:-Math.cos(w.a||0)*rnd(60,220),vy:rnd(-60,60),r:5,col:Math.random()<.5?'#ffd24a':'#fff',t:0,life:.4});const f=w.f,live=f&&!f.dead&&(f===boss||foes.includes(f)),X=live?f.x:w.x+400,Y=live?mid(f):-40,d=hyp(X-w.x,Y-w.y),s=1150*g;w.a=Math.atan2(Y-w.y,X-w.x);w.x+=cam.d+Math.cos(w.a)*Math.min(s,d);w.y+=Math.sin(w.a)*Math.min(s,d)
   for(const q of targets())if(!w.hit.has(q)&&hyp(q.x-w.x,mid(q)-w.y)<(q.k==='boss'?80:62)){w.hit.add(q);harm(q,w.dm||(q.k==='boss'?LOW.boss:LOW.dmg),'back');shake=Math.max(shake,1);freeze=.12;zoom=1.16;J.cool=0;jImpact(q.x,mid(q),.3,'#8a4a1c');snd.play('boss',3);snd.play('cut',8);buzz(50);fx.push({k:'x',x:q.x,y:mid(q),t:0,d:.26,a:w.a+.5},{k:'ring',x:q.x,y:mid(q),t:0,d:.4,r:280,col:'#ffd24a'},{k:'ring',x:q.x,y:mid(q),t:0,d:.28,r:160,col:'#fff'});burst(q.x,mid(q),30,['#ffd24a','#fff'],380,6)}
   if(live&&w.hit.has(f)||w.t>1.2||w.x>cam.x+VW+120)w.dead=1;continue}
  const o=w.x;w.x+=cam.d-w.v*g;w.y=0;if(Math.random()<g*60)parts.push({x:w.x+rnd(0,26),y:rnd(-10,-2),vx:rnd(20,160),vy:rnd(-190,-40),r:4,col:Math.random()<.5?'#ff2a3a':'#ffd24a',t:0,life:.35})
  for(const l of W){if(l.ride||l.hp===0||l===trace&&l.from||w.cut===l||!l.pts.some(q=>q.y>-LOW.top-14&&q.x>w.x-16&&q.x<o+cam.d+16))continue
   if(isJust(l)){hvGuard(l);shatter(l);w.back=1;w.par=1;w.t=0;w.hit=new Set();stat.just=(stat.just||0)+1;stat.guard++;pow=Math.min(POW,pow+LOW.pow);A.safe=Math.max(A.safe,1)
    if(A.mode==='ground'&&(!A.atk||A.atk.k==='slash')){A.atk={k:'parry',t:0,d:.86};A.gunT=0;w.hold=PARRY.kick;zoomTo=1.16}else w.hold=.2
    freeze=.07;shake=.5;snd.play('parry');buzz(30);fx.push({k:'ring',x:w.x-6,y:-44,t:0,d:.25,r:95,col:'#fff'},{k:'x',x:w.x-6,y:-44,t:0,d:.22,a:-.8});burst(w.x-6,-44,16,['#fff','#ffd24a'],300,5)}
   else{w.cut=l;shatter(l)}break}
  if(w.back)continue;if(Math.abs(w.x-A.x-4)<30&&A.y>-LOW.top+8){if(A.dark>0){w.dead=1;burst(w.x,-30,14,['#ff4a4a','#fff'],260,5)}else if(!(A.safe>0))hurt()}
  if(w.x<cam.x-60)w.dead=1}
 lows=lows.filter(w=>!w.dead)
}
// 短い線を引く場所の目印
function justMark(x,y,a,eta){if(eta>.85||eta<-.05)return;const L=36,X=Math.cos(a)*L,Y=Math.sin(a)*L,on=eta<JUST;c.save();c.setLineDash(on?[]:[9,9]);c.beginPath();c.moveTo(x-X,y-Y);c.lineTo(x+X,y+Y);strokes([[INKC,on?13:9],[on?'#ffd24a':'#fff',on?7:4]]);c.restore()}
function lowArt(){
 const aim=(x,k)=>{c.fillStyle='rgba(255,42,58,'+(.2+.14*Math.sin(T*26))+')';c.fillRect(cam.x-20,-LOW.top*k,x-cam.x+20,LOW.top*k);for(let i=0;i<5;i++){const q=(T*1.6+i/5)%1,X=x-(x-cam.x)*q;c.fillStyle=i&1?'#ff2a3a':'#ffd24a';c.beginPath();c.moveTo(X-16,-9);c.lineTo(X+8,-18);c.lineTo(X+1,-9);c.lineTo(X+8,0);c.fill()}}
 for(const f of foes)if(f.low&&!f.low.go&&!busy(f))aim(f.x,clamp(f.low.t/.25,0,1))
 if(boss&&!boss.hold&&boss.mode==='low'&&boss.mt<LOW.aim)aim(boss.x,clamp(boss.mt/.25,0,1))
 for(const w of lows){if(!w.back)justMark(A.x+LOW.at,-38,Math.PI/2,(w.x-A.x-LOW.at)/w.v)
  if(w.back&&!w.par){const z=1.6,blade=(x,y,a,k,cols)=>{c.save();c.translate(x,y);c.rotate(a);for(const [e,col] of cols){const H=52*z*k*(.6+e*.4);c.fillStyle=col;c.beginPath();c.moveTo(-26*e*k,-H);c.quadraticCurveTo(58*z*k*(.55+e*.45),0,-26*e*k,H);c.quadraticCurveTo(26*z*k*(1.25-e*.75),0,-26*e*k,-H);c.fill()}c.restore()}
   (w.tr||[]).forEach((q,i)=>{c.save();c.globalAlpha=(i+1)/12;blade(q[0],q[1],q[2],.5+i*.07,[[1,'#ffd24a']]);c.restore()});blade(w.x,w.y,w.a||0,1,[[1.12,INKC],[1,'#dfab36'],[.8,'#ffd24a'],[.45,'#fff']]);continue}
  c.save();c.translate(w.x,w.y);const q=1+Math.sin(T*40)*.06,H=LOW.top+12;for(const [e,col] of [[1,INKC],[.86,'#ff2a3a'],[.5,'#ff8a6a'],[.26,'#fff']]){const Z=H*q*(.55+e*.45);c.fillStyle=col;c.beginPath();c.moveTo(34,-Z);c.quadraticCurveTo(-30*e,-Z*.55,-26*e,0);c.lineTo(44*e,0);c.quadraticCurveTo(26-24*e,-Z*.45,34,-Z);c.fill()}c.restore()}
}
const busy=f=>f.dead||f.ko||f.tfly||f.down||f.doom>0||f.grab||f.fling||f.lift
// 突進：盾を割って13へ体当たりする。当たる瞬間に引きたての線を合わせると反撃
const RUSH={every:3/*何回に一度*/,aim:1.05/*構え*/,fly:.45/*飛ぶ秒*/},JUST=.42/*線を引き終えてからの受付*/
function takeTurn(g){
 if(TUT||triOn()||koLive())return
 if(A.atk&&(A.atk.k==='counter'||A.atk.k==='spin'||A.atk.gun||A.atk.can))return
 if(duty&&(busy(duty)||!foes.includes(duty))){duty=null;rest=REST*.6}
 if(duty||(rest-=g)>0)return;const l=foes.filter(f=>f.k==='eye'&&f.on&&!busy(f)&&f.t2>1);if(!l.length)return
 const Q=l.filter(f=>f.p==='sword'&&!f.lone);if(Q.length>2){if(lows.length||foes.some(f=>f.k==='saw'&&f.st==='go'&&!busy(f)))return;triStart(Q.slice(0,3).sort((a,b)=>b.y-a.y));return}
 const m=l.filter(f=>f.u>.35);turn++;if(wi>0&&turn%RUSH.every===0&&m.length){duty=m[turn%m.length];duty.rush={st:'aim',t:0};snd.play('warn');return}
 if((lowNext||wi>1&&turn%5===2)&&m.some(f=>f.p!=='sword')){lowNext=false;{const n=m.filter(f=>f.p!=='sword');duty=n[turn%n.length]};duty.low={t:0};snd.play('warn');return}
 duty=l[turn%l.length];if(duty.p==='sword'){duty.rush={st:'aim',t:0};snd.play('warn');return}duty.cd=.6;duty.n=0
}
function shoot(f,g,bx,by){
 f.t2=(f.t2||0)+g;if(f!==duty){f.cd=9;return}if((f.cd-=g)>0)return
 const a=Math.atan2(by-f.y,bx-f.x),p=f.p==='big'?['spiral','ring','fan'][(f.v||0)%3]:f.p,n=f.n++;let end=false
 if(p==='beam'){if(n<2)ray(f);f.cd=RAY.d+.1;end=n>=2}
 if(p==='toll'){if(n){toll(f,235);end=n>=2}f.cd=n?.8:.55}
 if(p==='bow'){if(n<3)sight(f);f.cd=n<2?.8:BOW.aim+.1;end=n>=3}
 if(p==='aim'){fan(f.x,f.y,a,3,.3,250,0);f.cd=.24;end=n>=2}
 if(p==='fan'){fan(f.x,f.y,a+(n&1?.09:0),7,1.1,215,1);f.cd=.5;end=n>=1}
 if(p==='ring'){for(let i=0;i<16;i++)ball(f.x,f.y,a+i*TAU/16,200,1);f.cd=.55;end=n>=(f.big?1:0)}
 if(p==='spiral'){if(!n)f.a=a-1.3;ball(f.x,f.y,f.a,215,2);if(f.big)ball(f.x,f.y,f.a+Math.PI*.5,215,0);f.a+=.17;f.cd=.06;end=n>=16}
 if(p==='rain'){ball(f.x+rnd(-80,80),f.y+10,Math.PI/2+rnd(-.12,.12),235,2);f.cd=.1;end=n>=8}
 if(end){f.v=(f.v||0)+1;duty=null;rest=REST}
}
function rushStep(f,g,bx,by){
 const R=f.rush;R.t+=g
 if(R.st==='aim'){const k=Math.min(1,R.t/RUSH.aim);f.x+=(cam.x+Math.max(.62,f.u)*VW+k*18-f.x)*Math.min(1,g*5);f.y+=(-Math.min(f.h,230)-k*14-f.y)*Math.min(1,g*5);R.eta=RUSH.aim-R.t+RUSH.fly*.72;if(R.t>=RUSH.aim){R.st='fly';R.t=0;const d=hyp(bx-f.x,by-f.y);R.vx=(bx-f.x)/RUSH.fly;R.vy=(by-f.y)/RUSH.fly;R.d=d;snd.play('sweep')}}
 else{f.x+=R.vx*g;f.y=Math.min(-22,f.y+R.vy*g);R.eta=RUSH.fly*.72-R.t;f.sq=.5;if(Math.random()<g*70)parts.push({x:f.x+rnd(-16,16),y:f.y+rnd(-16,16),vx:-R.vx*.15,vy:0,r:5,col:Math.random()<.5?'#ff2a3a':'#ffd24a',t:0,life:.3});if(R.t>RUSH.fly+.3||f.x<cam.x-30){f.rush=null;f.soft=1.4;duty=null;rest=REST}}
}
// 突進の予告：通り道と、縮んでいく輪
function rushArt(){
 const show=(x,y,eta,fly)=>{const X=A.x+4,Y=A.y-54,now=eta<JUST&&eta>-.05;if(!fly){c.fillStyle='rgba(255,42,58,'+(.16+.12*Math.sin(T*26))+')';const a=Math.atan2(Y-y,X-x),w=26;c.beginPath();c.moveTo(x-Math.sin(a)*w,y+Math.cos(a)*w);c.lineTo(X-Math.sin(a)*w,Y+Math.cos(a)*w);c.lineTo(X+Math.sin(a)*w,Y-Math.cos(a)*w);c.lineTo(x+Math.sin(a)*w,y-Math.cos(a)*w);c.fill()}
  if(eta>-.05){c.beginPath();c.arc(X,Y,78,0,TAU);strokes([[INKC,5],['#fff',2.5]]);c.beginPath();c.arc(X,Y,78+Math.max(0,eta)*150,0,TAU);strokes([[INKC,now?13:9],[now?'#ffd24a':'#ff2a3a',now?9:5]])}
  {const a=Math.atan2(Y-y,X-x);justMark(X-Math.cos(a)*78,Y-Math.sin(a)*78,a+Math.PI/2,eta)}
  for(let i=0;i<6;i++){const a=T*7+i*TAU/6,r=44+Math.sin(T*20+i)*6;c.fillStyle=i&1?'#ff2a3a':'#ffd24a';c.beginPath();c.moveTo(x+Math.cos(a-.25)*r*.7,y+Math.sin(a-.25)*r*.7);c.lineTo(x+Math.cos(a)*r*1.35,y+Math.sin(a)*r*1.35);c.lineTo(x+Math.cos(a+.25)*r*.7,y+Math.sin(a+.25)*r*.7);c.fill()}}
 for(const f of foes)if(f.rush&&!busy(f)&&f.rush.eta!=null)show(f.x,f.y,f.rush.eta,f.rush.st==='fly')
 if(boss&&!boss.hold&&(boss.mode==='ram'||boss.mode==='dash'))show(boss.x,boss.y,(boss.mode==='ram'?Math.max(0,1-boss.mt):0)+(boss.x-A.x-145)/620,true)
}
