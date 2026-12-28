// 六つ目のステージ：天の頂。天の目に効くのは、ノーツ追撃のあとのファーストの斬撃だけ。攻撃を3回弾くとスタンし、その追撃に入る
const WAVE6=[
 {tip:'最後の道。光も鐘も鋸も、線で返せ',f:[W1('eye',.84,170,'beam'),W1('saw',1.08,330,.62)]},
 {f:[W1('eye',.86,150,'toll'),W1('eye',.62,360,'bow'),W1('eye',.12,390,'beam'),...swarm(4)]},
 {low:1,f:[W1('eye',.86,190,'spiral'),W1('saw',1.08,410,.5),W1('knight',1.1,0),W1('knight',1.35,0)]},
 {pow:1,f:[W1('eye',.78,280,'big',{big:1}),W1('eye',.12,390,'toll'),W1('saw',1.2,180,.84),...swarm(6,60,70)]},
 {low:1,f:[W1('eye',.86,150,'beam'),W1('eye',.62,340,'toll'),W1('eye',.4,430,'rain'),W1('saw',1.08,330,.72)]},
 {pow:1,f:[W1('eye',.78,300,'big',{big:1}),W1('eye',.5,430,'beam'),W1('saw',1.08,190,.84),W1('saw',1.3,410,.5),...swarm(4,60,90)]},
 {pow:3,f:[W1('eye',.78,300,'big',{big:1}),W1('eye',.86,150,'beam'),W1('eye',.12,400,'toll'),W1('eye',.5,430,'bow'),W1('saw',1.08,330,.66),W1('knight',1.1,0),W1('knight',1.4,0),...swarm(5,60,80)]}
]
const HV={order:['fan','gaze','eyes','ram','spiral','eyes','gaze','low','ram'],show:5/*最初に、弾かれる様子を見せる秒*/,need:3/*スタンまでに弾く回数*/,gap:.45/*続けて数えない秒*/,brk:.5/*スタンから追撃まで*/,say:1.5,long:300/*最後の一閃に要るなぞりの長さ*/,out:.32,black:.16,open:.4/*とどめの場面へ切り替わる暗転*/,gaze:[.3,1.05,2.05,2.6],eyes:[[.05,.42],[.55,.6],[.94,.46],[.04,.14],[.3,.62],[.8,.1],[.12,.56]]}
const hvTalk=k=>unseen(k)||AFTER&&LIVE.includes(k)
// 13の攻撃は弾かれる
function hvBlock(b,by){
 if(b.mode==='end'||b.mode==='in'||by==='back'||A.atk&&A.atk.k==='counter')return;if(!(T-(b.bt||0)<.1)){b.bt=T;b.no=b.no||T;snd.play('ping');const a=Math.atan2(A.y-54-b.y,A.x-b.x),x=b.x+Math.cos(a)*108,y=b.y+Math.sin(a)*108;b.ba=a;fx.push({k:'ring',x,y,t:0,d:.22,r:70,col:'#d58ae0'},{k:'x',x,y,t:0,d:.18,a:a+1.57});burst(x,y,6,['#5a2266','#8f5fb0','#d58ae0'],260,5)
  for(const s of [-1,1]){const q=a+s*rnd(.7,1.2),v=rnd(520,760);parts.push({x,y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,r:6,col:'#ffb52e',t:0,life:.4})}}
}
// 天の目の攻撃を線で弾いた：一本の線で一つたまる
function hvGuard(L){
 const b=boss;if(!b||!b.hv||b.dead||b.hold||L.hv||b.brk||/^(in|stun|down|end)$/.test(b.mode)||T-(b.gt||0)<HV.gap)return
 L.hv=1;b.gt=T;b.gd=(b.gd||0)+1;b.gl=1;snd.play('mark',3+b.gd*3);if(b.gd<HV.need)return
 b.brk=1;b.mode='stun';b.mt=0;balls=[];rays=[];lows=[];A.safe=Math.max(A.safe,1.2);snd.play('boss',4);buzz(50);freeze=.12;shake=Math.max(shake,.9);zoom=Math.max(zoom,1.12);fx.push({k:'ring',x:b.x,y:b.y,t:0,d:.45,r:320,col:'#ffd24a'},{k:'ring',x:b.x,y:b.y,t:0,d:.3,r:180,col:'#fff'});burst(b.x,b.y,34,['#ffd24a','#fff','#fff2a4'],460,6)
}
function hvStep(g){
 const b=boss;if(!b||!b.hv||b.dead)return
 b.lid=(b.lid||0)+((b.mode==='stun'||b.mode==='down'?.62:b.mode==='end'?.3:Math.sin(b.t*1.1)>.985?1:0)-(b.lid||0))*Math.min(1,g*14)
 // 体力がなくなったら、その場で暗転して、とどめの場面へ
 if(b.hp<=1&&b.mode!=='end'){b.mode='end';b.mt=0;b.et=0;b.hold=0;b.brk=0;A.atk=null;A.auto=9;A.rot=0;zoomTo=1;trace=null;snd.slow(false);talk=null;balls=[];rays=[];lows=[];shots=[];foes.forEach(f=>{f.dead=1});snd.play('boss',4);shake=.9;flash=.25;freeze=.12;return}
 b.gl=Math.max(0,(b.gl||0)-g*4);if(b.hold){b.gd=0;b.brk=0;return}
 if(b.brk){A.safe=Math.max(A.safe,.5);if(b.mt>HV.brk&&!cut&&!(A.atk&&A.atk.k!=='slash')||b.mt>5){const p=pow,j=stat.just;counter(b);pow=p;stat.just=j}return}
 const calmNow=A.mode==='ground'&&!(A.atk&&A.atk.k!=='slash')&&!cut&&!(trace&&trace.move)
 if(b.mode==='end'){
  // とどめ：暗転 → 場面が変わる → 銃で浮かせる → ファーストに任せる → 一閃
  A.safe=Math.max(A.safe,.5);A.auto=9;b.et+=g;const D=$('dark');if(!A.sc){D.style.opacity=Math.min(1,b.et/HV.out);if(b.et<HV.out+HV.black)return
   A.sc=1;b.et=0;foes=[];lines=[];shots=[];parts=[];fx=[];cut=null;A.atk=null;A.mode='ground';A.y=A.vy=0;A.vx=RUN;b.x=A.x+125;b.y=-190;cam.y=-VH*.68;F.x=A.x-60;F.y=-170;zoom=zoomTo=1;D.style.opacity=0;D.getAnimations().forEach(a=>a.cancel());D.animate([{opacity:1},{opacity:0}],{duration:HV.open*1000,easing:'ease-out'});return}
  b.x+=(A.x+125-b.x)*Math.min(1,g*4)+cam.d;b.y+=(-190+Math.sin(b.t*30)*2-b.y)*Math.min(1,g*4)
  if(b.et>HV.open+.15){lines=[];b.hold=99;b.hit=0;A.mode='air';A.vx=A.vy=0;A.atk={k:'counter',f:b,B:true,t:.8,d:1.12,bx:A.x,asked:1,hit:new Set(),pop:{t:0,st:9,n:0,l:[],vy:0,a:-.6}}}
  return}
 // 最初の会話までは攻めてこない。13の攻撃が弾かれ続けるのを見せる
 if(!b.said&&b.mode==='move'){if(!hvTalk('h6'))b.said=1;else{b.mt=Math.min(b.mt,.4);if(b.t>9)b.no??=T-HV.show}}
 if(b.no&&!b.said&&T-b.no>HV.show&&calmNow){b.said=1;if(hvTalk('h6')){tell(['h6'],()=>{setState('play');snd.slow(false);A.safe=Math.max(A.safe,.8)});return}}
 if(!b.half&&b.hp<b.max*.5&&b.mode==='move'&&calmNow&&!balls.length&&!rays.length&&!lows.length){b.half=1;if(hvTalk('m6'))tell(['m6'],()=>{setState('play');snd.slow(false);snd.play('warn');A.safe=Math.max(A.safe,.8)})}
}
// 任せたあとの一閃：なぞれ！が出てから、天の目を通る線を一本
function hvLast(K){K.tag={one:1,t:0,hits:0,run:0,last:-9,tr:[],mk:[],on:false,kx:0,ky:0};say(['任せたぜ','\u2588\u2588\u2588\u2588\u2588'],HV.say,true);snd.play('launch');trace=null;snd.slow(true)}
function hvOne(K,p,q){const b=K.f;b.hold=0;A.atk=null;A.mode='ground';A.y=0;A.vx=RUN;zoomTo=1;snd.slow(false);talk=null;hvCut(b,{pts:[p,q]})}
// 天使の光の斬撃
function hvCut(b,l){
 const end=b.mode==='end',P=l?l.pts:[{x:b.x-150,y:b.y+110},{x:b.x+150,y:b.y-110}],p=P[0],q=P.at(-1),a=Math.atan2(q.y-p.y,q.x-p.x);if(l){l.hp=0;lines=lines.filter(v=>v!==l)}
 F.sw=.36;b.sq=1;b.cuts=(b.cuts||[]).filter(c=>c.t<.45);b.cuts.push({t:0,a,big:end});snd.play('slash',2);snd.play('cut',9);buzz(30);shake=Math.max(shake,end?1.2:.5);freeze=end?.22:.07;zoom=Math.max(zoom,end?1.25:1.08)
 fx.push({k:'x',x:b.x,y:b.y,t:0,d:.28,a},{k:'ring',x:b.x,y:b.y,t:0,d:.35,r:end?420:180,col:'#ffd24a'});burst(b.x,b.y,end?50:22,['#ffd24a','#fff','#fff2a4'],end?620:380,6)
 flash=.35;b.hp=0;bossDown()
}
function hvRay(b,m,eye){rays.push({f:b,m,eye,t:0,X:A.x+4-cam.x,Y:A.y-54,pr:true});snd.play('mark',5)}
function hvBoss(b,g,go,next,rage,hx,by){
 if(b.mode==='gaze'){go(hx,-225,3);const n=rage?4:3;if(b.k2<n&&b.mt>HV.gaze[b.k2]){b.k2++;b.sq=.6;hvRay(b,[])}if(b.mt>HV.gaze[n-1]+RAY.d+.5)next();return true}
 if(b.mode==='eyes'){go(hx,-265);const n=rage?5:4,s=rage?.62:.72;if(b.k2<n&&b.mt>.3+b.k2*s){const q=HV.eyes[(b.n*3+b.k2++)%7];hvRay(b,[[q[0]*VW,-q[1]*VH]],1)}if(b.mt>.3+n*s+RAY.d)next();return true}
 return b.mode==='end'
}
// ---- 絵
function hvEye(k,t,o={}){ // 目玉ひとつ
 c.save();c.scale(k,k);const l=o.lid||0;grp([[D('M-64 0C-40 -46 40 -46 64 0C40 46 -40 46 -64 0Z'),o.hit?'#fff':'#fffdf0','#e6dce8','#fff']],3);c.save();c.clip(D('M-62 0C-39 -43 39 -43 62 0C39 43 -39 43 -62 0Z'))
 const a=o.a??Math.PI,x=Math.cos(a)*18,y=Math.sin(a)*11;fl(ell(x,y,30,30),INKC);fl(ell(x,y,27,27),o.rage?'#ff2a3a':'#ffc53a');fl(ell(x,y,20,20),o.rage?'#8e1a22':'#bf7f1c');for(let i=0;i<8;i++){c.save();c.translate(x,y);c.rotate(i*TAU/8+t*.6);fl('M0 -26L3 -14L-3 -14Z','#fff2a4');c.restore()}fl(ell(x,y,8,14),'#1a0a1c');fl(ell(x-8,y-9,5,5),'#fff')
 if(l>.02){fl(`M-70 -50H70V${-46+l*46}C40 ${-40+l*62} -40 ${-40+l*62} -70 ${-46+l*46}Z`,'#dfab36');ln(`M-70 ${-46+l*46}C-40 ${-40+l*62} 40 ${-40+l*62} 70 ${-46+l*46}`,INKC,5);fl(`M-70 50H70V${46-l*40}C40 ${40-l*46} -40 ${40-l*46} -70 ${46-l*40}Z`,'#ecc452');ln(`M-70 ${46-l*40}C-40 ${40-l*46} 40 ${40-l*46} 70 ${46-l*40}`,INKC,5)}
 c.restore();ln('M-64 0C-40 -46 40 -46 64 0',INKC,9);ln('M-64 0C-40 -46 40 -46 64 0','#ffd24a',4.4);ln('M-64 0C-40 46 40 46 64 0',INKC,8);ln('M-64 0C-40 46 40 46 64 0','#dfab36',3.6);c.restore()
}
function hvArt(b){
 const R=b.hp<b.max*.5||b.dead,t=b.t,h=b.hit>0,a=b.a13??Math.PI,W=['#fffaf4','#cbbccc','#ffe672','#dfab36','#ffffff','#e6dce8'];c.translate(0,Math.sin(t*2)*4)
 for(const [r,s,y] of [[-.75,.86,-20],[.05,.72,4],[.8,.58,26]])for(const q of [-1,1]){c.save();c.scale(q,1);c.translate(36,y);c.rotate(r+Math.sin(t*3+r*2)*.09);c.scale(-s,s);wingArt(Math.sin(t*3+r)*.6,q<0,W);c.restore()}
 const ring=(w,hh,rot,n,sp)=>{c.save();c.rotate(rot);const d=ell(0,0,w,hh);ln(d,INKC,12);ln(d,R?'#ff9a2e':'#ffd24a',7);ln(d,'#fff2a4',2);for(let i=0;i<n;i++){const u=i*TAU/n+t*sp,x=Math.cos(u)*w,y=Math.sin(u)*hh;fl(ell(x,y,9,7),INKC);fl(ell(x,y,7,5),'#fff');fl(ell(x-1.5,y,3,3.6),R?'#ff2a3a':'#2b2560')}c.restore()}
 ring(98,34,.5+Math.sin(t*.7)*.12,6,.8);ring(98,34,-.5-Math.sin(t*.7)*.12,6,-.8)
 hvEye(1,t,{a,lid:b.lid,hit:h,rage:R});grp([[D('M0 -84L9 -62L0 -46L-9 -62Z'),'#ffd24a','#a8681c','#fff2a4'],[D('M0 84L8 64L0 46L-8 64Z'),'#ffd24a','#a8681c','#fff2a4']],2.4)
 if(R)ln('M-30 -30L-18 -14L-26 4M34 -24L24 -8L36 10','#8e1a22',3)
}
const hvE={}
function hvBossArt(b){
 b.a13=Math.atan2(A.y-54-b.y,A.x-b.x);
 sprite(hvE,b.x,b.y,440,400,220,200,14,(b.hit>0)+b.mode+(b.lid>.9),()=>{c.save();c.rotate(b.mode==='down'?.5+Math.sin(T*22)*.03:b.mode==='stun'||b.mode==='end'?Math.sin(T*9)*.1:b.dead?b.t0*.5:b.mode==='ram'?.2*Math.min(1,b.mt*1.6):0);c.scale(.95,.95);hvArt(b);c.restore()})
 // 闇の力を弾く光の壁。当たった向きに一瞬だけ見える
 {const k=(T-(b.bt??-9))/.28;if(k<1&&b.mode!=='end')for(const [w,col] of [[15,INKC],[10,'#8f5fb0'],[6,'#d58ae0'],[2.4,'#fff']]){c.beginPath();c.arc(b.x,b.y,112,b.ba-.85,b.ba+.85);c.lineWidth=w*(1-k*.7);c.strokeStyle=col;c.stroke()}}
 for(const s of b.cuts||[]){s.t+=DT;const k=s.t/.45;if(k>=1)continue;const L=(s.big?420:150)*ease(Math.min(1,k*3)),w=(s.big?34:15)*(1-k);c.save();c.translate(b.x,b.y);c.rotate(s.a);for(const [q,col] of [[1.5,INKC],[1.2,'#dfab36'],[.8,'#ffd24a'],[.4,'#fff']]){c.fillStyle=col;c.beginPath();c.moveTo(-L,0);c.quadraticCurveTo(0,-w*q,L,0);c.quadraticCurveTo(0,w*q,-L,0);c.fill()}c.restore()}
}
// とどめの場面：闇の中、天の目の後ろに光の輪。白い羽が降る
function hvScene(){
 const X=cam.x,Y=cam.y,x=X+VW*.6,y=Y+VH*.36,q=c.createLinearGradient(0,Y,0,Y+VH*.7);q.addColorStop(0,'#120a0e');q.addColorStop(.6,'#3c0f24');q.addColorStop(1,'#8e1a22');c.fillStyle=q;c.fillRect(X-60,Y-60,VW+120,VH+120)
 c.save();c.translate(x,y);for(let i=0;i<14;i++){c.save();c.rotate(i*TAU/14+T*.12);c.fillStyle=i&1?'#4a1020':'#6b1c22';c.beginPath();c.moveTo(0,0);c.lineTo(900,-64);c.lineTo(900,64);c.fill();c.restore()}
 for(const [r,w,k] of [[214,16,'#a8681c'],[214,8,'#ffd24a'],[184,3,'#fff2a4']]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}
 for(let i=0;i<12;i++){c.save();c.rotate(i*TAU/12-T*.2);fl('M0 -252L9 -226L0 -212L-9 -226Z','#ffd24a');c.restore()}c.restore()
 for(let i=0;i<16;i++){const u=(T*.13+i*.0937)%1,fx=X+((i*83)%VW)+Math.sin(T*1.6+i)*26,fy=Y+u*VH*.72;c.save();c.translate(fx,fy);c.rotate(Math.sin(T*1.6+i)*.9);fl('M-11 0C-4 -6 6 -5 12 0C6 4 -4 5 -11 0Z',i%3?'#ffffff':'#ffe672');c.restore()}
}
// 空に開く、たくさんの目
function hvBack(){
 if(STAGE!==5)return;if(A.sc){hvScene();return}for(let i=0;i<7;i++){const w=VW+140,u=(((i*97-cam.x*.12)%w)+w)%w-70,x=cam.x+u,y=cam.y+[.1,.3,.17,.4,.24,.07,.35][i]*VH,q=(T*.5+i*1.7)%4,l=q<.18?1-Math.abs(q-.09)/.09:0,a=Math.atan2(A.y-54-y,A.x-x);c.save();c.globalAlpha=.55;c.translate(x,y);c.scale(1,Math.max(.08,1-l));const k=[.4,.28,.34,.24,.3,.22,.36][i];c.scale(k,k);fl('M-64 0C-40 -46 40 -46 64 0C40 46 -40 46 -64 0Z','#8f5fb0');fl('M-54 0C-34 -36 34 -36 54 0C34 36 -34 36 -54 0Z','#2b2560');fl(ell(Math.cos(a)*16,Math.sin(a)*9,20,20),'#ffd24a');fl(ell(Math.cos(a)*18,Math.sin(a)*10,8,12),'#1c0e28');c.restore()}
}
