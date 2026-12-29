
// Picker UI. Keep presentation data out of the prompt, history and backup schema.
let cxView='cards',cxGlobalRecent=[];
const cxPickedSimple=new WeakMap(),cxPersonData=new WeakMap(),cxHistory=new WeakMap(),cxSessions=new WeakMap();
function cxRecentFor(picker,kind){
 if(!cxHistory.has(picker))cxHistory.set(picker,choiceUsage.recent[kind]||[]);
 return cxHistory.get(picker);
}
const cxCharacterInfo=new WeakMap();
function cxReflectChoice(k,check){
 if(k==='character'&&check?.isConnected&&choiceQuickMode!=='selected'&&!singleFields.has(k)){
  // The existing change listener refreshes the selection summary. Keep the live row and focus.
  return;
 }
 renderChoiceDialog();
}
function cxAddEditor(row){
 const x=cxCharacterInfo.get(row);
 if(!x||row.lastElementChild?.classList.contains('tiny'))return;
 const edit=cxButton('tiny',x.name+'を編集');edit.textContent='編集';
 edit.onclick=e=>{e.preventDefault();e.stopPropagation();openEditor('character',x)};
 row.append(edit);
}
function cxShape(row,name,work=''){
 const text=row.children[1],star=row.lastElementChild.classList.contains('tiny')?row.lastElementChild.previousElementSibling:row.lastElementChild;
 row.firstElementChild.setAttribute('aria-label',name);
 if(!work&&star?.tagName==='BUTTON')star.setAttribute('aria-pressed',String(star.textContent==='★'));
 if(work){
  const parts=String(name).match(/^(.+?)[（(]([^（）()]+)[）)]$/);
  const where=parts?.[2]||work;
  if(parts)text.textContent=parts[1];
  if(where&&where!=='未分類'&&!text.textContent.includes(where))text.dataset.cxWork=where;
 }else if(String(name).replace(/[ -~]{2}/g,'x').length>6||row.querySelector('.personAudienceBadge'))row.classList.add('cxWide');
 return row;
}
function cxChoiceDetail(x,k,check=null){const row=candidatePickedRow(x.name,k!=='character'?attributeCaption(globalItemContext(k,x.value),x.value):'',k==='character'?null:()=>{},()=>{}),name=row.querySelector('.pickedName'),remove=row.querySelector('.pickedRemove');remove.type='button';remove.setAttribute('aria-label',x.name+'の選択を解除');remove.onclick=()=>{if(bdLegacyToggle({...x,field:k},false)){renderChoiceDialog();return}selected[k]=selected[k].filter(id=>id!==x.id);globalItemContext(k,x.value).remove();renderChips(k);cxReflectChoice(k,check);if(k==='character')renderProfiles();dirty()};if(k!=='character'){name.type='button';name.classList.add('quiet');name.onclick=()=>{const context=globalItemContext(k,x.value);openPersonItemDetails(context,x.id,x.name,()=>{renderChips(k);renderChoiceDialog()},()=>{if(bdLegacyToggle({...x,field:k},false)){renderChoiceDialog();return}selected[k]=selected[k].filter(id=>id!==x.id);globalItemContext(k,x.value).remove();renderChips(k);renderChoiceDialog();dirty()})}}row.append(name);row.append(remove);return row;}
function cxSimpleDetail(row){
 const context=simpleContext(row),remove=()=>simpleSelect(row,false);
 return candidatePickedRow(row.name,attributeCaption(context,row.value),row.field!=='effectColor'?()=>openPersonItemDetails(context,row.id,row.name,simpleRefresh,remove):null,remove);
}
function cxSimpleAll(){
 const a=simpleActive,rows=cxPickedSimple.get(a)||ufSimpleRowsBefore(a.key).filter(simplePicked);
 const out=rows.map(r=>({section:r.section,name:r.name,key:r.field+'|'+r.id,make:()=>cxSimpleDetail(r)}));
 if(a.key==='lighting'){
  const color=selected.lighting.map(id=>item('lighting',id)).find(euColor);
  if(color)out.push({section:'光の色',name:color.name,key:color.id,make:()=>candidatePickedRow(color.name,'',null,()=>euSetLight(''))});
 }
 if(a.key==='weapon')out.push(...sxUi.weaponRows());
 return out;
}
function cxBdRemove(id,layer){
 return bdEditBackground('背景候補を解除',b=>{
  if(layer)b.layers[layer]=(b.layers[layer]||[]).filter(r=>r.id!==id);
  else b.selected=b.selected.filter(r=>r.id!==id);
 });
}
function cxBdDetail(ref,layer,name){
 const line=candidatePickedRow(name,'',null,()=>cxBdRemove(ref.id,layer));
 if(['bd-detail-airborne-petals','bd-detail-airborne-dust','bd-detail-fireflies','bd-detail-falling-leaves'].includes(ref.id)){
  line.classList.add('cxDensity');
  line.append(bdSelect('密度',[['','未指定'],['sparse','少なめ'],['normal','標準'],['dense','多め']],ref.density||'',value=>bdEditBackground('細部の密度を変更',b=>{
   const target=(layer?b.layers[layer]:b.selected)?.find(r=>r.id===ref.id);
   if(target){if(value)target.density=value;else delete target.density}
  })));
 }
 return line;
}
function cxBdAll(d){
 const {background,effects}=bdEffective(bdPanel()),rows=[];
 if(bdUI.kind==='effects'){
  for(const [id,setting] of Object.entries(effects)){
   const row=bdEffectRow(id);if(row?.group==='色調')continue;
   const name=row?.name||setting.name||'見つからない効果';
   const caption=({weak:'弱',medium:'中',strong:'強'})[setting.strength]||'';
   const open=row?()=>{d.classList.remove('cxExpanded');bdUI.tab=row.group;bdUI.filter='all';bdUI.editingEffect=id;bdRender();$('bdEffectInspector')?.scrollIntoView({block:'nearest'})}:null;
   rows.push({name,key:id,section:row?.group||'その他',make:()=>candidatePickedRow(name,caption,open,()=>bdSetEffect(id,null))});
  }
  return rows;
 }
 function add(ref,layer=''){
  const row=bdResolveRef(ref),name=row?.name||ref.name||'見つからない背景',section=layer?'風景構成':euState(row)?'状態・細部':'場所';
  rows.push({name,key:layer+'|'+ref.id,section,group:bdLayerNames[layer]||section,make:()=>cxBdDetail(ref,layer,name)});
 }
 for(const ref of background.selected)add(ref);
 for(const [layer,refs] of Object.entries(background.layers||{}))for(const ref of refs)add(ref,layer);
 return rows;
}
function cxEnabled(d){
 if(d.getRootNode()!==document)return false;
 switch(d.id){
  case 'simpleSelectionDialog':return !!simpleActive&&!(simpleActive.key==='weapon'&&simpleActive.section==='装備・動作');
  case 'personChoiceDialog':return cfPersonView()&&!activePersonPicker.customOnly;
  case 'choiceDialog':return !!activeChoiceKey;
  case 'backgroundDesignDialog':return bdUI.kind==='background'||bdUI.kind==='effects';
  default:return false;
 }
}
function cxData(d){
 if(d===simpleDialog){
  const a=simpleActive,key=a.key,palette=key==='lighting'&&euLightOpen;
  return {id:key,icon:({weatherTime:'weather',composition:'camera',lighting:'light',effect:'effect',carry:'bag',weapon:'weapon',armor:'shield'})[key],rows:cxSimpleAll(),multi:true,edit:!palette,search:palette?'光の色を検索':a.section+'を検索',tabs:simpleTabs,list:simpleList};
 }
 if(d.id==='choiceDialog'){
  const k=activeChoiceKey,rows=selected[k].map(id=>item(k,id)).filter(Boolean).map(x=>({key:x.id,name:x.name,make:()=>cxChoiceDetail(x,k)}));
  return {id:k,icon:k==='character'?'people':'finish',rows,edit:true,search:k==='character'?'キャラクター名・作品名で検索':(labels[k]||'候補')+'を検索',list:$('choiceDialogChoices')};
 }
 if(d.id==='personChoiceDialog'){
  const p=activePersonPicker,kind='person:'+p.title,options=cxPersonData.get(p)||[];
  const rows=asList(p.getValues()).map(value=>{
   const row=options.find(r=>r[0]===value)||[value,value];
   return {key:value,name:row[1],make:()=>personPickedRow(row,p,kind)};
  });
  const icon=/衣装|服|靴|ボトム|トップ|アクセサリー/.test(p.title)?'clothing':/表情|目|瞳/.test(p.title)?'face':'people';
  return {id:p.source||p.title,icon,rows,edit:!!p.source,search:cardTitle(p.title)+'を検索',list:$('personChoiceChoices')};
 }
 return {id:bdUI.kind,icon:bdUI.kind==='effects'?'effect':'scene',rows:cxBdAll(d),edit:bdUI.tab!=='presets',multi:true,tabs:d.querySelector('.bdTabs'),search:bdUI.kind==='effects'?'画面効果を検索':'背景・風景を検索',list:$('bdBody')};
}
const cxIcons={
 edit:'M4 16 16.2 3.8a2.6 2.6 0 0 1 3.7 3.7L7.6 19.8 3 21z M14 6l4 4 M13 21h8',
 up:'m6 15 6-6 6 6',ok:'m5 12 4 4L19 6',
 weather:'M4 11a4 4 0 0 1 7-4 M7 2v1 M2 5l1 1 M13 3l-1 1 M3 13h1 M8 20a4 4 0 1 1 1-7.9 5.6 5.6 0 0 1 11 1.8A3.2 3.2 0 0 1 18 20Z',
 shield:'M12 3 3 6v5q0 6 9 11 9-5 9-11V6z M12 4v16',
 bag:'M4 8h16l1 13H3z M8 10V7a4 4 0 0 1 8 0v3',
 face:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M9 10v1 M15 10v1 M9 15q3 3 6 0',
 camera:'M4 8V4h4 M16 4h4v4 M20 16v4h-4 M8 20H4v-4 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 settings:'M3 7h3m5 0h10M3 17h10m5 0h3 M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0'
};
function cxIcon(name){
 if(name?.startsWith('ad-')&&adUI.paths[name.slice(3)])return adUI.icon(name.slice(3));
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS(svg.namespaceURI,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 path.setAttribute('d',cxIcons[name]||wbIconPaths[name]||wbIconPaths.finish);svg.append(path);return svg;
}
function cxButton(cls,title){
 const b=node('button',undefined,cls);b.type='button';b.setAttribute('aria-label',title);return b;
}
function cxReset(d){
 cxSessions.delete(d);sxUi.scope(d,'');d.classList.remove('cxDeck','cxEditing','cxExpanded','cxCharacter','cxLongTitle','cxPalette','cxCompactTabs','fvOneHeading','fvVisual','fvSimple');
 d.querySelector(':scope>.selectionHead [data-cx-title]')?.removeAttribute('aria-label');
 d.querySelector(':scope>.selectionHead>.cxTitleIcon')?.remove();d.querySelector(':scope>.selectionHead>.cxEdit')?.remove();
 const summary=d.querySelector('.selectionSettings>summary');if(summary?.dataset.cxIcon){delete summary.dataset.cxIcon;summary.textContent='表示設定'}
 const foot=d.querySelector(':scope>.selectionFoot');if(!foot)return;
 foot.querySelector('.cxSummary')?.remove();foot.querySelector('.cxTray')?.remove();
 wbText(foot.querySelector('.selectionFootClose'),'閉じる');
}
// Preserve source order. An unpaired tile takes the full line before a new section or a long option.
function cxBalance(list,state){
 if(!list||!list.firstElementChild)return;
 const illustrated=!!list.closest('.fvVisual');
 if(state.illustrated===illustrated&&state.first===list.firstElementChild&&state.last===list.lastElementChild)return;
 state.illustrated=illustrated;state.first=list.firstElementChild;state.last=list.lastElementChild;
 let single=null;
 for(let el=list.firstElementChild;el;el=el.nextElementSibling){
  el.classList.remove('cxFill');
  if(!el.classList.contains('modalOption')||(el.classList.contains('cxWide')&&!(illustrated&&el.classList.contains('fvScene')))){
   if(single)single.classList.add('cxFill');single=null;
  }else{
   single=single?null:el;
  }
 }
 if(single)single.classList.add('cxFill');
}
function cxHeading(d,h,data){
 const title=h.querySelector('h2,h3'),label=title.textContent.trim();
 const sep=label.lastIndexOf('：'),main=label.slice(sep+1).replace(/を選ぶ$/,''),owner=sep<0?'':label.slice(0,sep);
 if(title.dataset.cxTitle!==main)title.dataset.cxTitle=main;if(title.dataset.cxOwner!==owner)title.dataset.cxOwner=owner;
 if(title.getAttribute('aria-label')!==label)title.setAttribute('aria-label',label);
 d.classList.toggle('cxLongTitle',main.length>=8);
 d.classList.toggle('cxPalette',data.id==='lighting'&&euLightOpen);
 d.classList.toggle('cxCompactTabs',data.tabs?.children?.length>3);

 let icon=h.querySelector('.cxTitleIcon');
 if(!icon){icon=node('span',undefined,'cxTitleIcon');h.prepend(icon)}
 if(icon.dataset.icon!==data.icon){icon.dataset.icon=data.icon;icon.replaceChildren(cxIcon(data.icon))}
 const settings=h.querySelector('.selectionSettings'),summary=settings?.querySelector('summary');
 if(summary&&!summary.dataset.cxIcon){
  summary.dataset.cxIcon='1';summary.setAttribute('title','表示設定');summary.setAttribute('aria-label','表示設定');
  summary.replaceChildren(cxIcon('settings'));
 }
 let edit=h.querySelector('.cxEdit');
 if(!edit){
  edit=cxButton('cxEdit','候補編集');edit.append(cxIcon('edit'),node('span','候補編集'));
  edit.onclick=()=>{
   d.classList.remove('cxExpanded');d.classList.toggle('cxEditing');
   if(d.classList.contains('cxCharacter')&&d.classList.contains('cxEditing'))for(const row of $('choiceDialogChoices').children)cxAddEditor(row);
   cxRefresh(d,h,d.querySelector('.selectionFoot'));
  };
  h.insertBefore(edit,settings||h.querySelector('[data-selection-close]'));
 }
 edit.hidden=!data.edit;
 if(!data.edit)d.classList.remove('cxEditing');
 const on=d.classList.contains('cxEditing');
 edit.setAttribute('aria-pressed',String(on));wbText(edit.lastElementChild,on?'編集終了':'候補編集');
 edit.title=on?'編集を終了':'候補の編集ボタンを表示';
 const search=d.querySelector('input[type=search]');
 if(search&&search.placeholder!==data.search)search.placeholder=data.search;
 if(data.tabs){
  for(const tab of data.tabs.querySelectorAll('button[role=tab]')){
   const title=tab.textContent.trim();if(tab.dataset.bdTab==='presets')continue;
   const count=data.rows.filter(x=>x.section===title).length;
   tab.dataset.cxCount=String(count);tab.setAttribute('aria-label',title+'、'+count+'件選択中');
  }
 }
}
function cxBuildFoot(d,foot){
 const summary=cxButton('cxSummary','選択内容を確認'),tray=node('section',undefined,'cxTray');
 tray.id=d.id+'SelectionTray';tray.setAttribute('aria-label','選択中の項目');summary.setAttribute('aria-controls',tray.id);
 const copy=node('span',undefined,'cxCopy');copy.append(node('strong'),node('span'));
 summary.append(node('span',undefined,'cxNumber'),copy,cxIcon('up'));
 summary.onclick=()=>{
  d.classList.toggle('cxExpanded');cxRefresh(d,d.querySelector('.selectionHead'),foot);
 };
 foot.prepend(tray,summary);wbText(foot.querySelector('.selectionFootClose'),'完了');
}
function cxDrawTray(tray,data){
 const old=tray.scrollTop,frag=document.createDocumentFragment(),groups=new Map();
 for(const row of data.rows){
  const section=row.group||row.section||'';
  if(!groups.has(section))groups.set(section,[]);
  groups.get(section).push(row.make());
 }
 let details=false;
 for(const [name,items] of groups){
  if(name)frag.append(node('h4',name));
  for(const item of items){
   if(item.querySelector('button.pickedName'))details=true;
   frag.append(item);
  }
 }
 if(data.help)frag.prepend(node('p',data.help,'cxHelp'));else if(details&&!data.noHelp)frag.prepend(node('p',data.id==='effects'?'項目名をタップして効果を調整':'項目名をタップして強調度などを調整','cxHelp'));
 tray.replaceChildren(frag);tray.scrollTop=old;
}
function cxRefresh(d,h,foot){
 const special=sxUi.kind(d);
 if((!special&&!cxEnabled(d))||!h||!foot){if(d.classList.contains('cxDeck'))cxReset(d);return}
 sxUi.scope(d,special);const data=special?sxUi.data(d,special):cxData(d),n=data.rows.length;
 d.classList.add('cxDeck');d.classList.toggle('cxCharacter',data.id==='character');
 let state=cxSessions.get(d);
 if(!state||state.id!==data.id){
  state={id:data.id,signature:null};cxSessions.set(d,state);
  d.classList.remove('cxEditing','cxExpanded');
 }
 if(data.id!=='character')cxBalance(data.list,state);if(!special)fvUi.prepare(d,data,state);if(d.id==='personChoiceDialog')slVisual.paintRows(d);
 if(data.id!=='character'||state.head!==h||state.editing!==d.classList.contains('cxEditing')){
  cxHeading(d,h,data);if(special)sxUi.polish(d,data);state.head=h;state.editing=d.classList.contains('cxEditing');
 }
 if(!foot.querySelector('.cxSummary'))cxBuildFoot(d,foot);
 const btn=foot.querySelector('.cxSummary'),tray=foot.querySelector('.cxTray');
 if(!n)d.classList.remove('cxExpanded');
 const open=d.classList.contains('cxExpanded');
 const title=data.title||(n?(data.multi?'選択中（全タブ）':'選択中の項目'):'未選択');
 const names=data.rows.map(r=>r.name).join('、');
 wbText(btn.firstElementChild,String(n));
 wbText(btn.querySelector('strong'),open?'選択一覧を閉じる':title);
 wbText(btn.querySelector('.cxCopy>span'),data.note||(n?names:'候補をタップして選択'));
 btn.disabled=!n;btn.setAttribute('aria-expanded',String(open));
 btn.setAttribute('aria-label',n?title+' '+n+'件、'+names+'。'+(open?'一覧を閉じる':'選択内容を確認'):title);
 tray.hidden=!open;
 if(open){
  const sig=JSON.stringify(data.rows.map(r=>[r.key,r.name,r.group,r.extra]));
  if(state.signature!==sig||state.tray!==tray||!tray.childElementCount){
   cxDrawTray(tray,data);state.signature=sig;state.tray=tray;
  }
 }else state.signature=null;
}
// Native info editors are modal. Refresh displayed strengths after they close.
document.addEventListener('close',()=>{
 for(const d of selectionUIOpen)if(d.open&&d.classList.contains('cxExpanded')){
  const st=cxSessions.get(d);if(st)st.signature=null;
  cxRefresh(d,d.querySelector('.selectionHead'),d.querySelector('.selectionFoot'));
 }
},true);
document.addEventListener('pointerdown',e=>{
 const d=e.target.closest?.('.cxDeck.cxExpanded');
 if(d&&!e.target.closest('.selectionFoot')){d.classList.remove('cxExpanded');cxRefresh(d,d.querySelector('.selectionHead'),d.querySelector('.selectionFoot'))}
},true);
