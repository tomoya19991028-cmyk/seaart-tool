
/* SeaArt trial. All user text is inserted through text nodes or canvas. */
(() => {
'use strict';
const at=id=>document.getElementById(id);
const create=(tag,cls='',txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const el=(tag,cls,...children)=>{const e=create(tag,cls);e.append(...children);return e};
const div=(cls,...ch)=>el('div',cls,...ch);
const btn=(txt,fn,cls='secondary')=>{const b=create('button',cls,txt);b.type='button';b.onclick=fn;return b};
const hint=txt=>create('p','stHint',txt);
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const options=(sel,rows,value)=>{sel.replaceChildren(...rows.map(([v,label])=>new Option(label,String(v))));sel.value=String(value??'')};
const select=(label,rows,value,fn)=>{const e=create('select');e.setAttribute('aria-label',label);options(e,rows,value);e.onchange=()=>fn(e.value);return e};
const field=(text,control)=>el('label','stField',create('span','',text),control);
const pick=(b,yes)=>b.setAttribute('aria-pressed',String(!!yes));
const seg=(label,choices,v,change)=>{
 const row=div('stSeg');row.setAttribute('role','group');row.setAttribute('aria-label',label);
 for(const [k,t] of choices){const b=btn(t,()=>{for(const c of row.children)pick(c,c===b);change(k)});pick(b,v===k);row.append(b)}
 return row;
};
const icon=(key)=>{
 const paths={tune:'M4 6h5m4 0h7M4 12h10m4 0h2M4 18h2m4 0h10M9 4v4h4V4zM14 10v4h4v-4zM6 16v4h4v-4z',map:'M3 3h6v6H3zm12 12h6v6h-6zM6 13v5h5M13 6h5v5m-3-3 3 3 3-3',text:'M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H11l-6 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 8h8m-4 0v6',undo:'M8 4 2 10l6 6M2 10h11a7 7 0 0 1 7 7v2',redo:'m16 4 6 6-6 6m6-6H11a7 7 0 0 0-7 7v2'};
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('class','stIcon');
 const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',paths[key]);s.append(p);return s;
};
function dialog(id,title,closeText='閉じる'){
 const d=create('dialog','stDialog'),h=create('h2','',title),top=div('stHead',h),close=btn(closeText,()=>d.close(),'secondary stClose'),body=div('stBody'),foot=div('stFoot');
 h.id=id+'Title';d.setAttribute('aria-labelledby',h.id);d.id=id;top.append(close);d.append(top,body,foot);document.body.append(d);
 const open=()=>{if(!d.open){d.showModal();body.scrollTop=0}};
 return {d,top,body,foot,open,close};
}
const makeInfo=(label,detail)=>div('stInfo',create('strong','',label),create('span','',detail));
const who=i=>i<26?String.fromCharCode(65+i):String(i+1);
function saveWorking(label,mutate){
 if(hBlocked()||hImportPending||actorFormImportBusy)throw Error('読み込み・復旧中です。完了してからやり直してください。');
 hTransaction(label,mutate);
 layoutPeople();updateSummaries();dirty();sync();
}

// Optimize only top-level tags. Keep quotes, weighting, model tags and subject boundaries intact.
const optNames={normal:'通常',clean:'整理',brief:'簡潔',detail:'詳細',auto:'自動'};
const optDescriptions={
 normal:'元のプロンプトをそのまま出力します。',
 clean:'同じ人物・同じ区切りの重複と、一部の同義語をまとめます。',
 brief:'整理に加え、より具体的な指定があるときに限り、大まかな補助語を省きます。',
 detail:'整理した上で、選んだ構図・光・素材に合う補足を最大3件加えます。',
 auto:'モデル系統に合わせ、整理・簡潔・文章を保つ処理を切り替えます。'
};
const familyLabels={standard:'標準',illustrious:'Illustrious',anima:'Anima',sdxl:'SDXL',noobai:'NoobAI',pony:'Pony',krea:'Krea'};
const autoMap={standard:'clean',illustrious:'clean',anima:'brief',sdxl:'brief',noobai:'clean',pony:'clean',krea:'clean'};
const naturalTips='Kreaの文章は文ごとに保護し、ネガティブのタグを整理します。';
const optMode=()=>Object.hasOwn(optNames,scene.stMode)?scene.stMode:'normal';
const equiv=new Map([
 ['face close-up','close-up portrait'],['closeup portrait','close-up portrait'],['facial close-up','close-up portrait'],
 ['full-body shot','full body'],['full body shot','full body'],['upper body shot','upper body'],
 ['straight-on view','front view'],['view from ground level','worm eye view'],
 ['back view','from behind'],['back lighting','backlighting'],['backlight','backlighting'],
 ['low-angle view','low angle view'],['high-angle view','high angle view'],['bird’s eye view',"bird's eye view"],
 ['lowres','low resolution'],['low res','low resolution'],['blurred','blurry'],['grey hair','gray hair']
]);
const briefRules=[
 ['highly detailed',['intricate details','intricate detail','finely detailed']],
 ['detailed',['highly detailed','intricate details','finely detailed']],
 ['close-up',['close-up portrait','close-up of eyes','close-up of feet','close-up of hands']],
 ['portrait',['close-up portrait']],['long hair',['very long hair','extremely long hair']],
 ['short hair',['very short hair']],['hair',['long hair','short hair','very long hair','very short hair']],
 ['rain',['heavy rain','light rain']],['fog',['thick fog','dense fog']],['snow',['heavy snowfall']],
 ['low angle',['low angle view','extreme low angle']],['high angle',['high angle view','extreme high angle']],
 ['lighting',['soft lighting','natural lighting','dramatic lighting','cinematic lighting']],
 ['backlighting',['strong backlight outlining the character']],['shadows',['soft shadows','long shadows']],
 ['forest',['dense forest','misty forest']],['sky',['blue sky','clear sky','starry sky']]
];
const optConflicts=[
 [['full body'],['close-up portrait','close-up of eyes','bust shot','upper body','waist-up shot'],'全身と上半身・アップ'],
 [['front view'],['from behind'],'正面と背面'],[['high angle','high angle view','overhead view'],['low angle','low angle view','worm eye view'],'見下ろしと見上げ'],
 [['standing'],['lying on back','lying on stomach','sitting','lying down','on back'],'立ち姿と座り・寝姿'],
 [['closed eyes','eyes closed'],['looking at viewer','open eyes'],'閉じた目と視線・開いた目'],
 [['high saturation','vivid colors'],['desaturated','low saturation','monochrome'],'鮮やかな色と低彩度・白黒'],
 [['daytime','morning'],['night','midnight'],'昼・朝と夜'],[['sunny weather'],['rainy weather','stormy weather'],'晴れと雨・嵐']
];
function stSplit(s){
 const parts=[];let quote='',skip=false,stack=[],start=0;
 const closing={'(':')','[':']','{':'}','<':'>'};
 for(let i=0;i<s.length;i++){
  const c=s[i];
  if(skip){skip=false;continue}
  if(c==='\\'){skip=true;continue}
  if(quote){if(quote===c)quote='';continue}
  if(c==='"'||c==='“'||c==='「'||(c==="'"&&(!i||/[\s,]/.test(s[i-1])))){quote=({'"':'"','“':'”','「':'」',"'":"'"})[c];continue}
  if(closing[c])stack.push(closing[c]);
  else if(c===stack.at(-1))stack.pop();
  else if(c===','&&!stack.length){const item=s.slice(start,i).trim();if(item)parts.push(item);start=i+1}
 }
 if(stack.length||quote)return [s];
 if(s.slice(start).trim())parts.push(s.slice(start).trim());
 return parts;
}
const stSections=text=>text.split(/(\r?\n(?:[\t ]*\r?\n)*[\t ]*BREAK[\t ]*\r?\n(?:[\t ]*\r?\n)*|(?:\r?\n){2,})/g);
const stTags=text=>stSections(text).flatMap((b,i)=>i%2?[]:stSplit(b));
const stKey=tag=>tag.toLowerCase().replace(/\s+/g,' ').trim();
const stCanon=v=>equiv.get(v)||v;
function approxTokens(v){
 // Character heuristic for comparing outputs; no model tokenizer or network access.
 let size=0;
 for(const piece of v.match(/[a-zA-Z]+|[0-9]+|[^\s]/gu)||[])size+=/^[a-zA-Z0-9]/.test(piece)?Math.ceil(piece.length/5):/[\u3000-\u9fff]/.test(piece)?1.5:1;
 return Math.round(size);
}
function processOpt(raw,mode,family,landscape=false){
 const active=mode==='auto'?autoMap[family]||'clean':mode, natural=family==='krea';
 const removed=[],added=[],issues=new Set();let dupes=0;
 const negKeys=new Set(stTags(raw.neg).map(stKey));
 const common=new Set(stTags(raw.pos).map(stKey));
 function runBlock(block,neg){
  // Krea emits named sentences. Never split their comma lists across characters.
  if(!block.trim()||(!neg&&natural))return block;
  const tags=stSplit(block),seen=new Set(),loose=new Set(),records=tags.map(t=>{
   const name=stKey(t),literal=/[()[\]{}<>"“「\\:]|[\r\n]|\b(?:AND|BREAK)\b|^[A-Z]{2,}\d/.test(t);
   const key=literal?'':stCanon(name);if(key)loose.add(key);
   return {t,key};
  });
  if(!neg)for(const [a,b,label] of optConflicts)if(a.some(k=>loose.has(k))&&b.some(k=>loose.has(k)))issues.add(label);
  const compact=new Set();
  if(!neg&&active==='brief')for(const [v,more] of briefRules)if(more.some(k=>loose.has(k)))compact.add(v);
  const kept=[];
  for(const {t,key} of records){
   const dup=key&&seen.has(key);
   if(dup)dupes++;if(key)seen.add(key);
   if(active!=='normal'&&(dup||compact.has(key))){removed.push({t,neg,why:dup?'重複・同義':'簡潔化'});continue}
   kept.push(t);
  }
  return kept.length===records.length?block:kept.join(', ');
 }
 const change=(text,neg)=>stSections(text).map((b,i)=>i%2?b:runBlock(b,neg)).join('');
 let pos=change(raw.pos,false),neg=change(raw.neg,true);
 if(active==='detail'&&pos.trim()){
  const analyzed=[...common].filter(s=>!/[<>"「]/.test(s)).join(', ');
  const rules=[
   [/\b(close-up portrait|face close-up|close-up of eyes|bust shot)\b/,'finely defined facial features',!landscape],
   [/\b(full body|full-body shot|full body shot)\b/,'entire figure within frame',!landscape],
   [/\b(silk|cotton|dress|jacket|gown|kimono|skirt|coat|uniform|sweater|fabric)\b/,'natural fabric folds',!landscape],
   [/\b(rim lighting|backlighting|backlight)\b/,'delicate highlights along the edges',true],
   [/\b(soft lighting|diffused lighting|soft light)\b/,'soft shadow transitions',true],
   [/\b(rain|rainy|puddles|wet pavement)\b/,'fine reflections on wet surfaces',true],
   [/(?:^|, |\b(?:in|of|the|a) )(?:(?:misty|dense|distant|snowy|dark|mountain|city|enchanted|natural|autumn|lush) )?(?:mountains?|forest|skyline|landscape|cityscape|distant background)(?=$|[,.])/,'layered atmospheric perspective',true],
   [/\b(cel shading|anime coloring|anime style|line art)\b/,'precise contour lines',!/\b(no lineart|lineless|no line art)\b/.test(analyzed)],
   [/\b(detailed eyes|detailed face)\b/,'finely defined facial features',!landscape]
  ];
  for(const [pattern,t,ok] of rules)if(ok&&pattern.test(analyzed)&&!common.has(t)&&!negKeys.has(t)&&!added.includes(t)&&added.length<3)added.push(t);
  if(added.length)pos+=natural?(/[\.\!\?]$/.test(pos)?' ':'. ')+'Fine details: '+added.join(', ')+'.':', '+added.join(', ');
 }
 if(!natural)for(const tag of common)if(tag.length>1&&negKeys.has(tag)&&!/[<>"「\\]/.test(tag))issues.add('両方に指定 · '+tag);
 return {pos:mode==='normal'?raw.pos:pos,neg:mode==='normal'?raw.neg:neg,dupes,removed,added,issues:[...issues],active};
}
let lastOpt=null,optDialog=null;
function finish(personPrompts,people,landscape){
 const raw={pos:at('positive').value,neg:at('negative').value},mode=optMode();
 if(vistaUI)raw.pos=vistaUI.finish(raw.pos,people,landscape);
 const result=processOpt(raw,mode,modelFamily,landscape);
 const names=allPeople(),counts=personPrompts.map((v,i)=>({label:who(i)+' '+(names[i]?.name||people[i]?.name||'人物'),n:stTags(v).length}));
 at('positive').value=result.pos;at('negative').value=result.neg;
 lastOpt={raw,result,counts,mode,family:modelFamily,landscape,stale:false};
 sync();
}
function optSource(){
 if(resultAccessOutputs.normal!==undefined||!raGuardOutput('normal',false)||resultAccessDecision(raOutputEntry('normal')).controlled)return null;
 const pos=at('positive').value,neg=at('negative').value;
 if(lastOpt&&lastOpt.result.pos===pos&&lastOpt.result.neg===neg)return lastOpt;
 if(!pos&&!neg)return null;
 return {raw:{pos,neg},counts:[],family:modelFamily,stale:true,manual:true};
}
function openOpt(){
 const ui=optDialog??=dialog('stOpt','プロンプト最適化');
 const src=optSource();
 let example=!src||(!lastOpt&&!allPeople().length&&!creatures.length&&src.raw.pos==='masterpiece, best quality, detailed face, detailed eyes, anime style');
 const examplePrompt={pos:'1girl, full body, full-body shot, long hair, very long hair, white dress, soft lighting, soft lighting',neg:'low resolution, lowres, blurry'};
 let next=optMode(),side='pos',showBefore=false;
 const family=modelFamily;
 const title=create('strong','','出力モード'),model=create('span','stSub',familyLabels[family]+'  /  通常画像');
 const rail=seg('出力モード',Object.entries(optNames),next,m=>{next=m;draw()});
 const expl=hint(''),sub=div('stSub'),metrics=div('stMetrics'),diff=div('stDiff'),issues=div('stWarning'),people=div('stPeople');
 const before=seg('処理前後',[['after','処理後'],['before','処理前']],'after',m=>{showBefore=m==='before';draw()});
 const sign=seg('出力の種類',[['pos','＋'],['neg','−']],'pos',m=>{side=m;draw()});
 const text=create('pre','stPreview');
 const sampleToggle=btn('',()=>{example=!example;draw()},'secondary stExample');
 sampleToggle.hidden=!src;
 const notice=hint('');
 const noticeText=()=>example?'例文で試せます。例文は実際の出力には入りません。':src.stale?'表示中の文章を使った試算です。生成時は現在の入力設定を使います。':'今回の生成結果を元に比較できます。';
 const details=el('details','stNotes',create('summary','','見方と対象'),hint('同じ人物・区切りの中だけで整理します。重みや引用符のあるタグは保持します。競合の候補は自動削除しません。人数別の件数は処理前の人物ブロックが対象です。トークン数は英数字と記号、和文の長さからみた概算で、モデルの計測値と異なります。漫画の出力には適用しません。'));
 const err=div('stWarning');
 function draw(){
  const raw=example?examplePrompt:src.raw;
  notice.textContent=noticeText();
  sampleToggle.textContent=example?'元の文を見る':'例文で試す';
  people.hidden=example;
  const out=processOpt(raw,next,family,!example&&!!src?.landscape);
  expl.textContent=optDescriptions[next];
  sub.textContent=(next==='auto'?'自動 → '+optNames[out.active]+'　':'')+(family==='krea'&&next!=='normal'?naturalTips:'');
  const total=x=>approxTokens(x.pos)+approxTokens(x.neg);
  metrics.replaceChildren(...[['推定トークン合計',total(raw)+' → '+total(out)],['重複・同義',out.dupes+'件'],['競合候補',out.issues.length+'件']].map(([label,n])=>div('',create('span','',label),create('b','',n))));
  diff.replaceChildren();
  if(next==='normal')diff.append(hint('通常モードでは文章を変更しません。'));
  else if(!out.removed.length&&!out.added.length)diff.append(hint('変更する箇所はありません。'));
  for(const r of out.removed.slice(0,24))diff.append(create('span','stRemoved','− '+r.t+'（'+(r.neg?'ネガティブ・':'')+r.why+'）'));
  if(out.removed.length>24)diff.append(hint('ほか '+(out.removed.length-24)+' 件を整理'));
  for(const t of out.added)diff.append(create('span','stAdded','＋ '+t));
  issues.textContent=out.issues.length?'両方を保持します　'+out.issues.join(' ／ '):'';
  text.textContent=(showBefore?raw:out)[side]||'指定なし';
 }
 for(const v of src?.counts||[])people.append(create('span','',v.label+'　'+v.n+'タグ'));
 const save=alsoGenerate=>{
  try{
   if(alsoGenerate&&!at('manualEditNotice').classList.contains('hidden')&&!confirm('手動で編集した文章を、現在の設定から生成し直しますか？'))return;
   if(next!==optMode())saveWorking('プロンプト最適化',()=>{if(next==='normal')delete scene.stMode;else scene.stMode=next});
   ui.d.close();
   if(alsoGenerate){showMobileTab('result');at('mobileGenerate').click()}else shortToast('通常画像の次の生成から「'+optNames[next]+'」で出力します');
  }catch(e){err.textContent=e.message;if(!ui.d.open)ui.open();err.scrollIntoView({block:'nearest'})}
 };
 ui.body.replaceChildren(div('stRow',div('stGrow',title),model),rail,expl,sub,div('stPanel stPreviewPanel',div('stRow',div('stGrow',notice),sampleToggle),metrics,people,diff,issues,div('stRow stCompare',before,sign),text),details,err);
 ui.foot.replaceChildren(btn('設定のみ保存',()=>save(false)),btn('この設定で生成',()=>save(true),''));
 ui.open();draw();
}

const gridKeys=['upper-left','top','upper-right','left','center','right','lower-left','bottom','lower-right'];
const gridNames=['左上','上','右上','左','中央','右','左下','下','右下'];
const creatureGrid=['upper left','upper center','upper right','on the left side','in the center','on the right side','lower left','lower center','lower right'];
const stDistances={near:'the characters close together',middle:'the characters at arm-length distance',far:'the characters far apart with open space between them'};
const groupSpace=()=>Object.hasOwn(stDistances,scene.stSpacing)?stDistances[scene.stSpacing]:'';
const stColors=['#7be0c4','#ffbe95','#abb8ff','#fac2de','#f8dc81','#a8daf7','#bbdc8b','#eab0fa','#bbced3'];
const stPairGaze='looking at another person';
const stTestActors=()=>['silver-haired knight','forest archer'].map((name,i)=>({id:'sample-'+i,name,record:{},kind:'character'}));
const faceSymbol=v=>({'facing left':'◀','facing right':'▶','facing viewer':'●','facing forward':'●','facing away':'◆','looking back':'↶','three-quarter view':'◩'})[v]||'';
const stSVG=(tag,attrs)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e};
let layoutDialog=null;
function openLayout(){
 const ui=layoutDialog??=dialog('stLayout','人物配置図','閉じる');
 const current=subjectActors(),demo=!current.length,actors=demo?stTestActors():current;
 const people=actors.filter(a=>a.kind==='character');
 const identity=actors.map(a=>[a.id,a.kind]);
 let chosen=Math.max(0,actors.findIndex(a=>a.id===personKey)),spacing=groupSpace()?scene.stSpacing:'',linkMode=false;
 const positions=actors.map((a,i)=>{
  const p=a.record,h=a.kind==='character',pos=h?gridKeys.indexOf(p.position2d):creatureGrid.indexOf(p.position);
  const ref=gvReference(p.gazeTarget);const target=ref?actors.findIndex(b=>b.kind===ref.kind&&b.id===ref.id):-1;
  return {h,pos,depth:p.depth||'',face:(h?p.faceDirection:p.direction)||'',gaze:h?p.gaze||'':'',target,items:new Set(),color:stColors[i%9]};
 });
 const start=positions.length===1?[4]:positions.length===2?[3,5]:[3,4,5,0,1,2,6,7,8];
 const used=new Set(positions.filter(p=>p.pos>=0).map(p=>p.pos));
 for(const p of positions)if(p.pos<0){p.pos=start.find(c=>!used.has(c))??start[positions.indexOf(p)%9];used.add(p.pos);p.suggest=true}
 const isPerson=i=>positions[i].h;
 const set=(n,k,v)=>{positions[n][k]=v;positions[n].items.add(k);if(k==='pos')positions[n].suggest=false};
 const face=(i,f)=>set(i,'face',f);
 const gaze=(i,t)=>{set(i,'target',t);set(i,'gaze',t<0?'':stPairGaze)};
 const msg=div('stWarning'),rail=div('stActors'),board=div('stBoard'),controls=div('stPlacementControls'),summary=div('stRow stMapSummary'),label=hint('');
 board.setAttribute('aria-label','位置を選ぶ　画面基準の9マス');
 const card=create('div','stMapPanel');
 const note=demo?'2人の見本です。「見本を追加」で初めて人物が登録されます。':'人物をドラッグするか、名前を選んでマスをタップ。';
 const guide=hint(note);
 const quick=div('stRow stMapQuick');
 const placeSuggested=()=>{positions.forEach((p,i)=>{if(p.suggest)set(i,'pos',p.pos)});paint()};
 quick.append(btn('位置を確定',placeSuggested),btn('左右反転',()=>{positions.forEach((p,i)=>{if(p.pos>=0)set(i,'pos',p.pos+2-2*(p.pos%3));if(['facing left','facing right'].includes(p.face))face(i,p.face==='facing left'?'facing right':'facing left')});paint()}));
 if(people.length>=2)quick.append(btn('向かい合う',()=>{
  const a=isPerson(chosen)?chosen:0,b=positions[a].target>=0&&isPerson(positions[a].target)?positions[a].target:(a===0?1:0);
  set(a,'pos',3);set(b,'pos',5);face(a,'facing right');face(b,'facing left');gaze(a,b);gaze(b,a);linkMode=false;paint();
 }));
 card.append(board,label);
 const alerts=div('stWarning');
 const distanceBar=people.length>=2?div('stField',create('span','stSmallTitle','人物同士の距離（全員）'),seg('人物同士の距離',[['','未指定'],['near','近い'],['middle','腕一本'],['far','遠い']],spacing,v=>{spacing=v;drawBoard()})):null;
 const content=[guide,rail,card,quick,summary,controls];if(distanceBar)content.push(distanceBar);
 content.push(alerts,hint('位置は画像内の目安です。点線は仮位置で、確定するまで出力されません。矢印は指定した視線を示します。距離は通常画像に反映します。'),msg);
 ui.body.replaceChildren(...content);
 function choose(i){
  if(linkMode&&i!==chosen){gaze(chosen,i);linkMode=false;const dest=positions[i];if(dest.suggest)set(i,'pos',dest.pos);if(positions[chosen].suggest)set(chosen,'pos',positions[chosen].pos)}
  else{chosen=i;linkMode=false}
  paint();
 }
 function move(i,index){
  chosen=i;linkMode=false;set(i,'pos',index);paint();
 }
 function drawBoard(){
  const w=board.clientWidth||320,h=board.clientHeight||208;
  board.replaceChildren();
  const cells=div('stCells');
  gridNames.forEach((name,i)=>{
   const b=btn(name,()=>move(chosen,i),'stCell');b.setAttribute('aria-label','位置を'+name+'にする');b.dataset.cell=i;
   if(positions[chosen].pos===i)b.classList.add('stHere');
   cells.append(b);
  });board.append(cells);
  const coords=positions.map((p,i)=>{
   const same=positions.map((z,j)=>z.pos===p.pos?j:-1).filter(j=>j>=0);
   const dx=spacing==='near'?.24:spacing==='far'?-.12:0;
   const shift=(same.indexOf(i)-(same.length-1)/2)*Math.min(37,(w/3-41)/Math.max(1,same.length-1));
   return [((p.pos%3)+.5+(1-(p.pos%3))*dx)*w/3+shift,(Math.floor(p.pos/3)+.5)*h/3];
  });
  const svg=stSVG('svg',{class:'stLinks',viewBox:'0 0 '+w+' '+h,'aria-hidden':'true'});
  function arrow(i,to,paired=false){
   const [x,y]=coords[i],dx=to[0]-x,dy=to[1]-y,n=Math.hypot(dx,dy);if(n<34)return;
   const ux=dx/n,uy=dy/n,r=paired?Math.min(24,n*.37):3,offset=paired?7:0;
   const start=[x+ux*19-uy*offset,y+uy*19+ux*offset],end=[to[0]-ux*r-uy*offset,to[1]-uy*r+ux*offset];
   const a=[end[0]-ux*7-uy*4,end[1]-uy*7+ux*4],b=[end[0]-ux*7+uy*4,end[1]-uy*7-ux*4];
   svg.append(stSVG('path',{d:'M'+start+' L'+end+' M'+a+' L'+end+' L'+b,fill:'none',stroke:positions[i].color,'stroke-width':i===chosen?2.4:1.8,'stroke-linecap':'round','stroke-linejoin':'round'}));
  }
  positions.forEach((p,i)=>{
   const [x,y]=coords[i];
   if(p.gaze===stPairGaze&&coords[p.target])arrow(i,coords[p.target],true);
   else if(p.gaze==='looking up'||p.gaze==='looking down')arrow(i,[x,clamp(y+(p.gaze==='looking up'?-46:46),5,h-5)]);
  });
  board.append(svg);
  positions.forEach((p,i)=>{
   const [x,y]=coords[i],b=btn(who(i),()=>choose(i),'stPin');
   b.setAttribute('aria-label',who(i)+' '+actors[i].name+' '+(p.suggest?'仮位置 ':'')+gridNames[p.pos]);
   b.style.setProperty('--pin',p.color);b.style.left=x+'px';b.style.top=y+'px';b.dataset.i=i;
   if(p.suggest)b.classList.add('isSuggestion');
   if(chosen===i)b.classList.add('isChosen');
   if(p.depth)b.dataset.depth=['front','foreground'].includes(p.depth)?'前':p.depth==='midground'?'中':'奥';
   if(p.face)b.dataset.face=faceSymbol(p.face);
   b.onpointerdown=e=>{
    if(linkMode||!e.isPrimary||e.button!==0)return;
    const sx=e.clientX,sy=e.clientY;let moved=false,dest=p.pos;
    b.setPointerCapture(e.pointerId);
    b.onpointermove=ev=>{
     if(ev.pointerId!==e.pointerId)return;
     if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<5)return;
     moved=true;const r=board.getBoundingClientRect(),x=clamp(ev.clientX-r.left,0,r.width-1),y=clamp(ev.clientY-r.top,0,r.height-1);
     b.style.left=clamp(x,20,r.width-20)+'px';b.style.top=clamp(y,20,r.height-20)+'px';b.style.zIndex=10;
     dest=Math.floor(x*3/r.width)+3*Math.floor(y*3/r.height);
     [...cells.children].forEach((c,n)=>c.classList.toggle('stDrop',n===dest));
    };
    b.onpointerup=ev=>{b.onpointermove=null;if(moved){ev.preventDefault();b.onclick=null;move(i,dest)}};
    b.onpointercancel=()=>drawBoard();
   };
   board.append(b);
  });
  label.textContent=linkMode?'視線を向ける相手の丸か名前をタップ':positions.some(p=>p.suggest)?'点線は仮位置　「位置を確定」で全員を配置':'画面の左・中央・右、上・中・下で指定';
  quick.firstChild.disabled=!positions.some(p=>p.suggest);
 }
 function paint(){
  const p=positions[chosen],name=actors[chosen].name;
  rail.replaceChildren();
  positions.forEach((r,i)=>{
   const b=btn('',()=>choose(i));b.append(create('b','',who(i)),create('span','',actors[i].name));b.style.setProperty('--pin',r.color);pick(b,chosen===i);rail.append(b);
  });
  const currentBtn=rail.children[chosen];if(currentBtn)rail.scrollLeft=Math.max(0,currentBtn.offsetLeft-rail.clientWidth/2+currentBtn.offsetWidth/2);
  drawBoard();
  summary.replaceChildren(div('stGrow',makeInfo(who(chosen)+'　'+name,(p.suggest?'位置は未指定':gridNames[p.pos])+(p.gaze===stPairGaze&&p.target>=0?'　視線 → '+who(p.target):''))),btn('位置を解除',()=>{set(chosen,'pos',p.pos);p.suggest=true;paint()}));
  const dOptions=p.h?[['','指定なし'],['front','手前'],['back','奥']]:[['','指定なし'],...creatureFields.depth.options];
  const fOptions=[['','指定なし'],...(p.h?actorDirectionOptions('faceDirection'):creatureFields.direction.options)];
  controls.replaceChildren(div('stPair',field('奥行き',select('奥行き',dOptions,p.depth,v=>{set(chosen,'depth',v);drawBoard()})),field(p.h?'顔の向き':'向き',select('向き',fOptions,p.face,v=>{face(chosen,v);drawBoard()}))));
  if(p.h){
   const choices=[['','指定なし'],...actorDirectionOptions('gaze').filter(([k])=>k!==stPairGaze)];
   for(const [i,a] of actors.entries())if(i!==chosen)choices.push(['@'+i,'→ '+who(i)+' '+a.name]);
   if(p.gaze===stPairGaze&&p.target<0)choices.push([stPairGaze,'相手を見る（未設定）']);
   const g=select('視線の方向・相手',choices,p.gaze===stPairGaze&&p.target>=0?'@'+p.target:p.gaze,v=>{
    if(v.startsWith('@'))gaze(chosen,Number(v.slice(1)));else{set(chosen,'gaze',v);set(chosen,'target',-1)}linkMode=false;paint();
   });
   const line=div('stLook',field('視線',g));
   if(actors.length>1){const link=btn(linkMode?'選択を中止':'図で選ぶ',()=>{linkMode=!linkMode;paint()});pick(link,linkMode);line.append(link)}
   controls.append(line);
  }
  alerts.textContent=positions.some((r,i)=>!r.suggest&&positions.some((o,j)=>j<i&&!o.suggest&&o.pos===r.pos&&r.depth===o.depth))?'同じマスと奥行きに複数の人物がいます。重ねたいときはそのまま適用できます。':'';
 }
 const goChoose=()=>{ui.d.close();if(at('relationScreen').open)at('relationScreen').close();showMobileTab('choices');openChoiceDialog('character')};
 const apply=()=>{
  try{
   if(linkMode){msg.textContent='視線の相手を選ぶか、「選択を中止」を押してください。';return}
   const existing=subjectActors();
   if((!demo&&JSON.stringify(identity)!==JSON.stringify(existing.map(a=>[a.id,a.kind])))||(demo&&existing.length))throw Error('人物が変わりました。配置図を開き直してください。');
   if(demo)for(const [i,p] of positions.entries())if(p.suggest&&!p.items.has('pos'))set(i,'pos',p.pos);
   const ids=demo?actors.map(()=>('original-'+crypto.randomUUID())):actors.map(a=>a.id);
   saveWorking('人物配置図',()=>{
    if(demo)actors.forEach((a,i)=>originalCharacters.push({id:ids[i],name:a.name,type:'person'}));
    positions.forEach((p,i)=>{
     const rec=p.h?(profiles[ids[i]]??={}):existing[i].record;
     if(p.items.has('pos')){
      if(p.h){rec.position2d=p.suggest?'':gridKeys[p.pos];rec.position='auto'}
      else rec.position=p.suggest?'':creatureGrid[p.pos];
     }
     if(p.items.has('depth'))rec.depth=p.depth;
     if(p.items.has('face'))rec[p.h?'faceDirection':'direction']=p.face;
     if(p.h&&p.items.has('gaze')){
      rec.gaze=p.gaze;
      if(p.gaze===stPairGaze&&p.target>=0)rec.gazeTarget={id:ids[p.target],kind:actors[p.target].kind};
      else delete rec.gazeTarget;
     }
    });
    if(people.length>=2){if(spacing)scene.stSpacing=spacing;else delete scene.stSpacing}
   });
   ui.d.close();if(at('relationScreen').open)at('relationScreen').close();
   if(demo){showMobileTab('people');setCharacterKindIfNeeded()}
   shortToast('配置を反映しました。「生成」で出力できます');
  }catch(e){msg.textContent=e.message;msg.scrollIntoView({block:'nearest'})}
 };
 function setCharacterKindIfNeeded(){if(at('peopleSection').dataset.characterKind!=='person')document.querySelector('#characterKindSwitch [data-character-kind="person"]')?.click()}
 ui.foot.replaceChildren(demo?btn('キャラを選ぶ',goChoose):btn('キャンセル',()=>ui.d.close()),btn(demo?'見本を追加':'配置を適用',apply,''));
 ui.open();paint();ui.body.scrollTop=0;
 const resize=new ResizeObserver(()=>{if(ui.d.open&&board.isConnected)drawBoard()});resize.observe(board);
 ui.d.addEventListener('close',()=>resize.disconnect(),{once:true});
}

// Canvas lettering uses image-relative coordinates. Only the editor preview draws handles.
const fontList={
 gothic:'"Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif',
 mincho:'"Noto Serif JP","Noto Serif CJK JP","Yu Mincho","Hiragino Mincho ProN",serif',
 heavy:'"Arial Black","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif',
 brush:'"Yuji Syuku","HGS行書体","Klee One","Noto Serif CJK JP",serif'
};
const faces=[['gothic','ゴシック'],['mincho','明朝'],['heavy','極太'],['brush','筆文字風']];
const stBubbleShapes=[['oval','楕円'],['box','角丸'],['think','考えごと'],['shout','叫び'],['none','なし']];
const letterDefault=(fx,i)=>({
 text:fx?'ドンッ':'こんにちは',vertical:!fx,x:.32+(i%3)*.16,y:.30+(i%4)*.13,size:fx?8:4.6,angle:fx?-12:0,
 font:fx?'heavy':'gothic',ink:fx?'#ed534c':'#152032',outline:'#ffffff',stroke:fx?10:0,
 shape:fx?'none':'oval',tail:fx?'none':'bl',paper:'#ffffff',edge:'#172031',border:2.5,spacing:10
});
const graphemeSplit=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'grapheme'}):null;
const charsOf=s=>graphemeSplit?Array.from(graphemeSplit.segment(s),g=>g.segment):Array.from(s);
function samplePage(){
 const canvas=create('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d');
 c.fillStyle='#fffcf5';c.fillRect(0,0,1080,1350);
 c.save();c.beginPath();c.moveTo(32,32);c.lineTo(1048,32);c.lineTo(1048,522);c.lineTo(32,690);c.closePath();
 c.fillStyle='#def1eb';c.fill();c.lineWidth=8;c.strokeStyle='#24344b';c.stroke();c.clip();
 c.fillStyle='#96ccc4';
 for(let j=0;j<50;j++)for(let i=0;i<60;i++){c.beginPath();c.arc(i*21+(j%2)*10,j*21,Math.max(.3,6-j*.15),0,Math.PI*2);c.fill()}
 c.restore();c.save();c.beginPath();c.moveTo(32,730);c.lineTo(1048,562);c.lineTo(1048,1318);c.lineTo(32,1318);c.closePath();
 c.fillStyle='#ffdca6';c.fill();c.lineWidth=8;c.strokeStyle='#24344b';c.stroke();c.clip();
 c.translate(510,963);for(let i=0;i<103;i++){c.rotate(Math.PI*2/103);c.fillStyle=i%5?'#f6b775':'#334054';c.beginPath();c.moveTo(215+(i*97%213),0);c.lineTo(1030,-19);c.lineTo(1030,19);c.fill()}c.restore();return canvas;
}
function letterMetrics(ctx,l,w,h){
 const unit=Math.max(1,Math.min(w,h)),v=l.vertical,angle=l.angle*Math.PI/180;
 const f=l.size*unit/100,ratio=1+l.spacing/100,heavy=l.font==='heavy',bw=l.shape==='none'?0:l.border*f/32,sw=l.stroke/50*f;
 const padding=sw/2+(heavy?.056:.026)*f,step=f*ratio,leading=f*1.22;
 const font=(heavy?'900':l.font==='gothic'?'600':'700')+' '+f+'px '+fontList[l.font];
 ctx.font=font;
 const lines=l.text.replace(/\r/g,'').split('\n').map(line=>charsOf(line));
 const advances=lines.map(arr=>arr.map(t=>v?step:ctx.measureText(t).width+(ratio-1)*f));
 const lengths=advances.map(a=>Math.max(f,a.reduce((n,m)=>n+m,0)-(ratio-1)*f));
 const width=(v?lines.length*leading:Math.max(...lengths))+2*padding,height=(v?Math.max(...lengths):lines.length*leading)+2*padding;
 const rx=l.shape==='none'?width/2:l.shape==='oval'||l.shape==='think'?width*.65+f*.52:width/2+f*.62;
 const ry=l.shape==='none'?height/2:l.shape==='oval'||l.shape==='think'?height*.65+f*.43:height/2+f*.52;
 const tail=l.shape!=='none'&&l.tail!=='none'&&l.shape!=='shout';
 const extX=rx*(l.shape==='shout'?1.31:1)+bw+f*.07,extY=ry*(l.shape==='shout'?1.31:1)+bw+f*.07+(tail?f*1.02:0);
 const ax=Math.abs(Math.cos(angle)),ay=Math.abs(Math.sin(angle));
 const scale=Math.min(1,w*.492/(ax*extX+ay*extY),h*.492/(ay*extX+ax*extY));
 const dx=scale*(ax*extX+ay*extY),dy=scale*(ay*extX+ax*extY);
 const x=clamp(w*l.x,dx,w-dx),y=clamp(h*l.y,dy,h-dy);
 return {x,y,f,step,leading,font,v,lines,advances,lengths,rx,ry,scale,angle,bw,sw,heavy,tail,extX,extY};
}
function drawBubble(c,l,m){
 if(l.shape==='none')return;
 const {rx,ry,f,bw,tail}=m,pi=Math.PI;
 c.save();c.fillStyle=l.paper;c.strokeStyle=l.edge;c.lineWidth=bw||.01;c.lineJoin='round';c.lineCap='round';
 const fill=()=>{c.fill();if(bw)c.stroke()};
 const tx=l.tail.endsWith('l')?-1:1,ty=l.tail.startsWith('t')?-1:1;
 c.beginPath();
 if(l.shape==='shout'){
  const spikes=18;
  for(let i=0;i<2*spikes;i++){const a=pi*i/spikes,r=i%2?1.0:1.17+(i*13%9)*.014;c.lineTo(r*rx*Math.cos(a),r*ry*Math.sin(a))}
  c.closePath();fill();
 }else {
  if(l.shape==='box'){
   const r=Math.min(rx,ry,f*.55);c.moveTo(-rx+r,-ry);c.arcTo(rx,-ry,rx,ry,r);c.arcTo(rx,ry,-rx,ry,r);c.arcTo(-rx,ry,-rx,-ry,r);c.arcTo(-rx,-ry,rx,-ry,r);c.closePath();
  }else c.ellipse(0,0,rx,ry,0,0,2*pi);
  fill();
  if(tail){
   if(l.shape==='think'){
    for(const [r,a,b] of [[.22,.52,.27],[.13,.73,.74]]){c.beginPath();c.arc(tx*rx*a,ty*(ry+f*b),f*r,0,2*pi);fill()}
   }else{
    const p0=rx*.38,p1=rx*.76,half=Math.min(.31*f,.18*rx);
    const y=x=>(l.shape==='box'?ry:ry*Math.sqrt(1-(x/rx)**2))-Math.max(bw*.9,.035*f);
    c.beginPath();c.moveTo((p0-half)*tx,y(p0-half)*ty);c.lineTo(p1*tx,(ry+f*.94)*ty);c.lineTo((p0+half)*tx,y(p0+half)*ty);
    c.fill();if(bw)c.stroke();
   }
  }
 }
 c.restore();
}
function paintLetter(c,l,w,h,active=false){
 const m=letterMetrics(c,l,w,h);
 const {x,y,angle,scale,lines,v,f,font,leading,advances,lengths,sw,heavy}=m;
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
 drawBubble(c,l,m);
 c.font=font;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineCap='round';
 const glyphs=[];
 lines.forEach((row,k)=>{
  let offset=-lengths[k]/2;
  const cross=(k-(lines.length-1)/2)*leading;
  row.forEach((t,j)=>{
   const span=advances[k][j],mid=offset+(span-(l.spacing/100)*f)/2;
   let gx=v?-cross:mid,gy=v?mid:cross,rot=0;
   if(v){
    if(/[、。，．]/u.test(t)){gx+=f*.5;gy-=f*.42}
    else if(/[「」『』（）［］｛｝【】ー―—～〜…‥＜＞〈〉《》〔〕()<>–\[\]-]/u.test(t))rot=Math.PI/2;
    else if(/[ぁぃぅぇぉっゃゅょァィゥェォッャュョ]/.test(t)){gx+=f*.10;gy-=f*.10}
   }
   glyphs.push({t,gx,gy,rot});offset+=span;
  });
 });
 const thick=heavy?.075*f:l.font==='brush'?.034*f:0;
 const drawGlyph=(g,border)=>{
  c.save();c.translate(g.gx,g.gy);if(g.rot)c.rotate(g.rot);
  if(border){c.strokeStyle=l.outline;c.lineWidth=sw+thick;c.strokeText(g.t,0,0)}
  else{if(thick){c.lineWidth=thick;c.strokeStyle=l.ink;c.strokeText(g.t,0,0)}c.fillStyle=l.ink;c.fillText(g.t,0,0)}
  c.restore();
 };
 if(sw)for(const g of glyphs)drawGlyph(g,true);
 for(const g of glyphs)drawGlyph(g,false);
 if(active){
  const z=Math.min(w,h)/360/scale;
  c.strokeStyle='#1b7a79';c.lineWidth=1.6*z;c.setLineDash([4*z,3*z]);
  c.strokeRect(-m.extX,-m.extY,m.extX*2,m.extY*2);c.setLineDash([]);
  for(const sx of [-1,1])for(const sy of [-1,1]){c.beginPath();c.arc(sx*m.extX,sy*m.extY,3*z,0,Math.PI*2);c.fillStyle='#80f9e1';c.fill();c.stroke()}
 }
 c.restore();return m;
}
function makeLetters(){
 const ui=dialog('stLetters','日本語の文字入れ');
 const view=create('canvas','stCanvas'),ctx=view.getContext('2d');
 view.setAttribute('aria-label','文字をドラッグして配置するプレビュー');
 const stage=div('stStage',view),toolbar=div('stSource'),strip=div('stLayers'),editing=div('stEditing'),err=div('stWarning'),notice=hint(''),summary=div('stSheetName');
 const input=create('input');input.type='file';input.accept='image/png,image/jpeg,image/webp';input.hidden=true;
 const stageGroup=div('stStageGroup',toolbar,summary,stage,strip);
 const tools=div('stLetterTools',err,editing,notice);
 const panel=div('stLetterWrap',stageGroup,tools);
 ui.body.append(panel,input);
 let base=samplePage(),label='見本の用紙',isExample=true,reduced=false,loadVersion=0,hideHandles=false;
 let list=[{...letterDefault(false,0),text:'行こう！',x:.71,y:.23,size:5.0},{...letterDefault(true,1),text:'ドンッ',x:.46,y:.72,size:12,angle:-13,stroke:14,ink:'#202f46'}],active=0;
 let undo=[],redo=[],metrics=[],pending=0,typingKey='',lastChange=0,drag=null;
 let exporter=null,exportURL='',loading=false;
 const get=()=>list[active],capture=()=>JSON.stringify({list,active});
 const from=slots=>{const state=JSON.parse(slots);list=state.list;active=state.active;render()};
 function remember(key=''){
  const now=performance.now();
  if(!key||key!==typingKey||now-lastChange>=850){undo.push(capture());if(undo.length>45)undo.shift()}
  lastChange=now;typingKey=key;redo=[];undoB.disabled=!undo.length;redoB.disabled=true;
 }
 function step(back){
  const src=back?undo:redo,other=back?redo:undo;if(!src.length)return;
  other.push(capture());typingKey='';from(src.pop());
 }
 const undoB=btn('',()=>step(true)),redoB=btn('',()=>step(false));
 for(const [b,ic,t] of [[undoB,'undo','元に戻す'],[redoB,'redo','やり直す']]){b.append(icon(ic));b.setAttribute('aria-label',t);b.title=t;ui.top.insertBefore(b,ui.close)}
 const pickFile=btn('画像を選ぶ',()=>input.click()),useManga=btn('合成ページ',()=>usePage()),toggle=btn('枠を隠す',()=>{hideHandles=!hideHandles;toggle.textContent=hideHandles?'枠を表示':'枠を隠す';paint()});
 toolbar.append(pickFile,useManga,toggle);
 function paint(){
  if(pending)cancelAnimationFrame(pending);pending=0;
  const w=view.width,h=view.height;
  ctx.clearRect(0,0,w,h);ctx.drawImage(base,0,0,w,h);
  metrics=list.map((l,i)=>paintLetter(ctx,l,w,h,!hideHandles&&i===active));
  const reducedText=metrics.some(m=>m.scale<.999);
  notice.textContent=(reducedText?'長い文字は画像内に収まる大きさに調整しています。':'')+'画像と文字はこの画面を閉じても保持します。再読み込み前にPNGを保存してください。';
 }
 function tick(){if(!pending)pending=requestAnimationFrame(paint)}
 function fit(){
  const wide=ui.d.clientWidth>=740,room=stage.clientWidth-4;
  if(!room)return;
  const height=Math.max(130,Math.min(wide?660:400,window.innerHeight*(wide?.67:.32)));
  const width=Math.max(1,Math.min(room,Math.floor(height*base.width/base.height)));
  view.style.width=width+'px';view.style.height=(width*base.height/base.width)+'px';
  const factor=Math.min(1,1560/Math.max(base.width,base.height));
  const w=Math.max(1,Math.round(base.width*factor)),h=Math.max(1,Math.round(base.height*factor));
  if(view.width!==w||view.height!==h){view.width=w;view.height=h}
  paint();
 }
 function updateStrip(){
  strip.replaceChildren();if(!list.length)strip.append(hint('下の「＋ セリフ」か「＋ 擬音」で追加'));
  for(const [i,l] of list.entries()){
   const b=btn((i+1)+'  '+(l.text.replace(/\s+/g,' ')||'空欄'),()=>{active=i;render();tools.scrollTop=0});pick(b,i===active);strip.append(b);
  }
  const b=strip.children[active];if(b)strip.scrollLeft=b.offsetLeft-strip.clientWidth/2+b.offsetWidth/2;
 }
 function add(fx,clone=false){
  if(list.length>=30){err.textContent='1枚に追加できるのは30個までです。';return}
  remember();const l=clone?{...get(),x:clamp(get().x+.08,.1,.85),y:clamp(get().y+.08,.12,.86)}:letterDefault(fx,list.length);
  list.push(l);active=list.length-1;render();ui.body.scrollTop=0;tools.scrollTop=0;
  const field=editing.querySelector('textarea');field?.focus({preventScroll:true});field?.select();
 }
 const tabNames=[['text','文字'],['style','書体・色'],['bubble','吹き出し']];
 let tab='text';
 function setValue(k,v,redraw=false,merge=false){
  if(!get()||get()[k]===v)return;
  remember(merge?k+active:'');get()[k]=v;
  if(redraw){render();return}
  if(k==='text')updateStrip();tick();
 }
 const scaleControl=(key,title,lo,hi,step,unit='')=>{
  const slider=create('input'),out=create('output','',get()[key]+unit);
  slider.type='range';slider.min=lo;slider.max=hi;slider.step=step;slider.value=get()[key];
  slider.setAttribute('aria-label',title);
  slider.oninput=()=>{const n=Number(slider.value);out.textContent=n+unit;setValue(key,n,false,true)};
  return el('label','stScale',create('span','',title),slider,out);
 };
 const colorControl=(key,title)=>{
  const input=create('input');input.type='color';input.value=get()[key];input.setAttribute('aria-label',title);
  input.oninput=()=>setValue(key,input.value,false,true);
  return el('label','stColor',input,create('span','',title));
 };
 const selectControl=(key,title,opts,redraw=false)=>field(title,select(title,opts,get()[key],v=>setValue(key,v,redraw)));
 function renderControls(){
  editing.replaceChildren();
  const l=get();if(!l){editing.append(makeInfo('画像に文字を入れる','セリフや擬音を追加したら、画像の上でドラッグして位置を調整します。'));return}
  const tabs=seg('文字の設定',tabNames,tab,v=>{tab=v;renderControls();tools.scrollTop=0});
  editing.append(tabs);
  if(tab==='text'){
   const value=create('textarea');value.rows=2;value.maxLength=300;value.value=l.text;value.placeholder='文字を入力（改行可）';value.setAttribute('aria-label','セリフ・擬音の内容');
   value.oninput=()=>setValue('text',value.value,false,true);
   editing.append(value,seg('文字の方向',[[true,'縦書き'],[false,'横書き']],l.vertical,v=>setValue('vertical',v)),scaleControl('size','大きさ',1.5,21,.25,'%'),scaleControl('angle','傾き',-90,90,1,'°'));
  }else if(tab==='style'){
   editing.append(selectControl('font','書体',faces),div('stPair',colorControl('ink','文字色'),colorControl('outline','縁取りの色')),scaleControl('stroke','縁の太さ',0,22,1),scaleControl('spacing','文字間隔',0,60,2,'%'),hint('書体は端末に入っているフォントを使用します。'));
  }else{
   editing.append(selectControl('shape','形',stBubbleShapes,true));
   if(l.shape!=='none'){
    if(l.shape!=='shout')editing.append(selectControl('tail','しっぽの位置',[['none','なし'],['bl','左下'],['br','右下'],['tl','左上'],['tr','右上']]));
    editing.append(div('stPair',colorControl('paper','背景色'),colorControl('edge','枠線の色')),scaleControl('border','枠の太さ',0,10,.5));
   }
  }
  const forward=btn('最前面',()=>{remember();list.push(list.splice(active,1)[0]);active=list.length-1;render()});
  forward.disabled=active===list.length-1;
  const remove=btn('削除',()=>{remember();list.splice(active,1);active=Math.min(active,list.length-1);render()},'secondary stDanger');
  editing.append(div('stPair stEditActions',btn('中央へ',()=>{remember();l.x=l.y=.5;paint()}),btn('複製',()=>add(false,true)),forward,remove));
 }
 function render(){
  typingKey='';err.textContent='';undoB.disabled=!undo.length;redoB.disabled=!redo.length;
  summary.replaceChildren(create('span','',label),create('span','',(reduced?'縮小出力　':'')+base.width+' × '+base.height));
  updateStrip();renderControls();fit();
 }
 function replaceBase(next,name,example=false,small=false){
  // A new base is never silently merged with stale lettering.
  if((!isExample||undo.length>0)&&list.length&&!confirm('画像を切り替えると編集中の文字は消えます。切り替えますか？'))return;
  base=next;isExample=example;label=name;tools.scrollTop=0;reduced=small;list=[];active=-1;undo=[];redo=[];tab='text';render();
 }
 function usePage(){
  if(loading)return;
  const count=mangaState.count;
  if(!composeImages.slice(0,count).some(Boolean)){tools.scrollTop=0;err.textContent='「漫画 → 画像合成」でコマ画像を読み込むと、このページを使えます。';return}
  try{
   renderCompose();const src=at('composeCanvas'),next=create('canvas');next.width=src.width;next.height=src.height;next.getContext('2d').drawImage(src,0,0);
   const n=composeImages.slice(0,count).filter(Boolean).length;
   replaceBase(next,'合成ページ　'+n+' / '+count+'コマ');
  }catch{err.textContent='ページを取得できません。漫画の画像合成を確認してください。'}
 }
 input.onchange=async()=>{
  const file=input.files?.[0];input.value='';if(!file)return;
  const seq=++loadVersion,img=new Image();let url='';
  loading=true;pickFile.disabled=true;pickFile.textContent='読込中…';err.textContent='';
  try{
   // Some Android content providers omit the extension or report a generic MIME type.
   const head=new Uint8Array(await file.slice(0,12).arrayBuffer());
   const sig=Array.from(head,v=>v.toString(16).padStart(2,'0')).join('');
   const mime=sig.startsWith('89504e470d0a1a0a')?'image/png':sig.startsWith('ffd8ff')?'image/jpeg':/^52494646.{8}57454250/.test(sig)?'image/webp':'';
   if(!mime){err.textContent='PNG・JPEG・WebPの画像を選択してください。';tools.scrollTop=0;return}
   url=URL.createObjectURL(file.slice(0,file.size,mime));
   await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});
   if(seq!==loadVersion)return;
   const w=img.naturalWidth,h=img.naturalHeight,scale=Math.min(1,8192/Math.max(w,h),Math.sqrt(16777216/(w*h)));
   if(!w||!h)throw Error();
   const next=create('canvas');next.width=Math.max(1,Math.round(w*scale));next.height=Math.max(1,Math.round(h*scale));
   next.getContext('2d').drawImage(img,0,0,next.width,next.height);
   replaceBase(next,file.name,false,scale<1);
  }catch{err.textContent='画像を読み込めません。別の画像か、サイズを小さくした画像でお試しください。'}
  finally{if(url)URL.revokeObjectURL(url);loading=false;pickFile.disabled=false;pickFile.textContent='画像を選ぶ'}
 };
 const pointer=e=>{const r=view.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 view.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||!list.length)return;
  if(pending)paint();
  const [x,y]=pointer(e);
  for(let i=metrics.length-1;i>=0;i--){
   const m=metrics[i],dx=(x*view.width-m.x)/m.scale,dy=(y*view.height-m.y)/m.scale,co=Math.cos(m.angle),sn=Math.sin(m.angle);
   const margin=3*view.width/(view.clientWidth*m.scale);
   if(Math.abs(co*dx+sn*dy)>m.extX+margin||Math.abs(co*dy-sn*dx)>m.extY+margin)continue;
   active=i;drag={pid:e.pointerId,x,y,cx:m.x/view.width,cy:m.y/view.height,moved:false};
   view.setPointerCapture(e.pointerId);e.preventDefault();renderControls();updateStrip();tick();break;
  }
 };
 view.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.pid||!get())return;const [x,y]=pointer(e);
  if(!drag.moved){if(Math.hypot(x-drag.x,y-drag.y)<.005)return;remember();drag.moved=true}
  get().x=clamp(drag.cx+x-drag.x,0,1);get().y=clamp(drag.cy+y-drag.y,0,1);tick();
 };
 view.onlostpointercapture=view.onpointercancel=view.onpointerup=()=>{drag=null};
 async function exportPNG(){
  if(loading||outB.disabled)return;
  outB.disabled=true;outB.textContent='準備中…';
  const full=create('canvas');
  try{
   full.width=base.width;full.height=base.height;
   const out=full.getContext('2d');out.drawImage(base,0,0);for(const l of list)paintLetter(out,l,full.width,full.height,false);
   const blob=await new Promise(resolve=>full.toBlob(resolve,'image/png'));if(!blob)throw Error();
   if(!ui.d.open)return;
   if(!exporter){
    exporter=dialog('stExport','PNGの保存');
    exporter.d.addEventListener('close',()=>{const url=exportURL;exportURL='';exporter.body.replaceChildren();exporter.foot.replaceChildren();if(url)setTimeout(()=>URL.revokeObjectURL(url),30000)});
   }
   const img=create('img','stPNG'),a=create('a','stDownload','PNGをダウンロード');
   exportURL=URL.createObjectURL(blob);img.src=a.href=exportURL;img.alt='文字を合成したPNG画像';a.download='SeaArt_lettering_'+Date.now()+'.png';
   exporter.body.replaceChildren(img,hint(full.width+' × '+full.height+' px　編集用の枠は画像に入りません。ダウンロードできない場合は画像を長押しして保存できます。'));
   exporter.foot.replaceChildren(a);exporter.open();
  }catch{err.textContent='PNGを作成できませんでした。小さめの画像でお試しください。'}
  finally{full.width=full.height=1;outB.disabled=false;outB.textContent='PNG保存'}
 }
 const outB=btn('PNG保存',exportPNG,'');
 ui.foot.append(btn('＋ セリフ',()=>{tab='text';add(false)}),btn('＋ 擬音',()=>{tab='text';add(true)}),outB);
 new ResizeObserver(()=>{if(ui.d.open)fit()}).observe(stage);
 ui.d.addEventListener('close',()=>{drag=null;loadVersion++});
 window.addEventListener('resize',()=>{if(ui.d.open)fit()});
 return fromManga=>{ui.open();if(fromManga&&composeImages.slice(0,mangaState.count).some(Boolean))usePage();render();ui.body.scrollTop=0};
}
let showLetters=null;
const openLetters=(fromManga=false)=>(showLetters??=makeLetters())(fromManga);

// Persistent hooks are deliberately limited to the app's existing save and generation flow.
function quickRow(inMenu){
 const row=div('stQuick');row.id=inMenu?'stQuickMenu':'stQuickScene';
 for(const [id,t,fn] of [['vista','プレビュー',()=>vistaUI?.open('preset')],['tune','最適化',openOpt],['map','配置図',openLayout],['text','文字入れ',()=>openLetters()]]){
  const b=btn('',()=>{if(inMenu)at('toolMenu').close();fn()});b.append(icon(id==='vista'?'map':id),create('span','',t));row.append(b);
 }
 return row;
}
const makeLaunch=(txt,key,fn)=>{const b=btn('',fn,'stLaunch');b.append(icon(key),create('span','',txt));return b};
const optCard=btn('',openOpt,'toolCard');optCard.id='stFinish';optCard.append(create('strong','','プロンプト最適化'),create('span',''),create('em','','開く'));
at('wbOutputSettings').after(optCard);wbDecorate(at('finishingSection'));
const resultButton=makeLaunch('最適化','tune',openOpt);resultButton.id='stResults';
const modelButton=at('wbResultModel'),resultTools=div('');resultTools.id='stResultTools';modelButton.before(resultTools);resultTools.append(modelButton,resultButton);
at('pickers').before(quickRow(false));
at('toolMenu').querySelector('.dialogBody').prepend(quickRow(true));
const mapLaunch=makeLaunch('人物配置図を開く','map',openLayout);
document.querySelector('#peopleSection .wbPeopleTools').after(mapLaunch);
at('relationScreen').querySelector('.dialogBody').prepend(makeLaunch('配置図で位置と視線を編集','map',openLayout));
at('composeInfo').before(makeLaunch('日本語のセリフ・擬音を入れる','text',()=>openLetters(true)));
function sync(){
 const mode=optNames[optMode()];
 wbText(optCard.querySelector('span'),mode+'・通常画像');
 wbText(resultButton.querySelector('span'),'最適化 · '+mode);
}
function clearCompare(){
 if(optDialog?.d.open)optDialog.d.close();
 optDialog?.body.replaceChildren();lastOpt=null;
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&optDialog?.d.open&&resultAccessOutputs.normal!==undefined)clearCompare()});
window.addEventListener('storage',event=>{if(!event.key||Object.values(actorFormStorageKeys).includes(event.key))clearCompare()});
window.saTrial=Object.freeze({finish,distance:groupSpace,sync,stale:()=>{if(lastOpt)lastOpt.stale=true},forget:clearCompare});
sync();
})();
