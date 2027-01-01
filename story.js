// 物語。話す人と文。13とファーストは、互いに言葉を交わさない
const STORY={
 intro:[['天の声','ファースト。13の抹殺は、まだか'],['ファースト','……申し訳ありません。また、逃げられました',1],['天の声','これで何度目だ。其方ほど\n優秀な天使がなぜ………'],['天の声','…もうよい、六人の使徒を送る'],['ファースト','…！まだやれます…！'],['天の声','誰のせいでこうなっていると思っているのだ'],['ファースト','（……）',1],['ファースト','……わかりました',1]],
 // 話す人と文、うつむき、場面の動き。人が空の行は、言葉のない動きだけ
 lot:[['福引係','さあ回した回した！　一等は豪華旅行だよ！'],['13','どうせティッシュだろ'],['','',0,'spin'],['福引係','大当たりー！　一等、天界への旅行券！',0,'win'],['13','天界？　冗談じゃねぇ！！',0,'no'],['13','ティッシュの方がマシだ。じゃあな'],['','',0,'walk'],['福引係','おや、残念。美しい天使たちのハーレムつきなのに',0,'lure'],['13','（……）',0,'dream'],['13','……詳しく',0,'more'],['福引係','皆、あなた様をお待ちかねで'],['13','行く',0,'go'],['福引係','片道ですが、よろしいですか？'],['13','帰る気はねえ！',0,'home'],['','',0,'run'],['福引係','……かかりました',0,'trap']],
 b1:[['門番','待っていたぞ、罪人13。我は六人の使徒が一人、門番'],['13','おう、出迎えご苦労。で、ハーレムは？'],['門番','……何の話だ'],['13','福引で当てたんだよ。ほら、旅行券'],['門番','それは、お前の処刑の案内状だ'],['13','またまた～冗談きついぜ'],['門番','（……）'],['13','…マジ？'],['13','あの店主\u200bぜってぇ\u200bぶっ殺す！！！！',0,'rage']],
 b2:[['右の射手','門番がやられたね'],['左の射手','あと五人いるのね'],['13','お前らはどっちなんだ？'],['右の射手','どっちって？'],['13','1カウントなのか、\n2カウントなのか'],['左の射手','失礼な！！私達は！！'],['右の射手','二人で一つ！！'],['13','双子か…俺にも兄がいるぜ'],['13','俺に似た飛び切りの色男がな'],['右の射手','右から射る'],['左の射手','左から射る']],
 a2:[['13','見たか相棒。矢から俺の方を避けていったぜ'],['13','新しいフリーメダルの効果か？']],
 b3:[['福音の鐘','福音を授けよう、罪人13'],['13','いい知らせか？'],['福音の鐘','この鐘が鳴り終わる時、お前の命も終わる'],['13','そいつは景気がいいな　ボーカルが必要か？'],['13','…讃美歌なら歌えるぜ。']],
 b4:[['鏡の使徒','我が鏡は真実を映す。さあ、己の罪を見よ'],['13','………ッッ',0,'shiver'],['13','なんだこのイケメン～～～～～！？！？！？'],['鏡の使徒','くだらん虚栄だ'],['13','いや～ん　かっこよすぎて僕ちん逮捕されちゃう！？']],
 b6:[['天の目','罪人13。貴様の力は、闇の力'],['天の目','闇は、天を傷つけられぬ。我に届くのは、天使の光のみ'],['13','ジャンヌー！！！\u200b助けてくれー！！',0,'rage']],
 h6:[['13','おい！！\u200bこんなの反則だろ！！\u200bテストプレイは\u200bちゃんとしたのかよ！！',0,'rage'],['天の目','言ったはずだ。闇の力は効かぬ'],['ファースト','（…なら、私の光で）',1]],
 m6:[['天の目','なぜ落ちこぼれ　堕天使の貴様が…'],['13','さぁな　俺がプリティすぎるからじゃねぇか？']],
 a6:[['13','よし、残るは福引の店主だけだな'],['13','首洗って\u200b待ってろよーーー\u200b！！！！',0,'rage'],['','',0,'dash'],['13','ありがとよ',0,'halt'],['','',0,'off']],
 end:[['福引係','～～♪',0,'hum'],['','',0,'loom'],['13','よう。旅行、最高だったぜ',0,'yo'],['福引係','……お、お帰りなさいませ',0,'sweat'],['13','土産だ。受け取れよ',0,'gift'],['福引係','…………',0,'gulp'],['','',0,'chop'],['','',0,'thanks']],
 b5:[['処刑人','罪人13。首を差し出せ'],['13','俺より\u200b斬られるべき\u200bやつが\u200bいるだろ！！！！',0,'rage'],['処刑人','…誰だ'],['13','福引の店主だよ。あいつの首が先だ']],
 a5:[['13','ちょっとその斧借りるぜ'],['13','あの店主を輪切りにして盛り付けてやる']],
 a4:[['13','飾るにはデカすぎるな'],['13','なぁ、相棒持ち帰ってリリカにプレゼントしたら喜ぶかな？']],
 a3:[['13','～～♪',0,'sing'],['13','どうだ？上手いだろう？相棒'],['','',0,'ears']],
 t0:[['13','よっ相棒！！まずはお前がいなきゃ始まらないよな？今回も華麗に俺を操作してくれよな！！'],['ファースト','（…）',1],['13','今日の相棒はやけに無口だな？いやなことでもあったのか？'],['ファースト','（……）',1],['13','ま、誰にでもそういう日はあるよな！　よし、気を取り直していくぞ！'],['13','まずは「ちゅーとりある」ってやつだ　めんどくさいけど大人の都合でな'],['13','それにしてもハーレムするだけなのに、なんでチュートリアルが必要なんだ…？']],
 t1:[['13','うおっ、撃ってきた！？　相棒、俺の前に線を引け！']],
 t1b:[['13','ナイス。引いた直後なら、弾を跳ね返せるぜ']],
 t2:[['13','地面を走る赤い刃は、盾じゃ防げねぇ。ギリギリで短い線だ！']],
 t2b:[['13','ヒュー！　蹴り返すの、クセになるな']],
 t3:[['13','俺から上に線を引いてみろ。どこへでも駆け上がってやる']],
 t3b:[['13','駆け上がりは強力な分、ゲージをごっそり食うぜ。使いすぎんなよ']],
 t6:[['13','最後は必殺だ。\nWのエナジー缶は、\n飲めば体力が3回復だ'],['13','Zの堕天変貌は、\n駆け上がり攻撃が強化！\n決めれば体力も2回復だ'],['13','さあ、○、∨、W、Z、\n好きなのを描け！']],
 t6b:[['13','完璧だぜ、相棒！　やっぱお前の操作は最高だな'],['ファースト','（……）',0,'shy']],
 t4:[['13','敵から俺に、\n線を引いてみろ。\n俺様がスタイリッシュに\nぶっ倒してやる']],
 t4b:[['13','どうよ、俺の背負い投げ！\nゲージを七割食うから\n使いどころは選べよ'],['13','ボスには使えねぇけどな']],
 t5:[['13','突っ込んできやがった！\nギリギリで短い線を引いて\nジャストを狙え']],
 t5f:[['13','浮いたぞ！\nジャストで浮かせた\n敵は光るぞ'],['13','あいつから俺に線を引け！']],
 t5b:[['13','浮いた敵なら\nゲージはいらねぇ。\nどんどん投げてこうぜ！']],
 t9:[['13','急ぎ足でわりぃな\nわかりにくかったらタイトルから遊び方動画を見るといいぜ'],['13','こうはしちゃいられねぇ　ハーレムが待ってるんだ！！行くぞ！！相棒！！'],['ファースト','（……ハーレム？）']],
 a1:[['13','残り五人もいんのかよ……'],['13','相棒、今ならまだ\n画面閉じれるぞ']]
}
const CUTS={intro:3,lot:4,end:4},BEAT={spin:1.75,walk:.75,run:2.1/*走り去ってから、少し間を置く*/,ears:1.7,dash:1.8/*走って止まり、1秒ほど黙って立つ*/,off:1,loom:1.9,chop:3.5,thanks:9} // 戦闘の外の場面と曲、動きだけの長さ
const WHO={'福引係':'#8fe6dc','天の声':'#ffe672','ファースト':'#ffb09a','13':'#ff6e55','門番':'#b79ad0','福音の鐘':'#ffd24a','鏡の使徒':'#c8f4ff','処刑人':'#f08060','天の目':'#fff2a4','右の射手':'#7fe3ff','左の射手':'#d58ae0'}
let story=null
const seen=(()=>{try{return new Set(JSON.parse(localStorage.getItem('dzStory2')||'[]'))}catch{return new Set()}})()
const LIVE=['intro','lot','b1','a1','b2','a2','b3','a3','b4','a4','b5','a5','b6','h6','m6','a6','end'] // 今ゲームに出す会話。ほかは台本だけ
const unseen=k=>LIVE.includes(k)&&!seen.has(k)
// 会話を始める。終わったら then
function tell(ids,then){
 endTrace(true);trace=null;pid=null;tip('');if(!CUTS[ids[0]])snd.slow(true);story={ids,q:ids.flatMap(k=>STORY[k].map(l=>[k,...l])),i:-1,t:0,n:0,a:0,then};setState('story');nextLine()
}
function nextLine(go){
 const s=story;if(!go){if(++s.i>=s.q.length){fadeOut();return}if(s.k&&s.q[s.i][0]!==s.k&&(CUTS[s.q[s.i][0]]||s.view)){fadeOut(/^[hm]/.test(s.q[s.i][0]),true);return}}
 if(s.view&&s.q[s.i][0]!==s.at)viewSet(s,s.q[s.i][0])
 const [k,who,text]=s.q[s.i];s.act=s.q[s.i][4];$('skip').style.visibility=s.act==='chop'||s.act==='thanks'?'hidden':'';if(s.act==='loom'){s.hush=true;snd.fade(.5)}$('box').style.visibility=who?'':'hidden';const mad=s.act==='rage';$('line').className=mad?'mad':'';$('line').style.fontSize=mad&&text.length>30?'clamp(17px,5.5vw,22px)':'';if(mad&&!calm)$('box').animate([0,-9,8,-7,6,-4,3,0].map((x,i)=>({transform:`translate(${x}px,${i%2?4:-3}px)`})),{duration:480});if(s.act){if(s.act==='trap'&&!s.hush){s.hush=true;snd.fade(.15)}snd.play('fuku',s.act)}s.k=k;s.who=who;s.text=text;s.low=s.q[s.i][3];s.t=0;s.n=0;$('who').textContent=who;$('who').style.color=WHO[who];$('line').setAttribute('aria-label',text);$('line').textContent='';$('more').style.opacity=0;$('face').style.visibility=who==='天の声'?'hidden':''
}
// 物語の終わり：言葉を消し、ゆっくり暗くして、間を置いてから次の場面を開く。戦闘中の会話には入れない
const FADE={out:1,hold:.8,open:.9},QUICK={out:.3,hold:.05,open:.4}
function fadeOut(quick,on){
 const s=story;if(!s||s.out!=null)return;if(!s.view&&!CUTS[s.k]){endStory();return}
 s.out=0;s.f=quick?QUICK:FADE;s.i=Math.min(s.i,s.q.length-1);s.on=on;$('talk').classList.add('gone');snd.fade(s.f.out+s.f.hold*.6)
}
function openUp(d){const e=$('dark');$('talk').classList.remove('gone');e.getAnimations().forEach(a=>a.cancel());e.style.opacity=0;e.animate([{opacity:1},{opacity:0}],{duration:d*1000,easing:'ease-out'})}
function tapStory(){const s=story;if(!s||s.a<.35)return;if(s.out!=null){if(s.out>s.f.out)s.out=9;return}if(!s.who){if(s.t>(s.act==='thanks'?1.6:.4)&&!/^(run|dash|loom|chop)$/.test(s.act))nextLine();return}if(s.n<s.text.length)s.t+=9;else nextLine()}
function endStory(){const s=story;if(!s)return;story=null;for(const k of s.ids)seen.add(k);try{localStorage.setItem('dzStory2',JSON.stringify([...seen]))}catch{};snd.slow(false);s.then()}
const faceE={a:{},b:{},c:{}}
function face(s,g){
 const x=$('face').getContext('2d'),B=s.who==='門番';x.imageSmoothingEnabled=false;x.clearRect(0,0,40,40)
 if(s.who==='天の声'||!s.who)return;let e
 if(s.who==='福引係'){e=faceE.d??={};doll(e,-9999,-9999,10,s.act||'',()=>pClerk({halo:s.act==='trap',up:s.act==='win',fear:s.act==='sweat'||s.act==='gulp',shake:s.act==='gulp'?Math.floor(T*24)%2:0}));x.drawImage(e.cv,COX-14,COY-45+(s.act==='win'?-2:0),30,30,0,0,40,40);return}
 if(B){e=faceE.c;sprite(e,-9999,-9999,370,360,185,170,8,'',()=>b5Gate(0,0,.86,T,{}));const w=132/PX;x.drawImage(e.cv,e.ax-w/2,e.ay-w*.56,w,w,0,0,40,40);return}
 if(s.who==='福音の鐘'){e=faceE.g??={};sprite(e,-9999,-9999,240,230,120,125,8,'',()=>b5Bell(0,0,1,T,{sw:Math.sin(T*3)*.08}));const w=150/PX;x.drawImage(e.cv,e.ax-w/2,e.ay-w*.58,w,w,0,0,40,40);return}
 if(s.who==='天の目'){e=faceE.h??={};sprite(e,-9999,-9999,220,180,110,90,8,'',()=>b5Eye(1.05,T,{a:Math.PI+Math.sin(T)*.5,lid:T%3<.15?1:0}));const w=170/PX;x.drawImage(e.cv,e.ax-w/2,e.ay-w/2,w,w,0,0,40,40);return}
 if(s.who==='処刑人'){e=faceE.x??={};sprite(e,-9999,-9999,470,450,250,240,8,'',()=>b5Exec(faceE.xb??={hp:1,max:1,get t(){return T}}));const w=104/PX;x.drawImage(e.cv,e.ax-w/2,e.ay-w*1.14,w,w,0,0,40,40);return}
 if(s.who==='鏡の使徒'){const R=mirRef({mode:'move'});e=faceE.m??={};sprite(e,-9999,-9999,400,360,200,180,8,'',()=>b5Glass(.95,T,{boy:1}));const w=150/PX;x.drawImage(e.cv,e.ax-w/2,e.ay-w*.52,w,w,0,0,40,40);return}
 if(/射手/.test(s.who)){const L=s.who[0]==='左';e=faceE[L?'l':'r']??={};sprite(e,-9999,-9999,390,370,195,190,8,'',()=>b5Archer(0,18,1.12,T,{c:L?1:0,flip:L}));const w=88/PX;x.drawImage(e.cv,e.ax-w*(L?.42:.58),e.ay-w*.8,w,w,0,0,40,40);return}
 const F1=s.who==='ファースト';e=F1?faceE.a:faceE.b;doll(e,-9999,-9999,10,s.who+!!s.low+(s.act==='gift'),d=>F1?pF({cloth:e.h??=new Cloth(4,6,4.6),dt:d,wind:[-160,900],rot:s.low?.16:0}):p13({cloth:e.h??=new Cloth(3,5,4.4),dt:d,wind:[-300,900],pose:POSE.stand,evil:s.act==='gift'?.01:0}))
 const w=F1?34:28,shy=s.act==='shy';x.save();if(shy){x.translate(40,0);x.scale(-1,1)}x.drawImage(e.cv,COX-(F1?15:11)+(s.low?5:0)+(F1?0:shiver()*.8-(shook()>=0?1.5:0)),COY-(F1?47:43)+(s.low?4:0),w,w,0,0,40,40);if(shy){x.fillStyle='#ff6e55';x.fillRect(12,28,4,2);x.fillRect(22,28,4,2)}x.restore();if(shook()>=0){x.globalCompositeOperation='source-atop';x.fillStyle='#2b256070';x.fillRect(0,0,40,40);const y=12+Math.floor((T*.9%1)*12);x.fillStyle=INKC;x.fillRect(29,y-1,4,6);x.fillStyle='#7fe3ff';x.fillRect(30,y,2,4);x.fillStyle='#fff';x.fillRect(30,y,1,1);x.globalCompositeOperation='source-over'}if(s.low){x.globalCompositeOperation='source-atop';x.fillStyle='#1c0e2855';x.fillRect(0,0,40,40);x.globalCompositeOperation='source-over'}
}
// 天の間：上からの光の中に、ファーストがひとり
// ファーストが両手で耳をふさぐ。首を小さく振る
// 13の動揺：ッッで息をのんで後ずさり、次の言葉で強がるまで震えが止まらない
const SHOOK=.62/*ッッが出る時*/,shook=()=>story&&story.act==='shiver'&&story.t>=SHOOK?story.t-SHOOK:-1
const shiver=()=>{const q=shook();if(q<0)return 0;const s=Math.floor(T*28)%2?1:-1;return q<.75?s*1.6:s*(q%.8<.34?1:.5)}
const thump=q=>{const u=q%.8;return Math.max(0,1-u/.16,u>.2?1-(u-.2)/.3:0)} // 鼓動：ドクン
function shookBack(){ // まわりが暗く沈み、13と鏡だけが残る
 const q=shook();if(q<0)return;const k=ease(Math.min(1,q/.18));c.globalAlpha=(.7+.1*thump(q))*k;c.fillStyle='#1c0e28';c.fillRect(cam.x-60,cam.y-60,VW+120,VH+120);c.globalAlpha=1
}
function shookArt(){ // 飛び散る冷や汗
 const q=shook();if(q<0)return;const drop=(x,y,z)=>{x=Math.round(x/PX)*PX;y=Math.round(y/PX)*PX;for(const [e,col] of [[1,INKC],[0,'#7fe3ff']]){c.fillStyle=col;c.fillRect(x-e*PX,y-e*PX,(z+e*2)*PX,(z+1+e*2)*PX)}c.fillStyle='#fff';c.fillRect(x,y,PX,PX)}
 const x=A.x-4,y=A.y-118,u=Math.min(1,q/.5);if(u<1)for(const [a,l,z] of [[-2.7,54,2],[-2.1,62,2],[-1.5,50,1],[-.8,56,2]])drop(x+Math.cos(a)*l*ease(u),y+Math.sin(a)*l*ease(u)*.7+u*u*30,z)
 else{const v=(q%1.1)/1.1;drop(A.x+22,y+18+v*v*44,2)}
}
const earsUp=()=>story&&story.act==='ears'?1+Math.floor(story.t*9)%2:0
// 13の歌：調子の外れた音符が流れていく
const NOTES=[['...##..','...###.','...#.##','...#..#','...#..#','...#...','.###...','####...','####...','.##....'],['..#######','..#######','..#.....#','..#.....#','..#.....#','..#.....#','.##....##','###...###','###...###','.#.....#.']]
function singArt(){
 const s=story;if(!s||s.act!=='sing')return;const t=Math.floor(s.t*10)/10,dot=(x,y,R,col)=>{c.fillStyle=col;R.forEach((q,j)=>{for(let i=0;i<q.length;i++)if(q[i]==='#')c.fillRect((x+i)*PX,(y+j)*PX,PX,PX)})}
 for(let i=0;i<6;i++){const u=t*.5-i*.2;if(u<0)continue;const q=u%1.2;if(q>1)continue;const x=Math.round((A.x+30+q*190)/PX),y=Math.round((A.y-104-q*70)/PX)+[0,-2,-3,-2,0,2,3,2][Math.floor(t*10+i*3)%8],R=NOTES[i%2];for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])dot(x+a,y+b,R,INKC);dot(x,y,R,['#ffd24a','#ff6e55','#8fe6dc'][i%3])}
}
let hallHair
function hall(g){
 const s=story;cam={x:T*8,y:-VH*.68};DT=g;loBegin();back();camF=0;c.fillStyle='#1c0e28d8';c.fillRect(0,0,VW,VH);const god=s.who==='天の声';s.glow=(s.glow??1)+((god?1:.35)-(s.glow??1))*Math.min(1,g*7)
 const X=VW/2,Y=VH*.52,L=s.glow;for(const [w,a] of [[230,.16],[150,.2],[74,.3]]){c.globalAlpha=a*(.4+L);c.fillStyle='#ffe672';c.beginPath();c.moveTo(X-w*.32,-10);c.lineTo(X+w*.32,-10);c.lineTo(X+w,Y+8);c.lineTo(X-w,Y+8);c.fill()}
 c.globalAlpha=.5+.4*L;c.fillStyle='#fff3b8';c.beginPath();c.ellipse(X,Y+8,170,17,0,0,TAU);c.fill();c.globalAlpha=1
 for(let i=0;i<16;i++){const q=(T*.07+i*.137)%1,x=X+Math.sin(i*7.3+T*.6)*120;c.fillStyle=i&1?'#fffbd6':'#ffd24a';const z=PX*(1+(i%3===0));c.fillRect(Math.round(x/PX)*PX,Math.round(Y*(1-q)/PX)*PX,z,z)}
 if(s.k==='intro'||earsUp()){const z=Math.max(1,Math.round(VH*.27/PX/52));doll(tE1,X,Y+4,10,s.low+''+earsUp(),d=>pF({ears:earsUp(),cloth:hallHair??=new Cloth(4,6,4.6),dt:d,wind:[-120,950],rot:s.low?.14:0,sword:1.35}),z)}
 loEnd(main)
}
// 天の目の撃破後：13が走り出し、途中で足を止め、また走って画面の外へ
function goAway(s,g){
 if(!/^(dash|halt|off)$/.test(s.act))return;const stop=VW*.4,o=A.away||0;A.away=s.act==='off'?o+g*620:s.act==='halt'?stop:Math.min(stop,o+g*330);A.legs=A.away>o&&s.act!=='halt';if(A.legs)A.walk+=(A.away-o)/RUN*1.15
}
// 場面が変わる暗転の間は、前の場面を描き続ける
const scene2=dt=>story.fld?draw(.001):story.view&&!CUTS[story.k]?viewStage(dt):story.k==='end'?lastFair(dt):story.k==='lot'?fair(dt):hall(dt)
function storyStep(dt){
 const s=story;if(!s)return;if(s.out!=null){s.out+=dt;const f=s.f,k=Math.min(1,s.out/f.out);$('dark').style.opacity=k*k*(3-2*k);if(s.out>=f.out+f.hold){if(s.on){s.fld=false;s.out=null;s.a=0;nextLine(true);viewTune(s.k);openUp(f.open);return}endStory();openUp(f.open);return}T+=dt;if(k<1)scene2(dt);return}
 s.a+=dt;s.t+=dt;T+=dt;if(s.act==='rage')shake=Math.max(0,.9-s.t*1.5);if(s.act==='shiver'){const q=shook();if(q>=0&&!s.jolt){s.jolt=1;if(!calm)$('box').animate([0,-7,6,-5,4,-2,0].map(x=>({transform:`translate(${x}px,0)`})),{duration:380})}shake=q<0?0:Math.max(0,.55-q*1.6)}const slow=/^（…+）$|^…+ッ|♪/.test(s.text)?.16:s.act==='rage'?.022:s.act==='halt'?.1:.034,n=Math.min(s.text.length,Math.max(0,Math.floor((s.t-(s.act==='gift'?.8:0)/*斧を立ててから話す*/)/slow)));if(n!==s.n){s.n=n;$('line').textContent=s.text.slice(0,n);if(n%2&&!s.low&&s.act!=='hum')snd.play('type',s.who)}
 $('more').style.opacity=s.n>=s.text.length&&T%.9<.55?1:0
 if(s.act==='run'&&s.t>.85&&!s.hush){s.hush=true;snd.fade(.3)} // 走り去ったら曲を止め、静かな間を作る
 if(!s.who&&s.t>BEAT[s.act]){nextLine();return}
 if(!s.view||!CUTS[s.k])goAway(s,dt);if(s.view||CUTS[s.k])scene2(dt);else draw(TUT?dt:.001);DT=dt;face(s,dt)
}
$('talk').addEventListener('click',tapStory)
$('skip').onclick=e=>{e.stopPropagation();fadeOut(true)}
addEventListener('keydown',e=>{if(story&&(e.key==='Enter'||e.key===' ')&&e.target!==$('skip')){e.preventDefault();tapStory()}})
document.addEventListener('visibilitychange',()=>{if(story&&story.out==null&&!story.hush)snd.music(!document.hidden&&!mute(story.k))})
// タイトルから見直す
const TALES=[['始まり','intro'],['福引','lot'],['門番','b1'],['撃破後','a1'],['双子の射手','b2'],['撃破後','a2'],['福音の鐘','b3'],['撃破後','a3'],['鏡の使徒','b4'],['撃破後','a4'],['処刑人','b5'],['撃破後','a5'],['天の目','b6+h6+m6'],['撃破後','a6'],['エンディング','end',1]]
const canView=k=>k==='end'?seen.has('end')||seen.has('a6'):k==='a1'?seen.has('a1')||seen.has('b2'):!!CUTS[k]||k.split('+').every(q=>seen.has(q))
// 見直しの時も、戦いの前後の会話は、そのステージの戦場で流す
const mute=k=>k[0]==='a' // 撃破後は曲なし。エンディングは福引所の曲で始まり、13が現れると止まる（loom）
function viewTune(k){if(!mute(k)){snd.form(CUTS[k]||2);snd.music(true)}else snd.music(false);snd.slow(!CUTS[k])} // 撃破後は、本番と同じく曲なし
function viewSet(s,k){
 s.at=k;if(CUTS[k])return;if(/^[hm]/.test(k)&&boss){boss.hp=boss.max*(k[0]==='m'?.5:1);return}
 setStage(+k[1]-1);sights=[];lanes=[];tolls=[];drops=[];mirrorReset();axes=[];reset();spawn(9000);cam.x=A.x-VW*.27;A.away=0;A.safe=0;if(k[0]!=='a'){bossNew();boss.mode='move'}
}
function viewStage(g){
 const b=boss,k=Math.min(1,g*3);cam.d=0;F.y=-150+Math.sin(T*2.2)*7;if(b){b.t+=g;b.x+=(cam.x+VW-(VW>700?200:92)-b.x)*k;b.y+=(-235+Math.sin(b.t*1.3)*14-b.y)*k;if(b.mate)mateStep(b,g)}
 tick(g);draw(g)
}
function view(ids){snd.wake();$('talep').classList.remove('on');viewTune(ids[0]);tell(ids,()=>{toTitle();taleList()});story.view=true;viewSet(story,ids[0]);viewTune(ids[0])}
function taleList(){
 const l=$('tales');l.textContent='';const add=(t,ids,on,wide)=>{const b=document.createElement('button');if(wide)b.className='wide';b.textContent=on?t:'？？？';b.disabled=!on;if(!on)b.setAttribute('aria-label','まだ見ていない物語');b.onclick=()=>view(ids);l.append(b)}
 for(const [t,k,w] of TALES)add(t,k.split('+'),canView(k),w);add('通して見る',TALES.map(q=>q[1]).filter(canView).flatMap(q=>q.split('+')),true,1);$('talep').classList.add('on')
}
$('tale').onclick=taleList;$('talex').onclick=()=>$('talep').classList.remove('on')
