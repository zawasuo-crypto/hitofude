// 堕天変貌の間だけの追撃：駆け上がりで空の敵をロックオン。輪に4回合わせると、画面全体を切り刻む
const REND={n:4,first:.72,next:.5,step:.035/*だんだん速く*/,hit:[4,4]/*1回ごと：敵、門番*/,fin:50/*締め：門番*/,heal:2,cut:.05,cuts:15,wait:.3/*斬った後の静けさ*/}
let RC=[],RB=-9,toldRend=0 // 太刀筋と、それがはじけた時刻
const rendable=()=>A.dark>0&&!A.rent&&!ending
const airborne=()=>{const l=foes.filter(f=>!f.dead&&f.on&&!f.vac&&(f.lift||!busy(f)&&flying(f))&&f.x>cam.x-10&&f.x<cam.x+VW-4).sort((a,b)=>a.x-b.x);if(boss&&!boss.dead&&!boss.hold&&boss.mode!=='in'&&boss.mode!=='down'&&boss.x<cam.x+VW+40)l.push(boss);return l}
const cancelTrace=()=>{if(trace){trace=null;snd.slow(false)}}
function rendWatch(){
 if(A.mode==='line'&&rendable()&&A.line&&!A.line.lk){const n=airborne().length;if(n){A.line.lk=T;snd.play('lock',Math.min(5,n))}}
 if(!A.leap||A.mode!=='air'||!rendable()||A.atk&&A.atk.k!=='slash')return
 const q=airborne();if(!q.length)return
 for(const f of q){f.rush=null;f.low=null;f.hop=0;if(f.k==='boss'){f.hold=1;f.mode='move';f.mt=0}}duty=null;rest=REST
 A.leap=false;A.gunT=0;A.n=0;A.spin=0;A.rot=0;lines=[];shots=[];clearBalls(1e4);cancelTrace();RC=[]
 A.atk={k:'counter',sky:1,t:.75,d:9,n:2,asked:1,bx:A.x,f:{k:'pack',q,x:A.x,y:A.y},ch:{q:Array.from({length:REND.n},(_,i)=>q[i%q.length]),n:0,t:0,dur:REND.first,st:9},rend:{ph:0,t:0,q}}
 zoomTo=1.05;J.lines=.6;snd.play('aim');if(told++<4)tip('輪が重なる瞬間にタップ！',2.6)
}
function rendCut(x,y,a,big){RC.push({x:x-cam.x,y:y-cam.y,a,t:T,big})}
function rendFail(K){
 const S=K.rend;for(const f of S.q)if(f.k==='boss')f.hold=0;A.atk=null;A.mode='air';A.vx=RUN;A.vy=-60;A.leap=false;zoomTo=1;RC=[];snd.play('ping');shake=Math.max(shake,.25);A.safe=Math.max(A.safe,.8)
}
function rendTap(K){
 const S=K.rend,C=K.ch;if(S.ph||cut||!C)return;const e=C.q[0],d=C.t-C.dur;if(!e||C.st<.09||d<-.3)return
 if(Math.abs(d)>NOTE.win){fx.push({k:'x',x:e.x,y:mid(e),t:0,d:.2,a:.7});rendFail(K);return}
 const B=e.k==='boss',a=[-.6,.7,-1.15,.12][C.n];warp(e.x+(C.n&1?46:-46)*(B?2:1),mid(e)+48);C.q.shift();C.n++;C.t=0;C.st=0;C.dur=REND.next-C.n*REND.step;e.sq=1;e.hit=.1
 if(B)harm(e,REND.hit[1],'dark');else e.hp=Math.max(.5,e.hp-REND.hit[0]);rendCut(e.x,mid(e),a,true)
 fx.push({k:'x',x:e.x,y:mid(e),t:0,d:.26,a},{k:'ring',x:e.x,y:mid(e),t:0,d:.28,r:140,col:'#ff2a3a'});burst(e.x,mid(e),18,['#ff2a3a','#fff','#ff6a57'],360,5);shake=Math.max(shake,.45);snd.play('scythe',C.n&1);snd.play('mark',C.n*2+2);buzz(20);freeze=.055
 if(!C.q.length){S.ph=1;S.t=0;S.i=0;A.rent=!A.ever;zoomTo=1;snd.play('cutin');J.lines=.8}
}
function rendStep(K,g){
 const S=K.rend,C=K.ch;K.t-=g;K.bx+=RUN*.35*g;A.dark+=g;A.safe=Math.max(A.safe,.6);A.mode='air';A.vx=A.vy=0;A.x+=cam.d;S.t+=g
 for(const f of foes)if(f.lift&&!f.dead){f.x+=cam.d;f.hang=Math.max(f.hang,.3);if(f.hit>0)f.hit-=g}
 if(boss&&!boss.dead){boss.x+=cam.d;if(boss.hit>0)boss.hit-=g}
 if(boss&&boss.dead){A.atk=null;zoomTo=1;RC=[];return}
 if(S.ph===0){C.st+=g;if(C.st<.09)return;C.t+=g;if(C.t>C.dur+NOTE.win)rendFail(K);return}
 // 姿が見えないほどの速さで、画面じゅうを斬る
 if(S.ph===1){while(S.i<REND.cuts&&S.t>=.1+S.i*REND.cut){const i=S.i++,x=cam.x+VW*(.12+.76*((i*.382)%1)),y=cam.y+VH*(.14+.5*((i*.618+.2)%1));ghost(A.x,A.y,'#ff2a3a');A.x=x;A.y=y+60;K.sw=i;K.st=S.t;rendCut(x,y,(i&1?1:-1)*(.15+(i*.47%1)*1.15));snd.play('scythe',i&1);if(!(i%3))snd.play('cut',Math.min(14,i));shake=Math.max(shake,.4);buzz(6);for(const f of S.q)if(!f.dead){f.hit=.06;f.sq=.6}}
  if(S.i>=REND.cuts&&S.t>=.1+REND.cuts*REND.cut+.04){S.ph=2;S.t=0;K.ch=null;ghost(A.x,A.y,'#ff2a3a');A.x=K.bx;A.y=0;snd.play('aim')}return}
 // 着地して一拍。それから、残った太刀筋がいっせいにはじける
 if(S.ph===2&&S.t>=REND.wait){S.ph=3;S.t=0;RB=T;balls=[];lows=[];J.cool=0;jImpact(cam.x+VW/2,cam.y+VH*.42,.35,'#8e1a22');freeze=.16;zoom=1.2;shake=1.5;flash=.08;snd.play('slam');snd.play('change');buzz([60,30,120]);plumes(cam.x+VW*.5,-VH*.3,36)
  for(const f of foes)if(f.on&&!f.dead){f.lift=null;harm(f,999,'dark')}
  const h=Math.min(LIFE-A.life,REND.heal);if(h>0){A.life+=h;pop(A.x,A.y-150,'体力 +'+h,'#8fe6dc',28);for(let i=0;i<16;i++)parts.push({x:A.x+rnd(-40,40),y:A.y-rnd(0,60),vx:0,vy:-rnd(80,260),r:5,col:i&1?'#8fe6dc':'#fff',t:0,life:.8})}
  if(boss&&!boss.dead){boss.hold=0;harm(boss,REND.fin,'dark');if(!boss.dead){boss.mode=A.ever&&boss.hv?'move':'stun';boss.mt=0}}return}
 if(S.ph===3&&S.t>.3){A.atk=null;A.mode='ground';A.y=0;A.vx=RUN;A.auto=.3;zoomTo=1}
}
// 締めの間は、背景を暗くして太刀筋だけを光らせる
function rendBack(){const K=A.atk,S=K&&K.rend;if(!S||!S.ph||S.ph>2||J.imp>0)return;c.fillStyle='rgba(26,4,16,'+.82*(S.ph>1?1:Math.min(1,S.t*6))+')';c.fillRect(cam.x-40,cam.y-40,VW+80,VH+80)}
function rendArt(){
 const K=A.atk,S=K&&K.rend,q=T-RB,boom=q>=0&&q<.3;if(!S&&!boom)RC.length=0
 for(const s of RC){const u=T-s.t,w=boom?46*(1-q/.3):u<.12?mix(s.big?34:26,5,u/.12):5,L=VW+VH;c.save();c.translate(cam.x+s.x,cam.y+s.y);c.rotate(s.a);for(const [e,col] of [[1.5,'#170b1c'],[1,'#ff2a3a'],[.55,'#ff8a6a'],[.3,'#fff']]){c.fillStyle=col;const h=Math.max(col==='#fff'?PX*.6:0,w*e*.5);c.beginPath();c.moveTo(-L,0);c.quadraticCurveTo(0,-h*2,L,0);c.quadraticCurveTo(0,h*2,-L,0);c.fill()}c.restore()}
 if(A.mode==='line'&&A.line&&A.line.lk&&rendable()){airborne().forEach((e,i)=>{const u=(T-A.line.lk-i*.05)/.16;if(u<0)return;const r=(e.k==='boss'?84:e.big?66:44)*mix(2.2,1,ease(clamp(u,0,1)));c.save();c.translate(e.x,mid(e));c.rotate((1-clamp(u,0,1))*1.6);for(let k=0;k<4;k++){c.rotate(TAU/4);c.beginPath();c.moveTo(r,r*.45);c.lineTo(r,r);c.lineTo(r*.45,r)
   strokes([[INKC,9],[Math.sin(T*30)>0?'#ff2a3a':'#fff',4.5]])}c.restore()})}
}
