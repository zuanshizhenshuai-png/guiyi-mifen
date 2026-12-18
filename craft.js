'use strict';
// 每张粉单持有独立的手艺记录。手艺特写期间其他锅和客人暂停。
const craft13=(()=>{
const types={
 drain:['提篓控水','按住提起漏勺，指针进绿区就松手。','手劲太轻','提得太猛'],
 wok:['翻锅','按住蓄力，到绿区松手，把料翻起来。','翻得太低','用力过头'],
 press:['现榨','按住下压，绿区松手，让每束粉都够长。','粉条短了','粉挤多了'],
 cut:['刀工','对准亮起的切线点下去，落刀越准越好。','靠左了','靠右了'],
 roll:['卷粉皮','按住底边往上推，依次经过亮圈，卷紧粉皮。'],
 spread:['摊浆','拖动勺子依次绕过亮圈，把米浆均匀推开。'],
 sieve:['漏粉','拖动滤具，按亮圈顺序来回走，让粉丝分开落水。'],
 mix:['拌匀','按亮圈绕盆拖动筷子，翻起底下的粉。'],
 pour:['浇汤','移动汤勺，对准亮圈点按，把三鲜分到粉面上。','偏了一点','偏了一点']
};
const clamp=(a,b,c)=>Math.max(b,Math.min(a,c));
function kind(step){
 let n=step.title;
 return /甩水|沥水/.test(n)?'drain':/炒|颠|爆香/.test(n)?'wok':n.includes('压榨')?'press':/剪|斩|切/.test(n)?'cut':n.includes('卷')?'roll':n.includes('摊')?'spread':n.includes('摇筛')?'sieve':n.includes('浇汤')?'pour':'mix'
}
const timed=k=>['wok','drain','press'].includes(k);
const traced=k=>['spread','sieve','mix','roll'].includes(k);
const hardness=()=>saved.hand13===1?1:0;
const fee=(k,h)=>({drain:5,press:6,wok:5,cut:5,mix:5,spread:6,roll:4,sieve:6,pour:4}[k])+(h?5:0);
const round=k=>Math.round(k);
function pathFor(k,h,seed){
 let n=({drain:2,press:3,wok:2,cut:4,roll:4,spread:7,sieve:5,mix:7,pour:3})[k]+h*(traced(k)?2:1);
 return Array.from({length:n},(_,i)=>{
  if(timed(k))return [([.47,.72,.56,.77,.38])[(seed+2*i)%5],0];
  if(k==='cut')return [119+482*(i+1)/(n+1),205];
  if(k==='pour'){let a=6.28*i/n+.56;return [360+153*cos(a),220+62*sin(a)]}
  if(k==='roll')return [360+sin(i*2.3)*h*56,292-200*i/(n-1)];
  if(k==='sieve')return [i%2?548-17*(i%3):168+14*(i%3),148+65*i/(n-1)];
  let a=6.283*(i/(n-1)+seed/8)*(k==='mix'&&seed%2?-1:1),scale=k==='spread'?.48+.52*i/(n-1):1;
  return [360+192*cos(a)*scale,205+94*sin(a)*scale]
 })
}
function active(){return eventState?.type==='hand'?eventState:null}
function goal(s){
 let [x,y]=s.path[Math.min(s.path.length-1,s.pts.length)];
 if(s.h&&s.k==='cut')x+=14*sin(s.t*3);
 if(s.h&&s.k==='pour'){x+=26*cos(s.t*2);y+=12*sin(s.t*2)}
 return [x,y]
}
const width=s=>(s.h?.095:.16)*(s.aid?1.32:1);
const radius=s=>(s.h?30:43)*(s.aid?1.24:1);
const strength=s=>s.down==null?0:1-Math.abs(1-(s.t-s.down)*(s.h?.96:.72)%2);
function open(j=current,h=hardness(),again=false){
 let idx=j?.currentRecipeStep,step=j?.d.steps[idx];
 if(!j||step?.t!=='move'||j!==current||j.status!==station||modal&&!active()||j.done||action8||mode8(j))return;
 let k=kind(step),pay=fee(k,h),isPractice=mode==='practice';
 let board='<div class="hc-stage"><div id="hcBoard" tabindex="0" role="application" aria-label="'+types[k][1]+'"></div><div id="hcFeedback" aria-live="polite"></div></div>';
 let options=[0,1].map((a)=>mButton((a?'绝活':'稳手')+(isPractice?'':' · ¥'+fee(k,a)),'craft13.level('+a+')','hc-level '+(a===h?'green':'dark'))).join('');
 pageMarket('hand','<section class="hc-frame"><header><b>'+j.d.city+'　/　'+j.d.name+'</b><span>'+step.title+'</span><em id="hcCount"></em></header>'+board+
 '<aside><div class="hc-steps" id="hcSteps"></div><h2 id="hcLabel">'+types[k][0]+'</h2><p id="hcHint">'+types[k][1]+(traced(k)?' 也能逐个点。':'')+'</p><div class="hc-rule">'+tour13.fact(j.d.id)+'</div><div class="hc-choice" id="hcActions">'+options+'</div><small id="hcKeys">'+(timed(k)?'也可按住空格，进绿区松开':'方向键移动 · 空格落手')+(isPractice?' · 仅练习':' · 标价为满分手工钱')+'</small><div class="hc-foot" id="hcFoot">'+mButton('请桂姨搭手','craft13.assist()','hc-skip dark')+'<small>手艺 80 分<br>不计手工钱</small></div></aside></section>');
 const s=Object.assign(eventState,{j,idx,k,h,again,pay,pts:[],down:null,point:null,flash:-2,aid:tour13.tool(0),path:pathFor(k,h,(j.number+j.d.id+idx+(storyMode==='tour'?saved.road13.run.leg:0))%5)});
 s.point=[360,205];s.over=false;
 const b=$('hcBoard');
 b.innerHTML=svg(720,416,background(s)+'<g id="hcLive"></g>');
 const pt=ev=>{let rc=b.firstChild.getBoundingClientRect();return [clamp(720*(ev.clientX-rc.left)/rc.width,0,720),clamp(416*(ev.clientY-rc.top)/rc.height,0,416)]};
 b.onpointerdown=ev=>{
  if(!ev.isPrimary||ev.button>0||s.over||s.pointer!=null)return;
  ev.preventDefault();b.focus({preventScroll:true});b.setPointerCapture(ev.pointerId);s.pointer=ev.pointerId;
  s.point=pt(ev);if(timed(k))s.down=s.t;else hit(s,...s.point,true)
 };
 b.onpointermove=ev=>{
  if(!ev.isPrimary||s.over)return;
  const old=s.point;s.point=pt(ev);
  if(s.pointer===ev.pointerId&&traced(k)){
   const n=Math.ceil(Math.hypot(s.point[0]-old[0],s.point[1]-old[1])/8);
   for(let i=1;i<=n&&!s.over;i++)hit(s,mix(old[0],s.point[0],i/n),mix(old[1],s.point[1],i/n),false)
  }
 };
 b.onpointerup=ev=>{if(s.pointer!==ev.pointerId)return;s.pointer=null;if(timed(k))release(s)};
 b.onpointercancel=b.onlostpointercapture=()=>{s.down=null;s.pointer=null};
 b.onkeydown=ev=>{
  if(s.over)return;
  if(ev.code==='Space'||ev.key==='Enter'){
   ev.preventDefault();if(!ev.repeat){if(timed(k))s.down=s.t;else hit(s,...s.point,true)}
  }else if(ev.key.startsWith('Arrow')){
   ev.preventDefault();s.point[0]=clamp(s.point[0]+16*((ev.key==='ArrowRight')-(ev.key==='ArrowLeft')),0,720);
   s.point[1]=clamp(s.point[1]+16*((ev.key==='ArrowDown')-(ev.key==='ArrowUp')),0,416)
  }
 };
 b.onkeyup=ev=>{if(timed(k)&&[' ','Enter'].includes(ev.key))release(s)};
 b.onblur=()=>{s.down=null;s.pointer=null};
 refresh(s);runMarket(t=>draw(s,t));b.focus({preventScroll:true})
}
function hit(s,x,y,click){
 if(s.over)return;
 const [a,b]=goal(s),d=s.k==='cut'?Math.abs(x-a):Math.hypot(x-a,y-b);
 if(traced(s.k)){
  if(d<=radius(s)){
   let q=click?(d<=radius(s)*.63?100:85):100;
   record(s,s.miss?Math.min(75,q):q,'擦边了');s.miss=false
  }else if(click&&d>radius(s)*1.5){s.miss=true;flash(s,'先找亮圈',false)}
  return
 }
 const range=(s.k==='cut'?(s.h?13:23):radius(s)*.67)*(s.k==='cut'&&s.aid?1.32:1);
 s.land=[x,y];record(s,d<=range?100:d<=range*2?76:38,types[s.k][x<a?2:3])
}
function release(s){
 if(s.down===null||s.over)return;
 const v=strength(s),d=v-goal(s)[0];s.down=null;s.force=v;
 record(s,Math.abs(d)<=width(s)?100:Math.abs(d)<=width(s)*1.8?74:36,types[s.k][d<0?2:3])
}
function flash(s,str,ok){
 s.flash=s.t;s.good=ok;
 let tag=$('hcFeedback');tag.textContent=str;tag.className=ok?'hc-good':'hc-miss';
 tag.getAnimations?.().forEach(a=>{a.currentTime=0});beep(ok?620+57*s.pts.length:203,.085)
}
function refresh(s){
 $('hcCount').textContent=s.pts.length+' / '+s.path.length;
 $('hcSteps').innerHTML=s.path.map((_,i)=>'<i class="'+(s.pts[i]>=95?'perfect':s.pts[i]?'miss':'')+'"></i>').join('');
 for(let b of market.querySelectorAll('.hc-level'))b.disabled=s.pts.length>0
}
function record(s,q,msg){
 if(s.over)return;
 s.pts.push(q);refresh(s);flash(s,q===100?'漂亮！':msg,q===100);
 if(s.pts.length<s.path.length)return;
 s.over=true;s.quality=round(s.pts.reduce((a,v)=>a+v,0)/s.pts.length);
 s.money=mode==='practice'?0:round(s.pay*s.quality/100);
 $('hcLabel').textContent=(s.quality>=95?'好手艺！':'收手啦')+'　'+s.quality+' 分';
 $('hcHint').textContent=mode==='practice'?'练习不计收入。':'这道手工钱 ¥'+s.money+'，随本碗入账。';
 $('hcActions').innerHTML=(!s.again&&s.quality<100?mButton('再做一次','craft13.retry()','blue hc-retry'):'')+mButton('接着做粉 ▶','craft13.done()','green hc-next');
 $('hcKeys').textContent=s.again?'已重做，以这次为准。':'本单其他炉灶和客人正在等你。';
 $('hcFoot').innerHTML=''
}
function finish(auto){
 const s=active();if(!s||s.j!==current||s.idx!==current.currentRecipeStep||auto===!!s.over)return;
 const j=s.j; (j.hands??=[]).push({kind:s.k,q:auto?80:s.quality,pay:auto?0:s.money,hard:!auto&&!!s.h,auto});
 j.qualityMethod=round(j.hands.reduce((a,v)=>a+v.q,0)/j.hands.length);
 exitMarket();methodDone(auto?80:s.quality)
}
function level(h){let s=active();if(!s||s.pts.length||s.over)return;saved.hand13=h;persist();open(s.j,h,s.again)}
function retry(){let s=active();if(s?.over&&!s.again)open(s.j,s.h,true)}
function background(s){
 let cut=s.k==='cut',table=grad('board13','#e88e43','#fbc167')+r(0,0,720,416,0,'url(#board13)')+rep(7,i=>mark('M0 '+(i*68)+'h720',4,'#8b451e67')+mark('M0 '+(i*68+5)+'h720',3,'#ffedb595')+e(130*i%690,68*i+34,22,5,'none','#ae5e3155',3));
 if(cut||s.k==='roll')return table+r(49,43,622,337,44,'#9c4d25',line,6)+r(49,29,622,337,44,'#f7d28c',line,6)+rep(8,i=>r(62,54+i*39,595,3,1,'#c0772e48'));
 return table+metal('ctl13',chrome)+e(363,248,312,150,'#34160955')+
  e(360,213,304,160,'url(#ctl13)',line,7)+e(360,205,294,148,'#39464c','#f0faff',6)+
  e(360,209,276,135,s.k==='wok'?'#28222b':s.k==='pour'?'#ffb340':s.k==='mix'?'#f6c15d':s.k==='spread'?'#7b98a3':'#69ced7','#101827',4)+
  (['mix','pour'].includes(s.k)?g(360,205,food(s.k==='pour'?'鲜圆粉':'鲜切粉'),4.3):'')
}
function draw(s,t){
 if(s.over&&s.frozen)return;
 if(s.over&&t-s.flash>1)s.frozen=true;
 const {j,k,pts,path,point,over}=s,n=pts.length,id=j.d.id,step=j.d.steps[s.idx],u=strength(s),[tx,ty]=goal(s);
 const bounce=norm((t-s.flash)/.53),jump=sin(Math.PI*bounce),f=n/path.length;
 const x=clamp(point[0],100,620),y=clamp(point[1],64,350);
 let out='',tool='',guide='';
 if(k==='cut'){
  const color=id===10?'#fffde4':id===8?'#9d4732':'#dc6923',start=97,end=623;
  let xs=[start,...path.map(z=>z[0]),end];
  out=rep(xs.length-1,i=>{
   const a=xs[i],w=xs[i+1]-a;
   return g(a,142+(i<n?24:0),r(0,0,w,124,13,color,ink,4)+r(6,6,w-12,19,7,id===10?'#f6e0ba':'#fbba4f')+rep(3,b=>mark('M6 '+(49+b*28)+'q'+w*.25+' 13 '+(w-12)+' -2',7,id===10?'#efd7a1':'#fba76f'))+mark('M13 9h19',4,'white'),1,i<n?(i%2?5:-4):0)
  });
  guide=path.map(([a],i)=>i<n?'':r((i===n?tx:a)-3,108,6,187,3,i===n?'#bfff46':'#fff6c588',i===n?line:'none',2)).join('');
  if(!over)guide+=g(tx,96,p('M-20 -32H20L0 0Z','#bcff2b',line,4)+word(0,-43,'第 '+(n+1)+(id===8?' 剪':' 刀'),24,'white',line,5));
  if(!over||jump>0)tool=g(x,136+91*jump,id===8?rep(2,i=>g(0,0,r(-7,-17,14,146,7,'#dde7e8',line,3)+e(0,-40,16,24,'none',line,11)+e(0,-40,16,24,'none','#e14622',6),1,(i?-1:1)*(17-15*jump)))+e(0,16,7,7,'#778a90',line,3):r(-12,-92,24,100,9,'#ba5629',line,5)+r(-40,-4,41,114,7,'url(#knife13)',line,4)+mark('M-5 7v94',5,'white')+e(-26,93,5,5,line));
  out=metal('knife13',chrome)+out
 }else if(k==='roll'){
  let pos=303-f*193;
  out=r(154,73,410,pos-57,22,'#fffced','#b97832',4)+rep(7,i=>g(195+54*i,pos-7,food(i%2?'熟肉末':'豆角'),.73))+r(132,pos-27,456,64,32,'#fff8dc','#a75825',5)+mark('M170 '+(pos-11)+'h382',11,'white')+e(163,pos+5,22,28,'#e9c381',ink,4)+e(163,pos+5,15,18,'#a2521f');
  tool=g(x,y+49,r(-85,-16,170,36,9,'#e2f9fa',line,4)+r(-22,18,44,110,8,'#db451e',line,5))
 }else if(k==='drain'){
  let dy=233-113*u-105*jump;
  out=rep(13,i=>e(214+i*23,dy+25+(i*23+t*222)%92,5,9,'#baf8ff','#28627e',2))+
   g(349,dy,r(48,-55,260,33,14,'#b85021',line,6)+r(80,-49,217,6,3,'#ffa071')+e(0,8,181,80,'url(#ctl13)',line,5)+e(0,2,170,66,'#777e84','#fff',5)+rep(5,i=>e(0,0,153-i*22,61-i*8,'none','#222434',2))+g(0,-12,food(id?'鲜圆粉':'泡软干榨粉'),2.86),1,-10+6*sin(5*t)*u);
 }else if(k==='wok'){
  let foods=id===9?(step.title.includes('鸡蛋')?['蛋液']:['熟米粉','豆芽','蛋液']):['蒜豉椒','酸笋',...(step.title.includes('肉')?['瘦肉']:[])];
  out=rep(13,i=>e(180+i*30,278+11*cos(i),9,19+12*sin(i+t*8),'#f76f1c','#ffbe33',4))+
   rep(10,i=>{
    let a=i*2.4,force=jump*(.35+(s.force||0));
    return g(360+cos(a+f*4+u)*155,213+49*sin(a+f*4)-force*(88+i*9)+29*u,food(foods[i%foods.length]),id===9?1.28:.94,a*28+260*bounce)
   })+g(430+100*u,233+33*u-60*jump,r(10,-12,230,26,12,'#db8d46',line,5)+r(-59,-42,103,84,22,'url(#ctl13)',line,4),1,-37+u*32)
 }else if(k==='press'||k==='sieve'){
  let z=k==='press',cx=z?360:x,cy=z?131:clamp(y,84,193);
  out=rep(n,i=>g(z?225+i*260/(path.length-1):path[i][0],238+14*sin(i),food('鲜圆粉'),1.1,-13*i))+
   rep(10,i=>mark('M'+(cx-83+18*i)+' '+cy+' q'+(12*sin(t*7+i))+' 56 '+(8*cos(t*4+i))+' '+(z?47+85*u:113),9,'#fff3cd'))+
   g(cx,cy,r(-112,-83,224,91,25,'url(#ctl13)',line,5)+e(0,-77,109,27,'#fff9d7',line,5)+rep(10,i=>e(-82+i*18,-5,6,4,'#444e55'))+
    (z?g(0,49*u,e(0,-105,96,22,'#d48d52',line,5)+r(-20,-199,40,98,8,'#a05029',line,5)+r(-100,-150,200,27,10,'#d68340',line,5)):r(92,-62,126,30,10,'#aa4b22',line,5)),.88,z?0:4*sin(t*4))
 }else if(k==='spread'){
  out=e(360,205,123+136*f,54+71*f,'#fffde9','#d9bf9b',4)+e(357,202,97+124*f,44+60*f,'none','#f1d5b6',3);
  tool=g(x,y,r(0,-14,216,28,11,'#b25423',line,4)+e(0,0,55,40,'url(#ctl13)',line,5)+e(0,0,44,31,'#fffde6',ink,3),1,-41)
 }else if(k==='pour'){
  out=path.slice(0,n).map(([a,b],i)=>g(a,b,food(['猪肝','瘦肉','粉肠','葱花'][i]),1.33)).join('');
  tool=g(x,y-37*jump,r(0,-15,210,30,9,'#b54427',line,5)+e(0,0,68,53,'url(#ctl13)',line,4)+e(0,0,59,47,'#f9b93b',ink,4)+food(['猪肝','瘦肉','粉肠','葱花'][n]),.89,-33)
 }else{
  const ingredients=bowlContents(j).filter(x=>!liquids.includes(x)&&!rawNoodles.includes(x));
  out=rep(9,i=>g(360+143*cos(i*2.3+f*6.28),208+66*sin(i*2.3+f*6.28),food(ingredients[i%ingredients.length]),.92,f*360+i*63));
  tool=g(x,y,rep(2,i=>g(i*23,0,r(0,-264,16,274,7,'#902f1d',line,4)+r(4,-254,8,86,4,'#ffd460'),1,i*6)),1,34)
 }
 if(timed(k)&&!over){
  let v=width(s),l=102;
  guide=r(80,321,560,76,32,'#341b25',line,5)+r(l,342,516,34,15,'#d7552a')+r(l+516*(tx-v),342,1032*v,34,11,'#96ea35','#ecffba',3)+
   g(l+516*u,359,r(-7,-27,14,54,6,'#fff',line,3)+p('M-15 -37H15L0 -21Z','#fff',line,4))+
   word(360,309,s.down==null?'按住画面蓄力':Math.abs(u-tx)<=v?'松手！':'看准绿区',27,'white',line,6)
 }else if(!over&&k!=='cut'){
  guide=path.map(([a,b],i)=>i<=n?'':e(a,b,10,10,'#ffe993',ink,3)).join('')+
  e(tx,ty,radius(s)+5*sin(t*6),radius(s)+5*sin(t*6),'#dcff7f88',line,7)+e(tx,ty,radius(s)+5*sin(t*6),radius(s)+5*sin(t*6),'none','#caff4c',4)+
  word(tx,ty+11,n+1,34,'white',line,5)+e(point[0],point[1],8,8,'#fff',line,3)
 }
 if(over)guide+=g(360,342,rep(s.quality>=95?3:s.quality>=75?2:1,i=>g(64*(i-(s.quality>=95?1:s.quality>=75?.5:0)),0,star,i===1?1.2:1,14*(i-1)))+word(0,43,s.quality>=95?'手艺到家':'完成',28,milk,line,6),pop(t,s.flash,.4));
 $('hcLive').innerHTML=out+(!over?tool:'')+guide
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active()){active().down=null;active().pointer=null}});
return {open,level,retry,assist:()=>finish(true),done:()=>finish(false),kind,fee,goal}
})();


// 采风册的手艺旁注来自粉谱所列资料。人物、信件、选择和报酬均属虚构。
const tour13=(()=>{
// 招牌、收信人、篇名、开场、手艺旁注、顾客留言、两个委托（决定中间两单和回信）。
const letters=[
 [0,0,'一张没拍到螺的照片','阿桃冲洗了半晚的照片，张张都能数出花生，却找不到一颗螺。编辑在照片背后画了个问号。','柳州螺蛳粉因螺汤得名。先炒螺熬汤，泡软的干榨粉另烫，滤水再落盆。','照片上看不见螺，拍锅还是拍人？',
  ['掀开汤盖',7,3,'镜头起雾了。阿桃擦出一个圆，刚好框住桂姨往锅里倒石螺的手。报纸上，那个问号换成了一缕蒸汽。'],
  ['跟着早班车',9,2,'司机端起钢盆，阿桃拍到一张笑脸。第二天他带来一车剪报，说同事都认出了那双沾着机油的袖套。']],
 [1,6,'方叔的空碗','方叔送来一只小钢碗，底下还刻着两道杠。他说，想把当年跟父亲学徒的第一课教给小满。','桂林鲜粉在热水里短烫，出水后滤干。各家熬卤有各家的香料配比。','你猜这两道杠，是谁刻的？',
  ['跟师父学冒粉',6,4,'小满把粉篓提得干干净净。方叔笑了。第一道杠是父亲刻的，第二道，是他头回独自守灶那晚刻的。'],
  ['带碗去吃早饭',7,11,'儿时兄妹俩抢锅烧，一人刻了一杠。方叔拨了两片给小满，叫她有空也回家吃顿早饭。']],
 [4,1,'借不到的酸味','阿海拎来一瓶醋，让小满做出小时候的酸香。桂姨没接醋，倒从后厨端出一团米。','南宁生榨米粉的微酸来自大米发酵。磨浆压干后还要熟化、舂揉，才好现榨。','我妈揉粉的那块板，能找回来吗？',
  ['追问老摊的米',6,2,'阿海的母亲说，天冷天热，泡米的时辰都不同。她把旧板子交给阿海，叮嘱他这回亲手试一试。'],
  ['做一桌不同的酸',10,3,'阿海把米香、米醋、酸笋写在三个碗底。最后他认出了妈妈的那一碗，第一件事是给她打电话。']],
 [6,7,'外公的歪筛子','阿梨带来一只补了三次的铁滤桶。外公不肯换新的，只说有一排孔，千万别补。','融水滤粉的米浆经桶底小孔漏入滚水成条。移动滤具让粉丝散开，和压榨粉团的手法不同。','外公说，补好这个桶就能开摊。',
  ['修好旧滤桶',4,1,'外公把水浇进桶里。补丁旁的一排小孔齐齐落下细线，恰好填上了那一边的空白。小满把锤子收了起来。'],
  ['教孩子认粉',2,10,'孩子们猜是花洒。阿梨舀了一勺浆，锅里落下白线。最小的姑娘把画题改成了《可以吃的雨》。']],
 [3,4,'铁饭盒里的一声响','阿冬拎着旧饭盒来道歉。当年跟同桌闹翻，半盒老友粉没吃完。如今同桌来信，说只记得放学后那一声响。','南宁老友粉先用热油爆香蒜、豆豉、辣椒和酸笋，炒肉再加汤。先后次序留住锅香。','有人说是铃声，我听着像锅响。',
  ['从锅边找声音',9,7,'酸笋刚碰着热油，同桌就从门后探出头来。两人笑着拍桌子。原来当年谁也没听见放学铃。'],
  ['请同桌回来',2,8,'同桌把两只饭盒扣在一起，咔嗒一声。阿冬愣了一会儿，把自己碗里最大的肉片夹了过去。']],
 [2,7,'小碗留在龙胜街','阿梨搬家那天遗失了一只搪瓷碗。粉摊阿姐说，街坊自带碗来打包，光凭一圈蓝边可认不出来。','南宁龙胜街的卷筒粉摊有街坊自带碗打包。米浆薄摊，蒸熟挑起，再把馅卷进粉皮。','碗没写名，可阿姐记得我点什么。',
  ['认一认老街坊',3,4,'“豆角要多，黄皮酱另外放。”阿姐边说边递过蓝边碗。碗底有道小月牙，阿梨一眼就认出来了。'],
  ['挨家送早餐',9,10,'最后一户开门的是邻居婆婆。窗台上，蓝边碗正盛着两条热卷粉，旁边还搁着一双没用过的筷子。']],
 [8,1,'父亲的夜班剪刀','阿海父亲退休了，把一把小剪刀落在了值班室。接班人来找，说最后一次夜宵得请他自己剪。','玉林牛巴香韧。有店家把牛巴剪小，连原汁拌进细米粉。这里做的是桂姨家的干捞版。','老爸说，大块的要留到最后。',
  ['再值一班夜',0,9,'剪刀咔嚓咔嚓，二十年的夜班故事说到天亮。那一块最大的牛巴，被父亲悄悄留给了接班人。'],
  ['给家里留一碗',1,11,'父亲把小剪刀交给阿海。以后不用等交班铃了，他说，晚饭你想几点开就几点开。']],
 [7,6,'三鲜要算几样','方叔孙女在作业本上写了五鲜，数完三样肉，还把黄豆和葱花算进去了。老师问，谁能帮她把这碗画清楚？','桂林有一款三鲜粉选猪肝、瘦肉和粉肠。用骨汤汆熟，再把汤和料一起浇到烫好的粉上。','把三样都铺开，让她好画一点。',
  ['带她看汤锅',0,3,'小姑娘先画一口大汤锅，再画三只装肉的碟子。最后她在纸边补了一行，黄豆和葱花也很重要。'],
  ['给同学开小灶',1,6,'有孩子说自家三鲜里放别的菜。方叔把题目改成《我家楼下的三鲜》，教室里一下子举起好多只手。']],
 [5,3,'黄平在哪儿','桂花婶摊开地图找了半天，想带侄女去“黄平”吃吊烧。阿桃却从剪报里找出一张围裙照。','宜州黄平吊烧粉的店名取自店主姓名。这家把半肥瘦肉吊烤切片，配凉粉、卤水和酸甜番茄汁。','先别收地图，帮我把那家店圈起来。',
  ['跟着店名找人',8,11,'“原来是人名呀。”侄女把地图折好，郑重地把桂姨的名字也写上去。桂花婶说，这下她认得回来的路了。'],
  ['摆一席凉粉',10,6,'侄女在边角画了一只番茄。下一回见到这张地图，桂花婶还没打开，就先想起了那股酸甜味。']],
 [9,0,'听一张相片','阿桃要拍夜市的最后一锅炒粉。相机一按，火苗、豆芽、铲子都在，唯独留不住妈妈在灶前的声音。','桂平罗秀的干粉要把粉皮晒好、折起、切丝，再晒。小满用它做夜市蛋炒粉，先滑蛋再下豆芽和粉。','帮我翻一下锅。我想听听这个声。',
  ['拍下锅铲',3,5,'阿桃把三张照片挤在一起，锅铲由低到高，像一串音符。妈妈看一眼，脱口就是一句，起锅咯！'],
  ['请妈妈掌镜',2,7,'妈妈拍的是小满额头上的汗。照片寄回来，背面写着，阿桃，下回别光顾拍，粉凉了就不好吃了。']],
 [10,7,'午后的一罐醋','阿梨要复刻校门口的宾阳酸粉。她把醋往热锅里一倒，酸气直冲鼻子。摊主留下的小纸条上，偏偏有一行被水泡花了。','宾阳酸粉有分层蒸制粉托的做法。香料汁放凉再调糖和米醋，酸黄瓜又添一层脆酸。','那一行字，会不会写的是放凉？',
  ['重调一罐汁',4,5,'阿梨把调好的汁放进冰桶。第一口下去，校门口的蝉声仿佛也回来了。她在纸条上添了两个字，等凉。'],
  ['给同学办饭桌',2,9,'几个同学各执一词。有人记得叉烧，有人记得黄瓜。最后他们在纸条上画了张桌子，给摊主也留了座。']],
 [11,6,'巷口没挂招牌','方叔要带小满吃一碗桂林的烧鸭拌粉。两人循着斩鸭声进了巷子。阿桃问，这道也要写成全城统一的配方吗？','桂林丽君社区一家店用烤鸭时融进鸭油的卤汁拌粉，配黄瓜丝和蒜末。这里记录这家店的吃法。','卤汁留着。这是我认路的香味。',
  ['画一张小店地图',1,7,'小满把鸭油落在纸上的圆点描成了路标。她给地图起名《从我家走到你家》，一条街就画了三种吃法。'],
  ['请街坊各写一行',0,8,'第一页写汤，第二页写卤，最后一行只写了“照旧”。桂姨认出字迹，笑着从碗柜里取出一只旧钢盆。']]
];
// 每篇头一碗由来信人点单，收尾的客人会回应刚才选的路线。
const opening=[
 '相片上看不见螺，克拍锅还是拍人啵？',
 '你猜碗底这两道杠，是哪个刻的啵？',
 '吃朝时阿妈揉粉那块板，还找得回吗？',
 '外公话，补好个桶就可以开档喇。',
 '有人讲是铃声，我听着像锅响，得不得？',
 '只碗冇写名，阿姐记得我食乜。',
 '阿爸话，大块的留到最后再谷。',
 '额两三鲜！三样铺开啵，让她好画。',
 '地图莫收，帮我把借凯圈起来。',
 '翻一下锅啵，等我把声音录下来！',
 '嗰行字，会唔会写住摊冻先？',
 '卤岁留着啵，我靠这股香味认路。'
];
const closing=[
 ['阿桃，锅盖慢点揭，镜头又起雾了！','司机要赶早班，给他留个靠窗位。'],
 ['方叔刚把粉篓交给我。快拍下来！','锅烧多切两片，兄妹俩一人一片。'],
 ['老摊的米我带来了。那块板在哪？','只闻这口酸，猜得出是米还是醋吗？'],
 ['外公要试桶，给他留一锅水。','小朋友带了画纸，等着看那场雨呢！'],
 ['听，酸笋一碰锅，门外有人笑了。','饭盒借我一下。我还记得怎么扣。'],
 ['豆角多一点，酱另装。听着耳熟吗？','婆婆说还有两条粉，让阿梨一起来。'],
 ['接班的师傅到门口了，剪刀还给他吧。','阿海，今晚把饭桌摆在家里吧。'],
 ['葱花也要画，借我一支绿铅笔。','我家三鲜配的可不一样，能画两碗吗？'],
 ['围裙上绣着名字，快给小姑娘看看。','番茄汁放这边，侄女想蘸着试试。'],
 ['铲子抬高一点，再来一张！','妈妈拿稳相机了。小满，笑一个！'],
 ['调好的汁先放凉，你看字迹像不像？','都坐过来，给校门口的摊主让个位。'],
 ['地图先别收，鸭油滴到纸上了！','我想在空白处补一句，可以吗？']
];
function dialog(run,j){
 if(run.ids)return null;
 let i=run.leg;
 if(j.number===1)return [opening[i],letters[i][5],speech7[j.guest][1],speech7[j.guest][2]];
 if(!j.closer)return null;
 const text=closing[i][run.a];
 return [j.guest===4?text.replace('司机要','师傅要').replace('慢点揭','慢点揭哈'):text.replace('快','快点').replace('在哪？','在哪凯？'),text,'','']
}
const byId=id=>letters.find(row=>row[0]===id);
const fact=id=>byId(id)[4];
const data=()=>saved.road13??={marks:{},kit:[],equip:-1,run:null};
const count=()=>Object.keys(data().marks).length;
const tool=i=>i>=0&&data().equip===i&&data().kit.includes(i);
const gear=[
 ['防滑握把',0,65,'手艺绿区和亮圈扩大，刀口更好对准。'],
 ['铜牌饭票',2,135,'亲手做完一碗，手艺均分满 90，多收 ¥4。'],
 ['双层汤桶',4,235,'每锅首碗多赚 ¥6，适合多种汤底。'],
 ['金边招牌',7,340,'全碗绝活且手艺均分满 90，多收 ¥8。'],
 ['百家围裙',10,460,'每日压轴碗满 90 分，额外领 ¥22。']
];
const desk=()=>data().run;
const subject=run=>run.ids?feast13.events[run.banquet][0]:letters[run.leg][2];
const btn=(label,act,cl='',off=false)=>mButton(label,'tour13.'+act,cl,off);
const unlock=i=>i<3+count();
const card=(id)=>svg(221,150,g(5,0,dish(id),.46));
function road(){
 const state=data(),run=desk();
 if(modal==='dialog')hideModal();
 const marks=count(),stamp=Object.values(state.marks).reduce((n,x)=>n+Number(!!x[0])+Number(!!x[1]),0);
 let cards=letters.map(([id,who,title],i)=>{
  let rec=state.marks[i],has=rec?.filter(Boolean).length||0,access=unlock(i);
  return btn(card(id)+'<b>'+title+'</b><span>'+recipes[id].city+' · '+recipes[id].name+'</span><em>'+(has?(has===2?'双笺':'已收一笺')+' · '+Math.max(...rec)+'分':access?'可走访':'再访 '+(i-2-marks)+' 家')+'</em><span class="rank13">'+plate13.icons(id)+'</span>','letter('+i+')','r-card '+(has?'stamped':'')+(run?.leg===i?' due':''),!access)
 }).join('');
 pageMarket('road','<section class="r-paper"><div class="r-top"><h1>赶圩寻味</h1><strong>'+marks+' / 12 篇　·　回信 '+stamp+' / 24</strong>'+btn('行囊 · ¥'+saved.cash,'kit()','blue')+mButton('摆长桌宴','feast13.page()','green')+btn('回粉铺','leave()','dark')+'</div>'+
 '<div class="r-lead">'+(run?btn('续上《'+subject(run)+'》 · '+run.bills.length+' / '+(run.ids?.length||4)+' 碗','resume()','green'):marks===12?btn('合上采风册 · 看尾声','finale()','green'):'阿桃想办一期米粉特刊。帮街坊解一道难题，选一桌菜，收一封回信。')+'</div><div class="r-grid">'+cards+'</div><footer>出餐前摆盘集星　·　每碗存档　·　每家两封信　·　'+(tool(state.equip)?'携带'+gear[state.equip][0]:'行囊里可添置工具')+'</footer></section>')
}
function leave(){exitMarket();home();layoutStreet(true)}
function kit(){
 const s=data();
 let items=gear.map(([n,need,cost,desc],i)=>{
  const owned=s.kit.includes(i),locked=count()<need;
  return btn(svg(84,84,g(42,42,i===0?bareSkim8():i===1?notebook(1):i===2?tin():i===3?star:silkBall(),[.32,.28,.28,1,.78][i]))+'<span><b>'+n+'</b><small>'+desc+'</small></span><em>'+(locked?'访 '+need+' 家':tool(i)?'携带中':owned?'换上':'购入 ¥'+cost)+'</em>','buy('+i+')','r-item '+(tool(i)?'green':''),tool(i)||locked||(!owned&&saved.cash<cost))
 }).join('');
 pageMarket('pack','<section class="r-paper r-pack"><div class="r-top"><h1>随身行囊</h1><strong>¥ '+saved.cash+'</strong>'+btn('回采风册','road()','dark')+'</div><p>可带一件，买下立即装备。营业、剧情和寻味都能用。</p>'+items+'<p>每次下料或调辣计 1 份工，控火 3 份，每勺汤卤另加 2 份。前 6 份含在菜价里，超出每份 ¥1。备锅费付在首碗，手艺另计，暂停和等候不计。</p></section>')
}
function buy(i){
 let item=gear[i],st=data();if(!item||count()<item[1]||eventState?.type!=='pack')return;
 if(!st.kit.includes(i)){if(saved.cash<item[2])return;saved.cash-=item[2];st.kit.push(i)}
 st.equip=i;persist();metalTap();kit()
}

function plan(i,a){
 let [id,who,,,,,x,y]=letters[i],v=a?y:x;
 return [id,v[1],v[2],id].map((key,k)=>({id:key,guest:k===0?who:k===3?(who===0?4:0):byId(key)[1],spice:(i+k+a)%3}))
}
// 预算由已完成的步骤决定。备每一锅只付一次，按该锅首份成品结。
function prepPay(id){
 const pot=potFor8(id);
 return pot?stock8[pot].put.length+2+Number(pot==='螺蛳汤'||pot==='骨汤')+(tool(2)?6:0):0
}
function labor(d){
 return d.steps.reduce((v,s)=>v+(s.t==='pick'?s.items.length:s.t==='heat'?3:s.t==='spice'?1:0),0)-6+(stock8[potFor8(d.id)]?.scoops||0)*2
}
function reward(j,score){
 const id=j.d.id,pot=potFor8(id),hs=j.hands||[],all=hs.length&&hs.every(v=>!v.auto),great=all&&j.qualityMethod>=90;
 let pay=hs.reduce((v,h)=>v+h.pay,0),prep=pot&&!batch8(pot).paid13?prepPay(id):0;
 const plate=j.plate13?.money||0;
 const extra=plate13.bonus(id)+(tool(1)&&great?4:tool(3)&&great&&hs.every(h=>h.hard)?8:tool(4)&&j.number===goal&&score>=90?22:0);
 const work=Math.max(0,labor(j.d)),commission=storyMode==='tour'&&!desk().ids&&j.number===goal&&great&&score>=90?(desk().a?18:12):0;
 return {work,prep,hand:pay,plate,extra,commission,earned:work+prep+pay+extra+commission+plate}
}
function estimate(i,a){
 let seen=new Set(),total=0;
 for(let {id} of plan(i,a)){
  const d=recipes[id],pot=potFor8(id);
  total+=d.price+Math.max(0,labor(d))+(seen.has(pot)?0:prepPay(id));seen.add(pot)
 }
 return total
}
function letter(i){
 if(!unlock(i)||!letters[i])return;
 const [id,who,title,intro,note]=letters[i],d=recipes[id],marks=data().marks[i],run=desk();
 const opts=[0,1].map(a=>{
  const v=letters[i][6+a],plan13=plan(i,a),pots=new Set(plan13.map(p=>potFor8(p.id)).filter(Boolean)).size;
  return '<div>'+btn('<b>'+v[0]+'　·　'+pots+' 锅</b><span>'+recipes[v[1]].name+'、'+recipes[v[2]].name+'</span><small>保底 ¥'+estimate(i,a)+'　压轴奖 ¥'+(a?18:12)+'</small>','start('+i+','+a+')','r-option '+(a?'blue':''),!!run)+(marks?.[a]?btn('重读回信 · '+marks[a]+'分','reply('+i+','+a+')','r-read'):'')+'</div>'
 }).join('');
 pageMarket('letter','<section class="r-paper r-letter"><div class="r-top">'+btn('‹ 采风册','road()','dark')+'<strong>'+d.city+'　·　'+d.name+'</strong><em>第 '+(i+1)+' 篇</em></div><div class="r-spread"><div class="r-scene">'+svg(530,460,'<g id="rArt"></g>')+'<div>'+people[who]+'的来信</div></div><div><h1>'+title+'</h1><p>'+intro+'</p><div class="r-note">'+note+' <a href="'+d.url+'" target="_blank" rel="noreferrer">'+d.src+' ↗</a></div><small>故事为虚构，做法取自资料及本店改编。</small></div></div>'+
 '<p>首尾各做一碗'+d.name+'，中间两碗由你选。压轴全程亲手做，手艺和总分都满 90 得奖。</p><div class="r-opts">'+opts+'</div>'+
 (run?'<div class="r-lead">'+btn('接着做《'+subject(run)+'》','resume()','green')+(run.bills.length?'':btn('重选委托','cancel()','dark'))+'</div>':'')+'</section>');
 const bg=grad('page13','#ff9742','#fff596')+r(0,0,530,460,0,'url(#page13)')+opacity(.46,rays(265,200,.58,'#fff6c0')),platter=g(88,233,dish(id),.75);
 runMarket(t=>{$('rArt').innerHTML=bg+g(251,166,dinerKid(who,t,1,{happy:true,wave:true}),1.03)+g(0,315,wood)+platter+bright(99,246,.7+sin(t)*.13)+bright(447,85,.83,-15)})
}
function cancel(){if(!desk()||desk().bills.length)return;data().run=null;persist();road()}
function start(i,a){
 if(desk()||!letters[i]||!unlock(i)||eventState?.type!=='letter')return;
 data().run={leg:i,a,bills:[]};persist();resume()
}
function resume(){
 let run=desk();if(!run)return;
 report=null;exitMarket();dayPlan=run.ids?feast13.plan(run):plan(run.leg,run.a);storyMode='tour';
 if(run.bills.length===dayPlan.length){finishShift();return}
 prepShift('tour')
}
function savedBowls(){
 return storyMode==='tour'?desk().bills:storyMode==='story'?storyRecord().receipts.slice(4*storyRecord().chapter):[]
}
function restore(){
 const bills=savedBowls();if(!bills.length)return;
 for(let b of Object.values(pantry8)){
  b.paid13=false;b.phase='ready';b.at=stock8[b.kind].put.length;
  b.left=5*stock8[b.kind].scoops
 }
 bills.forEach((bill,n)=>{
  const id=bill.dish??storyList[storyRecord().chapter*4+n]?.id,key=potFor8(id);
  if(!key)return;
  let b=batch8(key);b.paid13=true;b.left-=stock8[key].scoops
 })
}
function keep(j,bill){
 let key=potFor8(j.d.id);if(key)batch8(key).paid13=true;
 if(storyMode==='tour'){
  bill.handGreat=!!j.hands?.length&&j.hands.every(h=>!h.auto)&&j.qualityMethod>=90;
  bill.handElite=bill.handGreat&&j.hands.every(h=>h.hard);
  bill.placedAll=j.plate13?.correct===3;
  desk().bills.push(bill)
 }
}
function settle(d){
 // 最后一碗与盖章/入账分开，关闭日结再重进不会重复领取。
 let run=desk();if(!run||run.bills.length!==(run.ids?.length||4))return;
 if(run.ids){feast13.settle(d,run);data().run=null;return}
 let {leg:i,a}=run,m=data().marks[i]??=[0,0];
 let score=Math.round(d.score/d.n),premiere=!m[a];m[a]=Math.max(m[a],score);
 d.letter13={i,a,first:premiere};d.prize13=premiere?25:0;
 saved.cash+=d.prize13;data().run=null
}
function reply(i,a,received=false){
 if(!data().marks[i]?.[a])return;
 const [id,who,title,,,,x,y]=letters[i],v=a?y:x;
 const from=received?report:null,first=from?.letter13.first;
 let text=first?'新回信 · 稿费 +¥25':'回信 · '+v[0];
 pageMarket('reply','<section class="r-paper r-reply"><div class="r-top"><strong>'+text+'</strong><em>已访 '+count()+' / 12 家</em></div>'+card(id)+'<h1>'+title+'</h1><p>'+v[3]+'</p><div class="r-sign">—— '+people[who]+'</div><div class="r-note">'+fact(id)+'</div><div class="r-lead">'+(received?btn('去逛夜市','night()','blue'):btn('回到来信','letter('+i+')','blue'))+btn(count()===12?'特刊尾声':'继续寻味',count()===12?'finale()':'road()','green')+'</div></section>');metalTap()
}
function night(){nightMarket()}
function finale(){
 if(count()!==12)return;
 const all=Object.values(data().marks).every(x=>x.every(Boolean));
 exitMarket();home();showStoryScene('米粉特刊　·　'+(all?'第二十四封信':'写在灶台边'),[
  [0,all?'小满，你连另一条路也走完了。二十四封回信，订成一本正好。':'十二篇都齐了。可我把稿子摊开一看，好几家说的竟然不一样。','idea'],
  [2,all?'有人把两张回信都贴在了墙上。同一个人，也能有两段想讲的往事。':'那就把每一家店的名字都写上。下一页，空着给来吃粉的人写。','pass'],
  [0,all?'加印的第一本，留给桂姨。她的名字写在封面上，这次不用再翻到最后找了。':'先给我一支笔。我要写，老街的第一锅，起雾的时候最上镜。','happy']
 ],0,road,'回采风册',4,true)
}
function next(){
 if(report?.table13){const i=report.table13.i;report=null;feast13.page(i)}else if(report?.letter13){report=null;road()}else{exitMarket();afterReport()}
}
return {letters,dialog,road,fact,data,tool,leave,kit,buy,letter,reply,start,night,resume,cancel,desk,settle,keep,reward,restore,next,finale,plan,estimate}
})();

// 招牌摆盘。接下委托后每样落一次，位置带到试吃镜头，出餐时统一结算。
const plate13=(()=>{
const combos=[
 ['炸腐竹','酸笋','花生'],['锅烧','卤牛肉','黄豆'],['豆角','熟肉末','葱花'],
 ['酸笋','瘦肉','葱花'],['熟肉末','紫苏','酸豆角'],['吊烧肉','豆角','豆芽韭菜'],
 ['葱花','花生碎','熟肉末'],['猪肝','瘦肉','粉肠'],['牛巴','葱花','花生碎'],
 ['豆芽','葱花','花生碎'],['叉烧','酸黄瓜','花生'],['黄瓜丝','烧鸭','蒜末']
];
const tiers=['新手','拿手','招牌','金牌'];
const state=()=>tour13.data().plates??=Array(12).fill(0);
const grade=id=>state()[id]||0;
const bonus=id=>[0,0,2,5][grade(id)];
const icons=id=>'★'.repeat(grade(id))+'☆'.repeat(3-grade(id));
const show=j=>j.status==='serve'&&!j.serving&&!j.plate13;
function label(j){
 return j.plate13?'摆盘完成 · +¥'+j.plate13.money:'招牌摆盘 '+icons(j.d.id)
}
function panel(j){
 if(!show(j))return '';
 return '<button class="addPlate13 gloss6" onclick="plate13.open()">招牌摆盘 <small>'+icons(j.d.id)+' · '+(mode==='practice'?'练习':'最高 ¥'+(grade(j.d.id)?22:11))+'</small></button>'
}
const active=()=>eventState?.type==='plating'?eventState:null;
function targets(j){
 if(!j.targets13){
  let options=combos[j.d.id].slice();
  for(let i=2;i>0;i--){let k=Math.floor(Math.random()*(i+1));[options[k],options[i]]=[options[i],options[k]]}
  j.targets13=options
 }
 return j.targets13
}
function open(){
 const j=current;if(modal||!j||!show(j)||station!=='serve')return;
 const id=j.d.id,level=grade(id);
 pageMarket('plating','<section class="hc-frame plateBox"><header><b>'+people[j.guest]+' · '+j.d.name+'</b><span>招牌摆盘</span><em>'+tiers[level]+' '+icons(id)+'</em></header>'+
 '<div class="plateBench"><div id="plateArt"></div><div class="plateSlots">'+['左','中','右'].map((x,i)=>'<button class="plateSlot" aria-label="'+(i===1?'中间':x+'边')+'" onclick="plate13.drop('+i+')">'+x+'</button>').join('')+'</div><div id="plateTray"></div></div>'+
 '<aside><h2 id="plateTitle">客人想这样摆</h2><div id="plateTicket"></div><p id="plateInfo"></p><div id="plateActions"></div><small id="plateNote"></small></aside></section>');
 Object.assign(eventState,{j,level,answer:targets(j),placed:[],sel:-1,phase:'offer'});
 paint()
}
const btn=(name,action,theme='')=>mButton(name,'plate13.'+action,theme);
const position=[[121,122],[230,105],[337,123]];
const targetsMet=s=>s.placed.reduce((a,x,k)=>a+Number(x===s.answer[k]),0);
function paint(){
 const s=active(),{j,level,answer,placed,phase}=s,offer=phase==='offer',done=phase==='done',mem=s.blind&&!done,items=combos[j.d.id];
 const coords={};placed.forEach((n,i)=>{if(n)coords[n]=position[i]});
 const showings=bowlContents(j).filter(v=>!items.includes(v)).concat(placed.filter(Boolean));
 $('plateArt').innerHTML=bowl(j.d.id,showings,false,j.spiceChoice,'',coords);
 market.querySelectorAll('.plateSlot').forEach((el,i)=>{
  el.classList.toggle('occupied',!!placed[i]);el.disabled=!!placed[i]||phase!=='play'||s.sel===-1
 });
 $('plateTicket').innerHTML=answer.map((a,i)=>'<div><b>'+['左','中','右'][i]+'</b>'+(mem?'？':a)+(done?(a===placed[i]?' ✓':' ×'):'')+'</div>').join('');
 $('plateTray').innerHTML=items.map((x,i)=>'<button class="plateTile" aria-pressed="'+(i===s.sel)+'" '+(placed.includes(x)||phase!=='play'?'disabled':'')+' onclick="plate13.pick('+i+')" onpointerdown="plate13.grab(event,'+i+')">'+svg(122,66,g(61,32,food(x),1.13))+x+'</button>').join('');
 let paid=mode!=='practice';
 if(offer){
  $('plateInfo').textContent='给这碗做个加料版。选食材，再点盆里的位置，也可以直接拖。落下就不能换。';
  $('plateNote').textContent=(!paid?'练习不计收入和星级。':level===0?'全对得第一星，解锁凭记忆摆。':level===1?'凭记忆全对得第二星，以后每碗多收 ¥2。':level===2?'全程用绝活，手艺和总分都满 90，再凭记忆全对得金牌。':'已是金牌，每碗多收 ¥5。');
  $('plateActions').innerHTML=btn('照单摆'+(paid?' · 最高 ¥11':''),'start(false)','green')+(level?btn('凭记忆摆'+(paid?' · 最高 ¥22':''),'start(true)','blue'):'')+btn('返回出餐台','close()','dark')
 }else if(done){
  const n=targetsMet(s);
  $('plateTitle').textContent=n===3?'正合我意！':'摆对 '+n+' / 3 样';
  $('plateInfo').textContent=paid?'摆盘工钱 ¥'+j.plate13.money+'，夹单后一起结。':'练习完成。';
  $('plateActions').innerHTML=btn('回到出餐台','close()','green');
  $('plateNote').textContent='客人会尝到你亲手摆的这一碗。'
 }else{
  $('plateTitle').textContent=mem?'记得怎么摆吗？':'对照粉单摆一摆';
  $('plateInfo').textContent=s.sel<0?'从下方选一种配料。':'已选'+items[s.sel]+'，点左、中、右放下。';
  $('plateNote').textContent=paid?'每样摆对 ¥'+(mem?6:3)+'，全对再加 ¥'+(mem?4:2)+'。':'练习不计收入。';
  $('plateActions').innerHTML=btn('放弃摆盘','giveUp()','dark')
 }
}
function start(blind){
 const s=active();if(s?.phase!=='offer'||blind&&!s.level)return;
 s.phase='play';s.blind=blind;paint();beep(653,.1)
}
function pick(i){let s=active();if(s?.phase!=='play'||s.placed.includes(combos[s.j.d.id][i]))return;s.sel=i;paint();beep(477,.09)}
function grab(ev,i){
 const s=active();if(s?.phase!=='play'||ev.button>0||!ev.isPrimary)return;
 const tile=ev.currentTarget;let ghost;
 tile.setPointerCapture(ev.pointerId);
 tile.onpointermove=e=>{
  if(!ghost&&Math.hypot(e.clientX-ev.clientX,e.clientY-ev.clientY)>8){
   ghost=document.createElement('div');ghost.className='plateGhost';ghost.innerHTML=tile.innerHTML;market.appendChild(ghost)
  }
  if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
 };
 tile.onpointercancel=tile.onlostpointercapture=tile.onpointerup=e=>{
  tile.onpointercancel=tile.onlostpointercapture=tile.onpointerup=tile.onpointermove=null;
  if(!ghost)return;
  ghost.remove();if(e.type!=='pointerup')return;
  const slot=[...market.querySelectorAll('.plateSlot')].findIndex(el=>{let b=el.getBoundingClientRect();return e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom});
  s.sel=i;if(slot>=0&&!s.placed[slot])drop(slot);else paint()
 }
}
function drop(i){
 const s=active();if(s?.phase!=='play'||s.sel<0||s.placed[i])return;
 s.placed[i]=combos[s.j.d.id][s.sel];s.sel=-1;metalTap();
 if(s.placed.filter(Boolean).length===3){
  const correct=targetsMet(s),j=s.j;
  j.plate13={items:s.placed,correct,blind:s.blind,money:mode==='practice'?0:(3*correct+(correct===3?2:0))*(s.blind?2:1)};
  j.scatter??={};s.placed.forEach((v,k)=>j.scatter[v]=position[k]);
  s.phase='done';if(correct===3){beep(893,.14);beep(1240,.15,.14)}
 }
 paint()
}
function giveUp(){
 const s=active();if(s?.phase!=='play')return;
 s.j.plate13={items:[],correct:0,money:0};s.phase='cancelled';close()
}
function close(){
 const s=active();if(!s||s.phase==='play')return;
 exitMarket();render();layoutStreet(true)
}
function record(j,score){
 const id=j.d.id,k=grade(id),t=j.plate13;
 if(t?.correct!==3||k===3||k>0&&!t.blind)return;
 if(k===2&&(score<90||j.qualityMethod<90||!j.hands?.length||j.hands.some(h=>!h.hard)))return;
 state()[id]=k+1;j.newPlate=tiers[k+1]+' '+j.d.name+'　'+icons(id)
}
return {label,show,panel,open,start,pick,grab,drop,close,giveUp,record,grade,bonus,icons}
})();

// 长桌宴的菜序决定上菜次序和分灶。场地只在首次开席时置办，重摆免场地费。
globalThis.feast13=(()=>{
const events=[
 ['码头早茶',3,150,7,'赶早船的街坊约好，先吃一卷能带走的，再坐下慢慢嗦汤粉。','阿梨往船上递了一包卷筒粉。岸边还有人冲她招手，请她明早留一份。',2,'#207b72'],
 ['一桌三酸',6,280,1,'阿海想请妈妈吃一席酸味。发酵的米、酸笋和放凉后调的醋，各做一碗给她辨。','阿海的母亲在三张小票上写了米、笋、醋。第四张写着，明天来家里吃饭。',4,'#aa392b'],
 ['百样米浆',9,440,6,'方叔带了四张旧照片。照着图，找出压、漏、摊、炒四种手法。','照片上的四双手终于都有了名字。方叔说，还缺一张，给今天掌勺的小满。',6,'#70457f'],
 ['柳江灯火',12,670,0,'阿桃要拍一张五口灶一起冒热气的照片。最后一道菜，留给从黄昏等到夜里的客人。','雾气一散，照片上的每个人都举着钢盆。阿桃把这张合照放上了特刊的封底。',0,'#b36522']
];
const info=()=>tour13.data().tables??={};
const record=i=>info()[i]||{};
const count=()=>Object.keys(tour13.data().marks).length;
const available=i=>count()>=events[i][1]||i===0&&storyRecord().complete;
const art=(i,z=1)=>g(0,0,e(0,0,47,47,'#dd8b29',line,5)+e(0,-4,44,44,events[i][7],'#ffd750',5)+e(0,-4,37,37,'none','#fff8d8',2)+word(0,10,['港','酸','米','灯'][i],42,milk,line,4)+bright(34,-36,.54),z);
const medals=()=>events.map((v,i)=>record(i).won?g([74,1205,315,965][i],[271,271,386,386][i],art(i,.92),1,i%2?8:-8):'').join('');
const poster=i=>svg(110,110,g(55,57,art(i)));
const pots=ids=>new Set(ids.map(potFor8).filter(Boolean)).size;
const rules=(i,ids)=>{
 let h=x=>ids.includes(x),z=ids.at(-1);
 return [
  [['卷筒粉打头阵',ids[0]===2],['收尾要热汤粉',[0,3,7].includes(z)],['用到两口汤卤锅',pots(ids)===2]],
  [['发酵米团现榨',h(4)],['大火爆香酸笋',h(3)],['收尾上宾阳酸粉',z===10]],
  [['压榨和漏粉都要',h(4)&&h(6)],['薄摊一张粉皮',h(2)],['点一道旺火翻炒',h(3)||h(9)]],
  [['五种汤卤全用上',pots(ids)===5],['中间三碗有烧鸭',ids.slice(1,4).includes(11)],['螺蛳粉压轴',z===0]]
 ][i]
};
const missions=['平均分满 85','至少两碗手艺满 90，全程亲手做这两碗','至少三碗摆盘全对','两碗全程绝活，手艺满 90'];
const meets=(i,bills)=>[
 bills.reduce((s,v)=>s+v.score,0)>=425,
 bills.filter(v=>v.handGreat).length>=2,
 bills.filter(v=>v.placedAll).length>=3,
 bills.filter(v=>v.handElite).length>=2
][i];
const btn=(label,method,theme='',off=false)=>mButton(label,'feast13.'+method,theme,off);
function page(i=0,ids=[]){
 const [title,gate,cost,host,story]=events[i],used=record(i),ready=available(i),pay=used.open?0:cost,run=tour13.desk(),goals=rules(i,ids),pass=goals.every(v=>v[1])&&ids.length===5;
 const tabs=events.map(([name,limit],k)=>btn(poster(k)+'<span>'+name+'<small>'+(record(k).won?'奖牌到手':available(k)?record(k).open?'免费再摆':'可开席':'访 '+limit+' 家')+'</small></span>','page('+k+')',k===i?'green':'')).join('');
 const items=recipes.map(({name,id})=>{
  let n=ids.indexOf(id);
  return btn(svg(140,86,g(4,0,dish(id),.267))+'<b>'+(n>=0?n+1+' · ':'')+name+'</b>','toggle('+id+')','food13 '+(n<0?'':'green'),!ready||!!run||ids.length===5&&n<0)
 }).join('');
 let cta=run?mButton('继续未完的委托','tour13.resume()','green'):btn(!ready?'再访 '+(gate-count())+' 家':pay>saved.cash?'还差 ¥'+(pay-saved.cash):pay?'置办场地 ¥'+pay+' 并开席':'免费开席','start()','green begin13',!ready||!pass||pay>saved.cash);
 pageMarket('feast','<section class="r-paper"><div class="r-top"><h1>街坊长桌宴</h1><strong>存款 ¥'+saved.cash+'</strong>'+mButton('‹ 采风册','tour13.road()','dark')+'</div><div class="tabs13">'+tabs+'</div><div class="banquet13"><div class="banquetMenu">'+items+'</div><aside><h2>'+title+' · '+people[host]+'做东</h2><p>'+story+'</p><div class="goals13">'+goals.map(([n,yes])=>'<div class="'+(yes?'yes':'')+'">'+(yes?'✓':'○')+' '+n+'</div>').join('')+'</div><b>选 '+ids.length+' / 5 碗 · '+pots(ids)+' 锅 · 再点撤回</b><div class="r-note">开席后挑战　'+missions[i]+'。达成获奖牌和 ¥'+prize(i)+'。</div>'+cta+'<small>场地永久可用，重摆免费。奖牌挂在首页。</small></aside></div></section>');
 Object.assign(eventState,{i,ids})
}
function toggle(id){
 const s=eventState;if(s?.type!=='feast'||!available(s.i)||tour13.desk())return;
 let set=new Set(s.ids);if(set.has(id))set.delete(id);else if(set.size<5)set.add(id);
 const top=market.scrollTop;page(s.i,[...set]);market.scrollTop=top
}
function start(){
 const s=eventState;if(s?.type!=='feast'||tour13.desk()||!available(s.i)||s.ids.length!==5||!rules(s.i,s.ids).every(r=>r[1]))return;
 let fee=record(s.i).open?0:events[s.i][2];
 if(saved.cash<fee)return;
 saved.cash-=fee;info()[s.i]={...record(s.i),open:true};
 tour13.data().run={banquet:s.i,leg:s.i,a:1,ids:s.ids,bills:[]};
 persist();tour13.resume()
}
function plan(r){
 let people=[1,7,4,3,6,0,5].filter(v=>v!==events[r.banquet][3]);
 return r.ids.map((id,k)=>({id,guest:k===4?events[r.banquet][3]:people[(r.banquet+k)%people.length],spice:(id+r.banquet+k)%3}))
}
const prize=i=>[35,55,80,110][i];
function settle(d,run){
 let i=run.banquet,m=info()[i],ok=meets(i,run.bills);
 d.table13={i,ok,first:!m.won&&ok};if(ok)m.won=true;
 d.prize13=ok?prize(i):0;saved.cash+=d.prize13
}
function result(){
 if(!report?.table13)return;
 const {i,ok,first}=report.table13,[title,,,,,after]=events[i];
 pageMarket('reply','<section class="r-paper r-reply"><div class="r-top"><strong>'+title+'</strong><em>'+(ok?(first?'新奖牌 · ':'宴席达成 · ')+'奖励 ¥'+report.prize13:'宴席已收档')+'</em></div>'+poster(i)+'<h1>'+(ok?'开席圆满！':'街坊约你再来一桌')+'</h1><p>'+(ok?after:'今天餐费照收。场地留给你了，下回试试这道挑战。')+'</p><div class="r-note">'+missions[i]+' · '+(ok?'达成':'下回再试')+'</div><div class="r-lead">'+mButton('去逛夜市','nightMarket()','blue')+btn('再排一桌','page('+i+')','green')+mButton('采风册','tour13.road()','dark')+'</div></section>');metalTap()
}
return {page,toggle,start,plan,settle,result,events,medals,missions,rules}
})();
if($('feastMedals'))$('feastMedals').innerHTML=feast13.medals();
