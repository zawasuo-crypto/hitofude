// エンディング：福引所へのお礼参り。最後は暗転して、お礼の一言
const ED={walk:1.5,pull:.62,swing:.72,cut:.8,bell:2.1},edE={k:{},m:{},s:{}};let edCl,edCl2
const edBlack=s=>s.act==='thanks'||s.act==='chop'&&s.t>=ED.cut
function lastFair(g){
 const s=story,at=a=>s.q.findIndex(l=>l[4]===a),past=a=>s.i>=at(a),on=a=>s.act===a
 cam={x:0,y:0};DT=g;loBegin();camF=0
 if(edBlack(s)){
  c.fillStyle='#08040a';c.fillRect(0,0,VW,VH)
  if(on('chop')){const q=s.t-ED.cut,k=clamp(1-q/.34,0,1);if(k>0){c.save();c.translate(VW/2,VH*.42);c.rotate(-.62);const L=hyp(VW,VH);for(const [w,col] of [[54,'#ff2a3a'],[30,'#ff8a66'],[13,'#fff']]){c.fillStyle=col;c.beginPath();c.moveTo(-L,0);c.quadraticCurveTo(0,-w*k,L,0);c.quadraticCurveTo(0,w*k,-L,0);c.fill()}c.restore()}}
  else{c.globalAlpha=1;const a=ease(clamp((s.t-.3)/1,0,1));if(a>0){c.globalAlpha=a;txt('Thank you',VW/2,VH*.4,56,'#ffd24a');txt('for playing',VW/2,VH*.4+66,56,'#fff6e3');c.globalAlpha=1}}
  loEnd(main);return
 }
 const z=Math.max(1,Math.round(VH*.27/PX/52)),u=z*PX,Y=VH*.55,W=VW/u,H=Y/u,X=W*.68,home=Math.max(W*.25,X-46)
 const come=past('loom'),dusk=on('loom')?clamp(s.t/1.1,0,1):come?1:0,fear=past('yo'),arrive=on('loom')?clamp((s.t-.35)/(ED.walk-.35),0,1):come?1:0
 c.save();c.translate(0,Y);c.scale(u,u);fairSky(W,H,u,true);fairRear(X)
 // 影は、店主の後ろの壁へ先に伸びる
 c.restore();c.fillStyle='rgba(40,14,50,'+.46*dusk+')';c.fillRect(0,0,VW,VH)
 if(come){const old=SIL,k=ease(dusk);SIL='#1c0e28';c.save();c.beginPath();c.rect((X-22)*u,Y-46*u,50*u,46*u);c.clip();c.globalAlpha=.8*k;doll(edE.s,(X+3)*u,Y+mix(26,13,k)*u,8,'',d=>p13({cloth:edCl2??=new Cloth(3,5,4.4),dt:d,wind:[-300,900],pose:POSE.stand}),z+1);c.restore();c.globalAlpha=1;SIL=old}
 // 店主：鼻歌で台をふき、声で飛び上がり、震える
 const hop=on('yo')&&s.t<.4?Math.abs(Math.sin(s.t/.4*Math.PI))*6*u:0,quake=fear?(Math.floor(T*(on('gulp')||on('chop')?30:16))%2?.6:-.6):0,wipe=[-9+Math.sin(T*5)*5,-14]
 doll(edE.k,(X+12+(fear?2:Math.sin(T*2.5)*.8))*u+quake*PX,Y-hop,14,''+fear,()=>pClerk({fear,crank:!fear&&wipe}),z)
 c.save();c.translate(X*u,Y);c.scale(u,u);fairStall(0);if(!fear)box4(12+wipe[0]-3,-16.6,7,2.6,'#8fe6dc')
 if(fear)for(let i=0;i<3;i++){const q=(T*1.3+i*.34)%1;c.globalAlpha=1-q;box4(12+[-11,11,9][i]+[-1,1,1][i]*q*3,-32+[0,-1,4][i]+q*8,1.4,2.4,'#8fe6dc')}c.globalAlpha=1;c.restore()
 txt('大福引',(X+2)*u,Y-64*u,Math.min(9*u,46),'#ffd24a')
 if(!come){hum(s,(X+12)*u,Y-44*u)}
 // 13：ゆっくり歩いてきて、背中から大斧を取り出す
 if(come){
  const x=mix(-18,home,arrive)*u,walk=arrive>0&&arrive<1,held=past('gift'),raise=on('chop')?ease(clamp(s.t/.5,0,1)):0,sw=on('chop')?clamp((s.t-ED.swing)/(ED.cut-ED.swing),0,1):0,q=on('gift')?s.t:9
  let grip=null,r=0,show=false
  if(held){const k=clamp((q-.22)/(ED.pull-.22),0,1),e=k*k;grip=q<.22?mix(1.2,-2.5,ease(q/.22)):mix(-2.5,.2,e);r=mix(-2.6,.1,e);show=q>.16}
  if(on('chop')){grip=mix(mix(.2,-1.75,raise),.25,sw);r=mix(mix(.1,-1.15,raise),1.5,sw)}
  if(on('gift')&&!s.hit&&s.t>=ED.pull){s.hit=1;shake=1;buzz(50)}
  const jolt=on('gift')&&s.t>ED.pull?Math.max(0,1-(s.t-ED.pull)*6)*2*u*(Math.floor(T*40)%2?1:-1):0,bx=x+(raise>0&&!sw?Math.sin(T*80)*1.2:0)
  doll(edE.m,bx,Y+3*u,walk||on('gift')||on('chop')?20:12,''+walk+held+on('chop'),d=>p13({cloth:edCl??=new Cloth(3,5,4.4),dt:d,wind:sw?[-2500,600]:[-300,900],pose:walk?runPose(s.t*5.5):POSE.stand,grip,evil:held?Math.max(.01,1-Math.abs(q-ED.pull)/.4):0}),z)
  if(show){const ax=3.2+Math.cos(grip)*9,ay=-18.2+Math.sin(grip)*9;c.save();c.translate(bx+ax*u,Y+ay*u+jolt*.3);c.scale(.3*u,.3*u);c.rotate(r);c.scale(-1,1);axeArt(false);c.restore()
   c.save();c.translate(bx+ax*u,Y+ay*u);c.scale(u,u);for(const [w,col] of [[5.4,INKC],[3.8,'#5c4d68']]){c.fillStyle=col;c.fillRect(-w/2,-w/2,w,w)}c.restore()}
  if(on('gift')&&s.t>ED.pull)for(let i=0;i<8;i++){const k=(s.t-ED.pull)/.5;if(k>1)break;c.globalAlpha=1-k;box4(bx+(12+(i-3.5)*(2+k*5))*u,Y+(3-Math.sin(k*Math.PI)*(3+i%3*2))*u,u*1.8,u*1.8,'#fff8f4')}c.globalAlpha=1
 }
 loEnd(main)
}
// 店主の鼻歌の音符
function hum(s,X,Y){
 const t=Math.floor(T*10)/10,dot=(x,y,R,col)=>{c.fillStyle=col;R.forEach((q,j)=>{for(let i=0;i<q.length;i++)if(q[i]==='#')c.fillRect((x+i)*PX,(y+j)*PX,PX,PX)})}
 for(let i=0;i<3;i++){const q=(t*.4+i*.33)%1;if(q>.85)continue;const x=Math.round((X-30+i*22)/PX),y=Math.round((Y-q*60)/PX),R=NOTES[i&1];for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])dot(x+a,y+b,R,INKC);dot(x,y,R,['#ffd24a','#8fe6dc','#ffb596'][i])}
}
// a6（撃破後）から続けて流す。まだ見ていない人は、もう一度倒した時に流れる
function lastTale(then){
 if(!(unseen('end')||AFTER)){then();return}
 tell(['end'],then);const s=story;s.f=FADE;s.out=0;s.on=true;s.fld=true;$('talk').classList.add('gone');snd.fade(1.4)
}
