'use strict';
// 桂姨米粉铺 · 序章。大格 720 × 660，小格 700 × 400。
// 动画按格计时，翻回去可以重看，放映时不创建订单。
const comic12=(()=>{
const black='#191423',ivory='#fff9e8',red='#d6371a',gold='#ffd73d';
const dots=(id,tone,alpha=.22,step=12)=>'<defs><pattern id="dot'+id+'" width="'+step+'" height="'+step+'" patternUnits="userSpaceOnUse">'+e(2,2,1.95,1.95,tone)+e(step/2+2,step/2+2,1.95,1.95,tone)+'</pattern></defs>'+opacity(alpha,r(-280,-70,1300,850,0,'url(#dot'+id+')'));
const comicText=(x,y,msg,z,fill=black,stroke='none',sw=0)=>word(x,y,msg,z,fill,stroke,sw,'Microsoft YaHei, PingFang SC, sans-serif');
function sun(id,x,y,base,shine){
 return r(-360,-190,1500,1100,0,base)+rays(x,y,id*.28,shine)+dots(id,black,.12,11)
}
function subtitle(x,y,txt,size=31,angle=-3,fg=black,bg=gold){
 const w=txt.length*size+52,h=size+29;
 return g(x,y,r(-w/2+5,-h/2+6,w,h,5,black)+r(-w/2,-h/2,w,h,4,bg,black,5)+comicText(0,size*.36,txt,size,fg),1,angle)
}
function talk(x,y,rows,tx,ty,font=38,tilt=0,scale=1){
 if(scale<=0)return '';
 const w=Math.max(...rows.map(v=>v.length))*font+68,h=rows.length*font*1.21+39,l=-w/2,b=-h/2;
 let tail=tx-x,iy=ty-y,k=Math.max(l+59,Math.min(-l-59,tail*.6));
 const path='M'+(k-27)+' '+(h*.5-3)+'Q'+k+' '+(h*.5+13)+' '+tail+' '+iy+'Q'+(k+28)+' '+(h*.5+28)+' '+(k+23)+' '+(h*.5-5);
 return g(x,y,r(l+4,b+6,w,h,39,'#28182052')+r(l,b,w,h,39,ivory,black,6)+p(path,ivory,black,6)+mark('M'+(k-22)+' '+(h*.5-4)+'h41',14,ivory)+rows.map((v,i)=>comicText(0,(i-(rows.length-1)/2)*font*1.21+font*.36,v,font,i===1?red:black)).join(''),scale,tilt)
}
function burst(x,y,txt,sz,scale=1,ang=-9,fill='#ffe544'){
 const a=Math.max(.62,txt.length*.43)*sz;
 let bg=rep(28,k=>{let z=k%2?1:1.42+.16*sin(k*7);return (k?'L':'M')+(a+21)*cos(k*Math.PI/14)*z+' '+sz*.79*sin(k*Math.PI/14)*z});
 return g(x,y,p(bg+'Z','#fff8da',black,6)+comicText(1,sz*.4,txt,sz,'#c91d16',black,14)+comicText(0,sz*.31,txt,sz,fill,black,6),scale,ang)
}
function drop(x,y,z,angle=0){
 return g(x,y,cut('M0 -31C-8 -14 -18 -7 -18 6A18 18 0 1 0 18 6C18 -7 9 -14 0 -31Z','#62d3fa',3)+mark('M-9 6Q-10 14 1 16',4,'white'),z,angle)
}
function spray(x,y,t,z=1){
 const k=norm(t,0,.72);
 return opacity(1-k*k,g(x,y,rep(10,i=>g((i%2?-1:1)*(52+17*i)*k,-(182+i%3*113)*k+380*k*k,drop(0,0,.31+.15*(i%4),i*67+k*195))),z))
}
function hero(i,t,feel='smile',look=0,ang=0){
 let speaking=feel==='talk',joy=feel==='cheer';
 return guest(i,t,{look,angle:look*.5,eyes:joy?'joy':feel==='worry'?'sad':'open',mouth:joy?'big':feel==='worry'?'sad':feel,
  brow:feel==='slurp'?7:1,blink:(t+.29*i)%3.4>3.24,talk:speaking?.47+.46*sin(t*20):.6},3*sin(t*4),2.3*cos(t*4),ang+2*sin(t*3))
}
const speedLines=(x,y)=>g(x,y,rep(55,k=>g(0,0,p('M-6 -880L0 '+(-198-k*119%209)+'L10 -880Z',k%3?'#fffcdbb0':'#41172055'),1,k*6.545)));
const hands=(i,x,y,a=0,pose='grip')=>g(x,y,hand(i,pose),1.07,a);
function rainTown(){
 const night=grad('night12','#17224f','#8c80ae')+r(-320,-80,1400,800,1,'url(#night12)')+
 rep(15,i=>e(i*82-85,53+42*sin(5*i),118,58,'#1d2750','#222752',3))+
 rep(8,i=>g(i*120-75,298+26*sin(5*i),p('M-90 138Q-63 104 -48 -17Q-35 -108 4 -97Q38 -95 43 -17Q57 98 94 138Z','#314766')+p('M-47 21Q-26 -91 -1 -91L-14 -22L-7 -26Z','#536581'),1+.16*cos(i*5)))+
 r(-240,385,1300,205,0,'#37577b')+rep(44,k=>r((71*k)%990-165,401+(51*k)%141,40,4,1,k%4?'#7bb9d1':'#ffce66'))+
 rep(7,k=>g(k*129-110,372,r(-62,-39,116,76,0,'#222646')+p('M-71 -38L-45 -66H44L70 -38Z','#1c1e3e')+rep(6,i=>r(-45+i%3*31,-26+30*Math.floor(i/3),20,18,1,(i+k)%3?'#ffbd51':'#53658b')),.84));
 let road=r(-350,513,1450,220,0,'#25304c',black,5)+rep(48,i=>r((i*239)%1278-190,521+i*91%129,27+(i*58)%180,5,3,i%5?'#51618a':'#e2a05a'));
 let shop=frontDesign()+r(380,152,750,404,3,'#215361',line,5)+rep(14,i=>r(384,158+i*28,744,24,1,'#2d676f',black,2)+mark('M386 '+(160+i*28)+'h736',4,'#67a6ab'))+
  g(754,359,mark('M-108 2L0 -118L108 2',8)+e(0,-118,12,12,gold,black,5)+r(-140,-48,280,96,12,'#a82d22',black,7)+r(-132,-41,264,82,8,'none','#ffb03c',5)+comicText(0,18,'打 烊',55,ivory),1,-7)+
  opacity(.19,r(317,20,891,551,5,'#143065'))+roofM()+g(340,212,lanternM(.72,1,1))+g(1169,217,lanternM(.72,-1,1));
 return night+road+g(-87,169,shop,.62,-2)+dots(1,'#030b28',.13);
}
// A leak first appears above the family recipe book.
function storm(t){
 const flash=hold(t,.62,.65,.73,1.06)+.7*hold(t,1.15,1.18,1.22,1.38);
 const lightning=p('M11 -40L-31 78L11 56L-37 187L-6 164L-61 313L42 117L-2 140L40 19L19 30L47 -40Z','#fffdc2','#e0f8ff',3);
 const q=ease(t,0,3.2),x=48+136*q;
 const umbrella=p('M-129 4Q-112 -66 -9 -80Q84 -90 128 0Q96 -11 67 8Q25 -18 -8 5Q-47 -13 -74 9Q-105 -5 -129 4Z','#f96035',black,5)+p('M-9 -80Q-66 -57 -74 9Q-46 -12 -8 5L-8 -80Q53 -62 67 8Q96 -11 128 0Q87 -92 -9 -80Z','#b33430',black,3)+mark('M-11 -80L-12 -93',7);
 return cache('rainyshop12',rainTown)+opacity(flash,r(-330,-80,1400,820,0,'#efeaff89')+g(110,-15,lightning,1.36))+
  g(x,497+3*sin(14*t),g(0,0,leg(2,-1,0,(1-q)*sin(t*10),q<1)+leg(2,1,0,(1-q)*sin(t*10),q<1)+
   guest(2,t,{look:.95,mouth:'slurp',blink:t>.64&&t<.87},0,0,-7)+arm(2,-62,101,-99-16*sin(t*10)*(1-q),175,-11)+hands(2,-98-16*sin(t*10)*(1-q),174)+
   arm(2,63,105,99,125,20)+mark('M98 -149V143',12)+mark('M97 -149V141',5,'#f0f4e7')+hands(2,99,124),.387)+g(27,-44,umbrella,.88,7*sin(2*t)))+
  rep(122,i=>mark('M'+((i*191+1200-t*172%1200)%1200-203)+' '+((i*311+t*648)%750-80)+'l-12 34',i%2?2:4,'#ceeeffa3'))+
  rep(9,k=>{let f=(t*1.7+k*.3)%1;return opacity(1-f,e((k*219)%798,538+(k*13)%92,4+32*f,2+6*f,'none','#b4f3ff',3))})+
  subtitle(225,66,'昨夜，柳江边的老街',34,-4)+g(543,115,loud(0,0,'轰隆隆',.91,9,'#ffcf41',57),pop(t,.54,.34)*(.95+.12*flash))+
  subtitle(470,598,'离老街味道展还有三天…',34,-3,ivory,'#27365b')
}
function leak(t){
 let u=(t+.11)%1.8,k=norm(u,.09,.82),f=norm(u,.82,1.72);
 let bg=cache('leak12',()=>r(-300,-70,1320,700,0,'#2d3358')+rep(11,k=>g(k*125-208,-4,r(-56,0,111,260,0,'#7a402d',black,5)+mark('M-45 23V230',11,'#9e5536')))+
 g(0,22,r(-330,-49,1530,79,7,'#a55832',black,6)+mark('M-107 -21H870',11,'#d78642')+mark('M389 -43l-32 25 18 13 -30 27',7,black),1,2)+
 p('M-232 256L913 182L975 495H-290Z','#d68944',black,5)+rep(5,i=>mark('M-270 '+(278+i*43)+'l1317 -84',4,'#a45731'))+dots(2,black,.16)+
 g(359,284,notebook(),1.76,-7)+g(13,232,bare(stackSteel()),.84,-6)+g(686,120,toolRack,.7,12));
 return bg+g(350,44,drop(0,0,.56+.15*sin(7*t)))+opacity(1-k**26,drop(350,67+k*k*201,.7+.25*k))+
 opacity(.54,g(350,270,rep(5,j=>e(37*sin(31*j),9*cos(23*j),21+j*5,12+j*4,'#304362')), .56+.62*ease(t,.75,1.5)))+
 opacity(u>.81?1-f:0,e(350,268,30+130*f,7+35*f,'none','#cdefff',6))+(u>.82?spray(350,267,u-.82):'')+
 burst(543,104,'啪嗒',47,pop(t,.71,.24)*(1+.1*sin(6*t)),8,'#84eeff')
}
function alarm(t){
 const j=hold(t,.04,.3,.4,.89),y=234-27*j;
 let book=g(449,330-24*j,notebook(),1.25,13+6*sin(4*t)),a=458+3*sin(8*t);
 return cache('shock12',()=>sun(3,292,214,'#fb5236','#ff982c')+speedLines(282,170))+
  g(237,y,hero(8,t,t<.49?'slurp':t<2.21?'talk':'sad',.96,9)+arm(8,-67,102,-118,38,25)+hands(8,-117,35,-32,'wave')+arm(8,65,102,142,101,16),1.37)+
 book+hands(8,350,343-14*j,-17)+
 rep(5,i=>drop(a+47*i-96,328+((t*191+125*i)%86),.36,8))+
 g(139,130,drop(0,0,1,24),.76)+burst(90,91,'!!',54,.81*pop(t,.02),-11)+
 talk(494,83,['哎哟！','我的粉谱！'],337,188,39,3,pop(t,.31,.37))
}


// 第二页。晕开的墨迹、展览海报和小满的主意。
function soaked(t){
 const q=ease(t,.1,2.3);
 let paper=cache('ledger12',()=>{
  const leaf=cut('M-256 -142Q-128 -175 0 -130V156Q-130 122 -256 149Z','#fff5c6',5);
  return r(-266,-135,532,303,8,'#a1291e',black,6)+leaf+flip(leaf)+
   rep(2,k=>g(k*250-128,0,comicText(0,-80,['螺蛳粉','桂林米粉'][k],37,'#7e2d1a')+mark('M-93 -64H93',4,red)+
   rep(5,j=>mark('M-98 '+(j*34-25)+'h196',2,'#d4ac72')+rep(5,i=>g(-84+36*i,-38+j*34,r(-13,-5,25-i*3,10,4,'#4a4341')+e(4,-3,7,6,'#4a4341'),1,23*sin(i*5+j))))))+
   rep(6,k=>r(-19,-96+k*42,38,12,6,'#cde2db',black,3))
 });
 return cache('desk12',()=>r(-330,-90,1500,760,0,'#793420')+g(-8,-25,wood)+dots(4,black,.18))+
  g(342,224,paper+rep(14,k=>opacity(.69,g((k%2?122:-127)+88*cos(k*45),28+64*sin(k*123),
   e(0,0,69,19,'#544f4b')+e(-24,-7,16,13,'#524e52')+e(49,29,7,4,'#635d5d')+mark('M-21 -6Q-14 24 -54 31',6,'#605961'),.46+.64*q,15*sin(k*32))))+
   drop(-69,-18+127*q,.59,-9)+drop(168,-39+64*q,.41,-5)+drop(54,81+53*q,.55,8)+
   g(-254,88,hand(2),1.68,35)+g(253,97,flip(hand(2)),1.68,-41),1.03+q*.08,-5+1.6*cos(t*4))+
  opacity(ease(t,.23,.51),subtitle(260,51,'十二种粉，只剩个名了！',36,-3))
}
function deadline(t){
 const k=pop(t,.23,.6),angle=6+6*sin(6*t)*Math.exp(-1.5*t);
 const poster=cache('poster12',()=>r(-182,-212,364,433,0,black)+r(-192,-220,364,430,0,ivory,black,6)+
  r(-176,-205,332,403,0,'#ffbe37',red,5)+r(-164,-193,308,379,0,'none',red,2)+
  comicText(-10,-131,'老街味道展',51,'#a51e12',ivory,7)+comicText(-10,-72,'广西十二碗',38)+
  g(-148,-60,dish(1),.59)+r(-55,-237,113,44,1,'#ebdbb6d9',black,2)+
  comicText(-10,155,'本周末开锣',39,'#a51e12'));
 return cache('wall12',()=>r(-320,-80,1360,680,0,'#186573')+rep(11,k=>r(-256+k*118,-65,116,594,0,'#398780',black,3))+dots(5,black,.13))+
  g(203,206,poster,.81,angle)+g(526,278-12*k,hero(8,t,t<2.25?'talk':'worry',-.9,-11)+arm(8,-64,103,-118,42-55*k,-43)+g(-120,40-55*k,point7(8),1,-55),1.19)+
  talk(506,84,['只剩三天了，','拿什么去参展？'],477,198,36,-4,pop(t,.21,.34))+burst(357,333,'?!',45,.8*k,-6)
}
function idea(t){
 let u=pop(t,.63,.41),x=100+24*u,y=96-142*u;
 let bulb=cut('M-22 39Q-22 22 -36 7C-90 -63 29 -111 48 -40Q57 -8 32 15L22 39Z','#fff86b',5)+
  mark('M-11 35L-18 -12L0 2L18 -12L10 35',5,'#fb8634')+r(-22,36,44,32,8,'#afc7c4',black,5)+
  mark('M-20 54L22 48',5)+mark('M-32 -21Q-31 -44 -9 -48',9,ivory)+rep(7,i=>g(0,0,mark('M0 -83V-111',10,black),1,-118+39*i));
 let person=hero(2,t,t<.58?'worry':t<1.27?'cheer':t<3.55?'talk':'smile',.6,-9+14*u)+
  arm(2,-66,101,-91,148,-51)+hands(2,-90,145,6)+arm(2,66,100,x,y,46)+g(x,y,flip(point7(2)),1.15,12);
 return cache('idea12',()=>sun(6,335,356,'#ffbb24','#ffe98a')+speedLines(375,330))+
  g(313,414-19*u,person,2.07,-3-3*u)+g(601,178,bulb,u*.76,16+6*sin(6*t))+
  g(108,342,loud(0,0,'叮！',.89,-19,'#ed3d11',66),u)+
  talk(282,111,['有了！请街坊来嗦粉，','吃一碗，补一页！'],271,252,42,-2,pop(t,1.03,.42))
}
// 第三页。接下采访、掌勺、开店。
function reporter(t){
 const f=hold(t,.64,.69,.75,.98);
 return cache('press12',()=>r(-310,-150,1300,690,0,'#56cdd6')+g(-165,-7,river,.8)+dots(7,'#1d3c5a',.16))+
  g(219,198,speakActor7(0,t,'我来采访！头一碗归我！',3.5),1.4,-3)+
  burst(485,292,'咔嚓',64,pop(t,.59,.26)*(.88+f*.24),12,'#fff589')+
  talk(489,91,['我来采访！',plain7()?'第一碗我先尝！':'头碗归我啵！'],332,207,39,4,pop(t,1.04,.36))+opacity(f*.6,r(-310,-150,1370,800,0,ivory))
}
function handover(t){
 const u=ease(t,.05,1.4),v=ease(t,.53,1.53),knock=hold(t,1.32,1.48,1.53,1.97);
 const x=222+132*u,y=239-36*sin(u*Math.PI)+6*knock,bx=x+141+87*(1-v);
 return cache('pass12',()=>sun(8,371,233,'#087889','#30bba9')+speedLines(332,198))+
  arm(8,-157,165,x-147,y+64,27)+arm(2,885,351,bx,y+60,16)+
  g(x,y,g(-230,-143,cache('basin12',()=>bare(bowl(0,[],false,0)))),.97,-9+10*u-5*knock)+
  g(x-157,y+49,hand(8),1.97,15)+g(bx,y+54,flip(hand(2)),2.09,-24)+
  bright(x+147,y-82,.91+.54*sin(t*5),18)+bright(x-121,y+38,.72,9)+
  talk(263,69,['小满，今天你掌勺！'],38,169,40,-3,pop(t,.16,.4))+
  burst(583,165,'当',60,pop(t,1.31)*1.24,11)
}
function pledge(t){
 const k=pop(t,.27,.68),w=ease(t,.14,1),j=pop(t,1.23,.54);
 let x=120,y=101-114*k+3*sin(t*5),ladle=g(x,y,g(-209,103,bareSkim8()),.56,142-15*k);
 const kid=hero(2,t,t<.96?'smile':t<2.55?'talk':'cheer',.24,7-11*w)+arm(2,-65,99,-114,155,38)+
  arm(2,61,103,x,y,62)+ladle+hands(2,x,y,22)+hands(2,-111,156);
 let stage=cache('daybreak12',()=>sun(9,351,373,'#ff6436','#ffb126')+g(-113,-4,roofM(),.636)+
 rep(2,k=>g(46+628*k,128,lanternM(1,k?1:-1,1),.74)));
 return stage+g(121,382,hero(0,t,'cheer',1,-9)+g(-9,109,pressCam7(t)),1.18,-7)+
  g(595,366,hero(8,t,'smile',-1,9)+arm(8,63,94,86,59,26)+hands(8,82,52,9,'thumb'),1.08,8)+
  g(330,351-41*w,kid,1.48+Math.min(1,w)*.15,-5)+
  g(-40,497,wood)+g(59,451,bare(stackSteel()),.82)+g(580,469,toolRack,.62)+
  g(352,524+231*(1-j),g(-230,-147,dish(0)),.96,-6+6*j)+steam(337,444,t,.8)+
  [[80,202],[659,267],[475,437],[235,598],[183,455],[635,538]].map(([x,y],k)=>bright(x,y,(.65+.26*sin(6*t+6*k))*w,k*23+t*12)).join('')+
  talk(285,172,['第一碗，柳州螺蛳粉！'],263,260,40,-3,pop(t,.63,.44))+
  g(547,562,loud(0,0,plain7()?'开工啦！':'开工咯！',1,-13,'#ff4a19',61),pop(t,1.54,.45))
}

const drawings=[storm,leak,alarm,soaked,deadline,idea,reporter,handover,pledge];
const lengths=[3.55,2.86,3.25,3.26,3.3,4.32,3.84,3.26,3.87];
const pageNames=['一场夜雨','三天的约定','第一碗粉'];
const lines=['昨夜，柳江边的老街下起了大雨，离老街味道展还有三天。','雨水从屋顶漏下来，滴在《广西十二碗》上。','桂姨喊道，哎哟！我的粉谱！','十二种粉，只剩个名了！','桂姨说，只剩三天了，拿什么去参展？','小满说，有了！请街坊来嗦粉，吃一碗，补一页！','阿桃说，我来采访，第一碗我先尝！','桂姨递过钢盆。小满，今天你掌勺！','小满说，第一碗，柳州螺蛳粉！开工咯！'];
const active=()=>eventState?.type==='comic'?eventState:null;
const big=i=>[0,5,8].includes(i);
// 只在该格的时间轴上发声，暂停、回看和跳过不会积压音效。
const score=[
 [[.62,53,.66],[.69,74,.52],[1.17,66,.35]],
 [[.72,618,.12],[.75,947,.18],[2.52,618,.12],[2.55,947,.16]],
 [[.03,220,.35],[.12,147,.39]],
 [[.03,390,.14],[.16,329,.18],[.35,262,.32]],
 [[.12,155,.09],[.72,155,.09],[1.32,155,.09]],
 [[.66,784,.42],[.78,1046,.5],[.92,1318,.5]],
 [[.64,116,.05],[.72,233,.07]],
 [[1.38,0],[1.43,1355,.47],[1.45,826,.64]],
 [[.22,392,.28],[.54,523,.24],[.73,659,.21],[.92,784,.29],[1.54,1046,.65],[1.58,1318,.57]]
];
function frame(t){
 let s=active();if(!s)return;
 const n=s.n,d=lengths[n],f=Math.min(1,t/d);
 $('scene12-'+n).innerHTML=drawings[n](Math.min(d,t));
 $('ink12').style.transform='scaleX('+((n%3+f)/3)+')';
 const notes=score[n];
 while(s.note<notes.length&&notes[s.note][0]<=t){
  const [,hz,len]=notes[s.note++];
  if(audio?.state==='running'&&saved.sound){if(s.paused)continue;
   if(hz)beep(hz,len);else metalTap()}
 }
 if(f<1)return;
 if(n<8)show(n+1);
 else{s.done=true;s.paused=true;seen(s);controls()}
}
function controls(){
 let s=active(),n=s.n;
 $('prev12').disabled=n===0;
 $('pause12').textContent=s.done?'重播':s.paused?'继续':'暂停';
 $('next12').textContent=n===8?(s.auto?playLabel():s.back?'回放映室':'回首页'):(n%3===2?'翻页 ▶':'下一格 ▶');
 $('next12').classList.toggle('launch12',n===8);
 $('skip12').style.visibility=n===8&&(!s.auto||storyRecord().complete)?'hidden':'visible';
 $('skip12').textContent=s.back?'回放映室':s.auto&&s.n<8?'跳过漫画':'回首页';
 $('title12').innerHTML='<b>序章　'+pageNames[s.page]+'</b><span>'+(s.page+1)+' / 3</span>';
 $('words12').textContent=lines[n]
}
function playLabel(){
 const a=storyRecord();return a.complete?'回首页':a.chapter||a.pages?'继续营业 ▶':'开始备料 ▶'
}
function show(n){
 let s=active();if(!s)return;
 const page=Math.floor(n/3),start=page*3;
 if(s.page!==page){
  s.page=page;
  $('paper12').innerHTML='<div class="sheet12 spread'+page+'">'+rep(3,i=>{
   const k=start+i;
   return '<div class="cell12 c'+i+(big(k)?' major12':' minor12')+'" id="cell12-'+k+'"><div class="trim12"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(big(k)?'720 660':'700 400')+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g id="scene12-'+k+'"></g></svg></div></div>'
  })+'</div>'
 }
 Object.assign(s,{n,t:0,note:0,last:-1,at:performance.now(),done:false});
 for(let i=start;i<start+3;i++){
  let el=$('cell12-'+i),state=i<n?'past12':i===n?'now12':'soon12';
  if(el.dataset.state!==state){
   el.dataset.state=state;
   if(i!==n)$('scene12-'+i).innerHTML=drawings[i](i<n?lengths[i]:0)
  }
 }
 controls();frame(s.paused?lengths[n]-.01:0)
}
function seen(s){
 if(s.auto&&!saved.intro12){saved.intro12=true;persist()}
}
function leave(play){
 const s=active();if(!s)return;
 seen(s);
 exitMarket();home();
 if(location.hash==='#intro')try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
 if(s.back)s.back();
 else if(play&&!storyRecord().complete)storyOpen();
 layoutStreet(true)
}
function step(by){
 let s=active();if(!s)return;
 if(by===1&&s.n===8){leave(s.auto);return}
 if(s.n+by<0)return;
 show(s.n+by)
}
function pause(){
 const s=active();if(!s)return;
 if(s.done){s.paused=false;show(0);return}
 s.paused=!s.paused;s.at=performance.now();
 if(!s.paused&&s.t===0)s.note=0;
 controls()
}
function start(auto=false,back=null){
 if(modal||mode!=='home')return;
 pageMarket('comic','<div id="book12" role="region" aria-label="桂姨米粉铺开场漫画"><div id="paper12"></div>'+
 '<div class="rail12"><div id="ink12"></div></div><div id="bar12">'+
 '<div id="title12"></div><span id="words12" aria-live="polite"></span>'+
 '<button id="prev12" aria-label="上一格">◀</button><button id="pause12">暂停</button>'+
 '<button id="skip12">跳过漫画</button><button id="next12"></button></div></div>');
 const s=eventState;s.auto=auto;s.back=back;
 $('paper12').onclick=()=>{if(s.n<8)step(1);else if(!s.done)pause()};
 $('skip12').onclick=()=>leave(false);$('pause12').onclick=pause;
 $('prev12').onclick=()=>step(-1);$('next12').onclick=()=>step(1);
 show(0);runMarket(frame)
}
function unlock(){
 if(!active()||!saved.sound)return;
 try{audio=audio||new AudioContext();if(audio.state==='suspended')audio.resume()}catch{}
}
window.addEventListener('pointerdown',unlock,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active()&&!eventState.paused)pause()});
window.addEventListener('keydown',ev=>{
 if(!active()||ev.repeat||ev.metaKey||ev.altKey||ev.ctrlKey)return;
 unlock();
 if(ev.key==='Escape')leave(false);
 else if(ev.code==='ArrowLeft')step(-1);
 else if(ev.code==='ArrowRight'||ev.key==='Enter'&&ev.target.tagName!=='BUTTON')step(1);
 else if(ev.code==='Space'&&ev.target.tagName!=='BUTTON')pause();
 else return;
 ev.preventDefault()
});
// 每日开场的题签和结算的粉谱印章与实际章节、收据共用进度。
function dawn(chapter){
 const route=chapterPlan[chapter],who=route.orders[0],el=document.createElement('div');
 el.className='dawn12';
 el.innerHTML=svg(960,360,g(488,168,
  p('M-439 -65L416 -92L410 99L-417 84Z','#311d28',black,8)+
  p('M-446 -85L405 -106L400 87L-434 71Z','#ffdf57',black,8)+
  p('M-437 -73L393 -94L390 -53L-431 -33Z','#ffef97')+
  g(-330,-11,portrait(who.guest,{eyes:'joy',mouth:'big'}),1,6)+
  subtitle(0,-100,'第 '+(chapter+1)+' 天',47,-3,ivory,'#bc2c1d')+
  comicText(63,-1,route.name,70,black,ivory,9)+
  comicText(65,56,'头一碗　'+people[who.guest]+'的'+recipes[who.id].name,36,'#852511')+
  bright(399,-98,1.27)+bright(-408,65,1.05,-16),1,-3));
 area.appendChild(el);
 el.addEventListener('animationend',()=>el.remove(),{once:true})
}
function stamp(page){
 return '<aside class="stamp12">'+svg(270,238,g(137,105,notebook(),.98,-7)+
  '<g class="seal12">'+g(140,184,r(-119,-35,238,72,7,'#fff7ca','#ae2015',6)+r(-111,-28,222,56,2,'none','#ae2015',2)+
  comicText(0,12,'已补 '+page+' / 12 页',31,'#ae2015'),1,6)+'</g>')+'</aside>'
}
return {start,dawn,stamp}
})();
if(!saved.intro12||location.hash==='#intro')comic12.start(true);
