// 五つ目のステージ：処刑場。鋸は盾を削り、当たると線のゲージの回復が鈍る。処刑人は大斧とギロチンで攻める
const WAVE5=[
 {tip:'鋸は盾を削る。寸前の短い線で弾き返せ',f:[W1('saw',1.08,190,.82)]},
 {tip:'鋸に当たると、線のゲージの回復が遅くなる',f:[W1('saw',1.08,170,.84),W1('eye',.62,350,'aim'),...swarm(4)]},
 {low:1,f:[W1('eye',.86,190,'fan'),W1('saw',1.08,330,.6),W1('knight',1.1,0),W1('knight',1.35,0)]},
 {pow:1,f:[W1('eye',.86,150,'toll'),W1('eye',.12,390,'bow'),W1('saw',1.08,320,.7),...swarm(6,60,70)]},
 {low:1,f:[W1('eye',.78,280,'big',{big:1}),W1('saw',1.08,420,.45),W1('saw',1.3,180,.86),W1('knight',1.2,0)]},
 {pow:1,f:[W1('eye',.86,150,'beam'),W1('eye',.5,430,'rain'),W1('saw',1.08,330,.68),W1('saw',1.3,200,.85),...swarm(4,60,90)]},
 {pow:3,f:[W1('eye',.78,300,'big',{big:1}),W1('eye',.86,150,'toll'),W1('eye',.12,400,'beam'),W1('saw',1.08,420,.5),W1('saw',1.3,220,.7),W1('knight',1.1,0),...swarm(5,60,80)]}
]
HP.saw=6
const SAW={wait:1.15/*止まって回る秒*/,v:380,bite:.065/*耐久を1削る間隔*/},RUST={time:6/*秒*/,k:.3/*回復の速さ*/}
const EXE={order:['cleave','guil','saws','low','ram','guil','cleave','saws','ram'],fall:780,top:155/*刃が待つ高さ*/,lane:.8,v:470,
 guil:[.35,1.15,1.65,2.6],cleave:[[.85,2.35],[1.5,2.15],[.85,1.5]],rage:[[.8,2.2,2.8],[1.4,1.95,2.9],[.8,1.35,2.6]]}
let axes=[]
// 弾き返した鋸は、ボスがいればボスへ、いなければ本人を蹴り飛ばす
function sawStep(f,g,bx,by,W){
 f.x+=cam.d;f.sp=(f.sp||0)+g*(f.st==='go'?26:8+Math.min(1,(f.w||0)/SAW.wait)*20)
 if(f.st==='out'){f.x+=Math.cos(f.a)*SAW.v*g;f.y+=Math.sin(f.a)*SAW.v*g;if(f.x<cam.x-70||f.y>40||f.y<cam.y-80)f.dead=1;return}
 if(f.st!=='go'){const k=1-Math.exp(-g*3);f.x+=(cam.x+f.p*VW-f.x)*k;f.y+=(-f.h+Math.sin(f.t*3)*10-f.y)*k;if(f.x>cam.x+VW-20)return;f.w=(f.w||0)+g;if(f.w>SAW.wait-.45&&!f.cry){f.cry=1;snd.play('saw',0)}if(f.w>SAW.wait){f.st='go';f.a=Math.atan2(by-f.y,bx-f.x);f.v=120}}
 else{
  const L=W.find(l=>!l.ride&&l.hp!==0&&!(l===trace&&l.from)&&l.pts.some((q,i)=>i&&near(f.x,f.y,l.pts[i-1],q)[0]<30))
  if(L){
   if(isJust(L)){shatter(L);stat.guard++;f.st='in';f.w=-.6;f.kb=boss?0:260;if(boss&&!boss.dead){f.dead=1;burst(f.x,f.y,18,['#cdd6f4','#ffd24a','#fff'],360,6);tollBack({f:boss},f.x,f.y)}else tollBack({f},f.x,f.y);return}
   f.v=60;f.bite=(f.bite||0)-g;kick(L,f.x,f.y,rnd(-160,160),rnd(-160,160));shake=Math.max(shake,.16)
   if(f.bite<=0){f.bite=SAW.bite;L.hp=(L.hp??4)-1;stat.guard++;const a=f.a+Math.PI;for(let i=0;i<4;i++)parts.push({x:f.x+rnd(-8,8),y:f.y+rnd(-8,8),vx:Math.cos(a+rnd(-.9,.9))*rnd(160,420),vy:Math.sin(a+rnd(-.9,.9))*rnd(160,420),r:rnd(3,6),col:['#fff','#ffd24a','#ff9a2e'][i%3],t:0,life:.35});snd.play('saw',1);if(L.hp<=0)shatter(L)}
   return}
  f.v=Math.min(SAW.v,f.v+g*900);const w=Math.atan2(by-f.y,bx-f.x),d=Math.atan2(Math.sin(w-f.a),Math.cos(w-f.a));f.a+=clamp(d,-g*2.4,g*2.4);f.x+=Math.cos(f.a)*f.v*g;f.y+=Math.sin(f.a)*f.v*g}
 if(!(f.soft>0)&&hyp(f.x-bx,(f.y-by)*.8)<38){if(A.dark>0){harm(f,9,'dark');return}if(A.safe>0)return;hurt();f.st='out';f.a=Math.PI*.96;if(!ending){A.rust=RUST.time;snd.play('rust')}}
}
function execStep(g,W){
 if(A.rust>0)A.rust-=g
 const K=A.atk;if(K&&(K.k==='counter'||K.k==='spin'||K.gun)||boss&&boss.dead||ending){axes=[];return}
 const X=A.x+4,Y=A.y-54
 for(const b of axes){b.t+=g;b.x+=cam.d
  if(b.k==='guil'){if(b.t<EXE.lane)continue;if(b.y==null){b.y=cam.y+EXE.top;snd.play('sweep')}const o=b.y;b.y+=EXE.fall*g
   if(!b.cut){const L=W.find(l=>!l.ride&&l.hp!==0&&!(l===trace&&l.from)&&l.pts.some(q=>Math.abs(q.x-b.x)<66&&q.y>o-14&&q.y<b.y+16));if(L&&axHit(b,L,b.x,b.y))continue}
   if(!b.past&&Math.abs(b.x-X)<56&&b.y>Y-34){b.past=1;if(!(A.dark>0))hurt()}
   if(b.y>=-6){b.dead=1;shake=Math.max(shake,.7);snd.play('boss',2);fx.push({k:'wave',x:b.x,y:0,t:0,d:.4},{k:'dust',x:b.x,y:0,t:0,d:.5});burst(b.x,-14,14,['#cdd6f4','#ff2a3a','#fff'],320,5)}
  }else{const o={x:b.x,y:b.y};b.x+=Math.cos(b.a)*EXE.v*g;b.y+=Math.sin(b.a)*EXE.v*g
   const L=W.find(l=>!l.ride&&l.hp!==0&&!(l===trace&&l.from)&&l.pts.some(q=>near(q.x,q.y,o,b)[0]<44));if(L&&axHit(b,L,b.x,b.y))continue
   if(!b.past&&hyp(b.x-X,(b.y-Y)*.7)<34){b.past=1;if(!(A.dark>0))hurt()}
   if(b.x<cam.x-120)b.dead=1}
 }axes=axes.filter(b=>!b.dead)
}
// 赤い刃：寸前の短い線なら打ち返し、盾なら割って進む
function axHit(b,L,x,y){const ok=isJust(L);shatter(L);stat.guard++;burst(x,y,16,ok?['#ffd24a','#fff']:['#ff2a3a','#fff'],340,5);if(!ok)return false;b.dead=1;tollBack({f:b.f},x,y);return true}
function execBoss(b,g,go,next,rage,hx,by){
 b.sw=Math.max(0,(b.sw||0)-g*3)
 if(b.mode==='guil'){go(hx,-285);const n=rage?4:3;b.up=1;if(b.k2<n&&b.mt>EXE.guil[b.k2]){const i=b.k2++;axes.push({k:'guil',x:A.x+4,t:0,f:b});if(rage||i&1)axes.push({k:'guil',x:A.x+4+VW*(i%3===1?.3:.27)+20,t:0,f:b});snd.play('mark',4)}if(b.mt>EXE.guil[n-1]+EXE.lane+.8)next();return true}
 if(b.mode==='cleave'){go(hx,by-46,4);const P=(rage?EXE.rage:EXE.cleave)[b.n%3];b.up=b.k2<P.length?clamp((b.mt-(b.k2?P[b.k2-1]+.18:.1))/.3,0,1):0;if(b.k2<P.length&&b.mt>P[b.k2]){b.k2++;b.sw=1;b.sq=1;axes.push({k:'cut',x:b.x-60,y:b.y+6,a:Math.atan2(by-b.y-6,A.x+4-b.x+60),t:0,f:b});snd.play('sweep');shake=Math.max(shake,.4)}if(b.mt>P.at(-1)+1.1)next();return true}
 if(b.mode==='saws'){go(hx,-215);b.up=.4;if(!b.k2&&b.mt>.4){b.k2=1;b.sw=1;const n=rage?3:2;for(let i=0;i<n;i++)foes.push({k:'saw',x:b.x-20,y:b.y,hp:HP.saw,t:i,on:true,p:[.72,.5,.86][i],h:[330,410,170][i]*Math.min(1,VH/800),w:-i*.55});snd.play('saw',0)}if(b.mt>2.6)next();return true}
 b.up=b.mode==='ram'||b.mode==='low'?1:0;return false
}
// ---- 絵
function sawArt(f){
 const s=f.sp||0,h=f.hit>0;c.save();c.rotate(-s);let d='';for(let i=0;i<10;i++){const a=i*TAU/10,p=(r,q)=>(Math.cos(a+q)*r).toFixed(1)+' '+(Math.sin(a+q)*r).toFixed(1);d+=(i?'L':'M')+p(25,0)+'L'+p(36,.16)+'L'+p(26,.5)}
 grp([[D(d+'Z'),h?'#fff':'#cdd6f4','#7b84ac','#fff']],2.6);for(let i=0;i<5;i++){c.rotate(TAU/5);fl('M10 -3L21 -5L18 4L10 3Z','#5d6488')}c.restore()
 grp([[ell(0,0,12,12),h?'#fff':'#8f5fb0','#3d2350','#f3b8f0']],2);fl(ell(-2,0,5.4,6.4),'#fff');fl(ell(-3,0,2.8,4),'#ff2a3a')
}
const chain=(x0,y0,x1,y1,t,col='#8f5fb0',k=1)=>{const n=Math.max(1,Math.round(hyp(x1-x0,y1-y0)/(13*k))),a=Math.atan2(y1-y0,x1-x0);for(let i=0;i<n;i++){const u=(i+t%1)/n;c.save();c.translate(mix(x0,x1,u),mix(y0,y1,u));c.rotate(a);const d=ell(0,0,(i&1?7.5:8.5)*k,(i&1?2.4:4.6)*k);ln(d,INKC,5.4*k);ln(d,col,2.6*k);c.restore()}}
const guilE={}
function guilArt(){fl('M-70 -66H70V34L-70 12Z',INKC);fl('M-65 -61H65V-40H-65Z','#8a4a1c');fl('M-65 -61H65V-54H-65Z','#c98670');fl('M-65 -40H65V28L-65 8Z','#cdd6f4');fl('M-65 -40H65V-28H-65Z','#7b84ac');fl('M-65 -4L65 14V28L-65 8Z','#ff2a3a');fl('M-65 2L65 21V28L-65 8Z','#fff');for(const x of [-46,0,46])fl(ell(x,-50,4,4),'#ffd24a')}
function execFx(){
 for(const f of foes)if(f.k==='saw'&&f.st==='go'&&!busy(f)&&!f.bite){const X=A.x+4,Y=A.y-54,a=Math.atan2(f.y-Y,f.x-X);justMark(X+Math.cos(a)*RAY.at,Y+Math.sin(a)*RAY.at,a+Math.PI/2,(hyp(f.x-X,f.y-Y)-RAY.at-20)/Math.max(300,f.v))}
 for(const b of axes){const X=A.x+4,Y=A.y-54
  if(b.k==='guil'){if(b.y==null){const k=b.t/EXE.lane;c.fillStyle='rgba(255,42,58,'+(.12+.2*k)+')';c.fillRect(b.x-62,cam.y,124,-cam.y);c.fillStyle=k>.7?'#fff':'#ff2a3a';c.fillRect(b.x-62,cam.y,5,-cam.y);c.fillRect(b.x+57,cam.y,5,-cam.y);c.save();c.translate(b.x,cam.y+EXE.top+Math.sin(b.t*50)*2);guilArt();c.restore()}
   else{for(let i=1;i<4;i++){c.globalAlpha=.3-.07*i;c.fillStyle='#fff';c.fillRect(b.x-65,b.y-60-i*46,130,40)}c.globalAlpha=1;sprite(guilE,b.x,b.y,170,130,85,75,1e-6,'',guilArt)}
   if(!b.past&&Math.abs(b.x-X)<56)justMark(X,Y-RAY.at,0,b.y==null?EXE.lane-b.t+(Y-RAY.at-cam.y-EXE.top)/EXE.fall:(Y-RAY.at-b.y)/EXE.fall)
  }else{c.save();c.translate(b.x,b.y);c.rotate(b.a+Math.PI);for(let i=3;i>=0;i--){c.globalAlpha=i?.32-.08*i:1;const x=i*24,z=1-i*.1,Q=(e,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x+44*z,-82*z*e);c.quadraticCurveTo(x-52*z*e,0,x+44*z,82*z*e);c.quadraticCurveTo(x+(6-30*(1-e))*z,0,x+44*z,-82*z*e);c.fill()};if(!i)Q(1.1,INKC);Q(1,'#ff2a3a');Q(.78,'#ffb09a');Q(.52,'#fff')}c.restore()
   const a=Math.atan2(b.y-Y,b.x-X);if(!b.past)justMark(X+Math.cos(a)*RAY.at,Y+Math.sin(a)*RAY.at,a+Math.PI/2,(hyp(b.x-X,b.y-Y)-RAY.at)/EXE.v)}}
}
// 線のゲージが鈍っている間、13に鎖が絡む
function rustArt(){if(!(A.rust>0)||state!=='play')return;const n=12;for(let i=0;i<n;i++){const a=i*TAU/n+T*1.6,x=A.x+2+Math.cos(a)*40,y=A.y-46+Math.sin(a)*11+Math.cos(a)*7;if(Math.sin(a)<-.2)continue;c.save();c.translate(x,y);c.rotate(Math.cos(a)*-.4);const d=ell(0,0,i&1?8:9,i&1?3:5.4);ln(d,INKC,6);ln(d,'#d58ae0',2.8);c.restore()}}
function rustHud(X){if(!(A.rust>0))return;const k=clamp(A.rust/RUST.time,0,1);chain(X+4,50.5,X+4+162*k,50.5,0,'#f3b8f0',.95)}
const exeE={}
// 処刑人：頭巾の大男。割れた光輪と、鉄の羽、赤い刃の大斧
// 大斧。原点は握る所
function axeArt(h){ln('M0 62L0 -104',INKA,13);ln('M0 62L0 -104','#8a4a1c',7);ln('M-1.5 60L-1.5 -100','#c98670',2);grp([[D('M4 -118C-34 -132 -62 -118 -74 -82C-58 -88 -48 -80 -44 -58C-28 -72 -14 -74 4 -70Z'),h?'#fff':'#cdd6f4','#7b84ac','#fff'],[D('M6 -112L30 -96L6 -78Z'),'#7b84ac','#3a3f62','#cdd6f4']],3);ln('M-20 -126C-46 -124 -64 -108 -73 -83C-58 -88 -49 -80 -45 -61','#ff2a3a',5);fl(ell(-4,-94,7,7),'#ffd24a');fl(ell(-4,-94,3.4,3.4),'#ff2a3a')}
function execArt(b){
 const R=b.hp<b.max*.45||b.dead,h=b.hit>0,t=b.t,up=b.up||0,sw=b.sw||0;b.ua=(b.ua??0)+(up-(b.ua??0))*.4;const m=mix(mix(-.62,.02,b.ua),-2,sw)
 c.translate(0,Math.sin(t*2)*4)
 for(const s of [-1,1])for(let i=0;i<4;i++){c.save();c.scale(s,1);c.translate(34,-34);c.rotate(-1.05+i*.36+Math.sin(t*3+i*.6)*.06);grp([[D(`M0 -6L${76-i*8} -9L${92-i*10} 2L${70-i*8} 7L0 7Z`),i&1?'#7b84ac':'#cdd6f4','#3a3f62','#fff']],2.4);c.restore()}
 c.save();c.translate(0,-92);c.rotate(.18);ln('M-30 2C-26 -10 6 -13 24 -7',INKA,8);ln('M-30 2C-26 -10 6 -13 24 -7',R?'#ff5a48':'#ffd24a',4);ln('M30 2C22 12 -8 13 -20 9',INKA,8);ln('M30 2C22 12 -8 13 -20 9',R?'#ff5a48':'#ffd24a',4);c.restore()
 const f=Math.sin(t*3)*5;grp([[D(`M-46 0C-54 40 -44 66 -52 ${92+f}L-30 ${80-f}L-20 ${100+f}L-2 ${82-f}L14 ${102+f}L28 ${80-f}L50 ${94+f}C44 62 54 40 46 0Z`),h?'#fff':'#5e3230','#241a1e','#8d6f75']],3)
 grp([[D('M-58 -34C-60 -62 60 -62 58 -34C60 0 44 26 0 30C-44 26 -60 0 -58 -34Z'),h?'#fff':'#c98670','#8d6f75','#fde3d0']],3);fl('M-52 -42L-40 -50L34 20L20 26Z','#4a1020');fl('M-10 -10L4 -12L6 2L-8 4Z','#ffd24a')
 grp([[D('M-60 6H60L54 26H-54Z'),'#43363c','#170b1c','#8d6f75']],2.4);fl('M-13 5H13V27H-13Z','#ffd24a');fl('M-7 10H7V22H-7Z','#74181d')
 grp([[D('M-36 -36C-44 -84 -20 -104 0 -110C20 -104 44 -84 36 -36C20 -24 -20 -24 -36 -36Z'),h?'#fff':'#8e1a22','#4a1020','#e8443a']],3);fl('M-27 -72H17V-54H-27Z','#1a0a1c');for(const x of [-18,6]){fl(ell(x,-63,5.6,R?6.4:4),'#ff2a3a');fl(ell(x,-63,2.2,2.6),'#ffe08a')}ln('M-20 -44L-12 -38M-6 -44L-2 -37M10 -44L6 -38','#1a0a1c',3)
 // 大斧
 c.save();c.translate(-60,mix(18,-22,b.ua));c.rotate(m);axeArt(h)
 for(const y of [6,40])grp([[ell(0,y,13,11),h?'#fff':'#c98670','#8d6f75','#fde3d0']],2.4);c.restore()
}
const execBossArt=b=>sprite(exeE,b.x,b.y,420,420,220,225,14,(b.hit>0)+b.mode+(b.sw>.5),()=>{c.save();c.rotate(b.mode==='down'?1.15+Math.sin(T*22)*.03:b.mode==='stun'?Math.sin(T*9)*.14:b.dead?b.t0*.5:b.mode==='ram'?.25*Math.min(1,b.mt*1.6):b.mode==='dash'?-.4:0);c.scale(.92,.92);execArt(b);c.restore()})
// 空から下がる鎖（遠くの景色）
function execBack(){if(STAGE!==4)return;for(let i=0;i<4;i++){const w=VW+160,u=(((i*171-cam.x*.45)%w)+w)%w-80,l=[.3,.46,.22,.38,.27][i]*VH,s=Math.sin(T*.9+i*2)*10,x=cam.x+u;c.globalAlpha=.75;chain(x,cam.y-10,x+s,cam.y+l,0,'#8d6f75',1.25);c.save();c.translate(x+s,cam.y+l+10);c.rotate(s*.02);ln('M0 -4V8C0 24 -18 22 -17 8',INKC,8);ln('M0 -4V8C0 24 -18 22 -17 8','#8d6f75',4);c.restore();c.globalAlpha=1}}
