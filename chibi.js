// 13とファースト。大きな頭の小さなドット人形を、1ドットずつ組み立てる。単位はドット、原点は足元、右向き
const CW=180,CH=150,COX=90,COY=112,cA=new Uint32Array(CW*CH),cB=new Uint32Array(CW*CH)
const rgb=h=>{const n=parseInt(h.slice(1),16);return(0xff000000|(n&255)<<16|(n&0xff00)|n>>16)>>>0}
const C3=(a,b,d)=>[a,b,d].map(rgb) // 地、影、光
let bb=[CW,CH,0,0]
const put=(x,y,v)=>{x+=COX;y+=COY;if(x<1||y<1||x>=CW-1||y>=CH-1)return;cB[y*CW+x]=v;if(x<bb[0])bb[0]=x;if(y<bb[1])bb[1]=y;if(x>bb[2])bb[2]=x;if(y>bb[3])bb[3]=y}
// 輪郭は真っ黒ではなく、隣の色を暗くした色
const darkOf=new Map(),edge=v=>{let q=darkOf.get(v);if(!q){const f=(s,t)=>Math.round((v>>>s&255)*.3+t*.7);q=(0xff000000|f(16,34)<<16|f(8,16)<<8|f(0,30))>>>0;darkOf.set(v,q)}return q}
// 部品ひとつ分を重ねる。部品ごとに輪郭が付く
function part(f,line=true){
 bb=[CW,CH,0,0];f();const [x0,y0,x1,y1]=bb;if(x1<x0)return
 if(line)for(let y=y0-1;y<=y1+1;y++)for(let x=x0-1;x<=x1+1;x++){const i=y*CW+x;if(cB[i])continue;const v=cB[i+CW]||cB[i-CW]||cB[i-1]||cB[i+1];if(v)cA[i]=edge(v)}
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*CW+x;if(cB[i]){cA[i]=cB[i];cB[i]=0}}
}
// 太さの変わる棒。左下に影、右上に光
function bar(a,b,w0,w1,C){
 const r=Math.max(w0,w1)/2+1,dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||.01;for(let y=Math.floor(Math.min(a[1],b[1])-r);y<=Math.max(a[1],b[1])+r;y++)for(let x=Math.floor(Math.min(a[0],b[0])-r);x<=Math.max(a[0],b[0])+r;x++){const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l)),u=x-a[0]-dx*t,v=y-a[1]-dy*t,w=(w0+(w1-w0)*t)/2;if(u*u+v*v>w*w+.08)continue;const s=u*.6-v*.8;put(x,y,s<-w*.35&&w>.9?C[1]:s>w*.45&&w>1.2?C[2]:C[0])}
}
function poly(q,C,sh){
 let a=1e9,b=1e9,d=-1e9,e=-1e9;for(const p of q){a=Math.min(a,p[0]);b=Math.min(b,p[1]);d=Math.max(d,p[0]);e=Math.max(e,p[1])}for(let y=Math.floor(b);y<=e;y++)for(let x=Math.floor(a);x<=d;x++){let k=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const m=q[i],n=q[j];if((m[1]>y+.01)!==(n[1]>y+.01)&&x<(n[0]-m[0])*(y+.01-m[1])/(n[1]-m[1])+m[0])k=!k}if(k)put(x,y,sh?sh(x,y):C[0])}
}
// 文字で打った絵。turnは90度単位の向き、flipで左右逆
function stamp(rows,pal,x,y,turn=0,flip=false){
 const h=rows.length,w=rows[0].length;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=pal[rows[j][i]];if(!v)continue;let a=i-w/2+.5,b=j-h/2+.5;if(flip)a=-a;for(let t=0;t<turn;t++)[a,b]=[-b,a];put(Math.round(x+a),Math.round(y+b),v)}
}
const palOf=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,rgb(v)]))
// 好きな角度に傾けて押す
function stampR(rows,pal,x,y,r){
 const h=rows.length,w=rows[0].length,C=Math.cos(r),Z=Math.sin(r),X=Math.round(x),Y=Math.round(y);for(let b=-14;b<=14;b++)for(let a=-14;a<=14;a++){const i=Math.floor(a*C+b*Z+w/2),j=Math.floor(-a*Z+b*C+h/2),v=rows[j]&&pal[rows[j][i]];if(v)put(X+a,Y+b,v)}
}
// 首を支点に、うしろへ倒れる
const headAt=(up,o)=>{const h=up(16.4,1.4+(o.pose.head||0)*3),l=o.look||0;return[h[0]+Math.sin(l)*4.5,h[1]+(1-Math.cos(l))*4.5]}
// ---- 顔
const P13=palOf({H:'#51425c',h:'#392d45',L:'#75627f',S:'#d9d8e8',s:'#a9a5c4',W:'#ffffff',F:'#e6d3cf',f:'#c2a6ab',M:'#2a2030',R:'#f0382e',r:'#ff6a4a',B:'#8c1a26',T:'#fff8ee'})
const HEAD13=[
'.......LLLLLL.......',
'.....LLHHHHHHLL.....',
'L...LHHHHHHHHHHL....',
'HLLLHHHHSSSSSHHHL...',
'hHHHHHHSSWWSSSSHH...',
'.hHHHHSSWWSSSWSSH...',
'.hhHHHSSSSSsSSSSSS..',
'..hHHhSsSSsSsSSsSS..',
'..hHHhSMsSMMsSsMsS..',
'..hHHhMMMMMMMsMMMs..',
'..hHHhMWRMMMMWRMM...',
'..hHHhMWBMMMMWBMM...',
'..hHHhMMMRMMMMMMM...',
'..hhHHMRMTMTMTMTM...',
'...hHHhMMTTTTTTM....',
'....hhhhMMMMMMM.....']
// 顔が影に沈み、目だけが赤く光る
const EYE=[0,0],HEADK=HEAD13.map((q,i)=>i===10||i===11?'..hHHhMEEEMMMEEEM...':i===9||i===12?'..hHHhMeeeMMMeeeM...':q),PK13=palOf({H:'#2a2136',h:'#1e1728',L:'#3a2f48',S:'#4a4460',s:'#352f48',W:'#5c5676',M:'#120c18',R:'#5a1420',r:'#5a1420',B:'#5a1420',T:'#3c3444',E:'#ff3a2e',e:'#7a1020'})
const PF=palOf({L:'#ef7a52',R:'#c93a2e',r:'#8f2230',F:'#ffe0c4',f:'#eab08f',c:'#f59a86',D:'#6e1a2a',T:'#2c8c94',t:'#7fe0d4',W:'#ffffff',G:'#ffd34e',g:'#d0912c',m:'#b3513f'})
const HEADF=[
'......LLLLLL.......',
'....LLRRRRRLRR.....',
'...LRRRRRRRRRRR....',
'..LRRRLLRRRLRRRR...',
'..RRRLRRRRRRLRRRR..',
'..RRRRRRRrRRRRRRR..',
'..RRRRRRrFRRrRRRR..',
'..RRRRRrFFFRFrRRR..',
'..rRRRrFFFFFFFrRR..',
'..rRRRFDDDFFFDDrR..',
'..rGGRFWTtFFFTtFr..',
'..rgGRFWTTFFFTTFr..',
'..rGGRFcFFFFFFcF...',
'...gGRrFFFmmFFF....',
'...GGr..fFFFFf.....',
'...gG....fff.......']
// ---- 色
const K={coat:C3('#51425c','#392d45','#75627f'),lin:C3('#9c2f3a','#702232','#c04a4a'),leg:C3('#4a3d55','#34293f','#68587a'),legB:C3('#372c42','#292033','#372c42'),boot:C3('#3a2f45','#292033','#5c4d68'),skin:C3('#e6d3cf','#c2a6ab','#fff0ea'),skinB:C3('#b99ea6','#9b8290','#b99ea6'),glove:C3('#5c4d68','#40344c','#8a7896'),red:C3('#ea4a3c','#a82836','#ff8a66'),blade:C3('#e8463a','#a82836','#ffb596'),gun:C3('#7e7890','#514b62','#c8c4d8'),wood:C3('#8a4e3c','#5e3230','#b0705a'),wing:C3('#44374e','#2f2539','#6d5c78'),
 fs:C3('#ffe0c4','#eab08f','#fff0e0'),fsB:C3('#e3ab8c','#c88c78','#e3ab8c'),white:C3('#fff8ec','#d6c6de','#ffffff'),gold:C3('#ffd34e','#d0912c','#fff0a0'),goldB:C3('#d0912c','#9c6224','#d0912c'),hair:C3('#c93a2e','#8f2230','#ef7a52'),hairB:C3('#a82c30','#76202c','#c93a2e'),blk:C3('#4a3d4c','#332836','#6c5a6a'),fw:C3('#ffe27a','#e8b24a','#fff6c0'),fwB:C3('#eec05a','#c99038','#eec05a'),steel:C3('#f4f2ff','#b9b6dc','#ffffff')}
const LEG=.165,rot2=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)]
// 骨組みの点を、体の回転・向き・伸び縮みに合わせて置く
function frame(o,mid){const a=o.rot||0,f=o.turn??1,q=o.sq||0;const t=p=>{let x=p[0]*(1-q*.4),y=p[1]*(1+q*.7);y+=mid;[x,y]=rot2([x,y],a);return[x*f,y-mid]};t.flip=f<0;t.turn=x=>((Math.round((a+x)/(Math.PI/2))%4)+4)%4;return t}
function wingP(t,x,y,len,open,flap,C,back){ // 羽を一枚ずつ重ねる
 const n=7;for(let i=n-1;i>=0;i--){const u=i/(n-1),a=(back?-2.0:-2.25)-u*1.75*open+flap*(1-u*.5),l=len*(1-u*.52),d=p=>t([x+Math.cos(a)*p,y+Math.sin(a)*p]);part(()=>{bar(d(1),d(l*.7),3.4,7,C);bar(d(l*.7),d(l),7,2.4,C)})}
 part(()=>{for(const u of [0,.45,.9]){const a=-2.3-u*1.5*open+flap*.6;bar(t([x,y]),t([x+Math.cos(a)*len*.42,y+Math.sin(a)*len*.42]),4,3,[C[2],C[0],C[2]])}})
}
function scytheP(t,h,r,glow,bare){
 const g=p=>{const q=rot2([p[0]*.2,p[1]*.2],r);return t([h[0]+q[0],h[1]+q[1]])},B=[[2,-52],[17,-66],[10,-86],[22,-98],[16,-118],[48,-116],[80,-97],[100,-66],[113,-28],[112,28],[98,-2],[80,-20],[58,-30],[36,-34],[16,-38]]
 part(()=>{bar(g([0,62]),g([3,-112]),2.2,2.2,K.red)});if(bare){oiTip=[...g([2,-104]),r];return}part(()=>{poly(B.map(g),K.blade)});part(()=>{poly([[24,-108],[48,-108],[78,-90],[97,-62],[109,-26],[109,6],[94,-34],[72,-62],[46,-80],[26,-86]].map(g),[K.blade[2]]);poly([[30,-40],[58,-36],[82,-26],[100,-8],[108,12],[96,-16],[74,-40],[44,-50],[26,-50]].map(g),[K.blade[1]])},false)
}
// 水平に寝かせた大鎌。先端は回る向き（横）を指す。F.q＝向き（手前が+）、F.up＝先の持ち上がり、F.ro＝縦から水平へ寝かせた割合
function scytheF(b,F,far){
 const C=Math.cos(F.q),S=Math.sin(F.q),g=p=>{const l=far-(p[1]>-112&&p[0]>5?-112+(p[1]+112)*mix(1,.62,F.ro):p[1])*.2,w=p[0]*.2;return[b[0]+l*C+w*S*F.ro,b[1]+l*(S*.34-F.up*.28)+w*mix(1,-C*.62,F.ro)]},B=[[2,-52],[17,-66],[10,-86],[22,-98],[16,-118],[48,-116],[80,-97],[100,-66],[113,-28],[112,28],[98,-2],[80,-20],[58,-30],[36,-34],[16,-38]]
 part(()=>bar(g([0,62]),g([3,-112]),2.2,2.2,K.red));part(()=>{poly(B.map(g),K.blade);for(let i=0;i<B.length-1;i++)bar(g(B[i]),g(B[i+1]),1.3,1.3,K.blade)});part(()=>{poly([[24,-108],[48,-108],[78,-90],[97,-62],[109,-26],[109,6],[94,-34],[72,-62],[46,-80],[26,-86]].map(g),[K.blade[2]])},false)
}
function gunP(t,h,a){const s=Math.cos(a)<0?-1:1,g=p=>{const q=rot2([p[0],p[1]*s],a);return t([h[0]+q[0],h[1]+q[1]])};part(()=>{bar(g([-1,0]),g([-2,3]),2,2,K.wood);bar(g([-1,-1]),g([8,-1.4]),2.4,1.8,K.gun)});part(()=>{bar(g([3,-1.4]),g([6,-1.6]),1,1,[K.red[0],K.red[0],K.red[0]])},false)}
// ---- 13
class Cloth{constructor(n,k,l){this.t=Array.from({length:n},()=>new Chain(k,l))}}
function p13(o){
 const P=o.pose||POSE.stand,t=frame(o,20),hip=[0,-P.h*LEG-1],up=(l,s=0)=>[hip[0]+Math.sin(P.lean)*l+Math.cos(P.lean)*s,hip[1]-Math.cos(P.lean)*l+Math.sin(P.lean)*s],dt=o.dt||.016,now=performance.now(),w=o.wind||[-500,1500]
 const cl=o.cloth||(p13.c??=new Cloth(3,5,4.4));if(!o.still)cl.t.forEach((q,i)=>q.step(...up(3,-4+i*2.4),w[0]*(.34-i*.05)+Math.sin(now/95+i*1.6)*110,w[1]*(.2+i*.16)+Math.cos(now/120+i)*70,dt))
 const leg=(s,a,back)=>{const hl=!back&&o.heel?1.5:1,p=[hip[0]+s,hip[1]],k=V(a[0],6.2*hl),q=[p[0]+k[0],p[1]+k[1]],e=V(a[1],5.8*hl),f=[q[0]+e[0],q[1]+e[1]],m=a[1]+1.4;part(()=>{bar(t(p),t(q),4,3.6,back?K.legB:K.leg);bar(t(q),t(f),3.6,3.4,back?K.legB:o.heel===true?K.red:K.boot);bar(t(f),t([f[0]+Math.sin(m)*2.6,f[1]+Math.cos(m)*2.6]),3.2,2.6,back?K.legB:o.heel===true?K.blade:K.boot)});part(()=>{const b=[mix(q[0],f[0],.35),mix(q[1],f[1],.35)],n=[Math.cos(a[1])*1.4,-Math.sin(a[1])*1.4];bar(t([b[0]-n[0],b[1]-n[1]]),t([b[0]+n[0],b[1]+n[1]]),1,1,back?K.skinB:K.skin)},false)}
 const sB=up(8,-3),sF=up(8,3),arm=(s,g,back,bd=1)=>{const [e,h]=ik(s,g,4.6,4.6,bd);part(()=>{bar(t(s),t(e),3.4,3.2,back?K.skinB:K.skin);bar(t(e),t(h),3.4,4,back?K.legB:K.glove)});return h},A=.17,to=(s,v)=>[s[0]+v[0]*A,s[1]+v[1]*A],dir=(s,a,l=9)=>[s[0]+Math.cos(a)*l,s[1]+Math.sin(a)*l],swing=o.swing!=null,hand=(h,back)=>part(()=>bar(t(h),t([h[0]+.6,h[1]]),4.4,4.2,back?K.skinB:K.skin))
 if(o.dark){const f=Math.sin(now/110)*.16,k=o.wing??1;wingP(t,...up(8,-2),25*(.4+.6*k),k,f,K.wing,true);wingP(t,...up(8,-3),23*(.4+.6*k),k,f*1.3+.25,K.wing,false)}
 const fb=o.flat&&t([mix(sB[0],sF[0],.5),mix(sB[1],sF[1],.5)+2]);if(fb&&Math.sin(o.flat.q)<-.05)scytheF(fb,o.flat,5+o.far)
 if(o.can==null&&!swing&&o.aim2==null&&!o.hug)scytheP(t,ik(sB,to(sB,P.hb),4.6,4.6,1)[1],P.rho,o.dark)
 leg(-1.4,P.lb,true);if(o.hug)hand(arm(sB,[sB[0]+o.hug[2],sB[1]+o.hug[3]],true),true);else if(!swing&&o.can==null){if(o.aim2!=null){const h=arm(sB,dir(sB,o.aim2),true);gunP(t,h,o.aim2+(o.tw2||0))}else arm(sB,to(sB,P.hb),true)}
 // 裾：三つに裂けた布
 const Q=cl.t.map(q=>q.q);part(()=>{poly([up(7,-4),...Q[0].slice(1),...Q[1].slice(2).reverse()].map(t),K.lin);poly([up(7,-4),...Q[0].slice(1,5),Q[1][3],Q[1][4],Q[2][3],Q[2][4],Q[2][2],Q[2][1],up(5,3)].map(t),K.coat,(x,y)=>K.coat[(x*2+y*3+400)%17<3?1:0]);for(const q of Q)for(let i=1;i<4;i++)bar(t(q[i]),t(q[i+1]),3.4-i*.5,3-i*.6,K.coat)})
 if(!o.heel)leg(1.4,P.lf,false)
 part(()=>{bar(t(up(0,0)),t(up(8.4,0)),7,7.6,K.skin)});part(()=>{bar(t(up(-.4,-3.4)),t(up(9,-3.2)),2.6,3.4,K.coat);bar(t(up(8.6,-2.6)),t(up(8.8,3.2)),2.6,2.4,K.coat)});part(()=>{const M=[K.boot[1],K.boot[1],K.boot[1]],S=[K.gun[2],K.gun[2],K.gun[2]];bar(t(up(7,-1)),t(up(2,3)),1,1,M);bar(t(up(7,3)),t(up(2,-1.4)),1,1,M);bar(t(up(0,-3)),t(up(0,3.2)),1.6,1.6,M);const b=t(up(0,1.4)),d=t(up(4.6,1));put(Math.round(b[0]),Math.round(b[1]),S[0]);put(Math.round(d[0]),Math.round(d[1]),S[0])},false)
 {const h=t(o.look?headAt(up,{pose:P,look:o.look}):up(16.4,1.4+P.head*3));if(o.look)part(()=>stampR(HEAD13,P13,h[0],h[1],o.look));else part(()=>{const R=o.glow||o.dark?{...P13,B:P13.r}:P13;o.evil?stamp(HEADK,PK13,h[0],h[1],t.turn(0),t.flip):stamp(HEAD13,R,h[0],h[1],t.turn(0),t.flip)});if(o.evil){const s=t.flip?-1:1,X=Math.round(h[0]),Y=Math.round(h[1]);o.ey=EYE;EYE[0]=X;EYE[1]=Y;const q=2+Math.round(o.evil*5);part(()=>{for(const [x,l] of [[-2,2],[5,q]]){for(let i=0;i<l;i++)put(X+s*(x+i),Y+2-(i>>1),rgb(i>l*.55?'#a81826':'#ff3a2e'));put(X+s*x-s,Y+3,rgb('#fff0e0'));put(X+s*x-s,Y+2,rgb('#ffb08a'))}},false)}}
 if(o.heel)leg(1.4,P.lf,false)
 if(o.can!=null){canP(t,up,o,arm,sF,sB,hip);return}
 if(o.flat){const F=o.flat,y=Math.sin(F.q)*.34-F.up*.28,m=[mix(sB[0],sF[0],.5),mix(sB[1],sF[1],.5)+2],H=l=>[m[0]+l,m[1]+l*y],L=o.far;arm(sB,H(2+L*.38),true);if(Math.sin(F.q)>=-.05)scytheF(fb,F,5+L);arm(sF,H(7+L*.28),false,1)}
 else if(swing){const r=o.swing,d=[Math.sin(r),-Math.cos(r)],L=o.far||0,pv=[mix(sB[0],sF[0],.5)+d[0]*(5+L),mix(sB[1],sF[1],.5)+d[1]*(5+L)+2],hB=-3-L*.62,hF=2-L*.72/*柄のうしろを持つと、長く見える*/;arm(sB,[pv[0]+d[0]*hB,pv[1]+d[1]*hB],true);scytheP(t,pv,r,true,o.big);arm(sF,[pv[0]+d[0]*hF,pv[1]+d[1]*hF],false,Math.sin(r)>-.2?1:-1)}
 else if(o.aim!=null){const q=o.kick||0,h=arm(sF,dir(sF,o.aim,9-q*2),false);gunP(t,h,o.aim-q*.35+(o.tw||0))}
 else if(o.fist&&o.upper){// アッパー：肘は直角、前腕はまっすぐ上。たたんだ指は自分の側（内側）を向き、親指がその上にかかる
  const F=o.fist,h=[sF[0]+F[0],sF[1]+F[1]],e=[h[0]-.8,sF[1]+1.6],p=t(h).map(Math.round);part(()=>{bar(t(sF),t(e),3.8,3.8,K.skin);bar(t(e),t(h),4,4.2,K.glove)})
  part(()=>{const S=[K.skin[2],K.skin[0],rgb('#6d5262'),K.skinB[0]];['.00000..','0000011.','02220011','00002011','33332013','00002011','.0000113','..33333.'].forEach((r,j)=>{for(let i=0;i<8;i++)if(r[i]!=='.')put(p[0]-4+(t.flip?7-i:i),p[1]-7+j,S[r[i]])})})}
 else if(o.fist){// 握り拳を突き出す：肩からの位置で指定。拳は少し大きく
  const F=o.fist,L=Math.hypot(...F)||1,u=[F[0]/L,F[1]/L],h=[sF[0]+F[0],sF[1]+F[1]],q=Math.max(0,5-L*.42),e=[sF[0]+F[0]*.5-u[1]*-q,sF[1]+F[1]*.5+u[0]*q],f=k=>[h[0]+u[0]*k,h[1]+u[1]*k];part(()=>{bar(t(sF),t(e),3.6,3.4,K.skin);bar(t(e),t(h),3.8,4.4,K.glove)});part(()=>bar(t(f(.6)),t(f(3)),5.6,5.2,K.skin));part(()=>{for(const s of [-1.3,1.3]){const p=t([f(3.4)[0]-u[1]*s,f(3.4)[1]+u[0]*s]);put(Math.round(p[0]),Math.round(p[1]),K.skinB[0])}},false)}
 else if(o.hug)hand(arm(sF,[sF[0]+o.hug[0],sF[1]+o.hug[1]],false,o.hug[1]<0?-1:1),false) // 素手
 else if(o.grip!=null)arm(sF,dir(sF,o.grip),false)
 else if(o.wave>0){const k=o.wave,h=[sF[0]+mix(3,-8.6+o.waveA*1.2,k),sF[1]+mix(8,-9.5,k)],e=[mix(sF[0],h[0],.5)-1.6,mix(sF[1],h[1],.5)+2],a=-Math.PI/2+o.waveA*.85,f=(d,l)=>[h[0]+Math.cos(a+d)*l,h[1]+Math.sin(a+d)*l];part(()=>{bar(t(sF),t(e),3.4,3.2,K.skin);bar(t(e),t(h),3.4,4,K.glove);bar(t(h),t(f(0,3)),4,4.4,K.skin);for(const d of [-.5,0,.5])bar(t(f(d,3)),t(f(d,6)),1.6,1.4,K.skin)})}
 else{const h=arm(sF,to(sF,P.hf),false);gunP(t,h,.25+P.lean)}
}
// エナジー缶を飲む：片手は腰、もう片手で缶を口へ。o.can＝0 胸の前 〜 1 口元
const INKE=rgb('#170b1c')
const CANC={b:C3('#1fae3c','#14642a','#7df25a'),s:C3('#fff2a4','#7df25a','#ffffff')}
function canP(t,up,o,arm,sF,sB,hip){
 if(o.puha>.15){const h=up(16.4,1.4+(o.pose.head||0)*3),X=Math.round(h[0]),Y=Math.round(h[1]);part(()=>{for(const [x,y,w] of [[3,4,3],[3,5,3],[3,6,3]])for(let i=0;i<w;i++)put(X+x+i,Y+y,rgb(y===6?'#e8443a':'#4a1020'))})}
 // 肘を外へ張って、手は腰
 {const a=up(8.2,-3),e=up(4.4,-9.4),h=up(.4,-3.6);part(()=>{bar(t(a),t(e),3.6,3.4,K.skin);bar(t(e),t(h),3.6,3.8,K.glove)});part(()=>bar(t(h),t(up(-.2,-2)),3.2,2.6,K.skin))}
 const k=o.can,w=o.puha||0,L0=o.look||0,hc=headAt(up,o),m=[hc[0]+Math.cos(L0)*6.6-Math.sin(L0)*4.6,hc[1]+Math.sin(L0)*6.6+Math.cos(L0)*4.6],q=[sF[0]+6.4+w*1.6,sF[1]+2.6+w*5.5],a=mix(-Math.PI/2,o.tilt??0,k)/*缶の底の向き*/+(k<.02?Math.PI:0),L=9
 // 口元では飲み口が唇に。胸の前では立てて持つ
 const top=[mix(q[0],m[0],k),mix(q[1]-4.6,m[1],k)],A0=mix(Math.PI/2,(o.tilt??0),k),d=[Math.cos(A0),Math.sin(A0)],n=[-d[1],d[0]],P=(u,v)=>t([top[0]+d[0]*u+n[0]*v,top[1]+d[1]*u+n[1]*v])
 const H=[top[0]+d[0]*4.8+n[0]*3.2,top[1]+d[1]*4.8+n[1]*3.2];arm(sF,H,false,k>.5?-1:1)
 // 緑のドラム缶：上下に太い輪が二本ずつ、薄緑のふたに小さな飲み口、胸に「E」
 const rib=u=>u<1.7||u>L-1.5
 const G=t(top).map(Math.round);
 part(()=>{for(let b=-13;b<=13;b++)for(let a=-13;a<=13;a++){const u=a*d[0]+b*d[1]+.01,v=a*n[0]+b*n[1];if(u<0||u>L)continue;const R=rib(u);if(Math.abs(v)>(R?3.5:2.9))continue;let q=R?(v<-2?CANC.b[0]:v>1.2&&v<2.2?CANC.s[0]:CANC.b[2]):(v<-2.4?CANC.b[1]:v>1.9?CANC.b[2]:CANC.b[0]);if(u<.7)q=v>.6&&v<1.6?CANC.b[1]:CANC.s[0]
  if(!R&&u>2&&u<7&&v<1.5&&v>-1.6)q=v>.5||!(Math.floor(u-2)&1)?INKE:CANC.b[2]
  put(G[0]+a,G[1]+b,q)}})
 part(()=>{bar(P(3.8,3.9),P(3.8,2.7),1.8,1.6,K.skin);bar(P(5.8,3.9),P(5.8,2.7),1.8,1.6,K.skin)})
}
// ---- ファースト
const HEADF2=HEADF.map((q,i)=>i===9?'..rRRRFFFFFFFFFrR..':i===10?'..rGGRDFFFFFFFDr..':i===11?'..rgGRFDDDFDDDFr..':q) // 目をぎゅっとつぶった顔
function pF(o){
 const T1=performance.now()/1000,f=Math.sin(T1*6),t=frame({rot:(o.rot||0)+(o.ears?(o.ears>1?.13:-.05):0)},20),w=o.wind||[-300,900],hr=o.cloth||(pF.c??=new Cloth(4,6,4.6)),dt=o.dt||.016;hr.t.forEach((q,i)=>i<3?q.step(-6+i*1.6,-33+i*2.4,w[0]*(.36-i*.06)+Math.sin(T1*7+i)*80,w[1]*(.2+i*.12),dt):q.step(-2,-15,w[0]*.26+Math.sin(T1*6)*90,w[1]*.34,dt))
 // 光輪
 part(()=>{const h=t([-.5,-31]);for(let i=0;i<12;i++){const a=i*TAU/12+T1*.4,r=i&1?14:16.4;bar([h[0]+Math.cos(a)*11,h[1]+Math.sin(a)*11],[h[0]+Math.cos(a)*r,h[1]+Math.sin(a)*r],1.8,1,K.gold)}for(let i=0;i<44;i++){const a=i*TAU/44;bar([h[0]+Math.cos(a)*11,h[1]+Math.sin(a)*11],[h[0]+Math.cos(a)*11,h[1]+Math.sin(a)*11],1.9,1.9,K.gold)}})
 wingP(t,-1,-21,33,1.05,f*.24+.1,K.fwB,true);wingP(t,-3,-20,32,1.2,f*.3-.2,K.fw,false)
 const Q=hr.t.map(q=>q.q);for(let i=0;i<3;i++)part(()=>{const q=Q[i];for(let n=0;n<5;n++)bar(t(q[n]),t(q[n+1]),[5,5.4,5.2,4.4,3][n],[5.4,5.2,4.4,3,1][n],i===1?K.hairB:K.hair)})
 const leg=(s,a,b,back)=>{const p=[s,-12],k=V(a,5.4),q=[p[0]+k[0],p[1]+k[1]],e=V(b,5.4),z=[q[0]+e[0],q[1]+e[1]];part(()=>{bar(t(p),t(q),3.8,3.4,back?[K.white[1],K.white[1],K.white[1]]:K.white);bar(t(q),t(z),3.4,3,back?K.goldB:K.gold);bar(t(z),t([z[0]+1.4,z[1]+1.6]),2.6,1.8,back?K.goldB:K.gold)})}
 const arm=(s,h,back)=>{const [e,q]=ik(s,h,4.6,4.6,1);part(()=>{bar(t(s),t(e),3.2,3,back?K.fsB:K.fs);bar(t(e),t(q),3.6,3.4,back?K.goldB:K.gold)});return q}
 leg(-1.4,-.2+f*.05,-.8,true);if(!o.ears)arm([-3,-20],[-8,-14],true)
 part(()=>{const q=Q[3];poly([[-3.4,-14],q[1],q[3],q[4],[mix(q[4][0],1,.5),mix(q[4][1],-9,.5)],[3.6,-6],[3.6,-14]].map(t),K.white,(x,y)=>K.white[(x+y*2+400)%9<2?1:0])})
 leg(1.4,.5+f*.05,-.3,false)
 part(()=>{bar(t([0,-13]),t([0,-19]),6.4,7,K.blk)});part(()=>{bar(t([-3,-13]),t([3,-13]),1.8,1.8,K.gold)});part(()=>{poly([[-5.6,-15.4],[-4.6,-22],[4.8,-22],[5.8,-15.4],[2,-17.4],[0,-15.4],[-2,-17.4]].map(t),K.white,(x,y)=>K.white[0]);bar(t([-4.8,-16.4]),t([-2,-18]),1,1,K.gold);bar(t([5,-16.4]),t([2,-18]),1,1,K.gold)});part(()=>{for(const [x,y] of [[-1,-20],[0,-19],[1,-20],[0,-18],[0,-20],[2,-21],[-2,-21]]){const q=t([x+.5,y]);put(Math.round(q[0]),Math.round(q[1]),K.gold[0])}},false)
 {const h=t([1.4,-28.6]);part(()=>stamp(o.ears?HEADF2:HEADF,PF,h[0],h[1],t.turn(0)))}
 // 耳をふさぐ。剣はしまい、両腕を頭の前に描く
 if(o.ears){for(const [s,e,h] of [[[-3,-19.4],[-9.4,-19.6],[-5.8,-25.6]],[[3.4,-19.4],[12.4,-19.4],[9.6,-25.6]]]){part(()=>{bar(t(s),t(e),3.2,3,K.fs);bar(t(e),t([mix(e[0],h[0],.75),mix(e[1],h[1],.75)]),3.6,3.4,K.gold)});part(()=>bar(t([h[0],h[1]+.4]),t([h[0],h[1]-1.6]),4.4,4,K.fs))}return}
 const s=o.sword??.5,h=arm([3.4,-20],[o.high?12.4:10,o.high?-20:-17],false),g=p=>{const q=rot2(p,s);return t([h[0]+q[0],h[1]+q[1]])};part(()=>{bar(g([2,0]),g([19,0]),2.8,1.4,K.steel)});part(()=>{bar(g([-2,0]),g([2,0]),1.6,1.6,K.gold);bar(g([2,-3]),g([2,3]),1.6,1.6,K.gold)})
}
// 描いた人形を画面へ。z倍に拡大もできる
function doll(e,x,y,fps,key,f,z=1){
 e.t=(e.t||0)+DT;if(!e.cv||e.key!==key||e.t>=1/fps){const d=Math.min(e.t,.1);e.t=0;e.key=key;cA.fill(0);f(d);if(!e.cv){e.cv=document.createElement('canvas');e.cv.width=CW;e.cv.height=CH;e.I=new ImageData(new Uint8ClampedArray(cA.buffer),CW,CH);e.ax=COX;e.ay=COY}e.cv.getContext('2d').putImageData(e.I,0,0)}
 const M=c.getTransform();c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.drawImage(SIL?sil(e.cv):e.cv,Math.round(x*M.a+M.e+(z===1?camF:0))-COX*z,Math.round(y*M.d+M.f)-COY*z,CW*z,CH*z);c.restore()
}
// ---- 必殺技の割り込み絵：走っている時と同じ人形を、胸から上だけ大きく映す
const cC=new Uint32Array(CW*CH),bustC=new Cloth(3,5,4.4)
const BZ=3
function bust13(k,t){
 const b=Math.sin(t*5),P={...POSE.stand,lean:.1,head:b*.05},o={pose:P,cloth:bustC,dt:.03,wind:[-520,900]}
 if(k==='spin'){P.rho=.62+b*.03;P.hb=[-30,-2]}
 if(k==='rain'){o.aim=.06+b*.03;o.aim2=-2.5-b*.03}
 if(k==='dark'){o.dark=true;o.glow=1;P.rho=-2.2;for(const g of [1,-1])wingP(q=>[q[0]*g,q[1]],-3,-19,31,1.15,b*.07,K.wing,g<0)}
 if(k==='can'){o.can=1;o.look=-.5;o.tilt=-.4;P.lean=-.12;P.head=0}
 p13(o);cC.set(cA);cA.fill(0)
 // 1ドットを3×3に。角だけ周りの色でならして、輪郭を保ったまま大きくする
 const g=(x,y)=>x<0||y<0||x>=CW||y>=CH?0:cC[y*CW+x],X0=COX+BX[k][0],Y0=COY+BX[k][1]
 for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){const u=x-CW/2+X0*BZ+1,v=y-CH/2+Y0*BZ+1,i=Math.floor(u/BZ),j=Math.floor(v/BZ),p=u-i*BZ,q=v-j*BZ,E=g(i,j);let w=E
  const m=(BZ-1)/2,a=Math.sign(p-m),d=Math.sign(q-m);if(a&&d){const h=g(i+a,j),z=g(i,j+d);if(h===z&&h!==E&&g(i-a,j)!==h&&g(i,j-d)!==h)w=h}cA[y*CW+x]=w}
}
const BX={spin:[5,-33],rain:[4,-33],dark:[1,-34],can:[1,-34]}
