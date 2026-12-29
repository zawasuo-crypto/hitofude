const BGM={}
// 効果音とBGM。音源ファイルなしで合成する（オリジナル）
const snd=(()=>{
 let ac,master,bus,sfx,on=true,form=0,noise
 try{on=localStorage.getItem('dzSound')!=='off'}catch{}
 const hz=m=>440*2**((m-69)/12)
 // 電話や通知などで端末に音を止められた時の戻し。指を離した時に再開し、だめなら音の出口を作り直す
 let tried=0
 function revive(){
  if(!on||!ac)return;if(ac.state==='running'){tried=0;return}
  const now=performance.now();if(tried&&now-tried>500){tried=0;const old=ac;if(src){hold()}ac=null;try{old.close()}catch{};wake();if(want)start();return}
  if(!tried)tried=now;try{ac.resume()}catch{}
 }
 function wake(){
  if(!on)return
  try{
   if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});master=ac.createDynamicsCompressor();master.connect(ac.destination);bus=ac.createBiquadFilter();bus.type='lowpass';bus.frequency.value=9000;bus.connect(master)
    noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
    // 効果音の出口。広い聖堂のような響きを薄く足す
    sfx=ac.createGain();sfx.gain.value=.85;sfx.connect(master);const N=Math.floor(ac.sampleRate*1.3),ir=ac.createBuffer(2,N,ac.sampleRate);for(let q=0;q<2;q++){const e=ir.getChannelData(q);let lp=0;for(let i=0;i<N;i++){const u=i/N,k=.75-.6*u;lp+=((Math.random()*2-1)-lp)*k;e[i]=i<ac.sampleRate*.012?0:lp*(1-u)**3.2}}
    const cv=ac.createConvolver(),send=ac.createGain(),hp=ac.createBiquadFilter();cv.buffer=ir;send.gain.value=.3;hp.type='highpass';hp.frequency.value=260;sfx.connect(send).connect(hp).connect(cv).connect(master)}
   if(ac.state!=='running')ac.resume();load()
  }catch{}
 }
 const ok=()=>on&&ac&&ac.state==='running'
 function tone(a,b,len,vol,type='sine',t=ac.currentTime,out=sfx,att=.004){
  const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+len)
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.02)
 }
 // 風切りや破裂の音。to があれば、高さを滑らせる
 function hiss(len,vol,freq,type='lowpass',t=ac.currentTime,to=0,pan=0,att=0){
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;f.type=type;f.frequency.setValueAtTime(freq,t);if(to)f.frequency.exponentialRampToValueAtTime(to,t+len*.85)
  if(att){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+att)}else g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(f).connect(g);let o=g;if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.setValueAtTime(-pan,t);p.pan.linearRampToValueAtTime(pan,t+len);g.connect(p);o=p}o.connect(sfx);s.start(t,Math.random()*(2-Math.min(1.9,len+.05)));s.stop(t+len+.02)
 }
 // 刃の響き（整数倍でない倍音を重ねる）と、腹に来る低音
 const metal=(f,len,vol,t=ac.currentTime)=>[1,1.51,2.23,2.94].forEach((m,i)=>tone(f*m*1.01,f*m,len*(1-i*.17),vol/(1+i*.7),i?'sine':'triangle',t,sfx,.002))
 const boom=(vol,len=.6,t=ac.currentTime,f=150)=>{tone(f,28,len,vol,'sine',t);tone(f*2.2,40,len*.35,vol*.4,'triangle',t);hiss(len*.7,vol*.5,1500,'lowpass',t,120)}
 const SC=[0,2,3,5,7,8,10],up=n=>74+SC[n%7]+12*Math.floor(n/7) // つなぐほど上がる音階
 const fx={
  mark(n){const f=hz(up(Math.min(n,14)));tone(f,f,.42,.15,'triangle');tone(f*2,f*2,.3,.06);tone(f*3.01,f*3,.16,.03);tone(f*1.5,f*1.5,.3,.05,'triangle',ac.currentTime+.03)},
  aim(){tone(hz(62),hz(74),.18,.16,'triangle');hiss(.16,.12,1800,'bandpass',ac.currentTime,6000)},
  lock(n){const t=ac.currentTime;hiss(.4,.16,500,'bandpass',t,5200,.5);for(let i=0;i<=n;i++){const q=t+.06+i*.07;tone(2100+i*130,2100+i*130,.06,.1,'square',q);tone(1050+i*65,1050+i*65,.08,.08,'triangle',q)}metal(1900,.4,.06,t+.1+n*.07)},
  warp(){hiss(.13,.2,1400,'highpass',ac.currentTime,8000,.7);tone(300,1700,.09,.06,'triangle')},
  say(){const t=ac.currentTime;tone(98,82,.5,.22,'triangle',t);tone(hz(50),hz(50),.6,.07,'sawtooth',t);tone(hz(56),hz(56),.6,.05,'sawtooth',t+.02);for(let i=0;i<14;i++)tone(190+(i*37%5)*14,150,.04,.05,'square',t+.03+i*.024)},
  saw(n){const t=ac.currentTime;if(n){hiss(.07,.34,3400+Math.random()*1800,'bandpass',t);tone(180+Math.random()*60,150,.07,.13,'sawtooth',t)}else{hiss(.5,.2,1800,'bandpass',t,5200);tone(110,420,.5,.09,'sawtooth',t)}},
  rust(){const t=ac.currentTime;for(let i=0;i<5;i++)metal(420-i*45,.12,.1,t+i*.055);tone(300,90,.5,.16,'square',t)},
  beam(){const t=ac.currentTime;tone(2400,180,.32,.2,'sawtooth',t);tone(3600,900,.2,.09,'square',t);hiss(.28,.4,5200,'bandpass',t,1200,.6)},
  bell(n){const t=ac.currentTime,f=n===0?98:n===1?196:147,v=n?.09:.17;[[1,1],[2,.7],[2.4,.5],[3,.35],[4.2,.22],[5.4,.14]].forEach(([k,q],i)=>tone(f*k,f*k*.998,(n?1.1:2)/(1+i*.35),v*q,'sine',t));metal(f*9,.12,n?.03:.06)},
  type(w){const f={'天の声':150,'門番':95,'13':210,'福引係':520,'福音の鐘':120,'鏡の使徒':330,'処刑人':105,'天の目':300,'右の射手':640,'左の射手':560}[w]||420;tone(f,f*.96,.045,w==='天の声'||w==='門番'?.12:.06,w==='門番'?'sawtooth':'triangle')},
  fuku(k){const t=ac.currentTime;if(k==='spin'){for(let i=0;i<22;i++)hiss(.045,.2+(i*7%5)*.03,1500+(i*37%9)*190,'bandpass',t+i*.05);[1.17,1.36,1.5].forEach((d,i)=>tone(1500-i*90,1420-i*90,.09,.2-i*.05,'triangle',t+d))}
   if(k==='win'){for(let i=0;i<14;i++){metal(2093+(i&1)*180,.35,.09,t+i*.075)}[72,76,79,84].forEach((m,i)=>tone(hz(m),hz(m),.4,.09,'square',t+i*.08))}
   // エンディング：鼻歌、足音、斧を出す音、斬撃
   if(k==='loom')for(let i=0;i<4;i++){tone(120,40,.16,.34,'sine',t+.4+i*.3);hiss(.07,.12,700,'lowpass',t+.4+i*.3)}
   if(k==='yo')tone(520,1150,.14,.13,'square',t)
   if(k==='gift'){hiss(.3,.36,700,'bandpass',t+.16,4200,.4);metal(1500,.5,.08,t+.3);boom(.9,.8,t+.62,150);metal(760,1.1,.12,t+.62)}
   if(k==='gulp')for(let i=0;i<10;i++)tone(i&1?300:250,240,.04,.07,'square',t+.1+i*.07)
   if(k==='chop'){hiss(.5,.12,300,'bandpass',t,1500,0,.3);hiss(.2,.6,1200,'bandpass',t+.7,7000,.6);boom(.95,.9,t+.8,200);metal(1700,1.1,.13,t+.8);hiss(.4,.4,6000,'bandpass',t+.8,900)}
   if(k==='thanks')[62,66,69,74,78,81].forEach((m,i)=>tone(hz(m),hz(m),1.8,.09,'triangle',t+.3+i*.14))
   if(k==='back'){metal(1320,.35,.11,t);metal(2640,.22,.06,t);tone(520,1750,.13,.13,'square',t+.02);hiss(.12,.14,2600,'bandpass',t,6500,.8)}
   if(k==='shiver'){hiss(.18,.3,5200,'bandpass',t+.6,1100);boom(.7,.75,t+.62,150);metal(1960,.7,.07,t+.62);for(let i=0;i<12;i++)tone(i&1?620:540,i&1?600:520,.04,.06,'square',t+.68+i*.06);for(const d of [1.42,2.22,3.02]){tone(82,40,.14,.42,'sine',t+d);tone(66,34,.18,.3,'sine',t+d+.2)}}
   if(k==='sing')[[67,.3],[71,.28],[73.6,.5],[70.5,.26],[74.4,.7]].reduce((d,[m,l])=>{for(let i=0;i<l/.06;i++){const v=m+Math.sin(i*1.9)*.55;tone(hz(v),hz(v+.3),.085,.13,'sawtooth',t+d+i*.06);tone(hz(v)*2,hz(v)*2,.08,.05,'triangle',t+d+i*.06)}return d+l},0)
   if(k==='dream')[76,79,83,86,88,91].forEach((m,i)=>tone(hz(m),hz(m),.7,.07,'triangle',t+i*.075));if(k==='no'||k==='go'||k==='home')tone(420,980,.13,.12,'square',t)
   if(k==='rage'){boom(.8,.8,t,190);hiss(.5,.4,900,'bandpass',t,4200,.6);tone(140,520,.42,.2,'sawtooth',t);for(const m of [38,44,50])tone(hz(m),hz(m),.9,.1,'sawtooth',t+.05)}if(k==='stop'){tone(1900,1880,.07,.14,'square',t);hiss(.12,.3,2600,'bandpass',t,900)}if(k==='walk')for(let i=0;i<4;i++)tone(150,80,.05,.16,'triangle',t+i*.18);
   if(k==='dash'||k==='off')for(let i=0;i<(k==='off'?7:5);i++)tone(170,80,.05,.16,'triangle',t+i*.11);
   if(k==='run'){hiss(.7,.34,900,'bandpass',t,3600,.8);for(let i=0;i<8;i++)tone(170,80,.05,.2,'triangle',t+i*.075)}if(k==='trap'){tone(hz(50),hz(49),1.4,.22,'sawtooth',t);tone(hz(56),hz(55),1.4,.14,'sawtooth',t);metal(1760,1.6,.07,t+.1)}},
  slash(n){hiss(.22,.4,7000,'bandpass',ac.currentTime,1500,.4);tone(1500,260,.16,.12,'sawtooth');metal(1700,.3,.05)},
  cut(n){const f=hz(up(Math.min(n,14))),t=ac.currentTime;hiss(.13,.34,7600,'bandpass',t,1900);hiss(.05,.22,5200,'highpass',t);tone(f,f*1.01,.24,.1,'square');tone(f*2,f*2,.3,.035,'sine',t+.01);tone(190,46,.13,.34);if(n>3)metal(1300+n*70,.26,.035)},
  boss(n){const t=ac.currentTime;boom(.5+n*.05,.4+n*.06);hiss(.06,.4,3000,'highpass',t);for(let i=0;i<Math.min(6,2+n);i++){const m=hz(50+[0,7,12,15,19,24][i]);tone(m,m,.55+n*.05,.07,'sawtooth',t+i*.015)}if(n>3)metal(760,.8,.07)},
  heel(){const t=ac.currentTime;hiss(.05,.6,2600,'highpass',t);boom(.85,.7,t,210);tone(900,70,.12,.3,'square',t);metal(980,.7,.09,t);hiss(.5,.3,2600,'bandpass',t+.05,280,.3)},
  slam(){const t=ac.currentTime;metal(1480,1.5,.13,t);metal(2230,1.1,.07,t+.02);hiss(.1,.5,5200,'highpass',t);hiss(.35,.45,8000,'bandpass',t,900,.8);boom(.95,1.1,t+.07,190);boom(.4,.6,t+.2,90);for(const [i,m] of [38,45,50,53,57,62].entries())tone(hz(m),hz(m),1.3,.075,'sawtooth',t+.07+i*.008);hiss(1.1,.16,900,'lowpass',t+.25,160)},
  vortex(){const t=ac.currentTime;hiss(1.15,.34,260,'bandpass',t,2600,.9,.25);hiss(1.1,.2,900,'bandpass',t+.05,5200,-.9,.3);tone(48,130,1.1,.26,'sawtooth',t,sfx,.3);tone(hz(50),hz(62),1.1,.07,'triangle',t,sfx,.3)},
  launch(){const t=ac.currentTime;boom(.75,.6,t,170);hiss(.6,.4,500,'bandpass',t,6500,.5);tone(110,900,.4,.14,'sawtooth',t);metal(1250,.8,.09,t+.02);[62,69,74,81].forEach((m,i)=>tone(hz(m),hz(m),.4,.06,'square',t+.04+i*.045))},
  bang(u){const t=ac.currentTime,n=Math.round(u*6);boom(.4+u*.55,.4+u*.8,t,130+u*60);hiss(.06,.3+u*.25,3200,'highpass',t);for(let i=0;i<n;i++){hiss(.22,.26,2600-i*180,'lowpass',t+.07+i*.06,200,i%2?.6:-.6);tone(130-i*8,36,.24,.26,'sine',t+.07+i*.06)}if(u>=.5){metal(1120,1.2,.1,t+.03);for(const m of [50,57,62,65,69])tone(hz(m),hz(m),1+u*.6,.06,'sawtooth',t+.04)}if(u===1)[74,77,81,86,89].forEach((m,i)=>tone(hz(m),hz(m),.7,.07,'triangle',t+.34+i*.07))},
  shot(){tone(900,160,.1,.12,'square');hiss(.06,.16,2500)},
  gun(n){const t=ac.currentTime;hiss(.03,.4,3600,'highpass',t);hiss(.11,.34,4600,'bandpass',t,900);tone(680,80,.09,.22,'square',t);tone(170,42,.14,.3,'sine',t);hiss(.24,.07,1100,'bandpass',t+.03,300)},
  scythe(n){const t=ac.currentTime;hiss(.24,.62,n?900:5200,'bandpass',t,n?5600:800,n?.6:-.6);hiss(.16,.2,n?380:900,'lowpass',t,n?900:200);tone(n?380:900,n?1500:150,.17,.13,'sawtooth',t);metal(n?2100:1750,.24,.035,t+.03)},
  blow(){const t=ac.currentTime;hiss(.5,.5,900,'bandpass',t,2300,.5,.05);hiss(.36,.2,4200,'highpass',t+.02,0,0,.05)},
  ping(){tone(2300,2100,.2,.1,'square');tone(3100,3000,.16,.07,'triangle');metal(2600,.22,.035)},
  pshu(){const t=ac.currentTime;metal(2400,.12,.09,t);hiss(.05,.5,3800,'highpass',t);hiss(.42,.4,5200,'bandpass',t+.03,8200,.5)},
  gulp(n){const t=ac.currentTime,f=150+n*16;tone(f*1.9,f*.8,.1,.42,'sine',t);tone(f*.8,f*1.7,.09,.3,'sine',t+.085);hiss(.05,.1,900,'lowpass',t);const m=[67,71,74,79,83][n-1]||83;tone(hz(m),hz(m),.16,.06,'triangle',t+.05)},
  puha(){const t=ac.currentTime;hiss(.5,.5,1500,'bandpass',t,700,.6);boom(.9,.8,t+.02,190);[67,71,74,79,83,86].forEach((m,i)=>{tone(hz(m),hz(m),.7,.07,'square',t+.03+i*.03);tone(hz(m)*2,hz(m)*2,.6,.04,'triangle',t+.03+i*.03)});metal(2093,.9,.08,t+.1)},
  cutin(){const t=ac.currentTime;hiss(.4,.36,700,'highpass',t,6000,.6);boom(.6,.5,t,140);boom(.5,.5,t+.14,120);for(const [i,m] of [38,50,57,62,69].entries())tone(hz(m),hz(m),.8,.08,'sawtooth',t+i*.012);metal(1650,.8,.07,t+.12)},
  warn(){tone(hz(50),hz(49),.5,.3,'sawtooth');tone(hz(56),hz(55),.5,.2,'sawtooth')},
  sweep(){const t=ac.currentTime;hiss(.4,.42,3800,'bandpass',t,300,.7);tone(420,50,.36,.26,'sawtooth',t);hiss(.3,.18,500,'lowpass',t)},
  parry(){const t=ac.currentTime;hiss(.05,.5,5200,'highpass',t);metal(1860,1.3,.13,t);metal(2790,.9,.06,t+.02);for(const m of [74,81,86,93,98])tone(hz(m),hz(m),1,.075,'triangle',t+.02);boom(.5,.4,t,160);hiss(.4,.26,6500,'bandpass',t+.02,1800,.6)},
  hurt(){tone(200,45,.45,.45,'sawtooth');tone(311,60,.3,.14,'square');hiss(.28,.35,1400,'lowpass',ac.currentTime,200);boom(.4,.35)},
  change(){tone(40,160,1.1,.5,'sawtooth');hiss(1,.25,500);for(const [i,m] of [50,56,62,68].entries())tone(hz(m),hz(m),1.2,.13,'sawtooth',ac.currentTime+.5+i*.05)},
  tier(h){[0,4,7,12,16].slice(0,2+h).forEach((m,i)=>tone(hz(67+h*3+m),hz(67+h*3+m),.32,.11,'square',ac.currentTime+i*.045));hiss(.4,.3,3200,'bandpass')},
  charge(n){[74,81,86].forEach((m,i)=>tone(hz(m+n*2),hz(m+n*2),.35,.1,'triangle',ac.currentTime+i*.05))},
  win(){[62,66,69,74,78,81,86].forEach((m,i)=>tone(hz(m),hz(m),1.6,.12,'triangle',ac.currentTime+.3+i*.12))},
  lose(){[62,61,58,50].forEach((m,i)=>tone(hz(m),hz(m),.7,.16,'sawtooth',ac.currentTime+i*.28))}
 }
 const gap={} // 同じ音が同時に重なって割れるのを防ぐ
 // BGM。書き出した音声を、頭の前奏だけ一度流して輪にする
 const tune={};let want=false,src=null,t0=0,pos=0;const vol=.62
 function load(){for(const i of [3,4,1,2]){if(tune[i]||load[i])continue;load[i]=1;const go=()=>{try{const q=BGM[i],b=atob(q.b64),u=new Uint8Array(b.length);for(let k=0;k<b.length;k++)u[k]=b.charCodeAt(k);ac.decodeAudioData(u.buffer,buf=>{tune[i]={buf,from:q.from,to:q.to};q.b64='';if(want&&form===i)start()},()=>{load[i]=0})}catch{}};if(BGM[i])go();else{const e=document.createElement('script');e.src='bgm'+i+'.js';e.onload=go;e.onerror=()=>{load[i]=0};document.head.append(e)}}}
 function stop(){if(!src)return;const {s,g}=src;src=null;try{g.gain.setTargetAtTime(0,ac.currentTime,.03);s.stop(ac.currentTime+.2)}catch{}}
 function start(){const q=tune[form];if(!want||!q||!ac||!on||src)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=q.buf;s.loop=true;s.loopStart=q.from;s.loopEnd=q.to;g.gain.value=vol;s.connect(g).connect(bus);s.start(ac.currentTime+.03,pos);t0=ac.currentTime+.03-pos;src={s,g}}
 function hold(){const q=tune[form];if(src&&q){pos=ac.currentTime-t0;if(pos>q.to)pos=q.from+(pos-q.from)%(q.to-q.from);pos=Math.max(0,pos)}stop()}
 for(const n of ['pointerup','touchend','click'])addEventListener(n,revive,true)
 return{wake,play(n,...a){if(!ok())return;const t=ac.currentTime;if(t-(gap[n]??-1)<.028)return;gap[n]=t;try{fx[n](...a)}catch{}},
fade(d){want=false;if(!src)return;const {s,g}=src;src=null;pos=0;try{g.gain.setTargetAtTime(0,ac.currentTime,d/3.5);s.stop(ac.currentTime+d+.6)}catch{}},music(v){want=v;if(v)start();else hold()},form(v){if(form!==v||!src){stop();pos=0;form=v;start()}else if(!want)pos=0},slow(v){if(ac)bus.frequency.setTargetAtTime(v?650:9000,ac.currentTime,.06)},
  toggle(){on=!on;try{localStorage.setItem('dzSound',on?'on':'off')}catch{};if(!on&&ac)ac.suspend();else wake()},get on(){return on}}
})()
