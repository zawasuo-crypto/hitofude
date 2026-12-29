// ドット絵の土台。画面全体を粗い升目に描き、決まった色だけを使って、角のまま拡大する
const PAL='3a5fa8 3a559c 2f3c7c d58ae0 f3b8f0 8f74b4 170b1c 1a0a1c 120a0e 241a1e 33262a 43363c 5b484e 8d6f75 978c99 ddd6db ffffff fff8f4 77717f b7b0be 8e1a22 6b1c22 a3161f e8443a f0402f ff6e55 ffb09a ffd8c8 ff2a3a ff9a2e 4a1020 fde3d0 e0aa96 c98670 c23a2b 74181d f08060 1d5f70 8fe6dc ffe672 dfab36 fff2a4 ecc452 fffbd6 ffd24a bf7f1c a8681c 8a4a1c ffc53a fff3b8 cbbccc e6dce8 c8f4ff 5fa6dc 7fe3ff 7b84ac 3a3f62 cdd6f4 5d6488 2c2f4c d5dcf0 8a3a94 5a2266 b79ad0 3d2350 1c0e28 8f5fb0 54386b a77fc8 9a83b8 7a65a0 5e4784 4a3670 3c2a60 2a1b46 d9b9cf fff3e2 2b2560 45307a 5e3d8c 7a4c9e 9b5f9a c0708f e58a8c f3a894 ffd09a 4a86d8 6a9fe4 86b4ec 9cc4f2 b8d4ee d6dcdc ffe2b0 fff4d4 a678b8 d9a6cf f3c9c4 c08fc0 ffe3d2 7a5a9c b98bb5 292033 2a2030 2c8c94 2f2539 332836 34293f 372c42 392d45 3a2f45 40344c 44374e 4a3d4c 4a3d55 51425c 514b62 5c4d68 5e3230 68587a 6c5a6a 6d5c78 6e1a2a 702232 75627f 76202c 7e7890 7fe0d4 8a4e3c 8a7896 8c1a26 8f2230 9b8290 9c2f3a 9c6224 a82836 a82c30 a9a5c4 b0705a b3513f b99ea6 b9b6dc c04a4a c2a6ab c88c78 c8c4d8 c93a2e c99038 d0912c d6c6de d9d8e8 e3ab8c e6d3cf e8463a e8b24a ea4a3c eab08f eec05a ef7a52 f0382e f4f2ff f59a86 ff6a4a ff8a66 ffb596 ffd34e ffe0c4 ffe27a fff0a0 fff0e0 fff0ea fff6c0 fff8ec fff8ee 211527 221526 223544 231629 241728 25182b 26182c 26192c 281b2f 291c2f 2b1e2f 2b1e31 2d1f33 2d2235 312237 311a26 34263c 352638 36273c 361324 371527 38293e 381525 3b2f43 3b4e57 3e232a 3e2f45 3f1323 401526 443243 441929 442923 471728 471826 483d53 4a2d33 4b242b 4c3b4a 4c425a 4f212e 4f3d4b 51353c 514659 511d26 513629 533725 55475a 564c5d 593e42 5a4a56 5b2029 5b412e 5b212a 5b4043 5c4533 5d3030 5d1c26 5e5464 5e3940 622b2e 623536 624245 624a2f 624e53 14642a 1fae3c 7df25a 624f3c 625348 62535b 62535e 625551 62565f 625864'.split(' ')
const LUT=(()=>{const P=PAL.map(h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))),L=new Uint32Array(32768);for(let i=0;i<32768;i++){const r=(i>>10)*8+4,g=(i>>5&31)*8+4,b=(i&31)*8+4;let m=1e9,k=P[0];for(const q of P){const u=(r+q[0])/2,R=r-q[0],G=g-q[1],B=b-q[2],d=(2+u/256)*R*R+4*G*G+(2+(255-u)/256)*B*B;if(d<m){m=d;k=q}}L[i]=0xff000000|k[2]<<16|k[1]<<8|k[0]}return L})()
const snapC=v=>LUT[(v&255)>>3<<10|(v>>8&255)>>3<<5|(v>>16&255)>>3]
let PX=2,DOTK=3,LW=1,LH=1,DT=0,camF=0,snapOn=true
const lo=document.createElement('canvas'),lx=lo.getContext('2d',{willReadFrequently:true}),big=document.createElement('canvas'),bx=big.getContext('2d',{willReadFrequently:true})
// 絵を1枚のドット絵にする。3倍で描き、升目ごとに多い色を選ぶ。輪郭の線は残りやすくする
const SS=3
function bake(e,w,h,ax,ay,f){
 const W=Math.ceil(w/PX),H=Math.ceil(h/PX),bw=W*SS,bh=H*SS;if(big.width<bw||big.height<bh){big.width=Math.max(big.width,bw);big.height=Math.max(big.height,bh)}
 const m=c;c=bx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,bw,bh);const q=SS/PX;c.save();c.setTransform(q,0,0,q,Math.round(ax/PX)*SS,Math.round(ay/PX)*SS);f();c.restore();c=m
 const s=new Uint32Array(bx.getImageData(0,0,bw,bh).data.buffer);if(!e.cv)e.cv=document.createElement('canvas');if(e.cv.width!==W||e.cv.height!==H){e.cv.width=W;e.cv.height=H}
 const x=e.cv.getContext('2d'),I=x.createImageData(W,H),o=new Uint32Array(I.data.buffer),col=new Uint32Array(9),n=new Float32Array(9)
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){let k=0,op=0;for(let b=0;b<3;b++){let p=(j*3+b)*bw+i*3;for(let a=0;a<3;a++,p++){const v=s[p];if(v>>>24<120)continue;op++;const z=snapC(v);let t=0;while(t<k&&col[t]!==z)t++;if(t===k){col[k]=z;n[k++]=0}n[t]+=z===0xff1c0b17?1.25:1}}if(op<4)continue;let m=0;for(let t=1;t<k;t++)if(n[t]>n[m])m=t;o[j*W+i]=col[m]}
 x.putImageData(I,0,0);e.ax=Math.round(ax/PX);e.ay=Math.round(ay/PX)
}
// 決まったコマ数でだけ描き直す。位置はなめらか、形はコマ送り
function sprite(e,x,y,w,h,ax,ay,fps,key,f){
 e.t=(e.t||0)+DT;if(!e.cv||e.px!==PX||e.key!==key||e.t>=1/fps){const d=e.t;e.t=0;e.key=key;e.px=PX;bake(e,w,h,ax,ay,()=>f(Math.min(d,.1)))}
 const M=c.getTransform();c.imageSmoothingEnabled=false;if(Math.abs(M.b)>.001||Math.abs(M.a*PX-1)>.01||c!==lx){c.drawImage(SIL?sil(e.cv):e.cv,x-e.ax*PX,y-e.ay*PX,e.cv.width*PX,e.cv.height*PX);return}
 const X=Math.round(x*M.a+M.e+camF)-e.ax,Y=Math.round(y*M.d+M.f)-e.ay;c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(SIL?sil(e.cv):e.cv,X,Y);c.restore();e.X=X;e.Y=Y
}
let labelsQ=[]
function loBegin(){c=lx;labelsQ=[];c.setTransform(1/PX,0,0,1/PX,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false}
// 色を揃えて、本画面へ角のまま拡大する
function loEnd(out,zm=1,zx=0,zy=0){
 if(snapOn){const I=lx.getImageData(0,0,LW,LH),d=new Uint32Array(I.data.buffer);let a=0,b=0;for(let i=0;i<d.length;i++){const v=d[i];if(v!==a){a=v;b=snapC(v)}d[i]=b}lx.putImageData(I,0,0)}
 c=out;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false;const w=LW*DOTK,h=LH*DOTK;if(zm>1.002)c.drawImage(lo,zx*(1-zm),zy*(1-zm),w*zm,h*zm);else c.drawImage(lo,0,0,w,h)
 for(let [t,x,y,px,col,al,A] of labelsQ){if(zm>1.002){x=zx*(1-zm)+x*zm;y=zy*(1-zm)+y*zm;px*=zm}c.globalAlpha=A;c.font=px+"px DotGothic16,'Hiragino Sans',sans-serif";c.textAlign=al;c.lineJoin='miter';c.strokeStyle='#170b1c';c.lineWidth=px*(col==='#170b1c'?.07:.3);c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y)}c.globalAlpha=1
}
// 空：網目でつなぐ段々の色
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];let skyE=null
function sky(u,stops){
 if(!skyE||skyE.w!==LW||skyE.h!==LH||Math.abs(skyE.u-u)>.03){const cv=skyE?.cv||document.createElement('canvas');cv.width=LW;cv.height=LH;const x=cv.getContext('2d'),I=x.createImageData(LW,LH),d=new Uint32Array(I.data.buffer),hx=(s,i)=>parseInt(s.slice(i,i+2),16),S2=stops.map(([k,a,b])=>[k,[0,2,4].map(i=>hx(a,i)*(1-u)+hx(b,i)*u)]);const N=13
  const row=q=>{q=Math.max(0,Math.min(1,q));let i=0;while(i<S2.length-2&&q>S2[i+1][0])i++;const a=S2[i],b=S2[i+1],t=(q-a[0])/(b[0]-a[0]);const v=a[1].map((z,n)=>Math.round(z+(b[1][n]-z)*t));return snapC(v[2]<<16|v[1]<<8|v[0])},B=Array.from({length:N+2},(_,i)=>row(i/N))
  for(let j=0;j<LH;j++){const q=j/LH*N;for(let i=0;i<LW;i++)d[j*LW+i]=B[Math.floor(q+Math.max(0,Math.min(1,((BAY[(j&3)*4+(i&3)]+.5)/16-.5)*.8+.5)))]}
  x.putImageData(I,0,0);skyE={cv,w:LW,h:LH,u}}
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(skyE.cv,0,0);c.restore()
}
