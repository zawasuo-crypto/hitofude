// 福引所。13が天界への旅行券を当てる場面
const PC=palOf({H:'#51425c',L:'#75627f',W:'#ffffff',w:'#d6c6de',R:'#e8443a',S:'#ffe0c4',s:'#eab08f',D:'#4a2430',M:'#c23a2b',c:'#f59a86',Y:'#ffd24a'})
const HEADC=[
'.....HHHHHHH......',
'...HHLLHHHHHHH....',
'..HHLLHHHHHHHHH...',
'..HHHHHHHHHHHHH...',
'..WWWWWRRWWWWWW...',
'..wwwwwRRwwwwww...',
'..HHSSSSSSSSSHH...',
'..HSSSSSSSSSSSH...',
'..HSSDDSSSDDSSH...',
'..SSDSSDSDSSDSS...',
'..SSSSSSSSSSSSS...',
'..sScSSSSSSScSs...',
'...SSSDDDDDSSS....',
'....SSSMMMSSS.....',
'.....sSSSSSs......']
const HEADE=HEADC.map((r,i)=>i===8?'..HSDDSSSSSDDSH...':i===9?'..SSDYSSSSSYDSS...':i===11?'..sSSSSSSSSSSSs...':i===13?'....SSSSSSSSS.....':r)
// 青ざめて、目が点になった顔
const HEADS=HEADC.map((r,i)=>i===8?'..HSSWWSSSWWSSH...':i===9?'..SSSWDSSSDWSSS...':i===11?'..sSSSSSSSSSSSs...':i===12?'...SSSSMMMSSSS....':i===13?'....SSSMMMSSS.....':r),PCS={...PC,S:rgb('#d5dcf0'),s:rgb('#9aa8cc'),c:rgb('#d5dcf0')}
const KC={red:C3('#e8443a','#a3161f','#ff6e55'),wht:C3('#fff8f4','#d6c6de','#ffffff'),skin:C3('#ffe0c4','#eab08f','#fff0e0'),bell:C3('#ffd24a','#bf7f1c','#fff2a4')}
const ringP=(t,y,r,C)=>part(()=>{for(let i=0;i<40;i++){const a=i*TAU/40;bar(t([Math.cos(a)*r,y+Math.sin(a)*r*.32]),t([Math.cos(a)*r,y+Math.sin(a)*r*.32]),1.6,1.6,C)}})
// 福引係：はっぴと鉢巻き。最後だけ、頭の上に輪が出る
function pClerk(o){
 const t=frame({},20),b=o.up?-2:0,arm=(s,h)=>{const [e,q]=ik(s,h,5,5,s[0]<0?-1:1);part(()=>{bar(t(s),t(e),5,5.4,KC.red);bar(t(e),t(q),4.4,3.2,KC.skin)});return q}
 if(o.halo)ringP(t,-42,8,KC.bell)
 part(()=>bar(t([0,-9]),t([0,-19+b]),13,11,KC.red));part(()=>{bar(t([-3,-21+b]),t([-1,-4]),2,2,KC.wht);bar(t([3,-21+b]),t([1,-4]),2,2,KC.wht)})
 const w=o.up?Math.sin(performance.now()/38)*2.4:0;arm([-5,-19+b],o.crank?o.crank:o.up?[-10,-13]:[-7,-11]);const h=arm([5,-19+b],o.up?[11+w,-30]:[7,-11])
 if(o.up)part(()=>{bar(t([h[0],h[1]]),t([h[0]+w*.5,h[1]-4]),1.6,1.6,KC.wht);bar(t([h[0]+w*.5,h[1]-4]),t([h[0]+w,h[1]-9]),2,6.4,KC.bell)})
 const q=t([.5,-28+b]);part(()=>stamp(o.halo?HEADE:o.fear?HEADS:HEADC,o.fear?PCS:PC,q[0]+(o.shake||0),q[1]))
}
// 想像の中の天使たち
const ANG=[['#5fa6dc','#5d6488','#c8f4ff'],['#ffd24a','#bf7f1c','#fff2a4'],['#b79ad0','#7a65a0','#e6dce8']].map(([a,b,d])=>({hd:{...PF,...palOf({R:a,r:b,L:d,D:b})},hr:C3(a,b,d)}))
function pAngel(o,A){
 const n=performance.now()/1000,f=Math.sin(n*5+o.i),t=frame({turn:o.turn},20);ringP(t,-41,6,KC.bell);wingP(t,-2,-19,17,1,f*.2,KC.wht,false)
 part(()=>{bar(t([-5,-31]),t([-8+f*.6,-15]),6,5,A.hr);bar(t([-8+f*.6,-15]),t([-7+f*1.4,-6]),5,2,A.hr)})
 part(()=>poly([[-3.6,-21],[3.6,-21],[7,-2],[-7,-2]].map(t),KC.wht,(x,y)=>KC.wht[(x+y*2+400)%9<2?1:0]));part(()=>bar(t([-3.4,-14]),t([3.6,-14]),1.8,1.8,K.gold))
 const [e,q]=ik([3,-19],[10,-19+f],4.6,4.6,1);part(()=>{bar(t([3,-19]),t(e),3,3,KC.skin);bar(t(e),t(q),3,3,KC.skin)})
 if(o.i===1)part(()=>{bar(t([q[0]+2,q[1]]),t([q[0]+2,q[1]-6]),1.4,1.4,K.gold);for(const a of [-.7,-.35,0,.35,.7])bar(t([q[0]+2,q[1]-5]),t([q[0]+2+Math.sin(a+f*.3)*9,q[1]-5-Math.cos(a+f*.3)*9]),2,3.4,KC.red)})
 else part(()=>{bar(t([q[0]-1,q[1]-2]),t([q[0]+6,q[1]-2]),1.6,1.6,K.gold);bar(t([q[0]+2.5,q[1]-3]),t([q[0]+2.5,q[1]-6]),4,3,o.i?KC.bell:KC.red)})
 const h=t([1.2,-28.6]);part(()=>stamp(HEADF,A.hd,h[0],h[1],0,t.flip))
}
// 背景。eve は夕方の色
function fairSky(W,H,u,eve){
 // 空と商店街
 if(eve){for(const [y,col] of [[1,'#5e4784'],[.72,'#c08fc0'],[.52,'#e58a8c'],[.3,'#ffb596']])box4(0,-H*y,W,H*y,col)}else box4(0,-H,W,H,'#c8f4ff');for(const [x,y,r] of [[.12,.8,7],[.2,.78,9],[.62,.9,6],[.7,.88,8]]){c.fillStyle=eve?'#ffd8c8':'#ffffff';c.beginPath();c.arc(((x*W+T*.8)%(W+30))-12,-H*y,r,0,TAU);c.fill()}
 for(let i=0,x=-4;x<W;i++){const w=19+i*7%8,h=34+i*11%14;box4(x,-h,w,h,['#fde3d0','#e6dce8','#ffd8c8','#fff2a4'][i%4]);box4(x,-h,w,2,['#c98670','#9a83b8','#c23a2b','#a8681c'][i%4]);for(let q=0;q<2;q++)box4(x+3+q*8,-h+6,5,6,'#5fa6dc');box4(x+1,-14,w-2,14,'#8d6f75');for(let q=0;q<w-2;q+=4)box4(x+1+q,-18,4,4+(q/4&1),q/4&1?'#ffffff':['#5fa6dc','#e8443a','#ffc53a'][i%3]);x+=w}
 box4(0,0,W,VH/u,'#e0aa96');box4(0,0,W,1.4,'#c98670');for(let r=0;r<9;r++)for(let i=-1;i<W/16+1;i++)box4(i*16+(r&1)*8,4+r*7,15,.7,'#c98670')
 for(let i=0;i<W/6;i++){const y=-H+10+Math.sin(i/(W/6)*Math.PI*2)**2*4;c.fillStyle=['#e8443a','#ffd24a','#5fa6dc','#ffffff'][i%4];c.beginPath();c.moveTo(i*6,y);c.lineTo(i*6+5,y);c.lineTo(i*6+2.5,y+6+Math.sin(T*4+i)*.5);c.fill()}
}
const fairRear=X=>{box4(X-22,-46,50,46,'#8e1a22');box4(X-20,-46,46,46,'#c23a2b');for(let i=0;i<4;i++)box4(X-17+i*11,-41,8,5,['#ffd24a','#ffffff','#8fe6dc','#ffffff'][i]);}
function fairStall(spin){
 box4(-24,-15,54,15,'#a3161f');box4(-24,-15,54,2.4,'#fff8f4');for(let i=0;i<6;i++)box4(-24+i*9,-12.6,4.5,12.6,'#e8443a');box4(-24,-1,54,1,'#6b1c22')
 box4(-25,-60,2,46,'#8a4a1c');box4(29,-60,2,46,'#8a4a1c');for(let i=0;i<10;i++){const q=i&1;box4(-27+i*6,-62,6,10,q?'#ffffff':'#e8443a');c.fillStyle=q?'#ffffff':'#e8443a';c.beginPath();c.arc(-24+i*6,-52,3,0,Math.PI);c.fill()}
 // 抽選器
 c.save();c.translate(-12,-25);c.fillStyle='#8a4a1c';c.fillRect(-7,6,14,4);c.fillRect(-1.5,0,3,9);c.rotate(spin);const oct=r=>{c.beginPath();for(let i=0;i<8;i++)c.lineTo(Math.cos((i+.5)*TAU/8)*r,Math.sin((i+.5)*TAU/8)*r);c.fill()};c.fillStyle='#4a1020';oct(9.6);c.fillStyle='#dfab36';oct(8.6);c.fillStyle='#fff2a4';oct(6);c.fillStyle='#dfab36';oct(4.8);c.fillStyle='#8a4a1c';c.fillRect(-1,-1,9,2);c.fillRect(6.4,-2.4,2,4);c.restore()
}
const fE={k:{},m:{},d:{},a:[{},{},{}]};let fCl,fCl2
const box4=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
function fair(g){
 const s=story,at=a=>s.q.findIndex(l=>l[4]===a),past=a=>s.i>=at(a),on=a=>s.act===a,end=past('trap'),won=past('win'),z=Math.max(1,Math.round(VH*.27/PX/52)),u=z*PX,Y=VH*.55,W=VW/u,H=Y/u
 cam={x:0,y:0};DT=g;loBegin();camF=0;c.save();c.translate(0,Y);c.scale(u,u)
 fairSky(W,H,u)
 // 福引の屋台
 const X=W*.68;fairRear(X);c.restore()
 if(end){c.fillStyle='rgba(28,14,40,'+.78*Math.min(1,s.t*3+(s.i>at('trap')?1:0))+')';c.fillRect(0,0,VW,VH)}
 const spin=on('spin')?s.t*9:0,cr=[-11+Math.cos(spin)*3,-24+Math.sin(spin)*3];doll(fE.k,(X+12)*u,Y,14,''+on('win')+end+on('spin'),()=>pClerk({up:on('win'),halo:end,crank:on('spin')&&cr}),z)
 c.save();c.translate(X*u,Y);c.scale(u,u);fairStall(spin)
 if(won||on('spin')&&s.t>1.15){const k=won?1:clamp((s.t-1.15)/.4,0,1),bx=-15-k*6,by=-17.4-Math.abs(Math.sin(k*Math.PI*2))*(1-k)*6;c.fillStyle='#8a4a1c';c.beginPath();c.arc(bx,by,2.6,0,TAU);c.fill();c.fillStyle='#ffd24a';c.beginPath();c.arc(bx,by,2,0,TAU);c.fill();c.fillStyle='#ffffff';c.fillRect(bx-1,by-1.2,1,1);if(won&&!end){const r=5+Math.sin(T*8)*1.6;c.fillStyle='#fff3b8';for(let i=0;i<4;i++){const a=i*TAU/4+T;c.fillRect(bx+Math.cos(a)*r-.4,by+Math.sin(a)*r-.4,.9,.9)}}}
 c.restore();if(!past('dream')||past('go'))txt('大福引',(X+2)*u,Y-64*u,Math.min(9*u,46),'#ffd24a')
 // 13：最後は、旅行券を手に画面の外へ走り去る
 if(!end){const run=on('run'),away=past('walk')&&!past('more'),step=on('walk')||on('lure')&&s.n<s.text.indexOf('ハーレム')+2;if(on('walk')&&s.t<g*2)s.px=0;if(step)s.px=Math.min(12,(s.px||0)+g*7);if(on('lure')&&!step&&s.stop!==s.i){s.stop=s.i;s.st=s.t;snd.play('fuku','stop')}
  const jolt=on('lure')&&!step?Math.max(0,1-(s.t-s.st)*5)*2*u:0,hop=(on('no')||on('go')||on('home'))&&s.t<.5?Math.abs(Math.sin(s.t*TAU*2))*5*u:0,x=(W*.25-(past('walk')?s.px||0:0))*u+(run?ease(clamp(s.t/.9,0,1))*VW*1.1:0);if(run)for(let i=0;i<6;i++){const k=(s.t*2.4+i*.17)%1;c.globalAlpha=1-k;box4(x-(12+i*7)*u-k*20,Y-(2+k*6)*u,u*2.4*(1-k)+PX,u*2.4*(1-k)+PX,'#fff8f4')}c.globalAlpha=1
  doll(fE.m,x,Y+3*u-hop-jolt,12,''+run+away+step,d=>p13({cloth:fCl??=new Cloth(3,5,4.4),dt:d,wind:run?[-2500,1000]:[-300,900],turn:away?-1:1,pose:run?runPose(T*13):step?runPose(T*7):POSE.stand}),z)}
 if(on('win'))for(let i=0;i<46;i++){const k=(s.t*.55+i*.0217*3)%1;if(s.t*.55<k-.15)continue;const q=PX*2;box4(((i*73.7)%VW+Math.sin(T*3+i)*14)/PX|0?Math.round(((i*73.7)%VW+Math.sin(T*3+i)*14)/PX)*PX:0,Math.round(k*Y/PX)*PX,q,i&1?q:PX,['#e8443a','#ffd24a','#5fa6dc','#ffffff','#8fe6dc'][i%5])}
 if(past('dream')&&!past('go')){ // もわもわ広がる想像
  const k=on('dream')?ease(clamp(s.t/.7,0,1)):1,cx=VW/2,cy=Math.max(Y-52*u-52*PX,62*PX*.62),R=[[-150,14,62],[-88,-34,66],[0,-48,76],[88,-34,66],[150,14,62],[-84,48,58],[0,54,66],[84,48,58]],lx0=(W*.25-(s.px||0))*u
  for(const [grow,col] of [[7,'#d9849c'],[0,'#ffd8c8'],[-12,'#fff8f4']]){c.fillStyle=col==='#d9849c'?'#ff6e55':col;c.beginPath();for(const [x,y,r] of R){const q=Math.max(0,(r+grow+Math.sin(T*2+x)*4)*k);c.moveTo(cx+x*k+q,cy+y*k);c.arc(cx+x*k,cy+y*k,q,0,TAU)}for(const [n,r] of [[.3,16],[.62,10]]){const x=mix(cx-70,lx0+20,n),y=mix(cy+90,Y-46*u,n),q=Math.max(0,(r+grow*.6)*k);c.moveTo(x+q,y);c.arc(x,y,q,0,TAU)}c.fill()}
  if(k>.85){const f=cy+62;for(const [i,x,tn] of [[0,-132,1],[1,-66,1],[2,122,-1]])doll(fE.a[i],cx+x,f+(i===1?-16:0)+Math.sin(T*3+i*2)*3,8,'',()=>pAngel({i,turn:tn},ANG[i]));doll(fE.d,cx+22,f+4,8,'',d=>p13({cloth:fCl2??=new Cloth(3,5,4.4),dt:d,wind:[-300,900],pose:POSE.stand}))
   for(let i=0;i<7;i++){const q=(T*.35+i*.143)%1,x=cx+Math.sin(i*2.4)*150,y=cy+60-q*140,w=PX*2;c.globalAlpha=Math.min(1,(1-q)*3);c.fillStyle='#ff6e55';for(const [a,b,d] of [[-1.5,-1,1],[.5,-1,1],[-1.5,0,3],[-.5,1,1]])c.fillRect(Math.round((x+a*w)/PX)*PX,Math.round((y+b*w)/PX)*PX,d*w,w)}c.globalAlpha=1}}
 loEnd(main)
}
