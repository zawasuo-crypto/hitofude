// 気持ちよさの演出。攻撃の強さや敵の動きには触れない
const J={fe:[],heat:0/*必殺ゲージの本数。鎌の色が変わる*/,imp:0,cool:0,slow:0,orbs:[],gl:[0,0,0],full:[0,0,0],lines:0}
const JC=[['#fff6e3','#8e1a22'],['#ffd24a','#a3161f'],['#ff9a2e','#c23a2b'],['#ff2a3a','#1a0a1c']]
let SIL=null;const silE=document.createElement('canvas')
// 影絵にした絵を返す
function sil(e){silE.width=e.width;silE.height=e.height;const g=silE.getContext('2d');g.drawImage(e,0,0);g.globalCompositeOperation='source-in';g.fillStyle=SIL;g.fillRect(0,0,e.width,e.height);return silE}
function jReset(){Object.assign(J,{heat:0,imp:0,cool:0,slow:0,orbs:[],gl:[0,0,0],full:[0,1,1].map((_,i)=>pow>=i+1),lines:0,had:0})}
// 倒した敵の光が、必殺ゲージへ吸い込まれる
function jKill(x,y){const X=x-cam.x,Y=y-cam.y;for(let i=0;i<4&&J.orbs.length<40;i++){const a=rnd(0,TAU);J.orbs.push({x:X,y:Y,vx:Math.cos(a)*rnd(120,320),vy:Math.sin(a)*rnd(120,320)-80,t:-i*.03,px:X,py:Y})}}
// 決めの一瞬。画面が赤と黒の影絵になる。続けては出さない
function jImpact(x,y,slow=.22,col='#a3161f'){J.slow=Math.max(J.slow,slow);if(J.cool>0||calm)return;J.imp=.1;J.cool=1.6;J.ix=x;J.iy=y;J.ic=col}
let airK=1 // 魂葬連弾で滞空中の、まわりの時間の速さ
const jRate=()=>(J.slow>0&&!ending?.35:1)*airK
// 黒い羽：勢いよく散って、揺れながら舞い落ちる
function plumes(x,y,n){for(let i=0;i<n;i++){const a=-rnd(.15,2.99),v=rnd(350,1650);J.fe.push({x:x+rnd(-20,20),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:rnd(0,TAU),w:rnd(-9,9),s:rnd(.7,1.5),p:rnd(0,TAU),t:0,life:rnd(1.3,2.4)})}}
function plumeArt(){for(const f of J.fe){const k=1-f.t/f.life;c.save();c.translate(f.x,f.y);c.rotate(f.a);c.scale(f.s,f.s*(.55+.45*Math.abs(Math.cos(f.p+f.t*4))));c.globalAlpha=Math.min(1,k*3);fl('M-22 2C-12 -11 8 -12 24 -3C12 9 -8 11 -22 2Z',J.imp>0?'#120a0e':'#54386b');fl('M-19 2C-10 -8 8 -9 20 -3C10 6 -8 8 -19 2Z','#1a0a1c');ln('M-28 4L18 -2','#5b484e',2);c.restore()}}
function jTick(dt){
 if(airK!==1&&!(A.atk&&A.atk.gun&&A.atk.gun.fly)){airK=1;snd.slow(false)}
 const fq=dt*(freeze>0?.25:1);for(const f of J.fe){f.t+=fq;const k=Math.exp(-fq*3.4);f.vx=f.vx*k+Math.sin(f.p+f.t*4)*90*fq*3;f.vy=f.vy*k+260*fq;f.x+=f.vx*fq+(cam.d||0)*.6;f.y=Math.min(-3,f.y+f.vy*fq);f.a+=f.w*fq*Math.max(.15,k*(1-f.t/f.life))}J.fe=J.fe.filter(f=>f.t<f.life)
 for(const k of ['imp','cool','slow','lines'])if(J[k]>0)J[k]-=dt;J.heat=A.dark>0?3:pow>=2.999?2:pow>=1.999?1:0
 const gx=i=>VW/2-101+i*100,gy=VH-94,i=clamp(Math.ceil(pow)-1,0,2)
 for(const o of J.orbs){o.t+=dt;if(o.t<0)continue;o.px=o.x;o.py=o.y;const k=clamp((o.t-.16)*4,0,1);const dx=gx(i)-o.x,dy=gy-o.y,d=hyp(dx,dy)||1,v=1150;o.vx+=(dx/d*v-o.vx)*Math.min(1,dt*13*k);o.vy+=(dy/d*v-o.vy)*Math.min(1,dt*13*k);if(k<1){o.vx*=1-dt*3;o.vy*=1-dt*3}o.x+=o.vx*dt;o.y+=o.vy*dt;if(d<30||o.t>1.3){o.dead=1;J.gl[i]=1}}
 J.orbs=J.orbs.filter(o=>!o.dead);for(let q=0;q<3;q++){J.gl[q]=Math.max(0,J.gl[q]-dt*4);const f=pow>=q+1-.001;if(f&&!J.full[q]){J.gl[q]=2.2;snd.play('tier',q+1);buzz(18);J.lines=.4;fx.push({k:'ring',x:A.x,y:A.y-60,t:0,d:.45,r:150+q*40,col:JC[q+1][0]});burst(A.x,A.y-60,16,[JC[q+1][0],'#fff'],320,5)}J.full[q]=f}
}
// 背景の上に敷く、決めの一瞬の地
function jBack(){
 if(!(J.imp>0))return;SIL='#120a0e';c.fillStyle=J.ic;c.fillRect(cam.x-40,cam.y-40,VW+80,VH+80);const R=VW+VH;for(let i=0;i<22;i++){const a=i*TAU/22+(i*37%10)*.03,w=.018+(i*53%10)*.005,r=70+(i*71%90);c.fillStyle=i%3?'#ff6e55':'#fff';c.beginPath();c.moveTo(J.ix+Math.cos(a)*r,J.iy+Math.sin(a)*r);c.lineTo(J.ix+Math.cos(a-w)*R,J.iy+Math.sin(a-w)*R);c.lineTo(J.ix+Math.cos(a+w)*R,J.iy+Math.sin(a+w)*R);c.fill()}
 c.fillStyle='#120a0e';for(const l of land)if(l.b>cam.x-40&&l.a<cam.x+VW+40)c.fillRect(l.a,l.y,l.b-l.a,cam.y+VH+40-l.y)
}
// 速さの線。高く飛ぶ時、急降下、熱い時
function jWind(){
 const K=A.atk,dv=K&&K.k==='dive'&&!K.land&&K.t>.17,ride=A.mode==='line'&&A.ang<-.3||A.spin>0;if(calm||!(dv||ride||J.lines>0||J.heat>1))return
 const n=dv?16:J.lines>0?18:ride?8:5;for(let i=0;i<n;i++){const s=(i*137%100)/100,q=((T*(dv?3.4:2.6)+s*7.3+i*.37)%1),L=90+(i*61%90);c.fillStyle=i%3?'#fff3e2':J.heat?JC[J.heat][0]:'#ffd0a0'
  if(dv){const x=s*VW,y=VH*(1.15-q*1.4);c.globalAlpha=.5;c.fillRect(x,y,2.6,L)}else{const e=(i*89%100)/100,y=e<.5?e*VH*.46+100:VH*(.42+e*.42),x=VW*(1.2-q*1.7);c.globalAlpha=.42;c.fillRect(x,y,L*1.3,2.6)}}c.globalAlpha=1
}
function jHud(){
 for(const o of J.orbs)if(o.t>=0){c.lineCap='round';c.beginPath();c.moveTo(o.px-(o.x-o.px)*1.6,o.py-(o.y-o.py)*1.6);c.lineTo(o.x,o.y);for(const [q,w] of [['#ff2a3a',9],['#ffd24a',5],['#fff',2.6]]){c.strokeStyle=q;c.lineWidth=w;c.stroke()}}
 for(let i=0;i<3;i++)if(J.gl[i]>0){const v=J.gl[i],x=VW/2-150+i*103;c.fillStyle='#fff';c.fillRect(VW/2-150+i*100,VH-99,98*Math.min(1,clamp(pow-i,0,1)),10);if(v>1){const u=2.2-v;c.save();c.beginPath();c.rect(x,VH-74,94,44);c.clip();c.globalAlpha=.75;c.beginPath();const X=x-40+u*130;c.moveTo(X,VH-74);c.lineTo(X+26,VH-74);c.lineTo(X+6,VH-30);c.lineTo(X-20,VH-30);c.fill();c.restore();c.strokeStyle='#fff';c.lineWidth=2.4;const g=u*12;c.globalAlpha=clamp(v-1,0,1);c.strokeRect(x-g,VH-74-g,94+g*2,44+g*2);c.globalAlpha=1}}
}
// 結果の数字を数え上げる
function jCount(){let i=0;for(const e of document.querySelectorAll('#stats b')){const m=e.textContent.match(/^(\d+)(.*)$/);if(!m||calm)continue;const v=+m[1],d=i++*110;if(!v)continue;e.textContent='0'+m[2];const t0=performance.now()+d,f=()=>{if(!e.isConnected)return;const k=clamp((performance.now()-t0)/450,0,1);e.textContent=Math.round(v*ease(k))+m[2];if(k<1)requestAnimationFrame(f);else{snd.play('mark',i+3);e.animate([{transform:'scale(1.35)',color:'#ffd24a'},{transform:'scale(1)'}],{duration:220})}};requestAnimationFrame(f)}}
