'use strict';
/* Responsive controls use the same jobs, pantry and game clock. */
const screenW=$('viewport'),rootW=$('street'),padW=$('actions'),toolsW=$('settings');
const webIcon=(key)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+({
 full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',small:'M9 3V9H3M21 9H15V3M3 15H9V21M21 15H15V21',
 sound:'M3 9H7L13 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',mute:'M3 9H7L13 4V20L7 15H3ZM16 9L22 15M22 9L16 15',
 help:'M12 2A10 10 0 1 0 12.01 2M9 9C9 5 16 5 15 9C15 11 12 11 12 14M12 17v.3',pause:'M8 5V19M16 5V19',
 close:'M5 5L19 19M5 19L19 5'})[key]+'"/></svg>';
const fullAPI=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;
let tallW=false,wScene='',wState='',wLast='',wActions=[],wNodes=[],nextWeb=0,measureW='',lastVol=null;
const oneW=sel=>document.querySelector(sel),allW=sel=>[...document.querySelectorAll(sel)],textW=el=>el?.textContent?.trim().replace(/[↗▶›»]/g,'').trim()||'';
const moneyW=()=>'<span class="cashW">¥ '+saved.cash+'</span>';
function fitStreet(){
 const w=rootW.clientWidth,h=rootW.clientHeight;
 tallW=w/h<1.13;
 rootW.classList.toggle('portraitW',tallW);
 rootW.classList.toggle('shortW',!tallW&&h<560);
 let width=screenW.clientWidth,height=screenW.clientHeight;
 const croppable=tallW&&w/h<.84;
 let crop=croppable?({cook:[229,76,760,534],build:[244,99,751,555],serve:[244,99,751,555],fill:[0,38,1050,613],order:[0,0,1190,717]})[wScene]:null;
 if(crop&&w/h>.63&&wScene!=='fill')crop=null;
 rootW.classList.toggle('focusSceneW',!!crop);
 screenW.style.aspectRatio=crop?crop[2]+' / '+crop[3]:'';
 let scale=tallW?width/(crop?crop[2]:1280):Math.min(width/1280,height/800);
 if(!scale)return;
 app.style.transform=tallW?'translate(-50%,0) scale('+scale+')':'translate(-50%,-50%) scale('+scale+')';
 app.style.top=crop?-crop[1]*scale+'px':tallW?'0':'50%';
 app.style.left=crop?(640-crop[0])*scale+'px':'50%';rootW.style.setProperty('--fit',scale);
 rootW.classList.toggle('sidesW',!tallW&&width-1280*scale>114);
 rootW.classList.toggle('underW',!tallW&&height-800*scale>100);
 const isFull=document.fullscreenElement||document.webkitFullscreenElement;
 $('fullTool').innerHTML=webIcon(isFull?'small':'full');$('fullTool').ariaLabel=isFull?'退出全屏':'全屏显示';
 $('fullTool').hidden=!fullAPI;
}
function onSizeW(){
 let size=rootW.clientWidth+':'+rootW.clientHeight;
 if(size===measureW)return;measureW=size;
 if(slipDrag)resetSlip();if(drag)clearDrag();document.querySelector('.floatW')?.remove();wLast='';fitStreet();layoutStreet(true)
}
function settingsW(){
 if(modal||action8||drag||slipDrag||toolsW.open)return;
 if(mode!=='home'){pauseGame();return}
 let can=true;try{localStorage.setItem('web-test','1');localStorage.removeItem('web-test')}catch{can=false}
 $('saveNote').textContent=can?'营业和剧情在每次出餐后自动保存。进度留在这台设备的当前浏览器里。更换浏览器、清理网站数据或换设备后，进度不会自动带过去。':'浏览器禁用了本地存储。关闭页面后可能丢失进度。';
 toolsW.showModal()
}
$('resumeW').onclick=()=>toolsW.close();
$('homeTool').onclick=()=>{
 if(!modal)return settingsW();
 if(reel){pauseReel();return}
 if(modal==='writing'){oneW('.hold7')?.click();return}
 if(modal==='dialog'){endDialog();layoutStreet(true)}
};
$('soundTool').onclick=()=>{
 if(action8||drag||slipDrag||modal==='method')return;
 if(reel)soundReel();else toggleSound()
};
$('fullTool').onclick=async()=>{
 try{
 if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else if(fullAPI)await fullAPI.call(document.documentElement);
 }catch{toast('浏览器未允许全屏，仍可继续游戏。')}
};
for(let name of ['resize','pageshow','orientationchange'])window.addEventListener(name,()=>requestAnimationFrame(onSizeW));
document.addEventListener('fullscreenchange',()=>{measureW='';onSizeW()});
new ResizeObserver(onSizeW).observe(rootW);
function sceneW(){
 if(reel)return 'film';
 if(modal==='writing')return 'writing';
 if(modal==='dialog'){
  if(storySceneState)return 'story';
  if(hub)return 'hub';
  if(cast7)return 'cast';
  if(oneW('#overlay .rating6'))return 'result';
  if(oneW('#overlay .menu-grid'))return 'book';
  if(oneW('#overlay .daily'))return 'report';
  return 'dialog'
 }
 if(mode==='home'||mode==='prep')return mode;
 return mode8(current)||station
}
const buttonW=(html,act,cls='',off=false,aria='')=>'<button type="button" class="pillW '+cls+'" '+(off?'disabled':'')+' data-do="'+(wActions.push(act)-1)+'"'+(aria?' aria-label="'+aria+'"':'')+'>'+html+'</button>';
const copyW=(el,cls='',label='')=>el?buttonW(label||textW(el),()=>el.click(),cls,el.disabled):'';
const choicesW=(sel,cls='')=>allW(sel).map(el=>copyW(el,cls)).join('');
const rowW=body=>'<div class="rowW">'+body+'</div>';
const titleW=(name,side='')=>'<div class="titleW"><b>'+name+'</b>'+side+'</div>';
const paperW=body=>'<div class="paperW">'+body+'</div>';
const subW=txt=>'<div class="subW">'+txt+'</div>';
function iconDishW(i){return svg(230,145,g(3,3,dish(i,1),.49))}
function labelW(name,art){return '<span class="artW">'+art+'</span><b>'+name+'</b>'}
function homePadW(){
 const a=storyRecord();
 let opts=[['米粉谱',g(115,68,notebook(),.68,-9),openBook],['换装间',g(21,10,bare(costumePart(0,0)),.93),()=>hubOpen('free','wear')],['花车游行',g(115,70,silkBall(),.89,-10),()=>hubOpen('free','parade')],['街坊剧场',g(116,90,portrait(0,{eyes:'joy',mouth:'big'}),.79),()=>visitCast7()],['放映室',g(115,70,r(-78,-48,156,96,14,'#0c8078',line,7)+p('M-16 -30L33 0L-16 29Z','#ffdf67',line,5)+rep(4,i=>r(i*37-64,-56,20,16,4,'#fffce7',line,4)),1,-6),()=>programM()],['店铺管理',g(55,8,bare(navIcon(3)),2.5),()=>hubOpen()]];
 return buttonW('<b>★　飞勺闯关</b><small>第 '+(firstF()+1)+' 站　'+recipes[stopsF[firstF()][0]].name+'　▶</small>',()=>shotF(firstF()),'arcadeW')+'<div class="homeTopW">'+buttonW(navIcon(1)+'开灶备料',quick6,'greenW primaryW')+buttonW('<span>'+textW(oneW('#game .begin'))+'</span><small>粉谱 '+a.pages+' / 12</small>',storyOpen,'orangeW primaryW')+'</div><div class="featuresW">'+opts.map(([name,art,act])=>buttonW(labelW(name,svg(230,145,art)),act,'tileW')).join('')+'</div><div class="footerW"><b>'+titles[rank()]+'</b><span>第 '+saved.day+' 天</span>'+moneyW()+'</div>'
}
function stockPadW(){
 let practice=mode==='practice',b=practice?batch8(potFor8(current.d.id)):active9(),d=stock8[b.kind];
 if(!practice&&ready9()===dawn9.keys.length)return paperW(titleW('汤卤备齐，开门迎客！')+subW('每锅单独保温，按粉单舀取。'))+copyW($('unlock9'),'greenW primaryW');
 const phase=b.phase,available=phase==='load';
 const tabs=practice?'':rowW(dawn9.keys.map((k,i)=>{
  let v=pantry8[k];return buttonW(k+'<small>'+({ready:'已备好',slow:'慢熬中',sear:'炒香',skim:'浮沫',boil:'沸腾了',load:v.at?'备料中':'等下料',rising:'加热中',rest:'保温中'})[v.phase]+'</small>',()=>{if(i!==dawn9.focus)select9(i);else{let op=({sear:'flip',skim:'skim',boil:'fire'})[active9().phase];if(op)launch8(op,550,320,false)}},i===dawn9.focus?'focusW':v.phase==='ready'?'mintW':'')
 }).join(''));
 let tip=practice?caption8(current,b.kind):$('guide9').textContent;
 if(available)tip='点按或拖入'+d.put[b.at];
 let q=phase==='skim'?'撇去浮沫':phase==='sear'?'颠锅炒螺':phase==='boil'?'转文火':'';
 let plates=d.put.map((name,i)=>buttonW(labelW(name,svg(164,86,g(82,44,batchItems8(name),1.41))),()=>launch8('add',140,321,false),'tileW '+(i===b.at&&available?'litW addW':''),i!==b.at||!available)).join('');
 let tools=q?buttonW(q,()=>launch8(({sear:'flip',skim:'skim',boil:'fire'})[phase],550,320,false),'orangeW primaryW'):!practice&&todo9()>=0?buttonW('去看'+stock8[dawn9.keys[todo9()]].name,()=>select9(todo9()),'greenW'):subW(practice?'练习中 · 可以随时暂停':'备料中 · 顾客还没进店');
 return tabs+titleW(d.name,'<small>'+b.at+' / '+d.put.length+'</small>')+'<div class="stockMeterW"><i id="levelW"></i></div>'+subW(tip)+(available?'<div class="stockDeckW">'+plates+'</div>':'')+tools
}
function ticketPadW(){
 if(mode==='practice')return '';
 const active=jobs.filter(j=>!j.done&&j.status!=='wait');
 return rowW(buttonW('接单 '+jobs.filter(j=>j.status==='wait').length,()=>goStation('order'),station==='order'?'focusW':'')+active.map(j=>buttonW(code6(j.number)+'<small>'+statusLabel(j)+'</small>',()=>selectJob(j.uid),j===current&&station!=='order'?'focusW':'')).join(''))
}
function counterPadW(){
 let j=jobs.find(v=>!v.done&&v.status==='wait');
 return ticketPadW()+paperW(titleW(j?people[j.guest]+'来吃粉啦':'暂时没人排队',moneyW())+subW(j?cardMessage(j)+'　·　'+region7(j.guest):'点上面的粉单继续做粉。'))+copyW(oneW('#game .call6,#game .noWait6'),'primaryW greenW',j?'为'+people[j.guest]+'点单':'继续做粉')+rowW(buttonW('米粉谱',openBook)+buttonW('歇口气',pauseGame))
}
function webIngredientW(n){
 let j=current;if(!j||modal||action8||drag||mode8(j))return;
 if(station==='cook'){
  if(!j.baseItems.includes(n)){toast('看看粉单，下一样要放'+j.baseItems.find(v=>!j.basePlaced.includes(v)));return}
  dropBase(n)
 }else if(station==='build'){
  let entry=j.buildLeft.find(v=>v.name===n);
  if(entry){if(liquids.includes(n))j.pour=n;dropIngredient(entry.key)}
  else if(spice.includes(n))chooseSpice(spice.indexOf(n))
 }
}
function jobPadW(){
 let j=current,step=j.d.steps[j.currentRecipeStep],kind=potFor8(j.d.id),target=serveTarget8(j);
 let html=ticketPadW()+titleW(code6(j.number)+'　'+j.d.name,'<small>'+people[j.guest]+' · <i id="patW"></i></small>');
 if(j.status==='serve')return html+paperW(subW('已加好'+(j.spiceChoice?spice[j.spiceChoice]:'配料')+'，趁热端上桌吧。'))+buttonW('夹单出餐',serveOrder,'primaryW greenW');
 if(target){
  const b=pantry8[kind],s=stock8[kind].scoops;
  return html+paperW(titleW(stock8[kind].name,'<small>锅里还有 '+b.left+' 勺</small>')+subW(s===2?'舀进'+reel8(j.d)+' · 第 '+((j.served8||0)+1)+' / 2 勺':'沿粉面均匀淋一小勺'))+buttonW(ladleIcon8(kind)+(s===2?'舀一勺汤':'淋上'+kind),()=>launch8('ladle',285,320,false),'primaryW greenW')
 }
 if(step?.t==='heat')return html+(choppingF(j)?'<div class="chopPadF">'+cutArtF(j)+'</div>':'')+subW(step.title+(holdsHeat()?'，到绿区会保温，再点「':'，指针到绿区时点「')+step.act+'」。')+'<div class="heatW '+(upgrade(0)?'easyW':'')+'"><i id="tickW"></i></div>'+buttonW(step.act,finishHeat,'primaryW orangeW');
 if(step?.t==='move')return html+subW('顺着箭头滑动，或点按下方按钮。')+buttonW(step.title+'　'+step.act,()=>methodDone(100),'primaryW greenW swipeW');
 let mix=step?.t==='spice';
 let need=station==='cook'?j.baseItems.filter(n=>!j.basePlaced.includes(n)).join('、'):mix?spice[j.spice]:j.buildLeft[0]?.name;
 let opts=allW('#workarea .supply6:not(:disabled)').map(b=>b.getAttribute('aria-label').slice(2));
 let items=opts.map(n=>buttonW(labelW(n,svg(150,86,g(74,43,spice.includes(n)||liquids.includes(n)?bareSpoon8(liquidHue8(n)):food(n),spice.includes(n)||liquids.includes(n)?.7:1.37))),()=>webIngredientW(n),'tileW dragTileW')).join('');
 return html+subW((mix?'客人要的辣度　':'下一样　')+'<b>'+need+'</b>')+'<div class="ingredientsW">'+items+'</div>'
}

function hubPadW(){
 let t=hub.tab,box=$('plazaBody');
 let navs='<div class="tabsW">'+choicesW('#game .townnav button:not(.go-back)')+'</div>';
 let line='';
 if(t==='ready'){
  let a=storyRecord(),story=hub.kind==='story',first=story?storyTicket(a.pages%4):planDay()[0];
  line=paperW(titleW(textW(box.querySelector('.day-title')),moneyW())+subW('第一位客人　'+people[first.guest]+' · '+recipes[first.id].name)+subW(textW(box.querySelector('.morning'))))+copyW(box.querySelector('.start-day'),'primaryW greenW')
 }else if(t==='wear'){
  line=rowW(choicesW('#plazaBody .closet-tabs button'))+'<div class="stockDeckW">'+allW('#plazaBody .cloth').map((el,k)=>copyW(el,'tileW '+(el.classList.contains('picked')?'litW':''),labelW(textW(el.querySelector('b')),costumePart(costumeSlot,k))+ '<small>'+textW(el.querySelector('small'))+'</small>')).join('')+'</div>'+rowW(choicesW('#plazaBody .closet-action button','greenW'))
 }else if(t==='book'){
  line=paperW(titleW(textW(box.querySelector('.file strong')))+allW('#plazaBody .file span').map(el=>subW(textW(el))).join(''))+'<div class="tabsW">'+allW('.faces button').map(el=>copyW(el,'',textW(el.querySelector('b')))).join('')+'</div>'
 }else if(t==='shop'){
  line=titleW('开档添置',moneyW())+allW('#plazaBody .tools>div').map(el=>rowW('<span>'+textW(el.querySelector('strong'))+'</span>'+copyW(el.querySelector('button'),'orangeW'))).join('')
 }else if(t==='parade'){
  line=paperW(subW(textW(box.querySelector('.march-bar span'))))+rowW(choicesW('#plazaBody .march-bar button','greenW'))
 }else if(t==='game'){
  if(booth)return paperW(titleW('接绣球','<small id="ballCountW"></small>')+subW('按住下方木板左右滑动，移动钢盆接住绣球。'))+'<div id="playMatW">左右滑动</div>'+copyW(oneW('.go-back'));
  line=titleW(textW(box.querySelector('.booth-info strong')))+subW('游玩券 × '+saved.street.tickets+'　漏掉 3 个就结束。')+copyW(box.querySelector('.launch'),'greenW')
 }
 return line+navs+copyW(oneW('#game .go-back'),'darkW')
}
function dialogPadW(){
 const box=oneW('#overlay .modal');
 if(!box)return '';
 let html=titleW(textW(box.querySelector('h1'))),link=box.querySelector('a');
 if(link){
  const id=recipes.findIndex(d=>d.url===link.href||d.url===link.getAttribute('href'));
  if(id>=0)html+='<div class="recipeArtW">'+bowl(id,[],true,0)+'</div>'
 }
 let parts=[...box.querySelectorAll('p,.story-stamp')].filter(v=>!v.querySelector('a')).map(v=>'<p>'+textW(v)+'</p>').join('');
 if(link)parts+='<p><a target="_blank" rel="noopener noreferrer" href="'+link.href+'">'+textW(link)+'</a></p>';
 if(box.querySelector('.replays'))parts+=allW('#overlay .replays>div').map(v=>titleW(textW(v.querySelector('b')))+rowW([...v.querySelectorAll('button')].map(el=>copyW(el)).join(''))).join('');
 let buttons=allW('#overlay .modal button:not(.modal-close)').filter(b=>!b.closest('.replays')).map(el=>copyW(el,el.classList.contains('gold')?'greenW':'')).join('');
 const x=box.querySelector('.modal-close');if(x&&!link)buttons+=copyW(x,'darkW','关闭');
 return html+paperW(parts)+buttons
}
function specialPadW(type){
 const language=buttonW(plain7()?'字幕 · 普通话':'字幕 · 乡音',change7);
 if(type==='story'){
  let s=storySceneState,[who,words]=s.lines[s.index];
  return titleW(s.title,'<small>'+(s.index+1)+' / '+s.lines.length+'</small>')+paperW('<strong>'+storyTag7(who)+'</strong><p>'+subtitleScene7(who,words)+'</p>')+copyW(oneW('.story-next'),'greenW primaryW')+rowW(language+buttonW('跳过本幕',()=>storyAdvance(true)))+copyW(oneW('.scene-bar button:first-child'),'darkW')
 }
 if(type==='writing')return paperW(titleW(people[current.guest]+' · '+current.d.name)+subW(read7(ask7(current))))+copyW(oneW('.skip6'),'greenW primaryW','记好粉单')+rowW(language+copyW(oneW('.hold7')));
 if(type==='cast'){
  let i=cast7.i;
  return paperW(titleW(people[i]+' · '+region7(i))+subW(read7(sayings7[i])))+rowW(language+buttonW('再说一次',()=>visitCast7(i))+buttonW('尝一口',tryCast7,'greenW'))+'<div class="tabsW">'+choicesW('#cast7 .pick7 button')+'</div>'+buttonW('回粉铺',endDialog,'darkW')
 }
 if(type==='film'){
  let s=reel;
  let line1=s.single?people[s.j.guest]+' · '+recipes[s.j.id].name:'桂姨米粉铺 · 老街的一天';
  return titleW(line1)+rowW(copyW($('moviePause'),'greenW',$('moviePause').ariaLabel)+language)+copyW($('movieSkip'),'darkW')
 }
 if(type==='book')return titleW('广西粉谱','<small>收录 '+storyRecord().pages+' / 12</small>')+'<div class="bookGridW">'+recipes.map(d=>buttonW(labelW(d.name,iconDishW(d.id)),()=>showRecipe(d.id),'tileW')).join('')+'</div>'+buttonW('关闭粉谱',endDialog,'darkW');
 if(type==='report')return paperW(titleW('早市收摊啦！',moneyW())+subW('送出 '+report.n+' 单　收入 ¥'+report.total+'　游玩券 +'+report.tickets)+subW(['等候','火候','加料'].map((n,i)=>n+report.ratings[i]+'%').join('　')))+choicesW('#overlay footer button','greenW');
 if(type==='result'){
  let j=current;
  return paperW(titleW(textW(oneW('#overlay .rating6 h1')))+subW((plain7()?'普通话':region7(j.guest))+' · '+read7(verdict7(j)))+subW(textW(oneW('#overlay .rating6>b')))+subW(textW(oneW('#overlay .rating6 p'))))+rowW(['等候','火候','加料'].map((v,i)=>'<b class="gradeW">'+v+' '+[j.bill.pat,j.bill.cook,j.bill.assembly][i]+'%</b>').join(''))+choicesW('#overlay .rating6 button','greenW')
 }
 return type==='hub'?hubPadW():dialogPadW()
}
function stateW(type){
 if(type==='home')return homePadW();
 if(type==='prep'||type==='brew')return stockPadW();
 if(type==='order')return counterPadW();
 if(['cook','build','serve','fill'].includes(type)){
  let j=current,steps=j.d.steps.map((s,i)=>'<span class="'+(j.doneSteps[i]?'pastW':i===j.currentRecipeStep?'nowW':'')+'">'+(s.t==='spice'?spice[j.spice]:s.title)+'</span>').join('');
  return jobPadW()+'<div class="timelineW">'+steps+'</div>'
 }
 return specialPadW(type)
}
function layoutStreet(force=false){
 if(!$("market").hidden)return;
 const now=performance.now();
 if(!force&&now<nextWeb)return;nextWeb=now+36;
 const type=sceneW(),hMode=modal==='method';
 if(lastVol!==saved.sound){$('soundTool').innerHTML=webIcon(saved.sound?'sound':'mute');lastVol=saved.sound}
 const live=action8||hMode;
 padW.inert=!!live;
 if(!tallW){
  if(wScene!==type||force){wScene=type;$('homeTool').innerHTML=webIcon(modal==='dialog'?'close':mode==='home'&&!modal?'help':'pause')}
  return
 }
 let toastW=$('webFeedback');toastW.hidden=toastEl.hidden;if(!toastEl.hidden&&toastW.textContent!==toastEl.textContent)toastW.textContent=toastEl.textContent;
 let nodes=[area.firstElementChild,overlay.firstElementChild,$('plazaBody')?.firstElementChild,$('shelf9')?.firstElementChild];
 let signature=[type,mode,modal==='method'?'':modal,hub?.tab,hub?.paused,reel?.paused,reel?.finished,plain7(),arrivals,current?.uid,storySceneState?.index,cast7?.i,oneW('.hold7')?.textContent,saved.cash].join(':');
 if(force||signature!==wLast||nodes.some((el,i)=>el!==wNodes[i])){
  const reset=type!==wScene||nodes[1]!==wNodes[1]||nodes[0]!==wNodes[0];wScene=type;wNodes=nodes;wLast=signature;wActions=[];
  rootW.dataset.scene=type;
  $('location').textContent=({home:'广西 · 老街十二碗',prep:'清晨 · 开店备料',brew:'单锅练习',story:'老街故事',writing:'记粉单',order:'接单',cook:'开火',build:'加料',serve:'出餐',fill:'起勺',result:'街坊评价',book:'桂姨家的米粉谱',cast:'街坊小剧场',film:'老街放映室',report:'今日营业',hub:'店铺管理',dialog:'桂姨米粉铺'})[type]||'桂姨米粉铺';
  let symbol=modal==='dialog'?'close':mode==='home'&&!modal?'help':'pause';
  $('homeTool').innerHTML=webIcon(symbol);$('homeTool').ariaLabel=symbol==='close'?'返回':symbol==='pause'?'暂停或继续':'玩法帮助';
  padW.innerHTML=stateW(type);if(reset)$('pad').scrollTop=0;
  fitStreet()
 }
 let meter=$('levelW');if(meter){let b=mode==='prep'?active9():batch8(potFor8(current.d.id));meter.style.width=100*meter9(b)+'%'}
 if($('tickW'))$('tickW').style.left=heatPosition()+'%';
 if($('patW'))$('patW').textContent=mode==='practice'?'练习':Math.ceil(current.pat)+'%';
 if($('ballCountW')&&booth)$('ballCountW').textContent='接住 '+booth.score+' / 5　漏掉 '+booth.miss;
}
padW.addEventListener('click',ev=>{
 let el=ev.target.closest('[data-do]');if(!el||el.disabled||action8||modal==='method'||drag||slipDrag||!padW.contains(el))return;
 if(el.dataset.skip==='yes'){el.dataset.skip='';return}
 if(sceneW()!==wScene){layoutStreet(true);return}
 wActions[+el.dataset.do]?.();layoutStreet(true)
});
padW.addEventListener('pointerdown',ev=>{
 const el=ev.target.closest('button.addW,.swipeW,#playMatW,.dragTileW');
 if(!el||modal==='method'||action8)return;
 if(el.classList.contains('dragTileW')){webPullW(ev,el);return}
 if(el.classList.contains('addW')){if(sceneW()===wScene)pickup8(ev,'add');return}
 if(el.id==='playMatW'){el.setPointerCapture(ev.pointerId);ballTouchW(ev);return}
 let x=ev.clientX,y=ev.clientY;el.setPointerCapture(ev.pointerId);
 el.onpointerup=e=>{
  el.onpointerup=null;
  if(modal||!current||Math.hypot(e.clientX-x,e.clientY-y)<16)return;
  const dir=current.d.steps[current.currentRecipeStep].act,dx=e.clientX-x,dy=e.clientY-y;
  methodDone((dir==='↔'?Math.abs(dx)>Math.abs(dy):dir==='↕'?Math.abs(dy)>Math.abs(dx):dir==='↑'?dy< -Math.abs(dx):dy>Math.abs(dx))?100:58)
 };
 el.onpointercancel=()=>el.onpointerup=null
});
function webPullW(ev,el){
 if(!ev.isPrimary||ev.button>0||drag)return;
 let ghost=null,src=ev.clientY;el.dataset.skip='';el.setPointerCapture(ev.pointerId);
 el.onpointermove=e=>{
  if(!ghost&&src-e.clientY>13){
   ghost=document.createElement('div');ghost.className='floatW';ghost.innerHTML=el.innerHTML;document.body.append(ghost)
  }
  if(ghost){ghost.style.transform='translate('+(e.clientX-41)+'px,'+(e.clientY-72)+'px)'}
 };
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
  el.onpointermove=el.onpointerup=el.onpointercancel=el.onlostpointercapture=null;
  if(!ghost)return;ghost.remove();el.dataset.skip='yes';
  const r=screenW.getBoundingClientRect();
  if(e.type==='pointerup'&&e.clientX>=r.x&&e.clientX<=r.right&&e.clientY>=r.y&&e.clientY<=r.bottom&&el.isConnected)wActions[+el.dataset.do]?.()
 }
}
function ballTouchW(e){if(!booth)return;const r=$('playMatW').getBoundingClientRect();booth.tx=1280*(e.clientX-r.x)/r.width}
padW.addEventListener('pointermove',ev=>{if(ev.target.id==='playMatW'&&ev.buttons)ballTouchW(ev)});
window.layoutStreet=layoutStreet;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',onSizeW,{once:true});else onSizeW();
