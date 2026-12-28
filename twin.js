// 二つ目のステージ：双子の射手。体力は二人でひとつ。右の一人（boss）と、左上の相棒（boss.mate）が挟んで射る
const WAVE2=[
 {tip:'光る線の先に、矢が飛んでくる',f:[W1('eye',.84,190,'bow'),W1('eye',.66,350,'aim')]},
 {f:[W1('eye',.86,150,'fan'),W1('eye',.1,400,'bow'),...swarm(4)]},
 {low:1,f:[W1('eye',.62,330,'ring'),W1('eye',.86,200,'bow'),W1('knight',1.1,0),W1('knight',1.35,0)]},
 {pow:1,f:[W1('eye',.12,380,'bow'),W1('eye',.5,430,'rain'),W1('eye',.86,240,'spiral'),...swarm(6,60,70)]},
 {low:1,f:[W1('eye',.8,280,'big',{big:1}),W1('eye',.12,390,'bow'),W1('knight',1.2,0)]},
 {pow:1,f:[W1('eye',.86,150,'ring'),W1('eye',.72,350,'spiral'),W1('eye',.4,430,'bow'),W1('eye',.1,350,'fan'),...swarm(4,60,90)]},
 {pow:3,f:[W1('eye',.78,300,'big',{big:1}),W1('eye',.86,150,'bow'),W1('eye',.12,400,'bow'),W1('knight',1.1,0),W1('knight',1.4,0),...swarm(5,60,80)]}
]
const BOW={aim:.75/*狙いをつける秒*/,lock:.18/*狙いが止まってから射るまで*/,v:430,fall:560/*降る矢の速さ*/,lane:.7}
const TWIN={order:['cross','low','snipe','ram','duo','low','arain','snipe','ram'],col:['#7fe3ff','#d58ae0']}
let sights=[],lanes=[]
function arrow(x,y,a,v,c){const n=balls.length;ball(x,y,a,v,c);if(balls.length>n)balls[n].ar=1}
const volley=(x,y,a,n,w,v,c)=>{for(let i=0;i<n;i++)arrow(x,y,a+(n>1?(i/(n-1)-.5)*w:0),v,c)}
const twinHue=f=>f.k==='boss'?(f.of?1-f.of.side:f.side)?1:2:0
function sight(f,d=BOW.aim){sights.push({f,t:0,d,a:Math.atan2(A.y-54-f.y,A.x+4-f.x)});snd.play('mark',3)}
function sightStep(g){
 const K=A.atk,stop=K&&(K.k==='counter'||K.k==='spin'||K.gun);for(const l of lanes)l.t+=g
 for(const s of sights){const f=s.f;if(stop||f.dead||f.k!=='boss'&&busy(f)||!boss&&f.k==='boss'||boss&&f.k==='boss'&&(boss.dead||boss.hold||boss.mode==='stun'||boss.mode==='down')){s.end=1;continue}
  s.t+=g;if(s.t<s.d-BOW.lock)s.a=Math.atan2(A.y-54-f.y,A.x+4-f.x);if(s.t>=s.d){s.end=1;f.sq=1;volley(f.x,f.y,s.a,3,.2,BOW.v,twinHue(f));snd.play('sweep');fx.push({k:'ring',x:f.x,y:f.y,t:0,d:.22,r:70,col:'#fff'})}}
 sights=sights.filter(s=>!s.end);if(stop||!boss||boss.dead)lanes=[]
 for(const l of lanes)if(l.t>=BOW.lane){l.end=1;arrow(cam.x+l.u*VW,cam.y-10,Math.PI/2,BOW.fall,l.c)}lanes=lanes.filter(l=>!l.end)
}
// 狙いの線と、矢が降る場所
function sightArt(){
 for(const s of sights){const f=s.f,k=clamp(s.t/s.d,0,1),lk=s.t>=s.d-BOW.lock,X=Math.cos(s.a),Y=Math.sin(s.a),w=lk?7:3+k*2;c.save();c.globalAlpha=lk?.95:.35+k*.4;c.beginPath();c.moveTo(f.x+X*30,f.y+Y*30);c.lineTo(f.x+X*900,f.y+Y*900);strokes([[INKC,w+4],[lk?'#fff':'#ff2a3a',w]]);c.restore();c.beginPath();c.arc(f.x,f.y,30+(1-k)*60,0,TAU);strokes([[INKC,7],[lk?'#fff':'#ff2a3a',3.5]])}
 for(const l of lanes){const x=cam.x+l.u*VW,k=l.t/BOW.lane;c.fillStyle='rgba(255,42,58,'+(.14+.2*k)+')';c.fillRect(x-13,cam.y,26,-cam.y);c.fillStyle=k>.7?'#fff':'#ff2a3a';c.beginPath();c.moveTo(x-15,-26);c.lineTo(x+15,-26);c.lineTo(x,-5);c.fill()}
}
function newTwin(b){b.side=0;b.mate={k:'boss',of:b,x:cam.x-120,y:-VH*.4,hp:1,hit:0,sq:0,t:2};sights=[];lanes=[]}
// 相棒はいつも左上。右が反撃を受けている間と、ひるんでいる間は射てない
function mateStep(b,g){
 const m=b.mate;m.t+=g;if(m.hit>0)m.hit-=g;m.sq*=Math.exp(-g*12);m.x+=cam.d||0
 if(b.dead){m.y+=(60+b.t0*240)*g;m.x-=50*g;if(Math.random()<g*16)burst(m.x+rnd(-40,40),m.y+rnd(-40,40),10,['#ffe39a','#d58ae0','#fff'],240,6);return}
 const k=Math.min(1,g*2.6);m.x+=(cam.x+VW*.2-m.x)*k;m.y+=(-VH*.4+Math.sin(m.t*1.5)*22-m.y)*k
}
// 左右の入れ替わり
function twinSwap(b){const m=b.mate;[b.x,m.x]=[m.x,b.x];[b.y,m.y]=[m.y,b.y];b.side=1-b.side;b.fly=.9;snd.play('warp');for(const q of [b,m]){fx.push({k:'ring',x:q.x,y:q.y,t:0,d:.3,r:110,col:TWIN.col[q===b?b.side:1-b.side]});burst(q.x,q.y,10,['#fff',TWIN.col[q===b?b.side:1-b.side]],240,5)}}
function twinStep(b,g,go,next,rage,hx,by){
 const m=b.mate,at13=f=>Math.atan2(by-f.y,A.x-f.x)
 if(b.mode==='cross'){go(hx,-225);const n=rage?6:4;if(b.k2<n&&b.mt>.4+b.k2*.45){const f=b.k2++&1?m:b;f.sq=1;volley(f.x,f.y,at13(f),rage?6:5,1,235,twinHue(f))}if(b.mt>.75+n*.45)next();return true}
 if(b.mode==='snipe'){go(hx,-250);const n=rage?4:3;if(b.k2<n&&b.mt>.15+b.k2*.5)sight(b.k2++&1?m:b);if(b.mt>.3+n*.5+BOW.aim)next();return true}
 if(b.mode==='duo'){go(hx,-250,1.8);if(b.mt>.4&&b.mt<2.3&&(b.w-=g)<=0){b.w=rage?.1:.13;b.a+=.21;ball(b.x-10,b.y,b.a,195,twinHue(b));ball(m.x+10,m.y,Math.PI-b.a,195,twinHue(m))}if(b.mt>2.6)next();return true}
 if(b.mode==='arain'){go(hx,-330);const n=rage?5:4;if(b.k2<n&&b.mt>.3+b.k2*.42){const i=b.k2++,u=(A.x-cam.x)/VW;b.sq=m.sq=1;for(const d of [[0,.3,-.2],[.14,-.13,.42],[0,.2,.5]][i%3])lanes.push({u:clamp(u+d,.04,.8),t:0,c:i&1?1:2});snd.play('mark',2)}if(b.mt>.6+n*.42+BOW.lane)next();return true}
 return false
}
// 仮面をつけた、片翼の射手
function archerArt(x,y,k,t,o={}){
 const f=Math.sin(t*4),P=o.c?['#d58ae0','#8a3a94','#5a2266']:['#7fe3ff','#5fa6dc','#1d5f70'],h=o.hit;c.save();c.translate(x,y+f*3);c.scale(k*(o.flip?-1:1),k);if(o.rot)c.rotate(o.rot)
 // 光輪と、片方だけの翼
 c.save();c.translate(4,-62);ln(ell(0,0,30,30),INKA,7);ln(ell(0,0,30,30),o.rage?'#ff5a48':'#ffd24a',3.6);for(let i=0;i<4;i++){c.save();c.rotate(i*TAU/4+t*.8);fl('M-4 -28L0 -43L4 -28Z',o.rage?'#ff5a48':'#ffd24a');c.restore()}c.restore()
 c.save();c.translate(12,-22);c.scale(-.78,.78);wingArt(f*.8,false,['#fffaf4','#cbbccc',P[0],P[1],'#ffffff','#e6dce8']);c.restore()
 // 衣
 grp([[D(`M-14 -30C-22 0 -20 28 ${-10+f*4} 58L${4+f*5} 40L${16+f*7} 66C26 34 26 -4 15 -30Z`),h?'#fff':'#fff8f4','#b7b0be','#fff'],[D(`M-15 -32C-20 -14 -16 -2 -12 8L0 0L13 9C19 -4 20 -18 15 -32Z`),P[1],P[2],P[0]]],2.4);fl('M-12 6L0 -2L13 7L12 12L0 3L-11 11Z','#ffd24a')
 // 頭巾と仮面
 grp([[D('M-21 -52C-24 -82 24 -86 25 -54C26 -40 22 -32 14 -28L-12 -28C-19 -34 -21 -42 -21 -52Z'),P[1],P[2],P[0]]],2.4)
 grp([[D('M-20 -54C-19 -70 8 -72 10 -54C11 -42 2 -32 -7 -31C-15 -34 -20 -44 -20 -54Z'),h?'#fff':'#fffdf0','#cbbccc','#fff']],2);fl('M-18 -54L-9 -57L-8 -50L-16 -48Z','#1a0a1c');fl(ell(-12,-52,2.6,2.6),'#ff2a3a');fl('M-2 -57L6 -54L5 -48L-3 -50Z','#1a0a1c');fl(ell(1,-52,2.6,2.6),'#ff2a3a');fl('M-5 -70L-1 -60L-5 -52L-8 -60Z',P[0])
 // 弓
 const d=o.pull||0;c.save();c.translate(-30,-18);c.rotate(o.a||0);ln('M-2 -46C-24 -30 -26 -10 -20 0C-26 10 -24 30 -2 46',INKA,11);ln('M-2 -46C-24 -30 -26 -10 -20 0C-26 10 -24 30 -2 46','#dfab36',6.5);ln('M-4 -40C-20 -28 -22 -10 -17 0','#fff2a4',2.4);ln(`M-2 -46L${2+d*24} 0L-2 46`,'#fff',2);if(d>.05){ln(`M${2+d*24} 0L${-34+d*16} 0`,INKA,7);ln(`M${2+d*24} 0L${-34+d*16} 0`,P[0],3.6);fl(`M${-46+d*16} 0L${-32+d*16} -8L${-32+d*16} 8Z`,'#fff')}
 grp([[ell(2+d*22,1,6,6),'#fffdf0','#cbbccc','#fff'],[ell(-18,1,6,6),'#fffdf0','#cbbccc','#fff']],1.8);c.restore();c.restore()
}
const twinE=[{},{}],arrowE=[{},{},{}]
function twinArt(b){
 const S=f=>sights.find(s=>s.f===f),one=(f,e,cl,flip)=>{const s=S(f),down=b.mode==='down'&&!f.of,pull=s?clamp(s.t/s.d,0,1):['cross','duo','arain'].includes(b.mode)?.35+.35*Math.sin(b.mt*14):0;let a=s?s.a:Math.atan2(A.y-54-f.y,A.x-f.x);a=flip?-a:a-Math.PI;a=flip?Math.atan2(Math.sin(a),Math.cos(a)):Math.atan2(Math.sin(a),Math.cos(a))
  if(b.mode==='arain')a=1.2;a=clamp(a,-1.3,1.3);sprite(e,f.x,f.y+(b.mode==='down'&&!f.of?20:0),330,330,165,165,14,(f.hit>0)+b.mode+cl+(pull>.8),()=>archerArt(0,18,1.12,f.t+cl,{c:cl,hit:f.hit>0,rage:b.hp<b.max*.45,pull,a:flip?a:a,flip,rot:down?-1.15+Math.sin(T*22)*.03:b.mode==='stun'&&!f.of?Math.sin(T*9)*.16:b.dead?b.t0*(flip?.5:.9):b.mode==='ram'&&!f.of?-.25*Math.min(1,b.mt*2):b.mode==='dash'&&!f.of?-.5:0}))}
 one(b.mate,twinE[1],1-b.side,true);one(b,twinE[0],b.side,false)
}
function arrowArt(b){c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy,b.vx));fl('M-40 -3.5L6 -3.5L6 -11L25 0L6 11L6 3.5L-40 3.5Z',INKC);fl('M-38 -1.8L8 -1.8L8 -7.5L21 0L8 7.5L8 1.8L-38 1.8Z',HUE[b.c]);fl('M-10 -1.6L8 -1.6L8 -4L17 0L8 4L8 1.6L-10 1.6Z','#fff');fl('M-42 -9L-26 -2V2L-42 9L-36 0Z',HUE[b.c]);c.restore()}
