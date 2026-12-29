// 門番の大技「三段突進」：ジャストなら、そのまま大反撃。盾で防ぐ・かわすだけだと、折り返してもっと速く突っ込んでくる
const TRG={n:3/*最大の回数*/,v:[620,780,940]/*速さ*/,aim:1.15/*最初の構え*/,turn:.62/*折り返す秒*/,hold:.5/*三回目だけの、ため*/,at:.5/*初めて出す体力の割合*/}
const TRG_BAG=['fan','low','ram','spiral','rain','call','fan','low','ram']
const bagOf=b=>b.mate?TWIN.order:b.bell?BELL.order:b.mir?MIR.order:b.exe?EXE.order:TRG_BAG
let trgTr=[]
// 技の順番は毎回変わる。同じ技は続けない
function gatePick(b){
 const BIG=STAGE?'big':'tri'
 if(b.hp<b.max*TRG.at&&!b.big){b.big=1;return BIG}
 if(!b.bag||!b.bag.length){b.bag=bagOf(b).slice();for(let i=b.bag.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[b.bag[i],b.bag[j]]=[b.bag[j],b.bag[i]]}}
 let i=b.bag.findIndex(m=>m!==b.pre);if(i<0)i=0;const m=b.bag.splice(i,1)[0];b.pre=m;return m==='ram'&&b.big?BIG:m
}
const trgOn=b=>b&&(b.mode==='tri'||b.mode==='triw'||b.mode==='trid')
const trgHome=()=>cam.x+VW-(VW>700?180:72)
function trgStep(b,g,next,by){
 if(!trgOn(b)){b.tg=null;return false}
 const R=b.tg??={n:0,life:A.life,fx:0},v=TRG.v[R.n],hx=trgHome(),far=(hx-A.x-145)/v,k=Math.min(1,g*6)
 if(b.mode==='tri'){
  if(!R.cry){R.cry=1;snd.play('change');shake=Math.max(shake,.6);zoom=1.08;fx.push({k:'ring',x:b.x,y:b.y,t:0,d:.45,r:260,col:'#ff2a3a'})}
  b.x+=(hx-b.x)*k+RUN*g*.86;b.y+=(by-10-b.y)*k;R.eta=TRG.aim-b.mt+far;trgFire(b,g,40);if(b.mt>=TRG.aim)trgGo(b)
 }else if(b.mode==='triw'){
  // 弾き飛ばされた所や、走り抜けた先から、大きく弧を描いて正面へ戻る。三回目は一瞬ためる
  const u=clamp(b.mt/TRG.turn,0,1),w=ease(u),d=TRG.turn+(R.n===2?TRG.hold:0),p=u<1?0:(b.mt-TRG.turn)/TRG.hold
  b.x=cam.x+mix(R.x0,hx-cam.x,w)+p*22+(p?Math.sin(T*70)*3:0);b.y=mix(R.y0,by-10,w)-Math.sin(w*Math.PI)*R.up;R.eta=d-b.mt+far
  if(p&&!R.ch){R.ch=1;snd.play('aim');fx.push({k:'ring',x:b.x,y:b.y,t:0,d:.4,r:200,col:'#ff2a3a'})}trgFire(b,g,p?110:50);if(b.mt>=d)trgGo(b)
 }else{
  b.x+=(RUN-v)*g;b.y+=(by-10-b.y)*Math.min(1,g*8);R.eta=(b.x-A.x-145)/v;trgFire(b,g,120);trgTr.push([b.x-cam.x,b.y,T])
  if(hyp(b.x-A.x,(b.y-by)*.8)<66)hurt()
  if(b.x<cam.x-90){if(A.life<R.life){b.tg=null;next()}else trgTurn(b,next,false)}
 }
 return true
}
function trgGo(b){const n=b.tg.n;b.mode='trid';b.mt=0;b.tg.life=A.life;snd.play('sweep');if(n)snd.play('boss',n);shake=Math.max(shake,.3+n*.2);J.lines=Math.max(J.lines||0,.25+n*.1);fx.push({k:'ring',x:b.x+30,y:b.y,t:0,d:.25,r:120+n*40,col:n>1?'#ffd24a':'#ff2a3a'},{k:'dust',x:b.x,y:0,t:0,d:.4});buzz(15+n*10)}
function trgFire(b,g,n){if(Math.random()<g*n)parts.push({x:b.x+rnd(-50,50),y:b.y+rnd(-50,50),vx:rnd(60,260)+(b.mode==='trid'?160:0),vy:rnd(-120,40),r:rnd(4,8),col:['#ff2a3a','#ffd24a','#ff9a2e'][Math.random()*3|0],t:0,life:.35})}
// 折り返す。三回とも突っ込んだら、そこで終わり
function trgTurn(b,next,block){
 const R=b.tg;R.n++;if(R.n>=TRG.n){b.tg=null;b.mode='move';b.mt=0;if(block)b.kb=900;return}
 b.mode='triw';b.mt=0;R.x0=b.x-cam.x;R.y0=b.y;R.up=block?150:Math.min(250,VH*.34);R.ch=0;snd.play('warn')
}
// 線とぶつかった
function trgHit(on){
 const b=boss;if(b.mode!=='trid'||!b.tg)return;const l=on(b.x-20,b.y,64);if(!l||l.ride)return
 const ok=isJust(l);stat.guard++;shatter(l);if(ok&&!(A.atk&&(A.atk.k==='spin'||A.atk.k==='rain'||A.atk.can))){b.tg=null;counter(b);return}
 freeze=.07;shake=Math.max(shake,.6);snd.play('boss',1);buzz(25);fx.push({k:'x',x:b.x-60,y:b.y,t:0,d:.22,a:.7},{k:'ring',x:b.x-60,y:b.y,t:0,d:.25,r:130,col:'#ff9a2e'});burst(b.x-60,b.y,16,['#ffd24a','#ff6a57','#fff'],340,5);trgTurn(b,null,true)
}
// 予告の輪と、残像
function trgArt(b){
 trgTr=trgTr.filter(q=>T-q[2]<.16);if(bossE.cv)trgTr.forEach((q,i)=>{if(i%2)return;c.save();c.globalAlpha=.3*(1-(T-q[2])/.16);c.drawImage(bossE.cv,q[0]+cam.x-bossE.ax*PX,q[1]-bossE.ay*PX,bossE.cv.width*PX,bossE.cv.height*PX);c.restore()})
 const R=b.tg;if(!R||b.hold||R.eta==null||R.eta<-.05)return;const X=A.x+4,Y=A.y-54,e=R.eta,now=e<JUST
 c.beginPath();c.arc(X,Y,78,0,TAU);strokes([[INKC,5],['#fff',2.5]]);c.beginPath();c.arc(X,Y,78+Math.max(0,e)*150,0,TAU);strokes([[INKC,now?13:9],[now?'#ffd24a':'#ff2a3a',now?9:5]]);justMark(X+78,Y,Math.PI/2,e)
}

// 双子・鐘・鏡・処刑人の大技：ジャストならすぐ大反撃。防ぐ・かわすだけだと、折り返してまた来る（最大三回）
// 一回ごとの「届くまでの秒」。最後の一回だけ、間をずらす
const BG_T={twin:[1.5,.85,1.05],bell:[1.6,1.05,.85],mir:[1.6,1,1.2],exe:[1.45,.8,1.15]},BGS={fly:.34/*矢が飛ぶ秒*/,ring:.62/*輪が届くまでの秒*/,near:178/*処刑人の間合い*/,face:[[1.3,.34],[.42,.47],[.12,.38]]/*鏡の光が来る方向*/}
let bgRay=[]
const bgKind=b=>b.mate?'twin':b.bell?'bell':b.mir?'mir':'exe',bgOn=b=>!!b&&b.mode==='big'
const bgSrc=(b,R)=>R.k==='twin'&&R.n&1?b.mate:R.k==='mir'&&R.n?{x:cam.x+BGS.face[R.n][0]*VW,y:-BGS.face[R.n][1]*VH}:b
function bgNew(b){const R=b.tg={k:bgKind(b),n:0,t:0};snd.play('change');snd.play('warn');shake=Math.max(shake,.6);zoom=1.08;fx.push({k:'ring',x:b.x,y:b.y,t:0,d:.45,r:280,col:'#ff2a3a'});return R}
function bgStep(b,g,go,next,hx,by){
 if(!bgOn(b)){b.tg=null;return false}
 const R=b.tg||bgNew(b),d=BG_T[R.k][R.n];R.t+=g;R.eta=d-R.t;const X=A.x+4,Y=A.y-54,s=bgSrc(b,R)
 if(R.eta>.2||R.a==null)R.a=Math.atan2(mid(s)-Y,s.x-X)
 trgFire(s===b||R.k==='twin'?s:b,g,45)
 if(R.k==='twin'){go(hx,-245,4);if(R.eta<BGS.fly+.02&&!R.go){R.go=1;s.sq=1;snd.play('sweep');fx.push({k:'ring',x:s.x,y:s.y,t:0,d:.25,r:120,col:'#fff'})}}
 else if(R.k==='bell'){go(hx,-190,4);b.ring=Math.max(0,(b.ring||0)-g*1.1);if(!R.go&&R.eta<(R.n?d*.5:BGS.ring)){R.go=1;b.ring=1;b.sq=1;snd.play('bell',0);shake=Math.max(shake,.4);if(R.n)fx.push({k:'ring',x:b.x,y:b.y,t:0,d:.25,r:170,col:'#ffd24a'})}}
 else if(R.k==='mir'){go(hx,-215,3);b.glow=1;if(!R.go&&R.eta<.4){R.go=1;snd.play('aim')}}
 else{const p=R.eta>.16?0:1;b.x+=RUN*g+(A.x+BGS.near-R.n*8+(b.kx||0)-b.x)*Math.min(1,g*7);b.y+=(by-46-b.y)*Math.min(1,g*7);b.kx=(b.kx||0)*Math.exp(-g*5);b.up=p?0:clamp(R.t/(d*.55),0,1);b.sw=p?1:Math.max(0,(b.sw||0)-g*3);if(p&&!R.go){R.go=1;snd.play('sweep');b.sq=1}}
 return true
}
// 届いた瞬間の判定
function bgHit(W){
 const b=boss;if(!bgOn(b)||b.hold||!b.tg||!(b.tg.eta<=.03))return;const R=b.tg,X=A.x+4,Y=A.y-54
 const L=W.find(l=>!l.ride&&l.hp!==0&&!(l===trace&&l.from)&&l.pts.some(q=>{const D=hyp(q.x-X,q.y-Y),e=Math.atan2(q.y-Y,q.x-X)-R.a;return D>28&&D<150&&Math.abs(Math.atan2(Math.sin(e),Math.cos(e)))<.62})),x=X+Math.cos(R.a)*78,y=Y+Math.sin(R.a)*78
 if(L){const ok=isJust(L);stat.guard++;shatter(L);bgSpark(b,R,x,y)
  if(ok&&!(A.atk&&(A.atk.k==='spin'||A.atk.k==='rain'||A.atk.can))){if(R.k==='mir')backs.push({t:0,p:[[b.x-cam.x,b.y],[x-cam.x,y]]});b.tg=null;b.up=0;b.kx=0;b.glow=0;counter(b);return}
  freeze=.07;shake=Math.max(shake,.6);snd.play('boss',1);buzz(25);fx.push({k:'x',x,y,t:0,d:.22,a:.7},{k:'ring',x,y,t:0,d:.25,r:130,col:'#ff9a2e'});burst(x,y,16,['#ffd24a','#ff6a57','#fff'],340,5);bgTurn(b,true);return}
 if(R.eta>-.07)return
 bgSpark(b,R,X,Y);const l0=A.life;if(!(A.dark>0))hurt();if(A.life<l0||ending){b.tg=null;b.up=0;b.mode='move';b.mt=0;return}bgTurn(b,false)
}
function bgSpark(b,R,x,y){if(R.k==='mir'){const s=bgSrc(b,R);bgRay.push({p:[...(R.n?[[b.x-cam.x,b.y]]:[]),[s.x-cam.x,mid(s)],[x-cam.x,y]],t:T});snd.play('beam')}if(R.k==='exe')bgRay.push({cut:1,t:T,n:R.n})}
function bgTurn(b,block){
 const R=b.tg;if(++R.n>=TRG.n){b.tg=null;b.up=0;b.mode='move';b.mt=0;return}
 R.t=0;R.go=0;R.a=null;R.eta=BG_T[R.k][R.n];R.r0=1;snd.play(R.k==='bell'?'ping':'warn');if(R.k==='exe'){b.kx=block?70:20;b.sq=1}if(R.k==='mir'){const s=bgSrc(b,R);fx.push({k:'ring',x:s.x,y:s.y,t:0,d:.3,r:120,col:'#7fe3ff'})}
}
function bgArt(b){
 bgRay=bgRay.filter(q=>T-q.t<.24)
 for(const q of bgRay){const k=1-(T-q.t)/.24;if(q.cut){crescent(A.x+70,A.y-62,120+q.n*14,-1.3,1.15*(1.4-k)+.2,k,['#12060c','#ff2a3a','#fff']);continue}c.beginPath();q.p.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]+cam.x,p[1]));strokes([[INKC,30*k],['#ff2a3a',22*k],['#ffb09a',12*k],['#fff',6*k]])}
 const R=b.tg;if(!bgOn(b)||!R||b.hold||R.a==null)return;const X=A.x+4,Y=A.y-54,e=R.eta,s=bgSrc(b,R),cx=Math.cos(R.a),cy=Math.sin(R.a),D=hyp(s.x-X,mid(s)-Y),pt=q=>[X+cx*(78+q),Y+cy*(78+q)],now=e<JUST,lk=e<.22
 const beam=(P,w)=>{c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));strokes([[INKC,w+4],[lk?'#fff':'#ff2a3a',w]])}
 if(R.k==='twin'){if(!R.go){c.save();c.globalAlpha=.45+.4*Math.min(1,R.t*2);beam([[s.x,mid(s)],[X,Y]],4);c.restore();c.beginPath();c.arc(s.x,s.y,34+Math.max(0,e)*60,0,TAU);strokes([[INKC,8],['#ff2a3a',4]])}
  else{const q=Math.max(0,e)/BGS.fly*Math.max(40,D-78),[x,y]=pt(q);c.save();c.translate(x,y);c.rotate(R.a+Math.PI);for(const [z,col] of [[1.25,INKC],[1,R.n&1?'#d58ae0':'#7fe3ff'],[.5,'#fff']]){c.fillStyle=col;c.beginPath();c.moveTo(30*z,0);c.lineTo(-6,-17*z);c.lineTo(-4,-6*z);c.lineTo(-96*z,-3*z);c.lineTo(-96*z,3*z);c.lineTo(-4,6*z);c.lineTo(-6,17*z);c.closePath();c.fill()}c.restore()}}
 if(R.k==='bell'){const d=BG_T.bell[R.n],full=Math.max(60,D-78),u=R.n?(R.t<d*.5?1-R.t/(d*.5):1-e/(d*.5)):1-e/BGS.ring;if(R.n||R.go){const r=26+(full-26)*clamp(u,0,1.1),back=R.n&&!R.go;c.beginPath();c.arc(b.x,mid(b),r,0,TAU);strokes([[INKC,19],[back?'#dfab36':'#ff2a3a',14],[back?'#ffd24a':'#ffb09a',6],['#fff',2.6]])}}
 if(R.k==='mir'){c.save();c.globalAlpha=.5+.4*Math.min(1,R.t*2);beam([...(R.n?[[b.x,b.y]]:[]),[s.x,mid(s)],[X,Y]],lk?7:3.5);c.restore();if(R.n){c.save();c.translate(s.x,s.y);c.rotate(R.a);for(const [z,col] of [[1.2,INKC],[1,'#dfab36'],[.78,'#7fe3ff'],[.36,'#fff']]){c.fillStyle=col;c.beginPath();c.ellipse(0,0,13*z,40*z,0,0,TAU);c.fill()}c.restore()}}
 if(R.k==='exe'&&e>.1){c.fillStyle='rgba(255,42,58,'+(.14+.1*Math.sin(T*26))+')';c.beginPath();c.moveTo(b.x-30,b.y-120);c.quadraticCurveTo(X-30,Y-120,X-46,Y+50);c.lineTo(b.x-30,-4);c.closePath();c.fill()}
 c.beginPath();c.arc(X,Y,78,0,TAU);strokes([[INKC,5],['#fff',2.5]]);c.beginPath();c.arc(X,Y,78+Math.max(0,e)*150,0,TAU);strokes([[INKC,now?13:9],[now?'#ffd24a':'#ff2a3a',now?9:5]]);{const [x,y]=pt(0);justMark(x,y,R.a+Math.PI/2,e)}
}
