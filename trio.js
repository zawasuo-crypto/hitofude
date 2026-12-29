// 三連突進：三体が順番に突っ込んでくる。短い線を合わせるたびに 一体目は斬り落として踏みつける、二体目は腹に拳を入れて浮かせてから打ち上げる、三体目は鎌でひっかけ、一回転した勢いで敵の群れへ放り投げる
const TRI={aim:1.25/*構え*/,fly:.5/*飛ぶ秒*/,beat:1/*次が来るまで*/,gap:[0,.3,.55]/*踏みつけと打ち上げを見せる分、遅らせる*/,pow:.34,upper:[.1,.46]/*腹に当たる・打ち上げる*/,throw:[.14,1.2]/*ひっかける・放す*/,hook:122/*鎌の先までの長さ*/,far:13/*柄のうしろを持つ分*/,stomp:[.05,.12,.64,.42]/*斬る・地面に落ちる・踏む・跳び上がる（落ちてから跳ぶまでが間）*/,stop:[.2,.24,.2,.34,.26,.13]/*当たった時に止まる秒：斬り・打ち上げ・放す瞬間・爆発・踏みつけ・腹*/,r:200/*突っ込んだ時の爆発*/,dmg:30}
let trio=null,pins=[]
// ボウリングのピンのように、丸ごと回りながら四方へ弾け飛ぶ。x,y はぶつかった所
function pinOff(f,x,y,i){const a=Math.atan2(mid(f)-y,f.x-x),far=hyp(f.x-x,mid(f)-y)>8,s=i&1?1:-1;pins.push({t:0,vx:(far?Math.cos(a)*330:0)+s*rnd(90,330),vy:-rnd(430,760)+(far?Math.sin(a)*160:0),vr:s*rnd(11,19),f:{...f,e:{},y:mid(f)+(f.k==='knight'?50:0),down:1,hit:0,sq:0,hop:0,rt:f.rt||0,rush:null,tfly:null,grab:null}})}
function pinStep(g){for(const p of pins){const f=p.f;p.t+=g;p.vy+=1250*g;f.x+=cam.d+p.vx*g;f.y+=p.vy*g;f.rt+=p.vr*g;f.t+=g;if(f.y>-24&&p.vy>0){f.y=-24;p.vy*=-.55;p.vx*=.8;if(!p.b){p.b=1;snd.play('ping');fx.push({k:'dust',x:f.x,y:0,t:0,d:.35})}}
 if(f.x>cam.x+VW-26&&p.vx>0||f.x<cam.x+26&&p.vx<0){p.vx*=-.8;p.vr*=-1;f.x=clamp(f.x,cam.x+26,cam.x+VW-26);fx.push({k:'x',x:f.x,y:f.y,t:0,d:.2,a:.7})}
 if(Math.random()<g*40)parts.push({x:f.x,y:f.y,vx:0,vy:0,r:5,col:Math.random()<.5?'#fff':'#ffd24a',t:0,life:.3})}
 pins=pins.filter(p=>{if(p.t<1.25)return true;burst(p.f.x,p.f.y,10,['#fff','#ffd24a'],260,5);return false})}
const triStart=q=>{trio={q,t:0};q.forEach((f,i)=>{f.tri=i;f.low=null;f.rush={st:'aim',t:0}});duty=q[0];snd.play('warn')}
// 投げ終わるまでは、ほかの敵は手を出さない
const triOn=()=>trio||A.atk&&A.atk.k==='trio'
// 三連の間、小さい敵の群れは右側で待つ
const triHold=f=>f.x>A.x+130&&f.x<cam.x+VW*.92&&(triOn()||foes.some(q=>q.p==='sword'&&!q.lone&&!busy(q)))
const triLive=f=>f.tri!=null&&!busy(f)&&!f.tfly&&foes.includes(f)
function triStep(g){
 pinStep(g);const R=trio;if(!R)return;R.t+=g;const l=R.q.filter(triLive);duty=l[0]||null
 if(!l.length){trio=null;duty=null;rest=REST*1.4}
}
// 構えて並び、自分の番が来たら飛び込む
function triMove(f,g,bx,by){
 const R=f.rush,i=f.tri,go=TRI.aim+i*TRI.beat+TRI.gap[i],l=trio?trio.q.filter(triLive):[],first=l[0]===f,w=go-(trio?trio.t:0)
 if(w>0){const k=Math.min(1,g*6),n=l.indexOf(f),up=[165,255,340][n]*Math.min(1,VH/800),b=first?clamp(1-w/.5,0,1):0;f.x+=(cam.x+VW*(.8-n*.02)+b*22-f.x)*k;f.y+=(-up-b*10+Math.sin(T*5+i)*5-f.y)*k;R.eta=first?w+TRI.fly*.72:null;R.st='aim'}
 else{if(R.st==='aim'){R.st='fly';R.t=0;R.vx=(bx-f.x)/TRI.fly;R.vy=(by-f.y)/TRI.fly;snd.play('sweep')}R.t+=g;f.x+=R.vx*g;f.y=Math.min(-22,f.y+R.vy*g);R.eta=TRI.fly*.72-R.t;f.sq=.5;if(Math.random()<g*80)parts.push({x:f.x+rnd(-16,16),y:f.y+rnd(-16,16),vx:-R.vx*.15,vy:0,r:5,col:Math.random()<.5?'#ff2a3a':'#ffd24a',t:0,life:.3})
  if(R.t>TRI.fly+.3||f.x<cam.x-30){f.rush=null;f.tri=null;f.soft=1.4;f.lone=1}}
}
// 線が合った
function triHit(f){
 const n=f.tri+1;stat.just=(stat.just||0)+1;pow=Math.min(POW,pow+TRI.pow);A.mode='ground';A.y=0;A.line=null;A.leap=false;A.gunT=0;A.spin=0;A.rot=0;A.safe=Math.max(A.safe,.45);A.auto=.6;A.nb=T+[1.8,2,2.5][n-1]/*決めている間は点滅しない*/;clearBalls(1e4);f.rush=null;f.hop=f.kb=0;f.rt=0
 const K=A.atk={k:'trio',c:'t'+n,n,t:0,d:[1.02,1.5,1.76][n-1],f};snd.play('parry');snd.play('mark',2+n*3);buzz([20,20,50]);freeze=[.03,.04,.03][n-1];shake=.6;J.lines=.35;zoomTo=n===3?1.14:1.06
 fx.push({k:'ring',x:f.x-16,y:f.y,t:0,d:.3,r:170,col:'#ffd24a'},{k:'ring',x:f.x-16,y:f.y,t:0,d:.22,r:100,col:'#fff'});burst(f.x-16,f.y,18,['#ffd24a','#fff'],360,5)
 if(n===1)snd.play('scythe',0);{f.grab=K;f.x=A.x+66;f.y=-60}
}
const triStop=i=>{freeze=TRI.stop[i];if(i<2)J.slow=Math.max(J.slow,.14)}/*止めた後、少しゆっくり動き出す*/
function triAtk(K,g){
 const f=K.f,o=(x,y)=>{f.x=A.x+x;f.y=y};A.safe=Math.max(A.safe,.3)
 // 斬り落とす → 跳び上がる → 踏みつける
 if(K.n===1&&K.hit!==2){const [s,l,p]=TRI.stomp,t=K.t;f.hit=Math.max(0,f.hit-g)
  if(t<s)o(70,-60)
  else{if(!K.hit){K.hit=1;f.hit=.03;fx.push({k:'x',x:f.x,y:f.y,t:0,d:.3,a:1.2},{k:'ring',x:f.x,y:f.y,t:0,d:.32,r:180,col:'#ff4a4a'});snd.play('cut',4);triStop(0);zoom=1.2;shake=1;burst(f.x,f.y,24,['#ff6a57','#fff','#ffd24a'],460,6)}
   const u=clamp((t-s)/(l-s),0,1);if(!K.st){o(mix(70,64,u),mix(-60,-20,u*u)-(u<1?0:Math.sin(clamp((t-l)/.2,0,1)*Math.PI)*12));f.rt=mix(0,1.2,u);if(u>=1&&!K.gd){K.gd=1;f.sq=.7;shake=Math.max(shake,.7);snd.play('heel');fx.push({k:'dust',x:f.x-20,y:0,t:0,d:.4},{k:'dust',x:f.x+22,y:0,t:0,d:.4});burst(f.x,-8,12,['#fff','#ffd24a'],300,5)}}
   if(t>=p){o(64,-13);f.sq=1;if(!K.st){K.st=1;f.hit=0;freeze=TRI.stop[4];J.slow=Math.max(J.slow,.14);zoom=1.26;zoomTo=1;shake=1.3;J.lines=.4;buzz([30,20,70]);snd.play('launch');snd.play('heel');snd.play('bang');fx.push({k:'ring',x:f.x,y:-14,t:.12,d:.42,r:250,col:'#ffd24a'},{k:'ring',x:f.x,y:-14,t:.12,d:.36,r:170,col:'#fff'},{k:'dust',x:f.x-62,y:0,t:0,d:.55},{k:'dust',x:f.x+66,y:0,t:0,d:.55});burst(f.x,-14,32,['#ffd24a','#fff','#ff6a57'],520,6)}
    else if(t>p+.09){K.hit=2;f.grab=null;harm(f,99,'back');f.dead=1}}}}
 // 腹に拳を一発 → 浮いた所を、拳で真上へ打ち上げる
 if(K.n===2&&!K.hit){const [b,h]=TRI.upper,t=K.t;f.hit=Math.max(0,f.hit-g)
  if(t<b)o(mix(66,76,t/b),-60)
  else{const u=clamp((t-b)/(h-b),0,1),v=1-(1-u)**2;o(mix(80,74,u),mix(-60,-98,v));f.rt=mix(.35,-.3,u);if(!K.bl){K.bl=1;f.sq=1;f.hit=.03;freeze=TRI.stop[5];zoom=1.15;shake=.8;buzz(35);snd.play('heel');fx.push({k:'x',x:f.x-20,y:f.y,t:0,d:.22,a:1.57},{k:'ring',x:f.x-10,y:f.y,t:.08,d:.34,r:130,col:'#fff'},{k:'dust',x:A.x-20,y:0,t:0,d:.35});burst(f.x-16,f.y,14,['#fff','#ffd24a'],360,5)}
   if(t>=h){K.hit=1;f.grab=null;f.sq=1;f.tfly={k:'up',t:0,vx:70,vy:-1500,hit:new Set([f])};snd.play('heel');snd.play('launch');triStop(1);zoom=1.24;shake=1.1;buzz([20,20,60]);J.lines=.4;fx.push({k:'ring',x:f.x,y:f.y+16,t:.1,d:.42,r:230,col:'#ffd24a'},{k:'ring',x:f.x,y:f.y+16,t:.1,d:.34,r:150,col:'#fff'},{k:'dust',x:A.x-20,y:0,t:0,d:.45},{k:'dust',x:A.x+66,y:0,t:0,d:.45});burst(f.x,f.y+14,24,['#ffd24a','#fff','#ff6a57'],480,6)}}}
 if(K.n===2&&K.t>=.74&&!K.dr){K.dr=1;snd.play('scythe',1)}if(K.n===2&&K.t>=.86&&!K.ln){K.ln=1;fx.push({k:'dust',x:A.x-10,y:0,t:0,d:.35},{k:'dust',x:A.x+20,y:0,t:0,d:.35})}
 if(K.n===3&&!K.hit){const [a,e]=TRI.throw,t=K.t,L=TRI.hook
  if(t<a)o(mix(66,L,t/a),mix(-60,-54,t/a))
  else{if(!K.hk){K.hk=1;freeze=.16;zoom=1.16;shake=.8;snd.play('heel');snd.play('sweep');buzz(40);fx.push({k:'x',x:f.x,y:f.y,t:0,d:.24,a:-.7},{k:'ring',x:f.x,y:f.y,t:0,d:.28,r:130,col:'#fff'});burst(f.x,f.y,16,['#fff','#ffd24a'],340,5)}
   // 重そうにゆっくり動き出し、どんどん速くなって一回転。先に奥を通り、手前を回る間に持ち上がり、右上へ抜ける所で放す
   const u=Math.min(1,(t-a)/(e-a)),q=K.q=(u*.12+u**7.5*.88)*TAU,up=ease(clamp((q-Math.PI)/Math.PI,0,1));o(Math.cos(q)*L+4,-54-Math.sin(q)*L*.34-up*34);f.rt=-.5*Math.cos(q)-up*.5;K.fr=Math.sin(q)<0
   if(q>Math.PI*(K.w||.6)){K.w=(K.w||.6)+1;snd.play('scythe',K.w&1)}for(let i=0;i<(u>.8?6:1);i++)parts.push({x:f.x+rnd(-14,14),y:f.y+rnd(-14,14),vx:0,vy:0,r:6,col:i?'#ff2a3a':'#fff',t:0,life:.24})}
  if(t>=e){K.hit=1;K.fr=0;f.grab=null;f.sq=1;const l=targets().filter(z=>z!==f&&z.tri==null&&z.x<cam.x+VW+20&&z.x>A.x);f.tfly={k:'shot',t:0,vx:1,vy:0,hit:new Set([f]),to:l.length?l.map(z=>[l.filter(p=>hyp(p.x-z.x,mid(p)-mid(z))<TRI.r).length+(z.k==='boss'?9:0),z]).sort((x,y)=>y[0]-x[0])[0][1]:null}
   triStop(2);zoom=1.26;zoomTo=1;shake=1;J.lines=.45;buzz([40,20,60]);snd.play('launch');snd.play('sweep');snd.play('heel');fx.push({k:'ring',x:f.x,y:f.y,t:0,d:.36,r:240,col:'#ffd24a'},{k:'ring',x:f.x,y:f.y,t:0,d:.26,r:140,col:'#fff'},{k:'dust',x:A.x-26,y:0,t:0,d:.5},{k:'dust',x:A.x+26,y:0,t:0,d:.45});burst(f.x,f.y,28,['#ffd24a','#fff','#ff6a57'],460,6)}}
}
// 打ち上げられた敵と、放り投げられた敵
function triFly(f,g){
 const S=f.tfly;S.t+=g;f.t+=g;if(f.hit>0)f.hit-=g;f.x+=cam.d;f.rt+=g*(S.k==='up'?30:24)
 if(Math.random()<g*110)parts.push({x:f.x+rnd(-14,14),y:f.y+rnd(-14,14),vx:-S.vx*.12,vy:-S.vy*.12,r:7,col:['#ff9a2e','#fff3b8','#ffd24a'][Math.random()*3|0],t:0,life:.36})
 if(S.k==='shot'){const e=S.to,on=e&&!e.dead,X=on?e.x:f.x+500,Y=on?mid(e):f.y-90,d=hyp(X-f.x,Y-f.y),v=860;S.vx=(X-f.x)/d*v;S.vy=(Y-f.y)/d*v;f.x+=S.vx*g;f.y+=S.vy*g;(S.tr??=[]).push([f.x,f.y]);if(S.tr.length>26)S.tr.shift();for(const p of S.tr)p[0]+=cam.d;if(on?d<v*g+44:f.x>cam.x+VW-40||S.t>.9)triBoom(f);return}
 f.x+=S.vx*g;f.y+=S.vy*g;(S.tr??=[]).push([f.x,f.y]);if(S.tr.length>20)S.tr.shift();for(const p of S.tr)p[0]+=cam.d;for(const e of targets())if(e!==f&&e.tri==null&&!S.hit.has(e)&&hyp(e.x-f.x,mid(e)-f.y)<62){S.hit.add(e);e.sq=1;fx.push({k:'x',x:e.x,y:mid(e),t:0,d:.22,a:.6});harm(e,14,'back')}
 if(f.x>cam.x+VW-14||f.y<cam.y+20){const x=Math.min(f.x,cam.x+VW-24);fx.push({k:'ring',x,y:f.y,t:0,d:.35,r:150,col:'#fff'},{k:'x',x,y:f.y,t:0,d:.3,a:.8},{k:'x',x,y:f.y,t:0,d:.3,a:-.8});f.x=x;harm(f,99,'back');f.dead=1}
}
function triBoom(f){
 const x=f.x,y=f.y;J.cool=0;jImpact(x,y,.45);if(!calm)J.imp=.18;zoom=1.3;zoomTo=1;shake=1.4;flash=.06;buzz([60,30,120]);snd.play('bang');snd.play('boss',6)
 for(const [r,d,col] of [[340,.5,'#ff4a4a'],[250,.42,'#ffd24a'],[150,.3,'#fff']])fx.push({k:'ring',x,y,t:0,d,r,col});burst(x,y,46,['#ff6a57','#fff','#ffd24a','#ff9a2e'],620,7)
 let n=0;harm(f,99,'back');f.dead=1;pinOff(f,x,y,n++);for(const e of targets()){const d=hyp(e.x-x,mid(e)-y);if(e===f||e.tri!=null||d>TRI.r+(e.k==='boss'?60:0))continue;e.sq=1;e.kb=520;e.hop=.45;fx.push({k:'x',x:e.x,y:mid(e),t:0,d:.28,a:rnd(-1,1)});harm(e,e.k==='boss'?16:TRI.dmg,'back');if(e.dead&&e.k!=='boss')pinOff(e,x,y,n++)}triStop(3);J.slow=Math.max(J.slow,.3);snd.play('ping')
}
// 放り投げた敵が引く、光の帯
function triArt(){for(const p of pins)foeArt(p.f);for(const f of foes){const l=f.tfly&&f.tfly.tr;if(!l||l.length<2)continue;for(const [w,col] of [[52,"#ff2a3a"],[34,"#ffd24a"],[16,"#fff"]])for(let i=1;i<l.length;i++){const k=i/l.length;c.globalAlpha=.75*k;c.strokeStyle=col;c.lineWidth=w*k;c.lineCap='round';c.beginPath();c.moveTo(...l[i-1]);c.lineTo(...l[i]);c.stroke()}c.globalAlpha=1}}

// 二体目の形：引く・腹へ突く・沈む・打ち上げる・跳び上がる・着地して鎌を構える（そのまま三体目をひっかける）。F は拳の位置
const TRIU=[[0,60,.1,-.1,.8,0,-.6,-1,0,2,0,0],[.06,56,-.12,0,1.05,0,-.6,-1.1,-7,1,-12,0],[.1,50,.52,-.32,1.35,.15,-1.05,-1.25,11.5,1,20,0],[.2,50,.55,-.32,1.36,.15,-1.05,-1.25,11.5,1,22,0],[.32,38,.6,.05,1.4,-.1,-.6,-1.5,-4,8,28,0],[.41,37,.62,.1,1.42,-.1,-.62,-1.52,-5,8,28,0],[.46,84,-.24,.36,.5,-1.1,-.25,-.35,10,-7,34,-12],[.64,84,-.3,.4,.6,-1.3,-.2,-.3,10,-7.5,36,-46],[.72,78,-.15,.2,.7,-1,-.3,-.7,2,-4,30,-42],[.86,48,.04,-.12,1.2,-.05,-.85,-1.25,0,0,0,0],[9,48,.04,-.12,1.2,-.05,-.85,-1.25,0,0,0,0]]
function triPose(t){let i=0;while(i<TRIU.length-2&&t>=TRIU[i+1][0])i++;const a=TRIU[i],b=TRIU[i+1],u=1-(1-clamp((t-a[0])/(b[0]-a[0]),0,1))**2,v=k=>mix(a[k],b[k],u);return{h:v(1),lean:v(2),head:v(3),lf:[v(4),v(5)],lb:[v(6),v(7)],F:[v(8),v(9)],dx:v(10),dy:v(11)}}
// 空飛ぶ剣士。面ごとに羽・兜・色を、その面の敵にそろえる。左向き。st：0 待つ 1 振りかぶる 2 突っ込む 3 やられる
const SWD=[null,
 {helm:R5.blue,face:R5.ivory,body:R5.ivory,cape:R5.pink,limb:R5.blue,blade:R5.blade,hilt:R5.gold,wing(s,f,h){seraph(s,s<0?4:8,-6,-.25-f*.4,.86,h,s<0)},top(h){const H=ell(2,-52,16,5,.12);ln(H,INKA,8);ln(H,'#ffc53a',4.400)}},
 {helm:R5.gold,face:R5.gold,body:R5.ivory,cape:R5.red,limb:R5.gold,blade:R5.gold,hilt:R5.blood,wing(s,f,h){seraph(s,s<0?4:8,-6,-.25-f*.4,.8,h,s<0)},top(h){part5(D('M-6 -42C-7 -54 11 -54 10 -42L5 -40C5 -47 -1 -47 -1 -40Z'),R5.gold,2,-46,9,null,h,2.400)}},
 {helm:R5.steel,face:R5.steel,body:R5.steel,cape:R5.teal,limb:R5.steel,blade:R5.ice,hilt:R5.steel,wing(s,f,h){for(let i=0;i<4;i++){c.save();c.scale(s,1);c.translate(12,-4);c.rotate(-1+i*.45-f*(.3-i*.05));shard5([62,60,46,32][i],[10,10,9,8][i],s<0?['#2c8c94','#5fa6dc','#7fe3ff','#c8f4ff','#fff']:R5.ice,h);c.restore()}},top(h){for(const [x,r,L] of [[-10,-2,18],[0,-1.57,28],[10,-1.1,22]]){c.save();c.translate(x,-36);c.rotate(r);shard5(L,6,R5.ice,h);c.restore()}}},
 {helm:R5.red,face:R5.red,body:R5.flesh,cape:R5.dark,limb:R5.wood,blade:R5.blade,hilt:R5.steel,wing(s,f,h){batWing(s,f,R5.wood,h)},top(h){for(const s of [-1,1])part5(D(`M${s*9} -36C${s*20} -40 ${s*25} -48 ${s*22} -60C${s*14} -54 ${s*5} -48 ${s*2} -40Z`),R5.steel,s*14,-46,12,null,h,2.400)}},
 {helm:R5.ivory,face:R5.ivory,body:R5.ivory,cape:R5.red,limb:R5.gold,blade:R5.gold,hilt:R5.gold,wing(s,f,h){seraph(s,s<0?4:8,-8,-.45-f*.4,.98,h,s<0);seraph(s,s<0?4:8,0,.35-f*.25,.6,h,s<0)},top(h){const H=ell(2,-52,20,6,.1);ln(H,INKA,8);ln(H,'#ffc53a',4.400)}}]
const swordPose=f=>f.ko||f.grab||f.tfly||f.fling||f.vac||f.lift||f.down||f.doom>0?3:f.rush?f.rush.st==='fly'?2:f.rush.eta!=null&&f.rush.eta<1.1?1:0:0
function swordArt(t,o={}){
 const K=SWD[Math.max(1,STAGE)],h=o.hit,st=o.st||0,f=Math.sin(t*(st===1?16:9)),w=i=>Math.sin(t*8-i*.9)*4;c.save();c.translate(2,-f*3);if(st===2)c.rotate(-.5);if(st===1)c.rotate(.16)
 K.wing(-1,f,h);K.wing(1,f,h)
 // マントと足は後ろへなびく
 part5(D(`M2 -12C20 -12 30 0 ${40+w(1)} ${8+w(1)}L${56+w(2)} ${18+w(2)}L${43+w(2)} ${20+w(2)}L${50+w(3)} ${32+w(3)}L${34+w(2)} ${27+w(2)}L18 26L0 18Z`),K.cape,24,8,32,null,h,2.800)
 for(const [x,y,r] of [[10,20,-.62],[0,23,-.34]]){c.save();c.translate(x,y);c.rotate(r+f*.08);part5(D('M-6 -5H7L6 11H-5Z'),K.limb,1,3,11,null,h,2.400);part5(D('M-6 9H7L8 23H-13L-9 16Z'),K.limb,0,16,11,null,h,2.400);c.restore()}
 part5(D('M-17 -8C-19 8 -14 20 -10 25H15C20 14 21 4 18 -10Z'),K.body,2,6,22,null,h,2.800);if(!h){fl('M-12 17H18V23H-11Z','#bf7f1c');fl('M-2 -4L4 3L-1 13L-7 3Z','#ff2a3a')}
 // 兜
 K.top(h);part5(D('M-22 -14C-26 -32 -16 -44 1 -44C19 -44 27 -31 23 -12C12 -5 -12 -4 -22 -14Z'),K.helm,2,-26,25,null,h,2.800);if(K.face!==K.helm)part5(D('M-23 -27C-16 -35 3 -34 8 -26C9 -14 1 -6 -9 -6C-19 -9 -24 -16 -23 -27Z'),K.face,-7,-20,17,null,h,2.400)
 if(!h){fl('M-24 -26L10 -23L6 -14L-22 -16Z',INKA);fl('M-21 -23L-10 -21.500L-11 -17L-20 -17.500Z','#ff2a3a');fl('M-5 -21L5 -20L3 -16.500L-5 -17Z','#ff2a3a');fl('M-19 -21.500L-14 -21L-15 -19L-19 -19Z','#ffd24a')}
 // 剣を持つ腕。待つ：斜め上へ構える　振りかぶる：頭の後ろ　突っ込む：前へ突き出す
 const [hx,hy,r]=[[-20,10,-.42],[22,-16,.95],[-30,2,-1.14],[14,20,2.3]][st],R=r+f*(st?.03:.07);ln(`M8 -4L${hx} ${hy}`,INKA,14);ln(`M8 -4L${hx} ${hy}`,h?'#fff':K.limb[2],8.500);part5(ell(9,-5,9,8),K.limb,9,-5,10,null,h,2.400)
 c.save();c.translate(hx,hy);c.rotate(R);const L=st===2?74:62;part5(D(`M-7 -8L-6.500 ${-L+12}L0 ${-L}L6.500 ${-L+12}L7 -8Z`),K.blade,2,-L*.55,L*.6,null,h,2.600);if(!h)ln(`M-1 -13V${-L+15}`,K.blade[1],2.400);part5(D('M-14 -8L-11 -13H11L14 -8L10 -3H-10Z'),K.hilt,2,-8,13,null,h,2.200);ln('M0 -3V9',INKA,8);ln('M0 -3V9','#8a4a1c',4);part5(ell(0,2,6,6),K.limb,0,2,7,null,h,2.200);c.restore()
 c.restore()}
