

// Dedicated pickers share the visual header and selection tray with the regular card editor.
// These helpers own only display state. All choices stay in the existing profile and scene records.
const sxUi=(()=>{
 Object.assign(cxIcons,{
  sxPosition:'M3 8V3H8M16 3H21V8M3 16V21H8M21 16V21H16M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM12 6V9M12 15V18M6 12H9M15 12H18',
  sxHair:'M4 19V9a8 8 0 0 1 16 0v10l-3-1-2 3-3-2-3 2-2-3z M4 13q4-2 6-7m0 6q3-2 4-6m0 0q1 5 6 7',
  sxEye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0',
  sxSkin:'M13 3a9 9 0 1 0-1 18q3 0 2-3t3-3q6 0 4-6a9 9 0 0 0-8-6ZM7 10h1m2-3h1m3 0h1m2 3h1M6 14h1',
  sxPose:'M14 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0M3 7l9 2 9-2m-9 2v5m-6 7 6-7 6 7',
  sxTone:'M13 2 4 12v8h8l9-10zM11 6l7 7M4 20l6-6M7 10l7 7M17 19h4M19 17v4',
  sxCreature:'M8 12q4-5 8 0l3 4q3 6-5 4h-4q-8 2-5-4zM4 10a1.5 2 0 1 0-.1 0m6-4a1.5 2 0 1 0-.1 0m5 0a1.5 2 0 1 0-.1 0m5 4a1.5 2 0 1 0-.1 0',
  sxLink:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  sxBlade:'M4 20l6-6m-4-2 6 6M9 13l9-10h3v4l-10 9M4 19l1 1'
 });
 const view=(d,query)=>d.querySelector(query);
 const control=(s,cls,fn)=>{const b=node('button',s,cls);b.type='button';b.onclick=fn;return b};
 const spatial=new WeakMap();
 function openSpatial(d,p,key){
  if(!d.id)d.id='sxSpatial'+(++selectionUITitleId);
  spatial.set(d,{p,key});d.classList.add('sxSpatial');d.showModal();
 }
 function kind(d){
  if(d.getRootNode()!==document)return '';
  if(spatial.has(d))return spatial.get(d).key;
  switch(d.id){
   case 'colorPaletteDialog':return paletteContext?'palette':'';
   case 'personChoiceDialog':return paReady()?'pose':spReady()?'skin':adultDisplaySession&&(adUI.active()||(!adultDisplaySession.audit&&!adultDisplaySession.adult))?'grouped':'';
   case 'simpleSelectionDialog':return simpleActive?.key==='weapon'&&simpleActive.section==='装備・動作'?'weapon':'';
   case 'backgroundDesignDialog':return bdUI.kind==='color'?'tone':'';
   case 'creatureDialog':return creaturePicker?'creature':'';
   case 'normalSceneDialog':return 'context';
   case 'sceneChoiceDialog':return 'relation';
   case 'mangaSceneDialog':return mangaSceneActive?'panel':'';
   default:return '';
  }
 }
 function structured(d){
  if(d.id==='personChoiceDialog')return paReady()||spReady();
  if(d.id==='simpleSelectionDialog')return simpleActive?.key==='weapon'&&simpleActive.section==='装備・動作';
  return d.id==='creatureDialog'&&['position','color'].includes(creaturePicker?.field);
 }
 function scope(d,key){
  if(key!=='grouped'&&d.dataset.adPane)adUI.closed(d);
  if(!key&&!d.hasAttribute('data-sx'))return;
  if(d.dataset.sx!==key){
   d.classList.toggle('sxDeck',!!key);
   if(key)d.dataset.sx=key;else delete d.dataset.sx;
   delete d.dataset.sxPart;
   d.classList.remove('fvVisual','fvSimple','fvOneHeading','sxNeeds','sxMenuOpen');
  }
 }
 function closed(d){if(d.id==='colorPaletteDialog'){d.classList.remove('sxMenuOpen');$('sxPattern')?.setAttribute('aria-expanded','false')}}
 const dot=(row,color)=>{const el=node('span',undefined,'sxDot');el.style.background=color;el.setAttribute('aria-hidden','true');row.prepend(el);return row};
 function entry(key,name,group,open,drop,extra='',color=''){
  return {key,name,group,extra,section:group,make(){
   const row=candidatePickedRow(name,extra,open,drop);
   return color?dot(row,color):row;
  }};
 }
 function weaponRows(){
  const p=profiles[simpleActive?.personId];
  if(!p)return [];
  return paRows(p).filter(a=>waRef(a)).map(a=>{
   const weapon=waWeaponName(waRef(a).id),label=weapon+'・'+paName(a);
   return entry('action-'+a.id,label,'装備・動作',()=>{simpleDialog.classList.remove('cxExpanded');waSimpleContext().openPose(a.id)},()=>waEdit(waSimpleContext(),()=>waDrop(p,a.id)),paProblem(a,p)||'');
  });
 }
 function paletteData(d,data){
  const c=paletteContext,{p,kind}=c;
  data.icon=kind==='hair'?'sxHair':'sxEye';data.edit=true;
  const active=[...$('colorPaletteSlots').querySelectorAll('.paletteSlot')];
  active.forEach((button,i)=>{
   const x=paletteItem(kind,paletteValue(p,kind,i));
   if(!x)return;
   data.rows.push(entry(i,x.name,button.querySelector('strong').textContent,()=>{
    d.classList.remove('cxExpanded');view($('colorPaletteSlots'),'[data-slot="'+i+'"]')?.parentElement.querySelector('.sxWeight')?.click()
   },()=>clearSlot(c,i),'強調 '+Number(p.colorWeights?.[kind]?.[i===2?'tertiary':i?'secondary':'primary']??1).toFixed(1),paletteSwatch(x.value)));
  });
  data.search=kind==='hair'?'髪色を検索':'目の色を検索';
  data.title=(active[c.slot]?.querySelector('strong')?.textContent||'色')+'を選択';
  data.note=data.rows.length?data.rows.map(r=>r.name).join('・'):'色見本をタップ';
 }
 function poseData(d,data){
  const p=paSession.p,actions=paRows(p);
  const change=a=>{d.classList.remove('cxExpanded');paSession.active=a.id;paSession.tab='target';paSession.targetKind='';$('personChoiceSearch').value='';paDraw();$('personChoiceChoices').scrollTop=0};
  data.icon='sxPose';data.search=paSession.tab==='action'?'動作・姿勢を検索':'対象・場所を検索';data.help='動作名をタップして部位や対象を編集';
  for(const a of actions){
   const group=paDefinition(a)?.base?'基本姿勢':'追加動作';
   data.rows.push(entry(a.id,paSummary(a,p),group,()=>change(a),()=>paRemove(a.id),paProblem(a,p)||''));
  }
  for(const id of asList(p.pose)){
   const name=item('pose',id)?.name||id;
   data.rows.push(entry('prior-'+id,name,'以前の指定',null,()=>paEdit(()=>{p.pose=asList(p.pose).filter(x=>x!==id);personItemContext('catalog:pose',paSession.ownerId,p)?.remove(id)})));
  }
  const pending=actions.filter(a=>paProblem(a,p));
  d.classList.toggle('sxNeeds',!!pending.length);
  if(pending.length){data.title='要確認 '+pending.length+'件';data.note=paName(pending[0])+'・'+paProblem(pending[0],p)}
  else if(!data.rows.length){data.note='姿勢や動作を選択'}
  else data.title='選択中のポーズ';
 }
 function toneData(d,data){
  data.icon='sxTone';data.edit=true;data.help='色調は項目名から強さを調整できます';
  if(!bdPanel()){
   const active=view(d,'#bdColorStyle button.active');
   if(active?.dataset.styleValue)data.rows.push(entry('style',active.textContent,'色の表現',null,()=>view(d,'#bdColorStyle [data-style-value=""]')?.click()));
  }
  for(const [id,setting] of Object.entries(bdEffective(bdPanel()).effects)){
   const row=bdEffectRow(id);
   if(row?.group!=='色調'||!bdPanel()&&bdStockEffect(id)&&bdEffectDef(id)?.alias?.startsWith('color:'))continue;
   const edit=()=>{d.classList.remove('cxExpanded');bdOpenEffect(id)};
   data.rows.push(entry(id,row.name,'色調',edit,()=>bdSetEffect(id,null),({weak:'弱',medium:'中',strong:'強'})[setting.strength]||''));
  }
 }
 function data(d,key){
  const info={id:'special-'+key,icon:'sxLink',rows:[],edit:false,search:'候補を検索',noHelp:true},rows=info.rows;
  switch(key){
   case 'position':{
    info.icon='sxPosition';info.title='位置と奥行き';
    const {p}=spatial.get(d),pos=view(d,'.positionDpad .active'),z=view(d,'.segments .active');
    if(p.position2d&&pos)rows.push(entry('position',pos.textContent,'画像内の位置',null,()=>pos.click()));
    if(p.depth&&z)rows.push(entry('depth',z.textContent,'奥行き',null,()=>view(d,'.segments button').click()));
    if(!rows.length)info.note='位置・奥行きを個別に選択';
    break;
   }
   case 'gaze':{
    info.icon='sxEye';info.title='視線と顔の向き';
    const {p}=spatial.get(d);
    for(const field of ['gaze','faceDirection'])if(p[field]){
     const drop=()=>view(d,'.directionTile[data-field="'+field+'"][data-value=""]').click();
     rows.push(entry(field,gvLabel(p,field),field==='gaze'?'視線':'顔の向き',null,drop));
    }
    if(!rows.length)info.note='視線・顔の向きを個別に選択';
    break;
   }
   case 'palette':paletteData(d,info);break;
   case 'pose':poseData(d,info);break;
   case 'skin':{
    info.search='肌色を検索';info.icon='sxSkin';info.title='肌の色';info.note='1色を選択';info.help='色名をタップして強調度を調整';
    for(const [i,value] of asList(activePersonPicker.getValues()).entries()){
     const line=()=>d.querySelectorAll('.skinPaletteSelectedRow')[i];
     const name=line()?.querySelector('.personSelectedOpen')?.textContent||value;
     rows.push(entry(value,name,'',()=>line()?.querySelector('.personSelectedOpen')?.click(),()=>line()?.querySelector('.personSelectedRemove')?.click(),'',spSwatch(value)));
    }
    if(rows.length)info.note=rows.map(r=>r.name).join('、');break;
   }
   case 'grouped':{
    if(adUI.active())return adUI.info(d,info,adUI.active());
    info.icon='people';info.multi=true;info.search=adultDisplaySession.tab+'を検索';info.edit=true;
    info.list=$('personChoiceChoices');
    for(const l of info.list.querySelectorAll('label.modalOption:not(.sxMarked)')){
     const label=l.querySelector('span')?.textContent||'';
     l.classList.add('sxMarked');if(label.length>9||l.querySelector('.personAudienceBadge'))l.classList.add('cxWide');
    }
    const seen=new Set();
    for(const e of adultDisplaySession.entries){
     const picker=adultDisplayPicker(e);
     for(const value of asList(picker.getValues())){
      const id=[picker.source||picker.title,value].join('|');if(seen.has(id))continue;seen.add(id);
      const row=picker.options?.find(opt=>opt[0]===value)||[value,value];
      rows.push({key:id,name:row[1],section:e.tab,make:()=>personPickedRow(row,picker,'person:'+picker.title)});
     }
    }break;
   }
   case 'weapon':{
    info.icon='sxBlade';info.multi=true;info.search='武器を検索';info.list=simpleList;
    info.rows=cxSimpleAll();info.note=info.rows.length?'':'先に武器を選択';info.help='武器名で強調度、動作名で対象を編集';
    break;
   }
   case 'tone':toneData(d,info);break;
   case 'context':{
    info.multi=true;info.search=normalSceneFields[normalSceneField].name+'を検索';info.list=$('normalSceneList');
    for(const b of info.list.querySelectorAll('.modalOption:not(.sxMarked)')){
     b.classList.add('sxMarked');if(b.firstChild.textContent.length>9)b.classList.add('cxWide');
    }
    for(const [field,group] of Object.entries(normalSceneFields))for(const value of normalSceneValues(field)){
     const name=normalSceneLabel(field,value),drop=()=>changeNormalScene(field,value,false);
     const open=()=>openPersonItemDetails(globalItemContext('sceneElement',value),value,name,()=>{renderNormalScene();dirty()},drop);
     rows.push(entry(field+value,name,group.name,open,drop));
    }break;
   }
   case 'creature':{
    const {group,field}=creaturePicker,c=currentCreature();
    info.icon='sxCreature';info.search=creatureFields[field].name+'を検索';info.multi=group[2].length>1;
    const fields=[...group[2]];if(fields.includes('position')&&!fields.includes('depth'))fields.push('depth');
    for(const k of fields)for(const value of creatureValues(c,k)){
     const name=creatureLabel(k,value),part=creatureFields[k].name;
     const open=!['position','depth'].includes(k)&&creatureWeightable(k,value)?()=>editCreatureTag(c,k,value):null;
     rows.push(entry(k+value,name,part,open,()=>changeCreatureValue(k,value,false),'',k==='color'?creatureFields.color.options.find(r=>r[0]===value)?.[2]:''));
    }break;
   }
   case 'relation':{
    info.search='関係・構図を検索';const f=activeSceneField;
    for(const v of asList(scene[f]))rows.push(entry(v,sceneOptions(f).find(x=>x[0]===v)?.[1]||v,'',null,()=>{scene[f]=asList(scene[f]).filter(x=>x!==v);renderSceneCards();renderSceneDialog();dirty()}));break;
   }
   case 'panel':{
    const a=mangaSceneActive,v=a.field!=='preset'&&a.get();info.search='場面を検索';
    if(v)rows.push(entry(v,mangaSceneName(a.field,v),'',null,()=>{a.set('');renderMangaSceneOptions()}));
    if(!v)info.note='選択するとコマに反映';break;
   }
  }
  return info;
 }
 function polish(d,info){
  const key=d.dataset.sx;
  d.dataset.fvKind=info.icon;
  if(key==='grouped'&&adUI.active())adUI.polish(d);
  else if(d.dataset.adPane)adUI.closed(d);
  const part=key==='pose'?paSession.tab:key==='creature'?creaturePicker.field:key==='palette'?paletteContext.kind:key==='skin'?personQuickMode:'';
  if(d.dataset.sxPart!==part)d.dataset.sxPart=part;
  const tabs=key==='weapon'?simpleTabs:key==='context'?$('normalSceneTabs'):key==='creature'?$('creatureFieldTabs'):null;
  if(tabs)for(const b of tabs.children){
   const name=b.textContent.trim(),n=info.rows.filter(x=>x.section===name).length;
   b.dataset.cxCount=String(n);b.setAttribute('aria-label',name+'、'+n+'件選択中');
  }
  if(key==='pose'){
   const a=paRows(paSession.p).find(a=>a.id===paSession.active);
   const search=$('personChoiceSearch');search.classList.toggle('sxNoQuery',part==='target'&&!(a&&paTargetEnabled(a)));
  }
  if(key==='skin'||key==='grouped')$('personChoiceSearch').classList.remove('sxNoQuery');
  if(key==='palette'){
   const editing=d.classList.contains('cxEditing');
   if(editing&&d.classList.contains('sxMenuOpen'))showPatterns(false);
   if(editing)info.note='タップで色の候補を編集';
  }
  if(key==='weapon')wbText(simpleCount,'持ち方と使用動作を設定');
  if(key==='tone')for(const row of $('bdBody').querySelectorAll('.bdCandidateRow:not(.sxMarked)')){
   row.classList.add('sxMarked');const fld=row.querySelector('span');tone(row,fld?.textContent||'');
  }
 }
 function paTargetEnabled(a){return !!$('personChoiceChoices').querySelector('[data-pose-field=target]')}


 // A small two-colour drawing for each built-in scheme. No user text is used in markup.
 const svgNode=(tag,attrs)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n};
 const drawings={
  single:'',two:'M2 42Q31 28 38 3H48V48H2Z',
  mesh:'M18 4Q8 15 11 44L15 45Q11 17 20 3M25 2Q17 16 20 48H25Q22 16 26 2M29 2Q37 15 31 45H36Q41 11 29 2',
  inner:'M17 19Q23 32 33 22Q32 35 38 48H10Q17 35 17 19Z',
  streak:'M27 4Q8 13 12 43L17 46Q13 20 27 4M29 5Q16 15 19 40L21 44Q19 18 29 5',
  tips:'M4 33L11 36 14 33 21 37 26 34 33 38 37 34 46 36V52H3Z',
  split:'M24 4H47V49H24Z',
  roots:'M4 0H46V19L38 14 33 22 27 14 21 20 17 12 12 19 7 15Z'
 };
 let artSerial=0;
 function hairArt(mode,c1,c2){
  const box=node('span',undefined,'sxHairArt'),s=svgNode('svg',{viewBox:'0 0 48 48','aria-hidden':true});
  const base='M5 43C10 35 4 22 9 13C13 1 29-1 36 9C45 17 38 32 44 42L36 39 34 45 29 41 24 46 20 41 14 45 12 40Z';
  const path=(d,fill)=>svgNode('path',{d,fill});
  const a=c1||'#6577ba',b=c2||'#f0b6d3';
  const shades='M11 39Q15 33 12 24Q13 33 8 41ZM31 7Q40 21 34 41L39 40Q36 35 38 20Q37 12 31 7M24 45Q31 27 25 12Q28 31 20 41Z';
  const body=path(base,a),defs=svgNode('defs',{}),id='sxHairFill'+(++artSerial);
  s.append(defs,body);
  if(mode==='ombre'){
   const grad=svgNode('linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
   for(const [offset,color] of [['0%',a],['30%',a],['95%',b]])grad.append(svgNode('stop',{offset,'stop-color':color}));
   defs.append(grad);body.setAttribute('fill','url(#'+id+')');
  }else if(drawings[mode]){
   const clip=svgNode('clipPath',{id,clipPathUnits:'userSpaceOnUse'}),band=path(drawings[mode],b);
   clip.append(path(base,'#fff'));defs.append(clip);band.setAttribute('clip-path','url(#'+id+')');s.append(band);
  }
  const shade=path(shades,'#142444');shade.style.opacity='.29';
  const gleam=path('M11 18Q20 12 31 16L29 15 36 17 37 21 28 18 30 20Q18 18 10 23Z','#fff');gleam.style.opacity='.43';
  body.setAttribute('stroke','#c7e1fa');body.setAttribute('stroke-opacity','.42');body.setAttribute('stroke-width','1.2');
  s.append(shade,gleam);box.append(s);return box;
 }
 const nameOf=x=>x?.title||x?.textContent||'';
 const selectColor=(c,i)=>paletteItem(c.kind,paletteValue(c.p,c.kind,i));
 function clearSlot(c,index){
  if(paletteContext!==c)return;
  const {p,kind}=c;
  c.slot=index;
  if(kind==='hair'&&slThird(p)){slDropTone(p,index);c.slot=0}else if(kind==='hair'){p[index?'hairSecondary':'hairPrimary']='';if(!index)p.hairColor=''}
  else{p[index?'eyeRight':'eyeLeft']='';if(!index)p.eyeColor=''}
  c.refresh();renderColorPalette();dirty();
 }
 function showPatterns(visible){
  const d=$('colorPaletteDialog');
  d.classList.toggle('sxMenuOpen',visible);$('sxPattern')?.setAttribute('aria-expanded',String(visible));
  if(visible){
   d.classList.remove('cxExpanded');
   if(paletteContext?.sxDrawSchemes){paletteContext.sxDrawSchemes();paletteContext.sxDrawSchemes=null}
   const btn=$('colorPaletteModes').querySelector('button.active');
   if(btn)btn.scrollIntoView({block:'nearest'});
  }
 }
 function colors(c){
  const d=$('colorPaletteDialog'),hair=c.kind==='hair',modes=$('colorPaletteModes'),slots=$('colorPaletteSlots'),colors=$('colorPaletteChoices');
  const isNew=!c.sxReady;c.sxReady=true;
  const mode=paletteMode(c.p,c.kind),both=paletteVisibleSecond(c.p,c.kind),x=selectColor(c,0),y=both&&selectColor(c,1);
  const hex1=x&&paletteSwatch(x.value),hex2=y&&paletteSwatch(y.value);
  let bar=$('sxPaletteBar');
  if(!bar){
   bar=node('div',undefined,'sxBar');bar.id='sxPaletteBar';
   const search=node('input');search.type='search';search.id='sxSearch';search.autocomplete='off';search.setAttribute('aria-label','色名を検索');search.oninput=filterColors;
   bar.append(search);colors.before(bar);
   d.addEventListener('cancel',e=>{if(d.classList.contains('sxMenuOpen')){e.preventDefault();showPatterns(false);$('sxPattern')?.focus()}});
  }
  if(isNew)$('sxSearch').value='';
  let trigger=$('sxPattern');
  if(!trigger){
   trigger=control('','sxPattern',()=>showPatterns(!d.classList.contains('sxMenuOpen')));trigger.id='sxPattern';
   trigger.setAttribute('aria-controls','colorPaletteModes');modes.before(trigger)
  }
  trigger.hidden=!hair;showPatterns(false);
  if(hair){
   const buttons=[...modes.querySelectorAll('button')];const chosen=buttons.find(b=>b.classList.contains('active'));
   const name=nameOf(chosen)||'配色を選択';
   trigger.setAttribute('aria-label','髪の配色を変更、現在は'+name);
   trigger.replaceChildren(hairArt(mode,hex1,hex2),node('strong',name),node('span','配色を変更','sxChange'),cxIcon('up'));
   c.sxDrawSchemes=()=>{
    modes.replaceChildren(...buttons);
    for(const b of buttons){
     const k=b.dataset.paletteMode;
     b.replaceChildren(hairArt(k,hex1,hex2),node('span',k==='streak'?'ハイライト':nameOf(b)));
    }
    const legend=node('div',undefined,'sxModeGuide');
    legend.append(dot(node('span',x?.name||'基本の髪色'),hex1||'#6577ba'),dot(node('span',y?.name||'追加の髪色'),hex2||'#f0b6d3'));
    legend.append(node('p',x&&y?'選択した2色で配色の違いを表示しています。':'未設定の部分にはサンプル色を使っています。'));
    if(slThird(c.p))legend.append(node('p','3色の仕上がりは着せ替えで確認できます。'));modes.append(legend);
   };
  }
  const all=[...slots.querySelectorAll('.paletteSlot')];
  for(const [i,b] of all.entries()){
   const x=selectColor(c,i),weight=b.nextElementSibling?.classList.contains('paletteSlot')?null:b.nextElementSibling;
   const color=x?paletteSwatch(x.value):'',wrap=node('div',undefined,'sxSlotGroup');
   const active=i===c.slot;
   wrap.classList.toggle('sxCurrent',active);
   const swatch=node('span',undefined,'sxSample');swatch.setAttribute('aria-hidden','true');
   if(color)swatch.style.backgroundColor=color;else swatch.classList.add('sxVacant');
   if(!hair&&x)swatch.classList.add('sxIris');
   b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',b.firstChild.textContent+'、'+(x?.name||'未設定')+(active?'、編集中':''));
   b.prepend(swatch);
   b.before(wrap);wrap.append(b);
   if(weight){
    weight.classList.add('sxWeight');weight.setAttribute('aria-label',x.name+'の'+weight.textContent+'を調整');
    weight.textContent=weight.textContent.replace('強調 ','×');wrap.append(weight);
   }
  }
  slots.classList.toggle('sxDual',both);slots.classList.toggle('sfTriple',all.length===3);
  const clear=colors.querySelector('.paletteNone');
  bar.querySelector('.paletteNone')?.remove();
  clear.textContent='解除';clear.disabled=!selectColor(c,c.slot);clear.setAttribute('aria-label',all[c.slot]?.querySelector('strong')?.textContent+'を解除');
  bar.append(clear);
  for(const cell of colors.querySelectorAll('.paletteEditCell')){
   const pick=cell.firstChild;
   pick.setAttribute('aria-pressed',String(pick.classList.contains('active')));
   cell.dataset.q=pick.dataset.sxSearch;
  }
  const empty=node('p','一致する色がありません','sxNoResults');colors.append(empty);
  filterColors();
 }
 function filterColors(){
  const value=$('sxSearch').value.normalize('NFKC').trim().toLowerCase();
  const list=$('colorPaletteChoices');let hits=0;
  for(const el of list.querySelectorAll('.paletteEditCell')){
   el.hidden=!!value&&!el.dataset.q.includes(value);if(!el.hidden)hits++;
  }
  list.querySelector('.sxNoResults').hidden=!!hits;
  if(document.activeElement===$('sxSearch'))list.scrollTop=0;
 }
 const poses={
  stand:[23,6,'M23 14V28M14 25L17 15 23 14 29 15 32 25M16 43L20 28H26L31 43','M18 14H28L27 29H19Z'],
  sit:[18,7,'M18 15L19 28H33L34 42M17 17L24 23 33 23','M13 13H22L24 28H15Z','M10 31H27M12 32V43M25 32V43'],
  lie:[7,32,'M12 35H29L43 36M13 33L21 30 28 35','M12 32H28V38H12Z','M3 41H45'],
  recline:[12,18,'M14 24L23 36H32L44 37M14 25L9 36M16 25L25 28 29 32','M10 25L17 21 28 34 19 37Z','M4 41H45'],
  seiza:[24,9,'M24 15V31L34 37 15 38M23 18L27 25 33 32','M19 15H29V31H19Z'],
  agura:[24,9,'M24 16V31M10 31L16 17 24 15 32 17 38 31M17 30L7 32 28 40M31 30L41 32 20 40','M19 15H29V32H19Z'],
  kneel:[22,7,'M22 14L21 26 17 39 6 39M21 26L34 26 36 40M22 15L28 21 34 21','M18 13L27 14 25 27 16 27Z'],
  crouch:[27,13,'M24 20L14 32 30 25 23 40H31M23 21L34 27 39 36','M20 18L29 22 18 34 10 32Z'],
  'all-fours':[38,17,'M31 22H12L16 36H5M30 23L35 36H40','M12 18H31V26H12Z','M4 41H45'],
  tiptoes:[24,6,'M24 12V24L21 37 26 43M24 24L29 36 34 43M16 24L18 15 24 13 30 15 34 24','M19 13H29V26H19Z','M17 43H9m4-4v-9m-3 3 3-3 3 3']
 };
 function poseIcon(b,k){
  const a=poses[k];if(!a)return;
  const [cx,cy,path,torso,guide]=a;
  const s=svgNode('svg',{viewBox:'0 0 48 48','aria-hidden':true,'class':'sxFigure'});
  const stroke=(d,color,w)=>svgNode('path',{d,stroke:color,'stroke-linejoin':'round','stroke-width':w,'stroke-linecap':'round',fill:'none'});
  if(guide)s.append(stroke(guide,'#86a8c7',2.3));
  s.append(stroke(path,'currentColor',3.8),svgNode('path',{d:torso,fill:'currentColor'}),svgNode('circle',{cx,cy,r:4.9,fill:'#ffce91'}));
  b.prepend(s);
 }
 function poseStatus(root,d){
  const p=paSession.p,t=paSession.tab,all=paRows(p),n=all.length+asList(p.pose).length,active=all.find(a=>a.id===paSession.active);
  const count=all.filter(a=>paProblem(a,p)).length;
  const btn=paTabs.children[0],target=paTabs.children[1];btn.dataset.cxCount=String(n);
  if(count){target.dataset.cxCount=String(count);target.classList.add('sxPending')}
  const info=$('personChoiceCount');
  if(t==='target'){
   if(active)info.textContent='編集中　'+paName(active);
   if(!all.length)info.textContent='動作が未選択です';
  }
  if(t==='action'){
   const items=root.querySelectorAll('.paActionGrid button[data-pose-add]');
   const counters=new Map();for(const a of all)counters.set(a.action,1+(counters.get(a.action)||0));
   for(const b of items)if(!b.dataset.poseBase&&counters.has(b.dataset.poseAdd)){
    b.classList.add('sxUsed');b.dataset.times=String(counters.get(b.dataset.poseAdd));
   }
  }
  if(d.dataset.sxLastTab!==t){root.scrollTop=0;d.dataset.sxLastTab=t}
 }
 function emptyWeapon(root,ctx){
  const panel=node('section',undefined,'sxEmptyWeapon');panel.append(cxIcon('sxBlade'),node('strong','武器を選んでください'),node('p','選んだ武器に合わせて、持ち方と使い方を設定できます。'),control('武器を選ぶ','secondary sxChoose',ctx.selectWeapons));root.append(panel);
 }
 const hues={
  '鮮やかな色':['#fa6488','#ffc542','#15d4bf','#596aff'],'深みのある色':['#822f48','#a45947','#266369','#28345c'],
  '淡いパステルカラー':['#f4bbd2','#ffdfb7','#b2ecde','#c7cafa'],'色の高コントラスト':['#211747','#fd4860','#ffdc44','#0c4455'],
  '柔らかい色合い':['#d7a5b8','#e8ceb4','#a2cac7','#a3a9d4'],'淡い色':['#eedbea','#fbebd7','#d7f1eb','#dae5f3'],
  '高彩度':['#ff2569','#ffc800','#00deb6','#5355ff'],'低彩度':['#a28593','#bba890','#82a4a0','#828ca3'],'白黒':['#212432','#6a6e7a','#bbc2ce','#fff'],
  '暖色寄り':['#b23d51','#f58c69','#ffbe71','#fee5ac'],'寒色寄り':['#3d469a','#2580c2','#71c2de','#a9edf1'],'退色した色':['#aa9197','#c7a894','#a1b2ac','#95a6c2']
 };
 function tone(b,label){
  if(!Object.hasOwn(hues,label))return;
  const stops=hues[label].map((c,i)=>c+' '+(i*25)+'% '+(25+i*25)+'%');
  b.style.setProperty('--sx-bands','linear-gradient(110deg,'+stops.join(',')+')');b.classList.add('sxBands');
 }
 return {kind,data,scope,structured,closed,polish,colors,clearSlot,poseIcon,poseStatus,emptyWeapon,tone,weaponRows,openSpatial};
})();
