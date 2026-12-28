// 三つ目のステージ：鐘つき。鐘の音は、広がる輪になって届く。寸前の短い線なら打ち返し、ふつうの盾は一度で割れる
const TOLL={v:265,at:78/*線を引く位置*/,boss:9,dmg:14,pow:.15}
const WAVE3=[
 {tip:'鐘の音の輪は、寸前の短い線で打ち返せる',f:[W1('eye',.82,190,'toll')]},
 {f:[W1('eye',.84,170,'toll'),W1('eye',.6,360,'toll'),...swarm(4)]},
 {low:1,f:[W1('eye',.86,180,'fan'),W1('eye',.62,350,'toll'),W1('knight',1.1,0),W1('knight',1.35,0)]},
 {pow:1,f:[W1('eye',.86,150,'toll'),W1('eye',.7,330,'spiral'),W1('eye',.12,390,'bow'),...swarm(6,60,70)]},
 {low:1,f:[W1('eye',.78,280,'big',{big:1}),W1('eye',.46,430,'toll'),W1('knight',1.2,0)]},
 {pow:1,f:[W1('eye',.86,150,'toll'),W1('eye',.7,300,'toll'),W1('eye',.5,430,'rain'),W1('eye',.12,380,'bow'),...swarm(4,60,90)]},
 {pow:3,f:[W1('eye',.78,300,'big',{big:1}),W1('eye',.86,150,'toll'),W1('eye',.5,430,'toll'),W1('eye',.12,400,'bow'),W1('knight',1.1,0),W1('knight',1.4,0),...swarm(5,60,80)]}
]
const BELL={order:['toll','low','wave','ram','drop','toll','ram','drop','grand'],beat:.92,grand:[1,1.8,2.5,3.1,3.6,4.05],lane:.85,fall:640}
let tolls=[],drops=[]
function toll(f,v=TOLL.v){tolls.push({x:f.x,y:mid(f),r:26,v,t:0,f});f.sq=1;if(f.k==='boss'){f.ring=1;shake=Math.max(shake,.3)}snd.play('bell',f.k==='boss'?0:1);fx.push({k:'ring',x:f.x,y:mid(f),t:0,d:.3,r:120,col:'#ffd24a'})}
function bellStep(g,W){
 const K=A.atk;if(K&&(K.k==='counter'||K.k==='spin'||K.gun)||boss&&boss.dead||ending){for(const d of drops)if(d.y!=null)burst(d.x,d.y,8,['#ffd24a','#fff'],200,5);tolls=[];drops=[];return}
 const X=A.x+4,Y=A.y-54
 // 短い線で防げるのは、輪ひとつだけ。合わなかった短い線は、受付が終わったらすぐ消える
 if(tolls.length)for(const l of lines)if(l.done&&l.just&&!l.ride&&l.t>=JUST&&l.hp>0){l.hp=0;for(let i=0;i<l.pts.length;i+=3)burst(l.pts[i].x,l.pts[i].y,1,['#ffd24a','#fff'],70,4)}
 for(const w of tolls){w.t+=g;w.x+=cam.d;const o=w.r;w.r+=w.v*g;if(w.past){if((w.past+=g)>.3)w.dead=1;continue}
  const a=Math.atan2(Y-w.y,X-w.x),D=hyp(X-w.x,Y-w.y);let L=null
  for(const l of W){if(l.ride||l.hp===0||l===trace&&l.from)continue;if(l.pts.some(q=>{const d=hyp(q.x-w.x,q.y-w.y),e=Math.atan2(q.y-w.y,q.x-w.x)-a;return d>o-14&&d<w.r+8&&Math.abs(Math.atan2(Math.sin(e),Math.cos(e)))<.6})){L=l;break}}
  if(L){const ok=isJust(L),x=w.x+Math.cos(a)*w.r,y=w.y+Math.sin(a)*w.r;shatter(L);w.dead=1;stat.guard++;burst(x,y,14,ok?['#ffd24a','#fff']:['#ff6a57','#fff'],300,5);if(ok)tollBack(w,x,y);continue}
  if(w.r>=D-10){w.past=.001;if(A.dark>0)burst(X,Y,8,['#ff4a4a','#fff'],220,5);else hurt()}
 }
 tolls=tolls.filter(w=>!w.dead)
 for(const d of drops){d.t+=g;if(d.t<BELL.lane)continue;if(d.y==null){d.y=cam.y-50;d.x=cam.x+d.u*VW}d.x+=cam.d;d.y+=BELL.fall*g
  const L=W.find(l=>!l.ride&&l.hp!==0&&l.pts.some((q,i)=>i&&near(d.x,d.y,l.pts[i-1],q)[0]<34));if(L){shatter(L);d.dead=1;stat.guard++;burst(d.x,d.y,20,['#ffd24a','#fff','#bf7f1c'],330,6);snd.play('bell',2);shake=Math.max(shake,.4);continue}
  if(hyp(d.x-X,(d.y-Y)*.8)<42){d.dead=1;burst(d.x,d.y,16,['#ffd24a','#fff'],300,5);if(!(A.dark>0))hurt();continue}
  if(d.y>=-24){d.dead=1;shake=Math.max(shake,.5);snd.play('bell',2);fx.push({k:'wave',x:d.x,y:0,t:0,d:.35},{k:'dust',x:d.x,y:0,t:0,d:.5});burst(d.x,-20,12,['#ffd24a','#fff'],300,5);for(let i=0;i<4;i++)ball(d.x,-40,-Math.PI/2+(i-1.5)*.62,165,0)}}
 drops=drops.filter(d=>!d.dead)
 for(const b of balls)if(b.wv!=null)b.vy=b.v0+Math.cos(b.t*5+b.wv)*120
}
// 打ち返し：地走りと同じく、鎌で受けて蹴り返す
function tollBack(q,x,y){
 const w={x,y,v:1,t:0,f:q.f,back:1,hit:new Set(),dm:q.f.k==='boss'?TOLL.boss:TOLL.dmg};stat.just=(stat.just||0)+1;pow=Math.min(POW,pow+TOLL.pow)
 if(A.mode==='ground'&&(!A.atk||A.atk.k==='slash')){A.atk={k:'parry',t:0,d:.86};A.gunT=0;w.par=1;w.hold=PARRY.kick;zoomTo=1.16}else w.hold=.08
 lows.push(w);freeze=.07;shake=Math.max(shake,.5);snd.play('parry');buzz(30);fx.push({k:'ring',x,y,t:0,d:.28,r:130,col:'#fff'},{k:'x',x,y,t:0,d:.22,a:-.8})
}
function bellBoss(b,g,go,next,rage,hx,by){
 b.ring=Math.max(0,(b.ring||0)-g*1.1)
 if(b.mode==='toll'){go(hx,-190,4);const n=3;if(b.k2<n&&b.mt>.6+b.k2*BELL.beat){b.k2++;toll(b)}if(b.mt>1.5+n*BELL.beat)next();return true}
 if(b.mode==='grand'){go(hx,-215,4);const n=rage?5:4;if(b.k2<n&&b.mt>BELL.grand[b.k2]){b.k2++;toll(b,310)}if(b.mt<.9&&Math.random()<g*60){const a=rnd(0,TAU);parts.push({x:b.x+Math.cos(a)*190,y:b.y+Math.sin(a)*190,vx:-Math.cos(a)*420+RUN,vy:-Math.sin(a)*420,r:5,col:Math.random()<.5?'#ff2a3a':'#ffd24a',t:0,life:.42})}if(b.mt>BELL.grand[n-1]+1.3)next();return true}
 if(b.mode==='wave'){go(hx,-200);const a=Math.atan2(by-b.y,A.x-b.x);if(b.mt>.4&&b.mt<2.5&&(b.w-=g)<=0){b.w=rage?.15:.19;b.k2++;for(const s of [-.6,.6]){const n=balls.length;ball(b.x-50,b.y+s*62,a,200,s?0:2);if(balls.length>n)Object.assign(balls[n],{wv:b.k2*.55+(s>0?Math.PI:0),v0:balls[n].vy})}}if(b.mt>2.9)next();return true}
 if(b.mode==='drop'){go(hx,-290);const n=4,u=(A.x-cam.x)/VW;if(b.k2<n&&b.mt>.35+b.k2*.62){const i=b.k2++;b.ring=1;for(const d of [[0,.42],[.2,.56],[0,.3],[.16,.36],[0,.5]][i%5])drops.push({u:u+d,t:0});snd.play('mark',2)}if(b.mt>.7+n*.62+BELL.lane+.6)next();return true}
 return false
}
function bellFx(){
 for(const d of drops)if(d.y==null){const x=cam.x+d.u*VW,k=d.t/BELL.lane;c.fillStyle='rgba(255,42,58,'+(.13+.2*k)+')';c.fillRect(x-30,cam.y,60,-cam.y);c.fillStyle=k>.7?'#fff':'#ff2a3a';c.beginPath();c.moveTo(x-22,-30);c.lineTo(x+22,-30);c.lineTo(x,-4);c.fill()}else sprite(dropE,d.x,d.y,110,120,55,60,10,'',()=>bellArt(0,0,.52,T*3,{}))
 for(const w of tolls){const k=w.past?1-w.past/.3:1;c.save();c.globalAlpha=clamp(k,0,1);c.beginPath();c.arc(w.x,w.y,w.r,0,TAU);strokes([[INKC,17],['#ff2a3a',12],['#ffb09a',5],['#fff',2.4]]);c.beginPath();c.arc(w.x,w.y,Math.max(1,w.r-24),0,TAU);strokes([['#ff2a3a',4]]);c.restore()
  if(!w.past){const a=Math.atan2(w.y-A.y+54,w.x-A.x-4),D=hyp(w.x-A.x-4,w.y-A.y+54);justMark(A.x+4+Math.cos(a)*TOLL.at,A.y-54+Math.sin(a)*TOLL.at,a+Math.PI/2,(D-TOLL.at-w.r)/w.v)}}
}
const dropE={},bellE={}
// 鐘。金の胴に、赤い一つ目
function bellArt(x,y,k,t,o={}){
 c.save();c.translate(x,y);c.scale(k,k);const h=o.hit,s=o.sw||0;c.translate(0,-70);c.rotate(s);c.translate(0,70)
 c.save();c.translate(-s*46,64);grp([[ell(0,0,13,14),'#bf7f1c','#8a4a1c','#ffd24a']],2);c.restore()
 grp([[D('M-13 -66C-13 -88 13 -88 13 -66L7 -62C6 -76 -6 -76 -7 -62Z'),'#dfab36','#8a4a1c','#fff2a4'],[D('M-20 -62C-46 -54 -42 -4 -52 26C-56 40 -64 46 -66 56L66 56C64 46 56 40 52 26C42 -4 46 -54 20 -62C10 -68 -10 -68 -20 -62Z'),h?'#fff':o.rage?'#ff9a2e':'#ffc53a',h?'#fff':o.rage?'#a3161f':'#a8681c','#fff2a4']],3)
 fl('M-47 6C-20 14 20 14 47 6L49 16C20 24 -20 24 -49 16Z','#a8681c');fl('M-61 44C-24 54 24 54 61 44L65 55H-65Z','#dfab36');ln('M-34 -44C-18 -38 18 -38 34 -44','#a8681c',3)
 if(!o.plain){fl('M-26 -14C-14 -32 14 -32 26 -14C14 0 -14 0 -26 -14Z','#1a0a1c');fl(ell(0,-15,9,10),'#ff2a3a');fl(ell(-1,-15,3,8),'#ffe08a')}
 fl('M-36 -30C-40 -14 -40 4 -44 22L-37 24C-34 6 -34 -14 -30 -34Z','#fff2a4');c.restore()
}
// 鐘つき：大鐘の上に座り、槌を振る
function ringerArt(b){
 const w=b.ring||0,s=Math.sin(b.t*9)*w*.34+Math.sin(b.t*1.6)*.05,R=b.hp<b.max*.45,h=b.hit>0,up=['toll','grand','drop'].includes(b.mode);c.save();c.translate(0,Math.sin(b.t*2)*4+16)
 c.save();c.translate(0,-10);for(const q of [-1,1]){c.save();c.scale(q,1);c.translate(40,-20);c.rotate(-.1+Math.sin(b.t*4)*.1);c.scale(-.62,.62);wingArt(Math.sin(b.t*4)*.6,q<0,['#fffaf4','#cbbccc','#ffe672','#dfab36','#ffffff','#e6dce8']);c.restore()}c.restore()
 bellArt(0,6,1.02,b.t,{hit:h,rage:R,sw:s})
 // 本体
 c.translate(6,-78);const m=up?w>.55?1.15:-.75-Math.min(.5,(1-w)*.5):-.35
 grp([[D('M-22 24C-26 2 -18 -14 0 -16C18 -14 26 2 24 24C12 30 -12 30 -22 24Z'),'#2c8c94','#1d5f70','#8fe6dc'],[D('M-19 -16C-22 -46 20 -48 21 -18C20 -6 -16 -4 -19 -16Z'),'#2c8c94','#1d5f70','#8fe6dc']],2.4)
 grp([[D('M-19 -20C-18 -36 6 -38 8 -21C8 -10 0 -5 -7 -5C-15 -7 -19 -12 -19 -20Z'),h?'#fff':'#fffdf0','#cbbccc','#fff']],2);fl('M-16 -22L-8 -20L-9 -16L-16 -17Z','#1a0a1c');fl('M-3 -20L5 -22L5 -17L-2 -16Z','#1a0a1c');fl('M-8 -36L-4 -28L-8 -20L-12 -28Z','#ffc53a')
 c.save();c.translate(1,-50);ln(ell(0,0,19,6),INKA,6);ln(ell(0,0,19,6),R?'#ff5a48':'#ffd24a',3);c.restore()
 c.save();c.translate(-12,8);c.rotate(-m);ln('M0 4L0 -52',INKA,9);ln('M0 4L0 -52','#8a4a1c',5);grp([[D('M-24 -70H24V-46H-24Z'),'#c23a2b','#74181d','#f08060'],[D('M-29 -72H-20V-44H-29ZM20 -72H29V-44H20Z'),'#ffd24a','#a8681c','#fff2a4']],2.2);grp([[ell(0,0,7,7),'#fffdf0','#cbbccc','#fff']],1.8);c.restore();c.restore()
}
const bellBossArt=b=>sprite(bellE,b.x,b.y,360,360,180,190,14,(b.hit>0)+b.mode,()=>{c.save();c.rotate(b.mode==='down'?1.15+Math.sin(T*22)*.03:b.mode==='stun'?Math.sin(T*9)*.14:b.dead?b.t0*.5:b.mode==='ram'?.3*Math.min(1,b.mt*1.6):b.mode==='dash'?-.45:0);c.scale(.95,.95);ringerArt(b);c.restore()})
