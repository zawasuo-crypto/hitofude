// 練習。13は画面の向こうの「相棒」に話しかけているつもりで、線を引いているのはファースト
const TIPS=['弾の前に、線を引け','刃が目の前に来たら、短い線','13の足元から、右上へ長くなぞれ','○ ∨ W Z のどれかを描け']
const tutEye=(u,h)=>{const f={k:'eye',x:cam.x+VW+60,y:-h,hp:99,p:'aim',u,h,t:0,a:0,n:0,cd:9,on:true};foes.push(f);return f}
const tutSay=(k,then)=>tell([k],()=>{setState('play');then()})
const tutKeep=()=>{seen.add('tut');try{localStorage.setItem('dzStory2',JSON.stringify([...seen]))}catch{}}
function tutStart(back){
 TUT={n:-1,st:'talk',t:0,back};snd.form(1);snd.music(true);A.blk=1;$('tskip').classList.add('on')
 tutSay('t0',()=>{A.blk=0;tutNext()})
}
function tutNext(){
 const U=TUT;if(!U)return;if(++U.n>=4){U.st='talk';A.blk=1;tutSay('t9',tutEnd);return}
 U.st='pre';U.t=0;U.rode=false;U.shot=false;U.gap=0;foes=[];balls=[];lows=[];lines=[];duty=null;pow=0;ink=INK;U.sp=stat.sp;U.just=stat.just||0;U.guard=stat.guard
 if(U.n<2)U.f=tutEye(.84,150);if(U.n===2)U.f=tutEye(.74,210);if(U.n===3)tutPack()
}
function tutPack(){for(let i=0;i<5;i++)foes.push({k:'soul',x:cam.x+VW*1.04+i*46,y:-60-(i%3)*60,hp:1,t:i,a:0,n:0,cd:9,on:true});if(!foes.some(f=>f.k==='eye'))tutEye(.8,260).hp=HP.eye}
const tutFire=f=>fan(f.x,f.y,Math.atan2(A.y-54-f.y,A.x+4-f.x),3,.26,165,0)
function tutTry(){const U=TUT;if(!U)return;U.st='try';U.t=0;tip('練習'+(U.n+1)+'／4　'+TIPS[U.n],999)}
function tutDone(){const U=TUT;U.st='ok';U.t=0;tip('');if(U.f&&!U.f.dead)U.f.hp=Math.min(U.f.hp,HP.eye)}
function tutStep(dt){
 const U=TUT;if(state!=='play'||cut)return;U.t+=dt;ink=Math.min(INK,ink+(trace&&trace.move?0:260*dt));A.life=LIFE
 for(const w of lows)if(!w.tu){w.tu=1;w.v*=.7}
 if(U.st!=='ok'){pow=U.n===3?POW:0;if(U.n<3&&(!foes.includes(U.f)||U.f.dead))U.f=tutEye(.84,U.n===2?210:150);if(U.n<3)U.f.hp=99}
 const calmNow=A.mode==='ground'&&!A.atk&&!trace&&!cut&&!lows.some(w=>w.back)
 if(U.st==='pre'){
  if(U.n===0){if(!U.shot&&U.t>1.1){U.shot=true;tutFire(U.f);U.t=0}else if(U.shot&&U.t>.4)tutSay('t1',tutTry)}
  else if(U.n===1){if(!U.shot&&U.t>1.1){U.shot=true;duty=U.f;U.f.low={t:0};snd.play('warn');U.t=0}else if(U.shot&&U.t>.4)tutSay('t2',tutTry)}
  else if(U.t>.9&&calmNow)tutSay('t'+(U.n+1),tutTry)
 }else if(U.st==='try'){
  if(U.n===0){if(stat.guard>U.guard)tutDone();else if(!balls.length){U.gap+=dt;if(U.gap>.9){U.gap=0;tutFire(U.f)}}}
  if(U.n===1){if((stat.just||0)>U.just)tutDone();else if(!lows.length&&!U.f.low){U.gap+=dt;if(U.gap>.8){U.gap=0;duty=U.f;U.f.low={t:0};snd.play('warn')}}}
  if(U.n===2){if(A.mode==='line')U.rode=true;else if(U.rode&&A.mode==='ground')tutDone()}
  if(U.n===3){if(stat.sp>U.sp)tutDone();else if(foes.length<3)tutPack()}
 }else if(U.st==='ok'&&(U.t>(U.n===3?2:1)&&calmNow||U.t>9))tutSay('t'+(U.n+1)+'b',tutNext)
}
// 刃が目の前に来たら、線を引く間だけ時間をゆるめる
const tutEta=()=>{const w=lows.find(w=>!w.back);return w?(w.x-A.x-LOW.at)/w.v:9}
const tutRate=()=>TUT.st==='try'&&TUT.n===1&&!trace&&tutEta()<.42&&tutEta()>-.05?.3:1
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
 if(U.n===3){const X=cam.x+VW/2,Y=cam.y+VH*.27,R=62,k=Math.floor(T/1.6)%4;line(k===0?Array.from({length:25},(_,i)=>[X+Math.sin(i/24*TAU)*R,Y-Math.cos(i/24*TAU)*R]):k===1?[[X-R,Y-R*.9],[X,Y+R*.9],[X+R,Y-R*.9]]:k===2?[[X-R*1.15,Y-R*.8],[X-R*.6,Y+R*.8],[X,Y-R*.35],[X+R*.6,Y+R*.8],[X+R*1.15,Y-R*.8]]:[[X-R,Y-R*.9],[X+R,Y-R*.9],[X-R,Y+R*.9],[X+R,Y+R*.9]])}
}
$('tskip').onclick=()=>{if(TUT)tutEnd()}
$('drill').onclick=()=>{snd.wake();pow=0;reset();tutStart(true)}
