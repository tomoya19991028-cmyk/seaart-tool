
// Original, self-contained picker diagrams. Only the small, static art vocabulary is cached.
// The candidate text and tag stay in the native controls and never enter SVG markup.
const fvUi=(()=>{
 const cache=new Map();
 const tag=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>';
 const line=(d,c='#fff',w=1,a=1)=>tag(d,'none','stroke="'+c+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+w+'" opacity="'+a+'"');
 const disk=(x,y,r,c,a=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+a+'"/>';
 const box=(x,y,w,h,c,r=0,a=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" opacity="'+a+'"/>';
 const g=(t,s,opacity=1)=>'<g transform="'+t+'" opacity="'+opacity+'">'+s+'</g>';
 const place=(s,x,y,k=1,deg=0)=>g('translate('+x+' '+y+') rotate('+deg+') scale('+k+')',s);
 const stops=cs=>cs.map((c,i)=>'<stop offset="'+Math.round(100*i/(cs.length-1))+'%" stop-color="'+c+'"/>').join('');
 const grad=(key,cs,dir='x2="0" y2="1"')=>'<defs><linearGradient id="'+key+'" '+dir+'>'+stops(cs)+'</linearGradient></defs>';
 const radial=(key,cs,x=.5,y=.5,r=.55)=>'<defs><radialGradient id="'+key+'" cx="'+x+'" cy="'+y+'" r="'+r+'">'+stops(cs)+'</radialGradient></defs>';
 function url(svg,wide=false){
  const spec=wide?'width="408" height="76" viewBox="-114 0 408 76"':'width="48" height="48" viewBox="0 0 48 48"';
  return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" '+spec+'>'+svg+'</svg>')+'")';
 }
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const spark=(x,y,s=1,c='#fff')=>place(tag('M0 -3Q.5 -.6 2.7 0Q.4 .4 0 3Q-.4 .4 -2.7 0Q-.4 -.5 0 -3',c),x,y,s);
 const stars=(n=29)=>repeat(n,i=>disk(-48+(i*73)%287,3+(i*13)%37,.32+(i%3)*.16,'#f1fbff',.45+i%4*.14));
 const tones={
  dawn:['#615e9e','#f39b96','#ffdb9e','#9c6d8a','#633f69','#3a2c55'],
  day:['#3779b5','#7fbecf','#e3eee8','#628fa2','#3b7081','#1d485d'],
  noon:['#2375b6','#46b5e3','#cbf2f1','#5198b2','#236985','#164963'],
  dusk:['#624577','#e87673','#ffbc6c','#af5867','#6e405c','#362848'],
  evening:['#252650','#655baf','#f39d89','#594d8e','#3c386e','#1e244c'],
  night:['#0a173f','#244b89','#76aac1','#314990','#213566','#142346'],
  jade:['#153458','#287487','#a2dad1','#337687','#225465','#123344'],
  ink:['#1c2848','#456496','#a6bdd3','#515e8e','#303f67','#182744'],
  violet:['#2a2456','#755ba4','#e8b7bf','#76558b','#493669','#291f48']
 };
 function vista(t,orb=128,oy=24,night=false){
  const c=tones[t],ice=night?'#ecfdff':'#fff2c9';
  return grad('sky',c.slice(0,3))+box(-130,0,460,76,'url(#sky)')+(night||t==='jade'||t==='ink'||t==='violet'?stars():'')+
    disk(orb,oy,25,ice,.05)+disk(orb,oy,14,ice,.12)+disk(orb,oy,night?6.2:8,ice,.96)+
    line('M-60 31H38m5 0h8m72-6h12m7 0h55M-2 24H24m0-3h12m78 14h42m6 0h110','#ffefe0',1,.27)+
    tag('M-130 36L-48 45 -8 23 16 40 29 30 44 39 57 33 75 47 94 40 108 49 145 27 163 39 188 18 222 42 266 26 315 42V78H-130Z',c[3])+
    tag('M-130 44L-52 56 0 34 36 51 56 42 80 55 100 51 113 54 149 41 164 47 189 33 227 51 302 26V78H-130Z',c[4])+
    tag('M-130 48L-12 41Q20 46 46 57L72 63 98 58 117 60 180 43 231 52 310 30V79H-130Z',c[5])+
    line('M4 55L35 60M73 67l38-2M120 62l38-5m5-1 9-1','#fff',.55,.14);
 }
 // A fixed model, consistent camera distance and crop. Hair, jacket and ground share one vanishing point.
 const actor=
  tag('M-4 31L5 31 6 43 4 54 7 63H2L-.6 46 -3 61 -9 61 -5 41Z','#0c1c30')+
  tag('M-7 58H-3L-3 63 -11 63Q-11 62 -7 60M2 61L6 60 10 63H2Z','#0a1729')+
  tag('M-2 7L2 7 2 10Q5 11 6 12L7 23 11 38Q6 41 -4 39L-16 35Q-7 32 -5 21L-6 12 -2 10Z','#11263a')+
  tag('M-5 11L-7 13 -9 23 -7 30 -5.5 30 -5 22 -3 15M5 12L7 12 8 21 11 28 9 30 5 24 3 16Z','#102236')+
  tag('M-2 10L2 10 1 19 -1 24 -1.7 17Z','#9cbfc9')+
  tag('M-3 10L-.7 21 -4 16 -3 14 -5 14M3 10L0 21 4 15 3 14 5 13Z','#305069')+
  line('M2.2 9L6 11.6 7 14 8 21 10.8 28M5.5 24L8 30 11 37M3.5 45L6.2 60','#8ed0d5',.55,.94)+
  tag('M-1 8Q-4 6 -3.6 3Q-3 .4 .2 .3Q4 .6 3.6 4L3.9 5.8 3.2 6 3 7.5 1 8.6Z','#fac9a2')+
  tag('M-3 10L-3.9 6 -5 7 -4.5 2 -5.4 3Q-4 -1 -1 -.6Q3 -1 4.5 2L5 4 3.8 3.2 3.8 4.8 1.6 2 2.1 4.6 .3 3.2 -1 5.6 -1.6 4.8 -2 7.4 -1 9Z','#101e32')+
  tag('M-4 3Q-2 -.2 1 .3L3 1.5 .6 .9 -1 1 -3 3 -2 1.5Z','#30506c')+
  line('M1.45 4.9L2.6 4.65M1.9 7L2.9 6.9','#412d33',.22)+disk(2.1,5.1,.23,'#262434')+
  tag('M-4 8.6L2.8 9 3.2 10.1 -2.5 11.2 -5 10.4Q-10 9 -14 12L-19 11Q-14 10 -12 8.8Q-10 7.5 -4 8.6Z','#ffad7b')+
  line('M-8 9L-5 9.5 2.2 9.4','#ffe0a5',.32);
 const framing=line('M147 8H155V13M25 61V67H33M147 67H155V61','#e7fffe',1,.66);
 const grid=line('M61 0V76M119 0V76M12 25H168M12 51H168','#edffff',.6,.38);
 const ridge=tag('M-126 70L-16 66 30 71 70 67 91 68 108 66 132 66 151 61 208 66 305 55V80H-126Z','#101d2b');
 const away=tag('M-3.8 4a3.8 4.6 0 1 0 7.6 0a3.8 4.6 0 1 0 -7.6 0M-5 12H5L7 23 -5 24Z','#15263a')+line('M-3 6L-2 7H2L3 6M-4 14L0 16 4 14','#3c607a',.5);
 const front=tag('M-3.3 3L-1.6 1 1.5 1 3.5 3 3 6Q0 10 -3 6Z','#f9cda9')+tag('M-4 5L-4 1 -1 -1 3 0 4 4 2 2 1 4 0 2 -2 4 -2 3Z','#17263c')+line('M-2 4.2l1 .2M1 4.4l1-.2M-.6 6.5h1.2','#342330',.32);
 const figure=(x,y,k,d=0,extra='')=>place(actor+extra,x,y,k,d);
 const camera={
  'full body':()=>vista('jade')+ridge+figure(90,6.5,1),
  'upper body':()=>vista('ink',132,22)+figure(88,9,2.04),
  'bust shot':()=>vista('violet',137,25)+figure(91,9,3.4),
  'close-up portrait':()=>vista('evening',142,27)+figure(86,6,6.7),
  'centered composition':()=>vista('ink',90,32)+grid+figure(90,13,1.52)+line('M90 0V10M82 5h16M90 68v8M82 72h16','#fff',.75,.75),
  'side by side composition':()=>vista('jade',89,25)+figure(62,15,1.65)+g('translate(180 0) scale(-1 1)',figure(60,9,1.82)),
  'diagonal composition':()=>vista('violet',50,18)+tag('M-80 92L270 -13V98H-80Z','#14233b')+figure(103,7,.61)+line('M18 64L161 19','#ffdca2',1.3,.84),
  'dynamic composition':()=>g('rotate(-13 90 36) translate(-81 -32) scale(1.9)',vista('evening',115,29)+ridge)+figure(79,16,2.4,23)+line('M108 48l43-31M119 51l16-12M32 55l-18 9M31 44L4 55M129 56l49-30','#d5efff',1.25,.56),
  'front view':()=>vista('jade')+figure(90,9,3.55,0,front),
  'side view':()=>vista('jade')+figure(84,10,3.55,0,tag('M3.3 3.3L5 5.8 3.2 6.2Z','#fccca7')),
  'back view':()=>vista('jade')+figure(90,9,3.55,0,away),
  'looking up angle':()=>vista('ink',135,19)+figure(90,9,2.65,0,front)+line('M45 60L68 19 57 24M68 19L70 31','#ffdb99',2),
  'high angle':()=>vista('ink',130,14)+g('translate(93 26) scale(1.65 .78)',actor)+disk(93,28,8,'#17263a')+line('M45 18L65 55 54 51M65 55L67 43','#ffdb99',2),
  'bird eye view':()=>box(-120,0,440,76,'#25435c')+grid+disk(90,38,30,'#345470')+tag('M90 34l37 42h-21z','#0b2037')+box(73,33,34,11,'#0c1c30',5)+disk(90,37,10,'#11243b')+line('M84 33q8-9 14 1','#5f8397',2)+line('M76 44h25','#ffab79',2),
  'low angle':()=>vista('day')+tag('M45 76L81 31H99L138 76Z','#112738')+figure(90,14,1.9,0,front)+line('M18 76L76 24M162 76L104 24','#ffe4a6',1,.8),
  'wide-angle shot':()=>vista('jade')+ridge+figure(90,39,.47)+line('M24 24Q90 0 156 24M24 54Q90 78 156 54','#fff6dc',1,.7),
  'close-up shot':()=>vista('ink')+figure(85,-20,11)+line('M96 28v-6h7m15 0h7v6M96 39v6h7m15 0h7v-6','#fff',1),
  'long shot':()=>vista('dusk',119,23)+ridge+figure(70,48,.32),
  'deep composition':()=>vista('jade')+figure(124,42,.4)+figure(97,28,1.2)+figure(58,12,2.9),
  'strong perspective':()=>vista('ink')+tag('M7 76L90 35 173 76Z','#1c3247')+line('M32 76L90 35 148 76M12 51L90 35 168 51M31 6L90 35 149 6','#8fcce4',1.2,.8)+figure(90,19,.66),
  'dramatic perspective':()=>vista('violet')+figure(123,27,.54)+figure(60,10,3.2,-18)+line('M9 70L163 30M19 8L163 30M95 76L163 30','#ffd484',.9,.73)
 };

 const times={
  'dawn':['dawn',74,39,false],'morning':['day',65,28,false],'daytime':['noon',103,16,false],
  'evening':['dusk',119,40,false],'night':['evening',63,25,true],'midnight':['night',119,17,true],
  'blue sky':['noon',132,16,false],'dawn sky':['dawn',75,41,false],'sunset sky':['dusk',114,35,false],
  'starry sky':['night',125,22,true],'full moon':['night',96,23,true],'crescent moon':['ink',107,24,true],
  'thunderclouds':['violet',105,32,true],'atmospheric haze':['day',72,27,false]
 };
 const bolt=tag('M26 21L16 35H23L20 45 33 29H26L30 21Z','#ffcc61');
 function landscape(code){
  const [kind,x,y,moon]=times[code];
  let c=vista(kind,x,y,moon);
  if(code==='full moon')c+=disk(x,y,14,'#fff7ce')+disk(x-5,y-1,3,'#f5eabf')+disk(x+4,y+5,2,'#f5eabf');
  if(code==='starry sky'||code==='midnight')c+=stars(41)+spark(70,19,1.4)+spark(91,11)+spark(138,25,.8);
  if(code==='crescent moon'||code==='night')c+=disk(x,y,10,'#fff2c8')+disk(x+4,y-4,9.4,code==='night'?'#484487':'#344e77');
  if(code==='thunderclouds')c+=box(-140,0,500,76,'#141638',0,.37)+place(cloud('#565681','#303555'),56,-22,1.65)+place(bolt,58,-9,1.6);
  if(code==='atmospheric haze')c+=repeat(7,i=>box(-150,22+i*7,510,7,'#edf6ff',0,i===0 ? .16 : .38+i*.05));
  if(['daytime','morning','blue sky','dawn sky'].includes(code))c+=line('M80 23q4-1 6 2q1-4 5-5M98 16q3 0 5 2q1-3 4-4','#234768',1.3,.82);
  if(!['full moon','crescent moon','atmospheric haze','thunderclouds','starry sky'].includes(code)){
   c+=tag('M-126 63L38 58 69 51 84 53 124 49 152 54 300 51V82H-126Z',tones[kind][4]);
   c+=box(-120,55,430,22,tones[kind][2],0,.29)+repeat(5,i=>line('M'+(x-11-i%3*4)+' '+(57+i*3)+'h'+(18+i%2*6),'#fff6d3',1,.46-i*.06));
   c+=tag('M-116 52L38 61 62 71 74 76H-116M106 76L129 66 162 59 309 45V76Z',tones[kind][5]);
   const pine=tag('M0 0l-5 12h3l-6 10h6v4h4v-4h6l-6-10h3Z',tones[kind][5]);
   c+=place(pine,44,46,.88)+place(pine,31,40,1.05)+place(pine,144,48,.7)+place(pine,154,37,1.08);
  }
  return c;
 }
 const cloud=(a='#eff8ff',b='#9cbed8',id='cl')=>grad(id,[a,b])+tag('M12 33a8.5 8.5 0 0 1 .8-17 11.7 11.7 0 0 1 22.5 2.1A7.6 7.6 0 0 1 35 33Z','url(#'+id+')');
 const sun=grad('su',['#ffea95','#ffac41'])+disk(24,24,11,'url(#su)')+repeat(8,i=>g('rotate('+i*45+' 24 24)',line('M24 4v4','#ffce63',2.7)));
 const wind=line('M4 18h17c7 0 7-11 0-10a5 5 0 0 0-4 3M9 25h29c7 0 7-11 0-10a5 5 0 0 0-4 3M4 32h22c7 0 7 11 0 10a5 5 0 0 1-4-3','#97dfdf',3);
 function weather(code){
  if(code==='clear sky')return sun+spark(38,11,.94,'#ffefbc');
  if(code==='sunny weather')return place(sun,2,2,.82)+place(cloud(),13,15,.76);
  if(code==='thin cloud cover')return place(sun,12,1,.77)+place(cloud(),-1,8,.97);
  if(code==='cloudy weather')return place(cloud('#98aec7','#638098','far'),11,0,.8)+place(cloud(),0,7,.94);
  if(code==='foggy weather')return place(cloud(),4,-1,.82)+line('M9 31h32M6 36h25M16 41h22','#b8ccdc',2.7);
  if(code==='windy weather')return wind;
  if(code==='strong wind')return place(wind,2,-3,.99)+line('M4 38h12M6 8h6','#bbede8',2.4);
  const n=({'light rain':2,'rainy weather':3,'heavy rain':5,'stormy weather':4})[code];
  const gloomy=n>=4||code==='thunderstorm',cv=place(cloud(gloomy?'#bdc6ee':'#daeaff',gloomy?'#656ca7':'#819fc2'),1,-3,.96);
  if(n)return cv+repeat(n,i=>line('M'+(24+(i-(n-1)/2)*(n>3?6:9))+' '+(32+i%2*2)+'l'+(code==='stormy weather'?-9:-3)+' '+(4+n),'#7cc2ff',n>3?2.3:2.7))+(code==='stormy weather'?place(bolt,4,10,.73):'');
  if(code==='thunderstorm')return cv+bolt;
  const snow=(x,y)=>place(line('M0 -4v8M-3.4 -2l6.8 4M-3.4 2l6.8-4','#b4e6ff',1.65),x,y);
  return cv+snow(14,35)+snow(24,40)+snow(35,34)+(code==='blizzard'?line('M3 41l6-3M26 33l6-3M36 42l6-3','#88cbff',1.8):'');
 }
 const weatherKeys=new Set(['clear sky','sunny weather','thin cloud cover','cloudy weather','light rain','rainy weather','heavy rain','thunderstorm','snowfall','blizzard','foggy weather','windy weather','strong wind','stormy weather']);
 const lit={
  'backlighting':[.46,.08,'back'],'front lighting':[.43,.45,'front'],'side lighting':[.04,.44,'side'],'top lighting':[.48,.04,'top'],'underlighting':[.48,.97,'bottom'],'rim lighting':[.05,.46,'rim'],'soft lighting':[.34,.25,'soft'],'intense lighting':[.17,.28,'bright'],'dramatic lighting':[.82,.21,'dramatic']
 };
 function light(code){
  const [x,y,style]=lit[code],back=style==='back',rim=style==='rim',dark=style==='dramatic';
  const stops=back?['#192640','#28324a','#ffe1a5']:rim?['#1e2b42','#1c2335','#f9be85']:
    style==='soft'?['#fffbe6','#dec6b1','#737689']:dark?['#ffad6d','#862f34','#101526']:style==='bright'?['#ffffff','#ffdd94','#54414a','#151a2e']:['#fffae4','#f6c781','#83594c','#22243a'];
  let s=radial('lamp',stops,back ? .5 : rim ? .61 : x,(back||rim) ? .52 : y,back ? .51 : rim ? .58 : style==='soft' ? .88 : .76);
  if(back||rim)s+=radial('gl',['#ffe796','#ffd277','#282535'])+disk(back?24:20,21,21,'url(#gl)',.88);
  s+=g('translate(24 43) scale(1 .15)',disk(0,0,19,'#09101a',.62));
  s+=disk(24,24,16,'url(#lamp)')+line('M24 8a16 16 0 1 0 .1 0','#ffda9f',.7,.46);
  if(style==='top'||style==='bottom'||style==='side'){
   const arrow=line('M24 0v7m-3-3 3 3 3-3','#ffda8c',1.7);
   s+=g('rotate('+(style==='top'?0:style==='bottom'?180:-90)+' 24 24)',arrow);
  }
  return s;
 }
 const warm='#ffcd84',ice='#a6e9ff';
 const sources={
  'warm lantern light':radial('lamp',['#fff6b0','#ffb842','#e97345'])+disk(24,25,21,'#ffa22c',.12)+line('M24 2v7M24 39v5',warm,2.8)+box(11,10,26,28,'url(#lamp)',11)+line('M16 10h16M16 38h16','#fdcd94',3.8)+line('M12 19h24M11 25h26M12 31h24','#984536',1.7,.64),
  'sunlight':sun,'moonlight':tag('M31 5A20 20 0 1 0 43 33A21 21 0 0 1 31 5','#ffe6a4')+spark(34,15,1.35)+spark(40,22,.8),
  'indoor lighting':line('M24 2v10M6 28h36M39 29v9',warm,2.4)+disk(24,29,7,'#fff1b0')+tag('M4 28Q7 11 24 11T44 28Z','#d28e5d'),
  'streetlight':line('M11 43V14Q11 6 19 6H29V10M6 43h10','#bbcadf',2.8)+tag('M23 9h12l5 9H18Z','#8e9db6')+tag('M20 18h18l8 24H10Z','#ffbc56','opacity=".30"')+disk(29,20,4,warm),
  'neon lighting':line('M5 34L18 11 30 34 43 11','#e578dc',6,.4)+line('M5 34L18 11 30 34 43 11','#ffb2f4',2.2)+line('M7 41h27','#81e5ff',2.2),
  'candlelight':box(17,23,14,20,'#e5c2a8',2)+box(17,23,14,5,'#fff0b9',2)+tag('M24 21Q13 18 24 3Q37 18 24 21Z','#ffae52')+disk(24,17,3,'#fff5b2'),
  'illumination from flames':tag('M12 18Q12 27 17 26Q14 15 25 3Q24 14 33 18Q36 20 37 13Q49 40 25 44Q4 44 12 18Z','#ff8055')+tag('M24 43Q13 42 24 23Q38 39 24 43Z','#ffdd7a'),
  'magical illumination':spark(19,25,5,'#bf9aff')+spark(35,12,2.2,'#fbd3ff')+spark(35,36,1.7,ice),
  'illumination from an aura':disk(24,24,18,'#cf99ef',.24)+disk(24,24,13,'#90b0ff',.42)+disk(24,24,8,'#bbf6ff')+spark(34,9,1.7),
  'illumination from lightning':place(bolt,-12,-26,1.5)+spark(37,29,1.3,ice),
  'spotlight':tag('M13 15L34 14 46 43H2Z',warm,'opacity=".40"')+box(14,6,20,11,'#c6b2a8',3)+box(15,15,18,3,'#fff2bc',1)+g('translate(24 42) scale(1 .18)',disk(0,0,21,'#ffda88'))
 };

 const faces=[
  [/舌を出す/,'tongue'],[/口元に指/,'hush'],[/叫び/,'shout'],[/食いしば/,'grit'],[/赤面/,'blush'],
  [/緊迫/,'scared'],[/挑戦的/,'smirk'],[/気だる/,'sleep'],[/遠く|冷静/,'gaze'],[/鋭く/,'focus'],
  [/嬉し泣き/,'joy'],[/涙目|涙をこらえ/,'tears'],[/泣い/,'cry'],[/ウインク|片目/,'wink'],[/口を開け|楽しそう|満面/,'laugh'],[/照れ|はにか|恥ずか/,'blush'],
  [/いたずら|得意げ|自信の/,'smirk'],[/優し|安心|満足|穏やか|落ち着いた/,'calm'],[/笑顔|にっこり|歯を見せ/,'smile'],[/微笑|微か/,'soft'],
  [/目を閉じ|眠そう|伏し目/,'sleep'],[/不満|ふくれ|不機嫌|悔し|すぼめ/,'pout'],[/怖|怯え|焦り|動揺|緊張/,'scared'],
  [/疑問|不思議|好奇心|考え込む|困惑|不審/,'puzzle'],[/驚き|目を丸く|息をのむ|びっくり/,'surprise'],[/悲し|寂し|落胆|心配|不安|困り/,'sad'],
  [/怒り|にらむ|睨む/,'angry'],[/真剣|決意|鋭い/,'focus'],[/輝か|夢見/,'star'],[/退屈|冷たい|見下ろ|軽蔑/,'cool'],[/無表情/,'neutral']
 ];
 function emotion(k){
  const warm=['joy','laugh','smile','soft','wink','smirk'].includes(k);
  const ink=warm?'#f9d385':k==='blush'?'#f6b6be':['pout','angry'].includes(k)?'#ffac99':['sad','tears','cry','scared'].includes(k)?'#9bc4ff':['calm','sleep'].includes(k)?'#90ddd2':'#d2c5ff';
  const s=(d,w=2.5)=>line(d,ink,w);
  const eyes=disk(16,21,2.1,ink)+disk(32,21,2.1,ink),arc=s('M12 22q4-7 8 0M28 22q4-7 8 0'),shut=s('M12 20q4 6 8 0M28 20q4 6 8 0');
  const up=s('M17 29Q24 37 31 29'),down=s('M18 33Q24 28 30 33'),flat=s('M19 31h10'),round=disk(24,31,3.4,ink);
  const rosy=line('M10 26h5M33 26h5','#ff8b9c',2.7,.8);
  const tears=tag('M12 24Q5 34 12 34T12 24M36 24Q29 34 36 34T36 24','#7fd5ff');
  const fierce=s('M11 14l9 3M28 17l9-3',2.1);
  const tense=s('M11 17l8-3M29 14l8 3',2.1);
  const open=tag('M16 28H32C32 39 16 39 16 28Z',ink);
  const motifs={
   gaze:s('M12 18h9M28 18h9',2)+disk(19,21,2.6,ink)+disk(35,21,2.6,ink)+flat,
   hush:eyes+round+box(21,29,6,16,'#192638',3)+s('M21 43V32a3 3 0 0 1 6 0v8l6 2',2),
   tongue:eyes+up+tag('M20 32h8v3a4 4 0 0 1-8 0Z','#ff97a8'),
   grit:fierce+eyes+s('M17 28h14a3 3 0 0 1 0 6H17a3 3 0 0 1 0-6Z',2)+s('M21 29v5m6-5v5',1.5),
   shout:eyes+fierce+g('translate(24 32) scale(1 .85)',disk(0,0,6.6,ink)),
   soft:eyes+s('M19 29Q24 34 29 29',2.3),smile:arc+up,laugh:arc+open+rosy,calm:shut+up,blush:eyes+rosy+s('M21 31Q24 34 27 31'),
   smirk:eyes+s('M18 31q7 2 13-3M12 14l7 1M29 15l7-2'),neutral:eyes+flat,
   wink:disk(16,21,2.1,ink)+s('M35 17l-7 5 7 1')+up+rosy,joy:arc+up+tears,tears:eyes+tense+tears+flat,
   cry:shut+tears+down,sleep:shut+s('M20 31h8'),sad:tense+eyes+down,
   scared:eyes+tense+s('M18 33l3-3 3 2 3-2 3 3',2),surprise:eyes+round+s('M12 14q4-3 8 0M28 14q4-3 8 0',2),
   puzzle:eyes+s('M12 14h7M29 15q5-5 9-1M21 32l6-1'),angry:fierce+eyes+down,focus:fierce+eyes+flat,
   cool:s('M12 20h8M28 20h8')+flat,pout:eyes+s('M21 30l6 1-6 3')+rosy,
   star:spark(16,20,2,ink)+spark(32,20,2,ink)+up
  };
  return disk(24,24,22,ink,.11)+line('M24 3a21 21 0 1 1-.01 0',ink,2.1,.94)+motifs[k];
 }
 // Compact illustrations for place types. Unrecognized additions retain the normal text layout.
 const places=[
  [/夜景|ネオン街/,'nightCity'],[/温泉旅館/,'room'],[/温泉|露天風呂|大浴場|銭湯|サウナ|浴室/,'spa'],
  [/トイレ|更衣|脱衣|エレベーター|倉庫/,'room'],[/廃病院|廃校|廃村|廃教会|廃屋|要塞|墓地|祭壇|地下牢/,'tower'],
  [/戦場|闘技場|訓練場|決闘場/,'battle'],[/階段|地下通路|地下迷宮/,'stairs'],[/駐車場/,'city'],[/沼地/,'sea'],
  [/清潔|整頓/,'clean'],[/濡れ|結露|水滴|水たまり|浸水/,'water'],[/血/,'red'],
  [/炎上|焦げ|焼け/,'fire'],[/煙|灰/,'mist'],[/結晶化|凍結/,'ice'],[/苔|蔦/,'trees'],[/魔法陣/,'magic'],
  [/汚れ|埃|泥|染み|落書き|散乱|ゴミ|浮遊物|蜘蛛の巣/,'dust'],
  [/荒廃|老朽化|破損|ひび割れ|崩壊|瓦礫|残骸|戦闘跡|爆発跡|弾痕|切り傷|腐食/,'crack'],
  [/白背景/,'white'],[/黒背景/,'black'],[/グラデーション/,'spectrum'],[/シンプル/,'plain'],
  [/空港/,'flight'],[/港|小舟/,'boat'],[/遊園地|ステージ|ゲームセンター|祭り/,'show'],[/市場|商店街/,'market'],
  [/灯籠/,'lantern'],[/歩道|石畳|橋|参道|^道$|細い路地/,'path'],[/街|夜景|屋上|ビル|都市|工場|路地|鉄塔/,'city'],[/電車|駅|鉄道|線路/,'rail'],[/カフェ|レストラン|厨房|食堂/,'cafe'],
  [/図書|書斎|学校|教室|研究室/,'books'],[/室|部屋|旅館|ホテル|ロビー|廊下|リビング|スタジオ|美術館|温室|家/,'room'],
  [/城|遺跡|神社|寺|大聖堂|石造|建物|玉座|時計塔|神殿|門|石柱|廃墟|建築/,'tower'],[/広間|バルコニー|窓|木造/,'room'],
  [/桜|花|庭園|ひまわり|ラベンダー/,'flower'],[/公園|庭|森|林|草|ジャングル|棚田|湿原|緑|葉|木|冬枯れ/,'trees'],
  [/山|雪|砂漠|洞窟|峡谷|崖|渓谷|高原|氷河|砂丘|荒野|大地|岩|竜の巣|風化/,'mountain'],
  [/水|海|滝|湖|川|砂浜|波|浜|プール|島|珊瑚|浅瀬/,'sea'],[/朝霧/,'mist'],[/宇宙|空|星|月|蛍/,'sky']
 ];
 function placeIcons(){
  const b='#aaccf9',y='#f6c38c',gr='#80cdb7';
  const drop=color=>tag('M24 3Q39 21 39 29a15 15 0 0 1-30 0Q9 21 24 3Z',color)+line('M15 28q-1 6 5 8','#fff',2.5,.7);
  return {
   clean:spark(21,23,6,ice)+spark(36,9,2.8,y)+spark(36,36,2.4,b),
   dust:repeat(10,i=>disk(7+(17*i)%35,8+(13*i)%32,2.5+i%3,i%2?y:'#a49489',.82)),
   crack:box(4,5,40,38,'#8f9dbb',6)+tag('M27 4L15 26H25L20 44H24L34 20H22L31 4Z','#1b2a44'),
   water:drop('#76b8ed'),red:drop('#e0828e'),fire:sources['illumination from flames'],
   ice:repeat(6,i=>g('rotate('+60*i+' 24 24)',line('M24 24V4M18 9L24 15 30 9',ice,2.5))),
   magic:disk(24,24,20,'#8469e3',.55)+line('M24 6L9 33H39L24 6M24 42L9 15H39L24 42','#dfccff',1.9),
   spa:line('M5 31Q5 45 24 45Q43 45 43 31M8 31H40',b,3)+[14,24,34].map(x=>line('M'+x+' 24c6-8-6-12 1-20',y,2.6)).join(''),
   stairs:tag('M3 41V32H13V22H23V12H33V4H44V41Z',b)+line('M9 20L24 5M16 5H24V13',y,2.5),
   battle:[-1,1].map(i=>g('translate(24 24) rotate('+(45*i)+')',tag('M-3.6 10V-16L0 -22 3.6 -16V10Z',i===1?ice:b)+line('M-8 9H8M0 10V21',y,4))).join(''),
   nightCity:disk(34,12,8,y)+box(4,22,11,20,'#6685a5')+box(17,12,13,30,'#7774ae')+box(32,23,12,19,'#98679e')+repeat(3,i=>line('M21 '+(18+i*8)+'h1m3 0h1',y,2.3))+line('M9 28v6M38 30v5',ice,2),
   lantern:sources['warm lantern light'],mist:weather('foggy weather'),
   boat:tag('M21 4L6 28H21Z',b)+tag('M25 9L41 28H25Z',y)+tag('M4 31H44L35 41H13Z','#6dbadc')+line('M7 43H40','#a1e7ff',2),
   path:tag('M5 43L21 12H27L43 43Z','#7ca5cc')+line('M24 37v-8M24 23v-3','#fff1c2',2)+line('M8 13H39',gr,2),
   flight:tag('M4 23L21 16V9Q24 -3 27 9V16L44 23V28L27 24V36L33 40V44L24 42L15 44V40L21 36V24L4 28Z',b),
   market:box(7,18,34,24,'#9fcedb',3)+box(23,25,12,17,'#406787',2)+tag('M4 19L9 7H39L44 19Q38 27 31 19Q24 27 17 19Q10 27 4 19Z',y)+line('M14 29h3','#406787',5),
   show:line('M7 41L24 23 41 41M10 41H38',b,2.2)+disk(24,22,17,'#8373bd',.7)+repeat(8,i=>g('rotate('+45*i+' 24 22)',line('M24 22V6',b,1.4)+disk(24,6,3.8,i%2===0?y:'#dcabf3')))+disk(24,22,4,gr),
   city:box(4,17,11,25,'#5082a6')+box(17,6,14,36,b)+box(33,22,11,20,'#7499da')+repeat(4,i=>line('M21 '+(12+i*7)+'h1m4 0h1','#28496e',2.6))+line('M9 24v3m0 5v3M38 29v7',y,2),
   rail:box(9,5,30,32,b,7)+box(13,12,22,11,'#325577',3)+line('M17 36l-6 7M31 36l6 7M15 41h18','#94b6df',2.5)+disk(16,30,2.5,'#fff4be')+disk(32,30,2.5,'#fff4be'),
   cafe:tag('M7 17h28v9q0 12-14 12T7 26Z',y)+line('M35 19q11-1 8 7-2 5-9 5M6 42h32M18 12q-4-4 0-8M26 12q-4-4 0-8',y,2.4),
   books:box(5,11,9,30,b,2)+box(16,6,10,35,'#9386dd',2)+g('rotate(-15 37 40)',box(34,12,9,29,y,2))+line('M8 17h3M19 13h4M19 33h4','#183151',2),
   room:tag('M5 21L24 5 43 21 40 21V42H8V21Z','#99afdd')+box(14,23,8,9,'#ffe0aa')+box(27,23,8,19,'#435880'),
   tower:tag('M4 41V18L10 9 16 18V24H19V13L24 4 29 13V24H32V18L38 9 44 18V41Z','#bbabea')+tag('M20 41V34Q24 25 28 34V41','#544e85'),
   flower:repeat(5,i=>g('rotate('+i*72+' 24 24)',disk(24,12,8.4,'#f4aac8')))+disk(24,24,6,'#ffdd93'),
   trees:tag('M34 7L47 36H20Z','#508a87')+tag('M17 4L3 27H9L1 39H33L25 27H31Z',gr)+line('M17 34v10M34 36v7',gr,3),
   mountain:tag('M1 39L18 10 35 39M19 39L31 17 46 39Z','#7daec9')+tag('M11 22L18 10 26 24 18 20Z','#def4ff')+disk(35,11,5,y),
   sea:disk(32,14,8,'#ffce87')+repeat(3,i=>line('M4 '+(24+i*7)+'q5-5 10 0t10 0t10 0t10 0','#77c6ee',3)),
   sky:disk(23,24,16,'#ab9feb')+g('rotate(-25 24 24)',line('M8 19Q-8 27 25 28T38 19','#f2c9fc',2.5))+spark(40,7,1.6),
   white:box(6,6,36,36,'#f5f8fe',7),black:box(6,6,36,36,'#040509',7),
   plain:box(6,6,36,36,'#8294ac',7),spectrum:grad('a',['#9199f8','#eea2cb','#ffda91'],'x2="1" y2="1"')+box(6,6,36,36,'url(#a)',7)
  };
 }
 let scenes;
 function attach(row,type,code,name){
  if(type==='catalog:hairStyle')return slVisual.attach(row,code,name);
  let art,wide=false,id=code;
  if(['weapon','armor','carry','effect'].includes(type)){
   const field=row.querySelector('input')?.dataset.field||type;id=field+'|'+code;
   const pic=slGear().vector(field,code);
   if(pic)art=()=>'<g transform="scale(.48)">'+pic+'</g>'
  }else if(type==='composition'&&Object.hasOwn(camera,code)){
   wide=true;art=()=>box(-120,0,430,76,'#252f47')+camera[code]()+framing;
  }else if(type==='weatherTime'&&Object.hasOwn(times,code)){
   wide=true;art=()=>landscape(code);
  }else if(type==='weatherTime'&&weatherKeys.has(code))art=()=>weather(code);
  else if(type==='lighting'&&Object.hasOwn(lit,code))art=()=>light(code);
  else if(type==='lighting'&&Object.hasOwn(sources,code))art=()=>sources[code];
  else if(type==='catalog:expression'){
   id=faces.find(([rx])=>rx.test(name))?.[1]||'neutral';art=()=>emotion(id);
  }else if(type==='background'){
   id=places.find(([rx])=>rx.test(name))?.[1];if(id)art=()=>(scenes??=placeIcons())[id];
  }
  if(!art)return row;
  const key=type+'|'+id;
  // One rule per illustration. Rows can be refreshed after tapping without reparsing SVG data.
  if(!cache.has(key)){
   const cls='fvPic'+cache.size, sheet=document.getElementById('fvStyle').sheet;
   sheet.insertRule('.fvVisual .'+cls+'::before{background-image:'+url(art(),wide)+'}',sheet.cssRules.length);
   cache.set(key,cls);
  }
  row.classList.add(wide?'fvScene':'fvMini',cache.get(key));
  if(wide&&name.length>7)row.classList.add('fvLong');
  if(!wide&&name.length>=5)row.classList.add('fvWrap');
  return row;
 }
 function canShow(d){
  if(d.id==='simpleSelectionDialog')return ['composition','weatherTime','lighting','weapon','armor','carry','effect'].includes(simpleActive?.key)&&simpleActive.section!=='装備・動作'&&!(simpleActive.key==='lighting'&&euLightOpen);
  if(d.id==='personChoiceDialog')return ['catalog:expression','catalog:hairStyle'].includes(activePersonPicker?.source)&&cfPersonView();
  return d.id==='backgroundDesignDialog'&&bdUI.kind==='background'&&['place','layers','detail'].includes(bdUI.tab);
 }
 function view(d){
  const visual=canShow(d);
  d.classList.toggle('fvVisual',visual&&cxView==='cards');
  d.classList.toggle('fvSimple',visual&&cxView==='compact');
  return cxView==='compact'&&!visual?'cards':cxView;
 }
 function modes(d,bar,view){
  const visual=canShow(d)&&cxEnabled(d);
  const compact=bar.querySelector('[data-selection-view="compact"]');
  if(compact)compact.hidden=!visual;
  const cards=bar.querySelector('[data-selection-view="cards"]'),text=visual?'図解付き':'カード';
  if(cards.textContent!==text){cards.textContent=text;cards.setAttribute('aria-label','候補を'+text+'で表示')}
  for(const button of bar.querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.dataset.selectionView===view));
 }
 function prepare(d,data,state){
  const kind=data.id==='character'?'character':data.icon||'other';
  if(d.dataset.fvKind!==kind)d.dataset.fvKind=kind;
  if(d===simpleDialog){
   const first=data.list.firstElementChild;
   const basic=first?.classList.contains('candidateHeading')&&!data.list.querySelector('.candidateHeading~.candidateHeading')&&!d.classList.contains('cxPalette');
   d.classList.toggle('fvOneHeading',!!basic);
   if(basic&&first.dataset.fvCount!==simpleCount.textContent)first.dataset.fvCount=simpleCount.textContent;
  }
  if(data.id==='character'&&state.fvReady)return;
  state.fvReady=true;
  const fav=d.querySelector('.quickTabs [data-quick="favorite"],.bdQuick [data-bd-filter="favorite"]');
  if(fav&&!fav.getAttribute('aria-label'))fav.setAttribute('aria-label','お気に入りの候補を表示');
 }
 return {attach,view,modes,prepare};
})();
