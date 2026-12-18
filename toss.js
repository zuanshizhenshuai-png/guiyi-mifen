'use strict';
// 飞勺十二站。坐标、瞄准线、金币和接触检测共用同一条抛物线。
const stopsF=[
 // 菜号，食客，三勺配料，地名，移动幅度，角频率，蒸笼高度，侧风
 [0,0,'酸笋 炸腐竹 花生','柳江边',0,0,0,0],
 [1,6,'卤牛肉 锅烧 黄豆','象鼻山',49,1.42,0,0],
 [4,1,'熟肉末 紫苏 酸豆角','南宁早市',78,1.86,0,0],
 [2,7,'熟肉末 豆角 黄皮酱','骑楼茶楼',0,0,169,0],
 [6,3,'熟肉末 花生碎 葱花','融水鼓楼',69,1.67,192,0],
 [8,4,'牛巴 葱花 牛巴汁','玉林圩日',91,1.99,207,0],
 [5,5,'豆芽韭菜 豆角 吊烧肉','宜州河畔',0,0,0,59],
 [10,1,'叉烧 酸黄瓜 花生','宾阳凉亭',76,1.89,0,71],
 [7,6,'猪肝 瘦肉 粉肠','漓江渡口',96,2.18,0,90],
 [9,7,'豆芽 蛋液 葱花','夜市排档',76,2.02,163,54],
 [3,4,'酸笋 瘦肉 葱花','中山夜市',99,2.36,198,66],
 [11,3,'烧鸭 黄瓜丝 蒜末','老街总决赛',109,2.62,211,76]
];
const wishesF=[
 ['咔嚓一声，来点脆的！','炸腐竹','紫苏','熟肉末','脆得响，过瘾！'],
 ['要酸爽的，豆角切碎点。','酸豆角','花生','卤牛肉','这一口酸得醒神！'],
 ['来点紫色的香叶，闻着就香。','紫苏','葱花','木耳','就是这个香！'],
 ['给我来几片带卤香的牛肉。','卤牛肉','锅烧','木耳','卤得够味！'],
 ['来把青绿的小葱，香一点。','葱花','酸笋','黄豆','葱香扑鼻啵！'],
 ['加点红皮的，嚼起来香喷喷。','花生','黄豆','蒜末','花生越嚼越香！'],
 ['配两片黑黑的，吃着有弹性。','木耳','烧鸭','紫苏','这木耳，爽口！'],
 ['天热，来点清凉的瓜丝咯。','黄瓜丝','酸笋','蒜末','清清爽爽，舒服！']
];
const toolsF=[
 ['原味钢盆',0,'小满的第一只钢盆', '#297368'],
 ['招财勺',3,'金币吸附范围加大', '#c02e1d'],
 ['宽口盆',6,'接料范围加宽两成', '#2166ad'],
 ['定风勺',10,'拖动时盆速减半', '#762688']
];
const recordsF=()=>saved.flights||[];
const starsF=()=>recordsF().reduce((a,b)=>a+(b||0),0);
const limitF=()=>Math.min(11,Array.from({length:12},(_,i)=>recordsF()[i]||0).filter(Boolean).length);
const boundF=(x,a,b)=>Math.max(a,Math.min(x,b));
const toolF=()=>saved.spoon||0;
const plateF=()=>saved.tossMode??0;
const firstF=()=>saved.nextStop==null?limitF():Math.min(saved.nextStop,limitF());
const listF=id=>recipes[id].steps.flatMap(s=>s.items||[]);
const starLineF=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const teeF=(x,y,ang=0,k=1)=>'translate('+x+' '+y+') rotate('+ang+') scale('+k+')';
function coinF(){
 return e(1,4,32,32,'#bf5b11',line,4)+e(0,0,32,32,'#ffd332',line,4)+e(0,0,24,24,'#ffa119','#fff485',4)+
  g(0,0,star,.63,8)+mark('M-26 -14Q-22 -24 -11 -27',5,'#fffad2')
}
function scoopF(){
 return metal('steelF',chrome)+mark('M-74 15L-224 112',28,line)+mark('M-74 15L-224 112',19,'#c0d7e1')+
 g(-174,82,r(-68,-20,135,41,14,'#e45920',line,5)+r(-60,-15,120,8,5,'#ffb839'),1,-32)+
 g(-153,66,hand(2),1.58,33)+
 p('M-105 0Q-96 70 -25 70H24Q92 70 105 0Z','url(#steelF)',line,5)+
 e(0,0,107,36,'#d7edf1',line,5)+e(0,0,96,29,'#4c6577','#fffef9',4)+mark('M-81 30Q-67 47 -48 48',6,'#fff')
}
function steamerF(h){
 return rep(4,i=>g(0,i*54,r(-91,0,182,56,11,'#bd6426',line,4)+r(-88,5,176,43,9,'#eca947')+mark('M-82 18H82M-82 38H82',3,'#cc722d')+
 rep(4,j=>r(-78+j*46,4,18,48,3,'#fac875','#88461c',2))))+
 p('M-96 0Q-70 -50 0 -47Q70 -50 96 0Z','#ffca5b',line,5)+r(-99,-8,198,23,9,'#ae531f',line,4)+
 r(-27,-60,54,23,9,'#a4451a',line,4)+mark('M-61 -16Q-36 -32 -10 -32',6,'#fff6ba')+word(0,96,'蒸',40,'#863219',milk,4)
}
function viewF(n){
 const dusk=n>=9,orange=n>=6&&!dusk;
 const sea=dusk?'#347191':orange?'#48a6a2':'#43baca';
 const sky=grad('arcSky',dusk?'#31254d':orange?'#ff9449':'#49c7ee',dusk?'#b86986':orange?'#ffe28c':'#fff3b4');
 const hills=rep(12,i=>g(111*i-33,292+27*cos(i*5),p('M-108 79Q-55 54 -49 -17C-47 -97 -38 -117 -14 -128C26 -146 45 -71 45 -9Q48 52 95 69Z',dusk?'#444963':i%2?'#51a79c':'#378798')+p('M-47 27Q-46 -105 -14 -128L-19 -65L3 -88L-20 -39L-26 -7Z',dusk?'#635c7a':'#7fceb2'),.65+.27*sin(i*7)));
 const shore=rep(7,i=>g(165*i+15,316+7*sin(i*6.8),r(-70,-63,134,74,2,dusk?'#314769':'#fcd99b','#55352d',3)+rep(5,j=>r(-64+j*25,-44,16,39,1,dusk?'#ffb44a':'#9f5040',ink,2))+p('M-90 -59L-53 -85H49L84 -59Z','#32505a',ink,4)+mark('M-76 -54H70',5,'#da7438'),.72+.24*sin(i*4)));
 const rail=rep(13,i=>r(i*94-14,364,27,86,1,'#ad5527',ink,3)+r(i*94-17,349,33,17,4,'#ffbc5b',ink,4))+r(0,373,1080,13,2,'#da7a38',ink,3);
 const cloth=rep(14,i=>g(i*80-21,-5,p('M0 0H80V46Q40 85 0 46Z',i%2?'#dc3923':'#ffe6a8',line,4)+r(4,8,72,12,2,i%2?'#f86946':'#fff9d9')+mark('M10 41Q40 61 70 41',4,i%2?'#961e20':'#edb669')));
 return sky+r(0,-340,1080,902,1,'url(#arcSky)')+e(292,148,72,72,'#fff7bb50')+e(292,148,55,55,'#fff9c2')+
 (dusk?rep(33,i=>bright(i*47%1079,i*71%310,.15+(i%4)*.05,0)):rep(4,i=>g(i*280+32,130+51*cos(5*i),e(0,0,65,11,'#fffae4')+e(-21,-8,25,16,'#fffae4')+e(12,-16,30,22,'#fffae4'))))+
 hills+shore+bridgeF(n,dusk)+r(0,327,1080,190,0,sea)+rep(54,i=>r(i*49%1080,335+(i*37)%103,29+i%20,4,2,'#fff7b791'))+rail+cloth+
 g(46,83,lanternM(2,1,dusk?1:.2),.83)+g(1032,83,lanternM(3,-1,dusk?1:.2),.83)
}
function counterF(){
 return r(-10,423,1100,362,0,'#c26a39',line,6)+rep(6,i=>g(0,429+31*i,r(-10,0,1100,30,1,i%2?'#f0ad57':'#f9bc6b')+mark('M0 4H1080',4,'#ffe59a')+rep(6,j=>e((j*332+i*72)%1120,17,36,3,'#ac52293d'))))+
 r(-4,597,1090,46,1,'#934029',line,5)+r(-4,603,1090,6,0,'#ffc268')+rep(33,k=>p('M'+(35*k)+' 634l16 -17 16 17','none','#ffc65f',5))
}
function toolBandF(){
 let i=toolF();
 return i?g(0,94,r(-59,-16,118,32,13,toolsF[i][3],line,3)+word(0,7,toolsF[i][0],21,'#fff2ad')):''
}
function trayF(s){
 let a=s.base.concat(s.landed),z=s.radius/185;
 let contents=bare(bowl(s.id,a,false,s.job?.spiceChoice??1,'',s.scatter));
 return g(0,0,g(-230*z,-122*z,contents,z)+toolBandF()+e(0,0,s.radius,.38*s.radius,'none','#fffdbd',3)+
 '<g id="bullF">'+e(0,0,45,18,'#ffe18499',line,4)+e(0,0,44,17,'#fff5ad','#f7431f',6)+e(0,0,17,8,'#ed371a')+'</g>')
}
function fxF(x,y,hit,perfect){
 let colors=perfect?['#ffe837','#fffadc','#ff7c21','#fc4033']:['#ffffff','#8bede2','#ffe94d'];
 return g(x,y,rep(hit?25:10,k=>g(0,0,'<g class="popF" style="--reach:'+(-42-(k*47%104))+'px">'+(k%2?r(-5,-6,10,15,2,colors[k%colors.length],ink,1):bright(0,0,.28+.05*(k%4)))+'</g>',1,k*137)))
}
function shotF(i=0,job=null){
 const day=!!job,n=boundF(i,0,11),stop=stopsF[n];
 const hard=day&&plateF()===2,id=day?job.d.id:stop[0],client=day?job.guest:stop[1];
 const names=day?[]:stop[2].split(' '),all=listF(id);
 const s={day,n,id,job,client,names,hard,base:day?bowlContents(job):all.filter(v=>!names.includes(v)&&!(v==='半肥瘦肉'&&id===5)),
  scatter:{...(job?.scatter||{})},landed:[],gold:0,centers:0,chain:0,hearts:day?2:5,
  time:0,swing:0,phase:'aim',tries:0,paused:false,actor:-1,last:performance.now(),
  amp:day?(hard?99:job.number>1?45:0):stop[4],speed:day?(hard?2.08:1.35):stop[5],
  tower:day?(hard&&job.number>2?170:0):stop[6],wind:day?0:stop[7],radius:toolF()===2?149:124};
 if(day){
  const wish=wishesF[(job.guest+saved.day+job.number-2)%wishesF.length];s.wish=wish;
  let opts=wish.slice(1,4),k=Math.floor(Math.random()*3);s.opts=opts.slice(k).concat(opts.slice(0,k))
 }
 const info=day?people[client]+'想加一勺':stop[3]+'　·　第 '+(n+1)+' 站';
 const buttons=day?mButton('原味出餐','skipF()','dark passF'):mButton('选关','routeF()','dark mapF');
 pageMarket('sling','<section class="panoramaF"><header class="topF"><div><small>'+info+'</small><b>'+recipes[id].name+'</b></div><div class="scoreF" id="scoreF"></div><div class="buttonsF">'+mButton('暂停','pauseF()','dark pauseF')+buttons+'</div></header>'+
 '<div class="sceneF" id="sceneF">'+svg(1080,640,viewF(n)+'<g id="actorF"></g>'+counterF()+
 '<g id="plateF"></g><g id="towerF"></g><g id="coinF">'+coinF()+'</g><g id="scoopF">'+scoopF()+'</g><g id="guideF"></g><g id="trailF"></g><g id="snackF"></g><g id="sparkF"></g><g id="flyTextF"></g>')+
 '<div id="whoF"></div></div><div class="footF"><div id="messageF" aria-live="polite"></div><div id="gripF"></div></div><div id="shadeF" hidden></div></section>');
 eventState.f=s;
 $('gripF').innerHTML=day?s.opts.map((name,k)=>mButton(svg(112,78,g(56,39,food(name),1.1))+name,'loadF('+k+')','optionF')).join(''):
 '<div id="thumbF"><span>↗</span> 按住向右上方拖，松手抛料 <span>↗</span></div>';
 for(let el of [$('sceneF'),$('thumbF')])if(el)controlF(el,s);
 if(!day)loadF(0);
 else{
  s.phase='choose';s.air=0;s.x=774;s.h=211;
  $('messageF').textContent='按口味选加料，抛进盆赚小费。也可原味出餐。';
  $('whoF').textContent=people[client]+'说「'+s.wish[0]+'」'
 }
 $('towerF').innerHTML=s.tower?g(481,500-s.tower,steamerF(s.tower),.91):'';
 paintTrayF(s);headsF(s);frameF(s.last,s)
}

function headsF(s){
 let text=s.day?'连中 '+(s.job.beforeStreak||0)+'　·　剩 '+s.hearts+' 勺':'上料 '+s.landed.length+'/3　·　剩 '+s.hearts+' 勺';
 $('scoreF').innerHTML='<b>'+text+'</b><span>'+(s.day?'额外小费最高 ¥'+(s.hard?18:11):'◆ 金币 '+s.gold+'　◎ 正中 '+s.centers)+'</span>'
}
function paintTrayF(s){
 $('plateF').innerHTML=e(0,122,s.radius+10,15,'#4d1d2d64')+trayF(s)
}
function loadF(k){
 let s=eventState?.f;if(!s||s.paused||!['choose','aim'].includes(s.phase))return;
 s.phase='aim';if(document.activeElement?.matches('.optionF'))document.activeElement.blur();s.name=s.day?s.opts[k]:s.names[s.landed.length];
 s.x=533+(s.tries%3)*33;s.h=161;
 const slot=s.landed.length,mid=slot===1?731:slot===2?821:775;
 s.mid=mid;s.air=s.wind*(slot%2?-1:1);
 s.cx=180+(s.mid-180)*.5-s.air;
 s.cy=s.tower?111+(slot%3)*24:[206,115,254][(slot+s.n)%3];
 if(s.day){
  [...$('gripF').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
  $('whoF').textContent=people[s.client]+'说「'+s.wish[0]+'」';
 }else{
  $('whoF').textContent=s.tower?'越过蒸笼，再落进盆里！':s.wind?'有江风！看弧线瞄准。':s.amp?'盆在动，提前一点出勺！':'落在红心上，顺路吃金币！'
 }
 $('snackF').innerHTML=g(0,0,food(s.name),1.27);
 $('sparkF').innerHTML='';$('flyTextF').innerHTML='';s.collected=false;
 messageF(s);beep(483,.06);guideF(s)
}
function messageF(s){
 $('messageF').innerHTML='<b>'+s.name+'</b>　'+(s.day?'按住画面，向右上拖，松手抛料':'左右调远近，上下调高度。'+(s.hearts===5?'接住 3 勺过关！':'瞄准红心！'))
}
function flyingF(){return eventState?.f}
function pauseF(){
 let s=flyingF();if(!s||s.phase==='result')return;
 s.paused=!s.paused;s.touch=null;s.last=performance.now();
 let sh=$('shadeF');sh.hidden=!s.paused;
 if(s.paused)sh.innerHTML='<div class="receiptF"><h2>先歇口气</h2><p>按住往右推，抬高弧线，松手把配料抛进钢盆。瞄准红心，顺路吃掉金币。</p><p>'+(s.day?'猜对口味再接住才有小费。原味出餐不扣分。':'接住三勺得一星。吃到两枚金币、两次命中红心，各加一星。')+'</p>'+mButton('继续','pauseF()','green')+mButton(saved.sound?'音效 · 开':'音效 · 关','toggleSound();this.textContent=saved.sound?&quot;音效 · 开&quot;:&quot;音效 · 关&quot;','blue')+(s.day?mButton('原味出餐','skipF()','dark'):mButton(inFair12?'回夜市':'回首页','leaveF()','dark'))+'</div>'
}
document.addEventListener('visibilitychange',()=>{let s=flyingF();if(document.hidden&&s&&!s.paused)pauseF()});
function controlF(el,s){
 el.onpointerdown=ev=>{
  if(flyingF()!==s||s.paused||s.touch||s.phase!=='aim'||ev.button!==0)return;
  ev.preventDefault();el.setPointerCapture(ev.pointerId);
  s.touch={x:ev.clientX,y:ev.clientY,a:s.x,b:s.h,id:ev.pointerId,scale:1080/$('sceneF').getBoundingClientRect().width};
 };
 function move(ev){
  let m=s.touch;if(!m||ev.pointerId!==m.id)return;
  let dx=(ev.clientX-m.x)*m.scale,dy=(ev.clientY-m.y)*m.scale;
  if(Math.hypot(dx,dy)>7)m.moved=true;
  s.x=boundF(m.a+dx*1.12,343,1038);s.h=boundF(m.b-dy,84,355);
  guideF(s)
 }
 el.onpointermove=move;
 el.onpointercancel=el.onlostpointercapture=()=>{s.touch=null};
 el.onpointerup=ev=>{
  if(s.touch?.id!==ev.pointerId)return;
  move(ev);let far=s.touch.moved;s.touch=null;
  if(far)launchF(s);
  else $('messageF').textContent='按住别松，往右上方推，看虚线落到盆里再松手。'
 }
}
window.addEventListener('keydown',ev=>{
 const s=flyingF();if(!s)return;
 if(ev.key==='Escape'){if(!ev.repeat)pauseF();return}
 if(s.phase!=='aim'||s.paused||s.touch)return;
 let d=ev.shiftKey?5:18;
 if(ev.key==='ArrowLeft')s.x=Math.max(343,s.x-d);
 else if(ev.key==='ArrowRight')s.x=Math.min(1038,s.x+d);
 else if(ev.key==='ArrowUp')s.h=Math.min(355,s.h+d);
 else if(ev.key==='ArrowDown')s.h=Math.max(84,s.h-d);
 else if(ev.code==='Space'&&!ev.repeat){ev.preventDefault();launchF(s);return}
 else return;
 ev.preventDefault();guideF(s)
});
function arcF(s,u){
 let k=u*(1-u)*4;
 return [180+(s.x-180)*u-s.air*k,440-33*(1-u)-s.h*k]
}
function forecastF(s){
 // Fixed positions are known. The steel basin keeps moving while the food is airborne.
 let reach=toolF()===1?64:44,got=false,block=0;
 for(let j=1;j<=90;j++){
  let u=j/90,[x,y]=arcF(s,u);
  if(s.tower&&Math.abs(x-481)<90&&y>500-s.tower-68+Math.abs(x-481)*.36){block=u;break}
  if(!got&&Math.hypot(x-s.cx,y-s.cy)<reach)got=u
 }
 return {got,block}
}
function guideF(s){
 if(s.phase!=='aim')return;
 const {got,block}=forecastF(s);
 let color=block?'#ff592d':got?'#ffe342':'#fffce5';
 const last=arcF(s,block||1);
 $('guideF').innerHTML=rep(21,i=>{
  let u=(i+1)/22;if(block&&u>block)return '';
  return e(...arcF(s,u),i%4===0?7:5,i%4===0?7:5,color,'#492328',2)
 })+g(...last,block?word(0,18,'×',70,'#e93017',milk,6):
  e(0,0,32,14,'#ffffff5c','#3a2026',10)+e(0,0,32,14,'none',color,5)+p('M-15 -48H15L0 -24Z',color,line,3))+
  (got?e(s.cx,s.cy,40,40,'none','#fff9b3',4):'');
 if(s.touch){
  $('messageF').textContent=block?'会碰到蒸笼，再抬高一点！':s.amp?'看盆的走向，留一点提前量。':Math.abs(s.x-s.mid)<=46?(got?'红心加金币！松手！':'瞄准红心了！'):(s.x<s.mid-s.radius?'再往右推一点':s.x>s.mid+s.radius?'太远了，往回收':'能进盆，试试瞄准红心！')
 }
}
function launchF(s){
 if(s.paused||s.phase!=='aim'||s!==flyingF())return;
 s.phase='air';s.hearts--;s.tries++;s.cast=s.time;s.duration=Math.sqrt(8*s.h/2170);s.path=forecastF(s);
 $('guideF').innerHTML='';$('messageF').textContent='走你！';headsF(s);
 beep(355,.08);beep(538,.12,.07);
}
function resolveF(s,x,y,block){
 const error=Math.abs(s.x-s.bx),hit=!block&&error<=s.radius,perfect=hit&&error<=46,right=!s.day||s.name===s.wish[1];
 s.phase='feedback';s.hold=s.time;s.hit=hit;s.ok=hit&&right;s.perfect=perfect;s.miss=[x,y];
 let bonus=0,text='',label='';
 if(hit){
  s.chain++;if(perfect)s.centers++;if(s.collected)s.gold++;
  s.landed.push(s.name);s.scatter[s.name]=[230+boundF((s.x-s.bx)*.96,-124,124),[99,139,119][(s.landed.length-1)%3]];
  paintTrayF(s);metalTap();beep(perfect?988:659,.14);beep(perfect?1318:830,.18,.09);
  label=(perfect?'正中红心':'接住啦')+(s.collected?' + 金币':'');
  text=s.chain>=2?s.chain+' 连中！'+(perfect?'这手真稳！':'接得漂亮！'):'好手势，再来一勺！';
  if(s.day){
   let streak=right?(s.job.beforeStreak||0)+1:0;
   bonus=right?(s.hard?2:1)*(2+(perfect?3:0)+(s.collected?2:0))+Math.min(4,streak):0;
   s.job.bonus=bonus;s.job.flavor=right?s.name:'';s.job.chain=streak;
   if(right)s.job.scatter=s.scatter;
   text=right?s.wish[4]+' 小费 +¥'+bonus:'想要的是'+s.wish[1]+'，这勺留给我下次吃吧！';
   if(!right)label='口味猜错了'
  }
 }else{
  s.chain=0;label=block?'撞上蒸笼啦！':s.x<s.bx?'差一点，太近啦':'飞过头啦！';
  text=block?'下次抬高点，越过笼盖。':s.amp?'瞄准钢盆接下来要到的位置。':s.x<s.bx?'拖得再远一些。':'手往回收一点。';
  beep(257,.13);beep(175,.19,.12)
 }
 $('whoF').textContent=text;$('messageF').textContent=label;
 $('flyTextF').innerHTML=g(boundF(x-139,228,596),Math.min(334,y-63),word(0,0,label,42,s.ok?'#ffed71':'#fff9eb',line,9),1,-7);
 $('sparkF').innerHTML=fxF(x,y,s.ok,perfect);
 headsF(s)
}
function againF(s){
 if(s.day&&(s.hit||!s.hearts)){endBonusF(s);return}
 if(!s.day&&(s.landed.length===3||!s.hearts)){recapF(s);return}
 s.phase='aim';
 loadF(s.day?s.opts.indexOf(s.name):0);
}
function frameF(now,s){
 if(s!==flyingF()||s.phase==='result')return;
 let dt=Math.max(0,Math.min((now-s.last)*.001,.05));s.last=now;
 marketFrame=requestAnimationFrame(t=>frameF(t,s));
 if(s.paused)return;
 s.time+=dt;const t=s.time;audioF(s);
 if(s.phase!=='feedback')s.swing+=dt*(s.touch&&toolF()===3?.5:1);
 s.bx=(s.mid||775)+s.amp*sin(s.swing*s.speed);
 const age=t-s.hold||0,after=s.phase==='feedback',active=s.phase==='air';
 const u=active?Math.min(1,(t-s.cast)/s.duration):0;
 if(active||after&&age<.09)$('trailF').innerHTML=active?trailF(s,u):'';
 if(active&&s.path.got&&u>=s.path.got&&!s.collected){s.collected=true;beep(1440,.14);beep(1760,.14,.07)}
 let coin=$('coinF');coin.style.display=s.collected||s.phase==='choose'?'none':'';
 coin.setAttribute('transform',teeF(s.cx||0,s.cy||0,10*sin(t*3),1+.06*sin(t*6)));
 const jump=after&&s.hit?18*Math.exp(-age*5)*sin(16*age):0;
 $('plateF').setAttribute('transform',teeF(s.bx,440+jump,jump*.23));
 $('bullF').style.display=after||s.phase==='choose'?'none':'';
 if(Math.floor(t*15)!==s.actor){
  s.actor=Math.floor(t*15);
  $('actorF').innerHTML=g(890,290-jump,dinerKid(s.client,t,-1,{wave:after&&s.ok,happy:after&&s.ok,disappointed:after&&!s.ok,talk:after&&age<.62}),.894,3*sin(t*2))
 }
 const kick=active?Math.sin(Math.min(u*3,1)*Math.PI):0;
 $('scoopF').setAttribute('transform',teeF(180,440-kick*48,(s.touch?6:0)-kick*22,.95));
 let cargo=$('snackF');
 cargo.style.display=after&&(s.hit||age>.44)?'none':'';
 let [x,y]=arcF(s,u);
 if(after){x=s.miss[0]+age*(s.x>s.bx?95:-95);y=s.miss[1]+1170*age*age-83*age}
 cargo.setAttribute('transform',teeF(x,y,active?u*341:after?181*age:sin(t*4)*3,active?1.14:1));
 if(active&&((s.path.block&&u>=s.path.block)||u>=1)){
  let at=s.path.block||1;resolveF(s,...arcF(s,at),s.path.block)
 }
 if(after&&age>(s.day?1.65:1.06))againF(s)
}

let inFair12=false;
function fairToss12(){inFair12=true;routeF()}
function leaveF(){
 if(inFair12){inFair12=false;nightMarket();return}
 exitMarket();home();layoutStreet(true)
}
function tryBonusF(j){
 if(mode!=='day'||j.story||storyMode==='tour'||!plateF()||j.attempted)return;
 j.attempted=true;
 let last=jobs.filter(v=>v.done).sort((a,b)=>b.served-a.served)[0];
 j.beforeStreak=last?.chain||0;
 shotF((saved.day-1)%4*3+((j.number-1)%3),j)
}
function endBonusF(s){
 exitMarket();render();layoutStreet(true);
 if(s.job.bonus)toast(s.job.flavor+'加好了！'+s.job.chain+' 连中　小费 +¥'+s.job.bonus)
}
function skipF(){
 let s=flyingF();if(!s?.day)return;
 if(!s.job.bonus)s.job.chain=0;
 endBonusF(s)
}
function plateModeF(n,quiet=false){
 saved.tossMode=n;
 [...market.querySelectorAll('.seasonF')].forEach((b,k)=>b.setAttribute('aria-pressed',k===n));
 $('tipF').textContent=['加好辣度就能直接出餐。','猜口味，飞勺加料。每碗多赚至多 11 元，可跳过。','移动钢盆，后半场加蒸笼。每碗多赚至多 18 元。'][n];
 if(!quiet){persist();beep(508+70*n,.09)}
}
function optF(){
 return '<div class="m-paces">'+['原味出餐','飞勺加料','高手飞勺'].map((label,k)=>mButton(label,'plateModeF('+k+')','seasonF')).join('')+'</div><p id="tipF"></p>'
}
function recapF(s){
 if(s.phase==='result')return;
 s.phase='result';let ok=s.landed.length===3;
 let count=ok?1+Number(s.gold>=2)+Number(s.centers>=2):0;
 let total=starsF(),prev=recordsF()[s.n]||0,delta=Math.max(0,count-prev),prize=delta*5;
 if(delta){
  saved.flights??=[];saved.flights[s.n]=count;saved.cash+=prize;
  if(!prev)saved.street.tickets++;
  saved.nextStop=limitF();persist()
 }
 const unlock=toolsF.find(row=>row[1]>total&&row[1]<=starsF());
 const next=toolsF.find(row=>row[1]>starsF());
 let caption=ok?(s.n===11?'十二站通关！':s.centers===3?'神勺，三发全中！':'好嘢！过关啦！'):'还差 '+(3-s.landed.length)+' 勺！';
 let flavor=unlock?'解锁了'+unlock[0]+'，去选关页装备。':!ok?'这局可以重新来，免费的。':next?'再攒 '+(next[1]-starsF())+' 星解锁「'+next[0]+'」':starsF()===36?'满星粉王！十二碗都端稳了。':'去其他站挑战满星吧！';
 $('shadeF').hidden=false;
 $('shadeF').innerHTML='<div class="receiptF"><small>飞勺十二站　·　第 '+(s.n+1)+' 站</small><h2>'+caption+'</h2><div class="prizeF" aria-label="'+count+' 星">'+[0,1,2].map((k)=>'<i style="animation-delay:'+k*.14+'s" class="'+(k<count?'wonF':'')+'">★</i>').join('')+'</div>'+
 '<div class="aimStats">'+['接住 '+s.landed.length+'/3','金币 ×'+s.gold,'红心 ×'+s.centers].map((v,k)=>'<b class="'+([ok,s.gold>=2,s.centers>=2][k]?'yesF':'')+'">'+v+'</b>').join('')+'</div>'+
 '<p>'+(prize?'新星奖励 +¥'+prize+(!prev?'　游玩券 +1':'')+'<br>':'')+flavor+'</p>'+
 '<div class="m-line">'+mButton('选关装备','routeF()','dark')+mButton('再来一局','shotF('+s.n+')',ok?'blue':'green')+'</div>'+
 (ok&&s.n!==11?mButton('下一站　'+recipes[stopsF[s.n+1][0]].name+' ▶','shotF('+(s.n+1)+')','green nextF'):
 !ok&&!s.bought?mButton('加赛补 '+(3-s.landed.length)+' 勺 ¥6　·　存款 ¥'+saved.cash,'buyShotF()','nextF',saved.cash<6):'')+
 mButton(inFair12?'回夜市':'回粉铺','leaveF()','exitF')+'</div>';
 for(let k=0;k<count;k++)beep([660,830,1046][k],.19,k*.14)
}
function buyShotF(){
 let s=flyingF();if(!s||s.day||s.bought||s.phase!=='result'||s.landed.length===3||saved.cash<6)return;
 saved.cash-=6;persist();s.bought=true;s.hearts=3-s.landed.length;s.phase='aim';s.last=performance.now();
 $('shadeF').hidden=true;headsF(s);loadF(0);cancelAnimationFrame(marketFrame);frameF(s.last,s)
}
function routeF(){
 if(flyingF()?.day)return;
 let best=starsF();
 let levels=stopsF.map(([id,who,items,title],i)=>mButton(svg(161,105,g(1,-1,dish(id),.35))+
  '<span><small>'+(i+1)+'　'+title+'</small><b>'+recipes[id].name+'</b><em>'+(i<=limitF()?starLineF(recordsF()[i]||0):'待解锁')+'</em></span>','shotF('+i+')','stopF',i>limitF())).join('');
 let kit=toolsF.map(([title,cost,info,color],i)=>mButton('<b>'+title+'</b><small>'+(cost>best?'满 '+cost+' 星解锁':info)+'</small>','equipF('+i+')','equipF'+(i===toolF()?' blue':''),cost>best)).join('');
 pageMarket('route','<section class="roadF"><div class="headingF"><h1>飞勺十二站</h1><strong>★ '+best+' / 36</strong>'+mButton(inFair12?'回夜市':'回粉铺','leaveF()','dark')+'</div><div class="routeGrid">'+levels+'</div><div class="kitF">'+kit+'</div><p>挑战和营业共用一件装备。第一次通关得一张券，每颗新星得 5 元。</p></section>')
}
function equipF(k){if(starsF()<toolsF[k][1])return;saved.spoon=k;persist();beep(879,.17);routeF()}

// 日常营业可接短单、常规早市或指定菜单的宴席。
const lengthsF=['小摊快开','老街早市','百家宴'];
function scheduleF(){return saved.menuF??(saved.day===1&&!saved.shifts?0:1)}
function menuF(plan,slot=scheduleF()){
 if(slot===1)return plan;
 const k=saved.day-1;
 let ids=slot===0?[[0,1,3,5,7,6,8,11][k%8],[9,2,4,10][k%4],[2,10,9,4][k%4]]:
 [[0,1,3,8,11],[11,7,5,0,8],[6,8,11,3,0]][k%3];
 return ids.map((id,i)=>({...plan[i],id}))
}
function menuChoiceF(){
 const src=planDay(1);
 let body=lengthsF.map((name,i)=>{
  let picks=menuF(src,i),pots=new Set(picks.map(v=>potFor8(v.id)).filter(Boolean)).size;
  let locked=i===2&&starsF()<3&&!saved.shifts;
  return mButton('<b>'+name+'　·　'+picks.length+' 碗 / '+pots+' 锅</b><div>'+picks.map(v=>iconDishW(v.id)).join('')+'</div><small>'+picks.map(v=>recipes[v.id].name).join('、')+'</small><span>'+
   (locked?'收摊一天或飞勺满 3 星解锁':['只备一锅，先来个短场','熟客点单，菜式每天轮换','每碗至少 90 分且飞勺加料成功 3 次，赏 ¥30'][i])+'</span>','pickMenuF('+i+')','menuOfferF'+(i===scheduleF()?' selectedF':''),locked)
 }).join('');
 pageMarket('routes','<section class="roadF"><div class="headingF"><h1>今天做哪一桌？</h1>'+mButton('返回','morningCard(&quot;free&quot;)','dark')+'</div><div class="offersF">'+body+'</div><p>短场和早市都能完成每日约定、领工钱、去夜市。下次开档会记住你的选择。</p></section>')
}
function pickMenuF(k){
 saved.menuF=k;if(k===2&&plateF()===0)saved.tossMode=1;
 dayPlan=planDay();persist();morningCard('free')
}
function cutArtF(j){
 const raw=['酸笋','卤牛肉','豆角','葱花','酸豆角','吊烧肉','葱花','猪肝','牛巴','葱花','黄瓜丝','烧鸭'][j.d.id];
 const cuts=j.sliceF||0,done=cuts===7;
 const part=(k)=>'<button class="stripF '+(cuts&(1<<k)?'choppedF':'')+'" aria-label="切'+raw+(k+1)+'" type="button" '+(cuts&(1<<k)?'disabled':'')+' onclick="chopF('+k+')">'+
  svg(100,100,g(50,63,food(raw),1,k*17-4)+((cuts&(1<<k))?word(50,37,'✓',37,'#15643c',milk,5):
   '<path d="M50 9V94" stroke="#542412" stroke-width="7" stroke-dasharray="8 8"/><path d="M50 9V94" stroke="#fff6c1" stroke-width="4" stroke-dasharray="8 8"/>'+p('M37 5H63L50 22Z','#fa421b',line,3)))+'</button>';
 return '<div class="cutsF"><b>'+(done?'刀工漂亮！小费 +¥3':'顺手切'+raw+'　·　可选')+'</b><div>'+rep(3,part)+'</div><small>'+(done?'看好火候就能起锅':'点三条虚线，多赚 3 元')+'</small></div>'
}
function choppingF(j){
 return mode==='day'&&!j.story&&j.d.steps[j.currentRecipeStep]?.t==='heat'
}
function chopF(i){
 let j=current;
 if(!j||modal||!choppingF(j)||station!=='cook'||((j.sliceF||0)&(1<<i)))return;
 j.sliceF=(j.sliceF||0)|(1<<i);beep(315+58*i,.06);
 for(let b of document.querySelectorAll('.cutsF')){
  const box=b.parentNode;box.innerHTML=cutArtF(j);
  const btn=box.querySelectorAll('.stripF')[i];
  btn.classList.add('chopNowF')
 }
 if(j.sliceF===7){beep(836,.13,.06);beep(1080,.16,.2)}
}

// 不同河岸的地标。投料区保持明亮，地标只占岸边。
function bridgeF(n,dark){
 let rail=dark?'#ef9955':'#ffe5aa';
 if(n===1||n===8||n===11){
  return g(28,316,p('M-28 18V-66Q-11 -139 48 -139Q131 -142 160 -69Q205 -71 231 -38L253 20H224Q213 -23 180 -25Q136 -23 141 16Z',dark?'#334668':'#327777')+
    p('M-16 -32Q-7 -97 43 -124L11 -65L17 -74L4 -31Z',dark?'#4c6280':'#51a997')+e(158,-53,3,3,'#183244')+r(38,-160,28,23,2,'#9b4731',line,2)+p('M20 -159L53 -176L83 -159Z','#453641',line,2)+mark('M51 -177V-185',3,ink),1.1)
 }
 if(n===3||n===4||n===5)return rep(4,k=>g(63+91*k,302,r(-33,-29,66,69,2,'#87452d',ink,4)+rep(3,i=>r(-25+i*19,-8,12,35,1,'#ffda71','#50203a',2))+
  rep(k===1?5:2,i=>g(0,-16-i*24,p('M-56 1Q-19 -3 -10 -27H10Q22 -3 56 1Z','#355266',ink,3)+mark('M-47 5H47',4,'#bf652b'),1-i*.12)),k===1?1.04:.86));
 return mark('M-20 313L404 313',12,'#8f4937')+rep(2,i=>g(70+i*178,322,r(-7,-139,14,159,3,rail,ink,3)+rep(11,j=>mark('M0 -119L'+(j*19-94)+' -17',2.6,rail))+r(-12,-150,24,10,2,'#df4929',ink,2)))+mark('M-20 307L397 307',6,rail)
}
function titleTossF(t){
 let v=(t+2.7)%4,u=boundF((v-.47)/.87,0,1),up=sin(Math.PI*u),jump=6*sin(4*t);
 let name=['花生','炸腐竹','酸笋','葱花'][Math.floor((t+2.7)/4)%4];
 let spoon=g(335,490+jump-19*up,scoopF(),.62,-13-24*up);
 let snack=u===1?'':g(335+315*u,458-4*143*u*(1-u)+jump,food(name),1.06,323*u);
 let burst=u===1&&v<2.26?rep(9,k=>{
  let a=(v-1.34)/.92;return g(649,453,bright(0,-a*103,1-a,k*23),1,k*40)
 }):'';
 return steam(752,406,t,.72,3)+opacity(hold(v,0,.24,1.39,1.72),spoon)+snack+burst
}
function audioF(s){
 if(!saved.sound)return;
 let count=Math.floor(s.time/.258);
 if(count===s.beat)return;s.beat=count;
 let pitches=[62,0,69,71,74,0,71,0,69,66,0,64,0,0,0,0,64,0,66,69,71,0,74,0,69,0,66,64,62,0,0,0];
 function pluck(n,amp){
  if(!n)return;try{
   audio=audio||new AudioContext();let o=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
   o.type='triangle';o.frequency.value=440*Math.pow(2,(n-69)/12);
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(amp,t+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,t+.56);
   o.connect(gain).connect(audio.destination);o.start(t);o.stop(t+.58)
  }catch{}
 }
 if(count%4===0)pluck([50,47,43,45,47,50,45,50][(count>>2)%8],.031);
 let key=pitches[(count+8*Math.floor(s.n/3))%32];
 if(key)pluck(key+(count%64>31?12:0),.016)
}
function trailF(s,u){
 return rep(9,k=>{
  let a=u-(k+1)*.023;if(a<0)return '';
  let [x,y]=arcF(s,a);
  return e(x,y+5*sin(9*k),11-k,11-k,k%2?'#fff7d1':'#ffac25','#ba5529',1.2)
 })
}
