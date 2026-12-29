
vistaUI=(()=>{
'use strict';
const motifNames={prism:'虹の反射',clock:'時計の魔法陣',crack:'空間の裂け目',stop:'静止粒子',cross:'交差する斬撃',sparks:'火花',speed:'光の走線',ghost:'残像'};
const artShape={prism:'crescent',clock:'circle',crack:'blade',stop:'dust',cross:'crescent',sparks:'dust',speed:'trail',ghost:'echo'};
const artPhrase={prism:'prismatic reflections along the cutting edge',clock:'clock face with Roman numerals and frozen hands',crack:'jagged fracture in space',stop:'particles suspended motionless in time',cross:'crossing arcs of light',sparks:'sparks',speed:'streaks of light',ghost:'motion afterimages'};
const motif=e=>Object.hasOwn(artShape,e.art)&&artShape[e.art]===e.shape?e.art:'';
function battleFx(id){
 const f=(type,shape,source,tone,motion='stay',opts={})=>newFx(type,source,{shape,tone,motion,...opts});
 const sparks=(source='blade')=>f('fire','dust',source,'gold','burst',{art:'sparks',density:2,impacts:['reflection']});
 const echo=()=>f('wind','echo','body','icy blue','trail',{alpha:1,art:'ghost',role:0});
 return ({
 edge:()=>[f('light','crescent','blade','','trail',{art:'prism',dir:'toward the viewer',size:3,glow:2,role:2,impacts:['sleeves','hair']}),sparks()],
 iai:()=>[f('light','crescent','blade','icy blue','trail',{size:3,dir:'to the right'}),echo()],
 pierce:()=>[f('bolt','bolt','tip','violet','emit',{glow:3,dir:'toward the viewer',impacts:['rim']}),sparks('tip')],
 blaze:()=>[f('fire','flame','blade','amber','wrap',{size:3,glow:2,impacts:['reflection']}),f('fire','dust','space','red','rise',{density:2})],
 twin:()=>[f('light','crescent','blade','blue','burst',{size:3,tone2:'red',art:'cross',glow:2}),sparks()],
 crimson:()=>[f('blood','blade','blade','red','wrap',{size:3}),f('blood','splash','blade','','trail',{density:2,impacts:['sleeves']})],
 quake:()=>[f('earth','wave','ground','amber','burst',{size:4,impacts:['crack','debris']}),f('sand','mist','ground','','rise',{size:3})],
 cannon:()=>[f('arcane','sphere','between','white','gather',{glow:3,impacts:['face']}),f('light','beam','both','icy blue','emit',{dir:'toward the viewer',size:3,glow:2})],
 ward:()=>[f('arcane','shield','between','turquoise','stay',{size:4,alpha:1}),f('sound','wave','between','white','pulse',{size:3})],
 chrono:()=>[f('arcane','circle','back','gold','stay',{size:4,art:'clock',glow:2}),f('light','dust','space','gold','stay',{art:'stop',density:2})],
 rift:()=>[f('dark','blade','space','violet','stay',{size:4,art:'crack'}),f('arcane','crescent','blade','violet','emit',{size:3,glow:2,impacts:['reflection']})],
 rush:()=>[echo(),f('light','trail','back','icy blue','trail',{size:3,art:'speed',impacts:['hair','sleeves']})],
 divine:()=>[f('pure','wings','back','white','stay',{glow:2,size:3}),f('light','pillar','body','gold','stay',{size:4}),f('pure','ring','head','gold','pulse')]
 })[id]()
}
const arcLabels=Object.fromEntries(Object.entries(arcBook).map(([k,a])=>[k,a[0]]));
function unpackFx(s){try{const a=JSON.parse(s||'[]');return Array.isArray(a)&&a.every(validFx)?a:null}catch{return null}}
const summarizeFx=s=>(unpackFx(s)||[]).map(e=>(e.on?'':'休止・')+types[e.type][0]+'／'+shapes[e.shape]).join('、');
const slimKey=e=>json({...e,id:'',lock:false});
function respectRows(old,incoming){
 const fixed=rows(old).filter(e=>e.lock),same=e=>fixed.some(o=>e.id===o.id||slimKey(e)===slimKey(o));
 return fixed.concat(incoming.filter(e=>!same(e)).map(e=>({...clone(e),id:key()})))
}
function shuffleFx(p){
 const unlocked=Object.keys(recipes).filter(k=>k!=='thunder'&&(!arcBook[k]||!arcBook[k][3]||gear(p,'right')));
 return respectRows(p,recipe(pick(unlocked)))
}
function fitLocks(id){
 try{return new Set(JSON.parse(localStorage.getItem('seaart-fit-v1:fixed:'+id)||'[]'))}catch{return new Set()}
}
function locked(k,id=U?.id){
 const fromFit=fitLocks(id);
 return !!(S?.locks?.[k]||fromFit.has(({fx:30,motion:29,gear:12})[k]))
}
function fitFxLocked(id){return !!scene.vista?.locks?.fx||fitLocks(id).has(30)}
function fitModel(p,s){
 const effects=unpackFx(s);
 return effects?{...p,vfx:effects}:p
}
function saveFitFx(p,s){if(unpackFx(s))p.vfx=respectRows(p,unpackFx(s))}
function fitRandom(s){return json(shuffleFx({vfx:unpackFx(s)||[]}))}
function canFitFx(s){return typeof s==='string'&&!!unpackFx(s)}


const clone=v=>v==null?v:JSON.parse(JSON.stringify(v)),json=JSON.stringify,arr=x=>Array.isArray(x)?x:[],clamp=(v,m,M)=>Math.min(M,Math.max(m,+v||0)),pick=a=>a[Math.floor(Math.random()*a.length)],key=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const dict=(s)=>Object.fromEntries(s.split('|').map(x=>x.split('=')));
const title=dict('gear=装備|motion=動作|cine=カメラ演出|preset=風景|place=場所|foreground=前景|middle=中景|distant=遠景|sky=空|weather=天候|time=時間|lighting=光|fx=エフェクト|screen=画面効果|person=人物|sets=保存|layers=奥行き|world=空と時間|view=構図|ratio=画角');
const layers=['foreground','middle','distant'],channels=['weather','time','lighting'],envKeys=['place',...layers,...channels,'sky','lamps','screen','view','cine','ratio'],cam=['','1:1','3:4','4:3','9:16','16:9'];
const palette={
 '':['標準',''],white:['白','#fff7e2'],gold:['金','#ffca57'],amber:['橙','#ff8f42'],red:['赤','#fa4b43'],pink:['桃','#ff8db9'],violet:['紫','#b69aff'],blue:['青','#609bff'],'icy blue':['青白','#b9f5ff'],turquoise:['碧','#41e1d9'],green:['緑','#87ed88'],black:['黒','#403453']
};
for(const [k,v,c]of itemColorPalette)if(k&&!Object.hasOwn(palette,k))palette[k]=[v,c];
const tones=dict('=自動|clear sky=青空|pastel dawn sky=朝焼け|golden sunset sky=夕焼け|purple twilight sky=薄暮|starry night sky=星空|full moon in the night sky=満月|aurora borealis=オーロラ|overcast sky=曇り空|storm clouds=雷雲');
const lightDirs=dict('front=正面|left=左から|right=右から|above=上から|below=下から|behind=逆光|rim=輪郭|dappled=木漏れ日');
const lamps=dict('sunlight=日光|moonlight=月光|lantern light=灯籠|firelight=炎|magical glow=魔法|neon light=ネオン|spotlight=スポット');
const lightWords=dict('front=from the front|left=from the left|right=from the right|above=from above|below=from below|behind=from behind|rim=outlining the silhouette|dappled=filtering through leaves');
const strengths=['弱','中','強'];
const types={
 fire:['炎','fire','#ff8845','flame'],bolt:['雷','lightning','#ba99ff','bolt'],ice:['氷','ice','#b5ebff','shard'],water:['水','water','#4bb3ff','sphere'],wind:['風','wind','#9cfbe4','spiral'],light:['光','light','#fff0ae','beam'],dark:['闇','shadow','#a37be3','aura'],arcane:['魔力','arcane energy','#78e2ff','circle'],shock:['衝撃','kinetic energy','#ffc7df','wave'],leaf:['自然','leaf magic','#85e794','dust'],earth:['大地','earth magic','#e9ae71','shard'],star:['星','starlight','#ffe996','dust'],soul:['霊気','spirit energy','#91dbff','flame'],poison:['毒','poison','#a1fe76','mist'],metal:['金属','metal','#b6c5d7','blade'],pure:['聖光','holy light','#ffe096','wings'],
 blood:['血','blood','#d32149','splash'],smoke:['煙','smoke','#a9b4cc','mist'],sand:['砂','sand','#ebbd74','spiral'],sound:['音','sound','#75efda','wave']
};
const shapes=dict('flame=火の手|sphere=球体|pillar=柱|circle=魔法陣|ring=光輪|aura=オーラ|spiral=渦|bolt=稲妻|shard=結晶|blade=刃|wings=翼|dust=粒子|mist=霧|beam=光線|wave=衝撃波|shield=障壁|trail=軌跡|runes=紋章|rain=雨・しずく|burst=爆発|crescent=三日月斬り|splash=飛沫|chain=鎖|echo=残像');
const nouns=dict('flame=flames|sphere=orb|pillar=pillar|circle=magic circle|ring=halo|aura=aura|spiral=vortex|bolt=bolts|shard=shards|blade=blades|wings=wings|dust=particles|mist=mist|beam=beam|wave=shockwave|shield=barrier|trail=trail|runes=runes|rain=droplets|burst=burst|crescent=crescent slash|splash=splashes|chain=chains|echo=afterimages');
const origins=dict('right=右手|left=左手|both=両手|between=両手の間|body=全身|feet=足元|back=背中|head=頭上|eyes=瞳|chest=胸元|arm=右腕|larm=左腕|ground=地面|space=周囲|weaponR=右手の装備|weaponL=左手の装備|blade=刀身|tip=武器の先|staff=杖の先|muzzle=銃口|shield=盾|tail=尻尾|tails=尻尾の先|wings=翼|wingtip=翼の先|horn=角|ears=耳|orb=魔法球');
const sourceWords=dict('right=the right hand|left=the left hand|both=both hands|between=the space between the hands|body=the whole body|feet=the feet|back=the back|head=the space above the head|eyes=the eyes|chest=the chest|arm=the right arm|larm=the left arm|ground=the ground|space=the surrounding air|weaponR=the weapon in the right hand|weaponL=the weapon in the left hand|blade=the blade|tip=the weapon tip|staff=the staff tip|muzzle=the gun muzzle|shield=the shield|tail=the tails|tails=the tips of the tails|wings=the wings|wingtip=the wingtips|horn=the horns|ears=the ears|orb=the magic orb');
const motions=dict('stay=展開する|emit=放つ|rise=立ち上る|spiral=渦巻く|gather=集める|wrap=まとう|trail=尾を引く|float=漂う|burst=爆発する|strike=落ちる|pulse=脈動する');
const moveWords=dict('stay=at|emit=emanating from|rise=rising from|spiral=swirling around|gather=gathering at|wrap=enveloping|trail=trailing from|float=drifting around|burst=bursting from|strike=striking|pulse=pulsing around');
const ways=dict('=指定なし|upward=上方|downward=下方|forward=前方|to the left=左へ|to the right=右へ|in all directions=放射状|toward the viewer=画面手前|toward the opponent=相手へ');
const impacts={
 hair:['髪がなびく','hair lifted by the energy'],sleeves:['服がなびく','billowing clothes'],eyes:['瞳に反射','glow reflected in the eyes'],face:['顔を照らす','light on the face'],rim:['輪郭光','rim light on the silhouette'],floor:['地面に反射','light reflected on the ground'],debris:['岩が浮く','levitating pebbles'],crack:['地割れ','cracks spreading across the ground'],petal:['花びらが舞う','flower petals swept into the air'],dust:['砂埃','swirling dust'],water:['水紋','ripples spreading on the water'],ice:['凍結','frost spreading on the ground'],heat:['陽炎','heat haze in the air'],reflection:['装備に反射','glow reflected on the equipment']
};
const color=c=>palette[c]?.[1]||'#ffde9d';
function newFx(type='fire',source='right',ext={}){
 return {id:key(),type,shape:types[type][3],source,motion:'stay',dir:'',tone:'',tone2:'',mix:'two',size:2,density:1,glow:1,alpha:0,weight:1,role:1,on:true,impacts:[],...ext}
}
function recipe(keyName){
 if(Object.hasOwn(arcBook,keyName))return battleFx(keyName);
 const f=(...args)=>newFx(...args);
 return ({
 fox:()=>[f('soul','tails',{tone:'icy blue',size:1,motion:'float'}),f('arcane','feet',{tone:'gold',size:3,glow:2,impacts:['floor']}),f('fire','space',{shape:'sphere',tone:'blue',motion:'spiral',role:0})],
 thunder:()=>[f('bolt','weaponR',{tone:'violet',motion:'emit',glow:3,impacts:['reflection']}),f('bolt','body',{shape:'aura',glow:2})],
 frost:()=>[f('ice','space',{motion:'float',density:2,impacts:['ice']}),f('ice','feet',{shape:'mist',role:0})],
 angel:()=>[f('pure','back',{size:3,glow:2}),f('light','head',{shape:'ring'}),f('star','space',{size:1,role:0})],
 shadow:()=>[f('dark','body',{tone:'violet',tone2:'black',mix:'grad'}),f('fire','eyes',{size:0,tone:'red',glow:3}),f('dark','feet',{shape:'mist'})],
 energy:()=>[f('arcane','feet',{size:4,glow:2}),f('shock','body',{motion:'burst',impacts:['crack','debris']})],
 duo:()=>[f('fire','right',{tone:'red',motion:'rise'}),f('fire','left',{tone:'icy blue',motion:'rise'})]
 })[keyName]()
}
const recipes={...dict('fox=九尾の狐火|duo=双炎|thunder=雷神|frost=氷の女王|angel=聖なる覚醒|shadow=闇堕ち|energy=魔力解放'),...arcLabels};
function validFx(e){
 return e&&(!e.art||Object.hasOwn(artShape,e.art))&&Object.hasOwn(types,e.type)&&Object.hasOwn(shapes,e.shape)&&Object.hasOwn(origins,e.source)&&Object.hasOwn(motions,e.motion)&&Object.hasOwn(ways,e.dir)&&['tone','tone2'].every(k=>Object.hasOwn(palette,e[k]))&&['size','density','glow','alpha','role'].every((k,i)=>Number.isInteger(e[k])&&e[k]>=0&&e[k]<[5,3,4,3,3][i])&&Number.isFinite(e.weight)&&e.weight>=.5&&e.weight<=2&&Array.isArray(e.impacts)&&e.impacts.every(x=>Object.hasOwn(impacts,x))&&typeof e.id==='string';
}
function rows(p){return arr(p?.vfx).filter(validFx)}
function validate(w){
 for(const p of Object.values(w.profiles||{}))if(p?.vfx!==undefined)afAssert(Array.isArray(p.vfx)&&p.vfx.every(validFx),'演出カードの設定を確認してください');
 if(w.scene?.vista)hSafe(w.scene.vista)
}
function gear(p,side){
 const tag=p.studioGear?.[side]||'';
 const [cat,k]=tag.split('|');
 return k&&asList(p.detail?.[cat]).includes(k)?k:''
}
function srcName(p,s){
 if(s==='orb')for(const side of ['right','left'])if(gear(p,side).includes('orb'))return 'the magic orb in the '+side+' hand';
 if(s==='weaponR'||s==='weaponL'){const side=s==='weaponR'?'right':'left';if(gear(p,side))return 'the '+gear(p,side)+' in the '+side+' hand'}
 return sourceWords[s]
}
function fxText(e,p){
 const t=types[e.type][1],shape=e.shape;
 let name=({fire:{flame:'flames',sphere:'fireball',dust:'embers'},bolt:{bolt:'lightning bolts'},ice:{shard:'ice shards'},wind:{spiral:'swirling wind'},arcane:{circle:'magic circle',runes:'luminous runes'},shock:{wave:'shockwave'},soul:{flame:'foxfire'},water:{rain:'water droplets'},blood:{blade:'blood blade',crescent:'crescent slash of blood'},sand:{spiral:'sand vortex',mist:'cloud of sand'},sound:{wave:'sound waves'},smoke:{mist:'billowing smoke'}})[e.type]?.[shape]||t+' '+nouns[shape];
 if(e.type==='blood'&&shape==='blade'&&e.source==='blade'&&e.motion==='wrap')name='swirls of blood';
 const art=motif(e);if(art)name=art==='prism'?'crescent-shaped slash of light':artPhrase[art];
 const tone=e.tone2&&e.tone?e.tone+(e.mix==='grad'?' to ':' and ')+e.tone2+(e.mix==='grad'?' gradient':''):e.tone||e.tone2;
 const a=[['tiny','small','','large','massive'][e.size],['sparse','','dense'][e.density],['','translucent','nearly transparent'][e.alpha],['non-luminous','','glowing','radiant'][e.glow],art==='sparks'&&tone==='gold'?'golden':tone,name];
 const place=e.motion!=='stay'?moveWords[e.motion]:({feet:'beneath',back:'behind',body:'around',space:'in',head:'in'})[e.source]||'at';
 if(e.motion==='spiral'&&name==='swirling wind')a[a.length-1]='wind';
 const src=srcName(p,e.source);
 const placeText=e.source==='space'&&['spiral','float'].includes(e.motion)?(e.motion==='float'?'drifting':'swirling'):place;
 let where=placeText+' '+(e.source==='space'&&['spiral','float'].includes(e.motion)?'around the character':src);
 if(e.source==='space'&&e.motion==='stay'&&['crack','stop'].includes(art))where='';
 if(e.source==='back'&&e.motion==='stay')where='behind the character';
 if(e.source==='between'&&['stay','gather','pulse'].includes(e.motion))where=({stay:'between both hands',gather:'gathering between the hands',pulse:'pulsing between the hands'})[e.motion];
 if(e.source==='head'&&e.motion==='pulse')where='pulsing above the head';
 if(art==='cross'){a.unshift('two');if(e.source==='blade')where=where.replace('the blade','the blades')}
 const body=[...a,where,e.dir].filter(Boolean).join(' ');
 return [explicitWeight(body,e.weight),...(art==='prism'?[artPhrase.prism]:[]),...e.impacts.map(k=>['face','eyes','rim','floor','reflection'].includes(k)&&tone?tone+' '+impacts[k][1]:impacts[k][1])]
}
function unique(a){const seen=new Set();return a.filter(s=>{if(!s)return false;if(typeof s!=='string'||/[()[\]{}<>:"\\\n]|(?:^| )BREAK\b/.test(s))return true;const k=s.toLowerCase().trim().replace(/\s+/g,' ');if(seen.has(k))return false;seen.add(k);return true})}
const fxWords=p=>!p?.vfx?.length?[]:unique(rows(p).filter(e=>e.on).sort((a,b)=>b.role-a.role).flatMap(e=>fxText(e,p)));
const tail=a=>a.includes('fox tail')&&a.includes('nine tails')?a.filter(s=>s!=='nine tails').map(s=>s==='fox tail'?'nine fox tails':s):a;
function eye(v,s){return /^[\w -]+ eyes$/i.test(v)?v.replace(/ eyes$/i,'')+' '+s+' eye':s+' eye '+v}
function actorName(p,actor){
 if(hGenerationContext?.mode!=='manga'&&allPeople().length===1&&!activePromptCreatures().length)return 'the character';
 if(p._vRef){const i=allPeople().findIndex(a=>'person:'+a.id===p._vRef);if(i>=0)return 'Character '+String.fromCharCode(65+i)}
 return actor?.label
}
const block= /(?:^|,\s*|\n+)((?:full-color |black-and-white |monochrome |color )?(?:anime )?manga illustration)\s*,(?=[^]*?\bpanel \d+\b)[^]*?\bconsistent (?:character|creature) designs(?:,\s*consistent creature designs)?(?=\s*(?:,|$|\n))/gi;
function stripPanels(s){
 return s.replace(block,(b)=>/\b(?:Character [A-Z]|Creature [A-Z]|1girl|1boy)\s*:/i.test(b)&&/\bpanel \d+,/i.test(b)?'':b).replace(/^(?:,\s*)+|(?:,\s*)+$/g,'').trim()
}
function extra(s){
 if(!s||scene.vAllowPanels)return s;
 const out=stripPanels(s);
 if(out!==s.trim()&&/manga illustration/i.test(s))return out;
 return s
}
function finish(pos,people,landscape){
 if(extra($('extra').value)!==$('extra').value)showPanelHint(true);
 else showPanelHint(false);
 if(modelFamily==='krea'||people?.length>1||/[\n]|(?:^|\s)BREAK\b/.test(pos)||activePromptCreatures().length)return pos;
 // Do not split emphasis, names, quoted strings, LoRA or multi-subject instructions.
 const fields=splitSafe(pos);
 return unique(fields).join(', ')
}
function splitSafe(s){
 let level=0,quote='',j=0,parts=[];
 for(let i=0;i<s.length;i++){const c=s[i];if(c==='\\'){i++;continue}
 if(quote){if(c===quote)quote='';continue}
 if(c==='"'||c==='「'||c==='“'){quote=c==='「'?'」':c==='“'?'”':c;continue}
 if('([{<'.includes(c))level++;
 if(')]}>'.includes(c))level=Math.max(level-1,0);
 if(!level&&c===','){parts.push(s.slice(j,i).trim());j=i+1}}
 parts.push(s.slice(j).trim());return parts
}
function layerTag(ref,text){return [({0:'small',2:'large'})[ref.vSize],({1:'softly blurred',2:'out-of-focus'})[ref.vBlur],text].filter(Boolean).join(' ')}
function excludedAngles(k){
 const cuts=[];
 if(['pierce','blaze','quake','rush','divine','thunder','angel','energy'].includes(k))cuts.push('high angle','high angle view','overhead view','three-quarter high angle','from above');
 if(['edge','pierce','cannon','ward','duo','twin'].includes(k))cuts.push('from behind','side profile');
 if(k==='iai')cuts.push('from behind','straight-on view','front view');
 return cuts
}
function plan({composition,lighting,weather,landscapeOnly,panel}){
 const cine=scene.vista?.cine;
 if(!landscapeOnly&&Object.hasOwn(allBook,cine)&&(!panel?.environmentOverrides?.view||panel.environmentOverrides.view.mode==='inherit')){
  const tags=allBook[cine][5].split(', ');
  const skip=excludedAngles(cine);
  for(let i=composition.length-1;i>=0;i--)if(skip.includes(composition[i]))composition.splice(i,1);
  for(const t of tags)if(!composition.includes(t))composition.push(t)
 }
 if(panel?.environmentOverrides?.background?.mode==='off')return;
 const meta=scene.vista;if(!meta)return;
 if(meta.sky&&Object.hasOwn(tones,meta.sky)&&!weather.includes(meta.sky))weather.push(meta.sky);
 for(const l of arr(meta.lamps))if(validLight(l)&&l.on){
  if(landscapeOnly&&l.dir==='rim')continue;
  const v=[['soft','','intense'][l.power],l.color,l.type,lightWords[l.dir]].filter(Boolean).join(' ');
  if(!lighting.includes(v))lighting.push(v)
 }
 lighting.splice(0,lighting.length,...normalLighting(lighting))
}
const validLight=l=>l&&Object.hasOwn(lamps,l.type)&&Object.hasOwn(lightDirs,l.dir)&&Object.hasOwn(palette,l.color)&&[0,1,2].includes(l.power);
function entries(id,p){return rows(p).map(e=>({action:true,field:'effect',value:'vfx-'+e.id,label:(e.on?'':'休止・')+types[e.type][0]+'・'+origins[e.source],open:()=>open('fx',id,e.id),remove:()=>{saveUndo('演出カードの解除');p.vfx=rows(p).filter(r=>r.id!==e.id);dirty()}}))}


// A fixed horizon, shared by the miniature swatches and full composition.
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rnd=n=>{let x=Math.sin((n+17)*354.689)*7741;return x-Math.floor(x)};
const grp=(tr,s,o=1)=>'<g transform="'+tr+'" opacity="'+o+'">'+s+'</g>';
const at=(x,y,s,k=1,r=0,o=1)=>grp('translate('+x+' '+y+') rotate('+r+') scale('+k+')',s,o);
const box=(x,y,w,h,c,o=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" opacity="'+o+'"/>';
const ell=(x,y,a,b,c,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" opacity="'+o+'"/>';
const dot=(x,y,r,c,o=1)=>ell(x,y,r,r,c,o);
const pth=(d,c,w=0,o=1)=>'<path d="'+d+'" '+(w?'stroke-linejoin="round" stroke-linecap="round" fill="none" stroke="'+c+'" stroke-width="'+w+'"':'fill="'+c+'"')+' opacity="'+o+'"/>';
const grad=(id,p,x=0,y=1)=>'<linearGradient id="'+id+'" x2="'+x+'" y2="'+y+'">'+p.map((c,i)=>'<stop offset="'+i/(p.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const glow=(id,c)=>'<radialGradient id="'+id+'"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>';
const uv=id=>'url(#'+id+')';
const svg=(w,h,s)=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid slice">'+s+'</svg>';
const star=(x,y,r,c)=>at(x,y,pth('M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10',c),r/10);
const skies=[
 ['#5898c8','#c0e4ed','#ffdaa7','#759cab','#2c596c','#143c4e','#ffffdc'],
 ['#2578bd','#80d4f1','#fff3d6','#669caf','#296580','#173c59','#fff9df'],
 ['#504d97','#dc82a1','#ffc777','#835483','#472e61','#201f45','#ffde90'],
 ['#3b417f','#ff906a','#ffe390','#bc6571','#5b3456','#251e3f','#fff4b6'],
 ['#0d1339','#244680','#67bdde','#3e6594','#1c3561','#0e1736','#c5f8ff'],
 ['#494482','#edacc5','#ffdfa2','#9275a1','#453865','#1c2347','#fff0cd'],
 ['#201853','#775cae','#ffae99','#614b89','#372c62','#171836','#ffcfca'],
 ['#3b526f','#8098ac','#d2d8dc','#6a7994','#324c63','#192f46','#e0edfd']
];
const words=a=>arr(a).map(r=>r.value||r.name).join(' ').toLowerCase();
function climate(s){
 const w=words(s.weather),sky=s.sky||'',t=words(s.time),all=sky+' '+w+' '+t+' '+words(s.place).replace(/meteor shower/g,'starry meteor');
 const index=/night|midnight/.test(t)?4:/dawn|sunrise/.test(t)?5:/sunset/.test(t)?3:/evening/.test(t)?2:/twilight|dusk/.test(t)?6:/morning/.test(t)?0:/day|noon/.test(t)?1:/moon|night|aurora|star|space|nebula/.test(all)?4:/sunset|golden/.test(all)?3:/dawn|sunrise/.test(all)?5:/twilight/.test(all)?6:/storm|rain|overcast|snow/.test(all)?7:1;
 return {idx:index,colors:skies[index],night:index===4||index===6,all}
}
function orderType(v){
 v=String(v||'').toLowerCase();
 for(const [k,re]of [
 ['blank',/white background|plain white/],['plain',/simple background|gradient background/],['sky',/sunset sky|starry sky|full moon|meteor shower|rainbow sky/],['falls',/waterfall/],['oceanfloor',/underwater|coral reef/],['cavern',/cave|lair/],['island',/island|palm tree/],['fair',/amusement park|summer festival/],['space',/outer space|nebula|moon surface|galaxy/],['room',/interior|ballroom|greenhouse|hallway|hotel|arcade|laboratory|studio|museum|japanese inn|spaceship|inside a train|underground mall|music studio|stage/],['city',/factory|airport|tower|balcony|marketplace|promenade|space station|futuristic/],['forest',/park|jungle/],['dark',/black background|dark background/],['petal',/petal/],['boat',/boat|ship|yacht/],['bridge',/bridge/],['path',/shrine approach/],['torii',/shrine|torii|temple|japanese gate/],['lantern',/lantern/],['castle',/castle|palace|cathedral|fortress/],['ruins',/ruin|ancient stone|colonnade/],['city',/city|skyline|building|street|harbor|town|village|downtown|village|urban|skyscraper|district|alley|rooftop|station|lit windows|cyberpunk/],['mountain',/mountain|volcan|summit|highland|glacier|snowy peak/],['beach',/sea|ocean|shore|beach|coast|wave|horizon/],['lake',/river|lake|reflection|ripple|water|pond|canal|wetland/],['forest',/forest|woods|tree|bamboo|jungle|grove|garden|cherry blossom/],['leaf',/leaves|leaf|branch|foliage|vine/],['flower',/flower|rose|grass|meadow|lavender|field|lawn|poppy/],['rock',/rock|cliff|cave|boulder|stone/],['path',/road|path|stair|trail|gate/],['room',/room|home|house|interior|office|cafe|restaurant|hotel|classroom|school|library|bed|kitchen|shop|window|hall|corridor|indoor|apartment|bar\b|studio|bath/],['sand',/dune|desert|sand|wasteland/],['mist',/fog|mist|haze/],['space',/space|galaxy|cosmos|stars|universe/]])if(re.test(v))return k;
 return 'hills'
}
function weatherArt(a,w,c,mini){
 const n=mini?22:90,white='#f6ffff';
 let f='';
 if(/rain(?!bow)|shower|drizzle|storm/.test(a))f+=box(0,0,w,720,'#163250',.22)+rep(n,i=>at(rnd(3*i)*w,rnd(3*i+1)*740,pth('M0 0l-8 31',white,1.4,.46),.6+rnd(i)));
 if(/snow|blizzard/.test(a))f+=rep(n,i=>dot(rnd(i*2)*w,rnd(i*2+1)*720,1+rnd(i+2)*4,white,.5+rnd(i)*.5));
 if(/mist|fog|haze/.test(a))f+=box(0,0,w,720,'#d1edf8',.21)+rep(4,i=>ell((i%2)*w,324+60*i,w,89,uv('haze'),.59));
 if(/lightning|storm|thunder/.test(a))f+=at(.34*w,0,pth('M0 0L-65 112L-24 100L-73 161L-63 164L-148 283L-24 130L-38 128L19 73L-12 80L18 0','#efeaff'));
 if(/wind|breeze/.test(a))f+=rep(6,i=>at(w*rnd(i),110+520*rnd(44+i),pth('M-140 10Q-28 11 32 -24T64 -16',white,2,.42)));
 if(/rainbow/.test(a))f+=['#ff9d9b','#fdf09b','#abffdc','#9bddff','#d19bf9'].map((h,i)=>ell(w*.5,400,w*.57-i*9,337-i*10,'none').replace('fill="none"','stroke="'+h+'" fill="none" stroke-width="10" stroke-opacity=".43"')).join('');
 return f
}
function landscape(s,w,mini=false,hide={}){
 const {colors:c,idx,night,all}=climate(s),[top,mid,low,far,near,ink,sun]=c;
 const base=hide.place?[]:s.place,world=words(base),dark=orderType(world)==='dark',blank=orderType(world)==='blank';
 const use=(k)=>hide[k]?[]:s[k];
 const any=world+' '+words(use('distant'))+' '+words(use('middle'));
 const px=w*.71,py=[199,125,288,322,133,294,232,144][idx],steps=mini?4:10;
 const snow=/snow|ice|glacier/.test(any+' '+all);
 const tree=(x,y,h,color,flip)=>grp('translate('+x+' '+y+') scale('+(flip?-1:1)*h/300+' '+h/300+')',pth('M-10 0L-4 -292L9 0Z',color)+rep(6,i=>at(0,-283+36*i,pth('M0 0 Q3 24 46 50L25 47L56 64L0 49L-39 59L-22 43L-49 46Q-19 30 0 0',color),.5+i*.25)));
 const hill=(h,k,col)=>pth('M0 720 L0 '+h+rep(12,i=>' L'+w*(i+1)/11+' '+(h-90*rnd(k+i)))+' L'+w+' 720Z',col);
 const terrain=hill(415,4,far)+hill(490,55,near)+hill(627,31,ink);
 let back='<defs>'+grad('sky',[top,mid,low,mid,far])+grad('water',[far,mid,near,ink])+grad('shade',[near,ink])+glow('sun',sun)+glow('gold','#ffc166')+glow('haze','#edffff')+glow('fade',mid)+grad('grass',[snow?'#d4edf4':near,ink])+'</defs>'+box(0,0,w,720,uv('sky'));
 if(night||/stars|starry|space|galaxy/.test(all+any))back+=rep(steps*12,i=>i%12?dot(w*rnd(i),320*rnd(i+552),.4+1.55*rnd(i+17),'#fff',.7):star(w*rnd(i),300*rnd(i+490),3+5*rnd(44+i),sun));
 if(/aurora/.test(all))back+=rep(15,i=>pth('M-10 '+(240+i*4)+' Q'+w*.2+' '+(108+i*11)+' '+w*.46+' '+(172+i*6)+'T'+(w+30)+' '+(48+i*6),i>8?'#d589f6':'#64ffe5',8,.13));
 if(!/overcast|storm|cloudy/.test(all))back+=dot(px,py,185,uv('sun'),.55)+dot(px,py,/moon/.test(all)?48:35,sun,.98)+(/crescent/.test(all)?dot(px+17,py-12,46,top):'');
 const cloud=/cloud|overcast|storm/.test(all);
 back+=rep(cloud?10:4,i=>at((rnd(i)*1.35-.2)*w,42+rnd(8+i)*245,pth('M-135 0Q-75 -8 -53 -19Q-30 -23 -10 -21Q18 -52 72 -17Q111 -17 153 0L59 3L10 0L-34 6Z',cloud?near:'#fff7ea'),.55+1.45*rnd(2*i),-3,cloud?.56:night?.13:.39));
 if(blank||dark)back=back.split('</defs>')[0]+'</defs>'+box(0,0,w,720,blank?'#fff':'#0d1623');
 if(!blank&&!dark&&any.trim()&&!/space|galaxy/.test(any)&&!['sky','plain'].includes(orderType(world)))back+=terrain;
 let front='';
 const sea=(y,beach)=>box(0,y,w,720-y,uv('water'))+rep(steps*6,i=>{const t=rnd(i+144),dist=720-y;return ell((i%2?px+(rnd(i)-.5)*(.03+t*.38)*w:w*rnd(i)),y+t*t*dist,3+t*44*rnd(i+7),.7+t*1.3,i%2?sun:'#deefff',.16+.44*rnd(i+4))})+(beach?pth('M0 568Q'+w/3+' 590 '+w*.55+' 648T'+w+' 660V720H0Z',night?near:'#e8b592')+pth('M0 568Q'+w/3+' 590 '+w*.55+' 648T'+w+' 660','#fff',9,.8):'');
 const house=(i,x,y,h,b,city)=>at(x,y,box(0,-h,b,h,i%3?near:ink)+box(0,-h,b*.22,h,mid,.22)+box(b*.33,-h-9,4,11,ink)+(!city?pth('M-8 '+(-h)+'L'+b/2+' '+(-h-42)+'L'+(b+8)+' '+(-h)+'Z',ink):'')+rep(mini?3:Math.min(28,Math.round(h/22)*3),j=>box(7+j%3*(b-10)/3,-h+9+Math.floor(j/3)*20,b*.11,8,night||idx===2||rnd(j+i)>.75?'#ffd38f':mid,rnd(5*i+j)*.85+.13)));
 const bloom=(c1,c2)=>rep(5,j=>grp('rotate('+72*j+')',ell(0,6,4.1,6.5,c1)))+dot(0,0,3,c2);
 const flowers=(amt,scale)=>rep(amt,i=>{const z=rnd(i+101),xx=w*rnd(i+1),y=715-130*z*(Math.abs(xx/w-.5)+.28)*scale;
 return at(xx,y,pth('M0 85Q-7 34 0 1 M-4 49L-27 21 M-4 58L21 32',i%3?'#497766':ink,3)+bloom(['#fff1df','#ffb8ca','#f386aa','#fff7bc'][i%4],'#ffba4c'),(.5+z)*scale,15-30*rnd(i+28))});
 const torii=pth('M-110 0L-96 -256H-78L-82 0M110 0L96 -256H78L82 0','#b63939')+box(-122,-210,244,14,'#dc5340')+box(-12,-250,24,46,'#ad2e37')+box(-18,-239,36,34,'#463049')+box(-10,-234,20,24,'#e8b655')+pth('M-165 -274Q0 -242 165 -274L142 -243Q0 -221 -142 -243Z',ink)+pth('M-135 -246Q0 -228 135 -246','#fd784e',9)+pth('M-90 -194Q0 -132 90 -194','#e7b479',4)+rep(5,i=>at(-55+28*i,-164-10*Math.abs(i-2),pth('M-4 0H6L0 11H6L-6 22H-1Z','#fff7d4')));
 const lantern=box(-7,-94,14,94,ink)+box(-23,-22,46,22,ink)+box(-26,-93,52,9,ink)+dot(0,-117,84,uv('gold'),.75)+box(-18,-135,36,42,'#ffbc63')+box(-10,-133,20,37,'#fff4b4')+pth('M-34 -136L-10 -153L0 -174L10 -153L34 -136Z',ink)+box(-21,-135,5,42,ink)+box(16,-135,5,42,ink);
 const draw=(ref,layer,index)=>{
 const val=(ref.value||'').toLowerCase(),kind=orderType(val),fg=layer==='foreground',d=layer==='distant',obj=layer==='middle',f=ref.density==='dense'?1.5:ref.density==='sparse'?.55:1;
 const scale=[.7,1,1.32][ref.vSize]||1,z=(d?.65:fg?1.28:1)*scale,y=(d?380:fg?698:541),x=(index%2?.78:.22)*w;
 const n=Math.ceil(steps*f);
 let s='';
 switch(kind){
 case 'blank':case 'dark':case 'plain':break;
 case 'sky':if(/meteor/.test(val))s=rep(7,i=>at(w*rnd(i+16),rnd(i+4)*334,pth('M0 0L103 -71L15 -5Z','#fffad4')+star(0,0,10,'#fff')));break;
 case 'space':
 s=box(0,0,w,720,'#101339',.48)+rep(n*3,i=>dot(w*(i/n/3),360-Math.sin(i/n)*164+rnd(55+i)*84,59+158*rnd(i),i%3?uv('fade'):uv('sun'),.37))+dot(w*.41,287,107,'#cfb4d1')+dot(w*.4,273,105,near)+grp('translate('+w*.41+' 287) rotate(-21)',pth('M-92 -35C-412 -35 -21 114 178 12Q238 -26 94 -35','#d5d5ef',11,.76))+rep(n*13,i=>star(w*rnd(i+58),720*rnd(i+601),1+7*rnd(i),sun));break;
 case 'fair':
 s=box(0,412,w,310,ink)+at(.42*w,286,pth('M-86 210L0 0L86 210',ink,15)+rep(15,i=>grp('rotate('+24*i+')',pth('M0 0V-165',low,3)+dot(0,-157,12,['#ffa357','#ffd4db','#d05887'][i%3])))+dot(0,0,162,'none').replace('fill="none"','stroke="#fef0bc" stroke-width="4"'))+rep(n*2,i=>house(i,w*i/(2*n),566,66+rnd(i)*78,58,false));break;
 case 'falls':
 s=hill(282,12,near)+box(0,300,w,430,ink)+rep(11,i=>at(w*.36+w*.025*i,226+Math.sin(i)*8,pth('M0 0Q8 112 -12 262L43 265Q13 110 34 0Z',i%2?mid:'#cfffff',0,.68)))+sea(482)+rep(n*3,i=>dot(w*.5+(rnd(i)-.5)*300,475+67*rnd(i+8),17+42*rnd(i+2),uv('haze')));break;
 case 'cavern':
 s=box(0,0,w,720,ink)+ell(w*.53,442,260,360,uv('fade'))+rep(2*n,i=>at(w*rnd(i+40),i%2?0:730,pth('M-81 0L27 224L38 0Z',/ice/.test(val)?mid:near,0,.54),.65+rnd(i),i%2?0:180))+rep(9,i=>at((i%2?.9:.09)*w,720,pth('M-80 0L-62 -115L0 -215L54 -124L61 0',far)+pth('M0 -215L15 0H80L54 -124',near),.61+rnd(i),35*(rnd(i)-.5)));break;
 case 'oceanfloor':
 s=box(0,0,w,720,uv('water'))+box(0,0,w,720,'#006797',.48)+rep(5,i=>at(rnd(i+101)*w,0,pth('M0 0L-302 691L-242 691L44 0Z','#cdfbff',0,.17)))+rep(4*n,i=>dot(w*rnd(i),rnd(i+23)*703,rnd(i+34)*9,'#ffffff',.45))+rep(n,i=>at(rnd(i+7)*w,270+211*rnd(i),pth('M-16 0Q6 -16 19 0Q6 17 -16 0L-25 -9V8Z',i%3?ink:sun),.5+rnd(i)))+rep(n*2,i=>at(w*rnd(i+2),750,pth('M0 0L-8 -103L-26 -148M-8 -103L3 -198M-2 -77L46 -90L55 -129',i%3?'#fc7d79':'#ffb98a',14),.42+rnd(i),25*rnd(i)));break;
 case 'island':
 s=sea(366,true)+at(.14*w,652,pth('M-30 0Q-61 -181 42 -387L67 -373Q-17 -182 5 0Z',ink)+rep(8,i=>at(52,-377,pth('M0 0Q92 -105 212 11Q75 -33 0 0',i%2?near:ink),1,49*i)));break;
 case 'mountain':
 s=rep(5,i=>at((i*.3-.14)*w,d?401:460,pth('M-246 0L-151 -77L-116 -85L-5 -210L75 -117L94 -117L230 0Z',i%2?far:near)+pth('M-5 -210L-24 -84L-65 -41L29 -64L126 0L230 0L94 -117L75 -117Z',ink,0,.33)+pth('M-86 -119L-5 -210L75 -117L38 -135L22 -109L-12 -153L-45 -126L-43 -152Z',snow?'#fffcfb':'#dbe4f5',0,.89),(.66+rnd(i+13)*.67)*scale));break;
 case 'hills':case 'sand':s=hill(y,4,kind==='sand'?'#e3aa6c':far)+hill(y+45,8,kind==='sand'?'#c58654':near);break;
 case 'forest':s=rep(n*2,i=>tree(w*rnd(i+15),y+30*rnd(i),z*(80+rnd(i+2)*176),i%2?near:ink,!!(i%2)))+box(0,y+25,w,720-y,uv('grass'));
 if(!d)s+=rep(4,i=>at((i%2?.95:.05)*w,y+109,pth('M-41 0L-17 -419L-120 -512L-16 -457L18 -790L19 -334L137 -530L32 -272L42 0',ink)+rep(n*3,j=>dot(rnd(j+i)*370-185,-390-225*rnd(i+j+328),20+60*rnd(j),/cherry|sakura/.test(val)?['#ffb6cf','#cf6794','#f9d2e9'][j%3]:/autumn/.test(val)?['#a73720','#d77b30','#eaad37'][j%3]:snow?['#cee5ff',near,far][j%3]:[ink,near,far][j%3],.92)),i<2?1:.73,i%2?9:-9));break;
 case 'lake':case 'beach':s=sea(d?344:fg?586:402,kind==='beach');break;
 case 'boat':s=at(x,y-47,pth('M-79 0H76L49 23H-54Z',ink)+pth('M0 -2V-113',ink,4)+pth('M5 -110L58 -9H6ZM-6 -85L-39 -12H-7Z',sun)+ell(0,28,83,3,ink,.4),z*.75);break;
 case 'bridge':s=at(w/2,y-9,pth('M-600 20Q0 -142 600 20',ink,32)+pth('M-600 -66Q0 -228 600 -66','#cb4b44',10)+rep(27,i=>box(i*46-604,-145+Math.pow(i-13,2)*.48,9,88,'#a2303d')),z);break;
 case 'torii':s=pth('M'+(w*.5-23)+' 402L'+(w*.5+23)+' 402L'+w+' 720H0Z',far,.0,.64)+at(w*.5,d?395:502,torii,z*Math.min(1.28,w/365));break;
 case 'lantern':s=rep(6,i=>at(w*(.5+(i%2?1:-1)*(.45-.115*Math.floor(i/2))),650-95*Math.floor(i/2),lantern,(1.05-.26*Math.floor(i/2))*z));break;
 case 'city':s=rep(2*n,i=>house(i,i*w/(2*n),d?385:490,(60+240*rnd(i+373))*z,Math.max(32,w/(2*n)+4),!/town|village|harbor/.test(val)))+box(0,d?385:490,w,12,ink);
 if(/harbor|port|canal/.test(val))s+=sea(502);
 if(/street|alley|city|town|district|downtown/.test(val))s+=pth('M'+w*.42+' 476H'+w*.58+'L'+w+' 720H0Z',ink)+rep(7,i=>box(w*.5-1-i/2,479+5*i*i,2+i,6+i*2,low,.8));
 if(/cyberpunk|neon/.test(val))s+=rep(17,i=>at(rnd(i)*w,445-141*rnd(59+i),box(0,-70,13,80,i%2?'#ff459b':'#33e6ff')+dot(5,-31,65,uv('haze'),.45)));
 break;
 case 'castle':case 'ruins':s=rep(7,i=>at(w*(i/6),y,box(-33,-231,66,231,i%2?near:ink)+box(-42,-231,84,14,far)+box(-26,-210,9,210,far,.52)+(kind==='castle'?pth('M-57 -230L0 -345L57 -230Z',ink)+box(-4,-180,12,38,sun):i%3?pth('M-49 -230H161L123 -270H-22Z',near):''),z*(.71+rnd(i+350)*.61),kind==='ruins'?15*rnd(i)-8:0));break;
 case 'room':s=box(0,0,w,720,ink)+box(0,0,w,509,near)+box(.11*w,52,.78*w,350,uv('sky'))+dot(.64*w,147,43,uv('sun'))+rep(5,i=>box(w*(.11+.193*i),52,8,357,ink))+box(.1*w,218,.8*w,8,ink)+box(.07*w,402,.86*w,14,ink)+box(0,510,w,210,uv('shade'))+rep(14,i=>pth('M'+(w*(i/13-.5))+' 720 L'+(w*(.25+i/26))+' 512',far,1,.5))+box(0,480,w*.35,84,ink)+box(0,471,w*.37,15,far);break;
 case 'path':s=pth('M'+w*.57+' 409Q'+w*.12+' 507 '+w*.46+' 729H'+w*.94+'Q'+w*.33+' 548 '+w*.64+' 409Z',far);break;
 case 'rock':s=rep(n,i=>at(rnd(i+41)*w,y,pth('M-50 0L-30 -58L4 -72L49 -34L53 0',ink)+pth('M-50 0L-30 -58L4 -72L-4 -40',far),z*(.53+rnd(i))));break;
 case 'flower':s=fg?flowers(n*3,scale):grp('translate(0 '+(y-710)+')',flowers(n*3,scale*.71))+(layer==='place'?flowers(n*6,scale*1.5):'');if(/sunflower/.test(val))s=s.replace(/#ffb8ca|#f386aa|#fff1df/g,'#ffcf42');if(/lavender/.test(val))s=s.replace(/#ffb8ca|#f386aa|#fff1df/g,'#a694ee');break;
 case 'leaf':s=rep(n*4,i=>at(i%2?w*rnd(i+4)*.26:w-w*rnd(i+4)*.26,(i%4<2?0:720)+(i%4<2?1:-1)*rnd(i+90)*184,pth('M0 0Q14 -68 80 -45Q67 8 0 0',i%3?near:ink),z*(.22+rnd(i)),rnd(i+811)*347));break;
 case 'mist':s=ell(.5*w,y-80,w,126,uv('haze'),.8);break;
 case 'petal':s=rep(n*3,i=>at(rnd(i+23)*w,720*rnd(i+276),pth('M0 0Q-17 -2 -9 -12L-3 -9L-3 -15Q10 -11 0 0',i%2?'#ffc4d7':'#ffedf0'),(.25+rnd(i))*z,360*rnd(i+91)));break
 }
 if(['lake','beach','hills','sand','city','room','mist','path'].includes(kind)&&scale!==1)s=grp('translate('+w/2+' '+y+') scale('+scale+') translate('+(-w/2)+' '+(-y)+')',s);
 const blur=clamp(ref.vBlur,0,2)*3;
 return blur?'<g style="filter:blur('+blur+'px)">'+s+'</g>':s
 };
 if(!any.trim())back+=hill(446,127,far)+hill(507,525,near)+sea(498)+rep(8,i=>tree(i%2?i*w*.024:w-i*w*.023,705,128+90*rnd(i),ink,false));
 const stack=(rows,l)=>rows.slice().sort((a,b)=>{const k=r=>['hills','mountain','forest','city','lake','beach','torii','boat','lantern','flower','leaf','petal'].indexOf(orderType(r.value));return k(a)-k(b)}).map((v,i)=>draw(v,l,i)).join('');
 back+=stack(base.filter(r=>!['lake','beach'].includes(orderType(r.value))),'place')+stack(use('distant'),'distant')+stack(base.filter(r=>['lake','beach'].includes(orderType(r.value))),'place')+stack(use('middle'),'middle');
 front+=stack(use('foreground'),'foreground')+weatherArt(all,w,c,mini);
 return [back,front]
}

function shapeArt(shape,a,b){
 const ring=(n,w=3)=>'<circle r="'+n+'" fill="none" stroke="'+a+'" stroke-width="'+w+'"/>';
 const spark=rep(12,i=>star((rnd(i+9)-.5)*211,(rnd(i+188)-.5)*211,4+8*rnd(i),b));
 const spin=(n,s)=>rep(n,i=>grp('rotate('+360*i/n+')',s));
 const curl=pth('M-94 34Q-28 120 60 26T14 -78Q-88 -77 -53 9Q-81 -62 16 -63Q75 -50 38 3T-94 34',a);
 switch(shape){
 case 'splash':return pth('M-41 64Q-31 6 -84 -37Q-30 -16 -24 8Q-24 -45 10 -93Q5 -20 21 -16Q68 -58 92 -54Q51 -22 44 32L15 64Z',a)+rep(15,i=>at(97*(rnd(5+i)*2-1),166*rnd(i+52)-80,ell(0,0,5,13,i%4?a:b),.48+rnd(167+i),40-i*21))+pth('M-16 18Q-2 31 25 -12Q18 24 -6 44Z',b);
 case 'crescent':return pth('M-105 -93Q-76 24 118 45Q-74 111 -105 -93Z',a)+pth('M-89 -45Q-51 49 105 46Q-49 80 -89 -45',b)+pth('M-116 -73Q-78 74 47 66',a,5);
 case 'chain':return rep(7,i=>at(-92+i*31,65-22*i,'<rect x="-24" y="-12" width="48" height="24" rx="12" fill="none" stroke="'+(i%2?b:a)+'" stroke-width="7"/>',1,-34));
 case 'echo':return rep(4,i=>at(-51+32*i,-6,dot(0,-48,22,i===3?b:a)+pth('M-31 -4Q0 -34 26 -4L39 50L11 46L0 82L-25 79L-12 28L-43 35Z',i===3?b:a),1,11,.21+.24*i));
 case 'circle':return ring(99,4)+ring(90)+ring(54)+ring(19,4)+spin(8,pth('M0 -87L-30 -24L0 23L30 -24Z',b,2))+spin(30,pth('M0 -104V-91',a,3));
 case 'flame':return pth('M10 91Q-100 62 -69 -20Q-53 14 -43 2Q-59 -53 -2 -115Q-14 -76 36 -29Q63 -8 61 -54Q119 54 10 91',a)+pth('M-5 81Q-59 59 -36 7L-10 26Q0 12 -3 -49Q73 42 13 82Z',b)+pth('M0 70Q-15 61 9 18L24 56Z','#fffbde');
 case 'sphere':return dot(0,0,79,a,.68)+ring(80,4)+ring(69)+dot(0,0,43,b,.79)+star(-32,-47,36,'white')+spark;
 case 'pillar':case 'beam':return rep(6,i=>at(20*(i-3),0,pth('M0 78L8 -123L13 60Z',i%2?a:b),shape==='beam'?.65:1.32))+spark;
 case 'bolt':return pth('M-14 91L3 17L-50 31L23 -105L0 -6L56 -31Z',a)+pth('M-18 41L-49 48L-69 90M30 -58L69 -78L80 -97M31 34L49 48L68 41L85 64',b,6)+pth('M-15 88L20 -6L-18 9L20 -96',b,4);
 case 'spiral':return spin(3,curl);
 case 'blade':return pth('M0 -122L37 38L0 111L-37 38Z',a)+pth('M0 -122L23 38L0 92Z',b);
 case 'shard':return rep(5,i=>at((i-2)*34,27+Math.abs(i-2)*12,pth('M0 -121L24 -82L12 60L-16 60L-22 -83Z',a)+pth('M0 -121L21 -82L2 56Z',b),1-Math.abs(i-2)*.2,(i-2)*16));
 case 'wings':return rep(2,j=>grp('scale('+(j?-1:1)+' 1)',rep(6,i=>grp('rotate('+i*12+')',pth('M3 12Q27 -31 101 -111Q90 -1 3 12',i%2?a:b,.0,.88)))));
 case 'mist':return rep(12,i=>ell((rnd(i)-.5)*159,(rnd(i+45)-.5)*160,66,23,i%2?a:b,.16));
 case 'ring':return grp('scale(1 .41)',ring(99,8)+ring(86)+spark);
 case 'trail':return pth('M-107 87Q-103 -55 105 -74Q-47 -23 -107 87',a)+pth('M-121 73Q-104 -71 85 -88',b,4);
 case 'shield':return pth('M0 -102L84 -76Q96 47 0 108Q-96 47 -84 -76Z',a,0,.48)+pth('M0 -102L84 -76Q96 47 0 108Q-96 47 -84 -76Z',b,6)+star(0,0,69,b);
 case 'wave':return ring(99,5)+ring(62,4)+spin(12,pth('M0 -113L-8 -34L8 -33Z',b));
 case 'runes':return spin(6,at(0,64,pth('M0 -30L16 0L0 31L-16 0Z',a,5)))+star(0,0,29,b);
 case 'rain':return rep(11,i=>at(rnd(i)*174-88,rnd(i+57)*170-91,pth('M0 -21Q26 9 0 11Q-20 8 0 -21',i%3?a:b)));
 case 'burst':return spin(13,pth('M0 -123L-14 -7L12 -9Z',a))+star(0,0,78,b);
 default:return spark+rep(23,i=>dot(rnd(i+9)*194-97,rnd(i+73)*190-95,1+5*rnd(i+24),a))
 }
}
function effectIcon(e){
 const c=color(e.tone)||'#ffcfab',a=e.tone?c:types[e.type][2];
 return svg(230,230,at(115,115,dot(0,0,99,a,.09)+shapeArt(e.shape,a,e.tone2?color(e.tone2):'#f5ffff'),.86))
}
function paintFx(magic,p,rig,m,lights,mask){
 const live=rows(p).filter(e=>e.on&&!mask?.[e.id]),floor=m[29]===2?989:1197;
 if(!live.length&&!lights)return;
 const hands=rig.map(a=>[a.hx,a.hy]),wep=rig.map(a=>[a.hx+38*a.d,a.hy-130]),object=gear(p,'left').includes('orb')?1:0,held=gear(p,'left')&&!gear(p,'right')?1:0;
 const originsXY={right:[hands[0]],left:[hands[1]],both:hands,between:[[(hands[0][0]+hands[1][0])/2,(hands[0][1]+hands[1][1])/2]],body:[[0,floor*.49]],feet:[[0,floor]],back:[[0,331]],head:[[0,2]],eyes:[[-36,126],[36,126]],chest:[[0,322]],arm:[[rig[0].ex,rig[0].ey]],larm:[[rig[1].ex,rig[1].ey]],ground:[[0,floor]],space:[[-239,438],[245,345],[-184,811],[197,920]],weaponR:[wep[0]],weaponL:[wep[1]],blade:[wep[held]],tip:[[wep[held][0],wep[held][1]-126]],staff:[[wep[held][0],wep[held][1]-114]],muzzle:[wep[held]],shield:[wep[held]],wings:[[-186,332],[186,332]],wingtip:[[-306,212],[306,212]],tail:[[-204,513],[204,513]],tails:asList(p?.detail?.bodyFeatures).includes('nine tails')?Array.from({length:9},(_,i)=>[356*Math.cos(Math.PI*i/8),590-395*Math.sin(Math.PI*i/8)]):[[-267,314],[267,314]],horn:[[-86,22],[86,22]],ears:[[-94,52],[94,52]],orb:[[hands[object][0]+rig[object].d*35,hands[object][1]-36]]};
 const n=m[29],leading=weaponPath(m,rig[0]);
 if(n>18){
  if(leading&&!held){
   originsXY.blade=[leading[1]];originsXY.tip=[leading[2]];originsXY.weaponR=[leading[1]]
  }
  for(const k of ['right','left','both','between','back','head','eyes','chest','arm','larm','weaponR','weaponL','blade','tip','staff','muzzle','shield','ears','horn','orb'])originsXY[k]=originsXY[k].map(([x,y])=>arcAnchor(n,x,y))
 }
 if(lights)lights.targets=originsXY;
 for(const [i,e] of live.entries()){
  const c=e.tone?color(e.tone):types[e.type][2],b=e.tone2?color(e.tone2):'#fffdec';
  const id='vx'+i+'g'+String(m[29]),fade=uv(id),fill=e.mix==='grad'&&e.tone2?uv(id+'b'):c;
  magic.rear+='<defs>'+glow(id,c)+grad(id+'b',[c,b],.4,1)+'</defs>';
  const special=artOverlay(e,fill,b,c,rig,m,magic,fade);
  if(!special){
  let base=shapeArt(e.shape,fill,b);
  if(e.motion==='spiral'||e.motion==='wrap')base+=grp('rotate(-23) scale(1 .39)',pth('M0 -116A116 116 0 1 0 116 0',b,5));
  if(e.motion==='pulse'||e.motion==='burst')base+=rep(2,j=>dot(0,0,112+j*25,'none').replace('fill="none"','fill="none" stroke="'+c+'" stroke-width="4" stroke-opacity=".6"'));
  const floorFx=['feet','ground'].includes(e.source),behind=floorFx||['body','back','tail','wings','wingtip','tails'].includes(e.source);
  const mult=({body:2.37,back:2.68,space:.63,eyes:.17,ears:.36,horn:.47,head:.96,tails:.51,wings:1.34})[e.source]||(floorFx?2.66:.91);
  const size=mult*[.46,.73,1,1.27,1.62][e.size];
  const angle=({'to the right':90,'to the left':-90,downward:180,forward:32,'toward the viewer':45,'toward the opponent':-55})[e.dir]||(e.motion==='strike'?180:0);
  for(const [x,y]of originsXY[e.source]){
   const spray=rep([3,12,27][e.density],j=>{const d=rnd(j)*6.28,R=75+67*rnd(18+j);return star(Math.cos(d)*R,Math.sin(d)*R,2+8*rnd(221+j),j%3?c:b)});
   const trail=(e.dir||['emit','rise','trail','gather','strike'].includes(e.motion))?rep(4,j=>pth('M'+((j-1.5)*16)+' 1q14 -92 '+((j-1.5)*19)+' -221',j%2?c:b,3,.78)):'';
   let obj=grp('rotate('+angle+')',(e.glow?dot(0,0,[0,132,195,272][e.glow],fade,.71):'')+trail+base+spray);
   if(floorFx&&['circle','wave','aura','ring','runes'].includes(e.shape))obj=grp('scale(1 .23)',obj);
   magic[behind?'rear':'front']+=at(x,y,obj,size,0,[.94,.57,.26][e.alpha]);
   if(e.glow>=2)magic.front+=dot(x,y,130+46*e.glow,fade,.26)
  }
  }
  if(e.glow===3&&lights)lights.push(c);
  for(const imp of e.impacts){
   if(['face','rim','reflection','eyes'].includes(imp))magic.front+=imp==='eyes'?[-36,36].map(x=>dot(x,126,27,fade,.76)).join(''):dot(0,imp==='reflection'?398:144,imp==='rim'?475:159,fade,.39);
   if(['ice','floor','water'].includes(imp))magic.rear+=ell(0,floor,417,89,fade,.89)+rep(4,j=>ell(0,floor,72+77*j,14+14*j,'none').replace('fill="none"','stroke="'+c+'" stroke-width="4"'));
   if(imp==='crack')magic.rear+=rep(6,j=>grp('translate(0 '+floor+') scale(1 .18) rotate('+j*60+')',pth('M0 0l120 10 30 35 171 -30',c,7)));
   if(['debris','petal','dust'].includes(imp))magic.front+=rep(17,j=>at((rnd(j)-.5)*700,1150-rnd(j+1)*668,imp==='debris'?pth('M-11 -4L8 -12L14 2L-4 13','#847585'):ell(0,0,13,6,imp==='petal'?'#ffbdce':c),.41+rnd(j+3),j*41,.8));
   if(['heat','sleeves','hair'].includes(imp))magic.rear+=rep(5,j=>at(-238,(imp==='hair'?98:497)+j*33,pth('M0 30q188 -101 288 -69T502 -61',c,4,.6)))
  }
 }
}

function prismEdge(prism=true,ink='#76e1fa'){
 const metal=grad('bladePrism',prism?['#fffad2','#9eeafd','#627dd3','#f0b5ff','#9de3fd','#ffdf91','#f7819d','#91dcff','#fcfff4']:['#fff','#b2c1dd','#eefaff','#8babcf','#fff'],.77,.91);
 const edge='M-158 355Q-48 578 519 767Q459 972 325 919Q-98 699 -183 391Z';
 let steel='<defs>'+metal+glow('bladeFlash','#fff7bc')+'</defs>';
 steel+=pth(edge,'#23334e',13)+pth(edge,uv('bladePrism'))+pth('M-161 368Q-31 606 502 782L471 813Q-43 618 -161 368','#26324f',0,.89);
 steel+=pth('M-148 399Q-55 699 325 896Q-67 670 -148 399','#ffffff',0,.97)+pth('M-142 402Q48 677 448 845','#fff',4,.8);
 if(prism)steel+=rep(14,i=>{const t=(i+1)*.065,x=-155+252*t+374*t*t,y=397+480*t-6*t*t;return at(x,y,pth('M-10 0L2 -7L24 -52L14 -52Z',['#ffd087','#fff','#9efff6'][i%3],0,.48),.25+t*.82,i*1.8)})+dot(168,760,201,uv('bladeFlash'),.67)+star(263,810,50,'white');
 const grip=pth('M-274 174L-150 381','#30273d',35)+pth('M-274 174L-150 381','#874534',24)+rep(8,i=>pth('M'+(-277+14*i)+' '+(191+23*i)+'l24 -12','#ddb270',5));
 return grip+steel+at(-165,357,ell(0,0,83,21,'#293a51')+ell(0,0,72,12,'#f3bf6a')+dot(0,0,20,'#533851')+dot(0,0,12,ink),1,-32)
}
function artOverlay(e,a,b,c,rig,m,magic,fade){
 const k=motif(e);
 const onSteel=e.source==='blade'&&m[29]===42&&e.type==='blood'&&['blade','splash'].includes(e.shape);
 const iai=m[29]===38&&e.shape==='crescent'&&e.source==='blade'&&e.dir==='to the right';
 if(!k&&e.shape!=='echo'&&!onSteel&&!iai)return false;
 const size=[.46,.73,1,1.22,1.53][e.size],op=[.97,.57,.26][e.alpha],front=s=>magic.front+=grp('',s,op),back=s=>magic.rear+=grp('',s,op);
 if(k==='clock'&&e.source==='back'){
  const ring=(r,n,o=1)=>'<circle r="'+r+'" fill="none" stroke="'+a+'" stroke-width="'+n+'" opacity="'+o+'"/>';
  const nums=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  back(at(0,366,dot(0,0,342,'#16223d',.77)+dot(0,0,480,fade,.44)+ring(350,3)+ring(336,9)+ring(255,3)+ring(200,2,.5)+rep(60,i=>grp('rotate('+6*i+')',pth('M0 -324V'+(i%5?-313:-297),a,i%5?3:6)))+rep(12,i=>at(285*Math.sin(i*Math.PI/6),-285*Math.cos(i*Math.PI/6),'<text y="10" font-size="35" text-anchor="middle" fill="'+a+'" font-family="serif">'+nums[i]+'</text>'))+pth('M-162 -144L0 0L214 -155',b,10)+dot(0,0,22,a),size*.86));
  return true
 }
 if(k==='crack'&&e.source==='space'){
  const r='M376 -95L265 201L279 309L130 468L98 604L-163 829L-158 939L-363 1205L-200 923L-221 801L33 570L77 432L216 284L223 186Z';
  back(pth(r,c,30,.32)+pth(r,c,11)+pth(r,'#171337')+pth('M233 224L359 306L476 222M59 519L-131 521L-225 595M-187 826L-354 751L-461 912',b,4));
  front(rep(28,i=>at(370-27*i+(rnd(i)-.5)*366,i*43,pth('M-25 0L8 -24L13 38Z',i%3?a:b),rnd(i+4)*.95,12*i)));
  return true
 }
 if(iai){
  const path=weaponPath(m,rig[0]),[x,y]=arcAnchor(38,...path[2]);
  front(grp('translate('+x+' '+y+') scale('+size+')',pth('M-480 35Q-5 -47 273 0Q72 80 -368 82Q38 44 180 10Q-66 -14 -480 35',a,0,.87)+pth('M-269 58Q221 80 261 2Q95 -24 -102 0',b,4)+(e.glow?ell(91,3,157,54,fade):'')));
  return true
 }
 if(onSteel){
  const [root,,tip]=weaponPath(m,rig[0]).map(([x,y])=>arcAnchor(m[29],x,y));
  const [x,y]=root,[u,v]=tip,dx=u-x,dy=v-y,angle=Math.atan2(dy,dx)*180/Math.PI;
  if(e.shape==='blade'){
   const len=Math.hypot(dx,dy);
   front(grp('translate('+x+' '+y+') rotate('+angle+') scale('+len/340+' '+size+')',
    (e.glow?ell(185,0,237,75,fade):'')+pth('M5 -33Q112 -18 267 -32L343 0L267 33Q135 15 5 32Z',a,0,.94)+pth('M16 7Q79 -13 262 7L330 0Q204 39 16 7Z','#610d2e',0,.62)+pth('M24 -24L259 -21L321 -5Q251 -21 24 -14',b)))
  }else{
   front(grp('translate('+u+' '+v+') scale('+size+')',
    pth('M-252 -110Q-97 -4 19 6Q136 24 273 -58Q82 68 -82 12Q-191 -23 -252 -110Z',a)+pth('M-68 24Q89 73 253 -32Q79 87 -68 24Z',a)+rep([11,23,46][e.density],i=>{
     const dx=650*rnd(i+46)-310,dy=42-0.00148*dx*dx+121*(rnd(i+203)-.52);
     return at(dx,dy,pth('M-17 0Q-3 -4 1 -4C8 -3 10 4 1 4Q-7 3 -17 0Z',a),.36+rnd(i+5)*1.45,-dx*.17)
    })))
  }
  return true
 }
 if(k==='cross'&&e.source==='blade'){
  for(const d of [-1,1])front(grp('scale('+d+' 1)',pth('M-397 134Q-221 536 384 1002Q-19 814 -397 134Z',d===1?a:b)+pth('M-354 247Q-110 634 382 999','white',5)));
  front(dot(7,644,213,fade)+star(7,640,89,'#ffffce'));return true
 }
 if(k==='prism'&&e.source==='blade'&&m[29]===37){
  if(e.glow)front(dot(128,730,89*e.glow,fade,.28));
  front(pth('M-426 276Q-324 747 548 989Q-278 847 -426 276Z',a,0,.69)+pth('M-348 441Q-169 840 448 958',b,6,.94));
  back(rep(7,i=>pth('M-432 '+(158+i*24)+'Q-312 852 548 '+(900+i*19),a,4,.45)));
  return true
 }
 if(k==='sparks'&&m[29]===37&&e.source==='blade'){
  front(rep([14,38,86][e.density],i=>{
   const t=rnd(i+8),x=-283+230*t+463*t*t,y=466+704*t-158*t*t;
   return at(x+(rnd(i+37)-.5)*249,y+(rnd(i+71)-.5)*155,((i%7||!e.glow)?'':dot(0,0,Math.min(99,71*e.glow),fade,.66))+pth('M-1 6L-4 -12L4 -46L2 -10Z',i%4?a:b)+star(0,0,i%4?4:14,b),(.23+rnd(i+62))*size,i%2?56:-38)
  }));return true
 }
 if(e.shape==='echo'&&e.source==='body'){
  const silhouette=ell(0,150,125,142,a)+pth('M-114 280Q0 230 115 280L111 561L147 761L79 784L109 1167H41L-8 700L-87 1167H-149L-99 771L-169 757L-102 531Z',a)+rig.map(q=>pth('M'+(100*q.d)+' 292L'+q.ex+' '+q.ey+'L'+q.x+' '+q.y,a,46)).join('');
  back(rep(3,i=>at((i+1)*-91,41*i,silhouette,1-i*.045,0,.49-i*.13)));return true
 }
 if(k==='speed'&&e.source==='back'){
  back(rep(33,i=>at(-384,93+rnd(i)*979,pth('M-204 4L410 0L351 9Z',i%4?a:b),.44+.98*rnd(i+77),-17)));return true
 }
 return false
}

const glyphs={
 close:'M6 6l12 12M18 6L6 18',next:'M9 5l7 7-7 7',back:'M15 5l-7 7 7 7',plus:'M5 12h14M12 5v14',minus:'M5 12h14',check:'M4 12l5 5L20 6',edit:'M4 20l4-1L21 6l-3-3L5 16zM14 7l3 3',copy:'M8 8h12v13H8zM4 16H3V3h12v1',eye:'M2 12Q12 -3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0a3 3 0 0 1 6 0',hide:'M3 3l18 18M3 9l-1 3q7 9 15 5M8 6q7-3 14 6l-2 3',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',unlock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0M12 14v3',random:'M3 6h3Q10 6 13 14T21 18l-3-3M18 21l3-3M3 18h3Q8 18 10 15M14 8Q16 5 21 6l-3-3M18 9l3-3',sun:'M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M19 19l-1-1M19 5l-1 1M5 19l1-1',save:'M5 4h14v17l-7-5-7 5z',land:'M3 4h18v16H3zM3 18l7-8 5 6 2-2 4 5M17 8a1 1 0 1 1-2 0a1 1 0 0 1 2 0',fx:'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6zM19 2v5M16.5 4.5h5',people:'M16 8a4 4 0 1 1-8 0a4 4 0 0 1 8 0M4 21q0-7 8-7t8 7',discard:'M3 6h18M9 5V3h6v2M6 7l1 14h10l1-14M10 10v7M14 10v7',expand:'M4 10V4h6M20 10V4h-6M4 14v6h6M20 14v6h-6',contrast:'M12 2a10 10 0 0 1 0 20V2a10 10 0 0 0 0 20',layers:'M2 8l10-5 10 5-10 5zM3 13l9 4 9-4M3 17l9 4 9-4',undo:'M8 5L2 11l6 6M3 11h10q9 0 7 9'
};
function icon(k){
 const span=elem('span','ico');span.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+glyphs[k]+'"/></svg>';return span
}
const frameW=s=>Math.round(720*({'1:1':1,'3:4':.75,'4:3':4/3,'9:16':9/16,'16:9':16/9})[s.ratio]||540);
function lightList(s){
 const l=arr(s.lamps).filter(x=>validLight(x)&&x.on);
 for(const r of s.lighting){
  const v=r.value.toLowerCase(),dir=/backlight|back light/.test(v)?'behind':/side|left/.test(v)?'left':/right/.test(v)?'right':/top|above/.test(v)?'above':/under|below/.test(v)?'below':/rim/.test(v)?'rim':/dappled/.test(v)?'dappled':'front';
  const k=/moon|blue/.test(v)?'icy blue':/flame|warm|candle|lantern/.test(v)?'amber':/neon|purple/.test(v)?'violet':/sun/.test(v)?'gold':'white';
  l.push({dir,color:k,power:/strong|intense/.test(v)?2:/soft/.test(v)?0:1})
 }
 return l
}
const lampXY={front:[.5,.46],left:[.07,.41],right:[.93,.41],above:[.52,0],below:[.5,1],behind:[.5,.28],rim:[.63,.35],dappled:[.24,.08]};
function lightingArt(w,l){
 return l.map(({dir,power,color:c},i)=>{
 const [x,y]=lampXY[dir],col=color(c),op=[.25,.48,.76][power];
 return '<defs>'+glow('source'+i,col)+'</defs>'+dot(x*w,y*720,dir==='front'?410:362,uv('source'+i),op)+(dir==='dappled'?rep(15,j=>at(rnd(j+8)*w,680*rnd(j),ell(0,0,36,75,uv('source'+i),op),1,31)):'')
 }).join('')
}
function filters(s,w){
 let pre='',post='',css='',b=0,f=0;
 for(const [id,t] of Object.entries(s.screen)){
 const x=id.replace('screen-',''),pow=({weak:.48,medium:1,strong:1.65})[t.strength]||1;
 const p=.24*pow;
 if(x==='background-blur')b+=3*pow;
 if(x==='foreground-bokeh'){f+=3*pow;post+=rep(10,j=>dot(w*rnd(11+j),720*rnd(j+5),43*rnd(j+4),'#fff2bb',p))}
 if(x==='vignette')post+='<defs><radialGradient id="vign"><stop offset=".38" stop-color="#081128" stop-opacity="0"/><stop offset="1" stop-color="#081128" stop-opacity="'+(.4*pow)+'"/></radialGradient></defs>'+box(0,0,w,720,uv('vign'));
 if(['paper','noise','film-grain'].includes(x))post+=rep(186,i=>dot(w*rnd(i),720*rnd(i+89),x==='paper'?1.7:1,i%2?'white':'black',p));
 if(x==='bloom'||x==='lens-flare')post+=glow('flare'+x,'#ffe2a1')+dot(.72*w,177,220,uv('flare'+x),.58*pow)+(x==='lens-flare'?rep(5,j=>dot((.67-j*.09)*w,215+j*54,rnd(j)*46,'#ffe1a2',p)):'');
 if(x==='starburst')post+=star(.7*w,145,97,'#fff2ce');
 if(x==='radial-blur'||x==='background-flow')pre+=rep(45,i=>at(w/2,360,pth('M280 2H790','white',4,p*.6),1,x==='radial-blur'?i*8:0))+(x==='background-flow'?rep(24,i=>box(rnd(i)*w-100,rnd(i+103)*720,163,3,'#f9ffff',p)):'');
 if(x==='chromatic-aberration')post+=box(0,0,w*.03,720,'#ff2857',p)+box(.97*w,0,w*.03,720,'#4fdfff',p);
 if(x==='warm-tone'||x==='cool-tone')post+=box(0,0,w,720,x==='warm-tone'?'#ff9328':'#438dff',.16);
 css+=({sharp:' contrast(1.13)',vivid:' saturate(1.5)',muted:' saturate(.6)',pale:' brightness(1.25) saturate(.78)',faded:' contrast(.72)',vintage:' sepia(.45)','soft-focus':' blur('+(.97*pow)+'px)'})[x]||''
 }
 return {css,pre,post,b,f}
}
function artBox(code,cls=''){
 const d=div(cls);d.setAttribute('aria-hidden','true');const root=d.attachShadow({mode:'open'});root.innerHTML='<style>svg{display:block;width:100%;height:100%}</style>'+code;return d
}
function miniature(s){
 const [a,b]=landscape(s,960,true),fx=filters(s,960);
 return svg(960,720,a+fx.pre+lightingArt(960,lightList(s))+b+fx.post)
}
const portraitMemo=new Map(),landMemo=new Map();
function memo(cache,k,build,max=14){
 if(!cache.has(k)){if(cache.size>=max)cache.delete(cache.keys().next().value);cache.set(k,build())}
 return cache.get(k)
}
function renderStage(host,s,mode,hide,mask){
 const w=s.ratio?frameW(s):U.people.length===0?960:U.people.length>1?780:540,full=mode!=='person',vis=mode!=='bg',fx=full&&!hide.screen?filters(s,w):{css:'',pre:'',post:'',f:0,b:0},cd=climate(s);
 host.style.aspectRatio=w+'/720';host.style.setProperty('--asp',w/720);host.style.filter=fx.css||'none';
 const sig=json([s.place,s.foreground,s.middle,s.distant,s.weather,s.time,s.sky,w,hide,full,fx.b]);
 const parts=memo(landMemo,sig,()=>full?landscape(s,w,false,hide):['',''],6);
 const ppl=vis?U.people.filter(o=>!hide['p'+o.id]):[],lights=full&&!hide.lighting?lightList(s):[];
 const draws=[];
 for(const [index,o] of ppl.entries()){
 const p=s.actors[o.id]||{},k=json([o.id,p,hide.fx,mask]);
 const pic=memo(portraitMemo,k,()=>{const glows=[];let body='';try{body=slVisual.sceneSVG(o.id,p,glows,!!hide.fx,mask)}catch(e){console.warn('コーデの表示',e)}return {body,glows,id:o.id}},8);
 if(!pic.body)continue;
 if(full&&!hide.lighting)lights.push(...pic.glows.map(v=>({color:Object.keys(palette).find(k=>color(k)===v)||'gold',dir:'front',power:0})));
 const closeEdge=s.cine==='edge'&&s.view==='subject'&&ppl.length===1&&!p.position2d&&p.depth!=='back'&&paRows(p).some(a=>a.id===p.atPose&&a.action==='arc-edge');
 const pos=p.position2d||'',x=(index+.5)/ppl.length,h=p.depth==='back'?.51:p.depth==='front'?.94:s.view==='landscape'?.57:s.view==='subject'?.94:.82;
 const left=ppl.length>1?x:/left/.test(pos)?.29:/right/.test(pos)?.71:.5;
 draws.push({pic,left,h:closeEdge?1.10:h,scale:closeEdge?1.19:1,top:closeEdge?-.01:/upper/.test(pos)?.03:1-h-(/lower/.test(pos)?.01:.063),z:p.depth==='back'?0:p.depth==='front'?2:1});
 }
 const bsign=sig+json([fx.pre,lights]);
 if(host.backSig!==bsign){
  host.backSig=bsign;
  const layer=artBox(svg(w,720,parts[0]+fx.pre+lightingArt(w,lights)),'sheet base');layer.style.filter='blur('+fx.b+'px)';
  host.querySelector('.base')?.remove();host.prepend(layer);
 }
 const sigP=json([ppl.map(a=>[a.id,s.actors[a.id]]),s.view,s.cine,w,hide.fx,mask,lights,full,cd.idx]);
 if(host.pSig!==sigP){
  host.pSig=sigP;host.querySelectorAll('.actor').forEach(el=>el.remove());
  for(const a of draws.sort((a,b)=>a.z-b.z)){
   const d=artBox(a.pic.body,'actor');
   d.actor=a.pic.id;d.targets=a.pic.glows.targets;
   const edge=lights.map(l=>{const v=lampXY[l.dir];return 'drop-shadow('+((v[0]-.5)*9)+'px '+((v[1]-.5)*6)+'px '+[1,3,5][l.power]+'px '+color(l.color)+['77','cc','ff'][l.power]+')'}).slice(0,5).join(' ');
   Object.assign(d.style,{left:(a.left-a.scale/2)*100+'%',top:a.top*100+'%',height:a.h*100+'%',width:a.scale*100+'%',filter:'brightness('+(full?(cd.night?.76:1)+(lights.some(l=>l.dir==='front')?.11:0)-(lights.some(l=>l.dir==='behind')?.11:0):1)+') '+edge});
   host.append(d)
  }
 }
 const fsig=sig+json([fx.post,fx.f,lights]);
 if(host.fSig!==fsig){
 host.fSig=fsig;host.querySelector('.fore')?.remove();
 const wash=lights.map((l,i)=>{const v=lampXY[l.dir];return glow('wash'+i,color(l.color))+ell(w*(.5+.52*(v[0]-.5)),720*(.5+.55*(v[1]-.5)),.45*w,356,uv('wash'+i),[.13,.24,.42][l.power])}).join('');
 const fore=artBox(svg(w,720,wash+'<g style="filter:blur('+fx.f+'px)">'+parts[1]+'</g>'+fx.post),'sheet fore');host.append(fore)
 }
}

let U=null,S=null,D=null,R=null,observer,delay;
const elem=(tag,cls,...kids)=>{const el=document.createElement(tag);if(cls)el.className=cls;el.append(...kids.filter(v=>v!=null&&v!==false));return el};
const div=(cls,...kids)=>elem('div',cls,...kids), txt=(s,cls='')=>elem('span',cls,s),hint=s=>elem('p','hint',s);
function act(fn){return e=>{try{fn(e)}catch(err){console.error(err);flash(err.message||'設定を確認してください')}}}
function btn(label,fn,cls='',ic='',alt=''){
 const b=elem('button',cls,ic?icon(ic):null,label);b.type='button';b.onclick=act(fn);
 if(alt){b.title=alt;b.setAttribute('aria-label',alt)}
 if(/\bon\b/.test(cls))b.setAttribute('aria-pressed','true');
 return b
}
const ib=(i,t,fn,active=false)=>btn('',fn,'square'+(active?' on':''),i,t);
const row=(...kids)=>div('row',...kids);
const group=(...kids)=>div('group',...kids);
const cap=(name,...extras)=>div('cap',elem('strong','',name),...extras);
const elBy=id=>R.getElementById(id);
const selectedP=()=>S.actors[U.id];
function flash(t){const out=elBy('note');out.textContent=t;out.hidden=false;clearTimeout(delay);delay=setTimeout(()=>out.hidden=true,3300)}
function options(opts){return Array.isArray(opts)?opts.map((v,i)=>[i,v]):Object.entries(opts)}
function select(name,opts,v,fn){
 const el=elem('select');el.setAttribute('aria-label',name);
 for(const [k,t] of options(opts))el.add(new Option(t,k));el.value=v;el.onchange=act(()=>fn(Array.isArray(opts)?+el.value:el.value));
 return elem('label','field',txt(name),el)
}
function tabs(opts,v,fn,cls='pills'){
 return div(cls,...options(opts).map(([k,t])=>btn(t,()=>fn(k),v===k?'on':'')))
}
function edit(fn,refresh=true){
 const old=json(S);try{fn()}catch(err){S=JSON.parse(old);throw err}if(old!==json(S)){U.undo.push(old);if(U.undo.length>25)U.undo.shift();U.redo.length=0}
 render(refresh)
}
const vary=(obj,k,val)=>edit(()=>obj[k]=val);
function undo(back){
 const a=back?U.undo:U.redo,b=back?U.redo:U.undo;
 if(!a.length)return;
 b.push(json(S));S=JSON.parse(a.pop());render()
}
function go(tab,sub=''){
 U.combo='';U.preview=null;U.tab=tab;U.sub=sub;U.edit='';U.search='';U.showCount=12;U.more=false;U.wide=false;
 if(tab==='fx')migrateWearer();
 if(['person','fx'].includes(tab)&&U.mode==='bg')U.mode='all';
 if(!['person','fx','sets'].includes(tab)&&U.mode==='person')U.mode='all';
 render(true,true)
}
function lock(k){
 return ib(S.locks[k]?'lock':'unlock',(title[k]||'演出')+(S.locks[k]?'のロックを解除':'を固定'),()=>edit(()=>S.locks[k]=!S.locks[k]),S.locks[k])
}
const eyeBtn=(k,name=title[k])=>ib(U.hide[k]?'hide':'eye',name+'の表示切替',()=>{U.hide[k]=!U.hide[k];render()},U.hide[k]);
function colors(field,sel,on){
 return div('tones',...Object.entries(palette).map(([k,[t,col]])=>{
 const b=btn(sel===k?icon('check'):'',()=>on(k),sel===k?'on':'','',field+'・'+t);
 if(!k)b.classList.add('neutral');else b.style.background=col;return b
 }))
}
function thumb(label,img,fn,on=false,badge=''){
 const b=btn('',fn,'thumb'+(on?' on':''));b.append(div('pic'),txt(label,'thumbtext'));
 if(on)b.append(div('tick',icon('check')));if(badge)b.append(txt(badge,'badge'));
 b.paint=()=>{if(!b.isConnected||b.hasPaint)return;b.hasPaint=true;b.firstElementChild.append(artBox(typeof img==='function'?img():img,'art'))};
 if(observer)observer.observe(b);else requestAnimationFrame(()=>b.paint());return b
}
function search(rows,callback,placeholder='候補を検索'){
 const grid=div('gallery'),input=elem('input');input.type='search';input.placeholder=placeholder;input.value=U.search||'';input.setAttribute('aria-label',placeholder);
 const fill=(shown=12)=>{
 U.showCount=shown;
 const q=input.value.trim().toLowerCase();U.search=input.value;
 const list=rows.filter(r=>!q||(r.name+' '+r.value).toLowerCase().includes(q));
 grid.replaceChildren(...list.slice(0,shown).map(callback));if(list.length>shown)grid.append(btn('さらに表示　残り'+(list.length-shown)+'件',()=>fill(shown+18),'span2'));
 if(!list.length)grid.append(txt('該当する候補がありません','hint span2'))
 };
 input.oninput=()=>fill();fill(U.showCount||12);return div('stack',input,grid)
}
function sceneShot(preset){
 return basicShot(preset)
}
function pasteEnv(t){
 // The native weather list also stores a subset of sky options.
 const oldWeather=S.weather;
 for(const k of envKeys){
  if(!Object.hasOwn(t,k)||S.locks[k]||k==='weather'||(k==='lamps'&&S.locks.lighting)||(k==='cine'&&S.locks.view))continue;
  S[k]=clone(t[k])
 }
 if(t.weather){
  let merged=clone(t.weather);
  if(S.locks.sky&&S.locks.weather)merged=oldWeather;
  else if(S.locks.sky)merged=merged.filter(r=>!skyAliases[r.value]).concat(oldWeather.filter(r=>skyAliases[r.value]));
  else if(S.locks.weather)merged=oldWeather.filter(r=>!skyAliases[r.value]).concat(merged.filter(r=>skyAliases[r.value]));
  S.weather=merged
 }
}
function changeSub(s){U.sub=s;U.search='';U.showCount=12;U.more=false;render(true,true)}
function randomize(k){
 if(locked(k))return flash('固定中です。鍵を外すと変更できます');
 if(k==='fx'&&!selectedP())return flash('先に人物を追加してください');
 edit(()=>{
  if(k==='place'||layers.includes(k)){
   const opts=k==='place'?catalog.background.filter(r=>r.value&&!euState(r)&&r.environmentKind!=='object'&&!globalHiddenValues.background.has(r.value)):layerOptions(k).slice(0,18);
   if(opts.length)S[k]=[bdRef(pick(opts))];else flash('候補がありません')
  }
  if(k==='sky')pickSky(pick(Object.keys(tones).slice(1)));
  if(k==='fx'){
   const p=selectedP();p.vfx=shuffleFx(p)
  }
  if(channels.includes(k)){const t=catalog[k].filter(r=>r.value&&!globalHiddenValues[k]?.has(r.value)&&!(k==='weather'&&skyAliases[r.value]));if(t.length)S[k]=(k==='weather'?S.weather.filter(r=>skyAliases[r.value]):[]).concat(ref(k,pick(t)))}
  if(k==='screen'){const r=pick(bdEffectDefs.filter(d=>d.strength&&bdEffectRow(d.id)));S.screen={[r.id]:{strength:'medium'}}}
  if(k==='preset'){const a=sceneShot(pick(bdPresetDefs));delete a.ratio;pasteEnv(a)}
 })
}
function presets(root){
 const sub=U.sub||'preset';
 root.append(tabs({preset:'プリセット',place:'場所',detail:'細部'},sub,changeSub,'seg'));
 if(sub!=='preset')return chooseBackground(root,'place',sub==='detail');
 root.append(cap('風景を選ぶ',ib('random','風景をランダム選択',()=>randomize('preset'))),hint('空・時間・光も含めて試着します。固定した項目は残ります。'));
 const grid=div('gallery');
 for(const p of bdPresetDefs){
  let t;
  try{t=sceneShot(p)}catch{grid.append(hint(p.name+' － 参照する候補がありません'));continue}
  grid.append(thumb(p.name,()=>miniature(t),()=>edit(()=>{const a={...t};delete a.ratio;pasteEnv(a)}),json(S.place)===json(t.place)&&layers.every(k=>json(S[k])===json(t[k]))))
 }
 root.append(grid)
}
const ref=(k,r)=>({source:k,id:r.id,value:r.value,name:r.name});
function layerOptions(k){
 const rx={foreground:/petal|flower|leaves|branch|rock|lantern|shrubs|grasses|tree trunk|window frame|mist/i,middle:/bridge|boat|lantern|lake|river|shrine|road|gate|temple|torii|path|street/i,distant:/mountain|city|castle|skyline|ruins|horizon|sea|forest|village/i}[k];
 const score=r=>Number(rx.test(r.value))*2+Number(r.environmentKind==='object');
 return catalog.background.filter(r=>r.value&&!globalHiddenValues.background.has(r.value)).sort((a,b)=>score(b)-score(a))
}
function layersPanel(root){
 const k=U.sub||'foreground';
 root.append(tabs(Object.fromEntries(layers.map(l=>[l,title[l]+(S[l].length?' '+S[l].length:'')])),k,changeSub,'seg'));chooseBackground(root,k)
}
function chooseBackground(root,k,details=false){
 const layered=k!=='place',opts=layered?layerOptions(k):catalog.background.filter(r=>r.value&&!globalHiddenValues.background.has(r.value)&&!!euState(r)===details&&r.environmentKind!=='object');
 root.append(cap(title[k]+'　'+S[k].length,eyeBtn(k),lock(k),ib('random','ランダム',()=>randomize(k))));
 if(S.locks[k])root.append(hint('固定中。未選択でも、ランダムやセット読込で上書きされません。'));
 for(const x of S[k]){
 const card=group(cap(x.name,ib('discard',x.name+'を外す',()=>edit(()=>S[k].splice(S[k].indexOf(x),1)))));
 if(layered){
 const opt=Object.fromEntries(layers.map(l=>[l,title[l]]));
 card.append(div('duo',select('移動先',opt,k,l=>{
 if(S[l].some(t=>t.id===x.id)){render();return flash('移動先に同じ候補があります')}
 if(S.locks[l]||S.locks[k]){render();return flash('移動する層の鍵を外してください')}
 U.sub=l;U.search='';U.showCount=12;edit(()=>{S[k].splice(S[k].indexOf(x),1);S[l].push(x)})
 }),select('密度',{sparse:'少なめ',normal:'標準',dense:'多め'},x.density||'normal',v=>vary(x,'density',v)),select('大きさ',['小','標準','大'],x.vSize??1,v=>vary(x,'vSize',v)),select('ぼかし',['なし','弱','強'],x.vBlur||0,v=>vary(x,'vBlur',v))))
 }
 root.append(card)
 }
 root.append(search(opts,r=>thumb(r.name,()=>{
 const a=blank();a[k]=[bdRef(r)];a.time=S.time;a.sky=S.sky;return miniature(a)
 },()=>edit(()=>{const i=S[k].findIndex(t=>t.id===r.id);if(i>=0)S[k].splice(i,1);else S[k].push(bdRef(r))}),S[k].some(t=>t.id===r.id),orderType(r.value)==='hills'?'近似':'')))
}
function removeChip(list,x){return btn(x.name+' ×',()=>edit(()=>list.splice(list.indexOf(x),1)),'chip on')}
function channel(root,k){
 const list=catalog[k].filter(r=>r.value&&!globalHiddenValues[k]?.has(r.value));
 root.append(cap(title[k],lock(k),ib('random','ランダム',()=>randomize(k))));
 if(S[k].length)root.append(div('pills',...S[k].map(x=>removeChip(S[k],x))));
 const make=r=>thumb(r.name,()=>miniature({...S,[k]:[r],...(k==='time'?{sky:'',weather:[]}:{}),...(k==='lighting'?{lamps:[]}:{}),...(k==='weather'?{sky:''}:{})}),()=>edit(()=>{
 const i=S[k].findIndex(x=>x.id===r.id);
 if(i>=0)S[k].splice(i,1);else if(k==='weather'&&skyAliases[r.value]){S.sky='';S[k]=S[k].filter(x=>!skyAliases[x.value]).concat(ref(k,r))}else if(k==='time')S.time=[ref(k,r)];else S[k].push(ref(k,r))
 }),S[k].some(x=>x.id===r.id));
 root.append(k==='time'?div('gallery',...list.map(make)):search(list,make))
}
function skyPanel(root){
 const k=U.sub||'time';root.append(tabs({time:'時間',sky:'空',weather:'天候'},k,changeSub,'seg'));
 if(k!=='sky')return channel(root,k);
 root.append(cap('空の表情',lock(k),ib('random','空をランダム選択',()=>randomize(k))),div('gallery',...Object.entries(tones).map(([v,n])=>thumb(n,()=>miniature({...blank(),sky:v}),()=>edit(()=>pickSky(v)),showSky(S)===v))))
}
function lightPanel(root){
 const k=U.sub||'lights';root.append(tabs({lights:'光源を作る',library:'従来の候補'},k,changeSub,'seg'));
 if(k==='library')return channel(root,'lighting');
 root.append(cap('光の重ね合わせ',eyeBtn('lighting'),lock('lighting')));
 if(S.lighting.length)root.append(div('pills',...S.lighting.map(x=>removeChip(S.lighting,x))));
 const add=(dir='left')=>edit(()=>S.lamps.push({dir,color:'gold',type:'sunlight',power:1,on:true}));
 if(!S.lamps.length)root.append(hint('光の向きを選ぶと、最初の光源が追加されます。'),direction('left',add,true));
 S.lamps.forEach((l,i)=>{
 const card=group(cap('光源 '+(i+1)+'　'+lamps[l.type],ib(l.on?'eye':'hide','光の有効切替',()=>vary(l,'on',!l.on)),ib('discard','光源を削除',()=>edit(()=>S.lamps.splice(i,1)))));
 card.append(direction(l.dir,v=>vary(l,'dir',v)),div('duo',select('光源',lamps,l.type,v=>vary(l,'type',v)),select('光量',strengths,l.power,v=>vary(l,'power',v))),colors('光の色',l.color,v=>vary(l,'color',v)));
 root.append(card)
 });
 root.append(btn('光源を追加',()=>add(S.lamps.length?'right':'left'),'add','plus'))
}
function direction(active,change,empty=false){
 const order=['dappled','above','behind','left','front','right','rim','below'];
 return div('compass',...order.map(k=>btn(lightDirs[k],()=>change(k),!empty&&k===active?'on':'','sun')))
}
function screenPanel(root){
 root.append(cap('画面エフェクト',eyeBtn('screen'),lock('screen'),ib('random','効果をランダム選択',()=>randomize('screen'))));
 for(const [id,val] of Object.entries(S.screen)){
 const name=bdEffectRow(id)?.name||val.name||id,def=bdEffectDef(id);
 root.append(row(txt(name,'flex'),def?.strength?select('強さ',{weak:'弱',medium:'中',strong:'強'},val.strength||'medium',v=>vary(val,'strength',v)):null,ib('discard','解除',()=>edit(()=>delete S.screen[id]))))
 }
 for(const section of ['光学','ぼかし・動き','質感','色調']){
 const list=bdEffectDefs.filter(d=>d.tab===section&&bdEffectRow(d.id));
 root.append(cap(section),div('pills',...list.map(d=>btn(bdEffectRow(d.id).name,()=>edit(()=>{
  if(S.screen[d.id]){delete S.screen[d.id];return}
  if(d.exclusive)for(const id of Object.keys(S.screen))if(bdEffectDef(id)?.exclusive===d.exclusive)delete S.screen[id];
  S.screen[d.id]=d.strength?{strength:'medium'}:{}
 }),S.screen[d.id]?'on':''))))
 }
}
const legacyFields=['effect','effectDisplay','effectAura'];
const oldFx={
 flames:['fire'],lightning:['bolt'],'glowing magic circle':['arcane','circle'],'glowing particles':['light','dust'],'ice magic':['ice'],'water magic':['water'],'wind magic':['wind'],'light magic':['light'],'dark magic':['dark'],'magic aura':['arcane','aura'],shockwave:['shock'],'curved luminous sword trail':['light','trail'],'flame aura':['fire','aura'],'electric aura':['bolt','aura'],'fire sparks':['fire','dust']
};
const legacyPlaces={'right hand':'right','left hand':'left','both hands':'both','whole body':'body',feet:'feet',back:'back','weapon in the right hand':'weaponR','weapon in the left hand':'weaponL',head:'head',chest:'chest',ground:'ground','between both hands':'between','surrounding space':'space','weapon tip':'tip','staff tip':'staff',blade:'blade'};
function legacyRows(p){
 return legacyFields.flatMap(k=>asList(p.detail?.[k]).map(v=>({k,v,name:detailLabel(k,v),origin:p.atFx?.[v]?.source||asList(p.detail?.effectSource).at(-1)})))
}
function migrateFx(p,r){
 const [type,shape]=oldFx[r.v],c=p.itemColors?.[r.k]?.[r.v]?.primary;
 const e=newFx(type,legacyPlaces[r.origin]||'body',{tone:Object.hasOwn(palette,c)?c:'',weight:clamp(p.itemWeights?.[r.k]?.[r.v]??p.effectWeights?.[r.k]?.[r.v]??1,.5,2)});
 if(shape)e.shape=shape;
 const secondary=p.itemColors?.[r.k]?.[r.v]?.secondary;
 if(secondary&&Object.hasOwn(palette,secondary))e.tone2=secondary;
 if(/glowing/.test(r.v))e.glow=2;
 e.motion=({'emitted from':'emit','concentrating at':'gather','enveloping':'wrap','radiating from':'emit','swirling around':'spiral','rising from':'rise','leaving a trail from':'trail'})[asList(p.detail?.effectExpression)[0]]||(['left','right','both'].includes(e.source)?'emit':'stay');
 p.detail[r.k]=asList(p.detail[r.k]).filter(x=>x!==r.v);if(p.atFx)delete p.atFx[r.v];
 p.vfx=[...rows(p),e];U.edit=e.id;
}
function characterSelect(root){
 if(!U.people.length){root.append(group(cap('人物が未設定です'),hint('シーンでキャラクターを選ぶと、着せ替えと演出を重ねて確認できます。'),btn('キャラクターを選ぶ',()=>leave(()=>{showMobileTab('choices');openChoiceDialog('character')}),'primary','people')));return false}
 if(U.people.length>1){
 root.append(select('編集中の人物',Object.fromEntries(U.people.map((p,i)=>[p.id,String.fromCharCode(65+i)+'　'+p.name])),U.id,v=>{U.id=v;U.edit='';if(U.tab==='fx')migrateWearer();render(true,true)}))
 }
 return true
}
function personPanel(root){
 root.append(cap('構図',lock('view')));
 root.append(select('カメラ演出',{'':'指定なし',...recipes},S.cine,v=>vary(S,'cine',v)));
 if(S.cine)root.append(txt(allBook[S.cine][5],'english'));
 root.append(select('構図・見せ方',{'':'指定しない',...bdViews},S.view,v=>vary(S,'view',v)));
 if(!characterSelect(root))return;
 root.append(cap('表示する人物'));
 for(const o of U.people){
  const p=S.actors[o.id],cnt=rows(p).filter(e=>e.on).length+legacyRows(p).length;
  root.append(group(cap(o.name,eyeBtn('p'+o.id,o.name)),hint((inspect(p)?inspect(p)+' ／ ':'')+'効果 '+cnt+' 件　'+(p.studioGear?.right?'右手に装備あり':'')+(p.studioGear?.left?'　左手に装備あり':'')),div('duo',btn('着せ替え',()=>{U.id=o.id;wardrobe()},'','people'),btn('エフェクトを編集',()=>{U.id=o.id;go('fx')},'','fx'))))
 }
 root.append(hint('上の表示切替はプレビュー専用です。「風景のみ」を反映した場合だけ、通常のプロンプトでも人物を除外します。'))
}
function availableSources(p){
 const all=asList(p.detail?.bodyFeatures).join(' '),gearText=asList(p.detail?.weapon).join(' ');
 const rec=[];
 if(gear(p,'right')&&!gear(p,'right').includes('orb'))rec.push('weaponR');if(gear(p,'left')&&!gear(p,'left').includes('orb'))rec.push('weaponL');
 if(/orb/.test(gearText))rec.push('orb');if(/sword|katana|blade|rapier|dagger|saber/.test(gearText))rec.push('blade','tip');
 if(/staff|wand/.test(gearText))rec.push('staff');if(/gun|rifle/.test(gearText))rec.push('muzzle');
 if(/shield/.test([gearText,p.detail?.armor].join(' ')))rec.push('shield');
 for(const [re,...ks] of [[/tail/,'tail','tails'],[/wing/,'wings','wingtip'],[/horn/,'horn'],[/ears/,'ears']])if(re.test(all))rec.push(...ks);
 const names={...origins};
 for(const [k,side] of [['weaponR','right'],['weaponL','left']]){
  const item=gear(p,side);if(item)names[k]=(side==='right'?'右手':'左手')+'の'+(detailLabel(p.studioGear[side].split('|')[0],item)||item)
 }
 return {rec,names}
}
function alerts(p){
 const t=[],active=rows(p).filter(e=>e.on);
 if(active.some(e=>['weaponR','weaponL','tip','blade','staff','muzzle','orb'].includes(e.source)&&!asList(p.detail?.weapon).length))t.push('武器・魔法球が未装備です。発生源を確認してください。');
 if(active.some(e=>['weaponR','weaponL'].includes(e.source)&&!gear(p,e.source==='weaponR'?'right':'left')))t.push('指定した手の装備を確認してください。');
 if(active.some(e=>e.size>=3&&['eyes','head','body'].includes(e.source))||active.length>4)t.push('顔が隠れる場合は規模や透明感を調整してください。');
 if(new Set(active.map(e=>json(fxText(e,p)))).size<active.length)t.push('同じ効果は英文で1つにまとめます。');
 return t
}
function fxPanel(root){
 if(!characterSelect(root))return;
 if(U.combo)return comboInspector(root);if(U.sub==='book')return comboGrid(root);
 const p=selectedP(),now=rows(p),cur=now.find(e=>e.id===U.edit);
 if(cur)return editFx(root,p,cur);
 const who=U.people.find(o=>o.id===U.id);
 root.append(cap(who?.name+' の効果',eyeBtn('fx'),lock('fx'),ib('random','エフェクトをランダム選択',()=>randomize('fx'))));
 for(const t of alerts(p))root.append(txt(t,'warn'));
 const add=()=>{const e=newFx();U.fxTab='basic';U.edit=e.id;edit(()=>p.vfx=[...now,e]);elBy('edit').scrollTop=0};
 const gallery=btn(div('scopeText',txt('組み合わせ','bold'),txt('20 種類','hint')),()=>{U.sub='book';U.cat='all';render(true,true)},'glass','layers');
 root.append(div('duo launchRow',btn('個別に追加',add,'add','plus'),gallery));
 const look=inspect(p);
 if(look||S.cine)root.append(btn([look,S.cine?'構図　'+recipes[S.cine]:''].filter(Boolean).join(' ／ '),()=>go('person'),'mini jumpLook','people'));
 if(U.moved?.[U.id])root.append(hint('以前の演出をカードに移しました。「反映する」で保存します。'));
 if([12,29,30].some(n=>fitLocks(U.id).has(n)))root.append(hint('着せ替えのロックは組み合わせにも適用します。'))
 for(const e of now){
 const openOne=()=>{U.fxTab='basic';U.edit=e.id;U.more=false;render(true,true)};
 const card=group(div('fxrow',artBox(effectIcon(e),'fxicon'),btn(div('lefttext',elem('strong','',types[e.type][0]+' ・ '+(motifNames[motif(e)]||shapes[e.shape])),txt(origins[e.source]+' / '+motions[e.motion]+(e.tone?' / '+palette[e.tone][0]:''),'hint')),openOne,'flex ghost'),ib(e.on?'eye':'hide','出力を切替',()=>vary(e,'on',!e.on),e.on)));
 card.append(row(btn(e.on?['補助','標準','主役'][e.role]:'OFF',()=>openOne(),'flex'),ib(e.lock?'lock':'unlock','ランダムから保護',()=>vary(e,'lock',!e.lock),e.lock),ib('copy','複製',()=>edit(()=>{let x=clone(e);x.id=key();x.lock=false;p.vfx.push(x);U.edit=x.id})),ib('edit','エフェクトを編集',openOne),ib('discard','エフェクトを削除',()=>edit(()=>p.vfx=now.filter(a=>a!==e)))));
 root.append(card)
 }
 const legacy=legacyRows(p);
 if(legacy.length){
 root.append(cap('従来の候補'),hint('個別化すると独立カードに移ります。既存の枠から外れ、新しい設定で出力します。'));
 for(const r of legacy){
  root.append(row(txt(r.name+'　'+(origins[legacyPlaces[r.origin]]||''),'flex'),oldFx[r.v]?btn('個別化',()=>{edit(()=>migrateFx(p,r));elBy('edit').scrollTop=0}):null,ib('discard','既存の演出を外す',()=>edit(()=>{p.detail[r.k]=asList(p.detail[r.k]).filter(v=>v!==r.v);if(p.atFx)delete p.atFx[r.v]}))))
 }
 }
 root.append(btn('従来の候補・自由入力を開く',()=>leave(()=>{personKey=U.id;if(characterKind==='creature')setCharacterKind('person');layoutPeople();openSimpleTarget('effect',U.id)}),'','next'));

 root.append(hint('カードの目は英文にも反映されます。見出しの目はプレビューのみです。鍵はランダム・セット読込を制限します。'))
}
function editFx(root,p,e){
 const {names,rec}=availableSources(p);
 root.append(row(btn('一覧',()=>{U.edit='';render(true,true)},'','back'),txt(types[e.type][0]+' ／ '+shapes[e.shape],'flex bold'),ib('check','カードを決定',()=>{U.edit='';render(true,true)},true)));
 const mode=U.fxTab||'basic';
 root.append(tabs({basic:'基本',shape:'形状',more:'詳細',impact:'周囲'},mode,v=>{U.fxTab=v;render(true,true)},'seg'));
 const change=(k,v)=>vary(e,k,v),sel=(name,k,list)=>select(name,list,e[k],v=>change(k,v));
 if(mode==='basic'){
 root.append(hint('プレビューの手や足元をタップして発生源を選べます。'),div('duo',sel('発生源','source',names),sel('動き','motion',motions)));
 if(rec.length)root.append(div('pills',...rec.map(k=>btn(names[k],()=>change('source',k),e.source===k?'on':''))));
 root.append(colors('主色',e.tone,v=>change('tone',v)),cap('属性'),div('kinds',...Object.entries(types).map(([k,t])=>thumb(t[0],()=>effectIcon(newFx(k)),()=>edit(()=>{e.type=k;e.shape=t[3];delete e.art}),k===e.type))))
 }
 if(mode==='shape'){
 root.append(div('kinds',...Object.entries(shapes).map(([k,n])=>thumb(n,()=>effectIcon({...e,shape:k}),()=>edit(()=>{e.shape=k;delete e.art}),k===e.shape))))
 }
 if(mode==='more'){
 root.append(div('duo',sel('方向','dir',ways),sel('規模','size',['極小','小','中','大','巨大']),sel('密度','density',['少なめ','標準','密集']),sel('透明感','alpha',['不透明','半透明','透過']),sel('発光','glow',['なし','弱','中','強']),sel('優先度','role',['補助','標準','主役']),select('強調度',Object.fromEntries([.6,.7,.8,.9,1,1.1,1.2,1.3,1.4,1.5,1.8,2].map(x=>[x,x.toFixed(1)])),e.weight,v=>change('weight',+v)),sel('配色','mix',{two:'二色',grad:'グラデーション'})));
 root.append(cap('主色'),colors('主色',e.tone,v=>change('tone',v)),cap('副色'),colors('副色',e.tone2,v=>change('tone2',v)),hint('優先度は同じ人物内の出力順、強調度は英文のウェイトに反映します。'))
 }
 if(mode==='impact')root.append(div('duo',...Object.entries(impacts).map(([k,[label]])=>btn(label,()=>change('impacts',e.impacts.includes(k)?e.impacts.filter(v=>v!==k):e.impacts.concat(k)),e.impacts.includes(k)?'on':''))));
 if(motif(e))root.append(btn(motifNames[e.art]+' を標準の形に戻す',()=>edit(()=>delete e.art),'mini'));
 root.append(txt(fxText(e,p).join(', '),'english'))
}

// Optional backups share the app's JSON and are merged by ID.
function importSets(list){
 if(!arr(list).length)return;
 try{
  const old=shelf();hSafe(list);
  const a=list.filter(row=>{
    if(!row||!row.data||typeof row.id!=='string'||old.some(v=>v.id===row.id)||typeof row.name!=='string'||!Object.hasOwn(setTitles,row.k))return false;
    const d=row.data;
    if(row.k==='scene'){
     bdValidateLayers(subset(d,layers));bdValidateEffects(d.screen);
     if(![...layers,'place',...channels].every(k=>Array.isArray(d[k])&&d[k].every(x=>x&&typeof x.value==='string'&&typeof x.id==='string'&&typeof x.name==='string')))return false;
     if(!Array.isArray(d.lamps)||!d.lamps.every(validLight)||!cam.includes(d.ratio)||!Object.hasOwn(tones,d.sky))return false
    }else if(!d.detail||arr(d.vfx).some(e=>!validFx(e)))return false;
    return true
  });
  if(a.length)localStorage.setItem(setKey,json([...old,...a]))
 }catch(e){$('storageStatus').textContent+='　保存セットを取り込めませんでした。'}
}
function boardHint(){
 const count=allPeople().reduce((n,p)=>n+rows(profiles[p.id]).filter(x=>x.on).length,0);
 const x=scene.vista||{},power=arr(x.lamps).filter(r=>r.on).length;
 const list=[Object.hasOwn(allBook,x.cine)&&recipes[x.cine],x.sky&&tones[x.sky],power?'追加光源 '+power:'',count?'演出 '+count:''].filter(Boolean);
 const b=$('vShow')?.querySelector('span');if(b)b.textContent=list.join('・')||'風景・人物・光・演出';
 const ex=$('stQuickScene')?.firstElementChild;
 if(ex){ex.classList.toggle('vApplied',!!list.length);ex.title=list.join('・')||'シーンスタジオを開く'}
}

function tapActor(evt){
 if(U.mode==='bg'||U.tab!=='fx'||!U.edit||U.compare)return;
 const p=selectedP(),e=rows(p).find(r=>r.id===U.edit);
 if(!e)return;
 const host=[...elBy('frames').querySelectorAll('.actor')].find(x=>x.actor===U.id),svg=host?.shadowRoot.querySelector('svg');
 if(!svg||!host.targets)return;
 const loc=new DOMPoint(evt.clientX,evt.clientY).matrixTransform(svg.getScreenCTM().inverse());
 let d=272,at='';
 for(const k of ['right','left','feet','head','eyes','chest','body','larm','arm','back','tail','wings','orb','weaponR','weaponL']){
  if(['orb','weaponR','weaponL','wings','tail'].includes(k)&&!availableSources(p).rec.includes(k))continue;
  for(const [x,y] of host.targets[k]){const m=Math.hypot(loc.x-x,loc.y-y);if(m<d){d=m;at=k}}
 }
 if(at){vary(e,'source',at);flash('発生源　'+origins[at])}
}
function wardrobe(){
 const id=U.id;
 leave(()=>startFitting(id,true))
}
const skyAliases={'blue sky':'clear sky','clear sky':'clear sky','dawn sky':'pastel dawn sky','sunset sky':'golden sunset sky','starry sky':'starry night sky','full moon':'full moon in the night sky','thunderclouds':'storm clouds','aurora borealis':'aurora borealis','overcast sky':'overcast sky'};
function pickSky(v){
 const row=catalog.weather.find(r=>v&&skyAliases[r.value]===v&&!globalHiddenValues.weather?.has(r.value));
 S.weather=S.weather.filter(r=>!skyAliases[r.value]);
 if(row)S.weather.push(ref('weather',row));S.sky=row?'':v;
}
function showSky(s){return s.sky||skyAliases[s.weather.find(r=>skyAliases[r.value])?.value]||''}
function basicShot(preset){
 const b=blank(),get=(k,ids)=>arr(ids).map(id=>item(k,id)).filter(Boolean).map(r=>ref(k,r));
 b.place=get('background',[...(preset.place||[]),...(preset.details||[])]);
 for(const k of layers)b[k]=get('background',preset.layers?.[k]);
 for(const k of channels)b[k]=get(k,preset[k]);
 b.screen=clone(preset.effects||{});b.view=preset.view||'';
 return b
}
function normalLighting(words){
 const clean=[];
 for(const text of words){
  const name=text.toLowerCase().trim();
  if(!/[()[\]<>:]/.test(name)){
   if(/^(?:sunlight|moonlight|lantern light|firelight|neon light|spotlight|magical glow)$/.test(name)&&words.some(t=>t!==text&&t.includes(name)&&/from |outlining|filtering/.test(t)))continue;
   if(/^(?:backlighting|backlight)$/.test(name)&&words.some(t=>t.endsWith(' from behind')))continue;
   if(name==='illumination from flames'&&words.some(t=>t.includes('firelight from')))continue
  }
  clean.push(text)
 }
 return unique(clean)
}

const classicBook={
 fox:['九尾の狐火','両腕を広げる','','','','mystical backlighting, sweeping tails framing the subject','尾の狐火・足元の金色の魔法陣','spread'],
 duo:['双炎','両腕を広げる','','','','frontal view, both hands in the frame','右手の赤い炎・左手の青い炎','spread'],
 thunder:['雷神','身構える','','sword','','low angle, strong perspective','剣に宿る稲妻とオーラ','stance'],
 frost:['氷の女王','魔法を放つ','','','','wide shot, crystalline foreground','氷の結晶・足元の霧','release'],
 angel:['聖なる覚醒','浮遊','','','','symmetrical composition, low angle','聖光の翼・光輪・星の粒子','float'],
 shadow:['闇堕ち','詠唱する','','','','dramatic close perspective, silhouette against the light','漆黒のオーラ・赤い瞳・影の霧','cast'],
 energy:['魔力解放','魔力をためる','','','','low angle, radiating lines of force','足元の魔法陣・大地の衝撃','gather']
};
const allBook={...arcBook,...classicBook};
const pickGroup={all:'すべて',sword:'武器',magic:'能力',classic:'定番'};
const scopeLabels=['エフェクトのみ','＋ 動作','＋ 装備','＋ 構図'];
const scopeCaption=['エフェクトのみ','動作とエフェクト','装備・動作・エフェクト','すべて（構図を含む）'];
function handPlan(p,wep,notes,apply){
 const a=slGear().equipment(p,[]),old=a.start.slice(0,2);
 let use=wep?'weapon|'+wep:'';
 if(use&&!a.rows.has(use)){notes.push('対象の武器が未登録か非表示のため、装備を保ちます');return}
 const clash=old.filter(v=>v&&v!==use);
 const bound=clash.some(v=>paRows(p).some(q=>[q.use,q.target].some(z=>z&&z.kind==='equipment'&&z.field+'|'+z.id===v)));
 if(bound){notes.push('別の動作で使用中の装備があるため、両手の装備を保ちます');return}
 if(clash.length&&apply)notes.push('手の装備を変更　'+[...new Set(clash.map(k=>a.rows.get(k)?.name))].join('・')+' を外します');
 const slots=p.studioGear??={};
 for(let i=2;i<a.start.length;i++)if(a.start[i]&&a.start[i]!==use)slots[slGear().slots[i]]=a.start[i];
 delete slots.left;delete slots.right;
 for(const v of clash)if(!Object.values(slots).includes(v)){
  const {f,v:key}=a.rows.get(v);p.detail[f]=asList(p.detail[f]).filter(k=>k!==key)
 }
 if(use){
  for(const k of Object.keys(slots))if(slots[k]===use)delete slots[k];
  slots.right=use;
  const list=asList((p.detail??={}).weapon);
  if(!list.includes(wep))p.detail.weapon=[...list,wep]
 }
 if(!Object.keys(slots).length)delete p.studioGear
}
function project(src,id,name,level,replace=false){
 const meta=allBook[name],s={...src,actors:{...src.actors}},p=s.actors[id]=clone(src.actors[id]||{}),notes=[],kept=[];
 const fixed=fitLocks(id);
 const isFixed=(k,j)=>src.locks[k]||fixed.has(j);
 if(!meta||!src.actors[id])throw Error('編集する人物を選んでください');
 if(isFixed('fx',30))kept.push('エフェクト');
 else{
  const old=rows(p),incoming=recipe(name);
  const retain=old.filter(x=>!replace||x.lock);
  const existing=retain.filter(x=>x.on).map(x=>json(fxText(x,p)));
  p.vfx=retain.concat(incoming.filter(t=>!existing.includes(json(fxText(t,p)))));
  if(replace&&old.some(x=>x.lock))notes.push('鍵をかけたカードは保ちます');
  if(!replace&&incoming.length&&retain.length===p.vfx.length)notes.push('同じエフェクトは追加済みです')
 }
 if(level>=1){
  if(isFixed('motion',29))kept.push('動作');
  else slVisual.arcPose(p,meta[7]||'arc-'+name)
 }
 if(level>=2){
  if(isFixed('gear',12))kept.push('装備');else handPlan(p,meta[3],notes,true)
 }
 if(level>=3){
  if(src.locks.view||src.locks.cine)kept.push('構図');
  else{
   s.view='subject';s.cine=name;
   if(selected.composition.some(k=>{const row=item('composition',k);return row&&excludedAngles(name).includes(weighted(row.value,'composition'))}))notes.push('向きが重なる場合は、この構図を優先して出力します。元の選択は残ります。')
  }
 }
 const hands=slGear().equipment(p,[]).start;
 if(meta[3]&&hands[0]!=='weapon|'+meta[3])notes.push('推奨装備　'+detailLabel('weapon',meta[3])+'。必要なら装備を含めてください');
 if(!meta[3]&&(hands[0]||hands[1])&&level>0)notes.push('両手を空けると動作が見やすくなります');
 if(name==='fox'&&!asList(p.detail?.bodyFeatures).some(v=>/tail/.test(v)))notes.push('尻尾は「身体特徴」で追加できます');
 if(kept.length)notes.unshift('固定中　'+kept.join('・')+' は変えません');
 return {s,notes,changed:json(s)!==json(src)}
}
function arcCard(name){
 const a=recipe(name),f=a[0],c=f.tone?color(f.tone):types[f.type][2],b=a[1]?.tone?color(a[1].tone):'#fff0da';
 const sky=glow('bl',c)+box(0,0,420,220,'#0c1628')+dot(201,134,227,uv('bl'),.48)+rep(19,i=>star(416*rnd(7+i),220*rnd(i),2+5*rnd(4*i),b));
 let focus=at(205,114,shapeArt(f.shape,c,'#fffbda'),.89)+at(296,93,a[1]?shapeArt(a[1].shape,b,'#fefcdd'):'',.43,-24);
 if(name==='edge')focus=at(152,-37,prismEdge(),.274);
 if(name==='chrono')focus=at(210,108,shapeArt('circle',c,b),.94)+pth('M154 47L212 110L271 88','#fff3b6',8)+dot(212,110,12,'white');
 if(name==='rift')focus=pth('M312 -12L258 74L269 95L136 230L205 116L187 95Z','#e8dbff')+at(231,108,shapeArt('crescent',c,'white'),1.16,43);
 if(name==='duo')focus=at(133,117,shapeArt('flame',c,'#ffd57d'),.88)+at(284,117,shapeArt('flame',b,'#fff'),.88);
 if(name==='twin')focus=at(210,100,shapeArt('crescent',c,'#fff'),1.25,0)+grp('translate(210 100) scale(-1.25 1.25)',shapeArt('crescent','#ff716e','white'));
 if(name==='fox')focus=at(206,144,grp('scale(1 .36)',shapeArt('circle',b,b)),1.36)+rep(3,j=>at(118+87*j,j===1?78:115,shapeArt('flame',c,'#fff'),j===1?.62:.41));
 return svg(420,220,sky+focus)
}
function selectCombo(name){
 U.combo=name;U.scope=0;U.replace=false;U.compare=false;U.mode='all';U.sub='book';render(true,true)
}
function comboGrid(root){
 const k=U.cat||'all';
 root.append(row(btn('一覧',()=>go('fx'),'mini','back'),txt('組み合わせ　20種','flex bold')),tabs(pickGroup,k,v=>{U.cat=v;render(true,true)},'seg'));
 const cards=div('gallery combos');
 for(const [n,def]of Object.entries(allBook)){
  if(k!=='all'&&(k==='classic'?!(n in classicBook):n in classicBook||!!def[3]!== (k==='sword')))continue;
  const b=thumb(def[0],()=>arcCard(n),()=>selectCombo(n));
  b.append(txt(def[6],'arcSub'));cards.append(b)
 }
 root.append(cards)
}
function comboInspector(root){
 const name=U.combo,meta=allBook[name];
 const adjust=fn=>{fn();render()};
 const back=()=>{U.combo='';U.preview=null;render(true,true)};
 root.append(div('row',btn('戻る',back,'mini','back'),txt(meta[0],'bold flex'),txt('試着中','try')),hint(meta[6]));
 const options=div('arcScopes');
 const detail=['色・形・発生源',meta[1],meta[3]?detailLabel('weapon',meta[3]):'両手を空ける','すべて適用'];
 for(let i=0;i<4;i++){
  const b=btn(div('scopeText',txt(scopeLabels[i],'bold'),txt(detail[i],'hint')),()=>adjust(()=>{U.scope=i}),U.scope===i?'on':'','','範囲 '+scopeCaption[i]);
  b.setAttribute('aria-pressed',String(U.scope===i));options.append(b)
 }
 root.append(options,txt('適用範囲　'+scopeCaption[U.scope],'arcScopeNote'));
 if(U.preview?.notes?.length)for(const note of U.preview.notes)root.append(txt(note,'warn'));
 root.append(tabs({add:'今の効果に追加',replace:'固定以外を入替'},U.replace?'replace':'add',s=>adjust(()=>U.replace=s==='replace'),'seg'));
 if(U.scope===3)root.append(txt(meta[5],'english'));
 root.append(hint('入替は個別のエフェクトカードが対象です。衣装・背景・手入力は保ちます。追加後も「反映する」まで元の設定は変わりません。'))
}
function addCombo(){
 if(!U.preview?.changed)return;
 const name=U.combo,s=U.preview.s;
 U.combo='';U.preview=null;U.sub='';U.edit='';U.mode='all';
 edit(()=>{S=s});elBy('edit').scrollTop=0;flash('「'+recipes[name]+'」を試着に追加しました')
}
function inspect(p){
 const a=paRows(p).find(x=>x.id===p.atPose),gearText=slGear().equipment(p,[]),names=gearText.start.slice(0,2).map(x=>gearText.rows.get(x)?.name).filter(Boolean);
 return [a?paName(a):'',...names].filter(Boolean).join('・')
}
function fromFitting(id,origin){
 open('fx',id);
 U.fitBack=true;
 D.addEventListener('close',()=>{
  if(D.open||!profiles[id]||$('slDialog')?.open||D.dataset.skipFit==='yes'){delete D.dataset.skipFit;return}
  startFitting(id,origin,true)
 },{once:true})
}
function startFitting(id,origin=true,restoreMotion=false){
 personKey=id;if(characterKind==='creature')setCharacterKind('person');layoutPeople();slVisual.launch(origin,restoreMotion);
 const modal=$('slDialog');if(origin&&modal?.open)modal.addEventListener('close',()=>{if(!D.open&&modal.dataset.viaEffects!=='yes')open('all',id)},{once:true})
}

function migrateWearer(){
 const p=selectedP();if(!p||locked('fx')||U.moved?.[U.id])return;
 const list=legacyRows(p).filter(r=>p.atFx?.[r.v]&&Object.hasOwn(oldFx,r.v)&&legacyPlaces[r.origin]);
 if(!list.length)return;
 const id=U.edit;
 for(const r of list)migrateFx(p,r);
 U.edit=id;(U.moved??={})[U.id]=true
}

const setKey='seaart-vista-sets.v1',setTitles={scene:'シーン',fx:'エフェクト',look:'コーデ＋効果'};
const fields=['upper','lower','feet','legwear','head','hands','accessory','weapon','armor','carry'];
const lookKeys=['outfit','studioGear','outfitExcluded','outfitExpandedFrom','atMix','atTrim','colorWeights','hairStyle','hairColor','hairPrimary','hairSecondary','hairTertiary','hairMode','eyeColor','eyeLeft','eyeRight','eyeMode','expression'];
const oldKeys=['effect','effectDisplay','effectAura','effectSource','effectExpression','effectLight','effectColor','effectMotion','effectOrigin','effectImpact','effectPreset'];
function subset(o,keys){return clone(Object.fromEntries(keys.filter(k=>o?.[k]!==undefined).map(k=>[k,o[k]])))}
function pack(p,withLook){
 const keys=withLook?fields.concat(oldKeys):oldKeys;
 const t=subset(p,withLook?[...lookKeys,'vfx','atFx']:['vfx','atFx']);
 for(const f of ['detail','itemColors','itemWeights','effectWeights'])t[f]=subset(p[f],keys);
 if(withLook&&p.atPose)t.pose=clone(paRows(p).find(a=>a.id===p.atPose));
 return t
}
function usePack(p,o,look){
 const take=!locked('fx');
 const freeze=fitLocks(U.id),original=clone(p);
 const blocked=k=>[0,1,2,3,4,12,22,23,29].filter(n=>freeze.has(n)||n===12&&S.locks.gear||n===29&&S.locks.motion).includes(k);
 const f=[...(take?oldKeys:[]),...(look?fields:[])];
 for(const k of [...(take?['atFx']:[]),...(look?lookKeys:[])])if(o[k]===undefined)delete p[k];else p[k]=clone(o[k]);
 if(take)p.vfx=respectRows(p,rows(o))
 for(const k of ['detail','itemColors','itemWeights','effectWeights']){
  p[k]??={};for(const field of f){if(o[k]?.[field]!==undefined)p[k][field]=clone(o[k][field]);else delete p[k][field]}
 }
 if(look&&!blocked(29)&&(p.atPose||o.pose)){
  const left=paRows(p).filter(a=>a.id!==p.atPose);delete p.atPose;
  if(o.pose){const pose=clone(o.pose);pose.id='pa-'+key();left.push(pose);p.atPose=pose.id}
  p.poseActions=left;p.poseActionsVersion=1
 }
 if(look){
  const restore=(a,b,k)=>{if(b?.[k]===undefined)delete a[k];else a[k]=clone(b[k])};
  for(const [n,keys]of [[0,['hairStyle']],[1,['hairStyle']],[2,['hairColor','hairPrimary','hairSecondary','hairTertiary','hairMode']],[3,['expression']],[4,['eyeColor','eyeLeft','eyeRight','eyeMode']],[12,['studioGear']],[22,['outfit','outfitExpandedFrom','outfitExcluded','atMix','atTrim']],[23,['atTrim']]]){
   if(blocked(n))for(const k of keys)restore(p,original,k)
  }
  for(const kind of ['detail','itemColors','itemWeights'])for(const k of fields){
   if(blocked(['weapon','armor','carry'].includes(k)?12:22)||kind==='itemColors'&&blocked(23))restore(p[k],original[kind],k)
  }
  if(blocked(2)||blocked(4))restore(p,original,'colorWeights')
 }
}
function shelf(){try{const a=JSON.parse(localStorage.getItem(setKey)||'[]');hSafe(a);return arr(a).filter(r=>r&&Object.hasOwn(setTitles,r.k)&&typeof r.name==='string'&&r.data)}catch{return []}}
function saveShelf(a){
 try{localStorage.setItem(setKey,json(a));return true}catch{flash('端末に保存できません。ブラウザの空き容量を確認してください。');return false}
}
function setsPanel(root){
 const type=U.sub||'scene',p=selectedP(),sceneMode=type==='scene';
 root.append(tabs(setTitles,type,changeSub,'seg'));
 if(!sceneMode&&!characterSelect(root))return;
 root.append(hint(sceneMode?'背景・空・光・画面効果・構図・比率をまとめて保存します。':type==='fx'?'選択した人物のエフェクトを従来の設定も含めて保存します。':'選択した人物の髪・目・表情、衣装・装備、着せ替えの動作、エフェクトを保存します。'));
 const name=elem('input');name.placeholder='セット名';name.maxLength=46;name.setAttribute('aria-label','セット名');
 const save=()=>{const a=shelf(),n=name.value.trim()||setTitles[type]+' '+(a.length+1);
 const t={k:type,id:key(),name:n,data:sceneMode?subset(S,envKeys):pack(p,type==='look')};
 if(saveShelf([t,...a])){render();flash('端末に「'+n+'」を保存しました')}};
 root.append(row(name,btn('保存',save,'accent','save')));
 const a=shelf().filter(v=>v.k===type);
 for(const v of a){
 const put=()=>edit(()=>{
  if(sceneMode){
   const d=clone(v.data);
   for(const k of ['place',...layers,...channels])d[k]=arr(d[k]).map(r=>{const c=channels.includes(k)?bdResolveChannel(k,r):bdResolveRef(r);if(!c)throw Error('見つからない候補があります。旧設定を確認してください');return {...r,...ref(channels.includes(k)?k:'background',c)}});
   pasteEnv(d)
  }else usePack(p,v.data,type==='look')
 });
 const card=group(cap(v.name,ib('discard','保存を削除',()=>{if(confirm('「'+v.name+'」を端末のセットから削除しますか？')&&saveShelf(shelf().filter(x=>x.id!==v.id)))render()})));
 if(sceneMode)card.append(artBox(miniature(v.data),'savedArt'));else card.append(hint(rows(v.data).map(e=>types[e.type][0]+'・'+origins[e.source]).join(' ／ ')||'着せ替え設定'));
 card.append(btn('読み込んで確認',put,'','check'));root.append(card)
 }
 if(!a.length)root.append(hint('この種類の保存はまだありません。'));
 root.append(hint('このブラウザ内の保存です。セットの保存と削除は即時に確定し、保存セットも全体バックアップに含まれます。'))
}
function blank(){return {place:[],foreground:[],middle:[],distant:[],weather:[],time:[],lighting:[],lamps:[],sky:'',view:'',cine:'',ratio:'',screen:{}}}
function snapshot(){
 const b=bdCommonBackground(),v=scene.vista||{};
 const o={...blank(),place:b.selected,...b.layers,lamps:clone(arr(v.lamps).filter(validLight)),sky:Object.hasOwn(tones,v.sky)?v.sky:'',ratio:cam.includes(v.ratio)?v.ratio:'',screen:bdCommonEffects(),view:bdCommonView()||'',cine:Object.hasOwn(allBook,v.cine)?v.cine:'',locks:clone(v.locks||{}),actors:{}};
 for(const k of channels)o[k]=bdChannelRefs(k);
 for(const p of allPeople())o.actors[p.id]=clone(profiles[p.id]||{});
 return o
}
function changes(){
 const out=envKeys.filter(k=>json(U.start[k])!==json(S[k])).map(k=>title[k]||'追加光源');
 if(json(S.actors)!==json(U.start.actors))out.push('人物の効果・コーデ');
 if(json(S.locks)!==json(U.start.locks))out.push('固定');
 return out
}
function commit(){
 const delta=changes();
 if(!delta.length)return;
 if(json(U.start)!==json(snapshot()))throw Error('元の設定が変わりました。一度閉じて開き直してください。');
 const changed=k=>json(S[k])!==json(U.start[k]);
 bdMutate('シーンスタジオを反映',()=>{
 if(changed('place')){
  selected.background=S.place.map(r=>bdResolveRef(r)?.id).filter(Boolean);
  bdEnsure().density=Object.fromEntries(S.place.filter(r=>r.density).map(r=>[r.id,r.density]))
 }
 if(layers.some(changed))bdEnsure().layers=subset(S,layers);
 for(const k of channels)if(changed(k))selected[k]=S[k].map(r=>r.id);
 if(changed('view'))bdWriteView(S.view||null);
 if(changed('screen'))bdWriteEffects(S.screen);
 if(['lamps','sky','ratio','locks','cine'].some(changed)){
  scene.vista=subset(S,['lamps','sky','ratio','locks','cine']);if(S.lamps.length||S.sky||S.cine)bdEnsure()
 }
 for(const {id} of U.people)if(json(S.actors[id])!==json(U.start.actors[id]))profiles[id]=clone(S.actors[id]);
 });
 dirty();layoutPeople();updateSummaries();bdRefresh();
}
function leave(fn){
 const modified=changes().length;
 if(fn&&modified&&!confirm('現在の編集を反映して移動しますか？'))return;if(modified)commit();
 const cb=fn;if(fn&&U.fitBack)D.dataset.skipFit='yes';D.close();if(modified)toast('シーンスタジオの設定を反映しました');
 if(cb)cb()
}
function cancel(){
 if(!changes().length||confirm('スタジオの変更を反映せずに閉じますか？'))D.close()
}
function build(){
 D=elem('dialog');D.id='vistaDialog';D.setAttribute('aria-label','シーンスタジオ');
 const host=div('vRoot');D.append(host);document.body.append(D);R=host.attachShadow({mode:'open'});
 R.innerHTML='<style>'+":host{color-scheme:dark;--bg:#0d151f;--panel:#15212e;--mint:#83e7d2;--dim:#adc0d0;--line:#2c3d50;color:#eff6ff;font-family:system-ui,\"Yu Gothic UI\",\"Noto Sans JP\",sans-serif;font-size:14px;letter-spacing:.01em;line-height:1.45}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;min-width:0}main{background:var(--bg);height:100%;display:grid;grid-template-rows:auto auto minmax(153px,32%) auto minmax(0,1fr) auto;position:relative;isolation:isolate;overflow:hidden;padding-top:env(safe-area-inset-top)}\nbutton,select,input{font:inherit;font-weight:600;border:1px solid var(--line);background:#192637;color:#dfebf5;min-height:40px;padding:7px 12px;border-radius:11px;touch-action:manipulation;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:background .12s}button:active{background:#294353;transform:scale(.98)}button:disabled{opacity:.4;pointer-events:none}button.on,.on{color:var(--mint);border-color:#489882;background:#183839}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--mint);outline-offset:1px}\nh1,p{margin:0}h1{font-size:17px;font-weight:700;letter-spacing:.035em;white-space:nowrap}header,footer,.toolbar,.row,.cap,.fxrow,#caption,.pills,.seg,.group,.stack,.compass{display:flex;align-items:center;gap:7px}header,footer,.toolbar{padding:6px 12px}header{border-bottom:1px solid #243343;gap:4px}header .square{background:none;border:none}header .square:first-child{margin-left:-6px;color:var(--dim)}.reverse>.ico{transform:scale(-1,1)}.ico{display:inline-flex;width:18px;height:18px;flex:none}.ico svg{display:block;width:100%;height:100%}.square{padding:6px;min-width:38px;min-height:38px;flex:none}.flex,.cap strong{flex:1}.bold{font-weight:700}.row button,.cap button{white-space:nowrap}.row>.field{flex:0 1 112px}.row input{flex:1}.field{display:grid;gap:4px;align-content:start;color:var(--dim);font-size:12px}.field select,input{font-weight:500;display:block;width:100%;font-size:14px;min-height:40px;overflow:hidden;text-overflow:ellipsis}select{padding:6px 4px 6px 9px}.toolbar{padding-block:6px;gap:10px}.toolbar .field{display:flex;align-items:center;gap:5px}.toolbar select{font-size:12px;min-height:34px;padding:4px;width:auto}\n.seg{border-radius:11px;background:#08111a;gap:2px;padding:3px}.seg button{flex:1;padding:5px 3px;white-space:nowrap;color:var(--dim);font-size:13px;border:none;min-height:32px;background:transparent;border-radius:8px}.seg .on{background:#223e48;color:#9df3dd}.seg button.on{background:#223e48;color:#9df3dd}\n#view{background:#070e17;display:grid;grid-template-rows:minmax(0,1fr) auto;overflow:hidden;align-items:stretch}\n#frames{display:flex;position:relative;gap:2px;background:radial-gradient(ellipse at 50% 45%,#2b4356 0%,#101c29 77%)}.stageSlot{flex:1;height:100%;position:relative;display:grid;place-items:center;overflow:hidden;container-type:size}.stage{position:relative;isolation:isolate;background:linear-gradient(155deg,#284052,#131b27);overflow:hidden;max-width:100%;max-height:100%;height:100%;margin:auto;box-shadow:0 0 42px #02050a59}.sheet,.actor{position:absolute;pointer-events:none}.sheet{inset:0}.base{z-index:0}.actor{z-index:1}.fore{z-index:2}.pin{position:absolute;left:10px;top:9px;color:#dcfffa;background:#051921bf;font-weight:700;border-radius:7px;font-size:12px;padding:2px 9px;z-index:4}\n@supports(width:1cqw){.stage{width:min(100cqw,100cqh * var(--asp));height:auto}}\n#caption{min-height:39px;padding:3px 12px;background:#0d1926;border-bottom:1px solid #203145;color:var(--dim);font-size:12px}.mini{padding:5px 8px;min-height:32px;font-size:12px;white-space:nowrap;border-color:#314455;background:#142331}.mini .ico{width:15px;height:15px}.truncate{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}\nnav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:8px 12px;gap:5px;border-bottom:1px solid #233547}nav button{padding:6px 1px;font-size:12px;min-height:36px;background:#152230;border:1px solid #233649;border-radius:9px;color:#bccfdf;gap:4px}nav .ico{width:15px;height:15px}#edit{overflow:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:10px;padding:12px 13px 23px;scrollbar-color:#365165 transparent;scrollbar-width:thin}#edit>*{flex:none}.stack,.group{flex-direction:column;align-items:stretch;gap:10px}.cap{min-height:24px}.cap strong{font-size:14px}.group{border-radius:15px;border:1px solid #2a3d50;background:#121f2c;padding:10px}.group .square{min-width:34px;min-height:35px}.hint,.warn,.english{font-size:12px;color:var(--dim);line-height:1.55}.warn,.english{padding:9px 10px;background:#372e24;color:#ffdeac;border-radius:9px}.english{overflow-wrap:anywhere;color:#9fdfdb;background:#13292f}.pills{flex-wrap:wrap}.pills button{border-radius:11px;font-size:13px;min-height:38px;padding:6px 12px}.primary,.accent{background:var(--mint);color:#072628;border-color:transparent;font-weight:750}.primary{padding-inline:21px}.add{border-color:#39685f;background:#143532;color:var(--mint)}.ghost{background:none;border:none;padding:3px}.lefttext{text-align:left;width:100%;display:flex;flex-direction:column}.fxicon{height:56px;width:56px;flex:none;border-radius:13px;background:#0b141d}.tones{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:9px;padding:4px 1px}.tones button{border-radius:10px;min-height:33px;padding:3px;color:#fff;box-shadow:inset 0 0 0 1px #ffffff25;border:none}.tones .on{outline:2px solid var(--mint);outline-offset:2px}.tones svg{filter:drop-shadow(0 1px 2px #082033)}.tones .neutral{background:linear-gradient(135deg,#182534 46%,#fa8587 47% 53%,#182534 54%)}\n.gallery,.kinds,.duo,.compass{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.kinds{grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}.compass{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.compass button{padding:6px 0;font-size:12px}.compass button:last-child{grid-column:span 2}.thumb{display:grid;position:relative;justify-content:stretch;gap:0;padding:0 0 6px;overflow:hidden;background:#14202e;text-align:left;border-radius:13px;font-size:13px}.thumbtext{padding:6px 8px 1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pic{display:block;aspect-ratio:1.88;background:#0c1928;overflow:hidden;width:100%}.art{width:100%;height:100%}.kinds .pic{aspect-ratio:1.24}.kinds .thumbtext{padding-inline:1px;text-align:center}.kinds .art{width:80%;margin:auto}.thumb.on{border-color:var(--mint);box-shadow:inset 0 0 0 1px var(--mint)}.tick,.badge{position:absolute;top:6px;padding:3px;background:#0b221fe6;color:#96ffdf;display:flex;border-radius:7px;font-size:10px}.tick{right:6px}.badge{left:6px;opacity:.82}.tick .ico{width:15px;height:15px}.savedArt{height:100px;border-radius:10px;overflow:hidden}.span2{grid-column:span 2}\nfooter{box-shadow:0 -5px 18px #07111c44;border-top:1px solid #24394d;padding:9px 14px max(9px,env(safe-area-inset-bottom));background:#101c29;z-index:3}footer .bold{font-size:13px}#note{position:absolute;bottom:79px;left:50%;transform:translateX(-50%);min-width:min(83%,380px);border-radius:14px;background:#273d48ea;color:#e4ffff;padding:12px;z-index:8;box-shadow:0 8px 26px #0004;pointer-events:none}\nmain.wide{display:grid;grid-template-rows:auto auto 1fr auto;grid-template-columns:1fr}.wide #edit,.wide nav{display:none}.wide #view,.wide footer,.wide header,.wide .toolbar{grid-column:1;grid-row:auto}\n@media(max-height:680px){main{grid-template-rows:auto auto minmax(125px,27%) auto 1fr auto}header,.toolbar,footer,nav{padding-block:3px}}\n@media(min-width:740px),(min-width:610px) and (max-height:515px){main:not(.wide){grid-template-columns:minmax(0,1.25fr) minmax(340px,1fr);grid-template-rows:auto auto minmax(0,1fr) auto}main:not(.wide) header,main:not(.wide) footer{grid-column:1/-1}main:not(.wide) .toolbar{grid-column:1;grid-row:2}main:not(.wide) #view{grid-column:1;grid-row:3}nav{grid-column:2;grid-row:2;align-self:center}#edit{grid-column:2;grid-row:3;border-left:1px solid var(--line)}}\n@media(max-width:360px){.row{gap:4px}.group{padding:8px}.ico{width:16px;height:16px}nav button .ico{display:none}header h1{font-size:15px}.square{min-width:34px}.seg button{font-size:12px}.toolbar{gap:5px}.toolbar .field>span{display:none}#caption{padding-inline:6px}.pills{gap:5px}.duo button{padding-inline:5px}}\n\n.targeting .stage{cursor:crosshair}.targeting .stageSlot{background:linear-gradient(120deg,#182334,#203140)}.hint{overflow-wrap:anywhere} .cap strong{overflow-wrap:anywhere} .group .cap strong{min-width:0}\n\n.launchRow button{min-height:47px;padding:6px 7px;gap:6px}\n.glass,.glass .hint{color:#eadaba}.glass{background:linear-gradient(114deg,#2c2944,#30354b);border-color:#675475}\n.scopeText{display:flex;flex-direction:column;align-items:flex-start;line-height:1.35}\n.scopeText .hint{font-weight:500;font-size:11px}\n.arcScopes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}\n.arcScopes button{position:relative;justify-content:flex-start;text-align:left;padding:7px 8px;min-height:47px}\n.arcScopes button.on:after{content:\"\";position:absolute;right:9px;top:10px;width:6px;height:6px;border-radius:50%;background:var(--mint)}\n.arcScopes .bold{font-size:13px}.arcScopeNote{font-size:12px;color:var(--mint);padding-left:3px}\n.try{background:#403627;border:1px solid #6d5631;color:#f8cb82;border-radius:7px;padding:3px 9px;font-size:12px}\n.combos .pic{aspect-ratio:2.03}.combos .thumb{background:#182537}.combos .thumbtext{font-size:14px;padding:7px 10px 2px}\n.arcSub{display:block;padding:0 10px 3px;font-size:11px;line-height:1.48;font-weight:500;color:var(--dim);white-space:normal;min-height:34px}\n.jumpLook{white-space:normal;justify-content:flex-start;text-align:left}\nnav button:nth-child(6){letter-spacing:-.025em}\n@media(max-width:415px){nav button:nth-child(6) .ico{display:none}}\n@media(max-width:354px){.arcScopes .bold{font-size:12px}.arcScopes button{padding:6px}.arcScopes .hint{font-size:10px}}\n\n"+'</style><main><header></header><section class="toolbar"></section><section id="view"><div id="frames"></div><div id="caption"></div></section><nav></nav><section id="edit"></section><footer></footer><div id="note" role="status" hidden></div></main>';
 elBy('frames').addEventListener('click',tapActor);if(window.IntersectionObserver)observer=new IntersectionObserver(es=>es.forEach(a=>{if(a.isIntersecting){a.target.paint?.();observer.unobserve(a.target)}}),{root:elBy('edit'),rootMargin:'120px'});
 D.addEventListener('cancel',e=>{e.preventDefault();cancel()});
 D.addEventListener('close',()=>{if(D.open)return;observer?.disconnect();elBy('frames').replaceChildren();elBy('edit').replaceChildren();portraitMemo.clear();landMemo.clear();S=U=null})
}
function open(tab='preset',id=personKey,editId=''){
 if(!D)build();if(D.open)return;
 const people=allPeople();
 S=snapshot();
 U={people,id:people.some(a=>a.id===id)?id:people[0]?.id||'',tab,edit:editId,sub:'',fxTab:'basic',mode:tab==='preset'?'bg':tab==='fx'?'person':'all',hide:{},mask:{},undo:[],redo:[],start:clone(S),wide:false};
 if(tab==='all')U.tab='person';if(tab==='fx')migrateWearer();
 elBy('note').hidden=true;
 D.showModal();render(true,true)
}
function render(redraw=true,top=false){
 if(!D?.open||!S)return;
 U.preview=null;
 if(U.combo)try{U.preview=project(S,U.id,U.combo,U.scope,U.replace)}catch(e){U.combo='';flash(e.message)}
 const stage=U.preview?.s||S;
 const head=R.querySelector('header'),bar=R.querySelector('.toolbar'),nav=R.querySelector('nav'),footer=R.querySelector('footer'),root=elBy('edit');
 R.querySelector('main').classList.toggle('wide',U.wide);elBy('frames').classList.toggle('targeting',!!U.edit&&U.tab==='fx'&&!U.compare&&U.mode!=='bg');
 const un=ib('undo','ひとつ戻す',()=>undo(true));un.disabled=!U.undo.length;
 const re=ib('undo','やり直す',()=>undo(false));re.classList.add('reverse');re.disabled=!U.redo.length;
 head.replaceChildren(ib('close','閉じる',cancel),elem('h1','flex','シーンスタジオ'),un,re,ib('expand',U.wide?'編集に戻る':'拡大表示',()=>{U.wide=!U.wide;render(false)},U.wide));
 const ratio=select('比率',Object.fromEntries(cam.map(x=>[x,x||'標準'])),S.ratio,v=>vary(S,'ratio',v));
 bar.replaceChildren(tabs({bg:'背景',person:'人物',all:'全体'},U.mode,v=>{U.mode=v;render(false)},'seg flex'),ratio);
 const frames=elBy('frames');
 const compare=U.compare&&U.A;
 if(frames.children.length!==(compare?2:1)){
  frames.replaceChildren(...(compare?['A','B']:['']).map(l=>div('stageSlot',div('stage'),l?txt(l,'pin'):null)))
 }
 if(compare)renderStage(frames.firstChild.firstChild,U.A,U.mode,U.hide,U.mask);
 renderStage(frames.lastChild.firstChild,stage,U.mode,U.hide,U.mask);
 const aBtn=btn(U.A?'Aを更新':'Aにキープ',()=>{U.A=clone(stage);U.compare=true;render(false);flash('Aをキープしました。設定を変えるとBに反映されます。')},'mini','copy');
 const compareBtn=btn('比較',()=>{U.compare=!U.compare;render(false)},'mini'+(compare?' on':''),'contrast');compareBtn.disabled=!U.A;
 let desc=U.mode==='person'?U.people.map(a=>a.name).join('・')||'人物未設定':[...S.place,...S.time,...S.weather].map(x=>x.name).join('・')||layers.flatMap(l=>S[l].map(r=>r.name)).join('・')||'背景未指定・見本';
 elBy('caption').replaceChildren(txt(U.combo?recipes[U.combo]+'・試着中':desc,'truncate'),aBtn,compareBtn,...(compare?[btn('Aに戻す',()=>edit(()=>{S=clone(U.A)}),'mini')]:[]));
 const panels={preset:['風景','land',presets],layers:['奥行き','layers',layersPanel],world:['空・時間','sun',skyPanel],lighting:['光','sun',lightPanel],person:['人物','people',personPanel],fx:['エフェクト','fx',fxPanel],screen:['仕上げ','contrast',screenPanel],sets:['セット','save',setsPanel]};
 nav.replaceChildren(...Object.entries(panels).map(([k,[label,ic]])=>btn(label,()=>{U.fxTab='basic';go(k)},k===U.tab?'on':'',ic)));
 const ch=changes(),apply=btn(ch.length?'反映する':'完了',()=>leave(),'primary','check');
 footer.replaceChildren(div('flex',txt(ch.length?'変更 '+ch.length+' 項目':'イメージ見本','bold'),txt(ch.join('・')||'背景やポーズは近似表示','hint truncate')),apply);
 if(U.preview){
  const use=btn('試着に追加',addCombo,'primary','plus');use.disabled=!U.preview.changed;
  footer.replaceChildren(div('flex',txt(recipes[U.combo],'bold'),txt(scopeCaption[U.scope],'hint truncate')),use)
 }
 if(!redraw)return;
 const scroll=top?0:root.scrollTop;observer?.disconnect();root.replaceChildren();
 if(stage.view==='landscape-only'&&U.mode!=='bg')root.append(txt('構図が「風景のみ」です。出力は人物を除外します。','warn'));
 panels[U.tab][2](root);
 root.scrollTop=scroll
}
function showPanelHint(on){
 const note=$('vNotice');if(note)note.hidden=!on
}
function install(){
 if(Object.values(profiles).some(p=>p?.vfx?.length)){renderProfiles();layoutPeople()}
 const a=$('stFinish');if(a&&!$('vShow')){
 const button=node('button',undefined,'toolCard');button.type='button';button.id='vShow';
 button.append(node('strong','全体プレビュー'),node('span','風景・人物・光・演出'),node('em','開く'));button.onclick=()=>open('all');a.after(button);button.dataset.pickerSource='background';wbDecorate($('finishingSection'));boardHint()
 }
 const tools=$('stResultTools');
 if(tools){const v=node('button','プレビュー','stLaunch');v.id='vResult';v.type='button';v.onclick=()=>open('all');tools.append(v)}
 const warning=node('div',undefined,'vWarning');warning.id='vNotice';warning.hidden=true;warning.append(node('span','追加欄の漫画コマ文を通常出力から除外しました。原文は残っています。'));
 const jump=node('button','追加欄を確認');jump.type='button';jump.onclick=()=>$('finishExtra').click();warning.append(jump);
 if(tools)tools.after(warning);
 const line=node('label',undefined,'vPanelOpt'),box=document.createElement('input');box.type='checkbox';line.append(box,document.createTextNode('漫画のコマ別文章も通常出力に含める'));
 box.onchange=()=>{saveUndo('漫画文の取扱い');scene.vAllowPanels=box.checked;dirty()};
 $('extra').after(line);$('tagsDialog').addEventListener('toggle',()=>box.checked=!!scene.vAllowPanels);
 $('finishExtra').addEventListener('click',()=>box.checked=!!scene.vAllowPanels);
}
return {shelf,importSets,boardHint,install,open,eye,unique,prismEdge,fromFitting,saveFitFx,summarizeFx,fitFxLocked,fitModel,fitRandom,canFitFx,actorName,tail,extra,fxWords,paintFx,plan,layerTag,entries,finish,validate};

})();vistaUI.install();
