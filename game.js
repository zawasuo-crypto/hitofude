// 一筆の導き：横スクロール。13は自動で戦う。なぞった線は実体になり、13は乗れて、敵と弾はぶつかる。記号で必殺技が出る
const LIFE=5,Z=.72/*キャラの大きさ*/,RUN=205/*走る速さ*/,RIDE=250/*道をすべる速さ*/,GRAV=1500,SLOW=.22/*描いている間の時間*/
const INK=640,INK_UP=150,LINE_LIFE=1.8/*盾が消えるまで*/,FRESH=.55/*引いた直後とみなす秒*/,NEAR=150/*鎌になる距離*/,REACH=138,POW=3,KILL=.12/*倒すとたまる必殺ゲージ*/,DARK=8
const HP={soul:1,knight:5,eye:12,big:45}
// ステージごとの使徒と景色
const BOSS=[{name:'門番',s:'門番戦',hp:230,tip:'突進に、短い線を寸前で合わせろ'},{name:'双子の射手',s:'双子戦',hp:290,tip:'左右から来る。狙いの線が光ったら、盾を引け'},{name:'福音の鐘',s:'福音の鐘戦',hp:360,tip:'鐘の輪は、寸前の短い線で打ち返せ'},{name:'鏡の使徒',s:'鏡の使徒戦',hp:350,tip:'赤い光線と破片は盾を貫く。短い線で撃ち返せ'},{name:'処刑人',s:'処刑人戦',hp:370,tip:'大斧とギロチンは寸前の短い線で弾け'},{name:'天の目',s:'天の目戦',hp:170/*追撃およそ4回*/,tip:'線で3回弾くとスタンする'}]
const LOOK=[
 {sky:[[0,'2b2560','4a86d8'],[.35,'7a4c9e','9cc4f2'],[.62,'e58a8c','ffe2b0'],[1,'ffd09a','fff4d4']],fog:['f0b0b8','fff0dc','6a4a8c','e0b8d8'],far:['#d9a6cf','#a678b8','#ffe3d2'],ruin:'#8f74b4',mid:['#f3c9c4','#c08fc0','#fff6e6'],sun:['#fff3b8','#ffd09a','#fffbea'],g:['#5e4784','#3c2a60','#7a65a0','#4a3670','#9a83b8']},
 {sky:[[0,'4a86d8','2b2560'],[.35,'86b4ec','3a5fa8'],[.62,'b8d4ee','5fa6dc'],[1,'fff4d4','c8f4ff']],fog:['d6dcdc','9cc4f2','86b4ec','3a3f62'],far:['#b8d4ee','#6a9fe4','#ffffff'],ruin:'#6a9fe4',mid:['#d5dcf0','#7b84ac','#ffffff'],sun:['#ffffff','#c8f4ff','#ffffff'],g:['#5d6488','#2c2f4c','#7b84ac','#3a3f62','#cdd6f4']},
 {sky:[[0,'2b2560','7a4c9e'],[.35,'3a5fa8','e58a8c'],[.62,'5fa6dc','ffd09a'],[1,'c8f4ff','fff2a4']],fog:['b8d4ee','fff0dc','5e4784','c08fc0'],far:['#b79ad0','#7a65a0','#f3c9c4'],ruin:'#7a5a9c',mid:['#f3c9c4','#b98bb5','#fff6e6'],sun:['#fff2a4','#ffc53a','#fffbea'],g:['#8d6f75','#43363c','#b7b0be','#5b484e','#ddd6db']},
 {sky:[[0,'2c8c94','2b2560'],[.35,'7fe0d4','3a5fa8'],[.62,'c8f4ff','7fe3ff'],[1,'ffffff','fff4d4']],fog:['e6dce8','c8f4ff','7fe0d4','3a5fa8'],far:['#c8f4ff','#7fe0d4','#ffffff'],ruin:'#5fa6dc',mid:['#e6dce8','#86b4ec','#ffffff'],sun:['#ffffff','#fff3b8','#ffffff'],g:['#3a5fa8','#2f3c7c','#5fa6dc','#3a3f62','#c8f4ff']},
 {sky:[[0,'5b484e','2b2560'],[.35,'8d6f75','5e4784'],[.62,'b7b0be','c08fc0'],[1,'e6dce8','ffd09a']],fog:['cbbccc','e6dce8','8d6f75','6a4a8c'],far:['#978c99','#77717f','#b7b0be'],ruin:'#5b484e',mid:['#b7b0be','#8d6f75','#ddd6db'],sun:['#fffdf0','#ffe2b0','#ffffff'],g:['#43363c','#241a1e','#5b484e','#33262a','#8d6f75']},
 {sky:[[0,'1c0e28','2b2560'],[.35,'2b2560','5e4784'],[.62,'5e4784','c08fc0'],[1,'c08fc0','ffe2b0']],fog:['8f74b4','f3c9c4','45307a','7a4c9e'],far:['#7a65a0','#5e4784','#b79ad0'],ruin:'#dfab36',mid:['#b79ad0','#7a65a0','#f3c9c4'],sun:['#fff8f4','#ffd24a','#ffffff'],g:['#b7b0be','#8d6f75','#fff8f4','#cbbccc','#ffd24a']}]
function setStage(n){STAGE=n;REST=LEVEL[n].rest;WAVES=n?[0,WAVE2,WAVE3,WAVE4,WAVE5,WAVE6][n]:WAVE1;strips=null;skyE=null;sunE.p=0;best=0;try{best=+localStorage.getItem(n?'dzBest'+(n+1):'mcBest2')||0}catch{}}
const AUTO={gun:.8,scythe:.42,near:135}/*13の自動攻撃：銃と鎌の間隔、鎌に持ち替える距離*/,BACK=3/*跳ね返した弾の威力*/
const SP={spin:{name:'冥府円舞',sym:'○',cost:1},rain:{name:'魂葬連弾',sym:'∨',cost:1},dark:{name:'堕天変貌',sym:'Z',cost:3},can:{name:'元気満タン☆エナジー缶',cut:['元気満タン☆','エナジー缶'],tag:['エナ缶'],sym:'W',cost:2}}

const $=id=>document.getElementById(id),cv=$('view'),box=$('game');c=cv.getContext('2d');const main=c
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot
const near=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=l?clamp(((x-a.x)*dx+(y-a.y)*dy)/l,0,1):0;return[hyp(x-a.x-dx*t,y-a.y-dy*t),t]}
const mmss=t=>t<60?t.toFixed(1)+'秒':Math.floor(t/60)+'分'+(t%60).toFixed(1).padStart(4,'0')+'秒'
const buzz=v=>{try{navigator.vibrate?.(v)}catch{}}
let zoom=1,zoomTo=1;const ghosts=[];let fine=1,slowN=0;let S=1,VW=500,VH=900,state='title',T=0,best=0;try{best=+localStorage.getItem('mcBest2')||0}catch{}
let A,F,lines,trace,ink,foes,shots,balls,parts,fx,land,wi=0,wt=0,cam,boss,gate,time,stat,ending,endT,pow,cut,freeze=0,shake=0,flash=0,slowK=1,farX=15000

function size(){const d=Math.min(devicePixelRatio||1,2)*fine,w=innerWidth,h=innerHeight;cv.width=w*d;cv.height=h*d;S=Math.min(w/500,h/640)*d;VW=cv.width/S;VH=cv.height/S;DOTK=Math.max(2,Math.round(S*2.5));PX=DOTK/S;LW=Math.ceil(cv.width/DOTK);LH=Math.ceil(cv.height/DOTK);lo.width=LW;lo.height=LH;strips=null}
const toWorld=e=>({x:e.clientX*cv.width/innerWidth/S+cam.x,y:e.clientY*cv.height/innerHeight/S+cam.y})
function setState(v){state=v;box.className=v}
let TUT=null // 練習中だけ入る
// 物語は、ふつう初回だけ。設定で「毎回」にすると「はじめる」のたびに流す
let EVERY=false;try{EVERY=localStorage.getItem('dzTale')==='every'}catch{}
let TALE=false;let AFTER=false // 登場の会話を流した戦いでは、撃破後の会話も流す
const gateTalk=()=>{const k='b'+(STAGE+1);return LIVE.includes(k)&&TALE||unseen(k)}
let hintT=0;function tip(t,s=5){$('hint').textContent=t;$('hint').classList.toggle('on',!!t);hintT=s}
function call(t,col='#fff6e3',px=''){const e=$('call');e.textContent=t;e.style.color=col;e.style.fontSize=px?px+'px':'';{const w=e.scrollWidth,m=innerWidth-24;if(px&&w>m)e.style.fontSize=px*m/w+'px'}e.getAnimations().forEach(a=>a.cancel());e.animate([{opacity:0,transform:'scale(1.6)'},{opacity:1,transform:'scale(1)',offset:.14},{opacity:1,transform:'scale(1)',offset:.75},{opacity:0,transform:'scale(1.04)'}],{duration:1300,easing:'ease-out'})}
function burst(x,y,n,cols,v=160,r=4){for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(.3,1)*v;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:rnd(.5,1)*r,col:cols[i%cols.length],t:0,life:rnd(.3,.7)})}}
// 13の吹き出し。どの技が途中で終わっても、時間が来たら消える
let talk=null
function say(l,d,left){talk={l,d,t:0,left};snd.play('say')}
function bubble(dt){
 if(!talk)return;talk.t+=dt;const {l,d,t,left}=talk;if(t>d||state!=='play'||ending){talk=null;return}
 const z=calm?1:zoom,px=(A.x-cam.x+30)*(1-z),py=(A.y-cam.y-60)*(1-z),hx=(A.x-cam.x+(left?-14:26))*z+px,hy=(A.y-cam.y-112)*z+py,fs=25,w=Math.max(...l.map(s=>s.length))*fs+34,h=l.length*32+22
 const x=clamp(left?hx-w*.5:hx+(hy-h-34<104?48:36),12,VW-w-12),y=clamp(hy-h-34,104,VH-h-160),k=t<.16?1+Math.sin(t/.16*Math.PI)*.14-(1-t/.16)*.5:t>d-.1?Math.max(.01,(d-t)/.1):1,tx=clamp(hx+8,x+22,x+w-46),side=hy<y+h+12,sy=clamp(hy+42*z,y+18,y+h-18)/*13が高すぎて上に置けない時は、横からしっぽを出す*/
 c.save();c.translate(hx,hy);c.scale(k,k);c.translate(-hx,-hy)
 const body=e=>{c.beginPath();c.moveTo(x-e+12,y-e);c.lineTo(x+w+e-12,y-e);c.lineTo(x+w+e,y-e+12);c.lineTo(x+w+e,y+h+e-12);c.lineTo(x+w+e-12,y+h+e);if(!side){c.lineTo(tx+26+e,y+h+e);c.lineTo(hx+4,hy-2+e*1.6);c.lineTo(tx-e,y+h+e)}c.lineTo(x-e+12,y+h+e);c.lineTo(x-e,y+h+e-12);if(side){c.lineTo(x-e,sy+11+e);c.lineTo(x-24-e*1.6,sy);c.lineTo(x-e,sy-11-e)}c.lineTo(x-e,y-e+12);c.closePath();c.fill()}
 c.fillStyle='#a3161f';body(7);c.fillStyle=INKC;body(4.5);c.fillStyle='#fff8f4';body(0)
 // 1文字ずつ出す
 let n=Math.floor(t/.022);l.forEach((s,i)=>{const m=s.slice(0,Math.max(0,n));n-=s.length;if(m&&k>.6&&m[0]==='\u2588'){const W=m.length*fs,Y=y+13+i*32;c.fillStyle=INKC;c.fillRect(x+17,Y,W,26)}else if(m&&k>.6)txt(m,x+17,y+36+i*32,fs,'#170b1c','left')});c.restore()
}
function pop(x,y,txt,col='#ffe39a',px=22){parts.push({x,y,vx:0,vy:-50,txt,col,px,t:0,life:.9})}

// ---- 地形。平らな道が続く
function build(){land=[{a:-900,b:1e7,y:0}];foes=[]}
const ytop=x=>{for(const l of land)if(x>=l.a&&x<l.b)return l.y;return null}
function reset(){$('dark').style.opacity=0;stat={kill:0,hurt:0,sp:0,fall:0,guard:0};time=0;wi=-1;build();spawn(0);jReset()}
function spawn(x){
 wt=0;A={x,y:ytop(x)??0,vx:RUN,vy:0,mode:'ground',walk:0,life:LIFE,safe:1,rot:0,spin:0,atk:null,combo:0,dark:0,gunT:0,aim:0,aim2:0,kick:0,coat:new Coat(),pose:POSE.stand,face:1,blk:0};F={x:x-70,y:-150,hair:new Hair(),vx:0}
 talk=null;J.fe=[];lines=[];trio=null;pins=[];trace=null;ink=INK;shots=[];balls=[];lows=[];inkHit=inkNo=0;parts=[];fx=[];ending=0;endT=0;pow=pow||0;if(wi>=WAVES.length)pow=Math.max(2,pow);cut=null;slowK=1;boss=null;gate=null;cam={x:x-VW*.27,y:-VH*.68,d:0}
}
function begin(e,tale){snd.wake();TALE=!!(tale||e&&e.tale)&&EVERY;AFTER=false;TUT=null;pow=0;setStage(e&&e.stage||0);sights=[];lanes=[];tolls=[];drops=[];mirrorReset();axes=[];reset();const go=()=>{cam={x:A.x-VW*.27,y:-VH*.68,d:0};if(tale&&!seen.has('tut')){tutStart();return}setState('play');call('導け','#ffe39a');snd.form(1);snd.music(true)};if(!STAGE&&(TALE||unseen('intro'))){snd.form(3);snd.music(true);tell(['intro','lot'],go)}else go()}
const FALLS=3/*堕天で続ける項目が出るまでに倒れた回数*/
function retry(ev){const EV=ev===true;snd.wake();sights=[];lanes=[];tolls=[];drops=[];mirrorReset();axes=[];const s=stat,t=time;build();spawn(A.x);wi--;J.orbs=[];stat=s;time=t;if(EV){stat.ever=1;A.ever=true;A.dark=DARK;A.rent=false}setState('play');snd.form(1);snd.music(true);if(EV){snd.play('change');tip('上への駆け上がりが使い放題',4)}}

// ---- 記号を読む
function rdp(p,e){let m=0,k=0;const a=p[0],b=p[p.length-1];for(let i=1;i<p.length-1;i++){const d=near(p[i].x,p[i].y,a,b)[0];if(d>m){m=d;k=i}}return m>e?rdp(p.slice(0,k+1),e).slice(0,-1).concat(rdp(p.slice(k),e)):[a,b]}
function symbol(p){
 if(p.length<6)return;const X=p.map(q=>q.x),Y=p.map(q=>q.y),w=Math.max(...X)-Math.min(...X),h=Math.max(...Y)-Math.min(...Y),d=hyp(w,h);if(d<55||w<18||h<18)return
 const q=rdp(p,d*.13),n=q.length,s=p[0],e=p[p.length-1]
 // ○：始点の近くへ戻り、ほぼ一回りしている
 const f=rdp(p,d*.03);let turn=0;for(let i=1;i<f.length-1;i++){let a=Math.atan2(f[i+1].y-f[i].y,f[i+1].x-f[i].x)-Math.atan2(f[i].y-f[i-1].y,f[i].x-f[i-1].x);a=Math.atan2(Math.sin(a),Math.cos(a));turn+=a}
 if(hyp(s.x-e.x,s.y-e.y)<d*.42&&Math.abs(turn)>3.9&&Math.abs(turn)<8.5&&w/h>.45&&w/h<2.2)return'spin'
 if(n===3&&p.reduce((m,v)=>m+Math.min(near(v.x,v.y,q[0],q[1])[0],near(v.x,v.y,q[1],q[2])[0]),0)/p.length<d*.032){const [a,b,k]=q,u=b.y-a.y,v=b.y-k.y;if(b.y>Math.max(a.y,k.y)&&u>hyp(a.x-b.x,u)*.55&&v>hyp(k.x-b.x,v)*.55&&Math.min(u,v)>h*.5&&(b.x-a.x)*(k.x-b.x)>0)return'rain'}
 // W：谷がふたつ。端から端へ、行きつ戻りつしない
 if(n===5){const u=Math.sign(q[4].x-q[0].x),lo=Math.min(q[1].y,q[3].y);if(q.every((v,i)=>!i||(v.x-q[i-1].x)*u>w*.06)&&lo-Math.max(q[0].y,q[4].y)>h*.4&&lo-q[2].y>h*.28)return'can'}
 if(n===4){let z=q;if(z[0].y>z[3].y)z=z.slice().reverse();const [a,b,k,l]=z;if(b.x-a.x>w*.4&&k.x-b.x<-w*.4&&l.x-k.x>w*.4&&k.y-b.y>h*.45)return'dark'}
}
// ---- 入力
function startTrace(p,s){if(A.atk&&(A.atk.pop||A.atk.tag)){tagMove(p);return}if(state!=='play'||ending||trace||cut)return;trace={T0:T,from:Math.abs(p.x-A.x)<48&&p.y>A.y-135&&p.y<A.y+70,pts:[p],wf:wireFrom(p),lp:p,way:0,scr:s,x0:s.x,y0:s.y,len:0,move:false,t:0,sy:[s]}}
function moveTrace(p,s){
 if(A.atk&&A.atk.tag){tagMove(p);return}
 if(!trace)return;if(!trace.move){if(hyp(s.x-trace.x0,s.y-trace.y0)<13)return;trace.move=true;snd.slow(true);snd.play('aim')}
 trace.way+=hyp(p.x-trace.lp.x,p.y-trace.lp.y);trace.lp=p
 const a=trace.pts[trace.pts.length-1],d=hyp(p.x-a.x,p.y-a.y);if(d<5)return;trace.sy.push(s)
 const l=Math.min(d,ink);if(l<=0){if(!trace.dry){trace.dry=true}return}ink-=l;trace.len+=l;const n=Math.ceil(l/9);for(let i=1;i<=n;i++)trace.pts.push({x:a.x+(p.x-a.x)*l/d*i/n,y:a.y+(p.y-a.y)*l/d*i/n})
}
function endTrace(cancel){
 if(A.atk&&A.atk.tag){const S=A.atk.tag;S.on=false}
 if(!trace)return;const t=trace;trace=null;snd.slow(false);if(cancel&&!t.move)return
 if(!t.move)return
 if(!cancel&&wireOn(t)&&wireGo(t))return
 const k=symbol(t.sy);if(k&&pow>=SP[k].cost-.001){ink=Math.min(INK,ink+t.len);special(k,t);return}
 if(t.pts.length<3)return;F.sw=.36;t.t=0;t.done=true;t.just=t.len<=JLEN;t.max=t.hp=Math.round((8+t.len/28)*(STAGE>2?THIN:1))
 if(climbs(t)&&A.atk&&A.atk.k==='spin'){A.atk.next=t;return}
 if(climbs(t)&&!(A.atk&&A.atk.k!=='slash')&&canClimb()){if(!climbFree()){ink-=CLIMB;inkHit=.45}t.ride=true;for(const q of t.pts)q.y=Math.min(q.y,-4);t.hp=99;ride(t,0)}
 else if(climbs(t)&&!canClimb()){inkNo=.5;buzz(30)}
 lastLine=t.pts.filter((_,i)=>i%2===0).map(q=>[q.x-t.pts[0].x,q.y-t.pts[0].y]);lines.push(t)
}
const THIN=.4 // ステージ4からの、盾の耐久の割合
let inkHit=0,inkNo=0
// 駆け上がりは、引いた長さとは別に線のゲージを大きく使う。円舞で浮かせた敵への追撃だけは使わない
const CLIMB=300
const climbFree=()=>A.ever||A.atk&&A.atk.k==='spin'||foes.some(f=>f.lift&&!f.jl||f.vac||f.ko)
const canClimb=()=>ink>=CLIMB||climbFree()
// 13の体から上へ引いた線だけが道になる。ほかは全部、13といっしょに進む盾
function climbs(t){const a=t.pts[0],b=t.pts[t.pts.length-1];return t.from&&a.y-b.y>70&&b.x>a.x-25}
function attack(p){
 if(A.atk&&(A.atk.k==='spin'||A.atk.k==='rain'))return;const cx=A.x,cy=A.y-58,d=hyp(p.x-cx,p.y-cy)
 if(d<AUTO.near&&p.x>A.x-90){if(A.atk)return;A.combo=T-(A.last||0)<1.1?(A.combo+1)%3:0;A.last=T;const n=['s1','s2','s3'][A.combo];A.atk={k:'slash',c:n,t:0,d:KEYS[n].at(-1).t,hit:new Set()};A.gunT=0;return}
 if(A.gunT>.05)return;let g=null,m=80;for(const f of targets()){const q=hyp(f.x-p.x,mid(f)-p.y);if(q<m){m=q;g=f}}const t=g?{x:g.x,y:mid(g)}:p
 A.aim=A.aim2=Math.atan2(t.y-cy,t.x-cx);A.gv=((A.gv??-1)+1)%3;A.gt=0;A.gunT=.42;A.kick=0;A.n=2;A.nt=.05;A.to=t;A.g=g
}
function fire(a,o={}){const h=[A.x+Math.cos(a)*46,A.y-62+Math.sin(a)*46+(A.n&1?-4:3)];shots.push({x:h[0],y:h[1],vx:Math.cos(a)*1150,vy:Math.sin(a)*1150,t:0,dmg:1,...o});fx.push({k:'muzzle',x:h[0]+Math.cos(a)*14,y:h[1]+Math.sin(a)*14,a,t:0,d:.09});snd.play('gun');A.kick=1}
const targets=()=>{const l=foes.filter(f=>f.on&&!busy(f)&&!(f.rush&&f.rush.st==='fly')&&f.x<cam.x+VW+20);if(boss&&!boss.dead){l.push(boss);if(boss.mate&&!boss.hold)l.push(boss.mate)}return l},mid=f=>f.k==='knight'?f.y-50:f.y
function special(k,t){
 if(A.atk&&A.atk.k==='counter')return // 追撃の途中には割り込ませない
 const s=SP[k];if(pow<s.cost-.001){pop(A.x+20,A.y-150,'ゲージが足りない','#ffb3a6',20);snd.play('ping');return}
 if(k==='rain'&&!inSight().length){pop(A.x+20,A.y-150,'狙う敵がいない','#ffb3a6',20);snd.play('ping');return}
 pow-=s.cost;A.spT=T;stat.sp++;cut={k,t:0,d:.62};$('call').getAnimations().forEach(a=>a.cancel());snd.play('cutin');buzz([20,30,60]);A.safe=Math.max(A.safe,1.2);A.pend=k
}
function unleash(k){
 if(k==='spin'){snd.play('vortex');A.atk={k,t:0,d:1.42,tick:.14};if(A.mode!=='line'){A.mode='air';A.vy=-300}zoomTo=1.14}
 if(k==='rain')gunOn()
 if(k==='can')canOn()
 if(k==='dark'){A.dark=DARK+.7;A.rent=false;A.pw=pow;A.atk={k,t:0,d:.72};A.safe=Math.max(A.safe,1);zoomTo=1.2}
}
// 魂葬連弾：画面の敵を全員ロックオン → 輪に合わせて撃つ。成功するたびに速くなり、最高10回。外したらそこまで → 銃口の煙を吹き消すと、成功した数の分だけ全員に大ダメージ
const GUN={n:10/*最高回数*/,first:.8,gap:[.6,.27]/*輪の間隔。成功するたびに速く*/,dmg:4,boss:3,end:[3,57]/*とどめ：基本と、10回成功した時の上乗せ*/,bend:[2,68],pow:2.5/*終盤ほど大きく伸びる*/,smoke:.95/*煙がのぼる秒*/,bang:.16,flip:6/*この回数で跳び、10発目までに大きく1回転*/,high:250/*跳ぶ高さ*/,back:58/*弧のふくらみ*/,land:.44,slow:.2/*滞空中の時の流れ*/,air:[.66,.54]/*滞空中の輪の間隔*/,hang:.42/*10発目のあと、空中で決める秒*/,echo:[.045,.09]/*空中では、タップの一撃に続けて同じ敵へ二発*/}
const inSight=()=>{const l=foes.filter(f=>f.on&&!f.dead&&(f.lift||f.ko||!busy(f))&&f.x>cam.x-10&&f.x<cam.x+VW-4).sort((a,b)=>a.x-b.x);if(boss&&!boss.dead&&boss.x<cam.x+VW+40)l.push(boss);return l}
function gunOn(){
 const l=inSight(),n=GUN.n,g=Array.from({length:n},(_,i)=>l.length>n?l.filter((_,j)=>j%n===i):l.length?[l[i%l.length]]:[]);if(A.mode==='line'){A.line=null;A.mode='air'}A.leap=false;A.gunT=0;A.spin=0;A.rot=0;A.vy=0;lines=[];clearBalls(1e4)
 A.atk={k:'rain',t:0,d:99,gun:{g,q:g.flat(),i:0,n,t:0,dur:GUN.first,st:9,hit:0,ok:0,l:[],s:[],ph:0}};snd.play('lock',Math.min(5,l.length));zoomTo=1.04;J.lines=.4;if(told++<4)tip('輪が重なる瞬間にタップ！',2.6)
}
function gunShot(K,ok){
 const S=K.gun,g=S.g[S.i],e=g.find(f=>!f.dead);S.i++;S.q=S.g.slice(S.i).flat().filter(f=>!f.dead);S.t=0;S.st=0;S.ok=ok;S.dur=mix(...GUN.gap,(S.i-1)/(S.n-2));if(ok)S.hit++;else{S.i=S.n;S.q=[]}
 if(ok&&S.hit===GUN.flip){S.fly=1;S.air=0;snd.slow(true);S.hy=S.hx=S.rot=S.p=S.ft=0;S.tr=[];S.top=Math.min(GUN.high,VH*.36)*(A.mode==='ground'?1:.6);snd.play('blow');fx.push({k:'dust',x:A.x,y:A.y,t:0,d:.4},{k:'ring',x:A.x,y:A.y-20,t:0,d:.3,r:120,col:'#fff'})}
 if(ok&&S.fly)S.dur=mix(...GUN.air,(S.hit-GUN.flip)/(GUN.n-GUN.flip))
 const X=A.x+(S.hx||0),Y=A.y-62+(S.hy||0),a=e?Math.atan2(mid(e)-Y,e.x-X):-.3;A.aim=a;A.aim2=a;A.kick=1;const m=[X+Math.cos(a)*46,Y+Math.sin(a)*46];fx.push({k:'muzzle',x:m[0]+Math.cos(a)*14,y:m[1]+Math.sin(a)*14,a,t:0,d:.12});snd.play('gun')
 if(!ok){S.l.push({x:m[0],y:m[1],X:X+Math.cos(a-.2)*900,Y:Y+Math.sin(a-.2)*900,t:0,no:1});snd.play('ping');return}
 for(const f of g)if(!f.dead){S.l.push({x:m[0],y:m[1],X:f.x+Math.cos(a)*300,Y:mid(f)+Math.sin(a)*300,t:0});f.gm=K;f.sq=1;f.hit=.09;if(f.k==='boss')harm(f,GUN.boss*(f.mode==='stun'?.5:1),'holy');else f.hp=Math.max(spLow(f),f.hp-GUN.dmg);fx.push({k:'x',x:f.x,y:mid(f),t:0,d:.24,a:S.i&1?.7:-.7},{k:'ring',x:f.x,y:mid(f),t:0,d:S.fly?.07/*次の輪と紛れないよう、すぐ消す*/:.26,r:110,col:'#fff'});burst(f.x,mid(f),14,['#ff4246','#fff','#ffd24a'],320,5)}
 if(S.fly&&e){const u=(S.hit-GUN.flip)/(GUN.n-GUN.flip),ey=mid(e);S.ex=[...GUN.echo];S.e=e;S.l.at(-1).w=1.35+u*.9;fx.push({k:'x',x:e.x,y:ey,t:0,d:.26,a:-a});burst(e.x,ey,12+u*14|0,['#fff','#ffd24a','#ff4246'],460,6)}
 snd.play('mark',S.i+2);shake=Math.max(shake,S.fly?.45+(S.hit-GUN.flip)*.07:.4);freeze=S.fly?.06+(S.hit===GUN.n?.05:0):.05;zoom=Math.max(zoom,1.05+S.i*.007);if(S.i>6&&!calm)J.lines=.35;buzz(18)
}
// 滞空中は、まわりを暗く落として二人と敵だけを浮かび上がらせる
function airBack(){
 const S=A.atk&&A.atk.gun,v=S&&S.air;if(!(v>0))return;const k=ease(v);c.globalAlpha=.3*k;c.fillStyle='#14081c';c.fillRect(cam.x-60,cam.y-60,VW+120,VH+120)
 c.globalAlpha=1
}
// 6発目から：高く跳び、大きな宙返りを1回。滞空したまま、二丁で別々の敵へ撃ち続ける
const FLIP=[{h:66,lean:-.32,head:.3,lf:[1.75,1.1],lb:[-.35,-.5]},{h:80,lean:-.3,head:.34,lf:[.75,.25],lb:[-.35,-1.35]},{h:78,lean:.05,head:.2,lf:[1.3,1.0],lb:[-1.05,-.75]},{h:76,lean:.2,head:-.1,lf:[.55,-.5],lb:[-.15,-.35]},{h:68,lean:-.2,head:.12,lf:[1.55,.15],lb:[-.7,-1.55]}]
function gunFly(S,g,w){
 S.ft+=g;{const u=S.st,end=S.i>=S.n,v=end?(S.hit===GUN.n&&!(S.ld>0)?(u<.05?1:GUN.slow):1):u<.05?1:u<S.dur*.6?GUN.slow:mix(GUN.slow,1,clamp((u-S.dur*.6)/(S.dur*.3),0,1));airK+=(v-airK)*Math.min(1,g*30)}
 if(S.i<S.n){const p=clamp((S.hit-GUN.flip+.42*(1-Math.pow(1-Math.min(1,S.st/.16),3))+.58*Math.min(1,S.st/(S.dur+.09)))/(GUN.n-GUN.flip),0,1);S.p+=(p-S.p)*Math.min(1,g*30);S.rot=-TAU*S.p;S.hy=-S.top*(1-Math.pow(1-Math.min(1,S.ft/.5),3))-34*Math.sin(Math.PI*S.p);S.hx=-GUN.back*Math.sin(Math.PI*S.p)}
 else if(S.hit===GUN.n&&S.st<GUN.hang){S.p+=(1-S.p)*Math.min(1,g*12);S.rot=-TAU*S.p;S.hx*=1-Math.min(1,g*6);S.hy-=g*22}
 else{if(S.ld==null){S.ld=0;snd.play('blow');S.h0=S.hy;S.x0=S.hx;S.r0=S.rot;S.r1=S.rot>-1.2?0:-TAU}S.ld+=g;const v=Math.min(1,S.ld/GUN.land);S.hy=S.h0*(1-v*v*v);S.hx=S.x0*(1-v);S.rot=mix(S.r0,S.r1,ease(Math.min(1,v*1.1)));S.p=Math.max(S.p,v);if(v>=1){S.fly=0;S.hy=S.hx=S.rot=0;S.tr=[];S.st=.12;A.sv=-3;shake=Math.max(shake,.45);fx.push({k:'dust',x:A.x,y:A.y,t:0,d:.45},{k:'ring',x:A.x,y:A.y-6,t:0,d:.3,r:130,col:'#fff'});snd.play('boss',1)}}
 // つま先が描く、大きな弧
 for(const q of S.tr){q.t+=mix(w,g,.35);q.x+=cam.d}S.tr=S.tr.filter(q=>q.t<.42);if(S.fly&&S.ld==null){const x=A.x+S.hx,y=A.y-58+S.hy,s=Math.sin(S.rot),k=Math.cos(S.rot);S.tr.push({x:x-s*62,y:y+k*62,t:0})}
 // タップの一撃に重ねる二発。同じ敵へ、間を置かずに当てきる（ダメージは最初の一撃だけ）
 while(S.ex&&S.ex.length&&S.st>=S.ex[0]){S.ex.shift();const e=S.e,X=A.x+S.hx,Y=A.y-62+S.hy,ey=mid(e),a=Math.atan2(ey-Y,e.x-X),o=S.ex.length?-13:13,n=[-Math.sin(a)*o,Math.cos(a)*o],x=X+Math.cos(a)*46+n[0],y=Y+Math.sin(a)*46+n[1];S.l.push({x,y,X:e.x+n[0]+Math.cos(a)*300,Y:ey+n[1]+Math.sin(a)*300,t:.05});fx.push({k:'muzzle',x,y,a,t:0,d:.08},{k:'x',x:e.x+n[0],y:ey+n[1],t:0,d:.16,a:rnd(-.9,.9)});burst(e.x,ey,8,['#fff','#ff4246','#ffd24a'],340,4);if(!e.dead){e.sq=1;e.hit=.07}A.kick=1;snd.play('shot');parts.push({x:X,y:Y,vx:rnd(-220,60),vy:rnd(-240,-80),r:4,col:o>0?'#ffd24a':'#dfab36',t:0,life:.6})}
}
const muzzle=()=>[A.x+37,A.y-90]
function gunStep(K,g){
 const S=K.gun,w=g;g/=airK/*輪と本人は、スローの間もいつもの速さ*/;K.t=.5;A.safe=Math.max(A.safe,.6);if(A.mode==='air')A.vy=0;S.st+=g;if(S.fly)gunFly(S,g,w);if(S.air!=null)S.air=clamp(S.air+(S.fly&&S.ld==null?g*6:-g*3.5),0,1);for(const l of S.l)l.t+=g;S.l=S.l.filter(l=>l.t<.22)
 for(const p of S.s){p.t+=g;p.x+=cam.d+p.vx*g;p.y+=p.vy*g;p.vx+=(Math.sin(p.t*5+p.o)*26+(p.b?0:-10)-p.vx)*Math.min(1,g*(p.b?.8:3))}S.s=S.s.filter(p=>p.t<p.d)
 if(S.ph===0){if(S.i<S.n&&!S.g[S.i].some(f=>!f.dead)){S.i=S.n}
  if(S.i>=S.n){if(S.st>.3&&!S.fly){S.ph=1;S.t=0;zoomTo=1.62}return}
  if(S.st<.09)return;S.t+=g;if(S.t>S.dur+NOTE.win)gunShot(K,false);return}
 S.t+=g;const [mx,my]=muzzle()
 if(S.ph===1){if(S.t>.22&&(S.w=(S.w||0)-g)<=0){S.w=.045;S.s.push({x:mx+rnd(-2,2),y:my,vx:0,vy:-rnd(80,115),r:rnd(4,7.5),t:0,d:1.1,o:rnd(0,6)})}
  if(S.t>=GUN.smoke){S.ph=2;S.t=0;snd.play('blow');for(const p of S.s){p.b=1;p.vx=rnd(420,900);p.vy=rnd(-60,30);p.t=Math.min(p.t,.4)}for(let i=0;i<12;i++)S.s.push({x:mx+rnd(-6,6),y:my+rnd(-8,8),vx:rnd(300,1000),vy:rnd(-90,60),r:rnd(6,11),t:0,d:rnd(.4,.8),o:rnd(0,6),b:1})}return}
 if(!S.fin&&S.t>.1)zoomTo=1
 if(!S.fin&&S.t>=.1+GUN.bang){S.fin=1;const u=S.hit/S.n,r=u**GUN.pow,l=inSight(),big=u>=.5;if(big){J.cool=0;jImpact(A.x+30,A.y-60,.25+u*.35);if(u===1&&!calm)J.imp=.22}for(const f of l){fx.push({k:'ring',x:f.x,y:mid(f),t:0,d:.45,r:(f.k==='boss'?260:170)*(.5+u*.7),col:'#ff2a3a'},{k:'x',x:f.x,y:mid(f),t:0,d:.32,a:rnd(-.8,.8)});burst(f.x,mid(f),20,['#ff2a3a','#fff','#ffd24a'],420,6);const e=f.k==='boss'?GUN.bend:GUN.end;harm(f,(e[0]+e[1]*r)*(f.mode==='stun'?.5:1)/*気絶中の2倍は乗せない*/,'holy');f.gm=null;if(big&&!f.dead&&spCap(f))koOn(f)}zoom=1.04+u*.22;shake=.3+u*1.1;freeze=.05+u*.13;snd.play('bang',u);buzz(big?[30,20,90]:30)}
 if(S.fin&&S.t>.75){A.atk=null;zoomTo=1;A.auto=.2}
}
// 元気満タン☆エナジー缶：腰に手を当てて飲み干す。体力が3戻り、飲み干した「プハァ」で敵を吹き飛ばす（ダメージはなし）
const CAN={open:.42,lift:.24,gulp:.23,n:6/*飲む回数*/,heal:3,puha:.34/*缶を離して、息を吸い込むため*/,end:.95,kb:1150,bkb:900}
const canT=()=>CAN.open+CAN.lift+CAN.gulp*CAN.n
function canOn(){
 if(A.mode==='line'){A.line=null;A.mode='air'}A.leap=false;A.gunT=0;A.n=0;A.spin=0;A.rot=0;lines=[];clearBalls(1e4);zoomTo=1.5;A.atk={k:'can',t:0,d:99,can:{t:0,i:0}}
}
function canStep(K,g){
 const S=K.can;K.t=.5;A.safe=Math.max(A.safe,.7);S.t+=g;const t=S.t,X=A.x+16,Y=A.y-64
 if(!S.o&&t>=CAN.open*.62){S.o=1;snd.play('pshu');buzz(18);for(let i=0;i<16;i++)parts.push({x:X+10,y:Y-6,vx:rnd(-90,170),vy:-rnd(90,320),r:rnd(3,5),col:['#fff','#7df25a','#fff'][i%3],t:0,life:rnd(.3,.6)})}
 while(S.i<CAN.n&&t>=CAN.open+CAN.lift+CAN.gulp*(S.i+.45)){S.i++;S.g=S.t;snd.play('gulp',S.i);buzz(12);if(S.i%(CAN.n/CAN.heal)===0&&A.life<LIFE){A.life++;pop(A.x-6,A.y-128,'+1','#7df25a',24)}for(let i=0;i<7;i++)parts.push({x:A.x+rnd(-34,34),y:A.y-rnd(0,40),vx:0,vy:-rnd(110,270),r:4,col:i&1?'#7df25a':'#1fae3c',t:0,life:.6})}
 if(!S.fin&&t>=canT()+CAN.puha){S.fin=1;duty=null;snd.play('puha');jImpact(A.x+24,A.y-80,.55,'#ffd24a');shake=1;flash=.05;freeze=.07;buzz([40,20,90])
  for(let i=0;i<3;i++)fx.push({k:'ring',x:A.x+44,y:A.y-76,t:0,d:.5+i*.12,r:430-i*70,col:['#1fae3c','#7df25a','#fff'][i]})
  for(let i=0;i<46;i++){const a=rnd(-2.9,.25),v=rnd(260,900);parts.push({x:A.x+22,y:A.y-80,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:rnd(3,7),col:['#fff','#7df25a','#1fae3c','#ffe672'][i&3],t:0,life:rnd(.4,.9)})}
  for(const f of inSight()){f.sq=1;f.kb=f.k==='boss'?CAN.bkb:CAN.kb;if(f.k!=='boss'){f.rush=null;f.low=null;f.soft=1.2}fx.push({k:'x',x:f.x,y:mid(f),t:0,d:.2,a:rnd(-.8,.8)})}}
 if(S.fin&&t>=canT()+CAN.puha+.42)zoomTo=1
 if(S.fin&&t>=canT()+CAN.puha+CAN.end){A.atk=null;A.auto=.2;A.safe=Math.max(A.safe,.8);zoomTo=1}
}
// 立ち姿：缶を開ける → 腰に手、のけぞって飲む → ぷはーっ
function canPose(S){
 const t=S.t,l=ease(clamp((t-CAN.open)/CAN.lift,0,1)),e=clamp((t-canT())/.16,0,1),k=l*(1-ease(e)),u=clamp((t-CAN.open-CAN.lift)/(CAN.gulp*CAN.n),0,1),q=S.g!=null?Math.max(0,1-(t-S.g)/.16):0,p=t-canT()-CAN.puha,z=e>0&&p<0?ease(e):0/*吸い込む*/,h=p>=0?1-ease(clamp((p-.38)/.3,0,1)):0/*吐ききる*/
 return{P:{h:74,lean:.02-k*(.13+u*.13)-z*.16+h*.24,head:-z*.35+h*.3,lf:[.34,.16],lb:[-.34,-.3],hf:[13,42],hb:[-17,40],rho:-.5},can:k,look:-k*mix(.5,.95,u)/*顔を上げる角度*/,tilt:mix(-.35,-1.25,u),sq:-q*.07*k+z*.07-h*.09,puha:h,up:-5200*h}
}
function canArt(){
 const S=A.atk&&A.atk.can;if(!S)return
 // 飲むほど強くなる、足元からの光
 const u=clamp(S.i/CAN.n,0,1),a=S.fin?Math.max(0,1-(S.t-canT()-CAN.puha)/CAN.end):u;if(a>0)for(let i=0;i<9;i++){const q=(T*1.9+i*.37)%1,x=A.x+4+Math.sin(i*2.4)*44,h=(26+i*7%30)*a;c.globalAlpha=(1-q)*a;c.fillStyle=i&1?'#7df25a':'#1fae3c';c.fillRect(Math.round(x/PX)*PX,Math.round((A.y-q*130-h)/PX)*PX,PX*(1+(i%3===0)),h)}c.globalAlpha=1
 // 喉を鳴らす時の、口元のしずくと、ひと息の白い息
 if(S.fin){const q=(S.t-canT()-CAN.puha)/.6;if(q<1)for(let i=0;i<6;i++){const v=ease(q),r=(10+i*3.4)*(1-q*.5);c.globalAlpha=1-q;c.fillStyle='#fff';c.beginPath();c.arc(A.x+34+v*(46+i*24),A.y-74-v*i*5+(i&1?6:-6),r,0,TAU);c.fill()}c.globalAlpha=1}
}
// 弾の軌跡、撃ち込んだ印、銃口の煙
function gunArt2(){
 const K=A.atk,S=K&&(K.gun||K.pop);if(!S)return
 if(K.gun)for(const f of [...foes,boss])if(f&&!f.dead&&f.gm===K){c.save();c.translate(f.x,mid(f));c.rotate(T*2.2);for(let i=0;i<4;i++){c.rotate(TAU/4);fl('M0 -3L26 0L0 3Z','#ff2a3a')}c.beginPath();c.arc(0,0,7+Math.sin(T*18)*2,0,TAU);c.fillStyle='#fff';c.fill();c.restore()}
 if(S.tr&&S.tr.length>2)for(const [w,col] of [[17,'#1a0a12'],[10,'#fff6e3']]){c.fillStyle=col;c.beginPath();const n=S.tr.length,E=S.tr.map((q,i)=>{const a=S.tr[Math.max(0,i-1)],b=S.tr[Math.min(n-1,i+1)],d=hyp(b.x-a.x,b.y-a.y)||1,k=w*.5*(1-q.t/.42);return [q.x,q.y,-(b.y-a.y)/d*k,(b.x-a.x)/d*k]});E.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0]+q[2],q[1]+q[3]));for(let i=n;i--;)c.lineTo(E[i][0]-E[i][2],E[i][1]-E[i][3]);c.fill()}
 for(const l of S.l){const k=1-l.t/.22,a=Math.atan2(l.Y-l.y,l.X-l.x),L=hyp(l.X-l.x,l.Y-l.y);c.save();c.translate(l.x,l.y);c.rotate(a);for(const [w,col] of l.no?[[5,'#8a7a98']]:[[17,'#a3161f'],[11,'#ff4246'],[4.5,'#fff']].map(([w,q])=>[w*(l.w||1),q])){c.fillStyle=col;c.beginPath();c.moveTo(0,-w*k*.5);c.lineTo(L*.5,-w*k);c.lineTo(L,0);c.lineTo(L*.5,w*k);c.lineTo(0,w*k*.5);c.fill()}c.restore()}
 for(const [e,col] of [[2.4,'#5b484e'],[0,'#d6c6de']])for(const p of S.s||[]){const k=p.t/p.d,r=p.r*(1+k*1.3)*(k>.65?(1-k)/.35:1);if(r<.6)continue;c.fillStyle=col;c.beginPath();c.arc(p.x,p.y,r+e,0,TAU);c.fill()}
 if(S.ph===2&&S.t<.2){const [x,y]=muzzle();c.globalAlpha=1-S.t/.2;for(const d of [-9,0,9])ln(`M${x+8} ${y+d*.5}L${x+50+S.t*300} ${y+d*1.8}`,'#fff',3);c.globalAlpha=1}
}
const GPOSE=['g1','g3','g2','r1','g3','r2','g1','r3']
function burstDark(){{fx.push({k:'ring',x:A.x,y:A.y-60,t:0,d:.5,r:300,col:'#ff3a3a'});for(const f of targets())if(f.k!=='boss')harm(f,9,'dark');balls=[];snd.play('change');shake=.7;jImpact(A.x,A.y-60,.3,'#4a1020')}
}

// 落下攻撃：線から高く飛んで落ちる時、近くに敵がいれば急降下して叩きつける
const SMASH={h:85/*地面からこれより高い敵が対象*/,up:460,dn:260,on:.13,hit:105/*まとめて落とす範囲*/}
const DIVE={x0:-60,x1:310/*届く横の距離*/,bx:480/*ボスまで*/,h:60/*必要な高さ*/,hit:95,wave:200,dmg:7/*目玉は一撃では倒れない。吹き飛ばして間を作る技*/,wdmg:3,boss:7,kb:820/*吹き飛ばす強さ*/,fin:[16,7,14]/*必殺や反撃の締めで落ちた時の威力：直撃、余波、門番*/}
const dv=(K,i)=>K.fin?DIVE.fin[i]:[DIVE.dmg,DIVE.wdmg,DIVE.boss][i]
// 着地する場所。崖まで余裕のある所を選ぶ
function landX(fx,w){let x=Math.max(A.x-10,fx-w);const x9=x-110;while(ytop(x+150)==null&&x>x9)x-=15;if(x<A.x-12||ytop(x+150)==null||ytop(x-24)==null)return null;const y=ytop(x);return y==null||y-A.y<DIVE.h?null:x}
const flying=f=>f.k!=='boss'&&f.k!=='knight'&&(ytop(f.x)??0)-f.y>SMASH.h
function diveTo(){
 if(!A.leap||A.mode!=='air'||ending||A.ouch>0||A.atk&&A.atk.k!=='slash')return null
 let t=null,m=1e9,X=0,sm=false;for(const f of [...targets(),...foes.filter(f=>f.ko&&f.ko.on&&!f.dead)]){const d=f.x-A.x,e=mid(f)-A.y+58,air=!f.ko&&flying(f);if((air?f.x<cam.x+4||f.x>cam.x+VW-4:d<DIVE.x0||d>(f.k==='boss'?DIVE.bx:DIVE.x1))||(air?e<-SMASH.up||e>SMASH.dn:mid(f)<A.y-110))continue
  const q=hyp(d,air?e:0)-(f.ko?900:air?400:0)/*倒れた敵、飛んでいる敵を先に*/;if(q>=m)continue;const x=air?landX(clamp(f.x,A.x+20,A.x+240),26):landX(f.x,f.k==='boss'?75:26);if(x==null)continue;if(air){const y=ytop(f.x-34);if(y!=null&&mid(f)+44>y-30)continue}m=q;t=f;X=x;sm=air}
 return t&&{x:X,f:t,sm}
}
// 線を上っている間、上に飛んでいる敵がいれば叩き落とすために攻撃をためる
const saving=()=>A.mode==='line'&&A.ang<-.3&&foes.some(f=>f.lift&&!f.jl)||A.mode==='line'&&A.ang<-.3&&foes.some(f=>f.on&&!busy(f)&&!f.rush&&flying(f)&&f.x>A.x-40&&f.x<A.x+330&&f.y>A.y-420)
function dive(){
 const q=diveTo();if(!q||A.vy<-60)return;A.leap=false;A.gunT=0;A.spin=0;A.rot=0;A.vy=0;zoomTo=1.08;snd.play('scythe',1)
 A.atk=q.sm?{k:'smash',sm:0,cx:A.x,t:0,d:2,x:q.x,f:q.f,x0:A.x,y0:A.y}:{k:'dive',t:0,d:2,x:q.x,x0:A.x,y0:A.y,hit:new Set()}
}
// 叩き落とし：飛んでいる敵へ飛びついて、大鎌を振り下ろす
function smash(K){
 A.safe=Math.max(A.safe,.25);A.vx=A.vy=0;const f=K.f
 if(!K.done){const u=ease(clamp(K.t/SMASH.on,0,1));if(!f.dead){K.tx=f.x-34;K.x0+=cam.d;K.x+=cam.d;K.ty=f.y+44}A.x=mix(K.x0,K.tx??K.x0,u);A.y=mix(K.y0,K.ty??K.y0,u)
  if(K.t>=SMASH.on){K.done=1;let n=0;for(const e of targets())if(flying(e)&&hyp(e.x-A.x-34,e.y-A.y+44)<SMASH.hit){e.down=K;e.dx=[22,58,-14,90,-46][n%5];e.hit=.12;e.sq=1;e.rt=0;e.fy=900;n++;burst(e.x,e.y,12,['#ff6a57','#fff','#ffd769'],300);fx.push({k:'x',x:e.x,y:e.y,t:0,d:.2,a:1.4})}freeze=.09;shake=.6;zoom=1.12;snd.play('cut',3);buzz(24)}}
 else if(K.t>=SMASH.on+.13){K.k='dive';K.t=.17;K.x0=A.x;K.y0=A.y;K.hit=new Set();K.sm=1;snd.play('scythe',0)}
}
// 叩き落とされた敵は、でたらめな向きへ吹っ飛んで跳ね回り、ぶつかった敵を巻き込む
const FLING={t:.95,r:64,hit:14/*巻き込みの威力*/,boss:12,v:1150}
function fling(f,dmg,ground){f.down=f.grab=f.rush=null;f.doom=0;f.hop=0;f.kb=0;f.rt??=0;f.fling={t:FLING.t,dmg,hit:new Set([f]),up:0};f.vx=0;f.vy=1700;if(ground)toss(f)}
function toss(f){
 const G=f.fling,l=targets().filter(e=>!G.hit.has(e)),e=l.length&&Math.random()<.5?l[Math.floor(Math.random()*l.length)]:null,a=e?Math.atan2(mid(e)-f.y,e.x-f.x)+rnd(-.3,.3):-rnd(.2,2.94),v=FLING.v*rnd(.85,1.15)
 G.up=1;f.vx=Math.cos(a)*v;f.vy=Math.sin(a)*v;f.y=Math.min(f.y,-26);if(f.vy>-120)f.vy=-120;f.sq=1;snd.play('boss',2);shake=Math.max(shake,.5);fx.push({k:'dust',x:f.x,y:0,t:0,d:.4},{k:'ring',x:f.x,y:f.y,t:0,d:.3,r:110,col:'#ffd24a'})
}
function flung(f,g){
 const G=f.fling;f.t+=g;if(f.hit>0)f.hit-=g;f.x+=f.vx*g+cam.d;f.y+=f.vy*g;f.rt+=g*(f.vx<0?-22:22);if(!G.up){if(f.y>=-26){f.y=-26;toss(f)}return}
 G.t-=g;const b=()=>{f.sq=1;snd.play('cut',4);shake=Math.max(shake,.25);fx.push({k:'x',x:f.x,y:f.y,t:0,d:.18,a:rnd(-1,1)})};if(f.x<cam.x+24&&f.vx<0||f.x>cam.x+VW-24&&f.vx>0){f.vx*=-1;b()}if(f.y>-26&&f.vy>0||f.y<cam.y+60&&f.vy<0){f.vy*=-1;f.y=Math.min(f.y,-26);b()}
 if(Math.random()<g*80)parts.push({x:f.x+rnd(-12,12),y:f.y+rnd(-12,12),vx:-f.vx*.1,vy:-f.vy*.1,r:6,col:Math.random()<.5?'#ff9a2e':'#fff3b8',t:0,life:.35})
 for(const q of balls)if(!q.dead&&hyp(q.x-f.x,q.y-f.y)<46){q.dead=1;burst(q.x,q.y,4,['#ffd24a','#fff'],170)}
 for(const e of targets())if(!G.hit.has(e)&&hyp(e.x-f.x,mid(e)-f.y)<FLING.r+(e.k==='boss'?45:e.big?25:0)){G.hit.add(e);stat.mix=(stat.mix||0)+1;freeze=Math.max(freeze,.05);shake=Math.max(shake,.45);snd.play('cut',Math.min(14,5+G.hit.size*2));fx.push({k:'x',x:e.x,y:mid(e),t:0,d:.22,a:rnd(-1,1)},{k:'ring',x:e.x,y:mid(e),t:0,d:.25,r:90,col:'#fff'});burst(e.x,mid(e),12,['#ff6a57','#fff','#ffd24a'],320,5);if(e.k==='boss')harm(e,FLING.boss,'scythe');else if(e.hp<=FLING.hit){if(e.k==='knight')e.y-=50;fling(e,99,true);e.fling.hit.add(f);e.fling.t=.6}else{e.kb=Math.sign(f.vx)*DIVE.kb*.5;e.hop=.45;harm(e,FLING.hit,'scythe')}}
 if(G.t<=0){const d=G.dmg;f.fling=null;f.rt=0;f.soft=1.2;if(f.k==='knight')f.y=0;if(f.hp<=d)harm(f,99,'doom');else harm(f,d,'scythe')}
}
// 冥府円舞：画面の敵を渦へ吸い込み、まとめて斬って、最後に打ち上げる
const VX={pull:.5/*引き寄せる秒*/,r:104,tick:1.4,end:4,hang:2/*打ち上げた敵が浮いている秒*/}
function vortex(K,g){
 for(const f of foes)if(!busy(f)&&!f.vac&&K.t<.8&&f.on&&f.x>cam.x-40&&f.x<cam.x+VW+50){f.rush=null;if(duty===f)duty=null;const dx=f.x-A.x,dy=mid(f)-A.y+60;f.vac=K;f.vr=hyp(dx,dy);f.va=Math.atan2(dy,dx);f.vt=0;f.hop=0;f.kb=0;f.rt=0;f.vk=rnd(.82,1.2)}
 for(const b of balls){const k=Math.min(1,g*5);b.x+=(A.x-b.x)*k;b.y+=(A.y-60-b.y)*k}
 if(K.t<1&&Math.random()<g*90){const a=rnd(0,TAU),r=rnd(260,420);parts.push({x:A.x+Math.cos(a)*r,y:Math.min(-4,A.y-60+Math.sin(a)*r*.7),vx:-Math.cos(a)*r*2.6-Math.sin(a)*260+RUN,vy:-Math.sin(a)*r*1.8,r:5,col:Math.random()<.5?'#ff2a3a':'#ffb09a',t:0,life:.42})}
}
function sucked(f,g){
 const K=f.vac;f.t+=g;if(f.hit>0)f.hit-=g;if(A.atk!==K){lift(f,0,1);return}f.vt+=g;const u=clamp(f.vt/VX.pull,0,1),r=mix(f.vr,VX.r*f.vk,u*u*(3-2*u));f.va+=g*(3+u*8);f.rt+=g*(4+u*9);f.x=A.x+Math.cos(f.va)*r;f.y=Math.min(-24,A.y-60+Math.sin(f.va)*r*mix(1,.42,u))+(f.k==='knight'?50:0)
}
function lift(f,i,n){f.vac=null;f.lift=1;f.jl=0;f.sp=1;f.hang=0;f.su=n>1?.3+.6*i/(n-1):.55;f.sh=250+[60,170,0,120][i%4];f.vx=rnd(-130,130);f.vy=-rnd(820,1330);f.sq=1;f.rt??=0}
function lifted(f,g){
 if(A.atk&&A.atk.sky)return
 f.t+=g;if(f.hit>0)f.hit-=g
 // 浮いている間。線を引いている時、駆け上がっている時、追撃中は落ちてこない
 if(f.hang>0){const k=Math.min(1,g*7);f.x+=cam.d+(cam.x+f.su*VW-f.x)*k;f.y+=(-f.sh+Math.sin(f.t*4)*7+(f.k==='knight'?50:0)-f.y)*k;f.rt+=g*2.2;if(!(A.mode==='line'||A.leap||trace&&(trace.from||trace.wf)||A.atk&&(A.atk.gun||A.atk.next)))f.hang-=g;if(f.hang>0)return;f.vy=-1}
 f.x=clamp(f.x+f.vx*g+cam.d,cam.x+26,cam.x+VW-26);const v0=f.vy;f.y+=f.vy*g;f.vy+=2000*g;f.rt+=g*15;if(Math.random()<g*60)parts.push({x:f.x+rnd(-12,12),y:mid(f)+10,vx:0,vy:80,r:5,col:Math.random()<.5?'#ff6a57':'#fff3b8',t:0,life:.35})
 if(f.jl&&f.hang!==0){if(f.y>=0)floatEnd(f);return}
 if(v0<0&&f.vy>=0&&f.hang!==0&&STAGE>1&&!TUT&&!(A.dark>0)){if(spCap(f))koOn(f);else{f.lift=null;harm(f,99,'doom')}return}
 if(v0<0&&f.vy>=0&&f.hang===0){f.hang=f.jl?FLOAT.hang:VX.hang;return}
 if(v0<0&&f.vy>=0){if(f.hp<=VX.end){f.lift=null;harm(f,99,'doom');return}harm(f,VX.end,'scythe');if(f.k!=='knight'){f.sp=0;f.lift=null;f.rt=0;f.soft=.8}}
 if(f.lift&&f.y>=0){f.y=0;f.sp=0;f.lift=null;f.rt=0;f.soft=.6;fx.push({k:'dust',x:f.x,y:0,t:0,d:.3})}
}
// 線で駆け上がって飛び出したら、浮いている敵を一か所に集めて、門番と同じ締め（heelStep）を全員に決める
let toldUp=0
const PACK={r:74,on:.26/*集める秒*/}
function skyChase(){
 if(!A.leap||A.mode!=='air'||ending||A.atk&&A.atk.k!=='slash'||!foes.some(f=>f.lift&&!f.jl&&!f.dead))return
 const q=foes.filter(e=>!e.dead&&(e.lift||e.on&&!busy(e)&&flying(e)&&e.x>cam.x-10&&e.x<cam.x+VW-6)).sort((a,b)=>a.x-b.x);q.forEach((e,i)=>{e.rush=null;if(duty===e)duty=null;if(!e.lift)lift(e,i,q.length);e.hang=.3;e.sa=i/q.length*TAU;e.sr=q.length>1?PACK.r*(i%2?1:.6):0;e.sg=q.length>1?(i/(q.length-1)-.5)*Math.min(190,q.length*44):0})
 A.leap=false;A.gunT=0;A.spin=0;A.rot=0;lines=[];clearBalls(1e4);A.atk={k:'counter',sky:1,t:.75,d:1.12,f:{k:'pack',q,x:A.x,y:A.y},n:2,asked:1,bx:A.x,heel:{t:-PACK.on,n:0,last:-9}};zoomTo=1.06;J.lines=.6;snd.play('aim')
}
// 集めた敵たち。斬り落としまでは倒れず、最後の一撃で全員を断つ
function packHit(b,d,last){for(const f of b.q)if(!f.dead){if(last){harm(f,999,'scythe');if(!f.dead)koOn(f)/*空中追撃を耐えた敵はダウンする*/;continue}f.hp=Math.max(spLow(f),f.hp-d);f.hit=.09;f.sq=1;burst(f.x,mid(f),5,['#ff6a57','#fff','#ffd24a'],300,5)}}
function packStep(b,H,g){
 b.q=b.q.filter(f=>!f.dead);const low=H.n>=5,k=Math.min(1,g*(low?16:H.n===4?30:13));for(const f of b.q){const n=f.k==='knight';f.t+=g;if(f.hit>0)f.hit-=g;f.sa+=g*(H.n>3?0:3.2);const tx=b.x+(low?f.sg:Math.cos(f.sa)*f.sr),ty=low?(n?-6:-20):b.y+Math.sin(f.sa)*f.sr*.8+(n?50:0);f.x+=cam.d+(tx-f.x)*k;f.y=Math.min(-6,f.y+(ty-f.y)*k);if(low)f.rt=n?1.45:.5;else f.rt+=g*(H.n===4?22:8)}
}
// 反撃：振り下ろし、振り上げ、飛び上がり、叩き落とし
const CT={a:.26,b:.48,up:.52,hit:.88,h:215,dmg:30,boss:[4,4,12],pow:1/*ジャストでたまる必殺ゲージ*/}
function counter(f){
 const B=f.k==='boss';stat.just=(stat.just||0)+1;A.mode='ground';A.y=0;A.line=null;A.leap=false;A.gunT=0;A.spin=0;A.rot=0;A.atk={k:'counter',t:0,d:1.12,f,B,n:0,sx:f.x-A.x,sy:f.y};if(B)f.hold=1;else{f.grab=A.atk;f.rush=null;f.hop=f.kb=0}
 if(duty===f)duty=null;rest=REST;clearBalls(1e4);A.safe=Math.max(A.safe,1);freeze=.15;zoom=1.14;zoomTo=1.12;shake=.7;J.lines=.4;pow=Math.min(POW,pow+CT.pow);snd.play('parry');buzz([20,20,90]);fx.push({k:'ring',x:f.x-20,y:mid(f),t:0,d:.4,r:260,col:'#ffd24a'},{k:'ring',x:f.x-20,y:mid(f),t:0,d:.28,r:150,col:'#fff'});burst(f.x-20,mid(f),26,['#ffd24a','#fff'],400,6)
}
// 追撃：輪が重なる瞬間のタップで瞬間移動して斬る。反撃からは門番だけ、円舞の後の全員への締めは skyChase
const NOTE={win:.1/*前後の受付*/,first:.72,next:.56,min:.42,boss:3/*門番へ入れる回数*/,dmg:25,bdmg:8}
let told=0
function chaseOn(K){
 const q=[];if(K.B&&!K.f.dead)for(let i=0;i<NOTE.boss;i++)q.push(K.f)
 K.asked=1;if(!q.length)return false;K.bx=A.x;K.ch={q,n:0,t:0,dur:NOTE.first,st:9};zoomTo=1;snd.play('aim');if(told++<4)tip('輪が重なる瞬間にタップ！',2.6);return true
}
// 門番への締め：空中で三連斬り、かかと落としで地面へ落とす
const HEEL={cut:[.05,.2,.35],wind:.52,up:.42/*足を振り上げる秒*/,hit:1.24,dmg:[3,3,3],kick:10,ground:4,rest:.45/*かかと落としの後の間*/,slash:12,down:1.9/*倒れている秒*/}
// 3回成功したら地上へ降りて、銃で3発。撃つたびに門番が高く浮き、そのまま空中三連斬りへ
const POP={at:[.24,.46,.7],v:[430,520,760]/*浮かせる勢い*/,g:1900,dmg:[3,3,4],next:1}
function popStep(K,g){
 const S=K.pop,b=K.f;S.t+=g;S.st+=g;K.t-=g;K.bx+=RUN*.35*g;A.safe=Math.max(A.safe,.6);A.mode='air';A.vx=A.vy=0;A.x+=cam.d;A.y=0;for(const l of S.l)l.t+=g;S.l=S.l.filter(l=>l.t<.22)
 if(b.dead){A.atk=null;A.mode='ground';A.vx=RUN;b.hold=0;zoomTo=1;return}
 const bx=K.bx+(S.n?118:112);b.x+=cam.d+(bx-b.x)*Math.min(1,g*9);S.vy+=POP.g*(S.n?1:.55)*g;b.y=Math.min(-150,b.y+S.vy*g);if(S.t>=POP.at[0]-.06||S.n)S.a=Math.atan2(b.y-A.y+62,b.x-A.x)
 if(S.n<3&&S.t>=POP.at[S.n]){const i=S.n++,X=A.x,Y=A.y-62,a=Math.atan2(b.y+20-Y,b.x-X),big=i===2;S.st=0;S.a=a;S.vy=-POP.v[i];A.aim=A.aim2=a;A.kick=1
  for(const o of big?[-9,9]:[i?5:-5]){const m=[X+Math.cos(a)*46-Math.sin(a)*o,Y+Math.sin(a)*46+Math.cos(a)*o];fx.push({k:'muzzle',x:m[0]+Math.cos(a)*14,y:m[1]+Math.sin(a)*14,a,t:0,d:.12});S.l.push({x:m[0],y:m[1],X:b.x+Math.cos(a)*260-Math.sin(a)*o,Y:b.y+Math.sin(a)*260+Math.cos(a)*o,t:0})}
  b.hit=.1;b.sq=1;harm(b,POP.dmg[i],'gun');fx.push({k:'x',x:b.x,y:b.y+20,t:0,d:.24,a:i&1?.7:-.7},{k:'ring',x:b.x,y:b.y+20,t:0,d:.3,r:big?210:130,col:big?'#ffd24a':'#fff'});burst(b.x,b.y+30,big?24:14,['#ff6a57','#fff','#ffd24a'],big?420:320,5);snd.play('gun');snd.play('mark',4+i*2);if(big)snd.play('boss',4);freeze=big?.09:.05;shake=Math.max(shake,big?.8:.45);zoom=big?1.12:1.06;buzz(big?40:18)}
 if(S.n===3&&S.t>=POP.next){K.pop=null;if(b.hv&&b.mode==='end'){hvLast(K);return}K.tag={t:0,hits:0,run:0,last:-9,tr:[],mk:[],on:false,kx:0,ky:0};say(['任せたぜ相棒'],1.25,true);snd.play('launch');trace=null;snd.slow(false);}
}
// 13がファーストに任せる。決まった時間、なぞった線がファーストの斬撃になる
const TAG={d:4/*斬れる秒*/,r:92/*門番に当たる太さ*/,gap:.075,step:70,dmg:1.2,max:30,end:[6,.3]/*締め：基本と、斬った数ごとの上乗せ*/,pre:.32}
const tagging=()=>{const S=A.atk&&A.atk.tag;return S&&!S.fin&&(S.one?S.t>HV.say:S.t<TAG.d)?S:null}
function tagMove(p){
 const S=tagging();if(!S)return;const b=A.atk.f,q=S.on&&S.tr[S.tr.length-1];S.on=true;S.p=p;if(!q||q.up){S.p0=p;S.len=S.in=S.mkn=0;S.tr.push({x:p.x,y:p.y,t:0,go:1});S.run=TAG.step*.6;return}
 const L=hyp(p.x-q.x,p.y-q.y);if(L<5)return;S.tr.push({x:p.x,y:p.y,t:0});if(S.one){S.len+=L;if(near(b.x,b.y,q,p)[0]<TAG.r)S.in=1;const n=Math.floor(S.len/HV.long*5);if(n>S.mkn){S.mkn=n;snd.play('mark',n*2);buzz(8)}if(S.in&&S.len>=HV.long)hvOne(A.atk,S.p0,p);return}if(b.dead)return
 if(near(b.x,b.y,q,p)[0]>=TAG.r){S.run=TAG.step*.6;return}S.run+=L;if(S.run<TAG.step||T-S.last<TAG.gap||S.hits>=TAG.max)return
 const a=Math.atan2(p.y-q.y,p.x-q.x);S.run=0;S.last=T;S.hits++;S.kx+=Math.cos(a)*9;S.ky+=Math.sin(a)*9;F.sw=.36;S.mk.push({a,o:rnd(-46,46)});if(S.mk.length>12)S.mk.shift()
 b.hit=.06;b.sq=.7;harm(b,TAG.dmg,'scythe');snd.play('slash',S.hits);shake=Math.max(shake,.28);freeze=.014;buzz(8);const X=clamp(p.x,b.x-60,b.x+60),Y=clamp(p.y,b.y-60,b.y+60);fx.push({k:'x',x:X,y:Y,t:0,d:.2,a});burst(X,Y,9,['#ffd24a','#fff','#fff3b8'],330,5)
}
function tagStep(K,g){
 const S=K.tag,b=K.f;S.t+=g;K.t-=g;K.bx+=RUN*.35*g;A.safe=Math.max(A.safe,.6);A.mode='air';A.vx=A.vy=0;A.x+=cam.d;A.y=0
 for(const q of S.tr){q.t+=g;q.x+=cam.d}S.tr=S.tr.filter(q=>q.t<(S.one?1.4:.3));if(b.dead){A.atk=null;A.mode='ground';A.vx=RUN;b.hold=0;zoomTo=1;return}
 if(!S.fall){S.kx*=1-Math.min(1,g*9);S.ky*=1-Math.min(1,g*9);const k=Math.min(1,g*14);b.x+=cam.d+(K.bx+118+S.kx-b.x)*k;b.y+=(-CT.h-62+Math.sin(S.t*3)*8+S.ky-b.y)*k}
 if(S.one){return}
 if(!S.fin){if(S.t>=TAG.d){S.fin=S.t;S.on=false;snd.play('cutin');zoomTo=1.1}return}
 const q=S.t-S.fin
 if(!S.cut&&q>=TAG.pre){S.cut=1;zoomTo=1;zoom=1.24;shake=1.2;freeze=.15;J.cool=0;jImpact(b.x,b.y,.35,'#8a4a1c');snd.play('slam');buzz([30,20,80]);F.sw=.36;fx.push({k:'ring',x:b.x,y:b.y,t:0,d:.45,r:330,col:'#ffd24a'},{k:'ring',x:b.x,y:b.y,t:0,d:.32,r:200,col:'#fff'});burst(b.x,b.y,30,['#ffd24a','#fff','#ffc53a'],460,6);harm(b,TAG.end[0]+S.hits*TAG.end[1],'scythe');S.fall=1;S.vy=0;return}
 if(S.fall&&q>=TAG.pre+.12){S.vy=Math.min(2000,S.vy+5200*g);b.x+=cam.d;b.y+=S.vy*g;if(b.y>=-78){b.y=-78;b.hold=0;b.mode='down';b.mt=0;A.atk=null;A.mode='ground';A.vx=RUN;A.auto=.25;zoomTo=1;shake=1;snd.play('boss',4);buzz(50);fx.push({k:'wave',x:b.x,y:0,t:0,d:.45},{k:'dust',x:b.x,y:0,t:0,d:.6});burst(b.x,-10,20,['#fff','#ffd769'],360,5)}}
}
// 金色の太刀筋、残り時間の輪、締めの一閃
function tagArt(){
 const K=A.atk,S=K&&K.tag;if(!S)return;const b=K.f,Q=S.tr,Z=S.one?1.4:.3
 for(const [w,col] of [[15,'#dfab36'],[10,'#ffd24a'],[4.5,'#fff']]){c.fillStyle=col;for(let i=1;i<Q.length;i++){const p=Q[i-1],q=Q[i];if(q.go)continue;const a=Math.atan2(q.y-p.y,q.x-p.x)+Math.PI/2,u=w*(1-p.t/Z)*.5,v=w*(1-q.t/Z)*.5,X=Math.cos(a),Y=Math.sin(a);c.beginPath();c.moveTo(p.x+X*u,p.y+Y*u);c.lineTo(q.x+X*v,q.y+Y*v);c.lineTo(q.x-X*v,q.y-Y*v);c.lineTo(p.x-X*u,p.y-Y*u);c.fill();c.beginPath();c.arc(q.x,q.y,v,0,TAU);c.fill()}}
 if(!S.fin){if(S.one&&S.t<=HV.say)return;const v=S.one?S.t-HV.say:S.t;if(!S.one){const u=1-S.t/TAG.d;c.beginPath();c.arc(b.x,b.y,112,-Math.PI/2,-Math.PI/2+TAU*u);strokes([[INKC,9],[u<.25?'#ff4246':'#ffd24a',4.5]])}
  const z=Math.min(1,v/.1),e=v<.22?1+Math.sin(z*Math.PI*.5)*.35*(1-v/.22):1+Math.sin(v*11)*.05;txt('なぞれ！',b.x+10,S.one?b.y+140:-94,40*z*e,Math.sin(S.t*11)>0?'#fff':'#ffd24a')}
 else{const q=S.t-S.fin,k=S.cut?clamp(1-(q-TAG.pre)/.22,0,1):clamp(q/TAG.pre,0,1)*.45;if(k>0&&!b.dead)for(const m of [...S.mk,{a:-.16,o:0,big:1}]){if(m.big&&!S.cut)continue;const L=m.big?620:210,w=(m.big?44:11)*k;c.save();c.translate(b.x,b.y);c.rotate(m.a);for(const [e,col] of [[1,'#dfab36'],[.62,'#ffd24a'],[.3,'#fff']]){c.fillStyle=col;c.beginPath();c.moveTo(-L,m.o);c.quadraticCurveTo(0,m.o-w*e,L,m.o);c.quadraticCurveTo(0,m.o+w*e,-L,m.o);c.fill()}c.restore()}}
}
function heelStep(K,g){
 const H=K.heel,b=K.f,P=K.sky,hit=(d,last)=>P?packHit(b,d,last):harm(b,d,'scythe');H.t+=g;if(P)packStep(b,H,g);K.t-=g;K.bx+=RUN*.35*g;A.safe=Math.max(A.safe,.6);A.mode='air';A.vx=A.vy=0;A.x+=cam.d;const bx=K.bx+125,by=-CT.h-70
 if(b.dead){A.atk=null;A.vx=RUN;b.hold=0;zoomTo=1;return}
 if(H.n<4){b.x=bx+Math.sin(H.t*70)*(H.t-(H.last||0)<.1?7:0);b.y+=(by-b.y)*Math.min(1,g*22)}
 if(H.n<3&&H.t>=HEEL.cut[H.n]){const i=H.n++,p=[[-92,50],[-48,-62],[-98,24]][i];H.last=H.t;warp(bx+p[0],by+p[1]);b.hit=.1;hit(HEEL.dmg[i]);freeze=.06;shake=.5;snd.play('scythe',i&1);snd.play('cut',6+i*2);fx.push({k:'x',x:b.x,y:b.y,t:0,d:.26,a:[.8,-.8,0][i]},{k:'ring',x:b.x,y:b.y,t:0,d:.25,r:130,col:'#fff'});burst(b.x,b.y,16,['#ff6a57','#fff','#ffd24a'],340,5);return}
 if(H.n===3&&!H.up&&H.t>=HEEL.wind){H.up=1;warp(bx-34,by-62);zoomTo=1.12;snd.play('aim')}
 if(H.n===3&&H.up===1&&H.t>=HEEL.wind+HEEL.up){H.up=2;H.w=H.t;shake=Math.max(shake,.4);snd.play('aim')} // 振り上げきった瞬間、顔が影に沈んで目が赤く光る
 if(H.n===3&&H.t>=HEEL.hit){H.n=4;H.vy=700;freeze=.15;zoom=1.2;shake=1;hit(HEEL.kick);snd.play('heel');buzz([20,20,60]);fx.push({k:'ring',x:b.x,y:b.y-70,t:0,d:.35,r:190,col:'#ffd24a'},{k:'x',x:b.x,y:b.y-60,t:0,d:.28,a:1.57});burst(b.x,b.y-60,24,['#ffd24a','#fff','#ff6a57'],420,6);return}
 if(H.n===4){H.vy=Math.min(2100,H.vy+7000*g);b.y+=H.vy*g;b.x+=70*g;A.y+=Math.min(420,H.vy*.3)*g;for(let i=0;i<2;i++)parts.push({x:b.x+rnd(-50,50),y:b.y-40,vx:0,vy:-120,r:6,col:i?'#ff6a57':'#fff3b8',t:0,life:.35})
  if(b.y>=-78){b.y=-78;b.mode='down';H.n=5;H.g=H.t;zoomTo=1.05;shake=1;snd.play('boss',4);buzz(40);fx.push({k:'wave',x:b.x,y:0,t:0,d:.45},{k:'dust',x:b.x,y:0,t:0,d:.6});burst(b.x,-10,20,['#fff','#ffd769'],360,5);hit(HEEL.ground);freeze=.08}return}
 // 間を置いてから、画面を赤く染めて斬り落とす
 if(H.n===5){const q=H.t-H.g;b.x+=cam.d;b.hit=0;if(q>=HEEL.rest){H.n=6;H.s=H.t;warp(b.x-46,-330);zoomTo=1.14;snd.play('cutin');if(!calm)J.lines=.5}return}
 if(H.n===6){const q=H.t-H.s;b.x+=cam.d;J.ix=b.x;J.iy=-60;J.ic='#a3161f';if(!calm)J.imp=.09;if(q<.2)return;if(!H.go){H.go=1;H.y0=A.y;snd.play('scythe',0);snd.play('sweep')}A.y+=2300*g
  if(A.y>=0){A.y=0;A.mode='ground';b.hold=0;b.mt=0;A.atk={k:'dive',t:.5,land:.5,d:1,x:A.x,x0:A.x,y0:0,hit:new Set(),sp:P};A.vx=RUN;A.auto=.5;zoomTo=1;zoom=1.26;shake=1.4;snd.play('slam');buzz([60,30,90]);fx.push({k:'wave',x:A.x+30,y:0,t:0,d:.5},{k:'dust',x:A.x+30,y:0,t:0,d:.6},{k:'ring',x:A.x+30,y:-10,t:0,d:.5,r:400,col:'#ff2a3a'},{k:'x',x:b.x,y:b.y,t:0,d:.35,a:1.35});plumes(A.x+20,-20,34);if(!calm)J.imp=.2;J.cool=1.6;J.slow=.4;hit(HEEL.slash,true);b.hit=.12;freeze=.15}}
}
function chaseEnd(K,ok){const C=K.ch;K.ch=null;if(ok&&K.B&&!K.f.dead){K.pop={t:0,n:0,vy:0,st:9,l:[]};warp(K.bx-6,0);fx.push({k:'dust',x:K.bx,y:0,t:0,d:.4});snd.play('boss',1);zoomTo=1.02;return}if(!ok&&K.f.hv&&C.n)hvGraze(K.f);K.fin=ok;K.t=.75;warp(K.bx,-CT.h);A.vx=RUN;if(!ok){snd.play('ping');shake=Math.max(shake,.25)}}
function warp(x,y){const x0=A.x,y0=A.y;for(let i=0;i<4;i++)ghost(mix(x0,x,i/4),mix(y0,y,i/4),i&1?'#ff2a3a':'#ff6e55');burst(x0,y0-50,8,['#ff2a3a','#fff'],200);snd.play('warp');A.x=x;A.y=y}
function chaseStep(K,g){
 const C=K.ch;A.safe=Math.max(A.safe,.45);A.mode='air';A.vx=A.vy=0;K.t-=g;K.bx+=RUN*.35*g;A.x+=cam.d;C.st+=g;C.q=C.q.filter(e=>!e.dead);const f=K.f;if(!f.dead){f.x=K.bx+(K.B?105:36);f.y=-CT.h-(K.B?70:44)+(f.k==='knight'?50:0);if(!K.B)f.rt+=g*3}
 if(!C.q.length){if(C.st>.16)chaseEnd(K,true);return}if(C.st<.09)return;C.t+=g;if(C.t>C.dur+NOTE.win)chaseEnd(K,false)
}
// 画面をたたいた瞬間の判定
function tapNote(){
 if(A.atk&&A.atk.can)return true
 {const K=A.atk,S=K&&K.gun;if(S){if(cut)return false;if(S.ph===0&&S.i<S.n&&S.st>=.09){const d=S.t-S.dur;if(d>=-.3)gunShot(K,Math.abs(d)<=NOTE.win)}return true}}
 const K=A.atk;if(K&&K.oi){oiTap(K);return true}if(K&&K.rend){rendTap(K);return true}const C=K&&K.k==='counter'&&K.ch;if(!C||cut)return false;const e=C.q[0],d=C.t-C.dur;if(!e||C.st<.09||d<-.3)return true
 if(Math.abs(d)>NOTE.win){fx.push({k:'x',x:e.x,y:mid(e),t:0,d:.2,a:.7});chaseEnd(K,false);return true}
 const B=e.k==='boss';warp(e.x-(B?95:46),mid(e)+48);C.q.shift();C.n++;C.t=0;C.st=0;C.dur=Math.max(NOTE.min,NOTE.next-C.n*.03);e.sq=1;fx.push({k:'x',x:e.x,y:mid(e),t:0,d:.26,a:C.n&1?.8:-.8},{k:'ring',x:e.x,y:mid(e),t:0,d:.28,r:130,col:'#fff'});burst(e.x,mid(e),16,['#ff6a57','#fff','#ffd24a'],340,5)
 shake=Math.max(shake,.45);snd.play('scythe',C.n&1);snd.play('mark',C.n+2);buzz(20);const h=e.hp;harm(e,B?NOTE.bdmg:NOTE.dmg,'scythe');freeze=.055;if(!B&&!e.dead&&h>0)C.q.unshift(e);return true
}
// 追撃できる間、13の頭上に水色の矢印を流す
function skyArt(){
 if(A.mode==='line'||A.leap||A.atk&&A.atk.k!=='slash'||!foes.some(f=>f.lift&&!f.jl&&f.hang>0||f.ko&&f.ko.on))return
 for(let i=0;i<3;i++){const p=(T*1.3+i/3)%1,y=A.y-125-p*90;c.save();c.globalAlpha=Math.sin(p*Math.PI);c.beginPath();c.moveTo(A.x-18,y+12);c.lineTo(A.x+4,y-8);c.lineTo(A.x+26,y+12);strokes([[INKC,12],['#8fe6ff',6]]);c.restore()}
}
function noteArt(){
 const K=A.atk,C=K&&(K.k==='counter'&&K.ch||K.gun&&K.gun.ph===0&&K.gun);if(!C)return;const s=new Set();for(const e of C.q){if(s.has(e))continue;s.add(e);const y=mid(e),r=e.k==='boss'?70:e.big?58:38,on=e===C.q[0];c.save();c.translate(e.x,y);if(!on){c.rotate(T*1.5);for(let i=0;i<4;i++){c.rotate(TAU/4);c.beginPath();c.moveTo(r-9,-9);c.lineTo(r,0);c.lineTo(r-9,9);strokes([[INKC,7],['#ff2a3a',3.5]])}}
  else if(C.st>=.09){const d=C.dur-C.t,ok=Math.abs(d)<=NOTE.win;c.beginPath();c.arc(0,0,r,0,TAU);strokes([[INKC,11],[ok?'#fff':'#ffd24a',6]]);c.beginPath();c.arc(0,0,Math.max(4,r+d*190),0,TAU);strokes([[INKC,ok?13:9],[ok?'#ffd24a':'#ff2a3a',ok?9:5]])}c.restore()}
}
function counterStep(K,g){
 if(K.oi){oiStep(K,g);return}if(K.rend){rendStep(K,g);return}
 if(K.pop){popStep(K,g);return}if(K.tag){tagStep(K,g);return}if(K.heel){heelStep(K,g);return}if(K.ch){chaseStep(K,g);return}
 if(K.n===2&&!K.asked&&K.t>=.8&&chaseOn(K))return
 if(K.fl)return;const f=K.f,t=K.t;A.safe=Math.max(A.safe,.45);A.vx=RUN;const u=ease(clamp(t/.16,0,1)),v=ease(clamp((t-CT.b)/.32,0,1)),w=K.B?105:58,y0=K.B?-105:-52
 if(t>CT.up&&!K.free&&!K.fl){A.mode='air';A.y=-CT.h*ease(clamp((t-CT.up)/.28,0,1))}
 if(!f.dead&&K.n<3){f.x=A.x+mix(mix(K.sx,w,u),K.B?w:36,v);f.y=mix(mix(K.sy,y0,u),-CT.h-(K.B?70:44),v)+(f.k==='knight'?50:0);if(!K.B)f.rt=v*TAU*1.2}
 const cut=(i,big)=>{K.n=i+1;f.sq=1;f.hit=.1;if(!f.dead){if(K.B)harm(f,CT.boss[i],'scythe');else if(i<2)f.hp=Math.max(1,f.hp-4)}freeze=big?.13:.07;shake=Math.max(shake,big?.9:.45);snd.play(big?'boss':'cut',big?4:4+i*3);snd.play('scythe',i&1);fx.push({k:'x',x:f.x,y:mid(f),t:0,d:.24,a:[1.2,-.9,1.4][i]});burst(f.x,mid(f),big?26:14,['#ff6a57','#fff','#ffd769'],big?400:280,5)}
 if(K.n===0&&t>=CT.a)cut(0);if(K.n===1&&t>=CT.b){cut(1);fx.push({k:'dust',x:A.x+30,y:0,t:0,d:.4});if(!K.B&&!boss){floatUp(K);return}}
 if(K.n===2&&t>=CT.hit){const fin=K.fin??true;cut(2,true);K.free=1;A.vy=-60;zoomTo=1;zoom=1.18;buzz(60);if(K.B){if(boss){boss.hold=0;boss.mode='stun';boss.mt=0}}else fling(f,CT.dmg);if(fin){A.atk={k:'dive',t:.17,d:2,x:A.x,x0:A.x,y0:A.y,hit:new Set(),sm:1,fin:1};A.vy=0;snd.play('scythe',0)}else{J.cool=0;jImpact(A.x+36,A.y-40,.32)}}
}
function launch(f,k){const s=f.x<A.x-20?-1:1;f.down=null;f.doom=.34;f.sq=1;f.kb=s*DIVE.kb*k*rnd(.85,1.1);f.vy=-rnd(230,380);f.rt??=0}
// 叩き落とされて落ちる敵、とどめを受けて飛ぶ敵
function tumble(f,g){
 if(f.hit>0)f.hit-=g;f.t+=g
 if(f.down){const K=f.down;f.rt+=g*20;f.x+=(K.x+f.dx-f.x)*Math.min(1,g*9);const y=(ytop(f.x)??ytop(K.x)??0)-24;f.fy=Math.min(1700,f.fy+4200*g);if(f.y<y){f.y=Math.min(y,f.y+f.fy*g);if(Math.random()<g*50)parts.push({x:f.x+rnd(-14,14),y:f.y-20,vx:0,vy:rnd(-160,-40),r:4,col:'#ff6a57',t:0,life:.3});if(f.y>=y){f.sq=1;shake=Math.max(shake,.3);snd.play('cut',1);fx.push({k:'dust',x:f.x,y:y+24,t:0,d:.35})}}else f.rt=0;if(A.atk!==K)launch(f,.5);return}
 f.doom-=g;f.rt+=g*(f.kb>0?16:-16);f.x+=f.kb*g;f.y+=f.vy*g;f.vy+=1300*g;const y=ytop(f.x);if(y!=null&&f.y>y&&f.vy>0){f.y=y;f.vy*=-.4}if(f.doom<=0){f.doom=0;harm(f,99,'doom')}
}
function blow(f,d,k){if(f.k!=='boss'&&f.hp<=d){launch(f,k);return}f.sq=1;const s=f.x<A.x-20?-1:1;f.kb=s*DIVE.kb*k;f.hop=.45;harm(f,d,'scythe')}
function land1(K){ // 着地の一撃
 const KD=koLive()
 clearBalls(230);K.land=K.t;K.d=K.t+.36;zoomTo=1;zoom=1.14;freeze=.1;shake=.9;A.safe=Math.max(A.safe,.45);A.auto=.3;snd.play('boss',3);buzz([20,20,70]);fx.push({k:'wave',x:A.x+22,y:A.y,t:0,d:.42},{k:'dust',x:A.x+22,y:A.y,t:0,d:.5});burst(A.x+22,A.y-8,20,['#ff6a57','#fff','#ffd769'],360,5)
 let n=0;for(const f of foes)if(f.down===K){f.down=null;f.rt=0;blow(f,K.hit.has(f)?0:dv(K,0),1);K.hit.add(f);n++}
 for(const f of targets()){const d=hyp(f.x-A.x-22,(mid(f)-A.y+45)*.8)-(f.k==='boss'?50:0);if(d<DIVE.wave*(K.fin?1.6:1))n++;if(d<DIVE.hit&&!K.hit.has(f))blow(f,dv(K,f.k==='boss'?2:0),1);else if(d<DIVE.wave*(K.fin?1.6:1))blow(f,K.hit.has(f)?0:dv(K,1),K.hit.has(f)?1:.75)}
 if(K.fin){J.cool=0;zoom=1.24;shake=1.2;freeze=.14;fx.push({k:'ring',x:A.x+22,y:A.y,t:0,d:.5,r:420,col:'#ffd24a'},{k:'ring',x:A.x+22,y:A.y,t:0,d:.4,r:260,col:'#fff'});snd.play('boss',6)}if(n||K.fin)jImpact(A.x+22,A.y-30,n>1||K.fin?.4:.2)
 if(KD)koFloat()
}

// ---- 進行
// 必殺技で倒した敵からは、必殺ゲージはたまらない（必殺が必殺を呼び続けないように）
const bySp=(f,by)=>{const K=A.atk;return f.sp||by==='holy'||A.dark>0||!!K&&(K.k==='spin'||K.k==='rain'||K.k==='dark'||K.sky||K.sp)}
function harm(f,d,by){
 if(f.dead)return;if(f.k==='knight'&&by==='gun'){snd.play('ping');burst(f.x-34,f.y-54,5,['#ffe39a','#fff'],150,3);return}
 if(bySp(f,by)&&spCap(f))d=Math.min(d,Math.max(0,f.hp-spLow(f)))
 // 天の目に通るのは、ノーツ追撃のあとのファーストの斬撃だけ
 if(f.hv&&!(A.atk&&A.atk.tag)){hvBlock(f,by);return}
 // 双子は体力がひとつ。広い技が二人に当たっても、減るのは一度だけ
 if(f.of){f.hit=.09;f=f.of;if(f.dead)return}if(f.k==='boss'&&f.mate&&by!=='gun'&&by!=='back'){if(f.hT===T&&f.hB===by)return;f.hT=T;f.hB=by}
 if(f.k==='boss'&&f.mode==='stun'&&!f.hv)d*=2;f.hp-=d;if(f.hv)f.hp=Math.max(1,f.hp);f.hit=.09;if(f.k==='boss'){snd.play('cut',Math.floor((1-f.hp/f.max)*10));if(f.hp<=0)bossDown();return}
 if(f.hp<=0){f.dead=1;stat.kill++;if(!bySp(f,by)){pow=Math.min(POW,pow+KILL);jKill(f.x,mid(f))}snd.play('cut',J.k=T-(J.kt||0)<1.6?Math.min(14,(J.k||0)+1):0);J.kt=T;buzz(16);shake=Math.max(shake,.18);freeze=Math.max(freeze,by==='gun'?.02:.045);burst(f.x,mid(f),16,f.k==='soul'?['#c8f4ff','#fff','#5fa6dc']:f.k==='eye'?['#d58ae0','#ff7a3c','#fff']:['#cdd6f4','#ffd769','#7b84ac'],260,5);if(by==='scythe'||by==='dark'||by==='doom')fx.push({k:'half',f:{...f},t:0,d:.5,a:rnd(-.7,.5)});fx.push({k:'x',x:f.x,y:mid(f),t:0,d:.2,a:rnd(-.8,.8)})}
}
function bossDown(){jImpact(boss.x,boss.y,1,'#8e1a22');boss.dead=1;boss.t0=0;balls=[];foes.forEach(f=>f.on&&(f.dead=1));stat.kill++;freeze=.18;shake=1;flash=.2;snd.play('boss',6);snd.play('win');snd.music(false);buzz([60,40,120]);A.safe=9;call(BOSS[STAGE].name+'撃破','#ffe39a',STAGE?40:'')}
function hurt(){
 if(A.safe>0||ending||cut)return;if(TUT){A.safe=1;A.ouch=.35;shake=.3;snd.play('hurt');buzz(40);return}A.life--;A.nb=0;stat.hurt++;A.safe=1.5;A.ouch=.35;shake=.5;flash=.05;freeze=.06;snd.play('hurt');buzz([60,40,60]);burst(A.x,A.y-60,14,['#ff5a4a','#ffd0c0','#3b334c'],230)
 if(A.life<=0){ending=2;endT=0;stat.fall++;endTrace(true);trace=null;snd.play('lose');snd.music(false)}
}
function leave(v){const a=A.ang||0;if(A.line)A.line.t=Math.max(A.line.t,LINE_LIFE-.5);A.line=null;A.mode='air';A.vx=clamp(Math.cos(a)*v,RUN*.7,360);A.vy=Math.sin(a)*v*1.05;A.off=.12;A.sv=2.6;A.leap=true;if(A.vy<-90){A.spin=.55;fx.push({k:'ring',x:A.x,y:A.y-20,t:0,d:.3,r:70,col:'#fff3b8'})}}
function ride(l,s){A.leap=false;A.off=0;A.line=l;A.mode='line';A.s=s;A.dir=1;{const q=at(l.pts,s);A.ox=A.x-q.x;A.oy=A.y-q.y}A.vy=0;A.spin=0}
// 線のたわみ
function wobble(l,g){const p=l.pts;g=Math.min(g,.02);for(let i=0;i<p.length;i++){const q=p[i];if(q.o===undefined){q.o=q.u=q.a=q.b=0}const e=p[i-1]||q,f=p[i+1]||q;q.a+=(-q.o*260+((e.o||0)+(f.o||0)-2*q.o)*900-q.a*9)*g;q.b+=(-q.u*260+((e.u||0)+(f.u||0)-2*q.u)*900-q.b*9)*g}for(const q of p){q.o=clamp(q.o+q.a*g,-22,22);q.u=clamp(q.u+q.b*g,-22,22)}}
function kick(l,x,y,vx,vy){for(const q of l.pts){const d=hyp(q.x-x,q.y-y);if(d<60){const k=1-d/60;q.a=(q.a||0)+vx*k;q.b=(q.b||0)+vy*k}}}
// 必殺技の間は必殺ゲージが増えない。波の補充も、使った直後には入れない
const usingSp=()=>A.dark>0||!!cut||!!A.atk&&(A.atk.k==='spin'||A.atk.k==='rain'||A.atk.k==='can'),justUsed=()=>usingSp()||T-(A.spT??-99)<5
const gaugeLock=()=>{if(usingSp()){A.pw=Math.min(A.pw??pow,pow);pow=A.pw}else{A.pw=null;if(A.gift&&!justUsed()){pow=Math.max(pow,A.gift);A.gift=0}}}
let powSeen=0/*減った分をあとから白く減らして見せる*/
function step(dt){
 // 堕天のまま続ける。決着がついたら元の姿に戻る
 if(A.ever){if(ending||boss&&(boss.dead||boss.mode==='end')){A.ever=false;A.dark=0}else A.dark=DARK}
 gaugeLock();stepIn(dt);gaugeLock()
}
function stepIn(dt){
 T+=dt;if(cut){cut.t+=dt;if(cut.t>=cut.d){const k=cut.k;cut=null;unleash(k)}return}
 slowK+=((trace&&trace.move&&!ending?SLOW:1)-slowK)*Math.min(1,dt*14);const g=dt*slowK;if(!ending)time+=dt
 for(const k of ['safe','off','ouch','gunT','dark'])if(A[k]>0)A[k]-=g;A.kick*=1-Math.min(1,g*14);A.dy=(A.dy||0)*Math.exp(-g*13);A.sv=((A.sv||0)-(A.sq||0)*420*g)*Math.exp(-g*13);A.sq=clamp((A.sq||0)+A.sv*g,-.26,.22);zoom+=(zoomTo-zoom)*Math.min(1,dt*7)
 if(F.sw>0)F.sw-=dt;for(const f of foes)f.sq=(f.sq||0)*Math.exp(-g*12);if(inkHit>0)inkHit-=dt;if(inkNo>0)inkNo-=dt;if(!(trace&&trace.move)&&!(A.atk&&A.atk.k==='wire')/*ワイヤー中は回復しない*/)ink=Math.min(INK,ink+INK_UP*g*(A.rust>0?RUST.k:1))
 for(const l of lines)l.t+=g;lines=lines.filter(l=>l.hp>0&&l.t<LINE_LIFE||A.line===l)
 // 盾と弾は、画面といっしょに進む
 {const d=cam.d;for(const l of trace?[...lines,trace]:lines)if(!l.ride)for(const q of l.pts)q.x+=d;for(const b of balls)b.x+=d}
 rendWatch();skyChase();dive();{const K=A.atk;if(K&&K.k==='dive'&&!K.land&&A.mode==='air'){const y=ytop(K.x),t=K.t<.17?.3:Math.max(.03,((y??A.y)-A.y)/1150);{const m=K.sm?2600:1500;A.vx=clamp((K.x-A.x)/t,-m,m)}}else if(K&&K.k==='smash')smash(K);else if(K&&K.k==='wire')wireStep(K,g);else if(K&&K.k==='counter')counterStep(K,g)}
 // 13
 const v=(A.dark>0?1.3:1)*(ending?0:1),hold=A.mode==='ground'&&(!A.atk||A.atk.k==='slash')&&koLive()?KO.run:A.atk&&(A.atk.k==='rain'||A.atk.k==='parry'||A.atk.k==='trio'||A.atk.land||A.atk.k==='counter')?.35:A.atk&&A.atk.can?0:1
 if(A.mode==='line'){const p=A.line.pts;let go=RIDE*v*hold*g;while(go>0){const n=A.dir>0?Math.floor(A.s)+1:Math.ceil(A.s)-1;if(n<0||n>p.length-1){leave(RIDE*1.12);break}const a=at(p,A.s),b=p[n],d=hyp(b.x-a.x,b.y-a.y);A.ang=Math.atan2(b.y-a.y,b.x-a.x);if(d<=go){A.s=n;go-=d}else{A.s+=(n-A.s)*go/d;go=0}}
  if(A.mode==='line'){const q=at(p,A.s);{const z=Math.exp(-g*14);A.ox*=z;A.oy*=z}A.x=q.x+A.ox;A.y=q.y+A.oy;kick(A.line,A.x,A.y,0,g*620);if(Math.random()<g*40)parts.push({x:A.x-8,y:A.y,vx:rnd(-160,-40),vy:rnd(-70,10),r:3,col:'#ffe39a',t:0,life:.35});const gy=ytop(A.x);if(gy!=null&&A.y>gy+2&&A.y<gy+60){A.y=gy;A.line=null;A.mode='ground'}}}
 else{
  A.x+=(ending===2?0:(A.mode==='ground'?RUN:A.vx)*v*hold)*g;if(A.mode==='air')A.vx+=(RUN-A.vx)*Math.min(1,g*1.5)
  if(A.mode==='air'){const o=A.y;const DV=A.atk&&A.atk.k==='dive'&&!A.atk.land;A.vy=A.atk&&(A.atk.k==='smash'||A.atk.k==='wire'||A.atk.k==='counter'&&!A.atk.free)||DV&&A.atk.t<.17?0:DV?1150:Math.min(760,A.vy+GRAV*g);A.y+=A.vy*g;const q=ytop(A.x);if(q!=null&&!(A.atk&&(A.atk.pop||A.atk.tag||A.atk.rend||A.atk.k==='wire'))&&A.vy>=0&&o<=q+14&&A.y>=q){A.y=q;A.sv=-clamp(A.vy*.0052,1.2,4);A.mode='ground';A.vy=0;A.spin=0;fx.push({k:'dust',x:A.x,y:A.y,t:0,d:.3});burst(A.x,A.y,5,['#fff3d6','#cdb6d4'],90,3)}}
  if(A.mode==='ground')A.leap=false
 }
 for(const l of lines)wobble(l,g);if(trace)wobble(trace,g)
 A.walk+=g*11.5*v*hold;if(A.spin>0){A.spin-=g;A.rot+=g*TAU/.55}else A.rot+=(0-Math.atan2(Math.sin(A.rot),Math.cos(A.rot)))*Math.min(1,g*16)
 // 駆け上がりと飛び出しの間は無敵
 if(A.mode==='line'||A.leap)A.safe=Math.max(A.safe,.12)
 // 自動攻撃：近くの敵は鎌、遠くの敵は銃
 A.auto=(A.auto||0)-g;if(A.auto<=0&&!A.atk&&!diveTo()&&!saving()&&!(A.ouch>0)&&!ending){let f=null,m=1e9;for(const q of targets()){if(q.x<cam.x+6||q.x>cam.x+VW-6)continue;const d=hyp(q.x-A.x,mid(q)-A.y+58)-(q.k==='boss'?50:0);if(q.k==='knight'&&d>=AUTO.near)continue;if(d<m){m=d;f=q}}if(f){const close=m<AUTO.near-4&&f.x>A.x-90;attack(close?{x:A.x+20,y:A.y-58}:{x:f.x,y:mid(f)});A.auto=(close?AUTO.scythe:AUTO.gun)*(A.dark>0?.6:1)}}
 if(A.n>0&&A.gunT>0&&(A.nt-=g)<=0){A.n--;A.nt=.085;if(A.g&&!A.g.dead)A.to={x:A.g.x,y:mid(A.g)};const a=Math.atan2(A.to.y-A.y+62,A.to.x-A.x);A.aim=a;A.aim2=a;for(const o of A.dark>0?[-.14,0,.14]:[0])fire(a+o,{sc:1,to:o?null:A.g})}
 const K=A.atk;if(K){K.t+=g
  if(K.k==='slash'){const big=K.c==='s3',on=big?.245:K.c==='s1'?.07:.06,R=REACH*(A.dark>0?1.6:1)*(big?1.2:1);if(!K.snd&&K.t>=on){K.snd=1;snd.play('scythe',A.combo&1);if(big){shake=Math.max(shake,.35);fx.push({k:'dust',x:A.x+30,y:A.y,t:0,d:.4});snd.play('boss',1)}}
   if(K.t>=on&&K.t<on+.16)for(const f of targets())if(!K.hit.has(f)&&hyp(f.x-A.x-14,mid(f)-A.y+58)<R+(f.k==='boss'?60:24)){K.hit.add(f);f.sq=1;harm(f,big?6:3,'scythe');shake=Math.max(shake,big?.5:.24);freeze=Math.max(freeze,big?.11:.055);if(big)zoom=Math.max(zoom,1.07);fx.push({k:'x',x:f.x,y:mid(f),t:0,d:.2,a:K.c==='s2'?-.9:.7});burst(f.x,mid(f),big?16:9,['#ff6a57','#fff','#ffd769'],big?340:250)}}
  if(K.k==='dive'){A.safe=Math.max(A.safe,.25);if(!K.land){if(K.t>.17)for(const f of targets())if(!K.hit.has(f)&&f.down!==K&&hyp(f.x-A.x-14,mid(f)-A.y+50)<(f.k==='boss'?95:58)){K.hit.add(f);f.sq=1;harm(f,dv(K,f.k==='boss'?2:0),'scythe');fx.push({k:'x',x:f.x,y:mid(f),t:0,d:.2,a:1.2});if(f.k==='eye'){f.kb=DIVE.kb;f.hop=.45}}if(A.mode!=='air')land1(K);else if(K.t>1)K.d=0}}
  if(K.k==='spin'){A.safe=Math.max(A.safe,.3);vortex(K,g);if(A.mode==='air'&&K.t<1)A.vy=Math.min(A.vy,40);if(K.t<1&&(K.tick-=g)<=0){K.tick=.12;snd.play('scythe',K.t*8&1);for(const f of targets())if(hyp(f.x-A.x,mid(f)-A.y+60)<235){f.sq=1;if(f.vac){f.hp=Math.max(spLow(f),f.hp-VX.tick);f.hit=.07;burst(f.x,mid(f),3,['#ff6a57','#fff'],220,4)}else harm(f,VX.tick,'scythe')}clearBalls(235);shake=Math.max(shake,.2)}
   if(K.t>1.04&&!K.fin){K.fin=1;zoomTo=1;zoom=1.16;freeze=.09;shake=.9;jImpact(A.x+20,A.y-40,.3);snd.play('launch');buzz(60);fx.push({k:'ring',x:A.x+20,y:A.y-20,t:0,d:.45,r:330,col:'#ff4a4a'},{k:'dust',x:A.x+30,y:A.y,t:0,d:.5},{k:'twist',x:A.x+10,y:A.y,t:0,d:.7});let n=0;const up=foes.filter(f=>f.vac===K).sort((a,b)=>a.x-b.x);for(const f of up)lift(f,n++,up.length);if(n&&toldUp++<4)tip('13から上へ線を引いて追撃！',2.6);for(const f of targets())if(hyp(f.x-A.x,mid(f)-A.y+60)<290)harm(f,VX.end,'scythe');if(n)J.slow=Math.max(J.slow,.35)}}
  // 円舞の間に引いた線は、打ち上げた直後に駆け上がる
  if(K.k==='spin'&&K.next&&K.t>1.2){const t=K.next,dx=A.x-t.pts[0].x;K.d=0;A.atk=null;t.ride=true;t.t=0;for(const q of t.pts){q.x+=dx;q.y=Math.min(q.y,-4)}t.hp=99;lines.push(t);ride(t,0);zoomTo=1}
  if(K.gun)gunStep(K,g)
  if(K.can)canStep(K,g)
  if(K.k==='trio')triAtk(K,g)
  if(K.k==='dark'&&K.t>.25&&!K.fin){K.fin=1;zoomTo=1;zoom=1.24;burstDark();if(toldRend++<3)tip('13から上へ線を引いて、空の敵をロックオン',3.5)}
  if(A.atk===K&&K.t>=K.d){A.atk=null;zoomTo=1}}
 if(A.gunT>0)A.gt=(A.gt||0)+g
 for(const s of shots){s.t+=g;if(s.tr){s.tr.push([s.x,s.y]);if(s.tr.length>9)s.tr.shift();for(const q of s.tr)q[0]+=cam.d}if(s.to&&!s.to.dead){const a=Math.atan2(mid(s.to)-s.y,s.to.x-s.x),v=hyp(s.vx,s.vy),k=Math.min(1,g*14);s.vx+=(Math.cos(a)*v-s.vx)*k;s.vy+=(Math.sin(a)*v-s.vy)*k}
  if(s.sc)s.x+=cam.d;const px=s.x,py=s.y;s.x+=s.vx*g;s.y+=s.vy*g;const P={x:px,y:py},Q={x:s.x,y:s.y};for(const f of targets())if(!s.dead&&near(f.x,mid(f),P,Q)[0]<(f.k==='boss'?58:f.k==='knight'?38:f.big?48:28)){s.dead=1;harm(f,s.dmg,s.holy?'holy':s.back?'back':'gun');if(s.back>1){f.sq=1;fx.push({k:'ring',x:f.x,y:mid(f),t:0,d:.22,r:88,col:'#ffc53a'},{k:'x',x:f.x,y:mid(f),t:0,d:.2,a:Math.atan2(s.vy,s.vx)});burst(s.x,s.y,12,['#ffd24a','#fff','#ff9a2e'],330,5)}else burst(s.x,s.y,4,['#ffe39a','#fff'],150,3)}
  if(s.holy)for(const b of balls)if(!s.dead&&!b.dead&&near(b.x,b.y,P,Q)[0]<20){b.dead=s.dead=1;burst(b.x,b.y,8,['#ff8a5a','#fff'],170);pow=Math.min(POW,pow+.05)}}
 shots=shots.filter(s=>!s.dead&&s.t<1.1);for(const f of fx)f.t+=g;fx=fx.filter(f=>f.t<f.d)
 // 線が弾を跳ね返し、魂と騎士を止める
 const W=(trace&&trace.move?[...lines,trace]:lines).filter(l=>l.pts.length>2),on=(x,y,r)=>{for(const l of W){const p=l.pts;for(let i=1;i<p.length;i++)if(Math.abs(p[i].x-x)<r+14&&near(x,y,p[i-1],p[i])[0]<r)return l}return null}
 {const tl=targets();let n=0,hot2=false;for(const l of W)if(l.fl>0)l.fl-=g;for(const b of balls){const L=!b.dead&&(b.grab||on(b.x,b.y,16));if(!L)continue;
  if(b.pr&&!b.grab&&!(isJust(L)||L.len<=JLEN&&L.done&&L.t<PIERCE)){if(b.cut!==L){b.cut=L;if(!L.ride&&L.done)L.hp--;burst(b.x,b.y,7,['#ff2a3a','#fff'],260,4);snd.play('aim')}continue} // 赤い破片は盾を貫く。寸前の短い線だけが撃ち返せる
  if(b.pr&&!b.grab){for(const q of [...balls,...shards])if(q.vol===b.vol)q.grab=L;freeze=Math.max(freeze,.05);shake=Math.max(shake,.4);snd.play('parry')} // 一枚返せば、同じ組の破片も残らず返す
  b.dead=1;n++;const hot=b.pr||L.done&&L.t<FRESH;if(hot)hvGuard(L);kick(L,b.x,b.y,b.vx*2.2,b.vy*2.2);stat.guard++;pow=Math.min(POW,pow+(hot?.05:.01));if(!hot&&n<4){fx.push({k:'ring',x:b.x,y:b.y,t:0,d:.25,r:40,col:'#ffd24a'});burst(b.x,b.y,6,['#ffe39a','#fff',HUE[b.c]],200)}
  if(hot){const near2=tl.filter(f=>!f.dead).sort((p,q)=>hyp(p.x-b.x,mid(p)-b.y)-hyp(q.x-b.x,mid(q)-b.y)),t=near2[stat.guard%Math.min(2,near2.length||1)],a=t?Math.atan2(mid(t)-b.y,t.x-b.x):Math.atan2(-b.vy,-b.vx);shots.push({x:b.x,y:b.y,vx:Math.cos(a)*900,vy:Math.sin(a)*900,t:0,dmg:BACK,back:2,to:t,tr:[]});L.fl=.2;const z=L.fz?.42:.85/*大きな火花は線1本に一度だけ。来る弾を隠さない*/;if(!L.fz){L.fz=1;freeze=Math.max(freeze,.035);shake=Math.max(shake,.3)}if(n<5){fx.push({k:'rebound',x:b.x,y:b.y,t:0,d:.24,a,z});burst(b.x,b.y,z>.5?8:3,['#ffd24a','#fff'],340,z>.5?5:3)}hot2=true}
  if(!L.ride&&L.done&&!b.pr&&--L.hp<=0){for(let i=0;i<L.pts.length;i+=2)burst(L.pts[i].x,L.pts[i].y,1,['#ffc53a','#fff'],190,5);snd.play('parry')}}
  if(n){zoom=Math.max(zoom,1.02+Math.min(4,n)*.008);if(!(T-J.pg<.045)){J.pg=T;snd.play(hot2?'back':'ping');buzz(hot2?16:10)}}}
 if(boss){trgHit(on);bgHit(W)}
 if(boss&&boss.mode==='dash'){const l=on(boss.x-20,boss.y,64);if(l&&!l.ride){const ok=isJust(l);stat.guard++;shatter(l);if(ok&&!(A.atk&&(A.atk.k==='spin'||A.atk.k==='rain'||A.atk.can)))counter(boss);else{boss.mode='move';boss.mt=0;boss.kb=900;freeze=.06}}}
 // 突進と線。引きたてなら反撃、それ以外は割られる
 if(!(A.atk&&(A.atk.k==='counter'||A.atk.k==='spin'||A.atk.k==='rain'||A.atk.can)))for(const f of foes)if(f.rush&&f.rush.st==='fly'&&!busy(f)&&f.x>A.x-20){const L=W.find(l=>!l.ride&&l.hp!==0&&l.pts.some((q,i)=>i&&near(f.x,f.y,l.pts[i-1],q)[0]<(f.big?50:32)));if(!L)continue;const ok=isJust(L);stat.guard++;shatter(L);if(ok){if(f.tri!=null)triHit(f);else counter(f);break}}
 const bx=A.x+4,by=A.y-54;lowWaves(g,W)
 // 敵
 const touch=(f,r)=>{if(hyp(f.x-bx,(mid(f)-by)*.72)<r){if(A.dark>0&&f.k!=='boss')harm(f,9,'dark');else hurt()}}
 for(const f of foes){if(!f.on){if(f.x<cam.x+VW+30)f.on=true;else continue}if(f.fling){flung(f,g);continue}if(f.tfly){triFly(f,g);continue}if(f.vac){sucked(f,g);continue}if(f.ko){koStep(f,g);continue}if(f.lift){lifted(f,g);continue}if(f.grab){if(A.atk!==f.grab)fling(f,CT.dmg);continue}if(f.down||f.doom>0){tumble(f,g);continue}if(f.soft>0)f.soft-=g;if(A.atk&&(A.atk.ch||A.atk.heel||A.atk.pop||A.atk.tag||A.atk.gun||A.atk.can&&!A.atk.can.fin||A.atk.rend)){f.x+=cam.d;f.t+=g;if(f.hit>0)f.hit-=g;continue}f.t+=g;if(f.hit>0)f.hit-=g;f.kb=(f.kb||0)*(1-Math.min(1,g*5));f.x+=f.kb*g;if(f.hop>0)f.hop-=g;if(f.k==='eye')f.x+=cam.d;if(f.k!=='eye'&&f.k!=='saw'&&f.kb<330&&(f.L=on(f.x-14,mid(f),26))){kick(f.L,f.x-14,mid(f),-420,0);f.kb=f.k==='soul'?620:560;snd.play('ping');burst(f.x-20,mid(f),6,['#ffe39a','#fff'],160)}
  if(f.k==='saw')sawStep(f,g,bx,by,W)
  if(f.k==='soul'){f.x+=triHold(f)?cam.d:-62*g;f.y+=((by-f.y)*.35+Math.sin(f.t*3)*46)*g;touch(f,30)}
  if(f.k==='knight'){f.x-=44*g;touch(f,38);if(f.x-A.x>150&&f.x<cam.x+VW-10&&(f.cd=(f.cd??.7)-(triOn()?0:g))<=0){f.cd=2.4;for(const h of [40,84])ball(f.x-36,f.y-h,Math.PI,190,0)}}
  if(f.k==='eye'){if(f.tri!=null&&f.rush)triMove(f,g,bx,by);else if(f.rush)rushStep(f,g,bx,by);else if(f.low)lowStep(f,g);else{const z=1-Math.exp(-g*2.2);f.x+=(cam.x+f.u*VW-f.x)*z;f.y+=(-f.h+Math.sin(f.t*2)*16-f.y)*z;shoot(f,g,bx,by)}if(!(f.soft>0))touch(f,f.big?52:30)}
  if(f.x<cam.x-80)f.dead=1}
 foes=foes.filter(f=>!f.dead)
 for(const b of balls){b.t+=g;b.x+=b.vx*g;b.y+=b.vy*g;if(!b.dead&&hyp(b.x-bx,(b.y-by)*.75)<23){b.dead=1;if(!(A.safe>0)){hurt();clearBalls(120)}}}balls=balls.filter(b=>!b.dead&&b.t<7&&b.x>cam.x-60&&b.x<cam.x+VW+90&&b.y<14&&b.y>cam.y-140)
 if(boss){boss.kb=(boss.kb||0)*(1-Math.min(1,g*5));boss.x+=boss.kb*g*.5;bossStep(g)}
 triStep(g);takeTurn(g);sightStep(g);bellStep(g,W);mirrorStep(g,W);execStep(g,W);hvStep(g)
 // 次の波。全部倒すか、時間が来たら進む
 wt+=g;if(state==='play'&&!TUT&&!boss&&!gate&&!ending&&wt>(wi<0?1.2:1)&&(!foes.length||wt>WAVE_MAX)){wi++;if(wi<WAVES.length)sendWave();else{wi=WAVES.length;bossNew();snd.form(2);snd.play('change');if(!gateTalk())bossCall()}}
 if(foes.length)J.had=1;else if(J.had){J.had=0;wt=Math.min(wt,WAVE_MAX);if(!boss&&!gate&&!ending)wt=.2}
 if(gate&&A.x>gate-10&&!ending){ending=1;endT=0;snd.play('win');flash=.2;call('天界到達','#ffe39a')}
 // ファースト
 {const TG=A.atk&&A.atk.tag,TB=TG&&A.atk.f,e=TG?TG.on&&TG.p?{x:TG.p.x-16,y:TG.p.y+6}:TG.cut?{x:TB.x+120,y:TB.y-10}:{x:TB.x-125,y:TB.y+(TG.fin?-30:20)}:A.atk&&A.atk.oi&&A.atk.oi.ph<3?{x:A.atk.oi.cx,y:-OI.h-165}:trace&&trace.move?trace.pts[trace.pts.length-1]:{x:A.x-18,y:A.y-196+Math.sin(T*2.2)*9},k=1-Math.exp(-dt*(trace&&trace.move||TG&&(TG.on||TG.cut)||A.atk&&A.atk.oi?26:TG?12:6)),o=F.x;F.x+=(e.x-F.x)*k;F.y+=(e.y-F.y)*k;F.vx+=((F.x-o)/Math.max(dt,.001)-F.vx)*.2}
 const cx0=cam.x,CH=A.atk&&(A.atk.ch||A.atk.oi||A.atk.heel||A.atk.pop||A.atk.tag||A.atk.rend)?A.atk:null;const SK=A.atk&&A.atk.sm!=null&&!A.atk.fin&&!A.atk.land?A.atk:null;cam.x+=((CH?CH.bx:SK?SK.cx+=RUN*g*.6:A.x)+(A.vx>0?0:0)-VW*(VW>700?.24:.27)-cam.x)*Math.min(1,g*9);const cy=Math.min(-VH*.68,(CH?(CH.oi?-40:CH.pop||CH.tag?-130:CH.heel&&CH.heel.n>3?-90:-CT.h):A.y)-VH*.52);cam.y+=(cy-cam.y)*Math.min(1,g*4);cam.d=cam.x-cx0
 if(ending){endT+=dt;if(endT>(ending===1?.9:1.5))result(ending===1)}
}
const at=(p,s)=>{const i=Math.min(p.length-2,Math.floor(s)),k=s-i;return{x:p[i].x+(p[i+1].x-p[i].x)*k,y:p[i].y+(p[i+1].y-p[i].y)*k}}
function shatter(L){for(let i=0;i<L.pts.length;i+=2)burst(L.pts[i].x,L.pts[i].y,1,['#ffc53a','#fff'],240,5);L.hp=0;lines=lines.filter(l=>l!==L);if(L===trace){trace=null;snd.slow(false)}snd.play('ping');shake=Math.max(shake,.3)}
function clearBalls(r){for(const b of balls)if(!b.dead&&hyp(b.x-A.x,b.y-A.y+58)<r+14){b.dead=1;burst(b.x,b.y,5,['#ff8a5a','#fff'],170)}}
function bossNew(){boss={k:'boss',x:cam.x+VW+160,y:-230,hp:BOSS[STAGE].hp,max:BOSS[STAGE].hp,t:0,mode:'in',mt:0,n:0};if(STAGE===1)newTwin(boss);if(STAGE===2)boss.bell=1;if(STAGE===3)boss.mir=1;if(STAGE===4)boss.exe=1;if(STAGE===5)boss.hv=1}
const bossCall=()=>{call(BOSS[STAGE].name,'#ff8a7a',STAGE?48:'');tip(A.ever&&STAGE===5?'線で2回弾くとスタンする':BOSS[STAGE].tip,5)}
function bossStep(g){
 const b=boss;b.t+=g;if(b.hit>0)b.hit-=g;const hx=cam.x+VW-(VW>700?200:92),by=A.y-60;if(b.mate){mateStep(b,g);if(b.fly>0)b.fly-=g}
 if(b.dead){b.t0+=g;b.x+=RUN*.8*g;b.y+=60*g;if(Math.random()<g*22)burst(b.x+rnd(-60,60),b.y+rnd(-60,60),12,['#ffe39a','#ff6a57','#fff'],260,6);if(b.t0>1.7){boss=null;const end=()=>{ending=1;endT=0;tip('');endTrace(true);trace=null};const last=f=>{if(STAGE===5)lastTale(()=>{setState('play');f()});else{setState('play');f()}},a='a'+(STAGE+1);if(unseen(a)||AFTER&&LIVE.includes(a))tell([a],()=>last(end));else last(end)}return}
 if(A.atk&&(A.atk.gun||A.atk.can)){b.x+=cam.d+(b.kb||0)*g*.5;return}
 if(b.hold){if(!(A.atk&&(A.atk.k==='counter'||A.atk.k==='wire'))){b.hold=0;b.mode='stun';b.mt=0}return}
 b.mt+=g;const go=(x,y,k=2.4)=>{b.x+=(x-b.x)*Math.min(1,g*k)+RUN*g*(b.mode==='dash'?0:.86);b.y+=(y-b.y)*Math.min(1,g*k)}
 const rage=b.hp<b.max*LEVEL[STAGE].rage,next=()=>{b.mode='move';b.mt=0}
 if(b.mode==='in'){go(hx,-250);if(b.mt>1.4){if(!gateTalk())next();else if(A.mode==='ground'&&!A.atk&&!cut||b.mt>4){next();balls=[];TALE=false;AFTER=true;tell(['b'+(STAGE+1)],()=>{setState('play');bossCall();snd.play('warn');A.safe=Math.max(A.safe,.8)})}}}
 else if(b.mode==='move'){go(hx,-215+Math.sin(b.t*1.3)*60);if(b.mt>LEVEL[STAGE].gap[rage?1:0]){b.mt=0;b.mode=b.hv?HV.order[b.n%9]:gatePick(b);b.n++;b.k2=0;b.w=0;if(b.mate&&b.n%2===0&&b.mode!=='ram'&&b.mode!=='low'&&b.mode!=='big')twinSwap(b);b.a=Math.atan2(by-b.y,A.x-b.x)-1.3;if(b.mode==='ram'||b.mode==='low')snd.play('warn')}}
 else if(!STAGE&&trgStep(b,g,next,by));
 else if(STAGE&&!b.hv&&bgStep(b,g,go,next,hx,by));
 else if(b.mate&&twinStep(b,g,go,next,rage,hx,by));
 else if(b.hv&&hvBoss(b,g,go,next,rage,hx,by));
 else if(b.exe&&execBoss(b,g,go,next,rage,hx,by));
 else if(b.mir&&mirBoss(b,g,go,next,rage,hx,by));
 else if(b.bell&&bellBoss(b,g,go,next,rage,hx,by));
 else if(b.mode==='low'){const n=rage?2:1;go(hx,-96,5);if(b.k2<n&&b.mt>LOW.aim+b.k2*1.15){b.k2++;b.sq=1;lowFire(b)}if(b.mt>LOW.aim+n*1.15-.35)next()}
 else if(b.mode==='fan'){go(hx,-215);const n=rage?4:3;if(b.mt>.35+b.k2*.5&&b.k2<n){b.k2++;const a=Math.atan2(by-b.y,A.x-b.x);fan(b.x-30,b.y+20,a+(b.k2&1?.07:-.07),rage&&STAGE?8:6,1.2,b.k2&1?215:180,b.k2&1)}if(b.mt>.7+n*.5)next()}
 else if(b.mode==='spiral'){go(hx-50,-240,1.6);if(b.mt>.4&&b.mt<2.4&&(b.w-=g)<=0){b.w=.09;b.a+=.17;{const m=rage&&STAGE?3:2;for(let i=0;i<m;i++)ball(b.x-20,b.y,b.a+i*TAU/m,195,i)}}if(b.mt>2.6)next()}
 else if(b.mode==='rain'){go(hx,-270);if(b.mt>.4&&b.mt<2.4&&(b.w-=g)<=0){b.w=rage?.12:.17;ball(cam.x+rnd(0,VW*.62),cam.y-20,Math.PI/2+rnd(-.1,.1),rnd(200,250),2);if(++b.k2%8===0)fan(b.x-30,b.y+20,Math.atan2(by-b.y,A.x-b.x),3,.4,210,0)}if(b.mt>2.8)next()}
 else if(b.mode==='call'){go(hx,-270);if(!b.k2&&b.mt>.4){b.k2=1;for(let i=0;i<(rage?4:3);i++)foes.push({k:'soul',x:cam.x+VW+20+i*50,y:-60-i*60,hp:1,t:i,on:true});if(rage)foes.push({k:'knight',x:cam.x+VW+60,y:0,hp:3,t:0,on:true})}if(b.mt>1.2)next()}
 else if(b.mode==='ram'){go(hx+20,by-10,5);if(b.mt>1){b.mode='dash';b.mt=0;snd.play('sweep')}}
 else if(b.mode==='dash'){b.x+=(RUN-620)*g;b.y+=(by-b.y)*Math.min(1,g*2);if(hyp(b.x-A.x,(b.y-by)*.8)<66)hurt();if(b.x<cam.x-40)next()}
 else if(b.mode==='down'){b.x+=RUN*g+(cam.x+VW*.54-b.x)*Math.min(1,g*3);b.y=-78+Math.sin(Math.min(1,b.mt/.28)*Math.PI)*-26;if(b.mt>HEEL.down)next()}
 else if(b.mode==='stun'){b.x+=RUN*g+(cam.x+VW*.68-b.x)*Math.min(1,g*5);b.y+=(-120-b.y)*Math.min(1,g*4);if(!b.brk&&b.mt>2.2)next()}
 if(!trgOn(b)&&b.mode!=='dash'&&b.mode!=='stun'&&b.mode!=='down'&&!(b.fly>0))b.x=Math.max(b.x,cam.x+VW*.3)
}
function tick(dt){
 jTick(dt);
 if(shake>0)shake-=dt*1.6;if(flash>0)flash-=dt;if(hintT>0&&(hintT-=dt)<=0)$('hint').classList.remove('on')
 for(const p of parts){const d=p.txt==null?dt*airK:dt;p.t+=d;p.x+=p.vx*d;p.y+=p.vy*d;if(p.txt==null){p.vx*=1-d*2.4;p.vy*=1-d*2.4}}parts=parts.filter(p=>p.t<p.life)
}
let OPEN=0;try{OPEN=+localStorage.getItem('dzStage')||0}catch{}
function unlock(n){if(n<=OPEN)return;OPEN=n;try{localStorage.setItem('dzStage',n)}catch{}}
function result(win){
 let rec=false;if(win&&!stat.ever&&(!best||time<best)){rec=!!best;best=time;try{localStorage.setItem(STAGE?'dzBest'+(STAGE+1):'mcBest2',best);}catch{}}
 $('head').textContent=win?BOSS[STAGE].name+'撃破':'13、力尽きる';$('res').innerHTML=win?mmss(time).replace(/(\d+)(\D+)/g,(m,a,b)=>b==='.'?m:a+'<small>'+b+'</small>'):boss?BOSS[STAGE].s:Math.min(99,Math.max(0,Math.round(wi/(WAVES.length+1)*100)))+'<small>%</small>'
 $('rec').textContent=rec?'最速を更新':'';$('stats').innerHTML=[['倒した敵',stat.kill+'体'],['防いだ弾',stat.guard+'回'],['攻撃を受けた',stat.hurt+'回'],['反撃',(stat.just||0)+'回'],['やり直し',(win?stat.fall:stat.fall-1)+'回']].map(([a,b])=>'<div>'+a+'<b class="m">'+b+'</b></div>').join('')
 const nx=win&&STAGE+1<BOSS.length,S0=STAGE;if(nx)unlock(STAGE+1);$('again').textContent=nx?'次のステージへ':win?'もう一度':'ここからもう一度';$('again').onclick=nx?()=>begin({stage:S0+1,tale:1}):win?()=>begin({stage:S0}):retry;{const e=!win&&stat.fall>=FALLS;$('ever').style.display=e?'':'none';$('cont').className=e?'row':'';if(e)$('again').innerHTML='ここから<br>もう一度'}$('ever').onclick=()=>retry(true);$('redo').style.display=nx?'':'none';$('redo').onclick=()=>begin({stage:S0});setState('over');jCount()
}

// ---- 背景。夕闇から夜明けへ
let strips=null
function strip(w,h,f){const e=document.createElement('canvas'),d=1/PX;e.width=w*d;e.height=h*d;const o=c;c=e.getContext('2d');c.scale(d,d);f(w,h);c=o;return{e,w,h}}
function cumulus(x,y,r,a,b,d,seed){let q=seed;const R=()=>(q=q*16807%2147483647)/2147483647,p=new Path2D(),n=9;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,k=r*(.34+.3*(1-u*u)+R()*.1);p.moveTo(x+u*r*1.5+k,y-k*.55);p.arc(x+u*r*1.5,y-k*.55-(1-u*u)*r*.35*R(),k,0,TAU)}p.rect(x-r*1.7,y-r*.18,r*3.4,r*.2);c.fillStyle=b;c.fill(p);c.save();c.clip(p);const m=new Path2D();m.addPath(p,new DOMMatrix([1,0,0,1,r*.05,-r*.2]));c.fillStyle=a;c.fill(m);const l=new Path2D();l.addPath(p,new DOMMatrix([.93,0,0,.8,x*.07+r*.09,y*.2-r*.34]));c.fillStyle=d;c.fill(l);c.restore()}
function make(){strips={
 far:strip(1500,300,(w,h)=>{for(const [x,y,r,s] of [[180,250,90,3],[520,270,130,8],[900,245,80,21],[1230,268,125,34]])cumulus(x,y,r,...LOOK[STAGE].far,s)}),
 ruin:strip(1700,420,(w,h)=>{c.fillStyle=LOOK[STAGE].ruin;for(const [x,k] of [[120,1],[620,1.3],[1080,.85],[1440,1.15]]){c.save();c.translate(x,h);c.scale(k,k);c.beginPath();c.moveTo(-90,0);c.lineTo(-90,-170);c.lineTo(-104,-178);c.lineTo(-80,-250);c.lineTo(-58,-178);c.lineTo(-68,-170);c.lineTo(-68,-120);c.bezierCurveTo(-60,-200,20,-200,28,-120);c.lineTo(28,-196);c.lineTo(16,-204);c.lineTo(44,-310);c.lineTo(74,-204);c.lineTo(62,-196);c.lineTo(62,-90);c.lineTo(110,-120);c.lineTo(110,0);c.lineTo(28,0);c.lineTo(28,-84);c.bezierCurveTo(20,-150,-60,-150,-68,-84);c.lineTo(-68,0);c.fill();c.restore()}}),
 mid:strip(1600,300,(w,h)=>{for(const [x,y,r,s] of [[230,262,120,5],[700,275,150,14],[1240,262,130,27]])cumulus(x,y,r,...LOOK[STAGE].mid,s)})}}
// 太陽の光：網目でまばらに広がる
function sunE(){if(sunE.p===PX)return sunE.cv;const w=Math.round(240/PX),e=document.createElement('canvas');e.width=e.height=w;const x=e.getContext('2d');for(let j=0;j<w;j++)for(let i=0;i<w;i++){const d=hyp(i-w/2,j-w/2)/(w/2);if(d>1)continue;const t=(1-d)**1.3*1.25;if((BAY[(j&3)*4+(i&3)]+.5)/16<t){x.fillStyle=LOOK[STAGE].sun[d<.52?0:1];x.fillRect(i,j,1,1)}}sunE.p=PX;sunE.w=w;return sunE.cv=e}
function back(){
 if(!strips)make();const u=state==='title'?.45:clamp(A.x/(farX||1),0,1),m=(a,b)=>'rgb('+[0,2,4].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u))+')',_=0;sky(u,LOOK[STAGE].sky)
 const hz=-cam.y+20,sx=VW*.72,sy=hz-VH*.4;c.drawImage(sunE(),Math.round((sx-120)/PX)*PX,Math.round((sy-120)/PX)*PX,sunE.w*PX,sunE.w*PX);c.fillStyle=LOOK[STAGE].sun[2];c.beginPath();c.arc(sx,sy,46,0,TAU);c.fill()
 const lay=(s,k,y,a=1)=>{c.globalAlpha=a;let x=-((cam.x*k+T*(k<.2?4:0))%s.w+s.w)%s.w;for(;x<VW;x+=s.w)c.drawImage(s.e,Math.round(x/PX)*PX,Math.round(y/PX)*PX,s.w,s.h);c.globalAlpha=1}
 lay(strips.far,.08,hz-330);lay(strips.ruin,.22,hz-370);lay(strips.mid,.4,hz-190);const f=c.createLinearGradient(0,hz-20,0,VH);f.addColorStop(0,m(...LOOK[STAGE].fog.slice(0,2)));f.addColorStop(1,m(...LOOK[STAGE].fog.slice(2)));c.fillStyle=f;c.fillRect(0,hz+84,VW,VH);
 lay(strips.mid,.62,hz+10)
}
function terrain(){
 for(const l of land){if(l.b<cam.x-40||l.a>cam.x+VW+40)continue;const a=l.a,b=l.b,y=l.y,z=cam.y+VH+20,A0=Math.max(a,cam.x-60),B0=Math.min(b,cam.x+VW+60),L5=LOOK[STAGE].g,g=L5[0]
  c.fillStyle=INKC;c.fillRect(a-3,y-3,b-a+6,z-y);c.fillStyle=g;c.fillRect(a,y,b-a,z-y)
  c.save();c.beginPath();c.rect(a,y,b-a,z-y);c.clip();for(let x=Math.floor(A0/150)*150;x<B0;x+=150){c.fillStyle=L5[1];c.beginPath();c.moveTo(x+28,z);c.lineTo(x+28,y+120);c.bezierCurveTo(x+28,y+46,x+122,y+46,x+122,y+120);c.lineTo(x+122,z);c.fill();c.fillStyle=L5[2];c.fillRect(x+124,y+40,6,z);c.fillStyle=L5[3];c.fillRect(x+14,y+40,14,z);c.strokeStyle=L5[2];c.lineWidth=4;c.beginPath();c.moveTo(x+26,y+120);c.bezierCurveTo(x+26,y+42,x+124,y+42,x+124,y+120);c.stroke();c.fillStyle=L5[3];for(let i=0;i<9;i++){const u=x+(i*37+11)%150,v=y+58+i*41+(i*23%17);if(u<x+8||u>x+130)c.fillRect(u,v,12,4)}}c.fillStyle=L5[4];c.fillRect(a,y+20,b-a,8);c.fillStyle=L5[2];c.fillRect(a,y+28,b-a,6);c.fillStyle=L5[1];c.fillRect(a,y+38,b-a,3);c.restore()
  // 床の石と金の縁
  c.fillStyle='#fff3e2';c.fillRect(a-7,y-3,b-a+14,17);c.fillStyle='#d9b9cf';c.fillRect(a-7,y+7,b-a+14,7);c.fillStyle='#f0b93a';c.fillRect(a-5,y+14,b-a+10,6);c.fillStyle='#a8681c';c.fillRect(a-5,y+18,b-a+10,3);c.strokeStyle=INKC;c.lineWidth=2.4;c.strokeRect(a-7,y-3,b-a+14,17);c.strokeRect(a-5,y+14,b-a+10,7);c.lineWidth=1.3;c.beginPath();for(let x=Math.ceil(A0/50)*50;x<B0;x+=50){c.moveTo(x,y-2);c.lineTo(x-6,y+13)}c.stroke()
  c.fillStyle='#fff';c.fillRect(a-5,y-1.6,b-a+10,2.6)}
}
const INKC='#170b1c'
function strokes(list){c.lineCap=c.lineJoin='round';for(const [col,w] of list){c.strokeStyle=col;c.lineWidth=w;c.stroke()}}
function txt(t,x,y,px,col,al='center'){const M=c.getTransform();labelsQ.push([t,(M.a*x+M.e)*DOTK,(M.d*y+M.f)*DOTK,Math.max(8,px*M.a*DOTK),col,al,c.globalAlpha])}
// 線で返した弾：金色の大きな彗星。敵の弾や13の銃弾と、色も大きさも違えて見分けられるように
function backArt(s){
 const p=[...s.tr,[s.x,s.y]],n=p.length,a=Math.atan2(s.vy,s.vx);
 if(n>1)for(const [w,col] of [[27,INKC],[20,'#ff8a1e'],[13,'#ffd24a'],[6,'#fff']]){c.fillStyle=col;c.beginPath();const E=p.map((q,i)=>{const o=p[Math.max(0,i-1)],m=p[Math.min(n-1,i+1)],d=hyp(m[0]-o[0],m[1]-o[1])||1,k=w*.5*i/(n-1);return [q[0],q[1],-(m[1]-o[1])/d*k,(m[0]-o[0])/d*k]});E.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0]+q[2],q[1]+q[3]));for(let i=n;i--;)c.lineTo(E[i][0]-E[i][2],E[i][1]-E[i][3]);c.fill()}
 c.save();c.translate(s.x,s.y);c.rotate(a);for(const [r,col] of [[18,INKC],[14.5,'#ffc53a'],[9,'#fff']]){c.fillStyle=col;c.beginPath();c.moveTo(-r*.7,-r);c.quadraticCurveTo(r*1.5,-r*.7,r*1.7,0);c.quadraticCurveTo(r*1.5,r*.7,-r*.7,r);c.fill()}c.restore()
}
function drawLine(l,live){
 const p=l.pts;if(p.length<2)return;const k=live?1:clamp((LINE_LIFE-l.t)/.7,.15,1),road=l.ride||live&&climbs(l)&&canClimb(),sharp=live&&!l.from&&l.len<=JLEN||l.done&&l.just&&l.t<JUST,hot=l.done&&l.t<FRESH,z=(l.ride||live?1:.45+.55*l.hp/l.max)*(1+Math.max(0,l.fl||0)*1.4);c.save();c.globalAlpha=k;c.beginPath();c.moveTo(p[0].x+(p[0].o||0),p[0].y+(p[0].u||0));for(let i=1;i<p.length;i++)c.lineTo(p[i].x+(p[i].o||0),p[i].y+(p[i].u||0));strokes((l.fl>.08?[['#ffd35ab0',44],[INKC,22],['#ffd24a',18],['#ffffff',14]]:sharp?[['#ff4a4a90',34],[INKC,19],['#d3283c',15],['#ff8a6a',10],['#ffffff',6]]:road?[['#7fe3ff50',28],[INKC,17.5],['#1d5f70',14],['#7fe3ff',10.5],['#c8f4ff',6],['#ffffff',2.4]]:hot?[['#ffd35a90',38],[INKC,20],['#ffc53a',16],['#fff3b8',12],['#ffffff',8]]:[['#ffd35a50',28],[INKC,17.5],['#8a4a1c',14],['#ffc53a',10.5],['#fff3b8',6],['#ffffff',2.4]]).map(([c,w])=>[c,w*z]));for(let i=(T*30|0)%8;i<p.length;i+=8){c.fillStyle='#fff';c.beginPath();c.arc(p[i].x,p[i].y-7-(i*7%5),2,0,TAU);c.fill()}c.restore()
}
// 鎌の残像：太さの変わる三日月
function crescent(x,y,r,a0,a1,al,cols=[['#ff2a3a','#ffb09a','#fff'],['#ff9a2e','#ffe672','#fff'],['#ff2a3a','#ffd24a','#fff'],['#1a0a1c','#ff2a3a','#fff']][J.heat]){
 if(Math.abs(a1-a0)<.1||al<.06)return;c.save();c.translate(x,y);[[1,.5],[.985,.68],[.97,.84]].forEach(([o,i],n)=>{c.beginPath();const N=16;for(let j=0;j<=N;j++){const a=mix(a0,a1,j/N)-Math.PI/2;c[j?'lineTo':'moveTo'](Math.cos(a)*r*o,Math.sin(a)*r*o)}for(let j=N;j>=0;j--){const u=j/N,a=mix(a0,a1,u)-Math.PI/2,q=r*o*(1-(1-i)*u*al);c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.fillStyle=cols[n];c.fill()});c.restore()
}
const ease=k=>1-(1-k)**3
// 残像：動きの激しい時だけ、少し前の姿を色の影で残す
const heroE={},firstE={},bossE={},gateE={}
function ghost(x,y,col){
 let e=ghosts.length<4?null:ghosts.reduce((a,b)=>a.t>b.t?a:b);if(!e){e={cv:document.createElement('canvas')};ghosts.push(e)}const h=heroE.cv;e.cv.width=h.width;e.cv.height=h.height;const g=e.cv.getContext('2d');g.drawImage(h,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,h.width,h.height);e.x=x-heroE.ax*PX;e.y=y-heroE.ay*PX;e.t=0
}
// 横に寝かせた輪の斬撃。体のまわりを回って見える
function hoop(x,y,r,a,len,al,tilt){for(const [o,w,col] of [[1,26,'#ff2a3a'],[.985,15,'#ffb09a'],[.97,6,'#fff']]){c.save();c.translate(x,y);c.rotate(tilt);c.scale(1,.34);c.globalAlpha=al;const N=20;c.beginPath();for(let i=0;i<=N;i++){const q=a-len*i/N;c[i?'lineTo':'moveTo'](Math.cos(q)*r*o,Math.sin(q)*r*o)}for(let i=N;i>=0;i--){const q=a-len*i/N,k=r*o-w*2.2*(1-i/N);c.lineTo(Math.cos(q)*k,Math.sin(q)*k)}c.fillStyle=col;c.fill();c.restore()}}
function drawHero(g){
 const K=A.atk,air=A.mode==='air',wind=[-(A.mode==='line'?2600:air?2200:2500)*(ending===2?.1:1),air?900-A.vy*3.2:1000];let P;const o={coat:A.coat,wind,dt:g,rot:A.rot,dark:A.dark>0,glow:!!K,sq:A.sq||0}
 if(A.mode==='ground')P=A.blk>.05||ending?POSE.stand:runPose(A.walk);else if(A.mode==='line'){const s=clamp(Math.sin(A.ang||0)*1.7,-1,1);P=lerpPose(POSE.ride,s<0?POSE.rideUp:POSE.rideDown,Math.abs(s))}else P=A.vy<0?POSE.jump:POSE.fall
 if(A.ouch>0||ending===2)P=POSE.hurt
 A.pose=lerpPose(A.pose,P,Math.min(1,g*(A.mode==='ground'&&A.blk<.05?26:14)));P=A.pose
 if(ending===2)o.rot=-Math.min(1.4,endT*4)
 const base=A.mode==='line'?clamp(A.ang>1.6||A.ang<-1.6?A.ang:A.ang*.6,-3.2,3.2):0;o.rot+=base
 let x=A.x,y=A.y+(A.dy||0),fast=false;const cx=A.x+8,cy=A.y-60
 const use=(C,w=1)=>{P=lerpPose(P,{...P,...C},w);x+=(C.dx||0)*w;y+=(C.dy||0)*w;o.rot+=(C.rot||0)}
 if(K&&K.k==='slash'){const C=clip(K.c,K.t),B=clip(K.c,Math.max(0,K.t-.028)),v=C.r-B.r,q=clamp(1-(K.t-K.d+.22)/.16,0,1);use(C,.94);o.swing=C.r;fast=true;K.v=v;if(Math.abs(v)>.5)o.smear=clamp(v,-1.9,1.9)*.75
  o.wind=[wind[0]-v*2600,wind[1]-Math.abs(v)*900];const big=K.c==='s3',a1=C.r+C.rot,a0=big?(K.t>.1?Math.max(-2.9,a1-4.2):a1):KEYS[K.c][1].r,R=REACH*(A.dark>0?1.5:1)*(big?1.16:.96);if(K.t>.07)crescent(cx+(C.dx||0)*.6,cy+(C.dy||0)*.5,R,mix(a0,a1,.08),a1,q)}
 else if(K&&K.k==='parry'){fast=true;const C=clip('parry',K.t),q=K.t-PARRY.kick;use(C);o.swing=C.r;o.heel=q>-.035&&q<.28;o.wind=q<0?[-3600,-300]:[2600,-900];if(K.t<PARRY.kick-.12)x+=Math.sin(T*90)*1.6}
 else if(K&&K.k==='trio'){fast=true
  if(K.n===1){const C=clip('s1',Math.min(.36,.09+K.t)),[,,p,l]=TRI.stomp,j=ease(clamp((K.t-l)/.12,0,1)),d=clamp((K.t-p+.05)/.05,0,1),w=ease(clamp((K.t-p-.2)/.16,0,1));use(C,1-j);if(j<1){const s=ease(clamp((K.t-.16)/.14,0,1))*(1-j);use({h:60,lean:.12,head:-.3,lf:[.55,-.05],lb:[-.5,-.75]},s)}o.swing=mix(mix(C.r,-.75,j),.35,w);if(j>0&&w<1){use({h:mix(58,66,d),lean:mix(-.2,.3,d),head:mix(.1,-.25,d),lf:[mix(2,.5,d),mix(-.2,.12,d)],lb:[mix(-.5,-1,d),mix(-1.3,-1.7,d)]},j*(1-w));x+=46*j*(1-w);y-=mix(74,24,d*d)*j*(1-w);o.heel=true;o.wind=d>0?[-300,-5000]:[-600,2400]}crescent(cx+12,cy,190,-2.8,Math.min(2.5,C.r+.3),clamp(1-K.t/.26,0,1))}
  if(K.n===2){const h=TRI.upper[1],t=K.t,C=triPose(t),w=ease(clamp((t-1.34)/.16,0,1));use(C,1-w);if(t<.72){o.fist=C.F;o.upper=t>.44}else o.swing=mix(-2.5,-.5,ease(clamp((t-.72)/.14,0,1)));o.wind=t<.1?[-3000,-300]:t>.41&&t<.66?[-500,4200]:t>.66&&t<.86?[-900,-4200]:[-1400,-600];if(t>.42)crescent(x+6,A.y-66,112,2.6,mix(2.2,.75,clamp((t-.42)/.04,0,1)),clamp(1-(t-h)/.16,0,1),['#ff2a3a','#ffd24a','#fff'])}
  if(K.n===3){const [a,e]=TRI.throw,t=K.t;K.back=K.front=null
   if(t<a){use({h:56,lean:.34,head:-.12,lf:[1.25,-.05],lb:[-.8,-1.2]});o.swing=mix(-.5,1.5,t/a);o.far=TRI.far*ease(t/a);o.wind=[-2600,-600]}
   else if(!K.hit){const q=K.q||0,k=Math.cos(q),up=ease(clamp((q-Math.PI)/Math.PI,0,1));use({h:mix(52,64,up),lean:mix(-.2,-.34,q/TAU),head:.14,lf:[1.05,-.05],lb:[-.55,-1.05],dy:-3});o.turn=Math.abs(k)<.34?.34*Math.sign(k||1):k;o.swing=1.5;o.flat={q:-q,up,ro:ease(clamp((t-a)/.18,0,1))};o.far=TRI.far;o.wind=[Math.sin(q)*6000,-900];const l=Math.min(q,.3+q*.62),al=clamp((t-a)/.08,0,1);K.back=()=>hoop(x+4,A.y-54-up*20,TRI.hook+34,-q,-l,al*.7,-.05-up*.12);K.front=()=>{if(Math.sin(q)<0)hoop(x+4,A.y-54-up*20,TRI.hook+34,-q,-Math.min(l,q-Math.PI),al,-.05-up*.12);if(K.fr&&!SIL)foeArt(K.f)}}
   else{const q=t-e,k=1-Math.exp(-q*14),w=clamp((q-.36)/.2,0,1);use({h:mix(64,58,k),lean:mix(-.26,-.42,k),head:mix(.14,.3,k),lf:[1.3,.02],lb:[-.45,-1.05],dx:mix(0,-8,k)},1-w);o.swing=w>0?.35:1.5;if(w<=0)o.flat={q:-TAU-1.15*k,up:1+k*.5,ro:1};o.far=TRI.far*(1-w);o.wind=[2600,-1800];}}}
 else if(K&&K.k==='spin'){fast=true;if(K.t<.14){use(clip('s3',K.t/.14*.1));o.swing=-2.9;}else if(K.t<1.04){const f=(K.t-.14)*TAU*3.3,k=Math.cos(f);use({h:62,lean:.12,head:0,lf:[.55,-.7],lb:[-.35,-1.2],dy:-20});o.turn=Math.abs(k)<.34?.34*Math.sign(k||1):k;o.swing=1.5+Math.sin(f)*.16;o.smear=.5;o.wind=[Math.sin(f)*-6000,-1200];const a=clamp((K.t-.14)/.12,0,1)*clamp((1.04-K.t)/.1,0,1);K.back=()=>{for(let i=0;i<3;i++){const p=(K.t*1.9+i/3)%1;hoop(x,y-52,mix(470,170,ease(p)),f*.5+i*2.1,1.5,a*p*.6,-.1)}for(const s of [0,2.1,4.2])hoop(x,y-52,215,f*1.25+s,1.9,a*.55,-.16)};K.front=()=>{for(const s of [0,3.14])hoop(x,y-52,232,f*1.25+s,2.2,a,-.16)}}else{K.back=K.front=null;const C=clip('s2',Math.min(.3,K.t-.98));use(C);o.swing=C.r;if(K.t<1.1)o.smear=1.3;o.wind=[-300,3600];crescent(cx+14,cy,225,2.7,-1.7,clamp((K.d-K.t)/.25,0,1))}}
 else if(K&&K.tag){const q=K.tag.t;use({h:73,lean:-.1,head:.12,lf:[.22,.02],lb:[-.26,-.34],hf:[10,-20],hb:[-9,8],rho:-2.35});o.turn=-1;o.wave=clamp(q/.14,0,1)*(q<2.4?1:clamp(1-(q-2.4)/.2,0,1));o.waveA=Math.sin(q*15)}
 else if(K&&K.pop){fast=true;const S=K.pop,q=S.st,n=['g1','g2','g1'][Math.max(0,S.n-1)];if(!S.n||q>.42)use({h:56,lean:-.12,head:.16,lf:[.95,-.05],lb:[-.6,-.95]});else use(clip(n,Math.min(.33,q+.045)));o.aim=(S.a??-.9)-o.rot;o.aim2=o.aim+(S.n===2?-.12:.06);o.kick=A.kick}
 else if(K&&K.rend&&K.rend.ph){fast=true;const R=K.rend;if(R.ph===1){const n=K.sw&1?'s1':'s2',C=clip(n,Math.min(.27,.09+R.t-(K.st||0)));use(C);o.swing=C.r;o.wind=[-3600,-1200]}else{const C=clip('slam',.2);use(C,1);o.swing=C.r;o.wind=[-900,-600]}}
 else if(K&&K.oi){fast=true;use(oiPose(K.oi,o))}
 else if(K&&K.k==='counter'&&K.heel){fast=true;const H=K.heel;if(H.n>=6){const q=H.t-H.s,C6=clip('dive',Math.min(.4,q));use(C6);o.swing=C6.r;o.wind=[-500,-5200];if(H.go){const L=Math.min(300,A.y-H.y0+50);for(const [q,col] of [[1,'#170b1c'],[.62,'#ff2a3a'],[.28,'#fff']]){c.fillStyle=col;c.beginPath();c.moveTo(x+22-40*q,y-34);c.lineTo(x+22,y-34-L*(.6+q*.4));c.lineTo(x+22+40*q,y-34);c.quadraticCurveTo(x+22,y+18*q,x+22-40*q,y-34);c.fill()}}}else{o.wind=H.n>=4?[-300,-3600]:[-1800,-900];if(!H.up){const i=Math.max(0,H.n-1),q=H.t-(H.last||0),C=clip(['s2','s1','s2'][i],Math.min(.27,.1+q));use(C);o.swing=C.r;crescent(cx+8,cy,180,i===1?-2.8:2.7,C.r,clamp(1-q/.2,0,1))}else{const q=H.n>=4?.77+(H.t-HEEL.hit):Math.min(.7,H.t-HEEL.wind),C=clip('heel',q);use(C);o.heel=(H.n<5||H.t-H.g<.15)&&'leg';if(H.w)o.evil=Math.max(.01,1-(H.t-H.w)/.3);o.swing=C.r;if(H.n>=4)crescent(x+4,y-54,96,.25,2.45,clamp(1-(H.t-HEEL.hit)/.22,0,1),['#ffd24a','#fff3b8','#fff'])}}}
 else if(K&&K.k==='counter'){fast=true;const t=K.t,ch=K.ch,n=ch&&ch.st<9?(ch.n&1?'s1':'s2'):t<.36?'s1':t<.74?'s2':'smash',q=ch&&ch.st<9?Math.min(.3,.1+ch.st):t<.36?Math.max(0,t-.13):t<.74?Math.min(.3,t-.36):t-.75,C=clip(n,q);use(C);o.swing=C.r;o.wind=t>CT.up&&!K.free?[-500,3200]:[-2600,-600];if(ch&&ch.st<9)crescent(cx+8,cy,170,ch.n&1?-2.8:2.7,C.r,clamp(1-ch.st/.22,0,1));if(!ch&&!K.asked&&t>CT.up&&t<.76)o.rot-=TAU*ease((t-CT.up)/.24);const h=[CT.a,CT.b,CT.hit].findLastIndex(v=>t>=v-.02);if(h>=0&&!ch){const e=clamp(1-(t-[CT.a,CT.b,CT.hit][h])/.2,0,1);if(h===0)crescent(cx+10,cy,175,-2.8,2.3,e);if(h===1)crescent(cx+14,cy-(cy-(A.y-60)),195,2.7,-1.7,e);if(h===2)crescent(x+6,y-52,205,-2.8,2.2,e)}}
 else if(K&&K.k==='wire'){fast=true;wirePose(K,use,o,x,cy)}
 else if(K&&K.k==='smash'){fast=true;const C=clip('smash',K.t);use(C);o.swing=C.r;o.wind=[-900,-600];if(K.done)crescent(x+4,y-52,150,-2.6,C.r,clamp(1-(K.t-SMASH.on)/.16,0,1))}
 else if(K&&K.k==='dive'){fast=true
  if(!K.land){const u=clamp(K.t/.17,0,1);use(clip('dive',K.t));o.swing=clip('dive',K.t).r;o.rot+=u<1&&!K.sm?TAU*ease(u):0;o.wind=[-500,-5200]
   if(K.t>.17){const L=Math.min(210,A.y-K.y0+40),w=34,dx=clamp((A.x-K.x0)/Math.max(40,A.y-K.y0),-1.2,1.2);for(const [q,col] of [[1,'#ff2a3a'],[.62,'#ffb09a'],[.28,'#fff']]){c.fillStyle=col;c.beginPath();c.moveTo(x+22-w*q,y-34);c.lineTo(x+22-dx*L*(.6+q*.4),y-34-L*(.6+q*.4));c.lineTo(x+22+w*q,y-34);c.quadraticCurveTo(x+22,y+16*q,x+22-w*q,y-34);c.fill()}}}
  else{const C=clip('slam',.05+K.t-K.land);use(C);o.swing=C.r;crescent(x+4,y-46,150,-1.2,C.r,clamp((K.d-K.t)/.2,0,1))}}
 else if(K&&K.gun){fast=true;const S=K.gun;o.aim=A.aim;o.aim2=A.aim2
  if(S.fly){const u=clamp(S.p,0,1)*4,i=Math.min(3,Math.floor(u)),C=lerpPose(FLIP[i],FLIP[i+1],ease(u-i));x+=S.hx;y+=S.hy;use(C);o.rot+=S.rot;const e=S.g[S.i]&&S.g[S.i][0];if(e&&S.st>.13)A.aim+=(Math.atan2(mid(e)-A.y+62-S.hy,e.x-A.x-S.hx)-A.aim)*.35;o.aim=A.aim-o.rot;o.aim2=o.aim+.14;if(S.ld!=null)o.tw=-ease(clamp(S.ld/GUN.land,0,1))*TAU*2;o.wind=[-1200*Math.cos(S.rot)+900*Math.sin(S.rot),S.ld!=null?-3600:900];o.kick=A.kick}
  else if(S.ph===0){const q=S.st,n=GPOSE[(S.i-1+8)%8];if(S.hit===GUN.flip-1&&S.i<S.n&&q>.22){const w=clamp((q-.22)/.16,0,1);use({h:mix(58,38,w),lean:mix(.12,.3,w),head:-.1,lf:[1.4,.1],lb:[-.35,-1.6]});const e=S.g[S.i]&&S.g[S.i][0];if(e)A.aim+=(Math.atan2(mid(e)-A.y+62,e.x-A.x)-A.aim)*.3;o.aim=A.aim-o.rot;o.aim2=o.aim+.1}else if(S.i===0||q>.42){use({h:58,lean:.12,head:.05,lf:[.8,-.05],lb:[-.6,-.95]});const e=S.g[S.i]&&S.g[S.i][0];if(e){A.aim+=(Math.atan2(mid(e)-A.y+62,e.x-A.x)-A.aim)*.3;o.aim=o.aim2=A.aim}}else{const C=n[0]==='r'?RAIN[+n[1]]:clip(n,Math.min(.42,q+.045));use(n[0]==='r'?{...C,rot:0}:C,A.mode==='ground'?.9:.55);o.aim=A.aim-o.rot;o.aim2=(n==='g2'?A.aim2-2.2:n[0]==='r'?mix(A.aim2,C.b,.5):A.aim2)-o.rot+.06;const u=(q-.2)/.2;if(u>0&&n!=='g3')o.tw=-ease(clamp(u,0,1))*TAU}o.kick=A.kick}
  else{const u=S.ph===1?S.t:9,b=S.ph===2?clamp(S.t/.08,0,1)*clamp(1-(S.t-.25)/.2,0,1):0;use({h:73,lean:-.06+b*.2,head:-.05-b*.2,lf:[.34,.05],lb:[-.3,-.3]});o.aim=-.1;o.tw=-1.45-(1-ease(clamp(u/.3,0,1)))*TAU*2;o.aim2=1.9;o.tw2=0;o.kick=0}}
 else if(K&&K.can){fast=true;const q=canPose(K.can);P=lerpPose(P,q.P,ease(clamp(K.can.t/.18,0,1)));o.can=q.can;o.tilt=q.tilt;o.puha=q.puha;o.look=q.look;o.rot=0;o.sq=(o.sq||0)+q.sq;o.wind=[-420,900+q.up]}
 else if(K&&K.k==='dark'){fast=true;const C=clip('dark',K.t);use(C);o.wing=C.wing;o.wind=K.t<.26?[-300,1600]:[-3600,-2400]}
 else if(A.gunT>0){const n=['g1','g2','g3'][A.gv],C=clip(n,Math.min(.42,A.gt||0)),leg=A.mode==='ground'?.9:.55;use(C,leg);if(n==='g3'){fast=true}o.aim=A.aim-o.rot;o.aim2=n==='g2'?A.aim2-o.rot-2.2:A.aim2-o.rot+.06;o.kick=A.kick;const u=(A.gt-.24)/.18;if(u>0&&n!=='g3'){o.tw=-ease(clamp(u,0,1))*TAU;}if(n==='g2')o.tw2=(A.gt||0)*26}
 else if(A.spin>0){fast=true;o.swing=A.rot*1.4-1.8;o.smear=.7}
 if(A.away!=null){x+=A.away;P=A.pose=A.legs&&!ending?runPose(A.walk):POSE.stand;fast=true;o.rot=0;o.aim=o.aim2=undefined}
 {const q=shook();if(q>=0){const k=ease(Math.min(1,q/.16));P=lerpPose(P,POSE.hurt,.62*k);x-=20*k}}
 o.pose=P;if(A.dark>0){const q=c.createRadialGradient(A.x,cy,10,A.x,cy,120);q.addColorStop(0,'#ff2a3a70');q.addColorStop(1,'#ff2a3a00');c.fillStyle=q;c.fillRect(A.x-120,cy-120,240,240)}
 if(A.safe>0&&!story&&A.mode==='ground'&&!K&&!ending&&!(A.dark>0)&&!(T<A.nb)&&Math.floor(T*16)%2)o.alpha=0
 for(const e of ghosts){e.t+=Math.max(g,.004);if(e.t<.24){c.globalAlpha=(1-e.t/.24)*.5;c.drawImage(e.cv,Math.round(e.x/PX)*PX,Math.round(e.y/PX)*PX,e.cv.width*PX,e.cv.height*PX);c.globalAlpha=1}}
 if(K&&K.back&&!SIL)K.back();if(freeze>0&&K){x+=rnd(-2.5,2.5)}{const al=o.alpha??1;o.alpha=null;o.smear=0;c.save();c.globalAlpha=al;o.cloth=A.cloth??=new Cloth(3,5,4.4);doll(heroE,x+shiver()*PX*1.5,y,K&&(K.oi||K.gun&&K.gun.fly)?120:fast?24:A.gunT>0?20:13,(K&&K.k==='parry'?(o.heel?'k':'g'):'')+(K?K.k+(K.c||'')+(K.oi?'o'+!!oiBig(K.oi):'')+(K.k==='wire'?'w'+K.ph+(K.kn|0)+!!o.heel:'')+(K.k==='trio'?'h'+(K.hit|0)+(K.hk|0)+(K.bl|0)+(K.st|0):''):A.gunT>0?'g'+A.gv:A.mode)+(A.dark>0)+Math.floor(Math.min(.3,shook())*20),d=>{o.dt=d;p13(o)});if(o.evil&&!SIL){const e=o.evil;for(const m of [-3,5]){const X=x+(EYE[0]+m)*PX,Y=y+(EYE[1]+3)*PX,r=9+7*e,G=c.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,'rgba(255,50,40,'+(.3+.25*e)+')');G.addColorStop(1,'rgba(255,20,30,0)');c.fillStyle=G;c.fillRect(X-r,Y-r,r*2,r*2);if(e>.05){const L=(m>0?74:44)*e;for(const [w,col] of [[5,'#ff2a3a'],[2.2,'#fff']]){c.fillStyle=col;c.beginPath();c.moveTo(X-L,Y);c.quadraticCurveTo(X,Y-w*e,X+L,Y);c.quadraticCurveTo(X,Y+w*e,X-L,Y);c.fill()}}}}c.restore()}if(K&&K.front)K.front()
 A.gg=(A.gg||0)-g;if((fast||A.dark>0)&&A.gg<=0&&g>.002&&!ending){A.gg=.05;ghost(x,y,A.dark>0?'#ff2a3a':K?'#ff6e55':'#8f5fb0')}
}
function foeArt(f){const hp=f.hop>0?Math.sin(f.hop/.45*Math.PI)*34:0,q=f.sq||0,y=mid(f),k=f.k==='knight';f.e??={};const B=f.big?1.75:1;sprite(f.e,f.x+(freeze>0&&(f.tfly||f.grab)&&A.atk&&A.atk.k==='trio'?rnd(-6,6):0),f.y-hp,k?240:220*B,k?220:200*B,k?110:110*B,k?170:90*B,12,(f.hit>0)+''+(q>.1)+(f.p==='sword'?'w'+swordPose(f):'')+(f.down||f.doom>0||f.grab||f.fling||f.tfly||f.vac||f.lift||f.ko?'r'+Math.floor(f.rt*3):''),()=>{if(f.rt){c.translate(0,y-f.y);c.rotate(f.rt);c.translate(0,f.y-y)}if(q>.02){c.translate(q*12,y-f.y);c.scale(1-q*.28,1+q*.24);c.rotate(q*.22);c.translate(0,f.y-y)}if(f.k==='saw')sawArt(f);if(f.k==='soul')MOB5[STAGE].soul(f.t,f.hit>0);if(k)MOB5[STAGE].knight(f.t,f.hit>0);if(f.p==='sword')swordArt(f.t,{hit:f.hit>0,st:swordPose(f)});else if(f.k==='eye'&&f.p==='beam'){c.save();c.rotate(Math.sin(f.t*3)*.12);b5Glass(.42,f.t,{small:1,hit:f.hit>0});c.restore()}else if(f.k==='eye'&&f.p==='toll')b5Bell(0,2,.5,f.t,{hit:f.hit>0,sw:Math.sin(f.t*9)*(f===duty?.35:.08)});else if(f.k==='eye'){c.save();c.scale(B,B);MOB5[STAGE].eye(f.t,{hit:f.hit>0,a:Math.atan2(A.y-60-f.y,A.x-f.x),charge:clamp(1-(f.cd??9)/.6,0,1)});c.restore()}})}
function draw(g){
 DT=g;loBegin();back();c.save();if(shake>0&&!calm)c.translate(Math.round(rnd(-1,1)*shake*13/PX)*PX,Math.round(rnd(-1,1)*shake*13/PX)*PX);const CX=Math.round(cam.x/PX);camF=CX-cam.x/PX;c.translate(-CX*PX,-Math.round(cam.y/PX)*PX);execBack();hvBack();terrain();jBack();airBack();rendBack();shookBack();if(gate)sprite(gateE,gate+20,0,520,440,260,400,1,'',()=>gateArt(0,0,1.25))
 triArt();rushArt();lowArt();for(const l of lines)drawLine(l)
 wireArt();sightArt();bellFx();mirFx();execFx();if(boss&&STAGE&&!boss.hv)bgArt(boss);if(boss&&boss.mate)twinArt(boss);else if(boss&&boss.bell)bellBossArt(boss);else if(boss&&boss.mir)mirBossArt(boss);else if(boss&&boss.exe)execBossArt(boss);else if(boss&&boss.hv)hvBossArt(boss);else if(boss){if(!STAGE)trgArt(boss);sprite(bossE,boss.x,boss.y,370,360,185,170,12,(boss.hit>0)+boss.mode,()=>b5Gate(0,0,.86,boss.t,{hit:boss.hit>0,rage:boss.hp<boss.max*.45||trgOn(boss),charge:boss.mode==='ram'||boss.mode==='tri'?Math.min(1,boss.mt):boss.mode==='triw'||boss.mode==='trid'?1:0,rot:boss.mode==='down'?1.15+Math.sin(T*22)*.03:boss.mode==='stun'?Math.sin(T*9)*.14:boss.dead?boss.t0*.5:boss.mode==='trid'?-.35:boss.mode==='triw'?.3:0}))}
 if(boss&&boss.mode==='ram'){const k=boss.mt;c.fillStyle='rgba(255,50,45,'+(.16+.14*Math.sin(T*24))+')';c.fillRect(cam.x,boss.y-42*k,boss.x-cam.x,84*k)}
 oiBack();for(const f of foes)if(f.on){foeArt(f);if(f.jl&&f.lift)floatArt(f)}
 oiArt()
 F.d=g;c.save();doll(firstE,F.x,F.y+52,F.sw>0?24:12,(F.sw>0)+''+earsUp(),d=>pF({ears:earsUp(),cloth:F.cloth??=new Cloth(4,6,4.6),wind:[-1100-clamp(F.vx,-900,900),900],dt:d,rot:clamp(F.vx*.0007,-.4,.45),high:trace&&trace.move,sword:F.sw>0?mix(1.5,-2.3,ease(1-F.sw/.36)):trace&&trace.move?-.15:.5}));c.restore()
 if(SIL)SIL='#fff8f4';drawHero(g);SIL=null;rustArt();plumeArt();skyArt();gunArt2();canArt();tagArt();noteArt();rendArt();oiEdge();oiCuts()
 for(const s of shots)if(s.tr)backArt(s);else{const a=Math.atan2(s.vy,s.vx);c.save();c.translate(s.x,s.y);c.rotate(a);fl('M-46 0L6 -5L14 0L6 5Z',s.holy?'#ff5a48':s.back>1?'#ffffff':s.back?'#ffd24a':'#ffb52e');fl('M-28 0L6 -2.6L11 0L6 2.6Z','#fff8dc');c.restore()}
 for(const b of balls)if(b.ar)arrowArt(b);else if(b.gl){c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy,b.vx));glassArt(true);c.restore()}else sprite(ballE[b.c],b.x,b.y,40,40,20,20,1e-6,'',()=>grp([[ell(0,0,11,11),HUE[b.c],HUE2[b.c],'#fff'],[ell(0,0,6,6),'#fff']],2))
 for(const f of fx){const k=f.t/f.d;if(f.k==='muzzle'){c.save();c.translate(f.x,f.y);c.rotate(f.a);c.scale(1-k*.5,1-k*.6);fl('M-6 -5L10 -16L14 -6L40 0L14 6L10 16L-6 5Z','#ff9a2e');fl('M-4 -3L10 -8L26 0L10 8L-4 3Z','#fffbe0');c.restore()}
  if(f.k==='half'){const e=f.f,y=mid(e);for(const s of [-1,1]){c.save();c.globalAlpha=1-k*k;c.translate(e.x+Math.sin(f.a)*-s*34*ease(k)+60*k,y+Math.cos(f.a)*s*30*ease(k)+90*k*k);c.rotate(s*k*.8);c.save();c.rotate(f.a);c.beginPath();c.rect(-120,s>0?0:-160,240,160);c.restore();c.clip();c.translate(-e.x,-y);foeArt({...e,sq:0,hit:k<.15?1:0});c.restore()}}
  if(f.k==='dust'){for(let i=0;i<8;i++){const s=i&1?1:-1,u=ease(k),z=(1-k)*(12+(i*5%9));c.globalAlpha=.8*(1-k);c.fillStyle=i%3?'#fff3e2':'#d9b9cf';c.beginPath();c.arc(f.x+s*(14+i*9)*u*1.5,f.y-6-(i*7%11)*u*2,z,0,TAU);c.fill()}c.globalAlpha=1}
  if(f.k==='wave'){const e=ease(k),q=1-k;for(const s of [-1,1]){const X=f.x+s*(24+e*170),h=62*q;c.fillStyle='#ff2a3a';c.beginPath();c.moveTo(X-s*70*q,f.y);c.quadraticCurveTo(X-s*8,f.y-h*.3,X+s*4,f.y-h);c.quadraticCurveTo(X+s*26*q,f.y-h*.4,X+s*20*q,f.y);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(X-s*40*q,f.y);c.quadraticCurveTo(X-s*2,f.y-h*.2,X+s*4,f.y-h*.7);c.lineTo(X+s*10*q,f.y);c.fill()}if(k<.7){c.beginPath();for(const [a,l] of [[-1,46],[-.5,28],[.2,20],[.7,34],[1,54]]){c.moveTo(f.x,f.y+2);c.lineTo(f.x+a*l*.6,f.y+7);c.lineTo(f.x+a*l,f.y+4)}strokes([[INKC,4]])}}
  if(f.k==='twist')for(let i=0;i<9;i++){const u=clamp(k*1.7-i*.07,0,1);if(u>0)hoop(f.x+Math.sin(i*1.3+k*9)*12,f.y-20-i*74*ease(u),92+i*15,k*24+i*1.1,3.6,(1-k)*.95,-.08)}
  if(f.k==='rebound'){const u=ease(k),q=1-k;c.save();c.translate(f.x,f.y);c.rotate(f.a);c.scale(f.z,f.z);for(const [w,L,col] of [[1.5,1.1,INKC],[1.15,1,'#ffb52e'],[.6,.85,'#fff']])for(const [b,l] of [[0,150],[-.55,92],[.55,92],[-1.15,58],[1.15,58]]){c.save();c.rotate(b);c.fillStyle=col;c.beginPath();c.moveTo(6+u*l*.5,-11*w*q);c.lineTo(20+u*l*L,0);c.lineTo(6+u*l*.5,11*w*q);c.lineTo(u*l*.3,0);c.fill();c.restore()}c.fillStyle='#fff';c.beginPath();c.arc(0,0,24*q,0,TAU);c.fill();c.restore()}
  if(f.k==='ring'){c.globalAlpha=1-k;c.beginPath();c.arc(f.x,f.y,f.r*ease(k),0,TAU);strokes([[f.col,14*(1-k)],['#fff',5*(1-k)]]);c.globalAlpha=1}
  if(f.k==='x'){c.save();c.translate(f.x,f.y);c.rotate(f.a);c.globalAlpha=1-k;const l=70*ease(k)+16;fl(`M${-l} 0L0 -5L${l} 0L0 5Z`,'#fff');c.rotate(1.3);fl(`M${-l*.7} 0L0 -4L${l*.7} 0L0 4Z`,'#fff');c.restore()}}
 singArt();shookArt();if(TUT)tutArt();if(trace&&trace.move)drawLine(trace,true)
 for(const p of parts){const k=1-p.t/p.life;c.globalAlpha=Math.min(1,k*1.6);if(p.txt!=null)txt(p.txt,p.x,p.y,p.px,p.col);else{const q=Math.max(PX,Math.round(p.r*k*1.7/PX)*PX);c.fillStyle=p.col;c.fillRect(Math.round(p.x/PX)*PX,Math.round(p.y/PX)*PX,q,q)}c.globalAlpha=1}
 floorMirror();c.restore();if(earsUp()){const z=1+1.3*(calm?1:ease(clamp(story.t/.22,0,1))),X=F.x-cam.x,Y=F.y-cam.y+4,f=(x,m,W)=>z>1.01?clamp((m-x*z)/(1-z),0,W):x;loEnd(main,z,f(X,VW*.45,VW)*S,f(Y,VH*.42,VH)*S);return}
 {const z=calm?1:zoom,q=1-1/z;c.save();c.translate((A.x-cam.x+30)*q,(A.y-cam.y-60)*q);c.scale(1/z,1/z)}/*画面が寄っても表示は動かさない*/jWind();if(!(story&&story.view)){hud();jHud()}bubble(g);if(cut)cutin();if(flash>0&&!calm){c.fillStyle='rgba(255,244,210,'+Math.min(.6,flash*4)+')';c.fillRect(0,0,VW,VH)}c.restore()
 loEnd(main,calm?1:zoom,(A.x-cam.x+30)*S,(A.y-cam.y-60)*S)
}
// 必殺技の割り込み絵
const cutE={}
function cutin(){
 const k=cut.t/cut.d,o=ease(Math.min(1,k*4)),q=k>.8?(1-k)/.2:1,h=VH*.15*o*q+4,y=VH*.36;c.fillStyle='rgba(20,6,24,'+.45*o*q+')';c.fillRect(0,0,VW,VH);c.save();c.beginPath();c.moveTo(0,y-h+26);c.lineTo(VW,y-h-26);c.lineTo(VW,y+h-26);c.lineTo(0,y+h+26);c.closePath();c.fillStyle='#7a0f2a';c.fill();strokes([['#170b1c',12],['#ffd35a',4]]);c.clip();for(let i=0;i<14;i++){const x=((i*97-T*1900)%(VW+200)+VW+200)%(VW+200)-100;fl(`M${x} ${y-h+i*h/7}l130 -5l0 7Z`,i%3?'#d3283c':'#ff8a6a')}
 const z=Math.max(1,Math.round(h*2/PX/64));camF=0;doll(cutE,VW*.27+(1-o)*-160+k*16,y+h*.42,12,cut.k,()=>bust13(cut.k,T),z);c.restore();{const n=SP[cut.k].cut||[SP[cut.k].name],s=n[1]?Math.min(40,VW*.078):Math.min(50,VW*.098);n.forEach((q,i)=>txt(q,VW*(n[1]?.72:.71)-k*10+(1-o)*200,y-(n[1]?-h*.36-(i-.5)*s*1.25:h*.36),s,i?'#ffd24a':'#fff6e3'))}
}
function feather(x,y,on){c.save();c.translate(x,y);c.rotate(-.5);grp([[D('M-13 3C-6 -8 6 -9 15 -4C8 8 -4 9 -13 3Z'),on?'#ffe39a':'#4a3a58',on?'#e0a138':'#2f2340',on?'#fff':null]],1.8);c.restore()}
function hud(){
 const X=14;for(let i=0;i<LIFE;i++)feather(X+14+i*28,26,i<A.life)
 const bar=(y,w,v,a,b)=>{c.fillStyle=INKC;c.fillRect(X-2,y-2,w+4,13);c.fillStyle=a;c.fillRect(X,y,w*v,9);c.fillStyle=b;c.fillRect(X,y,w*v,3)};bar(46,170,ink/INK,A.rust>0?'#8f5fb0':ink<120?'#ff6a55':'#ffc53a',A.rust>0?'#d58ae0':'#fff3b8');rustHud(X);{const q=170*CLIMB/INK;c.fillStyle=inkNo>0&&Math.sin(T*40)>0?'#ff4246':ink>=CLIMB?'#7fe3ff':'#5a4a68';c.fillRect(X+q-1.5,42,3,17);if(inkHit>0){c.globalAlpha=clamp(inkHit/.3,0,1);c.fillStyle='#7fe3ff';c.fillRect(X+170*ink/INK,46,q,9);c.globalAlpha=1}}
 if(TUT)gaugeCue(X)
 if(boss&&!boss.dead&&!A.sc){const w=VW-100;const N=BOSS[STAGE].name,o=N.length*17-34;txt(N,X,86,17,'#fff','left');c.fillStyle=INKC;c.fillRect(X+42+o,73,w-32-o,14);if(boss.hv){txt('スタン',X,106,17,'#ffd24a','left');const HN=hvNeed(),W=(w-32-o-(HN-1)*4)/HN;for(let i=0;i<HN;i++){const x=X+42+o+i*(W+4),q=i<(boss.gd||0)||boss.brk;c.fillStyle=INKC;c.fillRect(x,93,W,13);c.fillStyle=q?boss.gl>0&&(i===(boss.gd||0)-1||boss.brk)?'#fff':'#ffd24a':'#33262a';c.fillRect(x+2,95,W-4,9);if(q){c.fillStyle='#fff2a4';c.fillRect(x+2,95,W-4,3)}}}c.fillStyle='#e5342b';c.fillRect(X+44+o,75,(w-36-o)*clamp(boss.hp/boss.max,0,1),10)}
 // 記号の早見：使えるものだけ光る
 const y=VH-74;let x=VW/2-150;for(const k of ['spin','rain','can','dark']){const s=SP[k],on=pow>=s.cost-.001,n=s.tag||[s.name.slice(0,2),s.name.slice(2)];c.globalAlpha=on?1:.42;c.fillStyle='#170b1cc0';c.beginPath();c.rect(x,y,72,44);c.fill();c.strokeStyle=on?'#ffd35a':'#8a7a98';c.lineWidth=on?2.4:1.4;c.stroke();c.save();c.translate(x+14,y+22);const d=k==='spin'?ell(0,0,8.5):D(k==='rain'?'M-8 -8L0 9L8 -8':k==='can'?'M-9 -8L-4.500 8L0 -4L4.500 8L9 -8':'M-8 -8H8L-8 9H8');ln(d,on?'#ffe39a':'#cbbfd8',k==='can'?2.7:3.2);c.restore();n.forEach((q,i)=>txt(q,x+27,y+(n[1]?19+i*18:18),q.length>2?14:15,'#fff6e3','left'));for(let i=0;i<s.cost;i++){c.fillStyle=on?'#ff4246':'#8a7a98';c.fillRect(x+61,y+31-i*10,7,7)}c.globalAlpha=1;x+=76}
 // 必殺ゲージは三つの技で共通の一本。目盛りひとつが一回分
 {const X0=VW/2-150,W0=300,Y0=y-25,n=Math.floor(pow+.001);txt(n,X0-24,Y0+15,30,n?'#ffd35a':'#cbbfd8');powSeen=pow>=powSeen?pow:Math.max(pow,powSeen-DT*1.6);c.fillStyle=INKC;c.fillRect(X0-3,Y0-3,W0+6,16);c.fillStyle='#3a2f45';c.fillRect(X0,Y0,W0,10);c.fillStyle='#fff';c.fillRect(X0,Y0,W0*powSeen/POW,10);c.fillStyle='#8e1a22';c.fillRect(X0,Y0,W0*pow/POW,10);c.fillStyle='#ff4246';c.fillRect(X0,Y0,W0*n/POW,10);c.fillStyle='#ffb09a';c.fillRect(X0,Y0,W0*n/POW,3);c.fillStyle=INKC;for(let i=1;i<POW;i++)c.fillRect(X0+W0*i/POW-2,Y0-3,4,16)}
}
let tHero,tHair;const tE1={},tE2={}
function drawTitle(g){
 cam={x:T*60,y:-VH*.68};DT=g;loBegin();back();camF=0;const y=(document.querySelector('h1').offsetTop-$('title').scrollTop)*cv.width/innerWidth/S;if(y<130){loEnd(main);return}
 const k=clamp((y-30)/300,.4,1.7),Y=y-22;tHero??=new Cloth(3,5,4.4);tHair??=new Cloth(4,6,4.6);c.beginPath();for(let x=-20;x<=VW+20;x+=10){const q=Y+Math.sin(x*.012+T*1.2)*9-x*.03+8;c[x<0?'moveTo':'lineTo'](x,q)}strokes([['#ffd35a60',30],['#8a4a1c',17],['#ffc53a',13],['#fff3b8',7],['#fff',3]])
 const z=Math.max(1,Math.min(3,Math.round(k*170/PX/42)));doll(tE1,VW*.7,Math.max(Y-20*z*PX,58*z*PX),12,'',d=>pF({cloth:tHair,dt:d,wind:[-1200,900],rot:.12}),z);doll(tE2,VW*.36,Y,13,'',d=>p13({cloth:tHero,dt:d,wind:[-2500,1000],pose:runPose(T*9),glow:true}),z);loEnd(main)
}
let prev=performance.now()
function loop(now){
 const raw=now-prev,dt=clamp(raw/1000,.001,.034);prev=now
 // 動きが重い端末では、描く細かさを下げる
 if(raw<200&&state==='play'){slowN=clamp(slowN+(raw>25?1:-1),0,60);if(slowN>=60&&snapOn){snapOn=false}}
 if(state==='story')storyStep(dt);else if(state==='title'){T+=dt;drawTitle(dt)}else if(state==='play'){if(freeze>0)freeze-=dt;else step(dt*jRate()*(TUT?tutRate():1));tick(dt);if(TUT)tutStep(dt);if(state==='play')draw(cut||freeze>0?.001:dt*slowK*jRate())}
 requestAnimationFrame(loop)
}
let pid=null;const scr=e=>({x:e.clientX,y:e.clientY})
cv.addEventListener('pointerdown',e=>{if(e.button||pid!==null&&trace||state!=='play')return;e.preventDefault();snd.wake();if(tapNote())return;pid=e.pointerId;try{cv.setPointerCapture(pid)}catch{};startTrace(toWorld(e),scr(e))})
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;const l=e.getCoalescedEvents?.()||[];for(const q of l.length?l:[e])moveTrace(toWorld(q),scr(q))})
for(const n of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,e=>{if(e.pointerId===pid){pid=null;endTrace(n!=='pointerup')}})
cv.addEventListener('contextmenu',e=>e.preventDefault())
function pause(){if(state==='play'&&!ending){if(trace){trace=null;snd.slow(false)}pid=null;setState('pause');snd.music(false)}}
function toTitle(){TUT=null;$('tskip').classList.remove('on');snd.music(false);pow=0;setStage(0);reset();setState('title');tip('');labels()}
function labels(){for(const [k,a] of [['snd',snd.on],['sndx',!snd.on],['once',!EVERY],['every',EVERY]])$(k).setAttribute('aria-pressed',a);$('best').textContent=best?'最速 '+mmss(best):'';const sg=$('stages');sg.style.display=OPEN?'':'none';sg.textContent='';sg.className=OPEN>3?'row many':'row';if(OPEN>4){const e=document.createElement('span');e.textContent='ステージ';sg.append(e)}for(let i=1;i<=Math.min(OPEN,BOSS.length-1);i++){const b=document.createElement('button');b.textContent=OPEN>4?i+1:'ステージ'+(i+1);b.setAttribute('aria-label','ステージ'+(i+1));b.onclick=()=>begin({stage:i,tale:1});sg.append(b)}}
// 遊び方動画
$('howb').onclick=()=>{$('howp').classList.add('on');const v=$('howv');v.currentTime=0;v.play()?.catch(()=>{})}
$('howx').onclick=()=>{$('howv').pause();$('howp').classList.remove('on')}
$('start').onclick=()=>begin(null,true);$('stop').onclick=pause;$('resume').onclick=()=>{snd.wake();setState('play');snd.music(true)}
$('quit').onclick=$('home').onclick=toTitle;for(const [k,v] of [['snd',true],['sndx',false]])$(k).onclick=()=>{if(snd.on!==v)snd.toggle();labels()}
for(const [k,v] of [['once',false],['every',true]])$(k).onclick=()=>{EVERY=v;try{localStorage.setItem('dzTale',v?'every':'once')}catch{};labels()}
$('set').onclick=()=>$('setp').classList.add('on');$('setx').onclick=()=>$('setp').classList.remove('on')
addEventListener('resize',()=>{size();if(state!=='play'&&state!=='title')draw(.001)});document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
size();toTitle();requestAnimationFrame(loop)
