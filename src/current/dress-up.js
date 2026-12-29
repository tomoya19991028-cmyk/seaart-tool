
const slVisual=(()=>{

// Numeric IDs are append-only. The first 22 fields of an older saved look are preserved.
const ensembles=[
 ['','単品に戻す',0,'','','',''],
 ['swimsuit','水着',1,'swim','green','green','cream'],
 ['school swimsuit','スクール水着',1,'school','slate','slate','porcelain'],
 ['racing swimsuit','競泳水着',1,'race','black','black','sky'],
 ['one-piece swimsuit','ワンピース水着',1,'beach','rose','rose','cream'],
 ['bikini','ビキニ',1,'bikini','sky','sky','porcelain'],
 ['micro bikini','マイクロビキニ',1,'mini','wine','wine','cream'],
 ['frilled bikini','フリルビキニ',1,'frill','paleRose','paleRose','wine'],
 ['high-waisted bikini','ハイウエスト',1,'high','denim','denim','porcelain'],
 ['tankini','タンキニ',1,'tank','irisDress','slate','cream'],
 ['rash guard and swim shorts','ラッシュガード',1,'rash','sky','slate','porcelain','long'],
 ['nurse outfit','ナース服',2,'nurse','porcelain','porcelain','rose','cap',6],
 ['police uniform','警察官の制服',2,'police','sky','slate','slate','cap',8],
 ['nun outfit','修道女の服',2,'nun','black','black','porcelain','long',0],
 ['maid outfit','メイド服',2,'maid','black','black','porcelain','puff',5],
 ['bunny costume','バニー衣装',2,'bunny','black','black','wine','',3],
 ['cheongsam','チャイナドレス',2,'china','wine','wine','metal','cap',3],
 ['formal suit','スーツ',2,'suit','slate','slate','porcelain','long',11],
 ['butler outfit','執事服',2,'butler','black','black','porcelain','long',11],
 ['tracksuit','ジャージ',3,'track','denim','denim','porcelain','long',2],
 ['gym uniform','体操服',3,'gym','porcelain','wine','wine','cap',2],
 ['tennis outfit','テニスウェア',3,'tennis','green','porcelain','green','cap',2],
 ['cheerleader outfit','チア衣装',3,'cheer','wine','wine','cream','',2],
 ['ninja outfit','忍者服',4,'ninja','slate','leather','wine','long',7],
 ['wizard outfit','魔法使い',4,'wizard','irisDress','irisDress','slate','wide',1],
 ['knight armor','騎士の鎧',4,'knight','sky','slate','metal','long',14],
 ['adventurer outfit','冒険者',4,'adventure','green','brown','cream','cap',8],
 ['princess dress','プリンセス',4,'princess','paleRose','rose','cream','puff',3],
 ['shrine maiden outfit','巫女服',5,'shrine','porcelain','wine','wine','wide',13],
 ['kimono','着物',5,'kimono','wine','wine','cream','wide',13],
 ['yukata','浴衣',5,'yukata','denim','denim','paleRose','wide',12],
 ['wedding dress','ウェディング',5,'bride','porcelain','porcelain','cream','',3],
 ['evening gown','イブニングドレス',5,'gown','green','green','metal','',3]
];
const swGroups=['すべて','水着','仕事・仮装','スポーツ','冒険','和装・礼装'];
const stances=[['','指定なし'],['stand','立つ'],['sit','座る'],['walk','歩く'],['wave','手を振る','right-hand'],['peace','ピース','right-hand'],['point','指をさす','right-hand'],['fold','腕を組む','both-arms'],['spread','両腕を広げる','both-arms'],['stance','身構える'],['release','魔法を放つ'],
 ['run','走る'],['jump','跳ぶ'],['salute','敬礼','right-hand'],['thumbs-up','サムズアップ','right-hand'],
 ['pray','祈る'],['hand-heart','両手でハート'],['paws','猫の手'],['stretch','背伸び'],
 ['bow','お辞儀'],['crouch','しゃがむ'],['look-back','振り向く'],
 ['finger-heart','指ハート','right-hand'],['claw','がおー'],['shush','しーっ'],
 ['arc-waist','腰に手を当てる'],['arc-brush','髪をかき上げる'],['lean-forward','前傾する'],
 ['float','浮遊'],['fly','飛行'],['land','着地'],
 ['lunge','踏み込む'],['dodge','回避する'],['arc-kick','蹴り上げる'],
 ['gather','魔力をためる'],['cast','詠唱する'],['arc-shield','障壁を展開する'],
 ...Object.keys(arcBook).map(k=>['arc-'+k,arcBook[k][1]])];
const poseGroups=[['すべて'],['日常',1,2,3,19,20,21],['しぐさ',4,5,14,16,17,22,23,24],['ポーズ',6,7,8,13,15,18,25,26,27],['移動',11,12,28,29,30],['戦闘',9,31,32,33],['魔法',10,34,35,36]];
const twoHands=n=>[7,8,15,16,17,18,23,34,35,36,44,45,49].includes(n);
const oneHand=n=>[4,5,6,13,14,22,24,25,26,29,36].includes(n);
const toneSlots=['全体','上の服','下の服','靴','装飾','防具'];
const customized=(v,j)=>!!(v[22]&&(v[42]&(1<<j)));
const fitParts=['upper','lower','feet'];
function fitLabel(v){
 const edited=['上','下','靴'].filter((_,j)=>customized(v,j));
 return ensembles[v[22]][1]+(edited.length?'（'+edited.join('・')+'変更）':'')
}
function swAvailable(m,i){
 if(i===5)return m.slice(12,22).some(v=>v?.startsWith('armor|')||/shield|buckler/.test(v));
 if(customized(m,i-1)||!m[22]||i!==2&&i!==3)return true;
 return !!outfitSetForValue(ensembles[m[22]][0])?.[i===2?'lower':'feet']
}
function swComparable(m){
 const v=m.slice();
 if(v[22])for(let j=0;j<3;j++)if(!customized(v,j))v[5+j]=0;
 for(let j=1;j<=3;j++)if(v[23+j]===v[23]||!swAvailable(v,j))v[23+j]=0;
 if(!swAvailable(v,5))v[28]=0;
 if(v[43]&&v[43]!=='[]')try{v[43]=JSON.stringify(JSON.parse(v[43]).map(({id,...row})=>row))}catch{}
 return v
}
const fxPlaces=[['whole body','全身'],['right hand','右手'],['left hand','左手'],['both hands','両手'],['feet','足元'],['back','背中'],['weapon in the right hand','右手の武器'],['weapon in the left hand','左手の武器']];
const fxTypes=[
 ['','なし','',0],['flames','炎','#ff743e',1],['lightning','雷','#b392ff',6],['ice magic','氷','#a5edff',3],['water magic','水','#48afff',2],['wind magic','風','#8bffe3',0],
 ['light magic','光','#ffe799',5],['dark magic','闇','#9d75e8',0],['glowing magic circle','魔法陣','#9ce7ff',4],['glowing particles','光の粒','#ffedb4',0],['magic aura','オーラ','#90e4ff',0],
 ['shockwave','衝撃波','#ddbdff',4],['curved luminous sword trail','斬撃','#bfeaff',6]
];
const fxKeys=[30,34,38],xKeys=[22,23,29,30];
const blankExtra=()=>[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,'[]'];
const fieldTitle={22:'衣装セット',23:'配色',29:'動作',30:'エフェクト'};
const fxPower=[.8,1,1.3];
const extraCaption=(i,m)=>{
 if(i===22)return fitLabel(m);
 if(i===23)return toneSlots.map((n,j)=>m[j+23]?n+' '+itemColorPalette[m[j+23]][1]:'').filter(Boolean).join('・')||'標準色';
 if(i===29)return stances[m[i]][1];
 return [vistaUI?.summarizeFx(m[43]),fxKeys.filter(j=>m[j]).map(j=>fxTypes[m[j]][1]+'（'+fxPlaces[m[j+1]][1]+'）').join('・')].filter(Boolean).join('・')||'なし'
};
function extraOK(v){
 return v.length===44&&(!vistaUI||vistaUI.canFitFx(v[43]))&&v[42]<8&&(!v[42]||v[22])&&v.slice(22,43).every(i=>Number.isInteger(i)&&i>=0)&&!!ensembles[v[22]]&&v.slice(23,29).every(n=>!!itemColorPalette[n])&&!!stances[v[29]]&&fxKeys.every(j=>fxTypes[v[j]]&&fxPlaces[v[j+1]]&&itemColorPalette[v[j+2]]&&v[j+3]<3)
}



function swIndex(value){return Math.max(0,itemColorPalette.findIndex(x=>x[0]===value))}
function swNative(p){
 const readColor=(f,v)=>swIndex(p.itemColors?.[f]?.[v]?.primary);
 const chosen=item('outfit',asList(p.outfit).at(-1)),row=ensembles.findIndex(a=>a[0]===chosen?.value);
 const data=blankExtra(),native=outfitSetForValue(chosen?.value),pieces=['upper','lower','feet'];
 // A manual change in the normal card takes precedence over the set illustration.
 const matches=native&&pieces.every((f,j)=>{
  const current=asList(p.detail?.[f]).at(-1);
  if(current&&p.atMix?.base===chosen?.value&&p.atMix?.parts?.[f]===current){data[20]|=1<<j;return true}
  if(!native[f])return f==='feet'||!asList(p.detail?.[f]).length;
  return asList(p.detail?.[f]).includes(outfitDetailValue(f,native[f]))||(!p.outfitExpandedFrom&&!asList(p.detail?.[f]).length)
 });
 data[0]=matches&&row>0?row:0;
 if(!data[0])data[20]=0;
 data[1]=data[0]?readColor('outfit',chosen.value):0;
 for(const [j,f]of pieces.entries()){
  let color=readColor(f,asList(p.detail?.[f]).at(-1));
  data[j+2]=color===data[1]?0:color
 }
 if(!data[0]&&data[2]&&data[2]===data[3]&&data[3]===data[4]){data[1]=data[2];data[2]=data[3]=data[4]=0}
 const primary=asList(p.detail?.upper).at(-1);
 data[5]=primary&&p.atTrim?.key===primary?swIndex(p.atTrim.color):0;
 const armor=['armor','weapon'].flatMap(f=>asList(p.detail?.[f]).filter(v=>f==='armor'||/shield|buckler/.test(v)).map(v=>readColor(f,v)));
 data[6]=armor.length&&armor.every(c=>c===armor[0])?armor[0]:0;
 const candidates=paRows(p).filter(a=>!a.weaponAction&&!a.groupId&&!a.use&&!a.target&&!a.aim&&!a.style&&!a.orientation&&stances.some((s,i)=>i&&s[0]===a.action&&(!a.movingPart||s[2]===a.movingPart||oneHand(i)&&['left-hand','right-hand'].includes(a.movingPart))));
 const old=candidates.find(a=>a.id===p.atPose)||candidates.at(-1);
 data[7]=Math.max(0,stances.findIndex(s=>s[0]===old?.action));
 const references=ensembles.map(([val])=>{
  const r=catalog.outfit.find(x=>x.value===val);
  const set=outfitSetForValue(val);
  if(!r||!set||maIsHidden('catalog:outfit',r.id))return null;
  if(Object.entries(set).some(([f,v])=>maIsHidden('detail:'+f,outfitDetailValue(f,v))))return null;
  return r.id
 });
 const fxMap=fxTypes.map(([v])=>{
  for(const field of ['effect','effectAura','effectDisplay'])if(detailOptions[field].options.some(r=>r[0]===v)&&!maIsHidden('detail:'+field,v))return field;
  return ''
 });
 const effects=[],slots=[];
 for(const f of ['effect','effectAura','effectDisplay']){
  for(const v of asList(p.detail?.[f])){
   const n=fxTypes.findIndex(r=>r[0]===v);
   if(n<=0||fxMap[n]!==f)continue;
   const own=p.atFx?.[v],pos=own?.index;
   const index=Number.isInteger(pos)&&pos>=0&&pos<3&&!slots.includes(pos)?pos:[0,1,2].find(j=>!slots.includes(j));
   if(index===undefined)continue;
   const key=8+index*4;
   data[key]=n;
   const source=fxPlaces.findIndex(r=>r[0]===(own?.source||asList(p.detail?.effectSource).at(-1)));
   data[key+1]=source<0?fxTypes[n][3]:source;
   data[key+2]=readColor(f,v);
   const weight=p.itemWeights?.[f]?.[v]??p.effectWeights?.[f]?.[v]??1;
   data[key+3]=weight<.95?0:weight>1.1?2:1;
   slots.push(index);effects.push({v,f,index})
  }
 }
 data[21]=JSON.stringify(p.vfx||[]);return {data,old,chosen,fxMap,references,effects}
}
function swSave(p,v,view,checks,locked){
 const has=i=>checks.some(x=>x.i===i);
 const right=has(12)?v[12]:view.start[12],left=has(13)?v[13]:view.start[13];
 const activeHand=right&&!left?'left-hand':'right-hand';
 const setIndex=v[22],raw=ensembles[setIndex][0],colors=itemColorPalette;
 function paint(field,key,n){
  if(!key)return;
  const store=((p.itemColors??={})[field]??={});
  if(!n){if(store[key]?.secondary)store[key].primary='';else delete store[key];return}
  store[key]={...store[key],primary:colors[n][0],secondary:store[key]?.secondary||''}
 }
 const fields=['upper','lower','feet'];
 if(has(22)){
  p.detail??={};
  delete p.atMix;
  const previous=outfitSetForValue(p.outfitExpandedFrom||view.ext.chosen?.value);
  if(previous)for(const [f,r]of Object.entries(previous)){
   if(p.detail[f])p.detail[f]=asList(p.detail[f]).filter(t=>t!==outfitDetailValue(f,r))
  }
  if(setIndex){
   p.outfit=[view.ext.references[setIndex]];
   for(const field of fields)p.detail[field]=[];
   for(const [f,r]of Object.entries(outfitSetForValue(raw))){
    let key=outfitDetailValue(f,r);
    p.detail[f]=[...asList(p.detail[f]).filter(v=>v!==key),key]
   }
   p.outfitExpandedFrom=raw;if(p.outfitExcluded)delete p.outfitExcluded[raw]
   if(v[42]){
    const parts={};
    for(const [j,f]of fields.entries())if(customized(v,j)){
     const key=view.values[j+5][v[j+5]].key;
     p.detail[f]=[key];parts[f]=key
    }
    p.atMix={base:raw,parts}
   }
  }else{
   p.outfit=[];p.outfitExpandedFrom='';
   for(const [j,f]of fields.entries()){
    const value=view.values[5+j][v[5+j]]?.key;
    if(!value)continue;
    p.detail[f]=[...asList(p.detail[f]).filter(x=>x!==value&&x!==view.slots[5+j]?.key),value]
   }
  }
 }
 const style=has(23)?v:view.start;
 if((has(23)||has(22))&&p.outfitExpandedFrom)paint('outfit',p.outfitExpandedFrom,style[23]);
 fields.forEach((field,i)=>{
  if(!has(23)&&!has(22)&&!has(i+5))return;
  let key=asList(p.detail?.[field]).at(-1);
  if(!locked.has(22)&&!key&&!(has(22)?setIndex:view.start[22])&&has(23)&&(style[23]||style[24+i]||i===0&&style[27])){
   const proposed=view.values[i+5][v[i+5]]?.key;
   if(proposed){(p.detail??={})[field]=[proposed];key=proposed}
  }
  if(key)paint(field,key,style[i+24]||style[23])
 });
 if(has(22)||has(5)||has(23)){
  const primary=asList(p.detail?.upper).at(-1);
  if(primary&&style[27])p.atTrim={key:primary,color:colors[style[27]][0]};else delete p.atTrim
 }
 if(has(23)||checks.some(({i})=>i>=12&&i<22&&/^(?:armor\|)|shield|buckler/.test(v[i]))){
  if(style[28]||view.start[28]!==style[28])for(const field of ['armor','weapon'])for(const key of asList(p.detail?.[field]))if(field==='armor'||/shield|buckler/.test(key))paint(field,key,style[28])
 }
 if(has(29)){
  const n=v[29],old=view.ext.old,[action,,part]=stances[n];
  const keep=paRows(p).filter(a=>a.id!==old?.id);
  if(n){
   const id=old?.id||'pa-'+(globalThis.crypto?.randomUUID?.()||'at-'+Date.now()+'-'+Math.random().toString(36).slice(2));
   const a={id,action};
   if(part)a.movingPart=oneHand(n)?activeHand:part;
   if(old?.weight!==undefined)a.weight=old.weight;
   if(old?.color!==undefined)a.color=old.color;
   keep.push(a);p.atPose=id
  }else delete p.atPose;
  p.poseActions=keep;p.poseActionsVersion=1
 }else if(!locked.has(29)&&(has(12)||has(13))&&p.atPose&&p.atPose===view.ext.old?.id&&oneHand(view.start[29])){
  p.poseActions=paRows(p).map(a=>a.id===p.atPose?{...a,movingPart:activeHand}:a)
 }
 if(has(30)&&!vistaUI?.fitFxLocked(view.id)){
  if(vistaUI&&v[43]!==view.start[43]&&!vistaUI.fitFxLocked(view.id))vistaUI.saveFitFx(p,v[43]);
  p.detail??={};p.atFx??={};
  const dirty=fxKeys.filter(j=>[0,1,2,3].some(t=>view.start[j+t]!==v[j+t]));
  for(const {f,v:key,index}of view.ext.effects)if(dirty.includes(30+4*index)){
   p.detail[f]=asList(p.detail[f]).filter(x=>x!==key);delete p.atFx[key]
  }
  for(const j of dirty){
   const type=v[j];if(!type)continue;
   const f=view.ext.fxMap[type],key=fxTypes[type][0];
   p.detail[f]=[...new Set([...asList(p.detail[f]),key])];
   p.atFx[key]={source:fxPlaces[v[j+1]][0],index:(j-30)/4};
   paint(f,key,v[j+2]);((p.itemWeights??={})[f]??={})[key]=fxPower[v[j+3]]
  }
  if(!Object.keys(p.atFx).length)delete p.atFx
 }
}


let cached;function art(){if(cached)return cached;

// The same vector parts are used on the model and in the option tiles.
const path=(d,f='none',s='none',w=1,o=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" opacity="'+o+'"/>',
 line=(d,s,w=1,o=1)=>path(d,'none',s,w,o),
 oval=(x,y,rx,ry,f,o=1,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" opacity="'+o+'" stroke="'+s+'" stroke-width="'+w+'"/>',
 group=(t,items,o=1)=>'<g transform="'+t+'" opacity="'+o+'">'+items+'</g>',
 move=(x,y,items)=>group('translate('+x+' '+y+')',items), flip=s=>group('scale(-1 1)',s), pair=s=>s+flip(s),
 use=(id,t='')=>'<use href="#'+id+'"'+(t?' transform="'+t+'"':'')+'/>',
 paint=id=>'url(#'+id+')', repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
 grad=(id,colors,horizontal=false)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(horizontal?'1':'0')+'" y2="'+(horizontal?'0':'1')+'">'+colors.map((v,i)=>'<stop offset="'+(Array.isArray(v)?v[0]:i/(colors.length-1))+'" stop-color="'+(Array.isArray(v)?v[1]:v)+'"/>').join('')+'</linearGradient>',
 halo=(id,c,o)=>'<radialGradient id="'+id+'"><stop stop-color="'+c+'" stop-opacity="'+o+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>',
 gleam=(x,y,r,color='#fff')=>move(x,y,group('scale('+r+')',path('M0 -1Q.09 -.08 .76 0Q.09 .08 0 1Q-.1 .08 -.76 0Q-.1 -.08 0 -1',color)));
const hairColors=[ // label, keyline, underlayer, mid shadow, local, light, glint
 ['シルバー','#474663','#65698f','#989fc7','#ced6ed','#eef3ff','#fff'],
 ['黒','#141425','#19192d','#282945','#383b57','#525571','#999fc5'],
 ['ダークブラウン','#331d31','#462533','#653d42','#86564e','#a87262','#f2b196'],
 ['マロン','#492437','#713740','#a65a4f','#c97c62','#e69d74','#ffe0a2'],
 ['ブロンド','#754450','#ac694f','#d39a62','#f6cf87','#ffedae','#fffbea'],
 ['ホワイト','#66607c','#908ba9','#c3bede','#edeafa','#fffffc','#fff'],
 ['ピンク','#723854','#a54c77','#d97998','#f7acbf','#ffd8e2','#fff1e7'],
 ['ラベンダー','#4b306f','#6c529a','#9880cc','#bca6ef','#dfd3ff','#fff0fd'],
 ['ミント','#245260','#30677c','#50a5aa','#88d7c9','#c5f4e0','#fbfff3'],
 ['ブルー','#1f3565','#284581','#437aba','#6ca5e1','#a5d7ff','#f3f7ff'],
 ['ワインレッド','#38142d','#631932','#982941','#c54857','#e47078','#ffb39d'],
 ['ネイビー','#18132e','#221f48','#37346f','#484d89','#676da8','#b1b8ef']
];
const irisColors=[
 ['アクア','#13365a','#116b85','#14b4bd','#abfff2'],
 ['ブルー','#182967','#1d55b4','#479aff','#abecff'],
 ['グリーン','#143c48','#14735f','#4fc38c','#dbffa6'],
 ['バイオレット','#341a69','#6133a0','#a373e8','#f5caff'],
 ['ローズ','#5a164d','#ab3068','#ef5792','#ffd5d9'],
 ['琥珀','#662035','#aa4a24','#ef9419','#fff49b'],
 ['ブラウン','#381526','#71362b','#ac5d41','#ffd38a'],
 ['グレー','#232139','#444a64','#8292b4','#e2f4ff']
];
// The swatches use real catalogue tags. Highlights and outline are derived from the pigment.
function tint(hex,ref,a){
 const c=parseInt(hex.slice(1),16),d=parseInt(ref.slice(1),16);
 return '#'+[16,8,0].map(s=>Math.round((c>>s&255)*(1-a)+(d>>s&255)*a).toString(16).padStart(2,'0')).join('');
}
const hKeys=['silver','black','dark brown','chestnut','blonde','white','pink','lavender','mint green','blue','crimson','navy blue'];
const eKeys=['turquoise','blue','green','purple','pink','amber','brown','gray'];
for(const str of ['赤髪|red|c73646','緑髪|green|3b966d','紫髪|purple|7953ac','漆黒の髪|jet black|212033','茶髪|brown|8c5941','アッシュブラウン|ash brown|89756b','プラチナブロンド|platinum blonde|f7ebc8','ハニーブロンド|honey blonde|e9b94f','オーバーン|auburn|a04831','グレーヘア|gray|90959d','オレンジ髪|orange|ff8b46','ターコイズ髪|turquoise|32c6c4','水色髪|light blue|9bdeff','ローズピンク髪|rose pink|e8709e','金色の髪|golden|ffc62e','淡いピンク髪|pastel pink|ffcbde','淡い青髪|pastel blue|bfcfff','淡い紫髪|pastel purple|e4cdff','濃い紫髪|deep purple|513078','アイスブルー|icy blue|d0f4ff','クリーム色の髪|cream-colored|ffedbc','白金色の髪|white-blonde|fbf5df','青銀髪|blue-tinted silver|b1c9eb','青紫髪|deep indigo-violet|3e3785','緋色の髪|vivid scarlet|ed2833','ティール|teal|13837f','濃い赤紫|dark reddish purple|883468','マゼンタ|magenta|dd3897','明るい茶色|light brown|bf8f65','濃い青|dark blue|284080']){
 const [n,v,c]=str.split('|'),h='#'+c;hKeys.push(v);
 hairColors.push([n,tint(h,'#171123',.74),tint(h,'#261f48',.59),tint(h,'#35294e',.33),h,tint(h,'#fffaff',.38),tint(h,'#fff8ef',.77)])
}
for(const str of ['黒|black|353348','赤|red|c22949','金|golden|edae13','水色|light blue|47b3ff','濃い茶|dark brown|6d4035','薄茶|light brown|c48651','ヘーゼル|hazel|9a9d48','深い青|deep blue|3148ad','エメラルド|emerald green|00c18f','オレンジ|orange|fa8032','銀|silver|abbada','薄紫|lavender|ac83f5','赤褐色|reddish brown|a44c36']){
 const [n,v,c]=str.split('|'),h='#'+c;eKeys.push(v);
 irisColors.push([n,tint(h,'#140c2d',.72),tint(h,'#1f1946',.41),h,tint(h,'#ffffcf',.76)])
}

const H='var(--h)',D='var(--d)',M='var(--m)',L='var(--l)',G='var(--g)',I='var(--i)',B='var(--blend)',V='var(--under)';
const baseColors=(hi,ei)=>{const h=hairColors[hi],e=irisColors[ei];return '--i:'+h[1]+';--d:'+h[2]+';--m:'+h[3]+';--h:'+h[4]+';--l:'+h[5]+';--g:'+h[6]+';--blend:url(#hb'+hi+');--under:url(#hu'+hi+');--iris:url(#ec'+ei+');--ed:'+e[1]+';--em:'+e[2]+';--el:'+e[4]+';--ea:'+e[3]+';'};
const skin='#ffebe1',edge='#aa6268',skinShade='#f3b8ae',lash='#302033',ink='#35304e',gold='#edbd74';
const dress=(d,c,s=ink,w=1.65)=>path(d,c,s,w);
const faceEdge='M0 52C-55 52 -81 86 -75 136L-70 166C-68 179 -65 185 -58 191Q-39 209 -9 224Q0 228 9 224Q39 209 58 191Q67 182 70 166L75 136C81 86 55 52 0 52Z';
let defs=grad('sk',['#ffe0d2','#fff1e8','#fff4e9','#ffe0d1'],true)+grad('face',['#f6b6b1',[.45,'#ffebdf'],[.68,'#fff1e6'],'#ffe9dd'])+
 halo('rouge','#ff7d8c',.54)+halo('lip','#e05e71',.35)+halo('glow','#fff9e9',.85)+grad('skinL',['#ce888b','#f2b6a8','#ffddc9','#ffecdb','#fbd0c4'],true)+
 grad('whiteEye',['#a697ae',[.38,'#f2eef5'],'#fffdf7'])+grad('metal',['#8b5339','#f8cc75','#fff0ac','#c47a45','#ffe897'],true)+
 grad('aqua',['#064468','#167c90','#24c5c1','#93ffdc'])+
 hairColors.map((h,i)=>grad('hb'+i,[h[3],[.22,h[5]],[.48,h[4]],[.78,h[3]],h[4]])+grad('hu'+i,[h[2],[.34,h[3]],[.64,h[2]],h[3]])).join('')+
 irisColors.map((e,i)=>grad('ec'+i,[e[1],[.38,e[2]],[.76,e[3]],e[4]])).join('')+
 '<clipPath id="facemask">'+path(faceEdge,'white')+'</clipPath>';
const pieces=Object.create(null);
function def(n,s){pieces[n]='<g id="'+n+'">'+s+'</g>'}
function jewel(x,y,k=1){
 return move(x,y,group('scale('+k+')',dress('M0 -14L10 -3 8 7 0 15 -8 7 -10 -3Z',paint('metal'),'#573641',1)+
 dress('M0 -10L7 -2 5 6 0 11 -5 6 -7 -2Z',paint('aqua'),'#fff2a8',1.1)+path('M-6 -2L0 -9 0 1 -3 6Z','#b4fff9','none',0,.58)+line('M-2 8L0 2 6 -2','#cfffee',.8)+gleam(-2,-5,3)))
}
def('skinface',pair(dress('M65 148Q78 128 84 141Q89 154 76 174Q66 184 60 170Z','#ffd7c9',edge,1.4)+path('M73 158Q84 143 80 155Q80 159 73 167','#eb9797'))+
 dress(faceEdge,paint('face'),'#9e515f',1.65)+
 path('M-64 179Q-60 190 -26 211Q0 227 15 220L8 224Q0 228 -9 224Q-48 204 -60 190Z','#f8b5aa')+
 pair(oval(49,169,26,14,paint('rouge'),.58)+line('M41 169l-2 3m7 -4 -2 4m7 -4 -2 4m7 -5 -2 4','#ec8090',.72,.66)+oval(53,165,2,.87,'white',.87))+
 oval(2,177,9,7,paint('rouge'),.4)+path('M1 166Q1 174 -2.7 175L1 178L-.1 175Z','#d27770')+oval(-.2,172.5,1.27,.85,'#fff')+
 line('M-3 203Q0 204 4 202.5','#f6b3a2',1.05)+oval(0,198,13,4.4,paint('lip'),.44));
const expressions=['微笑み','真顔','笑顔','ウインク','照れ','怒り','悲しみ','驚き'];
function eye(n,right){
 const shut=n===2||(n===3&&right);
 const angry=n===5,sad=n===6,surprise=n===7,soft=n===0||n===4||n===3;
 const brow=angry?'M12 128Q31 121 42 114Q50 110 58 113Q49 111 40 118Q23 129 12 131Z':sad||n===4?'M14 114Q34 123 54 122L59 124Q30 127 16 118Z':surprise?'M15 113Q35 99 57 111Q37 102 17 116Z':shut?'M13 124Q34 109 57 120Q33 113 16 126Z':'M14 122Q37 110 57 120Q37 114 17 125Z';
 let a=path(brow,I,lash,.58,.91);
 if(shut)return a+line('M16 145Q33 125 53 137','#b96470',1.35)+path('M12 155Q30 125 55 142L62 139L57 145L65 145L58 149L58 153Q40 136 12 155Z',lash)+line('M43 156L53 154','#d37d7a',1.1);
 let top=angry?'M12 145Q30 136 57 132':sad?'M12 145Q25 124 48 137L57 144':surprise?'M12 147Q19 120 48 129L57 140':soft?'M12 148C18 134 40 127 56 140':'M12 147Q24 126 55 137';
 let socket=top+'Q54 162 37 162Q20 162 12 '+(angry||sad?145:147)+'Z';
 const lid=angry?'M11 146Q33 131 56 128L64 123L60 130L67 128Q61 134 56 134Q27 139 11 146Z':sad?'M11 147Q24 118 55 139L61 138L58 142L64 143L55 147Q27 125 11 147Z':surprise?'M11 149Q15 119 43 124Q52 126 55 133L61 130L58 135L64 134L57 143C54 128 21 119 11 149Z':soft?'M11 149C17 132 37 124 54 135Q60 136 64 130L59 138L66 136Q62 141 57 142L56 148C52 131 24 130 11 149Z':'M11 148Q23 123 53 133L63 129L59 135L65 134Q62 138 56 140L55 146Q51 129 29 135Q18 139 11 148Z';
 const mask='socket'+n;
 if(!right&&!defs.includes('id="'+mask+'"'))defs+='<clipPath id="'+mask+'">'+path(socket,'white')+'</clipPath>';
 a+=path(socket,paint('whiteEye'))+'<g clip-path="url(#'+mask+')">';
 let pupil=oval(0,0,13.35,16.35,'var(--iris)',1,'var(--ed)',1.5)+
 path('M-13 -2Q-6 2 -3 0Q3 -3 13 1L10 -16 -12 -15Z','var(--ed)','none',0,.73)+
 oval(-.3,0,5.7,9.8,'var(--ed)')+oval(-.2,-1,3.75,6.9,'#181529',.78)+
 path('M-11 3Q-7 12 0 10Q9 9 11 3Q8 16 0 15Q-10 14 -11 3Z','var(--el)','none',1,.57)+
 line('M-9 4l2 3m-1 2 2 1m3 1 1 2m4 -2 -1 3m3 -4 2 1m2 -4 2 -2','var(--el)',.97,.95)+
 oval(-7,-5,4,3.15,'#fff',.99)+oval(-8,-5.3,2,1.2,'white')+oval(6,-1,1.25,1.6,'#edfaff')+oval(6.9,7.5,2.4,1.52,'#fff',.94)+gleam(-4.7,6.2,2.5,'#fff6be')+oval(-3,-11,3.1,1.45,'#cb9abb',.48);
 let px=34+(right?-1:1),py=surprise?146:angry?145:sad?148:147;
 a+=move(px,py,group((right?'scale(-1 1) ':'')+(surprise?'scale(.79)':''),pupil))+'</g>';
 a+=path(lid,lash)+line(angry?'M17 137L48 125':sad?'M17 134Q28 121 48 132':surprise?'M17 129Q33 112 51 124':'M17 135Q33 121 50 130','#ac5d69',1.06,.87)+
 path(angry?'M54 132L54 125 50 131Z':'M52 136L53 130 49 134Z',lash)+
 line('M50 158L54 155M54 154l2 .7M44 160.5l3 -.6','#914858',1.1)+path('M25 160Q36 164 45 160Q39 165 25 160','#bf797b');
 if(sad)a+=oval(49,160,6,2.5,'#c2eefa',.84)+oval(49,159,3,1,'#fff')+path('M55 166Q61 174 55 174Q49 174 55 166Z','#eafcff','#9db9d2',.65);
 return !right?a.replaceAll('var(--iris)','var(--eye2,var(--iris))').replaceAll('var(--el)','var(--glint2,var(--el))'):a;
}
const mouths=[
 'M-14 192Q-4 197 0 196Q6 196 14 191',
 'M-9 195Q0 193 9 195',
 'M-16 189Q0 195 16 189Q12 205 0 206Q-12 205 -16 189Z',
 'M-13 193Q1 201 14 190Q5 204 -3 202Q-9 200 -13 193Z',
 'M-9 195Q-6 197 -2 195Q0 193 3 195Q6 197 10 194',
 'M-13 196Q0 190 13 196',
 'M-12 198Q-5 193 0 194Q7 194 12 198',
 'M-5 195Q-5 188 0 188Q6 188 6 195Q6 202 0 202Q-5 202 -5 195Z'];
expressions.forEach((_,i)=>{
 let paintM=[2,3,7].includes(i);
 def('face'+i,(i===4?oval(0,169,73,17,paint('rouge'),.62)+pair(oval(43,172,27,15,paint('rouge'))+line('M23 170l-2 4m10 -5 -3 6m9 -5 -3 6m10 -5 -3 6','#e37282',.95)):'')+flip(eye(i,false))+eye(i,true)+path(mouths[i],paintM?'#a74056':'none','#963f50',1.68)+
 (i===2?path('M-11 198Q0 193 11 198Q0 212 -11 198','#ff9696')+path('M-14 190Q0 194.5 14 190L12 193Q0 196 -12 193Z','#fff9f0'):i===3?path('M-9 197Q-2 198 6 197Q-1 205 -9 197','#ff9994'):i===7?oval(0,198,3.6,2.3,'#ff9b93'):line('M-4 199Q0 200 3 199','#fff',1.2)));
});


const hairCut=(d,c=B,w=1.56)=>path(d,c,I,w),
strand=(d,c=M,w=.92,o=.87)=>line(d,c,w,o),shine=(d,o=.83)=>path(d,G,'none',0,o);
const skull=hairCut('M-78 186C-100 146 -94 86 -66 60Q-37 34 0 35Q44 33 72 68Q104 112 76 183L57 231H-59Z',V);
def('skull',skull);
const wavy=hairCut('M13 59Q91 36 91 151C90 223 171 236 147 324C137 378 231 405 173 482Q166 500 173 513Q157 507 158 482Q145 531 105 535Q145 509 123 459C130 496 89 522 59 495Q104 491 58 440L35 408 0 385 -1 130Z',V)
 +hairCut('M55 82C108 103 69 195 130 243C196 305 127 351 185 407Q211 433 198 470Q200 427 158 404C85 348 149 309 91 253Q40 199 55 82Z')
 +path('M95 216C121 260 172 247 152 345Q141 295 127 289L132 304Q123 273 111 269Z',M)
 +hairCut('M60 136Q70 235 117 267C153 298 117 340 143 377C173 422 222 453 155 506Q182 455 150 439C149 457 143 477 128 484C152 403 73 392 94 315Q100 282 50 251Z',B)
 +path('M111 270Q151 292 129 352Q112 395 166 427Q128 413 114 393Q126 423 158 432Q189 446 163 495C185 438 107 443 105 361C102 324 132 297 111 270Z',M)
 +strand('M124 237Q178 281 157 335M137 371C151 414 224 439 162 501M105 244C142 298 107 331 118 364M119 393Q141 428 126 471',I,1.05,.68)
 +strand('M88 167Q98 224 132 245Q163 274 157 311M134 330Q124 374 158 401C192 433 191 456 184 471',L,2.2)
 +strand('M166 355Q165 376 193 403Q227 442 192 479M122 229C204 299 130 321 187 380',I,1.2)
 +shine('M145 275L158 282 153 282 158 296 152 290 149 295ZM127 360L137 353 139 361 133 360 134 368Z',.54);
const bob=hairCut('M5 49Q97 34 92 157C88 193 127 231 57 258L37 261Q60 242 61 213Q46 256 8 258L-4 208Z',V)+
 hairCut('M46 64Q98 71 90 155C90 188 125 243 54 258Q77 237 73 196L70 211Q53 177 46 64Z')+
 path('M89 151Q87 218 81 228L76 213Q74 246 58 255Q106 244 96 203Z',M)+
 strand('M88 154Q105 237 66 253M96 168C100 194 112 224 92 240',I)+strand('M80 154Q95 201 84 225',L,2.6);
const shortBack=hairCut('M6 51Q82 39 88 116Q93 161 103 172L87 164Q91 187 80 203L79 185L68 216L60 202L43 219L43 198L21 220L-3 205Z',V)
 +hairCut('M51 64Q89 70 91 122Q90 153 99 160L89 157 92 173Q68 159 62 139Z')+
 strand('M83 128Q83 190 72 195M89 151Q102 152 103 168',M);
const straightHair=hairCut('M-3 66Q90 20 91 146C88 309 128 350 127 477L135 520L116 500 119 531L100 515 90 532L75 512 67 528L59 521L31 550L-2 552Z',V)+
 hairCut('M60 118Q74 321 94 382Q114 445 119 515L124 477 139 503Q128 399 112 346Q97 283 90 121Z')+
 path('M89 185Q102 349 115 397L124 462L110 430Q100 335 89 325Z',M)+strand('M88 159Q84 244 131 448Q136 485 145 497M84 195L106 359L117 495',I,1,.67)+strand('M92 202Q98 310 115 355',L,1.85);
const tail=hairCut('M52 86C75 18 144 34 159 102Q165 121 164 183C166 262 229 285 213 368Q207 410 210 424Q189 404 198 366Q202 395 176 449C146 491 195 514 208 491Q183 542 148 490C126 461 157 391 138 357Q111 393 130 427C50 375 135 287 92 188Q65 131 52 86Z',V)+
 hairCut('M64 80Q108 3 149 86C174 133 134 200 195 286Q227 334 201 402Q204 373 198 358C191 416 150 452 173 490Q142 472 153 423C174 372 126 300 128 241C112 291 91 310 118 358Q72 335 104 202Q125 109 64 80Z')+
 path('M95 58Q148 77 128 152C120 217 139 228 113 285Q130 219 112 171Q125 104 95 58M159 213C164 309 231 293 195 369Q199 327 182 324L175 294L175 319Q139 257 159 213M144 292Q193 377 162 443L166 402L159 397Z',M)+
 path('M134 70Q164 126 145 146L142 135L135 157Q151 105 134 70M146 206Q148 260 180 285Q161 247 146 206',L)+
 strand('M103 54C166 58 144 185 157 212M122 168C104 230 84 288 103 325M138 209C99 293 214 329 169 450M141 136C118 258 233 314 181 407',I,1,.64)+
 strand('M144 87C203 144 128 199 208 277Q250 332 219 391M126 165Q115 215 102 245Q55 330 115 393M180 429Q145 490 195 496',I,1.23)+
 strand('M116 57Q144 61 158 116M158 186Q168 242 198 277M183 357Q198 385 170 428',G,1.68,.86)+
 shine('M116 87Q126 76 151 76L157 90 148 86 152 93 139 90 130 96 127 90 119 94ZM167 252L159 248 151 253 156 263 159 258 168 264Z',.68);
const bow=move(87,88,group('rotate(-22)',dress('M-5 0Q-1 -27 31 -25Q37 -11 18 1Q43 17 37 33Q2 25 -5 0','#303355')+path('M-2 0Q15 -18 29 -22Q30 -5 7 1Q22 4 33 26Q12 23 -2 0','#505483')+line('M27 -23L25 -12L16 -7M27 15L32 28 24 25',gold,1.3)+jewel(0,0,.77)));
const bun=move(18,2,hairCut('M-46 62C-80 -2 -2 -11 29 17C57 41 36 76 12 77Z')+
 path('M-42 27Q-18 -2 21 27Q-4 5 -35 36L-20 31 -36 55 -43 44Z',L)+path('M-40 38Q-15 12 22 27Q-20 4 -40 38M-18 57Q50 16 34 60L11 70Z',M)+
 strand('M-40 30Q-14 1 26 25M-27 43Q14 6 37 45M-47 50C-76 9 -10 -18 20 9M-33 38Q-15 59 28 54',I,1,.77)+shine('M-31 16Q-20 9 5 12L-3 19 -9 16 -17 22 -19 16 -32 23Z')+line('M-47 50Q-6 33 35 63',ink,8)+line('M-47 50Q-6 33 35 63',gold,2.4));
const middle=hairCut('M-1 45Q89 26 90 132C86 201 116 218 108 283Q128 321 154 295Q142 342 102 321Q123 348 141 334Q112 358 72 328L41 349L-2 359Z',V)+
 hairCut('M59 107C105 97 72 150 105 229Q122 250 109 296Q127 318 148 288Q145 335 106 313Q112 332 127 339Q92 344 80 297L70 319Q41 243 59 107Z')+
 path('M83 144Q72 244 93 268L96 257Q91 321 126 338Q88 337 82 291L74 308Z',M)+strand('M96 210Q130 253 105 292Q96 310 139 329M84 208Q105 271 96 302Q104 328 132 341M95 191Q135 269 123 297',I,1,.8)+strand('M89 195Q116 238 105 272',L,2);
def('back0',pair(wavy));def('back1',pair(bob));def('back2',pair(shortBack));
def('back3',pair(straightHair));def('back4',pair(shortBack)+group('translate(-14 -15) rotate(-8 80 70) scale(.99 .94)',tail));
def('back5',pair(group('translate(20 13) scale(.88 .91)',tail)));
def('back6',pair(shortBack)+hairCut('M22 124Q110 118 94 197Q79 251 127 270L83 293 42 263Z',V));
def('back7',pair(shortBack)+bun);def('back8',pair(group('translate(0 12) scale(.92 .94)',wavy)+group('translate(-23 -4) scale(.81 .73)',tail)));def('back9',pair(middle));
const plait=()=>{
 let s=hairCut('M85 199C69 259 122 283 132 329Q147 396 102 464C109 490 120 516 95 546L94 525Q77 545 80 557Q61 523 82 469Q125 390 90 332C71 287 53 286 85 199Z',V);
 s+=hairCut('M93 471Q111 488 118 507Q121 530 98 540Q108 523 98 515L86 547Q68 527 88 478Z')+strand('M92 476Q82 512 88 534M95 480Q119 507 107 524',I);
 for(let i=12;i>=0;i--){
  let y=249+18.3*i,x=91+34*Math.sin(i*.255),k=1.1-.036*i;
  s+=move(x,y,group('rotate('+(i<5?-18:i<8?0:18)+') scale('+((i%2?-1:1)*k)+' '+k+')',
   hairCut('M-19 -11Q6 -7 17 5Q27 26 -5 38C12 20 -36 18 -19 -11Z',H)+path('M-18 -8Q3 1 7 17Q-9 11 -10 18Q6 22 -5 38Q31 22 14 3Z',M)+strand('M-17 2Q10 6 7 29',I,.85)+shine('M-13 -3L-7 7 -12 5 -6 13 -15 8Z')));
 }
 return s+move(88,471,group('rotate(20)',dress('M0 0Q-22 -15 -28 -9L-24 10Q-11 12 0 4Q18 20 26 10L26 -6Q19 -12 0 0','#353958')+jewel(0,0,.72)))
};
const sideWave=hairCut('M67 110Q90 115 85 161Q85 189 69 223C46 272 130 277 107 337C98 371 76 382 86 421C96 453 109 477 74 489Q94 476 81 451Q48 406 67 360Q84 321 64 300C9 253 69 203 67 110Z')+
 path('M69 159Q77 175 57 230Q44 261 79 290L66 267Q105 291 98 316Q110 292 77 263Q57 244 69 206L64 230Q85 199 76 142Z',M)+
 path('M83 358Q52 411 91 456L88 441Q71 402 101 350L85 367Z',M)+
 strand('M75 142C88 212 22 230 81 280C137 331 44 363 95 449M72 196Q34 257 82 307Q95 331 71 381',I,1.02,.79)+
 strand('M60 217C10 309 143 292 83 386Q65 422 103 461Q110 492 81 503M90 296Q146 362 103 394',I,1.15,.82)+
 strand('M73 133Q87 162 67 211M90 293C124 334 61 368 81 417',L,3.65)+shine('M65 214L75 206 70 221 65 217 59 227 55 219Z');
const sideShort=hairCut('M73 73Q98 124 72 190L70 166 60 204Q57 184 66 147Q74 111 56 93Z')+path('M67 111Q80 147 62 189Q74 168 81 130Z',M)+strand('M73 99Q85 147 66 185',I,1);
const sideBob=hairCut('M71 92Q109 131 78 200Q67 232 47 242Q64 212 61 183L56 211Q48 187 66 129Z')+path('M67 125Q54 181 59 195L65 179 57 230Q68 216 76 179L75 147Z',M)+strand('M64 196Q80 164 76 117M71 164Q71 238 39 246',I,.9)+strand('M76 124Q85 146 73 193',L,2.6);
const slim=hairCut('M76 94Q92 151 69 196Q50 227 71 268Q77 289 60 314Q66 282 54 258C39 220 68 188 65 123Z')+
 path('M62 193Q37 239 63 273Q50 242 63 213Q70 203 73 180Z',M)+strand('M72 138Q74 184 53 214Q46 230 63 260Q90 293 53 320',I,1)+strand('M76 115Q87 149 63 204',L,2);
const longSide=hairCut('M55 88Q97 80 84 165C62 241 103 372 72 454L71 426 57 465Q72 361 60 300Q48 250 63 163Z')+path('M66 165Q43 244 74 345L68 277 73 299Q63 229 79 190Z',M)+strand('M65 119C75 220 45 208 67 327Q76 387 61 448M85 171Q61 222 94 331Q107 391 88 432',I,1)+strand('M78 171Q62 252 80 330',L,2.8);
const outside=hairCut('M67 97Q100 123 74 182Q50 251 88 296Q103 316 120 303Q99 335 71 305Q78 322 96 329Q45 326 54 237Q60 193 67 97Z')+path('M61 166Q36 307 91 325Q48 280 62 231L76 205Z',M)+strand('M72 135Q20 332 118 321M60 199Q36 296 85 334',I,1)+strand('M76 145Q59 196 62 236',L,2.5);
[ pair(sideWave),pair(sideBob),pair(sideShort),pair(longSide),bow+pair(slim),pair(bow+slim),plait()+flip(slim)+sideShort,pair(slim),pair(group('translate(-11 12) scale(.91)',bow)+group('scale(.95 .77)',sideWave)),pair(outside) ].forEach((s,i)=>def('front'+i,s));


// Fringe is independent of the length, sides and back.
const dome='M-83 156C-105 92 -65 31 -6 36Q14 33 36 42C86 60 102 107 82 162';
const bangs=[
 'Q72 153 66 127Q34 112 27 81Q24 110 -6 123Q9 108 11 96Q-15 128 -52 132Q-35 123 -32 118Q-52 129 -68 128Q-70 149 -83 156Z',
 'Q72 152 65 126L51 126 49 110 47 126L34 125 30 105 30 124 9 122 5 108 5 122 -6 122 -8 107 -12 122 -35 125 -38 113 -38 125 -56 127 -61 110 -62 128 -69 128Q-75 158 -83 156Z',
 'Q75 160 65 124L50 130Q41 104 40 88Q40 113 43 127L34 125Q27 110 29 90Q16 107 28 129L22 129Q13 114 18 95Q6 110 15 130L5 128Q-3 118 5 89Q-9 104 -3 132L-15 130Q-21 106 -8 87Q-34 108 -24 129L-32 130Q-40 111 -28 95Q-42 102 -45 134L-54 132 -52 115 -61 136 -68 130Q-77 151 -83 156Z',
 'Q77 157 68 129Q50 122 42 104L49 119Q10 104 0 76Q-10 108 -47 120Q-35 107 -35 103Q-47 122 -68 131Q-71 145 -83 156Z',
 'Q69 132 66 109L65 136Q41 105 46 76Q37 111 -4 141L11 123Q-11 163 -57 184Q-31 160 -29 153L-66 177Q-63 170 -61 163L-72 179Z'
];
const strandSets=[
 ['M-27 46Q-75 75 -77 128M1 44Q-32 50 -58 91M23 52Q-7 56 -30 108Q-43 125 -63 127M25 63Q-18 86 -23 111M26 66Q27 109 -44 131M29 61Q31 104 61 120M47 57Q80 85 76 141','M-65 112Q-45 53 10 48Q-20 50 -41 90L-45 82ZM-36 115Q-15 90 1 82L-13 96L-12 94L-23 112Q-10 110 3 94Q-7 119 -36 115ZM40 60Q74 84 74 128L62 111Q60 84 40 60','M-64 123Q-43 91 -26 86Q-46 92 -50 118ZM-16 116Q-8 114 13 89L9 105ZM26 65Q24 109 58 123L42 108Q32 97 26 65Z'],
 ['M-45 64Q-73 95 -66 126M-28 50Q-58 76 -53 121M-10 50Q-38 74 -32 119M5 54Q-11 79 -5 113M10 61Q24 94 20 119M25 61Q44 80 43 118M41 63Q75 93 60 124M-20 75Q-27 108 -19 121','M-60 110Q-57 70 -23 55Q-43 73 -48 103L-50 95ZM-29 97Q-21 57 -3 54Q-22 76 -23 108ZM12 52Q40 76 36 106L31 99ZM46 63Q77 95 72 115L63 96Z','M-42 81Q-53 113 -48 127L-42 126ZM-14 86L-23 115L-19 123ZM23 82Q28 101 24 123L29 123ZM52 87Q58 97 55 126L61 126Z'],
 ['M-34 50Q-73 81 -69 132M-14 47Q-42 63 -55 119M-5 55Q-33 75 -34 107M18 48Q-10 69 -9 122M17 62Q5 79 9 107M26 62Q17 74 24 111M32 56Q39 78 34 92M39 61Q57 76 51 124M53 64Q70 83 69 117','M-64 120Q-58 76 -33 62L-49 87L-49 81ZM-46 98Q-36 60 -6 51Q-21 60 -42 103ZM23 46Q65 71 66 119L46 75Z','M-68 124Q-71 89 -44 73L-57 92L-59 116ZM-42 109Q-33 92 -19 86L-35 112ZM40 77L46 123L50 125ZM7 101Q10 112 13 126L8 120Z'],
 ['M-40 55Q-75 75 -78 129M-2 46Q-42 46 -56 99Q-62 117 -68 128M-3 56Q-31 69 -38 104M0 65Q-12 98 -44 116M3 56Q13 98 40 112M5 45Q38 49 54 104Q55 113 64 122M39 61Q75 70 82 121','M-70 117Q-56 51 -7 49Q-41 60 -49 93L-53 90ZM-30 101Q-23 81 -7 68Q-17 88 -30 101M13 56Q51 73 48 108L42 96 41 100Z','M-66 115Q-45 104 -32 72Q-45 116 -66 125ZM0 69Q-6 95 -34 110L-9 87ZM14 68Q15 86 42 112Q23 106 14 68M62 82Q59 114 77 141L77 122Z'],
 ['M-69 151Q-70 58 5 47M-63 162Q-39 138 -20 96Q-8 73 25 60M40 54Q19 61 -7 123Q-20 158 -55 177M43 61Q18 119 0 133M52 63Q46 84 68 116M59 67Q82 97 74 132','M-65 126Q-58 56 21 47L-23 70 -16 61Q-50 82 -65 126ZM-36 125Q-10 70 24 60Q-4 74 -19 119L-21 109Z','M-65 162Q-51 106 -12 87Q-45 118 -65 162M-39 159Q-14 136 10 97Q-7 133 -39 159M46 72L59 117L50 107Z']
];
bangs.forEach((end,i)=>{
 let d=dome+end,st=strandSets[i];
 let lock=hairCut(d,B,1.4)+path(st[1],L,'none',0,.65)+path(st[2],M,'none',0,.85)+strand(st[0],I,.88,.49);
 let sheen=shine('M-83 104Q-66 75 -33 72L-42 80Q-26 73 -13 76L-19 82L-15 84Q-36 82 -48 95L-50 87L-62 93L-61 89L-73 101L-71 95Z',.83)+shine('M30 75Q58 75 81 102L68 96L71 103L55 89L58 95L44 83L43 89Z',.53)+
 strand('M-71 82Q-43 42 -5 41M11 39Q46 43 61 65',G,1.8,.8)+
 path('M-83 116Q-84 75 -57 63Q-70 75 -75 100L-78 97ZM75 89L77 79Q94 113 83 145Z',M,'none',0,.67)+
 strand('M-88 123Q-100 92 -73 67M-38 47Q-23 26 9 37M-25 41Q9 30 37 41M46 46Q85 62 93 108',I,1.15,.78);
 def('bang'+i,'<g clip-path="url(#facemask)">'+move(0,5,path(d,'#d7828a','none',1,.32))+'</g>'+lock+sheen+
 (i===2?strand('M-19 93Q-26 108 -19 131M1 93Q-7 124 2 135M30 89Q26 113 35 136M-49 96Q-62 112 -61 134',I,1,.82):'')+
 (i===0?strand('M26 66Q12 113 -23 131M7 66Q-48 114 -28 143M47 95Q57 128 69 133',I,1,.8):''));
});
def('earrings',pair(oval(73,174,2.7,2.7,'#ffecad',1,'#87534b',.9)+line('M73 176v9',gold,1.3)+jewel(73,191,.55)));
def('neck',dress('M-24 194Q-20 245 -38 250L-96 273L-72 324L0 360L72 324L96 273L38 250Q20 245 24 194Z',paint('sk'),edge,1.3)+path('M-25 207L-24 239Q-3 251 29 233L21 202Z','#dc928e')+path('M-31 248Q-7 262 14 248Q1 259 -7 263L-37 256Z',skinShade)+pair(line('M14 285Q26 278 57 277','#e4a198',1.7)));


// Figure and garment layers. Each waist, wrist and ankle has a common attachment point.
defs+=grad('porcelain',['#adaccd','#efeffb','#fffcff','#f2f1fc','#babdd8'],true)+
 grad('slate',['#202039','#43446a','#31304d','#444761','#22243e'],true)+
 grad('wine',['#4b203b','#9c3957','#b85069','#752640'],true)+
 grad('green',['#153641','#2b6665','#3e7e75','#244c55'],true)+
 grad('cream',['#b89587','#f1d3b8','#fff3d7','#ecd0b6','#c59e8c'],true)+
 grad('denim',['#294067','#4e7cac','#90b2d4','#7097bd','#29466a'],true)+
 grad('rose',['#a65e79','#dd94a5','#f3b5bb','#eaa6b2','#aa688b'],true)+
 grad('sky',['#4b638d','#86aeda','#bad7f3','#769edb','#556891'],true)+
 grad('irisDress',['#554286','#9785c9','#b8abdf','#9584c3','#6e569a'],true)+
 grad('black',['#161427','#313049','#212337','#29283c','#151325'],true)+
 grad('brown',['#522e2e','#935849','#bb7960','#683e3b'],true)+
 grad('paleRose',['#a67597','#f5c4cf','#ffdde2','#f4bccd','#ad7994'],true)+
 grad('choco',['#361f2a','#693c38','#8a5241','#432533'],true)+
 grad('leather',['#171828','#29293e','#38394c','#1a192c'],true);
const LLEG='M-90 548C-125 631 -95 771 -94 846Q-107 932 -98 993L-90 1151L-95 1182L-52 1187L-55 1155Q-59 1125 -43 1013C-31 945 -41 901 -40 860C-40 799 -3 683 0 602L-1 559Z',
 RLEG='M0 577C-5 672 17 797 12 842Q3 904 15 998L23 1152L21 1180L64 1184L58 1154Q55 1106 70 1010C84 942 67 902 72 846C75 793 117 676 100 577Z';
def('legs',dress(RLEG,paint('skinL'),edge,1.6)+dress(LLEG,paint('skinL'),edge,1.6)+
 path('M-102 615L101 616L83 750Q43 775 11 781L5 704L-8 690L-22 769Q-61 756 -100 730Z','#d99396','none',0,.44)+
 path('M-98 904Q-85 959 -83 1016L-80 1150L-90 1086ZM11 927Q22 960 26 996L34 1154L23 1108Z','#e79e9b','none',0,.54)+
 path('M-29 748Q-50 808 -44 852Q-52 868 -61 866Q-51 871 -44 874L-41 905Q-32 980 -50 1042L-42 996L-51 957L-52 918Q-61 886 -67 879L-74 847L-49 831Z','#e49a93','none',0,.44)+
 oval(-68,851,32,39,paint('rouge'),.42)+oval(43,851,32,40,paint('rouge'),.52)+
 line('M-80 843Q-70 836 -63 840M36 840Q47 835 55 846','#fff8e9',3,.84)+line('M-79 867Q-74 874 -61 869M31 867Q42 874 47 868','#d88683',1,.63)+
 path('M-59 892Q-47 953 -66 1077Q-63 994 -70 918ZM57 903Q70 957 42 1090Q51 979 46 918Z','#fff7e9','none',0,.48));
const fingers=dress('M146 578C150 600 141 607 139 625Q139 651 134 658C133 665 141 665 145 653L151 640L152 657L148 680Q150 686 154 682L161 662L161 675Q159 693 166 687L172 666L171 675Q170 690 176 681L182 659L181 670Q184 673 186 663L190 635L181 611Q174 599 177 582Z',paint('sk'),edge,1.45)+path('M148 601Q142 618 145 640L151 630L155 641L154 666L162 644L168 657L175 649L181 655L181 669L190 635L176 609L177 589Z',skinShade,'none',0,.48)+
 line('M161 663L164 643M172 666L175 645M182 659L183 642M152 640Q151 631 154 626M149 620Q152 622 154 625M170 635L168 631','#ca7b7b',1.05);
def('arms',pair(dress('M83 292Q121 248 131 325L152 435Q160 451 161 476L178 601Q163 609 146 603C141 554 120 525 117 464L95 384L79 326Z',paint('sk'),edge,1.55)+
 path('M90 340L132 337L142 397Q121 401 116 420L128 455L124 450Q119 498 159 599L146 598Q136 552 119 490L116 460Z',skinShade)+fingers+line('M150 604Q162 609 170 604','#ffd8cd',3.2)));
const footpair=s=>move(41,1160,s)+move(-73,1160,flip(s));
const sock=dress('M-23 -48Q-2 -43 21 -48L22 -14Q29 -8 26 -1L22 6L33 40L-18 53Q-23 35 -20 15L-24 9L-22 -9Z',paint('porcelain'),ink,1.4)+line('M-21 -40L21 -40M-20 -4L-9 -1M22 -7L7 -2M-14 -32L-13 -13M-6 -34L-6 -11M5 -33L5 -15M14 -36L13 -16','#acabc6',1.3);
const sole='M-27 39L-26 72L-1 77L3 71Q35 91 74 77L75 67Z';
const loafer=dress(sole,'#322438')+
 dress('M-25 4Q-16 -1 6 12L21 8Q29 29 58 46Q77 51 75 70C57 88 10 73 -26 56Q-31 13 -25 4Z',paint('choco'))+
 path('M6 11L20 10Q26 27 36 33L9 39Q0 18 -13 8Z','#231b2f')+dress('M1 32Q17 22 37 23L46 35Q22 33 11 45Z','#76463f')+
 line('M17 36L36 30M17 33L20 38M33 27L36 33',paint('metal'),3.4)+
 line('M17 51Q27 65 61 61L72 58M-24 58Q33 84 71 71','#d49577',1.35)+path('M35 43Q59 47 63 56Q37 56 32 49L52 50Z','#ffdfbd','none',1,.44);
def('shoe0',footpair(sock+loafer));
def('shoe1',footpair(dress('M-28 26L-26 82L-5 85L0 63Q34 87 75 78L76 63Z','#151323')+
 dress('M-24 -99L28 -99L26 -32L32 1L26 6Q42 37 60 44Q79 55 75 70Q46 86 11 63Q-3 49 -28 48L-30 15L-26 -3L-31 -9L-25 -23Z',paint('leather'))+
 path('M17 -88L21 -17L6 -10L18 -4L14 16L1 27L11 58L-8 39L4 41L-13 -30L-9 -18L-11 -74Z','#45465e')+
 dress('M-28 -29L26 -40L28 -22L-26 -12Z','#2e3048')+line('M-19 -25L-4 -28 -2 -16 -16 -14Z',gold,2.7)+
 line('M-21 -92L25 -92M-17 -87L-15 -35M33 43Q51 55 67 55','#9ea3cb',1.8,.83)+oval(-17,-82,2,2,gold)+line('M8 65Q30 81 72 73',gold,1.4)));
def('shoe2',footpair(sock+dress('M-30 39L-30 68Q15 90 74 78L79 72 79 53Z','#c0bfd8')+
 dress('M-30 48L-26 2Q-13 12 4 7L15 -6L26 -5Q37 25 54 35Q77 40 79 60Q36 82 -30 48Z',paint('porcelain'))+
 path('M-26 12L-3 16L20 39L9 47L-27 33ZM21 0L39 25L28 34L6 14Z','#5b6191')+
 line('M-17 21L-2 32M-22 28L-9 39M9 12L30 6M16 18L34 14M21 25L39 20M28 33L44 26','#fff',3.7)+
 line('M-27 54Q33 80 76 62','#fefefe',6)+line('M-24 63L8 72M54 76L70 72','#424668',2.9)+oval(-15,6,3,3,'#5f6e86')));
const stud=(x,y,r=4)=>oval(x,y,r,r,paint('metal'),1,'#734841',1)+oval(x-1,y-1,r*.52,r*.4,'#fff7cf',.82);
function belt(col='#3e3d5a',buckle=true){
 return dress('M-78 472Q0 483 78 472L83 506Q0 518 -83 506Z',col)+line('M-77 479Q0 489 77 479M-80 501Q0 510 80 501',gold,1.1,.75)+
 (buckle?line('M-18 481H18V505H-18Z M0 493H19',paint('metal'),4)+pair(line('M55 480L58 506',ink,8)+line('M55 480L58 506','#a58e83',2)):stud(0,494));
}
const pleat='M-79 493Q0 501 79 493Q109 521 159 701Q142 714 116 711Q107 721 82 715Q67 729 44 720Q25 733 3 724Q-15 735 -43 723Q-68 730 -83 717Q-100 720 -121 710Q-144 714 -157 703Q-122 551 -79 493Z';
function pleated(){
 let s=dress(pleat,paint('slate'));
 for(let k=-3;k<=3;k++){
  let x=k*21.4,b=k*41.6,y=725-Math.abs(k)*5.2;
  s+=path('M'+(x-2)+' 503L'+(b-15)+' '+(y-3)+'Q'+(b-8)+' '+(y+2)+' '+(b+4)+' '+(y-2)+'L'+(x+6)+' 501Z','#19182f')+
    line('M'+(x+6)+' 506L'+(b+6)+' '+(y-8),'#77789d',1.45,.95)+
    path('M'+(x+10)+' 511L'+(b+9)+' '+(y-42)+'L'+(b+21)+' '+(y-103)+'Z','#8f96bc','none',1,.23);
 }
 return s+line('M-152 688Q-117 696 -99 694Q-79 702 -58 700Q-28 708 -16 705Q2 710 22 703Q45 709 66 700Q90 700 117 694Q134 696 154 684',gold,2.5)+line('M-150 680Q-98 697 -54 692Q0 704 59 691Q111 695 151 676','#b8c3ea',1.4)+belt(paint('slate'))+pair(line('M34 516L31 536',ink,1.45)+stud(33,522,3));
}
def('bottom0',pleated());
const skirt='M-80 487Q-105 532 -112 605Q-148 742 -212 898Q-164 886 -138 924Q-116 954 -68 923Q-49 959 17 936Q49 957 89 930Q123 929 147 912Q173 882 197 894Q161 818 141 703Q113 526 78 491Q12 477 -80 487Z';
def('bottom1',dress('M-206 895Q-141 974 13 965Q164 954 192 889Z','#85597c')+
 dress(skirt,paint('paleRose'),'#734763',1.9)+
 path('M-36 512Q-47 698 -140 925Q-174 889 -194 897Q-129 867 -111 794L-117 829Q-63 677 -36 512M21 563Q5 764 17 935Q54 959 89 929Q11 894 21 563M60 520Q69 772 127 918Q87 889 91 832L77 865Q66 731 60 520','#bc809f','none',0,.74)+
 path('M-13 519Q-73 741 -67 922Q-42 949 -10 936Q-38 860 -34 856L-23 883Q-44 835 -13 519M38 557Q91 862 88 925Q65 936 53 935Q85 902 38 557M-128 714L-182 862Q-157 852 -128 714','#fff3ec','none',1,.68)+
 line('M-193 851Q-147 845 -119 887Q-98 904 -65 882Q-22 912 16 889Q62 915 86 891Q126 893 143 871L177 850','#fdf0e7',5)+
 line('M-194 862Q-150 854 -125 895Q-98 915 -65 894Q-32 922 16 900Q53 926 86 900Q115 907 145 883L181 861','#9f687e',1.7)+belt('#954661',false)+
 dress('M-1 492Q24 466 56 488L49 522L11 507L20 612L-2 596L-9 506Q-34 528 -59 518L-60 488Q-26 474 -1 492Z',paint('wine'))+jewel(0,498,.94));
const jeans='M-79 492Q-126 543 -109 696L-99 842Q-106 909 -96 1039L-97 1137L-45 1143L-31 913L-31 851L-8 733L4 606L11 784L7 848Q1 916 12 1047L16 1140L70 1136Q76 1082 73 1000L80 965L76 864L98 702Q125 560 78 488Z';
const pantLine=line('M-82 514Q-74 561 -101 580M81 516Q64 560 102 581M-9 516L-6 576Q11 567 11 516','#edcd9f',2.12);
def('bottom2',dress(jeans,paint('denim'))+
 path('M-89 551Q-73 640 -94 812L-74 851L-91 853L-81 955L-71 873L-41 852L-66 849L-51 814L-42 733L-57 762L-47 588ZM-23 585L-12 707L3 622L19 713L45 810L26 670L56 639L5 615L12 593L62 575L-3 583Z','#375982','none',1,.79)+
 path('M14 751L34 840L23 836L52 870L31 867L28 937L15 1010L8 908M79 771L72 862L50 851L66 843L59 856L43 841L62 811L56 826M-30 867L-62 857L-44 886L-71 982L-64 993L-45 967L-58 1105L-72 1123L-43 1124Z','#354971','none',0,.72)+
 line('M-91 606Q-92 709 -79 829M54 647Q62 742 51 791M-70 897L-74 1085M41 890L36 1049','#bdd4e8',7,.28)+
 line('M-91 546Q-113 595 -94 809L-97 915L-85 1107M95 559Q107 683 66 849L62 1129','#bec4d2',1.4)+
 dress('M-100 1105L-43 1112L-44 1144L-101 1138ZM12 1112L75 1108L73 1141L13 1143Z','#819dba')+pantLine+belt('#2c4566',false));
const shorts='M-81 489Q-113 532 -116 661Q-63 682 -4 674L2 615L11 675Q80 679 115 662Q115 526 80 492Z';
def('bottom3',dress(shorts,paint('brown'))+
 path('M-47 511L-72 613L-69 528L-101 609L-99 556ZM1 593L-35 577L-9 612L-16 669L-5 671L2 618L14 662L30 633L11 611L45 581ZM65 519L93 616L67 598Z','#61313a')+
 dress('M-117 642Q-61 658 -4 653L-3 679Q-58 685 -120 668ZM9 653Q67 657 117 643L118 669Q61 682 8 678Z','#b87358')+
 pantLine+pair(stud(39,543,5)+stud(42,577,5)+stud(44,611,5))+belt('#462634'));
const wtr='M-80 488Q-115 580 -110 630L-128 1160Q-75 1170 -16 1164L2 616L-1 1163Q73 1170 106 1159L104 801Q135 559 78 489Z';
def('bottom4',dress(wtr,paint('cream'))+
 path('M-76 526L-87 633L-107 1157L-78 1160L-73 889L-61 828L-61 578L-54 511ZM3 587L-25 568L-8 603L-38 1160L-17 1164L2 617L23 812L17 1165L37 1160L29 701L14 620L27 572ZM67 521L81 608L77 1110L98 1158L95 823L111 610Z','#b98c79','none',0,.58)+
 line('M-44 560L-64 1152M54 574L60 1156M-115 1150L-26 1154M11 1151L95 1148','#fcf3df',3.4)+belt('#805348')+pantLine);


const bodice='M-38 247Q-73 260 -103 270Q-111 290 -93 327Q-112 384 -91 403Q-76 441 -80 488Q0 502 80 488Q76 438 94 401Q109 368 93 327Q110 285 103 270Q68 260 38 247Q30 273 0 280Q-28 272 -38 247Z';
const poetSleeve='M86 267Q127 263 139 300Q143 318 137 332C157 367 146 399 162 428Q171 434 162 451C180 460 169 472 175 481Q204 562 178 578L150 581Q124 565 123 532Q113 496 119 468Q103 464 110 442Q97 397 86 366Q106 319 86 267Z';
const cuff='M138 563Q164 578 181 559L185 601Q164 612 142 604Z';
const puffShade=(shade,lit)=>path('M104 270Q136 298 123 337L113 311L119 373L153 423L142 418Q109 392 134 447L154 452L133 457L125 448L141 496L131 482Q130 525 163 570L139 562L127 543L122 517L117 475L107 447L88 350L99 307Z',shade,'none',0,.77)+
 path('M105 273Q127 288 126 322L134 314Q120 348 141 377L135 343L140 348Q139 292 105 273M136 459L170 488L162 473L178 502Q163 502 177 550Q154 527 157 485L152 500Z',lit,'none',1,.64)+
 line('M100 282Q117 319 109 338M135 325Q126 348 137 361M127 403Q138 420 157 424M112 439L135 452M165 449Q156 458 146 467M134 526L149 561M181 543L174 562',ink,1.18,.55);
function whiteSleeve(){
 return pair(dress(poetSleeve,paint('porcelain'))+puffShade('#8987af','#fff')+dress(cuff,paint('slate'))+line('M144 573Q158 580 180 568M146 598Q165 601 182 594',gold,1.45)+stud(157,588,4.1));
}
const clothFolds=(s,l)=>pair(path('M91 289L87 356Q97 380 71 394L41 390L81 402Q83 409 57 448L79 432L61 470L43 480L80 476L79 439L94 398L98 370L92 329Z',s,'none',0,.62)+
 path('M79 400Q49 411 25 403L56 418L35 449L66 419L45 458L65 440Z',s,'none',0,.45)+
 path('M47 287L28 345L37 335Q33 376 64 375L85 368L74 346L81 349Z',l,'none',0,.31)+
 line('M91 324L83 349M89 380Q84 393 73 397M76 419L64 433M78 454L57 474',s,1.26));
const silkTie=pair(dress('M1 300Q49 274 59 288L61 316L54 340Q25 345 0 323L26 394L47 380L33 351L14 309Z',paint('slate'))+
 path('M6 315Q39 284 54 288L50 301Q35 302 7 315M8 314Q47 312 51 326Q27 315 9 322L20 354L38 377L26 389Z','#646996')+
 path('M12 314Q43 307 51 317L56 310L48 326Q38 319 11 319ZM6 316L29 359L15 347L24 386Z','#191c3d')+
 line('M52 290Q60 316 47 337M23 384L43 372','#e6bd7a',1.6));
const ribbon=pair(dress('M11 308Q18 349 54 393L33 389L23 411Q8 376 3 319Z',paint('slate'))+line('M34 353L46 385L32 380L24 400L18 372',gold,1.4))+silkTie+oval(0,314,13,16,paint('metal'),1,'#534051',1.75)+jewel(0,314,.92);
const buttonStrip=line('M-8 319L-9 474M7 319L8 474','#a497b3',1.15)+repeat(4,i=>stud(0,352+34*i,3.1));
const collar=pair(dress('M-1 288L26 237Q47 249 57 265L31 321L0 295Z',paint('porcelain'),'#635771',1.4)+
 path('M30 315L49 269L30 300L13 286Z','#bbb8d8')+line('M5 292L30 313L53 263','#414465',2.7)+line('M25 248L5 285',gold,1.7));
def('top0',whiteSleeve()+dress(bodice,paint('porcelain'))+clothFolds('#9f9ec4','#fff')+buttonStrip+
 path('M-71 472L-41 454L-62 479L-11 472L16 476L48 461L64 475L3 484Z','#bdbbd6')+
 pair(dress('M91 268Q112 260 121 275L100 293L87 278Z','#424268')+line('M96 269L114 275',gold,1.1)+stud(103,277,3.6))+
 dress('M-37 253L-26 237L1 279L25 237L37 253L16 325H-19Z','#20223e')+collar+ribbon);
const cable=(x,y,l)=>move(x,y,repeat(l,i=>move(0,18*i,path('M0 -2Q18 6 0 16Q-18 6 0 -2','#efb1b7','#ac5e75',1.22)+path('M0 0Q-11 7 1 14Q-4 5 2 1','#ffe2d4')+line('M-6 11L5 1','#c77388',1.1))));
def('top1',pair(dress(poetSleeve,paint('rose'))+puffShade('#a55971','#ffc9c1')+dress(cuff,paint('rose'))+repeat(7,i=>line('M'+(144+i*5)+' 575l4 28','#964566',1.12,.71)))+
 dress(bodice,paint('rose'))+clothFolds('#a45270','#ffd0cc')+pair(cable(20,282,10)+cable(48,289,9)+line('M35 285L33 466M9 287L8 465M66 281L72 323M71 349L64 393','#ae617a',1.2))+
 dress('M-34 228Q0 244 34 228Q43 234 41 247Q60 267 40 279Q0 295 -40 279Q-55 262 -41 250Q-48 226 -34 228Z',paint('rose'))+
 path('M-41 248Q-12 263 28 247L9 255Q25 264 41 252Q27 271 -37 262Z','#a64f70','none',1,.71)+
 repeat(11,i=>line('M'+(i*6-30)+' '+(236+(5-Math.abs(i-5))*1.55)+'l1 11','#994c6a',1.2,.87))+
 line('M-31 270Q3 284 39 269','#ffe3d6',2.15)+
 line('M-39 277Q-20 313 0 324Q25 306 39 277',gold,1.9)+jewel(0,330,.77));
const fittedSleeve='M82 271Q116 249 132 288Q135 293 140 342L154 425L161 439L154 448L165 459L164 476L189 589L140 597Q115 493 116 470Q108 459 111 447L91 380Z';
def('top2',pair(dress(fittedSleeve,paint('black'))+
 path('M130 324Q107 381 149 425L123 419L134 442L116 450L133 453L123 466L153 587L141 594L119 477L112 452L98 351Z','#111324')+
 line('M131 340L150 422M160 443L131 454M158 462L177 549','#68677d',1.2)+line('M141 579L184 569M143 586L185 577',gold,1.55)+stud(171,562,3.2)+stud(168,551,3.2))+
 dress(bodice,paint('black'))+clothFolds('#121224','#53557c')+
 dress('M-40 252Q0 295 40 252L4 415L-5 421Z',paint('porcelain'))+
 pair(dress('M34 238L82 286L61 307L84 316L7 429L-2 419Z',paint('slate'),'#171929',1.8)+
 line('M36 249L75 286L55 308L76 317L7 418',gold,1.6)+dress('M31 437L75 423L77 435L34 449Z','#32324a')+line('M36 443L71 431','#bea585',1.2))+
 stud(1,426,5)+stud(1,456,5)+pair(line('M34 310L65 311','#fff9d6',1.35))+
 line('M-30 252Q-19 297 0 305Q21 290 30 252',gold,1.7)+jewel(0,310,.82)+
 group('translate(66 339) rotate(-14)',stud(0,0,6)+gleam(0,0,13,'#ffe4a0')));


const summer='M86 270C121 245 152 297 148 347L98 365L77 340Z';
def('top3',pair(dress(summer,paint('sky'))+path('M98 270L110 309L138 332L103 346L85 317Z','#6888ba')+
 dress('M96 346L148 331L151 352L101 368Z','#e2edff')+line('M102 358L149 343','#314476',2))+
 dress(bodice,paint('sky'))+clothFolds('#5573a4','#e1f3ff')+
 dress('M-51 262L-29 265Q0 276 29 265L51 262L0 350Z','#e4f4ff')+buttonStrip+
 dress('M-113 275L-36 242L0 326L36 242L113 275L58 318L0 356L-58 318Z','#263655')+
 path('M-35 243Q0 264 35 243L0 325Z','#f7feff')+
 line('M-98 280L-70 298L0 346L73 297L99 279M-92 277L0 340L92 277','#f4fcff',2)+
 pair(dress('M0 329Q36 286 44 304L39 333L10 339L37 397L15 383L4 405L-6 334Z',paint('wine'))+path('M7 328L32 308L21 324L43 319L14 331L27 376Z','#e6807e'))+stud(0,333,8));
const hoodSleeve='M87 268Q152 256 151 361L167 423Q179 435 167 449L185 475L182 485Q212 541 179 577L138 580L122 552L113 491Q110 470 114 466L101 439L88 360Z';
def('top4',pair(dress(hoodSleeve,paint('irisDress'))+puffShade('#73609d','#d6cef3')+dress(cuff,'#7667aa')+line('M146 588L179 584','#f3effd',4)+
 line('M131 297L146 373L158 406M168 471L177 515L179 539','#e9e6ff',5))+
 dress('M-110 277L-36 242Q0 284 36 242L110 277L100 412L108 448L99 456L100 468L89 486Q0 501 -89 486L-95 467L-110 450L-101 411Z',paint('irisDress'))+
 clothFolds('#635085','#d5caf6')+
 dress('M-82 452L-49 396H49L82 452Z','#a08ac7')+line('M-52 404L-75 445M52 404L75 445','#e5d8ff',4)+
 dress('M-96 455Q0 468 97 455L92 489Q0 498 -94 489Z','#736598')+
 dress('M-35 234Q-103 218 -115 256L-105 282L-14 320H19L107 282L115 259Q106 221 32 234Q34 268 0 282Q-32 265 -35 234Z',paint('irisDress'))+
 path('M-98 241L-42 245L0 282L51 242L102 240L0 309Z','#534775')+
 path('M-88 259L-58 255L0 305L40 275L14 307L67 288L8 316L-5 314Z','#d9c9ee')+
 pair(oval(19,295,4,5,'#443d64')+line('M19 295L22 364','#faf3ff',4)+line('M22 358v11',ink,4.3))+
 gleam(0,353,18,'#fff7c8')+gleam(13,339,7,'#f7f3ff'));
def('top5',pair(dress('M86 266Q137 263 149 309Q168 340 146 362L97 374L81 339Z',paint('cream'))+
 path('M108 287Q124 335 138 339L112 336L128 355L98 361Z','#d1b097')+dress('M100 353L150 345L149 368L102 376Z',paint('green'))+
 line('M107 365L144 357',gold,2))+
 dress(bodice,paint('green'))+clothFolds('#18384a','#91c4ae')+
 dress('M-71 260L-37 242Q0 267 37 242L71 260L53 320Q19 321 0 343Q-28 319 -53 320Z',paint('cream'))+
 pair(dress('M32 240L72 257L90 275Q90 292 79 290Q76 305 64 301Q53 314 39 308Q32 321 19 311L0 324L0 282Z',paint('porcelain'))+
 path('M68 261Q60 296 21 309L17 300L23 304L42 292L49 290Z','#b8adbc')+
 line('M36 248L5 286L8 309Q41 300 76 269','#bf8e5c',1.4))+
 line('M-29 320L-12 371H12L29 320',gold,1.4)+jewel(0,313,.95)+stud(0,356)+
 dress('M-98 391Q-31 404 0 382Q36 404 98 391L79 489L-79 489Z',paint('choco'))+
 pair(line('M89 398Q48 415 0 391M62 407L51 473M43 408L34 476',gold,1.6))+
 repeat(3,j=>move(0,408+j*22,line('M-15 -5L15 16M15 -5L-15 16','#ffdda1',3)+pair(stud(15,-5,3)))));
// Draw from far to near. The front locks and braid remain above the clothes.
// Additional back silhouettes and face framing locks share hair pigments.
const scaled=(shape,x,y,pivot=130)=>group('translate(0 '+(pivot*(1-y))+') scale('+x+' '+y+')',shape);
const sc=(s,k)=>scaled(s,1,k);
function cut(i,back,front){def('back'+i,back);def('front'+i,front)}
const backShort=pair(shortBack),smallLocks=pair(slim),backLong=pair(straightHair);
const ends=hairCut('M78 106Q96 182 91 218Q87 270 119 330L99 314L108 341L89 324Q78 275 80 232Q62 284 86 349L66 327Q54 270 71 191Z')+strand('M81 118Q90 196 75 225Q68 281 77 310M87 177Q89 275 104 304',M,3.2)+shine('M71 222L81 207 73 239 82 233 69 262Z',.56);
const pix=hairCut('M55 73Q106 67 89 146L97 159L81 150L88 170L73 158Q71 183 59 184Q66 151 61 129Z')+strand('M74 93Q89 128 81 138',M,3);
const bowlEdge=hairCut('M41 61Q116 79 91 159L68 157L67 141L52 90Z')+strand('M68 82Q80 127 70 152M80 96L86 153',I,1,.7)+shine('M72 93L85 104L82 99L92 111L92 124L83 115L86 120L69 111Z',.7);
cut(10,pair(sc(straightHair,.52)),pair(ends));
cut(11,pair(sc(shortBack,.68)),pair(pix));
cut(12,pair(sc(bob,.34)),pair(bowlEdge));
const wolf=hairCut('M61 76Q95 85 89 145Q92 187 130 196L108 201L132 223L97 213Q103 249 148 276L110 271L127 295L101 287L115 328Q78 294 77 252L65 276Q54 242 74 186Z')+
 path('M78 129L106 194L90 181L102 204L83 189L93 263L118 282L96 273L102 296L83 268Z',M)+strand('M83 104Q76 157 112 191M77 183Q89 217 83 250Q95 262 106 266',I)+shine('M79 150L85 163L93 165L84 169L79 168Z');
cut(13,pair(sc(middle,.88)),pair(wolf+pix));
cut(14,pair(sc(wavy,.61)),pair(scaled(ends,1,.85)+sc(sideWave,.53)));
cut(15,backLong,pair(longSide+sc(wolf,1.14)));
const clasp=(x,y,r=1)=>move(x,y,group('scale('+r+')',oval(0,0,17,18,paint('slate'),1,ink,1.4)+jewel(0,0,.86)));
cut(16,backShort+group('translate(10 86) scale(1 .95)',tail),smallLocks+move(6,89,bow));
cut(17,backShort+group('translate(10 -38) rotate(2 75 44) scale(.9 1.1)',tail),pair(sideShort)+clasp(65,50));
cut(18,backShort+group('translate(42 182) scale(.60 .94)',tail),smallLocks+clasp(95,234));
cut(19,backShort+pair(group('translate(24 160) scale(.76 .72)',tail)),pair(move(15,132,bow)+sideShort));
function weave(k){
 return repeat(k,i=>move(17+14*i,60+4.4*i+i*i*1.28,group('rotate('+(16+i*9)+')',hairCut('M-13 -6Q-1 -17 15 -7Q21 -5 17 6Q10 15 -13 4Q-4 1 -13 -6Z',H)+strand('M-7 1Q2 -1 11 -8',M,2,.86)+shine('M-5 -7Q2 -12 6 -7L-4 -5Z',.76))))
}
cut(20,backShort+pair(sc(bob,.62)),flip(plait())+pair(slim+weave(6)));
cut(21,backShort+pair(move(69,16,group('scale(.81)',bun))),pair(slim+move(2,-5,bow)));
function spiral(n,w,h,x,y,sign){
 return move(x,y,group('scale('+w+' '+h+')',repeat(n,i=>move(6*Math.sin(i*1.5),i*43,group('scale('+(1-.54*i/n)+' 1)',hairCut('M-35 11Q-46 37 -10 51L23 60L39 36L17 18Z',D)+hairCut('M-33 0Q-47 5 -39 35Q22 16 29 43Q58 38 42 10Q33 -10 -33 0Z')+strand('M-34 15Q20 -2 40 24',L,3)+shine('M-29 14L-17 5 -8 8 -3 4 12 7 5 9 13 13Z',.74))))+hairCut('M-18 '+(43*n)+'q-13 28 18 47q-10 -19 15 -32l4 -21Z')))}
cut(22,backShort+pair(group('translate(-4 25) scale(.71 .73)',tail)),pair(sideShort+spiral(7,1,.92,128,142)+bow));
cut(23,pair(scaled(wavy,1.01,.86)),pair(sc(sideWave,.81)+scaled(sideWave,1.42,.69,178)));
cut(24,pair(scaled(wavy,.91,.77)),pair(slim+spiral(8,.54,.72,118,117)+spiral(9,.46,.74,82,157)));
cut(25,pair(scaled(wavy,1.18,.65)),pair(sc(sideWave,.7)+sc(wolf,.62)));
const princess=hairCut('M70 86C94 105 73 189 101 251L57 254Q57 225 65 196Q81 142 58 91Z')+path('M81 151L95 246L78 223L67 252L72 203Z',M)+strand('M75 160Q69 206 67 245M80 194L89 243',I,1,.55)+shine('M66 211L73 203 75 206 83 201 87 210 81 209 79 215 77 210 64 220Z',.7);
cut(26,backLong,pair(longSide+princess));
cut(27,pair(sc(wavy,.54)),pair(sc(sideWave,.58)));
cut(28,pair(sc(middle,.49)),pair(sc(outside,.48)));
const blunt=hairCut('M0 50Q89 37 92 136L105 250L-1 249Z')+path('M67 120L78 241L22 249L3 249Z',D)+strand('M86 143L97 240',M,2);
cut(29,pair(blunt),pair(sc(princess,.91)));
cut(30,pair(sc(middle,1.04)),pair(outside+sc(sideWave,.68)));
cut(31,backShort+move(76,168,group('scale(.98)',bun)),pair(slim)+clasp(90,184,.78));
cut(32,pair(sc(straightHair,.94)),pair(sc(sideWave,.66)+weave(6)+clasp(97,128,.68)));
cut(33,backShort+sc(bob,.64),sc(plait(),1.23)+pair(sideShort));
function spikes(long){
 let crown=hairCut('M-86 140L-115 91L-92 94L-107 49L-69 69L-76 23L-44 39L-27 5L-12 30L25 0L28 25L67 9L64 43L99 26L86 66L114 55L95 105L113 102L89 155L61 181L-62 179Z');
 return crown+pair(path('M30 47L55 22L44 57L86 40L61 76L95 70L68 97L86 118L59 145L13 89Z',M)+strand('M35 36L62 21M68 52L88 39M91 84L99 73',G,2));
}
cut(34,spikes()+backShort,pair(pix));
cut(35,backLong,pair(longSide+strand('M94 176L112 437M83 236L92 429',L,2)+strand('M101 189L127 446',M,1.7)));
cut(36,'','');
pieces.cleanHead=pieces.skinface.replace('id="skinface"','id="cleanHead"').replace(faceEdge,faceEdge.replace('M0 52C-55 52 -81 86','M0 34C-61 34 -83 84').replace('C81 86 55 52 0 52Z','C83 84 61 34 0 34Z'));
def('smooth','');
const ringlet=group('scale(.97)',hairCut('M-1 39C16 29 28 47 38 35C78 22 70 60 101 63Q136 55 127 100Q156 115 142 157Q163 192 137 200Q149 237 114 241Q104 272 78 242L-2 221Z')+repeat(10,i=>move(76+48*Math.sin(i*.4),60+i*18,strand('M-7 -3Q13 -19 16 8Q22 22 1 15Q-6 10 2 4Q8 3 7 8',i%3?M:L,3))));
cut(37,pair(ringlet+group('translate(2 -28)',ringlet)),pair(sideShort));
cut(38,pair(sc(straightHair,.71)),pair(repeat(5,i=>move(86+i*13,118+i*9,group('rotate('+(8-3*i)+')',hairCut('M-8 0Q-1 130 -13 196L-5 211L1 196L8 4Z')+repeat(10,j=>strand('M-6 '+(j*18+12)+'l10 4',I,1.85,.68))+strand('M-9 173L-1 177',gold,5))))));
cut(39,backShort,pair(pix+path('M78 121L89 129L82 158L73 143Z',D)+repeat(6,i=>strand('M75 '+(126+i*3)+'l8 -2',L,.8))));
cut(40,spikes()+pair(sc(wavy,.89)),pair(wolf+longSide));
cut(41,backShort,pair(sc(sideWave,.32)+pix));
cut(42,pair(sc(straightHair,.8)),pair(ends+slim+strand('M79 148Q75 276 97 347M91 172Q100 278 119 341M97 205L115 311',G,1.3)+oval(106,315,1.5,4,L)));
cut(43,pair(sc(straightHair,.96)),pair(sideShort+scaled(longSide,1.13,.75)));
def('sprout',hairCut('M-12 44Q-33 -1 17 3Q37 3 42 25Q12 -11 -12 44Z')+strand('M-13 33Q-4 9 23 10',L,2));


// Extra layers for the other styles on the main hair card.
const thinSide=hairCut('M72 84Q90 113 80 139L75 121Q74 145 65 157Q72 126 58 104Z',V);
const ribs=repeat(7,i=>move(i*8,Math.abs(i-2)*1.7,strand('M-28 52L-31 61',M,1.8,.55)));
const crewTop=hairCut('M-79 144C-89 74 -69 42 -40 39L-37 32L-32 36L-17 26L-15 30L7 24L9 28L30 26L27 30Q84 40 79 145L68 114L54 77L27 79L20 73L12 79L2 76L-21 86L-18 79L-38 84L-55 76L-68 115Z')+ribs+pair(shine('M12 53L22 37 25 42 32 36 31 44 40 41 49 53 34 48 34 52 31 49 22 55 19 51Z',.61)+strand('M56 59L66 81M35 68L40 50M6 56L9 42',L,2));
const lowCut=hairCut('M-76 136Q-86 45 0 41Q88 44 76 136L68 118L61 87Q28 81 -2 86L-57 86L-71 118Z',M)+repeat(22,j=>move(-60+j*5.5,55+Math.abs(j-11)**1.35*.83,strand('M0 1L1 -3M2 7L3 3M1 13L2 10',I,1.2,.66)));
def('cropHead',lowCut);def('crewHead',crewTop);
const clipped=pair(thinSide+path('M70 100L85 115L75 147L66 113Z',M)+repeat(8,i=>move(72,109+3*i,strand('M-3 0L8 3',I,1,.68))));
const highWing=hairCut('M-47 55Q-25 21 1 18L-8 28L23 4L19 24L42 15L35 30L63 24L46 52L-21 80Z')+strand('M1 24L-5 42M27 33L47 32',L,2.2);
const taper=pair(sc(shortBack,.46));
const fly=hairCut('M78 69Q114 94 115 122L87 110L117 151L91 142L95 164L72 149Z')+strand('M81 85L103 109M85 120L102 135',L,2);
const twirl=hairCut('M81 107Q88 165 99 157C140 132 156 183 123 186Q94 181 113 161C106 183 138 179 124 162Q114 155 96 179Q79 206 72 161Z')+strand('M82 138Q87 177 109 160',G,2);
const circlet=move(0,19,pair(weave(6)));
const braidedSide=move(8,-35,group('scale(.84 1.15)',plait()));
const locks=hairCut('M62 87Q89 104 80 153Q73 215 57 253Q73 188 58 163Z')+strand('M63 119Q72 173 61 224',L,2);
const miniBun=move(0,14,group('scale(.7)',bun));
const stream=hairCut('M63 68Q118 146 182 128Q254 108 286 159Q242 139 198 164Q245 155 280 196Q254 177 229 206Q263 205 289 226Q233 212 204 237Q258 249 265 266Q177 252 154 280L42 263Z',V)+hairCut('M76 111Q136 189 194 142Q256 115 279 154Q257 130 213 156Q136 214 71 162Z')+path('M72 173Q150 202 191 184Q223 161 258 187Q216 171 202 200Q159 227 72 193Z',M)+strand('M94 155Q154 194 209 145M112 196Q199 217 232 184M96 214Q172 251 215 221',L,3)+shine('M172 161L199 147L195 155L203 151L194 162L205 160L175 171Z');
const lift=hairCut('M42 88C92 115 99 48 102 12Q120 34 117 95Q171 85 146 -3Q201 56 163 144Q187 131 184 99Q214 149 156 202Q112 237 46 230Z')+path('M58 176Q132 121 105 37Q119 99 149 91Q151 68 165 54Q166 130 105 146L151 137L100 188L58 210Z',M)+strand('M151 32Q178 85 138 128Q161 112 169 97M81 194Q140 197 183 143',L,3)+shine('M112 109L124 108L121 103L132 106L141 99L134 114L128 109L111 118Z',.78);
const fan=hairCut('M62 68C100 102 131 192 213 178Q189 193 159 189Q184 218 232 203Q214 231 174 229Q208 252 226 238Q190 273 141 256L86 289L20 254Z')+strand('M75 102Q122 188 189 184M104 172Q157 221 215 212M69 163Q100 256 184 248',L,3);
const wetLock=hairCut('M-65 104Q-40 134 -54 185L-47 172L-56 209Q-38 180 -40 129L-28 172Q-32 155 -29 109Z')+strand('M-59 113Q-44 148 -60 184M57 83Q38 106 50 169M44 98L53 139',I,1.6)+oval(-49,165,1.45,5,G)+oval(48,170,2,4,'#daf5ff',.91);
const windTail=hairCut('M68 109C60 54 143 -3 207 60Q257 116 202 187Q146 255 210 306Q149 291 149 239Q119 207 170 127Q174 78 103 106Z')+path('M97 74Q169 27 205 100C233 165 113 212 187 288Q125 240 171 178Q217 63 129 79Z',M)+strand('M84 89Q131 22 195 59C266 120 134 204 176 265',L,3)+shine('M184 84L195 77L195 82L211 76L209 80L215 85L208 88L197 87L196 98Z');
const roll=hairCut('M-69 68Q-41 44 -55 23Q0 9 47 25Q77 30 84 83Z')+strand('M-39 31Q37 1 72 63',L,6);
cut(44,backShort,pair(scaled(plait(),.88,.76,189)+slim));
cut(45,pair(sc(wavy,.42)),pair(sc(wolf,.49)+twirl)+fly);
cut(46,taper,pair(thinSide));
cut(47,backShort+pair(sc(bob,.6)),flip(slim)+slim+repeat(17,j=>move(84+25*Math.sin(j*.27),211+j*14,group('scale('+(1-j*.025)+')',pair(hairCut('M0 -2L-23 -18Q-29 -5 -1 19Z')+strand('M-17 -8L-5 5',L,2)))))+move(60,442,group('scale(.65)',bow)));
cut(48,'',clipped);
cut(49,'','');
cut(50,backShort,pair(sc(plait(),1.22,200)+slim)+circlet);
cut(51,backShort+stream,flip(slim)+sc(sideWave,.58));
cut(52,pair(lift),smallLocks);
cut(53,pair(fan),pair(outside));
cut(54,pair(sc(straightHair,.59)),pair(slim+ends));
cut(55,backShort+windTail,smallLocks+bow);
cut(56,pair(sc(bob,.55)),pair(pix));
cut(57,'',pair(thinSide+repeat(9,i=>strand('M70 '+(98+4*i)+'l12 -2',D,2,.98-i*.09))));
cut(58,'',clipped);
cut(59,highWing,clipped);
cut(60,taper,pair(sideBob));
cut(61,'',clipped+pair(scaled(bowlEdge,1.08,.83)));
cut(62,roll,taper);
cut(63,taper,pair(thinSide+strand('M76 91Q83 124 79 161M84 113L90 149',G,1.3)));
cut(64,backShort+move(0,-7,group('scale(1.16)',bun)),smallLocks);
cut(65,pair(straightHair+scaled(wavy,1.12,.86)),pair(scaled(sideWave,1.03,1.28)));
const changePiece=(key,s)=>{pieces[key]='<g id="'+key+'">'+s+'</g>'};
changePiece('back8',pair(sc(wavy,.74))+miniBun);
changePiece('front8',pair(sideShort+strand('M85 119Q93 147 97 222',H,1.6)));
changePiece('front11',pair(thinSide));
changePiece('back11',taper);
changePiece('back12',pair(scaled(bob,1.14,.45,93)));
changePiece('front12',pair(scaled(bowlEdge,1.16,1.10,100)));
changePiece('front20',flip(plait())+pair(slim)+circlet);
changePiece('front32',pair(sc(sideWave,.66)+clasp(97,128,.68))+circlet);
changePiece('front41',pair(fly+pix));
changePiece('back41',highWing+backShort);
changePiece('back43',backLong+miniBun);
const fringeMap={11:10,12:1,26:1,34:7,39:12,41:8,45:8,46:5,48:7,49:5,51:8,52:7,53:8,56:10,57:12,58:5,59:5,60:3,61:9,62:5,63:5};
const defaultFringe=i=>fringeMap[i]??0;
const ghostFringe=new Set([36,49,58]);

const bangsMore=[
 ['Q76 151 67 124Q66 71 4 70Q-54 69 -68 117L-83 156Z','M-60 92Q-60 67 -39 49M-37 71L-25 46M-10 69Q0 48 20 43M21 71Q56 60 68 80'],
 ['Q70 144 49 121L59 134Q20 110 12 77Q8 120 -23 126L-12 110Q-39 133 -72 137L-83 156Z','M-69 114Q-31 94 -12 57M-48 116Q-3 98 5 56M5 52Q43 80 64 122M19 49Q57 64 74 110'],
 ['Q76 135 56 95Q27 110 -4 96Q17 91 17 82Q-20 98 -48 84L-75 126L-83 156Z','M-61 86Q-53 53 -4 43M-33 88Q6 60 5 40M17 91Q60 63 37 54M51 91Q68 73 44 57'],
 ['Q69 137 24 109L38 128L-11 106L2 130L-25 112L-5 153L-53 115L-44 132L-68 129L-83 156Z','M-74 113Q-77 79 -47 55M-34 59L-19 126M24 56Q18 80 49 107M49 59L71 117'],
 ['L69 132L62 102L63 129L36 124L27 95L24 125L-1 128L-8 112L-9 128L-33 131L-41 95L-44 125L-68 122L-83 156Z','M-61 119Q-60 84 -41 64M-24 122L-19 58M2 57L5 120M21 49L43 118M44 64Q66 73 67 130'],
 ['L68 105Q39 98 38 68Q8 105 -61 110L-78 153L-83 156Z','M-68 90Q-20 41 19 49M27 60Q-3 94 -63 103M46 70L73 97'],
 ['L59 148L38 119L57 133Q18 88 -7 85Q-38 105 -53 156L-51 127L-72 149L-83 156Z','M-48 129Q-47 91 7 56M-60 124Q-71 88 -43 61M19 52Q13 91 47 119M56 75Q55 99 71 136']
];
bangsMore.forEach(([edge,detail],i)=>{
 const d=dome+edge;
 def('bang'+(i+5),'<g clip-path="url(#facemask)">'+move(0,4,path(d,'#c47582','none',1,.27))+'</g>'+hairCut(d)+strand(detail,I,1,.72)+
 pair(shine('M41 58L55 65 51 61Q79 75 83 105L72 93L72 101L57 80L51 83L49 76L33 66L48 72Z',.76)+strand('M37 50Q58 56 67 73',G,1.7)+strand('M83 137Q101 88 60 58',I,1,.7))+
 (i===2?hairCut('M-56 64Q-55 2 -8 17Q39 1 56 65Q14 48 -3 88Q-7 60 -56 64Z')+strand('M-46 48Q-34 14 -14 29M-20 54Q-11 20 11 30M-7 65Q18 14 36 43',L,3):'')+
 (i===3?strand('M-73 118Q-103 70 -116 101M-89 107Q-99 82 -141 94M83 145Q104 74 77 65',I,1.4):''))
});
const faceMore=[
 [5,'M-10 194Q5 190 10 194','M13 138L52 121',0],
 [0,'M-14 191Q5 201 18 185','M14 126Q37 115 52 122',1],
 [4,'M-11 196Q-5 192 1 195Q9 191 12 196','M14 112Q22 124 54 126',2],
 [1,'M-3 193Q-8 182 0 182Q7 183 4 194Q1 202 -3 193','M14 122Q41 110 54 125',3],
 [1,'M-9 193Q0 192 10 194','M13 125Q37 125 55 123',4],
 [2,'M-10 193Q0 195 10 192','M14 125Q26 115 53 120',5],
 [6,'M-13 196Q0 177 13 196Q3 206 -13 196','M15 112Q24 124 51 127',6],
 [4,'M-9 194Q-6 188 0 192Q8 188 9 194Q1 197 -9 194','M13 134Q24 132 55 117',7]
];
faceMore.forEach(([t,m,b,z],j)=>{
 function eyes(r){
  let e=eye(t,r).replace(/^<path[^>]+\/>/,'');
  if(z===4||z===3||z===1)e=scaled(e,1,z===3?.39:z===4?.66:.82,150);
  if(z===5)e=line('M15 147Q36 165 59 143L53 146',lash,3.4)+line('M50 150L59 154M44 154L51 158',lash,2);
  return e+line(b,I,3.3)+(z===4?line('M12 140H57L63 137',lash,3):'')+(z===6?path('M46 159C44 180 57 185 54 195Q59 193 57 187L51 159Z','#bce6f8','none',1,.93)+oval(53,177,1.3,6,'white'):'')+(z===7?oval(44,176,19,13,paint('rouge'),.86)+path('M54 173Q66 181 59 190','none',edge,1.4):'')
 }
 def('face'+(8+j),flip(eyes(false))+eyes(true)+path(m,[3,6,7].includes(z)?'#994553':'none','#7e3848',1.9)+(z===2?path('M61 126Q68 134 67 140Q59 146 58 139Z','#c5edff','#629ac5',1):'')+(z===6?oval(0,196,7,2.2,'#f28a92'):'')+(z===1?line('M11 187L16 185',lash,1.8):''));
});

def('bang12',hairCut(dome+'L69 118Q52 112 52 78Q32 111 -29 118L-15 114Q-38 126 -70 120Z')+path('M-83 113C-35 109 6 54 56 65Q39 54 9 63L-22 84L-2 64L-48 79Z',M)+strand('M51 62C21 57 11 105 -53 112M51 68Q28 106 -25 118M60 61Q74 78 77 121M40 53Q-2 44 -62 96',I,1.35,.79)+shine('M-70 93Q-42 56 26 53L-2 64 -1 67 -38 76 -25 75 -48 84 -54 78Z',.86)+strand('M-34 55Q12 28 54 61',G,1.5));
def('wetFringe',wetLock);
def('rollFront',hairCut('M-78 97Q-61 64 -77 34Q-49 11 8 16Q73 17 78 100Q42 67 -3 83Q-61 93 -78 97Z')+path('M-71 48Q-16 62 22 40Q14 68 -51 76Z',M)+strand('M-56 28Q12 56 59 40M-73 53Q-13 78 29 45M-59 85Q2 78 39 50',L,3));
def('sleek',pair(strand('M60 86Q71 64 52 52M42 72Q63 43 17 41M16 71L21 46M8 69L12 47',L,2.1)+strand('M50 87Q60 57 46 51M73 106Q94 73 52 54',G,1.6)));
def('face16',flip(eye(0,false))+eye(0,true)+pair(oval(45,174,17,6,paint('rouge')))+path('M-19 185Q0 192 19 185Q12 208 0 207Q-15 205 -19 185Z','#a43b5c','#7c3647',1.9)+path('M-12 198Q-1 191 12 198Q0 213 -12 198Z','#ff919c')+path('M-17 186Q0 193 17 186L14 190Q0 195 -15 190Z','#fffef7'));
def('face17',flip(eye(7,false))+eye(7,true)+pair(gleam(35,145,8,'#ffe686')+gleam(35,145,5,'white')+gleam(45,150,3,'#ffecae')+oval(43,171,26,12,paint('rouge'),.8))+path('M-11 189Q0 193 11 189Q3 205 -11 189Z','#d86076','#8b4057',1.5));

// Tailored pieces drawn in the same coordinate system as the original model.
const P=paint;
function blouse(color,kind='long',detail=''){
 const c=P(color), sleeve=kind==='cap'?summer:kind==='wide'?poetSleeve:fittedSleeve;
 let sleeves=kind==='none'?'':pair(dress(sleeve,c)+(kind==='cap'?line('M97 349L146 336',ink,2):kind==='wide'?puffShade('#75688e','#f8f6eb')+dress(cuff,c):path('M107 305L134 401L119 397L145 444L126 446L159 577L141 592L119 478L111 450Z','#1c2242','none',1,.31)+line('M140 574L184 566M125 447L151 436','#ece2f2',2,.6)));
 return sleeves+dress(bodice,c)+clothFolds('#332c4b','#fff')+detail;
}
const roundNeck=dress('M-42 251Q0 273 42 251L47 259Q0 309 -47 259Z',P('cream'));
const shirt=blouse('porcelain','long',buttonStrip+collar);
def('top6',shirt);
def('top7',blouse('green','cap',roundNeck+path('M-64 313H-25V347L-46 357L-64 347Z','#17444c')+collar+pair(stud(36,312))));
def('top8',blouse('denim','long',pair(dress('M29 325H86L81 372L54 384L31 369Z',P('denim'))+line('M30 331L57 345L86 332','#fff2b4',1.6)+stud(56,339))+buttonStrip+collar));
def('top9',blouse('porcelain','cap','<g clip-path="url(#stripeclip)">'+repeat(9,i=>line('M-115 '+(277+i*25)+'q115 15 230 0','#273e70',10))+'</g>'+roundNeck));
defs+='<clipPath id="stripeclip">'+path(bodice,'white')+'</clipPath>';
def('top10',blouse('cream','wide',roundNeck+pair(cable(23,288,9)+cable(57,307,8))+line('M-83 456Q0 465 83 456','#ae8461',6)));
def('top11',blouse('irisDress','long',dress('M-58 256Q0 277 58 256L0 395Z',P('porcelain'))+pair(line('M55 254L4 389L4 480','#c8b4d8',8))+repeat(3,i=>stud(0,398+31*i,5))));
function vest(c){return dress('M-94 267L-56 252L0 377L56 252L94 267Q71 320 96 368L73 474L29 499L0 474L-29 499L-73 474L-96 368Q-71 320 -94 267Z',P(c))+pair(line('M59 258L1 379L3 468M29 438L69 432',gold,2))+repeat(3,i=>stud(0,391+30*i))}
def('top12',shirt+vest('choco'));
def('top13',blouse('porcelain','wide',buttonStrip+dress('M-45 249L0 280L45 249L37 272L0 306L-37 272Z',P('cream'))+jewel(0,298,.75)));
def('top14',pair(dress('M-87 263Q-164 275 -148 372L-197 592L-130 619L-93 504L-94 348Z',P('wine'))+line('M-194 578L-134 603M-192 563L-132 590',gold,4)+repeat(4,i=>move(-131-i*11,398+i*39,gleam(0,0,14,'#efb9a2'))))+
 dress(bodice,P('wine'))+dress('M-44 248L42 394L-25 445L-74 258Z',P('paleRose'))+dress('M33 244L-92 408L-35 443L65 257Z',P('porcelain'))+line('M59 261L-70 439',gold,6)+dress('M-89 394Q0 409 89 394L82 481H-82Z',P('cream'))+line('M-81 436H81','#933b58',6)+jewel(0,436,.86));
def('top15',blouse('slate','long',dress('M-38 242L0 262L38 242L44 278L0 289L-44 278Z',P('slate'))+pair(line('M11 295L11 482M74 271L112 283M69 283L105 294',gold,3)+repeat(5,i=>stud(30,316+34*i,5))+line('M28 342L69 348',gold,3))));
def('top16',blouse('black','long',roundNeck+pair(dress('M8 277L88 275L110 359L79 400L9 379Z',P('choco'))+dress('M74 266Q140 240 156 328L98 321Z',P('leather'))+line('M86 277L98 344L81 371L14 357',gold,2)+stud(119,289))+repeat(3,i=>dress('M-84 '+(394+i*26)+'q84 15 168 0l-1 23q-82 19 -166 0Z',P('choco')))));
def('top17',blouse('slate','long',pair(dress('M7 291Q45 252 103 286L109 362L71 398L0 382Z',P('porcelain'))+dress('M61 258Q137 224 160 331Q109 304 87 321Z',P('slate'))+line('M79 266L106 306L149 309',gold,3)+stud(122,288,7))+jewel(0,324,1.4)+repeat(3,i=>dress('M-86 '+(387+i*30)+'l86 27 86 -27l-5 24 -81 28 -81 -28Z',P('slate')))));
def('top18',blouse('green','long',dress('M-39 240Q0 261 39 240L54 277L0 312L-54 277Z',P('green'))+line('M-45 276L0 309L45 276M0 311V483',gold,3)+jewel(0,304,1.1)+pair(dress('M78 264Q116 243 134 302L86 324Z',P('cream'))+line('M91 398L16 434L14 466',gold,3))));
def('top19',blouse('rose','wide',path('M-72 260Q0 286 72 260L49 307L0 344L-49 307Z',P('paleRose'))+buttonStrip+pair(path('M4 300Q54 258 59 300Q59 337 12 313L55 391L20 377L3 323Z',P('wine')))+stud(0,302,8)));
function dressSkirt(c,span,height,tilt=0){
 const l=span,h=height;
 return dress('M-79 486Q-120 527 -'+l+' '+(h-tilt)+'Q-9 '+(h+48)+' '+l+' '+(h+tilt)+'Q120 533 79 486Z',P(c))+
 repeat(7,i=>{const t=(i-3)/4,x=t*l,y=h+20*(1-t*t)+tilt*t;
 return path('M'+(t*66)+' 502L'+(x-16)+' '+y+'l15 -9L'+(t*60+6)+' 519Z','#231533','none',1,.25)+line('M'+(t*65+8)+' 515L'+(x+13)+' '+(y-27),'#fff1f3',3,.35)})+
 line('M-'+(l-3)+' '+(h-tilt-14)+'Q0 '+(h+32)+' '+(l-3)+' '+(h+tilt-14),gold,2)+belt(P(c))
}
def('bottom5',dressSkirt('irisDress',182,762));
def('bottom6',dress('M-79 488Q-125 541 -106 689L-90 862Q0 883 90 862L107 689Q125 541 79 488Z',P('green'))+pair(line('M67 506L69 847','#94ccc5',1.6))+line('M-89 849Q0 870 90 849',gold,2)+belt('#152f3d'));
def('bottom7',dressSkirt('rose',190,875)+dressSkirt('wine',169,740)+dressSkirt('paleRose',146,622));
def('bottom8',dressSkirt('slate',186,804,123)+pair(stud(60,518))+jewel(0,495,.73));
def('bottom9',dress(shorts,P('denim'))+pantLine+pair(line('M8 661L114 661M4 610L4 635','#c3e4fd',7)+line('M9 654L113 654','#35436b',2))+belt('#684435'));
def('bottom10',dress(wtr,P('slate'))+repeat(9,i=>line('M'+((i-4)*17)+' 506L'+((i-4)*31)+' 1144',i%2?'#9994c4':'#191b37',i%2?3:11,.66))+belt('#772944',false)+pair(dress('M0 487L50 474L46 523L4 498L63 620L25 608Z',P('wine'))));
def('bottom11',dress(jeans,P('leather'))+pantLine+pair(dress('M37 599H112L107 691H38Z',P('green'))+line('M37 613L76 632L110 611','#a4c5bc',3)+stud(75,624)+line('M43 735L98 759M43 776L99 788','#697577',6))+belt('#262d32'));
function shoe(c,heel=0,strap=false){
 return dress('M-25 4Q0 14 20 8Q44 47 64 49Q82 59 67 70Q32 83 4 49L-16 43L-18 79L-26 79Z',P(c))+
 path('M-18 6Q-8 26 23 32L42 38Q22 21 16 6Z',skin)+line('M-22 42Q22 47 33 68Q52 80 69 67',gold,2)+(heel?'':dress('M-25 39L-24 74L20 79L54 76L32 66Z',P(c)))+(strap?line('M-15 4L21 31',ink,8)+stud(7,17):'')+line('M34 55Q51 64 65 57','#ffebca',2.5)
}
def('shoe3',footpair(shoe('wine',1)));
def('shoe4',footpair(dress('M-36 -232Q1 -219 39 -232L28 -25L33 3L23 18L-26 21L-32 -14Z',P('choco'))+line('M-35 -222Q0 -211 36 -222M-30 -29L31 -42',gold,4)+line('M-15 -196L-7 -47','#e5bcad',4,.51)+shoe('choco')));
def('shoe5',footpair(sock+shoe('leather',0,true)));
def('shoe6',footpair(shoe('rose')+move(36,43,group('scale(.35)',silkTie).replace('scale(.35)','scale(.32) translate(0 -310)'))));
def('shoe7',footpair(dress('M-26 -135L29 -135L35 15L79 52L79 77L38 81L-28 69Z',P('leather'))+repeat(6,i=>line('M-13 '+(-108+18*i)+'l35 12m0 -12l-35 12','#ccc0ae',3))+line('M-27 59L40 73L77 69','#746a85',5)+line('M-27 -120H28','#77718f',6)));
// Fixed indices belong only to this visual guide. Runtime IDs are resolved from actual records.
const tags=[
 'wavy hair|bob cut|short hair|long hair|ponytail|twintails|loose side braid|hair bun|half-up hairstyle|flipped-out ends|medium hair|pixie cut|bowl cut|wolf cut|layered hair|long layered hair|side ponytail|high ponytail|low ponytail|pigtails|french braid|double hair buns|drill curls|loose curls|tight curls|fluffy hair|hime cut|medium-length loose waves|outward-flipped bob|blunt bob haircut|layered medium hair with curled ends|low chignon|braided half-up hairstyle|single long braid|spiky short hair|straight hair|bald|afro hairstyle|dreadlocks|undercut|long spiky hair|textured tousled short hair|wet hair|half-up long hair|braided hair|messy hair|slicked-back hair|fishtail braid|shaved sides|buzz cut|long braided hair|hair streaming backward in the wind|hair lifted by rising energy|hair fanning out with spinning motion|wet strands of hair clinging to the face|ponytail sweeping in a wide arc|neat short haircut|fade haircut|crew cut|subtle faux hawk hairstyle|short center-part hairstyle|mushroom cut with shaved sides|pompadour hairstyle|wet-look slicked-back hair|high hair bun|loose flowing long hair'.split('|'),
 'side-swept bangs|blunt bangs|wispy see-through bangs|center part|hair over one eye|forehead exposed|curtain bangs|swept-up bangs|wind-tousled bangs|bangs|classic side part hairstyle|face-framing layers|side-parted hairstyle'.split('|'),
 hKeys.map(v=>v+' hair'),
 'gentle smile|expressionless|big smile|winking|blushing|angry expression|sad expression|surprised expression|serious expression|smug expression|troubled expression|sleepy expression|jitome, half-lidded unimpressed eyes|closed eyes|crying|puffed cheeks|laughing|sparkling eyes'.split('|'),
 eKeys.map(v=>v+' eyes'),
 'white blouse|turtleneck sweater|jacket|sailor top|hoodie|corset|shirt|polo shirt|denim shirt|striped shirt|sweater|cardigan|vest|long-sleeved blouse|kimono top|military coat|leather armor top|armor chestplate|high-collared tunic|silk blouse'.split('|'),
 'pleated skirt|long skirt|skinny jeans|shorts|wide-leg pants|flared skirt|pencil skirt|layered skirt|asymmetrical skirt|denim shorts|hakama pants|cargo pants'.split('|'),
 'loafers|ankle boots|sneakers|high heels|knee-high boots|Mary Jane shoes|ballet flats|combat boots'.split('|')
];
const legend=[
 'ウェーブ|ボブ|ショート|ロング|ポニーテール|ツインテール|サイド三つ編み|お団子|ハーフアップ|外ハネ|セミロング|ベリーショート|マッシュ|ウルフカット|レイヤー|ロングレイヤー|サイドテール|高めポニー|低めポニー|おさげ|編み込み|お団子ツイン|ドリル巻き|ゆる巻き|強い巻き髪|ふわふわ|姫カット|ゆるウェーブ|外ハネボブ|切りっぱなし|くびれミディ|シニヨン|編み込みハーフ|一本三つ編み|スパイキー|ストレート|髪なし|アフロ|ドレッドヘア|ツーブロック|長い逆立ち髪|無造作ショート|濡れ髪|ロングハーフ|三つ編み|くせ毛|オールバック|フィッシュボーン|刈り上げ|坊主頭|長い編み込み|風になびく髪|浮き上がる髪|回転で広がる髪|頬に沿う濡れ髪|弧を描くポニー|爽やかショート|フェード|クルーカット|ソフトモヒカン|センター短髪|刈り上げマッシュ|リーゼント風|濡れたオールバック|高いお団子|ほどいたロング'.split('|'),
 '斜め前髪|ぱっつん|シースルー|センター分け|片目隠し|前髪なし|カーテンバング|アップバング|風で乱れた前髪|前髪あり|七三分け|顔まわりレイヤー|サイドパート'.split('|'),
 hairColors.map(v=>v[0]),
 '微笑み|無表情|満面の笑み|ウインク|照れ|怒り|悲しみ|驚き|真剣|得意げ|困り顔|眠そう|ジト目|目を閉じる|泣いている|頬をふくらます|口を開けて笑う|目を輝かせる'.split('|'),
 irisColors.map(v=>v[0]),
 '白いブラウス|タートルネック|ジャケット|セーラー上衣|パーカー|コルセット|シャツ|ポロシャツ|デニムシャツ|ボーダー|セーター|カーディガン|ベスト|長袖ブラウス|着物の上衣|軍用コート|革の胸鎧|胸当ての鎧|ハイカラー|シルクブラウス'.split('|'),
 'プリーツ|ロングスカート|スキニー|ショートパンツ|ワイドパンツ|フレア|タイトスカート|重ねスカート|アシンメトリー|デニムショート|袴|カーゴパンツ'.split('|'),
 'ローファー|ショートブーツ|スニーカー|ハイヒール|膝丈ブーツ|ストラップ靴|バレエシューズ|戦闘ブーツ'.split('|')
];
const looks=[
 ['月夜のリボン',0,0,0,0,0,0,0,0],['休日のカフェ',1,2,2,2,5,1,1,0],
 ['都会のシック',4,3,1,1,6,2,4,1],['夏の海辺',9,2,9,3,1,3,3,2],
 ['ストリート',5,4,7,5,3,4,2,2],['森のアトリエ',6,1,3,4,2,5,1,1],
 ['桜の季節',31,6,6,0,15,14,10,6],['星騎士',33,2,17,8,9,17,11,7],['美術館で',29,1,1,9,12,11,6,3]
];
const slotKeys=['hairStyle','hairStyle','hairColor','expression','eyeColor','upper','lower','feet'];
const extraMatches={
 3:[[/smiling|warm smile|gentle expression|cheerful|affectionate|kind smile|happy|relieved|glee|satisfied|admiring/,0],[/laugh|tears of joy|toothy grin/,2],[/shy|bashful|embarrass|subtle blush/,4],[/frustrat|angry|anger|glaring|grumpy|annoyed/,5],[/tear|lonely|moist eyes|sad/,6],[/surpris|startled|shaken|stunned|frightened|puzzled|shock|curious/,7],[/confident|mischievous|smirk/,9],[/nervous|worried|troubled|confused|flustered|disappointed/,10],[/sleepy|dreamy/,11],[/disdain|half-lidded|bored|unimpressed|narrowed/,12],[/pout|displeased|puffed/,15],[/determined|intense|resolute|stern|sharp|cold gaze|serious/,8],[/calm|thoughtful|distant gaze/,1]],
 4:[[/blue eyes/,1],[/violet eyes/,3],[/golden eyes/,10],[/red eyes/,9]],
 5:[[/sailor (?:top|blouse|school blouse)/,3],[/blouse/,13],[/hoodie/,4],[/cardigan/,11],[/sweater/,10],[/armor|breastplate|chestplate/,17],[/jacket|blazer/,2],[/vest|waistcoat/,12],[/shirt/,6],[/kimono top/,14],[/corset/,5]],
 6:[[/pleated/,0],[/long (?:dress )?skirt/,1],[/denim shorts/,9],[/shorts/,3],[/jeans|fitted trousers|leggings/,2],[/hakama/,10],[/trousers|pants|slacks/,4],[/short skirt|miniskirt/,0],[/skirt/,5]],
 7:[[/ankle boots/,1],[/sneakers|trainers/,2],[/heels/,3],[/combat boots/,7],[/boots/,4],[/loafers|dress shoes/,0],[/flats/,6]]
};
function match(i,t){
 if(i===3&&t==='embarrassed smile')return 18;
 const exact=tags[i].indexOf(t);if(exact>=0)return exact;
 return extraMatches[i]?.find(([rule])=>rule.test(t.toLowerCase()))?.[1]??-1
}
const notes=[
 '長い髪がゆるく波打つ|あごの辺りで丸くそろえる|襟足を短く、耳まわりを軽く|肩より長くおろす|後ろでひとつに結ぶ|左右の高い位置で結ぶ|片側の肩でゆるく編む|丸くまとめた髪|上だけ結び、下はおろす|肩の辺りで毛先が外に向く|肩から鎖骨くらいの長さ|耳周りも襟足もごく短い|丸い帽子のようなシルエット|上に丸み、細長い襟足|段を入れ軽さを出す|長い髪に段差を入れる|耳の横でひとつ結び|頭頂部の近くで結ぶ|首の後ろで低く結ぶ|両耳の下で二つに結ぶ|髪をすくいながら編む|左右に丸いお団子|らせん状に縦に巻く|大きく柔らかいカール|細かく弾むカール|全体に丸くボリュームを出す|頬の横で一直線に切りそろえる|肩下でゆるく波打つ|ボブの毛先が外に向く|毛先が一直線にそろう|首の辺りがくびれ毛先が広がる|襟足近くで丸くまとめる|編んだ髪を後ろでまとめる|長い三つ編みを一本垂らす|毛先がツンと立つ|まっすぐに伸びる長い髪|前髪は表示されません|細かなカールが丸く広がる|束状の髪を何本も垂らす|耳の上を短く刈り上げる|長い髪が上に立ち上がる|短く動きのある毛先|細い毛束と光沢|長い髪の上半分を結ぶ|髪を三つの束に分けて交互に編む|毛先が不規則な方向に跳ねる|額から後ろに髪を流す|魚の骨のように細かく編み込む|耳のまわりをごく短く刈る|頭の形に沿って短くそろえる|胸より下まで編み込む|風を受けて横へ流れる|力で毛先が上に舞い上がる|回転に合わせて左右に広がる|濡れた細い毛束が頬にかかる|結んだ髪が大きくしなる|耳のまわりがすっきりした短髪|下に向けて段階的に短くなる|頭頂部を少し長めにした短髪|中央だけを短く立てる|短い髪を中央で分ける|丸い髪の下を短く刈る|前髪をふくらませて後ろへ流す|濡れた髪を後ろへ流す|頭の上で丸く結ぶ|長い髪をゆったりとおろす'.split('|'),
 '片側へゆるやかに流す|眉の高さで毛先をそろえる|隙間から額が透ける|中央で分けて額を見せる|長い前髪が片目を覆う|額をすっきりと出す|中心から左右に弧を描く|前髪を根元から立ち上げる|風になびき毛束が交差する|自然に眉の上までおろす|左右の毛量を変えて分ける|頬に沿う長めの毛束|片側から反対側へ大きく分ける'.split('|'),[],
 '口角を少し上げた穏やかな顔|口を閉じてまっすぐ見る|目を細めてにっこり笑う|片目を閉じた笑顔|頬を染めてはにかむ|眉をつり上げてにらむ|眉を下げて涙ぐむ|目と口を丸くする|眉を寄せて口を結ぶ|片方の口角を上げる|眉を下げて口をすぼめる|まぶたを下げてあくびをする|半目でじっと見る|両目を静かに閉じる|涙が頬を伝う|頬を膨らませ口をとがらす|両目を開いた明るい笑顔|瞳に星のような光が入る'.split('|'),[],
 '紺のリボンと白いパフスリーブ|首を包むピンクのニット|黒地に金の縁取り|水色の襟と赤いスカーフ|ラベンダー色のフード付き|深緑の身頃と編み上げ|白い襟とボタン|小さな襟の半袖|両胸にポケット|白と紺の横しま|編み目が見えるニット|前を開けた薄紫の羽織り|茶色の前開きベスト|手首まで覆う白い袖|重ねた襟と帯|金ボタンと肩章|革のベルトを重ねた身頃|銀色の胸当て|立ち襟と肩の開き|柔らかいピンクの生地'.split('|'),[],[]
];

// Extend the drawing tables in place so previously saved indices are unchanged.
{
 const add=(i,v,name,svg,note='')=>{def(['top','bottom','shoe'][i-5]+tags[i].length,svg);tags[i].push(v);legend[i].push(name);if(i===5)notes[5].push(note)};
 const top=(key,name,draw,hint)=>add(5,key,name,draw,hint),low=(key,name,draw)=>add(6,key,name,draw),foot=(key,name,draw)=>add(7,key,name,footpair(draw));
 const trim=pair(line('M81 269L24 365L20 471M14 465L70 449',gold,4)+stud(46,394,5));
 const lace=pair(repeat(6,i=>oval(7+12*i,288-0.31*i*i,7,10,'#fff7ea',1,'#c696a3',1.5)));
 const shawl=(c,d='')=>pair(dress('M5 285Q55 226 113 269L180 524L123 493L57 372Z',P(c))+line('M13 290L123 480L167 509',gold,3)+d)+jewel(0,290,1.18);
 const ribbon=pair(dress('M0 300Q55 266 50 305L48 319L13 310L38 370L13 356Z',P('wine')))+stud(0,304,9);
 const bib=dress('M-53 254Q0 277 53 254L39 371L0 389L-39 371Z',P('porcelain'))+buttonStrip+lace;
 const diagonal=(c)=>dress('M-79 268L-44 248L80 402L77 437Z',P(c))+line('M-48 260L78 416',gold,2);
 const shell=(c)=>pair(dress('M0 322Q49 264 95 308L104 363L68 410L0 390Z',P(c))+line('M0 332Q49 276 94 315M3 376L64 392L99 350',gold,4)+stud(78,324,5))+jewel(0,342,1.4);
 top('crop top','ショート丈',pair(dress(summer,P('sky')))+dress('M-87 265Q-49 253 0 264Q49 253 87 265L100 351L83 421Q0 434 -83 421L-100 351Z',P('sky'))+roundNeck+line('M-85 400Q0 414 85 400','#fcf6ef',9)+gleam(0,341,24),'水色に白いライン');
 top('robe','ローブ',blouse('irisDress','wide',diagonal('slate')+trim+jewel(0,327,1.3)),'ゆったりした紫の袖');
 top('casual shirt','カジュアルシャツ',blouse('sky','long',buttonStrip+collar+line('M33 328H78V370H33Z','#e0eeff',3)),'胸ポケット付き');
 top('oversized sweater','ゆるニット',blouse('paleRose','wide',roundNeck+pair(cable(39,291,9))+dress('M-90 412Q0 453 90 412L104 498Q0 539 -104 498Z',P('paleRose'))+line('M-98 481Q0 512 98 481','#c78e9e',9)),'大きな袖と長めの裾');
 top('waistcoat','ジレ',blouse('cream','wide',collar)+vest('green')+jewel(0,300,.78),'深い緑の前開き');
 top('off-shoulder top','オフショルダー',pair(dress('M95 307L138 301L161 419L105 432Z',P('rose')))+dress('M-104 307Q0 327 104 307L87 484H-87Z',P('rose'))+dress('M-138 291Q0 330 138 291L142 338Q0 367 -142 338Z',P('paleRose'))+jewel(0,329,.76),'肩を見せたフリル襟');
 top('tailored blazer','ブレザー',blouse('slate','long',dress('M-48 253L0 398L48 253Z',P('porcelain'))+collar+pair(dress('M45 251L77 271L54 294L71 301L2 406Z',P('denim'))+line('M21 435L75 426',gold,4))+stud(0,422,6)),'紺の折り襟に金ボタン');
 top('dress shirt','ドレスシャツ',shirt+pair(line('M21 294V443M32 299V437','#c4bfda',2))+ribbon,'白シャツに赤い蝶結び');
 top('formal waistcoat','正装ベスト',shirt+vest('black')+ribbon+line('M4 414Q41 463 76 421',gold,3),'黒地に金のチェーン');
 top('embroidered jacket','刺繍ジャケット',blouse('wine','long',trim+pair(repeat(4,i=>gleam(74-i*12,289+i*20,10,gold)))+jewel(0,294,1)),'金の星模様');
 top('chainmail shirt','鎖かたびら',blouse('slate','long','<g clip-path="url(#stripeclip)">'+repeat(15,i=>line('M-99 '+(273+14*i)+'q8 16 16 0'+('t16 0'.repeat(12)),'#a9bad4',2.7))+'</g>'+roundNeck+diagonal('choco')),'鎖の編み目と革の帯');
 top('ceremonial robes','礼装ローブ',blouse('porcelain','wide',trim+diagonal('wine')+jewel(0,303,1))+shawl('cream'),'金縁の白い肩掛け');
 top('mage cloak','魔導士の外套',blouse('slate','wide',trim)+shawl('irisDress',gleam(114,332,13,gold)+gleam(132,412,9,gold)),'星飾りの外套');
 top('armored jacket','装甲ジャケット',blouse('leather','long',trim+shell('green')+pair(line('M117 397L142 392M120 417L148 412',gold,6))),'緑の胸当てと袖の補強');
 top('fur-lined cloak','毛皮の外套',blouse('brown','long',trim)+shawl('choco',repeat(8,i=>oval(17+i*14,288-25*Math.sin(i*.46),18,18,P('cream')))),'毛皮の縁取り');
 top('maid blouse','メイドブラウス',blouse('black','wide',bib+ribbon+pair(line('M65 268L70 367L48 452','#fff9ed',14))),'白い胸元にリボン');
 top('nurse uniform top','ナース上衣',blouse('porcelain','cap',collar+pair(line('M33 282V480','#e094af',4)+repeat(4,i=>stud(23,320+33*i,4)))+line('M52 333H76M64 321V345','#b34068',6)),'淡いピンクの縁取り');
 top('blouse','フリルブラウス',blouse('paleRose','cap',roundNeck+lace+buttonStrip+jewel(0,302,.78)),'花びらのような襟');
 top('coat','コート',blouse('brown','long',pair(dress('M31 253L89 284L18 347Z',P('cream'))+repeat(4,i=>stud(24,350+i*34,6)))+line('M-84 434H84','#58312f',10)+stud(0,434,10)),'キャメル色のダブルボタン');
 top('dress bodice with breastplate','鎧ドレスの上衣',blouse('wine','wide',trim+lace+shell('porcelain')),'銀の装飾とワインレッドの袖');
 const pants=(c,d,extra='')=>dress(d,P(c))+pantLine+extra+belt(P('leather'));
 low('short skirt','ミニスカート',dressSkirt('denim',139,649));
 low('trousers','トラウザーズ',pants('brown',wtr,pair(line('M49 517L78 1140','#edbf90',3))));
 low('leggings','レギンス',dress(jeans,P('black'))+pair(line('M88 598L82 820L91 1120','#5c5579',4))+belt('#262234'));
 low('long dress skirt','ロングドレス',dressSkirt('wine',226,1122)+dressSkirt('wine',174,761,94)+jewel(0,498,.9));
 low('leather pants','レザーパンツ',pants('leather',jeans,pair(line('M95 600L75 800L87 1084','#998eae',4)+line('M47 752L94 745M44 768L93 762',gold,4))));
 low('culottes','キュロット',dress('M-80 487H80L144 748L13 765L0 620L-13 765L-144 748Z',P('green'))+pair(line('M36 510L62 742M55 510L87 740','#89aaa8',3))+belt('#47363a'));
 low('track pants','ジャージ',pants('denim',jeans,pair(line('M86 542L89 750L84 970L91 1144','#f3f4f8',10))));
 low('slacks','スラックス',pants('slate',wtr,pair(line('M41 530L71 1139','#9c9dc3',2))));
 low('armored skirt','装甲スカート',dressSkirt('slate',157,732)+pair(repeat(3,i=>dress('M16 '+(636-i*66)+'l124 -19l-17 -75l-109 23Z',P('sky'),ink,2)+stud(87,584-i*55,6)))+belt('#45314d'));
 low('maid skirt','メイドスカート',dressSkirt('black',208,962)+dressSkirt('porcelain',139,866)+pair(stud(73,510,6)));
 low('split skirt','スリットスカート',dress('M-82 488H82L137 998L71 1008L53 728L12 1019L-142 996Z',P('irisDress'))+line('M21 992L53 686L77 998',gold,3)+belt(P('slate')));
 low('battle kilt','戦闘用キルト',dressSkirt('green',153,697)+pair(repeat(4,i=>line('M-119 '+(591+i*28)+'h238','#acb689',3,.47))+line('M19 513L28 699M56 514L86 690',gold,3))+belt('#3e2930'));
 const boot=(c,h)=>dress('M-32 -'+h+'Q0 -'+(h-16)+' 31 -'+h+'L29 20L-27 22Z',P(c))+line('M-31 -'+(h-14)+'q24 11 60 0',gold,5)+shoe(c);
 const sandal=shoe('brown')+line('M-8 3L26 45L44 35M8 30L14 15',gold,6);
 foot('boots','ブーツ',boot('brown',157)+stud(18,-104,6));
 foot('sandals','サンダル',sandal);
 foot('platform boots','厚底ブーツ',boot('leather',113)+dress('M-27 58L66 67L72 84H-30Z',P('black'))+line('M-22 69L62 75','#aea4cd',3));
 foot('dress shoes','革靴',shoe('black')+line('M9 10L-3 28M19 20L9 33M30 29L24 40','#b99165',3));
 const wooden=(color,high)=>dress('M-29 42L72 51L70 62H-29Z',P(color))+pair(line('M14 62V81',P(color),high?15:7))+dress('M-20 0L18 1L58 50L-23 43Z',P('cream'))+line('M-19 24L23 34L34 22','#a22a3b',8);
 foot('geta sandals','下駄',wooden('choco',true));
 foot('wooden clogs','木靴',shoe('brown')+dress('M2 37Q54 12 75 62L62 73L23 60Z',P('cream'))+line('M-22 70H65','#945842',6));
 foot('armored boots','装甲ブーツ',boot('slate',214)+repeat(4,i=>dress('M-28 '+(-151+38*i)+'l31 15l24 -18l3 -39l-26 19l-33 -14Z',P('sky')))+stud(3,-153,8));
 foot('winged sandals','翼のサンダル',sandal+dress('M16 9Q21 -33 73 -58L60 -30L76 -34L50 -14L63 -15Q46 9 16 9Z',P('porcelain'))+stud(21,4,7));
 looks.push(['海風のテラス',3,2,9,0,1,20,12,9],['古塔の賢者',21,3,8,1,6,21,22,8],['休日の図書館',1,1,3,0,2,22,17,11],['冬の散歩道',11,7,2,2,5,23,14,10],['薬草店の店主',6,6,4,0,8,24,13,8],['夕暮れの庭',16,2,7,4,3,25,5,9],['街の案内人',4,10,5,0,10,26,19,11],['音楽会の夜',29,3,1,0,7,28,19,11],['紅の礼装',12,0,6,8,5,29,15,3],['森の斥候',10,4,3,9,2,30,23,14],['白き神官',8,9,17,0,0,31,1,15],['星読みの魔女',33,5,12,17,3,32,22,10],['夜明けの衛兵',2,7,0,8,1,33,20,14],['午後の紅茶',5,1,2,0,5,35,21,5],['薔薇の騎士',31,6,17,8,9,39,15,14]);
}


{
 const clip=(id,d)=>{defs+='<clipPath id="sf'+id+'" clipPathUnits="userSpaceOnUse">'+path(d,'white')+'</clipPath>'};
 clip('split','M-350 -90H0V955H-350Z');
 clip('two','M-350 12Q34 15 3 104Q-42 203 350 265V980H-350Z');
 clip('inner','M-350 137H350V955H-350Z');
 clip('roots','M-350 -95H350V113Q205 40 106 74Q23 25 -4 57Q-70 50 -120 83L-350 101Z');
 clip('streak','M-51 -15Q21 25 43 220L91 596L128 601Q70 262 37 89Q25 9 -51 -15ZM-64 -15Q-115 35 -93 165L-129 549H-85Q-90 158 -75 105Q-85 50 -64 -15Z');
 clip('mesh',repeat(12,i=>'M'+(i*31-171)+' -24q-27 84 -12 209l-17 450h13l14 -470q-12 -150 2 -189Z'));
 clip('accent','M7 -3Q-70 62 -63 185L-80 611H-32Q-63 75 7 -3ZM50 0Q99 42 92 246L110 589H142Q106 206 107 180Q111 47 50 0ZM133 5L171 495H190L151 5Z');
 for(const [id,y] of [['short',88],['long',221],['end',340],['mid',130],['curl',60]]){
  clip(id,'M-350 '+y+'q105 40 190 -6t145 5t154 -6t211 7V961H-350Z');
  defs+='<linearGradient id="sfFade'+id+'" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="'+(y-55)+'" y2="'+(y+70)+'"><stop stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="sfSoft'+id+'" x="-360" y="-100" width="720" height="1060" maskUnits="userSpaceOnUse"><rect x="-360" y="-100" width="720" height="1060" fill="url(#sfFade'+id+')"/></mask>'
 }
}



{
 const cheek=pair(oval(46,170,28,14,paint('rouge'),.8)+line('M32 171l2 -5m7 5l3 -6m7 6l3 -6','#e98083',1.4));
 const beads=pair(oval(36,159,14,3,'#b0e1ff',.8)+oval(43,158,5,1.7,'#fff'));
 const sweat=path('M61 133Q55 149 58 153C67 163 70 151 61 133Z','#cff1fa','#88a7cd',1)+line('M61 144L60 151','#fff',1.8);
 const softSmile='M-13 191Q0 201 13 191',worry='M-10 196Q0 188 10 196';
 const faces=[
  ['bashful smile','照れ笑い',4,4,'M-12 191Q-2 200 13 191Q0 207 -12 191Z',cheek,'頬を染めて控えめに笑う'],
  ['teary eyes','涙目',6,6,worry,beads+cheek,'目のふちに涙をためる'],
  ['mischievous smile','いたずらっぽい笑み',1,0,'M-17 189Q-6 198 18 185Q-5 210 -17 189Z',path('M6 191L12 189L9 195Z','white'),'片側の口角を上げる'],
  ['cold gaze','冷たい視線',5,5,'M-12 193H12','','まぶたを下げて見つめる'],
  ['gentle expression','優しい表情',0,0,softSmile,pair(oval(42,173,27,13,paint('rouge'),.45)),'目尻を下げた優しい笑み'],
  ['puzzled expression','疑問顔',7,4,'M-4 193Q0 186 4 193Q4 201 -4 197Z','','片方の眉を上げる'],
  ['confident expression','自信のある表情',5,5,'M-16 189Q-4 200 15 188',gleam(42,140,3),'眉を上げて堂々と笑う'],
  ['grumpy expression','不機嫌',5,5,'M-9 193Q-4 190 1 192Q6 190 10 193',pair(line('M44 170l3 -4m4 5l4 -4','#bc7277',1.2)),'口を結び、眉をひそめる'],
  ['frightened expression','怯え',7,7,'M-9 198Q-6 181 4 188L10 198Q2 201 -9 198Z',sweat+beads,'目を見開き、口元がこわばる'],
  ['relieved expression','安心した表情',2,2,softSmile,cheek,'目を閉じてほほえむ'],
  ['flustered expression','焦り',7,7,'M-12 195L-5 187L0 191L7 186L14 198Z',cheek+sweat,'こめかみに汗を浮かべる'],
  ['determined expression','決意の表情',5,5,'M-14 193Q0 191 14 193',pair(gleam(35,152,4,'#fff9cf'))+line('M-10 194H10','#fff5f3',1.8),'眉に力を込め、前を見据える']
 ];
 faces.forEach(([key,label,a,b,mouth,extra,note],j)=>{
  const n=tags[3].length;
  const eyes=flip(eye(a,false))+eye(b,true),r=j===3?.62:j===4?.82:j===7?.8:j===11?.88:1;
  const eyelids=group('translate(0 '+(143*(1-r))+') scale(1 '+r+')',eyes);
  def('face'+n,eyelids+path(mouth,mouth.endsWith('Z')?'#a84a60':'none','#853c54',1.85)+extra);
  tags[3].push(key);legend[3].push(label);notes[3].push(note)
 });
 // Helpers for motion silhouettes; garment gradients retain their highlights.
 for(let i=1;i<itemColorPalette.length;i++){
  const c=itemColorPalette[i][2];
  defs+=grad('dye'+i,[tint(c,'#20162f',.38),tint(c,'#202852',.1),tint(c,'#fff',.15),c,tint(c,'#241f45',.35)],true)
 }
 const clip=(name,d)=>{defs+='<clipPath id="'+name+'">'+path(d,'white')+'</clipPath>'};
 clip('atTorso','M-97 248Q-120 279 -95 332L-106 384L-88 493L-87 551H87L88 493L106 384L95 332Q120 279 97 248V192H-97Z');
 clip('mixBelt','M-235 188H235V505H-235Z');
 clip('atRight','M-450 450H2V1290H-450Z');clip('atLeft','M2 450H450V1290H2Z');
 clip('atLap','M-310 380H310V610H-310Z');
 clip('arcThigh','M-480 480H480V881H-480Z');clip('arcCalf','M-480 842H480V1292H-480Z');
 for(const id in pieces){
  const prefix=id.match(/^(top|bottom|shoe)\d+$/)?.[1];if(!prefix)continue;
  pieces[id]=pieces[id].replace(/url\(#(porcelain|slate|wine|green|cream|denim|rose|sky|irisDress|black|brown|paleRose|choco|leather)\)/g,x=>'var(--'+prefix+','+x+')')
   .replaceAll('stroke="'+gold+'"','stroke="var(--thread,'+gold+')"').replaceAll('fill="'+gold+'"','fill="var(--thread,'+gold+')"')
 }
}


const sizeBoxes=[[-154,12,308,273],[-246,1,492,537],[-279,-12,558,1284]];
const specs=legend;
const hairFrame=a=>[11,12,39,46,48,49,56,57,58,59,60,61,62,63].includes(a)?[-148,0,296,280]:[50,55,51,53].includes(a)?[-241,-11,482,441]:[-199,-10,398,386];
function layerIds(v){
 const [a,b,,e,,t,l,f]=v;
 const fringe=a===36?'smooth':a===49?'cropHead':a===58?'crewHead':'bang'+b;
 const gloss=({54:'wetFringe',62:'rollFront',63:'sleek'})[a]||'smooth';
 return [[36,49,58].includes(a)?'smooth':'skull','back'+a,'legs','shoe'+f,'neck','arms','top'+t,'bottom'+l,a===36?'cleanHead':'skinface','face'+e,'earrings','front'+a,fringe,gloss,a!==36&&v[8]?'sprout':'smooth']
}
function bodyPieces(v,sample=-1){
 const ids=layerIds(v);
 const list=sample>=5&&sample<=7?[[6],[7],[3]][sample-5]:sample===0?[0,1,4,5,6,8,9,10,11,12,13,14]:sample===1||sample===3?[0,1,4,8,9,10,11,12,13,14]:null;
 return (list?list.map(i=>ids[i]):ids).map(id=>use(id)).join('')
}
function figure(v,box,sample=-1,cls=''){
 return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="figure '+cls+'" viewBox="'+box.join(' ')+'" style="'+baseColors(v[2],v[4])+'" stroke-linejoin="round" stroke-linecap="round" preserveAspectRatio="xMidYMid meet">'+bodyPieces(v,sample)+'</svg>'
}
const prefix=s=>s.replaceAll('id="','id="saV6-').replaceAll('href="#','href="#saV6-').replaceAll('url(#','url(#saV6-');
const banks=new WeakMap();
function mount(box,html,main=false){
 if(!banks.has(box)){box.innerHTML=main?prefix(defs):defs;banks.set(box,new Set())}
 const seen=banks.get(box);let chunk='';
 for(const [,id]of html.matchAll(/href="#([^"]+)"/g)){
  if(!pieces[id]||seen.has(id))continue;seen.add(id);chunk+=pieces[id];
 }
 if(chunk)box.insertAdjacentHTML('beforeend',main?prefix(chunk):chunk);
 return main?prefix(html):html
}
return cached={defaultFringe,hairFrame,ghostFringe,specs,tags,notes,looks,match,slotKeys,defs,pieces,layerIds,figure,baseColors,sizeBoxes,hairColors,irisColors,oval,path,gleam,group,line,repeat,grad,mount};
}

function start(root,view,dialog){
const {defaultFringe,hairFrame,ghostFringe,specs,tags,notes,looks,match,slotKeys,defs,pieces,layerIds,figure,baseColors,sizeBoxes,hairColors,irisColors,oval,path,gleam,group,line,repeat,grad,mount}=art();
const app=root.querySelector('.model');
const $=id=>root.getElementById(id);

const gearKeys=slGear().slots.map((_,j)=>j+12),gearNames=slGear().titles,gearRows=view.gear.rows;
const features=bpUI?.appearance(view.id,view.bpActor);

let wardrobeGroup=0,dyeIndex=0;
let motionTab=0;
function chooseExtra(i){
 if(part===14){
  if(!i&&!model[22])return;
  modify(v=>{v[22]=i;v[42]=0},[22]);return
 }
 if(part===15){modify(v=>{v[23+dyeIndex]=i},[23]);return}
 if(part===16){modify(v=>{v[29]=v[29]===i?0:i},[29]);return}
}
function extraThumb(i){
 const m=personal?model.slice():fresh([1,0,2,0,6,6,0,0]);
 if(part===14){m[22]=i;m[42]=0}
 else if(part===16){
  m[29]=i;
 }
 const box=swBox(m),fig=styled(m,box);
 return '<span class="picture">'+mount($('parts'),fig)+'</span>'
}
function extraTiles(tray,reset,old){
 const sig=personal&&[14,16].includes(part)?part+'-'+model.map((v,i)=>(part===16?i===29:[22,42].includes(i))?'':v).join('~'):'';
 const refresh=tray.dataset.previewKey!==sig;tray.dataset.previewKey=sig;
 const bar=$('sfConfig');bar.replaceChildren();bar.hidden=false;bar.dataset.section=part;
 const controls=(name,label,list,active,fn)=>{
  let s=document.createElement('select');s.setAttribute('aria-label',label);s.dataset.input=name;
  list.forEach((t,j)=>s.add(new Option(t,j,false,active===j)));
  s.onchange=()=>fn(+s.value);bar.append(s);return s
 };
 const button=(label,fn)=>{
  const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;bar.append(b);return b
 };
 const swatch=(col)=>{const s=document.createElement('i');s.className='swDot';s.style.backgroundColor=col;bar.append(s)};
 const caption=(name,text)=>{$('name').textContent=name;$('caption').textContent=text;$('caption').title=text};
 const list=[],add=(i,title,art='',on=false,tag='')=>list.push({i,title,art,on,tag});
 const none='<span class="picture none"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="33" stroke="currentColor" stroke-width="4" fill="none"/><path d="M26 74L74 26" stroke="currentColor" stroke-width="4"/></svg></span>';
 if(part===14){
  controls('filter','衣装の分類',swGroups,wardrobeGroup,i=>{wardrobeGroup=i;renderTiles(true)});
  modeButtons(bar);
  const off=button('解除',()=>chooseExtra(0));off.disabled=!model[22];
  for(let i=1;i<ensembles.length;i++){
   if(wardrobeGroup&&ensembles[i][2]!==wardrobeGroup||!view.ext.references[i])continue;
   add(i,ensembles[i][1],'',model[22]===i)
  }
  caption(model[22]?fitLabel(model):'衣装セット',list.length+'着・「服装」で部分変更')
 }else if(part===15){
  if(!swAvailable(model,dyeIndex))dyeIndex=0;
  const active=model[23+dyeIndex];
  const dye=controls('dye','色を変える部分',toneSlots.map((t,i)=>i===1&&!swAvailable(model,2)?'衣装の色':t+'の色'),dyeIndex,i=>{dyeIndex=i;renderTiles(true)});
  Array.from(dye.options).forEach((o,i)=>{if(!swAvailable(model,i)){o.disabled=true;o.textContent+=i===5?'（未装備）':'（対象外）'}});
  button('この色を戻す',()=>chooseExtra(0)).disabled=!active;
  button('すべて戻す',()=>modify(v=>v.fill(0,23,29),[23])).disabled=!model.slice(23,29).some(Boolean);
  itemColorPalette.forEach(([key,title,c],i)=>add(i,i?title:'標準色',i?'<span class="picture fabric" style="--color:'+c+'"></span>':none,i===active));
  caption(dye.selectedOptions[0].textContent.replace(/の色$/,'')+'　'+(active?itemColorPalette[active][1]:'標準色'),dyeIndex===5?'装備中の防具に適用':dyeIndex===4?'縁取り・飾りなどに適用':'部分の色を優先します')
 }else if(part===16){
  bar.hidden=false;
  const rail=document.createElement('div');rail.className='motionRail';rail.setAttribute('role','group');rail.setAttribute('aria-label','動作の分類');
  for(const [i,[name]] of poseGroups.entries()){
   const b=button(name,()=>{motionTab=i;renderTiles(true);$('sfConfig').firstChild.children[i].focus({preventScroll:true})});
   press(b,i===motionTab);rail.append(b)
  }
  bar.append(rail);
  for(let i=1;i<=36;i++)if((!motionTab||poseGroups[motionTab].includes(i))&&!maIsHidden('catalog:pose','pose-v39-'+stances[i][0]))add(i,stances[i][1],'',model[29]===i);
  const pose=model[29],gesture=oneHand(pose);
  const hint=!pose?(list.length+'種類のポーズ'):pose>36?'組み合わせの動作・解除で外す':pose===10?'光や炎は「エフェクト」で追加':twoHands(pose)&&(model[12]||model[13])?'装備を外すと両手を表示':gesture&&model[12]&&model[13]?'両手に装備があります':gesture?(model[12]?'左手':'右手')+'のしぐさ':'もう一度タップで解除';
  caption(stances[pose][1],hint)
 }
 // Reuse the visible cards and keep observers for offscreen rows when only the selection changed.
 if(!refresh&&!reset&&list.length&&tray.children.length===list.length&&list.every(({i,tag},n)=>{
  const card=tray.children[n];return card.dataset.opt===String(i)&&(card.dataset.badge||'')===tag
 })){
  list.forEach(({on},n)=>{const b=tray.children[n];if(b.getAttribute('aria-pressed')!==String(on))press(b,on)});
  return
 }
 chooser?.disconnect();
 const frag=document.createDocumentFragment();let count=0;
 for(const {i,title,art,on,tag}of list){
  const b=document.createElement('button');b.type='button';b.className='choice';b.dataset.opt=i;
  press(b,on);b.setAttribute('aria-label',title+(tag?'・'+tag+'で設定中':''));
  let pic=art;
  if(!pic&&count++>=(personal?3:6)&&window.IntersectionObserver){b.dataset.wait=i;pic='<span class="picture"></span>'}
  b.innerHTML=(pic||extraThumb(i))+'<span class="label"></span><span class="mark">'+ico('check')+'</span>';
  b.querySelector('.label').textContent=title;
  if(tag){b.dataset.badge=tag;const badge=document.createElement('small');badge.textContent=tag;badge.className='swBadge';b.append(badge)}
  frag.append(b)
 }
 if(!list.length){const empty=document.createElement('p');empty.className='empty';empty.textContent='表示できる候補がありません';frag.append(empty)}
 tray.replaceChildren(frag);tray.scrollTop=reset?0:old;observeThumbs();
 if(reset)revealSelection()
}
function jumpExtra(tray){
 for(const i of xKeys){
  if(!(i===30&&model[43]!=='[]')&&!changed(i)&&!indices(i).some(j=>model[j]&&(i!==30||fxKeys.includes(j))))continue;
  const b=document.createElement('button');b.className='detail swDetail';b.dataset.jump=({22:14,23:15,29:16,30:17})[i];
  b.innerHTML='<span class="desc"><small></small><span></span><em></em></span>';
  b.querySelector('small').textContent=fieldTitle[i];
  b.querySelector('.desc span').textContent=extraCaption(i,model);
  b.querySelector('em').textContent=changed(i)?'変更中':'設定済み';
  b.classList.toggle('change',changed(i));tray.append(b)
 }
}
function extraReview(i,list,body){
 const box=document.createElement('section'),row=document.createElement('label'),check=document.createElement('input'),text=document.createElement('span'),bold=document.createElement('b');
 box.className='reviewRow';check.type='checkbox';check.dataset.save=i;
 const ok=i===22?model[22]?!!view.ext.references[model[22]]&&fitParts.every((f,j)=>!customized(model,j)||view.values[j+5][model[j+5]]):[5,6,7].every(k=>!!view.values[k][model[k]]):i===30?fxKeys.every(j=>!model[j]||view.ext.fxMap[model[j]]):true;
 check.checked=ok;check.disabled=!ok;
 bold.textContent=fieldTitle[i]+'　'+extraCaption(i,model);
 const message=i===22?(model[42]?fitParts.map((f,j)=>customized(model,j)?names[j+5]+'　'+titleOf(j+5):'').filter(Boolean).join(' ／ '):'選択中の上下・靴を差し替えます。自由入力は残ります。'):i===23?locks.has(22)?'ロック中の服装はそのままです。':'選んだ部分に適用します。未指定の服は見本も反映します。':i===29?view.ext.old?'差し替え元　'+paName(view.ext.old):'ポーズに追加します':'キープしたエフェクトを適用します。固定したカードは保ちます。';
 text.append(bold,document.createTextNode(ok?message:'未登録または非表示のため試着のみ'));row.append(check,text);box.append(row);body.append(box);list.push({i,check})
}


const indices=i=>i===22?[22,42,...[5,6,7].filter(k=>customized(model,k-5))]:i===23?[23,24,25,26,27,28]:i===30?[...Array.from({length:12},(_,j)=>j+30),43]:i===2?[2,8,9,10]:i===4?[4,11]:[i];
const changed=i=>touched.includes(i)&&(i<8&&(!view.slots[i]||view.slots[i].approx)||indices(i).some(j=>model[j]!==view.start[j]));
const pending=()=>[0,1,2,3,4,5,6,7,...gearKeys,...xKeys].filter(i=>!(i>=5&&i<=7&&(model[22]||changed(22)))&&changed(i)&&!(i===30&&vistaUI?.fitFxLocked(view.id)));
const assigned=i=>(i>=5&&i<=7&&customized(model,i-5))||changed(i)||!!view.slots[i];
const schemes=new Map(structuralBuiltin.hairMode);
const fullBox=m=>swBox(m);
const fresh=a=>[...a,'single',-1,-1,-1,...gearKeys.map(()=>''),...blankExtra()];
const basic=a=>Array.isArray(a)&&a.length===8&&a.every((v,i)=>Number.isInteger(v)&&v>=0&&v<specs[i].length);
const valid=m=>Array.isArray(m)&&extraOK(m)&&basic(m.slice(0,8))&&schemes.has(m[8])&&[9,10,11].every(j=>Number.isInteger(m[j])&&m[j]>=-1&&m[j]<specs[j===11?4:2].length)&&gearKeys.every(j=>m[j]===''||gearRows.get(m[j])?.allowed.includes(j-12));
let hairPart=2,eyePart=4,clothesOnly=false,gearMenu=[],selectedPos={11:0,12:1,13:8};
const activeIndex=()=>part===2?hairPart:part===4?eyePart:part;
const gearIndex=()=>12+selectedPos[part];
const titleOf=(i,m=model)=>i>=12?gearRows.get(m[i])?.name||'外す':specs[i>=9?i===11?4:2:i][m[i]];
function fullTitle(i,m=model){
 if(i>=22)return extraCaption(i,m);
 if(i===2)return [2,9,10].filter(j=>m[j]>=0).map(j=>titleOf(j,m)).join(' ＋ ')+(m[9]>=0?'（'+schemes.get(m[8])+'）':'');
 if(i===4&&m[11]>=0)return '左 '+titleOf(4,m)+' ／ 右 '+titleOf(11,m);
 return titleOf(i,m)
}
function selectable(i){
 if(i>=12)return !model[i]||gearRows.has(model[i]);
 return indices(i).every(j=>j===8||model[j]<0||view.values[i][model[j]])
}

function modify(f,keys=[part]){if(keys.length===1&&explainLock(keys[0]===23?23+dyeIndex:keys[0])){renderTiles(false);return}const v=model.slice();f(v);if(!setModel(v,keys))renderTiles(false)}
function alternate(i,excludes){
 const idx=view.values[i].findIndex((x,j)=>x&&j>=1&&!excludes.includes(j));
 return idx<0?specs[i].findIndex((_,j)=>!excludes.includes(j)):idx
}
function config(){
 const bar=$('sfConfig');bar.replaceChildren();bar.hidden=![2,4,8,9,11,12,13].includes(part);
 if(part>=5&&part<=7){
  bar.hidden=false;modeButtons(bar);
  const b=el('button','',customized(model,part-5)?'セットに戻す':'衣装セットへ');
  b.onclick=()=>customized(model,part-5)?choose(model[part]):switchPart(3,14);bar.append(b);return
 }
 if(bar.hidden)return;
 const ctrl=(text,on,fn,idx)=>{
  const b=document.createElement('button');b.type='button';b.textContent=text;
  if(on!=null)press(b,on);b.onclick=fn;
  if(idx!=null){
   const dot=document.createElement('i');dot.style.backgroundColor=(part===2?hairColors[model[idx]][4]:irisColors[model[idx]][3]);b.prepend(dot);
   b.setAttribute('aria-label',text+'　'+titleOf(idx));b.dataset.tone=idx
  }
  bar.append(b);return b
 };
 function select(index){if(part===2)hairPart=index;else eyePart=index;renderTiles(true)}
 if(part===2){
  if(model[hairPart]<0)hairPart=2;
  const selectBox=document.createElement('select');selectBox.setAttribute('aria-label','髪の配色');
  const short={streak:'筋状',split:'左右分け',inner:'インナー',tips:'毛先',roots:'根元',ombre:'グラデ'};
  for(const [key,label] of schemes)selectBox.add(new Option(short[key]||label,key,false,key===model[8]));
  selectBox.onchange=()=>{
   const mode=selectBox.value;hairPart=mode==='single'?2:9;
   modify(v=>{v[8]=mode;if(mode==='single'){v[9]=v[10]=-1}else if(v[9]<0)v[9]=alternate(2,[v[2]])});revealSelection()
  };
  bar.append(selectBox);
  ctrl('基本',hairPart===2,()=>select(2),2);
  if(model[9]!==-1){
   ctrl('2色目',hairPart===9,()=>select(9),9);
   if(model[10]===-1)ctrl('＋3色目',null,()=>{hairPart=10;modify(v=>v[10]=alternate(2,[v[2],v[9]]));revealSelection()});
   else{
    ctrl('3色目',hairPart===10,()=>select(10),10);
    ctrl('×',null,()=>{hairPart=9;modify(v=>v[10]=-1)}).setAttribute('aria-label','3色目を外す')
   }
  }else ctrl('＋2色目',null,()=>{selectBox.value='two';selectBox.onchange()})
 }else if(part===4){
  const odd=model[11]>=0;if(!odd)eyePart=4;
  ctrl('オッドアイ',odd,()=>{eyePart=odd?4:11;modify(v=>v[11]=odd?-1:alternate(4,[v[4]]));revealSelection()});
  if(odd){
   ctrl('左目',eyePart===4,()=>select(4),4);ctrl('右目',eyePart===11,()=>select(11),11);
   ctrl('左右入替',null,()=>{modify(v=>{[v[4],v[11]]=[v[11],v[4]]});revealSelection()})
  }else ctrl('両目',true,()=>select(4),4)
 }else if(part<10){
  for(const [label,value] of [['全体',false],['服装のみ',true]])ctrl(label,clothesOnly===value,()=>{clothesOnly=value;renderTiles(false)})
 }else{
  const positions=part===11?[0,1,2,3]:part===12?[1,0,4,9,5,6,7]:[8,2,3,0,1];
  for(const i of positions){
   const b=ctrl((part===12&&i<2?['右盾','左盾'][i]:i===8?'通常':gearNames[i]),selectedPos[part]===i,()=>{selectedPos[part]=i;renderTiles(true)});
   b.dataset.mount=i;if(model[i+12])b.classList.add('worn')
  }
 }
}
function gearTiles(tray,reset,old){
 chooser?.disconnect();
 const pos=selectedPos[part],now=model[pos+12],cat=part===11?'weapon':part===13?'carry':pos<2?'shield':'armor';
 gearMenu=[null,...Array.from(gearRows.values()).filter(r=>r.cat===cat&&r.allowed.includes(pos)&&(!r.legacy||view.gear.used.has(r.id)||r.id===now))];
 tray.replaceChildren();
 const frag=document.createDocumentFragment();
 gearMenu.forEach((r,j)=>{
  const b=document.createElement('button');b.className='choice';b.dataset.opt=j;
  b.innerHTML='<span class="picture"><svg class="figure" aria-hidden="true" viewBox="-6 -6 112 112">'+(r?r.svg:'<circle cx="50" cy="50" r="32" stroke="#b9d1ed" stroke-width="3" fill="none"/><path d="M28 72L72 28" stroke="#b9d1ed" stroke-width="3"/>')+'</svg></span><span class="label"></span><span class="mark">'+ico('check')+'</span>';
  b.querySelector('.label').textContent=r?.name||'外す';
  if(r)b.dataset.gear=r.id;press(b,now===(r?.id||''));frag.append(b)
 });
 tray.append(frag);
 $('name').textContent=gearNames[pos]+'　'+(gearRows.get(now)?.name||'未装備');
 $('caption').textContent=pos===7&&[1,15].includes(model[6])?'裾で隠れる場合があります':now?'選ぶとこの枠を変更':'人物から見た左右です';
 tray.scrollTop=reset?0:old;if(reset)revealSelection()
}
function chooseGear(j){
 const key=gearMenu[j]?.id||'',idx=gearIndex();
 modify(v=>{v[idx]=key===v[idx]?'':key},[idx])
}
function snapshot(i){
 if(part===8||part===9){
  const ref=part===8?fresh(looks[i].slice(1)):kept[i],v=model.slice();
  if(clothesOnly){for(let j of [5,6,7,22,23,24,25,26,27,42])v[j]=ref[j];return v}
  if(part===9)return ref.slice();
  return [...ref.slice(0,12),...model.slice(12,22),...ref.slice(22,28),...model.slice(28,42),0,model[43]]
 }
 const v=model.slice(),idx=activeIndex();
 if(part>=5&&part<=7&&v[22]){
  const bit=1<<(part-5);
  if((v[42]&bit)&&v[part]===i){v[42]&=~bit;return v}
  v[42]|=bit;
 }
 if(part===2||part===4){
  const k=indices(part).find(t=>t!==8&&t!==idx&&v[t]===i);
  if(k!=null)v[k]=v[idx]
 }
 v[idx]=i;if(part===0&&!assigned(1))v[1]=defaultFringe(i);return v
}
function choose(i){
 if(explainLock())return;
 if(part>=14){chooseExtra(i);return}
 if(part>=11){chooseGear(i);return}
 if(part>=8)zoom=2;
 const keys=part<8?(part>=5&&model[22]?[part,22]:[part]):clothesOnly?[5,6,7,22,23]:part===9?[...allSlots,...gearKeys,...xKeys]:[...allSlots,22,23];
 if(!setModel(snapshot(i),keys)&&part>=8)draw()
}
function random(){
 if(explainLock())return;if(part===10){shuffleLook();return}
 const n=k=>Math.floor(Math.random()*k);
 if(part>=14){const buttons=[...$('tray').querySelectorAll('.choice')].filter(b=>!b.querySelector('.swBadge')&&b.dataset.opt!=='0'&&b.getAttribute('aria-pressed')!=='true');if(buttons.length)buttons[n(buttons.length)].click();revealSelection();return}
 if(part>=11){if(gearMenu.length>1)choose(1+n(gearMenu.length-1))}
 else if(part<8){
  const a=view.values[part].map((r,i)=>r&&i!==model[activeIndex()]?i:-1).filter(i=>i>=0);
  if(a.length)choose(a[n(a.length)])
 }
 else if(part===8||part===9&&kept.length)choose(n(part===8?looks.length:kept.length));
 else if(part===9){message("キープにコーデを追加してください");return}else{zoom=2;setModel([...fresh(specs.map(a=>n(a.length))).slice(0,12),...model.slice(12,22),0,...model.slice(23,42),0,model[43]],[...allSlots,22])}
 revealSelection()
}


const snapshotState=()=>({m:model.slice(),t:touched.slice()});
function setModel(next,keys=[part],state=null){
 if(!valid(next))return false;
 const proposed=state?state.t:[...new Set([...touched,...keys])].sort((a,b)=>a-b);
 const guardedState=guarded(next,proposed);next=guardedState.m;const flags=guardedState.t;
 if(same(next,model)&&same(flags,touched))return false;
 if(!state){if(historyBack.length>=80)historyBack.shift();historyBack.push(snapshotState());historyNext.length=0}
 const rebuild=part>=8||part===2||part===4||part<8&&model.some((v,i)=>v!==next[i]&&i!==part&&!(part===0&&i===1&&!flags.includes(1)&&!view.slots[1]));
 model=next.slice();touched=flags;draw();if(rebuild)renderTiles(false);else updateTiles();return true
}
function revert(redo){
 const from=redo?historyNext:historyBack,to=redo?historyBack:historyNext;
 if(!from.length)return;
 to.push(snapshotState());const state=from.pop();setModel(state.m,[],state);revealSelection()
}

function mainModel(m=model){return [...m.slice(0,8),view.sprout]}

function swColors(m){
 const base=m[23],pick=j=>j===25&&!swAvailable(m,2)?m[24]||base:m[j]||base,code=i=>itemColorPalette[i]?.[2];
 return [['top',pick(24)],['bottom',pick(25)],['shoe',pick(26)]].map(([slot,id])=>id?'--'+slot+':url(#dye'+id+');':'').join('')+(m[27]?'--thread:'+code(m[27])+';':'')
}
function swClothes(m,arr){
 const id=m[22],w=ensembles[id],k=w[3],dress=m[22]>0;
 const grad=id=>'url(#'+id+')',ink='#393750',edge='#b87673',skin=grad('sk');
 const sw=(field,col)=>'var(--'+field+','+grad(col)+')',T=sw('top',w[4]||['porcelain','rose','black','sky','irisDress','green','porcelain','green','denim','porcelain','cream','irisDress','choco','porcelain','wine','slate','choco','slate','green','rose','sky','irisDress','sky','paleRose','green','rose','slate','porcelain','black','wine','slate','porcelain','irisDress','leather','brown','black','porcelain','paleRose','brown','wine'][m[5]]);
 const b=m[6],B=sw('bottom',w[5]||['slate','denim','denim','choco','black','irisDress','green','wine','slate','denim','slate','leather','denim','brown','black','wine','leather','green','denim','slate','slate','black','irisDress','green'][b]);
 const C='var(--thread,'+grad(w[6]||'metal')+')',gold='var(--thread,#f0c475)',white='#fff9f2',navy='#263152';
 const p=(d,c,s=ink,z=1.9)=>path(d,c,s,z),pair=s=>s+group('scale(-1 1)',s),dot=(x,y,r,c=gold)=>oval(x,y,r,r,c,1,ink,1.4);
 const sleeve=dress?w[7]||'none':[0,7,9,20,37].includes(m[5])?'cap':[5,25].includes(m[5])?'none':[10,13,14,19,21,23,31,32,39].includes(m[5])?'wide':'long';
 let top=arr[6],low=arr[7],shoe=arr[3],hat='',back='',stock='',skirt=[0,1,5,6,7,8,12,15,20,21,22,23].includes(b),pants=[2,4,10,11,13,14,16,18,19].includes(b),length=[695,926,0,629,0,762,863,877,844,651,0,0,645,0,0,1128,0,747,0,0,738,940,955,710][b];
 const fill=(c,v)=>'<g style="--shoe:'+c+'">'+v+'</g>';
 if(dress){
  shoe=w[8]!=null?'<use href="#shoe'+w[8]+'"/>':pair(p('M19 1142L62 1142L65 1186Q77 1203 94 1216Q104 1232 79 1235L30 1229L18 1218Z',skin,edge)+line('M52 1228L54 1222M62 1230L64 1224M72 1230L74 1225',edge,1.4)).replace('scale(-1 1)','translate(-30 0) scale(-1 1)');
  if((k==='nurse'||k==='bride')&&!m[26]&&!m[23])shoe=fill(grad('porcelain'),shoe);
  const trim=pair(line('M43 259L82 286M11 411L74 412',gold,3)),collar=pair(p('M0 276L37 244L65 261L34 304Z',C));
  const studs=repeat(5,i=>dot(0,310+35*i,4));
  const tie=pair(p('M0 284Q61 247 47 305L12 296L37 360L12 349Z',C))+dot(0,287,8);
  const tab=p('M-95 273L-38 248Q0 277 38 248L95 273L102 346L91 407L81 495Q0 512 -81 495L-91 407L-102 346Z',T);
  const folds=pair(path('M88 314Q78 362 37 373L94 363L74 397L88 389L72 467L44 422L69 452L63 490L79 494L99 339Z','#1c1837','none',0,.19)+line('M-4 387L56 388M48 408L76 443',white,2,.26));
  const sash=(c=C)=>p('M-82 455Q0 473 82 455L84 501Q0 519 -84 501Z',c)+line('M-80 469Q0 483 80 469',gold,2);
  const flower=(x,y,r)=>group('translate('+x+' '+y+') scale('+r+')',repeat(5,i=>group('rotate('+72*i+')',oval(0,-8,5,9,C,.96,'#bb9368',.8)))+dot(0,0,3));
  const pattern=pair(repeat(3,i=>flower(31+i*21,323+i*43,.87)));
  const cap=(c,tag)=>p('M-107 72Q-111 -2 0 -6Q104 -5 109 72L83 89Q0 40 -83 89Z',c)+line('M-89 72Q0 18 89 72',C,5)+tag;
  const insignia=(x,y,c)=>line('M'+(x-14)+' '+y+'h28M'+x+' '+(y-14)+'v28',c,8);
  const skirtShape=(width,end,c=B,pleats=false)=>{
   const d='M-80 486Q-123 543 -'+width+' '+end+'Q0 '+(end+44)+' '+width+' '+end+'Q122 543 80 486Z';
   return p(d,c)+repeat(9,i=>{
    const dx=(i-4)/5;
    return path('M'+(dx*84)+' 492L'+(dx*width-18)+' '+(end+9)+'l20 4L'+(dx*83+13)+' 503Z',ink,'none',0,pleats?.37:.14)
   })+line('M-'+(width-3)+' '+(end-12)+'Q0 '+(end+26)+' '+(width-3)+' '+(end-12),C,pleats?9:3)
  };
  const trousers=()=>p('M-80 485Q-122 520 -111 696L-99 832L-103 1136L-40 1142L-22 845L0 620L5 850L10 1143L79 1140L83 835L108 638Q116 538 80 485Z',B)+pair(path('M94 587L76 745L63 853L38 1127L74 872L62 884L83 738Z',ink,'none',0,.34)+line('M23 528L75 600M42 783L75 802','#fff',2,.28));
  const shorts=()=>p('M-86 477Q-116 523 -113 632L-8 641L1 606L12 641L111 631Q115 521 86 477Z',B)+pair(line('M12 628L109 617',C,6));
  const under=p('M-84 480L82 480L102 594L9 626H-12L-103 594Z',B);
  const waist=pair(line('M15 476H53',gold,4))+dot(0,481,6);
  const torso=p('M-36 247L-94 268Q-124 326 -91 412L-75 482Q-115 540 -104 588L-5 614L101 587Q112 536 76 482L93 409Q119 324 93 268L38 247Q0 277 -36 247Z',skin,edge);
  top=tab+folds;skirt=false;pants=false;length=0;
  if(w[2]===1||k==='bunny'){
   top='';
   const one=['swim','school','race','beach','bunny'].includes(k);
   const straps=pair(line('M77 262Q73 272 78 338',T,k==='mini'?6:k==='race'?35:19));
   if(one){
    top+=(k==='bunny'?'':straps)+p('M-99 317Q-49 '+(k==='school'?286:306)+' 0 '+(k==='bunny'?336:312)+'Q50 299 99 317L98 385Q70 467 86 499L-86 499Q-71 464 -99 385Z',T)+folds;
    low=p('M-80 477Q-107 527 -107 579Q-46 580 -8 622H9Q50 578 106 579Q106 529 80 477Z',B,'none')+pair(line('M7 621Q51 580 106 579',C,5));
    if(k==='race'||k==='school')top+=p('M-92 324L-89 277L-47 256Q0 292 47 256L89 277L92 324Z',T,'none')+pair(line(k==='race'?'M80 270L45 375L82 460':'M88 279L95 371L78 478',C,k==='race'?13:5));
    if(k==='school')top+=p('M-40 319H40V360H-40Z',white)+line('M-22 336H22M-22 344H6',navy,2.4);
    if(k==='swim')top+=line('M-99 326Q-6 358 99 326',C,13)+sash();
    if(k==='beach')low=skirtShape(139,635)+pair(flower(87,572,1.14));
    if(k==='bunny'){
     top+=collar+tie+studs;
     stock=arr[2].replace('href="#legs"','href="#legs" opacity=".18"')+pair(line('M55 620L47 1121','#18152e',32,.18));
     hat=pair(p('M8 31Q0 -106 65 -144Q113 -118 52 25Z',T)+path('M29 14Q26 -79 67 -124Q78 -75 43 19Z',C))+line('M-96 72Q0 -34 96 72',T,14);
    }
   }else if(k==='rash'){top=tab+folds+line('M0 263V496',C,7)+pair(line('M91 281L26 365L78 415',C,11));low=shorts();length=637}
   else{
    top+=straps+(k==='tank'?p('M-95 303Q0 350 95 303L85 464Q0 481 -85 464Z',T):k==='mini'?pair(p('M4 376L72 303Q112 334 91 378Q38 398 4 376Z',T))+line('M-95 376Q0 390 95 376',C,5):p('M-98 312Q-50 295 0 327Q50 295 98 312L94 385Q0 410 -94 385Z',T));
    top+=dot(0,k==='mini'?376:352,6);
    low=p(k==='high'?'M-82 451H82L105 561Q32 578 10 620H-11Q-36 578 -105 561Z':k==='mini'?'M-105 538Q0 583 105 538L99 556Q39 577 9 619H-9Q-39 577 -99 556Z':'M-105 518Q0 551 105 518L103 559Q38 575 10 621H-10Q-38 575 -103 559Z',B);
    low+=pair(line('M10 619Q43 576 103 557',C,4));
    if(k==='frill'){const lace=y=>repeat(10,i=>oval(i*20-90,y+16*Math.sin(i*.35),12,11,C,.94,ink,1));top+=lace(310);low+=lace(520)}
    if(k==='high')low+=pair(line('M-70 479H70M-77 494H77',C,5));
    if(k==='tank')top+=line('M-89 446Q0 468 89 446',C,10)
   }
   if(k!=='rash'){top=customized(m,0)?'':customized(m,1)?'<g clip-path="url(#mixBelt)">'+torso+top+'</g>':torso+low+top;if(!customized(m,0))low=''}
  }else if(['suit','butler','track','ninja','adventure','police'].includes(k)){
   low=trousers();pants=true;
   if(k==='track'){
    top+=pair(line('M83 271L24 309L0 374',C,13))+line('M0 259V488',navy,4);
    low+=line('M-98 535L-88 829L-90 1134M99 531L77 798L68 1131',C,10)
   }else if(k==='police'){
    top+=collar+p('M-10 281H10L18 404L0 417L-18 404Z',C)+pair(p('M30 329H84L80 363L56 376L30 363Z',T)+line('M31 339H83',navy,4)+dot(57,345,3))+sash()+dot(56,319,11);
    hat=cap(C,dot(0,29,12))+p('M-87 63Q0 35 87 63Q0 113 -87 63Z',navy)
   }else if(k==='ninja'){
    top+=pair(p('M0 337L69 259L37 247L0 279Z',B))+sash()+line('M-54 249L78 399',C,16);
    hat=p('M-98 71Q0 50 98 71L96 97Q0 75 -96 97Z',T)+p('M-36 60H36V89H-36Z',grad('metal'))+dot(0,74,8);
    back=p('M44 248Q189 240 236 146L220 214L256 220Q196 256 65 280Z',C)
   }else if(k==='adventure')top+=collar+line('M-86 288L86 452','#684032',30)+sash()+waist;
   else top+=p('M-53 252H53L0 392Z',C)+pair(p('M62 263L84 294L51 301L61 322L0 398Z',T))+studs+(k==='butler'?pair(p('M0 283L39 269V298Z',B)):line('M25 407L79 401',C,5))
  }else if(k==='gym'){top+=line('M-40 252Q0 301 40 252',C,12)+line('M-79 471H79',C,10);low=shorts();length=640}
  else{
   skirt=true;let span=160;
   if(k==='nurse'){top+=collar+studs+insignia(58,333,C)+sash();length=812;span=128;hat=p('M-73 54L-99 -7Q0 -36 99 -7L73 54Q0 30 -73 54Z',T)+insignia(0,10,C)}
   if(k==='nun'){top+=p('M-95 270Q0 241 95 270L74 355L0 380L-74 355Z',C)+line('M-33 260L0 354L33 260','#a68657',2)+line('M0 354V399M-14 369H14',gold,6);length=1138;span=198;hat=p('M-126 122Q-147 -27 0 -24Q147 -27 126 122L89 75Q0 10 -89 75Z',T)+line('M-102 80Q0 -5 102 80',C,24);back=p('M-119 79Q0 -100 119 79L181 558Q0 600 -181 558Z',T)}
   if(k==='maid'){top+=p('M-56 261H56L60 448H-60Z',C)+studs+pair(p('M4 285L42 269L44 306Z','#a13552'));length=943;span=204;hat=repeat(9,i=>oval((i-4)*23,52-35*Math.sin(i*.3927),18,23,C,1,ink,1.6))}
   if(k==='china'){top+=p('M-35 235L0 247L35 235L43 268L0 285L-43 268Z',T)+line('M-33 257Q73 287 83 412',C,5)+repeat(4,i=>line('M'+[7,32,49,54][i]+' '+(286+i*31)+'l34 -7',gold,5));length=1030;span=132}
   if(k==='tennis'||k==='cheer'){top+=k==='cheer'?pair(line('M94 302L0 376M91 330L0 402',C,14)):collar+studs;length=698}
   if(k==='wizard'){top+=sash()+trim+pair(p('M0 275L106 252L155 358L92 334Z',C));length=1065;span=211;hat=p('M-103 41L-32 -110L96 -167L48 -72L109 39Z',T)+oval(0,44,188,30,C,1,ink,2)+gleam(45,-9,22,gold)}
   if(k==='knight'){top+=pair(p('M0 291Q110 240 104 370L65 403L0 374Z',T)+line('M0 363L72 391L93 345',C,6))+sash()+waist;length=731}
   if(k==='princess'||k==='bride'||k==='gown'){
    top+=p('M-94 267L0 331L94 267L39 246Q0 279 -39 246Z',C)+pattern+sash();length=1140;span=k==='gown'?169:224;
    if(k==='princess')hat=p('M-76 32L-89 -38L-31 -4L0 -59L31 -4L89 -38L76 32Z',C)+dot(0,2,11,'#e04b73');
    if(k==='bride'){back=p('M-99 60Q0 -78 99 60L240 987Q0 1088 -240 987Z','#ffffffb5');hat=pair(flower(79,55,1.7)+flower(56,30,1.2))}
   }
   if(['kimono','yukata','shrine'].includes(k)){top+=pair(p('M6 354L76 266L43 240L-8 326Z',C))+sash()+waist;length=1126;span=k==='shrine'?171:138;hat=flower(100,102,2)+flower(90,73,1)}
   low=skirtShape(span,length||815,B,['shrine','tennis','cheer','knight'].includes(k));
   if(k==='maid')low+=skirtShape(141,863,C)+sash();
   if(k==='china')low+=line('M61 531L86 1001',C,4)+repeat(6,i=>flower(47+27*Math.cos(i),620+58*i,.94));
   if(['kimono','yukata','princess','bride'].includes(k))low+=repeat(12,i=>flower(93*Math.sin(3.6*i),710+31*i,.8+i%3*.3));
   if(k==='wizard')low+=repeat(6,i=>gleam(Math.sin(i*3.7)*113,602+71*i,14,gold))
  }
 }
 if(dress&&m[42]){
  const solo=m.slice();solo[22]=solo[42]=0;
  const basic=swClothes(solo,arr),upper=customized(m,0),lower=customized(m,1);
  return {k:upper?'':k,T:upper?basic.T:T,B:lower?basic.B:B,C,top:upper?basic.top:top,
   low:lower?basic.low:low,shoe:customized(m,2)?basic.shoe:shoe,hat,back,stock,
   sleeve:upper?basic.sleeve:sleeve,skirt:lower?basic.skirt:skirt,pants:lower?basic.pants:pants,length:lower?basic.length:length}
 }
 return {k,T,B,C,top,low,shoe,hat,back,stock,sleeve,skirt,pants,length}
}


// Elbow, wrist and hand direction in the coordinate system of the standing figure.
function actionLegs(n,arr,stock,shoe,guards,pants,low,skirt){
 const table={
  20:[[54,-69,.75],[-54,69,.75]],21:[[8,-4,1],[15,-6,.89]],25:[[5,0,1],[-15,8,1]],27:[[7,-5,1],[-7,5,1]],
  28:[[5,14,.88],[-7,15,.99]],29:[[-6,3,.97],[-18,-23,.9]],30:[[58,-76,.87],[-29,-6,.9]],
  31:[[32,-19,.94],[-25,-4,1]],32:[[25,7,1],[-6,16,.92]],33:[[122,-7,.97],[-8,3,1]],
  34:[[18,-9,.98],[-18,9,.98]],36:[[10,3,.98],[-25,13,1]],37:[[26,-24,.9],[-21,-5,1]],38:[[19,-7,1],[-29,8,1]],
  39:[[24,-25,.91],[-31,3,1]],40:[[11,-6,.97],[-15,1,1]],41:[[21,-6,.95],[-21,6,.95]],
  42:[[19,1,.96],[-31,37,.9]],43:[[34,-32,.88],[-39,12,.99]],44:[[13,-8,.96],[-27,0,1]],
  45:[[18,-6,.96],[-16,-2,.98]],46:[[5,0,.98],[-15,7,1]],47:[[22,0,1],[-15,18,.93]],48:[[29,-20,.91],[-27,-31,.89]],49:[[8,-11,.97],[-16,15,.84]]
 };
 if(!table[n])return '';
 const half=i=>'<g clip-path="url(#at'+(i?'Left':'Right')+')">'+arr[2]+stock+shoe+(pants?low:'')+guards+'</g>';
 const leg=i=>{
  const [a,b,h]=table[n][i],x=i?52:-70;
  const hip='rotate('+a+' '+x+' 592) translate(0 592) scale(1 '+h+') translate(0 -592)';
  const knee='rotate('+b+' '+x+' 862)';
  return group(hip,'<g clip-path="url(#arcThigh)">'+half(i)+'</g>'+group(knee,'<g clip-path="url(#arcCalf)">'+half(i)+'</g>'))
 };
 return leg(1)+leg(0)+(pants?'<g clip-path="url(#atLap)">'+low+'</g>':low)
}
function bodyAngle(n){
 const r=arcTorsoAngles[n];
 return r?'rotate('+r+' 0 505)':''
}
function figureAngle(n){
 const a=arcWhole[n];
 return !a?'':a.length===2?'rotate('+a[0]+' 0 '+a[1]+')':'translate('+a[0]+' '+a[1]+') scale('+a[2]+' '+a[3]+')'
}
function faceAngle(n){
 return ({19:'translate(0 68) scale(1 .74)',21:'translate(55 2) scale(-1.14 1) rotate(8 0 235)',24:'translate(0 19)',27:'translate(0 -25) scale(1.14 1.1)',32:'rotate(-12 0 225)',37:'rotate(6 0 230)',39:'scale(1.12 1.12)',48:'rotate(-13 0 245)'})[n]||''
}
function arcWindow(n,z,hat,gear,wide){
 if(z===0)return null;
 const margin=gear?150:0;
 const top=Math.max(hat+59,[29,46].includes(n)?143:0,n===40?103:0)+([26,29,35,40,46].includes(n)?margin:0);
 if(z===1)return [-335,-top,670,647+top];
 const width=Math.max(wide?497:0,({19:390,20:410,28:467,29:651,30:614,31:460,32:642,33:686,37:529,38:605,39:540,40:523,41:558,42:529,43:465,44:465,45:439,46:494,47:527,48:653,49:524})[n]||362,gear?479:0);
 const bottom=({19:1190,20:931,28:1390,29:1290,30:1070,34:1311,40:1345,46:1410,49:1436})[n]||1290;
 return [-width,-top,2*width,bottom+top]
}
function actionHand(m,r,i,x,y,place,profile){
 const n=m[29],f=m[12],edge=!!f&&/sword|saber|dagger|katana|rapier|scimitar/.test(f);
 if(n===37&&edge&&!i){
  const prism=!view.vQuiet&&profile?.vfx?.some(e=>e.on&&!view.vMask?.[e.id]&&e.art==='prism'&&e.source==='blade'&&e.shape==='crescent');
  return vistaUI.prismEdge(prism)
 }
 if(n===39&&edge&&!i)return path('M'+x+' '+(y-8)+'L'+(x-173)+' '+(y+501)+'L'+(x-48)+' '+(y+322)+'Z','#9edcff','#293d69',4)+line('M'+x+' '+y+'l-150 459','#fffafa',7)+line('M'+(x-95)+' '+(y+7)+'l170 60','#ffd37e',19);
 if(arcLayout[n]){
  const [s,angle,v]=arcLayout[n];
  if(n===41&&f?.endsWith('|dual swords')&&(!i||!r)){
   const sword=gearRows.get('weapon|sword')||r;
   return place(sword,x,y,s,i?-angle:angle,50,v)
  }
  if(!i&&(n===43?f?.includes('hammer'):edge))return place(r,x,y,s,angle,50,v)
 }
 return null
}

function swRig(m){
 const n=m[29],base=[139,453,166,593,167,'rest'];
 let arms=[
  [base,base],[base,base],
  [[162,411,85,574,204,'rest'],[162,411,85,574,204,'rest']],
  [[156,443,219,542,141,'fist'],[110,455,61,550,211,'rest']],
  [[222,378,260,232,15,'wave'],base],
  [[211,354,158,227,-16,'peace'],[172,446,120,520,211,'rest']],
  [[237,324,375,306,82,'point'],base],
  [[136,468,-42,408,283,'rest'],[141,414,-32,374,286,'rest']],
  [[253,318,393,353,104,'wave'],[253,318,393,353,104,'wave']],
  [[194,412,177,252,-8,'fist'],[167,438,121,348,-17,'fist']],
  [[189,418,211,303,12,'wave'],[190,418,219,303,11,'wave']],
  [[196,409,91,304,-34,'fist'],[227,362,166,497,196,'fist']],
  [[214,166,256,32,24,'wave'],[214,166,256,32,24,'wave']],
  [[255,249,150,118,-61,'salute'],base],
  [[194,419,191,278,7,'thumb'],[179,440,109,503,210,'rest']],
  [[146,451,17,366,0,'pray'],[146,451,17,366,0,'pray']],
  [[188,415,68,354,0,'heart'],[188,415,68,354,0,'heart']],
  [[175,421,147,271,-22,'paw'],[175,421,147,271,-22,'paw']],
[[171,160,64,25,-50,'stretch'],[171,160,64,25,-50,'stretch']],
  // 19–27: gestures and posture
  [[132,432,32,539,203,'rest'],[132,432,32,539,203,'rest']],
  [[165,429,142,566,163,'rest'],[177,439,132,566,178,'rest']],
  [[117,409,44,315,-16,'rest'],[174,428,201,565,160,'rest']],
  [[189,411,148,269,12,'miniHeart'],[191,433,101,481,225,'rest']],
  [[226,351,199,202,-22,'claw'],[226,351,199,202,-22,'claw']],
  [[152,397,14,273,-4,'quiet'],base],
  [[221,406,102,454,230,'rest'],base],
  [[229,293,117,153,-26,'wave'],[141,428,96,582,191,'rest']],
  [[171,440,109,588,192,'rest'],[171,440,109,588,192,'rest']],
  // 28–36: moving, combat and magic
  [[229,405,345,452,101,'rest'],[229,405,345,452,101,'rest']],
  [[175,143,204,-1,11,'fist'],[161,426,203,564,172,'fist']],
  [[199,421,43,542,225,'fist'],[263,350,392,243,56,'wave']],
  [[221,351,309,284,67,'fist'],[149,437,27,332,-19,'fist']],
  [[178,307,231,177,16,'wave'],[235,392,356,437,128,'rest']],
  [[176,360,124,235,-25,'fist'],[218,347,323,421,122,'fist']],
  [[219,458,149,543,274,'cup'],[219,458,149,543,274,'cup']],
  [[171,375,56,288,-57,'wave'],[193,339,237,168,27,'point']],
  [[126,369,76,309,0,'stop'],[197,432,102,454,242,'rest']],
  // 37–49: combination-specific silhouettes
  [[243,357,218,263,21,'fist'],[-31,376,-160,281,-125,'fist']],
  [[231,344,355,392,91,'fist'],[224,464,101,541,272,'fist']],
  [[209,426,116,382,-34,'fist'],[243,364,334,268,74,'wave']],
  [[237,241,193,103,12,'fist'],[136,32,-133,52,-69,'fist']],
  [[220,325,159,423,152,'fist'],[221,330,165,462,218,'fist']],
  [[247,338,315,218,28,'fist'],[196,432,338,421,88,'wave']],
  [[192,445,25,517,211,'fist'],[192,402,14,469,237,'fist']],
  [[176,403,60,318,-9,'stop'],[176,403,60,318,-9,'stop']],
  [[197,402,139,298,7,'stop'],[197,402,139,298,7,'stop']],
  [[246,225,245,69,5,'wave'],[157,445,111,525,220,'rest']],
  [[222,379,189,285,22,'fist'],[166,441,317,512,136,'rest']],
  [[245,381,325,503,130,'fist'],[118,425,23,308,-38,'fist']],
  [[240,371,385,331,77,'wave'],[240,371,385,331,77,'wave']]

 ][n].slice();
 // Keep the gesture in a free hand where possible.
 if(oneHand(n)&&m[12]&&!m[13])arms.reverse();
 return arms.map(([ex,ey,x,y,r,hand],i)=>{
  const d=i?1:-1,hold=!!m[12+i]||(n===41&&m[12]==='weapon|dual swords');
  if(hold&&[7,15,16].includes(n)){ex=174;ey=453;x=124;y=i?393:457;r=307}
  const angle=r*Math.PI/180;
  return {i,d,ex:ex*d,ey,x:x*d,y,r,hand:hold?'fist':hand,hx:(x+30*Math.sin(angle))*d,hy:y-30*Math.cos(angle)}
 })
}
function swArm(a,dress,guard){
 const {T,C,sleeve,k}=dress,{i,d,ex,ey,x,y,r,hand}=a;
 const ink='#433748',edge='#b46c6e',sk='url(#sk)',p=(v,f,s=ink,z=1.7)=>path(v,f,s,z);
 const ovalPart=(u,v,w,h,c)=>oval(u,v,w,h,c,1,edge,1.45);
 const long=sleeve==='long'||sleeve==='wide',puff=sleeve==='puff',bare=sleeve==='none';
 function tube(ax,ay,bx,by,r1,r2,col,cloth,band,plate){
  const L=Math.hypot(bx-ax,by-ay),ang=Math.atan2(ay-by,ax-bx)*180/Math.PI+90;
  const tr='translate('+ax+' '+ay+') rotate('+ang+')';
  let z=p('M-'+r1+' 0Q0 -'+r1*1.65+' '+r1+' 0L'+r2+' '+L+'Q0 '+(L+r2*1.5)+' -'+r2+' '+L+'Z',col,cloth?ink:edge);
  z+=path('M-'+(r1-1)+' 0L-'+(r2-1)+' '+L+'Q-'+(r2*.35)+' '+(L-9)+' -'+(.53*r1)+' 3Z','#442243','none',1,.19)+line('M'+(r1*.54)+' 9L'+r2*.68+' '+(L-20),'#fff',3,.43);
  if(band)z+=line('M-'+(r2-1)+' '+(L-8)+'Q0 '+(L-2)+' '+(r2-1)+' '+(L-8),C,9);
  if(k==='track'&&cloth)z+=line('M'+r1*.64+' 5L'+r2*.65+' '+L,C,7);
  if(plate)z+=group('translate(0 '+(L*.58)+') scale(.95 '+(L/103)+') translate(-50 -50)',plate);
  return group(tr,z)
 }
 let upper=tube(100*d,294,ex,ey,30,22,sk,false,false);
 if(!bare){
  const t=long?1.015:puff?.55:.412;
  upper+=tube(100*d,294,100*d+(ex-100*d)*t,294+(ey-294)*t,puff?43:35,puff?38:long?28:33,T,true,!long)
 }
 const lower=tube(ex,ey,x,y,long?28:22,long?(sleeve==='wide'?41:21):14,long?T:sk,long,long,guard?.svg);
 let h='';
 if(hand==='wave'){
  h=p('M-13 3L-29 -28Q-37 -42 -43 -46C-48 -54 -40 -59 -34 -53L-21 -40L-27 -84Q-26 -95 -18 -88L-11 -53L-11 -97Q-9 -107 -1 -101L4 -53L9 -92Q15 -102 20 -93L16 -49L24 -78Q30 -86 34 -76L26 -39L23 -20L13 3Z',sk,edge)+line('M-28 -32Q-12 -32 -8 -12M-15 -44L17 -42',edge,1.4,.6)
 }else if(hand==='peace'){
  h=p('M-14 2L-27 -38L-32 -97Q-30 -109 -21 -102L-5 -55L12 -102Q19 -112 24 -101L13 -49L23 -47Q33 -36 22 -15L12 2Z',sk,edge)+ovalPart(15,-41,9,17,sk)+ovalPart(25,-36,7,14,sk)+p('M-21 -19Q-41 -62 -26 -60L5 -38Q7 -27 -13 -36',sk,edge)
 }else if(hand==='point'){
  h=p('M-15 2L-24 -37L-18 -93Q-15 -105 -8 -99L-4 -55L18 -53Q34 -49 26 -23L12 2Z',sk,edge)+line('M-23 -31L7 -40M6 -49L10 -36M17 -47L20 -34',edge,1.8)
 }else if(hand==='salute'){
  h=p('M-14 4L-29 -30Q-38 -54 -27 -50L-20 -40L-19 -86Q-13 -96 -7 -83L-4 -98Q3 -105 8 -91Q20 -97 21 -75L24 -48L16 3Z',sk,edge)+line('M-7 -83L-6 -46M8 -91L8 -47M-20 -40L-6 -21',edge,1.7)
 }else if(hand==='thumb'){
  h=p('M-14 2L-28 -29L-29 -58Q-27 -93 -18 -92Q-9 -92 -11 -60L-3 -48L21 -48Q37 -46 30 -26Q28 -6 15 -4L13 3Z',sk,edge)+line('M29 -38H4Q-6 -32 6 -29H29M23 -19H4M-27 -48Q-4 -49 -9 -27',edge,2)
 }else if(hand==='pray'){
  h=p('M-13 2L-17 -38L-17 -95Q-11 -105 -6 -86L-1 -94Q6 -99 8 -77L18 -38L13 2Z',sk,edge)+line('M-5 -84L-3 -44M-16 -54Q7 -40 -4 -22',edge,1.8)
 }else if(hand==='heart'){
  h=p('M13 3L23 -33C27 -80 -34 -100 -67 -56Q-70 -44 -58 -48C-34 -74 -3 -58 -8 -37Q-11 -15 -64 8Q-74 15 -63 21L-13 2Z',sk,edge)+line('M-12 -65Q18 -56 5 -25M-12 -48Q5 -35 -12 -19',edge,2)
 }else if(hand==='paw'){
  h=p('M-15 5L-34 -15Q-46 -39 -21 -49Q13 -61 31 -36Q39 -13 16 -1L13 5Z',sk,edge)+repeat(4,j=>oval(-24+j*15,-20+(j-1.5)**2*2,9,14,sk,1,edge,1.6))+p('M-25 -39Q-49 -40 -37 -22L-26 -15Z',sk,edge)
 }else if(hand==='stretch'){
 }else if(hand==='miniHeart'){
  h=p('M-15 3L-32 -41Q-34 -58 -18 -51L14 -93Q25 -101 26 -86L8 -51L-7 -27L12 -54Q30 -71 33 -56L22 -18L13 3Z',sk,edge)+p('M3 -15L-22 -72Q-21 -85 -11 -76L16 -43',sk,edge)+repeat(3,j=>ovalPart(-25+j*10,-28+j,7,13,sk))+path('M8 -116Q-8 -137 -18 -119Q-22 -102 8 -91Q34 -105 30 -121Q19 -135 8 -116Z','#ff7695','#e15588',2)
 }else if(hand==='claw'){
  h=p('M-20 6L-42 -29Q-47 -45 -37 -53L-34 -72Q-31 -99 -10 -83Q-5 -105 15 -87Q43 -94 44 -49Q47 -26 15 6Z',sk,edge)+repeat(4,j=>ovalPart(-29+j*19,-63+Math.abs(1-j)*6,10,14,sk))+p('M-41 -21Q-58 -56 -34 -44L-20 -30',sk,edge)+line('M-20 -29Q5 -39 20 -29',edge,2)
 }else if(hand==='quiet'){
  h=p('M-17 2L-26 -44L-17 -56L-13 -105Q-7 -116 0 -104L5 -55Q25 -54 24 -32L17 4Z',sk,edge)+repeat(3,j=>ovalPart(5+7*j,-43+8*j,7,12,sk))
 }else if(hand==='cup'){
  h=p('M-13 5L-26 -47L-11 -98Q0 -112 2 -98L-4 -65Q-7 -46 20 -32L27 -61Q32 -73 39 -61L34 -31L15 5Z',sk,edge)+line('M-26 -44L-9 -80M-20 -32L-11 -63',edge,2)
 }else if(hand==='stop'){
  h=group('scale(1.4)',p('M-16 7L-29 -38L-44 -55Q-49 -70 -36 -63L-21 -49L-22 -87Q-15 -98 -9 -84L-7 -55L-5 -99Q2 -108 7 -97L7 -55L15 -91Q25 -98 27 -85L19 -46L33 -71Q47 -80 42 -64L30 -23L18 7Z',sk,edge)+line('M-22 -44Q-8 -41 -8 -22M-6 -41Q6 -50 19 -35',edge,1.9))

  h=p('M-14 2L-23 -49L-16 -92Q-12 -102 -6 -91L-2 -100Q7 -103 8 -88Q15 -97 20 -82L24 -34L12 2Z',sk,edge)+line('M-6 -89V-53M8 -88V-53',edge,1.8)
 }else if(hand==='fist'){
  h=p('M-15 2L-29 -38Q-31 -55 -18 -60H22Q36 -53 25 -19L14 3Z',sk,edge)
 }else{
  h=p('M-14 2L-19 -21L-28 -42Q-29 -58 -18 -44L-14 -38L-14 -78Q-10 -90 -5 -79L-3 -48L1 -88Q6 -96 9 -88L9 -51L15 -77Q20 -85 24 -77L20 -43L28 -62Q35 -68 34 -56L25 -22L13 3Z',sk,edge)+line('M-16 -28L-5 -17',edge,1.6)
 }
 const palm='translate('+x+' '+y+') scale('+d+' 1) rotate('+r+')';
 const grip=hand==='fist'?group(palm,repeat(4,j=>ovalPart(-17+j*12,-43+j,7.9,13-j,sk))+p('M-23 -15Q-37 -50 -21 -50L4 -33Q10 -19 -11 -26Z',sk,edge)):'';
 return {upper,lower:lower+group(palm,h),grip}
}
function swLegs(m,dress,arr,guards){
 const {B,C,low,shoe,stock,pants,skirt,length,k}=dress;
 const n=m[29],ink='#463249',edge='#b56f76',skin='url(#skinL)',p=(d,c,s=ink)=>path(d,c,s,1.9),pair=s=>s+group('translate(-30 0) scale(-1 1)',s);
 const full=arr[2]+stock+shoe+(skirt?guards+low:low+guards);
 const alt=actionLegs(n,arr,stock,shoe,guards,pants,low,skirt);if(alt)return alt;
 if(n===2){
  const c=pants?B:skin,s=pants?ink:edge;
  const seat=p('M-168 639H168L143 698H-143Z','#5f4e7a','#423451')+pair(p('M118 687H144L158 1020H139Z','#4c4359'));
  let legs=pair(p('M-7 565Q54 525 94 585Q112 633 87 692L65 949H19L8 727Q-3 683 -7 565Z',c,s)+line('M12 635Q48 612 81 639',pants?'#736980':'#d69596',3)+path('M11 686L28 759L39 939H22Z',ink,'none',0,.2));
  const boots=group('translate(0 -222)',shoe+guards);
  let lap=p('M-82 485H82L118 614Q59 637 0 615Q-64 637 -122 615Z',B);
  if(skirt){
   const bottom=Math.min(931,635+Math.max(0,length-664)*.64);
   lap=p('M-82 483H82Q120 532 126 '+bottom+'Q14 '+(bottom+34)+' -146 '+bottom+'Q-143 520 -82 483Z',B)+line('M-139 '+(bottom-12)+'Q-10 '+(bottom+21)+' 118 '+(bottom-12),C,6);
   lap+=repeat(6,i=>path('M'+(-79+31*i)+' 514l'+(-48+17*i)+' '+(bottom-514)+'l12 0Z','#1d1734','none',1,.18));
   if(k==='maid')lap+=p('M-66 500H66Q122 747 58 764Q-15 799 -93 741Z',C)
  }else if(!pants&&length===0)lap=p('M-83 491H83L106 571L0 619L-106 571Z',B,'none');
  return seat+legs+boots+lap
 }
 if(![3,9,11,12].includes(n))return full;
 let parts='';
 for(const i of [1,0]){
  const r=n===11?(i?-19:7):n===12?(i?-12:12):n===9?(i?-9:9):(i?-3.5:5),x=i?46:-66;
  const tr='rotate('+r+' '+x+' 590)'+(n===11&&i?' translate(0 160) scale(1 .73)':n===12?' translate(0 77) scale(1 .87)':i&&n===3?' translate(0 75) scale(1 .88)':'');
  parts+=group(tr,'<g clip-path="url(#at'+(i?'Left':'Right')+')">'+arr[2]+stock+shoe+(pants?low:'')+guards+'</g>')
 }
 return parts+(pants?'<g clip-path="url(#atLap)">'+low+'</g>':low)
}
function swBox(m,z=2){
 const k=ensembles[m[22]]?.[3],hat=Math.max(features?.headroom||0,k==='wizard'||k==='bunny'?181:k==='princess'?72:k==='nun'||k==='nurse'?34:0);
 if(m[29]>18&&z>0)return arcWindow(m[29],z,hat,m.slice(12,22).some(Boolean),features?.wide);
 if(z===0)return features?.headroom?[-198,-hat-12,396,hat+296]:[-154,hat?-10-hat:12,308,hat?287+hat:273];
 if(z===1)return [12,18].includes(m[29])?[-325,-123-hat,650,655+hat]:[-251,-15-hat,502,552+hat];
 const gear=m.slice(12,22).some(Boolean),pose=m[29],fx=fxKeys.some(j=>m[j])||m[43]!=='[]';
 const w=Math.max(features?.wide?470:0,gear?375:279,pose===8||pose===6?(gear||fx?627:501):pose===4||pose===10?(gear?516:385):[11,12,13,14,17,18].includes(pose)?(gear?513:fx?438:382):fx?368:0);
 const t=Math.max(hat+9,gear&&[12,13,18].includes(pose)?439:gear&&[4,5,9,10,11,14,17].includes(pose)?248:[12,18].includes(pose)?(fx?172:102):gear?51:fx?54:15);
 const h=pose===2?1052:pose===12?1360:1280;
 return [-w,-t,w*2,h+t]
}


function swMagic(m,rig){
 let rear='',front='';
 for(const j of fxKeys){
  const n=m[j];if(!n)continue;
  const at=m[j+1],c=m[j+2]?itemColorPalette[m[j+2]][2]:fxTypes[n][2],power=m[j+3];
  const alpha=[.63,.91,1][power],k=[.8,1,1.17][power],cold='#e6fbff';
  const stroke=(d,w=4)=>line(d,c,w+12,.18)+line(d,c,w+3,.87)+line(d,cold,w*.46,.94);
  const spin=(N,s)=>repeat(N,i=>group('rotate('+(360*i/N)+')',s));
  const ring=(x,y,rx,ry,width=4)=>oval(x,y,rx,ry,'none',.28,c,width+12)+oval(x,y,rx,ry,'none',.98,c,width)+oval(x,y,rx,ry,'none',.91,cold,1.25);
  const stars=repeat(13,i=>gleam(Math.cos(i*2.4)*(72+i%4*14),Math.sin(i*2.4)*(73+i%5*14),5+i%4*2,i%3?c:cold));
  const disk=()=>ring(0,0,94,94)+ring(0,0,111,111,3)+spin(6,line('M0 -95L-47 -12L0 30L47 -12Z',c,3))+spin(24,line('M0 -98V-106',cold,3))+ring(0,0,32,32);
  let v='';
  if(n===1)v=repeat(6,i=>group('translate('+((i-2.5)*28)+' '+(i%2*13)+') scale('+(i%2?.8:1.16)+')',path('M0 58Q-50 31 -17 -42Q-24 -4 -9 -17Q17 -42 6 -99Q48 -41 29 -16L49 -30Q52 65 0 58Z',c,'none',0,.7)+path('M1 51Q-23 22 10 -36Q13 3 22 -6Q37 34 1 51Z','#fff5bb','none',0,.89)));
  if(n===2)v=spin(3,stroke('M-2 3L30 -48L18 -39L49 -118L11 -66L-17 -59L1 -52Z',2)+stroke('M24 -57L65 -76L59 -68L94 -82',1.4));
  if(n===3)v=spin(6,stroke('M0 0V-112M0 -78L-26 -93M0 -54L30 -77',4)+path('M0 -46L10 -69L0 -97L-11 -70Z',c,cold,2,.79));
  if(n===4||n===5)v=spin(n===5?3:2,stroke('M-96 58Q-112 -77 29 -98Q-49 -79 -55 -23Q-53 7 -18 -12',4)+(n===4?oval(64,-81,7,13,c,.95,cold,2):''));
  if(n===6)v=ring(0,0,84,84)+spin(8,line('M0 -126V-26',c,5))+gleam(0,0,84,c)+gleam(0,0,51,cold);
  if(n===7)v=spin(7,path('M0 -118Q19 -56 66 -45Q44 43 -8 65Q28 17 0 -118Z',c,'none',0,.65))+ring(0,0,50,50);
  if(n===8)v=disk();
  if(n===9)v=stars+group('rotate(31) scale(.63)',stars)+group('scale(.35)',stars);
  if(n===10)v=ring(0,0,88,108,7)+ring(0,0,98,116,2)+spin(12,path('M-5 -114L1 -133L6 -104Z',c));
  if(n===11)v=ring(0,0,104,89,7)+ring(0,0,72,59)+spin(10,stroke('M0 -93L-8 -121L6 -104',2));
  if(n===12)v=path('M-125 93Q-61 -112 138 -80Q-43 -74 -125 93Z',c,cold,3)+stroke('M-125 111Q-57 -70 103 -62',3);
  const figure=(x,y,sx,sy=sx)=>group('translate('+x+' '+y+') scale('+sx*k+' '+sy*k+')',v+stars,alpha);
  if(at===0){
   const h=m[29]===2?490:570;
   rear+=figure(0,h,2.35,n===8?2.35:h/117);
   front+=group('translate(0 '+h+') scale(2.41 '+h/112+')',stars,.68)
  }else if(at===5)rear+=figure(0,316,2.52);
  else if(at===4)rear+=figure(0,m[29]===2?1006:1201,2.66,.59);
  else for(const a of rig){
   if(at!==3&&a.i!==(at===1||at===6?0:1))continue;
   const weapon=at>=6&&m[12+a.i],x=a.hx+(weapon?38*a.d:0),y=a.hy-(weapon?144:0);
   const item=figure(x,y,weapon?1.07:.76);
   if(n===8||n===10)rear+=item;else front+=item
  }
 }
 return {rear,front}
}


function styled(m,box){
 const observed=view.vDraft||profiles[view.id]||{},profile=vistaUI?vistaUI.fitModel(observed,m[43]):observed;
 const v=mainModel(m),arr=layerIds(v).map(k=>'<use href="#'+k+'"/>');
 const eyes=m[11]<0?'':'--eye2:url(#ec'+m[11]+');--glint2:'+irisColors[m[11]][4]+';';
 const head=figure(v,box).split('meet">')[0].replace('style="','style="'+eyes+swColors(m))+'meet">';
 const mode=m[8],has3=m[10]>=0;
 const long=[0,3,4,5,6,8,10,15,16,17,18,19,21,23,24,26,27,28,29,30,31,32,33,34,37,40,41,42,43,44,45,50,51,52,53,54,55,64,65].includes(v[0]);
 function paintHair(body,rear){
  if(m[9]<0||mode==='single')return body;
  const low=long&&rear,mid=low?'long':'short',end=low?'end':'mid';
  const color=(i,key,soft=false)=>'<g '+(soft?'mask="url(#sfSoft':'clip-path="url(#sf')+key+')" style="'+baseColors(m[i],m[4])+'">'+body+'</g>';
  const band=['tips','ombre'].includes(mode);
  let out=body;
  if(mode!=='inner'||rear)out+=color(9,band?has3?mid:low?'long':'short':mode,mode==='ombre');
  else out+=color(9,'streak');
  if(has3)out+=color(10,band||mode==='roots'?end:'accent',mode==='ombre');
  return out
 }
 const get=i=>{
  const r=view.gear.rows.get(m[12+i]);
  if(!r||!m[28]||!['armor','shield'].includes(r.cat))return r;
  const c=itemColorPalette[m[28]][2];return {...r,svg:r.svg.replaceAll('#8ea3c5',c).replaceAll('#475a81',c).replaceAll('#edbc69',m[27]?itemColorPalette[m[27]][2]:'#edbc69')}
 }, place=(r,x,y,s,rot=0,u=50,v=50,h=s)=>r?group('translate('+x+' '+y+') rotate('+rot+') scale('+s+' '+h+') translate('+(-u)+' '+(-v)+')',r.svg):'';
 const both=(r,x,y,w,h,ang=0)=>{const p=place(r,x,y,w,ang,50,50,h);return p+group('scale(-1 1)',p)};
 function hand(i){
  const r=get(i),dx=i?1:-1,x=rig[i].hx,y=rig[i].hy;
  if(m[29]>=37){const art=actionHand(m,r,i,x,y,place,profile);if(art!==null)return art}if(!r)return '';
  const k=r.v;
  if(r.cat==='shield')return place(r,x,y-33,/large|tower/.test(k)?3.22:k==='buckler'?1.88:2.7,dx*9);
  if(r.cat==='carry')return place(r,x,y+40,1.58,dx*8);
  if(/bow/.test(k))return place(r,x+dx*19,y-22,k==='longbow'?4.15:2.95,dx*10);
  if(/book|orb/.test(k))return place(r,x+dx*35,y-32,1.83,-dx*12);
  if(/rifle|gun|revolver/.test(k))return place(r,x,y,-dx*(k==='rifle'?2.72:1.67),-dx*25,72,52,k==='rifle'?2.72:1.67);
  if(/dual swords|throwing knives/.test(k))return place(r,x+dx*30,y-56,2.58,dx*7);
  const pole=/staff|spear|trident|halberd|scythe/.test(k),s=pole?6:k==='dagger'?2.25:k==='greatsword'?5.45:4.35;
  return place(r,x,y,k==='scythe'?(i?-4:4):pole?4.6:s,dx*(pole?12:/axe|hammer/.test(k)?7:17),k==='scythe'?31:50,pole?62:79,s)
 }
 const pack=get(2),belt=get(3),prop=get(8);
 const rear=pack?.cat==='weapon'?place(pack,0,340,4.6,37,50,63,7.6):place(pack,-74,373,3.3,-9);
 const behind=prop?.v==='backpack'?place(prop,77,378,3.36,8):'';
 const waist=belt?.cat==='weapon'?place(belt,-101,529,2.47,195,50,72,3.62):place(belt,-100,532,1.65,-6);
 const item=prop?.v==='backpack'?line('M-80 269Q-96 295 -90 344M80 269Q96 295 90 344','#8f513d',13):prop?.v==='umbrella'?place(prop,175,399,3.84,8):place(prop,105,557,1.72,7);
 const cap=place(get(4),0,86,3.09,0,50,46,2.12);
 const rig=swRig(m),dress=swClothes(m,arr),magic=view.vQuiet?{rear:'',front:''}:swMagic(m,rig);
 if(!view.vQuiet&&vistaUI)vistaUI.paintFx(magic,profile,rig,m,view.vLight,view.vMask);
 const greaves=both(get(7),58,1011,1.19,2.45);
 const motion=m[29]>1,active=motion||m[22],arms=active?rig.map(a=>swArm(a,dress,get(6))):null;
 let torso=dress.top;
 if((motion&&!m[22]||customized(m,0)))torso='<g clip-path="url(#atTorso)">'+torso+'</g>';
 const below=swLegs(m,dress,arr,greaves);
 const upper=active?arms.map(a=>a.upper).join(''):arr[5];
 const lower=active?arms.map(a=>a.lower).join(''):both(get(6),144,512,.98,1.81,-12);
 const foundation=arr[4]+upper+torso+'<g data-equip="9">'+place(get(9),0,365,2.18,0,50,49,2.38)+'</g>'+'<g data-equip="8">'+item+'</g><g data-equip="3">'+waist+'</g>'+both(get(5),113,298,1.32,1.42,7);
 const bodyArt=bpUI.layers(features,m,rig);
 const face=arr.slice(8,11).join('')+paintHair(arr.slice(11).join(''),false)+(cap?'<g data-equip="4">'+cap+'</g>':dress.hat);
 const n=m[29],wrap=(t,code)=>t?group(t,code):code;
 const core=bodyArt.rear+'<g data-equip="2">'+rear+'</g><g data-equip="8">'+behind+'</g>'+dress.back+paintHair(arr.slice(0,2).join(''),true)+foundation+wrap(faceAngle(n),face)+lower+bodyArt.front+'<g data-equip="0">'+hand(0)+'</g><g data-equip="1">'+hand(1)+'</g>'+(active?arms.map(a=>a.grip).join(''):'');
 const body=wrap(figureAngle(n),below+wrap(bodyAngle(n),core));
 return head+magic.rear+body+magic.front+'</svg>'
}


function updateHeader(){
 const n=pending().length,remaining=view.slots.filter((s,i)=>!s&&!changed(i)&&!(model[22]&&i>=5)).length;
 $('apply').textContent=n?'反映 '+n:'確認';
 $('apply').setAttribute('aria-label',n?'変更した'+n+'項目を確認':'現在の選択内容を確認');
 $('info').textContent=remaining===8?'未指定の部分は見本':remaining?'見本を含む':'選択内容';
 $('info').classList.toggle('long',remaining===8);
 $('owner').textContent=view.owner;
}
let notices=[];
function summary(){
 const m=pending(),info=slotKeys.map((f,i)=>{
  const x=view.slots[i],s=changed(i)?'変更中':x?.approx?'近い見本':x?'設定済み':'未指定・見本';
  const value=changed(i)?view.values[i][model[i]]?.label||'試着のみ':x?.name||specs[i][model[i]];
  return {s,value}
 });
 const tray=$('tray');tray.replaceChildren();
 for(let i=0;i<8;i++){
  if(model[22]&&i>=5&&!customized(model,i-5))continue;
  const b=document.createElement('button');b.className='detail';b.dataset.jump=i;
  b.innerHTML=thumb(model,i)+'<span class="desc"><small></small><span></span><em></em></span>';
  b.querySelector('small').textContent=names[i]+(view.other[i]?' ほか'+view.other[i]+'件':'');
  b.querySelector('.desc span').textContent=(i===2||i===4?fullTitle(i):info[i].value);b.querySelector('em').textContent=info[i].s;
  b.classList.toggle('change',m.includes(i));tray.append(b)
 }
 jumpExtra(tray);
 for(const j of gearKeys){
  if(!model[j]&&!changed(j))continue;
  const r=gearRows.get(model[j]),b=document.createElement('button');b.className='detail';b.dataset.jump=r?.cat==='carry'?13:j>=16&&j<=19||j===21||r?.cat==='shield'?12:j===20?13:11;
  b.dataset.mount=j-12;b.innerHTML='<span class="picture"><svg class="figure" viewBox="0 0 100 100">'+(r?.svg||'')+'</svg></span><span class="desc"><small></small><span></span><em></em></span>';
  b.querySelector('small').textContent=gearNames[j-12];b.querySelector('.desc span').textContent=titleOf(j);b.querySelector('em').textContent=changed(j)?'変更中':'設定済み';
  b.classList.toggle('change',changed(j));tray.append(b)
 }
 const note=document.createElement('p');note.className='explain';
 note.textContent='人物をタップして各部位を編集できます。反映する内容は確認画面で選べます。ポーズ・衣装・装備・エフェクトは簡易表示です。'+(view.sprout?' アホ毛も表示中です。':'')+(view.notes.length?' 絵に含まれない指定　'+view.notes.join('、'):'');
 tray.prepend(note)
}
function rowStatus(){
 if(part>=8)return;
 const a=view.slots[part],target=view.values[part][model[part]];
 let caption=notes[part]?.[model[part]]||'';
 if(!target)caption='試着のみ';
 else if(!caption&&target.label!==specs[part][model[part]])caption='本体の項目　'+target.label;
 else if(!caption)caption=assigned(part)?'設定済み':'選んで試着できます';
 if(!assigned(part))caption='未指定の見本　'+caption;
 else if(a?.approx&&!changed(part))caption=a.name+'の参考イラスト';
 else if(changed(part))caption=caption==='設定済み'?'変更中':'変更中　'+caption;
 if(part===4&&([2,13].includes(model[3])||model[3]===3&&model[1]===4))caption='目を開いた表情で色を確認できます';
 if(part>=5&&part<=7&&model[22])caption=customized(model,part-5)?'もう一度タップでセットの服に戻す':'この部分だけ着替えます';
 if(part===1&&ghostFringe.has(model[0]))caption='この髪型では前髪は見えません';
 $('caption').textContent=caption;$('caption').title=caption
}
function closePanel(){
 chooser?.disconnect();
 dialog.oncancel=null;dialog.close();root.replaceChildren();clearTimeout(timer)
}
function returnFromReview(){
 $('review').hidden=true;root.querySelector('.shell').inert=false;
 $('apply').focus({preventScroll:true});
}
function toEffects(){
 const id=view.id,host=dialog;
 host.dataset.viaEffects='yes';
 const origin=host.dataset.viaScene==='yes';
 host.addEventListener('close',()=>{delete host.dataset.viaEffects;vistaUI.fromFitting(id,origin)},{once:true});
 closePanel()
}
function jumpEffects(){
 if(pending().length)showReview(false,true);else toEffects()
}
function showReview(leave=false,toFx=false){
 clearTimeout(timer);$('toast').classList.remove('on');
 if(big)expand();
 const nums=pending();if(!nums.length){if(leave)return closePanel();switchPart(3,10);return}
 const container=$('review'),body=$('changes');body.replaceChildren();
 $('reviewName').textContent=leave?'変更を反映せずに閉じますか？':view.owner+'に反映';
 if(toFx)$('reviewName').textContent='反映してエフェクトへ';
 $('reviewHelp').textContent=leave?'本体の設定は変わりません。キープしたコーデは残ります。':'チェックした項目だけを反映します。'+(nums.some(i=>view.slots[i]&&i!==2&&i!==4)?'「元の選択も残して追加」を外すと、表示中の1件を差し替えます。':'')+'自由入力は残ります。';
 const list=[];
 if(!leave)for(const i of nums){
 if(i>=22){extraReview(i,list,body);continue}
  if(i>=12||i===2||i===4){
   const box=document.createElement('section'),row=document.createElement('label'),check=document.createElement('input'),text=document.createElement('span'),bold=document.createElement('b');
   box.className='reviewRow';check.type='checkbox';check.dataset.save=i;check.disabled=!selectable(i);check.checked=!check.disabled;
   bold.textContent=(i>=12?gearNames[i-12]:names[i])+'　'+fullTitle(i);
   const old=i>=12?(view.start[i]?fullTitle(i,view.start):'未装備'):view.slots[i]?fullTitle(i,view.start):'未指定';
   const hint=i>=12&&view.linked.has(view.start[i])?'動作で使う元の装備も残ります':i===4&&model[11]>=0?'左右は人物から見た向きです':'変更前　'+old;
   text.append(bold,document.createTextNode(check.disabled?'候補が非表示または未登録のため試着のみ':hint));
   row.append(check,text);box.append(row);body.append(box);list.push({i,check});continue
  }
  const old=view.slots[i],target=view.values[i][model[i]],dupe=target&&target.key===view.accents[i]?.key;
  const box=document.createElement('section');box.className='reviewRow';
  const row=document.createElement('label'),check=document.createElement('input'),text=document.createElement('span'),bold=document.createElement('b');
  check.type='checkbox';check.dataset.save=i;check.disabled=!target||dupe;check.checked=!check.disabled;
  bold.textContent=names[i]+'　'+(target?.label||specs[i][model[i]]);
  text.append(bold,document.createTextNode(dupe?'2色目と同じです。色カードで調整してください':!target?'対象候補が非表示または未登録のため試着のみ':old?(i===2||i===4?'主色を変更　':'差し替え元　')+old.name:'新しく追加'));
  row.append(check,text);box.append(row);
  let keep;
  if(old&&i!==2&&i!==4&&!check.disabled){
   const line=document.createElement('label');line.className='also';
   keep=document.createElement('input');keep.type='checkbox';keep.checked=old.approx||view.other[i]>0;
   line.append(keep,document.createTextNode('元の選択も残して追加'));box.append(line)
  }
  list.push({i,check,keep});body.append(box)
 }
 const go=$('commit');
 function sync(){
  const count=list.filter(x=>x.check.checked).length;
  go.disabled=!leave&&!count;go.textContent=leave?'反映せず閉じる':count+(toFx?'件を反映して移動':'件を反映');
 }
 body.onchange=sync;sync();
 go.onclick=()=>{
  if(leave)return closePanel();
  const changes=list.filter(x=>x.check.checked).map(x=>({i:x.i,replace:!x.keep?.checked}));
  if(!commit(view,model,changes,locks)){message('設定が変わりました。開き直してください');return}
  if(toFx){toEffects();return}closePanel();toast(view.owner+'に'+changes.length+'件を反映しました')
 };
 $('goBack').onclick=returnFromReview;
 $('goBack').textContent=leave?'試着に戻る':'戻る';go.classList.toggle('leave',leave);
 root.querySelector('.shell').inert=true;container.hidden=false;container.scrollTop=0;
 $('goBack').focus({preventScroll:true})
}
let chooser;
function observeThumbs(){
 chooser?.disconnect();
 const deferred=$('tray').querySelectorAll('[data-wait]');
 if(!deferred.length)return;
 const show=b=>{
  if(!b.isConnected||!b.hasAttribute('data-wait'))return;
  const i=+b.dataset.wait;b.removeAttribute('data-wait');b.firstElementChild.outerHTML=part===14||part===16?extraThumb(i):thumb(tilePreview(i),part);
 };
 if(!window.IntersectionObserver){deferred.forEach(show);return}
 chooser=new IntersectionObserver(items=>{for(const it of items)if(it.isIntersecting){chooser.unobserve(it.target);show(it.target)}},{root:$('tray'),rootMargin:'60px 0px'});
 deferred.forEach(x=>chooser.observe(x))
}
if(view.bpStill){
 const m=view.start.slice(),z=view.bpStill===1?2:view.bpStill===2?0:1;
 const top=asList((view.vDraft||profiles[view.id])?.detail?.upper).at(-1);
 if(!m[22]&&top&&['kimono','yukata'].includes(top)){m[22]=Math.max(0,ensembles.findIndex(e=>e[0]===top));m[42]=0}

 const box=swBox(m,z);
 const svg=styled(m,box);
 return svg.replace('meet">',()=>'meet"><defs>'+bpUI.tint(defs,features)+[...new Set([...svg.matchAll(/href="#([^"]+)"/g)].map(x=>x[1]))].map(k=>pieces[k]||'').join('')+'</defs>')
}
function init(){
 $('exit').onclick=()=>showReview(true);$('apply').onclick=()=>showReview(false);
 $('info').onclick=()=>{if(big)expand();switchPart(3,10)};
 dialog.oncancel=e=>{e.preventDefault();if(!$('fitPanel').hidden)closePane();else if(!$('review').hidden)returnFromReview();else if(big)expand();else showReview(true)};
 renderTabs();draw();renderTiles(true);
 $('exit').focus({preventScroll:true});
}

const icons={

 locked:'M6 10H18Q20 10 20 12V19Q20 21 18 21H6Q4 21 4 19V12Q4 10 6 10ZM7 10V7A5 5 0 0 1 17 7V10M12 14V17',unlocked:'M6 10H18Q20 10 20 12V19Q20 21 18 21H6Q4 21 4 19V12Q4 10 6 10ZM7 10V7A5 5 0 0 1 17 7M12 14V17',compare:'M3 6Q3 4 5 4H19Q21 4 21 6V18Q21 20 19 20H5Q3 20 3 18ZM12 2V22M6 8H9M15 16H18',
 fx:'M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2ZM19 2V6M17 4H21',pose:'M16 5A2 2 0 1 1 12 5A2 2 0 1 1 16 5M4 10L10 8L14 10L18 14L22 10M13 10L10 15L5 21M10 15L15 17L17 22',
 gear:'M12 2L21 6L20 13Q19 18 12 22Q5 18 4 13L3 6ZM12 7V16M8 11H16',
 undo:'M9 5L3 11 9 17M3.5 11H14Q21 11 21 19',redo:'M15 5L21 11 15 17M20.5 11H10Q3 11 3 19',
 reset:'M3 11A9 9 0 1 1 5 18M3 4V11H10',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5',
 pin:'M6 4Q6 3 8 3H16Q18 3 18 4V21L12 17 6 21Z',
 expand:'M3 9V4H9M15 4H21V9M21 15V20H15M9 20H3V15',
 close:'M5 5L19 19M19 5L5 19',check:'M4 12L9.5 17.5 20 6.5',download:'M12 3V15M7 10L12 15 17 10M4 16V20H20V16',
 portrait:'M3 8V3H8M16 3H21V8M3 16V21H8M16 21H21V16M16 11Q16 17 12 17Q8 17 8 11Q8 7 12 7Q16 7 16 11Z',
 bust:'M16 8a4 4.6 0 1 1-8 0a4 4.6 0 1 1 8 0M17 15Q21 16 21 21H3Q3 16 7 15Q12 20 17 15Z',
 body:'M14.6 4.5a2.6 2.6 0 1 0-5.2 0 2.6 2.6 0 0 0 5.2 0M5 15L7 10Q12 8 17 10L19 15M9 11L10 15 8 22M15 11L14 15 16 22M10 15H14',
 hair:'M5 14Q11 12 13 7Q15 11 19 12M5 19Q3 20 2 19Q4 17 4 11Q4 2 12 2Q20 2 20 11Q20 17 22 19L18 20M8 14Q8 19 12 21Q16 19 16 14',
 face:'M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12M7.8 10V11M16.2 10V11M8 15Q12 19 16 15',
 shirt:'M8 3Q12 8 16 3L22 7 19 12 17 11V21H7V11L5 12 2 7Z',
 hanger:'M9 6a3 3 0 1 1 5 2L12 10V12L2 18Q1 19 3 20H21Q23 19 22 18L12 12',
 dice:'M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM7.8 7.8H8V8H7.8ZM16 16H16.2V16.2H16ZM12 12h.2v.2H12ZM16 8H16.2V8.2H16ZM8 16H8.2V16.2H8Z'
};
const ico=k=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
root.querySelectorAll('[data-icon]').forEach(b=>{b.insertAdjacentHTML('afterbegin',ico(b.dataset.icon));if(b.getAttribute('aria-label'))b.title=b.getAttribute('aria-label')});
mount($('parts'),'');
bpUI.tintBank($('parts'),features);
function sky(){
 let seed=49;const r=()=>((seed=seed*16807%2147483647)/2147483647);
 const loop=(x,y,rx,ry,w,opacity)=>oval(x,y,rx,ry,'none',opacity,'#ffe9c9',w);
 let stars=repeat(93,()=>oval(850*r(),800*r(),.65+r()*1.35,.65+r()*1.35,'#fff',.22+r()*.7))+repeat(15,()=>gleam(40+r()*760,35+r()*682,4+r()*8,'#fff5d7'));
 const orbit=loop(410,358,294,294,1.05,.51)+loop(410,358,305,305,.7,.44)+
 repeat(72,i=>group('rotate('+5*i+' 410 358)',i%6?line('M410 54V60','#ffe9d5',1,.61):gleam(410,58,11,'#f6dfb8')))+
 group('rotate(-23 410 383)',loop(410,383,430,168,1.2,.57)+oval(696,258,4.5,4.5,'#ffe3ba')+gleam(56,476,15,'#ffe3ba'))+
 group('rotate(22 410 366)',loop(410,366,399,238,.9,.34));
 return '<svg viewBox="0 0 820 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+orbit+stars+gleam(173,257,17,'#ffe5b9')+gleam(649,436,16,'#f7edff')+'</svg>'
}
$('starfield').innerHTML=sky();
const names=['髪型','前髪','髪色','表情','目の色','トップス','ボトムス','靴','全身コーデ','キープ','選択内容','武器','防具','携帯品','衣装セット','配色','ポーズ'];
const tabs=[[0,1,2],[3,4],[5,6,7,15],[14,8,9,10],[11,12,13],[],[16]],preferred=[1,0,0,0,0,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2],last=[0,3,5,14,11,0,16];
let groupId=0,part=0,zoom=1,bg=0,big=false,model=view.start.slice(),touched=[];
let historyBack=[],historyNext=[],kept=[],timer,volatileOnly=false;
const savedKey='seaart-looks-v2:looks';
try{
 const rows=JSON.parse(localStorage.getItem(savedKey)||'[]');
 kept=rows.map(v=>{
  if(basic(v))return fresh(v);
  if(!Array.isArray(v))return null;
  const row=v.map((x,j)=>j>=12&&j<22&&!gearRows.has(x)?'':x);
  const m=row.length===22?[...row,...blankExtra()]:row.length===42?[...row,0]:row;
  if(m.length===43)m.push('[]');return m
 }).filter(valid).slice(0,12)
}catch{volatileOnly=true}
function message(s){const tip=$('toast');if(!tip)return;tip.textContent=s;tip.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>tip.classList.remove('on'),2300)}

function el(name,cls='',content=''){
 const n=document.createElement(name);if(name==='button')n.type='button';
 if(cls)n.className=cls;if(content)n.textContent=content;return n
}
let returnKey='',heldLook=null,compareZoom=2,personal=false;
const personChoice='seaart-fit-v1:person';
try{personal=localStorage.getItem(personChoice)==='1'}catch{}
function openPane(key,title){
 clearTimeout(timer);$('toast').classList.remove('on');
 returnKey=key;
 const panel=$('fitPanel');panel.hidden=false;panel.dataset.page=key;
 $('panelTitle').textContent=title;root.querySelector('.shell').inert=true;
 $('panelBody').replaceChildren();$('panelFoot').replaceChildren();$('panelBody').scrollTop=0
}
function closePane(){
 $('fitPanel').hidden=true;$('panelBody').replaceChildren();$('panelFoot').replaceChildren();
 root.querySelector('.shell').inert=false;
 if(returnKey==='lockOpen'){renderTabs();renderTiles(false)}
 $(returnKey)?.focus({preventScroll:true})
}
function labelCompare(){
 const b=$('cmpOpen');press(b,!!heldLook);b.querySelector('span').textContent=heldLook?'A / B':'比較';
 b.setAttribute('aria-label',heldLook?'Aと今の試着を比較':'コーデを比較')
}
function compare(){
 compareZoom=2;openPane('cmpOpen','コーデを比較');paintComparison();$('panelClose').focus({preventScroll:true})
}
function paintComparison(){
 const left=heldLook||{m:view.start,t:[]},right=snapshotState(),area=$('panelBody'),footer=$('panelFoot');
 const fields=groups.map(([i,title])=>[title,labelFor(i,left.m,left.t)||'未指定',labelFor(i,right.m,right.t)||'未指定']).filter(([,a,b])=>a!==b);
 for(const j of fxKeys){
  if(left.m[j]&&right.m[j]&&[1,2,3].some(o=>left.m[j+o]!==right.m[j+o])){
   const label=v=>fxPlaces[v[j+1]][1]+'・'+(v[j+2]?itemColorPalette[v[j+2]][1]:'標準色')+'・'+['弱め','標準','強め'][v[j+3]];
   fields.push(['旧コーデの効果',label(left.m),label(right.m)])
  }
 }
 const zooms=el('div','splitZoom');
 for(const [i,label]of [[2,'全身'],[1,'上半身'],[0,'顔アップ']]){
  const b=el('button','',label);press(b,i===compareZoom);b.dataset.compareZoom=i;
  b.onclick=()=>{compareZoom=i;paintComparison();area.querySelector('[data-compare-zoom="'+i+'"]').focus({preventScroll:true})};zooms.append(b)
 }
 const cards=el('div','compareCards');
 for(const [state,name,when]of [[left,'A',heldLook?'残したコーデ':'試着前'],[right,'B','今の試着']]){
  const card=el('section','compareCard'),label=el('h3'),art=el('div','compareArt');
  label.append(el('b','',name),el('span','',when));
  art.innerHTML=mount($('parts'),styled(state.m,swBox(state.m,compareZoom)));
  card.append(label,art);cards.append(card)
 }
 const tools=el('div','compareTools'),save=el('button','',heldLook?'今のBでAを更新':'今の姿をAにして試着を続ける');
 save.id='holdA';save.onclick=()=>{heldLook=snapshotState();labelCompare();closePane();message('Aを一時保存しました。着替えたら「A / B」で比較できます')};tools.append(save);
 if(heldLook){
  const remove=el('button','','Aを解除');remove.id='forgetA';remove.onclick=()=>{heldLook=null;labelCompare();paintComparison()};tools.append(remove)
 }
 area.replaceChildren(zooms,cards,tools);
 const differences=el('div','differences');
 for(const [title,a,b]of fields){const line=el('div');line.append(el('small','',title),el('span','',a),el('span','',b));differences.append(line)}
 if(fields.length)area.append(differences);
 area.append(el('p','guardHelp',(fields.length?'採用後も「反映」までは試着です。':'表示は同じです。Aを残して別のコーデをお試しください。')+(locks.size?' ロックした項目は現在の設定を優先します。':'')+' Aは着せ替えを閉じると消えます。'));
 footer.replaceChildren();
 for(const [index,buttonTitle]of [[0,'Aを採用'],[1,'Bを採用']]){
  const b=el('button',index?'primary':'soft',buttonTitle);b.id=index?'takeB':'takeA';
  b.onclick=()=>{
   closePane();
   if(!index){
    const former=snapshotState(),ok=setModel(left.m,[],left);
    if(ok){historyBack.push(former);if(historyBack.length>80)historyBack.shift();historyNext.length=0}
   }
   if(big)expand();zoom=compareZoom;draw();renderTiles(true);
   message((index?'B':'A')+'を試着中です'+(locks.size?'。固定した項目は保ちました':''))
  };
  footer.append(b)
 }
}
function modeButtons(target){
 const wrap=el('div','modelModes');wrap.setAttribute('role','group');wrap.setAttribute('aria-label','候補イラストに使うモデル');
 for(const [active,title]of [[false,'標準'],[true,'今の人物']]){
  const b=el('button','',title);b.dataset.model=Number(active);press(b,active===personal);
  b.onclick=()=>{
   if(personal===active)return;
   const top=$('tray').scrollTop;personal=active;
   try{localStorage.setItem(personChoice,personal?'1':'0')}catch{}
   renderTabs();renderTiles(true);$('tray').scrollTop=top;
   root.querySelector('[data-model="'+Number(personal)+'"]')?.focus({preventScroll:true})
  };wrap.append(b)
 }
 target.append(wrap)
}
function pickRegion(e){
 const svg=$('art').querySelector('svg.figure');
 if(!svg||!$('fitPanel').hidden)return;
 const matrix=svg.getScreenCTM();if(!matrix)return;
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse()),x=Math.abs(pt.x),y=pt.y;
 let p;
 const equip=e.target.closest('[data-equip]'),rig=swRig(model);
 const near=rig.findIndex((a,i)=>model[i+12]&&Math.hypot(pt.x-a.hx,y-a.hy)<80);
 const g=equip?Number(equip.dataset.equip):near;
 if(g>=0){
  const entry=gearRows.get(model[g+12]);
  if(entry){p=entry.cat==='carry'?13:entry.cat==='weapon'?11:12;selectedPos[p]=g}
 }
 if(p==null){
  if(y<230){
   if(x>202||y< -198)return;
   p=(y>97&&y<222&&x<88)?3:0
  }else if(x>240)return;
  else if(y<485)p=x>130?0:5;
  else if(y<(model[29]===2?907:1081))p=6;
  else if(y<1292)p=7;
 }
 if(p==null)return;
 if(big)expand();
 switchPart(tabs.findIndex(a=>a.includes(p)),p);
 if(frozen(fixedPart()))explainLock()
}
$('cmpOpen').onclick=compare;$('lockOpen').onclick=showLocks;
$('panelClose').onclick=closePane;
$('fitPanel').onclick=e=>{if(e.target===$('fitPanel'))closePane()};
$('art').onclick=pickRegion;


const same=(a,b)=>a.length===b.length&&a.every((v,i)=>b[i]===v);

// Only the chosen fields are remembered. A lock never copies the sample avatar into a profile.
const groups=[
 [0,'髪型',[0]],[1,'前髪',[1]],[2,'髪色',[2,8,9,10]],[3,'表情',[3]],[4,'目の色',[4,11]],
 [22,'服装',[5,6,7,22,42]],[23,'配色',[23,24,25,26,27,28]],[12,'装備',gearKeys],
 [29,'動作',[29]],[30,'エフェクト',[...Array.from({length:12},(_,k)=>30+k),43]]
];
const groupKey=k=>groups.find(g=>g[2].includes(k))?.[0];
const lockKey='seaart-fit-v1:fixed:'+view.id,locks=new Set();
let tempLocks=false;
try{
 const ids=JSON.parse(localStorage.getItem(lockKey)||'[]');
 if(Array.isArray(ids))for(const [id]of groups)if(ids.includes(id))locks.add(id)
}catch{tempLocks=true}
const frozen=k=>((k>=30&&k<=41||k===43)&&scene.vista?.locks?.fx)||locks.has(groupKey(k))||(k>=23&&k<=27&&locks.has(22))||(k===28&&locks.has(12));
function fixedPart(){
 if(part===15)return 23+dyeIndex;
 if(part===14)return 22;
 if(part===16)return 29;
 if(part>=17)return 30;
 if(part>=11)return 12;
 return part<8?part:-1
}
function guarded(v,flags){
 const m=v.slice();
 if(!locks.size&&!scene.vista?.locks?.fx)return {m,t:flags.slice()};
 for(let j=0;j<m.length;j++)if(frozen(j))m[j]=model[j];
 const fixedFlag=j=>j===23?locks.has(23)||locks.has(12)&&locks.has(22):frozen(j);
 const t=[...new Set([...flags.filter(j=>!fixedFlag(j)),...touched.filter(fixedFlag)])].sort((a,b)=>a-b);
 return {m,t}
}
function explainLock(k=fixedPart()){
 if(!frozen(k))return false;
 const title=groups.find(g=>g[0]===((k>=23&&k<=28&&!locks.has(23))?k===28?12:22:groupKey(k)))?.[1];
 message((title||'この項目')+'はロック中です。鍵ボタンで解除できます');return true
}
function labelFor(k,v=model,t=touched){
 const key=i=>t.includes(i)||view.slots[i]?fullTitle(i,v):'';
 if(k<5)return key(k);
 if(k===22)return v[22]?[ensembles[v[22]][1],...[5,6,7].filter(j=>customized(v,j-5)).map(j=>titleOf(j,v))].join('・'):[5,6,7].map(key).filter(Boolean).join('・');
 if(k===23)return v.slice(23,29).some(Boolean)?extraCaption(23,v):'';
 if(k===12)return gearKeys.filter(j=>v[j]).map(j=>titleOf(j,v)).join('・');
 if(k===29)return v[29]?stances[v[29]][1]:'';
 return [vistaUI?.summarizeFx(v[43]),fxKeys.filter(j=>v[j]).map(j=>fxTypes[v[j]][1]).join('・')].filter(Boolean).join('・')
}
function updateLocks(){
 const n=locks.size,b=$('lockOpen');
 b.querySelector('span').textContent=n?'固定 '+n:'ロック';
 press(b,!!n);b.setAttribute('aria-label','ロック設定　'+n+'項目を固定中');
 $('dice').classList.toggle('fixed',frozen(fixedPart()));
 for(const el of $('subTabs').querySelectorAll('[data-part]')){
  let p=+el.dataset.part,key=p<8?p:p===14?22:p===15?23:p===16?29:p>=17?30:p>=11?12:-1;
  el.classList.toggle('fixed',key>=0&&frozen(key))
 }
}
function writeLocks(){
 try{if(locks.size)localStorage.setItem(lockKey,JSON.stringify([...locks]));else localStorage.removeItem(lockKey)}
 catch{tempLocks=true}
 updateLocks()
}
function showLocks(){
 openPane('lockOpen','ロック設定');
 paintLocks();$('panelClose').focus({preventScroll:true})
}
function paintLocks(){
 const area=$('panelBody');area.replaceChildren();
 const help=el('p','muted','固定した項目は、試着・コーデ変更・ランダムの対象外です。未指定のまま固定すると、見本の値は反映されません。');
 const grid=el('div','guardGrid');
 area.append(help,grid);
 for(const [id,title]of groups){
  const b=el('button','lockRow'),v=labelFor(id),on=locks.has(id);
  b.dataset.guard=id;press(b,on);b.setAttribute('aria-label',title+'　'+(v||'未指定')+(on?'　固定中':'　固定する'));
  b.innerHTML=ico(on?'locked':'unlocked');
  const copy=el('span','lockCopy');copy.append(el('b','',title),el('small',v?'':'blank',v||(on?'未指定で固定':'未指定')));
  b.append(copy);b.onclick=()=>{
   if(on)locks.delete(id);else locks.add(id);writeLocks();const top=area.scrollTop;paintLocks();
   area.scrollTop=top;area.querySelector('[data-guard="'+id+'"]').focus({preventScroll:true});
  };
  grid.append(b)
 }
 area.append(el('p','guardHelp',tempLocks?'ロックはこの画面を閉じるまで有効です。':'人物ごとにロックを記憶します。服装と装備を固定すると、それぞれの色も保ちます。'));
 const footer=$('panelFoot'),clear=el('button','soft','全解除'),pick=el('button','primary','未固定をランダム');
 clear.id='unlockAll';clear.disabled=!locks.size;clear.onclick=()=>{locks.clear();writeLocks();paintLocks()};
 pick.id='mixAll';pick.disabled=locks.size===groups.length;
 pick.onclick=()=>{closePane();shuffleLook()};footer.replaceChildren(clear,pick)
}
function shuffleLook(){
 const pick=a=>a[Math.floor(Math.random()*a.length)],v=model.slice(),keys=[];
 const assign=(i,n)=>{if(n===undefined||frozen(i))return;v[i]=n;keys.push(i)};
 for(let i=0;i<5;i++){
  if(frozen(i))continue;
  const valid=view.values[i].map((x,j)=>x&&j!==v[i]?j:-1).filter(j=>j>=0);
  if(!valid.length)continue;
  assign(i,pick(valid));
  if(i===2)v.splice(8,3,'single',-1,-1);if(i===4)v[11]=-1
 }
 const sets=view.ext.references.map((s,n)=>s&&n!==model[22]?n:0).filter(Boolean);
 if(!frozen(22)&&sets.length){assign(22,pick(sets));v[42]=0}
 if(!frozen(23)){
  v[23]=1+Math.floor(Math.random()*(itemColorPalette.length-1));v.fill(0,24,28);keys.push(23)
 }
 const bothHands=twoHands;
 if(!frozen(29)){
  const poses=stances.slice(0,37).map(([action],n)=>!n||n===v[29]||maIsHidden('catalog:pose','pose-v39-'+action)||v[12]&&v[13]&&oneHand(n)||(v[12]||v[13])&&bothHands(n)?0:n).filter(Boolean);
  assign(29,pick(poses))
 }
 if(!frozen(12)&&!bothHands(v[29])&&!(oneHand(v[29])&&(frozen(29)||v[13]))){
  const allowed=[...gearRows.values()].filter(r=>r.cat==='weapon'&&r.allowed.includes(0)&&!r.legacy&&r.id!==v[12]);
  if(allowed.length)assign(12,pick(allowed).id)
 }
 if(!frozen(30)){
  if(vistaUI&&!scene.vista?.locks?.fx){v[43]=vistaUI.fitRandom(v[43]);keys.push(30)}
 }
 if(!keys.length){message('変更できる項目がありません');return}
 if(big)expand();
 zoom=2;
 if(setModel(v,keys))message(locks.size?'ロックした項目を保って試着しました':'ランダムに試着しました');
 else message('変更できる項目がありません')
}


const keptIndex=()=>kept.findIndex(v=>same(swComparable(v),swComparable(model)));
function press(b,v){b.setAttribute('aria-pressed',String(v))}
function updatePin(){
 let has=keptIndex()!==-1;
 press($('pin'),has);$('pin').querySelector('span').textContent=has?'キープ中':'キープ';
 $('pin').title=has?'キープを解除':'このコーデをキープ';$('pin').setAttribute('aria-label',$('pin').title);
 $('savedBadge').hidden=!kept.length;
}
function togglePin(){
 let i=keptIndex();
 if(i<0){if(kept.length>=12)return message('キープは12件までです');kept.unshift([...model])}
 else kept.splice(i,1);
 try{localStorage.setItem(savedKey,JSON.stringify(kept));volatileOnly=false}catch{volatileOnly=true}
 message(i<0?(volatileOnly?'この画面を開いている間だけキープします':'「コーデ」のキープに追加しました'):'キープを解除しました');
 updatePin();if(groupId===3){renderTabs();if(part===9)renderTiles(false);else if(part!==14)updateTiles()}
}
function viewport(z){
 const box=[...swBox(model,z)];
 if([7,17,21,34,40,52,59,64].includes(model[0])||view.sprout){if(z!==2){box[1]=-15;box[3]+=27}}
 return box;
}
function draw(){
 $('scene').dataset.z=zoom;
 $('art').innerHTML=mount($('parts'),styled(model,viewport(zoom)));
 updateHeader();
 $('art').setAttribute('aria-label',[0,1,2,3,4,...(model[22]?[]:[5,6,7]),...gearKeys.filter(j=>model[j]),...xKeys.filter(i=>i===30?(fxKeys.some(k=>model[k])||model[43]!=='[]'):i===23?model.slice(23,29).some(Boolean):model[i])].map(i=>fullTitle(i)).join('、')+'の人物');
 root.querySelectorAll('[data-zoom]').forEach(b=>press(b,+b.dataset.zoom===zoom));
 $('undo').disabled=!historyBack.length;$('redo').disabled=!historyNext.length;updatePin();
 updateLocks();
}
function syncZoom(z){zoom=z;draw()}
function renderTabs(){
 root.querySelectorAll('[data-tab]').forEach(b=>press(b,+b.dataset.tab===groupId));
 $('subTabs').innerHTML=tabs[groupId].map(i=>'<button data-part="'+i+'" aria-pressed="'+(i===part)+'">'+names[i]+(i===9&&kept.length?' '+kept.length:'')+'</button>').join('');
 $('subTabs').dataset.group=groupId;
 if(groupId===2){for(const [j,label]of [[5,'上の服'],[6,'下の服']])$('subTabs').querySelector('[data-part="'+j+'"]').textContent=label}
 if(groupId===6){
  const el=$('subTabs'),button=el.querySelector('button'),label=document.createElement('span');
  button.removeAttribute('data-part');button.removeAttribute('aria-pressed');button.dataset.clearPose='1';button.disabled=!model[29];button.textContent='解除';button.setAttribute('aria-label','動作を解除');
  const dock=document.createElement('div');dock.className='poseModes';modeButtons(dock);el.prepend(dock)
 }
 const text=part===10?'未固定の項目をランダムに試着':part===8?'全身コーデをランダムに選ぶ':part===9?'キープからランダムに選ぶ':part>=11?names[part]+'をランダムに選ぶ':names[part]+'をランダムに選ぶ';
 updateLocks();
 $('dice').setAttribute('aria-label',text);$('dice').title=text;
}
function switchPart(g,p){
 if(p===14&&g!==groupId)wardrobeGroup=0;groupId=g;part=p;last[g]=p;renderTabs();syncZoom(preferred[p]);renderTiles(true)
}

function tilePreview(i){
 const v=snapshot(i);
 if(personal&&part>=5&&part<=7&&v[22]){v[42]|=1<<(part-5);v[part]=i}
 return v
}
function thumb(v,k){
 if(k===2){
  const c=hairColors[v[part===2?hairPart:k]];
  return '<span class="picture" style="background:linear-gradient(125deg,'+c[3]+','+c[4]+' 38%,'+c[5]+' 46%,'+c[4]+' 60%,'+c[3]+')"></span>';
 }
 if(k===4){
  return '<span class="picture"><svg aria-hidden="true" class="figure" style="'+baseColors(v[2],v[part===4?eyePart:4])+'" viewBox="-28 -20 56 40">'+
    oval(0,0,17.5,17.5,'var(--iris)',1,'var(--ed)',1.65)+oval(0,0,7,10,'var(--ed)')+oval(0,0,5,7,'#151129')+path('M-13 5Q0 18 13 5Q4 23 -9 13Z','var(--el)','none',1,.59)+oval(-7,-6,5,3.7,'#fff')+oval(8,7,2.2,2,'white')+gleam(5,-7,2.7)+'</svg></span>';
 }
 let box=k===0?[-190,-10,380,374]:k===1?[-122,-4,244,221]:k===3?[-105,56,210,182]:
  k===5?[-217,200,434,424]:k===6?([1,5,6,7,8,17,20,21,22,23].includes(v[6])?[-254,420,508,579]:[2,4,10,11,13,14,15,16,18,19].includes(v[6])?[-305,419,610,789]:[-183,442,366,302]):
  k===7?([4,8,10,14].includes(v[7])?[-206,884,412,393]:[-182,998,364,292]):sizeBoxes[2];
 if(k===0)box=hairFrame(v[0]);
 if(k>=5&&k<=7&&personal&&part===k){
  const o=v.slice(),b=swBox(o);
  return '<span class="picture">'+mount($('parts'),styled(o,b))+'</span>'
 }
 if(k===8||k===9)v=guarded(v,[]).m;
 let art=mount($('parts'),k>=8?styled(v,fullBox(v)):figure(mainModel(v),box,k));
 return '<span class="picture">'+art+'</span>'
}
function choices(){return part===8?looks.map(v=>v[0]):part===9?kept.map((v,i)=>'キープ '+(i+1)):specs[part]}
function renderTiles(reset){
 let tray=$('tray'),old=tray.scrollTop;let before=tray.contains(root.activeElement)?root.activeElement.dataset.opt:null;
 tray.dataset.n=part;tray.classList.toggle('asPerson',personal&&part>=5&&part<=7);tray.setAttribute('aria-label',part===10?'今のコーデの選択内容':names[part]+'の候補');
 if(part>=14){if(!reset&&part>=17)renderTabs();if(part===16)$('subTabs').querySelector('[data-clear-pose]').disabled=!model[29];extraTiles(tray,reset,old);updateLocks();return}
 delete $('sfConfig').dataset.section;config();if(part>=11){gearTiles(tray,reset,old);return}
 if(part===10)summary();
 else tray.innerHTML=choices().map((name,i)=>{
  const wait=i>=(personal&&part>=5&&part<=7?3:6);
  return '<button class="choice" data-opt="'+i+'" '+(wait?'data-wait="'+i+'" ':'')+'aria-label="'+name+'">'+(wait?'<span class="picture"></span>':thumb(tilePreview(i),part))+'<span class="label">'+name+'</span><span class="mark">'+ico('check')+'</span></button>';
 }).join('')||
 '<div class="empty">気になるコーデをキープして<br>ここで着せ替えを比較できます。<br><button id="emptyPin">'+ico('pin')+'今のコーデをキープ</button></div>';
 updateTiles();observeThumbs();
 tray.scrollTop=reset?0:old;
 if(!reset&&before!=null)tray.querySelector('[data-opt="'+before+'"]')?.focus({preventScroll:true});
 if(reset)revealSelection()
}
function revealSelection(){
 const tray=$('tray'),b=tray.querySelector('[aria-pressed="true"]');
 if(!b)return;
 const area=tray.getBoundingClientRect(),r=b.getBoundingClientRect();
 if(r.top<area.top||r.bottom>area.bottom)tray.scrollTop+=r.top-area.top-6;
}
function updateTiles(){
 if(part===10){
  $('name').textContent='今のコーデ';$('caption').textContent='サイコロで未固定をシャッフル';return;
 }
 let i=part<8?model[activeIndex()]:part===8?model[22]?-1:looks.findIndex(l=>same(l.slice(clothesOnly?6:1),model.slice(clothesOnly?5:0,8))):clothesOnly?kept.findIndex(l=>[5,6,7,22,23,24,25,26,27,42].every(j=>swComparable(l)[j]===swComparable(model)[j])):keptIndex();
 for(let b of $('tray').querySelectorAll('.choice'))press(b,+b.dataset.opt===i&&!(part>=5&&part<=7&&model[22]&&!customized(model,part-5))&&(part>=8||assigned(part)));
 $('name').textContent=part>=5&&part<=7&&model[22]&&!customized(model,part-5)?ensembles[model[22]][1]:choices()[i]||'今のコーデ';
 $('caption').textContent=part===8?clothesOnly?'服装だけを試着':'髪・顔・服装を試着':part===9?(volatileOnly?'画面を閉じるまで保持':'このブラウザ内に保存'):'';
 rowStatus()
 if(part===4&&model[11]>=0&&![2,13].includes(model[3]))$('caption').textContent='人物の左目は画面の右側です';
 if(part===2&&model[9]>=0)$('caption').textContent=fullTitle(2);
}
const allSlots=slotKeys.map((_,i)=>i);

function expand(){
 big=!big;app.classList.toggle('enlarged',big);
 $('big').innerHTML=ico(big?'close':'expand');$('big').title=big?'拡大表示を閉じる':'プレビューを拡大';$('big').setAttribute('aria-label',$('big').title);
 $('editor').inert=big;root.querySelector('header').inert=big;
 $('big').focus({preventScroll:true});
}
function background(){
 bg=(bg+1)%4;$('scene').dataset.bg=bg;
 message(['星空','夕桜','ライトグレー','ダークネイビー'][bg]);
}
$('zoom').onclick=e=>{let b=e.target.closest('[data-zoom]');if(b)syncZoom(+b.dataset.zoom)};
$('mainTabs').onclick=e=>{let b=e.target.closest('[data-tab]');if(b){let g=+b.dataset.tab;if(g===5)return jumpEffects();switchPart(g,last[g])}};
$('subTabs').onclick=e=>{if(e.target.closest('[data-clear-pose]')){if(model[29])chooseExtra(model[29]);return}let b=e.target.closest('[data-part]');if(b){const p=+b.dataset.part;switchPart(groupId,p);$('subTabs').querySelector('[data-part="'+p+'"]').focus({preventScroll:true})}};
$('tray').onclick=e=>{
 if(e.target.closest('#emptyPin'))return togglePin();
 const quick=e.target.closest('[data-jump]');
 if(quick){const p=+quick.dataset.jump;if(p>=17)return jumpEffects();if(quick.dataset.mount!=null)selectedPos[p]=+quick.dataset.mount;switchPart(tabs.findIndex(a=>a.includes(p)),p);$('subTabs').querySelector('[aria-pressed="true"],button:not(:disabled)')?.focus({preventScroll:true});return}
 let b=e.target.closest('.choice');if(b)choose(+b.dataset.opt);
};
$('undo').onclick=()=>revert(false);$('redo').onclick=()=>revert(true);
$('reset').onclick=()=>{
 if(touched.length){historyBack.push(snapshotState());historyNext.length=0}
 const reset=guarded(view.start,[]);model=reset.m;touched=reset.t;switchPart(0,0);message(locks.size?'未固定の部分を試着前に戻しました':'試着前の状態に戻しました')
};
$('pin').onclick=togglePin;$('big').onclick=expand;$('dice').onclick=random;$('back').onclick=background;
app.addEventListener('keydown',e=>{
 e.stopPropagation();
 if(!$('fitPanel').hidden||!$('review').hidden)return;

 if(!big&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();revert(e.shiftKey)}
});
init();


// Local export uses the same reference geometry and colour table. No uploads.
async function pngFile(){
 const [[x,y,w,h],pal]=[viewport(zoom),[['#b0a4d1','#716eb0','#27365c'],['#fff6d6','#f6dcd4','#deb7ca'],['#f6f4fa','#e5e5ef','#d5d9e6'],['#1d293e','#141e31','#101626']][bg]];
 const width=zoom===2?900:1200,height=Math.round(width*h/w);
 const skyDefs='<radialGradient id="skyTone" cx=".5" cy=".54" r=".76">'+pal.map((s,i)=>'<stop offset="'+i/2+'" stop-color="'+s+'"/>').join('')+'</radialGradient>';
 const scenery='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#skyTone)"/>'+(bg===0||bg===1?'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 820 780" preserveAspectRatio="xMidYMid slice">'+$('starfield').firstElementChild.innerHTML+'</svg>':'');
 const extra='',artwork=styled(model,[x,y,w,h]);
 const source=artwork.replace('class="figure "','width="'+width+'" height="'+height+'" ').replace('meet">',()=>'meet"><defs>'+bpUI.tint(defs,features)+[...new Set([...artwork.matchAll(/href="#([^"]+)"/g)].map(x=>x[1]))].map(k=>pieces[k]||'').join('')+extra+skyDefs+'</defs>'+scenery);
 const url=URL.createObjectURL(new Blob([source],{type:'image/svg+xml;charset=utf-8'}));
 try{
  const im=new Image();im.src=url;await im.decode();
  const canv=document.createElement('canvas');canv.width=width;canv.height=height;
  canv.getContext('2d').drawImage(im,0,0,width,height);
  return await new Promise((resolve,reject)=>canv.toBlob(b=>b?resolve(b):reject(new Error('png')),'image/png'))
 }finally{URL.revokeObjectURL(url)}
}
$('download').onclick=async()=>{
 const b=$('download');if(b.disabled)return;b.disabled=true;
 try{const blob=await pngFile(),link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='SeaArt_preview_'+Date.now()+'.png';
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);message('PNG画像の保存を開始しました')}
 catch{message('保存できません。画面のスクリーンショットをお試しください')}
 finally{b.disabled=false}
};


}
// A preview always begins with an isolated copy of the visual slots, never a live write.
function readLook(id,draft=null){
 const {tags,slotKeys,match,defaultFringe}=art();
 const profile=draft||profiles[id]||{}, slots=Array(8).fill(null),notes=[], other=Array(8).fill(0);
 const values=tags.map((list,i)=>{
  const field=slotKeys[i],source=(i<5?'catalog:':'detail:')+field;
  const rows=i<5?catalog[field].map(x=>[x.value,x.name,x.id]):detailOptions[field].options;
  const lookup=new Map();for(const row of rows)if(!lookup.has(row[0]))lookup.set(row[0],row);
  return list.map(v=>{
   const r=lookup.get(v);if(!r)return null;
   const key=i<5?r[2]:r[0];
   if(maIsHidden(source,key))return null;
   let label=personOptionEdits?.[source+'|'+key]?.name||r[1];
   return {key,label,tag:r[0]}
  })
 });
 const raw=(i,k,tag,name)=>{
  const idx=match(i,tag);
  if(idx<0)return false;
  if(slots[i])other[i]++;
  slots[i]={idx,key:k,tag,name,approx:tag!==tags[i][idx]};return true
 };
 let sprout=false;
 for(const key of asList(profile.hairStyle)){
  const r=item('hairStyle',key);if(!r)continue;
  if(r.value==='ahoge'){sprout=true;continue}
  if(!raw(1,key,r.value,r.name)&&!raw(0,key,r.value,r.name))notes.push(r.name)
 }
 for(const key of asList(profile.expression)){
  const r=item('expression',key);if(r&&!raw(3,key,r.value,r.name))notes.push(r.name)
 }
 const accents={};
 for(const [i,kind]of [[2,'hair'],[4,'eye']]){
  const r=paletteItem(kind,paletteValue(profile,kind,0)),s=paletteVisibleSecond(profile,kind)&&paletteItem(kind,paletteValue(profile,kind,1));
  if(r&&!raw(i,r.id,r.value,r.name))notes.push(r.name);
  if(s){const x=match(i,s.value);if(x<0)notes.push(s.name);else accents[i]={idx:x,key:s.id,name:s.name,mode:paletteMode(profile,kind)}}
 }
 const suit=item('outfit',asList(profile.outfit).at(-1));
 if(suit&&!outfitSetForValue(suit.value))notes.push(suit.name);
 for(let i=5;i<8;i++){
  const f=slotKeys[i];
  for(const val of asList(profile.detail?.[f])){
   const row=detailOptions[f].options.find(r=>r[0]===val),name=personOptionEdits['detail:'+f+'|'+val]?.name||row?.[1]||val;
   if(!raw(i,val,val,name))notes.push(name)
  }
  if(profile.detailCustom?.[f]?.trim())notes.push(detailOptions[f].label+'の自由入力');
 }
 const owner=allPeople().find(o=>o.id===id)?.name||'オリジナル人物';
 const start=slots.map(s=>s?.idx??0);if(!slots[1])start[1]=defaultFringe(start[0]);
 const gear=slGear().equipment(profile,notes),linked=new Set();
 for(const a of paRows(profile))for(const ref of [a.use,a.target])if(ref?.kind==='equipment')linked.add(ref.field+'|'+ref.id);
 const c=slThird(profile),third=c?match(2,c.value):-1;
 if(c&&third<0)notes.push(c.name);
 const h=accents[2],e=accents[4],mode=h&&structuralBuiltin.hairMode.some(x=>x[0]===h.mode)?h.mode:'single';
 start.push(mode,h?.idx??-1,h?third:-1,e?.idx??-1,...gear.start);
 if(!slots[2]&&start[9]===start[2])start[2]=1;
 if(!slots[4]&&start[11]===start[4])start[4]=1;
 const ext=swNative(profile);start.push(...ext.data);
 if(ext.chosen&&!ext.data[0]&&outfitSetForValue(ext.chosen.value))notes.push(ext.chosen.name);
 if(ext.data[0])for(let i=5;i<=7;i++){if(!slots[i]||slots[i].approx)start[i]=0}
 return {id,owner,values,slots,other,sprout,notes,accents,start,gear,linked,ext}
}

function commit(view,model,checks,locked=new Set()){
 const {slotKeys}=art(),id=view.id,p=profiles[id];
 if(!p||id!==personKey||!allPeople().some(x=>x.id===id)||!checks.length)return false;
 const live=readLook(id),{slots}=slGear(),final=live.gear.start.slice(),changes=[],moves=[];
 const tone=(i,j)=>model[j]<0?'':live.values[i][model[j]]?.key;
 for(const {i,replace}of checks){
  if(i>=22){
   if(i===22&&model[i]&&(!live.ext.references[model[i]]||fitParts.some((f,j)=>customized(model,j)&&!live.values[j+5][model[j+5]])))return false;
   if(i===30&&fxKeys.some(j=>model[j]&&!live.ext.fxMap[model[j]]))return false;
   continue
  }
  if(i>=12){
   const pos=i-12;
   if(view.start[i]!==live.start[i]||model[i]&&!live.gear.rows.get(model[i])?.allowed.includes(pos))return false;
   final[pos]=model[i];moves.push(pos);continue
  }
  const x=live.values[i][model[i]],prev=live.slots[i];
  if(!x||x.key!==view.values[i][model[i]]?.key||prev?.key!==view.slots[i]?.key)return false;
  if((i===2&&[9,10].some(j=>model[j]>=0&&!tone(i,j)))||(i===4&&model[11]>=0&&!tone(4,11)))return false;
  changes.push({i,f:slotKeys[i],key:x.key,old:replace?prev?.key:null})
 }
 saveUndo('着せ替えを反映');
 for(const {i,f,key,old}of changes){
  if(i===2){
   p.hairColor=p.hairPrimary=key;p.hairMode=model[8];p.hairSecondary=tone(2,9);
   if(model[10]>=0)p.hairTertiary=tone(2,10);else{delete p.hairTertiary;if(p.colorWeights?.hair)delete p.colorWeights.hair.tertiary}
   continue
  }
  if(i===4){p.eyeColor=p.eyeLeft=key;p.eyeMode=model[11]<0?'same':'odd';p.eyeRight=tone(4,11);continue}
  const obj=i>=5?(p.detail??={}):p;
  const list=asList(obj[f]).filter(v=>v!==old&&v!==key);list.push(key);obj[f]=list;
 }
 if(moves.length){
  p.detail??={};const out={};
  slots.forEach((s,i)=>{
   const key=final[i];if(!key)return;
   if(moves.includes(i)||p.studioGear?.[s]===key)out[s]=key;
   const {f,v}=live.gear.rows.get(key);
   if(!asList(p.detail[f]).includes(v))p.detail[f]=[...asList(p.detail[f]),v]
  });
  for(const pos of moves){
   const old=live.gear.start[pos];if(!old||final.includes(old)||live.linked.has(old))continue;
   const {f,v}=live.gear.rows.get(old);p.detail[f]=asList(p.detail[f]).filter(a=>a!==v)
  }
  if(Object.keys(out).length)p.studioGear=out;else delete p.studioGear;
 }
 swSave(p,model,live,checks,locked);
 renderProfiles();dirty();return true
}


// Illustrations live in the existing chooser, under its original checkbox, star, sorting and editing handlers.
let bank,observer,firstRow;const pencils=new WeakMap();
function stamp(row){
 const entry=pencils.get(row);
 if(!entry||!row.isConnected||entry.painted)return;entry.painted=true;
 const r=item('hairStyle',entry.key);if(!r)return;
 const e=art(),p=profiles[entry.id]||{},v=[3,0,0,0,0,0,0,0];
 for(const [i,k,key]of [[2,'hair',p.hairPrimary||p.hairColor],[4,'eye',p.eyeLeft||p.eyeColor]]){
  const t=paletteItem(k,key);if(t)v[i]=Math.max(0,e.match(i,t.value))
 }

 const a=e.match(0,r.value),b=e.match(1,r.value),detail=b>=0;
 if(a>=0)v[0]=a;else if(detail)v[1]=b;else if(r.value==='ahoge')v[8]=1;else return;
 if(a>=0)v[1]=e.defaultFringe(a);

 if(!bank){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width','0');s.setAttribute('height','0');s.style.position='absolute';s.setAttribute('aria-hidden','true');bank=document.createElementNS(s.namespaceURI,'defs');s.append(bank);document.body.append(s)}
 const box=detail?[-122,2,244,223]:e.hairFrame(v[0]);
 const html=e.figure(v,box,detail?1:0);
 const marker=entry.marker;
 marker.innerHTML=e.mount(bank,html,true);
 if(!e.tags[0].includes(r.value)&&!e.tags[1].includes(r.value)&&!v[8])marker.dataset.approx='参考';

}
function attach(row,key,name){
 const r=item('hairStyle',key);
 if(!r||r.value!=='ahoge'&&art().match(0,r.value)<0&&art().match(1,r.value)<0)return row;
 if((name||r.name).length>7)row.classList.add('fvLong');
 const marker=document.createElement('i');marker.className='slSketch';marker.setAttribute('aria-hidden','true');row.append(marker);
 row.classList.add('slHair','fvScene');pencils.set(row,{key,marker,id:activePersonPicker?.ownerId});
 return row
}
function stopPainting(){observer?.disconnect();firstRow=null}
function paintRows(d){
 if(d.id!=='personChoiceDialog')return;
 if(!d.classList.contains('fvVisual')||activePersonPicker?.source!=='catalog:hairStyle')return stopPainting();
 const list=$('personChoiceChoices'),head=list.querySelector('.slHair');
 if(head&&firstRow===head)return;
 stopPainting();if(!head)return;
 firstRow=head;
 const rows=list.querySelectorAll('.slHair');
 if(!('IntersectionObserver'in window)){rows.forEach(stamp);return}
 observer??=new IntersectionObserver(entries=>{for(const {isIntersecting,target}of entries)if(isIntersecting){observer.unobserve(target);stamp(target)}},{root:list,rootMargin:'180px 0px'});
 rows.forEach((r,i)=>{if(pencils.get(r)?.painted)return;if(i<6)stamp(r);else observer.observe(r)});
}
let dialog,shadow;
function launch(fromScene=false,restoreMotion=false){
 const id=personKey;
 if(!id||!profiles[id]||characterKind==='creature'){toast('先に人物を追加してください');return}
 if(!dialog){
  dialog=document.createElement('dialog');dialog.id='slDialog';dialog.setAttribute('aria-label','着せ替えプレビュー');
  const host=document.createElement('div');dialog.append(host);shadow=host.attachShadow({mode:'open'});document.body.append(dialog);
 }
 if(dialog.open)return;
 dialog.dataset.viaScene=fromScene===true?'yes':'no';
 const view=readLook(id);
 shadow.innerHTML="<style>\n:host{color-scheme:dark;--bg:#0e1321;--sheet:#151c2e;--text:#ecf0fc;--hint:#adb9d2;--dim:#8391ae;--line:#2a344d;--mint:#86f1d7;--mint2:#bff8e8;--control:#1e283f;--pad:max(14px,2.7vw);--radius:16px}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n.model{margin:0;color:var(--text);background:var(--bg);font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Hiragino Kaku Gothic ProN\",\"Noto Sans JP\",\"Yu Gothic\",Meiryo,sans-serif;letter-spacing:.01em;line-height:1.48}\nbutton{appearance:none;margin:0;border:0;background:none;color:inherit;font:inherit;font-weight:600;line-height:1.25;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;position:relative;touch-action:manipulation;padding:0;user-select:none;-webkit-user-select:none}\nbutton:disabled{cursor:default;opacity:.34}button:active:enabled{filter:brightness(1.18)}\nbutton:focus-visible,#tray:focus-visible{outline:2px solid #c4c7ff;outline-offset:-3px}\nbutton svg.ico{width:21px;height:21px;flex-shrink:0;display:block;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round;fill:none}\n[hidden]{display:none!important}\n.shell{width:100%;max-width:1280px;margin:auto;height:100vh;height:100dvh;display:flex;flex-direction:column;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);min-height:510px}\nheader{display:flex;align-items:center;padding:0 var(--pad);min-height:59px;flex:none;gap:9px;background:#101625;border-bottom:1px solid #282e44}\n.brand,.brand svg{width:35px;height:38px;display:block;flex:none}\n.mast{flex:1;min-width:0}.mast>div{letter-spacing:.22em;font:700 10px/1.18 system-ui;letter-spacing:.2em;color:#8be6d3}\nh1{font-size:16px;margin:2px 0 0;font-weight:700;line-height:1.35;white-space:nowrap}\n.tools{display:flex;gap:4px}.tools button{width:40px;height:40px;color:#ced6ef;border-radius:12px}.tools #reset{color:#dee6f7;background:#20273c;border:1px solid #303951}\nmain{display:grid;min-height:0;flex:1;grid-template-rows:clamp(199px,43dvh,550px) minmax(0,1fr)}\n#scene{position:relative;isolation:isolate;overflow:hidden;background:#35416c;--stage:radial-gradient(ellipse at 50% 60%,#b0a4d1 0%,#716eb0 37%,#3b4476 67%,#222f51 98%)}\n#scene[data-bg=\"1\"]{--stage:radial-gradient(ellipse at 48% 52%,#fff6d6 0%,#f6dcd4 48%,#deb7ca 100%)}\n#scene[data-bg=\"2\"]{--stage:linear-gradient(120deg,#cecfe1,#f6f4fa 57%,#d5d9e6)}\n#scene[data-bg=\"3\"]{--stage:linear-gradient(125deg,#1a2537,#101626)}\n.backdrop,#art{position:absolute;inset:0;pointer-events:none}.backdrop{background:var(--stage);z-index:-2}\n.backdrop svg{width:100%;height:100%;display:block}#scene[data-bg=\"1\"] .backdrop svg{filter:sepia(.36) brightness(.92)}\n#scene[data-bg=\"2\"] .backdrop svg,#scene[data-bg=\"3\"] .backdrop svg{display:none}\n#scene:after{content:\"\";position:absolute;background:linear-gradient(0deg,#141a3266,transparent 23%);inset:0;z-index:-1;pointer-events:none}\n#art{top:1%;bottom:0;display:flex;justify-content:center}\n.figure{display:block;width:100%;height:100%;overflow:hidden}\n#art .figure{overflow:visible;max-height:100%;position:absolute;inset:0}\n#scene[data-z=\"2\"] #art{bottom:55px;top:1.8%}\n#scene[data-z=\"2\"] #art:before{content:\"\";position:absolute;bottom:.1%;width:29%;height:4%;background:radial-gradient(ellipse closest-side,#1e244966,transparent)}\n.overlay,.rightActions{display:flex;align-items:center;gap:7px}\n.overlay{position:absolute;left:13px;right:13px;top:12px;justify-content:space-between;pointer-events:none}\n.overlay button,#download{pointer-events:auto;border-radius:13px;color:#f8faff;border:1px solid #eff3ff38;box-shadow:0 3px 9px #1e213423;background:#0e153572;backdrop-filter:blur(10px);min-height:40px;min-width:40px;font-size:13px}\n#scene[data-bg=\"1\"] .overlay button,#scene[data-bg=\"2\"] .overlay button{background:#24253b9c}\n#pin{padding:0 11px 0 9px;gap:4px}#pin .ico{width:17px}#pin[aria-pressed=\"true\"]{color:var(--mint);background:#183c44!important;border-color:#7ee6cc77}#pin[aria-pressed=\"true\"] svg{fill:currentColor}\n#zoombox{position:absolute;bottom:11px;left:0;width:100%;display:flex;align-items:center;justify-content:center;gap:9px}\n#zoom{display:flex;align-items:center;padding:3px;background:#121a30e3;border:1px solid #dbe4ff35;box-shadow:0 5px 14px #10153024;backdrop-filter:blur(10px);border-radius:15px}\n#zoom button{font-size:13px;color:#d8e0f7;padding:0 13px;min-height:35px;gap:5px;border-radius:11px;line-height:1.15}#zoom button .ico{width:17px;height:17px}\n#zoom [aria-pressed=\"true\"]{background:#e3e9fc;color:#242c47;box-shadow:0 2px 8px #040a1733}\n#download{display:none;background:#11192fe6}\n#editor{background:var(--sheet);min-height:0;display:flex;flex-flow:column nowrap;overflow:hidden;border-top:1px solid #37415d}\n#mainTabs{display:flex;gap:4px;flex:none;align-items:stretch;justify-content:space-around;background:#13192b;border-bottom:1px solid var(--line);padding:0 6px}\n#mainTabs button{flex:1;min-height:49px;gap:6px;font-size:14px;color:var(--hint)}\n#mainTabs button[aria-pressed=\"true\"]{color:var(--mint);background:linear-gradient(0deg,#6aefde12,transparent 85%)}\n#mainTabs button[aria-pressed=\"true\"]:after{position:absolute;content:\"\";bottom:-1px;left:10%;width:80%;height:3px;background:var(--mint);border-radius:5px}\n#mainTabs button svg{width:22px;height:22px;stroke-width:1.68}\n#savedBadge{width:7px;height:7px;border-radius:10px;background:var(--mint);position:absolute;top:7px;right:5px}\n.row{flex:none;display:flex;align-items:center;justify-content:space-between;gap:9px;margin:11px var(--pad) 0}\n#subTabs{display:flex;align-items:center;gap:3px;flex:1;padding:3px;background:#0e1423;border-radius:13px;border:1px solid #29344b}\n#subTabs button{min-height:34px;flex:1 1 0;color:var(--hint);border-radius:9px;font-weight:550;font-size:14px;white-space:nowrap}\n#subTabs [aria-pressed=\"true\"]{color:white;background:#303e5e;box-shadow:inset 0 0 0 1px #3d4b6e}\n#dice{width:42px;height:41px;color:#dedafa;background:#292942;border:1px solid #444261;border-radius:12px}\n.current{display:flex;align-items:baseline;gap:9px;padding:11px var(--pad) 10px;min-width:0}\n#name{font-size:14px;color:#f2f5ff;font-weight:660;white-space:nowrap}\n#caption{font-size:12px;color:#b5bfd7;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}\n#tray{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:1px var(--pad) 17px;align-content:start;min-height:0;flex:1;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#515d7a transparent;scroll-padding-block:6px}\n#tray[data-n=\"2\"],#tray[data-n=\"4\"]{grid-template-columns:repeat(4,minmax(0,1fr))}\n.choice{flex-direction:column;gap:0;min-width:0;border:1px solid #35415e;border-radius:14px;overflow:hidden;align-self:stretch;background:#202b42;color:#e4ebfa}\n.picture{width:100%;overflow:hidden;display:block;position:relative;aspect-ratio:1.18;background:radial-gradient(ellipse at 50% 68%,#61729a,#3b496b 74%,#33405e)}\n.picture .figure{overflow:visible}\n.choice[aria-pressed=\"true\"]{border-color:var(--mint);box-shadow:inset 0 0 0 1px var(--mint);background:#1d4146;color:#acf9e6}\n.choice[aria-pressed=\"true\"] .picture{background:radial-gradient(ellipse at 50% 82%,#74bab6,#3e7b85 65%,#2e596a)}\n.choice[aria-pressed=\"true\"]:after{content:\"\";border-radius:inherit;pointer-events:none;position:absolute;inset:0;box-shadow:inset 0 0 0 1px var(--mint)}\n.mark{position:absolute;top:5px;right:5px;width:20px;height:20px;background:var(--mint);color:#0c3433;border-radius:50%;box-shadow:0 1px 5px #06202167;display:grid;place-items:center}\n.mark .ico{width:15px;height:15px;stroke-width:2.8}\n.choice:not([aria-pressed=\"true\"]) .mark{display:none}\n.choice .label{font-size:13px;line-height:1.3;min-height:34px;letter-spacing:0;padding:6px 3px;display:flex;align-items:center;justify-content:center;flex:1;white-space:normal;text-wrap:balance;overflow-wrap:anywhere}\n#tray[data-n=\"8\"] .picture,#tray[data-n=\"9\"] .picture{aspect-ratio:.75}\n#tray[data-n=\"2\"] .picture,#tray[data-n=\"4\"] .picture{aspect-ratio:1.37}\n#tray[data-n=\"2\"] .picture{box-shadow:inset 0 1px 1px #ffffff35}\n#tray[data-n=\"2\"] .label,#tray[data-n=\"4\"] .label{font-size:12px}\n#tray[data-n=\"7\"] .picture,#tray[data-n=\"6\"] .picture,#tray[data-n=\"5\"] .picture{background:radial-gradient(circle,#73809e,#424e70)}\n#toast{pointer-events:none;position:fixed;z-index:100;bottom:calc(env(safe-area-inset-bottom) + 19px);left:50%;transform:translate(-50%,8px);opacity:0;transition:opacity .15s,transform .15s;background:#eef4ff;color:#202943;box-shadow:0 4px 26px #07102161;padding:11px 18px;max-width:94%;white-space:nowrap;font-size:14px;font-weight:600;border-radius:13px}\n#toast.on{opacity:1;transform:translate(-50%,0)}\n.empty{grid-column:1/-1;text-align:center;align-self:center;padding:18px 0;font-size:14px;line-height:1.8;color:#c7d1e8}\n.empty button{min-height:44px;background:var(--mint);color:#142e39;font-size:14px;border-radius:12px;padding:0 18px;margin-top:12px}\n.model.enlarged #scene{position:fixed;inset:0;z-index:10;border-radius:0;border:0}\n.model.enlarged .overlay{top:calc(12px + env(safe-area-inset-top))}\n.model.enlarged #zoombox{bottom:calc(15px + env(safe-area-inset-bottom))}\n.model.enlarged #scene[data-z=\"2\"] #art{bottom:calc(61px + env(safe-area-inset-bottom))}\n.model.enlarged #download{display:flex}\n.model.enlarged #art .figure{overflow:visible}\n.model.enlarged .shell{overflow:hidden}\n@media(hover:hover){button:enabled:hover{filter:brightness(1.16)}.choice:hover{border-color:#9eb5dc}}\n@media(min-width:500px) and (max-width:799px) and (min-height:601px){\n #tray{grid-template-columns:repeat(4,minmax(0,1fr))}\n}\n@media(min-width:800px),(min-width:580px) and (max-height:600px){\n :host{--pad:18px}\n .model{background:radial-gradient(ellipse at 27% 20%,#1f2845,#0d1220 75%)}\n .shell{padding:0 clamp(14px,3vw,42px) clamp(14px,3vw,38px);max-height:1080px}\n header{background:transparent;min-height:82px;border:0;padding:0 3px;gap:13px}.brand,.brand svg{width:41px;height:43px}.mast>div{font-size:11px}h1{font-size:20px}.tools{gap:8px}.tools button{width:42px;height:42px;background:#1f2940;border:1px solid #343e59}\n main{grid-template-columns:minmax(0,1.08fr) minmax(349px,1fr);grid-template-rows:minmax(0,1fr);gap:clamp(16px,2.3vw,28px)}\n #scene,#editor{border:1px solid #34425c;border-radius:23px}\n #mainTabs button{min-height:61px;font-size:16px;gap:8px}\n #subTabs button{min-height:39px;font-size:15px}\n .row{margin-top:17px}\n #dice{width:46px;height:46px}\n #tray{gap:12px}\n .current{padding-block:15px;gap:12px}\n #name{font-size:16px}#caption{font-size:13px}\n .choice .label{font-size:14px;min-height:37px}\n #tray[data-n=\"2\"] .label,#tray[data-n=\"4\"] .label{font-size:13px}\n .overlay{top:18px;left:18px;right:18px}\n #zoombox{bottom:18px}#zoom{padding:4px}#zoom button{min-height:40px;font-size:14px}#zoom button .ico{width:19px;height:19px}\n #scene[data-z=\"2\"] #art{bottom:70px}\n #download{display:flex;width:46px;height:46px}\n}\n@media(max-width:365px),(max-height:687px){\n :host{--pad:10px}\n header{min-height:50px;gap:6px}.brand,.brand svg{width:29px;height:32px}.tools{gap:1px}.tools button{width:35px;height:36px}h1{font-size:14px}.mast>div{font-size:9px}\n #mainTabs button{gap:4px;font-size:13px;min-height:42px}#mainTabs button svg{width:18px;height:18px}\n .row{margin-top:7px}.current{padding-block:7px;gap:6px}#name{font-size:13px}#caption{font-size:11px}\n #tray{gap:7px}.choice .label{font-size:12px;min-height:31px}#subTabs button{font-size:13px;min-height:32px}#dice{width:40px;height:39px}\n .overlay{left:8px;right:8px;top:8px}.overlay button{min-width:36px;min-height:36px}\n #pin{padding:0 8px}#pin span{display:none}\n #zoom button{padding:0 9px;font-size:12px;gap:4px}\n #zoombox{bottom:8px;gap:6px}\n}\n@media(max-width:799px) and (max-height:730px){main{grid-template-rows:40dvh minmax(0,1fr)}}\n@media(max-width:799px) and (min-width:580px) and (max-height:600px),(min-width:800px) and (max-height:580px){\n :host{--pad:9px}\n .shell{padding:env(safe-area-inset-top) 8px 8px;min-height:310px}header{min-height:46px}h1{font-size:15px}\n main{grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1fr) minmax(302px,1.1fr);gap:8px}\n #mainTabs button{min-height:39px}.row{margin-top:7px}.current{padding-block:6px}\n #editor,#scene{border-radius:14px}\n .model:not(.enlarged) #download{display:none}\n #zoom button{padding:0 10px;font-size:12px;min-height:31px}#zoom button .ico{display:none}\n .choice .label{font-size:12px;min-height:29px}.picture{aspect-ratio:1.4}\n}\n@media(max-width:380px){#zoom button .ico{display:none}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n/* Keep illustrations legible when space is limited. */\n#tray{grid-auto-rows:max-content;overflow-x:hidden;overflow-y:auto;overflow-anchor:none}\n.picture{flex:none}\n.picture .figure{position:absolute;inset:0}\n#tray[data-n=\"10\"]{grid-template-columns:repeat(2,minmax(0,1fr))}\n.detail{min-width:0;text-align:left;justify-content:flex-start;gap:8px;background:#202b42;border:1px solid #35415e;border-radius:13px;padding:5px;font-size:13px}\n.detail .picture{width:32%;aspect-ratio:.94;border-radius:9px}\n.desc{flex:1;min-width:0;line-height:1.35;text-wrap:balance}\n.desc small{display:block;font-size:11px;color:#abbdd4;font-weight:500;margin-bottom:2px}\n#scene[data-bg=\"0\"] .backdrop svg{opacity:.8}\n#scene[data-bg=\"1\"] .backdrop svg{opacity:.87}\n#toast{white-space:normal;text-align:center;width:max-content}\n@media(max-width:385px),(max-height:620px){\n .detail{font-size:12px;gap:6px}\n #subTabs button[data-part=\"8\"],#subTabs button[data-part=\"9\"],#subTabs button[data-part=\"10\"]{font-size:12px}\n}\n@media(min-width:800px) and (max-width:886px) and (min-height:581px){\n #zoom button{padding:0 9px;font-size:13px}\n #zoom button .ico{display:none}\n #subTabs button{font-size:13px}\n}\n@media(max-height:620px),(max-width:355px){.mark{width:16px;height:16px;right:4px;top:4px}.mark .ico{width:12px;height:12px}}\n:host{display:block;font-size:16px;text-align:left;letter-spacing:normal}\n.model{color-scheme:dark;font-weight:400}\nheader{gap:7px;padding-inline:10px}\n#owner{color:var(--mint);font-size:11px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:.03em}\n#exit{border-radius:10px;background:#202940;width:36px;height:38px;flex:none}\n.mast{overflow:hidden}\n.mast h1{font-size:15px;letter-spacing:0}\n.tools{gap:1px}.tools button{width:34px;height:37px}\n#apply,#commit{background:var(--mint);color:#122c33;font-size:14px;border-radius:11px;font-weight:700;min-height:38px;padding:0 11px;flex:none;white-space:nowrap}\n#apply:disabled{opacity:.65}\n#info{min-height:34px;align-self:stretch;display:flex;gap:6px;justify-content:flex-start;padding-inline:10px;font-size:12px;border:1px solid #d5e5ff54;border-radius:10px;background:#18253bd9;color:#eff4ff}\n#info:after{content:'›';font:20px/1 system-ui;color:#b0f7e2}\n.leftActions{display:flex;gap:6px;pointer-events:none}\n.leftActions button{pointer-events:auto}\n#tray .detail .desc{overflow-wrap:anywhere}\n.desc em{font-size:10px;font-style:normal;color:#adc1d5;display:block;margin-top:3px}\n.change .desc em{color:var(--mint)}\n.change{border-color:#3ba998}\n.explain{grid-column:1/-1;margin:0;padding:11px 13px;background:#1e2a42;color:#cedcf4;font-size:13px;line-height:1.55;border-radius:12px;overflow-wrap:anywhere}\n#review{position:fixed;inset:0;z-index:23;display:flex;align-items:center;justify-content:center;padding:16px;background:#080d1ec4;backdrop-filter:blur(5px);overflow:auto}\n.paper{background:#192237;max-width:450px;width:100%;max-height:100%;border:1px solid #3a4763;box-shadow:0 18px 56px #090a1755;padding:18px 16px 14px;border-radius:20px;display:flex;flex-direction:column}\n.paper h2{font-size:18px;color:#f3f7ff;margin:0 0 8px;line-height:1.35;max-height:3em;overflow:auto;overflow-wrap:anywhere}\n.paper p{font-size:13px;color:#c1cfe9;line-height:1.52;margin:0 0 12px}\n#changes{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}\n.reviewRow{border-top:1px solid #33405a;padding:2px 0}\n.reviewRow label{display:flex;align-items:center;gap:11px;font-size:12px;color:#b6c5e2;line-height:1.5;cursor:pointer;padding:7px 3px;overflow-wrap:anywhere}\n.reviewRow input{width:20px;height:20px;flex:none;accent-color:#78eed6;margin:0}\n.reviewRow b{display:block;font-size:14px;color:#eef4ff}\n.reviewRow .also{padding:6px 0 10px 34px;color:#b2e7e2;font-size:13px}.reviewRow .also input{width:17px;height:17px}\n.paper footer{display:flex;gap:12px;padding-top:12px;flex:none}\n.paper footer button{min-height:44px;font-size:14px;border-radius:12px;padding:0 14px;background:#2a3853}\n.paper footer #commit{flex:1}\n#commit.leave{background:#ffd0cb;color:#531b22}\n.choice .label{font-size:clamp(12px,3.25vw,14px)}\n#toast{box-sizing:border-box}\n@media(max-width:550px),(max-height:620px){\n #info{font-size:11px;min-height:30px;gap:4px;padding-inline:7px}\n #info.long{max-width:97px;white-space:normal;font-size:11px}\n #pin span{display:none}\n #pin{min-width:37px;padding-inline:8px}\n .overlay button{min-height:36px;min-width:36px}\n #scene[data-z=\"2\"] #info{max-width:82px}\n .tools .ico{width:18px;height:18px}\n}\n@media(max-width:385px){\n .mast h1{font-size:13px}header{padding-inline:7px;gap:4px}.tools button{width:31px;height:34px}#exit{width:32px;height:34px}\n #apply{font-size:13px;padding-inline:9px}\n #info{max-width:58px!important;line-height:1.23;position:absolute;top:41px;left:0;text-wrap:balance}\n #info:after{display:none}\n #scene[data-z=\"0\"] #info{top:0;left:40px}\n}\n@media(min-width:800px) and (min-height:581px){\n .mast h1{font-size:19px}#owner{font-size:13px}\n header{padding:0 6px;gap:13px}.tools{gap:7px}.tools button,#exit{width:42px;height:42px}\n #apply{min-height:42px;font-size:15px;padding-inline:20px}\n}\n@media(max-height:620px){\n #info{position:absolute;top:40px;left:0;max-width:56px!important;padding:2px 4px}\n #info:after{display:none}\n}\n\n#mainTabs{gap:1px;padding-inline:4px}\n#mainTabs button{gap:4px;min-width:0;font-size:13px;flex:1 1 0;padding:0;white-space:nowrap}\n#mainTabs button:last-child{flex:1.15 1 0}\n#mainTabs button .ico{width:18px;height:18px}\n#sfConfig:not([hidden]){display:flex;margin:8px var(--pad) 0;gap:4px;flex:none}\n#sfConfig button,#sfConfig select{min-width:0;box-sizing:border-box;flex:1 1 auto;display:flex;align-items:center;justify-content:center;font:inherit;font-weight:580;font-size:12px;line-height:1.4;background:#202d44;color:#d5e0f2;min-height:37px;border-radius:10px;border:1px solid #344662;gap:4px;padding:5px;white-space:nowrap;cursor:pointer;letter-spacing:0}\n#sfConfig select{flex:1 1 90px;text-overflow:ellipsis;max-width:50%;min-width:65px;appearance:auto}\n#sfConfig button{position:relative;flex-shrink:0}\n#sfConfig button i{width:12px;height:12px;border-radius:5px;box-shadow:0 0 0 1px #94afc688}\n#sfConfig button[aria-pressed=true]{color:var(--mint);border-color:#62dbbd;background:#1c3d44}\n#sfConfig .worn:after{content:\"\";position:absolute;bottom:-2px;width:12px;height:3px;border-radius:8px;background:var(--mint)}\n#sfConfig button[aria-label=\"3色目を外す\"]{font-size:18px;flex:0 0 32px}\n#tray:is([data-n=\"11\"],[data-n=\"12\"],[data-n=\"13\"]) .picture{background:radial-gradient(ellipse at 58% 62%,#46557d,#27304e);aspect-ratio:1.17}\n#tray:is([data-n=\"11\"],[data-n=\"12\"],[data-n=\"13\"]) .figure{width:93%;height:93%}\n#tray .label{overflow-wrap:anywhere}\n#name{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:70%}\n@media(max-width:365px),(min-width:580px) and (max-height:600px) and (max-width:780px){\n #mainTabs button .ico{display:none}\n #sfConfig:not([hidden]){gap:3px;margin-inline:7px}\n #sfConfig button,#sfConfig select{font-size:11.5px;gap:3px;padding-inline:4px;min-height:34px}\n}\n@media(max-height:730px) and (max-width:579px){\n main{grid-template-rows:36dvh minmax(0,1fr)}\n #sfConfig:not([hidden]){margin-top:6px}\n #mainTabs button{min-height:39px}\n .row{margin-top:6px}\n .current{padding-block:6px}\n}\n@media(max-height:530px){\n #sfConfig:not([hidden])+.current{display:none}\n #sfConfig:not([hidden]){margin-block:4px}\n #mainTabs button{min-height:35px}\n}\n@media(max-height:485px) and (max-width:579px){main{grid-template-rows:33dvh minmax(0,1fr)}}\n\n\n#mainTabs{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));padding:0 4px;gap:1px}\n#mainTabs button,#mainTabs button:last-child{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:53px;gap:3px;font-size:12px;line-height:1.25;letter-spacing:0;padding:5px 0}\n#mainTabs button .ico{display:block;width:20px;height:20px;stroke-width:1.76}\n#mainTabs button[aria-pressed=true]{background:linear-gradient(0deg,#72efd91f,transparent)}\n#mainTabs #savedBadge{right:8%;top:5px}\n#subTabs{min-width:0}\n#subTabs[data-group=\"2\"]{gap:2px}\n#subTabs[data-group=\"2\"] button{font-size:12.5px;min-width:0;padding-inline:1px}\n#subTabs[data-group=\"5\"] button{font-size:12px;padding-inline:2px;min-width:0;text-overflow:ellipsis;overflow:hidden;display:block}\n#subTabs[data-group=\"6\"]{display:flex;align-items:center;justify-content:space-between;border-color:transparent;background:transparent;gap:6px;padding:0}\n#subTabs[data-group=\"6\"] span{font-size:13px;font-weight:700;color:#b2c2dc}\n#subTabs[data-group=\"6\"] button{flex:0 0 64px;min-height:37px;border:1px solid #46526c;background:#212e48;border-radius:10px;color:#e0ecff;font-size:13px;padding:2px 6px}\n#subTabs[data-group=\"6\"] button:disabled{opacity:.5}\n#sfConfig[data-section]{margin-top:7px}\n#sfConfig[data-section] select{font-size:12.5px;padding-inline:6px;min-width:0;flex:1 1 83px;border-radius:10px}\n#sfConfig[data-section] select[data-input=place]{flex-basis:98px}\n#sfConfig[data-section] select[data-input=power]{flex:0 1 71px}\n#sfConfig[data-section] .swDot{flex:0 0 14px;height:14px;border-radius:50%;margin-inline:4px 1px;align-self:center;box-shadow:0 0 0 2px #edf4ff30}\n#sfConfig[data-section] button:disabled,#sfConfig[data-section] select:disabled{opacity:.52;cursor:default}\n#tray:is([data-n=\"14\"],[data-n=\"16\"]) .picture{aspect-ratio:.78;background:radial-gradient(ellipse at 53% 34%,#718bb1,#343e61 89%);isolation:isolate}\n#tray:is([data-n=\"14\"],[data-n=\"16\"]) .choice[aria-pressed=true] .picture{background:radial-gradient(ellipse at 50% 40%,#92c2c5,#315662)}\n#tray[data-n=\"15\"]{grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}\n#tray[data-n=\"15\"] .label{font-size:11px;min-height:32px;padding:4px 2px;white-space:normal}\n#tray[data-n=\"15\"] .picture{aspect-ratio:1.34}\n.picture.fabric{background:linear-gradient(116deg,#0003,transparent 22%,#fff3 48%,transparent 67%,#13173440),var(--color);border-bottom:1px solid #202c4240}\n.picture.none{display:grid;place-items:center;color:#aebfd5;background:#27334d}\n.picture.none svg{width:60%;height:72%;position:absolute}\n.picture.fx{background:radial-gradient(ellipse at top,#40456b,#202942);aspect-ratio:1.45}\n.swBadge{position:absolute;left:4px;top:4px;padding:2px 5px;background:#10192bcf;border:1px solid #627a97;border-radius:8px;color:#d2e0f4;font-size:10px}\n#tray .swDetail{display:flex;justify-content:flex-start;padding:10px}\n#tray .swDetail .desc{padding:0}\n@media(max-width:368px),(max-height:620px){\n #mainTabs button,#mainTabs button:last-child{font-size:11.5px;min-height:44px;gap:2px}\n #mainTabs button .ico{width:17px;height:17px}\n #subTabs[data-group=\"2\"] button{font-size:11.5px}\n #tray[data-n=\"15\"]{grid-template-columns:repeat(4,minmax(0,1fr))}\n .row{gap:5px}\n #sfConfig[data-section] button{font-size:11.5px}\n}\n@media(max-height:540px){\n #mainTabs button .ico{display:none}\n #mainTabs button,#mainTabs button:last-child{min-height:34px}\n .current{padding-block:5px}\n}\n@media(min-width:800px) and (min-height:620px){\n #mainTabs button,#mainTabs button:last-child{min-height:61px;font-size:13px}\n #tray[data-n=\"15\"] .label,#sfConfig[data-section] button,#sfConfig[data-section] select{font-size:13px}\n}\n\n\n/* Styling for the compact fitting room */\n#art{pointer-events:auto;cursor:pointer;touch-action:manipulation}\n#art:before{pointer-events:none}\n.fitActions{position:absolute;left:13px;right:13px;top:59px;display:flex;justify-content:space-between;pointer-events:none}\n.fitActions button{pointer-events:auto;min-height:43px;min-width:48px;gap:5px;color:#f6f9ff;padding:5px 9px;background:#131d37c9;border:1px solid #bac6ef60;border-radius:13px;font:600 12px/1.25 system-ui;box-shadow:0 2px 8px #0a163228;backdrop-filter:blur(6px)}\n.fitActions button[aria-pressed=true]{background:#103d43f2;border-color:#8cf7e1;color:#96ffea}\n.fitActions button .ico{height:18px;width:18px}\n.enlarged .fitActions{display:none}\n#subTabs[data-group=\"3\"]{gap:2px}\n#subTabs[data-group=\"3\"] button{font-size:clamp(11.5px,3.13vw,14px);padding:2px;min-width:0;line-height:1.15;letter-spacing:0}\n#subTabs [data-part=\"8\"],#subTabs [data-part=\"14\"]{flex-grow:1.22}\n#subTabs [data-part=\"10\"]{flex-grow:.97}\n#subTabs [data-part=\"9\"]{flex-grow:.95}\n#subTabs button.fixed:after{content:\"\";width:17px;height:3px;position:absolute;bottom:1px;border-radius:5px;background:#ffcf81;left:50%;transform:translateX(-50%)}\n#dice.fixed{color:#ffdb9b;border-color:#ba8e4d}\n.modelModes{display:flex;align-items:stretch;min-width:0;border-radius:11px;gap:2px;padding:3px;background:#0e1629;border:1px solid #354362;flex:1 1 auto}\n#sfConfig .modelModes button,#subTabs .modelModes button{background:none;cursor:pointer;flex:1 0 auto;font-size:12.5px;color:#bcc6dc;letter-spacing:0;border:0;border-radius:8px;min-height:32px;padding:4px 8px}\n#sfConfig .modelModes button[aria-pressed=true],#subTabs .modelModes button[aria-pressed=true]{background:#21494e;color:#9ef3df;box-shadow:inset 0 0 0 1px #52ad9f88}\n#sfConfig[data-section=\"14\"] select{flex:1 1 70px;max-width:39%;width:auto}\n#sfConfig[data-section=\"14\"]>button{flex:0 0 auto;padding:4px 10px}\n.poseModes{min-width:0;max-width:260px;flex:1}\n#tray.asPerson .picture{aspect-ratio:.78}\n#fitPanel{grid-template-rows:minmax(0,1fr)}\n#fitPanel{position:fixed;inset:0;z-index:24;display:grid;place-items:center;padding:max(11px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));background:#060b1bd1;backdrop-filter:blur(5px)}\n.floatPaper{width:min(100%,470px);margin:auto;max-height:100%;min-height:0;display:flex;flex-flow:column;overflow:hidden;border:1px solid #415173;background:#131e32;box-shadow:0 12px 34px #080d1d70;border-radius:22px}\n.panelHead,#panelFoot{flex:none;display:flex;align-items:center;padding:11px 15px;gap:9px;background:#172238}\n.panelHead{justify-content:space-between;border-bottom:1px solid #344261}\n.panelHead h2{font-size:17px;font-weight:700;line-height:1.4;margin:0}\n#panelClose{width:36px;height:36px;border:1px solid #3c4b6a;background:#26344d;border-radius:11px}\n#panelBody{padding:13px 15px 9px;overflow:auto;min-height:0;overscroll-behavior:contain;color:#eaf1ff;scrollbar-width:thin}\n#panelBody p{font-size:13px;color:#c3d2e7;line-height:1.6;margin:0 0 13px}\n#panelBody .guardHelp{color:#b2c4de;margin:11px 2px 4px;font-size:12px}\n#panelFoot{border-top:1px solid #32405b}\n#panelFoot button{min-height:44px;padding:7px 10px;border-radius:13px;font-weight:700;font-size:14px;flex:1 1 50%}\n#panelFoot .primary{background:var(--mint);color:#122f32}\n#panelFoot .soft{background:#2b3b58;color:#e4ecff;border:1px solid #475b7d}\n#panelFoot #mixAll{flex:2 0 auto}\n#panelFoot #unlockAll{flex:1 1 94px}\n.guardGrid{display:grid;gap:8px;grid-template-columns:repeat(2,minmax(0,1fr))}\n.lockRow{display:flex;justify-content:flex-start;align-items:center;gap:10px;background:#202e48;color:#d9e4ff;border:1px solid #374765;border-radius:13px;padding:10px;min-width:0;min-height:64px;width:100%;text-align:left}\n.lockRow .ico{width:18px;height:18px;color:#a6b7d4}\n.lockCopy{min-width:0;display:block}\n.lockCopy b,.lockCopy small{display:block;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.lockCopy b{font-size:14px}\n.lockCopy small{font-size:12px;color:#cbd8ed;margin-top:3px}\n.lockCopy small.blank{color:#9caeca}\n.lockRow[aria-pressed=true]{background:linear-gradient(107deg,#1e4d51,#1b3b48);border-color:#65d9c2}\n.lockRow[aria-pressed=true] .ico,.lockRow[aria-pressed=true] b,.lockRow[aria-pressed=true] small{color:#a5f9e6}\n[data-page=cmpOpen] .floatPaper{width:min(100%,650px)}\n.splitZoom,.compareTools{display:flex;align-items:center;gap:5px}\n.splitZoom{margin:0 auto 10px;padding:3px;background:#0b1424;border-radius:11px}\n.splitZoom button,.compareTools button{min-height:33px;font-size:13px;font-weight:600;color:#bdcbe6;flex:1;white-space:nowrap;border-radius:9px}\n.splitZoom [aria-pressed=true]{background:#33476a;color:white}\n.compareTools{margin:9px 0 5px}\n.compareTools button{background:#21324e;color:#c9e9f7;border:1px solid #334969;padding:4px 8px;min-height:39px}\n.compareTools #forgetA{flex:0 0 auto}\n.compareCards{display:grid;gap:8px;grid-template-columns:repeat(2,minmax(0,1fr))}\n.compareCard{border:1px solid #4a5d82;border-radius:14px;overflow:hidden;background:radial-gradient(ellipse at 45% 48%,#8990c6,#535790 58%,#323e6c);min-width:0}\n.compareCard h3{background:#202c48da;display:flex;align-items:center;gap:8px;padding:6px 10px;font-size:13px;font-weight:600;margin:0}\n.compareCard b{font:bold 12px/21px system-ui;text-align:center;min-width:21px;height:21px;border-radius:6px;background:#d4d8ff;color:#283054}\n.compareCard:last-child b{background:var(--mint);color:#183431}\n.compareArt{height:clamp(155px,36dvh,420px);padding:4px 1px;display:flex;justify-content:center;align-items:center}\n.differences>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));font-size:13px;line-height:1.4;column-gap:12px;padding:6px 3px 8px;border-bottom:1px solid #31405b;overflow-wrap:anywhere}\n.differences small{grid-column:1/-1;color:#9db2d3;font-weight:600;font-size:11px;margin-bottom:3px}\n.differences span:last-child{color:#a2ebdf}\n@media(max-width:550px),(max-height:700px){\n .fitActions{top:54px;left:9px;right:9px}\n .fitActions button{min-width:55px;min-height:46px;flex-direction:column;padding:5px;gap:3px;font-size:11.5px}\n #scene .overlay{left:9px;right:9px;top:10px}\n #scene .overlay #info{position:static;padding:2px 6px;max-width:72px!important;font-size:11px;line-height:1.25}\n #scene .overlay #info:after{display:none}\n #sfConfig .modelModes button{padding-inline:6px;font-size:12px}\n #sfConfig[data-section=\"14\"]>button{padding-inline:8px}\n}\n@media(max-width:380px){\n #panelBody{padding:10px}.guardGrid{gap:6px}.lockRow{padding:8px 6px;gap:6px;min-height:56px}\n .lockCopy small{font-size:11px}.lockCopy b{font-size:13px}\n #fitPanel{padding-inline:7px}\n #subTabs[data-group=\"3\"] button{padding:1px;font-size:11.5px}\n #sfConfig .modelModes button{padding-inline:5px;font-size:11.5px}\n #panelFoot{padding:10px}\n #panelFoot button{font-size:13px}\n .fitActions button{min-width:50px;font-size:11px}\n}\n@media(max-height:510px){\n .panelHead,#panelFoot{padding-block:6px}\n .fitActions{top:51px}\n .fitActions button{min-height:37px;min-width:44px;font-size:10px}\n #scene .fitActions .ico{width:15px;height:15px}\n #sfConfig .modelModes button{min-height:26px}\n}\n\n\n#mainTabs{grid-template-columns: .8fr .8fr 1.14fr .94fr .94fr 1.43fr .95fr}\n#mainTabs [data-tab=\"5\"]{font-size:clamp(10px,3vw,12px);padding-inline:0;white-space:nowrap;color:#89e7dc}\n#mainTabs [data-tab=\"5\"] .ico{stroke:#89e7dc}\n#sfConfig[data-section=\"16\"]{min-height:36px;overflow:hidden}\n.motionRail{display:grid;grid-template-columns:1.26fr 1fr 1.26fr 1.26fr 1fr 1fr 1fr;align-items:center;gap:4px;width:100%;min-width:0;padding-block-end:1px}\n#sfConfig .motionRail button{min-width:0;width:100%;min-height:35px;padding:5px 0;font-size:clamp(10px,3.15vw,12px);line-height:1.15;white-space:nowrap}\n@media(max-width:355px){.motionRail{gap:2px}}\n@media(max-width:360px){#mainTabs [data-tab=\"5\"]{font-size:10px;letter-spacing:-.04em}}\n\n</style><div class=\"model\">\n<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"0\" height=\"0\" aria-hidden=\"true\" style=\"position:absolute;overflow:hidden;pointer-events:none\"><defs id=\"parts\"></defs></svg>\n<div class=\"shell\">\n<header><button id=\"exit\" aria-label=\"人物設定に戻る\" type=\"button\" data-icon=\"close\"></button><div class=\"mast\"><div id=\"owner\"></div><h1>着せ替え</h1></div><div class=\"tools\"><button id=\"undo\" data-icon=\"undo\" aria-label=\"元に戻す\" disabled></button><button id=\"redo\" data-icon=\"redo\" aria-label=\"やり直す\" disabled></button><button id=\"reset\" data-icon=\"reset\" aria-label=\"試着前に戻す\"></button></div><button id=\"apply\" type=\"button\">確認</button></header>\n<main>\n<section id=\"scene\" aria-label=\"キャラクターのプレビュー\" data-bg=\"0\">\n <div class=\"backdrop\" id=\"starfield\" aria-hidden=\"true\"></div>\n <div id=\"art\" role=\"img\"></div>\n <div class=\"overlay\"><div class=\"leftActions\"><button id=\"back\" data-icon=\"sun\" aria-label=\"背景を切り替え\"></button>\n <button id=\"info\" type=\"button\" aria-label=\"選択内容と見本を確認\"></button></div><div class=\"rightActions\"><button id=\"pin\" data-icon=\"pin\" aria-label=\"このコーデをキープ\" aria-pressed=\"false\"><span>キープ</span></button><button id=\"big\" data-icon=\"expand\" aria-label=\"プレビューを拡大\"></button></div></div>\n <div class=\"fitActions\">\n <button id=\"lockOpen\" type=\"button\" data-icon=\"locked\" aria-label=\"ロック設定\"><span>ロック</span></button>\n <button id=\"cmpOpen\" type=\"button\" data-icon=\"compare\" aria-label=\"コーデを比較\"><span>比較</span></button>\n </div><div id=\"zoombox\"><div id=\"zoom\" role=\"group\" aria-label=\"表示範囲\">\n <button data-zoom=\"0\" data-icon=\"portrait\">顔アップ</button><button data-zoom=\"1\" data-icon=\"bust\">上半身</button><button data-zoom=\"2\" data-icon=\"body\">全身</button>\n </div><button id=\"download\" data-icon=\"download\" aria-label=\"見本を画像で保存\"></button></div>\n</section>\n<section id=\"editor\" aria-label=\"着せ替え\">\n<nav id=\"mainTabs\" aria-label=\"カテゴリ\"><button data-tab=\"0\" data-icon=\"hair\">髪</button><button data-tab=\"1\" data-icon=\"face\">顔</button><button data-tab=\"3\" data-icon=\"hanger\">コーデ<i id=\"savedBadge\" hidden></i></button><button data-tab=\"2\" data-icon=\"shirt\">服装</button><button data-tab=\"4\" data-icon=\"gear\">装備</button><button data-tab=\"5\" data-icon=\"fx\" aria-label=\"エフェクト\" title=\"エフェクトを開く\">エフェクト</button><button data-tab=\"6\" data-icon=\"pose\">動作</button></nav>\n<div class=\"row\"><div id=\"subTabs\" role=\"group\" aria-label=\"編集する部分\"></div><button id=\"dice\" data-icon=\"dice\" aria-label=\"おまかせ\" title=\"おまかせ\"></button></div>\n<div id=\"sfConfig\" hidden></div><div class=\"current\"><strong id=\"name\"></strong><span id=\"caption\"></span></div>\n<div id=\"tray\" role=\"group\" tabindex=\"0\"></div>\n</section></main>\n</div>\n<section id=\"fitPanel\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"panelTitle\" hidden>\n <div class=\"floatPaper\">\n <div class=\"panelHead\"><h2 id=\"panelTitle\"></h2><button id=\"panelClose\" type=\"button\" data-icon=\"close\" aria-label=\"試着に戻る\"></button></div>\n <div id=\"panelBody\"></div><footer id=\"panelFoot\"></footer></div>\n </section>\n <div role=\"status\" id=\"toast\"></div>\n<section hidden id=\"review\" aria-labelledby=\"reviewName\"><div class=\"paper\"><h2 id=\"reviewName\"></h2><p id=\"reviewHelp\"></p><div id=\"changes\"></div><footer><button id=\"goBack\">戻る</button><button id=\"commit\"></button></footer></div></section></div>";
 dialog.showModal();start(shadow,view,dialog);
 if(restoreMotion===true)shadow.querySelector('[data-tab="6"]')?.click();
}
$('slLaunch').onclick=launch;
$('personChoiceDialog').addEventListener('close',()=>{if(!$('personChoiceDialog').open)stopPainting()});
function portrait(host,id,a,zoom=1){
 const v=readLook(id);v.bpStill=zoom;v.bpActor=a;
 const root=host.shadowRoot||host.attachShadow({mode:'open'});
 const svg=start(root,v,null);root.innerHTML='<style>:host{display:block}svg{display:block;width:100%;height:100%}</style>'+svg
}
function sceneSVG(id,p,lights,quiet=false,mask=null){
 const v=readLook(id,p);v.vDraft=p;v.bpStill=1;v.vLight=lights;v.vQuiet=quiet;v.vMask=mask;
 return start(document.createElement('div').attachShadow({mode:'open'}),v,null)
}
function arcPose(p,action){
 const ext=swNative(p),old=ext.old,oldId=old?.id;
 if(!paDefinitions.has(action)||maIsHidden('catalog:pose','pose-v39-'+action))throw Error('動作の候補が非表示です');
 const id=oldId||'pa-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),a={id,action};
 const part=stances.find(row=>row[0]===action)?.[2];
 if(part)a.movingPart=part;
 if(old?.weight!==undefined)a.weight=old.weight;
 if(old?.color!==undefined)a.color=old.color;
 p.poseActions=paRows(p).filter(v=>v.id!==oldId).concat(a);p.atPose=id;p.poseActionsVersion=1
}
return {attach,paintRows,launch,portrait,sceneSVG,arcPose};


})();
