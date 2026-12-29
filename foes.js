// 高品質版ザコ。立体の影（5段階）、反射光、骨と膜のある羽、なびく尾
const R5={vio:['#1c0e28','#3d2350','#5e3d8c','#8f5fb0','#d58ae0'],hide:['#120a0e','#2a1b46','#45307a','#7a4c9e','#a77fc8'],steel:['#1c0e28','#2c2f4c','#5d6488','#7b84ac','#cdd6f4'],gold:['#5e3230','#8a4a1c','#bf7f1c','#ffc53a','#fff2a4'],bone:['#5b484e','#8d6f75','#cbbccc','#e6dce8','#ffffff'],red:['#33262a','#4a1020','#8e1a22','#c23a2b','#ff6e55'],ice:['#1d5f70','#2c8c94','#5fa6dc','#7fe3ff','#ffffff'],ivory:['#8d6f75','#d9b9cf','#fff3e2','#fff8f4','#ffffff']}
// 立体塗り：光は右上から。左下のふちに反射光
function vol(p,R,x,y,r,rim,hit){if(hit){fl(p,'#fff');return}const g=c.createRadialGradient(x+r*.42,y-r*.55,0,x+r*.1,y-r*.12,r*1.22);[[0,4],[.2,4],[.2,3],[.46,3],[.46,2],[.74,2],[.74,1],[.93,1],[.93,0],[1,0]].forEach(([k,i])=>g.addColorStop(k,R[i]));c.fillStyle=g;c.fill(p);if(rim){c.save();c.clip(p);c.fillStyle=rim;c.fill(off(p,2.6,-2.4),'evenodd');c.restore()}}
function inkAll(ps,w=2.6,col=INKA){c.lineJoin=c.lineCap='round';c.strokeStyle=col;c.lineWidth=w*2;for(const p of ps)c.stroke(p)}
const part5=(p,R,x,y,r,rim,h,w=2.6)=>{inkAll([p],w);vol(p,R,x,y,r,rim,h)}
// 骨と膜の羽。f：-1 振り下ろし 〜 1 振り上げ
function batWing(s,f,R,h){
 c.save();c.scale(s,1);const Q=(a,b)=>[a,b],W=Q(24+f*3,-20-f*13),T=[Q(74-Math.abs(f)*8,-30-f*30),Q(76-Math.abs(f)*5,-2-f*22),Q(58,17-f*12),Q(35,24-f*4)]
 const m=`M8 -8L${W}L${T[0]}Q${mix(T[0][0],W[0],.42)} ${mix(T[1][1],W[1],.3)} ${T[1]}Q${mix(T[1][0],W[0],.4)} ${mix(T[2][1],W[1],.24)} ${T[2]}Q${mix(T[2][0],W[0],.34)} ${mix(T[3][1],W[1],.2)} ${T[3]}Q24 8 9 12Z`,p=D(m)
 inkAll([p],2.8);const g=c.createLinearGradient(W[0],W[1]-10,W[0]+20,T[2][1]+10);[[0,3],[.3,3],[.3,2],[.62,2],[.62,1],[1,1]].forEach(([k,i])=>g.addColorStop(k,s<0?R[Math.max(0,i-1)]:R[i]));c.fillStyle=h?'#fff':g;c.fill(p)
 if(!h){for(const t of T){const b=D(`M${W}L${t}`);ln(b,R[0],6);ln(b,s<0?R[3]:R[4],2.6)}ln(D(`M8 -6L${W}`),INKA,10);ln(D(`M8 -6L${W}`),s<0?R[2]:R[3],5.4);fl(D(`M${W[0]-4} ${W[1]}L${W[0]-1} ${W[1]-13}L${W[0]+5} ${W[1]-1}Z`),'#fff3e2')}
 c.restore()
}
// 先の細い尾
const lash=(x,y,n,len,a,t,k,w)=>{const q=[],W=[];for(let i=0;i<n;i++){q.push([x,y]);W.push(Math.max(.8,w*(1-i/(n-.4))));a+=Math.sin(t*5-i*.9+k)*.2;x+=Math.cos(a)*len;y+=Math.sin(a)*len}return tube(q,W)}
const glow5=(x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'c0');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function iris5(x,y,r,C){fl(ell(x,y,r,r*1.04),INKA);fl(ell(x,y,r*.86,r*.9),C[0]);fl(ell(x+r*.08,y-r*.06,r*.66,r*.7),C[1]);fl(ell(x+r*.12,y-r*.1,r*.42,r*.48),C[2]);fl(ell(x,y,r*.2,r*.72),INKA);fl(ell(x+r*.4,y-r*.42,r*.24,r*.24),'#fff')}
const MOB5=[]
MOB5[0]={
 eye(t,o){const h=o.hit,f=Math.sin(t*9),a=o.a??Math.PI,R=R5.hide;c.save();c.translate(0,-f*3)
  for(const [x,k,l,w] of [[14,.4,8.5,4.6],[-9,2,7,4],[3,1.1,10,5.6]]){const p=lash(x,18,6,l,1.15,t,k,w);part5(p,R5.vio,x+8,30,26,null,h,2.4)}
  batWing(-1,f,R5.vio,h);batWing(1,f,R5.vio,h)
  const B=ell(0,0,29,28);part5(B,R,0,0,29,'#8f5fb0',h,3)
  // まぶたの棘
  for(const [x,y,r,l] of [[-19,-19,-.75,13],[-7,-26,-.25,17],[8,-26,.25,17],[20,-18,.8,13]]){c.save();c.translate(x,y);c.rotate(r);part5(D(`M-5 4L0 ${-l}L5 4Z`),R5.bone,1,-3,9,null,h,2.2);c.restore()}
  const E=D('M-26 1C-19 -17 15 -18 25 -1C19 19 -17 21 -26 1Z');fl(E,h?'#fff':INKA);const S=D('M-23 1C-16 -13 13 -14 22 -1C16 15 -14 17 -23 1Z');c.save();c.clip(S);vol(ell(0,0,26,20),['#8d6f75','#d9b9cf','#ffd8c8','#fff3e2','#fff'],0,0,25,null,h);if(!h){ln('M23 -3L13 -6M22 4L14 8M-20 9L-13 6M9 14L7 9','#e8443a',2.6);iris5(-2+Math.cos(a)*7,1+Math.sin(a)*6,13,['#8e1a22','#ff2a3a','#ff9a2e'])}fl('M-30 -14H30V-9C14 -13 -14 -13 -30 -4Z','#4a1020');c.restore()
  // 下まぶたの牙
  for(const [x,y] of [[-13,14],[-3,18],[8,16]])fl(`M${x-3.4} ${y-2}L${x} ${y+8}L${x+3.4} ${y-2}Z`,'#fff3e2')
  if(o.charge)ln(ell(0,0,34+o.charge*8),'rgba(255,90,60,'+o.charge+')',4);c.restore()},
 soul(t,h){c.save();c.translate(0,Math.sin(t*6)*2);glow5(8,0,60,'#7fe3ff')
  const T=(k,y,l,w)=>{const a=Math.sin(t*9+k)*6,b=Math.sin(t*9+k-1.2)*10;return `C${20} ${y-w} ${24+l*.4} ${y-w+a} ${26+l} ${y+b}C${24+l*.4} ${y+w*.6+a} 18 ${y+w} 10 ${y+w}`}
  const F=(k,s)=>D(`M${-22*s} ${2*s}C${-26*s} ${-24*s} ${-4*s} ${-32*s} ${10*s} ${-24*s}${T(0+k,-20*s,34*s,9*s)}${T(1.7+k,-3*s,50*s,10*s)}${T(3.1+k,14*s,32*s,9*s)}C${4*s} ${32*s} ${-20*s} ${26*s} ${-22*s} ${2*s}Z`)
  inkAll([F(0,1)],2.6,'#1c0e28');fl(F(0,1),h?'#fff':'#1d5f70');fl(F(.5,.84),h?'#fff':'#5fa6dc');fl(F(1,.66),h?'#fff':'#7fe3ff');fl(F(1.6,.46),h?'#fff':'#c8f4ff')
  // 前へ伸びる骨の手
  for(const [y,k] of [[14,0],[5,1.4]]){const q=Math.sin(t*7+k)*2,X=-26,Y=y+6+q;ln(`M-8 ${y+4}L${X+4} ${Y}`,INKA,8);ln(`M-8 ${y+4}L${X+4} ${Y}`,'#e6dce8',3.4);for(const d of [-.5,0,.5]){ln(`M${X+4} ${Y}L${X-8+Math.abs(d)*3} ${Y+d*13}`,INKA,6);ln(`M${X+4} ${Y}L${X-8+Math.abs(d)*3} ${Y+d*13}`,'#fff8f4',2.6)}}
  // 髑髏
  const J=3+Math.max(0,Math.sin(t*8))*5;part5(D(`M-15 ${6+J}L6 ${5+J}L3 ${15+J}L-11 ${15+J}Z`),R5.bone,-4,8+J,12,null,h,2.4);fl(`M-14 5H5V${8+J}H-13Z`,'#120a0e')
  part5(D('M-21 -5C-23 -24 -8 -30 3 -26C14 -23 16 -8 10 1L6 9L-15 9L-17 3C-20 2 -21 -1 -21 -5Z'),R5.bone,-4,-10,22,'#7fe3ff',h,2.6)
  if(!h){fl('M-19 -9C-15 -14 -9 -13 -8 -7C-9 -1 -15 1 -18 -2Z','#120a0e');fl('M-3 -9C1 -14 8 -13 8 -7C7 0 0 1 -3 -3Z','#120a0e');fl(ell(-14,-5,3.2,3.2),'#ff2a3a');fl(ell(2,-5.4,3.2,3.2),'#ff2a3a');fl(ell(-14.5,-5.6,1.4,1.4),'#ffd24a');fl(ell(1.5,-6,1.4,1.4),'#ffd24a');fl('M-8 0L-5.4 5L-10.4 5Z','#120a0e')}for(const x of [-13,-8,-3,2])fl(`M${x} 7H${x+3.4}V11H${x}Z`,'#fff');c.restore()},
 knight(t,h){const s=Math.sin(t*5),b=Math.abs(s)*2.4;c.save()
  // 背のマント：裾が裂けてなびく
  const w=i=>Math.sin(t*6-i*.8)*4;const M=D(`M2 -92C22 -92 34 -74 38 -50C41 -34 ${46+w(1)} -20 ${50+w(2)} -8L${40+w(2)} -14L${38+w(3)} 0L${29+w(2)} -10L${23+w(3)} 2L16 -10L8 -4L4 -40Z`);c.translate(0,-b);part5(M,R5.red,20,-52,44,null,h,2.8);ln(`M20 -78C28 -56 28 -34 ${34+w(2)} -14M10 -70C16 -48 14 -28 18 -12`,'#33262a',3)
  c.translate(0,b);// 脚
  for(const [x,q,far] of [[10,s,1],[-8,-s,0]]){const X=x+q*6,Y=-Math.max(0,q)*4;const S=far?['#120a0e','#1c0e28','#2c2f4c','#3a3f62','#5d6488']:R5.steel;part5(D(`M${x-7} -42L${x+8} -42L${X+7} ${-16+Y}L${X-6} ${-16+Y}Z`),S,x,-32,18,null,h,2.4);part5(D(`M${X-7} ${-21+Y}L${X+8} ${-21+Y}L${X+7} ${-4+Y}L${X+8} ${1+Y}L${X-15} ${1+Y}L${X-12} ${-5+Y}L${X-6} ${-7+Y}Z`),S,X-2,-9+Y,15,null,h,2.4);part5(ell(X-1,-20+Y,6.4,5.6),S,X-1,-20+Y,6,null,h,2)}
  c.translate(0,-b);// 剣は肩に担ぐ
  c.save();c.translate(30,-58);c.rotate(.5+s*.04);part5(D('M-7 -8L-7 -66L0 -82L7 -66L7 -8Z'),['#5d6488','#7b84ac','#cdd6f4','#d5dcf0','#fff'],3,-44,40,null,h,2.4);ln('M-1 -12V-64','#7b84ac',2.8);part5(D('M-13 -9L-10 -14L10 -14L13 -9L10 -4H-10Z'),R5.gold,2,-9,12,null,h,2.2);ln('M0 -4V9',INKA,8);ln('M0 -4V9','#8a4a1c',4);c.restore()
  // 胴
  part5(D('M-22 -82C-24 -62 -18 -48 -15 -38L18 -38C22 -50 28 -62 24 -84Z'),R5.steel,2,-64,28,null,h,2.8);if(!h){ln('M-14 -60C-4 -54 10 -54 20 -61M-12 -50C-4 -45 8 -45 17 -51','#1c0e28',2.8);fl('M0 -80L6 -72L1 -60L-4 -72Z','#ff2a3a')}part5(D('M-17 -42H20L25 -26L15 -31L10 -22L2 -30L-6 -22L-11 -31L-20 -27Z'),R5.red,2,-35,20,null,h,2.4);fl('M-17 -44H20V-39H-17Z','#bf7f1c')
  // 兜：目の隙間から赤い光
  part5(D(`M4 -112C18 -${134+w(1)} 40 -${130+w(2)} 54 -${112+w(3)}C42 -114 38 -108 40 -100C30 -106 22 -102 14 -96Z`),R5.red,26,-114,26,null,h,2.6)
  part5(D('M-19 -84C-24 -100 -16 -117 0 -120C17 -120 24 -106 20 -84C12 -78 -10 -77 -19 -84Z'),R5.steel,1,-100,22,null,h,2.8);for(const q of [1])part5(D('M-12 -112C-22 -116 -30 -126 -28 -138C-20 -132 -8 -126 -3 -119Z'),R5.bone,-16,-124,15,null,h,2.4);if(!h){fl('M-20 -103L8 -100L4 -93L-19 -94Z','#120a0e');fl('M-18 -100L-9 -99L-10 -95.5L-18 -96Z','#ff2a3a');fl('M-5 -99L3 -98L1 -95L-5 -95.5Z','#ff2a3a');ln('M-10 -92L-11 -83M-4 -91L-4 -82M3 -91L4 -83','#1c0e28',2.6);fl('M2 -120L6 -119L4 -100L0 -101Z','#cdd6f4')}
  // 肩当て
  part5(D('M8 -88C14 -98 34 -96 36 -78C36 -70 28 -66 18 -68C10 -72 6 -80 8 -88Z'),R5.steel,22,-81,16,null,h,2.6);part5(D('M28 -92L38 -106L37 -86Z'),R5.bone,35,-94,10,null,h,2.2)
  // 大盾：門の意匠
  c.translate(0,s*1.2);part5(D('M-52 -84L-33 -93L-13 -85C-10 -58 -13 -30 -32 -9C-52 -30 -55 -58 -52 -84Z'),R5.gold,-31,-54,42,null,h,3);const G=D('M-46 -79L-33 -85L-19 -79C-17 -56 -20 -35 -32 -19C-46 -35 -48 -56 -46 -79Z');vol(G,R5.hide,-32,-54,34,null,h);if(!h){c.save();c.clip(G);fl('M-60 -20L-10 -76V-66L-60 -8Z','#5e3d8c');c.restore();fl('M-43 -62C-43 -74 -22 -74 -22 -62L-25 -53L-28 -46H-37L-40 -53Z',INKA);fl('M-40.500 -61C-40 -71 -25 -71 -24.500 -61L-27 -54L-30 -48.500H-35L-38 -54Z','#e6dce8');fl(ell(-36.600,-59.500,2.900,3.400),INKA);fl(ell(-28.600,-59.500,2.900,3.400),INKA);fl(ell(-36.600,-59.500,1.400,1.600),'#ff2a3a');fl(ell(-28.600,-59.500,1.400,1.600),'#ff2a3a');fl('M-33.500 -55H-31.500V-51H-33.500Z',INKA);for(const [x,y] of [[-48,-76],[-33,-89],[-17,-77],[-46,-40],[-19,-40]])fl(ell(x,y,1.900,1.900),'#fff2a4')}c.restore()}
}
// 羽根を3段に重ねた天使の羽
function seraph(s,x,y,rot,k,h,far){c.save();c.scale(s,1);c.translate(x,y);c.rotate(rot);c.scale(k,k);const rows=[[5,62,8.5,.23,far?'#cbbccc':'#fff8f4',far?'#8d6f75':'#d9b9cf'],[4,42,8,.27,far?'#d9b9cf':'#ffffff','#cbbccc'],[3,24,7,.34,'#ffc53a','#a8681c']];const ps=[];for(const [n,L,w,d,A,B] of rows)for(let i=0;i<n;i++){const a=-.5+i*d,l=L*(1-i*.095);ps.push([a,l,w,A,B])}
 for(const [a,l,w] of ps){c.save();c.rotate(a);inkAll([D(`M2 ${-w*.7}L${l*.72} ${-w}L${l} 0L${l*.72} ${w}L2 ${w*.7}Z`)],2.4);c.restore()}for(const [a,l,w,A,B] of ps){c.save();c.rotate(a);const p=D(`M2 ${-w*.7}L${l*.72} ${-w}L${l} 0L${l*.72} ${w}L2 ${w*.7}Z`);fl(p,h?'#fff':B);fl(`M2 ${-w*.7}L${l*.72} ${-w}L${l*.94} 0L${l*.6} ${w*.25}L2 0Z`,h?'#fff':A);c.restore()}part5(D('M-3 5C-4 -12 10 -20 28 -22C24 -14 12 -8 8 4Z'),R5.gold,12,-8,16,null,h,2.200);c.restore()}
// 審判のラッパ：銀のラッパに赤い翼と旗。ベルの口を13へ向ける
function hornWing(r,k,h,far){const R=far?['#4a1020','#8e1a22']:['#8e1a22','#e8443a'],ps=[];for(let i=0;i<5;i++)ps.push([r-.62+i*.3,(58-Math.abs(i-1)*7)*k]);const F=l=>D(`M2 -5L${l*.7} -8L${l} 1L${l*.68} 8L2 5Z`)
 for(const [a,l] of ps){c.save();c.rotate(a);inkAll([F(l)],2.4);c.restore()}for(const [a,l] of ps){c.save();c.rotate(a);fl(F(l),h?'#fff':R[0]);if(!h){fl(`M2 -5L${l*.7} -8L${l*.95} 0L4 1Z`,R[1]);if(!far)ln(`M8 -3L${l*.68} -4`,'#ffb09a',2)}c.restore()}}
MOB5[5]={
 eye(t,o){const h=o.hit,f=Math.sin(t*8),a=o.a??Math.PI,q=o.charge||0,S=R5.steel;c.save();c.translate(q*5,-f*3);glow5(0,0,56,'#cdd6f4');if(Math.cos(a)>0)c.scale(-1,1);c.rotate(clamp(Math.atan2(-Math.sin(a),Math.abs(Math.cos(a))),-.9,.9))
  c.save();c.translate(16,-6);hornWing(-1.75-f*.3,.86,h,true);c.restore()
  // 旗
  const w=i=>Math.sin(t*6-i)*3,B=D(`M-8 6H30L${31+w(1)} 40L${20+w(1.5)} 33L${11+w(2)} 45L${2+w(2.5)} 33L${-9+w(3)} 40Z`);part5(B,R5.blood,14,20,26,null,h,2.6);if(!h){ln(`M-5 28L${2+w(2.5)} 26H${20+w(1.5)}L${28+w(1)} 29`,'#ffc53a',2.4);fl('M8.500 10H13.500V14H18V18H13.500V25H8.500V18H4V14H8.500Z','#ffc53a')}
  // 管：奥の輪、手前の輪、まっすぐな管
  const L=D('M34 0C52 0 52 16 34 16H-4C-18 16 -18 0 -4 0');ln(L,INKA,13);ln(L,h?'#fff':S[2],7.500);if(!h)ln(D('M36 14H-4C-13 14 -14 4 -7 1'),S[4],2.4)
  part5(D('M-46 -27C-34 -16 -20 -8 -2 -6L56 -5V5L-2 6C-20 8 -34 16 -46 27Z'),S,-14,-2,44,null,h,3);if(!h){ln('M-34 -12C-22 -5 -8 -3 52 -2.500','#ffffff',2.400)}
  for(const x of [2,24])part5(D(`M${x-3.500} -8H${x+3.500}V8H${x-3.500}Z`),R5.gold,x,0,8,null,h,2);part5(D('M54 -8L64 -10V10L54 8Z'),R5.gold,59,0,10,null,h,2.400)
  // ベルの口
  part5(ell(-46,0,12,29),R5.gold,-44,0,28,null,h,3);fl(ell(-47.500,0,8,23),INKA);if(!h){fl(ell(-46,0,5.500,17),'#4a1020');const g=.55+.2*f+q*.5;fl(ell(-46,0,3.500*g+1,13*g),q>.3?'#ff9a2e':'#c23a2b');if(q>.5)fl(ell(-46,0,2.500,8*q),'#fff2a4')}
  c.save();c.translate(18,-5);hornWing(-1.05-f*.34,1,h,false);part5(D('M-8 5C-9 -5 0 -11 9 -8C12 -2 7 5 0 7Z'),R5.gold,1,-2,10,null,h,2.200);c.restore()
  if(q)for(let i=0;i<3;i++){const r=14+((1-q)*30+i*11)%34;ln(D(`M${-58-r*.5} ${-r}Q${-68-r*.7} 0 ${-58-r*.5} ${r}`),'rgba(255,154,46,'+q*(1-i*.28)+')',3)}
  c.restore()},
 soul(t,h){c.save();c.translate(0,Math.sin(t*6)*2);glow5(0,0,50,'#ffd24a');const f=Math.sin(t*11);
  for(const [y,r,l] of [[-13,-.3,50],[13,.42,44],[0,.05,60]]){const q=r+Math.sin(t*8+y)*.09;c.save();c.translate(4,y*.6);c.rotate(q);const p=D(`M0 -9C${l*.4} -14 ${l*.75} -9 ${l} 0C${l*.75} 6 ${l*.4} 10 0 9Z`);inkAll([p],2.600);const g=c.createLinearGradient(0,-10,0,10);[[0,'#ffffff'],[.42,'#ffffff'],[.42,'#fff2a4'],[.7,'#fff2a4'],[.7,'#dfab36'],[1,'#dfab36']].forEach(z=>g.addColorStop(...z));c.fillStyle=h?'#fff':g;c.fill(p);if(!h){ln(`M4 0L${l-8} 0`,'#a8681c',2.400);ln(`M${l*.5} 0L${l*.62} -6M${l*.5} 1L${l*.62} 6`,'#a8681c',2.200)}c.restore()}
  const H=ell(-2,-25,16,5,-.12);ln(H,INKA,8);ln(H,'#ffc53a',4.600);ln(D('M-10 -28C-4 -30 6 -30 11 -27'),'#fffbd6',2.400)
  part5(D('M-22 -8C-20 -24 14 -25 17 -8C19 6 8 21 -4 25C-16 20 -23 6 -22 -8Z'),R5.ivory,-2,-3,25,'#ffc53a',h,2.800)
  if(!h){fl('M-20 -5C-14 -10 -8 -8 -6 -3C-10 1 -16 2 -20 -5Z',INKA);fl('M1 -3C4 -9 11 -10 15 -6C13 1 6 2 1 -3Z',INKA);fl(ell(-12,-4,2.800,2.800),'#ff2a3a');fl(ell(8,-4.400,2.800,2.800),'#ff2a3a');ln('M-11 1L-13 13M8 1L9 12','#c23a2b',2.600);fl('M-8 13L2 12L-3 16Z','#4a1020');ln('M3 -21L-1 -14L4 -10L1 -5','#8d6f75',2.200);fl('M-5 -20L-2 -12L-5 -8L-8 -12Z','#ffc53a')}c.restore()},
 knight(t,h){const s=Math.sin(t*5),b=Math.abs(s)*2.4;c.save();c.translate(0,-b);seraph(1,14,-78,-.52+Math.sin(t*4)*.06,1.3,h,true);seraph(1,16,-66,.12+Math.sin(t*4+.5)*.06,1,h,false);c.translate(0,b)
  for(const [x,q,far] of [[10,s,1],[-8,-s,0]]){const X=x+q*6,Y=-Math.max(0,q)*4,S=far?['#33262a','#5e3230','#8a4a1c','#a8681c','#bf7f1c']:R5.gold;part5(D(`M${x-7} -42L${x+8} -42L${X+7} ${-16+Y}L${X-6} ${-16+Y}Z`),S,x,-32,18,null,h,2.400);part5(D(`M${X-7} ${-21+Y}L${X+8} ${-21+Y}L${X+7} ${-4+Y}L${X+8} ${1+Y}L${X-15} ${1+Y}L${X-12} ${-5+Y}L${X-6} ${-7+Y}Z`),S,X-2,-9+Y,15,null,h,2.400)}
  c.translate(0,-b);// 槍
  c.save();c.translate(33,-56);c.rotate(.2+s*.03);ln('M0 44V-70',INKA,9);ln('M0 44V-70','#8a4a1c',4.600);ln('M1.500 40V-66','#dfab36',2);part5(D('M-9 -66L0 -104L9 -66L0 -58Z'),R5.ivory,2,-78,24,null,h,2.400);ln('M0 -62V-94','#cbbccc',2.400);part5(D('M-15 -60L-6 -68H6L15 -60L0 -53Z'),R5.gold,2,-61,13,null,h,2.200);c.restore()
  const w=i=>Math.sin(t*6-i*.8)*3;part5(D(`M-20 -46H20L${27+w(1)} -14L18 -18L${12+w(2)} -10L4 -18L${-6+w(2)} -10L-12 -18L${-22+w(1)} -15Z`),R5.ivory,2,-30,28,null,h,2.600);part5(D('M-5 -46H9L11 -16L3 -8L-4 -16Z'),R5.red,3,-30,18,null,h,2)
  part5(D('M-22 -82C-24 -62 -18 -50 -16 -42L19 -42C22 -50 28 -62 24 -84Z'),R5.gold,2,-64,28,null,h,2.800);if(!h){ln('M-13 -60C-4 -54 10 -54 20 -61M-12 -51C-4 -46 8 -46 17 -52','#5e3230',2.600);fl('M1 -80L8 -72L2 -62L-4 -72Z','#ff2a3a');fl('M2 -78L5 -73L2 -70Z','#ffb09a')}
  c.save();const H=ell(1,-129,21,6);ln(H,INKA,8.500);ln(H,'#ffc53a',4.800);ln(D('M-8 -133C-2 -135 8 -135 14 -133'),'#fffbd6',2.400);c.restore()
  part5(D('M-18 -84C-23 -100 -15 -117 1 -121C18 -118 23 -104 19 -84C12 -78 -10 -77 -18 -84Z'),R5.ivory,1,-100,22,null,h,2.800);if(!h){fl('M-9 -114H-4V-101H2V-96H-4V-82H-9V-96H-17V-101H-9Z',INKA);fl('M-8 -99.500H-15V-97.500H-8ZM-3 -99.500H1V-97.500H-3Z','#ff2a3a');fl('M-7.500 -111H-5.500V-84H-7.500Z','#ff2a3a')}c.save();c.translate(10,-108);c.rotate(-.5);c.scale(.5,.5);c.restore();part5(D('M9 -104C16 -120 30 -126 44 -124C40 -118 38 -116 36 -114C38 -110 32 -106 28 -106C26 -100 18 -98 12 -98Z'),R5.gold,24,-113,20,null,h,2.400)
  part5(D('M8 -88C14 -98 34 -96 36 -78C36 -70 28 -66 18 -68C10 -72 6 -80 8 -88Z'),R5.ivory,22,-81,16,'#bf7f1c',h,2.600)
  c.translate(0,s*1.200);part5(D('M-32 -98L-24 -86L-11 -84C-9 -56 -14 -28 -32 -6C-50 -28 -55 -56 -53 -84L-40 -86Z'),R5.gold,-31,-54,44,null,h,3);const G=D('M-32 -86L-18 -78C-17 -54 -20 -34 -32 -17C-46 -34 -48 -54 -46 -78Z');vol(G,R5.ivory,-32,-54,36,null,h);if(!h){ln('M-32 -84V-20','#d9b9cf',2.400);fl('M-36 -74H-28V-60H-19V-52H-28V-28L-32 -22L-36 -28V-52H-45V-60H-36Z','#8a4a1c');fl('M-34 -72H-29.500V-58H-21V-54H-29.500V-29L-32 -26L-34 -29V-54H-43V-58H-34Z','#ffc53a')}c.restore()}
}
Object.assign(R5,{blue:['#1c0e28','#2b2560','#3a5fa8','#6a9fe4','#c8f4ff'],pink:['#2a1b46','#5a2266','#8a3a94','#d58ae0','#f3b8f0'],teal:['#120a0e','#1d5f70','#2c8c94','#8fe6dc','#ffffff'],wood:['#241a1e','#5e3230','#8a4a1c','#c98670','#fde3d0'],flesh:['#4a1020','#8d6f75','#c98670','#fde3d0','#ffffff'],dark:['#120a0e','#1c0e28','#2c2f4c','#3a3f62','#5d6488'],blade:['#5d6488','#7b84ac','#cdd6f4','#d5dcf0','#ffffff'],blood:['#170b1c','#4a1020','#8e1a22','#e8443a','#ffb09a']})
const gem5=(x,y,r,h,R=R5.blood)=>{part5(D(`M${x} ${y-r*1.3}L${x+r} ${y}L${x} ${y+r*1.3}L${x-r} ${y}Z`),R,x+r*.3,y,r*1.3,null,h,2.2);fl(ell(x+r*.2,y-r*.4,r*.24,r*.24),'#fff')}
const eye5=(x,y,w,H,col='#ff2a3a',hot='#ffd24a')=>{fl(ell(x,y,w,H),col);fl(ell(x-w*.12,y-H*.1,w*.42,H*.46),hot)}
// 騎士の共通の体。左向き
function body5(K,t,h){
 const s=Math.sin(t*5),b=Math.abs(s)*2.4,w=i=>Math.sin(t*6-i*.8)*4;c.save();c.translate(0,-b);if(K.back)K.back(t,h,w);if(K.cape){part5(D(`M2 -92C22 -92 34 -74 38 -50C41 -34 ${46+w(1)} -20 ${50+w(2)} -8L${40+w(2)} -14L${38+w(3)} 0L${29+w(2)} -10L${23+w(3)} 2L16 -10L8 -4L4 -40Z`),K.cape,20,-52,44,null,h,2.8);ln(`M20 -78C28 -56 28 -34 ${34+w(2)} -14`,K.cape[0],3)}c.translate(0,b)
 for(const [x,q,far] of [[10,s,1],[-8,-s,0]]){const X=x+q*6,Y=-Math.max(0,q)*4,S=far?K.leg2:K.leg;part5(D(`M${x-7} -42L${x+8} -42L${X+7} ${-16+Y}L${X-6} ${-16+Y}Z`),S,x,-32,18,null,h,2.4);part5(D(`M${X-7} ${-21+Y}L${X+8} ${-21+Y}L${X+7} ${-4+Y}L${X+8} ${1+Y}L${X-15} ${1+Y}L${X-12} ${-5+Y}L${X-6} ${-7+Y}Z`),S,X-2,-9+Y,15,null,h,2.4)}
 c.translate(0,-b);if(K.weapon){c.save();K.weapon(t,h,s);c.restore()}
 part5(D('M-22 -82C-24 -62 -18 -48 -15 -38L18 -38C22 -50 28 -62 24 -84Z'),K.body,2,-64,28,null,h,2.8);if(!h&&K.chest)K.chest()
 if(K.skirt)part5(D(K.long?`M-18 -46H20L${27+w(1)} -8L18 -13L${12+w(2)} -4L4 -12L${-6+w(2)} -4L-12 -12L${-23+w(1)} -8Z`:'M-17 -42H20L25 -24L15 -30L10 -20L2 -29L-6 -20L-11 -30L-20 -25Z'),K.skirt,2,-32,24,null,h,2.4);if(!h){fl('M-17 -45H20V-39H-17Z',K.belt||'#bf7f1c');if(K.sash)fl('M-4 -39H8L10 -14L3 -8L-3 -14Z',K.sash)}
 K.helm(t,h,w);part5(D('M8 -88C14 -98 34 -96 36 -78C36 -70 28 -66 18 -68C10 -72 6 -80 8 -88Z'),K.pad,22,-81,16,null,h,2.6);if(K.spike)part5(D('M28 -92L38 -106L37 -86Z'),K.spike,35,-94,10,null,h,2.2);c.translate(0,s*1.2);K.shield(t,h);c.restore()
}
const visor=(x=0,y=0)=>{fl(`M${-20+x} ${-103+y}L${8+x} ${-100+y}L${4+x} ${-92+y}L${-19+x} ${-93+y}Z`,'#120a0e');fl(`M${-18+x} ${-100+y}L${-9+x} ${-99+y}L${-10+x} ${-95+y}L${-18+x} ${-95.5+y}Z`,'#ff2a3a');fl(`M${-5+x} ${-99+y}L${3+x} ${-98+y}L${1+x} ${-94.5+y}L${-5+x} ${-95+y}Z`,'#ff2a3a')}
const shard5=(L,w,R,h)=>{part5(D(`M0 ${-w*.6}L${L*.55} ${-w}L${L} 0L${L*.5} ${w}L0 ${w*.6}Z`),R,L*.6,0,L*.62,null,h,2.4);if(!h){fl(`M4 ${-w*.35}L${L*.55} ${-w*.7}L${L*.86} 0L${L*.4} 0Z`,'#ffffff');ln(`M2 1H${L*.9}`,R[1],2)}}
MOB5[1]={
 eye(t,o){const h=o.hit,f=Math.sin(t*9),p=(o.charge||0)*10;c.save();c.translate(4,-f*2.5);seraph(-1,8,0,-.05-f*.36,.84,h,true);seraph(1,12,0,-.05-f*.36,.92,h,false)
  part5(D(`M-14 14C-20 28 -10 34 -12 46C-2 40 2 46 8 40C12 34 20 30 16 14Z`),R5.ivory,2,26,22,null,h,2.4);part5(D('M-26 4C-34 -20 -14 -32 6 -40C2 -30 30 -24 27 4C25 20 12 24 0 24C-14 24 -24 18 -26 4Z'),R5.blue,2,-6,30,null,h,2.8);part5(D('M-24 2C-23 -15 10 -18 12 1C12 14 4 22 -6 23C-17 21 -24 14 -24 2Z'),R5.ivory,-6,2,20,null,h,2.4)
  if(!h){fl('M-22 -2L-9 1L-10 7C-15 9 -20 6 -22 -2Z',INKA);fl('M10 -2L-3 1L-3 7C2 9 8 6 10 -2Z',INKA);eye5(-15,3,3,3);eye5(3,3,3,3);ln('M-15 8V17M4 8V14','#e8443a',2.4);ln('M-10 16H-3','#4a1020',2.6);ln('M-6 -13L-3 -6L-8 -3','#8d6f75',2.2)}{const H=ell(2,-42,17,5,.12);ln(H,INKA,8);ln(H,'#ffc53a',4.4)}
  part5(D('M-30 -36C-46 -30 -50 -14 -46 0C-50 14 -46 30 -30 36L-34 28C-41 18 -41 10 -37 0C-41 -10 -41 -18 -34 -28Z'),R5.gold,-40,-6,30,null,h,2.6);ln(`M-31 -34L${-28+p} 0L-31 34`,'#fff',2);ln(`M-58 0H${-24+p}`,INKA,7);ln(`M-58 0H${-24+p}`,'#7fe3ff',3);part5(D('M-72 0L-56 -8L-59 0L-56 8Z'),R5.blood,-62,-2,10,null,h,2.2);if(o.charge)ln(ell(0,0,38+o.charge*8),'rgba(255,90,60,'+o.charge+')',4);c.restore()},
 soul(t,h){const f=Math.sin(t*12)*.2;c.save();glow5(0,0,48,'#d58ae0');for(const [s,R] of [[-1,R5.blue],[1,R5.pink]])for(let i=0;i<3;i++){c.save();c.scale(1,s);c.translate(4+i*9,2);c.rotate(.75-i*.12+f);part5(D(`M0 -5L${34-i*5} -7L${46-i*6} 1L${30-i*5} 6L0 5Z`),R,24,-3,26,null,h,2.4);c.restore()}
  ln('M-6 0H50',INKA,9);ln('M-6 0H50','#bf7f1c',5);ln('M-6 -1H50','#fff2a4',1.8);for(const s of [-1,1])part5(D(`M36 0L44 ${s*11}H58L50 0Z`),R5.blood,48,s*5,12,null,h,2.2)
  part5(D('M-46 0L-14 -22L-20 -8L-4 -13L-4 13L-20 8L-14 22Z'),R5.blade,-14,-4,28,null,h,2.8);if(!h){fl('M-32 0C-24 -9 -14 -9 -8 0C-14 9 -24 9 -32 0Z',INKA);fl('M-29 0C-23 -6 -15 -6 -11 0C-15 6 -23 6 -29 0Z','#fff3e2');fl(ell(-21,0,4.6,5.2),'#ff2a3a');fl(ell(-21,0,1.7,4.4),INKA)}c.restore()},
 knight:(t,h)=>body5({leg:R5.blue,leg2:R5.dark,body:R5.ivory,cape:R5.pink,skirt:R5.blue,pad:R5.gold,spike:R5.gold,
  chest(){fl('M-20 -80L18 -46L12 -42L-22 -72Z','#8a3a94');fl('M4 -80L10 -72L4 -62L-2 -72Z','#7fe3ff')},
  back(t,h){c.save();c.translate(26,-84);c.rotate(.42);for(const [x,q] of [[-7,R5.pink],[1,R5.blue],[9,R5.pink]]){ln(`M${x} 0V-34`,INKA,6);ln(`M${x} 0V-34`,'#dfab36',2.6);part5(D(`M${x-5} -30L${x-5} -46L${x} -54L${x+5} -46V-30L${x} -24Z`),q,x,-40,12,null,h,2.2)}part5(D('M-13 -10H15L12 36H-10Z'),R5.wood,1,10,26,null,h,2.4);fl('M-12 -6H14V0H-12Z','#ffc53a');c.restore()},
  helm(t,h){part5(D('M-20 -84C-28 -100 -20 -118 -4 -124C8 -128 22 -128 34 -122C26 -118 26 -110 25 -100C24 -90 20 -84 18 -80C8 -76 -12 -76 -20 -84Z'),R5.blue,2,-104,26,null,h,2.8);part5(D('M-20 -106C-14 -114 4 -114 8 -104C10 -92 2 -82 -8 -81C-17 -84 -22 -94 -20 -106Z'),R5.ivory,-6,-98,17,null,h,2.4);if(!h){visor(-1,2);fl('M-9 -112L-5 -104L-9 -97L-12 -104Z','#d58ae0')}for(const [r,R] of [[-.2,R5.ivory],[.35,R5.pink]]){c.save();c.translate(14,-120);c.rotate(r);part5(D('M0 4C2 -12 16 -26 36 -26C34 -12 20 2 6 8Z'),R,20,-14,20,null,h,2.4);c.restore()}},
  weapon(t,h,s){},
  shield(t,h){part5(D('M-32 -98C-48 -88 -56 -70 -46 -54C-56 -40 -48 -18 -32 -6C-16 -18 -8 -40 -18 -54C-8 -70 -16 -88 -32 -98Z'),R5.gold,-31,-54,44,null,h,3);const G=D('M-32 -88C-43 -80 -47 -68 -38 -54C-47 -40 -42 -26 -32 -17C-22 -26 -17 -40 -26 -54C-17 -68 -21 -80 -32 -88Z');vol(G,R5.pink,-32,-54,38,null,h);if(!h){fl('M-46 -54C-40 -65 -24 -65 -18 -54C-24 -43 -40 -43 -46 -54Z',INKA);fl('M-42 -54C-37 -61 -27 -61 -22 -54C-27 -47 -37 -47 -42 -54Z','#fff8f4');fl(ell(-32,-54,4.4,5.6),'#ff2a3a');fl(ell(-32,-54,1.6,4.6),INKA)}}},t,h)}
MOB5[2]={
 eye(t,o){const h=o.hit,f=Math.sin(t*8)*.3,a=o.a??Math.PI;c.save();c.translate(0,f*8);for(const s of [-1,1]){c.save();c.scale(s,1);c.translate(1,16);c.rotate(-.16-f);part5(D('M0 -34L66 -44L72 20L0 26Z'),R5.blood,40,-14,54,null,h,3);part5(D('M0 -32C18 -46 44 -46 61 -40L65 12C44 4 20 8 0 20Z'),s<0?['#8d6f75','#c98670','#fde3d0','#fff3e2','#fff']:R5.ivory,46,-22,56,null,h,2.4);if(!h){for(let i=0;i<4;i++)ln(`M29 ${-31+i*9.5}C40 ${-35+i*9.5} 50 ${-34+i*9.5} 58 ${-32+i*9.5}`,'#8d6f75',2);for(const [x,y] of [[37,-18],[50,-8]]){fl(ell(x,y,4,3.2,-.3),INKA);ln(`M${x+3.4} ${y}V${y-15}L${x+8} ${y-11}`,INKA,2.4)}part5(D('M56 -46L69 -47L71 -33Z'),R5.gold,65,-42,9,null,h,2);part5(D('M60 22L73 21L71 7Z'),R5.gold,68,17,9,null,h,2)}for(let i=0;i<5;i++)fl(`M${8+i*11} ${17-i*1.6}l5 10l5 -11Z`,'#fff3e2');c.restore()}
  part5(D(`M-6 22H7L${10+f*8} 50L${2+f*10} 43L${-5+f*8} 52Z`),R5.blood,2,34,18,null,h,2.4);part5(ell(0,-3,27,27),R5.gold,0,-3,28,null,h,3);fl('M-24 -3C-15 -21 15 -21 24 -3C15 15 -15 15 -24 -3Z',INKA);{const S=D('M-21 -3C-13 -17 13 -17 21 -3C13 11 -13 11 -21 -3Z');c.save();c.clip(S);vol(ell(0,-3,22,18),['#8d6f75','#d9b9cf','#fff3e2','#fffbd6','#fff'],0,-3,22,null,h);if(!h)iris5(Math.cos(a)*6,-3+Math.sin(a)*4,12.500,['#8e1a22','#ff2a3a','#ff9a2e']);c.restore()}if(o.charge)ln(ell(0,0,38+o.charge*8),'rgba(255,90,60,'+o.charge+')',4);c.restore()},
 soul(t,h){c.save();c.translate(0,Math.sin(t*6)*2);for(let i=0;i<5;i++){const y=-14+i*8;let d=`M8 ${y}`;for(let j=1;j<6;j++)d+=`L${8+j*10} ${y+Math.sin(t*9-j*.9+i*.2)*j*1.3-(i-2)*j*.7}`;ln(d,INKA,5);ln(d,i&1?'#ffc53a':'#fff2a4',2)}c.rotate(Math.sin(t*6)*.12-.06);const w=Math.sin(t*9)*4;part5(D(`M13 -52C18 -34 44 ${-34+w} 42 ${-8+w}C41 ${0+w} 36 ${6+w} 32 ${8+w}C37 ${-8+w} 28 -20 13 -22Z`),R5.gold,28,-28,28,null,h,2.8);part5(D('M12 12V-54H20V12Z'),R5.gold,15,-20,34,null,h,2.8);part5(ell(-5,12,26,19,-.36),R5.gold,-5,12,25,null,h,3)
  if(!h){fl('M-27 6L-13 8L-15 14C-21 15 -25 12 -27 6Z',INKA);fl('M10 -1L-3 5L-1 11C6 11 10 6 10 -1Z',INKA);eye5(-19,10,2.8,2.8);eye5(4,6,2.8,2.8);fl(ell(-7,20,6,7.4,-.2),INKA);fl('M-12 16L-10 21L-7.500 16L-5 20L-2.500 15Z','#fff')}c.restore()},
 knight:(t,h)=>body5({leg:R5.gold,leg2:R5.dark,body:R5.ivory,cape:R5.red,skirt:R5.ivory,long:1,sash:'#8e1a22',pad:R5.gold,
  chest(){fl('M-20 -82H22L14 -58L2 -46L-12 -58Z','#8e1a22');fl('M0 -78H5V-68H11V-63H5V-51H0V-63H-6V-68H0Z','#ffd24a')},
  helm(t,h){const r=Math.sin(t*5)*.09;c.save();c.translate(1,-122);c.rotate(r);part5(D('M-8 -2C-9 -16 11 -16 10 -2L5 0C5 -8 -3 -8 -3 0Z'),R5.gold,1,-8,10,null,h,2.4);part5(D('M-10 -2C-26 4 -24 26 -30 40L-33 47H35L32 40C26 26 28 4 12 -2C6 -5 -4 -5 -10 -2Z'),R5.gold,2,20,34,null,h,3);if(!h){fl('M-28 35C-10 40 12 40 30 35L33 45H-31Z','#a8681c');ln('M-23 10C-8 15 10 15 25 10','#8a4a1c',2.6);fl('M-22 18L14 19L11 30L-21 29Z','#120a0e');fl('M-19 21L-8 22L-10 27L-19 26Z','#ff2a3a');fl('M-2 22L9 23L7 27L-2 27Z','#ff2a3a')}c.restore()},
  weapon(t,h,s){c.translate(32,-56);c.rotate(.36+s*.05);ln('M0 16V-46',INKA,9);ln('M0 16V-46','#8a4a1c',4.6);part5(D('M-15 -44L-10 -72C-8 -82 8 -82 10 -72L15 -44Z'),R5.gold,2,-62,20,null,h,2.6);fl('M-12 -52H12L14 -46H-14Z','#a8681c');fl(ell(0,-40,5,5),INKA)},
  shield(t,h){part5(D('M-53 -74L-47 -86L-41 -80L-32 -96L-23 -80L-17 -86L-11 -74C-9 -50 -14 -26 -32 -7C-50 -26 -55 -50 -53 -74Z'),R5.gold,-31,-54,44,null,h,3);const G=D('M-47 -70H-17C-16 -50 -20 -33 -32 -19C-44 -33 -48 -50 -47 -70Z');vol(G,R5.red,-32,-52,34,null,h);if(!h)for(const [x,a,b] of [[-42,-66,-42],[-35.500,-66,-32],[-29,-66,-30],[-22.500,-66,-42]]){ln(`M${x} ${a}V${b}`,INKA,6);ln(`M${x} ${a}V${b}`,'#fff2a4',3.200);fl(`M${x-1.600} ${b-6}H${x+1.600}V${b-3}H${x-1.600}Z`,INKA)}}},t,h)}
MOB5[3]={
 eye(t,o){const h=o.hit,f=Math.sin(t*9),a=o.a??Math.PI;c.save();c.translate(0,-f*2.500);glow5(0,0,56,'#7fe3ff');for(const s of [-1,1])for(let i=0;i<4;i++){c.save();c.scale(s,1);c.translate(20,-2);c.rotate(-.95+i*.52-f*(.26-i*.04));shard5([56,64,50,36][i],[9,10,9,8][i],s<0||i>2?R5.ice:['#2c8c94','#5fa6dc','#7fe3ff','#c8f4ff','#fff'],h);c.restore()}
  part5(D('M-15 -30L15 -30L31 -14V13L15 29L-15 29L-31 13V-14Z'),R5.steel,0,0,34,null,h,3);if(!h)for(let i=0;i<8;i++){const u=i*TAU/8+.39;fl(ell(Math.cos(u)*26.500,Math.sin(u)*26,2.400,2.400),'#fff')}fl(ell(0,0,22,22),INKA);{const S=ell(0,0,19.500,19.500);c.save();c.clip(S);fl(S,h?'#fff':'#2c8c94');if(!h){fl('M-30 14L14 -30H30L-14 30Z','#7fe3ff');fl('M-30 0L0 -30H8L-30 10Z','#c8f4ff');iris5(Math.cos(a)*6,Math.sin(a)*5,12.500,['#4a1020','#ff2a3a','#ffb09a']);ln('M12 -20L6 -11L12 -5L8 2','#fff',2.200)}c.restore()}gem5(0,-32,7,h);if(o.charge)ln(ell(0,0,38+o.charge*8),'rgba(255,90,60,'+o.charge+')',4);c.restore()},
 soul(t,h){c.save();glow5(0,0,46,'#7fe3ff');for(let i=0;i<5;i++){const u=(t*1.500+i*.2)%1;c.save();c.translate(16+u*42,Math.sin(i*2.400+t*3)*(8+u*12));c.rotate(t*3+i);c.scale(1-u*.6,1-u*.6);part5(D('M0 -9L7 0L0 9L-6 1Z'),R5.ice,1,-2,9,null,h,2.200);c.restore()}c.rotate(Math.sin(t*5)*.12);part5(D('M-42 4L-20 -22L4 -36L24 -20L30 6L12 34L-10 26L-26 20Z'),R5.ice,-2,0,38,null,h,3);if(!h){fl('M-20 -22L4 -36L24 -20L4 -12Z','#ffffff');fl('M4 -12L24 -20L30 6L10 10Z','#7fe3ff');fl('M10 10L30 6L12 34Z','#2c8c94');fl('M-27 -5L-11 -2L-13 5C-20 7 -25 3 -27 -5Z',INKA);fl('M10 -7L-4 -2L-2 5C5 6 9 1 10 -7Z',INKA);eye5(-18,1,3,3);eye5(3,-1,3,3);fl('M-18 11L-12 14L-7 10L-2 14L5 9L2 21L-6 24L-14 20Z',INKA);fl('M-15 12.500L-12 18L-8 11.500L-4 17L0 12Z','#fff')}c.restore()},
 knight:(t,h)=>body5({leg:R5.steel,leg2:R5.dark,body:R5.steel,cape:R5.teal,skirt:R5.teal,pad:R5.ice,spike:R5.ice,belt:'#5fa6dc',
  chest(){fl('M-12 -74L4 -78L16 -66L6 -50L-8 -54Z','#5fa6dc');fl('M-12 -74L4 -78L6 -66L-6 -64Z','#fff');ln('M6 -66L16 -66M6 -66L6 -50M-6 -64L-8 -54','#2c2f4c',2)},
  back(t,h){for(let i=0;i<3;i++){c.save();c.translate(20,-80);c.rotate(-.9+i*.42+Math.sin(t*4+i)*.05);shard5(56-i*8,9,R5.ice,h);c.restore()}},
  helm(t,h){for(const [x,r,L] of [[-10,-2.05,26],[-1,-1.62,38],[9,-1.2,32],[16,-.75,24]]){c.save();c.translate(x,-112);c.rotate(r);shard5(L,6.500,R5.ice,h);c.restore()}part5(D('M-19 -84C-24 -100 -16 -117 0 -120C17 -120 24 -106 20 -84C12 -78 -10 -77 -19 -84Z'),R5.steel,1,-100,22,null,h,2.800);if(!h){visor();fl('M-6 -118L6 -118L0 -106Z','#7fe3ff')}},
  weapon(t,h,s){c.translate(31,-56);c.rotate(.5+s*.04);c.save();c.rotate(-Math.PI/2);c.translate(8,0);shard5(78,9,R5.ice,h);c.restore();part5(D('M-13 -9L-9 -14H9L13 -9L9 -4H-9Z'),R5.steel,2,-9,12,null,h,2.200);ln('M0 -4V9',INKA,8);ln('M0 -4V9','#3a3f62',4)},
  shield(t,h){part5(D('M-56 -82C-56 -118 -8 -118 -8 -82V-14L-32 -3L-56 -14Z'),R5.gold,-30,-60,52,null,h,3);const G=D('M-49 -80C-49 -108 -15 -108 -15 -80V-19L-32 -11L-49 -19Z');fl(G,h?'#fff':INKA);const S=D('M-47 -79C-47 -105 -17 -105 -17 -79V-20L-32 -13L-47 -20Z');if(!h){c.save();c.clip(S);fl(S,'#1d5f70');fl('M-60 -10L-4 -84V-120L-60 -46Z','#5fa6dc');fl('M-60 -30L-4 -104V-120L-60 -46Z','#c8f4ff');fl('M-60 6L-4 -68V-76L-60 -2Z','#7fe3ff');fl(ell(-39,-56,4,3),'#ff2a3a');fl(ell(-26,-56,4,3),'#ff2a3a');fl('M-40 -44L-24 -44L-28 -36L-32 -41L-36 -36Z','#120a0e');c.restore()}gem5(-32,-112,8,h);gem5(-32,-6,5,h)}},t,h)}
MOB5[4]={
 eye(t,o){const h=o.hit,f=Math.sin(t*9),a=o.a??Math.PI;c.save();c.translate(0,-f*3);for(const [x,n,p] of [[-15,4,.4],[1,6,1.700],[16,4,3]])for(let i=0;i<n;i++){const y=26+i*8.500,X=x+Math.sin(t*4+i*.7+p)*i*1.500,q=ell(X,y,i&1?2.200:5,5.600);ln(q,INKA,7);ln(q,i&1?'#7b84ac':'#cdd6f4',3)}{const X=1+Math.sin(t*4+5.900)*9;part5(D(`M${X-3} 74L${X+3} 74L${X+4} 82C${X+12} 84 ${X+8} 96 ${X-4} 92C${X+4} 90 ${X+2} 86 ${X-3} 84Z`),R5.blade,X,84,9,null,h,2.200)}
  batWing(-1,f,R5.wood,h);batWing(1,f,R5.wood,h);part5(ell(0,0,29,28),R5.blood,0,0,29,null,h,3);fl(D('M-26 -1C-19 -19 15 -20 25 -3C19 17 -17 19 -26 -1Z'),INKA);const S=D('M-23 -1C-16 -15 13 -16 22 -3C16 13 -14 15 -23 -1Z');c.save();c.clip(S);vol(ell(0,-2,26,20),['#8d6f75','#c98670','#ffd8c8','#fff3e2','#fff'],0,-2,25,null,h);if(!h){ln('M23 -5L13 -8M22 2L14 6M-20 7L-13 4','#e8443a',2.600);iris5(-2+Math.cos(a)*7,-1+Math.sin(a)*6,13,['#8e1a22','#ffc53a','#fff2a4'])}c.restore()
  part5(D('M-30 7C-14 20 14 20 30 7L29 19C14 31 -14 31 -29 19Z'),R5.steel,2,18,30,null,h,2.800);for(const [x,y] of [[-20,-21],[0,-27],[20,-21]]){c.save();c.translate(x,y);c.rotate(x*.035);part5(D('M-5 4L0 -14L5 4Z'),R5.steel,1,-3,9,null,h,2.200);c.restore()}if(!h)for(const x of [-18,-6,6,18])fl(ell(x,22-Math.abs(x)*.22,2.200,2.200),INKA);if(o.charge)ln(ell(0,0,36+o.charge*8),'rgba(255,90,60,'+o.charge+')',4);c.restore()},
 soul(t,h){c.save();for(let i=0;i<6;i++){const x=27+i*8.500,y=Math.sin(t*9-i*.9)*i*2.600,q=ell(x,y,i&1?6.500:5.500,i&1?2.200:4.600);ln(q,INKA,7);ln(q,i&1?'#7b84ac':'#cdd6f4',3)}c.save();c.rotate(-t*3);for(let i=0;i<9;i++){c.rotate(TAU/9);part5(D('M-7 -20L0 -40L7 -20Z'),R5.steel,2,-27,13,null,h,2.400)}c.restore();part5(ell(0,0,26,26),R5.steel,0,0,27,null,h,3);if(!h){fl('M-22 -7L-3 1L-7 9C-15 11 -21 5 -22 -7Z',INKA);fl('M17 -7L2 1L5 9C12 10 17 4 17 -7Z',INKA);eye5(-12,3,3.600,3.200);eye5(9,3,3.600,3.200);fl('M-13 13L10 13L6 21L-9 21Z',INKA);fl('M-11 13L-8 18L-5 13ZM-2 13L1 18L4 13ZM-8 21L-5 17L-2 21ZM1 21L4 17L6 21Z','#fff');ln('M4 -25L9 -15L3 -9','#ff6e55',2.400)}c.restore()},
 knight:(t,h)=>body5({leg:R5.wood,leg2:R5.dark,body:R5.flesh,cape:R5.dark,skirt:R5.wood,pad:R5.steel,spike:R5.steel,belt:'#241a1e',
  chest(){ln('M-14 -66C-6 -60 0 -62 3 -68C8 -62 16 -62 21 -68M3 -66V-46M-10 -54H-2M8 -54H15','#8d6f75',2.600);fl('M-20 -80L-12 -84L20 -44L12 -42Z','#4a1020');gem5(3,-58,6,false)},
  helm(t,h){part5(D('M-22 -78C-30 -98 -18 -116 -2 -126C8 -134 22 -138 34 -132C26 -126 28 -112 26 -98C25 -88 24 -82 22 -76C10 -68 -12 -68 -22 -78Z'),R5.red,1,-102,30,null,h,3);if(!h){visor(0,3);ln('M-12 -84L-8 -77M-2 -85L1 -78M8 -86L10 -79','#170b1c',3);ln('M4 -124C12 -116 16 -104 16 -92','#4a1020',3)}},
  weapon(t,h,s){c.translate(30,-52);c.rotate(.4+s*.05);ln('M0 24V-74',INKA,10);ln('M0 24V-74','#8a4a1c',5.400);ln('M-1 20V-70','#c98670',2);part5(D('M2 -82C24 -92 42 -76 40 -48C32 -58 18 -60 2 -52Z'),R5.blade,22,-70,24,null,h,2.800);part5(D('M-2 -76L-22 -84L-14 -66L-22 -52L-2 -58Z'),R5.steel,-10,-68,14,null,h,2.400);ln('M36 -79C41 -70 41 -60 39 -51','#e8443a',4)},
  shield(t,h){part5(D('M-54 -88L-32 -95L-10 -88V-24L-32 -5L-54 -24Z'),R5.wood,-31,-54,46,null,h,3);if(!h){ln('M-43 -88V-20M-32 -91V-10M-21 -88V-20','#241a1e',2.600)}for(const y of [-78,-36])part5(D(`M-56 ${y}H-8V${y+10}H-56Z`),R5.steel,-30,y+4,26,null,h,2.200);for(const [x,y] of [[-32,-57]]){part5(ell(x,y,12,12),R5.steel,x,y,13,null,h,2.400);part5(D(`M${x-5} ${y-3}L${x-24} ${y}L${x-5} ${y+4}Z`),R5.blade,x-9,y,11,null,h,2.200)}if(!h)for(const y of [-73,-31])for(const x of [-49,-32,-15])fl(ell(x,y,2.200,2.200),'#fff')}},t,h)}
// ボスの絵（5段階の影）。当たり判定、動き、傾きは今のまま
// 羽根を1枚ずつ重ねた大きな翼。右へ広がる
const WHT=[['#ffffff','#d9b9cf'],['#fff8f4','#cbbccc'],R5.gold],ASH=[['#e6dce8','#8d6f75'],['#cbbccc','#77717f'],R5.gold]
function wing5(k,rot,C,h,f=0,a0=-.95,a1=.72){c.save();c.rotate(rot);c.scale(k,k);const L=[];for(const [n,r0,r1,w,q] of [[7,132,66,12,0],[6,88,48,11,1]])for(let i=0;i<n;i++){const u=i/(n-1);L.push([mix(a0,a1,u)+f*.12*u,mix(r0,r1,u),w,C[q]])}
 const P=(l,w)=>D(`M4 ${-w*.5}C${l*.4} ${-w} ${l*.8} ${-w} ${l} ${w*.1}C${l*.82} ${w*.9} ${l*.4} ${w*.9} 4 ${w*.6}Z`);for(const q of [0,1])for(const z of [0,1])for(const [a,l,w,C2] of L)if(C2===C[q]){c.save();c.rotate(a);const p=P(l,w);if(!z)inkAll([p],3/k);else{fl(p,h?'#fff':C2[1]);if(!h){c.save();c.clip(p);fl(`M0 ${-w*1.2}H${l*.97}V0L0 ${w*.18}Z`,C2[0]);c.restore()}}c.restore()}
 part5(D('M-6 10C-12 -14 6 -40 46 -62C54 -64 56 -56 50 -50C30 -34 20 -18 16 6C10 16 -2 18 -6 10Z'),C[2],18,-28,44,null,h,3/k);if(!h)ln('M6 -8C12 -28 26 -42 44 -54','#fff2a4',2.6/k);c.restore()}
const halo5=(r,cols,w=7)=>{const p=ell(0,0,r);ln(p,INKA,w+7);ln(p,cols[1],w+1.500);ln(p,cols[2],w-1.500);ln(ell(0,0,r+w*.22),cols[4],1.800)}
const FIRE=['#4a1020','#8e1a22','#e8443a','#ff9a2e','#fff2a4']
// 1 門番：割れた仮面と、浮かぶ両腕
function b5Gate(x,y,k,t,o={}){
 const f=Math.sin(t*2),h=o.hit,G=o.rage?FIRE:R5.gold;c.save();c.translate(x,y+f*5);c.scale(k,k);if(o.rot)c.rotate(o.rot)
 c.save();c.rotate(t*.35);for(let i=0;i<16;i++){c.rotate(TAU/16);const l=i&1?120:142;part5(D(i&1?`M-6 -92L0 ${-l}L6 -92Z`:`M-9 -92L-5 -118L0 ${-l}L5 -118L9 -92Z`),G,3,-108,26,null,h,2.800)}halo5(96,G,9);for(let i=0;i<8;i++){c.rotate(TAU/8);gem5(0,-96,6,h)}c.restore()
 // 裂けた衣：奥と手前
 const w=i=>Math.sin(t*3-i*.9)*7;part5(D(`M-52 20C-76 62 ${-66+w(1)} 104 ${-84+w(2)} 138L${-60+w(2)} 126L${-52+w(3)} 156L${-34+w(2)} 132L${34+w(2)} 134L${50+w(3)} 158L${60+w(2)} 126L${84+w(1)} 136C${66+w(1)} 104 74 62 52 20Z`),R5.hide,6,64,92,null,h,3.200)
 part5(D(`M-36 26C-50 76 ${-34+w(2)} 116 ${-42+w(3)} 148L${-22+w(3)} 134L${-10+w(4)} 170L${6+w(3)} 136L${20+w(4)} 166L${28+w(3)} 132L${42+w(3)} 146C${36+w(2)} 112 50 76 36 26Z`),R5.vio,8,72,78,null,h,3);if(!h){for(const q of [-22,22])ln(`M${q} 50C${q*1.2} 84 ${q*.9+w(3)} 104 ${q*.8+w(3)} 126`,'#1c0e28',3.400);part5(D(`M-12 40H12L${9+w(2)*.6} 104L${w(2)*.6} 118L${-9+w(2)*.6} 104Z`),R5.red,2,76,42,null,h,2.400);/* 門の鍵 */c.save();c.translate(0,56);c.rotate(w(1)*.012);for(const q of [[ell(0,6,10,10)],[D('M0 16V48M0 38H10M0 46H8')]]){ln(q[0],INKA,10);ln(q[0],'#ffc53a',5)}c.restore()}
 // 肩の甲
 for(const s of [-1,1]){c.save();c.scale(s,1);part5(D('M22 34C28 14 62 10 82 36C78 50 58 56 34 54Z'),R5.steel,52,30,32,null,h,3);for(const [X,Y,r] of [[42,20,.05],[62,20,.45],[78,32,.95]]){c.save();c.translate(X,Y);c.rotate(r);part5(D('M-7 5L0 -24L7 5Z'),G,2,-6,14,null,h,2.600);c.restore()}if(!h)ln('M32 48C48 52 66 48 78 38','#ffc53a',4);c.restore()}
 // 角
 for(const s of [-1,1]){c.save();c.scale(s,1);const H=[[34,-40],[60,-58],[78,-84],[78,-116],[58,-140]];part5(tube(H,[15,14,11,7,1.500]),R5.dark.map((v,i)=>['#1c0e28','#2a1b46','#54386b','#8f5fb0','#d58ae0'][i]),64,-92,46,null,h,3.200);if(!h)for(const [a,b,e,g] of [[50,-64,62,-46],[64,-82,82,-70],[68,-104,86,-100],[64,-124,76,-128]])ln(`M${a} ${b}L${e} ${g}`,'#1c0e28',3);part5(D('M44 -14C64 -22 78 -20 92 -36C90 -14 74 4 48 8Z'),R5.vio,66,-12,24,null,h,2.800);c.restore()}
 // 仮面：右下が割れて、中身がのぞく
 part5(D('M-52 -34C-46 -74 46 -74 52 -34C56 6 34 48 0 68C-34 48 -56 6 -52 -34Z'),['#120a0e','#1c0e28','#3d2350','#5a2266','#8a3a94'],0,0,60,null,h,3.400)
 part5(D('M-52 -34C-46 -74 46 -74 52 -34C54 -22 53 -12 50 -2L36 -8L40 6L24 10L30 24L14 24L18 40L4 44L0 68C-34 48 -56 6 -52 -34Z'),R5.ivory,-4,-18,64,o.rage?'#ff6e55':'#ffc53a',h,2.600)
 if(!h){const E=o.rage?['#ff6e55','#ffe672']:['#ffc53a','#fffbd6'];for(const q of [-1,1]){c.save();c.scale(q,1);fl('M8 -6C16 -20 32 -26 46 -24C44 -10 28 0 8 -6Z','#241a1e');fl('M14 -9C22 -18 32 -21 41 -20C38 -11 27 -5 14 -9Z',E[0]);fl('M22 -11C27 -16 32 -18 37 -17.500C34 -12 29 -9 22 -11Z',E[1]);ln('M6 -16C16 -30 32 -36 47 -33','#8d6f75',3.400);c.restore()}
  part5(D('M0 -42L7 -20L5 8L0 16L-5 8L-7 -20Z'),G,2,-14,28,null,h,2.200);for(const q of [-1,1]){c.save();c.scale(q,1);ln('M12 14C20 18 28 14 34 6M9 24C16 28 22 26 27 21','#8d6f75',2.600);c.restore()}ln('M-13 36C-6 33 6 33 13 36','#5b484e',3.400);ln('M-34 -56L-28 -46L-33 -39M50 -2L36 -8L40 6L24 10L30 24L14 24L18 40','#8d6f75',2.600)}
 part5(D('M-15 -58L-9 -78L-4 -66L0 -88L4 -66L9 -78L15 -58L0 -46Z'),G,2,-64,20,null,h,2.800);gem5(0,-56,7,h)
 // 両腕：爪のある籠手
 for(const s of [-1,1]){c.save();c.translate(s*102,36+Math.sin(t*2.4+s)*10);c.scale(s,1);c.rotate(o.charge?-.7*o.charge:0);glow5(-12,0,34,o.rage?'#ff6e55':'#8f5fb0');part5(D('M-30 -22L-8 -26L-4 22L-28 18Z'),G,-14,-4,26,null,h,3);if(!h)ln('M-22 -22L-18 18',G[1],3);for(const [a,l] of [[-.75,40],[-.3,50],[.12,48],[.55,38]]){c.save();c.rotate(a);part5(D(`M4 -8L${l*.6} -9L${l*.62} 7L4 8Z`),R5.steel,l*.3,-2,20,null,h,2.800);part5(D(`M${l*.56} -8C${l*.8} -9 ${l} -5 ${l*1.020} 3C${l*.9} 7 ${l*.8} 8 ${l*.56} 8Z`),G,l*.8,-3,17,null,h,2.600);c.restore()}part5(D('M-12 -22C6 -30 24 -20 24 -2C24 16 6 26 -12 20Z'),R5.steel,6,-3,26,null,h,3);gem5(5,-2,8,h);c.restore()}
 c.restore()
}
// 2 双子の射手
function b5Archer(x,y,k,t,o={}){
 const f=Math.sin(t*4),P=o.c?R5.pink:R5.blue,H2=o.c?'#d58ae0':'#7fe3ff',h=o.hit,G=o.rage?FIRE:R5.gold,w=i=>Math.sin(t*4-i*.8)*6;c.save();c.translate(x,y+f*3);c.scale(k*(o.flip?-1:1),k);if(o.rot)c.rotate(o.rot)
 c.save();c.translate(8,-66);c.save();c.rotate(t*.8);for(let i=0;i<8;i++){c.rotate(TAU/8);part5(D(i&1?'M-4 -34L0 -46L4 -34Z':'M-5 -34L0 -58L5 -34Z'),G,1,-42,13,null,h,2.400)}c.restore();halo5(35,G,5);c.restore()
 c.save();c.translate(14,-22);wing5(.88,-.12-f*.12,[['#ffffff',o.c?'#d9a6cf':'#9cc4f2'],[P[4],P[3]],G],h,f);c.restore()
 // 長い布
 for(const [s,R] of [[0,P],[1,R5.ivory]])part5(D(`M${4-s*6} -20C${26-s*8} 10 ${26+w(1)-s*12} 40 ${46+w(2)-s*20} ${78-s*4}C${28+w(2)-s*14} 70 ${20-s*10} 60 ${8-s*8} 40Z`),R,22,24,44,null,h,2.800)
 part5(D(`M-15 -32C-25 0 -26 26 ${-18+w(1)} 56L${-6+w(2)} 44L${2+w(2)} 74L${10+w(2)} 46L${22+w(1)} 60C28 28 26 -4 16 -32Z`),R5.ivory,2,12,50,null,h,3);if(!h){part5(D(`M-7 2H8L${10+w(2)*.6} 40L${1+w(2)*.6} 52L${-7+w(2)*.6} 40Z`),P,2,22,26,null,h,2.200);fl('M-20 -2L0 6L20 -2L19 5L0 14L-20 5Z','#ffc53a');gem5(0,7,5,h)}
 part5(D('M-17 -34C-24 -18 -20 -8 -14 2L0 -5L15 3C22 -10 22 -22 17 -34Z'),P,2,-20,24,null,h,2.800);if(!h)ln('M-14 -2L0 -8L15 -1','#ffc53a',3.200);part5(D('M4 -36C14 -46 34 -36 32 -20C24 -14 12 -14 4 -22Z'),G,18,-30,17,null,h,2.800);part5(D('M24 -38L42 -50L34 -28Z'),R5.ivory,34,-38,11,null,h,2.400)
 // 頭巾と仮面
 part5(D('M-23 -48C-30 -76 -8 -92 10 -92C24 -92 38 -100 50 -92C38 -86 34 -76 32 -62C31 -46 24 -34 14 -28L-12 -28C-19 -34 -22 -40 -23 -48Z'),P,4,-62,34,null,h,3);if(!h)ln('M-21 -58C-16 -80 12 -84 18 -62','#ffc53a',3.400)
 part5(D('M-23 -56C-21 -74 9 -76 12 -56C13 -42 3 -31 -7 -28C-17 -32 -23 -44 -23 -56Z'),R5.ivory,-4,-54,22,H2,h,2.600);if(!h){fl('M-22 -56L-8 -52L-10 -46C-16 -44 -21 -49 -22 -56Z',INKA);fl('M10 -58L-2 -52L-1 -46C5 -44 10 -50 10 -58Z',INKA);eye5(-15,-50.500,3,2.800,o.rage?'#ff2a3a':'#ff2a3a');eye5(4,-51,3,2.800);fl('M-6 -76L-2 -65L-6 -56L-10 -65Z',P[3]);ln('M-14 -44L-15 -36',P[2],2.600);ln('M-9 -36H-3','#4a1020',2.400)}
 // 弓
 const d=o.pull||0;c.save();c.translate(-32,-18);c.rotate(o.a||0);if(d>.05)glow5(-30+d*16,0,18+d*22,H2);part5(D('M2 -58C-26 -44 -32 -16 -21 0C-32 16 -26 44 2 58L-6 44C-16 30 -17 16 -9 0C-17 -16 -16 -30 -6 -44Z'),G,-14,-14,46,null,h,3);for(const s of [-1,1]){c.save();c.scale(1,s);part5(D('M-22 -30L-40 -46L-14 -46Z'),R5.blade,-24,-42,13,null,h,2.400);part5(D('M-4 -50L10 -72L8 -52Z'),P,5,-58,12,null,h,2.400);c.restore()}gem5(-16,0,7,h,P)
 ln(`M1 -56L${4+d*24} 0L1 56`,H2,5);ln(`M1 -56L${4+d*24} 0L1 56`,'#fff',2.200);if(d>.05){ln(`M${4+d*24} 0L${-44+d*16} 0`,INKA,9);ln(`M${4+d*24} 0L${-44+d*16} 0`,H2,5);ln(`M${4+d*24} 0L${-44+d*16} 0`,'#fff',2);part5(D(`M${-66+d*16} 0L${-42+d*16} -11L${-48+d*16} 0L${-42+d*16} 11Z`),R5.blade,-50+d*16,-2,14,null,h,2.600)}for(const X of [4+d*22,-18])part5(ell(X,1,7.500,7.500),P,X,1,8,null,h,2.400);c.restore();c.restore()
}
// 3 福音の鐘
function b5Bell(x,y,k,t,o={}){
 const h=o.hit,s=o.sw||0,R=o.rage?FIRE:R5.gold,z=k<.7?1.600:1;c.save();c.translate(x,y);c.scale(k,k);c.translate(0,-70);c.rotate(s);c.translate(0,70)
 c.save();c.translate(-s*46,66);if(!o.plain)for(let i=0;i<5;i++){c.save();c.rotate(-1+i*.5+Math.PI);part5(D('M-5 -10L0 -26L5 -10Z'),R5.steel,1,-15,10,null,h,2.600*z);c.restore()}part5(ell(0,0,15,16),R5.steel,0,0,16,null,h,3*z);c.restore()
 part5(D('M-16 -62C-20 -96 20 -96 16 -62L8 -60C10 -80 -10 -80 -8 -60Z'),R,2,-76,22,null,h,3*z);const B=D('M-20 -64C-50 -56 -44 -4 -55 26C-59 40 -68 46 -72 60L72 60C68 46 59 40 55 26C44 -4 50 -56 20 -64C10 -70 -10 -70 -20 -64Z');part5(B,R,0,-6,78,o.rage?'#ffd24a':'#ffe672',h,3.400*z)
 if(!h){c.save();c.clip(B);fl('M-70 24C-30 36 30 36 70 24V38C30 50 -30 50 -70 38Z',R[1]);ln('M-70 24C-30 36 30 36 70 24M-70 38C-30 50 30 50 70 38',R[4],2.800);if(z===1)for(let i=-3;i<=3;i++)fl(`M${i*16-5} ${38-Math.abs(i)*1.500}l5 -6l5 6l-5 6Z`,R[4]);ln('M-46 -44C-18 -34 18 -34 46 -44',R[1],5);ln('M-46 -47C-18 -37 18 -37 46 -47',R[4],2.200);c.restore()}
 part5(D('M-72 60C-60 48 60 48 72 60L76 70C40 60 -40 60 -76 70Z'),R,8,58,60,null,h,3*z)
 if(!o.plain){if(!h&&z===1){for(const q of [-1,1]){c.save();c.scale(q,1);part5(D('M34 -30C46 -26 44 -10 36 0C34 -12 30 -22 24 -28Z'),R,38,-16,15,null,h,2.200);c.restore()}}
  part5(D('M-36 -10C-22 -36 22 -36 36 -10C22 14 -22 14 -36 -10Z'),R,0,-12,36,null,h,2.800*z);fl('M-29 -10C-17 -28 17 -28 29 -10C17 8 -17 8 -29 -10Z',h?'#fff':'#5e3230');if(!h){fl('M-25 -10C-15 -24 15 -24 25 -10C15 4 -15 4 -25 -10Z','#fff3e2');part5(D('M0 -24L10 -10L0 4L-10 -10Z'),R5.blood,3,-12,15,null,h,2.200*z);fl('M0 -20L5 -12L0 -10Z','#ffb09a')}if(z===1)for(let i=-2;i<=2;i++){c.save();c.translate(i*12,-36+Math.abs(i)*4);c.rotate(i*.28);part5(D('M-3.500 5L0 -9L3.500 5Z'),R,1,-1,7,null,h,2);c.restore()}}
 c.restore()
}
function b5Ringer(b){
 const w=b.ring||0,s=Math.sin(b.t*9)*w*.34+Math.sin(b.t*1.6)*.05,R=b.hp<b.max*.45,h=b.hit>0,G=R?FIRE:R5.gold,f=Math.sin(b.t*4);c.save();c.translate(0,Math.sin(b.t*2)*4)
 glow5(0,-10,150,R?'#ff9a2e':'#ffd24a');c.save();c.translate(0,-34);c.rotate(b.t*.22);for(let i=0;i<16;i++){c.rotate(TAU/16);part5(D(i&1?'M-5 -100L0 -118L5 -100Z':'M-7 -100L0 -136L7 -100Z'),G,2,-110,20,null,h,2.800)}halo5(102,G,7);c.restore()
 for(const q of [-1,1]){c.save();c.scale(q,1);c.translate(44,16);wing5(.74,.72+f*.06,q<0?ASH:WHT,h,f);c.translate(-2,-34);wing5(1.060,-.14-f*.1,q<0?ASH:WHT,h,f);c.restore()}
 // 左右に下がる小さな鐘
 for(const q of [-1,1]){const u=Math.sin(b.t*(w>.1?9:2)+q)*(.12+w*.3);c.save();c.translate(q*74,-8);c.rotate(u);ln('M0 -34V6',INKA,7);ln('M0 -34V6','#ffc53a',3);c.translate(0,34);b5Bell(0,0,.34,b.t,{hit:h,rage:R,plain:1});c.restore()}
 b5Bell(0,2,1.220,b.t,{hit:h,rage:R,sw:s})
 c.save();c.translate(0,-83);c.rotate(s);c.translate(0,-14);part5(D('M-7 6L-6 -14L-22 -13V-27L-6 -26L-9 -46L0 -56L9 -46L6 -26L22 -27V-13L6 -14L7 6Z'),G,3,-26,30,null,h,3);gem5(0,-20,7,h);c.restore();c.restore()
}
// 鏡の中の、天使だったころの少年13。薄暗い中で、ひとりうつむく。1文字が1ドット
const BOYC={E:'#ffb09a',W:'#b7b0be',S:'#8f8aa8',s:'#5d6488',F:'#d9b9cf',f:'#b99ea6',g:'#8d6f75',D:'#1c0e28',R:'#e8443a',r:'#8e1a22',m:'#6e1a2a',I:'#120a0e'},BOYH=[
'........IIIIIII.......',
'......IISSWWWSSII.....',
'....IISSWWWWSSSSSII...',
'...ISSSWWWSSSSSSSSsI..',
'..ISSSWWSSSSSSSSSSSsI.',
'..ISSSSSSSSSSSSSSSSsI.',
'.ISSSSSSSSSSSSSSSSSSsI',
'.ISSSSSsSSSSSsSSSSSSsI',
'.ISSSSSsSSSSSsSSSSSSsI',
'.ISSSSssSSSSssSSsSSSsI',
'.ISSSsgsSSSsgsSSgsSSsI',
'.IsSSgggsSsggggsggSSsI',
'.IsSsDDDDgggggDDDDsSsI',
'.IsSsFRRrfffffFRRrsSI.',
'..IsSfRrffFFFffRrfSsI.',
'..IsSfFFFFFFFFFFFfSsI.',
'...IsSffFFmmmFFffSsI..',
'....IsIffFFFFFffIsI...',
'.....I.IIfffffII.I....'],BOYB={12:'.IsSsfffffffffffffsSI.',13:'..IsSDDDDFFFFFDDDDSsI.'}
// 13と目が合う
const BOYU={10:'.IsSSgggsSsggggsggSSsI',11:'.IsSsDDDDfffffDDDDsSsI',12:'.IsSsERREfffffERREsSI.',13:'..IsSRRRRFFFFRRRRfSsI.',14:'..IsSfRRfFFFFFRRffSsI.'}
function boyArt(t,k){
 const u=PX/k,f=Math.sin(t*1.1),b=Math.round(f)*u,N=['#2c2f4c','#43466a','#5d6488','#8f8aa8','#b7b0be'],N2=['#5d6488','#77717f','#b7b0be','#ddd6db','#fff8f4'];
 fl(ell(0,-14,60,80),'#120a0e');fl('M-22 -80L16 -80L34 80H-36Z','#1c0e28');fl('M-12 -80L8 -80L22 80H-24Z','#2b2560');fl(ell(0,58,34,9),'#3a3f62')
 c.save();c.translate(0,3+b*.4)
 // 力なく垂れた羽。片方は先から黒く染まりはじめている
 for(const q of [-1,1]){c.save();c.scale(q,1);c.translate(12,24);c.rotate(.12-f*.03);const w=D('M0 -2C8 -14 22 -14 27 -4C31 8 30 24 25 38C23 34 21 32 19 31C18 35 15 38 12 40C11 33 8 28 4 24Z');part5(w,N,15,8,28,null,false,2.4);if(q>0){c.save();c.clip(w);fl('M0 22L14 16L32 8V48H0Z','#1c0e28');c.restore()}ln('M8 0C16 6 20 16 20 28M14 -4C22 4 25 14 25 26',q>0?'#2c2f4c':'#5d6488',2.2);c.restore()}
 part5(D('M-14 16C-22 34 -24 52 -26 80H26C24 52 22 34 14 16Z'),N2,0,42,40,null,false,2.6);ln('M-8 38L-11 78M8 38L11 78','#43466a',2.4)
 for(const q of [-1,1]){c.save();c.scale(q,1);part5(D('M12 18C21 26 21 42 11 54L3 57V48L9 38Z'),N2,12,32,20,null,false,2.4);c.restore()}part5(ell(0,53,5,4.4),['#5b484e','#8d6f75','#b99ea6','#b99ea6','#b99ea6'],0,53,6,null,false,2.2)
 part5(D('M-13 15C-6 22 6 22 13 15L10 24C5 28 -5 28 -10 24Z'),['#33262a','#5e3230','#8a4a1c','#a8681c','#bf7f1c'],2,20,16,null,false,2.2)
 const up=shook()>=0,bl=!up&&t%4.2<.3;for(let j=0;j<BOYH.length;j++){const r=up&&BOYU[j]||bl&&BOYB[j]||BOYH[j];for(let i=0;i<r.length;i++)if(BOYC[r[i]]){c.fillStyle=BOYC[r[i]];c.fillRect((i-11)*u,-26+j*u,u*1.05,u*1.05)}}
 // 消えかけの輪
 {const on=Math.sin(t*2.3)+Math.sin(t*5.9)*.5>-.5;c.save();c.translate(1,-36);c.rotate(.1);const H=ell(0,0,15,4.2);ln(H,INKA,7);ln(H,on?'#a8681c':'#5e3230',3.6);if(on)ln('M-7 -3C-3 -4.4 3 -4.4 7 -3','#dfab36',1.8);c.restore()}c.restore()
 // 舞い落ちる黒い羽
 for(let i=0;i<3;i++){const v=(t*.11+i*.37)%1,x=[-27,27,-14][i]+Math.sin(t*1.3+i*2)*6,y=-66+v*132;c.save();c.translate(x,y);c.rotate(Math.sin(t*1.3+i*2)*.8);fl('M-7 0C-3 -5 4 -4 8 0C4 3 -3 4 -7 0Z','#5a5a7a');fl('M-5 0C-2 -3 3 -2.500 6 0C3 1.500 -2 2 -5 0Z','#120a0e');c.restore()}
}
// 4 鏡の使徒
function b5Glass(k,t,o={}){
 const h=o.hit,z=o.small?1.600:1,G=o.rage?FIRE:R5.gold;c.save();c.scale(k,k)
 if(!o.small){glow5(0,0,130,o.rage?'#ff6e55':'#7fe3ff');for(const s of [-1,1])for(let i=0;i<6;i++){c.save();c.scale(s,1);c.rotate(-1.05+i*.36+Math.sin(t*3+i)*.05);c.translate(46,0);shard5([92,104,96,80,66,54][i],[12,14,13,12,11,10][i],s<0?['#1d5f70','#2c8c94','#5fa6dc','#7fe3ff','#c8f4ff']:R5.ice,h);c.restore()}
  for(let i=0;i<6;i++){const u=t*.9+i*TAU/6,X=Math.cos(u)*128,Y=Math.sin(u)*44+10;c.save();c.translate(X,Y);c.rotate(u*2);part5(D('M0 -11L7 0L0 11L-7 0Z'),R5.ice,2,-3,11,null,h,2.400);c.restore()}}
 else for(const s of [-1,1])for(let i=0;i<3;i++){c.save();c.scale(s,1);c.rotate(-.6+i*.6+Math.sin(t*5)*.08);c.translate(46,0);shard5(54-i*6,14,R5.ice,h);c.restore()}
 // 額：冠と渦
 for(const [x,l,r] of [[-30,26,-.5],[-15,36,-.22],[15,36,.22],[30,26,.5]]){c.save();c.translate(x,-72+Math.abs(x)*.5);c.rotate(r);part5(D(`M-8 6L0 ${-l}L8 6Z`),G,2,-8,20,null,h,3*z);c.restore()}part5(D('M-15 -74L0 -124L15 -74L0 -60Z'),G,3,-88,30,null,h,3*z);part5(D('M-16 76L-7 96L0 124L7 96L16 76L0 62Z'),G,3,88,28,null,h,3*z)
 if(!o.small)for(const s of [-1,1])for(const q of [-1,1]){c.save();c.scale(s,q);part5(D('M44 -52C62 -68 78 -56 72 -42C68 -34 58 -36 60 -44C50 -46 50 -34 56 -22Z'),G,60,-48,20,null,h,2.800);c.restore()}
 {const O=new Path2D();O.addPath(ell(0,0,60,81));part5(O,G,0,0,86,null,h,3.600*z);if(!h){ln(ell(0,0,53,74),G[1],4);ln(ell(0,0,56.500,77.500),G[4],2)}}
 const g=ell(0,0,43,63);fl(ell(0,0,47,67),INKA);fl(g,h?'#fff':'#1d5f70');if(!h){c.save();c.clip(g);fl('M-60 70L-60 0L60 -70L60 0Z','#2c8c94');fl('M-60 20L-60 0L60 -70L60 -52Z','#5fa6dc');if(o.boy)boyArt(t,k);else if(o.small){fl(ell(-15,-6,9,8),'#ff2a3a');fl(ell(15,-6,9,8),'#ff2a3a')}fl(o.boy?'M-39 -20L-31 -42L-36 -8L-42 4Z':'M-36 -36L-20 -54L-30 4L-40 14Z',o.boy?'#5d6488':'#ffffff');if(!o.boy)fl('M34 26L40 14L36 40L28 48Z','#7fe3ff');c.restore();const K=o.rage?o.boy?'M-26 -52L-18 -40L-34 -26L-26 -12L-42 2M44 -30L34 -20L40 -8L32 4M34 -20L26 -24M34 40L28 50L32 60M-18 -40L-6 -46M-42 30L-34 40L-38 48':'M-8 -62L2 -30L-14 -8L6 14L-6 62M2 -30L42 -20M6 14L42 34M-14 -8L-44 4':o.small?'':'';if(K){ln(K,INKA,5);ln(K,'#fff',2.200)}}
 if(!o.small)for(let i=0;i<8;i++){const a=i*TAU/8+.39;gem5(Math.cos(a)*56,Math.sin(a)*77,6,h,i&1?R5.ice:R5.blood)}gem5(0,-86,o.small?13:10,h);c.restore()
}
// 5 処刑人
function b5Axe(h){ln('M0 66L0 -108',INKA,15);ln('M0 66L0 -108','#5e3230',9);ln('M-1.500 64L-1.500 -106','#c98670',3);for(let y=-40;y<30;y+=12)ln(`M-5 ${y}L5 ${y+6}`,'#241a1e',3);part5(D('M-6 -108L0 -140L6 -108Z'),R5.steel,1,-118,16,null,h,3);part5(D('M4 -122C-32 -146 -72 -130 -88 -82C-74 -90 -62 -86 -58 -76L-50 -82L-44 -46C-30 -66 -14 -70 4 -66Z'),R5.blade,-30,-96,56,null,h,3.600);part5(D('M4 -120L30 -110L46 -92L30 -76L4 -68Z'),R5.steel,20,-96,28,null,h,3);if(!h){ln('M-22 -133C-52 -130 -76 -110 -86 -84C-75 -90 -63 -88 -58 -77M-49 -80L-45 -49','#ff2a3a',5.500);ln('M-24 -118C-44 -114 -56 -104 -62 -96','#7b84ac',3)}part5(ell(-2,-94,13,14),R5.bone,-2,-94,14,null,h,2.800);if(!h){fl(ell(-7,-95,3.600,4),INKA);fl(ell(3,-95,3.600,4),INKA);fl(ell(-7,-95,1.800,2),'#ff2a3a');fl(ell(3,-95,1.800,2),'#ff2a3a');ln('M-6 -84V-81M-2 -84V-81M2 -84V-81',INKA,2.200)}}
function b5Exec(b){
 const R=b.hp<b.max*.45||b.dead,h=b.hit>0,t=b.t,up=b.up||0,sw=b.sw||0;b.ua=(b.ua??0)+(up-(b.ua??0))*.4;const m=mix(mix(-.62,.02,b.ua),-2,sw),G=R?FIRE:R5.gold,ay=mix(18,-22,b.ua),v=i=>Math.sin(t*3-i*.8)*6;c.translate(0,Math.sin(t*2)*4)
 // 断頭台の刃の翼
 for(const s of [-1,1])for(let i=0;i<5;i++){c.save();c.scale(s,1);c.translate(38,-36);c.rotate(-1.15+i*.36+Math.sin(t*3+i*.6)*.06);const L=[104,112,100,84,68][i];part5(D(`M0 -7L${L*.8} -13L${L} 8L${L*.7} 6L0 8Z`),s<0?R5.steel:R5.blade,L*.55,-3,L*.6,null,h,3);if(!h){ln(`M${L*.72} 5L${L*.96} 7`,'#e8443a',3.600);fl(ell(L*.3,-1,2.600,2.600),INKA)}c.restore()}
 c.save();c.translate(0,-104);c.rotate(.18);for(const d of ['M-38 3C-34 -14 8 -18 30 -9','M38 3C28 16 -10 17 -26 11']){ln(d,INKA,11);ln(d,G[2],6);ln(d,G[4],2)}for(const [x,y,r] of [[-30,-7,-.5],[-8,-13,-.1],[16,-13,.2]]){c.save();c.translate(x,y);c.rotate(r);part5(D('M-4 2L0 -16L4 2Z'),G,1,-5,10,null,h,2.200);c.restore()}c.restore()
 // 腰布と鎖
 part5(D(`M-50 0C-64 40 -56 70 ${-68+v(1)} 104L${-46+v(1)} 88L${-34+v(2)} 116L${-14+v(2)} 90L${2+v(2)} 122L${16+v(2)} 90L${34+v(2)} 116L${46+v(1)} 88L${66+v(1)} 102C56 70 64 40 50 0Z`),R5.wood,8,50,76,null,h,3.400);if(!h)for(const x of [-34,34])ln(`M${x} 36C${x*1.100} 60 ${x+v(1)} 76 ${x+v(2)} 92`,'#241a1e',3.600);part5(D(`M-16 22H16L${14+v(2)*.6} 76L${v(2)*.6} 92L${-14+v(2)*.6} 76Z`),R5.red,3,50,38,null,h,2.800)
 // 胴
 part5(D('M-66 -36C-66 -66 66 -66 66 -36C66 -4 50 26 0 32C-50 26 -66 -4 -66 -36Z'),R5.flesh,4,-22,66,null,h,3.600);if(!h){ln('M-48 -20C-34 -4 -10 -4 0 -16C10 -4 34 -4 48 -20M0 -16V24M-26 6H-8M8 6H26M-22 17H-7M7 17H22','#8d6f75',3.600);ln('M24 -34L42 -14M30 -36L46 -20','#8e1a22',3)}part5(D('M-60 -42L-44 -54L44 16L28 26Z'),R5.dark,-8,-14,48,null,h,2.800);for(const [x,y] of [[-38,-38],[-20,-22],[16,8]])part5(ell(x,y,4.600,4.600),G,x,y,5,null,h,1.800);
 part5(D('M-62 8H62L56 30H-56Z'),R5.dark,6,16,56,null,h,3);part5(D('M-19 4C-19 -10 19 -10 19 4L16 22L8 34H-8L-16 22Z'),R5.bone,0,8,22,null,h,3);if(!h){fl('M-15 5L-3 9L-5 16C-11 17 -15 12 -15 5Z',INKA);fl('M15 5L3 9L5 16C11 17 15 12 15 5Z',INKA);eye5(-9,11,2.400,2.400);eye5(9,11,2.400,2.400);ln('M-5 25V32M0 25V32M5 25V32',INKA,2.600)}
 for(const s of [-1,1])for(let i=0;i<5;i++){const q=ell(s*(26+i*7.500),30+Math.sin(i*.8)*11,i&1?3:5.500,i&1?5.500:4);ln(q,INKA,7);ln(q,'#7b84ac',3.200)}
 // 頭巾
 part5(D('M-42 -40C-54 -84 -30 -108 -8 -122C6 -134 24 -146 42 -142C32 -132 38 -114 42 -92C46 -72 46 -56 42 -40C24 -22 -24 -22 -42 -40Z'),R?R5.blood:R5.red,2,-80,56,null,h,3.600);part5(D('M-46 -44C-24 -28 24 -28 46 -44L44 -30C24 -14 -24 -14 -44 -30Z'),R5.steel,4,-34,44,null,h,2.800);if(!h){fl('M-36 -78L24 -76L18 -54L-34 -56Z','#120a0e');glow5(-20,-66,16,'#ff2a3a');glow5(6,-66,16,'#ff2a3a');fl(`M-31 ${R?-75:-72}L-10 -66L-14 -60L-30 -61Z`,'#ff2a3a');fl(`M18 ${R?-75:-71}L-2 -66L1 -60L16 -61Z`,'#ff2a3a');fl('M-24 -67L-15 -64L-17 -62L-24 -63Z','#ffd24a');fl('M12 -67L3 -64L5 -62L12 -63Z','#ffd24a');ln('M-28 -48L-20 -38M-14 -48L-8 -37M0 -48L5 -37M14 -49L18 -39','#120a0e',4);ln('M2 -120C18 -108 26 -94 28 -80','#4a1020',4);for(const x of [-32,-11,11,32])fl(ell(x,-28-Math.abs(x)*.220,2.800,2.800),INKA)}
 // 両腕：肩当ての下から、ひと続きで斧の柄へ伸びる
 const hand=y=>[-60-Math.sin(m)*y,ay+Math.cos(m)*y],arm=(S,E,l1,l2,bend)=>{const [e,q]=ik(S,E,l1,l2,bend),L=(A,B,u)=>[mix(A[0],B[0],u),mix(A[1],B[1],u)],p=tube([S,L(S,e,.45),L(S,e,.9),L(e,q,.3),L(e,q,.72),q],[17,17,12.5,14,10,8.5]);part5(p,R5.flesh,mix(S[0],q[0],.4)+4,mix(S[1],q[1],.4),Math.max(34,hyp(S[0]-q[0],S[1]-q[1])*.62),null,h,3)
  if(!h){const n=Math.atan2(e[1]-S[1],e[0]-S[0]),z=L(S,e,.62);ln(`M${z[0]-Math.sin(n)*9} ${z[1]+Math.cos(n)*9}Q${e[0]} ${e[1]} ${L(e,q,.3)}`,'#8d6f75',2.6)}const z=L(e,q,.68);c.save();c.translate(...z);c.rotate(Math.atan2(q[1]-e[1],q[0]-e[0]));part5(D('M-13 -13L11 -11V11L-13 13Z'),R5.steel,0,-4,18,null,h,2.800);if(!h)ln('M-6 -11V11M5 -10V10','#2c2f4c',2.400);c.restore()}
 arm([57,-34],hand(40),66,64,-1);arm([-58,-34],hand(6),37,38,1)
 for(const s of [-1,1]){c.save();c.scale(s,1);for(const [x,y,r] of [[48,-62,-.1],[67,-62,.35],[82,-48,.9]]){c.save();c.translate(x,y);c.rotate(r);part5(D('M-7 6L0 -20L7 6Z'),R5.blade,2,-4,13,null,h,2.600);c.restore()}part5(D('M34 -46C38 -72 82 -74 88 -38C89 -28 84 -20 78 -17C66 -26 48 -28 36 -24C32 -30 32 -38 34 -46Z'),R5.steel,58,-44,34,null,h,3.200);if(!h){ln('M37 -32C50 -36 68 -34 80 -25','#2c2f4c',3);for(const [x,y] of [[44,-42],[60,-44],[75,-37]])fl(ell(x,y,2.400,2.400),'#fff')}c.restore()}
 c.save();c.translate(-60,ay);c.rotate(m);b5Axe(h);c.restore()
 c.save();c.translate(-60,ay);c.rotate(m);for(const y of [6,40]){part5(ell(0,y,14,12),R5.flesh,0,y,14,null,h,3);if(!h)ln(`M-7 ${y-4}H6M-7 ${y+1}H6M-7 ${y+6}H5`,'#8d6f75',2.200)}c.restore()
}
// 6 天の目
function b5Eye(k,t,o={}){
 const l=o.lid||0,h=o.hit,G=o.rage?FIRE:R5.gold,a=o.a??Math.PI,x=Math.cos(a)*18,y=Math.sin(a)*11;c.save();c.scale(k,k)
 for(let i=-3;i<=3;i++)for(const s of [-1,1]){c.save();c.scale(1,s);c.translate(i*17,-34+Math.abs(i)*5);c.rotate(i*.24);part5(D(`M-6 6L0 ${-28+Math.abs(i)*4}L6 6Z`),G,2,-7,16,null,h,2.800);c.restore()}
 part5(D('M-80 0C-50 -58 50 -58 80 0C50 58 -50 58 -80 0Z'),G,4,0,82,null,h,3.600);const E=D('M-66 0C-41 -47 41 -47 66 0C41 47 -41 47 -66 0Z');fl(E,INKA);const S=D('M-62 0C-39 -43 39 -43 62 0C39 43 -39 43 -62 0Z');c.save();c.clip(S);vol(ell(0,0,64,46),['#8d6f75','#d9b9cf','#fff3e2','#fffbd6','#ffffff'],0,0,62,null,h);if(!h)ln('M60 -8L42 -14L34 -10M58 10L40 14M-58 8L-42 12L-34 8M-56 -8L-44 -12','#e8443a',o.rage?4:2.600)
 fl(ell(x,y,33,33),INKA);for(const [r,q] of o.rage?[[30,'#8e1a22'],[25,'#ff2a3a'],[18,'#ff9a2e']]:[[30,'#8a4a1c'],[25,'#ffc53a'],[18,'#fff2a4']])fl(ell(x+(30-r)*.2,y-(30-r)*.2,r,r),h?'#fff':q);for(let i=0;i<12;i++){c.save();c.translate(x,y);c.rotate(i*TAU/12+t*.6);fl('M0 -29L2.800 -13L-2.800 -13Z',o.rage?'#4a1020':'#bf7f1c');c.restore()}fl(ell(x,y,8.500,19),'#1a0a1c');fl(ell(x,y,3,12),'#ff2a3a');fl(ell(x+10,y-12,6,6),'#fff')
 if(l>.02){fl(`M-70 -50H70V${-46+l*46}C40 ${-40+l*62} -40 ${-40+l*62} -70 ${-46+l*46}Z`,G[2]);ln(`M-70 ${-46+l*46}C-40 ${-40+l*62} 40 ${-40+l*62} 70 ${-46+l*46}`,INKA,6);fl(`M-70 50H70V${46-l*40}C40 ${40-l*46} -40 ${40-l*46} -70 ${46-l*40}Z`,G[3]);ln(`M-70 ${46-l*40}C-40 ${40-l*46} 40 ${40-l*46} 70 ${46-l*40}`,INKA,6)}c.restore();c.restore()
}
function b5Heaven(b){
 const R=b.hp<b.max*.5||b.dead,t=b.t,h=b.hit>0,a=b.a13??Math.PI,G=R?FIRE:R5.gold,f=Math.sin(t*3);c.translate(0,Math.sin(t*2)*4);glow5(0,0,170,R?'#e8443a':'#ffd24a')
 c.save();c.rotate(t*.18);for(let i=0;i<16;i++){c.rotate(TAU/16);part5(D(i&1?'M-5 -104L0 -128L5 -104Z':'M-7 -104L0 -152L7 -104Z'),G,2,-116,24,null,h,2.800)}halo5(106,G,7);c.restore()
 for(const [r,s,y] of [[.95,.86,26],[-.05,.96,2],[-.75,1.14,-20]])for(const q of [-1,1]){c.save();c.scale(q,1);c.translate(44,y);wing5(s,r+Math.sin(t*3+r*2)*.09,q<0?ASH:WHT,h,f,-.55,.5);if(!h)for(const [d,u] of [[76,-.3],[62,.12]]){c.save();c.rotate(r+Math.sin(t*3+r*2)*.09+u);c.translate(d*s,0);c.rotate(-r-u);fl(ell(0,0,10,7),INKA);fl(ell(0,0,7.500,4.800),'#fffbd6');fl(ell(-1,0,3.400,4),R?'#ff2a3a':'#a3161f');c.restore()}c.restore()}
 const ring=(w,H,rot,n,sp)=>{c.save();c.rotate(rot);const d=ell(0,0,w,H);ln(d,INKA,15);ln(d,G[1],10);ln(d,G[3],6);ln(d,G[4],2);for(let i=0;i<n;i++){const u=i*TAU/n+t*sp,X=Math.cos(u)*w,Y=Math.sin(u)*H;fl(ell(X,Y,11,9),INKA);fl(ell(X,Y,8.500,6.500),'#fff');fl(ell(X-1.500,Y,4,5),R?'#ff2a3a':'#2b2560');fl(ell(X-1.500,Y,1.400,3),INKA)}c.restore()}
 ring(114,38,.5+Math.sin(t*.7)*.12,6,.8);ring(114,38,-.5-Math.sin(t*.7)*.12,6,-.8);b5Eye(1,t,{a,lid:b.lid,hit:h,rage:R})
 part5(D('M-16 -56L-10 -82L-4 -66L0 -104L4 -66L10 -82L16 -56L0 -46Z'),G,3,-68,24,null,h,3);gem5(0,-60,9,h);part5(D('M-10 52L0 100L10 52L0 44Z'),G,3,64,24,null,h,3);gem5(0,60,7,h);if(R&&!h){ln('M-34 -34L-20 -16L-28 4M38 -28L26 -10L40 10',INKA,5);ln('M-34 -34L-20 -16L-28 4M38 -28L26 -10L40 10','#ff6e55',2.400);for(const X of [-26,4,30])ln(`M${X} 34V${52+Math.sin(t*3+X)*5}`,'#c23a2b',5)}
}
