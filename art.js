// キャラの絵。輪郭は組ごとに一本につなぎ、影と縁の光を付けるアニメ塗り。原点は足元、右向き、高さ約165
const TAU=Math.PI*2,INKA='#170b1c'
let c
const V=(a,l)=>[Math.sin(a)*l,Math.cos(a)*l] // 角度0が真下、正が前
const mix=(a,b,k)=>a+(b-a)*k
// 点をなめらかにつなぐ
function spline(p,q,mv=true){if(mv)p.moveTo(q[0][0],q[0][1]);for(let i=0;i<q.length-1;i++){const a=q[i-1]||q[i],b=q[i],d=q[i+1],e=q[i+2]||d;p.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}return p}
// 太さの変わる帯。手足、髪、柄に使う
function tube(q,w){
 const L=[],R=[],n=q.length;for(let i=0;i<n;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/l*w[i],y=(b[0]-a[0])/l*w[i];L.push([q[i][0]+x,q[i][1]+y]);R.push([q[i][0]-x,q[i][1]-y])}
 const p=new Path2D(),e=q[n-1],f=q[n-2],l=Math.hypot(e[0]-f[0],e[1]-f[1])||1,k=w[n-1]*1.1;spline(p,L);R.reverse();p.quadraticCurveTo(e[0]+(e[0]-f[0])/l*k,e[1]+(e[1]-f[1])/l*k,R[0][0],R[0][1]);spline(p,R,false);const s=q[0],t=q[1],m=Math.hypot(t[0]-s[0],t[1]-s[1])||1;p.quadraticCurveTo(s[0]-(t[0]-s[0])/m*w[0]*1.1,s[1]-(t[1]-s[1])/m*w[0]*1.1,L[0][0],L[0][1]);p.closePath();return p
}
const D=s=>new Path2D(s),ell=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,TAU);return p}
const smooth=(...q)=>{const n=q.length,p=new Path2D();p.moveTo(...q[0]);for(let i=0;i<n;i++){const a=q[(i-1+n)%n],b=q[i],d=q[(i+1)%n],e=q[(i+2)%n];p.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}p.closePath();return p}
const off=(p,x,y)=>{const o=new Path2D();o.rect(-900,-900,1800,1800);o.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return o}
// 塗り：地、影（左下）、縁の光（右上）
function cel(p,base,shade,hi,s=1){c.fillStyle=base;c.fill(p);c.save();c.clip(p);if(shade){c.fillStyle=shade;c.fill(off(p,3.4*s,-3.2*s),'evenodd')}if(hi){c.fillStyle=hi;c.fill(off(p,-1.3*s,1.5*s),'evenodd')}c.restore()}
// 組：先に全部の輪郭、次に塗り。継ぎ目に線が出ない
function grp(list,w=2){c.lineJoin=c.lineCap='round';c.strokeStyle=INKA;c.lineWidth=w*2;for(const a of list)c.stroke(a[0]);for(const a of list)cel(...a)}
const ln=(d,col=INKA,w=1.2)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(typeof d==='string'?D(d):d)}
const fl=(d,col)=>{c.fillStyle=col;c.fill(typeof d==='string'?D(d):d)}
function ik(s,t,l1,l2,bend){let dx=t[0]-s[0],dy=t[1]-s[1],d=Math.min(Math.hypot(dx,dy)||.01,l1+l2-.3);d=Math.max(d,Math.abs(l1-l2)+.3);const a=Math.atan2(dy,dx),b=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d))*bend,e=[s[0]+Math.cos(a+b)*l1,s[1]+Math.sin(a+b)*l1];return[e,[s[0]+Math.cos(a)*d,s[1]+Math.sin(a)*d]]}

// ---- なびく布と髪。根元だけ体に付き、風と重さで揺れる
class Chain{
 constructor(n,len){this.n=n;this.len=len;this.p=null}
 step(x,y,wx,wy,dt){
  if(!this.p||Math.hypot(this.p[0][0]-x,this.p[0][1]-y)>70)this.p=Array.from({length:this.n},(_,i)=>[x+(this.p?0:-i*3),y+i*this.len,x,y+i*this.len])
  if(dt>.034){const n=Math.ceil(dt/.03);for(let i=0;i<n;i++)this.step(x,y,wx,wy,dt/n);return}const P=this.p;for(let i=1;i<this.n;i++){const q=P[i],vx=(q[0]-q[2])*.9,vy=(q[1]-q[3])*.9;q[2]=q[0];q[3]=q[1];q[0]+=vx+wx*dt*dt;q[1]+=vy+wy*dt*dt}
  P[0][0]=x;P[0][1]=y;for(let k=0;k<4;k++)for(let i=1;i<this.n;i++){const a=P[i-1],b=P[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01,f=(d-this.len)/d;if(i===1){b[0]-=dx*f;b[1]-=dy*f}else{a[0]+=dx*f*.5;a[1]+=dy*f*.5;b[0]-=dx*f*.5;b[1]-=dy*f*.5}}
 }
 get q(){return this.p.map(p=>[p[0],p[1]])}
}

// ---- 顔。原点は頭の中心、右ななめ前向き
function eye(x,y,w,h,col1,col2,o={}){
 c.save();c.translate(x,y);if(o.shut){ln(`M${-w} 1Q0 ${h*.7} ${w} -1`,INKA,2.2);c.restore();return}
 const s=new Path2D(`M${-w} ${h*.1}C${-w*.8} ${-h*.95} ${w*.6} ${-h*1.1} ${w} ${-h*.35}C${w} ${h*.45} ${w*.45} ${h*.85} ${-w*.1} ${h*.82}C${-w*.7} ${h*.75} ${-w*.95} ${h*.5} ${-w} ${h*.1}`);fl(s,'#fff8f4');c.save();c.clip(s);fl(`M${-w} ${-h*1.1}H${w}V${-h*.4}Q0 ${-h*.75} ${-w} ${-h*.1}Z`,'#c9a9bd')
 const g=c.createLinearGradient(0,-h*.8,0,h*.85);g.addColorStop(0,col1);g.addColorStop(1,col2);c.fillStyle=g;c.fill(ell(w*.16,-h*.02,w*.62,h*.84));ln(ell(w*.16,-h*.02,w*.62,h*.84),col1,1);fl(ell(w*.2,-h*.02,w*.24,h*.38),'#1a0510');fl(ell(w*.16,h*.5,w*.36,h*.2),'#ffffff55');fl(ell(-w*.1,-h*.42,w*.24,h*.24),'#fff');fl(ell(w*.42,h*.32,w*.1,h*.11),'#fff');c.restore()
 fl(`M${-w*1.18} ${h*.22}C${-w*.9} ${-h*1.1} ${w*.6} ${-h*1.35} ${w*1.16} ${-h*.5}C${w*.6} ${-h*.98} ${-w*.55} ${-h*.86} ${-w*.86} ${h*.12}Z`,INKA);ln(`M${-w*.3} ${h*.9}Q${w*.3} ${h*.98} ${w*.7} ${h*.6}`,INKA,.9);c.restore()
}
const FACE='M-13 -9C-14 2 -11 8 -5 14C-1 18 4 21 8 21C12 19 16 13 17.5 6C18 2 18.5 -4 17 -10C12 -20 -8 -20 -13 -9Z'
function head13(o={}){ // 髪は前へこぼれ、黒い仮面が手前の目元からあごまで覆う
 const N='#33262a',NS='#170e12',NH='#8d6f75'
 grp([[D('M-30 30C-32 8 -30 -20 -16 -31C-4 -39 14 -37 20 -27C24 -18 20 -8 14 0L2 30Z'),'#241a1e','#120a0e',null]],2)
 // 首
 grp([[D('M-9 10L-10 34L10 34L9 14Z'),'#b9b0b8','#7d737f',null]],1.6)
 const f=D('M-13 -9C-14.4 3 -11.6 11 -5.4 17.6C-1 22 3.6 24.6 7 24.6C11 22.6 15.4 16 17 8C18 3 18.6 -4 17 -11C12 -22 -8 -22 -13 -9Z');cel(f,'#ddd6db','#978c99',null,.8);c.save();c.clip(f)
 fl('M-15 -20H20V-6L16 -3L11 -9L4 -8L-15 0Z','#978c99')
 fl('M-18 -24L3 -24C5 -17 8.6 -11 9.4 -5.6C11 -1.6 14 .6 20 1.6V30H-18Z','#1b1417');fl('M3 -24C5 -17 8.6 -11 9.4 -5.6C11 -1.6 14 .6 20 1.6V3C13 2.4 9.4 -.4 7.8 -5C6 -11 3 -17 .6 -24Z','#5b484e');fl('M-11 12C-7 17 -2 21 5 24L-6 26L-14 16Z','#3a2c31');c.restore()
 ln(f,INKA,1.4)
 // 歯をむき出した笑い
 fl('M-5.4 8.4C0 13.4 10 13.8 16.6 6.4C16.4 13.4 12.6 18.6 7.4 18.8C1 19 -4 14.6 -5.4 8.4Z',INKA);fl('M-3.8 10C1.6 14 9.8 14 15.6 8.4C15 13 12 17 7.4 17.3C2.4 17.4 -2 14.4 -3.8 10Z','#fbf5ee');ln('M-2.6 12.8C2 16 9.6 16 14.6 11.4',INKA,.9);ln('M-.6 11.7L-.4 15M2.4 12.9L2.7 16.4M5.6 13.3L5.8 17.2M8.8 12.9L8.9 17M11.7 11.4L11.5 15.8M13.8 9.6L13.4 13.6',INKA,.8)
 // 細くつり上がった目。黒い仮面に白目が浮く
 c.save();c.rotate(-.1);sharp(-.6,-2.6,7.6,5.6,'#b8201c','#ff8f4a',o);sharp(13.4,-1.8,4.4,5,'#b8201c','#ff8f4a',o);c.restore()
 if(o.glow){c.save();c.globalCompositeOperation='lighter';for(const x of [.6,13.6]){const g=c.createRadialGradient(x,-3,0,x,-3,11);g.addColorStop(0,'#ff3a2acc');g.addColorStop(1,'#ff3a2a00');c.fillStyle=g;c.fillRect(x-12,-15,24,24)}c.restore()}
 for(const [x,y,q] of [[-6.6,4.4,1.5],[-3.2,6.6,1.6],[-9,1.4,1.2],[15.6,3.6,1.2]])fl(ell(x,y,q,q*1.1),'#f0302a')
 // 銀髪：前にこぼれる束
 grp([[D('M-11 -20C-6 -32 12 -36 21 -27C29 -25 33 -18 35 -8C31 -13 28 -14 26 -14C29 -7 29 0 25 8C24.6 1 23 -4 20.6 -7.6C21.6 0 20.4 7 16.4 13C17 5 16.4 -2 13.6 -7.4C13.6 -3 12.4 .6 9.4 4C9.6 -3.4 8.4 -9 5.4 -13.4C4.4 -10.6 2 -8 -1.6 -6.4C-1 -10 -1.4 -13 -2.6 -15.4C-5 -12 -8 -9.4 -13 -7C-10.6 -11.6 -10.4 -16 -11 -20Z'),'#d9d6de','#8d8794','#fff']],1.5)
 ln('M1 -29C5 -23 6.4 -18 5.4 -13.4M10 -31C14.6 -23 15 -14 13.6 -7.4M17 -29C21.6 -22 22 -14 20.6 -7.6M-5 -27C-2.6 -23 -2 -19 -2.6 -15.4','#77717f',1.1);fl('M-6 -22C2 -28 14 -29 23 -21C14 -25 4 -24 -4 -17Z','#ffffffd0')
 // フード：薄い布が後ろへ尖り、肩へ長く垂れる
 grp([[D('M-38 46C-31 30 -31 14 -31 2C-32 -6 -38 -11 -50 -12L-39 -20L-49 -32C-37 -30 -30 -31 -23 -35C-10 -42 11 -41 21 -28C11 -33 0 -32 -8 -26C-16 -19 -18 -9 -16.6 3C-15.4 15 -11 25 -9 40C-17 48 -28 50 -38 46Z'),N,NS,NH]],1.9)
 ln('M-25 8C-28 -7 -24 -21 -12 -31M-37 -20C-31 -18 -28 -13 -27 -7M-24 44C-23 28 -23 18 -25 10M-15 42C-17 30 -20 22 -21 14',INKA,1.2);fl('M-21 -29C-10 -37 6 -38 15 -31C4 -35 -8 -33 -17 -25Z','#6a5157')
}
// 切れ長の目
function sharp(x,y,w,h,col1,col2,o={}){
 c.save();c.translate(x,y);if(o.shut){ln(`M${-w} 0Q0 ${h*.6} ${w} -1`,INKA,2);c.restore();return}
 const q=D(`M${-w} ${h*.02}C${-w*.5} ${-h*.72} ${w*.5} ${-h*.86} ${w} ${-h*.5}C${w*.9} ${h*.24} ${w*.3} ${h*.62} ${-w*.2} ${h*.56}C${-w*.7} ${h*.46} ${-w*.9} ${h*.24} ${-w} ${h*.02}`);fl(q,'#fffaf4');c.save();c.clip(q);const g=c.createLinearGradient(0,-h*.7,0,h*.6);g.addColorStop(0,col1);g.addColorStop(1,col2);c.fillStyle=g;c.fill(ell(w*.2,-h*.08,w*.46,h*.66));ln(ell(w*.2,-h*.08,w*.46,h*.66),col1,1);fl(ell(w*.22,-h*.08,w*.17,h*.28),'#1a0510');fl(ell(w*.02,-h*.34,w*.15,h*.17),'#fff');fl(`M${-w} ${-h}H${w}V${-h*.44}Q0 ${-h*.62} ${-w} ${-h*.02}Z`,'#2a142866');c.restore()
 fl(`M${-w*1.25} ${h*.12}C${-w*.6} ${-h*.95} ${w*.5} ${-h*1.14} ${w*1.18} ${-h*.72}C${w*.5} ${-h*.72} ${-w*.4} ${-h*.62} ${-w*1.25} ${h*.12}Z`,INKA);ln(`M${-w*.2} ${h*.64}Q${w*.4} ${h*.6} ${w*.8} ${h*.2}`,INKA,1);c.restore()
}
function headF(o={}){ // 面長、切れ長の青緑の目、額で分かれる深紅の直毛
 grp([[D('M-9 10L-9 32L9 32L8 14Z'),'#f3d2bb','#d39c86',null]],1.6)
 const R='#c23a2b',RS='#74181d',RH='#f08060'
 fl('M-15 -18H16V20L-16 26Z',RS);const f=D('M-13 -9C-14.4 3 -11.6 11 -5.4 17.6C-1 22 3.6 25 7 25C11 23 15.4 16 17 8C18 3 18.6 -4 17 -11C12 -22 -8 -22 -13 -9Z');cel(f,'#fde3d0','#e0aa96',null,.8);c.save();c.clip(f);fl('M-15 -22H20V-9L15 -7L11 -11L6 -3L2 -11L-6 -8L-10 2L-15 4Z','#e0aa96');c.restore();ln(f,INKA,1.4)
 sharp(-.4,-1.4,7.4,6.2,'#1d5f70','#8fe6dc',o);sharp(13.4,-1.8,4.4,5.8,'#1d5f70','#8fe6dc',o);ln('M-7.6 -8.6Q-1 -10.8 5.4 -7.4','#8c1f1f',2);ln('M10.6 -7.6Q14 -10 17 -9.4','#8c1f1f',1.8);ln('M8.8 1.4L11.4 10L8.6 10.8','#c98670',1.1);ln('M3.6 16.8Q7.6 15.6 12 16.6','#7c2f28',1.5);ln('M6.2 19.2H9.6','#d39c86',1.1)
 // 前髪：分け目から目の間へ落ちる束
 grp([[D('M-14 8C-24 -4 -21 -26 -2 -30C13 -33 22 -22 20 -8C20 0 19 8 16.6 14C17 4 16 -5 12.6 -12C12.4 -5 10.6 1 7.4 6C8 -2 6.8 -10 3.4 -16C1 -11 -3 -7.6 -8 -5C-11 0 -11.4 8 -11 14C-12.4 12.6 -13.4 10.6 -14 8Z'),R,RS,RH]],1.5)
 ln('M3 -29C1 -24 1.6 -20 3.4 -16M8 -29C11.6 -24 13 -18 12.6 -12M-4 -29C-9 -22 -10 -14 -8 -5M-10 -26C-16 -18 -17 -8 -14.6 2',RS,1.2);fl('M-14 -14C-8 -23 6 -26 16 -19C7 -22 -4 -20 -12 -10Z','#f79a7ccc')
 // 片側だけの金の筒と、下へ広がる毛束
 grp([[D('M-18 24C-22 34 -23 44 -21 54C-16 50 -10 48 -7 50C-7 40 -8 32 -10.6 24Z'),R,RS,RH]],1.5);grp([[D('M-19 0L-10 -1.4L-9.4 26L-19.4 27Z'),'#ffd24a','#bf7f1c','#fff6c0']],1.5);for(let y=3;y<26;y+=4)ln(`M-18.6 ${y+1.4}L-14.4 ${y-1}L-10 ${y+1}`,'#a8681c',1)
}
// ---- 武器
function scytheArt(k=1,glow){ // 柄まで赤い大鎌。原点が手、柄は上（-y）へ、刃先は+x
 c.save();c.scale(k,k);const b=D('M4 -58C12 -56 18 -60 17 -68C16 -76 9 -78 10 -86C12 -92 20 -88 22 -96C24 -102 22 -108 19 -114C46 -112 76 -94 94 -66C108 -44 114 -14 108 22C98 -4 82 -22 60 -30C44 -35 30 -30 22 -34C14 -38 14 -46 4 -44Z');if(glow){ln(b,'#ff2a2a30',24);ln(b,'#ff2a2a50',13)}
 grp([[tube([[0,56],[-1,10],[0,-40],[3,-112]],[3.4,3.8,4,4.6]),'#e8443a','#8e1a22','#ffb09a'],[b,'#f0402f','#a3161f','#ffc4ac']],2.1)
 fl('M30 -104C58 -96 82 -76 94 -48C102 -28 105 -8 105 8C94 -24 76 -46 52 -58C40 -64 30 -66 26 -74C26 -84 34 -92 30 -104Z','#ff6e55');fl('M46 -94C70 -82 88 -62 96 -38C84 -60 66 -78 42 -88Z','#ffd8c8');ln('M58 -34C76 -28 92 -14 101 4','#7e0f1a',1.6);for(const y of [40,30,20])ln(`M-3.6 ${y}L3.6 ${y-3}`,'#7e0f1a',2);c.restore()
}
function gunArt(){ // 回転式拳銃
 grp([[D('M-3 -2C-6 4 -8 10 -8 16L0 17.6C1 11 3 6 6 3Z'),'#4a3034','#22141a','#9a7a80'],[D('M-6 -8L36 -8.4L38 -5V-2L35 .4L16 .6L13 4L4 4.6L-4 1Z'),'#3a3036','#1a1216','#cfc4cc']],1.6);grp([[D('M6 -9.6H18V3H6Z'),'#8d8590','#4a4350','#fff']],1.3);ln('M9 -9V2.4M12 -9V2.4M15 -9V2.4','#2a2228',1);fl('M20 -6.8H36V-5H20Z','#ff4236');ln('M8 4Q11 9.6 4.6 10',INKA,1.5)
}

// ---- 13
const BONE={th:37,sh:38,to:41,ua:25,fa:25}
class Coat{constructor(){this.t=[0,1,2,3].map(i=>new Chain(6,17+i*1.2))}step(h,ch,wx,wy,dt){this.t.forEach((q,i)=>q.step(h[0]-9+i*5.4,h[1]-7+i*.9,wx*(1.05-i*.13)+Math.sin(performance.now()/90+i*1.7)*420,wy*(.7+i*.42)+Math.cos(performance.now()/120+i)*300,dt))}}
// 走りの形。wは歩幅の位相
function runPose(w,o={}){const leg=q=>{const t=.22+Math.sin(q)*.98,b=.22+1.5*Math.max(0,Math.cos(q-.25))**1.2;return[t,t-b]};return{h:68+Math.abs(Math.sin(w+.5))*10-4,lean:.42+Math.sin(w*2)*.05,head:-.22-Math.sin(w*2)*.05,lf:leg(w),lb:leg(w+Math.PI),hf:[23-Math.sin(w)*17,29-Math.abs(Math.sin(w))*7],hb:[-20+Math.sin(w)*5,20],rho:-2.0+Math.sin(w*2-.8)*.13,...o}}
const POSE={
 stand:{h:74,lean:.03,head:0,lf:[.2,.06],lb:[-.2,-.28],hf:[13,42],hb:[-17,40],rho:-.5},
 jump:{h:76,lean:.26,head:-.12,lf:[1.45,-.5],lb:[-.55,-1.1],hf:[34,-10],hb:[-30,-4],rho:-2.45},
 fall:{h:72,lean:-.08,head:.12,lf:[.95,-.3],lb:[-.2,-1.2],hf:[32,-26],hb:[-34,-24],rho:-1.35},
 ride:{h:52,lean:.24,head:-.1,lf:[1.25,.05],lb:[-.45,-1.3],hf:[33,4],hb:[-30,2],rho:-1.8},
 rideUp:{h:46,lean:.66,head:-.4,lf:[1.4,-.1],lb:[-.6,-1.45],hf:[26,24],hb:[-32,-8],rho:-2.35},
 rideDown:{h:50,lean:-.34,head:.24,lf:[1.4,.45],lb:[.35,-.95],hf:[34,-18],hb:[-30,14],rho:-1.55}, // 光の道をすべる
 slash:{h:60,lean:.42,head:-.2,lf:[1.05,.1],lb:[-.75,-1.0]},
 gun:{h:64,lean:-.04,head:0,lf:[.72,-.08],lb:[-.5,-.86]},
 hurt:{h:72,lean:-.5,head:.3,lf:[.9,.2],lb:[.3,-.5],hf:[24,-20],hb:[-20,-26],rho:-2.4}}
const lerpPose=(a,b,k)=>{const o={};for(const n in a)o[n]=Array.isArray(a[n])?a[n].map((v,i)=>mix(v,(b[n]||a[n])[i],k)):mix(a[n],b[n]??a[n],k);return o}
// o: pose, coat, rot, flip, aim(銃の角度), aim2, swing(鎌の角度), dark(変貌), alpha, wind:[x,y], dt
function thirteen(x,y,k,o={}){
 const P=o.pose||POSE.stand,B=BONE;c.save();c.translate(x,y);c.scale(k*(o.flip?-1:1)*(o.turn??1),k);if(o.sq)c.scale(1-o.sq*.6,1+o.sq);if(o.alpha!=null)c.globalAlpha=o.alpha;if(o.rot){c.translate(0,-78);c.rotate(o.rot);c.translate(0,78)}
 const hip=[0,-P.h],up=(l,s=0)=>[hip[0]+Math.sin(P.lean)*l+Math.cos(P.lean)*s,hip[1]-Math.cos(P.lean)*l+Math.sin(P.lean)*s],ch=up(B.to-6),nk=up(B.to+4)
 const coat=o.coat||(thirteen.c??=new Coat());if(!o.still)coat.step(hip,ch,...(o.wind||[-500,1500]),o.dt||.016)
 const leg=(s,a,back)=>{const p0=[hip[0]+s*4.5,hip[1]],d=V(a[0],B.th),k1=[p0[0]+d[0],p0[1]+d[1]],e=V(a[1],B.sh),an=[k1[0]+e[0],k1[1]+e[1]],m=(q,r,t)=>[mix(q[0],r[0],t),mix(q[1],r[1],t)],f=a[1]+1.35
  const toe=[an[0]+Math.sin(f)*13,an[1]+Math.cos(f)*13+1],heel=[an[0]-Math.sin(f)*4,an[1]-Math.cos(f)*4]
  grp([[tube([p0,m(p0,k1,.5),k1,m(k1,an,.35)],[9.5,8.6,6,6]),back?'#2a2023':'#40333a',back?'#160f12':'#231a1f',back?null:'#8a7078'],[tube([m(k1,an,.12),m(k1,an,.45),m(k1,an,.86),an],[6.4,7,4.6,5]),back?'#1c1417':'#2b2024','#0f090c',back?null:'#8a7078'],[tube([heel,an,toe],[4.4,5.6,3]),back?'#1c1417':'#2b2024','#0f090c',back?null:'#8a7078']],1.8)
  for(const t of [.3,.52]){const q=m(k1,an,t),n=[Math.cos(a[1]),-Math.sin(a[1])];ln(new Path2D(`M${q[0]-n[0]*6} ${q[1]-n[1]*6}L${q[0]+n[0]*6.2} ${q[1]+n[1]*6.2}`),back?'#756b8a':'#c9c2dc',1.8)}}
 const swing=o.swing!=null,sB=up(B.to-9,-8),sF=up(B.to-9,9)
 const arm=(s,t,back,bend=1)=>{const [e,h]=ik(s,t,B.ua,B.fa,bend),l=Math.hypot(h[0]-e[0],h[1]-e[1])||1,ux=(h[0]-e[0])/l,uy=(h[1]-e[1])/l,m=k=>[mix(e[0],h[0],k),mix(e[1],h[1],k)],u=k=>[mix(s[0],e[0],k),mix(s[1],e[1],k)],nx=-uy,ny=ux,X=(a,b)=>`${h[0]+ux*a+nx*b} ${h[1]+uy*a+ny*b}`
  grp([[tube([s,u(.35),u(.75)],[8,8.4,6.4]),back?'#aaa1aa':'#ddd6db',back?'#766c78':'#978c99',null]],1.8);grp([[tube([u(.6),e,m(.35)],[7,6.4,6.6]),back?'#1f1619':'#2f2327',back?'#0f090c':'#170e12',back?null:'#8d6f75']],1.8)
  // 大きな籠手と鉤爪
  grp([[D(`M${X(-15,-8)}L${X(-3,-8.6)}L${X(3,-6)}L${X(3,6)}L${X(-3,8.6)}L${X(-15,8)}Z`),back?'#2b2226':'#43363c','#170e12',back?null:'#b79aa2'],...[-5.4,-1.8,1.8,5.2].map(q=>[D(`M${X(1,q-2.3)}Q${X(9,q*1.5-3)} ${X(14,q*1.1+1.5)}Q${X(8,q*1.3+2)} ${X(1,q+2.3)}Z`),back?'#1f1619':'#33282d','#0f090c',back?null:'#b79aa2'])],1.6);ln(`M${X(-8,-8)}L${X(-5,0)}L${X(-8,8)}`,'#ff4236',2);return h}
 const wep=(h,rho,g)=>{c.save();c.translate(h[0],h[1]);c.rotate(rho);scytheArt(.86,g);c.restore()},gun=(h,a)=>{c.save();c.translate(h[0],h[1]);c.rotate(a);if(Math.cos(a)<0)c.scale(1,-1);gunArt();c.restore()}
 // 黒い羽の翼（変貌）
 if(o.dark){const f=Math.sin(performance.now()/110),w=up(B.to-12,-7);for(const b of [true,false]){c.save();c.translate(w[0],w[1]);c.rotate(b?.45:.1);c.scale(o.wing??1,o.wing??1);wingArt(f,b,['#33262c','#120a0e','#4a363d','#1c1216','#5e454d','#2a1c21']);c.restore()}}
 if(swing===false&&o.aim2==null)wep(ik(sB,[sB[0]+P.hb[0],sB[1]+P.hb[1]],B.ua,B.fa,1)[1],P.rho,o.dark)
 // コートの裾
 const Q=coat.t.map(q=>q.q),hem=[];const cl=new Path2D();spline(cl,[up(12,-10),...Q[0].slice(1)]);const tips=Q.map(q=>q[5]);for(let i=0;i<3;i++){const a=Q[i][4],b=Q[i+1][4],t=tips[i+1];cl.quadraticCurveTo(mix(tips[i][0],a[0],.5),mix(tips[i][1],a[1],.5),mix(a[0],b[0],.5),mix(a[1],b[1],.5));cl.quadraticCurveTo(mix(t[0],b[0],.3),mix(t[1],b[1],.3),t[0],t[1])}
 spline(cl,Q[3].slice(1).reverse().concat([up(8,9)]),false);cl.closePath()
 leg(-1,P.lb,true)
 if(!swing&&o.aim2==null)arm(sB,[sB[0]+P.hb[0],sB[1]+P.hb[1]],true);else if(o.aim2!=null){const h=arm(sB,[sB[0]+Math.cos(o.aim2)*48,sB[1]+Math.sin(o.aim2)*48],true);gun(h,o.aim2+(o.tw2||0))}
 grp([[cl,'#33262a','#170e12','#8d6f75']],2);c.save();c.clip(cl);for(const i of [1,2]){const q=Q[i];ln(spline(new Path2D(),q),'#17101f',1.5)}const li=new Path2D();spline(li,Q[3].slice(1));li.lineTo(Q[2][5][0],Q[2][5][1]);spline(li,Q[2].map((p,i)=>[mix(p[0],Q[3][i][0],.35),mix(p[1],Q[3][i][1],.35)]).slice(1).reverse(),false);fl(li,'#6b1c22');c.restore()
 leg(1,P.lf,false)
 // 胴：前の開いた袖なし、交差ベルト、鎖
 const T=(a,b)=>up(a,b),J=(...q)=>{const p=new Path2D();q.forEach((v,i)=>p[i?'lineTo':'moveTo'](...v));return p},skin=smooth(T(-3,-8),T(14,-8),T(30,-12),T(43,-10),T(46,0),T(42,11),T(29,13),T(13,9),T(-3,9.5));grp([[skin,'#ddd6db','#978c99','#fff']],2)
 c.save();c.clip(skin);const M='#8a7f8c';ln(spline(new Path2D(),[T(31,-7),T(28,-1),T(31,4)]),M,1.5);ln(spline(new Path2D(),[T(31,4),T(28,9),T(31,13)]),M,1.5);ln(J(T(42,4),T(2,4.4)),M,1.3);for(const y of [22,15,8])ln(spline(new Path2D(),[T(y,-3),T(y-1.6,4),T(y,10)]),M,1.1);c.restore()
 grp([[smooth(T(-5,-9),T(14,-9.5),T(32,-14),T(48,-14),T(52,-6),T(42,-4),T(26,-5),T(8,-4),T(-6,-2)),'#33262a','#170e12','#8d6f75'],[J(T(38,-12),T(46,-21),T(51,-8)),'#33262a','#170e12','#8d6f75']],1.8)
 c.save();c.clip(skin);for(const [a,b] of [[T(41,-6),T(14,13)],[T(42,12),T(16,-6)]]){ln(J(a,b),INKA,6);ln(J(a,b),'#2b2024',4);ln(J(a,b),'#6a5459',.9)}c.restore();{const q=T(28,4.4);grp([[J([q[0],q[1]-5],[q[0]+4.6,q[1]],[q[0],q[1]+5],[q[0]-4.6,q[1]]),'#eceaf0','#8d8794','#fff']],1.2)}
 for(let i=0;i<11;i++){const u=i/10,q=T(mix(46,8,u)-Math.sin(u*3.1)*7,mix(-7,12,u));ln(ell(q[0],q[1],2.8,1.9,i&1?.9:-.5),INKA,3);ln(ell(q[0],q[1],2.8,1.9,i&1?.9:-.5),'#c9c4d0',1.5)}
 {const q=[T(1,-9.5),T(-2,0),T(1,10)];ln(spline(new Path2D(),q),INKA,8);ln(spline(new Path2D(),q),'#241a1e',5.4);const b=T(-1,4);grp([[J([b[0]-4,b[1]-3.6],[b[0]+4,b[1]-3.6],[b[0]+4,b[1]+3.6],[b[0]-4,b[1]+3.6]),'#eceaf0','#8d8794','#fff']],1.1)}
 // 頭
 c.save();c.translate(...up(B.to+27,4));c.rotate(P.lean*.35+P.head);c.scale(.86,.86);head13({glow:o.dark||o.glow,shut:o.shut});c.restore()
 {const n=up(B.to+7,2);c.save();c.translate(...n);c.rotate(P.lean+.08);grp([[D('M-9 -4Q1 0 10 -4L10.6 3Q1 7.4 -9.6 3Z'),'#241a1e','#0f090c','#8d6f75']],1.4);for(const x of [-6,-1,4,9])grp([[D(`M${x-1.9} ${1.6-Math.abs(x-1)*.12}L${x+.4} 5.6L${x+2} ${1.4-Math.abs(x-1)*.12}Z`),'#f4f1f6','#9a93a2',null]],.8);c.restore()}
 // 手前の腕と武器
 if(swing){const r=o.swing,d=[Math.sin(r),-Math.cos(r)],pv=[mix(sB[0],sF[0],.5)+d[0]*17,mix(sB[1],sF[1],.5)+d[1]*17+6];arm(sB,[pv[0]-d[0]*12,pv[1]-d[1]*12],true);if(o.smear){const A=c.globalAlpha;for(let i=5;i>0;i--){c.globalAlpha=A*(.5-i*.07);wep(pv,r-o.smear*i/5,true)}c.globalAlpha=A}wep(pv,r,true);arm(sF,[pv[0]+d[0]*7,pv[1]+d[1]*7],false,Math.sin(r)>-.2?1:-1)}
 else if(o.aim!=null){const q=o.kick||0,h=arm(sF,[sF[0]+Math.cos(o.aim)*(49-q*9),sF[1]+Math.sin(o.aim)*(49-q*9)],false);gun(h,o.aim-q*.35+(o.tw||0))}
 else{const h=arm(sF,[sF[0]+P.hf[0],sF[1]+P.hf[1]],false);if(!o.noGun)gun(h,.25+P.lean)}
 c.restore()
}
// ---- ファースト（飛んでいる姿）
class Hair{constructor(){this.t=[0,1,2,3].map(i=>new Chain(7,17+i*1));this.s=[0,1,2].map(i=>new Chain(5,13))}}
function wingArt(f,back,col){
 const C=col||(back?['#f2d766','#c9992f','#f7e48c','#d8ae44','#fbeea8','#e2bf5c']:['#ffe672','#dfab36','#fff2a4','#ecc452','#fffbd6','#f6dc84']);c.save();c.rotate(-.3-f*.4);c.scale(-1,1)
 const tier=(n,r0,r1,a0,a1)=>{const p=new Path2D(),st=(a1-a0)/(n-1);p.moveTo(-2,8);for(let i=0;i<n;i++){const u=i/(n-1),a=mix(a0,a1,u)+f*.1*u,r=mix(r0,r1,u**1.15),P=(q,k)=>[Math.cos(q)*r*k,Math.sin(q)*r*k],A=P(a-st*.42,.84),t1=P(a-st*.34,1.0),t2=P(a+st*.02,1.07),B=P(a+st*.56,.86),tp=P(a+st*.2,1.05);if(!i)p.bezierCurveTo(4,-26,A[0]*.5,A[1]-10,A[0],A[1]);else p.lineTo(...A);p.quadraticCurveTo(...t1,...t2);p.bezierCurveTo(...tp,...P(a+st*.5,.98),...B)}p.quadraticCurveTo(10,18,-2,8);p.closePath();return p}
 grp([[tier(13,142,62,-.95,1.15),C[0],C[1],'#fffbe0']],2);const q=new Path2D();for(let i=0;i<12;i++){const a=mix(-.95,1.15,(i+.5)/12)+f*.1*i/12,r=mix(142,62,((i+.5)/12)**1.15);q.moveTo(Math.cos(a)*r*.6,Math.sin(a)*r*.6);q.lineTo(Math.cos(a)*r*.9,Math.sin(a)*r*.9)}ln(q,C[1],1.2);grp([[tier(10,98,46,-.9,1),C[2],C[3],'#fffbe0']],1.2);grp([[tier(6,56,30,-.82,.82),C[4],C[5],'#fff']],1.1);c.restore()
}
function first(x,y,k,o={}){
 const t=performance.now()/1000,f=Math.sin(t*5),h=o.hair||(first.h??=new Hair()),w=o.wind||[-300,900];c.save();c.translate(x,y);c.scale(k*(o.flip?-1:1),k);if(o.alpha!=null)c.globalAlpha=o.alpha;c.translate(0,-92+f*2);c.rotate(o.rot||0);c.translate(0,92)
 const HC=[7,-157];h.t.forEach((q,i)=>q.step(-10+i*4,-164+i*7,w[0]*(1.1-i*.16)+Math.sin(t*7+i)*260,w[1]*(.5+i*.24),o.dt||.016));h.s.forEach((q,i)=>q.step(-9+i*9,-84,w[0]*(.75-i*.2)+Math.sin(t*6+i*1.3)*260,w[1]*(.8+i*.25),o.dt||.016))
 // 光輪
 c.save();c.translate(HC[0]-4,HC[1]-6);c.scale(.86,1);c.rotate(t*.4);ln(ell(0,0,36),INKA,5);for(let i=0;i<16;i++){c.rotate(TAU/16);grp([[D(`M36 -2.2L${i&1?45:56} 0L36 2.2Z`),'#ffd34a','#e79a28']],1)}ln(ell(0,0,36),'#ffd84a',2.8);ln(ell(0,0,30),'#ffd84a',1.4);c.restore()
 c.save();c.translate(-4,-116);c.rotate(.42);wingArt(f*.8,true);c.restore()
 c.save();c.translate(-4,-118);wingArt(f,false);c.restore()
 // 後ろ髪
 {const Q=h.t.map(q=>q.q),W=[9,10,10,9,7,4.6,1];grp([...Q.map((q,i)=>[tube(q,W.map((w,n)=>w*(1+(i%2)*.12))),'#c23a2b','#74181d',i?null:'#f08060']),...[0,1,2].map(i=>[tube(Q[i].map((p,n)=>[mix(p[0],Q[i+1][n][0],.5)-n*1.6,mix(p[1],Q[i+1][n][1],.5)]),[9,10,9,8,6,3.4,.8]),'#ab2f27','#74181d',null])],2);for(const q of Q)ln(spline(new Path2D(),q.slice(0,6)),'#74181d',1.1)}
 // 裾と脚
 const leg=(a,b,s,col)=>{const p=[s,-86],q=V(a,36),kn=[p[0]+q[0],p[1]+q[1]],r=V(b,38),an=[kn[0]+r[0],kn[1]+r[1]],m=(t)=>[mix(kn[0],an[0],t),mix(kn[1],an[1],t)];grp([[tube([p,[mix(p[0],kn[0],.5),mix(p[1],kn[1],.5)],kn],[9,8,6]),col[0],col[1],'#fff'],[tube([m(-.08),m(.35),m(.85),an,[an[0]+Math.sin(b+.5)*13,an[1]+Math.cos(b+.5)*13]],[6.4,7,4.6,4.8,2.4]),col[2],col[3],'#fff3b0']],1.8)}
 leg(-.25+f*.04,-.85+f*.05,-4,['#e9dcd8','#b9a3b5','#e0a138','#a5651c'])
 {const Q=h.s.map(q=>q.q),p=new Path2D();spline(p,[[-10,-98],...Q[0]]);for(let i=0;i<2;i++){const b=Q[i+1][4],a=Q[i][3];p.quadraticCurveTo(a[0]+4,a[1]+6,mix(Q[i][4][0],b[0],.5),mix(Q[i][4][1],b[1],.5)-9);p.lineTo(b[0],b[1])}spline(p,Q[2].slice().reverse().concat([[12,-98]]),false);p.closePath();grp([[p,'#fffdf6','#cdbcd6','#ffffff']],2);c.save();c.clip(p);ln(spline(new Path2D(),Q[1]),'#b9a3c5',1.3);for(const q of Q)ln(new Path2D(`M${q[4][0]-14} ${q[4][1]-7}L${q[4][0]+14} ${q[4][1]-7}`),'#ffc93f',3);c.restore()}
 leg(.5+f*.04,-.35+f*.05,5,['#fffaf4','#cbb9cf','#ffc93f','#c67d1c'])
 const arm=(s,tg,back)=>{const [e,q]=ik(s,tg,25,25,1),u=k=>[mix(s[0],e[0],k),mix(s[1],e[1],k)],m=k=>[mix(e[0],q[0],k),mix(e[1],q[1],k)],l=Math.hypot(q[0]-e[0],q[1]-e[1])||1,nx=-(q[1]-e[1])/l,ny=(q[0]-e[0])/l;grp([[tube([s,u(.4),e],[7.6,7.4,5.6]),back?'#e8bfa8':'#fde3d0','#d39c86',null]],1.8);{const a=u(.42),v=[-(e[1]-s[1])/25,(e[0]-s[0])/25],w=k=>`M${a[0]+v[0]*8}  ${a[1]+v[1]*8}L${a[0]-v[0]*8} ${a[1]-v[1]*8}`;ln(w(),INKA,8);ln(w(),'#fff',5.4);ln(w(),'#ffd24a',1.5)}
  grp([[tube([m(-.14),m(.25),m(.7),q],[7.6,8,6,5]),back?'#dba53a':'#ffd24a','#a8681c','#fff6c0'],[tube([q,[q[0]+(q[0]-e[0])*.24,q[1]+(q[1]-e[1])*.24]],[5,3.4]),back?'#dba53a':'#ffd24a','#a8681c','#fff6c0']],1.8);for(const k of [.12,.34,.56,.78]){const a=m(k),w=7.4-k*3;ln(`M${a[0]+nx*w} ${a[1]+ny*w}Q${a[0]+(q[0]-e[0])*.12} ${a[1]+(q[1]-e[1])*.12} ${a[0]-nx*w} ${a[1]-ny*w}`,'#a8681c',1.3)}return q}
 arm([-5,-121],o.armB||[-26,-98],true)
 // 胴
 const b=smooth([-8,-86],[-8,-102],[-13,-118],[-10,-129],[3,-131],[14,-126],[14,-113],[9,-101],[10,-87]);grp([[b,'#3a2f33','#1a1216','#8d7a80']],2);c.save();c.clip(b);ln('M4 -114V-88','#120b0e',1.3);for(const y of [-108,-101,-94])ln(`M-4 ${y}Q4 ${y+2.6} 11 ${y}`,'#120b0e',1.2);c.restore();grp([[D('M-10 -95L3 -86L12 -95L12.6 -89L3 -79L-10.6 -88Z'),'#ffd24a','#bf7f1c','#fff6c0']],1.3)
 // 白い肩掛けと金の縁、鳥と太陽の胸飾り
 {const k=D('M-7 -134C-15 -133 -22 -127 -25 -116L-17 -111L-12 -117C-6 -112 -1 -111 4 -110C9 -112 13 -114 16 -118L20 -112L26 -118C24 -128 19 -133 11 -134L3 -126Z');grp([[k,'#fffdf8','#cbbccc','#fff']],2);ln('M-23.6 -117.6L-17 -113.4L-12 -119.6C-6 -114.6 -1 -113.6 4 -112.6C9 -114.6 13 -116.6 16 -120.6L20 -114.6L24.6 -119','#ffd24a',2)}
 grp([[D('M4 -127L7 -121L17 -125L11 -117L7 -115L6 -107L4 -96L2 -107L1 -115L-3 -117L-10 -124L1 -121Z'),'#ffd24a','#bf7f1c','#fff6c0']],1.3);fl(ell(4,-117,2,2.8),'#fff6c0')
 grp([[D('M-7 -141Q4 -137 12 -141L12.6 -133Q4 -128 -7.6 -133Z'),'#ffd24a','#bf7f1c','#fff6c0']],1.4);ln('M-6 -136L-2 -134L1 -136.4L4 -133.6L7 -136.4L10 -134','#a8681c',1)
 const hd=o.hand||[36,-122];{const q=ik([9,-121],hd,25,25,1)[1];c.save();c.translate(...q);c.rotate(o.sword??-.5);grp([[D('M10 -4.5L78 -3.4L96 0L78 3.4L10 4.5Z'),'#fffdf0','#d9c0e0','#fff']],1.7);ln('M14 0H74','#ffc93f',1.6);grp([[D('M10 -3L16 -12L26 -20L14 -17L4 -10L-1 -3V3L4 10L14 17L26 20L16 12L10 3Z'),'#ffd24a','#bf7f1c','#fff6c0'],[D('M-18 -2.8H0V2.8H-18Z'),'#fffdf8','#cbbccc',null],[ell(-20,0,3.6),'#ffd24a','#bf7f1c','#fff6c0']],1.4);c.restore()}arm([9,-121],hd,false)
c.save();c.translate(...HC);c.rotate(-(o.rot||0)*.55);c.scale(.86,.86);headF({shut:o.shut});c.restore();c.restore()
}

// ---- 敵
function soulArt(x,y,k,t,hit){
 const w=Math.sin(t*7)*4;c.save();c.translate(x,y);c.scale(k,k);const g=c.createRadialGradient(0,0,6,0,0,40);g.addColorStop(0,'#7fe3ff90');g.addColorStop(1,'#7fe3ff00');c.fillStyle=g;c.fillRect(-42,-42,84,84)
 grp([[D(`M-20 4C-22 -16 -8 -24 4 -22C20 -20 24 -4 18 8C16 14 24 ${16+w} 34 ${14+w}C26 ${26+w} 12 24 6 20C2 28 -4 30 -10 26C-8 22 -10 18 -13 16C-18 14 -20 10 -20 4Z`),hit?'#fff':'#c8f4ff',hit?'#fff':'#5fa6dc','#ffffff']],2)
 fl('M-15 -4C-12 -10 -7 -9 -4 -3C-7 1 -12 1 -15 -4Z','#241036');fl('M2 -3C5 -9 10 -10 13 -5C10 0 5 1 2 -3Z','#241036');fl(ell(-9,-4,2,2.6),'#ff3d5a');fl(ell(7.5,-4.4,2,2.6),'#ff3d5a');fl('M-9 6C-4 9 3 9 8 5C6 13 -5 14 -9 6Z','#241036');fl('M-6 7.6L-4 10.6L-2 8.4L0 11L2 8.2L4 10L5 7Z','#fff');c.restore()
}
function knightArt(x,y,k,t,o={}){ // 盾を構えた亡霊騎士。左向き
 const s=Math.sin(t*5),b=Math.abs(s)*2;c.save();c.translate(x,y-b);c.scale(k,k);if(o.rot)c.rotate(o.rot)
 grp([[D(`M-14 -30L-${17+s*4} -4L-${26+s*4} 1H-${8+s*3}L-2 -30Z`),'#5d6488','#2c2f4c','#a9b4dc'],[D(`M4 -30L${11+s*4} -4L${2+s*4} 1H${19+s*4}L18 -30Z`),'#4a5074','#24263f',null]],2)
 grp([[D('M10 -84C34 -70 34 -34 30 -14L22 -22L16 -12L8 -24Z'),'#7a2340','#3c0f24','#c14a68']],2)
 grp([[D('M-18 -76C-22 -56 -18 -36 -14 -24L18 -24C24 -40 24 -62 16 -78Z'),'#7b84ac','#3a3f62','#cdd6f4'],[D('M-16 -80C-20 -104 -8 -116 4 -114C20 -112 24 -96 18 -80C10 -74 -8 -74 -16 -80Z'),'#8d97c0','#454b72','#e3eafc'],[D('M4 -112C14 -130 34 -128 40 -112C30 -118 22 -112 16 -104Z'),'#e0384a','#8c1730','#ff9a8a']],2)
 fl('M-17 -98L10 -97L8 -90L-16 -90Z','#140a1c');fl(ell(-10,-94,3.4,2),'#ff4a3a');fl(ell(-1,-93.6,3,1.8),'#ff4a3a');ln('M-14 -86L6 -84','#3a3f62',1.4)
 grp([[D('M12 -60L22 -104L34 -128L30 -100L20 -56Z'),'#d5dcf0','#7c85a8','#fff']],1.8)
 if(!o.broken)grp([[D('M-42 -82C-32 -86 -20 -86 -12 -82C-10 -56 -14 -30 -28 -14C-42 -30 -46 -58 -42 -82Z'),'#c9973c','#6f4318','#ffe6a0']],2.2),fl('M-37 -77C-31 -80 -22 -80 -17 -77C-16 -56 -19 -36 -28 -23C-37 -36 -40 -58 -37 -77Z','#4b2a52'),fl('M-28 -72L-24 -56L-18 -52L-24 -48L-28 -32L-32 -48L-38 -52L-32 -56Z','#ffd769')
 if(o.hit)fl('M-44 -116H40V0H-44Z','#ffffff00');c.restore()
}
function eyeArt(x,y,k,t,o={}){
 const f=Math.sin(t*9);c.save();c.translate(x,y);c.scale(k,k);for(const s of [-1,1]){c.save();c.scale(s,1);c.translate(14,-6);c.rotate(-.2+f*.4);grp([[D('M0 0C10 -22 34 -34 56 -28C48 -22 46 -16 47 -10C38 -10 34 -4 33 4C24 2 18 6 15 12C10 8 4 8 0 8Z'),s<0?'#6c2c78':'#8a3a94','#36133f','#d58ae0']],2);c.restore()}
 grp([[ell(0,0,23,22),o.hit?'#fff':'#f7e9ff','#b79ad0','#fff']],2.2);const a=o.a||Math.PI,px=Math.cos(a)*7,py=Math.sin(a)*7;fl(ell(px,py,13,13.5),'#c0243c');fl(ell(px,py,10,10.5),'#ff7a3c');fl(ell(px,py,3.4,8.6),'#1a0510');fl(ell(px-4,py-5,3,3),'#fff');ln('M-20 -8C-14 -6 -14 -2 -19 2M18 -10C13 -8 14 -3 19 0','#d5476a',1.2)
 fl('M-24 -6C-22 -24 22 -24 24 -6C12 -17 -12 -17 -24 -6Z','#5a2266');ln('M-24 -6C-12 -17 12 -17 24 -6',INKA,1.8);if(o.charge)ln(ell(0,0,26+o.charge*8),'rgba(255,90,60,'+o.charge+')',3);c.restore()
}
function bossArt(x,y,k,t,o={}){ // 門番：割れた仮面と、浮かぶ両腕
 const f=Math.sin(t*2);c.save();c.translate(x,y+f*5);c.scale(k,k);if(o.rot)c.rotate(o.rot);const h=o.hit
 c.save();c.rotate(t*.35);for(let i=0;i<10;i++){c.rotate(TAU/10);grp([[D('M-7 -96L0 -132L7 -96L0 -88Z'),o.rage?'#ff5a48':'#e6b34a',o.rage?'#8c1730':'#8a531c','#ffeab0']],2)}c.restore();ln(ell(0,0,92),INKA,9);ln(ell(0,0,92),o.rage?'#ff5a48':'#e6b34a',5)
 grp([[D(`M-40 26C-60 70 -44 ${110+f*8} -58 ${140+f*8}C-34 ${126+f*6} -30 134 -20 ${156-f*6}C-8 130 4 128 14 ${150+f*8}C20 128 34 122 56 ${138-f*8}C42 108 60 66 40 26Z`),'#3d2350','#1c0e28','#8f5fb0']],2.6);ln('M-22 50C-30 80 -24 100 -30 118M6 52C8 80 2 100 10 122M26 46C32 70 28 90 36 108','#1c0e28',2)
 grp([[D('M-46 -34C-58 -66 -46 -92 -74 -112C-40 -112 -24 -84 -24 -56Z'),'#54386b','#241234','#a77fc8'],[D('M46 -34C58 -66 46 -92 74 -112C40 -112 24 -84 24 -56Z'),'#54386b','#241234','#a77fc8']],2.6)
 grp([[D('M-50 -30C-46 -66 46 -66 50 -30C54 6 32 44 0 62C-32 44 -54 6 -50 -30Z'),h?'#fff':'#fbf0e2',h?'#fff':'#b79ab0','#fff']],2.8)
 fl('M-42 -20C-32 -34 -12 -26 -6 -8C-18 4 -38 0 -42 -20Z','#1a0a1c');fl('M42 -20C32 -34 12 -26 6 -8C18 4 38 0 42 -20Z','#1a0a1c');for(const s of [-1,1]){fl(ell(s*22,-13,6,7),'#ff3a2c');fl(ell(s*22,-13,2,6),'#ffe08a')}
 fl('M-26 24C-10 32 10 32 26 24C20 42 -20 42 -26 24Z','#1a0a1c');fl('M-22 26L-18 35L-13 28.6L-8 38L-3 30L2 38L7 30L12 37L17 28L21 33L23 25.6Z','#fff');ln('M8 -58L2 -44L12 -36L6 -26M-34 14L-26 8L-24 18','#6d4a63',2);fl('M0 -52L5 -41L0 -32L-5 -41Z','#ff3a4a')
 for(const s of [-1,1]){c.save();c.translate(s*92,34+Math.sin(t*2.4+s)*10);c.scale(s,1);c.rotate(o.charge?-.7*o.charge:0);grp([[D('M-12 -20C6 -28 24 -18 26 -4L40 -12L32 4L46 6L32 14L38 28L22 20C10 28 -8 24 -14 10Z'),h?'#fff':'#c9973c','#6f4318','#ffe6a0']],2.4);c.restore()}
 c.restore()
}
function gateArt(x,y,k,open){c.save();c.translate(x,y);c.scale(k,k);const g=c.createRadialGradient(0,-90,10,0,-90,190);g.addColorStop(0,'#fffbe0');g.addColorStop(1,'#fffbe000');c.fillStyle=g;c.fillRect(-200,-290,400,300);grp([[D('M-78 0V-130C-78 -230 78 -230 78 -130V0H54V-128C54 -196 -54 -196 -54 -128V0Z'),'#fffaf0','#cdb6d4','#fff'],[D('M-88 0V-14H-46V0ZM46 0V-14H88V0Z'),'#ffc93f','#b8701a','#fff3b0'],[D('M0 -248L9 -222L30 -214L9 -206L0 -184L-9 -206L-30 -214L-9 -222Z'),'#ffc93f','#c67d1c','#fff3b0']],2.6);fl('M-54 0V-128C-54 -196 54 -196 54 -128V0Z','#fffdf0');ln('M-66 -8V-130C-66 -214 66 -214 66 -130V-8','#ffc93f',3);c.restore()}
