

// 动作依次为配料选择、滑动或点按、火候、调味。营业与练习共用同一份配方。
const recipes=[
['螺蛳粉','柳州',15,'螺汤要够香，腐竹要脆！','先炒石螺，再和筒骨、香料一起熬汤。干榨粉提前泡软，烫好配酸笋和木耳，浇热汤后趁腐竹还脆时上桌。','中国非遗网 · 柳州螺蛳粉制作技艺','https://www.ihchina.cn/project_details/23595','泡软干榨粉|!滚水烫粉/捞粉|~提篓沥水/↕|酸笋 木耳|螺蛳汤|炸腐竹 花生'],
['桂林米粉','桂林',12,'先干拌，锅烧要脆！','鲜粉下热水稍烫就捞起，滤净水分才挂得住卤。切好卤牛肉与脆皮锅烧，浇香料高汤熬成的卤水，配炸黄豆。','中国非遗网 · 桂林米粉制作技艺','https://www.ihchina.cn/Article/Index/detail?id=23596','鲜圆粉|!热水冒粉/提篓|~甩水滤干/↕|卤牛肉 锅烧|卤水 黄豆'],
['卷筒粉','南宁',10,'卷紧一点，记得黄皮酱！','把米浆摊薄，蒸到鼓泡后揭起粉皮。配炒好的肉末和豆角，卷成筒，淋酸甜黄皮酱。','广西新闻网 · 莫姐卷筒粉','https://www.gxnews.com.cn/staticpages/20170902/newgx59a9f652-16493560.shtml','米浆|~摊平米浆/↔|!蒸至鼓泡/揭粉皮|熟肉末 豆角|~卷成筒/↑|黄皮酱'],
['老友粉','南宁',14,'先爆香再煮，有锅气才对味！','热锅先爆香蒜、豆豉、辣椒和酸笋，炒入肉片后加汤煮熟，再下切粉稍煮，出锅前撒葱。','广西新闻网 · 寻找邕城隐于市的老字号','https://gxxwfb.gxnews.com.cn/staticpages/20091202/newgx4b15b549-2451124.shtml','蒜豉椒 酸笋|~旺火爆香/↑|瘦肉|~翻炒肉片/↑|骨汤 鲜切粉|!滚汤煮透/起锅|葱花'],
['生榨粉','南宁',12,'就想吃现榨的那股微酸！','泡米、发酵、磨浆、压干，制成有酸香的粉团。用榨具把粉挤进沸水，煮熟起锅，浇肉末和酱油膏，再放紫苏。','广西新闻网 · 南宁生榨米粉','https://news.gxnews.com.cn/staticpages/20240817/newgx66c004a0-21597374.shtml','发酵粉团|~压榨入锅/↓|!滚水煮粉/捞粉|熟肉末 酱油膏|紫苏 酸豆角'],
['吊烧粉','河池宜州',15,'来碗凉的，番茄汁酸甜开胃！','参照宜州黄平吊烧粉店的做法，半肥瘦肉吊起炭烤，切片待用。凉粉配碎豆角、豆芽和韭菜，拌进卤水与番茄汁，最后铺上吊烧。','美在广西 · 宜州黄平吊烧粉','https://www.sohu.com/a/115710927_507825','半肥瘦肉|!吊炉炭烤/出炉|~切片备用/↓|凉米粉 豆芽韭菜 豆角|卤水 番茄汁|~拌匀铺肉/↔'],
['滤粉','柳州融水',11,'米浆现滤，再撒些花生碎。','米浆倒入带孔的滤具，让细浆自然漏进滚水，煮好后捞起。融水这碗配卤水、肉末、花生碎和葱花。','柳州味道 · 融水滤粉','https://www.sohu.com/a/402201691_120206646','米浆|~摇筛漏粉/↔|!沸水煮两滚/捞粉|卤水 熟肉末|花生碎 葱花'],
['三鲜粉','桂林',16,'三样都要，汤要鲜！','本店选桂林的三鲜搭配。骨汤沸起后把猪肝、瘦肉和粉肠汆熟，连汤浇到烫好的米粉上，最后加黄豆和葱花。','澎湃新闻 · 桂林米粉风味','https://www.thepaper.cn/newsDetail_forward_11447426','鲜圆粉|!烫热米粉/捞粉|骨汤|猪肝 瘦肉 粉肠|!骨汤汆三鲜/起锅|~分勺浇汤/◎|黄豆 葱花'],
['牛巴粉','玉林',15,'牛巴剪小块，酱汁别忘啦。','细米粉先烫软，把油润有嚼劲的牛巴剪在粉上。牛巴酱汁收尾，本店搭酸椒水和葱花，做干捞。','平安广西网 · 玉林牛巴“出圈”记','https://pagx.cn/news.html?aid=433544','细米粉|!热水烫软/沥干|牛巴|~剪牛巴/↓|酸椒水 葱花|牛巴汁'],
['炒粉','桂平米粉',12,'炒得干香点，豆芽要脆！','这道家常炒粉选用桂平罗秀米粉，取晒干的粉丝煮熟、冲凉沥干。先滑炒鸡蛋，再放豆芽和米粉，旺火颠炒，用酱油调味，最后撒葱。','广西新闻网 · 走进桂平罗秀米粉','https://m.tv.gxnews.com.cn/article.php?id=22004730','蛋液|~滑炒鸡蛋/↔|豆芽 熟米粉|~大火颠锅/↑|酱油|!炒出锅气/关火|葱花'],
['凉拌粉','南宁宾阳',12,'来份宾阳酸粉，酸甜又清爽！','选宾阳酸粉的吃法，把蒸好的粉托晾凉切开。叉烧和酸黄瓜铺在粉上，淋调味酱汁与酸甜醋，撒花生拌匀。','三联生活周刊 · 宾阳酸粉','https://www.lifeweek.com.cn/h5/article/detail.do?artId=173261','蒸粉托|~切凉粉托/↓|叉烧 酸黄瓜|酱汁 酸甜醋|花生 蒜末|~翻拌入味/↔'],
['烧鸭粉','桂林干拌',16,'烧鸭配切粉，卤汁拌匀咯！','参照桂林丽君社区一家小店的改良吃法。切粉烫热，铺现斩烧鸭和黄瓜丝，加蒜末，用混有鸭油的烧鸭卤汁干拌。','桂林晚报 · 烧鸭配米粉','https://epaper.guilinlife.com/glwbh5/glwb/20250612/Page05BC.htm','鲜切粉|!冒热切粉/滤水|烧鸭|~斩鸭铺面/↓|黄瓜丝 蒜末|烧鸭卤汁|~拌匀入味/↔']
].map(([name,city,price,line,note,src,url,seq],id)=>({name,city,price,line,note,src,url,id,steps:seq.split('|').map(s=>{
 let [title,act]=s.slice(1).split('/');
 return s[0]=='!'?{t:'heat',title,act}:s[0]=='~'?{t:'move',title,act}:{t:'pick',items:s.split(' '),title:s.replaceAll(' ','、')}
}).concat({t:'spice',title:'调辣度'})}));
const spice=['不加辣油','一勺辣油','两勺辣油'],people=['阿桃','阿海','小满','桂花婶','阿冬','阿青','方叔','阿梨'];

const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),svg=(w,h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`,
ink='#552f24',p=(d,f='none',s='none',w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
e=(x,y,a,b,c,s='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`,
r=(x,y,w,h,a,c,s='none',l=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`,
g=(x,y,b,sc=1,ang=0)=>`<g transform="translate(${x} ${y}) rotate(${ang}) scale(${sc})">${b}</g>`,
grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
function scene(){
let hill=(x,y,w,c,d)=>g(x,y,p('M-94 284Q-61 240 -54 160T-34 36Q-8 -31 24 23C48 54 45 182 92 284Z',c)+p('M-87 274Q-51 244 -47 135T-16 25L-24 103L-11 74L-25 177L-4 137L-17 231Z',d)+rep(7,i=>e(-17+i*5,15+(i-3)**2*2.6,8,11,c)),w);
let house=(x,y,w)=>g(x,y,r(-56,0,112,98,0,'#fff0ce')+r(28,0,28,98,0,'#e6ab7c')+p('M-68 0Q-50 1 -35 -23H34Q48 -2 67 0L59 9H-60Z','#345258')+p('M-52 -6H45M-36 -16H38','none','#5f8881',4)+rep(3,i=>r(-44+i*25,19,15,26,1,'#925940')+r(-42+i*25,22,11,19,1,'#5b5250'))+r(-55,55,109,7,0,'#b3603e'),w);
let l=p('M0 -150V-41M0 41V87','none','#663a27',4)+r(-21,-50,42,108,6,'#922e20',ink,4)+e(0,2,46,47,'#d73925',ink,4)+e(-4,-6,38,38,'#ff6032')+e(0,0,25,45,'none','#af3022',2)+p('M0 -46V45','none','#af3022',2)+p('M-14 -49H14M-14 53H14M-6 67V88M0 67V91M6 67V88','none','#ffbc49',6)+e(-23,-17,6,10,'#ffb967');
return svg(1280,600,grad('sky','#75d4e0','#fff6c8')+r(0,0,1280,600,0,'url(#sky)')+e(696,175,62,62,'#ffe6a0')+rep(5,i=>g(75+i*280,140+i%3*47,p('M-108 0Q-101 -19 -61 -15Q-44 -43 -23 -35Q15 -88 44 -27Q75 -29 80 -9Q122 -6 123 0Z','#fff9de'),i%2?.7:1))+rep(13,i=>hill(i*123,152+i*47%117,1.4,'#8cc9b7','#ade0c1'))+rep(9,i=>hill(i*175-40,205+Math.sin(i*3.7)*94,1.3,'#4b9d92','#79b98b'))+rep(14,i=>house(i*102-15,305+i*77%61,.7+i%3*.18))+r(0,390,1280,120,0,'#69bec1')+rep(37,i=>r(i*137%1280,389+i*23%47,38,3,2,'#fffbc299'))+rep(22,i=>e(i*63,382+Math.sin(i)*8,39,19,i%2?'#559a55':'#8ebf54'))+rep(2,i=>r(i*1220,0,60,500,3,'#814127',ink,5)+r(i*1220+8,0,10,496,5,'#b96639'))+rep(3,i=>g(522+45*i,153+13*i,p('M-12 0Q-2 1 0 8Q6 -3 15 -4','none','#477575',3)))+g(91,135,l,.91)+g(1191,151,l,1.05)+g(1110,106,l,.67)+rep(20,i=>g(i*64+32,0,p('M-32 -3H32V47 A32 28 0 0 1 -32 47Z',i%2?'#fff2c9':'#ec5233',ink,3)+p('M-30 32H30V45Q30 71 0 72Q-30 71 -30 45Z','#82371a25'))))
}
function icon(key){
let paths={book:'M3 6 Q9 4 16 8 Q23 4 29 6 V26 Q23 24 16 28 Q8 24 3 26Z M16 8V28M7 11L12 12 M7 16L12 17 M20 12L25 11 M20 17L25 16',sound:'M4 12H10L17 6V26L10 20H4Z M21 11Q27 16 21 21 M25 6Q35 16 25 26',mute:'M4 12H10L17 6V26L10 20H4Z M22 12L30 20 M22 20L30 12',pause:'M11 7V25M21 7V25',shop:'M3 14L7 4H25L29 14Q25 20 21 14Q16 20 11 14Q7 20 3 14 M6 17V28H26V17M13 28V21H19V28',coin:'M16 2A14 14 0 1 0 16.1 2ZM11 9L16 15L21 9M11 16H21M11 20H21M16 15V24',star:'M16 2L20 11L30 12L23 19L25 29L16 24L7 29L9 19L2 12L12 11Z',next:'M6 16H26M18 8L26 16L18 24',check:'M5 16L13 24L28 8',close:'M7 7L25 25M25 7L7 25'};
return svg(32,32,p(paths[key],['star','coin'].includes(key)?'#ffc634':'none','currentColor',key=='pause'?6:2.6))
}
function food(n){
const has=s=>s.split(' ').includes(n);
if(has('泡软干榨粉 细米粉 鲜圆粉 鲜切粉 凉米粉 熟米粉 蒸粉托 米浆 发酵粉团')){
if(n=='米浆')return e(0,0,42,22,'#fffef4','#ca9860')+e(0,0,28,11,'none','#eddbb3',3)
if(n=='发酵粉团')return e(0,0,40,23,'#f9e6bc','#bb7f3a')+e(-6,-5,33,17,'#fff8db')+e(-16,-11,12,4,'white')
if(n=='蒸粉托')return rep(4,i=>g(-20+12*i,0,r(-15,-19,30,40,4,'#fff8df','#c58d5a'),1,16))
let width=n=='鲜切粉'?11:n=='细米粉'?4:6;
return rep(8,i=>g(0,i*4-14,rep(3,j=>p('M-38 6 C-50 -8 -16 -11 6 -4 S46 -10 39 4 S-13 0 -28 6 S-46 -3 -27 -4','none',['#c29159','#fff4d4','#fffef3'][j],[width+2,width,2][j])),1,Math.sin(i)*11))
}
if(has('螺蛳汤 骨汤 卤水 牛巴汁 黄皮酱 烧鸭卤汁 酸甜醋 酱汁 酱油 番茄汁 酱油膏 酸椒水 蛋液 辣油')){
let c=has('卤水 酱油 牛巴汁 酱油膏')?'#77280f':has('骨汤 酸甜醋 蛋液')?'#ffce54':has('黄皮酱 酱汁 烧鸭卤汁')?'#c36d13':'#ed4819';
return e(0,0,44,24,c,'#783914')+p('M-36 -4Q-29 -18 -6 -18M26 13L33 9','none','#fffac6',4)+rep(13,i=>e(i*31%60-30,i*23%26-12,3,1.8,i%2?'#ffa619':'#ffdc7a'))
}
if(has('锅烧 牛巴 叉烧 瘦肉 烧鸭 卤牛肉 半肥瘦肉 吊烧肉 猪肝')){
let c=n=='牛巴'||n=='猪肝'?'#873626':n=='瘦肉'||n=='半肥瘦肉'?'#f89876':n=='卤牛肉'?'#b2603b':'#dc551c';
return rep(4,i=>g(-25+16*i,Math.sin(i)*4,p('M-16 -20Q-11 -27 9 -23L17 -14L15 18Q4 26 -15 20Z',c,ink,2.4)+p('M-14 5Q1 14 15 8L14 16Q0 21 -14 15Z','#ffd395')+p('M-13 -16Q1 -21 13 -13M-9 -9L-4 -10','none','#ffba61',3)+p('M-10 -2L10 -4','none','#5e1f1777',3),.95,25-i*4))
}
if(has('豆芽韭菜 豆芽 黄瓜丝 酸笋 炸腐竹 木耳 酸黄瓜 紫苏 粉肠')){
let [c,b]=({黄瓜丝:['#a9db57','#347a31'],酸黄瓜:['#91b743','#587320'],酸笋:['#ffda74','#ba6c1d'],木耳:['#4c2e31','#2a1824'],紫苏:['#884262','#452234'],炸腐竹:['#f7aa23','#b05d12'],粉肠:['#f8ca98','#b77352']})[n]||['#fff9be','#9e883e'];
return rep(10,i=>g(i*37%65-32,i*17%26-13,n=='粉肠'?e(0,0,10,8,c,b)+e(0,0,4,4,b):has('木耳 紫苏 炸腐竹')?p('M-18 -11L-4 -14L1 -10L14 -12L16 4L5 16L-15 10L-11 4Z',c,b)+p('M-12 -7L-6 -4L-2 -7L8 -6M-9 1L-2 6','none','#fff5bf77',3):r(-3,-19,7,36,3,c,b,1.4)+e(1,-15,3,5,n.includes('豆芽')?i%2?'#88bc4b':'#ffce2b':c),.97,(i*37)%116-54))
}
let c=has('花生 花生碎 熟肉末')?'#c35d2e':n=='蒜豉椒'?'#e43518':has('蒜末 黄豆')?'#ffcb53':'#5cb539';
return rep(n=='花生'?17:33,i=>g(Math.sin(17*i)*36,Math.cos(i*7)*17,(n=='花生'?e(0,0,10,6,c,'#822d19',2):r(-6,-5,12,10,3,n=='蒜豉椒'&&i%2?'#542e24':c,c=='#5cb539'?'#23754b':'#ab592a',1.6))+e(-1,-2,3,1.8,'#fff3a6'),1,i*107))
}
function tray(n){return svg(132,96,e(66,75,56,15,'#71392332')+p('M9 40Q10 89 66 88Q120 89 123 40Z','#f6e0b7',ink,3)+p('M14 57Q66 98 118 57','none','#2d8683',5)+e(66,40,57,33,'#fff8e1',ink,3)+e(66,40,49,26,'#e9b984','#ac7344')+g(66,37,food(n),.98))}
function props(){
let sticks=rep(9,i=>g(0,0,r(-5,-151-i%3*10,10,176,4,i%2?'#ac4c24':'#ec923c',ink,2)+r(-5,-140-i%3*10,10,8,2,'#ffcb51'),1,5*i-20));
let cup=e(0,0,43,16,'#733926',ink,3)+sticks+p('M-44 -1Q0 22 44 -1L35 93Q0 110 -35 93Z','#fff6d4',ink,4)+p('M-40 18Q0 39 40 18M-36 78Q0 99 36 78','none','#268886',7)+g(0,54,rep(6,i=>g(0,0,e(0,-11,5,10,'#dc5231'),1,i*60))+e(0,0,7,7,'#ffb630'));
let jar=r(-43,10,86,75,22,'#bc3c1d',ink,4)+e(0,18,42,12,'#fcab40',ink,3)+r(-38,2,76,16,6,'#ef8b34',ink,3)+r(-10,-8,20,11,4,'#ffbf32',ink,3)+e(0,51,21,20,'#ffdc87',ink,3)+p('M10 39Q14 59 -12 62Q0 54 0 41Z','#e4341a',ink,2);
return svg(290,310,g(78,176,cup)+g(168,204,jar)+g(231,231,jar,.79))
}
function cook(o,s){
let title=s.title;
let pan=/炒|爆香|颠锅/.test(title),steam=/蒸|摊平|卷成/.test(title),roast=title.includes('炭烤'),sieve=/摇筛|压榨/.test(title);
if(!pan&&!steam&&!roast&&s.t!='heat'&&!sieve)return bowl(o.id,o.added,false,o.choice)
let fire=rep(9,i=>g(105+i*31,270,p('M0 0Q-24 -4 -4 -46Q1 -21 12 -34Q30 0 0 0Z','#ff6116','#932b14',3)+e(1,-11,10,13,'#ffd538'),1+Math.sin(i)*.15));
let base=e(230,285,182,26,'#68251855')+r(70,243,320,44,18,'#d64425',ink,5)+r(80,247,300,11,5,'#ff9c39')+r(181,257,98,17,8,'#4b3636',ink,3)+e(231,265,14,14,'#ffca64',ink,4)+fire;
let metal=rep(2,i=>r(21+355*i,133,60,28,9,'#593a2a',ink,5))+p('M58 121L65 205C77 270 381 270 395 205L402 121Z',roast?'#ac4321':steam?'#e79a48':'url(#panmetal)',ink,5)+p('M80 155V204M95 155V217','none','#fff9cd77',7)+e(230,119,173,80,steam?'#d88b37':'#b7c5c7',ink,6)+e(230,119,158,67,roast?'#652a25':steam?'#fff7e4':'#85cdd3',ink,4);
let wok=p('M322 134L430 49Q451 36 456 62L359 158Z','#a76435',ink,6)+p('M24 128Q69 368 422 137Z','#2a303c',ink,6)+e(225,136,199,90,'#424249',ink,5)+e(225,136,184,76,'#252532','#938b82',4);
let content=pan?g(221,125,food(o.id==9?(o.added.includes('泡软干榨粉')?'熟米粉':'蛋液'):'酸笋'),2.3)+g(160,116,food(o.id==9?'豆芽':o.added.includes('瘦肉')?'瘦肉':'蒜豉椒'),1.25):steam?(title.includes('卷成')?g(231,120,food('熟肉末'),1.9):e(237,106,96,40,'#fffef9')):roast?rep(9,i=>r(126+i*26,70,7,99,2,'#858284',ink))+g(230,121,food('吊烧肉'),2.5):g(230,120,food(title.includes('三鲜')?'瘦肉':'鲜圆粉'),2.15)+rep(16,i=>`<g class="bubble" style="animation-delay:-${i*.13}s">${e(226+Math.sin(14*i)*120,115+Math.cos(i*13)*42,7+i%4,5,'#ffffff87','white',2)}</g>`);
if(sieve)content+=rep(8,i=>p('M'+(178+i*15)+' 45v80','none','#fff7dc',8))+r(149,6,159,62,20,'#bac7bd',ink,5)+e(230,15,77,15,'#fffbe7',ink,4);
return svg(460,320,globalThis.panShine6+base+(pan?wok:metal)+content)
}







// 手绘角色。脸、眼、口、头发、肩、前臂、手势和餐具分别驱动。
const line='#211c20',honey='#dca94c',milk='#fff5dc',sin=Math.sin,cos=Math.cos;
const norm=(x,a=0,b=1)=>Math.min(1,Math.max(0,(x-a)/(b-a))),ease=(x,a=0,b=1)=>{let v=norm(x,a,b);return v*v*(3-2*v)},mix=(a,b,s)=>a+(b-a)*s;
const pop=(t,a,d=.33)=>{let v=norm(t,a,a+d)-1;return 1+v*v*(2.9*v+1.9)},hold=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
const opacity=(a,s)=>a<=0?'':'<g opacity="'+Math.min(1,a)+'">'+s+'</g>',flip=(s,k=-1)=>'<g transform="scale('+k+' 1)">'+s+'</g>';
const bare=s=>s.substring(s.indexOf('>')+1,s.lastIndexOf('</svg>'));
const word=(x,y,str,size,fg=line,bg='none',stroke=0,fam='Microsoft YaHei, sans-serif')=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-family="'+fam+'" fill="'+fg+'" font-size="'+size+'" font-weight="900" stroke="'+bg+'" stroke-width="'+stroke+'" paint-order="stroke fill">'+str+'</text>';
const bright=(x,y,z=1,ang=0)=>g(x,y,p('M0 -32Q3 -5 24 0Q3 4 0 32Q-4 4 -24 0Q-4 -4 0 -32','#ffffe6','#fc9922',3),z,ang);
const heart=p('M0 31C-10 22 -39 5 -31 -16C-25 -35 -6 -31 0 -17C8 -32 28 -34 33 -16Q40 2 0 31Z','#ff4262',line,4)+p('M-23 -11Q-21 -20 -14 -19','none','#fff5d3',6);
const bloom=rep(5,k=>g(0,0,e(0,-11,8.7,11.5,'#fffbee',line,1.9),1,k*72))+e(0,0,8,8,honey,line,1.9)+e(-2,-3,3,2,'#fff8b3');

// 桂姨粉铺的街坊，局部原点在双眼之间
const colors=[
 ['#ffbf83','#492429','#f3532f','#ffd341','#e9915a'],
 ['#c87a49','#282330','#28869b','#8dd4c4','#aa5235'],
 ['#ffd099','#743429','#2a9991','#f8b735','#e69657'],
 ['#e0a474','#362436','#b2456b','#ffe9af','#b56944'],
 ['#e4a069','#312430','#6b56a5','#fdbc3b','#bd6445'],
 ['#e5ab75','#243542','#4b9661','#ffdb76','#bf744c'],
 ['#d89863','#767274','#296493','#ecf4d2','#b56133'],
 ['#ffcc84','#891f24','#309bb1','#ff9555','#e88641'],
 ['#f6ae73','#3b272a','#13827a','#ffac28','#da7040']
];
const cut=(shape,c,stroke=4.6)=>p(shape,c,line,stroke),mark=(shape,width=3.3,c=line)=>p(shape,'none',c,width);
const dash=(x,y,color='#ffe49b')=>g(x,y,p('M-14 -2L7 -8L16 -3L-2 2L-10 4Z',color));
function locks(i,t){
 const [s,h,c,b]=colors[i],shade='#ffffff28',streak=d=>mark(d,5,shade),turn=6*sin(t*4)+1.7*sin(t*11+i);
 let back='',fringe='';
 const braid=rep(3,k=>g(k*2,k*19,cut('M0 -9Q19 -6 11 9L2 19Q-16 12 -10 -3Z',h,3.5)));
 if(i===0){
  back=g(-60,-51,cut('M14 6Q-12 -49 -56 -20L-46 -23Q-91 -7 -67 59L-57 45Q-64 86 -101 85Q-78 114 -42 96L-49 110Q-12 92 -19 47Q-4 67 -11 82Q21 63 4 12Z',h)+streak('M-60 29Q-70 0 -41 -9')+r(-21,-13,25,38,7,b,line,4),1,turn);
  fringe=cut('M-64 15L-80 -21L-72 -19Q-78 -69 -25 -79L-38 -87Q12 -98 43 -72Q86 -69 72 -14L61 12L53 -19Q28 -25 15 -51Q-11 -15 -53 -21L-32 -34Q-54 -28 -64 -32Z',h)+streak('M-54 -51Q-31 -71 -8 -69M24 -58L39 -46')+g(-1,-63,cut('M-75 12Q-14 -18 63 1L69 14Q-8 -4 -73 27Z',c,4)+mark('M-56 12Q-22 0 23 3',3,b),1,-9)+g(-61,-54,bloom,.83,-18)
 }else if(i===1){
  fringe=cut('M-61 22L-76 -15L-67 -11L-76 -47L-53 -41L-61 -81L-39 -70L-47 -90L-8 -76L20 -99L21 -79L61 -94L51 -70L80 -62L66 -43L82 -37L59 11L51 -37L23 -31L28 -49L-4 -30L-3 -44L-40 -27L-49 -36Z',h)+streak('M-46 -60L-24 -52L6 -69M25 -60L47 -69');
 }else if(i===2){
  back=cut('M-58 54Q-94 -35 -50 -68Q12 -106 60 -49Q70 -34 66 48Z',h);
  fringe=cut('M-65 20L-75 -10L-67 -9L-72 -59Q-16 -99 44 -62Q77 -45 65 10L56 19L48 -21L28 -33L25 -17L6 -33L-43 -16L-33 -31L-54 -26Z',h)+g(-5,-64,cut('M-68 17Q-71 -34 -32 -40Q26 -58 65 -18L74 20Q20 0 -68 17Z',c)+mark('M-19 -43Q-3 -27 1 7',3,'#1d5153')+e(-23,-43,10,5,b,line,3.5)+cut('M-70 13Q-12 -1 68 6L100 17Q113 25 81 29L-67 23Z',b,4)+mark('M-59 18H64L84 22',2.3,'#ac5219')+g(28,-13,cut('M-17 0L0 -13L16 0L0 13Z',milk,3)+p('M-6 1L2 -6L8 1L0 7Z',c)),1,-7)
  if(outfit()[0])fringe=fringe.slice(0,fringe.indexOf('<g transform="translate(-5 -64)'))+newHat(outfit()[0]);
 }else if(i===3){
  back=rep(11,k=>e(74*cos(k*.49-3.97),78*sin(k*.49-3.97)-8,26,33,h,line,4))+e(0,-4,78,88,h);
  fringe=rep(5,k=>g(-59+30*k,-42-(k%2)*9,e(0,0,26,27,h,line,4)+streak('M-15 3Q-12 13 -3 11')))+g(34,-81,cut('M-9 4Q-46 -37 -51 -13T-27 14H24Q55 -4 37 -26Q27 -36 -9 4Z',c)+e(-5,6,10,10,b,line,4),1,-13)
 }else if(i===4){
  back=cut('M-64 37L-81 55Q-75 22 -84 0L-88 13Q-116 -50 -51 -71Q55 -114 82 -31L75 45L52 29Z',h);
  fringe=cut('M-68 -21L-60 23L-50 -15L-29 -10L-36 -23L7 -12L0 -32L50 -23L59 12L70 -24L64 -50L-66 -49Z',h)+g(0,-51,cut('M-73 11Q-62 -85 -5 -61Q41 -76 61 -28L74 7Z',c)+e(-21,-62,13,13,b,line,4)+mark('M-32 -54Q-52 -40 -49 -7M-8 -53Q-22 -34 -20 -9M17 -47Q25 -27 25 -8',4,'#4b387c')+r(-78,-14,152,31,10,b,line,5)+rep(9,k=>mark('M'+(k*16-65)+' -8v17',2.8,'#c56b1e')),1,5)
 }else if(i===5){
  fringe=cut('M-62 17Q-75 -34 -51 -58Q-37 -94 27 -81L81 -112Q80 -84 61 -69L93 -80Q79 -26 31 -26L-20 -38L-13 -25L-47 -28L-49 16Z',h)+streak('M-40 -54Q-22 -68 19 -63T64 -82');
 }else if(i===6){
  back=cut('M-70 30Q-100 -47 -53 -62L-43 -38L44 -44L58 -65Q86 -53 72 -5L82 1L64 38Z',h);
  fringe=rep(2,k=>g(k?59:-59,-15,cut('M-12 21L-20 -19Q-14 -43 11 -40L21 -16L15 -19L8 19Z',h,3.7),1,k?12:-12))+mark('M-33 -39Q-2 -44 18 -39M-24 -33L-5 -34',2.3,'#b76340')+mark('M1 -64Q-8 -82 -25 -76M-2 -64Q-27 -76 -35 -66',3.6)
 }else if(i===7){
  back=g(62,32,braid+r(-12,52,28,12,4,b,line,3)+cut('M0 63L-11 82L15 80L9 63Z',h),1,-7+turn)+g(-64,23,braid+r(-12,52,28,12,4,b,line,3)+cut('M0 63L-11 82L15 80L9 63Z',h),1,11+turn);
  fringe=cut('M-63 23Q-100 -72 -23 -77Q57 -99 72 -40L65 21L52 -22L16 -30L24 -15L-19 -34L-36 -18L-53 -27Z',h)+streak('M-54 -53L-26 -64M-12 -65L6 -68')+g(44,-43,rep(2,k=>r(-16,k*11,33,7,3,b,line,2.6)),1,32)
 }else{
  back=e(-61,-55+2*sin(3*t),40,36,h,line,4)+e(0,-22,78,67,h,line,5);
  fringe=cut('M-62 16L-82 -26Q-80 -74 -6 -83Q84 -78 63 17L48 -28L16 -47Q-8 -21 -47 -22L-28 -34L-54 -29Z',h)+streak('M-50 -43Q-29 -59 -11 -60')+g(-5,-69,cut('M-67 8L-80 -11Q-102 -20 -94 -51Q-85 -71 -60 -60Q-39 -95 -6 -72Q22 -92 45 -67Q86 -75 93 -46Q95 -21 71 -14L64 11Z','#fffbee')+mark('M-72 -42L-58 -19M-27 -50L-16 -22M19 -43L14 -24M61 -42L55 -24',7,'#e2cfad')+cut('M-74 -12Q0 -29 72 -13L68 16Q-1 2 -71 17Z',c,4)+mark('M-64 7Q-4 -7 65 6',3,'#64e1ba')+g(5,-4,bloom,.83),1,-4);
 }
 let flair=[
  mark('M-38 -53Q-16 -66 10 -64',4,'#f782603b')+mark('M-50 -35l9 -4',3,'#f9bd65'),
  mark('M-30 -64l17 6M34 -54l17 -10',4,'#75557c'),
  !outfit()[0]?mark('M-62 -67Q-28 -77 -17 -73',4,'#ffffff57'):'',
  g(49,-87,bloom,.85+sin(t*4)*.045,11),
  g(-51,-50,g(0,0,star,.39)),
  mark('M-30 -55Q11 -44 55 -68',5,'#5b7e88'),
  mark('M-67 -36l3 16M64 -41l-4 19',4,'#dedbce'),
  g(53,-44,bloom,.75,9),
  g(25,-76,bloom,.6,6)
 ];
 return [back,fringe+flair[i]]
}

// 眼皮、眉毛、视线、口形和下颌单独活动。脸部以鼻梁为中心转向。
function portrait(i,o={}){
 let [s,h,c,b,shade]=colors[i],t=o.t||0,[back,front]=locks(i,t),f=[0,2,3,7,8].includes(i),u=o.look||0,v=o.down||0,closed=o.eyes,chew=o.puff||0,a=o.angle||0;
 let shape=[
 'M-62 -8Q-65 -72 1 -72Q63 -72 62 -9L60 17Q56 58 10 68H-11Q-58 60 -61 21Z',
 'M-59 -12Q-63 -69 -3 -70Q56 -71 60 -20L58 46L34 67L-25 71L-56 51Z',
 'M-61 -14Q-59 -73 -2 -74Q63 -73 63 -13L60 16Q57 60 11 68H-7Q-59 64 -62 20Z',
 'M-68 -8Q-59 -73 2 -73Q67 -65 64 -7Q79 37 47 59Q6 84 -42 62Q-76 49 -68 -8Z',
 'M-60 -15Q-62 -62 -3 -64Q58 -63 59 -17L58 19Q56 58 15 66L-2 70Q-53 63 -59 26Z',
 'M-56 -17Q-53 -77 6 -72Q55 -69 55 -24L56 32L38 61L11 71L-18 67L-52 44Z',
 'M-67 -4Q-68 -68 -4 -66Q67 -68 67 -5L69 30Q66 67 5 71Q-67 70 -69 28Z',
 'M-63 -13Q-59 -75 -2 -74Q57 -73 62 -14L62 22Q61 61 12 66H-11Q-62 63 -63 22Z',
 'M-61 -16Q-60 -73 0 -74Q62 -74 60 -19L63 19Q60 61 13 67H-11Q-62 62 -61 17Z'][i];
 let ears=rep(2,k=>g(k?60:-60,12,e(0,0,14,17,s,line,4.2)+mark('M-5 1Q0 -8 6 -1',3,shade)+([0,3,7,8].includes(i)?g(0,17,i===3?e(0,4,8,11,'none','#ffae22',5):e(0,0,6,6,b,line,2.8)+e(-1,-2,2,2,'white')):'')));
 let m=o.mouth||'smile',q=o.talk??.55,open=m==='talk'||m==='big',jaw=(o.jaw||0)+(m==='talk'?2*q:0);
 let head=stretch(0,0,1+.055*chew,1+jaw/98,cut(shape,s,5.1)+flip(p('M-52 -12Q-55 57 -8 61Q-44 43 -40 13L-39 -10Z',shade),a<0?-1:1)+p('M-50 -23L-5 -35L49 -25L51 -7Q28 -8 7 -22Q-27 -12 -50 -7Z','#8b362526'));
 let tintEye=['#913936','#453039','#126250','#722538','#644695','#1c5455','#603427','#873421','#754126'][i];
 let eyeDist=[24,27,23,25,27,22,29,24,25][i],eyeY=i===6?5:2;
 const cheek=rep(2,k=>g((k?1:-1)*(i===6?39:34),25,e(0,0,12+chew,6+chew,'#ed543c', 'none',0).replace('<ellipse','<ellipse opacity="'+(f?.33:.14)+'"')+([0,2,7].includes(i)?rep(3,m=>e(6*m-6,m%2*4-2,1.6,1.6,'#9f3a2f')):''),1,k?-9:9));
 let eyes=rep(2,k=>{
  let d=k?1:-1,ex=d*eyeDist,ey=eyeY+v*2,sz=[16,12,16,13,13,14,10.5,16,14][i],rx=[11.7,9,10.9,10,10,9,9,12,10][i],bl=o.blink||o.wink===d;
  let sl=closed==='sad',shut=bl||closed==='shut'||closed==='joy'||closed==='tense';
  let br=g(0,-sz-6-(o.brow||0)+2*sin(4*t+i)+d*1.5,mark('M-11 1Q-2 -5 10 -1',[1,4,6,5].includes(i)?5.8:4,i===6?'#584249':h),.95,sl?25*d:closed==='tense'?-25*d:(i===1?0:6)*d);
  let iris=g(u*3.3+.6,1+v*3.1,e(0,0,rx*.67,sz*.78,line)+e(0,1,rx*.49,sz*.65,tintEye)+e(0,0,rx*.42,sz*.49,line)+e(-2.3,-4.4,2.6,3.3,'white')+e(2,3.2,1.05,1.06,'#fffac8'));
  let eye=closed==='joy'||o.wink===d?mark('M-11 3Q-1 -13 11 3',4.9):closed==='tense'?mark(k?'M11 -7L-5 0L11 6':'M-11 -7L5 0L-11 6',4.6):shut?mark('M-10 0Q1 8 10 0',4.2):sl?mark('M-10 -3L8 1',4.2):e(0,0,rx,sz,'#fffdf2',line,3.2)+iris+mark('M'+(-rx)+' -3Q0 '+(-sz*1.68)+' '+rx+' -4',3.3);
  let lash=f&&!bl&&!shut&&!sl?flip(mark('M9 -6l6 -7M10 -2l6 -3',2.9),d):'';
  return g(ex,ey,br+eye+lash+(i===6?mark('M-7 14q7 4 14 0',1.5,shade):''),1,-d*(i===5?9:2))
 });
 let lens=i===4?'#8c1536':i===6?'#362c27':'#191c2f';
 let glasses=[1,4,6].includes(i)?rep(2,k=>g(k?29:-29,5,i===1?r(-24,-18,48,35,7,'#ffffff0a',lens,4.6):e(0,1,i===4?24:22,i===4?23:20,'#fff5e80a',lens,4.5)))+mark('M-7 4Q0 -1 7 4M-53 -2L-64 3M53 -2L64 3',4,lens)+rep(2,k=>g(k?29:-29,5,mark('M-15 -2l6 -9m-5 14l4 -5',2,'#ffffffc0'))):'';
 let nose=a?g(a*4,12,flip(p('M-1 -3Q-18 4 -14 9Q-11 12 -1 11',s,line,2.9),-a)):p('M-3 11L-8 20Q-3 23 3 21',shade)+mark('M-3 12L-8 20Q-3 23 3 21',2.4);
 let mo='',round=o.round;
 if(open){
  if(m==='talk'&&closed==='sad')mo=q<.13?mark('M-13 4Q-2 -6 13 4',3.6):stretch(0,1,.89,.46+.62*q,cut('M-16 2Q-2 -12 16 2Q16 9 10 9Q0 5 -9 9Q-17 10 -16 2Z','#692134',3.6)+p('M-9 5Q-1 1 9 5L6 7Q0 5 -7 7Z','#e47872'));
  else if(m==='talk'&&o.mild)mo=q<.2?mark('M-12 2Q0 1 12 0',3.5):e(0,2,10,1.3+q*5.5,'#762438',line,3.3);
  else if(m==='talk'&&(q<.14))mo=mark('M-12 1Q0 4 14 -1',3.7);
  else if(round)mo=e(0,1,8,6+6*q,'#762438',line,3.2)+e(0,4,4,2*q,'#ff9a88');
  else mo=stretch(0,0,m==='big'?1.08:.87+.1*q,m==='big'?1:.41+.72*q,cut('M-21 -6Q-3 -1 22 -8Q20 14 2 15Q-16 14 -21 -6Z','#742136',3.8)+p('M-18 -4Q0 0 19 -6L17 0Q4 5 -15 1Z','#fffef3')+p('M-10 10Q-1 4 11 10Q1 16 -10 10','#ff8975'));
 }else mo=m==='slurp'?e(0,0,6+3*q,5+q*5,'#792830',line,3.6):m==='chew'?mark('M-10 0Q-6 '+(7*q-5)+' 0 0T9 0',3.4):m==='flat'?mark('M-12 1L10 -1'):m==='sad'?mark('M-14 4Q-3 -7 11 3',4):i===0||i===7||i===5?cut('M-18 -2Q-1 4 20 -6Q12 12 -5 8Q-12 6 -18 -2Z','#fffdf2',2.8):mark('M-18 -3Q-8 10 16 -2M14 -5L18 0',3.9);
 let beard=i===6?g(0,-1,cut('M0 25Q-25 18 -36 39L-16 36L-18 40L0 33L19 39L17 35L38 38Q29 20 0 25Z',h,3)+mark('M-21 31l9 -3M9 28l10 2',2,'#bbb3a8'),1,m==='talk'?q*4:0):i===4?cut('M-14 55L0 58L15 54L10 68L-5 71Z',h,3):'';
 let lips=g(0,(i===6&&m!=='slurp'?43:39)+jaw,mo,1,m==='talk'?2*sin(t*7):i%2?2:-2);
 return back+ears+head+g(a*3,-3,front,1.032)+stretch(a*13+(a?0:u*3.5),v*1.4,a?.915:1,1,cheek+eyes+glasses+nose+lips+beard)
}
function torso(i,speaking=false){
 let [s,h,c,b,shade]=colors[i];
 if(i===2)c=tint(1);
 let jacket=cut('M-84 240L-73 102Q-71 74 -29 69L-1 70L32 67Q75 75 75 102L85 240Z',c,5)+p('M-70 114L-51 144L-50 240H-82Z','#00000025')+r(-19,40,38,52,12,s,line,4)+p('M-17 57L17 57V76Q-8 77 -17 70Z',shade);
 let collar=cut('M-33 70L-12 81L0 91L20 77L30 68L42 78L28 111L0 96L-25 110L-44 80Z',b,4)+mark('M0 99V225',3);
 let hoodie=cut('M-36 68L-7 90L31 67L64 77L39 106L-20 103L-57 82Z',b,4)+mark('M-18 95L-10 135M20 94L12 135',5)+mark('M-18 95L-10 135M20 94L12 135',2,milk)+cut('M-41 167L-26 151H29L43 168L45 192H-43Z',c,3);
 let uniform=cut('M-54 72L-40 70L-32 111H31L37 70L53 73L46 110L68 231H-68L-48 112Z',i===2?tint(2):'#fff9de',4)+rep(2,k=>e(k?38:-38,111,5,5,b,line,2.6))+g(0,150,cut('M0 -25L29 0L0 25L-29 0Z',c,3)+g(0,0,bloom,.8));
 let clothes=[collar+mark('M-48 76L-15 158M35 76L27 150',10,line)+mark('M-48 76L-15 158M35 76L27 150',5,'#854632')+g(13,162,r(-40,-22,80,49,8,'#343039',line,4)+r(-33,-29,22,11,2,'#ffbe40',line,3)+e(1,3,21,21,'#808f92',line,4)+e(2,3,13,13,'#154154',line,2)+e(8,-1,5,5,'#93d7ef')),hoodie,uniform,collar+rep(3,k=>g(23-k*16,125+k*32,bloom,.58)),hoodie+g(0,167,word(0,8,'冬',29,milk)),collar+rep(4,k=>r(-69,117+k*22,138,8,2,b)),collar+g(37,144,r(-17,-20,34,45,2,b,line,3)+mark('M-9 -26V-8',6,'#c62928')),hoodie+rep(2,k=>r(k?35:-49,83,14,127,6,b,line,3)),uniform];
 return jacket+(speaking&&i===0?collar:clothes[i])+uniform7(i)+(i===2?apronArt():'')
}
function face(i,happy=false){return svg(210,250,g(105,110,torso(i)+portrait(i,happy?{eyes:'joy',mouth:'big'}:{}),i===8?.73:.92))}

function arm(i,x1,y1,x2,y2,bend=0){
 let [skin,hair,c,b,shade]=colors[i],dx=x2-x1,dy=y2-y1,len=Math.max(1,Math.hypot(dx,dy)),ux=dx/len,uy=dy/len;
 if(i===2)c=tint(1);
 let mx=(x1+x2)*.5-uy*bend,my=(y1+y2)*.5+ux*bend;
 let track='M'+x1+' '+y1+'Q'+mx+' '+my+' '+x2+' '+y2;
 return p(track,'none',line,38)+p(track,'none',skin,29)+g(x1,y1,r(-18,-23,52,46,12,c,line,4)+p('M18 -21V21','none',milk,7),1,Math.atan2(my-y1,mx-x1)*180/Math.PI);
}
function hand(i,pose='grip'){
 let [skin,_,c,b,shade]=colors[i];
 let d=pose==='wave'?'M-16 21Q-27 15 -33 0Q-35 -14 -23 -10L-17 -5L-22 -24C-23 -34 -12 -35 -9 -25L-4 -15L-5 -35C-5 -45 8 -44 8 -34L9 -17L15 -30C20 -38 29 -33 25 -21L21 -9Q34 -23 34 -9Q30 17 17 22Q0 28 -16 21Z':pose==='thumb'?'M-21 -8L-4 -27C3 -41 -8 -50 3 -53Q18 -56 18 -35L15 -18H29Q43 -15 35 -3Q42 5 32 11Q36 22 25 24Q23 33 12 32L-18 26Q-33 22 -28 2Z':'M-24 -14C-18 -32 -5 -26 1 -20Q19 -25 23 -10Q34 2 22 13Q17 27 1 24Q-29 23 -24 -14Z';
 return p(d,skin,line,4)+p(pose==='wave'?'M-22 9Q-9 24 13 19Q-6 20 -17 2Z':pose==='thumb'?'M-21 12L12 27Q-8 29 -20 22Z':'M-21 4Q-11 22 13 17Q-12 32 -21 4Z',shade)+p(pose==='wave'?'M-16 -3Q-1 -6 4 8':pose==='thumb'?'M35 -3H19M32 11L17 9M25 24L13 21M-1 -11Q-7 -2 -5 7':'M-12 -13C3 -24 13 -10 5 -5L-6 -1M22 -8L17 -3M24 6L14 9','none','#b45a43',2.6);
}
function guest(i,t,pose={},dx=0,dy=0,rot=0){
 return torso(i)+g(dx,dy,portrait(i,{t,...pose}),1,rot)
}
function steam(x,y,t,z=1,n=4){
 return g(x,y,rep(n,i=>{let q=(t*.79+i*.37)%1;return opacity(sin(q*Math.PI)*.74,g((i-(n-1)/2)*75+sin(t*3+i)*12,-q*99,p('M0 0Q-19 -13 0 -34T-2 -73','none','#fffef0',8-q*4),.7+q*.5,sin(q*4+i)*15))}),z)
}
function loud(x,y,txt,z=1,a=0,color='#f65027',size=62){
 const tag=(dy,b,w)=>word(0,dy,txt,size,color,b,w,'KaiTi, STKaiti, Microsoft YaHei, sans-serif');
 return g(x,y,tag(6,line,18)+tag(0,milk,13)+tag(0,'none',0),z,a)
}
function bubble(x,y,w,lines,z=1,a=0,dir=1){
 let h=lines.length>1?143:103,l=-w/2,v=-h/2;
 return g(x,y,r(l,v+8,w,h,32,'#57332755')+r(l,v,w,h,32,'#fffcec',line,6)+flip(p('M-31 '+(h/2-2)+'l32 35l-3 -35','#fffcec',line,6)+p('M-28 '+(h/2-3)+'h23','none','#fffcec',9),dir)+lines.map((s,k)=>word(0,lines.length>1?(k?46:-6):14,s,Math.min(40,(w-48)/s.length),k?'#cf3720':line)).join(''),z,a)
}


const metal=(id,palette,vert=false)=>'<linearGradient id="'+id+'" x2="'+(+!vert)+'" y2="'+(+vert)+'">'+palette.split(' ').map(k=>{let [a,b]=k.split(':');return '<stop offset="'+a+'%" stop-color="#'+b+'"/>'}).join('')+'</linearGradient>';
const chrome='0:475867 6:b8cad1 11:ffffff 14:ecf9ff 17:879ca9 21:415967 25:8398a5 33:d2dcdc 37:fafdfd 42:a7b4b4 52:566c7a 60:738895 70:d0dfe8 72:fafdff 77:fcffff 80:96a5b4 84:425866 88:8596a2 96:f3fcfe 100:697e8d';
const liquids=['骨汤','螺蛳汤','卤水','酱油','牛巴汁','酱汁','烧鸭卤汁','酸甜醋','酸椒水','番茄汁','酱油膏','黄皮酱'];
const rawNoodles=['泡软干榨粉','鲜圆粉','鲜切粉','熟米粉','米浆','蒸粉托','发酵粉团','凉米粉','细米粉'];
let bowlNext=1;
function nest(id){
 let strands='',width=id===11||id===10||id===3?14:id===8?5:8;
 for(let i=0;i<15;i++){
  let d='M-124 17C-152 -24 -71 -42 -8 -17S143 -40 122 11S-34 -20 -68 11Q-89 26 -59 33';
  strands+=g(220+i%3*10,116+sin(i*7)*31,p(d,'none',id===9?'#83371a':'#b25820',width+2.7)+p(d,'none',id===9?'#f9b743':'#fff2bb',width)+g(0,-1,p(d,'none',id===9?'#ffdc83':'#fffef0',width*.45)),.91+(i%4)*.024,i*49%62-31);
 }
 return strands
}
const nests=Array.from({length:12},(_,i)=>nest(i));
function bowl(id,added,full=false,chili=1,animateName='',scatter={},pour=null){
 const a=full?recipes[id].steps.flatMap(s=>s.items||[]):added,has=n=>a.includes(n);
 const wet=has('螺蛳汤')||has('骨汤'),flow=pour?.depth||0,pool=wet?1:(pour&&stock8[pour.key].scoops===2?flow:0),dry=!pool;
 const soup=id===0?'#dc4614':id===3?'#df6624':'#fabd50';
 let items=a.filter(n=>!liquids.includes(n)&&!rawNoodles.includes(n)&&n!=='蛋液'),base=a.some(n=>rawNoodles.includes(n))?nests[id]:'';
 if(id===2&&base)base=rep(5,i=>g(127+54*i,123,r(-29,-67,57,138,21,'#fff7db','#b57447',3)+e(-1,54,26,16,'#fffef7','#c38245',3)+e(1,54,16,10,'#a3552e')+p('M-17 -44V36','none','white',7),.92,29));
 let positions=[[131,106],[240,74],[331,111],[156,154],[289,164],[235,125],[200,88]];
 let top=items.map((n,i)=>g(...(scatter[n]||positions[i%7]),'<g class="'+(i===items.lastIndexOf(animateName)?'topping-drop':'')+'">'+food(n==='半肥瘦肉'?'吊烧肉':n)+'</g>',n==='葱花'?1:1.16,i%2?12:-14)).join('');
 let s='basin'+(bowlNext++),fill=k=>'url(#'+s+k+')';
 let defs='<defs>'+metal(s+'c',chrome)+metal(s+'l','0:243741 8:d4e7f1 15:faffff 22:a5b8c4 38:54697a 55:ffffff 67:445661 82:e7f3fc 89:ffffff 100:415465',true)+metal(s+'b','0:354854 18:e4f6ff 28:9db5c1 52:556a79 78:b4c5d0 93:ffffff 100:637d8f',true)+'<clipPath id="'+s+'f">'+e(230,124,188,75,'white')+'</clipPath></defs>';
 let body=e(230,288,164,19,'#5b211f40')+e(230,284,127,11,'#491b1777')+e(230,271,112,18,fill('c'),'#344452',4)
 +p('M20 120C35 195 47 239 98 266Q224 305 362 266C406 247 430 163 440 120Z',fill('c'),'#253745',5)
 +p('M32 155Q68 228 230 226T428 155Q400 251 230 254T32 155Z','#1f37485e')
 +p('M57 214Q101 263 230 265Q359 263 403 214Q367 280 230 278Q98 281 57 214Z','#2c354a55')
 +p('M76 229Q120 266 230 266Q338 266 384 229M94 258Q229 301 366 258','none','#f6faff',2.4)
 +p('M39 176Q77 237 230 238T421 176','none','#334a59',3)
 +p('M39 172Q77 232 230 233T421 172','none','#effaff',3)
 +e(230,123,214,103,fill('l'),'#233746',5)+e(230,116,214,101,fill('c'),'#334652',4)
 +e(230,116,210,97,'none','#f8ffff',3)+e(230,116,200,89,fill('b'),'#3d5465',3)
 +e(230,119,195,85,'none','#fbffff',2.5)+e(230,125,188,75,fill('b'),'#354147',3);
 let poolLayer=pool?e(230,154-30*pool,138+54*pool,44+35*pool,soup,'#af5b1e',2)+rep(Math.round(27*pool),i=>e(230+sin(i*3)*159,138-15*pool+cos(17*i)*(30+pool*31),6+i%7,4,'#ffbf35','#ef8610',1.2)):'';
 let drizzles=a.filter(n=>liquids.includes(n)&&!['螺蛳汤','骨汤'].includes(n));
 if(pour&&!pool&&flow>0)drizzles.push(pour.key);
 let ribbons=drizzles.map((n,k)=>opacity(pour?.key===n?flow:1,g(229,119+k*6,mark('M-101 -6Q-39 -55 37 -37T66 -14Q-111 4 -52 30Q8 46 118 13',10,liquidHue8(n))+mark('M-62 -28q22 -9 48 -10M41 30l18 -4',2,'#ffc26d'),.96-k*.06,10-15*k))).join('');
 let inside='<g clip-path="'+fill('f')+'">'+poolLayer+base+ribbons+top+(chili>0?rep(11*chili,i=>e(230+sin(i*33)*119,118+cos(i*6.88)*54,5,3,'#ed3610','#932910',1)):'')+rep(full||added.length>=4?25:0,i=>g(225+sin(i*23)*114,120+sin(i*17)*57,r(-5,-4,11,8,2,'#7ad933','#17643b',1.6),1,i*45))+'</g>';
 
 return svg(460,320,defs+body+inside+p('M35 92Q55 48 144 30M170 27L198 24M296 21Q403 37 430 90M409 166Q381 191 311 204M71 180Q101 199 149 203','none','white',4))
}
function servingIcon(n){
 if(spice.includes(n)&&n==='不加辣油')return svg(110,80,g(56,40,e(0,0,32,32,'#fffbdf','#bc2d16',6)+mark('M-21 -22L22 21',6,'#bf2c14')));
 if(spice.includes(n))return svg(110,80,g(26,49,spoon8('#e53217'),.33)+word(79,60,'×'+spice.indexOf(n),29,line,milk,5));
 if(liquids.includes(n))return ladleIcon8(n);
 return svg(110,80,g(55,40,food(n)))
}


// 同一套镜头和声音用于播放、实际出餐与离线成片。
const menuStage=bare(scene()),toolRack=bare(props());
const wood=grad('grain','#f9c26d','#df873e')+r(-200,0,1680,460,0,'url(#grain)',line,6)+r(-200,4,1680,12,4,'#ffe991')+rep(6,i=>g(0,44+i*61,p('M-200 0H1520','none','#bb5c2b',3)+p('M-200 4H1520','none','#ffe18a',2)+rep(6,k=>g((k*376+i*211)%1520-150,19+sin(4*k+i)*10,p('M0 0q78 -6 136 0t89 0M114 7h49','none','#b850232f',4)))));
const trimCounter=r(-100,0,1500,108,0,'#ab4326',line,6)+r(-100,5,1500,12,0,'#fd9b49')+r(-100,25,1500,60,0,'#702e21',line,4)+rep(27,i=>g(50*i,55,r(-12,-12,24,24,2,'#fda537')+r(-6,-6,12,12,1,'#9a371f'),1,45));
const rails=g(0,411,r(-70,0,1430,134,0,'#559686',line,6)+rep(24,i=>r(i*58,0,34,118,3,'#398171','#305a52',3))+r(-70,0,1440,34,0,'#89452c',line,4)+r(-70,4,1430,7,0,'#e99854'));
const river=r(-80,0,1450,820,0,'#ffdfa3')+menuStage+rails;
const shellBack=(t)=>river+g(0,480,wood)+g(0,745,trimCounter);
const serial={};function cache(key,fn){return serial[key]||(serial[key]=fn())}
const dish=(id,level=1)=>cache(id+'b'+level,()=>bare(bowl(id,[],true,level)));
const twinkle=(x,y,t)=>bright(x,y,.75+.23*sin(8*t),sin(5*t)*14)+bright(x+31,y-24,t%1*.32,9);
const star=p('M0 -34L11 -12L36 -9L18 8L22 33L0 21L-22 33L-18 8L-36 -9L-11 -12Z','#ffcb2e',line,4)+p('M-23 -4L-7 -7L0 -22','none','#fff9ae',5)+p('M-18 25L0 12L17 24L14 7L27 -5L15 2L10 12L0 8Z','#f38f1c');
const rays=(x,y,t,tone='#fff7be')=>g(x,y,rep(27,i=>g(0,0,p('M-72 -1200L0 -155L79 -1200Z',tone),1,360*i/27)),1,t*10);
function camera(s,cx,cy,z){return g(cx*(1-z),cy*(1-z),s,z)}
function actionLabel(t,n,title){
 let x=pop(t,0,.37);return g(215,108,r(-172,-43,344,92,18,line)+r(-172,-50,344,90,18,'#ffda56',line,6)+r(-161,-40,75,70,13,'#e64928',line,4)+word(-124,10,'0'+n,39,milk)+word(38,9,title,38),x,-4)
}
function intro(t){
 let walk=ease(t,0,.94),x=1470-535*walk,y=318-22*Math.abs(sin(t*11))*(1-walk)+sin(t*5)*4,wave=hold(t,.42,.9,2.4,2.86),talk=hold(t,.87,1.04,3.08,3.23),yes=hold(t,3.18,3.41,4.28,4.62),nod=sin(norm(t,3.12,3.68)*Math.PI),a=t*14;
 let ghx=-102-27*wave+sin(a)*wave*13,ghy=138-124*wave;
 let client=g(x,y,guest(0,t,{look:-1,blink:Math.abs(t-1.79)<.065,eyes:t>3.35?'joy':'open',mouth:talk?'talk':'smile',talk:.5+.5*sin(23*t)},-4,2*sin(t*7),-6+3*sin(5*t))+arm(0,-70,96,ghx,ghy,-28)+g(ghx,ghy,hand(0,wave>.45?'wave':'grip'),1.1,17*sin(a)*wave),1.62);
 let ww=110+18*yes,wy=132-89*yes;
 let chef=g(320,324,guest(8,t,{look:1,mouth:yes?'talk':'smile',talk:.5+.5*sin(t*18),eyes:yes?'joy':'open',blink:Math.abs(t-1.2)<.08},0,nod*19+sin(t*5)*2,nod*8+4*sin(t*3))+arm(8,65,94,ww,wy,38)+g(ww,wy,hand(8,yes>.41?'thumb':'grip'),1.06,3+8*yes),1.5);
 let booth=g(0,510,wood)+g(0,734,trimCounter)+g(5,340,toolRack,.94)+g(1010,358,toolRack,.82);
 let ticket=g(630,600,r(-112,-60,224,126,8,'#fff8d9',line,4)+word(0,-16,'柳州螺蛳粉',32)+p('M-80 2H80','none','#e89042',3)+word(0,39,'一勺辣油',25,'#d94820')+g(112,0,r(-8,-87,16,151,4,honey,line,3)+p('M-8 64L0 83L8 64Z',milk,line,2),1,23),pop(t,1.36),-7);
 let speech=bubble(646,181,401,(plain7()?['吃完再去拍照！','腐竹要脆哦！']:['吃完再克拍照！','腐竹要脆啵！']),pop(t,.83)*(1-ease(t,3.06,3.27)),3,-1)+bubble(611,207,310,[plain7()?'好嘞！':'好啵！'],pop(t,3.31),-5,1);
 return camera(river+chef+client+booth+ticket+speech,640,360,1+ease(t,0,4.4)*.045)
}
function pot(t){
 const wrap=metal('potShine',chrome)+p('M-251 -2L-230 158Q-219 216 0 222T230 158L251 -2Z','url(#potShine)',line,7)+p('M-224 151Q-158 222 0 211T224 151','none','#fff',5)+rep(2,i=>g(i?241:-241,61,r(-55,-19,110,38,12,'#475268',line,5)+r(-46,-13,92,8,4,'#8395a6')))+e(0,0,254,97,'url(#potShine)',line,6)+e(0,0,234,81,'#6fc5d2','#253448',5)+e(0,5,223,72,'#9edee0')+rep(42,i=>{let q=(t*1.55+i*.27)%1;return opacity(1-q,e(sin(i*2.4)*203,cos(i*6.77)*43-q*39,q*10+4,q*8+4,'#d2f5e6','white',2))});
 let stove=r(-245,170,490,105,23,'#d54b2a',line,7)+r(-219,241,438,20,8,'#8e271f',line,4)+e(0,240,26,24,'#343046',line,5)+p('M0 238l8 -13','none',milk,6)+rep(11,i=>g(-200+40*i,220,p('M0 18Q-43 8 -1 -57Q-4 -29 13 -33Q42 3 0 18Z','#ff631b','#a12019',3)+p('M0 13Q-20 10 0 -24Q19 6 0 13Z','#ffdf34'),.85+sin(17*t+i*31)*.22));
 return stove+wrap;
}
const skimmer=metal('ladle',chrome)+p('M87 -6L300 -144','none',line,23)+p('M87 -6L300 -144','none','#e5faff',14)+g(285,-135,r(-93,-17,161,34,13,'#b04422',line,5)+r(-83,-11,134,7,3,'#ff9142')+e(51,0,6,6,milk,line,2),1,-33)+p('M-134 0C-135 138 135 135 134 0Z','url(#ladle)',line,6)+rep(4,k=>rep(13-k*2,i=>e((i-6+k)*16,49+11*k-1.5*(i-6+k)**2,4,3,'#42505b')))+e(0,0,135,45,'#728695',line,6)+e(0,0,131,41,'none','#fff',5)+g(0,-6,food('鲜圆粉'),2.39);
function hotpot(t){
 let dip=hold(t,.19,.73,1.34,1.89),lift=ease(t,1.34,1.89),shake=hold(t,1.94,2.08,2.61,2.81),leave=ease(t,2.82,3.35),sx=443+dip*58+shake*sin(t*28)*14+leave*92,sy=278+dip*173-16*lift+18*shake*sin(26*t)+leave*36;
 let handX=sx+260,handY=sy-119+shake*sin(t*22)*28;
 let chef=g(979,315,guest(8,t,{look:-1,down:.9,blink:Math.abs(t-1.24)<.06,mouth:t>1.7?'big':'smile'},-5,12*dip,-6-3*dip),1.53);
 let armBack=g(865,465,arm(8,0,0,(handX-865)/1.52,(handY-465)/1.52,-58),1.52);
 let front=g(sx,sy,skimmer,1.06,-3+shake*sin(22*t)*6)+g(handX,handY-16,hand(8),1.72,-16);
 let splashes=rep(18,i=>{let q=(t*1.9+i*.071)%1;return opacity((1-q)*hold(t,.57,.61,1.68,2.03),e(495+(i%2?-1:1)*(125+q*78),445-sin(q*3.14)*115+q*36,8,13,'#a2eef4','#fff',3))});
 let water=rep(16,i=>{let q=(t*2.1+i*.37)%1;return opacity(lift*(1-leave)*(1-q),e(sx+sin(i*17)*91,sy+80+q*q*195,5,10,'#99e0e6','white',2))});
 let wet=opacity(dip,g(496,460,e(0,13,208,63,'#aff0efaa')+e(0,18,205,53,'none','#fff',4)+p('M-238 23Q-205 96 0 96Q210 96 238 23Q203 135 0 135Q-210 135 -238 23Z','url(#potShine)',line,4)));
 return camera(river+chef+armBack+g(0,503,wood)+g(0,753,trimCounter)+g(490,460,pot(t))+water+front+wet+splashes+steam(479,426,t,1.19,5)+g(1034,477,toolRack,.84)+actionLabel(t,1,t<1.5?'滚水烫粉':'捞起沥干')+loud(880,647,'唰！',pop(t,1.87),8),504,304,1+.28*leave)
}
function throwItem(t,a,x,y,n,dx=350){
 const v=norm(t,a,a+.56);
 return v===0?'':g(x+(1-v)*dx,y-550*(1-v*v)+sin(norm(v,.86,1)*Math.PI)*-30,food(n),1.83,287*(1-v)-9)
}
function dress(t){
 let x=639,y=455,z=1.78,liquid=ease(t,1.52,2.18),pour=hold(t,1.27,1.49,2.16,2.45),scoopX=1138-351*hold(t,.9,1.37,2.35,2.91),scoopY=-132+294*hold(t,.9,1.37,2.35,2.91);
 let stage=r(0,0,1280,800,0,'#fecc62')+opacity(.67,rays(640,460,t,'#fff59e'))+g(0,347,wood)+g(-27,376,toolRack,.97)+g(1000,281,toolRack,1.12);
 let under=cache('base',()=>bare(bowl(0,['泡软干榨粉'],false,0))),red=cache('red',()=>bare(bowl(0,['泡软干榨粉','螺蛳汤'],false,1)));
 let dishLayer=g(x-230*z,y-120*z,under+opacity(liquid,red),z);
 let top=throwItem(t,.04,445,422,'酸笋',-320)+throwItem(t,.37,662,376,'木耳',-270)+throwItem(t,2.52,810,445,'炸腐竹')+throwItem(t,2.82,500,514,'花生',-330);
 let liquidFX=opacity(pour,g(0,0,p('M696 181Q665 245 658 427','none','#b13d0c',54*pour)+p('M696 181Q665 245 658 427','none','#fa7e18',48*pour)+p('M686 181Q653 245 649 425','none','#ffd352',10*pour)+e(661,439,87*pour,25*pour,'#ff8e1c','#ffcf39',6)+rep(13,i=>{let q=(t*2+i*.39)%1;return e(661+(i%2?-1:1)*(29+q*72),440-sin(q*3.14)*(64+i*7),6,10,'#ff571e','#ffd955',3)})));
 let spoon=g(scoopX,scoopY,metal('scooper',chrome)+p('M76 0L398 -116','none',line,30)+p('M76 0L398 -116','none','#fff5d8',21)+p('M205 -46L391 -113','none',line,49)+p('M205 -46L391 -113','none','#c25123',39)+p('M-118 0C-116 145 111 133 118 0Z','url(#scooper)',line,6)+e(0,0,119,40,'#f06a13',line,6)+e(0,0,112,36,'none','#fff5dd',5)+p('M-77 -12L-33 -20','none','#ffbc3d',7),1,-27*pour);
 let finish=opacity(ease(t,3.48,3.85),g(x-230*z,y-120*z,dish(0),z));
 return stage+dishLayer+top+liquidFX+spoon+finish+steam(622,372,t,1.52,5)+actionLabel(t,2,t<1.16?'酸笋木耳':t<2.64?'浇螺汤':'腐竹花生')+bright(972,535,1.38+.4*sin(t*5),13)+bright(307,369,1.05+.2*sin(t*7),-8)+loud(1012,226,'脆！',pop(t,3.36),11)
}


const TASTE_LEN=7.85,SHOW_LEN=22.4,DEMO={guest:0,id:0,level:1,score:100,stars:5};
function tastePhase(t){return t<1?'receive':t<1.66?'dip':t<2.65?'lift':t<3.93?'slurp':t<4.94?'chew':t<5.39?'think':'react'}
function taste(t,j=DEMO){
 const i=j.guest,id=j.id,stars=j.stars,good=j.score>=90,ok=j.score>=70,roll=id===2,cold=id===10||id===5;
 const phase=tastePhase(t),laugh=t>=5.39,delight=laugh&&good,react=pop(t,5.39,.4);
 let arrive=pop(t,.01,1.02),dip=hold(t,.87,1.61,1.75,2.66),reach=ease(t,.74,1.54),eat=ease(t,2.52,2.94),pull=ease(t,3.07,3.95),lower=ease(t,3.61,4.21),sniff=hold(t,.35,1.21,1.57,2.5),slurp=hold(t,2.43,2.92,3.87,4.12),chew=hold(t,3.93,4.15,4.84,5.08),jiggle=sin(t*19),beat=(1+jiggle)*.5;
 let xe=640,ye=i===4?307:290,z=i===4?1.72:1.87;
 let by=571+sin(t*5)*.95-11*hold(t,.7,.87,.88,1.07),bx=640-(1-arrive)*966,bz=1.18;
 let hx=xe-22*sniff-5*slurp+react*12,hy=ye+5*sin(t*4)+sniff*43+slurp*(35+3*jiggle)+chew*(beat*9-11)+21*hold(t,5.04,5.28,5.29,5.45)-react*(good?23:ok?5:-12)+sin(10*t)*react*4,ha=-4*sniff+.8*sin(t*4)*(1-slurp)+react*(good?8:ok?-4:9);
 let mood=phase==='chew'?'shut':phase==='think'?'open':laugh?(good?'joy':ok?'open':'sad'):slurp>.46?'tense':'open';
 let mouth=phase==='chew'?'chew':phase==='think'?'flat':laugh?(good?'big':ok?'smile':'sad'):slurp>.1?'slurp':t<.74?'slurp':'smile';
 let pose={t,eyes:mood,blink:Math.abs(t-1.11)<.07||Math.abs(t-2.2)<.06||Math.abs(t-5.26)<.06,down:(1-slurp)*(1-react)*.91,look:-.58*(1-arrive)-.33*dip,puff:chew*(.45+.8*beat),jaw:4*chew*beat,mouth,talk:delight?.88:beat,brow:react*4+4*slurp};
 if(laugh){
  const qs=read7(verdict7(j));
  if(t<7.40)Object.assign(pose,lip7(qs,t-5.46,1.87));
  if(ok&&!good)pose.mild=true;
  if(!ok){pose.eyes='sad';pose.brow=-3;if(t>7.18)pose.mouth='sad'}
  if(good&&i===0&&t>6.1&&t<6.48){pose.eyes='open';pose.wink=-1}
  let pulse=sin((t-5.39)*9)*Math.exp(-(t-5.39)*1.32);
  if(good){hy-=pulse*24;ha+=pulse*10}
  else if(!ok){hx+=pulse*31;ha-=pulse*9}
  else{hy+=pulse*12;ha+=pulse*3}
 }
 let leftX=480,leftY=482,rightX=793,rightY=480;
 let mouthX=hx-sin(ha*Math.PI/180)*39*z,mouthY=hy+cos(ha*Math.PI/180)*39*z;
 let ax=mix(445,603,reach)+dip*11-23*hold(t,1.73,2.34,2.39,2.87);
 let ay=mix(470,360,reach)+dip*201;
 ax=mix(ax,mouthX-2,eat)-158*lower;
 ay=mix(ay,mouthY+3,eat)+lower*159;
 let theta=mix(.92,.29,reach)+dip*.55-.16*slurp-.22*lower;
 let handx=ax-231*cos(theta),handy=ay-231*sin(theta);
 let movePalm=hold(t,.48,.9,4.94,5.51),rx=xe+231+34*(1-movePalm)+35*react,ry=475+111*movePalm-(good?157:ok?52:9)*react;
 let cheerWave=sin((t-5.4)*10)*react*Math.exp(-Math.max(0,t-5.4)*1.2);
 ry+=react*30-cheerWave*(good?25:14);rx+=cheerWave*21;
 let back=river+opacity(react*.52,r(-50,-50,1500,1000,0,good?'#ffac20':ok?'#75d7c9':'#7f829e'))+opacity(react*.73,rays(615,312,t));
 let body=g(xe,ye,torso(i),z)+g(hx,hy,portrait(i,pose),z,ha);
 let sleeve=g(leftX,leftY,arm(i,0,0,(handx-leftX)/z,(handy-leftY)/z,-44),z)+g(rightX,rightY,arm(i,0,0,(rx-rightX)/z,(ry-rightY)/z,46),z);
 let table=g(0,500,wood)+g(0,758,trimCounter)+g(1042,384,toolRack,.8);
 let bowlLayer=g(bx-230*bz,by-120*bz,j.plated||dish(id,j.level),bz);
 let steamLayer=cold?'':opacity(1-.62*slurp,steam(bx+12,by-35,t,.93,5));
 let up=norm(t,1.66,2.47),bend=Math.min(1,Math.max(0,(by-ay)/155)),tug=norm(t,2.95,3.9),noodles='';
 if(t>1.59&&t<3.94){
  if(roll){
   let shrink=1-ease(t,2.96,3.54);
   noodles=g(ax,ay,r(-24,-39,48,80,13,milk,'#ab5523',4)+e(0,32,23,14,'#fffefd',line,3)+e(0,32,13,8,'#a8481a')+p('M-12 -29V21','none','white',7),shrink*pop(t,1.58,.16),20+60*eat)
  }else{
   let end=mix(by+5,ay,tug),w=id===3||id===10||id===11?14:8;
   noodles=rep(w>10?3:5,k=>{
    let off=(k-2)*9,spread=off*(1-tug),x=ax+spread,y=ay+2+Math.abs(off)*.35;
    let tipY=mix(y,end,1-.14*sin(k*3+t*6)*tug);
    let sway=(11*sin(t*7+k*1.3)+9*sin(k*23+t*14))*bend*(1-tug);
    let endX=x+(17*sin(t*11+k)+37+off*.99)*(1-tug);
    let d='M'+x+' '+y+' C'+(x-8+sway)+' '+mix(y,tipY,.37)+' '+(endX+sway)+' '+mix(y,tipY,.63)+' '+endX+' '+tipY;
    return p(d,'none','#884327',w+3)+p(d,'none','#fff3bc',w)+p(d,'none','#fffeef',2.7)
   });
   noodles=opacity((1-ease(t,3.79,3.93))*pop(t,1.58,.14),noodles);
   noodles+=opacity(hold(t,1.93,2.11,2.49,2.79),rep(6,k=>{let q=(t*2+k*.221)%1;return e(ax+sin(k*6.91)*37,ay+(by-ay)*q,3.8,7,'#ff8f23','#fbf8ce',1.8)}));
  }
 }
 let spread=1-ease(t,1.38,1.67)+lower;
 let sticks=rep(2,k=>g(ax,ay,p('M-320 -7H-212L0 -3L5 2L-313 8Q-325 7 -320 -7Z','#b34c23',line,3.5)+p('M-304 -6V6M-290 -6V6','none','#ffdc5c',7)+p('M-199 -2L-25 0','none','#ffa941',2.7),1,theta*180/Math.PI+(k?1:-1)*(2.4+spread*2.2)));
 let fingers=g(handx,handy,hand(i),1.73,-15+theta*22)+g(rx,ry,good&&react>.35?hand(i,[3,7].includes(i)?'wave':'thumb'):flip(hand(i)),1.81,good&&laugh?10+24*cheerWave:-18);
 let reachBack=ease(t,.71,1.19),px=bx-234-480*reachBack;
 let support=t<1.19?g(px-221,by+65,r(-155,-47,180,103,20,'#ffbd36',line,6),1,-10)+p('M-50 695L'+px+' '+(by+30),'none',line,71)+p('M-50 695L'+px+' '+(by+30),'none',colors[8][0],58)+g(px,by+29,hand(8),1.55,14):'';
 let fx=loud(262,190,roll?'啊呜！':'嗦——',pop(t,2.73,.26)*(1-ease(t,3.81,4.01)),-12,'#f64c22',66)+opacity(hold(t,2.82,2.94,3.8,4),rep(3,k=>g(889,338,p('M0 0l56 0','none',line,12)+p('M1 0l54 0','none','#fff5aa',6),.88+sin(t*27)*.1,25*k-29)))+loud(967,220,'嗯…',pop(t,4.08,.33)*(1-ease(t,5.12,5.35)),11,'#238677');
 let glowing=delight?rep(5,k=>{let a=k%2&&k!==3?1:-1,v=(k+1)*18;return g(xe+a*(285+sin(v)*80),320-k*42+sin(t*6+k*3)*17,heart,pop(t,5.43+k*.08)*(.68+.18*sin(t*4+k*8)),sin(t*4+k)*22)}):'';
 let rating=rep(stars,k=>g(640+(k-(stars-1)/2)*86,683+sin(t*6+k)*3,star,pop(t,5.91+k*.15)*1.1,9*sin(k*4+t*3)));
 let cheers=reviewBubble7(j,t,good,ok)+rating;
 let shine=twinkle(bx+218,by-31,t)+bright(bx-147,by+114,.55+.21*sin(t*6),18);
 let screen=back+body+table+sleeve+bowlLayer+steamLayer+noodles+sticks+fingers+support+shine+fx+glowing+cheers;
 return camera(screen,640,490,1+.045*hold(t,1.44,3.06,5.22,5.51)+.018*react)
}
function marquee(x,y,z=1){
 let text=word(0,44,'桂姨粉铺',132,'#ffec91',line,30,'KaiTi, STKaiti, Microsoft YaHei, sans-serif')+word(0,36,'桂姨粉铺',132,'#fff4b3','#b5301a',14,'KaiTi, STKaiti, Microsoft YaHei, sans-serif');
 return g(x,y,p('M-262 66L-312 59L-281 91L-312 142L-195 132L-204 70Z M262 66L312 59L281 91L312 142L195 132L204 70Z','#de4020',line,5)+r(-231,57,462,87,18,'#a12317',line,5)+r(-235,49,470,85,17,'#ed4b22',line,5)+word(0,110,'广 西 米 粉 街',48,milk)+text+g(-280,-39,bloom,1.8)+g(275,-31,bloom,1.4),z,-5)
}
function outro(t){
 const happy={mouth:'big',eyes:'joy',talk:.79};
 let left=g(217,340,guest(8,t,happy,4,sin(t*7)*7,6)+arm(8,75,101,135,64,37)+g(135,64,hand(8,'thumb'),1.12,14),1.46);
 let right=g(1043,329,guest(0,t,happy,-4,sin(t*7+2)*6,-7)+arm(0,-70,101,-128,44,-32)+g(-128,44,hand(0,'wave'),1.12,18*sin(t*12)),1.49);
 return river+opacity(.28,rays(640,300,t))+left+right+g(0,495,wood)+g(0,765,trimCounter)+g(350,376,dish(0),1.26)+steam(677,463,t,1.3)+marquee(640,173,.88*pop(t,.01,.45))+twinkle(867,491,t)+bright(406,541,.88+.21*sin(t*6),7)+g(1163,207,heart,pop(t,.4),11)+g(98,218,heart,pop(t,.25),-12)
}
function cartoon(time,j=DEMO,single=false){
 let t=Math.max(0,time),a=single?t:t-12.15;
 let scene=single?taste(t,j):t<4.5?intro(t):t<7.85?hotpot(t-4.5):t<12.15?dress(t-7.85):t<20?taste(a,j):outro(t-20);
 let cuts=single?[]:[4.5,7.85,12.15,20];
 for(let x of cuts)if(Math.abs(t-x)<.15)scene+=g(-200+1700*ease(t,x-.15,x+.15),0,p('M-180 -10H125L-47 810H-356Z',milk)+p('M147 -10H208L36 810H-25Z','#ffb728'));
 return svg(1280,800,scene)
}


// 五声音阶拨弦、木块和厨房拟音。以同一时钟离线合成。
const filmRate=32000;
function soundtrack(single=false,j=DEMO){
 const R=filmRate,len=single?TASTE_LEN:SHOW_LEN,data=new Float32Array(Math.round(R*len)),tau=2*Math.PI;
 let seed=283467,noise=()=>{seed=seed*16807%2147483647;return seed/1073741824-1};
 function event(at,sec,f){let start=Math.round(at*R),n=Math.min(data.length-start,Math.round(sec*R));for(let k=0;k<n;k++){let x=k/R;data[start+k]+=f(x,x/sec)}}
 function note(at,hz,sec,amp,end=hz,kind=0){
  event(at,sec,(x,u)=>{let a=tau*x*(hz+.5*(end-hz)*u),env=Math.min(1,x*330)*(1-u)**2*Math.exp(-u*2);
   return amp*env*(sin(a)+(kind===1?.32*sin(2.01*a)+.2*sin(3*a)*Math.exp(-u*10):kind===2?.34*sin(a*2.72)+.22*sin(a*4.08):.12*sin(2*a)))})
 }
 function hiss(at,sec,vol,b1,b2,vibrato=0){
  let lo=0,hi=0;event(at,sec,(x,u)=>{let v=noise();lo+=(v-lo)*b1;hi+=(v-hi)*b2;return (lo-hi)*vol*sin(u*Math.PI)**.7*(1+vibrato*sin(43*x+sin(x*6)*5))})
 }
 const key=n=>440*Math.pow(2,(n-69)/12),pluck=(at,n,v=.082,d=.46)=>{let h=key(n);note(at,h,d,v,h*.999,1);note(at+.094,h*1.003,d,.18*v,h*.999,1)},clink=(at,h=910)=>{note(at,h,.44,.12,h*.92,2);note(at+.023,h*1.55,.34,.045,h*1.46,2)},drop=(at,h)=>note(at,h,.165,.14,h*2.9),tap=(at,f)=>{note(at,f,.086,.12,f*.53,2);hiss(at,.05,.11,.8,.15)};
 let motifs=[[74,78,81,0,83,81,78,0],[76,78,74,0,71,74,76,0],[78,0,83,81,78,76,74,0],[69,71,74,76,78,0,76,0],[74,76,78,81,83,0,81,0],[78,76,74,0,71,0,69,0],[74,0,76,78,81,0,83,81],[78,74,76,0,74,0,0,0],[71,0,0,0,0,0,0,0],[78,81,83,0,86,0,81,0],[83,81,78,76,74,0,0,0]];
 if(!single){
  for(let k=0;k<88;k++){
   let t=k*.25,b=Math.floor(k/8),m=motifs[b][k%8],v=(t>14&&t<17.6)?.36:1;
   if(m)pluck(t,m,.092*v,k%2?.44:.57);
   if(k%2===0&&(t<16.3||t>=17.6)){
    let bass=[50,47,43,45,50,43,47,45,47,43,50][b]+(k%4===2?7:0);
    note(t,key(bass),.43,.098*v,key(bass),1);
    if(k%4===0)note(t,130,.142,.12*v,55);else hiss(t,.099,.1*v,.6,.09)
   }
   if(k%2===1&&v===1)hiss(t,.06,.043,.89,.49)
  }
  clink(.16,1145);clink(.38,1446);drop(.91,448);hiss(1.48,.31,.26,.63,.12);
  [3.3,3.43,3.54].forEach((t,k)=>drop(t,305+k*112));
  [4.39,7.74,12.04,19.9].forEach(t=>hiss(t,.23,.5,.21,.029));
  hiss(4.61,2.81,.19,.41,.032,.42);
  for(let k=0;k<26;k++)drop(4.94+k*.08+noise()*.043,164+noise()*72);
  clink(5.15,675);hiss(5.94,.62,.52,.38,.07);tap(6.64,660);tap(6.88,760);tap(7.15,912);
  [8.43,8.77,10.94,11.26].forEach((t,k)=>{drop(t,210+k*80);tap(t+.04,415+k*65)});
  hiss(9.21,1.15,.49,.37,.08,.31);for(let k=0;k<15;k++)drop(9.3+k*.068,194+noise()*47);
  clink(11.55,1517);clink(11.72,1840);
  [74,78,81,86].forEach((n,k)=>pluck(20.16+k*.078,n,.1,.76));
  [62,69,74,78,86].forEach((n,k)=>pluck(21.45+k*.019,n,.099,.81));
 }
 const a=single?0:12.15;
 hiss(a+.06,.57,.51,.28,.055);clink(a+.59,635);tap(a+.7,446);tap(a+1.46,657);tap(a+1.58,994);
 for(let k=0;k<5;k++)drop(a+1.9+.138*k,368+noise()*136);
 if(j.id!==2){
  hiss(a+2.78,1.06,.62,.43,.078,.52);
  for(let k=0;k<12;k++)note(a+2.86+k*.074,287+noise()*54,.112,.067,514+noise()*42);
  drop(a+3.81,503)
 }else{hiss(a+2.98,.19,.51,.83,.13);tap(a+3.08,470)}
 for(let k=0;k<3;k++){hiss(a+4.08+k*.29,.12,.34,.66,.11);note(a+4.08+k*.29,119,.14,.096,76)}
 note(a+5.1,352,.22,.12,114);
 let pitches=j.score>=90?[74,78,81]:j.score>=70?[71,74]:[69,66,62];
 pitches.forEach((n,k)=>pluck(a+5.43+k*.08,n,.133,.42));
 for(let k=0;k<j.stars;k++)clink(a+5.95+k*.15,523.25*2**([0,4,7,9,12][k]/12));
 for(let k=0;k<data.length;k++)data[k]=Math.tanh(data[k]*1.44)*Math.min(1,(data.length-k)/(R*.18));
 return data
}


let reel=null, longBuffer=null;
function soundStart(s){
 if(!saved.sound||s.paused||s.elapsed>=s.len)return;
 try{
  audio=audio||new AudioContext();audio.resume();
  if(!s.buffer){
   if(!s.single&&longBuffer)s.buffer=longBuffer;
   else{
    let samples=soundtrack(s.single,s.j);s.buffer=audio.createBuffer(1,samples.length,filmRate);s.buffer.copyToChannel(samples,0);
    if(!s.single)longBuffer=s.buffer;
   }
  }
  s.source=audio.createBufferSource();s.source.buffer=s.buffer;s.source.connect(audio.destination);s.source.start(0,s.elapsed);
 }catch{}
}
function soundStop(s){if(s?.source){try{s.source.stop();s.source.disconnect()}catch{}s.source=null}}
function lockScene(lock){for(let el of [$('header'),area,nav])el.inert=lock}
function playReel(j=null,complete=null){
 if(reel||modal)return;
 const single=!!j;modal='serve-animation';lockScene(true);toastEl.hidden=true;
 const s=reel={j:j||DEMO,single,len:single?TASTE_LEN:SHOW_LEN,elapsed:0,last:-1,start:0,paused:false,complete};
 const panel=document.createElement('section');panel.id='cinema';panel.setAttribute('aria-label',single?'顾客试吃':'桂姨粉铺动画短片');
 panel.innerHTML='<div id="reelArt"></div>'+modeButton7()+'<div class="reel-controls"><button id="moviePause" aria-label="暂停动画" onclick="pauseReel()">Ⅱ</button><button id="movieSound" aria-label="切换动画声音" onclick="soundReel()">'+icon(saved.sound?'sound':'mute')+'</button><button id="movieSkip" onclick="finishReel()">'+(single?'跳过':complete?'看打烊':'回店里')+'</button></div><i id="movieLine"></i>';
 app.append(panel);s.panel=panel;s.view=$('reelArt');s.line=$('movieLine');
 paintReel(s);soundStart(s);s.start=performance.now();s.req=requestAnimationFrame(t=>reelTick(t,s))
}
function soundReel(){
 let s=reel;if(!s)return;
 saved.sound=!saved.sound;persist();$('movieSound').innerHTML=icon(saved.sound?'sound':'mute');soundStop(s);soundStart(s)
}
function pauseReel(){
 let s=reel;if(!s)return;
 if(s.finished){s.elapsed=0;s.finished=false;s.last=-1}
 s.paused=!s.paused;
 if(s.paused){soundStop(s);cancelAnimationFrame(s.req)}
 else{soundStart(s);s.start=performance.now()-s.elapsed*1000;s.req=requestAnimationFrame(t=>reelTick(t,s))}
 $('moviePause').textContent=s.paused?'▶':'Ⅱ';$('moviePause').setAttribute('aria-label',s.paused?'继续动画':'暂停动画')
}
function finishReel(){
 const s=reel;if(!s)return;
 cancelAnimationFrame(s.req);soundStop(s);s.panel.remove();reel=null;modal='';lockScene(false);lastFrame=performance.now();
 if(s.complete)s.complete()
}
function paintReel(s){
 let frameNo=Math.floor(s.elapsed*30);if(frameNo===s.last)return;
 s.last=frameNo;s.view.innerHTML=cartoon(s.elapsed,s.j,s.single);
 let t=s.elapsed-(s.single?0:12.15);
 s.view.dataset.phase=t>=0&&t<TASTE_LEN?tastePhase(t):s.elapsed<4.5?'greet':s.elapsed<7.85?'boil':s.elapsed<12.15?'dress':'finale';
 s.line.style.transform='scaleX('+s.elapsed/s.len+')'
}
function reelTick(t,s){
 if(reel!==s||s.paused)return;
 s.elapsed=Math.max(0,(t-s.start)*.001);
 if(s.elapsed>=s.len){
  if(s.single||s.complete){finishReel();return}
  s.elapsed=s.len;paintReel(s);pauseReel();s.finished=true;
  $('moviePause').setAttribute('aria-label','再看一遍');$('moviePause').textContent='↻ 重播';return
 }
 paintReel(s);s.req=requestAnimationFrame(t=>reelTick(t,s))
}
addEventListener('keydown',ev=>{
 if(!reel||ev.repeat)return;
 if(ev.key==='Escape'||ev.code==='Space'&&!ev.target.closest('button')){
  ev.preventDefault();ev.stopImmediatePropagation();if(ev.key==='Escape')finishReel();else pauseReel()
 }
},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&reel&&!reel.paused)pauseReel()});
function serveOrder(){
 if(modal||!current||current.status!=='serve'||current.serving)return;
 let j=current,pat=mode==='practice'?100:Math.max(0,Math.ceil(j.pat)),assembly=Math.max(10,100-j.mistakes*18),cook=Math.round((j.qualityCook+j.qualityMethod)/2),score=Math.max(0,Math.round(100-(100-assembly*.42-cook*.36-pat*.22)*(j.closer?1.45:1))),stars=Math.max(1,Math.min(5,Math.round(score/20))),tip=(Math.round(score/22)+(upgrade(2)?2:0)+visit(j.guest).badge)*(j.closer?2:1)+(j.bonus||0)+(j.sliceF===7?3:0),income=mode==='practice'?{}:tour13.reward(j,score),total=j.d.price+tip+(income.earned||0);
 j.income=income;
 j.serving=true;
 playReel({guest:j.guest,id:j.d.id,level:j.spiceChoice,score,stars,plated:j.flavor||j.plate13||j.scatter?bare(bowl(j.d.id,bowlContents(j),false,j.spiceChoice,'',j.scatter||{})):null},()=>{
  if(current!==j||j.done)return;
  noteOrder(j,score,stars,total,tip,assembly,cook,pat)
  Object.assign(j,{done:true,serving:false,status:'done',score,tip,served:jobs.filter(v=>v.done).length});
  drillResult(j,score,stars,total,assembly,cook,pat)
 })
}


function roomMarkup(){return '<div id="room">'+shopRoom(590)+'</div>'}
function bowlContents(j){
 const toppings=j.plate13?.items||[];
 return j.basePlaced.concat(j.placed.map(x=>x.name),j.flavor?[j.flavor]:[]).filter(x=>!toppings.includes(x)).concat(toppings)
}
function prepOrder(j){
 let steps=j.d.steps,last=steps.findLastIndex(s=>(s.t==='heat'||s.t==='move')&&!s.title.includes('拌'));
 j.cookEnd=last;j.buildLeft=j.buildLeft.filter(x=>x.step>last);
 j.currentRecipeStep=0;return j
}
function progressStep(j){
 let s=j.d.steps.findIndex((v,k)=>!j.doneSteps[k]);
 j.currentRecipeStep=s;
 j.heatStart=j.d.steps[s]?.t==='heat'?clock:null;j.rang=false;
 if(s>j.cookEnd&&j.status==='cook'){
  station=j.status='build';renderMotion='station-enter';toastEl.hidden=true
 }
 if(j.status==='cook')j.baseItems=(j.d.steps[s]?.items||[]).slice()
}
function chipMarkup(item,kind,key){
 let name=typeof item==='string'?item:item.name;return '<button class="'+(kind==='base'?'mini-chip':'ingredient-chip')+'" onpointerdown="beginDrag(event,\''+kind+'\',\''+key+'\')" aria-label="拖动'+name+'">'+servingIcon(name)+'<span>'+name+'</span></button>'
}
function craftPanel(task){return '<button class="swipe-zone" onclick="craft13.open()">'+task.title+' · 手艺台</button>'}
function potGraphic(j){
 const task=j.d.steps[j.currentRecipeStep],next=j.d.steps.slice(j.currentRecipeStep).find(s=>s.t!=='pick'),title=next?.title||'',steam=/蒸|摊平|卷成/.test(title),slice=/剪|斩|切/.test(title),roast=title.includes('炭烤'),pan=/炒|颠|爆香/.test(title),sieve=/摇筛|压榨/.test(title);
 let vessel=(slice?g(230,148,r(-189,-108,378,216,35,'#f8cb74',line,7)+rep(7,k=>r(-171,k*29-89,342,4,2,'#cd8045'))):bare(cook({id:j.d.id,added:j.basePlaced,choice:0},next||task)));
 if(steam||roast||sieve||(!pan&&!slice))vessel=vessel.replace(/class="bubble"/g,'class="boiling"');
 if(!j.basePlaced.length||pan||roast||steam||slice||sieve){
  if(!slice){
   let index=vessel.indexOf(pan?'<g transform="translate(221 125)':steam?title.includes('卷成')?'<g transform="translate(231 120)':'<ellipse cx="237"':roast?'<rect x="126" y="70"':'<g transform="translate(230 120)');
   if(index>0)vessel=vessel.slice(0,index)
  }
  if(roast)vessel+=rep(9,k=>r(126+k*26,70,7,99,2,'#858284',ink));
  if(steam&&j.basePlaced.length)vessel+=e(229,121,122,53,'#fffdf6','#d6b38c',3);
  let a=j.basePlaced.filter(n=>(!steam||n!=='米浆')&&(!slice||!rawNoodles.includes(n)||j.d.id===10));
  if(slice&&j.d.id===5)a=['吊烧肉'];
  vessel+='<g class="wok-food">'+a.map((key,k)=>g(230+(k-(a.length-1)/2)*67,125+10*sin(k*7),food(key),a.length===1?2.16:1.37,-8+19*k)).join('')+'</g>';
  if(slice)vessel+='<g class="cleaver">'+g(231,97,r(-82,-43,128,80,6,'#cbdde4',line,5)+r(46,-40,90,27,7,'#9f481f',line,4)+p('M-77 28H42','none','white',8)+e(-67,-27,5,5,line),1,-10)+'</g>';
  if(sieve)vessel+='<g class="sifter">'+rep(8,k=>p('M'+(178+k*15)+' 45v80','none','#fff7dc',8))+r(149,6,159,62,20,'#bac7bd',ink,5)+e(230,15,77,15,'#fffbe7',ink,4)+'</g>';
 }else if(j.basePlaced.length&&j.d.id===3||title.includes('三鲜')){
  if(j.basePlaced.includes('骨汤')){
    let broth=j.d.id===3?'#e57626':'#f6c662';
    vessel=vessel.replace('#85cdd3',broth);
    if(!j.basePlaced.includes('鲜切粉')&&j.d.id===3||j.d.id===7){
      let spot=vessel.indexOf('<g transform="translate(230 120)');
      if(spot>0)vessel=vessel.slice(0,spot)
    }
   }
   vessel+=j.basePlaced.filter(n=>!rawNoodles.includes(n)&&!liquids.includes(n)).map((key,k)=>g(145+k*70,105+sin(k)*29,food(key),.9)).join('')
 }
 if(task.t==='heat'&&!steam&&!roast&&!pan&&!/三鲜|煮透/.test(task.title))vessel+='<g class="skimming">'+g(221,130,skimmer,.72)+'</g>';
 return svg(460,320,vessel)
}
function dropBase(name){
 if(stock8[name]&&!current?.broth8)return;
 if(!current||current.status!=='cook'||current.basePlaced.includes(name)||!current.baseItems.includes(name))return;
 let j=current;j.basePlaced.push(name);
 if(j.baseItems.every(x=>j.basePlaced.includes(x))){j.doneSteps[j.currentRecipeStep]=true;progressStep(j)}
 beep(430,.12);render();document.querySelector('.pot-zone')?.classList.add('added')
}
function dropIngredient(key){
 if(!current||current.status!=='build')return;let j=current,i=j.buildLeft.findIndex(x=>x.key===key);if(i<0||stock8[j.buildLeft[i].name]&&!j.broth8)return;
 let [item]=j.buildLeft.splice(i,1);j.placed.push(item);if(i>0){j.mistakes++;toast('顺序偏了，下一样先放'+j.buildLeft[0].name)}
 if(!j.buildLeft.some(x=>x.step===item.step))j.doneSteps[item.step]=true;
 j.lastDrop=liquids.includes(item.name)?'':item.name;progressStep(j);metalTap();render();pour6(j);document.querySelector('.build-bowl')?.classList.add('success-pop')
}
function finishHeat(){
 if(!current||modal||station!=='cook'||current.d.steps[current.currentRecipeStep].t!=='heat')return;
 let x=heatPosition(),easy=upgrade(0),q=x>=(easy?33:37)&&x<=(easy?70:66)?100:x>=20&&x<=80?72:42;
 current.qualityCook=Math.min(current.qualityCook,q);methodDone(q);beep(q>80?790:300,.14)
}
function methodDone(q){
 if(modal)return;
 let j=current,k=j.currentRecipeStep,task=j.d.steps[k];
 modal='method';lockScene(true);document.querySelector('.stage-main').classList.add(task.t==='move'?'stir-motion':'scoop-motion');
 let effect=document.createElement('b');effect.className='quality';effect.textContent=q===100?'漂亮！':task.t==='heat'?'火候偏了':'手艺 '+q+' 分';document.querySelector('.stage-main').append(effect);
 setTimeout(()=>{
  if(current!==j||modal!=='method')return;
  j.doneSteps[k]=true;j.methodAt++;progressStep(j);modal='';lockScene(false);render()
 },570)
}
function chooseSpice(level){
 let j=current;if(!j||j.status!=='build'||j.d.steps[j.currentRecipeStep].t!=='spice')return;
 j.spiceDone=true;j.spiceChoice=level;if(level!==j.spice)j.mistakes++;
 j.doneSteps[j.currentRecipeStep]=true;j.status='serve';j.currentRecipeStep=-1;station='serve';metalTap();renderMotion='station-enter';toastEl.hidden=true;render();tryBonusF(j)
}
function endDialog(){
 if(modal!=='dialog')return;
 const action=overlay.dataset.exit||'';
 if(action==='plaza'){hubBack();return}
 if(action==='story'&&storySceneState){storySceneState.index=storySceneState.lines.length-1;storyAdvance();return}
 hideModal();if(action==='order')nextOrder();else if(action==='home')home()
}
function clearDrag(){
 stopGrab8();
 window.removeEventListener('pointermove',moveDrag);window.removeEventListener('pointerup',endDrag);
 dragGhost?.remove();dragGhost=null;drag=null;
 document.querySelectorAll('.dragging,.ready-drop,.hot').forEach(el=>el.classList.remove('dragging','ready-drop','hot'))
}
window.addEventListener('pointercancel',clearDrag);


// 拖料之后，触屏可能只派发 touchend，省略合成的 click。
let tapButton=null;
document.addEventListener('touchstart',ev=>{
 let b=ev.target.closest('button[onclick]'),t=ev.touches[0];
 tapButton=b&&!b.disabled&&ev.touches.length===1?{b,x:t.clientX,y:t.clientY}:null
},{passive:true});
document.addEventListener('touchcancel',()=>tapButton=null);
document.addEventListener('touchend',ev=>{
 let hit=tapButton;tapButton=null;
 if(!hit||!ev.cancelable||!hit.b.isConnected||hit.b.closest('[inert]'))return;
 let t=ev.changedTouches[0];
 if(Math.hypot(t.clientX-hit.x,t.clientY-hit.y)>15||!hit.b.contains(document.elementFromPoint(t.clientX,t.clientY)))return;
 ev.preventDefault();hit.b.click()
},{passive:false})

const chapterPlan=[
 {title:'第一章　早市第一锅',name:'早市第一锅',orders:[
  {id:0,guest:0,say:'小满，说好了第一碗我先尝！螺蛳粉，我边吃边记。',note:'酸笋、螺汤、脆腐竹，各有下锅的时机。',after:'阿桃把第一段采访记下来，旧粉谱终于有了第一行。'},
  {id:1,guest:6,say:'桂林粉要用鲜粉烫几秒，滤干了，才挂得住秘制卤水。',note:'鲜粉短烫、滤干，再配卤水、锅烧和黄豆。',after:'方叔想起了卤水香，第二页的字也慢慢清楚。'},
  {id:4,guest:1,say:'我妈妈做生榨，米要先发酵。那点微酸，吃起来才像小时候。',note:'发酵粉团现榨，粉条落入滚水后再捞起。',after:'阿海说起妈妈的老摊，第三页记下了那股米香。'},
  {id:6,guest:7,say:'融水滤粉要轻轻摇筛。我外公修的筛子边上有点歪，手法得跟着变。',note:'米浆过筛、沸水成形，卤水和花生碎收尾。',after:'旧筛子的故事，成了第四页最特别的一笔。'}]},
 {title:'第二章　老友回来了',name:'老友回来了',orders:[
  {id:3,guest:4,say:'离开老街这些年，我最想念的就是老友粉。蒜豉和酸笋一爆香，整条巷子都闻得到。',note:'蒜、豆豉、酸笋先旺火爆香，再加汤煮粉。',after:'阿冬擦净铁饭盒，在第五页画了张小木凳。'},
  {id:2,guest:7,say:'卷筒粉皮要摊薄，蒸到鼓泡再揭下来。卷紧以后，肉末和酱汁才裹得住。',note:'米浆摊开蒸熟，卷入肉末，最后淋黄皮酱。',after:'阿梨把小时候看摊的小诀窍，写进第六页。'},
  {id:8,guest:1,say:'玉林牛巴剪细一点，浇一勺牛巴汁。工友们的夜班饭，总少不了它。',note:'烫软细米粉，牛巴剪小块，酱汁干捞入味。',after:'阿海想起父亲的工友，第七页留住一份热乎劲。'},
  {id:7,guest:6,say:'猪肝、瘦肉、粉肠都不能久煮。汆熟就起锅，汤才鲜。',note:'骨汤汆三鲜，连汤浇到米粉上。',after:'方叔写下汆三鲜的火候，第八页补齐了。'}]},
 {title:'第三章　十二碗的答案',name:'十二碗的答案',orders:[
  {id:5,guest:3,say:'宜州吊烧肉要挂着炭火慢慢烤，出炉再切片。火太急，皮香就少了。',note:'炭火慢烤后切片，铺在凉米粉上。',after:'桂花婶在第九页旁边画了一朵小火苗。'},
  {id:9,guest:0,say:'我妈妈炒粉总是先滑蛋，再下豆芽和米粉。她说锅里要响，芽菜要脆。',note:'米粉沥干，先炒蛋，再大火翻炒豆芽和米粉。',after:'阿桃记下妈妈的炒锅声，第十页有了自己的节拍。'},
  {id:10,guest:7,say:'宾阳酸粉要先晾凉，酱和醋才吃得进去。小时候一到夏天，我就盼这口。',note:'粉托晾凉切开，铺配料，拌酸甜酱汁。',after:'阿梨在第十一页写下“先等凉，再拌匀”。'},
  {id:11,guest:6,say:'烧鸭斩件后，用带鸭油的卤汁拌粉。巷口那家老店，香味几十年都没变。',note:'烧鸭切件，鸭油卤汁拌粉，配黄瓜丝和蒜末。',after:'方叔把最后一段记忆念给大家听。十二页都齐了。'}]}
];

let storyMode='free',storySceneState=null;
const storyList=chapterPlan.flatMap((c,i)=>c.orders.map((d,k)=>({...d,page:4*i+k+1,chapter:i})));
const storyTalk=[
 [
 [8,'小满，快接住！昨晚屋顶漏雨，偏偏淋湿了我这本粉谱。','pass'],
 [2,'哎呀，桂姨！十二种粉还看得清名字，底下的字都游到一块儿去了！','oops'],
 [8,'只剩三天就到老街味道展了。我答应过街坊，要带这本《广西十二碗》去的。','sad'],
 [2,'那就请街坊都回来吃粉吧！我来做，阿桃来采访。吃完一碗，咱们就补回一页。','idea']
 ],
 [
 [4,'小满，还认得我吗？以前我坐在门口，天天捧着这个铁饭盒等你放学。','pass'],
 [2,'阿冬！你一走就是八年。咦，饭盒里还夹着一叠纸？','oops'],
 [4,'搬家那天桂姨给我的。她说，想家了就照着做。先让我尝尝你的老友粉！','idea']
 ],
 [
 [0,'小满，出难题了。你看这两张采访纸，同一家炒粉摊，母女俩写的火候都不一样！','pass'],
 [2,'一个写“大火十秒”，一个写“听见豆芽噼啪响”。那我该抄谁的？','oops'],
 [0,'还有四位街坊没来。等你听完他们的故事，再来告诉我答案吧。','idea']
 ]
];
const closings=[
 [[2,'四页了！阿梨说，她外公修过的粉筛有点歪，手腕得跟着偏一点。','idea'],[8,'这事我都没写过呢。对了，刚才有人打电话来，问门口那张小木凳还在不在。','pass']],
 [[4,'你看，饭盒底下还有一张。正面是桂姨写的菜谱，背面是你画的两个小人。','pass'],[2,'我认得！一个你，一个我，坐在门口分一盆粉。连我画歪的筷子都没变。','idea'],[4,'拿去夹在第八页吧。我想把饭盒留着，明早还来打粉。','happy']],
 [[0,'十二碗齐啦！展台上给咱们留了个位置。小满，你想好这本粉谱要怎么写了吗？','pass'],[2,'我想好了。帮我把封面翻过来，我要给这本书起个新名字。','idea']]
];
const endings={
 standard:[[2,'我把步骤和火候都写进了《小满的第一锅》。咦，展台前那个小孩怎么跑了？','oops'],[8,'他说要回家拽他爸爸来看，星期天他俩想一起给妈妈做早餐。','happy'],[2,'桂姨，你往后翻。我给他们留了第十三页，等他们来写第一回开火的故事。','pass']],
 craft:[[2,'《一条街的十二碗》。每一页都签了名，连阿梨外公那个歪筛子，我都画进去了。','idea'],[8,'刚才阿冬放下饭盒，说你少记了一道。他自己写在了第十三页上。','pass'],[2,'“放学粉，一盆，筷子两双。”……桂姨，今天收摊早一点吧，我请他吃！','happy']]
};
function storyRecord(){
 if(!saved.story)saved.story={chapter:0,pages:0,complete:false,choice:'',receipts:[]};
 return saved.story
}
function storyTicket(slot){return storyList[storyRecord().chapter*4+slot]}
function storyOpen(){
 let a=storyRecord(),i=a.chapter;storyMode='story';
 if(a.complete){storyAlbum();return}
 if(i>=3){storyChoice();return}
 if(a.pages===4*(i+1)){if(a.pending===a.pages)finishShift();else storyEndShift();return}
 if(a.pages>4*i){hubOpen('story');return}
 if(i===0){prepShift('story');return}
 showStoryScene(chapterPlan[i].title,storyTalk[i],[8,4,0][i],()=>hubOpen('story'),'准备开档',i)
}
function storyEndShift(){
 let a=storyRecord(),i=a.chapter;if(i>=3||a.pages!==4*i+4)return;
 let four=a.receipts.slice(i*4,i*4+4),income=four.reduce((s,v)=>s+v.total,0),stars=four.reduce((s,v)=>s+v.stars,0);
 showStoryScene('收档　'+(i+1)+' / 3　　收入 ¥'+income+'　 ★ '+stars,closings[i],[8,4,0][i],()=>{
  a.chapter++;if(a.settled!==a.pages)saved.day++;persist();storyOpen()
 },i<2?'明早见':'给粉谱取名',i,true)
}
function storyChoice(){
 showModal('<div class="pick-ending"><button class="modal-close" onclick="endDialog()">×</button><small>老街味道展　 /　十二页已集齐</small><h1>你想送给街坊一本怎样的粉谱？</h1><div>'+['standard','craft'].map((v,i)=>'<button class="choose" onclick="finishStory(\''+v+'\')">'+svg(290,210,g(145,104,notebook(i?2:1),1.1,i?5:-5))+'<b>'+(i?'一条街的十二碗':'小满的第一锅')+'</b><span>'+(i?'留下每家手艺和背后的故事':'给新手一份能照着做的配方')+'</span></button>').join('')+'</div></div>',true);overlay.dataset.exit='home'
}
function finishStory(v){let a=storyRecord();if(a.pages!==12)return;a.complete=true;a.choice=v;persist();playEnding(v,home)}
function playEnding(v,cb){showStoryScene(v==='craft'?'尾声　放学粉':'尾声　第一次开火',endings[v],8,cb,'合上粉谱',v==='craft'?4:3)}
function storyAlbum(){
 showModal('<button class="modal-close" onclick="endDialog()">×</button><h1>老街放映室</h1><p>粉谱已补齐。选一幕重温，也可以给故事换个结局。</p><div class="replays">'+chapterPlan.map((c,i)=>'<div>'+face([8,4,0][i],true)+'<b>'+c.title+'</b><button class="button gold" onclick="replayChapter('+i+',false)">开档前</button><button class="button" onclick="replayChapter('+i+',true)">收档后</button></div>').join('')+'</div><button class="button teal" onclick="playEnding(storyRecord().choice,storyAlbum)">重温结局</button>　<button class="button gold" onclick="storyChoice()">换个结局</button>',true);overlay.dataset.exit='home'
}
function replayChapter(i,after){
 if(!i&&!after){hideModal();home();comic12.start(false,storyAlbum);return}
 showStoryScene(chapterPlan[i].title,(after?closings:storyTalk)[i],[8,4,0][i],storyAlbum,'回放映室',i,after)}
function showStoryScene(title,lines,who,done,label,day,close=false){
 toastEl.hidden=true;storySceneState={title,lines,index:0,who,done,label,day,close};renderStoryScene()
}
function storyAdvance(skip=false){
 let s=storySceneState;if(!s)return;
 if(skip||++s.index===s.lines.length){storySceneState=null;hideModal();s.done();return}
 renderStoryScene()
}
function renderStoryScene(){
 let s=storySceneState,[who,text]=s.lines[s.index],words=subtitleScene7(who,text),last=s.index===s.lines.length-1;
 showModal('<div class="story-sheet"><div id="storyArt"></div><div class="scene-bar"><button onclick="hideModal();home()">‹ 回粉铺</button><b>'+s.title+'</b>'+modeButton7()+'<button onclick="storyAdvance(true)">跳过本幕 »</button></div><div class="say-box '+(who===2?'right-speaker':'')+'"><b>'+storyTag7(who)+'</b><span>'+words+'</span><div><small>'+(s.index+1)+' / '+s.lines.length+'</small><button class="button gold story-next" onclick="storyAdvance()">'+(last?s.label:'继续')+'　▶</button></div></div></div>',true);
 overlay.dataset.exit='story';s.start=performance.now();s.last=-1;paintStory(s.start);beep(who===2?670:510,.075)
}
addEventListener('keydown',ev=>{if(storySceneState&&!ev.repeat&&['Space','Enter','ArrowRight'].includes(ev.code)&&!ev.target.closest('button')){ev.preventDefault();storyAdvance()}});
function paintStory(now){
 let s=storySceneState;if(!s||!$('storyArt'))return;
 let t=(now-s.start)*.001,k=Math.floor(t*24);if(k===s.last)return;s.last=k;
 $('storyArt').innerHTML=svg(1280,800,storyFrame(s,t))
}
function notebook(style=0){
 let c=['#c34827','#118881','#af3528'][style],label=['广西十二碗','小满的第一锅','一条街的十二碗'][style];
 return r(-113,-77,226,165,9,'#7f3b25',line,5)+r(-110,-68,218,149,8,milk,line,3)+r(-114,-85,227,154,9,c,line,5)+r(-96,-74,198,131,3,'none','#ffda78',3)+r(-104,-36,206,59,2,milk,line,3)+word(0,3,label,style===2?24:28,line,'none',0,'KaiTi,Microsoft YaHei')+rep(5,k=>r(-125,-60+26*k,25,11,4,'#cedbea',line,3))+g(65,42,bloom,.55)+(style?'':e(83,-46,27,30,'#65271745')+e(47,-61,13,12,'#6a2b1945')+e(-66,49,28,21,'#6a2b1945'))
}
function tin(){
 return metal('tin',chrome)+r(-116,-53,232,133,22,'url(#tin)',line,5)+r(-124,-67,248,45,20,'#bdd4dc',line,5)+r(-111,-56,223,15,8,'#f4ffff')+r(-84,-28,168,68,15,'none',line,9)+r(-84,-28,168,68,15,'none','#dce7e7',4)+r(-33,-40,66,44,5,'#7797a6',line,4)+r(-24,-28,48,19,4,milk,line,3)+g(53,46,bloom,.82)
}
function notes(picture){
 return g(10,5,r(-96,-82,192,164,6,'#ffda80',line,4),1,7)+g(-6,-5,r(-95,-80,190,160,4,milk,line,4)+r(-25,-90,50,19,4,'#f68645',line,3)+(picture?rep(2,k=>g(k?36:-36,-20,e(0,0,19,21,'none',line,3)+mark('M-8 -4v4M7 -4v4M-6 7q5 6 11 0M0 21V52M-19 34L19 30M-15 65L0 52L15 65',3)))+g(0,18,heart,.56):word(0,-28,'炒 粉',24)+rep(4,k=>mark('M-67 '+(-8+k*17)+'h'+(k===3?72:131),4,'#926841'))),1,-7)
}
function storyFrame(s,t){
 let [speaker,words,mood]=s.lines[s.index],day=s.day,isRain=day===0&&!s.close,ending=day>2,passing=mood==='pass',slide=passing?ease(t,.2,1.25):s.index===0?Number(speaker===2):mix(Number(s.lines[s.index-1][2]==="pass"||s.lines[s.index-1][0]===2),Number(speaker===2),ease(t,.08,.91));
 let bg=river+opacity(s.close?.23:isRain?.26:0,r(0,0,1280,500,0,s.close?'#f7762b':'#265789'));
 if(isRain)bg+=rep(74,i=>g((i*157+1270-t*80%1270+1280)%1280,72+(i*193+t*520)%360,mark('M0 0l-3 17',3,'#f4ffff9c')));
 if(ending)bg+=rep(40,i=>g((i*147+sin(t*4+i)*25)%1280,60+(i*133+t*73)%430,r(-5,-10,10,20,2,['#e94223','#ffdc37','#1c9f90'][i%3]),1,t*99+i*66));
 let bx=546+188*slide,by=374-38*sin(slide*Math.PI)+4*cos(t*4),z=1.54,grips='';
 function actor(i,dir){
  let a=speaker===i,b=a?hold(t,0,.2,words.length*.095+.35,words.length*.095+.57):0,joy=a&&['happy','idea'].includes(mood),panic=a&&mood==='oops',sad=a&&mood==='sad',nod=sin(t*5+i)*(a?4:2),v=joy?pop(t,.05):0;
  let x=640-dir*354,y=306+nod-(panic?hold(t,.02,.18,.29,.6)*20:0);
  let held=ease(dir===1?1-slide:slide,.16,.43),hx=mix(dir*103,(bx-dir*(day===2?105:128)-x)/z,held),hy=mix(129,(by-y+42)/z,held);
  grips+=g(x+hx*z,y+hy*z,hand(i),z*1.02,-dir*13);
  let ox=dir*(-105-23*v),oy=136-114*v+3*nod;
  let pose={mouth:b?'talk':sad?'sad':panic?'slurp':joy?'big':'smile',look:dir,blink:(t+i*.17)%3.2>3.03,eyes:joy&&t>.48&&t<1.51?'joy':sad?'sad':'open',talk:.5+.49*sin(t*19),brow:panic?6:1};if(a&&b)Object.assign(pose,lip7(subtitleScene7(i,words),t,words.length*.095+.48));
  return g(x,y,guest(i,t,pose,dir*4,nod+4*b,dir*(a?6:-3)+nod)+arm(i,dir*68,94,hx,hy,dir*35)+arm(i,-dir*68,93,ox,oy,-dir*26)+g(ox,oy,hand(i,joy?'wave':'grip'),1.08,joy?sin(14*t)*13:0),z)+(panic?loud(x+dir*173,212,'?!',pop(t,.04),10):joy?bright(x-dir*158,189,v,15):'')
 }
 let prop=ending?notebook(day-2):day===1?s.close?notes(true):tin():day===2?notes(false):notebook();
 return bg+actor(s.who,1)+actor(2,-1)+g(0,502,wood)+g(0,725,trimCounter)+g(4,340,toolRack,.74)+e(bx,521,155,16,'#7f34274a')+g(bx,by,prop,1.18,8-16*slide+2*sin(t*4))+grips+g(1073,439,dish(0),.43)+(passing?twinkle(bx+123,by-68,t):'')
}


function navIcon(i){
 const icons=[r(6,6,35,37,4,'#fffde3',line,3)+r(15,3,16,8,3,'#cca366',line,3)+mark('M14 18h19M14 25h19M14 32h12',3),r(5,17,38,23,8,'#becdd5',line,3)+r(2,14,44,7,3,milk,line,3)+mark('M14 9q-5 -3 0 -6M25 9q-5 -3 0 -6M36 9q-5 -3 0 -6',3)+mark('M13 28h19',3,'white'),cut('M3 19Q6 45 24 44Q42 45 45 19Z','#b9cbd1',3)+e(24,19,21,8,'#ef7f21',line,3)+mark('M20 19L38 3M26 20L44 6',3)+mark('M12 30L19 35',3,'white'),e(24,13,6,7,milk,line,3)+cut('M4 35Q4 13 24 13Q44 13 44 35Z','#ffda65',3)+r(1,34,46,7,3,'#b5cbda',line,3)+mark('M14 26l5 -6',4,'white')];
 return svg(48,48,icons[i])
}
function memoryOf(id){
 let d=storyList.find(s=>s.id===id);return d&&d.page<=storyRecord().pages?d:null
}
function memoryNote(id){
 let d=memoryOf(id);if(!d)return '';
 return '<div class="story-stamp">第 '+d.page+' 页　'+people[d.guest]+'的回忆　·　'+storyRecord().receipts[d.page-1].score+' 分<br>'+read7(memory7[d.page-1])+'</div>'
}



// 广西米粉街 · 服饰和巡游
const dresser=[
 ['帽子','鸭舌帽','木棉头巾','竹编斗笠','醒狮帽'],
 ['上衣','青竹衫','柿子红','靛蓝镶边','桂花黄'],
 ['围裙','老店围裙','青花围裙','番茄口袋','织锦围裙'],
 ['裤子','深灰长裤','海蓝工装','橘色短裤','紫纹阔腿'],
 ['鞋子','白球鞋','红帆布鞋','蓝布鞋','金边高帮']
];
const clothingCost=[0,0,24,48],pigment=[['#299a92','#da4528','#fac348','#c42537'],['#2a9991','#e34b29','#274889','#f9ae27'],['#29424e','#fff7db','#d73026','#362862'],['#38304a','#29588b','#de7135','#714584'],['#fff6dc','#dc4034','#2978a1','#f9ac2d']];
let fitting=null;
function outfit(){return fitting||saved.street?.wear||[0,0,0,0,0]}
function tint(slot){return pigment[slot][outfit()[slot]]}
const stitched=(tone)=>rep(5,k=>g(-48+k*24,0,cut('M0 -11L12 0L0 11L-12 0Z',k%2?tone:'#ee4c32',2)+e(0,0,3,3,milk)));
function lion(){
 const red='#ef4329',gold='#ffc439';
 return rep(2,k=>g(k?62:-62,-27,e(0,0,24,26,red,line,4)+e(0,0,14,15,gold,line,3)))+
 cut('M-79 8Q-85 -58 -39 -63Q0 -91 40 -64Q86 -57 80 9Q0 37 -79 8Z',red)+
 rep(2,k=>g(k?38:-38,-26,e(0,0,34,34,milk,line,4)+e(0,0,24,24,gold,line,4)+e(0,2,16,16,line)+e(-5,-5,6,6,'white')+cut('M-33 -10Q-4 -55 31 -29Q31 -50 17 -50Q-24 -67 -33 -10Z',milk,3),1,k?23:-16))+
 g(0,-62,cut('M0 -28L19 0L0 23L-19 0Z',gold,3)+g(0,0,bloom,.7))+
 rep(9,k=>e(k*18-72,13-7*cos(k*.8-3.2),13,12,milk,line,2.7))+e(0,-1,20,12,red,line,4)+e(0,-5,10,3,'#ffbd74')
}
function newHat(n){
 if(n===1)return g(0,-65,cut('M-71 19Q-75 -51 -9 -46Q61 -56 74 12L69 28Q-12 1 -71 30Z','#e23826')+mark('M-62 15Q-7 -5 63 10',6,'#ffca48')+rep(5,k=>e(k*22-48,-14+6*cos(k*2),4,4,milk))+g(63,11,bloom,1.27),1,-8);
 if(n===2)return g(0,-75,cut('M-117 8L-7 -60Q1 -65 11 -59L119 8Q71 46 -117 8Z','#e3a13a')+rep(11,k=>mark('M0 -56L'+((k-5)*19)+' 11',2,'#a46929'))+mark('M-66 -18Q-5 -1 67 -19',4,milk)+cut('M-119 5Q-7 27 121 4L118 14Q0 37 -116 15Z','#ffe593',4)+r(-13,-66,26,12,5,'#dd512a',line,3),1,-6);
 return g(0,-77,lion(),.95,-5)
}
function apronArt(){
 let n=outfit()[2];
 return n===3?g(0,199,stitched('#3cdbc1'))+g(0,132,stitched('#e6a32f')):n===2?r(-38,173,76,44,13,'#ffb33a',line,4)+mark('M-31 184H31',4,milk):n===1?g(0,199,stitched('#51abcc')):''
}
function leg(i,side,a,step,walk){
 let pants=i===2?tint(3):['#3c3041','#24586b','','#562d55','#383146','#373951','#475868','#165981','#184648'][i],shoe=i===2?tint(4):colors[i][3];
 let shorts=i===2&&outfit()[3]===2,hi=i===2&&outfit()[4]===3,ht=shorts?89:146;
 let lift=walk?Math.max(0,-step)*21:0,swing=step*35,ank=149-lift;
 let shaft='M0 0Q'+(swing*.45+lift*.75)+' 79 '+swing+' '+ank;
 let foot=g(swing,ank,flip(r(-27,hi?-35:-19,52,36,8,shoe,line,4)+cut('M-27 -9Q-50 -6 -53 13L-50 22H25V-9L-4 -20Z',shoe,4)+r(-54,13,81,12,5,milk,line,4)+mark('M-28 -6l7 6M-18 -10l7 6',4,line)+e(10,0,7,6,colors[i][2],line,2),walk||side<0?1:-1),1,-lift*.6);
 return g(38*side,222,p(shaft,'none',line,58)+p(shaft,'none',shorts?colors[i][0]:pants,49)+g(0,0,r(-33,-12,66,shorts?ht+8:ht-12,8,pants,line,4)+r(-31,shorts?ht-20:ht-45,62,14,4,'#ffffff32')+(i===2&&outfit()[3]===1?r(-23,36,46,40,4,'#3369a4',line,3):''),1,-step*13)+foot)
}
function figure(i,t,walk=false,cheer=true,reach=0){
 let a=sin(t*7),d=walk?a:0,dy=walk?-Math.abs(a)*8:3*sin(t*4),wave=cheer?.5+.5*sin(t*5):0;
 function limb(side){
  let waving=side===1&&cheer,x=side*(waving?123+wave*13:101)+d*side*28,y=waving?33+wave*18:184+7*sin(t*4)-Math.abs(d)*19;
  if(side===1&&reach){x=mix(x,116,reach);y=mix(y,-55,reach)}
  return arm(i,side*68,98,x,y,side*29)+g(x,y,hand(i,waving?'wave':'grip'),1.09,waving?16*sin(t*9):side*7)
 }
 return e(0,401,121,16,'#54262949')+leg(i,-1,0,d,walk)+leg(i,1,0,-d,walk)+g(0,dy,guest(i,t,{mouth:cheer?'big':'smile',eyes:cheer&&wave>.91?'joy':'open',look:walk?-.85:.2,blink:(t+i*.51)%3.3>3.15},0,sin(t*5)*2,4*sin(t*3))+limb(-1)+limb(1))
}
function silkBall(){
 return e(0,0,43,43,'#ed4735',line,4)+rep(6,k=>g(0,0,cut('M0 0Q-29 -25 0 -43Q29 -25 0 0Z',['#ffb72a','#249d90','#ff6541'][k%3],2.3),1,60*k))+g(0,0,bloom,.78)+mark('M0 44v25m-8 -18l-4 21M8 51l4 21',6,'#c12128')+e(0,46,9,7,honey,line,2)
}
function wheel(t){
 return e(0,0,49,49,'#342833',line,6)+e(0,0,37,37,'#f6b042',line,4)+g(0,0,rep(7,k=>g(0,0,mark('M0 0V32',6,'#a54d33'),1,k*360/7))+g(0,0,bloom,.81),1,-t*177)
}
function boat(t,kind){
 const jade=kind?'#239c91':'#dc3925';
 let base=e(0,78,228,15,'#50342542')+g(-145,35,wheel(t))+g(145,35,wheel(t));
 const platform=cut('M-248 -82Q-208 -55 0 -55T248 -82L214 25Q0 57 -214 25Z',jade,6)+mark('M-224 -47Q0 -14 224 -47',10,'#ffc340')+rep(9,k=>g(k*49-196,-44+15*cos((k-4)*.33),bloom,.76))+g(0,5,r(-123,-32,246,63,21,'#74332a',line,4)+word(0,14,kind?'桂姨粉铺':'米粉街',40,'#ffe798'))+rep(2,k=>g(k?223:-223,-59,silkBall(),.9,8*sin(t*7)));
 let cargo=kind?g(0,-281,guest(8,t,{mouth:'big',eyes:'joy'},0,3*sin(t*7),sin(t*3)*6)+arm(8,70,96,137,39,30)+g(137,39,hand(8,'thumb'),1.21),1.08)+g(-195,-215,dish(0),.85):g(0,-365,figure(2,t,false),.86)+g(-181,-156,lion(),1.35,8*sin(t*4))+g(186,-156,lion(),1.35,-8*sin(t*4));
 return base+g(0,-3*sin(t*7),cargo+platform)
}
function streetBack(){
 return cache('streetBack',()=>menuStage+r(0,428,1280,210,0,'#75bdba')+rep(33,k=>r(k*79%1280,455+k*31%83,44,4,2,'#b7f1db'))+
 rep(20,k=>g(k*72,488,r(-16,0,32,89,4,'#bd592b',line,4)+r(-21,-5,42,14,5,'#fecb52',line,4)))+r(-6,508,1294,15,3,'#ffaf49',line,4)+r(-6,561,1294,249,0,'#ffdd9d',line,5)+rep(5,k=>g(0,46*k+584,mark('M0 0H1280',3,'#e8ac72')+rep(15,j=>mark('M'+(j*94+k%2*47)+' 0v43',3,'#e8ac72'))))+
 rep(4,k=>g(320*k,70,mark('M0 0Q160 115 320 0',5)+rep(8,j=>g(20+j*40,230*((j+.5)/8)*(1-(j+.5)/8),cut('M-19 0H19L0 50Z',['#e33623','#ffcd32','#218b83','#f4f3c6'][j%4],2.6),1,19-(j*5))))))
}
function march(t,roster){
 const gap=257,count=roster.length,span=1510+count*gap,speed=146,x=404-(speed*t)%span;
 let s=streetBack();
 for(let loop=-1;loop<=1;loop++){
  let anchor=x+loop*span;
  function place(cx,y,render,scale=1){if(cx>-288&&cx<1568)s+=g(cx,y,render(),scale)}
  place(anchor,552,()=>boat(t,0),.875);
  roster.forEach((i,k)=>{
   let cx=anchor+413+gap*k;
   place(cx,237,()=>figure(i,t+k*.66,true,k%2===0||sin(t*.94+k)>.15)+g(0,433,r(-85,-22,170,45,19,'#fff5c9',line,4)+word(0,11,people[i],30)+(visit(i).badge?g(68,-20,star,.49):'')),.86)
  });
  place(anchor+589+gap*count,551,()=>boat(t,1),.9);
  place(anchor+1095+gap*count,433,()=>g(0,0,silkBall(),2.3,10*sin(t*6))+loud(0,-140,'嗦粉喽！',.94,-8,'#f63c25',57))
 }
 s+=rep(54,k=>g((k*311+t*47+17*sin(t*5+k))%1310-12,(k*61+t*92)%690,r(-5,-9,10,18,2,['#fd532b','#ffe54e','#289c93','#faf8db'][k%4]),1,k*15+t*103));
 return s
}


// 每个顾客有独立的熟客星和偏好。故事模式每单入账，自由营业同样逐单入账。
const locals=[0,6,7,1,4,3,5],favorites=[0,4,1,5,3,9,1,6],titles=['新手帮厨','烫粉好手','掌勺师傅','街坊红人','早市掌柜','米粉大王','老街招牌'];
let hub=null,booth=null,report=null,dayPlan=[],costumeSlot=0;
function visit(i){return saved.street.visits[i]||{count:0,meter:0,badge:0,best:0}}
function loyal(i,score){
 const m=visit(i);m.count++;m.best=Math.max(m.best,score);
 if(score>=80&&m.badge<3){if(++m.meter===3){m.meter=0;m.badge++}}
 if(score<60)m.meter=0;
 saved.street.visits[i]=m
}
function setupStreet(){
 if(!saved.street){
  saved.street={xp:saved.stars*20,tickets:1,wear:[0,0,0,0,0],owned:[],visits:{}};
  (saved.story?.receipts||[]).forEach((v,k)=>loyal(storyList[k].guest,v.score))
 }
}
function rank(xp=saved.street.xp){return Math.min(titles.length-1,Math.floor(xp/350))}
function crowd(){return locals.filter(i=>visit(i).count)}
function regulars(){return locals.filter((i,n)=>n<rank()+5||visit(i).count)}
function planDay(slot=scheduleF()){
 let pool=regulars(),n=pool.length,shift=(saved.day-1)*2,ids=Array.from({length:5},(_,k)=>pool[(k+shift)%n]);
 let newcomer=pool.find(i=>!visit(i).count);if(newcomer!==undefined){let k=ids.indexOf(newcomer);if(k>0)[ids[0],ids[k]]=[ids[k],ids[0]];else ids[0]=newcomer}
 return menuF(ids.map((id,k)=>({guest:id,id:k===0||k===4?favorites[id]:(saved.day*3+k*5)%12,spice:(id+2)%3})),slot)
}
function cardMessage(j){if(storyMode==='tour'&&tour13.desk()?.ids)return '长桌宴 · '+j.number+' / 5';
 if(storyMode==='tour')return j.closer?'压轴 · 总分和手艺满 90 有奖':'寻味 · 第 '+j.number+' 碗';return j.closer?'压轴客 · 双倍小费':!visit(j.guest).count?'新街坊':visit(j.guest).badge?['','铜牌熟客','银牌熟客','金牌熟客'][visit(j.guest).badge]:'第 '+(visit(j.guest).count+1)+' 次来店'}
function noteOrder(j,score,stars,total,tip,assembly,cook,pat){
 let i=j.guest,a=visit(i),first=!a.count,badge=a.badge;
 let bill={...j.income,total,stars,score,tip,assembly,cook,pat,first,fly:j.bonus||0,dish:j.d.id,guest:i,ticket:score>=80?1:0};
 j.bill=bill;
 if(mode==='practice')return;
 if(j.story&&storyRecord().pages!==j.story.page-1)return;
 if(storyMode==='tour'&&tour13.desk().bills.length!==j.number-1)return;
 tour13.keep(j,bill);plate13.record(j,score);loyal(i,score);saved.street.xp+=score;saved.street.tickets+=bill.ticket;
 j.news=first?people[i]+'加入花车游行！':visit(i).badge>badge?'获得'+['','铜','银','金'][badge+1]+'牌！下次小费增加。':'熟客星　'+starsFor(i);
 if(j.story){let a=storyRecord();a.receipts.push(bill);a.pages++;if(a.pages%4===0)a.pending=a.pages}
 saved.cash+=total;saved.stars+=stars;persist()
}
function starsFor(i){let a=visit(i);return a.badge===3?'金牌常客':'★'.repeat(a.meter)+'☆'.repeat(3-a.meter)}
function outfitReward(){
 let options=[];for(let slot=0;slot<5;slot++)for(let n=2;n<4;n++)if(!hasWear(slot,n))options.push(slot*4+n);
 if(!options.length){saved.cash+=20;return '服饰已集齐　奖金 ¥20'}
 let k=options[Math.floor(Math.random()*options.length)];saved.street.owned.push(k);return '获得新衣　'+dresser[Math.floor(k/4)][k%4+1]
}
function hasWear(k,n){return n<2||saved.street.owned.includes(k*4+n)}
function hubOpen(kind='free',tab='ready',from='home'){
 hub={kind,from,tab:'',t:0,elapsed:0};costumeSlot=0;fitting=null;hubTab(tab)
}
function hubBack(){
 let h=hub;hub=null;booth=null;fitting=null;hideModal();
 if(h?.from==='pause'){render();pauseGame()}
 else if(h?.from==='report')nightMarket();
 else if(h?.from==='morning')morningCard(h.kind);
 else home()
}
function hubTab(tab){
 let h=hub;if(!h)return;
 let story=h.kind==='story',a=storyRecord(),st=saved.street;
 h.tab=tab;h.t=0;h.elapsed=0;h.paused=false;h.lastBeat=-1;h.last=-1;
 fitting=null;booth=null;toastEl.hidden=true;
 let tabs=[['ready','开档准备'],['wear','换装间'],['book','熟客册'],['parade','花车游行'],['shop','升级铺'],['game','绣球摊']];
 if(h.from==='pause')tabs=tabs.slice(1,5);
 if(h.from==='report'||h.from==='morning')tabs=tabs.slice(1);
 const html='<div class="plaza"><div class="townnav"><button class="go-back" onclick="hubBack()">‹ '+(h.from==='pause'?'暂停':h.from==='report'?'回夜市':h.from==='morning'?'回早市':'回首页')+'</button>'+tabs.map(([key,title])=>'<button class="tab-'+key+(tab===key?' chosen':'')+'" onclick="hubTab(\''+key+'\')">'+title+'</button>').join('')+'<span>¥ '+saved.cash+'</span></div><div id="plazaBody"></div></div>';
 showModal(html,true);overlay.dataset.exit='plaza';
 let box=$('plazaBody');
 if(tab==='ready'){
  let slot=a.pages%4,first=story?storyTicket(slot):planDay()[0],name=story?chapterPlan[a.chapter].name:lengthsF[scheduleF()],rnk=rank(),next=locals[rnk+5];
  let info=story?(4-slot)+' 碗故事单　·　按次序来店':planDay().length+' 碗粉　·　压轴客评分更严';
  box.innerHTML='<div class="vista">'+svg(1280,705,streetBack()+g(279,202,figure(2,1.22),1.02)+g(303,654,r(-195,-38,390,72,17,'#00796c',line,5)+word(0,10,'店员　小满',32,milk)))+'</div><div class="prep-board"><div class="day-title">第 '+saved.day+' 天　'+name+'</div><div class="xp">Lv.'+(rnk+1)+'　'+titles[rnk]+'<small>'+(rnk===6?'最高等级':st.xp%350+' / 350 分')+'</small></div><div class="meter"><i style="width:'+(rnk===6?100:st.xp%350/3.5)+'%"></i></div><div class="morning">'+(next!==undefined?'升到下一级，'+people[next]+'会来光顾自由营业。':'所有街坊都能来店。')+'</div><div class="preview-customer">'+face(first.guest,true)+'<div><small>第一位客人　·　'+cardMessage(first)+'</small><strong>'+people[first.guest]+'　'+recipes[first.id].name+'</strong>'+info+'</div></div><div class="plaza-buttons"><button class="button teal" onclick="hubTab(\'wear\')">给小满换装</button><button class="button gold" onclick="hubTab(\'parade\')">看游行</button><button class="button start-day" onclick="openShutters()">'+(story&&slot?'继续营业':'开灶备料')+' ▶</button></div></div>'
 }else if(tab==='wear'){fitting=st.wear.slice();drawCloset()}
 else if(tab==='book')customerBook(crowd()[0]??0);
 else if(tab==='shop')showTools();
 else if(tab==='parade'){
  h.roster=crowd();box.innerHTML='<div id="march"></div><div class="march-label">柳江花车游行</div><div class="march-bar"><span>'+(h.roster.length?'随行街坊　'+h.roster.length+' / 7　·　'+h.roster.map(i=>people[i]).join('、'):'桂姨和小满先出发！每招待一位新客，游行就多一位街坊。')+'</span><button class="button teal" id="paradePause" onclick="pauseMarch()">Ⅱ 暂停</button><button class="button gold" onclick="hubTab(\'wear\')">去换装</button></div>'
 }else if(tab==='game')startBooth(false);
 paintHub(performance.now())
}
function openShutters(){
 if(!hub||hub.from!=='home')return;
 let key=hub.kind;hub=null;fitting=null;dayPlan=planDay();startShift(key)
}

function pauseMarch(){hub.paused=!hub.paused;$('paradePause').textContent=hub.paused?'▶ 继续':'Ⅱ 暂停'}
function paintHub(time){
 let h=hub;if(!h)return;
 let dt=h.t?Math.min(.12,(time-h.t)/1000):0;h.t=time;if(h.paused||document.hidden)return;
 h.elapsed+=Math.max(0,dt);let t=h.elapsed;
 if(Math.floor(t*25)===h.last)return;h.last=Math.floor(t*25);
 if(h.tab==='parade'){
  $('march').innerHTML=svg(1280,706,march(t,h.roster));
  let beat=Math.floor(t*4);if(h.lastBeat!==beat){h.lastBeat=beat;
   let n=[62,0,66,69,71,69,66,0,64,66,69,71,74,0,69,0,71,74,76,74,71,69,66,0,64,66,64,0,62,0,0,0][beat%32];
   if(n)beep(440*2**((n-69)/12),.22);if(beat%2===0)beep(beat%4?164:99,.18)}
 }else if(h.tab==='game'&&booth){let step=t-booth.at;booth.at=t;paintGame(Math.min(.12,step))}
 else if(h.tab==='wear'&&$('mannequin'))$('mannequin').innerHTML=svg(400,571,g(195,151,figure(2,t,false,true),.99))
}
function costumePart(k,n){
 let c=pigment[k][n];
 let shapes=[n===0?cut('M-62 12Q-60 -42 -12 -44Q58 -49 62 12Z',c)+r(-66,6,151,25,10,'#ffbc37',line,4)+g(23,-11,bloom,.8):g(0,n===1?58:78,newHat(n),n===2?.8:1),
 cut('M-44 -47L-89 -14L-66 24L-47 12V50H47V12L66 24L89 -14L44 -47H22Q0 -12 -22 -47Z',c)+g(0,4,bloom,1.25),
 cut('M-30 -54H-20V-34H20V-54H30L52 54H-52Z',c)+g(0,2,bloom,1.1)+g(0,35,stitched('#18aa93'),.71),
 cut('M-48 -51H48L56 51H9L0 -5L-9 51H-56Z',c)+r(-47,-50,94,21,3,'#f7bf4c',line,4)+mark('M-39 -23l13 10M39 -23l-13 10',5,milk),
 cut('M-67 6L-15 -15L-10 -37H46V35H-69Z',c)+r(-75,26,126,16,4,milk,line,4)+mark('M-24 -10l8 11M-9 -17l8 11',5)+g(26,-5,bloom,.72)];
 return svg(208,136,g(104,68,shapes[k],1,-5))
}
function drawCloset(){
 let k=costumeSlot,n=fitting[k],st=saved.street,price=clothingCost[n],own=hasWear(k,n);
 $('plazaBody').innerHTML='<div class="fitting-room"><div id="mannequin">'+svg(400,571,g(195,151,figure(2,hub.elapsed),.99))+'</div><b>小满　·　'+(own?'已穿上':'试穿中')+'</b></div><div class="closet"><div class="closet-tabs">'+dresser.map((d,i)=>'<button class="'+(k===i?'picked':'')+'" onclick="wearSlot('+i+')">'+d[0]+'</button>').join('')+'</div><div class="rack">'+dresser[k].slice(1).map((v,m)=>'<button class="cloth '+(n===m?'picked':'')+'" onclick="tryWear('+m+')">'+costumePart(k,m)+'<b>'+v+'</b><small>'+(m===st.wear[k]?'穿戴中':hasWear(k,m)?'已拥有':'¥ '+clothingCost[m])+'</small></button>').join('')+'</div><div class="closet-action"><span>'+(own?'换装已保存，开档和游行都能穿。':'试穿不扣钱，绣球摊也能赢新衣。')+'</span>'+(own?'<button class="button gold" onclick="hubTab(\'parade\')">去游行</button>':'<button class="button buy-cloth" '+(saved.cash<price?'disabled':'')+' onclick="buyCloth()">'+(saved.cash<price?'还差 ¥'+(price-saved.cash):'买下穿上 ¥'+price)+'</button>')+'</div></div>'
}
function wearSlot(k){fitting=saved.street.wear.slice();costumeSlot=k;drawCloset()}
function tryWear(n){
 let k=costumeSlot;fitting[k]=n;
 if(hasWear(k,n)){saved.street.wear[k]=n;persist()}
 drawCloset();beep(580+80*n,.08)
}
function buyCloth(){
 let k=costumeSlot,n=fitting[k],p=clothingCost[n];if(hasWear(k,n)||saved.cash<p)return;
 saved.cash-=p;saved.street.owned.push(k*4+n);tryWear(n);document.querySelector('.townnav span').textContent='¥ '+saved.cash;metalTap()
}
function customerBook(i){
 let a=visit(i),allowed=regulars().includes(i);
 $('plazaBody').innerHTML='<div class="files"><h1>熟客册　'+crowd().length+' / 7</h1><div class="faces">'+locals.map((j,k)=>'<button class="'+(j===i?'picked':'')+'" onclick="customerBook('+j+')">'+face(j,!!visit(j).count)+ '<b>'+people[j]+'</b><small>'+(visit(j).count?'★ 已入队':regulars().includes(j)?'等候初见':'Lv.'+(k-3))+'</small></button>').join('')+'</div><p>每单满 80 分得一颗熟客星，集满三颗升牌。铜、银、金牌会增加小费。</p></div><div class="file">'+svg(360,382,g(178,106,figure(i,1.18),.65))+'<strong>'+people[i]+'　'+starsFor(i)+'</strong><span>'+(allowed?'常点　'+recipes[favorites[i]].name+' · '+spice[(i+2)%3]:'自由营业 Lv.'+(locals.indexOf(i)-3)+' 解锁')+'</span><span>来店 '+a.count+' 次　最高 '+a.best+' 分　'+['无牌','铜牌','银牌','金牌'][a.badge]+'</span></div>'
}
function showTools(){
 $('plazaBody').innerHTML='<div class="tools"><h1>开档添置</h1>'+upgrades.map(([n,d,p],i)=>'<div>'+navIcon([1,2,3][i])+'<strong>'+n+'<small>'+d+'</small></strong><button class="button gold" '+(upgrade(i)||p>saved.cash?'disabled':'')+' onclick="storeBuy('+i+')">'+(upgrade(i)?'已添置':'购买 ¥'+p)+'</button></div>').join('')+'</div>'
}
function storeBuy(i){if(upgrade(i)||saved.cash<upgrades[i][2])return;saved.upgrades.push(i);saved.cash-=upgrades[i][2];persist();hubTab('shop');metalTap()}


function startBooth(play,msg=''){
 let st=saved.street,box=$('plazaBody');
 if(play&&(booth||!st.tickets))return;
 if(!play){
  booth=null;box.innerHTML='<div class="booth-info">'+svg(350,380,g(170,168,silkBall(),2.3,-14)+g(34,238,dish(3),.6))+'<div><h1>接绣球</h1><strong>'+(msg||'接住 5 个，赢一件新衣！')+'</strong><p>左右移动鼠标或手指，用不锈钢盆接住绣球。<br>也能用方向键，漏掉 3 个就结束。<br>每张满 80 分的粉单送一张游玩券。</p><p>剩余游玩券　× '+st.tickets+'</p><button class="button gold launch" '+(!st.tickets?'disabled':'')+' onclick="startBooth(true)">用 1 张券开玩</button>　<button class="button teal" onclick="hubBack()">返回</button></div></div>';return
 }
 st.tickets--;persist();booth={at:hub.elapsed,x:640,y:30,tx:640,t:0,score:0,miss:0,ball:200+Math.random()*880,left:0,right:0};
 box.innerHTML='<div id="ballGame"></div>';let target=$('ballGame');
 target.onpointerdown=target.onpointermove=ev=>{let b=target.getBoundingClientRect();if(booth)booth.tx=1280*(ev.clientX-b.left)/b.width};
}
function paintGame(dt){
 let b=booth;if(!b)return;
 if(b.left||b.right)b.tx+=dt*(b.right-b.left)*940;
 b.tx=Math.max(105,Math.min(1175,b.tx));b.x+=(b.tx-b.x)*Math.min(dt*30,1);
 b.t+=dt;b.y+=dt*(310+38*b.score);
 if(b.y>514){
  if(Math.abs(b.x-b.ball)<121){b.score++;metalTap()}else{b.miss++;beep(200,.27)}
  if(b.score===5||b.miss===3){let win=b.score===5;let msg=win?outfitReward():'接住 '+b.score+' 个　再来一次吧！';persist();startBooth(false,msg);if(win){beep(640,.16);beep(960,.39,.14)}return}
  b.y=-18;b.ball=142+Math.random()*996
 }
 let basin=metal('empty',chrome)+cut('M-132 0Q-115 80 -87 81Q0 101 87 81Q115 80 132 0Z','url(#empty)')+e(0,2,132,36,'#a2b7c6',line,5)+e(0,2,124,30,'#6a828d',milk,5)+mark('M-105 48Q0 83 105 48',4,milk);
 $('ballGame').innerHTML=svg(1280,706,streetBack()+g(b.x,531,basin)+g(b.ball,b.y,silkBall(),1,15*sin(b.t*9))+g(640,57,r(-243,-34,486,68,18,milk,line,5)+word(0,10,'接住 '+b.score+' / 5　　 漏掉 '+b.miss+' / 3',28))+word(640,669,'左右移动，接住绣球！',29,line,milk,6))
}
for(let type of ['keydown','keyup'])addEventListener(type,ev=>{if(booth&&['ArrowLeft','ArrowRight'].includes(ev.key)){ev.preventDefault();booth[ev.key==='ArrowLeft'?'left':'right']=+(type==='keydown')}});
function finishShift(){
 if(storyMode==='tour'&&(!tour13.desk()||tour13.desk().bills.length!==dayPlan.length))return;
 let story=storyMode==='story';
 if(story){
  let a=storyRecord();if(a.pages!==(a.chapter+1)*4)return;
 }
 let bills=story?storyRecord().receipts.slice(-4):storyMode==='tour'?tour13.desk().bills:jobs.slice().sort((a,b)=>a.served-b.served).map(j=>j.bill);
 let total=k=>bills.reduce((sum,v)=>sum+(v[k]??(k==='tip'?Math.max(0,v.total-recipes[storyList[storyRecord().chapter*4+bills.indexOf(v)].id].price):k==='ticket'?0:v.score)),0);
 report={story,craftPay:bills.reduce((s,v)=>s+(v.earned||0),0),day:saved.day,score:total('score'),total:total('total'),tips:total('tip'),tickets:total('ticket'),n:bills.length,ratings:['pat','cook','assembly'].map(k=>Math.round(total(k)/bills.length))};
 if(story){let a=storyRecord();if(a.settled===a.pages)return;a.pending=0;a.settled=a.pages}
 saved.day++;
 dayEarn=dayStars=0;settleMarket(bills)
}

function afterReport(){let story=report.story;report=null;hideModal();if(story)storyEndShift();else{home();quick6()}}


// 柳江口骑楼，柜台和堂食区使用不同的透视层。
const stretch=(x,y,w,h,s)=>'<g transform="translate('+x+' '+y+') scale('+w+' '+h+')">'+s+'</g>';
const rim=(d,c,w=3)=>p(d,c,'#302128',w);
const gasBlue='#1375a8',jade6='#098a77',poppy='#d83e25',chalk='#fff6da';
function shadowTitle(x,y,txt,z,color=chalk,edge='#271a25',ang=0){
 return g(x,y,word(0,z*.1,txt,z,edge,edge,z*.19)+word(0,0,txt,z,color,edge,z*.12),1,ang)
}
function dinerKid(i,t,dir=-1,options={}){
 let {wave=false,talk=false,walk=false,pose='',happy=false}=options;
 const roll=sin(t*8+i), stride=walk?sin(t*10.4):0,pulse=sin(t*3+i),dy=walk?-10*Math.abs(stride):pulse*2.7;
 let [skin,h,shirt,trim,shade]=colors[i],pants=['#393250','#254263',tint(3),'#733264','#3f3c5f','#344968','#4e5a6e','#364461','#1c5051'][i];
 if(i===2)shirt=tint(1);
 const wide=[.85,1,.82,1.1,.89,1,1.04,.76,1][i],shoe=i===2?tint(4):trim;
 function sneaker(k){
  let raised=walk?Math.max(0,k*cos(t*10.4)):0,x=k*36+stride*39*k,y=352-raised*34;
  let boot=flip(r(-24,-29,53,37,10,shoe,line,3)+rim('M-55 16C-61 -10 -28 -29 -9 -22Q11 -21 27 -9L34 13Q-11 25 -55 16Z',shoe,3)+rim('M-56 11Q-17 16 33 9L34 18Q-12 29 -56 20Z',milk,3)+mark('M-43 0Q-32 -12 -24 -10',4,'#ffffffab')+mark('M-22 -19l9 7M-13 -23l8 8',3)+e(15,-8,5,5,shirt,line,2),dir>0?-1:1);
  let d='M'+(k*33)+' 200 Q'+(x+raised*18)+' 281 '+x+' '+(y-20),short=i===2&&outfit()[3]===2;
  return mark(d,62)+mark(d,55,short?skin:pants)+mark('M'+(k*33)+' 203L'+x+' '+(short?259:y-45),62)+mark('M'+(k*33)+' 202L'+x+' '+(short?256:y-47),55,pants)+g(x,y-4,boot,1.16,-k*stride*13);
 }
 function sleeve(k){
  let raised=wave&&k===1,ext=pose==='offer'&&k===1,x=k*(83*wide+5)-stride*31*k+3*sin(t*3+i),y=216+5*pulse-17*k*stride;
  if(raised){let w=walk?ease(t,.18,.78):1;x=mix(x,110+6*roll,w);y=mix(y,54+9*pulse,w)}
  if(!walk&&!raised&&!ext&&pose!=='sit'&&k===1&&[1,4,6].includes(i)){
   let z=hold((t*.92+i*.18)%5.3,1.08,1.5,1.88,2.27);
   x=mix(x,61,z);y=mix(y,25,z)
  }
  if(pose==='sit'){x=k*54*wide;y=172+5*pulse}
  if(ext){x=138;y=146+3*pulse}
  let cx=k*96*wide,cy=raised?150:ext?183:163,bx=56*k*wide;
  let d='M'+bx+' 102 Q'+cx+' '+cy+' '+x+' '+y;
  return mark(d,26)+mark(d,19,skin)+g(bx,99,r(-18,-15,38,57,13,shirt,line,3.6)+r(-18,23,38,9,3,trim,line,2.3),1,Math.atan2(cy-102,cx-bx)*57.296-90)+g(x,y,hand(i,raised?'wave':ext?'thumb':'grip'),.96,raised?roll*24:12*k)
 }
 let body=stretch(0,-3,.83*wide,.91,torso(i))+mark('M'+(-70*wide)+' 211Q0 222 '+70*wide+' 211',4);
 let head=portrait(i,{t,look:dir*(.79+.18*sin(2.4*t+i)),down:pose==='sit'?.38+.6*sin(t*1.7+i):0,brow:wave?2.4:0,blink:(t+.71*i)%3.3>3.14,eyes:options.disappointed?'sad':happy?'joy':'open',mouth:options.disappointed?'sad':talk?'talk':happy||wave?'big':'smile',talk:.5+.4*sin(t*19)+.1*cos(t*9),angle:dir});
 let neck=mark('M0 44L0 73',29)+mark('M0 44L0 73',22,skin);
 return (pose==='sit'?'':e(0,376,114,15,'#21142b40')+sneaker(dir)+sneaker(-dir))+g(0,dy,sleeve(dir)+body+neck+sleeve(-dir)+g(dir*8+stride*4,2+2*sin(t*4),head,1.10,dir*4+pulse*3+stride*5))
}
function adBoard(x,y,w,h,c1,c2,a,title,sub,dishId){
 let panel=r(-w/2,-h/2,w,h,3,'#45262840')+r(-w/2-3,-h/2-4,w,h,2,'#fff6df','#533441',2)+r(-w/2+2,-h/2+1,w-10,h-11,1,c1);
 let art=dishId>=0?g(-w*.42,-h*.17,dish(dishId),w/565):dishId===-1?g(0,0,silkBall(),.77,-13):g(-5,5,food('黄瓜丝')+g(2,4,food('锅烧'),.76),.94,-8);
 return g(x,y,panel+g(-3,-6,art)+word(-3,-h/2+32,title,Math.min(30,(w-16)/title.length),c2)+r(-w/2+6,h/2-34,w-18,22,1,c2)+word(-3,h/2-17,sub,15,c1),1,a)
}
function circularFan(){
 return p('M-17 31L-27 81H26L15 30','#427171','#444244',4)+e(0,0,67,67,'#b6d1c5','#343436',5)+e(0,0,59,59,'#a8baaf','#3c6762',4)+'<g class="vent6">'+rep(3,i=>g(0,0,rim('M-6 3Q-57 -51 4 -53C38 -54 44 -20 9 1Z','#418886',2),1,i*120))+'</g>'+rep(19,i=>g(0,0,mark('M0 0L0 -63',1.6,'#e4eddd'),1,i*360/19))+e(0,0,38,38,'none','#fcfbee',2)+e(0,0,13,13,'#eae7ce','#395758',3)
}
function diningRoom(){
 return cache('dining6'+(saved.wallArt||[]).join('-'),()=>{
 let floor=grad('floor6','#584748','#be9580')+r(0,422,1280,314,0,'url(#floor6)');
 let xx=(k,y)=>820+(k-11)*(.55*y-153);
 for(let j=0;j<6;j++){
  let ya=422+29*j+4.4*j*j,yb=422+29*(j+1)+4.4*(j+1)**2;
  floor+=rep(24,k=>p('M'+xx(k,ya)+' '+ya+'L'+xx(k+1,ya)+' '+ya+' '+xx(k+1,yb)+' '+yb+' '+xx(k,yb)+' '+yb+'Z',(k+j)%2?'#536265':'#7d8582','#444e50',1.7))
 }
 let wall=grad('plaster','#d5b389','#fff5cc')+r(0,0,1280,445,0,'url(#plaster)')+r(0,302,1280,137,0,'#50766e')+rep(37,i=>r(i*36,313,32,118,2,'#659789','#416359',2))+r(0,298,1280,17,2,'#83442b','#522d23',3)+r(0,301,1280,3,0,'#ffc47a')+r(0,422,1280,19,2,'#764232',line,3);
 let win=r(664,62,374,229,7,'#713d2a',line,4)+r(673,70,356,210,5,'#e69b53')+svg(1280,720,'<defs><clipPath id="glimpse">'+r(681,76,341,196,1,'white')+'</clipPath></defs><g clip-path="url(#glimpse)">'+g(526,24,menuStage,.535)+p('M760 60L696 280H731L795 60M808 60L742 280H756L822 60M960 60L885 280H925L1000 60','#ffffff3d')+'</g>')+rep(2,i=>r(790+i*114,76,10,197,1,'#7e462c','#4d3023',2))+r(648,273,403,17,3,'#c58149','#542d1c',3)+rep(11,i=>g(697+i*31,0,rim('M-16 62H16V105Q0 121 -16 105Z',i%2?'#e24927':'#f9e5b3',1.9)));
 let deco=posterArt(0)+posterArt(1)+g(385,216,circularFan(),.76,-10)+g(1245,150,silkBall(),.85,8)+g(858,52,mark('M0 -80V0',4)+silkBall(),.74);
 let bench=x=>g(x,370,r(-134,-27,268,106,23,'#b02f25','#552a23',5)+r(-124,-17,248,54,13,'#e45432','#8c3528',3)+rep(5,k=>e(k*47-94,9,5,5,'#a42b29'))+r(-131,57,262,31,8,'#ef693d','#642620',4)+r(-123,88,246,22,6,'#6f3822',line,3)+rep(2,i=>r(-114+210*i,104,19,17,5,line))+r(-33,40,66,86,7,'#91998d',line,4)+e(0,122,64,10,'#778183',line,3));
 let hatch=grad('night6','#213d4b','#547984')+p('M0 0H361V365L0 642Z','#1d716e','#343339',5)+p('M0 108L315 176V346L0 566Z','url(#night6)','#183338',10)+rep(9,k=>p('M'+k*42+' 0v132l-42 -11V0Z',k%2?'#e83820':'#ffe8b2','#482628',2))+g(0,20,'<g transform="skewY(11)">'+r(-27,15,369,99,5,'#a33120','#48252a',6)+r(-18,22,352,85,4,'none','#ffd064',4)+word(167,83,'桂 姨 粉 铺',50,'#fff6c0','#80251a',4,'KaiTi,serif')+'</g>')+r(312,155,19,220,3,'#77331c',line,4);
 return floor+wall+win+deco+bench(768)+bench(1112)+hatch
 })
}
function jar6(){
 return e(0,55,52,9,'#18473470')+r(-40,-38,80,92,17,'#b1e2dfad','#344044',3)+e(0,47,34,8,'#93aaaa')+rep(11,i=>g(i*24%51-25,39-2.1*i,e(0,0,10,6,'#ffc531','#94581e',2),1,i*35))+r(-36,-12,72,30,2,'#fffadc','#776e49',2)+word(0,11,'小费',22)+mark('M-29 -26V-17M-29 22v11',6,'#ffffffba')+r(-43,-45,86,14,6,'#d1efec','#454747',3)+e(0,-44,42,7,'#268679','#3b5359',3)+e(0,-44,34,4,'#244043')
}
function barFront(){
 return p('M0 614L400 380H460V457L205 741H0Z','#247c74','#293436',5)+rep(5,k=>p('M'+(k*42+207)+' 748l286 -322v15l-286 322Z','#14423e55'))+rim('M-25 604L448 377L461 414L171 741H-26Z','#904127',5)+rim('M-28 524L299 362L460 385L155 734H-25Z','#55b6a4',5)+rim('M-14 527L298 364L458 385L433 412L297 394L-14 567Z','#97ded0',2)+mark('M138 736L442 392',7,'#def6c6')+g(316,366,r(-58,-8,124,48,8,'#51676b',line,4)+r(-53,-6,113,25,5,'#b4c6bc',line,3)+rim('M-56 -7L-39 -75H40L62 -4Z','#9eaaa3',4)+r(-34,-67,71,28,3,'#233c37',line,3)+word(1,-46,'¥ '+saved.cash,16,'#aaff89')+rep(6,i=>r(-42+i*15,-31,10,14,2,i===5?poppy:milk,line,1.4)),.92,5)+g(219,467,jar6(),.93,4)+g(60,484,toolRack,.49,8)
}
function booth6(x,customers,t){
 let packed=customers.length>2, s=packed?.405:.51;
 let guests='', tags='';
 customers.forEach((j,n)=>{
  let px=(n-(customers.length-1)*.5)*(packed?82:109);
  guests+=g(px,packed?-52:-66,dinerKid(j.guest,t+n*.3,n%2?-1:1,{pose:'sit',happy:j.status==='serve'}),s);
  tags+=g(px,25,rim('M-26 6L-17 -24H20L27 6Z','#9b7550',2)+rim('M-26 6L-17 -24H22L15 6Z',chalk,2)+word(-4,-2,'#'+j.number,18));
 });
 let counter=r(-116,29,232,27,10,'#90482c','#522324',4)+rim('M-111 34L-89 7H89L111 34Z','#edb569',3);
 return g(x,370,guests+counter+(customers.length?tags:g(-43,-63,toolRack,.28)))
}
function shopPeople(now){
 const root=$('patrons6');if(!root)return;
 const k=Math.floor(now/42);if(k===+root.dataset.tick)return;root.dataset.tick=k;
 let t=now*.001,wait=jobs.filter(j=>!j.done&&j.status==='wait'),seated=jobs.filter(j=>!j.done&&j.status!=='wait');
 let group=booth6(1112,seated.slice(0,2),t)+booth6(768,seated.slice(2),t);
 let lineUp=wait.slice().reverse().map((j,k)=>{
  let i=wait.length-1-k,start=Math.max(0,clock-j.arrived),q=ease(start,.04,1.36);
  let x=513+i*(wait.length<=3?190:wait.length===4?172:155)+(1-q)*752,y=375-i*8;
  return g(x,y,dinerKid(j.guest,start+i*.71,-1,{walk:q<1,wave:!i&&start<2.65&&wait.length<=3}),.89-i*.037)
 }).join('');
 let worker=g(119,311,dinerKid(2,t,1,{pose:'offer',talk:!!wait.length&&t%4<1.25}),1.01);
 root.innerHTML=group+worker+barFront()+lineUp
}
function orderScreen(){
 let waiting=jobs.filter(j=>!j.done&&j.status==='wait'),j=waiting[0];
 let sign=g(1121,657,r(-109,-44,218,88,5,'#543122',line,4)+r(-102,-38,204,76,5,arrivals>=goal?'#aa2219':'#087969','#fff4c2',4)+word(0,13,arrivals>=goal?'今日满单':'营业中',36,milk),.96,-5);
 return '<div class="lobby6">'+svg(1280,720,diningRoom()+'<g id="patrons6"></g>'+sign)+'</div>'+(j?'<button class="call6" onclick="writeOrder()" aria-label="给'+people[j.guest]+'点单">点 单<small>'+people[j.guest]+(j.closer?' · 压轴客':' · '+speech7[j.guest][0])+'</small></button>':'<button class="noWait6" onclick="selectJob(current.uid)">继续做第 '+current.number+' 单　▶</button>')
}



function lamp6(x,color){
 return g(x,0,grad('cone'+x,'#fffad5b7','#fffad500')+p('M-38 91H38L194 580H-194Z','url(#cone'+x+')')+r(-7,-7,14,78,3,'#353945',line,3)+rim('M-59 98L-28 38H28L59 98Z',color,4)+e(0,98,59,12,'#feedbe',line,4)+e(0,101,37,9,'#fffdf1'))
}
function kitchenArt(hot){
 return cache(hot?'stove6':'assembly6',()=>{
 let bg=grad('wall6',hot?'#ab441c':'#06406a',hot?'#ffb859':'#60c5e1')+r(0,0,1280,740,0,'url(#wall6)')+rep(8,k=>g(0,k*61,rep(12,n=>r(n*122-(k%2)*61,0,121,60,4,'none','#fff1d439',2)+r(n*122+3-(k%2)*61,3,114,4,2,'#fffef025'))))+lamp6(357,hot?'#d44522':'#00829e')+lamp6(846,hot?'#d44522':'#00829e');
 let tabletop=grad('work6',hot?'#787982':'#8c9fac',hot?'#c3c1b5':'#ecf1ed')+r(0,hot?230:376,1280,520,0,'url(#work6)',line,5)+r(0,hot?215:366,1280,25,2,'#485361',line,4)+r(0,hot?218:369,1280,7,1,'#ccdce4')+rep(22,k=>r((k*137)%1220,498+(k*29)%221,25+k%11,2,1,'#ffffff3a'));
 if(hot){
 let stove=grad('burn6','#dce4e7','#93999a')+p('M264 257H907L1040 652H149Z','url(#burn6)','#424346',6)+p('M149 652H1040V739H149Z','#636571','#393337',5)+mark('M171 664H1020',6,'#929ea8')+rep(4,k=>r(188+k*194,675,136,26,12,'#222934',line,3)+r(195+k*194,678,119,6,3,'#484752'))+g(589,456,e(0,29,251,117,'#393d47',line,6)+e(0,13,231,105,'#141922',line,5)+rep(9,k=>g(211*cos(k*.698),85*sin(k*.698)+15,r(-33,-13,66,26,6,'#50545c',line,4),1,k*40)));
 return bg+tabletop+stove
 }
 let platter=e(622,575,358,129,'#20252c44')+r(283,396,691,274,78,'#6e2823',line,6)+r(283,378,691,274,78,'#c33b25',line,5)+r(298,392,661,240,73,'#e65b36','#ffac46',5)+r(310,406,637,216,66,'#af3424','#812619',5)+p('M300 419H943L923 610H322Z','#fff6d9','#80332d',3)+rep(17,i=>g(i*35+343,590,r(-9,-9,18,18,1,i%2?'#db6852':'#f9dca0'),1,45));
 let shelf=grad('rack6','#f0f9ff','#8a989f')+r(288,246,718,31,4,'url(#rack6)',line,4)+r(300,281,694,6,2,'#174e7477')+rep(2,k=>p('M'+(314+k*648)+' 279v29l46 -29Z','#3e5870',line,3));
 return bg+tabletop+shelf+platter
 })
}
function steelPan(n){
 return svg(202,116,grad('pan6','#d8e7ec','#83919e')+r(3,8,195,103,15,'#4b525b',line,3)+r(3,2,195,100,15,'url(#pan6)',line,3)+r(15,13,171,74,15,'#586675','#d4e4e9',4)+rep(4,k=>g(57+83*(k%2),35+30*Math.floor(k/2),food(n),.98,k%2?6:-7))+r(14,87,174,23,4,'#f8ead1',line,1.8)+word(100,105,n,18))
}
function barItem(n,kind,key,idle=false){
 if(stock8[n])return '';let sauce=liquids.includes(n)||spice.includes(n);
 return '<button class="supply6 '+(kind==='base'?'mini-chip':'ingredient-chip')+(sauce?' sauce6':'')+'" '+(idle?'disabled':'onpointerdown="beginDrag(event,\''+kind+'\',\''+key+'\')"')+' aria-label="拖动'+n+'">'+(sauce?traySauce8(n):steelPan(n))+'</button>'
}
function board6(side,items){
 return '<div class="goods6 '+side+'">'+items.join('')+'</div>'
}
function cookingNeighbor(j,k){
 let label=j?'#'+code6(j.number)+' '+j.d.name:'空 灶',live=j?.heatStart!=null;
 let ring=e(103,62,97,48,'#373942','#151b24',4)+e(103,58,79,33,'#19181d','#656b79',7)+rep(4,k=>g(102+80*cos(k*1.57),58+36*sin(k*1.57),r(-17,-7,34,14,3,'#677585',line,3),1,k*90));
 return '<button class="sidepot6 sp'+k+'" '+(j?'onclick="selectJob(\''+j.uid+'\')"':'disabled')+'>'+svg(212,146,g(0,18,ring)+(j?g(0,-1,bare(potGraphic(j)),.46):''))+'<span>'+label+'</span>'+(live?'<meter class="meter6" data-heat="'+j.uid+'" min="0" max="100" value="'+heatPosition(j)+'"></meter>':'')+'</button>'
}
function kitchen6(j){
 let step=j.d.steps[j.currentRecipeStep],holdItems=j.baseItems,task=step.t,pick=task==='pick',heat=task==='heat';
 let rest=jobs.filter(v=>v!==j&&inStation(v,'cook')).sort((a,b)=>(a.heatStart??1e6)-(b.heatStart??1e6));
 let bins=hotRack6(j,holdItems,pick);
 let msg=pick?'拖入锅里　'+holdItems.filter(n=>!j.basePlaced.includes(n)).join('、'):heat?(holdsHeat()?'绿区保温　':'看准绿区　')+step.act:step.title+'　'+step.act;
 let stove=heat?'<div class="heatbar '+(upgrade(0)?'easy':'')+'"><i class="needle" style="left:'+heatPosition(j)+'%"></i></div><button class="heatAction gloss6 flame6" onclick="finishHeat()">'+step.act+'</button>':task==='move'?craftPanel(step):'';
 return '<div class="bench-scenery">'+svg(1280,720,kitchenArt(true))+'</div>'+cookingNeighbor(rest[0],0)+(potFor8(j.d.id)&&!rest[1]?rearPot8(j,784,148,.34):cookingNeighbor(rest[1],1))+(choppingF(j)?'<div class="chopStationF">'+cutArtF(j)+'</div>':board6('hotrack6',bins))+renderPot6(j)+'<div class="cmd6">'+msg+'</div>'+stove
}
function dress6(j){
 let step=j.d.steps[j.currentRecipeStep],done=j.status==='serve',mix=step?.t==='move',last=j.lastDrop||'';j.lastDrop='';
 let all=j.placed.concat(j.buildLeft).sort((a,b)=>a.step-b.step||a.key.localeCompare(b.key)),items=[],sauces=[];
 all.forEach(v=>(liquids.includes(v.name)?sauces:items).push(barItem(v.name,'build',v.key,!j.buildLeft.includes(v))));
 let season=!done&&step?.t==='spice';
 let spiceBar=spice.map((n,k)=>barItem(n,'spice',k,!season));
 let text=done?(j.plate13?.money?'摆盘 +¥'+j.plate13.money+'　夹单出餐 ▶':'拖粉单到票夹　▶'):mix?step.title+'　'+step.act:season?'调辣　'+spice[j.spice]:'下一样　'+j.buildLeft[0]?.name;
 let holder='<button class="clamp6" id="finish6" onclick="serveOrder()" '+(done?'':'disabled')+' aria-label="出餐">'+svg(220,178,e(106,154,100,20,'#181b3159')+r(87,63,36,92,6,'#81868b',line,4)+e(105,147,76,18,'#adbabc',line,4)+r(17,12,181,115,10,'#4c5360',line,4)+r(25,20,165,99,8,done?'#39a438':'#696e78','#f2e7da',3)+word(108,68,done?'夹 单':'票 夹',32,'white',line,3)+word(108,103,done?'出餐 ▶':'# '+code6(j.number),24,'white')+r(64,2,89,28,4,'#faba37',line,4))+'</button>';
 return '<div class="bench-scenery">'+svg(1280,720,kitchenArt(false))+'</div>'+rearPot8(j,728,102,.318)+board6('coldrack6',items)+'<div class="sauces6">'+sauces.join('')+spiceBar.join('')+'</div><div class="build-bowl '+(done?'final6':'')+'" id="bowlTarget">'+bowl(j.d.id,bowlContents(j),false,done?j.spiceChoice:0,last,j.scatter||{})+([5,10].includes(j.d.id)?'':'<div class="steam-line"><i></i><i></i><i></i></div>')+'</div>'+holder+(mix?craftPanel(step):'')+plate13.panel(j)+'<div class="cmd6">'+text+'</div>'
}
function misplaced6(ev,j,name){
 let b=$('bowlTarget').getBoundingClientRect(),u=(ev.clientX-b.left)/b.width,v=(ev.clientY-b.top)/b.height;
 if(liquids.includes(name)){
  j.pour=name;return
 }
 if(Math.abs(u-.5)<.072&&Math.abs(v-.5)<.09)return;
 j.scatter??={};
 let ang=Math.atan2((v-.39)*2,u-.5),rad=Math.min(1,Math.hypot((v-.39)*2.5,(u-.5)*2));
 j.scatter[name]=[230+136*rad*cos(ang),124+49*rad*sin(ang)]
}
function pour6(j){
 if(!j.pour)return;
 let el=$('bowlTarget');if(!el)return;
 let spout=document.createElement('div');spout.className='pour6';let c=liquidHue8(j.pour);
 spout.innerHTML=svg(211,284,mark('M101 92V240',10,c)+mark('M99 129V232',2,'#ffd574')+g(99,83,spoon8(c,true,true),.76,28));el.append(spout);j.pour='';setTimeout(()=>spout.remove(),585)
}
function stackSteel(){
 return svg(228,200,metal('steels6',chrome)+e(114,175,101,18,'#33363d61')+rep(4,i=>g(114,118-23*i,rim('M-98 0Q-88 54 -64 57Q0 73 64 57Q88 54 98 0Z','url(#steels6)',3)+mark('M-80 38Q0 69 80 38',3,'#fbffff')+e(0,0,101,38,'url(#steels6)',line,3)+e(0,0,96,35,'#59737f','#fff9de',2)+e(0,4,87,28,'#90aab6')+e(0,14,67,17,'#bed0d6')))+bright(188,39,.54,7))
}
function hotRack6(j,names,pick){
 const reserve=['泡软干榨粉','鲜切粉','米浆','发酵粉团','鲜圆粉','细米粉','凉米粉','熟米粉'],choices=names.slice();
 for(let i=0;i<reserve.length&&choices.length<4;i++){
  let n=reserve[(j.d.id+i)%reserve.length];
  if(!choices.includes(n))choices.push(n)
 }
 let start=j.d.id%4;
 return choices.slice(start).concat(choices.slice(0,start)).map(n=>{
  let k=names.indexOf(n);
  return barItem(n,k<0?'other':'base',k<0?n:k,!pick||j.basePlaced.includes(n))
 })
}
function renderPot6(j){
 let heat=j.d.steps[j.currentRecipeStep]?.t==='heat';
 let canScoop=heat&&!/三鲜|煮透/.test(j.d.steps[j.currentRecipeStep].title)&&/捞|冒|滚水|煮粉|烫热|烫软/.test(j.d.steps[j.currentRecipeStep].title+j.d.steps[j.currentRecipeStep].act);
 let layer='<div class="stack6" id="stack6">'+stackSteel()+(canScoop?'<strong>拖到这里滤水</strong>':'')+'</div>';
 let tool=canScoop?'<div class="scoop6" role="img" aria-label="拖动漏勺到钢盆">'+svg(460,320,g(230,135,skimmer,.72))+'</div>':'';
 return '<div class="pot-zone" id="potZone">'+potGraphic(j)+(heat?'<div class="steam6">'+svg(460,320,rep(6,k=>'<g class="vapor6" style="animation-delay:-'+(k*.39)+'s">'+mark('M'+(101+k*50)+' 62q-19 -16 0 -41t0 -50',7,'#fff9dc')+'</g>'))+'</div>':'')+tool+'</div>'+layer
}
function bindScoop6(){
 let tool=document.querySelector('.scoop6');
 if(!tool)return;
 let start;
 tool.onpointerdown=ev=>{
  if(ev.button>0||drag||modal||slipDrag)return;
  ev.preventDefault();tool.setPointerCapture(ev.pointerId);
  start=[ev.clientX,ev.clientY,app.getBoundingClientRect().width/1280];tool.classList.add('scooping6');
  drag={kind:'lift'}
 };
 tool.onpointermove=ev=>{
  if(!start)return;
  let [x,y,z]=start,dx=(ev.clientX-x)/z,dy=(ev.clientY-y)/z;
  tool.style.transform='translate('+dx+'px,'+dy+'px) rotate('+Math.min(18,dx/27)+'deg)';
  $('stack6').classList.toggle('over6',ev.clientX>$('stack6').getBoundingClientRect().left-50)
 };
 function reset(){
  if(!start)return;start=null;drag=null;tool.style.transform='';tool.classList.remove('scooping6');$('stack6')?.classList.remove('over6')
 }
 tool.onpointercancel=reset;
 tool.onpointerup=ev=>{
  if(!start)return;
  let box=$('stack6').getBoundingClientRect(),hot=ev.clientX>=box.left-50&&ev.clientY>box.top-135&&ev.clientY<=box.bottom+34;
  reset();if(hot){metalTap();finishHeat()}else toast('把漏勺拖到右下角的钢盆，也可以点起锅按钮。')
 }
}


const code6=n=>String(n).padStart(2,'0');
const inStation=(j,st)=>!j.done&&(st==='order'?j.status==='wait':st==='build'?['build','serve'].includes(j.status):j.status===st);
const orderHook=()=>'<div class="pin6"><i></i><b>挂单</b></div>';
function slipRows(j,mini=false,upto=99){
 return j.d.steps.map((s,k)=>{
  let txt=s.t==='spice'?spice[j.spice]:s.title;
  let item=s.t==='pick'?s.items.map(n=>servingIcon(n)).join(''):s.t==='spice'?servingIcon(txt):s.t==='heat'?navIcon(1):'<b>'+s.act+'</b>';
  return '<div class="rule6 '+(k>=upto?'blank6':j.doneSteps[k]?'done6':k===j.currentRecipeStep?'focus6':'')+'"><span>'+item+'</span>'+(mini?'':'<em>'+txt+'</em>')+'</div>'
 }).join('')
}
function fullSlip(j,upto=99){
 return '<div class="paper6" data-job="'+j.uid+'"><i class="hole6"></i><div class="serial6"><strong>'+code6(j.number)+'</strong><b>'+j.d.name+'</b></div>'+slipRows(j,false,upto)+'<div class="foot6">'+people[j.guest]+'　<span class="ticket-pat">'+Math.ceil(j.pat)+'</span>%</div></div>'
}
function tabMarkup(){
 let active=station==='serve'?'build':station;
 return '<div class="edge6"><button class="oval6" onclick="pauseGame()">菜单</button><b>'+(mode==='practice'?'练习':(storyMode==='story'?'剧情':storyMode==='tour'?'寻味':'营业')+' · 第 '+(storyMode==='story'?storyRecord().chapter+1:saved.day)+' 天')+'</b></div><div class="three6">'+['order','cook','build'].map((st,i)=>{
 let num=jobs.filter(j=>inStation(j,st)).length;
 return '<button class="st6 '+(st===active?'lit6':'')+'" data-st="'+st+'" onclick="goStation(\''+st+'\')">'+navIcon(i)+'<b>'+['接单','开火','加料'][i]+'</b>'+(num?'<i>'+num+'</i>':'')+'</button>'
 }).join('')+'</div><div class="edge6"><b class="money6">¥ '+saved.cash+'</b><button class="oval6 book6" onclick="openBook()" aria-label="米粉谱">'+icon('book')+'</button><button class="oval6" onclick="toggleSound()" aria-label="切换声音">'+icon(saved.sound?'sound':'mute')+'</button><button class="oval6" onclick="pauseGame()" aria-label="暂停游戏">'+icon('pause')+'</button></div>'
}
function rail6(){
 let open=jobs.filter(j=>!j.done&&j.status!=='wait').sort((a,b)=>(a.slot||a.number)-(b.slot||b.number));
 return '<div class="track6"></div><div class="rail6">'+open.map(j=>'<button class="stub6 '+(current===j&&station!=='order'?'chosen6 ':'')+(j.heatStart!=null?'warming6':'')+'" data-uid="'+j.uid+'" aria-label="粉单'+j.number+' '+people[j.guest]+' '+j.d.name+'"><span class="stub-code">'+code6(j.number)+'</span>'+slipRows(j,true)+'<span class="qstatus">'+statusLabel(j)+'</span></button>').join('')+'</div>'+(station==='order'?orderHook():fullSlip(current))
}
function paintRail(){
 $('header').innerHTML=rail6();nav.innerHTML=tabMarkup();
 document.querySelectorAll('.stub6,.paper6').forEach(el=>el.onpointerdown=e=>grabSlip(e,el))
}
let slipDrag=null;
function grabSlip(ev,el){
 if(modal||drag||slipDrag||action8||ev.button>0)return;
 ev.preventDefault();let id=el.dataset.uid||el.dataset.job,j=jobs.find(v=>v.uid===id);
 if(!j)return;
 slipDrag={el,id,j,x:ev.clientX,y:ev.clientY,pid:ev.pointerId};
 window.addEventListener('pointermove',slideSlip);window.addEventListener('pointerup',releaseSlip)
}
function slideSlip(ev){
 let d=slipDrag;if(!d||ev.pointerId!==d.pid)return;
 if(!d.copy&&Math.hypot(ev.clientX-d.x,ev.clientY-d.y)<6)return;
 if(!d.copy){
  d.copy=document.createElement('div');d.copy.className='carried6';d.copy.innerHTML=fullSlip(d.j);app.append(d.copy);d.el.style.opacity='.46'
 }
 let b=app.getBoundingClientRect(),z=b.width/1280;
 d.copy.style.transform='translate('+((ev.clientX-b.left)/z-67)+'px,'+((ev.clientY-b.top)/z-82)+'px) rotate(-7deg) scale(.66)';
 let tray=$('finish6');if(tray)tray.classList.toggle('litDrop',!!document.elementFromPoint(ev.clientX,ev.clientY)?.closest('#finish6,.final6'))
}
function resetSlip(){
 if(!slipDrag)return;slipDrag.el.style.opacity='';slipDrag.copy?.remove();slipDrag=null;
 $('finish6')?.classList.remove('litDrop');window.removeEventListener('pointermove',slideSlip);window.removeEventListener('pointerup',releaseSlip)
}
window.addEventListener('pointercancel',resetSlip);
function releaseSlip(ev){
 let d=slipDrag;if(!d||ev.pointerId!==d.pid)return;
 let target=document.elementFromPoint(ev.clientX,ev.clientY),other=target?.closest('.stub6');
 resetSlip();if(modal)return;
 if(d.copy&&station==='serve'&&target?.closest('#finish6,.final6')){
  if(d.j!==current){beep(226,.18);toast('这盆是 '+code6(current.number)+' 号的，再看看票号。');return}
  serveOrder();return
 }
 if(other&&other.dataset.uid!==d.id&&d.copy){
  let j=jobs.find(v=>v.uid===other.dataset.uid);
  [j.slot,d.j.slot]=[d.j.slot||d.j.number,j.slot||j.number];paintRail();metalTap();return
 }
 if(d.el.dataset.uid||d.copy&&target?.closest('.pin6'))selectJob(d.id);
 else if(station==='serve')toast('按住粉单，把它拖到托盘的票夹上。')
}
function goStation(st){
 if(modal||drag||slipDrag||action8)return;
 let j=inStation(current,st)?current:jobs.find(x=>inStation(x,st));
 if(st==='order'){
  station='order';if(j)current=j;render();beep(540,.1);return
 }
 if(!j){toast(st==='cook'?'有新客时先去接单。':'粉出锅后，就能来这里加料。');return}
 selectJob(j.uid)
}
function advanceArrival(){
 if(storyMode!=='free'||mode!=='day'||arrivals>=goal||jobs.filter(j=>!j.done).length>=pace().limit)return;
 newArrival();beep(787,.18);beep(1052,.16,.13);nextArrival=clock+pace().interval;
 if(station==='order'){current=jobs.find(j=>inStation(j,'order'));render()}
 else{nav.innerHTML=tabMarkup();toast('有客人进店了！')}
}
function render(){
 if(mode==='prep'){renderDawn9();return}
 if(mode==='home'){renderHome();return}
 app.classList.remove('at-home');app.classList.toggle('story-shift',storyMode==='story');
 if(!current||current.done)current=jobs.find(j=>!j.done);
 if(!current)return;
 let brew=mode8(current);paintRail();let old=area.dataset.station;
 let displayStation=brew||(station==='serve'?'build':station);area.dataset.station=displayStation;
 area.innerHTML='<main class="stage-main zone6 '+(old!==displayStation?'wipe6':'')+'">'+(brew?potPage8(current,brew):station==='order'?orderScreen():station==='cook'?kitchen6(current):dress6(current))+'</main>';
 if(station==='order')shopPeople(performance.now());
 bindScoop6();paint8(true);lastFrame=performance.now();
 if(!brew&&!modal&&station===current.status&&current.d.steps[current.currentRecipeStep]?.t==='move')craft13.open()
}
function writeOrder(){
 if(modal||slipDrag)return;
 let j=jobs.find(x=>inStation(x,'order'));if(!j)return;
 current=j;modal='writing';lockScene(true);toastEl.hidden=true;
 const pane=document.createElement('div');pane.className='dictate6';app.append(pane);
 const steps=j.d.steps,guestId=j.guest,line1=people[guestId],name=j.d.name;
 const speech=ask7(j);
 let begin=performance.now(),last=-1,lastTick=-1,delay=Math.max(j.story?6:pace().talk,read7(speech).length*.17),rate=j.story?tempos[0].step:pace().step;
 let paused=false,at=0;
 const backdrop=grad('back6','#fae4b0','#fafffb')+r(0,0,1280,730,0,'url(#back6)')+opacity(.27,g(-117,-71,diningRoom(),1.2))+rim('M0 460H1280V728H0Z','#14786d',5)+r(0,465,1280,146,0,'#74d2ac')+r(0,612,1280,17,0,'#22564d')+r(0,627,1280,14,0,'#e6ad4a');
 pane.innerHTML=svg(1280,720,backdrop+'<g id="speaking6"></g>')+'<div id="sheet6"></div><span class="little7">'+people[guestId]+'　·　'+speech7[guestId][0]+'</span>'+modeButton7()+'<button class="oval6 hold7" aria-pressed="false">停一下</button><button class="oval6 skip6" aria-label="跳过点单动画">快记 »</button>';
 let ended=false;
 function end(){
  if(ended)return;ended=true;document.removeEventListener('visibilitychange',autoHold);pane.remove();lockScene(false);modal='';takeOrder()
 }
 pane.querySelector('.skip6').onclick=end;
 let holdBtn=pane.querySelector('.hold7');
 holdBtn.onclick=()=>{
  if(!paused)at=performance.now();else begin+=performance.now()-at;
  paused=!paused;holdBtn.setAttribute('aria-pressed',paused);holdBtn.textContent=paused?'接着说':'停一下';
 };
 function autoHold(){if(!paused&&document.hidden&&!ended)holdBtn.click()}
 document.addEventListener('visibilitychange',autoHold);
 function tick(now){
  if(ended)return;
  let t=Math.max(0,((paused?at:now)-begin)*.001),idx=Math.min(steps.length-1,Math.floor((t-delay)/rate));
  if(t>=delay+steps.length*rate+.85){
   if(!pace().hold&&!j.story&&storyMode!=='tour'){end();return}
   const ok=pane.querySelector('.skip6');if(!ok.classList.contains('written')){ok.textContent='记好了';ok.setAttribute('aria-label','记好了');ok.classList.add('written')}
  }
  requestAnimationFrame(tick);
  let stamp=Math.floor(t*25)+'-'+plain7();if(lastTick===stamp)return;lastTick=stamp;
  let n=idx<0?-1:idx,a=steps[n],svgItems='',words=read7(speech);
  if(last!==n||!$('sheet6').firstChild){$('sheet6').innerHTML=fullSlip(j,n+1);last=n;beep(520+60*(n%4),.12)}
  let written=t>=delay+steps.length*rate, h=idx<0||written?0:Math.sin(Math.PI*((t-delay)/rate%1));
  if(n>=0){
   let items=a.t==='spice'?[spice[j.spice]]:a.items||[];
   let graphic=items.length?items.map((v,k)=>g(-48+(k-(items.length-1)/2)*93,-53,bare(servingIcon(v)),.95)).join(''):g(-32,-54,bare(navIcon(a.t==='heat'?1:2)),1.29);
   svgItems=g(386,188,r(-165,-85,330,150,56,'white',line,5)+p('M143 9l74 32l-59 -5','white',line,5)+p('M126 -5l36 27l-19 21Z','white')+graphic+word(0,42,a.t==='spice'?spice[j.spice]:a.title,26,line),.97+.055*h,-4);
  }else svgItems=g(315,151,caption7(guestId,speech,536),.93+.07*pop(t,0,.27),-2);
  let x=391+(n<0||written?2:14)*sin(t*32),y=534+(n<0||written?-32:6*sin(t*18));
  let hero=g(172,431,guest(2,t,{look:n<0?1:-.1,angle:1,down:n<0?0:1,blink:t%3.2>3.06},0,6*sin(t*5),n<0?-2:9),1.44)+arm(2,264,559,x,y,56)+g(412,549,r(-78,-49,156,110,6,'white',line,4)+rep(5,k=>r(-76,k*20-38,152,10,1,'#fac7bb'))+rep(n+1,k=>mark('M-58 '+(k*13-31)+'q21 7 42 0',2)),.9,18)+g(x,y,cut('M-10 -111H9V-12L0 12L-10 -12Z','#f6b333',3)+r(-11,-115,22,20,3,'#ee605a',line,3)+g(4,-30,hand(2),1.15),1,-37);
  let visitor=g(792,237,speakActor7(guestId,t,words,delay-.26,n,h),guestId===4?1.43:1.52);
  $('speaking6').innerHTML=visitor+r(0,589,1280,145,0,'#13665c')+r(0,626,1280,14,0,'#efab49')+r(0,457,1280,162,0,'#66c49c','#264741',4)+r(0,592,1280,23,0,'#20695f')+g(1008,416,jar6(),.81)+hero+svgItems+shadowTitle(759,526,line1+' · '+name,36)+word(754,575,cardMessage(j)+'　'+starsFor(guestId),23,'#265547')
 }
 requestAnimationFrame(tick)
}
function drillResult(j,score,stars,total,assembly,cook,pat){
 let last=jobs.every(v=>v.done)&&arrivals>=goal;
 let marks=['等候','厨艺','加料'].map((label,k)=>'<div class="grade6"><b>'+label+'</b><span>'+[pat,cook,assembly][k]+'%</span></div>').join('');
 let line1=j.story?j.story.after:(j.sliceF===7?'刀工 +¥3　':'')+(j.bonus?'飞勺 '+j.chain+' 连中 +¥'+j.bonus+'　':'')+(j.news||'练习不计收入');
 if(storyMode==='tour'&&tour13.desk()?.ids)line1='长桌宴 · '+feast13.missions[tour13.desk().banquet];
 if(j.newPlate)line1=j.newPlate+'　'+line1;
 let act=mode==='practice'?'<button class="oval6" onclick="startPractice('+j.d.id+')">再练一碗</button> <button class="oval6" onclick="hideModal();home()">回店里</button>':'<button class="oval6 continue6" onclick="nextOrder()">'+(last?'打烊结账':'继续下一张')+' ▶</button>';
 showModal('<div class="reaction6">'+svg(1280,720,diningRoom()+g(410,310,dinerKid(j.guest,1.1,1,{wave:score>80,happy:score>=90,disappointed:score<70}),1.48)+g(0,418,wood)+g(0,652,trimCounter)+g(182,390,bare(bowl(j.d.id,bowlContents(j),false,j.spiceChoice,'',j.scatter||{})),.92))+(j.story?comic12.stamp(j.story.page):'')+'<div class="aside7"><small style="background:'+speech7[j.guest][6]+'">'+(plain7()?'普通话':region7(j.guest))+'</small>'+read7(verdict7(j))+'</div><div class="rating6"><h1>'+people[j.guest]+' · '+j.d.name+' · '+score+' 分</h1><strong>'+('★'.repeat(stars)+'☆'.repeat(5-stars))+'</strong><div>'+marks+'</div><b>'+(mode==='practice'?'练习完成':'共收 ¥'+total+'　小费 ¥'+j.tip+(j.bill.ticket?'　游玩券 +1':'')+'<small class="pay13">工序 ¥'+j.bill.work+'　备锅 ¥'+j.bill.prep+'　手艺 ¥'+j.bill.hand+(j.bill.plate?'　摆盘 ¥'+j.bill.plate:'')+((j.bill.extra+j.bill.commission)?'　奖励 ¥'+(j.bill.extra+j.bill.commission):'')+'</small>')+'</b><p>'+line1+'</p>'+act+'</div></div>',true);
 overlay.dataset.exit='order'
}

function shopLogo(){
 let letters=Array.from('桂姨米粉铺'),shapes=letters.map((c,k)=>({x:665+(k-2)*169,y:189-k*8+8*cos(2*k),z:[176,160,161,163,166][k],c,angle:[-12,4,-6,6,-9][k]}));
 const pass=(dy,w,f)=>shapes.map(({x,y,z,c,angle},k)=>g(x,y+dy,word(0,39,c,z,typeof f==='string'?f:f[k],typeof f==='string'?f:f[k],w,'Microsoft YaHei, sans-serif'),1,angle)).join('');
 return grad('milky6','#fffeee','#ffdb93')+grad('yellow6','#fff67f','#ffa11b')+g(0,4,
 g(635,168,rim('M-441 26L-393 -22L-415 -92Q-25 -142 398 -87L427 -37L392 58L427 105Q19 143 -393 120Z','#b12520',10),.96,-4)+pass(21,41,'#231626')+pass(11,37,'#231626')+pass(0,32,'#fff9e1')+pass(1,22,'#361c21')+pass(9,11,'#913323')+pass(0,4,['url(#yellow6)','url(#yellow6)','url(#milky6)','url(#milky6)','url(#milky6)'])+
 g(647,274,rim('M-301 -12L-240 -25L-209 -13H206L254 -33L306 -20L278 16L310 50L203 47L190 62H-198L-210 48H-299L-272 13Z','#b32b21',5)+r(-223,-25,448,75,13,'#e84623',line,5)+mark('M-207 -16H210',3,'#ffb13b')+word(0,28,'广 西 · 老 街 十 二 碗',35,milk,'#762016',4)+g(-188,11,star,.5,-14)+g(188,11,star,.5,14),1,-3)+g(191,106,bloom,2.13)+bright(943,40,1.1,14)+bright(1104,162,1.12,-10))
}
function renderHome(){
 mode='home';current=null;station='order';storySceneState=null;storyMode='free';app.classList.add('at-home');$('header').innerHTML='';nav.innerHTML='';area.dataset.station='home';
 let a=storyRecord(),label=a.complete?'重温故事':a.chapter===3?'选择结局':a.chapter||a.pages?'继续营业':'开始营业';
 const wall=grad('dawn6','#f7951d','#ffec7b')+r(0,0,1280,800,0,'url(#dawn6)')+opacity(.49,rays(638,383,1,'#fffcbd'))+g(0,0,rep(20,i=>g(64*i,-18,rim('M0 0H64V79Q32 116 0 79Z',i%2?'#fff5d8':'#e94521',3))))+g(77,75,mark('M0 0V72',5)+g(0,81,silkBall(),1.08))+g(1195,84,mark('M0 0V70',5)+g(0,75,silkBall(),1.11));
 let side=(i,x,y,side)=>g(x,y,'<g id="homeStar'+i+'"></g>',1.39,side*6);
 let art=wall+side(2,170,410,1)+side(8,1114,422,-1)+g(0,581,wood)+g(0,699,trimCounter)+g(5,519,toolRack,.59)+g(1282,519,flip(toolRack),.59)+g(325,293,dish(0),1.37)+'<g id="titleSteam12"></g>'+shopLogo()+bright(357,417,1,-15)+bright(935,574,.8,5)+'<g id="feastMedals">'+(globalThis.feast13?.medals()||'')+'</g>';
 area.innerHTML='<div class="foyer6">'+svg(1280,800,art)+'</div><div class="play6"><button class="introAgain gloss6" onclick="comic12.start()">开场漫画</button><button class="begin gloss6" onclick="storyOpen()">'+label+'</button><button class="visit13 gloss6" onclick="tour13.road()">赶圩寻味</button><button class="quick6 gloss6" onclick="quick6()">自由营业</button></div><div class="navbar6"><button class="oval6 open" onclick="hubOpen()">店铺管理</button><button class="oval6" onclick="hubOpen(&quot;free&quot;,&quot;wear&quot;)">换装间</button><button class="oval6" onclick="hubOpen(&quot;free&quot;,&quot;parade&quot;)">花车游行</button><button class="oval6 theatre7" onclick="visitCast7()">街坊小剧场</button><button class="oval6 recipe-btn" onclick="openBook()">米粉谱</button><button class="oval6 watch" onclick="programM()">▶ 放映室</button><button class="oval6" onclick="toggleSound()" aria-label="切换声音">'+icon(saved.sound?'sound':'mute')+'</button></div>'
 animateTitle7(performance.now(),true)
}
let lastTitle7=-1;
function animateTitle7(now,force=false){
 if(!force&&(Math.floor(now/54)===lastTitle7||!$('homeStar2')))return;
 lastTitle7=Math.floor(now/54);
 if($('titleSteam12'))$('titleSteam12').innerHTML=steam(644,446,now*.001,1.32,6);
 for(let i of [2,8]){
  let t=now*.001+i*.61;
  $('homeStar'+i).innerHTML=dinerKid(i,t,i===2?1:-1,{wave:i===2,happy:i===8&&t%4<2.65,pose:i===8?'offer':'',talk:i===2&&t%4<.56})
 }
}
function quick6(){dayPlan=planDay();startShift('free')}



// 地名表示角色平常的说话习惯，粉的做法和产地仍以粉谱为准。
const speech7=[
 ['柳州','克哪凯','去哪儿','“克”是去。阿桃见面爱问“克哪凯”，意思是去哪儿。','https://v.gxnews.com.cn/a/20569279?pageno=1&remains=1','广西新闻网 · 爱说柳州话','#b8291e'],
 ['玉林','吃朝','吃早饭','吃朝、吃晏、吃夜，指吃早饭、午饭、晚饭。','https://gxylnews.com.cn/xwk/wh/197001/t19700122_976786.html','玉林日报 · 方言里的舌尖记忆','#11687b'],
 ['柳州','克','去','街坊见面，先问一句“克哪凯”。','https://v.gxnews.com.cn/a/20569279?pageno=1&remains=1','广西新闻网 · 爱说柳州话','#006d67'],
 ['宜州','借凯','这里','“哪凯”问哪里，“借凯”指这里。','https://k.sina.com.cn/article_3672406740_dae47ad401900737z.html','地方口语采集 · 宜山话','#942b57'],
 ['南宁','得不得','行不行','南宁口语里的“得”还可以表示程度，像“好吃得”。','https://www.ngzb.com.cn/news/2023/12/17/nanning-ng.html','南国早报 · 南宁，好 gǐng 哦！','#653884'],
 ['梧州','唔该','劳驾、谢谢','阿青说白话，跟熟人讲“听日见”，就是明天见。','https://www.chinanews.com/cul/2011/04-12/2966738.shtml','中新网 · 闲话广西汉语方言','#176438'],
 ['桂林','额两','二两','方叔说“额两”“卤岁”，指的是二两、卤水。','https://epaper.guilinlife.com/glrbh5/glrb/20250223/Page02BC.htm','桂林日报 · 桂林话里的米粉','#2a528c'],
 ['南宁','食粉','吃米粉','阿梨习惯讲南宁白话，进店招呼人“食粉”。','https://leimaau.github.io/book/chapter2/section2.3.html','南宁白话小册子 · 日常用语','#ae3e20'],
 ['桂林','冒粉','用沸水快速烫粉','桂姨习惯说“冒粉”，指把粉放进沸水里快速地烫一下。','https://www.thepaper.cn/newsDetail_forward_11458586','桂林米粉 · 一份乡愁美味','#116a64']
];
const region7=i=>speech7[i][0]+(i===7||i===5?'白话':i===4?'口语':'话');
const fav7=[0,8,1,5,3,9,1,2,1];
const sayings7=[
 ['等下克江边拍照，先嗦碗螺蛳粉啵！','等会儿去江边拍照，先吃碗螺蛳粉吧！','克','去'],
 ['吃朝啰！牛巴剪细点，汁捞匀。','吃早饭啦！牛巴剪细些，酱汁拌匀。','吃朝','吃早饭'],
 ['你先坐，我克帮你冒粉！','你先坐，我去帮你烫粉！','克','去'],
 ['就坐借凯，吊烧要半肥半瘦的。','就坐这里，吊烧要半肥半瘦的。','借凯','这里'],
 ['老友粉，酸笋先爆香，得不得？','老友粉，酸笋先爆香，行不行？','得不得','行不行'],
 ['唔该，炒碟粉，芽菜要爽口！','劳驾，来份炒粉，豆芽要脆！','唔该','劳驾'],
 ['额两卤菜！多舀点卤岁啵！','二两卤菜粉！卤水多给一点。','额两','二两　　卤岁 · 卤水'],
 ['嚟食粉啦！卷筒粉记得落黄皮酱。','来吃粉啦！卷筒粉记得放黄皮酱。','食粉','吃米粉'],
 ['这锅水开了，来，跟我学冒粉！','这锅水开了，来，跟我学烫粉！','冒粉','用沸水快速烫粉']
];
const ownOrders7={
 '6-8':['牛巴粉来额两，牛巴剪细点啵！','来二两牛巴粉，牛巴剪细一点！'],
 '7-1':['食粉啰！锅烧摆面头，唔好浸软咗。','吃粉啦！锅烧放上面，别泡软了。','面头','上面'],
 '1-6':['赶早来吃朝，滤粉现做的吧？','一早来吃早饭，滤粉现做的吧？'],
 '1-4':['来吃朝！生榨带点酸才香。','来吃早饭！生榨带点酸才香。'],
 '0-9':['还要克江边拍照，炒粉快点啵！','还要去江边拍照，炒粉快一点！','克','去'],
 '7-6':['食粉咯！滤粉要现滤，地豆舂碎。','吃粉啦！滤粉要现滤，花生捣碎。','地豆','花生'],
 '7-10':['食粉啰！宾阳酸粉，等佢凉先拌。','吃粉啦！宾阳酸粉，等它凉了再拌。','等佢凉','等它凉'],
 '6-7':['三鲜来额两，猪肝莫汆老了！','来二两三鲜粉，猪肝别煮老了！'],
 '6-11':['额两切粉！那勺鸭油莫漏了啵。','二两切粉！那勺鸭油别漏了。']
};
const orderCues7=['腐竹最后放','锅烧要脆','黄皮酱别忘了','酸笋得爆香','就爱那点酸','吊烧要切薄','花生要舂碎','猪肝不能老','牛巴剪细些','豆芽要脆','等凉了再拌','鸭油留着拌粉'];
const cueYue7=['腐竹最后先落','锅烧要脆','记得落黄皮酱','酸笋爆香先','就钟意嗰阵酸味','吊烧切薄啲','花生舂碎啲','猪肝唔好煮老','牛巴剪细啲','芽菜要爽口','摊冻先捞','留返鸭油捞粉'];
function request7(i,id,revisit=false){
 let name=recipes[id].name,k=orderCues7[id],v=cueYue7[id],s=speech7[i];
 let own=id===fav7[i]?sayings7[i]:ownOrders7[i+'-'+id];
 if(own&&!revisit)return own.length===2?[...own,s[1],s[2]]:own;
 let variants=[
  ['等下克拍照，'+name+'，'+k+'啵！','一会儿去拍照，'+name+'，'+k+'！','克','去'],
  ['吃朝就要'+name+'！'+k+'。','早饭就吃'+name+'！'+k+'。'],
  sayings7[2],
  [''+name+'端到借凯来，'+k+'。',name+'端到这里来，'+k+'。'],
  [name+'，'+k+'，得不得？',name+'，'+k+'，可以吗？'],
  ['唔该，嚟份'+name+'，'+v+'！','劳驾，来份'+name+'，'+k+'！'],
  ['额两'+name+'，'+k+'啵！','二两'+name+'，'+k+'！'],
  ['嚟食粉喇！'+name+'，'+v+'。','来吃粉啦！'+name+'，'+k+'。'],
  sayings7[8]
 ];
 let o=variants[i];return o.length===2?[...o,s[1],s[2]]:o
}
const memory7=[
 ['小满，讲好头碗归我的啵！螺蛳粉，我边吃边记。','小满，说好了第一碗我先尝！螺蛳粉，我边吃边记。'],
 ['额两卤菜。粉冒一下，水滤干，卤岁才挂得住。','二两卤菜粉。粉烫一下，水滤干，卤水才挂得住。','卤岁','卤水'],
 ['小时候吃朝，阿妈现榨一碗粉。就爱那点酸。','小时候吃早饭，妈妈现榨一碗粉。就爱那点酸。'],
 ['返融水食粉，外公嗰把筛有啲歪，手要跟住偏。','回融水吃粉，外公那把筛有点歪，手要跟着偏。'],
 ['还坐门口那张凳，得不得？我想闻老友粉爆酸笋的香。','还坐门口那张凳，行吗？我想闻老友粉爆酸笋的香。'],
 ['细个睇阿婆卖卷筒粉，佢话粉皮起泡先好揭。','小时候看外婆卖卷筒粉，她说粉皮起泡才能揭。','细个','小时候'],
 ['我爸下夜班就来吃朝。牛巴剪细，一勺汁拌到底。','我爸下夜班就来吃早饭。牛巴剪细，一勺汁拌到底。'],
 ['额两三鲜！猪肝、瘦肉、粉肠，汆熟就起啵。','二两三鲜粉！猪肝、瘦肉、粉肠，汆熟就起锅。'],
 ['借凯也有黄平吊烧？得吊起来慢慢烤，莫急。','这里也有黄平吊烧？得吊起来慢慢烤，别急。'],
 ['我克录个声！我妈不看表，豆芽一响就起锅。','我去录个声！我妈不看表，豆芽一响就起锅。','克','去'],
 ['一到夏天就想食宾阳酸粉。粉要摊冻先好捞。','一到夏天就想吃宾阳酸粉。粉要放凉了再拌。','摊冻','放凉'],
 ['鸭油拌卤岁，浇在切粉上。巷口那家就这么做的。','鸭油拌卤水，浇在切粉上。巷口那家就这么做的。','卤岁','卤水']
];
function ask7(j){
 if(j.letter13)return j.letter13
 let i=j.guest,f=speech7[i],v=j.story?memory7[j.story.page-1]:request7(i,j.d.id,visit(i).count%2===1);
 return v.length===2?[...v,f[1],f[2]]:v
}
const bites7=[
 [['咔嚓！比快门还脆啵！','咔嚓！比快门还脆呢！'],['蛮香啵，等下再克一趟！','好香啊，一会儿再来一趟！'],['还行啵，我再尝一口。','还行，我再尝一口。'],['下回再用点心啵。','下次再用点心吧。']],
 [['这牛巴，够我谷两碗！','就着这牛巴，我能大吃两碗！'],['再来一碗，我谷得下！','再来一碗，我还吃得下！'],['吃朝有这碗也好。','早饭有这碗也好。'],['这顿吃朝，差点意思。','这顿早饭，差点意思。']],
 [],
 [['借凯的吊烧，皮真香！','这里的吊烧，皮真香！'],['好吃！下回还坐借凯。','好吃！下回还坐这里。'],['借凯坐到吃完再走。','在这儿坐着，吃完再走。'],['莫急嘛，再费点心。','别急嘛，再费点心。']],
 [['好吃得！还是这股锅气！','太好吃了！还是这股锅气！'],['好吃得！再来一碗！','特别好吃！我再点一碗！'],['还得，吃得惯。','还可以，吃得惯。'],['下回再细心点，得不得？','下次再细心一点，好吗？']],
 [['够镬气！再炒一碟！','锅气足！再炒一份！'],['好食！听日再嚟！','好吃！明天再来！'],['都几好，唔该晒。','还不错，谢谢你。'],['争啲喎，下次再试。','差一点，下回再试。']],
 [['锅烧咔嚓响，再来额两！','锅烧咔嚓响，再来二两！'],['蛮好啵！再来额两！','真不错！再来二两！'],['还可以啵。','还可以。'],['莫急，慢点做啵。','别急，慢点做吧。']],
 [['粉皮薄，黄皮酱又香！','粉皮薄，黄皮酱又香！'],['好食！叫埋阿婆嚟！','好吃！叫上外婆一起来！'],['都几好食喎。','还挺好吃。'],['下次整好啲啦。','下回做好一点吧。']]
];
function verdict7(j){
 let i=j.guest,id=j.d?.id??j.id;
 if(j.score>=90&&id!==fav7[i]){
  let taste=['腐竹脆','锅烧脆','粉皮薄','锅气足','酸得香','肉皮香','粉条滑','汤鲜','牛巴香','豆芽脆','酸甜爽口','鸭皮香'][id];
  let yue=['腐竹脆','锅烧脆','粉皮薄','够镬气','酸得啱','肉皮香','粉够滑','汤够鲜','牛巴香','芽菜爽','酸甜爽口','鸭皮香'][id];
  let words=[
   [taste+'！蛮好啵！',taste+'！真不错！'],
   [taste+'！还谷得下一碗！',taste+'！还能再吃一碗！'],
   [],
   [taste+'！下回还来借凯！',taste+'！下回还来这里！'],
   [taste+'，好吃得！',taste+'，特别好吃！'],
   [yue+'！听日再嚟！',taste+'！明天再来！'],
   [taste+'！再来额两！',taste+'！再来二两！'],
   [yue+'！叫埋阿婆嚟！',taste+'！叫上外婆一起来！']
  ];
  return words[i]
 }
 return bites7[i][j.score>=90?0:j.score>=70?2:3]
}
function plain7(){return saved.captions==='plain'}
function read7(q){return q[plain7()?1:0]}
function modeButton7(){return '<button class="oval6 language7" onclick="change7()" aria-label="切换字幕">'+(plain7()?'字幕 · 普通话':'字幕 · 乡音')+' ⇆</button>'}
function change7(){
 saved.captions=plain7()?'local':'plain';persist();
 document.querySelectorAll('.language7').forEach(btn=>btn.textContent=(plain7()?'字幕 · 普通话':'字幕 · 乡音')+' ⇆');
 if(storySceneState)renderStoryScene();
 if(cast7)drawCast7();if(reel){reel.last=-1;paintReel(reel)}
}
function lines7(words,limit=12){
 let letters=Array.from(words);
 if(letters.length<=limit)return [words];
 let m=Math.round(letters.length/2),best=m,dist=Infinity;
 for(let k=1;k<letters.length;k++){
  let d=Math.abs(m-k)+(/[，。！？、…]/.test(letters[k])?100:0);
  if(/[，。！？]/.test(letters[k-1])&&Math.max(k,letters.length-k)<=14)d-=5;
  if(/^(食粉|吃朝|额两|卤岁|借凯|黄皮|烧鸭|吊烧|老友|粉皮|酸笋|腐竹|牛巴|地豆|卷筒|卤菜|剪细|猪肝|切粉|三鲜|粉肠|爆香|快门|阿婆|锅烧|滑蛋)$/.test(letters[k-1]+letters[k]))d+=5;
  if(d<dist){best=k;dist=d}
 }
 return [letters.slice(0,best).join(''),letters.slice(best).join('')]
}
function wordArt7(x,y,str,sz,key){
 let a=str.indexOf(key),base=word(x,y,str,sz);
 if(a<0||!key||plain7())return base;
 return base.replace('>'+str+'<','>'+str.slice(0,a)+'<tspan fill="#bd361e">'+key+'</tspan>'+str.slice(a+key.length)+'<')
}
function caption7(i,q,wide=565){
 let rows=lines7(read7(q),12),z=Math.min(39,(wide-38)/Math.max(...rows.map(s=>s.length))),c=speech7[i][6],tip=!plain7()&&q[2]&&q[0].includes(q[2]),height=(rows.length===2?149:104)+(tip?44:0);
 let l=-wide/2,h=height/2;
 let body=r(l,7-h,wide,height,34,'#3815274d')+r(l,-h,wide,height,34,'#fff9df',line,6)+r(l+9,9-h,wide-18,height-18,26,'#fffdf6','#ffc66b',2.4);
 let tail=p('M'+(wide/2-4)+' -9l43 39 -42 -6','#fffdf6',line,6)+p('M'+(wide/2-19)+' -13l16 7v28h-16Z','#fffdf6');
 let tag=plain7()?'普通话':region7(i);
 let stamp=g(0,-h+1,r(-91,-24,182,46,17,c,line,4)+word(0,9,tag,25,'#fff9d7'),1,-2);
 let desc=tip?g(0,h-34,mark('M-192 -18h384',2,'#e3b877')+word(0,10,q[2]+'　·　'+q[3],22,'#79442b')):'';
 return body+tail+stamp+rows.map((s,k)=>wordArt7(0,((rows.length===2?k*47-22:0)+20)-(tip?19:0),s,z,q[2])).join('')+desc
}


// 逐字停连只控制表演，字幕直接整句显示。
function lip7(words,t,seconds){
 let x=norm(t,.02,seconds)*words.length,k=Math.floor(x),sy=words[k]||'。',quiet=/[！？，。…、；]/.test(sy)||t>=seconds;
 let open=quiet?0:.11+.86*Math.pow(Math.max(0,sin(Math.PI*(x-k))),.56);
 return {mouth:t>=seconds?'smile':'talk',talk:open,round:'哦啵锅头就牛我古口捞要唔不去屋'.includes(sy),brow:quiet?0:1.8*sin(x*.7)+1.8}
}
function pressCam7(t){
 return r(-46,-31,92,59,9,'#263648',line,4)+r(-45,-25,90,15,3,'#c5dbcf',line,2.7)+r(-19,-38,35,10,3,'#243547',line,3)+r(23,-35,14,7,2,'#ec452a',line,2)+e(0,2,26,26,'#abbfc0',line,4)+e(0,2,20,20,'#162132',line,3)+e(1,2,13,14,'#266683')+e(-5,-4,6,5,'white')+e(4,7,3,2,'#94edf9')+r(-39,-21,13,8,2,'#ffe884')+opacity(hold(t,.61,.7,.74,.86),bright(-32,-16,1.8,11)+bright(9,-8,.65,-7))
}
function point7(i,two=false){
 let [skin,,,,shade]=colors[i];
 return cut('M-18 19Q-31 9 -22 -10L-14 -15L-19 -42Q-18 -54 -7 -49L-1 -17'+(two?'L11 -45Q19 -54 24 -43L14 -9':'Q8 -22 15 -13')+'Q27 -13 24 0Q24 28 1 26Z',skin,4)+mark('M-21 -7Q1 -20 7 -7L-4 1M24 1L13 -3M20 12L10 9',2.8,shade)
}
function uniform7(i){
 const [s,h,c,b]=colors[i];
 const badge=g(39,121,cut('M-21 -22H20V10L0 26L-22 10Z',b,3)+g(0,-3,star,.39));
 const weave=rep(3,k=>g(17*k-16,0,cut('M0 -10L9 0L0 10L-9 0Z',k===1?'#ff7c31':'#ffd348',2.4)+e(0,0,2,2,milk)));
 
 let art=[
  mark('M-19 126l-13 46M11 117l23 49',3,'#693829')+g(43,122,star,.37,18),
  mark('M-62 206H62',5,'#143349')+g(36,127,r(-16,-13,32,26,5,'#ffcc45',line,3)+mark('M-9 3l8 -10 8 10',3)),
  g(38,130,r(-24,-9,48,21,5,'#fff3be',line,2.4)+word(0,6,'小满',14))+(!outfit()[2]?g(0,206,weave):''),
  g(-35,172,mark('M-14 35Q4 9 -16 -29',4,'#5b2644')+rep(2,k=>g(-11+k*11,k*41-24,bloom,.74,k*48)))+g(32,154,mark('M0 -29L0 44',3,'#743441')+rep(3,k=>g(0,-28+k*29,r(-13,-4,26,8,4,'#f9bb41',line,2.2)))),
  g(-3,109,mark('M-61 0Q-25 -17 42 6',29,'#4b306d')+mark('M-55 -3Q-33 -14 41 6',8,'#e49235')+g(47,24,cut('M-12 -30L11 -27L14 40H-12Z','#f4a53b',3)+mark('M-10 29H10',5,'#5d4186'),1,-14)),
  badge+mark('M-68 207H68',5,'#22554d'),
  cut('M-64 98L-39 73L-9 114L-3 230H-76Z','#234270',3)+cut('M64 98L39 73L10 114L3 230H76Z','#234270',3)+mark('M-67 139H-22M23 139H67',3,'#88b6bb')+g(42,144,mark('M0 -21V-5',6,'#f85a36')+r(-17,-9,36,24,3,'#fcdeb6',line,2.5)+mark('M-11 -1H10M-11 6H0',1.8)),
  g(0,162,cut('M-47 0Q-35 -20 0 -20T47 0L47 44Q0 54 -47 44Z','#263653',3)+g(0,16,weave)+r(-18,37,36,6,2,'#fa8c37',line,2)),
  g(0,204,stitched('#46cda3'),.93)
 ];
 return p('M-68 118L-50 138L-42 228L-77 232Z','#24102a19')+art[i]+mark('M-65 229Q-6 234 65 229',3,'#29142565')
}
// 一次点单的完整上半身。左手和右手分层，与相机、眼镜、饭盒分别绑定。
function speakActor7(i,t,words,seconds,step=-1,action=0){
 let p=lip7(words,t,seconds),breathe=sin(3*t+i);
 let count=(step>=0?1:0)*action,lean=hold(t,0,.34,1.2,1.64);
 let lens=i===0?hold(t,.04,.54,.86,1.36):0,glasses=[1,6].includes(i)?hold(t,.1,.61,.85,1.22):0,box=i===4?hold(t,.08,.63,2.2,2.65):0;
 let gesture=hold(t,.26,.79,seconds-.44,seconds+.07);
 let h=3*sin(5*t+i)+2*breathe-6*count+8*lean,y=3*breathe+7*count;
 let headX=-4-7*lean+lens*6,headY=h+4*lens,turn=-4+3*sin(4.3*t+i)-3*count+8*lens;
 let nod=hold(t,seconds-.28,seconds-.04,seconds+.02,seconds+.34);
 let left={x:-94,y:141,pose:'grip'},right={x:94,y:140,pose:'grip'},obj='';
 if(step>=0)p={mouth:'talk',talk:action,round:step%3===1,brow:2*action};
 let look=step>=0&&step%2?.2:-.94+1.25*lens;
 let facePose={t,look,angle:-1,down:.2+count*.44,blink:Math.abs((t+i*.63)%3.45-2.26)<.065,eyes:t>seconds-.51&&t<seconds-.22&&!lens?'joy':'open',...p,wink:lens>.89||i===7&&t>1.04&&t<1.48?1:0};
 if(lens>.4)facePose.mouth='smile';
 let body=torso(i,true)+g(headX,headY+nod*6,portrait(i,facePose),1.09,turn+nod*7);
 let point=gesture*(1-lens)*(1-box)*(1-glasses);
 left.x-=point*26+count*19;left.y-=point*(i===6?92:71)+count*36;
 if(point>.45||count>.6)left.pose=i===6&&(words.includes('额两')||words.includes('二两'))?'two':[0,4,7].includes(i)?'wave':'one';
 if(i===5||i===3){right.x+=21*point;right.y-=73*point;right.pose='thumb'}
 if(glasses>0){right.x=mix(95,54,glasses);right.y=mix(140,44+h,glasses);right.pose=glasses>.32?'one':'grip'}
 if(i===0){
  let x=-5-24*lens,cy=123-105*lens+3*breathe;
  if(lens>0){left.x=mix(left.x,x-44,lens);left.y=mix(left.y,cy,lens);right.x=mix(93,x+44,lens);right.y=mix(141,cy+3,lens)}
  obj=mark('M-47 81L'+(x-40)+' '+cy+'M40 78L'+(x+40)+' '+cy,7,'#492733')+g(x,cy,pressCam7(t),1.02,-5*lens)
 }
 if(box>0){
  let cy=206-99*box;
  left.x=-107;left.y=right.y=cy+6;right.x=47;
  obj=g(-30,cy,tin(),.62,3*sin(t*5));
 }
 function reach7(k,v){
  let ox=v.x,oy=v.y+3*breathe;
  let palm=v.pose==='one'||v.pose==='two'?point7(i,v.pose==='two'):hand(i,v.pose);
  let twist=v.pose==='wave'?15*sin(t*15):v.pose==='one'&&k>0?-18:11*k;
  return [arm(i,k*63,99,ox,oy,k*(29+6*breathe)),g(ox,oy,flip(palm,-k),.94,twist)]
 }
 let l=reach7(-1,left),rr=reach7(1,right);
 return g(0,y,body+l[0]+rr[0]+obj+l[1]+rr[1])+(i===0?opacity(hold(t,.66,.7,.72,.84),bright(-83,23,1.53,14)):'')+(glasses>.77?bright(30,-6,hold(t,.46,.65,.72,.96)*.61,7):'')
}


// 首页街坊小剧场。演示与营业共用角色、台词和试吃动作，不向存档写入订单。
let cast7=null;
function visitCast7(i=0){
 let s=cast7={i,start:performance.now(),frame:-1};
 let bg=cache('castroom7',()=>diningRoom()+r(0,0,1280,720,0,'#ffdda660')+g(0,437,wood)+g(0,585,trimCounter));
 let lineup=[0,6,1,4,7,3,5];
 let cards=lineup.map(n=>'<button data-star="'+n+'" onclick="visitCast7('+n+')" aria-pressed="'+(n===i)+'">'+svg(144,100,g(72,n===4||n===5?67:61,torso(n)+portrait(n,{look:.36,mouth:n===i?'big':'smile'}),n===4?.489:n===5?.53:n===3?.46:.536))+'<b>'+people[n]+'</b></button>').join('');
 let src=speech7[i];
 showModal('<div id="cast7"><div class="setting7">'+svg(1280,800,bg+'<g id="live7"></g>')+'</div><div class="castTop7"><button class="oval6" onclick="endDialog()">‹ 回粉铺</button><b>街坊小剧场</b>'+modeButton7()+'</div><div class="castInfo7"><div><strong>'+people[i]+' · '+src[0]+'</strong><a href="'+src[4]+'" target="_blank" rel="noopener noreferrer" title="'+src[5]+'">乡音出处 ↗</a></div><span>'+src[3]+'</span></div><div class="castAction7"><button class="oval6" onclick="visitCast7('+i+')">↻ 再说一次</button><button class="gloss6" onclick="tryCast7()">尝一口 ▶</button></div><div class="pick7">'+cards+'</div></div>',true);
 overlay.dataset.exit='cast7';drawCast7();beep(650,.07)
}
function tryCast7(){
 if(!cast7)return;let i=cast7.i;cast7=null;hideModal();
 playReel({guest:i,id:fav7[i],level:(i+2)%3,score:98,stars:5},()=>visitCast7(i))
}
function runCast7(time){
 let s=cast7;if(!s||!$('live7'))return;
 const k=Math.floor((time-s.start)/42);if(k===s.frame)return;
 s.frame=k;drawCast7()
}
function drawCast7(){
 const el=$('live7');if(!el||!cast7)return;
 let {i,start}=cast7,t=(performance.now()-start)*.001;
 let meal=fav7[i],speech=sayings7[i];
 let ch=g(870,[4,5].includes(i)?307:i===3||i===1?292:277,speakActor7(i,t,read7(speech),3.1),i===4?1.32:i===5?1.4:i===3||i===1?1.43:1.53);
 let foodart=g(1021-230*.69,396,dish(meal,(i+2)%3),.69,0)+([5,10].includes(meal)?'':steam(1060,459,t,.6,3));
 el.innerHTML=ch+g(0,463,wood)+g(0,591,trimCounter)+g(1209,367,toolRack,.44)+foodart+g(349,245,caption7(i,speech,561),.93+.07*pop(t,0,.25),-2)
}
function reviewBubble7(j,t,good,ok){
 let text=read7(verdict7(j)),z=Math.min(37,354/text.length);
 let hue=good?'#b7281c':ok?'#07504a':'#393550';
 return g(1031,161,r(-191,-61,382,123,36,'#34172e52')+r(-191,-69,382,123,36,'#fffbeb',line,5)+p('M-148 51l-32 33 73 -32','#fffbeb',line,5)+mark('M-145 51h38',5,'#fffbeb')+g(0,-63,r(-102,-21,204,40,15,hue,line,3)+word(0,8,people[j.guest]+' · '+(plain7()?'普通话':region7(j.guest)),20,'#fff4c7'))+word(0,16,text,z,hue),pop(t,5.49,.33),4)
}
function subtitleScene7(i,text){
 let variants={
 '小满，快接住！昨晚屋顶漏雨，偏偏淋湿了我这本粉谱。':'小满，接稳啵！昨晚屋顶漏雨，偏偏淋湿了我这本粉谱。',
 '哎呀，桂姨！十二种粉还看得清名字，底下的字都游到一块儿去了！':'哎呀，桂姨！十二种粉还认得名字，底下的字都跑哪凯克了？',
 '那就请街坊都回来吃粉吧！我来做，阿桃来采访。吃完一碗，咱们就补回一页。':'我这就克喊街坊来吃粉！我来做，阿桃来采访。吃完一碗，咱们就补回一页。',
 '小满，还认得我吗？以前我坐在门口，天天捧着这个铁饭盒等你放学。':'小满，还认得我啵？以前我坐在门口，天天捧个铁饭盒等你放学。',
 '搬家那天桂姨给我的。她说，想家了就照着做。先让我尝尝你的老友粉！':'搬家那天桂姨给我的。她说想家了就照着做。今天你煮给我吃，得不得？',
 '小满，出难题了。你看这两张采访纸，同一家炒粉摊，母女俩写的火候都不一样！':'小满，你看啵！我克同一家炒粉摊问了两次，母女俩写的火候都不一样！',
 '拿去夹在第八页吧。我想把饭盒留着，明早还来打粉。':'拿去夹在第八页吧。饭盒留给我，明早还来打粉，得不得？',
 '十二碗齐啦！展台上给咱们留了个位置。小满，你想好这本粉谱要怎么写了吗？':'十二碗齐啰！我克看过了，展台上给咱们留了位置。小满，想好怎么写了啵？',
 '这事我都没写过呢。对了，刚才有人打电话来，问门口那张小木凳还在不在。':'这事我都没写过啵。刚才有人打电话来，问门口那张小木凳还在不在。'
 };
 return plain7()?text:(variants[text]||text)
}
function storyTag7(i){return (i===8?'桂姨':people[i])+(plain7()?'':' · '+region7(i))}


// 共用汤锅以一班营业为单位。同名卤水是粉铺自家的通用底卤。
const stock8={
 '螺蛳汤':{name:'柳州螺蛳汤',put:['焯过的石螺','姜蒜和香料','猪筒骨','清水和紫苏'],c:['#bd3710','#ff8520','#ffbb2c','#fff4a3'],scoops:2,fire:'猛火炒螺',end:'螺香入汤',desc:'先用铁锅把焯过的石螺炒香，再转汤锅，加筒骨、清水和紫苏，烧开后转文火。舀两大勺，最后按客人口味加辣油。'},
 '卤水':{name:'桂林卤水',put:['清水和猪骨','牛肉','八角和桂皮','罗汉果和豆豉'],c:['#602411','#a74513','#de7c24','#ffcb58'],scoops:1,end:'卤香熬透',desc:'本店用猪骨、牛肉、八角、桂皮、罗汉果和豆豉熬一锅底卤，旺火煮开，文火慢熬。滤干粉后淋一小勺，薄薄裹住粉。'},
 '骨汤':{name:'筒骨高汤',put:['猪筒骨','清水和姜片'],c:['#dfa859','#f6cf82','#ffe8a4','#ffffdc'],scoops:2,end:'骨汤熬好',desc:'筒骨配姜片加清水，烧开后撇去浮沫，再小火熬汤。老友粉的骨汤冲进炒锅，三鲜粉用这锅汤汆鲜料。'},
 '牛巴汁':{name:'牛巴原汁',put:['牛巴原汁','香料牛巴'],c:['#622010','#9c3514','#c55919','#fdad50'],scoops:1,end:'原汁浓了',reduce:true,desc:'本店将焖牛巴时留下的原汁和牛巴一起回锅，小火收浓，取汁淋在干捞粉上。'},
 '烧鸭卤汁':{name:'烧鸭卤汁',put:['烧鸭腹中卤汁','烤鸭油'],c:['#892d10','#b64b0f','#df7e19','#ffce47'],scoops:1,end:'鸭油融入卤汁',reduce:true,desc:'本店把烤鸭腹中带着鸭油的卤汁回锅小火煨匀，淋在切粉上再拌开。'}
};
const potFor8=id=>['螺蛳汤','卤水','','骨汤','','卤水','卤水','骨汤','牛巴汁','','','烧鸭卤汁'][id];
let pantry8={},action8=null,grab8=null;
function resetPots8(recover=false){
 pantry8={};
 if(recover){
  let a=storyRecord();
  for(let n=4*a.chapter;n<a.pages;n++){
   let kind=potFor8(storyList[n].id);if(!kind)continue;
   let pot=batch8(kind);pot.at=stock8[kind].put.length;pot.phase='ready';pot.left-=stock8[kind].scoops
  }
 }
}
function batch8(kind){
 if(!kind)return null;
 return pantry8[kind]??={kind,phase:'load',at:0,left:5*stock8[kind].scoops,since:0}
}
function serveTarget8(j){
 if(j.status!=='cook'&&j.status!=='build')return '';
 let kind=potFor8(j.d.id);
 if(!kind)return '';
 let next=j.status==='cook'?j.baseItems.find(n=>!j.basePlaced.includes(n)):j.buildLeft[0]?.name;
 return next===kind?kind:''
}
function mode8(j){
 if(!j||j.done||station==='order'||!['cook','build'].includes(station))return '';
 let pot=batch8(potFor8(j.d.id));if(!pot)return '';
 return mode==='practice'&&pot.phase!=='ready'?'brew':serveTarget8(j)?'fill':''
}
function badge8(j){
 let key=potFor8(j.d.id),pot=pantry8[key];
 if(!key||!pot||!['cook','build'].includes(j.status))return '';
 if(pot.phase!=='ready')return pot.phase==='slow'?'慢熬中':pot.phase==='boil'?'转小火':'备汤中';
 if(serveTarget8(j))return key==='卤水'?'淋卤':'舀'+(stock8[key].scoops===2?'汤':'汁');
 return ''
}
function desc8(d){
 let kind=potFor8(d.id);
 return kind?'<p class="potNote8"><b>开店备料 · '+stock8[kind].name+'</b>　'+stock8[kind].desc+' 开店前分锅熬制，当班共用。游戏里加快了熬制时间。</p>':''
}
function reel8(d){return d.id===3?'炒锅':d.id===7?'汆煮锅':'钢盆'}
function caption8(j,kind){
 let pot=batch8(kind),def=stock8[kind];
 if(pot.phase!=='ready')return {load:'把「'+def.put[pot.at]+'」拖进'+(kind==='螺蛳汤'&&pot.at<2?'炒锅':'锅里'),sear:'往上颠锅，把石螺和香料炒香',rising:'旺火烧开，等锅里冒大泡',boil:def.reduce?'煮开了，转小火收汁':'汤滚了，拧到文火',skim:'先用漏勺撇去浮沫',slow:def.reduce?'小火收汁 · 等汤熬好':'文火慢熬 · 等汤熬好',rest:def.end+'！'}[pot.phase];
 let count=(j.served8||0)+1;
 return (def.scoops===2?'第 '+count+' / 2 勺　':'一小勺　')+'拖汤勺到右边的'+reel8(j.d)+'，松手浇入'
}
function liquidHue8(name){
 return stock8[name]?.c[1]||({'黄皮酱':'#d78d1b','酱汁':'#81370b','酱油膏':'#451a12','番茄汁':'#e73213','酸椒水':'#eb9423','酱油':'#562411','酸甜醋':'#ebaa38','不加辣油':'#ede4bf','牛巴原汁':'#772515','烧鸭腹中卤汁':'#b14413','烤鸭油':'#ed9620'})[name]||'#dc250b'
}
function batchItems8(n){
 let dark='#512917';
 let shell=()=>cut('M-22 2Q-25 -15 -4 -19L12 -22L24 -14L29 2L15 15Q-19 30 -22 2Z','#67402b',3)+p('M-20 6Q-4 8 3 -19L11 -21Q9 1 -11 14Z','#a56939')+mark('M-7 -15Q-2 0 -15 12M15 -15Q5 8 -4 15',2.6,dark)+e(-9,3,14,16,'#935427',line,2)+e(-8,4,10,12,'#2c1a1e','#dda358',2.7)+mark('M-14 -5Q-17 -1 -15 6M6 -12L4 -7',3,'#ffdea8');
 let bones=()=>g(0,0,cut('M-32 -14Q-40 -3 -31 15L27 21Q45 11 33 -17L-1 -10Z','#ffdbad',3)+p('M-20 4L18 9L22 17L-23 12Z','#e4a675')+e(-26,0,16,21,'#fff1c9','#814124',3)+e(-26,1,10,14,'#c58453','#eaad75',3)+e(-26,2,5,9,'#86402a')+mark('M-8 -6L12 -6',3,'#fffbde'),1,-4);
 let star=()=>rep(8,k=>g(0,0,cut('M-4 -6Q-8 -15 0 -25Q10 -13 4 -3Z','#b15a28',2.2)+e(0,-11,2,5,'#502214'),1,45*k))+e(0,0,6,6,'#803316',line,2);
 let ginger=()=>rep(3,k=>g(-17+k*15,-k*4,cut('M-23 -4Q-24 -15 6 -15L22 -8L19 9Q12 17 -13 12Z','#ffe087',2)+mark('M-13 -5Q-6 -11 7 -10',2,'#fffada'),.8,k*17+8));
 let herb=()=>g(0,0,cut('M-23 12Q-33 -14 15 -22Q33 -5 21 11L10 15L12 18Q-10 22 -23 12Z','#7e3b65',2.6)+mark('M-28 15L10 -14M-8 1L-12 -9M-15 8L4 10M2 -6L11 -5',2,'#d388a0'),.83);
 if(n==='焯过的石螺')return g(-19,-6,shell(),.86,-26)+g(17,6,shell(),.93,43)+g(-9,12,shell(),.78,9);
 if(n==='猪筒骨'||n==='清水和猪骨')return g(10,-7,bones(),.99,-24)+g(-7,7,bones(),.93,34);
 if(n==='姜蒜和香料')return g(-16,0,ginger(),.92)+g(19,-5,star(),.78)+g(17,10,cut('M-18 -4Q-22 -22 -8 -13Q0 -6 24 -7Q3 20 -18 -4Z','#e23813',2.4),1,11);
 if(n==='清水和紫苏')return g(-12,2,herb(),1.2,-20)+g(17,1,herb(),1,90);
 if(n==='清水和姜片')return ginger();
 if(n==='八角和桂皮')return g(7,3,r(-40,-9,83,17,5,'#ca6c31',line,2.7)+mark('M-27 -3h51',3,'#ffc96f')+e(36,0,7,9,'#7c3619',line,2),1,32)+g(-17,7,star(),1.1,9)+g(20,-9,star(),.81,-19);
 if(n==='罗汉果和豆豉')return e(-12,-2,27,25,'#835326',line,2.8)+mark('M-33 0Q-29 -17 -16 -19',5,'#ebad6f')+e(-10,-2,7,6,'#5c3216')+rep(13,k=>g(20+15*cos(k*2),10+10*sin(k*4),e(0,0,8,4,'#4b3026',line,1.8),1,19*k));
 if(n==='牛肉'||n==='香料牛巴')return food(n==='牛肉'?'瘦肉':'牛巴')+(n==='香料牛巴'?g(21,-10,star(),.7):'');
 if(['牛巴原汁','烧鸭腹中卤汁','烤鸭油'].includes(n))return e(0,0,49,27,liquidHue8(n),'#753b16',2)+mark('M-39 -4Q-25 -19 -11 -17M19 17L35 10',4,'#ffdf97');
 return food(n)
}
function stockPlate8(n,id,selected,passed){
 let fill=/清水/.test(n)?'#94dcf5':milk;
 let art=e(100,68,85,27,'#29232650')+p('M17 41Q24 98 101 98T183 41Z','#fff3d5',line,4)+mark('M23 58Q84 103 176 59',5,'#067587')+e(100,41,83,36,'#fffdf0',line,4)+e(100,41,71,27,fill,'#b89c6b',2.4)+g(99,36,batchItems8(n),1.35);
 return '<button class="plate8 '+(selected?'next8':'')+'" aria-label="下锅'+n+'" '+(!selected?'disabled':'onpointerdown="pickup8(event,\'add\')" onclick="click8(event,\'add\')"')+'>'+svg(200,109,art)+'<strong>'+(passed?'✓ ':'')+n+'</strong></button>'
}
let steel8=0;
function spoon8(color,filled=true,tiny=false){
 let k='dip8'+(++steel8);
 let ms=metal(k,chrome),metallic='url(#'+k+')';
 let h=mark('M27 -6L174 -111',21)+mark('M26 -6L174 -111',14,'#e2eef1')+mark('M26 -3L151 -92',5,'#7c919f')+g(179,-112,r(-67,-16,143,32,15,'#99401b',line,4)+r(-60,-12,125,9,5,'#f68232')+e(59,0,7,7,'#491d16','#ffca6f',2)+r(-67,-15,16,31,3,'#c1d8d8',line,3),1,-35);
 let bowl=p('M-76 0C-65 91 62 93 76 0Z',metallic,line,4.1)+mark('M-52 35Q2 80 56 32',4,'#f9ffff')+e(0,0,76,31,'#9fb3bb',line,4)+e(0,-1,69,25,'#425464','#f7ffff',3);
 let liquid=filled?e(0,2,67,22,color,'#753619',2)+e(-3,3,55,17,'#ffc9323b')+rep(13,i=>e(-54+9*i,2+sin(i*13)*10,2+i%6,2,i%2?'#fff29b':'#f7921a'))+mark('M-54 0Q-43 -11 -19 -12M31 15L48 10',3,'#ffec98'):'';
 return ms+h+g(0,0,bowl+liquid,tiny?.72:1)
}
function traySauce8(n){
 let c=liquidHue8(n),skip=n==='不加辣油',cnt=spice.indexOf(n);
 let tray=p('M-49 -1Q-45 37 0 37T49 -1Z','#fff4d5',line,3)+mark('M-38 19Q0 39 38 19',4,'#00768c')+e(0,0,49,23,'#ffffef',line,3)+e(0,2,43,17,c,'#794638',2)+rep(skip?0:14,k=>e(33*cos(k*11),sin(k*3)*10,2+k%3,1.5,k%2?'#ffcc42':'#fd9233'))+mark('M-34 -1Q-33 -6 -13 -9',3,'#fff0b7');
 if(skip)tray+=mark('M-17 -14L17 13M17 -14L-17 13',7,'#ce3721');
 else tray+=g(-4,0,bareSpoon8(c),.55);
 return svg(119,142,g(58,83,e(1,36,51,8,'#24192360')+tray)+r(3,105,112,33,8,'#fff2cd',line,3)+word(59,128,n,20,cnt>0?'#a62d17':line))
}
function bareSpoon8(color){
 return mark('M13 -3L92 -77',17)+mark('M13 -3L92 -77',10,'#deb36c')+e(0,0,31,14,'#dbe6ea',line,3)+e(0,0,26,9,color)
}
function ladleIcon8(n){
 return svg(110,80,g(28,46,spoon8(liquidHue8(n),true,false),.35))
}


// 炉台和钢锅。液面、火焰、蒸汽、撇沫、翻炒及汤勺共用营业时钟。
function wall8(){
 return cache('汤灶背景',()=>{
  let wall=grad('pantryWall','#69261d','#ee913e')+r(0,0,1280,720,0,'url(#pantryWall)')+rep(6,k=>rep(13,i=>g(i*110-(k%2)*55,42+k*61,r(0,0,110,61,4,'#fff89c0a','#6b1b2044',3)+r(5,3,97,5,2,'#fdd49733'))));
  let table=grad('table8','#d9dfdb','#8198a3')+r(0,390,1280,330,0,'url(#table8)',line,4)+r(0,378,1280,31,3,'#5f727f',line,4)+r(0,383,1280,7,1,'#f2fdff')+r(0,675,1280,48,0,'#475566',line,4)+r(0,684,1280,6,2,'#b4cad4')+rep(26,k=>r(k*143%1250,431+(k*61)%232,37+k%29,4,1,'#ffffff37'));
  let edge=metal('duct8','0:2a3541 65:64727a 68:80939c 79:99aab0 80:303741 96:17222c',true)+r(-8,-18,1298,112,3,'url(#duct8)',line,5)+rep(18,i=>g(25+i*75,28,mark('M-17 17L4 -16M-4 17L17 -16',6,'#283340')))+rep(2,i=>g(120+i*815,92,r(-59,0,119,16,8,'#ffe378',line,4)+r(-46,4,92,6,2,'#fffdec')+p('M-48 15L-168 300L194 295L48 15Z','#fff29818')));
  let rack=r(0,172,1280,10,5,'#9f4222','#52251b',3)+mark('M0 172H1280',3,'#ffce75');
  function spatula(k){
   return g(54+67*k,179,mark('M-6 -9Q4 -25 8 -8L0 7V112',8)+mark('M-6 -9Q4 -25 8 -8L0 7V112',4,'#adbfc7')+r(-8,11,16,56,5,'#813819',line,3)+(k===0?cut('M-10 110L-25 149H25L12 110Z','#9aafb5',3):e(0,133,26,31,'#a6bac1',line,3)+e(0,134,19,22,'#62757d','#e6e3ce',2)+(k===1?rep(7,i=>e(11*cos(i*3.59),14*sin(i*3.59)+134,2,2,line)):'')),1,-4+k*3)
  }
  return wall+edge+rack+rep(3,spatula)+rep(3,k=>g(950+k*103,182,mark('M0 -17v25',5)+rep(6,z=>g((z%2?1:-1)*9,12+z*14,cut('M0 0Q25 -1 23 42Q13 22 0 21T0 0Z','#d33116',3)+mark('M2 -1v-8',4,'#677334'),1,z%2?-14:48)),.94,11))+table
 })
}
function fire8(t,power=1){
 let flame=rep(11,i=>{
  let x=i*37-185,a=1+.22*sin(t*13+i*17)+.13*sin(t*25+i*21),col=power<.7?'#26abff':'#ff6816';
  return stretch(x,0,1,Math.max(.13,a*power),p('M-14 -2Q-24 -19 -9 -44L-7 -30Q4 -37 7 -62Q30 -24 16 -2Q5 8 -14 -2Z',col,power<.7?'#004cab':'#9d310f',2.7)+p('M-8 1Q-12 -8 3 -33Q2 -15 10 -10L8 1Z',power<.7?'#cdffff':'#ffe429'))
 });
 return e(0,17,286,49,'#1f1a2452')+r(-245,-17,490,55,20,'#343641',line,6)+e(0,-18,244,43,'#181e29',line,5)+e(0,-7,215,26,'#554653')+(power?flame:'')+mark('M-225 6Q8 35 227 6',9,'#1c1721')+mark('M-215 11Q8 39 217 11',3,'#818789')+r(-69,11,138,31,11,'#1e2732',line,3)+rep(4,k=>r(k*28-49,20,13,13,4,k<Math.round(power*3.2)?'#ffb422':'#4a5460'))
}
function potShell8(kind,wok){
 return cache('barrel8'+kind+wok,()=>{
 let id='sheen8'+Object.keys(stock8).indexOf(kind)+(wok?'w':'p'),tone='url(#'+id+')';
 let handles=rep(2,i=>g(i?239:-239,69,flip(mark('M-4 -42L69 -64Q96 -61 89 -41L65 -20L-7 -2',20)+mark('M-4 -42L69 -64Q96 -61 89 -41L65 -20L-7 -2',12,'#8193a1')+g(55,-51,r(-36,-13,82,31,10,'#314050',line,4)+mark('M-23 -4H32',4,'#8a9aa2'),1,-17),i?1:-1)));
 let body=cut('M-253 0L-239 169Q-239 228 0 231Q235 226 239 169L253 0Z',tone,6)+p('M-246 53Q0 192 246 53L243 115Q10 222 -243 111Z','#21354630')+p('M-236 168Q0 261 237 168Q217 224 0 228Q-204 226 -236 168Z','#2330405c')+mark('M-233 157Q0 255 232 157M-212 181Q-119 230 52 214',4,'#fffce9')+mark('M-230 74Q0 170 230 74',5,'#354452')+mark('M-227 80Q0 175 227 80',3.5,'#f6ffff')+rep(2,i=>g(i?216:-216,78,e(0,0,8,10,'#536070',line,2.5)+e(0,-3,5,5,'#f9f9da')));
 let pan=cut('M-261 0Q-209 214 0 218Q197 219 261 0Z','#243348',6)+mark('M-202 73Q-91 201 162 114',11,'#45576e')+mark('M-228 39Q-212 84 -181 111',6,'#a3b6b9')+g(229,32,mark('M-13 1L153 -77',31)+mark('M-13 1L153 -77',22,'#b2c9cd')+g(151,-75,r(-75,-21,198,42,20,'#a6441e',line,5)+r(-61,-13,167,10,5,'#f38638')+e(98,1,7,7,line),1,-26),1,-9);
 if(!wok&&kind!=='螺蛳汤'){
  let band={'卤水':'#832e1c','骨汤':'#007365','烧鸭卤汁':'#9c4f13','牛巴汁':'#313d60'}[kind];
  body+=p('M-241 104Q0 192 241 104L235 163Q8 255 -235 163Z',band)+mark('M-237 113Q0 201 237 113M-231 154Q0 246 231 154',3.5,'#ffe5a8')+p('M-208 121l41 12l3 51l-41 -13Z','#fff9d441')
 }
 let name=wok?'铁锅炒螺':stock8[kind].name;
 let sign=g(0,wok?153:156,r(-112,-30,224,60,19,'#4b201b',line,4)+r(-106,-26,212,52,15,wok?'#9e331b':kind==='卤水'?'#843520':kind==='骨汤'?'#126357':'#b7291a','#ffd38b',3)+word(0,11,name,31,'#fff7c7','#661f1d',3,'KaiTi,Microsoft YaHei')+rep(2,k=>e(k?92:-92,0,4,4,'#ffd368')));
 return metal(id,chrome)+metal(id+'v','0:344453 8:9aa6ac 25:e3e9e6 50:647885 80:384a54 100:9fb0b4',true)+(wok?pan:handles+body)+sign+e(0,0,261,109,tone,line,6)+e(0,-3,255,102,'none','#fffefa',4)+e(0,-3,244,95,wok?'#242333':'url(#'+id+'v)',line,4)+e(0,0,239,90,'none',wok?'#6a7483':'#d2e6eb',3.8)
 })
}
function brothSurface8(batch,t,wok=false,small=false){
 let {kind,phase,at,left}=batch,d=stock8[kind],loading=phase==='load'||phase==='sear',level=left/(5*d.scoops),slow=phase==='slow'?ease(clock-batch.since,0,d.reduce?1.65:3.7):0,final=phase==='ready'||phase==='rest',hot=!loading||wok&&at>0;
 let depth=loading?Math.max(.35,at/d.put.length):final?level:1;
 let water=!wok&&(kind!=='骨汤'||at>=2)&&at>0&&(kind!=='螺蛳汤'||at>=4);
 let [dark,main,oil,light]=d.c;
 let id='s8'+Object.keys(stock8).indexOf(kind)+(small?'small':'big');
 let y=13+(1-depth)*26,rx=231-(1-depth)*36,ry=77-(1-depth)*28;
 let uncooked=phase==='rising'&&!d.reduce?1-ease(clock-batch.since,0,1.07):0;
 let pool=water?e(0,y,rx,ry,loading&&!d.reduce?'#8fc4cb':dark,'#442b25',3)+e(0,y+6,rx-7,ry-8,loading&&!d.reduce?'#b3deda':main):e(0,19,208,67,wok?'#393441':'#556978','#2a2d32',3);
 if(uncooked)pool+=opacity(uncooked,e(0,y,rx,ry,'#b8d3cc'));
 if(water&&!loading)pool+=rep(small?19:46,i=>{
  let a=i*14.61+sin(t*1.1+i)*.09,q=.94*Math.sqrt(((i+1)*37%53)/53);
  return e(cos(a)*q*(rx-12),y+sin(a)*q*(ry-6),5+i%7,2+i%4,i%3===0?light:oil,dark,1)
 })+mark('M-172 '+y+'q21 -19 61 -24m222 52q23 -2 47 -17',5,light);
 let chunks='';
 for(let k=0;k<at;k++){
  let n=d.put[k],f=cache('chunk8'+n,()=>batchItems8(n));
  let map=[[[-104,13],[105,-5],[-36,-32],[39,33]], [[-131,19],[107,3],[11,-31],[-34,29]], [[-60,-10],[86,12]], [[-52,-6],[49,15]]][kind==='螺蛳汤'?0:kind==='卤水'?1:kind==='骨汤'?2:3];
  let [x,z]=map[k],q=phase==='sear'&&action8?.type==='flip'?action8.q:0,jump=Math.sin(Math.PI*q);
  if(d.reduce&&k===0||kind==='烧鸭卤汁'&&k===1)continue;
  let bob=hot?sin(4*t+k*7)*3:0,sub=final?.28:slow*.28;
  let faded=opacity(1-sub,g(x+sin(t*1.6+k)*7+88*jump,z+y*.68+bob-110*jump,f,(k===0||wok?1.56:1.23)*(1-sub*.33),k*29-9+2*bob+q*360));
  chunks+=faded;
  if(n==='焯过的石螺')chunks+=g(86-jump*16,34+bob-jump*118,f,1.16,19+q*360);
  if(n==='猪筒骨'&&kind==='骨汤')chunks+=g(31,38+bob,f,1.15,17)
 }
 if(water)chunks+=opacity(loading?.18:.22,e(0,y+11,rx-13,ry-19,loading?'#bddae1':main));
 if(phase==='skim')chunks+=opacity(action8?.type==='skim'?1-action8.q:1,rep(23,k=>e(43+sin(k*3.5)*89,20+cos(k*4)*28,18,8,'#f0e4c0','#c9b580',1.7)));
 if(hot&&water)chunks+=rep(small?7:phase==='boil'?34:15,k=>{
  let q=(t*(phase==='boil'?1.94:.92)+k*.151)%1,u=k*5.8;
  return opacity(.9*(1-q),e(sin(u)*(rx-36)*.97,y+cos(u*3)*(ry-26)-12*q,5+13*q,3+6*q,oil,light,2.6))
 });
 return pool+chunks
}
function kettle8(batch,t,z=1,mini=false){
 let {phase,kind,at}=batch,stir=phase==='sear'&&action8?.type==='flip',wok=kind==='螺蛳汤'&&at<=2&&(phase==='sear'||phase==='load'&&at<2);
 let pow=phase==='ready'||phase==='slow'||phase==='rest'?.49:phase==='load'&&!wok?.21:1.14;
 let v=stir?sin(Math.PI*action8.q):0,liquid=brothSurface8(batch,t,wok,mini);
 let steel=potShell8(kind,wok);
 let steamFX=pow>.24&&at>0?steam(0,-26,t,mini?.89:1.21,5):'';
 return g(0,0,g(0,239,fire8(t,mode==='prep'&&phase==='load'&&at===0?0:pow))+g(0,-8-38*v,steel+liquid+steamFX,1,-9*v),z)
}
function simmerBackdrop8(batch,j,pour){
 let title=stock8[batch.kind].name,source=saved.day;
 let plaque=g(753,93,r(-211,-38,422,76,22,'#482821',line,5)+r(-204,-33,408,66,18,'#9d2e14','#ffcc68',3)+word(0,12,(pour?'起勺':'汤灶')+' · '+title,35,'#ffedb2','#54221a',4)+rep(2,k=>g(k?176:-176,0,bloom,.83)));
 return wall8()+plaque
}
function rearPot8(j,x=735,y=154,z=.31){
 let k=potFor8(j.d.id),b=pantry8[k];
 if(!k||!b||b.phase!=='ready')return '';
 return '<div class="back8" style="left:'+x+'px;top:'+y+'px;width:'+Math.round(700*z)+'px;height:'+Math.round(485*z)+'px">'+svg(700,485,'<g transform="translate(350 180)" id="pilot8"></g>')+'</div>'
}


// 熬制和舀取均使用游戏时钟。暂停时保留每锅进度；切票时仍继续慢熬。
function potPage8(j,view){
 let key=potFor8(j.d.id),b=batch8(key),d=stock8[key],phase=b.phase,fill=view==='fill',isBoil=['skim','boil'].includes(phase);
 let act=fill?'ladle':phase==='sear'?'flip':phase==='skim'?'skim':phase==='boil'?'fire':'';
 let plates=fill?'':'<div id="prep8">'+d.put.map((name,i)=>stockPlate8(name,i,i===b.at&&phase==='load',i<b.at)).join('')+'</div>';
 let target=fill?'<div id="target8" aria-label="'+reel8(j.d)+'"></div>':'<div id="crock8" aria-label="熬汤锅"></div>';
 let controls='',msg=caption8(j,key);
 if(fill)controls='<button id="dip8" title="拖到右边或点一下舀取" aria-label="舀取'+key+'" onpointerdown="pickup8(event,\'ladle\')" onclick="click8(event,\'ladle\')"></button><div class="take8">锅里还剩 '+b.left+' 勺</div>';
 if(act&&!fill)controls='<button class="turn8 gloss6 '+(isBoil?'flame6':'')+'" id="turn8" onpointerdown="pickup8(event,\''+act+'\')" onclick="click8(event,\''+act+'\')">'+(act==='fire'?'转文火':act==='skim'?'撇浮沫':'颠锅炒螺 ↑')+'</button>';
 if(act==='flip'||act==='skim'||act==='fire'){
  let knob=act==='fire',name=knob?'拧到文火':act==='skim'?'用漏勺撇掉浮沫':'向上颠锅炒螺';
  let direct='<button id="'+(knob?'flame8':'crock8')+'" aria-label="'+name+'" onpointerdown="pickup8(event,\''+act+'\')" onclick="click8(event,\''+act+'\')"></button>';
  if(knob)controls+=direct;else target=direct
 }
 let art=simmerBackdrop8(b,j,fill);
 return '<div class="bay8 '+view+'" data-phase="'+phase+'">'+svg(1280,720,art+'<g id="scene8"></g>')+plates+target+controls+'<div class="cmd6">'+msg+'</div></div>'
}
function heatDial8(b,t){
 let {kind,phase}=b,slow=phase==='slow',ready=phase==='rest',boil=phase==='boil',d=stock8[kind];
 let dt=clock-b.since,q=phase==='rising'?norm(dt,0,1.07):ready?1:slow?norm(dt,0,d.reduce?1.65:3.7):phase==='load'?b.at/d.put.length:1;
 let label=phase==='load'?'备料 '+b.at+' / '+d.put.length:phase==='sear'?'猛火爆香':phase==='skim'?'撇去浮沫':boil?'已经烧开':phase==='rising'?'旺火烧开':ready?d.end:d.reduce?'小火收汁':'文火慢熬';
 let meter=r(-175,-39,350,74,21,'#262631',line,4)+word(0,-6,label,25,milk)+r(-151,5,302,16,7,'#504951',line,3)+r(-149,7,298*q,12,6,ready||slow?'#b9ec55':'#ffac36');
 let dial=knobArt9(b)
 return g(554,173,meter)+g(977,501,dial,.94)
}
function knobArt9(b){
 let {kind,phase}=b,slow=phase==='slow',ready=phase==='rest'||phase==='ready',dt=clock-b.since;
  let dial=g(0,0,e(0,0,68,68,'#26313c',line,5)+e(0,0,58,58,'#909da2','#cadade',3)+e(0,0,49,49,'#222b38',line,3)+rep(9,k=>g(0,0,r(-3,-65,6,12,2,k>5?'#ff5c2a':'#e5feec'),1,-109+27*k))+g(0,0,r(-15,-42,30,86,11,'#495665',line,4)+r(-8,-40,16,22,5,'#ffc42a'),1,slow?65-140*ease(dt,0,.28):ready?-75:phase==='load'&&!(kind==='螺蛳汤'&&b.at<2)?-96:65)+word(-85,46,'小',21,milk,line,4)+word(85,46,'大',21,milk,line,4));
 return dial
}
function filledDish8(j,key,f){
 // 汤粉逐勺抬高汤面，干拌粉只淋汁，不浸没粉条。
 let v=(j.served8||0)+f,depth=v/stock8[key].scoops;
 if(j.status==='build'){
  let meal=bare(bowl(j.d.id,bowlContents(j),false,0,'',j.scatter||{},{key,depth}));
  return g(563,304,meal,1.03)+opacity(depth*.53,steam(801,414,clock,.68,4))
 }
 let laoyou=j.d.id===3,d=stock8[key],items=j.basePlaced.filter(n=>!rawNoodles.includes(n)&&!liquids.includes(n));
 let vessel=laoyou?cut('M-219 -12Q-162 145 -12 148Q171 142 218 -9Z','#233044',6)+mark('M-155 78Q-54 144 95 105',9,'#637783')+g(158,7,mark('M0 0l110 25',26)+mark('M0 0l110 25',18,'#be5822'),1,4):
 metal('blanch8',chrome)+cut('M-209 -10L-190 104Q-174 157 -1 153Q165 154 191 105L209 -10Z','url(#blanch8)',5)+mark('M-181 99Q0 165 182 99',5,milk);
 let x=laoyou?217:209,foodart=items.map((n,k)=>g(-117+k*106,5+17*sin(7*k),food(n),1.36,k*10)).join('');
 return g(800,419,g(0,156,fire8(clock,.67),.75)+vessel+e(0,0,x,84,laoyou?'#201d28':'#657682',line,5)+e(0,0,x-8,77,'none','#a2a9ac',3)+opacity(depth?.6+.4*depth:0,e(0,18-14*depth,133+depth*61,40+29*depth,laoyou?'#e47e23':d.c[1])+rep(33,i=>e(137*sin(i*24),18+36*cos(i*3.7),6,3,'#ffcb3b')))+foodart+steam(9,-6,clock,.7,4))
}
function splash8(x,y,t,q,size,c){
 let stream=hold(q,.28,.43,.74,.94);
 if(!stream)return '';
 let w=stream*size,dy=size===10?126:141;
 let path='M'+x+' '+(y-dy)+'q-12 33 4 75t-4 72';
 return mark(path,w+3,'#753316')+mark(path,w,c)+mark(path,w*.27,'#ffcd69')+e(x,y+3,w*1.56,w*.4,c,'#ffe379',2)+rep(11,k=>{
  let f=(q*4+.7*k)%1;
  return opacity(stream*(1-f),e(x+(k%2?1:-1)*(w+f*65),y-7-sin(f*Math.PI)*(40+k*3),5,9,c,'#ffe59d',2))
 })
}
function onTray8(x,y){return x>=556&&x<=1050&&y>=236&&y<=610}
function mouse8(ev){let box=app.getBoundingClientRect(),z=box.width/1280;return [(ev.clientX-box.left)/z,(ev.clientY-box.top)/z]}
function fillArt8(j,b,t){
 let a=action8,q=a?.q||0,k=b.kind,d=stock8[k],tiny=d.scoops===1,scale=tiny?.82:1;
 let sx=285,sy=320,dy=j.status==='cook'?428:430,dx=788;
 let lift=ease(q,0,.31),tilt=hold(q,.27,.45,.76,.97);
 let x=sx,y=sy,dir=0;
 if(grab8?.op==='ladle'&&grab8.moved){
  x=grab8.x;y=Math.min(522,grab8.y-48);dir=6;
 }else if(a){
  x=mix(a.x,dx-45*scale,lift)+tilt*sin(q*9)*(tiny?60:16);y=mix(a.y,dy-164,lift)-sin(lift*Math.PI)*51+tilt*18;dir=tilt*41;
 }
 let grab=grab8?.op==='ladle',near=grab&&onTray8(grab8.x,grab8.y),fraction=norm(q,.34,.86);
 let pot=g(287,328,kettle8(b,t,.8));
 let target=filledDish8(j,k,fraction);
 let hint=g(801,230,r(-162,-33,324,62,28,'#38222a',line,3)+r(-157,-31,314,56,26,near?'#29832e':'#006c64','#fff2a9',3)+word(0,6,near?'松手浇入！':tiny?'一小勺 · 淋匀':(j.served8?'再来一勺':'第一勺')+' → '+reel8(j.d),25,milk)+g(0,40+sin(6*t)*5,p('M-19 -8H19L0 14Z','#ffe035',line,3)));
 let spoon=g(x,y,spoon8(d.c[1],q<.82,tiny),scale,dir);
 let swirl=splash8(x+(tiny?31:53)*scale,dy,t,q,tiny?10:30,d.c[1]);
 let ripple=!grab&&!a?g(228,214+6*sin(t*5),r(-111,-29,222,53,22,'#fbf1c9',line,4)+word(0,7,'拖动汤勺  →',25,'#742b18')+p('M-10 23L18 45L21 23','#fbf1c9',line,3)):'';
 return pot+target+(!a?hint:'')+swirl+spoon+ripple
}
function paint8(force=false){
 let main=$('scene8'),mini=$('pilot8');
 if(!main&&!mini||!current)return;
 let view=mode8(current),j=current,key=potFor8(j.d.id),b=pantry8[key];
 if(!b)return;
 let t=clock,el=main||mini,k=Math.floor(t*(mini?10:28));
 if(!force&&k===+el.dataset.paint)return;el.dataset.paint=k;
 if(mini){mini.innerHTML=kettle8(b,t,1,true);return}
 if(view==='fill'){main.innerHTML=fillArt8(j,b,t);return}
 let q=action8?.q||0,details=stock8[key],fx='',hot=b.phase==='boil'||b.phase==='skim';
 if(action8?.type==='add'){
  let fromX=action8.x,fromY=action8.y,name=details.put[b.at],liquid=/清水|原汁|肉汁|腹中卤汁|烤鸭油/.test(name);
  if(liquid){
   let jug=g(453,195,traySauceBody8(name),1.6,10+59*hold(q,0,.29,.69,1));
   fx=opacity(hold(q,0,.14,.87,1),jug)+splash8(525,338,t,q,25,/清水/.test(name)?'#9adcfa':liquidHue8(name))
  }else fx=g(mix(fromX,560,q),mix(fromY,335,q)-sin(q*Math.PI)*89,batchItems8(name),1.7+.2*sin(q*3),q*290);
 }else if(action8?.type==='skim')fx=g(550+200*q,366-133*q,bareSkim8(),1,-12*q);
 let focus=!action8&&b.phase==='load'&&grab8?e(552,334,221,85,'#ffee8633','#ffec83',5):'';
 let hint=action8?'':b.phase==='sear'?g(565,238+8*sin(6*t),word(0,10,'↑ 颠锅',28,milk,line,6)):hot?g(915,337,word(0,2,b.phase==='skim'?'撇沫 ↓':'转小火 ↓',25,milk,line,6)):'';
 if(grab8?.op==='flip'&&grab8.moved)hint=g(565,230,word(0,8,'松手颠锅！',27,milk,line,6));
 if(grab8?.op==='add'&&grab8.moved)fx+=g(grab8.x,grab8.y-22,batchItems8(details.put[b.at]),1.72,-6);
 main.innerHTML=g(551,342,kettle8(b,t,1.01))+heatDial8(b,t)+focus+hint+fx
}
function bareSkim8(){
 return mark('M24 0L209 -103',23)+mark('M24 0L209 -103',15,'#c0cccc')+e(0,0,74,32,'#bacecf',line,4)+rep(24,i=>e(sin(i*7)*54,cos(i*4)*21,4,3,'#71878a'))+rep(18,i=>e(34*cos(i*4),sin(2*i)*18,10,6,'#fff0c9'))
}
function traySauceBody8(name){
 let water=name.includes('清水');
 return cut('M-57 -2Q-49 67 0 65Q48 66 57 -2Z','#dae6e7',4)+e(0,-3,57,25,'#839092',line,3.5)+e(0,-1,52,21,water?'#a9ddf4':liquidHue8(name))+mark('M-45 -7l27 -8',4,'#fff6d7')
}


function soupSound8(pouring=false,vol=.09){
 if(!saved.sound)return;
 try{
  audio=audio||new AudioContext();
  let r=audio.sampleRate,end=pouring?.76:.39,b=audio.createBuffer(1,Math.floor(end*r),r),d=b.getChannelData(0),a=0,v=0;
  for(let i=0;i<d.length;i++){
   let t=i/r,n=Math.random()*2-1;
   a+=(n-a)*(pouring?.099:.74);v+=(n-v)*.018;
   d[i]=(a-v)*Math.sin(t*Math.PI/end)*vol*(1+.37*sin(13*t)+.17*sin(51*t))
  }
  let node=audio.createBufferSource();node.buffer=b;node.connect(audio.destination);node.start();
  if(pouring)for(let i=0;i<5;i++){
   let note=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+.06+i*.14,freq=236+Math.random()*137;
   note.frequency.setValueAtTime(freq,t);note.frequency.exponentialRampToValueAtTime(freq*1.9,t+.085);gain.gain.setValueAtTime(.019,t);gain.gain.exponentialRampToValueAtTime(.001,t+.088);note.connect(gain).connect(audio.destination);note.start(t);note.stop(t+.09)
  }
 }catch{}
}
function canPress8(type){
 if(modal||drag||grab8||slipDrag||action8)return false;
 if(mode==='prep')return !!dawn9&&active9().phase===({add:'load',flip:'sear',skim:'skim',fire:'boil'})[type];
 if(!current)return false;
 let key=potFor8(current.d.id),b=pantry8[key],view=mode8(current);
 return view==='fill'?type==='ladle':view==='brew'&&b.phase===({add:'load',flip:'sear',skim:'skim',fire:'boil'})[type]
}
function stopGrab8(){
 if(!grab8)return;
 grab8=null;if(drag?.kind==='pot8')drag=null;
 window.removeEventListener('pointermove',move8);window.removeEventListener('pointerup',up8);window.removeEventListener('pointercancel',stopGrab8);
 document.querySelector('.bay8')?.classList.remove('pull8')
}
function pickup8(ev,op){
 if(ev.button>0||!canPress8(op))return;
 ev.preventDefault();
 let [x,y]=mouse8(ev);grab8={op,id:ev.pointerId,x,y,bx:x,by:y,moved:false};drag={kind:'pot8'};
 ev.currentTarget.setPointerCapture(ev.pointerId);
 window.addEventListener('pointermove',move8);window.addEventListener('pointerup',up8);window.addEventListener('pointercancel',stopGrab8);
 document.querySelector('.bay8').classList.add('pull8');
 if(op==='ladle')metalTap()
}
function move8(ev){
 if(grab8?.id!==ev.pointerId)return;
 let [x,y]=mouse8(ev),a=grab8;
 a.x=x;a.y=y;if(Math.hypot(x-a.bx,y-a.by)>11)a.moved=true
}
function up8(ev){
 if(!grab8||grab8.id!==ev.pointerId)return;move8(ev);
 let {op,x,y,moved,bx,by}=grab8;
 stopGrab8();if(!canPress8(op))return;
 if(moved&&op==='ladle'&&!onTray8(x,y)){toast('把勺子拖到右边，或点一下汤勺。');paint8(true);return}
 if(moved&&op==='add'&&mode==='prep'){
  let p=stovePos9(dawn9.focus);
  if(Math.abs(x-p.x)>p.span*.49||y<140||y>474){toast('这份料要进 '+(dawn9.focus+1)+' 号灶，点碟子也可以下锅。');paintDawn9(true);return}
 }
 if(moved&&op==='add'&&mode!=='prep'&&(x<264||x>866||y<167||y>574)){toast('对准锅口放进去，也可以点一下配料。');paint8(true);return}
 if(moved&&op==='flip'&&y>=by){toast('向上颠锅，或点一下颠锅按钮。');return}
 launch8(op,x,y,moved)
}
function click8(ev,op){
 if(ev.detail===0&&canPress8(op))launch8(op,140,321,false)
}
function launch8(op,x,y,moved){
 if(!canPress8(op))return;
 let j=current,b=mode==='prep'?active9():batch8(potFor8(j.d.id)),d=stock8[b.kind];
 if(op==='add'&&mode==='prep'&&!moved){let r=document.querySelector('.next8').getBoundingClientRect();[x,y]=mouse8({clientX:r.x+r.width/2,clientY:r.y+r.height/2})}
 if(op==='fire'){metalTap();phase8(b,'slow');return}
 let liquid=/清水|原汁|肉汁|腹中卤汁|烤鸭油/.test(d.put[b.at]||'');
 if(op==='ladle'&&!moved){x=285;y=320}
 if(op==='ladle'&&moved)y=Math.min(y-48,450);
 if(op==='add'&&moved)y-=mode==='prep'?24:65;
 action8={type:op,x,y,j,b,start:clock,q:0,duration:op==='ladle'?1.08:op==='flip'?.94:op==='skim'?.62:liquid?.83:.42};
 lockScene(true);toastEl.hidden=true;
 if(op==='add'||op==='flip')soupSound8(liquid,op==='flip'?.23:.145);
 if(op==='skim')metalTap()
}
function phase8(b,phase){
 b.phase=phase;b.since=clock;
 if(mode==='prep'){refresh9();return}
 if(current&&station!=='order'&&potFor8(current.d.id)===b.kind&&current.status==='cook'){
  render();
  if(phase==='ready')toast(stock8[b.kind].end+'，留在后灶保温。')
 }else{
  if(phase==='ready')toast(stock8[b.kind].name+'熬好了！');
  if(!drag&&!slipDrag)paintRail()
 }
}
function resolve8(a){
 const {b,j,type}=a;action8=null;lockScene(false);
 if(current!==j||j?.done||(mode==='prep'&&active9()!==b))return;
 if(type==='add'){
  b.at++;
  phase8(b,b.kind==='螺蛳汤'&&b.at===2?'sear':b.at===stock8[b.kind].put.length?'rising':'load')
 }else if(type==='flip'){phase8(b,'load')}
 else if(type==='skim'){phase8(b,'boil')}
 else if(type==='ladle'){
  if(serveTarget8(j)!==b.kind||b.left<1)return;
  b.left--;j.served8=(j.served8||0)+1;
  if(j.served8<stock8[b.kind].scoops){metalTap();render();return}
  j.broth8=true;
  if(j.status==='cook')dropBase(b.kind);
  else dropIngredient(j.buildLeft.find(x=>x.name===b.kind).key);
 }
}
function process8(){
 let a=action8;
 if(a){
  a.q=norm(clock-a.start,0,a.duration);
  if(a.type==='ladle'&&!a.sound&&a.q>.25){a.sound=true;soupSound8(true,.27)}
  if(a.q>=1)resolve8(a);
 }
 for(let b of Object.values(pantry8)){
  let time=clock-b.since;
  if(b.phase==='rising'&&time>1.07){beep(750,.1);phase8(b,b.kind==='骨汤'?'skim':'boil')}
  else if(b.phase==='slow'&&time>=(stock8[b.kind].reduce?1.65:3.7)){beep(880,.16);beep(1130,.13,.12);phase8(b,'rest')}
  else if(b.phase==='rest'&&time>.75)phase8(b,'ready')
 }
 if(mode==='prep')paintDawn9();else paint8()
}
function cancel8(){if(action8){action8=null;lockScene(false)}stopGrab8()}
window.addEventListener('blur',stopGrab8)


// 清晨后厨没有顾客或粉单。分灶计时，起锅后才交给营业流程。
let dawn9=null;
function prepShift(kind='free'){
 cancel8();hideModal();storyMode=kind;mode='prep';station='prep';jobs=[];current=null;clock=0;
 goal=kind==='story'?4:dayPlan.length;arrivals=0;dayEarn=dayStars=0;nextArrival=Infinity;
 let a=storyRecord(),story=kind==='story';
 let ids=(story?chapterPlan[a.chapter].orders:dayPlan).map(v=>v.id);
 let keys=Object.keys(stock8).filter(key=>ids.some(i=>potFor8(i)===key));
 resetPots8(story);
 dawn9={keys,ids,focus:0,last:-1,dirty:false};
 for(let key of keys){
  let b=batch8(key);
  if(story&&a.pages%4){b.phase='ready';b.at=stock8[key].put.length}
 }
 if(story||kind==='tour')tour13.restore();
 if(!keys.length||story&&a.pages%4||kind==='tour'&&tour13.desk().bills.length){openDay9();return}
 toastEl.hidden=true;renderDawn9();if(story)comic12.dawn(a.chapter);beep(654,.13);beep(826,.16,.14)
}
function active9(){return pantry8[dawn9.keys[dawn9.focus]]}
function ready9(){return dawn9.keys.filter(k=>pantry8[k].phase==='ready').length}
function openDay9(){
 if(mode!=='prep'||!dawn9||modal||grab8||action8||ready9()!==dawn9.keys.length)return;
 dawn9=null;toastEl.hidden=true;mode='day';station='order';clock=0;
 arrivals=storyMode==='story'?storyRecord().pages%4:storyMode==='tour'?tour13.desk().bills.length:0;
 newArrival();nextArrival=pace().interval;render();if(arrivals===1)shopMovie(false)
}
function stovePos9(i){
 const n=dawn9.keys.length,span=n===1?678:n===2?577:1240/n,z=Math.min(.733,span/709);
 return {x:640+(i-(n-1)*.5)*span,y:445-z*257,span,z}
}
function select9(i){
 if(mode!=='prep'||i<0||i>=dawn9.keys.length||action8||grab8||modal||i===dawn9.focus)return;
 dawn9.focus=i;beep(525,.087);toastEl.hidden=true;refresh9()
}
function todo9(){
 let wait=-1;
 for(let k=1;k<dawn9.keys.length;k++){
  const i=(dawn9.focus+k)%dawn9.keys.length,phase=pantry8[dawn9.keys[i]].phase;
  if(['sear','skim','boil','load'].includes(phase))return i;
  if(phase!=='ready')wait=i
 }
 return wait
}
function stoveName9(key){return key==='卤水'?'桂林卤水':stock8[key].name}
function dayArt9(){
 let sign=g(640,53,r(-230,-48,460,97,22,'#582b23',line,5)+r(-222,-41,444,82,16,'#9e2817','#ffb454',4)+r(-210,-32,420,64,11,'none','#c94a1e',3)+word(0,16,'开 店 备 料',47,'#fff4bc','#58211b',6,'KaiTi,Microsoft YaHei')+g(-166,0,bloom,1.21)+g(166,0,bloom,1.21));
 let sun=g(66,50,rep(10,i=>g(0,0,r(-4,-41,8,16,4,'#ffce4d',line,2),1,36*i))+e(0,0,24,24,'#ffb737',line,3)+mark('M-14 -9q5 -8 16 -8',5,'#fff7bc')+r(-49,14,91,13,7,'#ffeabf',line,3)+r(-23,29,55,7,4,'#ffdfad',line,2));
 let tag=g(1129,50,mark('M-101 0L-102 -71M101 0L102 -71',8)+r(-126,-33,252,66,11,'#f1b357',line,5)+r(-118,-26,236,52,6,'#70402b','#fff0af',3)+word(0,11,'还没开门',32,'#fff0c3')+rep(2,k=>e(k?94:-94,1,6,6,'#ffc459',line,2)),1,3);
 let counter=grad('tile9','#eef9f3','#7b949c')+r(-5,344,1290,155,8,'url(#tile9)',line,5)+r(0,350,1280,12,2,'#455360')+r(0,354,1280,4,1,'#c3d3cf')+rep(14,i=>g(i*101,380+35*sin(i*4),p('M0 0h70l-31 4h-72Z','#ffffff63')))+r(0,454,1280,37,0,'#536875',line,5)+r(0,458,1280,6,1,'#d2e2e8');
 let bench=r(0,483,1280,255,0,'#813521',line,4)+rep(4,i=>r(-3,i*61+491,1288,59,3,i%2?'#a14c2c':'#a9542b','#622823',3)+r(0,i*61+494,1280,5,0,'#db8246'))+rep(34,i=>r((i*317)%1280,505+197*(i*83%137)/137,42+i%73,4,2,'#6e352657'));
 return wall8()+sign+sun+word(242,61,'早市 · 第 '+(storyMode==='story'?storyRecord().chapter+1:saved.day)+' 天',32,'#fff3b2',line,5)+tag+counter+bench
}
function renderDawn9(){
 app.classList.remove('at-home','story-shift');area.dataset.station='prep';$('header').innerHTML='';
 const groups=dawn9.keys.map((key,i)=>'<g id="vessel9-'+i+'"></g>').join('');
 const btns=dawn9.keys.map((key,i)=>{
  let {x,span}=stovePos9(i);
  return '<button class="burner9" id="burner9-'+i+'" aria-label="'+(i+1)+'号灶 '+stoveName9(key)+'" style="left:'+(x-span*.49)+'px;width:'+(span*.98)+'px" onclick="stoveClick9(event,'+i+')" onpointerdown="stoveDown9(event,'+i+')"><b><i>'+(i+1)+'</i>'+stoveName9(key)+'</b><span></span><em><s></s></em></button>'
 }).join('');
 area.innerHTML='<main class="stage-main zone6"><div class="bay8 dawn9">'+svg(1280,720,dayArt9()+groups+'<g id="fx9"></g>')+btns+'<div id="shelf9"></div></div></main>';
 nav.innerHTML='<div class="tools9"><button class="oval6" aria-label="暂停备料" onclick="pause9()">Ⅱ 暂停</button><button class="oval6" aria-label="切换声音" onclick="toggleSound()">'+icon(saved.sound?'sound':'mute')+'</button></div><div id="guide9"></div><button class="gloss6" id="unlock9" onclick="openDay9()"></button>';
 lastFrame=performance.now();refresh9()
}
function stoveDown9(ev,i){
 if(i!==dawn9.focus)return;
 let type=({sear:'flip',skim:'skim',boil:'fire'})[active9().phase];if(type)pickup8(ev,type)
}
function stoveClick9(ev,i){
 if(i!==dawn9.focus){select9(i);return}
 let t=({sear:'flip',skim:'skim',boil:'fire'})[active9().phase];
 if(t)click8(ev,t)
}
function pause9(){
 if(mode!=='prep'||modal)return;
 showModal('<h1>开店前的后厨</h1><p style="text-align:left">点锅换灶。把亮起的食材拖进选中的锅，或点碟子下料。水开了转小火，趁慢熬时去备另一锅。所有锅都转入保温后，点「挂牌营业」迎客。</p><p>备料时没有顾客排队。暂停会停住每一口锅。回首页再来，今天的备料会重新开始。</p><button class="button gold" onclick="hideModal()">继续备料</button> <button class="button" onclick="hideModal();home()">回首页</button>')
}
function refresh9(){
 if(mode!=='prep'||!dawn9)return;
 if(grab8){dawn9.dirty=true;return}
 dawn9.dirty=false;
 const n=dawn9.keys.length,num=ready9(),all=num===n;
 let b=active9(),d=stock8[b.kind],ph=b.phase,cmd=({sear:'flip',skim:'skim',boil:'fire'})[ph];
 for(let [i,key] of dawn9.keys.entries()){
  let cur=pantry8[key],def=stock8[key],btn=$('burner9-'+i);
  btn.classList.toggle('spacious9',n<3);
  btn.classList.toggle('picked9',i===dawn9.focus&&!all);
  btn.classList.toggle('hot9',['sear','boil','skim'].includes(cur.phase));
  btn.classList.toggle('okay9',cur.phase==='ready');
  btn.setAttribute('aria-pressed',i===dawn9.focus);
  btn.querySelector('span').textContent=({load:cur.at?'下料 '+cur.at+'/'+def.put.length:'等下料',sear:'↑ 颠锅炒螺',rising:'旺火烧开',skim:'撇浮沫',boil:'汤滚了！转文火',slow:def.reduce?'小火收汁':'文火慢熬',rest:'关小火',ready:'✓ 保温中'})[cur.phase]
 }
 let plates=d.put.map((name,i)=>stockPlate8(name,i,ph==='load'&&b.at===i,b.at>i)).join('');
 let swap=todo9(),next=swap<0?'等汤熬好':'转到 '+(swap+1)+' 号灶 ›';
 let label=cmd?({flip:'颠锅炒螺 ↑',skim:'撇浮沫',fire:'转文火'})[cmd]:next;
 let heat=cmd?'<button id="turn8" class="gloss6 flame6" onpointerdown="pickup8(event,\''+cmd+'\')" onclick="click8(event,\''+cmd+'\')">'+label+'</button>':
 '<button id="other9" class="gloss6" '+(swap<0?'disabled':'onclick="select9('+swap+')"')+'>'+next+'</button>';
 let uses=[...new Set(dawn9.ids.filter(i=>potFor8(i)===b.kind).map(i=>recipes[i].name))].join('、');
 let intro='<section><small>'+(dawn9.focus+1)+' 号灶</small><strong>'+stoveName9(b.kind)+'</strong><span>'+uses+'</span></section>';
 let doneArt=g(127,126,rep(2,i=>g(-43+i*91,8+19*i,spoon8(i?'#964210':'#f0801a'),.58,-12)));
 let banner=svg(1280,235,doneArt+g(682,119,r(-348,-82,696,164,30,'#fce9af',line,5)+r(-336,-72,672,144,22,'none','#bf522b',4)+word(0,-1,'汤卤备齐，开门迎客！',46,'#9d3017')+word(0,47,'每锅单独保温，用哪一锅就从哪一锅舀。',25,'#66341c'))+g(1130,119,g(-61,-65,bare(stackSteel()),.67)));
 $('shelf9').innerHTML=all?banner:intro+'<div id="prep8">'+plates+'</div><aside><div id="knob9">'+svg(224,158,'<g id="dial9"></g>')+(cmd==='fire'?'<button id="flame8" aria-label="拧到文火" onpointerdown="pickup8(event,\'fire\')" onclick="click8(event,\'fire\')"></button>':'')+'</div>'+heat+'</aside>';
 let guide=ph==='ready'?'这锅已经熬好，点另一口锅继续备料':caption8(null,b.kind).replace('等汤熬好',swap>=0?'可以去备另一锅':'等香味熬出来');
 $('guide9').textContent=all?'准备好了！挂牌后，第一位客人才会进店。':guide;
 let button=$('unlock9');button.disabled=!all;button.textContent=all?'挂牌营业':'已备 '+num+' / '+n+' 锅';
 paintDawn9(true)
}
function meter9(b){
 let d=stock8[b.kind],dt=clock-b.since;
 return b.phase==='slow'?norm(dt,0,d.reduce?1.65:3.7):b.phase==='rising'?norm(dt,0,1.07):b.phase==='load'?b.at/d.put.length:1
}
function paintDawn9(force=false){
 if(!dawn9||mode!=='prep')return;
 if(!grab8&&dawn9.dirty){refresh9();return}
 let tick=Math.floor(clock*28);if(!force&&tick===dawn9.last)return;dawn9.last=tick;
 let a=action8,each=dawn9.keys.length,selected=dawn9.focus;
 dawn9.keys.forEach((key,i)=>{
  const b=pantry8[key],{x,y,z,span}=stovePos9(i),active=i===selected;
  if(!force&&!active&&(tick+i)%3)return;
  let focus=active&&b.phase!=='ready';
  let halo=focus?e(0,241,335,92,'#ffe07798','#fff5be',8)+e(0,241,315,80,'#f7ab40','#ce590e',5):'';
  const art=kettle8(b,clock,1,!active),cue=focus&&!a&&grab8?.op==='add'?e(0,-3,245,103,'#fffa7b44','#ffe44b',9):'';
  $('vessel9-'+i).innerHTML=g(x,y,halo+art+cue,z);
  $('burner9-'+i).querySelector('s').style.width=100*meter9(b)+'%';
 });
 let b=active9(),d=stock8[b.kind],pos=stovePos9(selected),fx='';
 if($('dial9'))$('dial9').innerHTML=g(110,73,knobArt9(b),.91);
 if(a){
  let q=a.q,x=pos.x,y=pos.y,z=pos.z;
  if(a.type==='add'){
   let name=d.put[b.at],wet=/清水|原汁|肉汁|腹中卤汁|烤鸭油/.test(name);
   if(wet){
    let f= ease(q,0,.28);
    let pot=g(mix(a.x,x-72*z,f),mix(a.y,y-137*z,f)-35*sin(f*Math.PI),traySauceBody8(name),1.24*z+.33,10+59*hold(q,.18,.32,.72,1));
    fx=opacity(hold(q,0,.1,.84,1),pot)+g(x,y+12*z,splash8(0,0,clock,q,24,/清水/.test(name)?'#9adcfa':liquidHue8(name)),z);
   }else fx=g(mix(a.x,x,q),mix(a.y,y,q)-sin(q*Math.PI)*101,batchItems8(name),1.53-q*.53,q*285)
  }else if(a.type==='skim')fx=g(x+(225*q-50)*z,y+(32-131*q)*z,bareSkim8(),z,-16*q)
 }else if(grab8?.moved&&grab8.op==='add')fx=g(grab8.x,grab8.y-22,batchItems8(d.put[b.at]),1.59,-8);
 $('fx9').innerHTML=fx
}

const $=id=>document.getElementById(id), app=$('game'),area=$('workarea'),nav=$('nav'),overlay=$('overlay'),toastEl=$('toast'),STORE_KEY='guiyi-mifenjie-v2';
const upgrades=[['铜制漏勺','煮粉火候区加宽',35],['清凉茶水','等候顾客耐心下降放慢',50],['老字号招牌','每碗小费增加两元',80]];
let saved={day:1,cash:0,stars:0,upgrades:[],sound:true};try{Object.assign(saved,JSON.parse(localStorage.getItem(STORE_KEY)||'{}'))}catch{}
let mode='home',station='order',jobs=[],current=null,goal=5,arrivals=0,clock=0,nextArrival=0,dayEarn=0,dayStars=0,modal='',drag=null,dragGhost=null,audio=null,lastFrame=performance.now(),toastTimer=0,renderMotion='';
function persist(){try{localStorage.setItem(STORE_KEY,JSON.stringify(saved))}catch{}}
function upgrade(i){return saved.upgrades.includes(i)}
function beep(f,d,t0){if(!saved.sound)return;try{audio=audio||new AudioContext();let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+(t0||0);o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.075,t);g.gain.exponentialRampToValueAtTime(.0001,t+(d||.1));o.connect(g).connect(audio.destination);o.start(t);o.stop(t+(d||.1))}catch{}}
function metalTap(){if(!saved.sound)return;try{audio=audio||new AudioContext();let t=audio.currentTime;[[920,.06,.05],[1430,.045,.028],[510,.08,.018]].forEach(([f,d,v])=>{let o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.88,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d)})}catch{}}
function toast(s){clearTimeout(toastTimer);toastEl.textContent=s;toastEl.hidden=false;toastTimer=setTimeout(()=>toastEl.hidden=true,1400)}
function hideModal(){cast7=null;modal='';overlay.hidden=true;overlay.innerHTML='';for(let el of [$('header'),area,nav])el.inert=!!action8;lastFrame=performance.now()}
function showModal(contents,wide){stopGrab8();resetSlip();clearDrag();overlay.dataset.exit="";for(let el of [$('header'),area,nav])el.inert=true;modal='dialog';overlay.hidden=false;overlay.innerHTML='<section class="modal '+(wide?'wide':'')+'" role="dialog" aria-modal="true">'+contents+'</section>'}
function clockLabel(){let n=Math.max(0,150-Math.floor(clock));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function home(){cancel8();dawn9=null;dayEarn=dayStars=0;toastEl.hidden=true;storyMode='free';mode='home';current=null;station='order';renderHome()}
function statusLabel(j){let text=badge8(j);if(text)return text;return j.status==='wait'?'待接单':j.status==='cook'?'煮粉中':j.status==='build'?'拌粉中':j.status==='serve'?'等出餐':'已出餐'}
function holdsHeat(j=current){return storyMode==='tour'||pace().hold||j?.story||mode==='practice'}
function heatPosition(j=current){
 if(!j||j.heatStart==null)return 50;
 let elapsed=clock-j.heatStart;
 if(holdsHeat(j))return Math.min(52,2+elapsed*10);
 return Math.min(99,2+elapsed*pace().heat)
}
function updateStoves(){
 for(let j of jobs){
  if(j.done||j.heatStart==null)continue;
  let gauge=document.querySelector('[data-heat="'+j.uid+'"]');if(gauge)gauge.value=heatPosition(j);let q=document.querySelector('[data-uid="'+j.uid+'"]'),x=heatPosition(j),ready=x>=(upgrade(0)?33:37),burnt=x>(upgrade(0)?70:66);
  if(!q)continue;
  q.style.setProperty('--flame',x+'%');q.classList.toggle('ready-pot',ready);q.classList.toggle('late-pot',burnt);
  q.querySelector('.qstatus').textContent=burnt?'过火':ready?(holdsHeat(j)?'保温中':'起锅！'):'加热中';
  if(ready&&!j.rang){j.rang=true;beep(1046,.16);beep(1318,.16,.1);if(j!==current)toast(people[j.guest]+'的'+j.d.name+'，快起锅！')}
 }
}
function createOrder(number,dishId,storySpec=null){
 let d=recipes[dishId===undefined?Math.floor(Math.random()*recipes.length):dishId],uid='ticket-'+Date.now()+'-'+Math.floor(Math.random()*99999),first=d.steps.findIndex(s=>s.t==='pick'),base=(d.steps[first]||{items:[]}).items.slice(),build=[];
 d.steps.forEach((s,i)=>{if(s.t==='pick'&&i!==first)s.items.forEach((n,k)=>build.push({name:n,step:i,key:i+'-'+k}))});
 let ms=d.steps.map((s,i)=>({s:s,i:i})).filter(x=>x.s.t==='heat'||x.s.t==='move');
 return prepOrder({uid:uid,number:number,d:d,guest:storySpec?storySpec.guest:locals[Math.floor(Math.random()*locals.length)],story:storySpec,spice:Math.floor(Math.random()*3),status:'wait',pat:100,done:false,doneSteps:Array(d.steps.length).fill(false),firstIndex:first,currentRecipeStep:first,baseItems:base,basePlaced:[],buildLeft:build,placed:[],methodList:ms,methodAt:0,qualityCook:100,qualityMethod:100,methodTotal:ms.length,mistakes:0,spiceDone:false,spiceChoice:-1})
}
function newArrival(){if(arrivals>=goal)return;let slot=arrivals,spec=storyMode==='story'?storyTicket(slot):null,j=createOrder(++arrivals,spec?.id??dayPlan[slot]?.id,spec);if(!spec&&dayPlan[slot]){j.guest=dayPlan[slot].guest;j.spice=dayPlan[slot].spice;j.closer=slot===goal-1}if(storyMode==='tour'){
 let run=tour13.desk();
 j.closer=slot===goal-1;
 j.letter13=tour13.dialog(run,j)
 }j.arrived=clock;jobs.push(j);if(!current||current.done)current=j}

function startPractice(id){cancel8();hideModal();storyMode='free';mode='practice';resetPots8();clock=0;dayEarn=dayStars=0;goal=1;arrivals=1;jobs=[createOrder(1,id)];current=jobs[0];current.status='cook';current.spice=1;station='cook';render();toast('自由练习 · '+current.d.name)}
function selectJob(id){if(modal||action8||grab8)return;clearDrag();current=jobs.find(j=>j.uid===id);if(!current)return;station=current.status==='wait'?'order':current.status;renderMotion='station-enter';render();beep(470,.08)}
function takeOrder(){if(modal||!current||current.status!=='wait')return;current.status='cook';current.methodAt=0;current.basePlaced=[];current.currentRecipeStep=current.firstIndex;station='cook';renderMotion='station-enter';render();beep(720,.13);toastEl.hidden=true}
function goJobNext(){if(!current)return;if(current.status==='wait'){takeOrder();return}station=current.status;render()}
function markTicketStep(j,i){if(i>=0)j.doneSteps[i]=true;if(j.currentRecipeStep===i)j.currentRecipeStep=-1}
let dragStartWeb=null;
function beginDrag(ev,kind,key){
 if(mode==='home'||modal||slipDrag||drag||ev.button>0||!current||mode8(current)||action8)return;
 let name=kind==='other'?String(key):kind==='base'?current.baseItems[Number(key)]:kind==='build'?(current.buildLeft.find(x=>x.key===key)||{}).name:kind==='spice'?spice[Number(key)]:null;
 if(!name||kind==='base'&&station!=='cook'||!['base','other'].includes(kind)&&station!=='build')return;
 dragStartWeb={x:ev.clientX,y:ev.clientY,source:ev.currentTarget};ev.preventDefault();drag={kind:kind,key:String(key),name:name};ev.currentTarget.classList.add('dragging');
 dragGhost=document.createElement('div');dragGhost.className='drag-ghost'+(liquids.includes(name)||spice.includes(name)?' held8':'');dragGhost.innerHTML=servingIcon(name)+'<span>'+name+'</span>';app.appendChild(dragGhost);moveGhost(ev);
 window.addEventListener('pointermove',moveDrag);window.addEventListener('pointerup',endDrag,{once:true})
}
function moveGhost(ev){if(!dragGhost)return;let rect=app.getBoundingClientRect(),scale=rect.width/1280;dragGhost.style.left=((ev.clientX-rect.left)/scale)+'px';dragGhost.style.top=((ev.clientY-rect.top)/scale)+'px';let target=station==='cook'?document.querySelector('.pot-zone'):station==='build'?document.querySelector('.build-bowl'):null;if(target){let b=target.getBoundingClientRect(),inside=ev.clientX>=b.left&&ev.clientX<=b.right&&ev.clientY>=b.top&&ev.clientY<=b.bottom;target.classList.toggle(station==='cook'?'hot':'ready-drop',inside)}}
function moveDrag(ev){moveGhost(ev)}
function endDrag(ev){
 window.removeEventListener('pointermove',moveDrag);document.querySelectorAll('.dragging').forEach(x=>x.classList.remove('dragging'));document.querySelectorAll('.ready-drop,.hot').forEach(x=>x.classList.remove('ready-drop','hot'));
 if(!drag)return;let target=document.elementFromPoint(ev.clientX,ev.clientY),kind=drag.kind,key=drag.key,name=drag.name,hit=kind==='base'||kind==='other'?target?.closest('.pot-zone'):target?.closest('.build-bowl');
 if(dragGhost){dragGhost.remove();dragGhost=null}drag=null;if(!hit&&dragStartWeb&&Math.hypot(ev.clientX-dragStartWeb.x,ev.clientY-dragStartWeb.y)<11&&dragStartWeb.source.contains(target))hit=true;
 dragStartWeb=null;if(!hit)return;if(kind==='other'){toast('对一下粉单，这一锅要放'+current.baseItems.filter(n=>!current.basePlaced.includes(n)).join('、'));beep(220,.17);return}
 if(kind==='base')dropBase(name);else if(kind==='build'){if(hit!==true)misplaced6(ev,current,name);else if(liquids.includes(name))current.pour=name;dropIngredient(key)}else if(kind==='spice')chooseSpice(Number(key))
}
function nextOrder(){
 hideModal();if(mode==='practice'){home();return}
 if(jobs.every(j=>j.done)&&arrivals>=goal){finishShift();return}
 if(!jobs.some(j=>!j.done)&&arrivals<goal){newArrival();nextArrival=clock+pace().interval}
 current=jobs.find(j=>!j.done&&j.heatStart!=null)||jobs.find(j=>!j.done)||null;if(current)station=current.status==='wait'?'order':current.status;render()
}
function toggleSound(){saved.sound=!saved.sound;persist();if(!modal)render();beep(600,.08)}
function openBook(){let cards=recipes.map(d=>'<button class="menu-card '+(memoryOf(d.id)?'collected':'')+'" onclick="showRecipe('+d.id+')">'+bowl(d.id,[],true,0)+d.name+'<small>'+d.city+' · ¥'+d.price+'</small></button>').join('');showModal('<button class="modal-close" onclick="endDialog()">×</button><h1>桂姨家的广西粉谱</h1><p>街坊回忆　'+storyRecord().pages+'/12　·　点米粉看做法、资料和已收录的故事。</p><div class="menu-grid">'+cards+'</div>',true)}
function showRecipe(id){let d=recipes[id],flow=d.steps.map(s=>s.t==='spice'?spice[1]:s.title).join(' → ');showModal('<button class="modal-close" onclick="openBook()">×</button><h1>'+d.city+' · '+d.name+'</h1><div style="width:260px;margin:auto">'+bowl(id,[],true,0)+'</div><p style="text-align:left">'+d.note+'</p>'+desc8(d)+memoryNote(id)+'<p style="text-align:left"><b>游戏工序 · </b>'+flow+'</p><p><a target="_blank" rel="noreferrer" href="'+d.url+'">'+d.src+' ↗</a></p>'+(mode==='day'?'':'<button class="button gold" onclick="startPractice('+id+')">自由练这碗</button>')+' <button class="button" onclick="openBook()">返回粉谱</button>')}
function openShop(){let body='<button class="modal-close" onclick="endDialog()">×</button><h1>粉铺小升级 · ¥'+saved.cash+'</h1><p>添件顺手的家伙什，忙起来更有底气。</p>'+upgrades.map((x,i)=>'<div style="display:flex;align-items:center;justify-content:space-between;border-top:2px dashed #bf9468;padding:13px 0"><span style="text-align:left">'+x[0]+'<br><small>'+x[1]+'</small></span><button class="button gold" '+(upgrade(i)||saved.cash<x[2]?'disabled':'')+' onclick="buyUpgrade('+i+')">'+(upgrade(i)?'已经买下':'¥'+x[2]+' 添置')+'</button></div>').join('');showModal(body)}
function buyUpgrade(i){if(upgrade(i)||saved.cash<upgrades[i][2])return;saved.cash-=upgrades[i][2];saved.upgrades.push(i);persist();openShop();beep(810,.12)}
function pauseGame(){if(mode==='prep'){pause9();return}if(current&&current.serving)return;showModal('<button class="modal-close" onclick="endDialog()">×</button><h1>歇口气</h1>'+modeButton7()+'<p style="text-align:left">点客人头顶的气泡。食材可以点按或拖放。上方小票可以拖动换位，点票切换订单。营业前分锅备好汤卤，整班从各自锅里舀取。粉下锅，火候到绿区再起锅。悠闲、剧情和练习会自动保温。按票加料，拖汤勺或点一下浇汤，再选辣度。最后把右边的粉单拖到票夹出餐。</p><p>'+(storyMode!=='free'?'已完成的粉单自动保存。回店后，这一碗从接单开始。':'暂停时火候和耐心都会停止。自由营业提前回店会清空未完成的粉单，已收的餐费保留。')+'</p><button class="button gold" onclick="hideModal()">继续做粉</button> <button class="button teal" onclick="hubOpen(storyMode,&quot;wear&quot;,&quot;pause&quot;)">换装间</button> '+(mode==='practice'?'<button class="button" onclick="hideModal();home()">结束练习</button>':storyMode!=='free'?'<button class="button" onclick="hideModal();home()">保存并回店</button>':'<button class="button" onclick="hideModal();home()">收起未完粉单</button>')+'')}
function escapeModal(e){if(document.querySelector('dialog[open]'))return;if(e.key==='Escape'&&modal==='dialog')endDialog()}addEventListener('keydown',escapeModal);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode!=='home'&&!modal)pauseGame()});
function frame(now){
 if(window.layoutStreet)layoutStreet();
 if(cast7)runCast7(now);else if(mode==='home'&&!modal)animateTitle7(now);if(storySceneState)paintStory(now);if(hub)paintHub(now);
 if(station==='order'&&mode!=='home'&&current&&!modal)shopPeople(now);let dt=Math.min(.1,Math.max(0,(now-lastFrame)/1000));lastFrame=now;
 if(mode==='prep'&&!modal){clock+=dt;process8()}
 else if((mode==='day'||mode==='practice')&&!modal){
  clock+=dt;process8();
  if(mode==='day'){
   if(storyMode==='free'&&!drag&&!slipDrag&&!action8&&clock>=nextArrival&&arrivals<goal&&jobs.filter(j=>!j.done).length<pace().limit)advanceArrival();
   jobs.forEach(j=>{if(!j.done&&!j.story&&storyMode!=='tour'&&clock-j.arrived>pace().grace)j.pat=Math.max(0,j.pat-dt*(j.status==='wait'?.85:.35)*(upgrade(1)?.72:1)*pace().drain*decorPatience())});
  }
  updateStoves();let n=document.querySelector('.needle');if(n)n.style.left=heatPosition()+'%';
  let bar=document.querySelector('.daybar');if(bar&&mode==='day')bar.style.width=Math.max(0,100-clock/150*100)+'%';let cv=document.querySelector('.clock-value');if(cv&&mode==='day')cv.textContent=clockLabel();jobs.forEach(j=>{let q=document.querySelector('.qcard[data-uid="'+j.uid+'"] .pat-value');if(q)q.textContent=Math.ceil(j.pat);if(current&&current.uid===j.uid){let t=document.querySelector('#header .ticket-pat');if(t)t.textContent=Math.ceil(j.pat)}});
 }
 requestAnimationFrame(frame)
}
globalThis.panShine6=metal('panmetal',chrome);setupStreet();renderHome();requestAnimationFrame(frame)





