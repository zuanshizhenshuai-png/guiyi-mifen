'use strict';
// A day in the shop. This layer sits above the landscape and portrait controls.
const market=$('market');
const tempos=[
 {name:'悠闲',limit:1,hold:true,interval:Infinity,grace:Infinity,drain:0,talk:6,step:.81,help:'一位吃完再来下一位。耐心不减，火候到绿区自动保温。'},
 {name:'日常',limit:2,interval:23,grace:22,drain:.48,heat:5,talk:5,step:.64,help:'最多同时两单。进店后 22 秒内不扣耐心，火候绿区约 6 秒。'},
 {name:'忙市',limit:5,interval:12,grace:8,drain:.87,heat:8,talk:4,step:.52,help:'最多同时五单。约 12 秒来一位，火候绿区约 4 秒。'}
];
const pace=()=>tempos[saved.tempo]||tempos[0];
const posters=[
 ['一嗦就香','柳州螺蛳粉',0,'#b93422','#ffd97c',0],
 ['卤香锅烧','桂林米粉',1,'#246b64','#fff1bc',0],
 ['鲜到家','三鲜粉',7,'#1b6499','#fff1b2',20],
 ['老友记','南宁老友粉',3,'#883050','#ffdda0',30],
 ['团团圆圆','壮锦绣球',-1,'#483581','#ffd854',40],
 ['夜市飘香','街边炒粉',9,'#9f3713','#fff9c5',50]
];
function posterArt(i,ids=saved.wallArt||[0,1]){
 const [name,tag,d,c1,c2]=posters[ids[i]]||posters[i];
 return adBoard(i?1128:515,i?195:181,i?150:153,i?180:187,c1,c2,i?4:-5,name,tag,d)
}
const decorPatience=()=>1-(saved.wallArt||[]).filter(n=>n>1).length*.12;
const contracts=[
 ['小满的拿手菜','第一碗拿到 90 分',bs=>bs[0].score>=90],
 ['一把好火','每一碗火候都满分',bs=>bs.every(b=>b.cook===100)],
 ['熟手不漏料','至少三碗加料满分',bs=>bs.filter(b=>b.assembly===100).length>=3],
 ['回头客的约定','最后一位客人给出五星',bs=>bs.at(-1).stars===5]
];
const challenge=day=>contracts[(day-1)%contracts.length];
let eventState=null, marketFrame=0;
function pageMarket(type,body){
 cancelAnimationFrame(marketFrame);
 modal='market';rootW.inert=true;toastEl.hidden=true;
 market.className='m-'+type;market.hidden=false;market.innerHTML=body;market.scrollTop=0;
 eventState={type,t:0,at:performance.now(),last:-1,paused:false};
}
function exitMarket(){
 cancelAnimationFrame(marketFrame);eventState=null;market.hidden=true;market.innerHTML='';
 rootW.inert=false;modal='';lastFrame=performance.now();wLast='';
}
function runMarket(draw){
 const s=eventState;
 function tick(now){
  if(s!==eventState)return;
  const dt=Math.max(0,Math.min((now-s.at)/1000,.09));s.at=now;
  if(!s.paused&&!document.hidden){
   s.t+=dt;const f=Math.floor(s.t*26);
   if(s.last!==f){s.last=f;draw(s.t)}
  }
  if(s===eventState)marketFrame=requestAnimationFrame(tick)
 }
 draw(0);marketFrame=requestAnimationFrame(tick)
}
function pauseMarket(){
 const s=eventState;if(!s||!$('mPause'))return;
 s.paused=!s.paused;$('mPause').textContent=s.paused?'继续':'暂停'
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&eventState&&!eventState.paused)pauseMarket()});
function mButton(label,action,kind='',off=false){
 return '<button type="button" class="mb '+kind+'" onclick="'+action+'" '+(off?'disabled':'')+'>'+label+'</button>'
}
function clockTools(end){
 return '<div class="m-tools"><button id="mPause" class="mb dark" onclick="pauseMarket()">暂停</button>'+mButton('跳过动画',end,'dark mSkip')+'</div>'
}
function mSound(t,notes){
 for(let i=eventState.note||0;i<notes.length&&t>=notes[i][0];i++){
  let [,f,d]=notes[i];if(f)beep(f,d||.15);else metalTap();eventState.note=i+1
 }
}
function startShift(kind='free'){
 if(kind==='story'&&storyRecord().pages%4){prepShift(kind);return}
 report=null;hideModal();home();morningCard(kind)
}
function mBrowse(tab,from='report'){
 let kind=eventState.kind||'free';exitMarket();hubOpen(kind,tab,from)
}
function morningCard(kind){
 let story=kind==='story',plan=story?chapterPlan[storyRecord().chapter].orders:dayPlan;
 let first=plan[0],client=first.guest,fresh=!visit(client).count,mission=challenge(saved.day);
 const paceControls=story?'<p class="m-tip">剧情按顺序来客，耐心不减。小票看完再继续，绿区自动保温。</p>':
 '<div class="m-paces">'+tempos.map((v,i)=>mButton(v.name,'setTempo('+i+')','tempo')).join('')+'</div><p class="m-tip" id="tempoNote"></p>';
 pageMarket('morning','<div class="marketGrid"><div class="m-illustration">'+svg(660,720,'<g id="visitorArt"></g>')+
  '<div class="m-ribbon">'+(fresh?'新街坊报到':'街坊又来了')+'</div><strong class="m-guest">'+people[client]+' · '+recipes[first.id].name+'</strong></div>'+
  '<section class="m-book"><div class="m-kicker">第 '+saved.day+' 天　·　'+(story?'故事早市':lengthsF[scheduleF()])+'　·　'+plan.length+' 碗'+(story?'':mButton('换菜单','menuChoiceF()','blue pickMenuF'))+'</div><h1>早安，米粉街！</h1>'+
  '<div class="m-task"><b>今日约定　'+mission[0]+'</b><span>'+mission[1]+'，收档多领 1 张游玩券</span></div>'+paceControls+(story?'':optF())+
  '<div class="m-line">'+mButton('布置店面','wallShop()','blue')+mButton('换装','mBrowse(&quot;wear&quot;,&quot;morning&quot;)','blue')+mButton('升级铺','mBrowse(&quot;shop&quot;,&quot;morning&quot;)','blue')+'</div>'+
  '<div class="m-line">'+mButton('回首页','report=null;exitMarket();home()','dark')+mButton('开始备料','beginMarket()','green big beginPrep')+'</div></section></div>');
 eventState.kind=kind;
 if(!story){setTempo(saved.tempo||0,false);plateModeF(plateF(),true)}
 let bg=grad('sun10','#ff8a25','#ffe787')+r(0,0,660,720,0,'url(#sun10)')+opacity(.46,rays(330,365,.96,'#fff4ae'))+g(0,549,wood)+g(0,691,trimCounter);
 runMarket(t=>{
  let bounce=pop(t,0,.63);
  $('visitorArt').innerHTML=bg+g(321,303+(1-bounce)*380,dinerKid(client,t,1,{wave:true,happy:true}),1.46)+g(0,532,wood)+g(0,692,trimCounter)+g(177,414,dish(first.id),.695)+steam(331,471,t,.72,4)+bright(88,318,.91+.2*sin(t*6),15)+bright(531,240,.8+.2*cos(7*t),-12)
 });beep(523,.2);beep(659,.18,.17);beep(784,.18,.36)
}
function setTempo(i,sound=true){
 if(!tempos[i])i=0;saved.tempo=i;
 [...market.querySelectorAll('.tempo')].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 $('tempoNote').textContent=tempos[i].help;
 if(sound){beep(441+i*98,.11);persist()}
}
function beginMarket(){
 if(eventState?.type!=='morning')return;
 let kind=eventState.kind;exitMarket();prepShift(kind)
}
// The two wall frames are also drawn behind the actual ordering counter.
function wallShop(){
 let old=eventState,origin=old.type==='wall'?old.origin:old.type,kind=old.kind,slot=old.slot||0;
 let art=saved.wallArt||[0,1],now=art[slot],owns=saved.artCollection||[0,1],cutRate=Math.round((1-decorPatience())*100);
 let goods=posters.map(([name,tag,id,c1,c2,price],k)=>{
  let owned=owns.includes(k);
  return mButton(svg(161,188,adBoard(83,96,147,173,c1,c2,0,name,tag,id))+'<span>'+(now===k?'已挂好':owned?art.includes(k)?'换位置':'挂上':'¥ '+price)+'</span>','placePrint('+k+')','print'+(k===now?' on':''),k===now||!owned&&price>saved.cash)
 }).join('');
 pageMarket('wall','<div class="marketGrid"><div class="m-wall">'+svg(1280,720,diningRoom()+barFront())+
  '<div class="m-line">'+mButton('左边墙面','pickWall(0)',slot===0?'green':'dark')+mButton('右边墙面','pickWall(1)',slot===1?'green':'dark')+'</div><p>每挂一张新款画报，客人耐心消耗减慢 12%。当前减慢 '+cutRate+'%。</p></div><section class="m-book"><div class="m-kicker">老街画报社　·　存款 ¥'+saved.cash+'</div><h1>给店里换个样</h1><div class="printRack">'+goods+'</div>'+mButton('布置好了','returnFromWall()','green')+'</section></div>');
 Object.assign(eventState,{origin,kind,slot})
}
function pickWall(i){eventState.slot=i;wallShop()}
function placePrint(k){
 let a=saved.wallArt||[0,1],o=saved.artCollection||[0,1],slot=eventState.slot;
 if(!o.includes(k)){let cost=posters[k][5];if(saved.cash<cost)return;saved.cash-=cost;o.push(k)}
 if(a[1-slot]===k)a[1-slot]=a[slot];a[slot]=k;
 saved.wallArt=a;saved.artCollection=o;persist();metalTap();wallShop()
}
function returnFromWall(){let s=eventState;if(s.origin==='morning')morningCard(s.kind);else nightMarket()}

// The doors and sign are separate moving parts in a riverside storefront.
function lanternM(t,side,glow){
 return g(0,0,opacity(glow,e(0,27,79,98,'#ffdc6c50')+e(0,25,58,79,'#ffe38070'))+mark('M0 -48V-20',6)+r(-21,-24,42,17,5,'#ffbd33',line,4)+e(0,21,44,39,'#dc321a',line,5)+e(0,21,29,39,'#ff6122','#932e17',3)+e(0,21,12,38,'#ffb12c')+mark('M-27 -2l-6 12',5,'#fff4b7')+r(-19,56,38,13,3,'#ffca33',line,4)+rep(5,k=>mark('M'+(k*5-10)+' 70v26',4,'#bc2817')),1,side*5*sin(2.8*t))
}
function frontDesign(){
 return cache('shophouse10',()=>{
  let building=r(336,0,864,582,12,'#efb55d',line,6)+rep(14,k=>mark('M336 '+(40*k+11)+'h862',3,'#b56f36'))+
  r(354,185,816,383,4,'#6a3529',line,6)+r(380,201,753,363,3,'#173b40',line,4)+r(384,206,739,339,6,'#fcda8b')+
  rep(8,k=>r(388+k*91,306,84,215,2,'#bd7c49',line,3))+
  rep(6,k=>g(443+k*111,302,r(-42,-54,85,109,5,'#fffbda','#794530',3)+word(0,11,['螺','蛳','粉','老','友','粉'][k],44,'#933320')))+
  g(1039,279,silkBall(),.64)+r(391,357,722,9,4,'#5b352c')+r(444,422,637,128,3,'#20706a',line,6)+rep(23,i=>mark('M'+(455+28*i)+' 437v103',3,'#2b938a'))+
  r(429,405,669,28,6,'#dc893d',line,5)+r(433,410,660,6,1,'#ffdc7e')+g(924,329,bare(stackSteel()),.44)+g(488,310,toolRack,.42)+
  rep(2,i=>g(361+i*789,200,r(-25,0,50,371,4,'#b9331e',line,6)+r(-19,3,8,353,3,'#f37b36')+r(-34,325,68,53,7,'#487672',line,5)))+
  r(314,551,907,34,5,'#99643c',line,5)+r(292,579,931,31,6,'#f0b066',line,5)+mark('M298 584h918',6,'#ffe3a3');
  return building
 })
}
function roofM(){
 return cache('streetRoof10',()=>{
  let tile=rep(16,i=>g(276+61*i,107,p('M9 0H62L61 69Q34 90 0 67Z',i%2?'#fff3c3':'#e64324',line,4)+p('M4 50H60L61 69Q32 86 0 67Z',i%2?'#f5d18f':'#b52116')+mark('M10 20L8 43',6,'#ffffff53')));
  let plaque=g(753,71,r(-298,-57,596,114,22,'#76231a',line,6)+r(-291,-50,582,100,17,'#be361d','#ffd861',5)+r(-280,-39,560,78,11,'none','#82281e',3)+g(-233,0,bloom,1.6)+g(233,0,bloom,1.6)+word(0,26,'桂 姨 米 粉 铺',70,'#a91f17',line,10,'KaiTi,Microsoft YaHei')+word(0,22,'桂 姨 米 粉 铺',70,'#ffed99','#6b2617',4,'KaiTi,Microsoft YaHei'),1,-1);
  return r(318,-8,890,135,12,'#13645e',line,6)+rep(26,k=>r(322+k*34,-14,25,118,10,'#268173','#133d42',3))+r(271,101,982,19,5,'#852d1b',line,5)+tile+plaque
 })
}
function marketSky(t,dark){
 let sky=grad('skyM','#54cbe7','#fff0b3')+r(0,0,1280,583,0,'url(#skyM)')+
 opacity(dark,grad('duskM','#2b235b','#ff9d5b')+r(0,0,1280,582,0,'url(#duskM)')+rep(17,i=>bright(i*93%336,i*71%228,.15+.13*sin(i+t*4))))+
 e(137,112+179*dark,66,66,'#fff1917a')+e(137,112+179*dark,49,49,'#fff8c1')+
 rep(3,i=>g((i*141+t*11)%561-90,84+71*i,e(0,0,88,10,'#fff9e2')+e(29,-9,42,15,'#fff9e2')+e(-9,-5,33,20,'#fff9e2'),.65+i*.16));
 let ground=cache('karst10',()=>rep(6,i=>g(i*71-65,258+73*cos(4*i),p('M-97 155Q-68 134 -61 57Q-50 -83 -5 -100Q42 -90 51 55Q56 98 97 155Z',i%2?'#418591':'#65a7a1')+p('M-43 63Q-26 -73 -4 -92L-9 18L2 -8L-12 95Z','#90cdb0'))) +
 r(0,365,1280,194,1,'#56b7bc','#34696d',3)+rep(34,i=>r(i*97%400,370+i*23%112,34,4,2,'#ade9cb'))+
 rep(7,i=>g(55*i,465,r(-10,0,20,100,3,'#c66e38',line,3)+r(-15,0,30,13,3,'#ffca65',line,3)))+r(-5,486,357,15,3,'#ab5c28',line,4)+
 r(-2,547,1290,190,2,'#f9bd79',line,5)+rep(4,i=>mark('M0 '+(574+48*i)+'H1280',4,'#bf7346'))+rep(26,i=>mark('M'+(i*171%1280)+' '+(575+i%4*48)+'l-23 46',3,'#d9874f')));
 return sky+ground+opacity(.28*dark,r(0,0,1280,735,0,'#412957'))+
 g(134+61*sin(t*.48),411+sin(t*4)*3,p('M-58 0L-35 17H39L60 0Z','#85502f',line,3)+mark('M0 -68V0',4)+p('M-4 -62L-39 -6H-4Z','#f49239',line,3))
}

function shopArt(t,close,guestId){
 const dark=close ? .27+.73*ease(t,0,5.5):.56*(1-ease(t,.1,2.4));
 let lift=close?1-ease(t,2.8,5.25):ease(t,.58,2.72);
 let shutter=cache('shutter10',()=>rep(16,i=>g(0,138+26*i,r(381,0,748,27,4,'#50908c','#244347',3)+mark('M390 5h730',4,'#7ebcb0')))+r(378,541,754,18,6,'#243b3d',line,4)+r(694,514,124,25,9,'#faaf41',line,4));
 const doors='<clipPath id="shutterClip"><rect x="370" y="145" width="776" height="422"/></clipPath><g clip-path="url(#shutterClip)">'+g(0,-412*lift,shutter)+'</g>';
 let inside=g(625,289,dinerKid(8,t,-1,{wave:true,talk:t>3.4&&t<4.7}),.70);
 let ledge=r(515,404,226,145,4,'#24766a',line,4)+r(501,399,250,26,4,'#eea64d',line,4)+g(563,340,dish(1,0),.28)+steam(630,360,t,.52,3);
 const stage=marketSky(t,dark)+frontDesign()+inside+ledge+doors+opacity(dark*.37,r(335,-2,867,579,6,'#362353'))+roofM()+g(347,212,lanternM(t,1,dark))+g(1167,212,lanternM(t,-1,dark));
 const spin=close?ease(t,1.52,2.32):ease(t,2.55,3.35),open=close?spin<.5:spin>.5,bounce=sin(spin*3.14159);
 const placard=g(972,301,mark('M-107 0L0 -88L107 0',7,'#683021')+e(0,-88,10,10,'#ffd958',line,4)+stretch(0,9,Math.max(.025,Math.abs(1-2*spin)),1,r(-127,-48,254,96,16,'#48241b',line,6)+r(-120,-41,240,82,11,open?'#088266':'#b03026','#ffe479',4)+word(0,16,open?'开张啦':'打烊啦',49,milk,line,5)),1,5*sin(t*1.9)+bounce*12);
 let travel=close?ease(t,2.85,5.32):ease(t,.4,2.35);
 let x=close?812-338*travel:479+333*travel,walk=travel>0&&travel<1;
 let wink=close?t>4.6:t>3.32;
 let keeper=g(x,350,flip(figure(2,t,walk,wink,bounce),!close&&walk?-1:1),.746);

 let progress=close?ease(t,0,3.08):ease(t,3.17,5.62);
 let guest=g(close?443-655*progress:-155+607*progress,371,flip(figure(guestId,t+.55,progress>0&&progress<1,close?t<1.1:t>5.41),close?1:-1),.732);
 let plant=g(1162,489,rep(9,i=>g(0,3,cut('M0 0Q-44 -78 0 -119Q49 -72 0 0Z',i%2?'#65ae47':'#287647',3)+mark('M0 0L0 -88',3,'#afce58'),.74+.17*cos(i*7),-67+i*17))+rim('M-55 -6L-42 85H42L54 -6Z','#be5826',4)+r(-65,-9,130,23,7,'#fc9d4a',line,5)+g(0,47,bloom,1.28));
 return stage+plant+placard+keeper+guest+opacity(hold(t,close?2.17:3.18,close?2.3:3.3,close?2.66:3.82,close?3:4.07),bright(855,259,1.25,14)+bright(1085,354,1,-5))+
 g(169,59,r(-144,-34,288,68,21,'#352025',line,4)+r(-139,-29,278,58,16,close?'#934233':'#136862','#ffe69c',3)+word(0,11,'第 '+(close||report?.preview?report.day:saved.day)+' 天 · '+(close?'傍晚':'清晨'),32,milk))+
 opacity(ease(t,4.75,5.3),g(close?654:729,164+5*sin(4*t),r(-186,-43,372,85,37,milk,line,5)+g(0,0,flip(p('M-65 36L-117 78L-99 33',milk,line,4)+mark('M-99 34l32 4',11,milk),close?1:-1))+word(0,13,close?'明朝再来嗦粉！':'早啊，'+people[guestId]+'！',37,'#8e2b15'),.95,-3))
}
function shopMovie(close){
 const v=close?report.last:report?.preview?DEMO.guest:current.guest;
 let lines=close?['送走最后一位街坊，'+people[v]+'挥手道别。','小满把门牌翻到背面。','落闸，数数今天的收成。']:['柳江天亮，第一锅汤开了。','升起卷帘，翻开招牌。',people[v]+'来了，今天第一碗是'+(report?.preview?recipes[DEMO.id]:current.d).name+'。'];
 pageMarket('cinema','<div class="filmM"><div id="shopWindow">'+svg(1280,720,'<g id="doorsM"></g>')+'</div><div class="filmBar"><b id="sayM"></b>'+clockTools('endMovieM()')+'</div><i class="timeM"></i></div>');
 eventState.close=close;
 let notes=close?[[.1,784],[.41,659],[.76,523],[1.74,0],[2.41,392],[3,196],[3.29,220],[3.5,196],[4.91,0],[5.26,392],[5.48,523],[5.7,659]]:[[.09,523],[.25,659],[.5,784],[1.2,392],[1.44,440],[1.97,523],[2.34,659],[2.64,0],[3.25,1046],[3.46,1318],[4.2,659],[4.5,784],[5.2,880],[5.43,1046]];
 runMarket(t=>{
  if(t>=6.6){endMovieM();return}
  $('doorsM').innerHTML=shopArt(t,close,v);$('sayM').textContent=lines[t<1.95?0:t<4.32?1:2];
  market.querySelector('.timeM').style.width=(t/6.6*100)+'%';mSound(t,notes)
 })
}
function endMovieM(){
 if(eventState?.type!=='cinema')return;
 if(eventState.close)showReport();
 else if(report?.preview){exitMarket();playReel(null,()=>shopMovie(true))}
 else{exitMarket();clock=0;current.arrived=0;render();layoutStreet(true)}
}
function settleMarket(bills){
 let d=report,done=challenge(d.day)[2](bills);
 if(d.score===d.n*100)saved.perfectDay=true;
 d.last=bills.at(-1).guest;d.first=bills.filter(b=>b.first).map(b=>b.guest);
 d.xp=saved.street.xp;d.extra=done?1:0;
 saved.shifts=(saved.shifts||0)+1;
 d.stamp=saved.shifts;d.wage=d.stamp%3===0?60:0;
 if(storyMode==='tour')tour13.settle(d);
 d.feast=storyMode==='free'&&!d.story&&scheduleF()===2&&bills.every(v=>v.score>=90)&&bills.filter(v=>v.fly>0).length>=3?30:0;
 saved.street.tickets+=d.extra;saved.cash+=d.wage+d.feast;d.bank=saved.cash;
 saved.lastMarket=JSON.parse(JSON.stringify(d));persist();shopMovie(true)
}
function showReport(replay=false){
 let d=report,newLevel=rank(d.xp)>rank(d.xp-d.score);
 let bars=['招待','厨艺','加料'].map((v,i)=>'<div class="resultBar"><b>'+v+'</b><span><i></i></span><strong>0%</strong></div>').join('');
 let counts=['餐费','小费','游玩券'].map((v,i)=>'<div class="countM">'+v+'<strong>—</strong></div>').join('');
 pageMarket('ledger','<div class="marketGrid"><div class="m-illustration">'+svg(660,720,'<g id="cashScene"></g>')+'<div class="m-ribbon">第 '+d.day+' 天 · '+d.n+' 碗</div><strong class="m-guest" id="rankNotice"></strong></div>'+
 '<section class="m-book"><div class="m-kicker">桂姨米粉铺　·　每日小账本</div><h1>'+(d.preview?'收档结算 · 试映':'收档结算')+'</h1>'+bars+'<div class="m-line">'+counts+'</div><p class="earningsM" id="earnings"></p><div id="mRank"></div><div id="ledgerFoot">'+clockTools('finishTally()')+'</div></section></div>');
 eventState.replay=replay;eventState.promoted=newLevel;
 runMarket(t=>paintReport(t))
}
function finishTally(){if(eventState.type!=='ledger')return;eventState.t=7;eventState.paused=false;eventState.note=99;paintReport(7)}
function paintReport(t){
 const s=eventState,d=report;
 let a=s.replay?7:t,score=Math.round(d.score/d.n*ease(a,.36,2.96)),coins=ease(a,3,4.4);
 let xp=Math.round(d.xp-d.score+d.score*ease(a,4.5,5.94)),lv=rank(xp);
 let art=cache('afterhours10',()=>grad('starSky','#27416c','#ca6058')+r(0,0,660,720,0,'url(#starSky)')+rep(56,i=>e(13+i*174%651,i*47%635,3,3,'#ffdc7f'))+opacity(.14,rays(334,292,.8,'#fff7bc')));
 let showCoins=rep(12,i=>{
  let q=norm(a,2.51+i*.14,3.3+i*.14);
  return q>0&&q<1?g(170+342*q,434-267*sin(q*Math.PI)+i*5,stretch(0,0,.18+.8*Math.abs(cos(10*q)),1,e(0,0,23,23,'#ffc61b','#8a471c',4)+word(0,8,'¥',22,'#90391e')),1,160*q):''
 });
 let med=g(484,207,rep(14,i=>g(0,0,r(-16,-105,32,63,4,'#eb7021',line,4),1,i*360/14))+e(0,0,96,96,'#ffcc33',line,5)+e(0,0,84,84,'#ffec74','#bc531a',4)+word(0,-22,'平均分',25,'#8f3b16')+word(0,40,score,63,'#b83112',milk,5),pop(a,.05,.52),7);
 let counter=g(0,487,wood)+g(0,666,trimCounter)+g(486,446,jar6(),1.54)+g(82,436,dish(0),.59);
 let pieces=rep(12,i=>opacity(coins*12-i,g(378,540-7*i,e(0,0,36,12,'#f4a717',line,3)+e(0,-5,36,11,'#ffe069','#973c0d',2))));
 let stream=rep(s.promoted&&a>5.8?40:0,i=>g(i*131%660,((t-5.8)*212+i*89)%735,r(-6,-11,11,19,1,['#fff58a','#e64726','#52e6cf'][i%3]),1,t*180+i*47));
 $('cashScene').innerHTML=art+g(218,302,dinerKid(2,t,1,{wave:a>4.7,happy:true,talk:a>3.4&&a<4.3}),1.29)+med+counter+pieces+showCoins+stream;
 if(s.done)return;
 [...market.querySelectorAll('.resultBar')].forEach((el,i)=>{
  let n=Math.round(d.ratings[i]*ease(a,.15+i*.82,1+i*.82));el.querySelector('i').style.width=n+'%';el.querySelector('strong').textContent=n+'%'
 });
 [...market.querySelectorAll('.countM strong')].forEach((el,i)=>el.textContent=(i===2?'× ':'¥ ')+Math.round([d.total-d.tips,d.tips,d.tickets+d.extra][i]*ease(a,2.7+i*.37,3.63+i*.37)));
 $('earnings').textContent=a<3.5?'正在核对小票…':'今日收入 ¥'+Math.round((d.total+d.wage+(d.feast||0)+(d.prize13||0))*ease(a,3.52,4.5))+(d.craftPay?' 含工钱和奖励 ¥'+d.craftPay:'')+(d.prize13?(d.table13?' 宴赏 ¥'+d.prize13:' 稿费 ¥25'):'')+(d.wage?' 工钱 ¥60':'')+(d.feast?' 宴赏 ¥30':'')+'　存款 ¥'+d.bank;
 $('rankNotice').textContent=a<5?'辛苦啦，小满！':s.promoted?'升级啦！'+titles[lv]:'今天也辛苦啦！';
 $('mRank').innerHTML='<b>Lv.'+(lv+1)+'　'+titles[lv]+'　+'+Math.max(0,xp-d.xp+d.score)+' 分</b><div><i style="width:'+(lv===6?100:xp%350/3.5)+'%"></i></div>';
 if(!s.replay)mSound(a,[[.18,440],[.91,659],[1.74,784],[2.6,880],[2.92,0],[3.22,0],[3.5,0],[3.8,0],[4.1,0],[4.45,1047],[5.22,659],[5.44,784],[5.65,988],[5.88,1318,.26]]);
 if(a>=6.05){
  s.done=true;
  $('ledgerFoot').innerHTML='<div class="m-line">'+mButton('重看','showReport()','dark')+(d.preview?mButton('回放映室','programM()','big green'):(d.table13&&!d.history?mButton('揭晓宴评','feast13.result()','big green night'):d.letter13&&!d.history?mButton('拆开回信','tour13.reply('+d.letter13.i+','+d.letter13.a+',true)','big green night'):mButton('去逛夜市','nightMarket()','big green night')))+'</div>'
 }
}

function nightMarket(){
 let d=report,stamp=(d.stamp-1)%3+1,entries=[
  ['粉碗翻翻乐','配对赢新衣','pairsStart()',g(52,48,silkBall(),.82)],
  ['接绣球','手速挑战','mBrowse(&quot;game&quot;)',g(51,45,lion(),.5)],
  ['画报铺','布置店面','wallShop()',g(51,48,notebook(),.36,-8)],
  ['换装间','试穿新衣','mBrowse(&quot;wear&quot;)',g(51,63,newHat(1),.47)],
  ['花车游行','街坊 '+crowd().length+' / 7','mBrowse(&quot;parade&quot;)',g(50,49,wheel(0),.83)],
  ['升级铺','添置家伙','mBrowse(&quot;shop&quot;)',g(51,46,bareSkim8(),.37,1)]
 ];
 const text=d.first.length?d.first.map(i=>people[i]).join('、')+'加入了花车队！':'今晚的花车就要出发啦！';
 pageMarket('night','<div class="marketGrid"><div class="m-fair"><div class="m-ribbon">柳江夜市</div>'+svg(650,425,'<g id="fairStage"></g>')+'<div class="m-stamp"><strong>'+text+'</strong><div>'+rep(3,i=>'<i class="'+(i<stamp?'stamped':'')+'">'+(i<stamp?'好':'·')+'</i>')+'<b>'+(d.wage?'三天工钱 +¥60':'再收档 '+(3-stamp)+' 天领 ¥60')+'</b></div><span>'+challenge(d.day)[0]+'　'+(d.extra?'达成！多得 1 张券':'明天再接再厉')+'</span>'+'<div>'+mButton('★ 奖章册 '+honorsM.filter(row=>row[2]()).length+' / 8','medalsM()','awardsM')+mButton('飞勺闯关','fairToss12()','blue awardsM')+'</div></div></div>'+
 '<section class="m-book"><div class="m-kicker">存款 ¥'+saved.cash+'　·　游玩券 × '+saved.street.tickets+'</div><h1>收摊后，逛一逛</h1><div class="m-stalls">'+entries.map(([name,tag,action,art])=>mButton(svg(104,100,art)+'<span>'+name+'<small>'+tag+'</small></span>',action,'stall')).join('')+'</div><div class="m-line">'+mButton('回首页','report=null;exitMarket();home()','dark')+mButton('看日结','showReport(true)','blue')+(d.history?mButton('回放映室','programM()','green big'):mButton(d.story?'收档看故事':d.table13?'再摆一桌':d.letter13?'继续寻味':'准备下一天','tour13.next()','green big next-day'))+'</div></section></div>');
 let roster=crowd(),art=grad('fair','#2d254e','#8a5982')+r(0,0,660,430,0,'url(#fair)')+rep(35,i=>bright(i*83%650,i*43%244,.22,9))+e(541,87,49,49,'#ffefae')+
 rep(19,i=>g(i*38,187+cos(i*5)*11,r(-20,0,42,136,1,'#233456')+p('M-34 0Q0 -10 0 -29Q9 -11 30 0Z','#1a2543')+rep(4,k=>r(-14+k%2*18,9+Math.floor(k/2)*28,11,17,2,'#efa743'))))+
 r(0,244,659,195,1,'#236278')+rep(24,i=>r(i*57%654,253+i*13%53,42,4,1,'#75dcd4'))+r(0,310,658,142,2,'#b47845',line,5)+rep(4,k=>mark('M0 '+(334+k*31)+'h655',4,'#854a2e'));
 runMarket(t=>{
  let k=Math.floor(t/4)%Math.max(1,roster.length),i=roster[k]??8;
  $('fairStage').innerHTML=art+rep(5,n=>g(n*162,49,lanternM(t+n,n%2?-1:1,1),.57))+
  g(146,183,figure(2,t,false,true),.538)+g(495,180,figure(i,t+.45,false,true),.55)+g(326,331,boat(t,1),.54)+rep(16,n=>g(n*91%650,(n*97+t*62)%412,r(0,0,7,13,1,n%2?'#ff8d54':'#fce46b'),1,t*56+n))
 })
}
function pairsStart(){
 let stock=saved.street.tickets;
 pageMarket('flips','<section class="m-book matchM"><h1>粉碗翻翻乐</h1><div class="sampleM">'+svg(540,156,g(15,0,dish(0),.53)+g(287,0,dish(0),.53))+'</div><p>每次翻两张，找到相同的粉。用 8 次机会配齐 4 对，就能赢一件新衣。没有倒计时。</p><b>游玩券 × '+stock+'</b><div class="m-line">'+mButton('回夜市','nightMarket()','dark')+mButton(stock?'用 1 张券开玩':'游玩券不足','dealPairs()','green',!stock)+'</div></section>')
}
function dealPairs(){
 if(eventState?.type!=='flips'||saved.street.tickets<1)return;
 const cards=[0,1,2,3].flatMap(n=>{let dish=(report.day+3*n)%12;return [dish,dish]});
 for(let i=7;i>0;i--){let j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]}
 saved.street.tickets--;persist();
 pageMarket('playing','<div class="matchPlay"><div class="matchHead"><strong>粉碗翻翻乐</strong><b id="attemptsM">剩 8 次 · 0 / 4 对</b>'+mButton('回夜市','nightMarket()','dark')+'</div><div class="cardGrid">'+cards.map((id,k)=>'<button class="matchCard" aria-label="翻开第'+(k+1)+'张" onclick="turnPair('+k+')"><span class="cardBack">'+svg(160,154,g(80,69,silkBall(),1.05))+'</span><span class="cardFront">'+iconDishW(id)+'<b>'+recipes[id].name+'</b></span></button>').join('')+'</div><div id="pairNote">翻开两张，找出相同的米粉。</div></div>');
 Object.assign(eventState,{cards,picks:[],wins:0,turns:8})
}
function turnPair(k){
 const s=eventState,els=market.querySelectorAll('.matchCard'),b=els[k];
 if(s.type!=='playing'||s.lock||!b||b.disabled)return;
 b.classList.add('flipped');b.disabled=true;b.setAttribute('aria-label',recipes[s.cards[k]].name);s.picks.push(k);beep(523,.09);
 if(s.picks.length<2)return;
 let [x,y]=s.picks,hit=s.cards[x]===s.cards[y];s.lock=true;s.turns--;if(hit)s.wins++;
 $('attemptsM').textContent='剩 '+s.turns+' 次 · '+s.wins+' / 4 对';
 $('pairNote').textContent=hit?'对上啦！':'记住它们的位置。';
 setTimeout(()=>{
  if(s!==eventState)return;
  for(let i of [x,y]){
   if(hit)els[i].classList.add('matched');
   else{els[i].classList.remove('flipped');els[i].disabled=false;els[i].setAttribute('aria-label','翻开第'+(i+1)+'张')}
  }
  if(hit)metalTap();
  if(s.wins===4||s.turns===0){
   if(s.wins===4&&s.turns===4)saved.flawlessPairs=true;
   let prize=s.wins===4?outfitReward():'配好了 '+s.wins+' 对，差一点！';persist();
   $('pairNote').innerHTML='<b>'+prize+'</b>'+mButton('再玩一次','pairsStart()','blue')+mButton(s.wins===4?'去换装':'逛夜市',s.wins===4?'mBrowse(&quot;wear&quot;)':'nightMarket()','green');
   return
  }
  s.picks=[];s.lock=false
 },hit?490:1280)
}

// The projector plays in isolation. A re-opened ledger only reads the previous payout.
function programM(){
 report=null;home();
 const last=saved.lastMarket;
 const entry=last?mButton('重返第 '+last.day+' 天夜市 · 查看账本','openArchive()','blue archiveM'):'<p>完成一天营业，这里会留下当天的账本和夜市入口。</p>';
 pageMarket('film','<div class="marketGrid"><div class="m-fair">'+svg(1280,720,'<g id="trailerM"></g>')+'<div class="m-ribbon">老街放映室</div></div>'+
 '<section class="m-book"><div class="m-kicker">桂姨米粉铺　·　街坊故事</div><h1>米粉铺的一天</h1><p>从清早翻牌开张，到打烊数小费。试映不改变存档。</p>'+
 mButton('▶ 看完整一天 · 约 42 秒','previewDay()','green fullM')+mButton('▶ 只看阿桃嗦粉','exitMarket();playReel()','soloM')+entry+
 '<div class="m-line">'+mButton('回首页','exitMarket();home()','dark')+mButton('奖章册','medalsM()','blue')+mButton('飞勺闯关','routeF()','big green')+'</div></section></div>');
 runMarket(t=>{$('trailerM').innerHTML=shopArt(t%6.6,false,DEMO.guest)})
}
function previewDay(){
 let total=recipes[DEMO.id].price+5;
 report={preview:true,n:1,day:1,total,tips:5,score:DEMO.score,xp:DEMO.score,tickets:1,extra:1,ratings:[100,100,100],bank:total,wage:0,last:DEMO.guest};
 shopMovie(false)
}
function openArchive(){
 if(!saved.lastMarket)return;
 report={...saved.lastMarket,history:true};nightMarket()
}

const honorsM=[
 ['头锅鲜','完整收档一天',()=>saved.shifts>=1],
 ['碗碗香','有一天每碗满分',()=>saved.perfectDay],
 ['街坊缘','招待全部七位街坊',()=>crowd().length===7],
 ['好手艺','获得首枚熟客铜牌',()=>crowd().some(id=>visit(id).badge>0)],
 ['画报迷','收藏四张新画报',()=>saved.artCollection?.length===6],
 ['巧记性','翻牌一次也没错',()=>saved.flawlessPairs],
 ['三朝早','领到第一次工钱',()=>saved.shifts>=3],
 ['十二味','集齐十二页故事粉谱',()=>saved.story?.pages===12]
];
function medalsM(){
 const from=eventState.type,earned=honorsM.filter(([, ,ok])=>ok()).length;
 const items=honorsM.map(([title,hint,ok],k)=>{
  const yes=!!ok(),color=['#136454','#b33218','#31548e','#8b3970'][k%4];
  const pin=svg(115,122,g(57,48,cut('M-29 20L-46 68L-18 63L-6 73L0 41L10 73L24 60L44 67L28 20Z',color,3)+rep(12,j=>g(0,0,r(-10,-45,20,30,4,'#db6a18',line,3),1,j*30))+e(0,0,39,39,'#fed254',line,4)+e(0,0,32,32,'#fff8c2','#ac5711',2)+word(0,15,yes?title[0]:'?',43,color)));
  return '<div class="medal '+(yes?'won':'')+'">'+pin+'<div><b>'+title+'</b><small>'+hint+'</small></div></div>'
 }).join('');
 pageMarket('medals','<section class="m-book booklet"><div class="m-kicker">米粉街荣誉册　·　已获 '+earned+' / '+honorsM.length+'</div><h1>小满的奖章</h1><div class="badgesM">'+items+'</div>'+(from==='night'?mButton('回夜市','nightMarket()','green'):mButton('回放映室','programM()','green'))+'</section>')
}
