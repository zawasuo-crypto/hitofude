// 練習。13は画面の向こうの「相棒」に話しかけているつもりで、線を引いているのはファースト
const TIPS=['弾の前に、線を引け','刃が目の前に来たら、短い線','13の足元から、右上へ長くなぞれ','敵から13へ、線を引け','ぶつかる寸前に、短い線','○ ∨ W Z のどれかを描け']
// 「練習をとばす」に敵が重ならない高さ
const tutTop=()=>VH*.68-((parseFloat(getComputedStyle($('tskip')).top)||12)+46)*VW/innerWidth-100
const tutEye=(u,h)=>{h=Math.min(h,tutTop());const f={k:'eye',x:cam.x+VW+60,y:-h,hp:99,p:'aim',u,h,t:0,a:0,n:0,cd:9,on:true};foes.push(f);return f}
const tutSay=(k,then)=>tell([k],()=>{setState('play');then()})
const tutKeep=()=>{seen.add('tut');try{localStorage.setItem('dzStory2',JSON.stringify([...seen]))}catch{}}
function tutStart(back){
 TUT={n:-1,st:'talk',t:0,back};snd.form(1);snd.music(true);A.blk=1;$('tskip').classList.add('on')
 tutSay('t0',()=>{A.blk=0;tutNext()})
}
function tutNext(){
 const U=TUT;if(!U)return;if(++U.n>=6){U.st='talk';A.blk=1;tutSay('t9',tutEnd);return}
 U.st='pre';U.t=0;U.rode=false;U.shot=false;U.gap=0;foes=[];balls=[];lows=[];lines=[];duty=null;pow=0;ink=INK;U.sp=stat.sp;U.just=stat.just||0;U.guard=stat.guard
 if(U.n<2)U.f=tutEye(.84,150);if(U.n===2)U.f=tutEye(.74,210);if(U.n===3)U.f=tutEye(.8,320);if(U.n===4){U.f=tutEye(.84,190);U.fl=0}if(U.n===5)tutPack()
}
function tutPack(){for(let i=0;i<5;i++)foes.push({k:'soul',x:cam.x+VW*1.04+i*46,y:-60-(i%3)*60,hp:1,t:i,a:0,n:0,cd:9,on:true});if(!foes.some(f=>f.k==='eye'))tutEye(.8,260).hp=HP.eye}
const tutFire=f=>fan(f.x,f.y,Math.atan2(A.y-54-f.y,A.x+4-f.x),3,.26,165,0)
function tutTry(){const U=TUT;if(!U)return;U.st='try';U.t=0;tip('練習'+(U.n+1)+'／6　'+TIPS[U.n],999)}
function tutDone(){const U=TUT;U.st='ok';U.t=0;tip('');if(U.f&&!U.f.dead)U.f.hp=Math.min(U.f.hp,HP.eye)}
function tutStep(dt){
 const U=TUT;if(state!=='play'||cut)return;U.t+=dt;ink=Math.min(INK,ink+(trace&&trace.move||A.atk&&A.atk.k==='wire'?0:260*dt));A.life=LIFE
 for(const w of lows)if(!w.tu){w.tu=1;w.v*=.7}
 if(U.st!=='ok'){pow=U.n===5?POW:0;if(U.n<5&&(!foes.includes(U.f)||U.f.dead))U.f=tutEye(.84,[150,150,210,320,190][U.n]);if(U.n<5)U.f.hp=99}
 const calmNow=A.mode==='ground'&&!A.atk&&!trace&&!cut&&!lows.some(w=>w.back)
 if(U.st==='pre'){
  if(U.n===0){if(!U.shot&&U.t>1.1){U.shot=true;tutFire(U.f);U.t=0}else if(U.shot&&U.t>.4)tutSay('t1',tutTry)}
  else if(U.n===1){if(!U.shot&&U.t>1.1){U.shot=true;duty=U.f;U.f.low={t:0};snd.play('warn');U.t=0}else if(U.shot&&U.t>.4)tutSay('t2',tutTry)}
  else if(U.n===4){if(!U.shot&&U.t>1.1){U.shot=true;tutRush()}else if(U.shot&&U.t>.4)tutSay('t5',tutTry)}
  else if(U.t>.9&&calmNow)tutSay('t'+(U.n+1),tutTry)
 }else if(U.st==='try'){
  if(U.n===0){if(stat.guard>U.guard)tutDone();else if(!balls.length){U.gap+=dt;if(U.gap>.9){U.gap=0;tutFire(U.f)}}}
  if(U.n===1){if((stat.just||0)>U.just)tutDone();else if(!lows.length&&!U.f.low){U.gap+=dt;if(U.gap>.8){U.gap=0;duty=U.f;U.f.low={t:0};snd.play('warn')}}}
  if(U.n===2){if(A.mode==='line')U.rode=true;else if(U.rode&&A.mode==='ground')tutDone()}
  if(U.n===3||U.n===4){const f=U.f,K=A.atk;if(K&&K.k==='wire'&&K.ph===5){tutDone();return}
   if(U.n===4){if(f.lift&&f.hang>0){f.hang=Math.max(f.hang,.6)/*引くまで落ちてこない*/;if(!U.fl&&!A.atk&&!trace){U.fl=1;tip('');tutSay('t5f',()=>tip('練習5／6　浮いた敵から13へ線',999))}}
    else if(!f.rush&&!busy(f)&&!A.atk){U.gap+=dt;if(U.fl){U.fl=0;tip('練習5／6　'+TIPS[4],999)}if(U.gap>.8){U.gap=0;tutRush()}}}}
  if(U.n===5){if(stat.sp>U.sp)tutDone();else if(foes.length<3)tutPack()}
 }else if(U.st==='ok'&&(U.t>(U.n===5?2:U.n>2?1.3:1)&&calmNow||U.t>9))tutSay('t'+(U.n+1)+'b',tutNext)
}
// 刃が目の前に来たら、線を引く間だけ時間をゆるめる
const tutEta=()=>{const w=lows.find(w=>!w.back);return w?(w.x-A.x-LOW.at)/w.v:9}
const tutRush=()=>{const U=TUT;duty=U.f;U.f.soft=0;U.f.rush={st:'aim',t:0};snd.play('warn');U.t=0},rushEta=()=>TUT.n===4&&TUT.f&&TUT.f.rush&&TUT.f.rush.st==='fly'?TUT.f.rush.eta??9:9
const tutRate=()=>TUT.st==='try'&&!trace&&rushEta()<.3&&rushEta()>-.05?.3:TUT.st==='try'&&TUT.n===1&&!trace&&tutEta()<.42&&tutEta()>-.05?.3:1
function tutEnd(){
 const U=TUT;if(!U)return;const back=U.back;TUT=null;tutKeep();$('tskip').classList.remove('on');tip('');A.blk=0;endTrace(true);trace=null;pid=null
 if(back){toTitle();return}
 pow=0;foes=[];balls=[];lows=[];lines=[];duty=null;stat={kill:0,hurt:0,sp:0,fall:0,guard:0};time=0;wi=-1;wt=0;ink=INK;A.life=LIFE;A.dark=0;A.safe=1;jReset();call('導け','#ffe39a')
}
// 線のお手本
function tutArt(){
 const U=TUT;if(U.st!=='try'||trace&&trace.move||cut||state!=='play')return
 const dots=(p,on,close)=>{const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const all=L[L.length-1],pt=d=>{let i=1;while(i<L.length-1&&L[i]<d)i++;const k=(d-L[i-1])/(L[i]-L[i-1]||1);return[mix(p[i-1][0],p[i][0],k),mix(p[i-1][1],p[i][1],k)]}
  for(let d=0;d<=all;d+=15){const [x,y]=pt(d),r=on?7:5;c.fillStyle=INKC;c.fillRect(x-r-2,y-r-2,r*2+4,r*2+4);c.fillStyle=on?'#ffd24a':'#fff8f4';c.fillRect(x-r,y-r,r*2,r*2)}
  const [x,y]=pt(all*Math.min(1,(T*.85%1.25)));c.beginPath();c.arc(x,y,15,0,TAU);strokes([[INKC,9],['#ffd24a',4.5]]);c.fillStyle='#fff';c.beginPath();c.arc(x,y,7,0,TAU);c.fill()}
 const line=a=>dots(a,true)
 if(U.n===0)line([[A.x+92,-150],[A.x+92,-12]])
 if(U.n===1&&tutEta()<.5&&tutEta()>-.05){line([[A.x+LOW.at,-76],[A.x+LOW.at,-6]]);txt('今だ！',A.x+LOW.at,-104,34,'#ffe672')}
 if(U.n===2&&A.mode==='ground'&&!A.atk)line([[A.x+5,-22],[A.x+60,-78],[A.x+130,-190]])
 const f=U.f,pull=()=>line([[f.x,mid(f)],[A.x+4,A.y-54]]);if(U.n===3&&A.mode==='ground'&&!A.atk&&!busy(f)&&f.x<cam.x+VW)pull()
 if(U.n===4){if(f.lift&&f.hang>0&&!A.atk)pull();else if(rushEta()<.34){const a=Math.atan2(mid(f)-A.y+54,f.x-A.x-4),X=A.x+4+Math.cos(a)*78,Y=A.y-54+Math.sin(a)*78,u=Math.sin(a)*34,v=Math.cos(a)*34;line([[X+u,Y-v],[X-u,Y+v]]);txt('今だ！',X,Y-62,34,'#ffe672')}}
 if(U.n===5){const X=cam.x+VW/2,Y=cam.y+VH*.27,R=62,k=Math.floor(T/1.6)%4;line(k===0?Array.from({length:25},(_,i)=>[X+Math.sin(i/24*TAU)*R,Y-Math.cos(i/24*TAU)*R]):k===1?[[X-R,Y-R*.9],[X,Y+R*.9],[X+R,Y-R*.9]]:k===2?[[X-R*1.15,Y-R*.8],[X-R*.6,Y+R*.8],[X,Y-R*.35],[X+R*.6,Y+R*.8],[X+R*1.15,Y-R*.8]]:[[X-R,Y-R*.9],[X+R,Y-R*.9],[X-R,Y+R*.9],[X+R,Y+R*.9]])}
}
// 「ゲージを七割食うから」と言っている間、線のゲージを大きくして光らせ、七割減る様子を繰り返し見せる
let cueT=0
function gaugeCue(X){
 const s=story,i=s&&s.k==='t4b'?s.text.indexOf('ゲージ'):-1;if(i<0||s.n<=i){cueT=0;return}
 cueT+=DT;const t=cueT%2.2,W=170,H=9,z=1+.4*ease(clamp(cueT/.2,0,1)),k=WIRE.ink/INK,u=ease(clamp((t-.75)/.4,0,1)),v=1-k*u,p=.5+.5*Math.sin(cueT*9)
 c.save();c.translate(X-2,44);c.scale(z,z);c.fillStyle='#ffd24a';c.globalAlpha=.25+.3*p;c.fillRect(-8,-8,W+20,H+20);c.globalAlpha=1;c.fillStyle=INKC;c.fillRect(-4,-4,W+12,H+12);c.fillStyle=p>.5?'#fff':'#ffd24a';c.fillRect(-2,-2,W+8,H+8);c.fillStyle=INKC;c.fillRect(0,0,W+4,H+4)
 c.fillStyle='#ffc53a';c.fillRect(2,2,W*v,H);c.fillStyle='#fff3b8';c.fillRect(2,2,W*v,3)
 if(t<.75){c.fillStyle=Math.sin(cueT*22)>0?'#ff4246':'#ffb09a';c.fillRect(2+W*(1-k),2,W*k,H)}else if(u<1){c.fillStyle='#fff';c.fillRect(2+W*v-3,0,6,H+4)}
 c.restore()
}
$('tskip').onclick=()=>{if(TUT)tutEnd()}
$('drill').onclick=()=>{snd.wake();pow=0;reset();tutStart(true)}
