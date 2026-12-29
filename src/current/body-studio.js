
bpUI=(()=>{
'use strict';

// Only the new, structured marks have extra storage. Body traits stay in their native fields.
const specs=[
 ['shape','体格・体型','身長、体つき','M7 4v16m-3-3 3 3 3-3M4 7l3-3 3 3M14 4h6v16h-6zm3 4h3m-3 4h3m-3 4h3'],
 ['skin','肌・体表','肌色、鱗、模様','M12 2C9 6 5 10 5 14a7 7 0 0 0 14 0c0-4-4-8-7-12ZM9 14q0 3 3 3'],
 ['horn','耳・角・牙','獣耳、角、爪','M4 10 3 3l6 4q3-1 6 0l6-4-1 7q5 11-8 11T4 10Zm4 3v1m8-1v1m-5 3h2'],
 ['wing','翼・尻尾','羽根、尾の形','M4 20Q5 7 21 3q0 7-4 9l-5 1 4 1q-2 4-9 4m-4 3 11-11'],
 ['limb','四肢・特殊部位','獣脚、触手','M6 20c-3-3-4-9 0-8l2 2V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v6q0 8-7 8-5 0-7-2Z'],
 ['aura','超常・特殊能力','光輪、属性翼','M9 4Q9 12 2 13q7 1 7 9 1-8 8-9-7-1-8-9Zm9-2v7m-3-4h6'],
 ['hurt','傷・負傷','傷、あざ、手当','M3 15 15 3q2-2 4 0l2 2q2 2 0 4L9 21q-2 2-4 0l-2-2q-2-2 0-4ZM8 10l6 6M11 7l6 6M6 16l.1.1M18 8l.1.1'],
 ['soil','汚れ・衣服破損','泥、濡れ、破れ','M8 3 2 6v6h4v9h12v-9h4V6l-6-3q-4 6-8 0Zm5 8-2 3 3 1-3 3'],
 ['aid','義肢・補助具','義手、眼帯','M8 3h8l-1 7H9ZM9 15h6v3l5 2v1H8v-6zm6-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'],
 ['ghost','ホラー・怪異','変化、試着','M4 21V10a8 8 0 1 1 16 0v11l-4-3-4 3-4-3ZM9 10v1m6-1v1m-5 4q2-2 4 0']
];
const paths=Object.fromEntries(specs.map(([k,,,d])=>[k,d]));
Object.assign(paths,{back:'M15 5l-7 7 7 7',more:'m9 5 7 7-7 7',x:'M6 6l12 12M18 6 6 18',ok:'m5 12 5 5L20 6',plus:'M12 4v16M4 12h16',map:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM3 10h18m-9 0v6m-4 6 4-6 4 6',cards:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',check:'M19 11v9H4V4h10M9 11l3 3 9-10',compare:'M3 4h18v16H3ZM12 3v18',alert:'M12 3 2 20h20ZM12 9v4m0 3v.1',copy:'M9 9h12v12H9ZM15 6V3H3v12h3',del:'M4 6h16m-14 0 1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',turn:'M4 11a8 8 0 1 1 2 7M4 4v7h7',edit:'m4 16 12-12 4 4-12 12-5 1ZM14 6l4 4'});
const title=k=>specs.find(r=>r[0]===k)?.[1]||k;
const E=(tag,cls='',t='')=>{let a=document.createElement(tag);if(cls)a.className=cls;if(t!==''&&t!=null)a.textContent=t;return a};
const D=(cls,...els)=>{const a=E('div',cls);a.append(...els.filter(Boolean));return a};
const B=(t,fn,c='',name='')=>{const b=E('button',c,t);b.type='button';b.onclick=fn;if(name)b.setAttribute('aria-label',name);return b};
const ico=k=>{const a=E('span','bpI');a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="'+paths[k]+'"/></svg>';return a};
const ib=(k,name,fn,c='bpMini')=>{const b=B('',fn,c,name);b.append(ico(k));return b};
const withI=(k,t,fn,c='')=>{const b=B(t,fn,c);b.prepend(ico(k));return b};
const hint=t=>E('p','bpHint',t),head=t=>E('h3','bpSection',t);
const on=(b,yes)=>{b.setAttribute('aria-pressed',String(!!yes));return b};
const bar=(choices,value,fn,css='bpSeg')=>{const row=D(css);for(const [k,t,i] of choices){const b=on(B(t,()=>fn(k)),value===k);if(i)b.prepend(ico(i));b.dataset.opt=k;row.append(b)}return row};
const label=(a,k)=>a.find(r=>r[0]===k)?.[1]||'';
const as=a=>asList(a).filter(Boolean),clean=v=>String(v??'').normalize('NFKC').trim().toLowerCase();
const P=id=>profiles[id],refOf=id=>'person:'+id,actorName=id=>allPeople().find(x=>x.id===id)?.name||'人物';
const profile=id=>Array.from($('profiles').children).find(p=>p.dataset.personId===id);
const valid=id=>id===personKey&&P(id)&&profile(id);
const get=k=>document.getElementById(k);
const confirmLeave=()=>window.confirm('編集途中の内容を破棄しますか？');
let sheet,body,foot,backTo=null,abandon=null,origin=null,holder='',pendingPaint=false;
function dismiss(force=false){
 if(!force&&abandon&&!abandon()&&!confirmLeave())return false;
 if(sheet?.open)sheet.close();abandon=backTo=null;
 if(origin?.isConnected)origin.focus({preventScroll:true});queue();return true
}
function back(){if(sheet?.dataset.screen!=='compare'&&abandon&&!abandon()&&!confirmLeave())return;abandon=null;if(backTo)backTo();else dismiss(true)}
function page(id,t,ret=null,style=''){
 if(!sheet){sheet=E('dialog','bpUI');sheet.id='bpSheet';sheet.setAttribute('aria-labelledby','bpTitle');document.body.append(sheet);sheet.oncancel=e=>{e.preventDefault();back()}}
 if(!sheet.open)origin=document.activeElement;
 holder=id;backTo=ret;abandon=null;
 sheet.dataset.screen=style;
 const n=E('h2','',t);n.id='bpTitle';
 const close=ib('x','閉じる',()=>dismiss()),info=D('bpTitle',E('small','',actorName(id)),n);
 const h=D('bpHead',ret&&ib('back','前に戻る',back),info,close);
 body=D('bpBody');foot=D('bpFoot');
 sheet.replaceChildren(h,body,foot);
 if(!sheet.open)sheet.showModal();close.focus({preventScroll:true});
 return body
}
function feedback(msg){
 let x=sheet?.open&&sheet.querySelector('.bpNotice');
 if(!x){if(!sheet?.open){toast(msg);return}x=E('div','bpNotice');x.setAttribute('role','status');sheet.append(x)}
 x.textContent=msg;clearTimeout(x.timer);x.timer=setTimeout(()=>x.remove(),2550)
}
function touch(id,what,go,render=false){
 if(!valid(id)){dismiss(true);toast('人物が変わりました。もう一度開いてください');return false}
 saveUndo(what);go();if(render)renderProfiles();dirty();show();return true
}
function queue(){if(pendingPaint||personGroup!=='features')return;pendingPaint=true;queueMicrotask(()=>{pendingPaint=false;show()})}
function pill(t,open,del,muted=false){
 const x=D('bpPill'+(muted?' bpMuted':''));
 x.append(B(t,open,'bpPillOpen',t+'を編集'));if(del)x.append(ib('x',t+'を解除',del,'bpPillRemove'));return x
}
function switchTo(id,k,go){if(sheet?.open&&!dismiss())return;if(valid(id))go()}
function rawLaunch(id,k){
 const p=profile(id),el=k==='shape'?p?.querySelector('[data-picker-source="catalog:body"]'):k==='skin'?p?.querySelector('.skinCard'):p?.querySelector('[data-person-feature="'+k+'"]');
 return el?.querySelector('.personLaunch')
}
function advanced(id,k){
 if(!valid(id))return;
 switchTo(id,k,()=>{if(k==='ghost')hnOpenActor(refOf(id));else rawLaunch(id,k)?.click()})
}
function groupOf(tab,v,damage=false){
 if(damage){
  if(/汚れ|破損/.test(tab)||/mud|dirt|dust|torn|stained/.test(v))return 'soil';
  if(/欠損|切断|処置|包帯/.test(tab)||/missing|prosthetic|eyepatch|bandage/.test(v))return 'aid';
  return 'hurt'
 }
 if(/超常|効果/.test(tab))return 'aura';
 if(/皮膚|鱗/.test(tab))return 'skin';
 if(/尻尾|翼/.test(tab))return 'wing';
 if(/四肢|特殊部位/.test(tab))return 'limb';
 return 'horn'
}
function sourceRows(id,only=false){
 const root=profile(id),rows=[],seen=new Set();if(!root)return rows;
 function collect(api,k,tab,desc,box){
  if(!api)return;
  const field=api.source?.split(':')[1];if(!field)return;
  const vals=as(api.getValues()),selected=new Set(vals);
  if(only&&!vals.length)return;
  const opts=new Map(api.options.map(r=>[r[0],r]));
  for(const v of (only?vals:[...new Set([...opts.keys(),...vals])])){
   if(!v)continue;
   const [,name,g]=opts.get(v)||[v,personOptionEdits[api.source+'|'+v]?.name||v,tab];
   const key=api.source+'|'+v;
   if(seen.has(key))continue;seen.add(key);
   const raw=api.source.startsWith('catalog:')?item(field,v)?.value||v:v;
   const tag=k==='skin'&&field==='skinColor'?'肌色':k==='skin'&&field==='skin'?'肌の状態':tab||g||'その他';
   const cat=k||groupOf(tag,raw,field==='damage');
   const kind='person:'+desc;
   rows.push({k:cat,tab:tag,name,v,raw,key,kind,api,field,checked:selected.has(v),box,source:api.source})
  }
 }
 for(const f of ['bodyFeatures','damage']){
  const card=root.querySelector('[data-person-feature="'+f+'"]');
  for(const t of card?.bpEntries?.()||[])collect(t.box.pickerApi,'',t.tab,t.title,t)
 }
 for(const [sel,k,desc]of [['catalog:body','shape','体型（個別）'],['detail:skinColor','skin','肌の色'],['detail:skin','skin','肌の状態']]){
  const a=root.querySelector('[data-picker-source="'+sel+'"]');if(a)collect(a.pickerApi,k,'',a.dataset.pickerTitle||desc)
 }
 return rows
}
function changeNative(id,r,yes){
 if(!valid(id))return;
 const vals=as(r.api.getValues());
 const next=!yes?vals.filter(v=>v!==r.v):r.field==='skinColor'?[r.v]:[...new Set([...vals,r.v])];
 const applied=touch(id,(yes?'追加　':'解除　')+r.name,()=>{
  r.api.setValues(next);r.api.refresh();r.box?.refreshCard?.();if(yes)usageRemember(r.kind,r.v)
 });
 if(applied&&r.api.source==='detail:skin')profile(id)?.querySelector('[data-person-feature="bodyFeatures"]')?.refresh?.();
 return applied
}



let lastId='',display='cards',region='face',rear=false,showAll=false;
function labelsFor(id,rows){
 const data=Object.fromEntries(specs.map(([k])=>[k,[]]));
 for(const r of rows) data[r.k].push({name:r.name,open:()=>pick(id,r.k,r.tab),del:()=>changeNative(id,r,false),raw:r.raw,r});
 marks(P(id)).forEach((m,i)=>data[m.cat].push({name:caption(m),open:()=>markEdit(session(id),m.cat,i),del:()=>removeAt(session(id),i),m}));
 const a=current(id);
 if(a)for(const [key,f] of Object.entries(a.features)){
  if(!f.enabled)continue;
  const h=hFeature(key);data.ghost.push({name:h?.label||key,raw:h?.tag||'',hid:key,muted:a.state==='normal',open:()=>ghost(id,'features',h?.group),del:()=>removeFeature(id,key)})
 }
 return data
}
function show(force=false){
 if(personGroup!=='features'||!window.appReady||!valid(personKey))return;
 const id=personKey,host=profile(id).querySelector('.uFeatureGroup');if(!host)return;
 const sig=JSON.stringify([P(id),current(id),display,region,rear,showAll,actorName(id)]);
 let area=host.querySelector('.bpDesk');if(!force&&area&&area.bpSig===sig)return;
 if(id!==lastId){lastId=id;display='cards';region='face';rear=false;showAll=false;return show(true)}
 if(!area){area=D('bpDesk bpUI');host.classList.add('bpMounted');host.prepend(area)}
 area.bpSig=sig;
 const rows=sourceRows(id,true),data=labelsFor(id,rows),a=current(id),issues=warnings(id,rows);
 const change=v=>{display=v;show(true);area.scrollIntoView({block:'start',behavior:'smooth'})};
 const count=Object.values(data).flat().length;
 const nav=bar([['cards','カード','cards'],['map','人体マップ','map']],display,change);
 const reviewBtn=withI(issues.length?'alert':'check',issues.length?'確認 '+issues.length:'選択 '+count,()=>review(id),issues.length?'bpWarn':'bpSoft');reviewBtn.dataset.review='1';
 area.replaceChildren(D('bpNav',nav,reviewBtn));
 if(issues.length){
  const msg=B('',()=>review(id),'bpStrip');msg.append(E('span','',issues[0].msg),ico('more'));area.append(msg)
 }
 if(display==='map')area.append(regionMap(id,data));
 else {
  const grid=D('bpGrid');
  for(const [k,name,desc]of specs){
   const choices=data[k],card=D('bpCard'),t=B('',()=>openKey(id,k),'bpLaunch',name);card.dataset.category=k;t.dataset.open=k;
   const info=D('bpCap',E('strong','',name));
   const n=choices.length;
   if(k==='ghost')info.append(E('small','',summary(a)));
   else if(!n)info.append(E('small','',desc));
   t.append(D('bpBadge',ico(k)),info,n?E('span','bpN',n):ico('more'));
   card.append(t);
   if(n){
    card.classList.add('bpHas');
    const tags=D('bpTags');
    for(const label of choices.slice(0,2))tags.append(pill(label.name,label.open,label.del,label.muted));
    if(n>2)tags.append(B('ほか '+(n-2)+'件',()=>review(id,k),'bpExtra'));
    card.append(tags)
   }
   grid.append(card)
  }
  area.append(grid)
 }
 const preview=withI('compare','変化を比較',()=>comparison(id),'bpSoft');
 area.append(D('bpNav bpLast',preview,withI('map','着せ替えで見る',()=>$('slLaunch').click(),'bpSoft')));
 if(a&&data.ghost.length)area.append(switchState(id,a));
}
function openKey(id,k,tab='',zone=''){
 if(k==='ghost')return ghost(id);
 if(k==='hurt'||k==='soil')return markList(session(id),k,zone);
 return pick(id,k,tab,null,zone)
}
function review(id,key=''){
 page(id,'身体の設定を確認',null,'review');
 const all=sourceRows(id,true),data=labelsFor(id,all),issues=warnings(id,all);
 if(issues.length)issueList(id,body,issues,()=>review(id,key));
 const groups=specs.filter(([k])=>data[k].length);
 if(!groups.length)body.append(hint('身体の特徴はまだ選択されていません。カードか人体マップから追加できます。'));
 for(const [k,t]of groups.sort(([a],[b])=>Number(b===key)-Number(a===key))){
  body.append(head(t+(k==='ghost'?'　'+summary(current(id)):'')));
  const list=D('bpList');
  for(const row of data[k]){
   const line=D('bpLine',B(row.name+(row.muted?'（通常時は非表示）':''),row.open,'bpText'),ib('x',row.name+'を解除',()=>{
    if(row.hid){removeFeature(id,row.hid,()=>review(id,key));return}
    let top=body.scrollTop;row.del();review(id,key);body.scrollTop=top
   }));list.append(line)
  }
  body.append(list)
 }
 foot.append(B('閉じる',()=>dismiss(),'bpMain'))
}
function portrait(host,id,a,z=1){try{slVisual.portrait(host,id,a,z)}catch(e){console.warn('外見の確認',e);host.textContent='見本を表示できません'}}
function comparison(id,a=null,ret=null){
 if(!available(id))return ghost(id);
 const stored=current(id),alt=hCopy(a||stored||hBlankActor(refOf(id))),base=hCopy(alt);base.state='normal';
 if(alt.state==='normal')alt.state='partial';
 page(id,'通常と怪異化を比較',ret,'compare');
 const sides=D('bpTwins'),left=D('bpFig'),right=D('bpFig');
 const draw=z=>{portrait(left,id,base,z);portrait(right,id,alt,z)};
 for(const [t,el]of [['通常',left],[alt.state==='partial'?'部分怪異':'完全怪異',right]])sides.append(D('bpSide',E('strong','',t),el));
 const change=z=>{zoom.replaceWith(zoom=bar(opts,z,change));draw(z)};
 const opts=[[1,'全身'],[3,'上半身'],[2,'顔アップ']];let zoom=bar(opts,1,change);
 body.append(zoom,sides);
 draw(1);
 const result=resolve(id,alt);
 const labels=result.tokens.map(t=>hFeature(t.featureId)?.label||t.tag);
 body.append(head('怪異化で加わる特徴'),hint(labels.join(' ・ ')||'反映できる怪異特徴がありません。'));
 if(result.removals.length)body.append(hint('変化中のみ外す特徴　'+hSources(refOf(id)).filter(s=>result.removals.includes(s.sourceRef)).map(s=>s.value).join('、')));
 for(const t of [...result.reasons,...result.conflicts])body.append(E('p','bpAlert',jp(t)));
 body.append(hint('着せ替え用の見本です。未指定の部分には見本を使い、特殊な形状や傷は記号で表します。背面は人体マップで確認できます。'));
 if(a)foot.append(B('編集に戻る',back,'bpMain'));
 else if(labels.length||result.removals.length){
  const action=v=>{const n=hCopy(stored||alt);n.state=v;applyGhost(id,n,()=>dismiss(true))};
  foot.append(B('通常にする',()=>action('normal'),'bpSoft'),B('怪異化する',()=>action(alt.state),'bpMain'))
 }else foot.append(B('怪異を設定',()=>ghost(id),'bpMain'))
}


function overview(section,person,row,jump,forOwner){
 const id=person.id;
 const open=()=>{jump(person,'features');review(id)};
 const entries=marks(P(id)).map((m,i)=>({
  label:caption(m),caption:desc(m),
  remove:()=>forOwner(person,'features',()=>removeAt(session(id),i)),
  open:()=>{jump(person,'features');markEdit(session(id),m.cat,i)}
 }));
 row(section,'部位別の傷・汚れ',entries,open)
}



// Compact chooser. The native catalogue is still the editor for tags, weights and custom entries.
function subGroup(r){
 if(r.k==='horn'){
  if(/角/.test(r.name))return '角';
  if(/耳/.test(r.name))return '耳';
  return /爪|肉球/.test(r.name)?'爪・肉球':'牙'
 }
 if(r.k==='aid'){
  if(/義(手|足|眼)/.test(r.name))return '義肢・義眼';
  if(/包帯|眼帯/.test(r.name))return '眼帯・包帯';
  return '欠損・その他'
 }
 if(r.k==='skin'&&r.tab==='肌の状態')return '肌の状態';
 return r.tab
}
function pick(id,k,initial='',ret=null,zone=''){
 const legacy=['hurt','soil','aid'].includes(k)?'damage':'bodyFeatures';
 const key=k==='shape'||k==='skin'?k:legacy;
 const all=sourceRows(id).filter(r=>r.k===k);
 if(!all.length)return advanced(id,key);
 const groups=[...new Set(all.map(subGroup))],exclusive=r=>!!characterCandidateOwners(r.source,r.v);
 const hasExclusive=all.some(r=>exclusive(r)&&!maIsHidden(r.source,r.v));
 if(k==='skin')groups.sort((a,b)=>(['肌色','肌の状態'].indexOf(a)+3)%3-(['肌色','肌の状態'].indexOf(b)+3)%3);
 const preferred=r=>{
  if(!zone)return false;
  const z=zoneFor({raw:r.raw,name:r.name}),[side,part]=splitZone(zone),[other,at]=splitZone(z);
  if(side&&other&&side!==other)return false;
  return at===part||part==='hand'&&at==='arm'||part==='foot'&&at==='leg'||part==='arm'&&at==='hand'||part==='leg'&&at==='foot'
 };
 const near=zone&&all.some(preferred)&&!all.every(preferred);
 let group=near?'near':groups.includes(initial)?initial:'',mode='all';
 page(id,title(k),ret,'traits');
 const search=E('input','bpSearch');search.type='search';search.placeholder='候補を検索　日本語・英語';search.setAttribute('aria-label','候補を検索');
 const filters=D('bpPickerTools'),box=D('bpOptions'),count=E('small');
 const picked=D('bpPicked');
 function toggle(r){
  if(changeNative(id,r,!r.checked))draw(false)
 }
 const draw=(reset=false)=>{
  const top=body.scrollTop;
  const rows=sourceRows(id).filter(r=>r.k===k),sel=rows.filter(r=>r.checked);
  const q=clean(search.value);
  const active=rows.sort((a,b)=>groups.indexOf(subGroup(a))-groups.indexOf(subGroup(b))).filter(r=>{
   if(!r.checked&&maIsHidden(r.source,r.v))return false;
   if(q&&!clean(r.name+' '+r.raw+' '+r.tab).includes(q))return false;
   if(mode==='sel')return r.checked;
   if(mode==='star')return usageFavorite(r.kind,r.v);
   if(mode==='char')return exclusive(r);
   if(!q&&group&&!(group==='near'?preferred(r):subGroup(r)===group))return false;
   return r.checked||personManualCandidateAllowed(r.source,r.v,r.name,q,false,r.kind,r.api)
  });
  const change=t=>{mode=t;draw(true)};
  filters.replaceChildren(bar([['all','すべて'],['sel','選択中 '+sel.length],['star',hasExclusive?'お気に入り':'★ お気に入り'],...(hasExclusive?[['char','キャラ固有']]:[])],mode,change));
  if(mode==='all'&&(near||groups.length>1)&&!q)filters.append(bar([...(near?[['near',zoneName(zone)+'に関連']]:[]),['','全分類'],...groups.map(v=>[v,v])],group,t=>{group=t;draw(true)},'bpFilters'));
  picked.replaceChildren(...sel.map(r=>pill(r.name,()=>{group=subGroup(r);mode='all';search.value='';draw(true)},()=>toggle(r))));
  count.textContent=sel.length+'件選択';
  box.replaceChildren();
  let prev='';
  for(const r of active){
   const family=subGroup(r);
   if(family!==prev&&(!group||mode!=='all'||q)){box.append(head(family));prev=family}
   const choice=on(B('',()=>toggle(r),'bpChoice',r.name),r.checked);choice.dataset.trait=r.v;
   const glyph=E('span','bpGlyph');
   if(r.field==='skinColor'){glyph.classList.add('bpTone');glyph.style.background=spSwatch(r.v)}
   else glyph.innerHTML=sample(k,r.raw,r.name);
   const words=D('bpName',E('span','',r.name));
   if(r.field==='effect'||r.field==='accessory'||r.field==='head')words.append(E('small','',r.field==='effect'?'場面効果':'衣装・装飾'));
   choice.append(glyph,words);
   if(r.checked)choice.append(ico('ok'));
   const marked=usageFavorite(r.kind,r.v);
   const fav=on(B(marked?'★':'☆',()=>{toggleUsageFavorite(r.kind,r.v);draw()},'bpStar',r.name+'のお気に入り'),marked);
   box.append(D('bpChoiceWrap',choice,fav))
  }
  if(!active.length)box.append(hint(mode==='star'?'☆でお気に入りに追加できます。':'この条件に合う候補がありません。'));
  body.scrollTop=reset?0:top;
 };
 body.append(search,filters,picked,box);search.oninput=()=>draw(true);
 const edit=B('候補編集・詳細',()=>{
  let target=key;
  if(k==='skin'&&group&&group!=='肌の状態'&&group!=='肌色')target='bodyFeatures';
  advanced(id,target)
 },'bpSoft');
 foot.append(edit,B('完了',back,'bpMain'));foot.lastChild.prepend(count);draw(true)
}



const sites=[
 ['face','顔','face'],['head','頭','head'],['cheek','頬','cheek'],['forehead','額','forehead'],['neck','首','neck'],
 ['arm','腕','arm'],['shoulder','肩','shoulder'],['elbow','肘','elbow'],['hand','手','hand'],['torso','胴体','torso'],
 ['back','背中','back'],['waist','腰','waist'],['leg','脚','leg'],['knee','膝','knee'],['foot','足','foot'],['skin','肌全体','skin'],
 ['hair','髪','hair'],['upper','上の服','top'],['lower','下の服','bottoms'],['feet','靴','shoes'],['wear','衣装全体','clothing']
];
const lateral=new Set(['cheek','arm','shoulder','elbow','hand','leg','knee','foot']);
const cloth=k=>['upper','lower','feet','wear'].includes(k);
const amounts=[['light','軽度','minor'],['mid','中度','moderate'],['high','重度','severe']];
const stages=[['','指定なし',''],['new','新しい傷','fresh'],['heal','治りかけ','healing'],['old','古い傷','old']];
const care=[['','なし',''],['wrap','包帯','a bandage'],['patch','絆創膏','an adhesive bandage'],['pad','ガーゼ','a gauze dressing']];
const severity=[['light','わずか','slight'],['mid','部分的','partial'],['high','広範囲','extensive']];
const types={
 hurt:[['scrape','擦り傷','abrasion'],['cut','切り傷','cut'],['bruise','あざ','bruise'],['scratch','ひっかき傷','scratch'],['burn','やけど','burn mark'],['scar','傷跡','scar']],
 soil:[['mud','泥','mud stains'],['sand','砂','sand'],['dust','ほこり','dust'],['wet','水濡れ','wet patches'],['ash','すす','soot'],['crease','しわ','wrinkles'],['fray','ほつれ','fraying'],['tear','破れ','tears'],['singe','焦げ','scorch marks']]
};
const wearOnly=m=>['crease','fray','tear','singe'].includes(m.type);
const validMark=m=>m&&['hurt','soil'].includes(m.cat)&&!!label(types[m.cat],m.type)&&!!label(sites,m.site)&&!!label(amounts,m.level)&&['','left','right'].includes(m.side)&&!!label(stages,m.stage)&&!!label(care,m.care);
const marks=p=>Array.isArray(p?.bfMarks)?p.bfMarks.filter(validMark):[];
const nameAt=m=>(lateral.has(m.site)?({left:'左',right:'右'}[m.side]||''):'')+label(sites,m.site);
const caption=m=>nameAt(m)+'の'+label(types[m.cat],m.type);
const desc=m=>[label(m.cat==='hurt'?amounts:severity,m.level),m.stage&&label(stages,m.stage),m.care&&label(care,m.care),m.target&&detailLabel(m.site,m.target)].filter(Boolean).join(' ・ ');
const resolveWord=(a,k)=>a.find(v=>v[0]===k)?.[2]||'';
function outfitValues(p,field){
 if(!['upper','lower','feet'].includes(field))return [];
 const a=as(p?.detail?.[field]);
 if(a.length)return a;
 const inherited=inheritedOutfitParts(p||{})?.[field];
 return inherited?[outfitDetailValue(field,inherited)]:[]
}
function phrase(m,p){
 const injury=m.cat==='hurt',side=lateral.has(m.site)&&m.side?m.side+' ':'';
 let target=side+resolveWord(sites,m.site);
 if(!injury&&m.target&&outfitValues(p,m.site).includes(m.target))target=personOutputValue('detail:'+m.site,m.target);
 const state=injury?resolveWord(stages,m.stage):'',treatment=injury?resolveWord(care,m.care):'';
 return [resolveWord(injury?amounts:severity,m.level),state,resolveWord(types[m.cat],m.type)].filter(Boolean).join(' ')+' on '+target+(treatment?' covered with '+treatment:'')
}
function words(p){return [...new Set(marks(p).map(m=>phrase(m,p)))]}
function session(id,index=null,commit=null){
 const panel=index==null?null:mangaState.panels[index],profile=P(id);
 const list=()=>panel?mangaDamageState(id,index).marks:marks(profile);
 return {id,panel,index,list,write(items,tag){
   if(P(id)!==profile||(!panel&&!valid(id))||(panel&&panel!==mangaState.panels[index])){feedback('設定が変わりました。開き直してください');return false}
   if(panel){const next=mangaDamageState(id,index);next.marks=items;saveUndo(tag);commit(next);return true}
   return touch(id,tag,()=>{if(items.length)profile.bfMarks=items;else delete profile.bfMarks})
 }}
}
function panel(id,index,commit){markList(session(id,index,commit),'hurt')}
function removeAt(s,i,then){
 const out=s.list().slice();if(!out[i])return;
 const was=out.splice(i,1)[0];if(s.write(out,'解除　'+caption(was)))then?.()
}
function markList(s,cat,zone=''){
 const {id}=s;
 page(id,s.panel?'部位別の設定　コマ'+(s.index+1):title(cat),null,'list');
 const draw=()=>markList(s,cat,zone);
 if(s.panel)body.append(bar([['hurt','傷・負傷'],['soil','汚れ・衣服']],cat,k=>markList(s,k)),hint('編集すると、このコマから上書きします。次の指定までは後のコマに引き継がれます。'));
 const rows=s.list().map((m,i)=>({m,i})).filter(({m})=>m.cat===cat);
 if(rows.length)body.append(head('部位別の組み合わせ　'+rows.length+'件'));
 for(const {i,m} of rows){
  const row=D('bpRecord'),edit=B('',()=>markEdit(s,cat,i,zone,draw),'bpRecordEdit');
  edit.append(D('bpBadge',ico(cat)),D('bpName',E('strong','',caption(m)),E('small','',desc(m))),ico('more'));
  row.append(edit,D('bpRowActions',withI('copy','複製',()=>markEdit(s,cat,-1,zone,draw,m)),withI('del','削除',()=>removeAt(s,i,draw))));
  body.append(row)
 }
 if(!rows.length){
  body.append(D('bpIntro',D('bpBadge',ico(cat)),D('bpName',E('strong','',cat==='hurt'?'部位と手当をセットで指定':'肌や着ている服に合わせて指定'),hint(cat==='hurt'?'例　右頬の擦り傷と、左腕のあざを別々に設定できます。':'例　選択中の上着の泥汚れと、靴の水濡れを別々に設定できます。'))))
 }
 const create=()=>markEdit(s,cat,-1,zone,draw);
 if(!s.panel){
  const offered=sourceRows(id,true).filter(r=>r.k===cat);
  body.append(head('単独で指定する'));
  if(offered.length)body.append(D('bpPicked',...offered.map(r=>pill(r.name,()=>pick(id,cat,r.tab,draw),()=>{changeNative(id,r,false);draw()}))));
  body.append(withI('cards','候補から選ぶ',()=>pick(id,cat,'',draw),'bpWide'));
  if(cat==='hurt')body.append(withI('aid','義肢・眼帯・包帯',()=>pick(id,'aid','',draw),'bpWide'))
 }
 foot.append(B('閉じる',back,'bpSoft'),withI('plus','組み合わせを追加',create,'bpMain'))
}
function dropdown(t,values,current,fn){
 const l=E('label','bpLabel',t),select=E('select');select.setAttribute('aria-label',t);
 for(const [k,text]of values)select.add(new Option(text,k,false,current===k));
 select.onchange=()=>fn(select.value);l.append(select);return l
}
function markEdit(s,cat,index=-1,zone='',ret=null,copy=null){
 const {id}=s,inj=cat==='hurt',existing=s.list(),backList=ret||(()=>markList(s,cat,zone));
 const [side,site]=splitZone(zone);
 const m=copy?{...copy}:index<0?{cat,type:inj?'scrape':'mud',site:site||(inj?'cheek':'upper'),side,level:'light',stage:'',care:'',target:''}:{...existing[index]};
 const initial=JSON.stringify(m),prior=JSON.stringify(existing);
 page(id,(inj?'傷':'汚れ・破損')+(copy?'を複製':index<0?'を追加':'を編集'),backList,'mark');
 abandon=()=>JSON.stringify(m)===initial;
 const pickSite=v=>{m.site=v;m.target='';if(!lateral.has(v))m.side='';paint()};
 const paint=()=>{
  const top=body.scrollTop;
  const preview=D('bpIntro',D('bpBadge',ico(cat)),D('bpName',E('strong','',caption(m)),E('small','',desc(m))));
  body.replaceChildren(preview,head('種類'),bar(types[cat],m.type,t=>{
   m.type=t;if(wearOnly(m)&&!cloth(m.site))return pickSite('upper');paint()
  },'bpKinds'));
  const opts=sites.filter(([k])=>inj?!cloth(k)&&k!=='hair':!wearOnly(m)||cloth(k));
  body.append(dropdown(inj?'部位':'対象',opts,m.site,pickSite));
  if(lateral.has(m.site))body.append(bar([['','左右指定なし'],['right','右'],['left','左']],m.side,t=>{m.side=t;paint()}),hint('左右は人物本人から見た向きです。'));
  const clothes=outfitValues(P(id),m.site);
  if(!inj&&clothes.length)body.append(dropdown('着ているアイテム',[['','部位のみ'],...clothes.map(v=>[v,detailLabel(m.site,v)])],m.target,v=>{m.target=v;paint()}));
  if(m.target&&!clothes.includes(m.target))body.append(hint('衣装が変わったため、対象は部位名で出力します。'));
  body.append(head('程度'),bar(inj?amounts:severity,m.level,v=>{m.level=v;paint()}));
  if(inj)body.append(D('bpDual',dropdown('状態',stages,m.stage,v=>{m.stage=v;paint()}),dropdown('処置',care,m.care,v=>{m.care=v;paint()})));
  body.append(E('p','bpTag',phrase(m,P(id))));
  body.scrollTop=top
 };
 paint();
 const apply=()=>{
  if(prior!==JSON.stringify(s.list()))return feedback('内容が変わりました。一度戻って選択し直してください');
  const out=s.list().slice();
  if(out.some((r,i)=>i!==index&&phrase(r,P(id))===phrase(m,P(id))))return feedback('同じ組み合わせです。部位などを変えてください');
  if(index<0)out.push(m);else out[index]=m;
  if(s.write(out,(index<0?'追加　':'変更　')+caption(m))){abandon=null;backList()}
 };
 foot.append(B('キャンセル',back,'bpSoft'),B(index<0?'追加する':'変更を保存',apply,'bpMain'))
}



// Horror is always an overlay. Stage changes in a clone and commit through the existing transaction.
const presetRows=[
 ['幽霊','ghost','phantom','bp-phantom spectral-patches spirit-orbit black-mist'],
 ['呪われた人形','doll','doll','ceramic-skin cracked-face segmented-face puppet-threads hollow-eyes'],
 ['影の存在','shadow','shadow','black-mist glowing-eyes shadow-tendrils shadow-body'],
 ['悪魔','aberrant','devil','demon-horns bat-wings bp-devil-tail sharp-claws'],
 ['堕天使','shadow','fallen','bp-fallen-wing bp-fallen-crown black-mist'],
 ['侵食','cursed','rune','spreading-runes parasitic-filaments spectral-limbs'],
 ['憑依','cursed','soul','possessed-gaze curse-forehead black-mist'],
 ['竜人','beast','dragon','bp-drake-horns bp-drake-scales bp-drake-wings bp-drake-tail']
];
const hStates=[['normal','通常'],['partial','部分怪異'],['complete','完全怪異']];
const structureNames={wings:'翼',horns:'角',tail:'尻尾',tentacles:'触手',extraArms:'追加腕',extraLegs:'追加脚'};
const jp=t=>Object.entries(structureNames).reduce((v,[k,n])=>v.replaceAll(k,n),t);
const available=id=>id!=='custom'&&!!actorOwnerForRef(refOf(id));
const current=id=>horrorState.byActor[refOf(id)]||null;
const resolve=(id,a)=>resolveHorrorActor({...hContext(refOf(id)),actor:a});
const summary=a=>[label(hStates,a?.state||'normal'),hTypes.find(t=>t.id===a?.primaryTypeId)?.label].filter(Boolean).join(' ・ ');
const enabled=a=>Object.keys(a?.features||{}).filter(i=>a.features[i].enabled);
function applyGhost(id,next,done,oldSignature=''){
 try{
  const ref=refOf(id);
  if(!valid(id)||!available(id)||oldSignature&&oldSignature!==hNormalToken(ref))throw Error('対象や設定が変わりました。開き直してください');
  const r=resolve(id,next),info=hNormalChangeInfo(ref,next);
  if(r.conflicts.length&&next.state!=='normal'&&!confirm('このままでは生成できません。\n'+r.conflicts.map(jp).join('\n')+'\nいったん保存して詳細で調整しますか？'))return;
  if((info.affectsManga||hMeaningfulManga()&&!hEqual(next,current(id)))&&!confirm('この人物の基本設定を変更します。漫画の継承中のコマにも反映されます。続けますか？'))return;
  hSetActor(ref,next);show(true);done?.();return true
 }catch(e){feedback(e.message||'反映できませんでした');return false}
}
function switchState(id,a){
 const wrap=D('bpLive',E('small','',a.state==='normal'?'怪異特徴を保持中':summary(a)));
 const apply=state=>{if(a.state===state)return;const n=hCopy(a);n.state=state;applyGhost(id,n,()=>show(true))};
 wrap.append(bar(hStates,a.state,apply));return wrap
}
function removeFeature(id,key,cb){
 const n=hCopy(current(id));if(!n?.features[key])return;
 if(Object.values(n.originalFeaturePolicies).some(x=>x.mode==='replace'&&x.featureRef===key))return feedback('元特徴の置き換え先です。「詳細設定」で変更できます。');
 n.features[key].enabled=false;applyGhost(id,n,cb)
}
function ensureStructure(a,f){
 for(const [k,wanted] of Object.entries(f.structure||{}))a.structure[k]=wanted
}
function addFeature(a,f,yes){
 if(!f)return;
 a.features[f.id]={weight:1,parameters:{},...a.features[f.id],enabled:yes};
 if(yes)ensureStructure(a,f)
}
const priorities={
 ghost:/ghost|soul|spirit|spectral|phantom|mist|hollow|pale|apparition|veil/,
 aberrant:/jaw|face|eye|limbs|arms|mouth|hinge|claw|finger|wing|horn/,
 doll:/ceramic|crack|segment|puppet|joint|seam|hollow|mask|pale|pupil|stillness/,
 beast:/claw|fang|scale|tail|wing|teeth|horn|drake|finger|chitin/,
 shadow:/shadow|black|mist|eye|ghost|veil|smoke|fallen|fog/,
 cursed:/curs|rune|possess|parasite|seal|soul|chant|contamin|ghost/
};
function ghost(id,tab='simple',group=''){
 if(!available(id)){
  page(id,'ホラー・怪異');body.append(hint('自由入力の人物は、オリジナル人物として登録すると怪異を設定できます。'));
  foot.append(B('閉じる',back,'bpMain'));return
 }
 const ref=refOf(id),token=hNormalToken(ref),before=hCopy(hNormalActor(ref)),defs=hDefinitions().filter(f=>f.id!==hFacetDefinition.id);
 let a=hCopy(before),query='',preset=-1,policy='replace',originDraft=null;
 const modified=()=>!hEqual(a,before);
 const draw=(keep=false)=>{
  const pos=keep&&body?body.scrollTop:0;
  page(id,'ホラー・怪異',null,'ghost');
  abandon=()=>!modified();
  const status=D('bpStatus'),n=enabled(a).length;
  const evald=resolve(id,a);
  status.append(E('strong','',summary(a)),E('span','',a.state==='normal'?n+'件を保持 ・ 出力なし':evald.tokens.length+'件を出力'));
  body.append(status,bar(hStates,a.state,k=>{a.state=k;draw(true)}),bar([['simple','簡単設定'],['features','特徴 '+n],['sets','プリセット']],tab,t=>{tab=t;query='';draw()},'bpTabs'));
  const editor=D('bpGhostEditor');body.append(editor);
  function feature(f,showGroup){
   const has=!!a.features[f.id]?.enabled;
   const btn=on(B('',()=>{
    if(has&&Object.values(a.originalFeaturePolicies).some(v=>v.mode==='replace'&&v.featureRef===f.id))return feedback('元特徴の置き換え先です。詳細設定から変更してください');
    const overwritten=Object.keys(f.structure||{}).filter(k=>a.structure[k]==='absent');
    if(!has&&overwritten.length&&!confirm('構造の「'+overwritten.map(k=>structureNames[k]).join('・')+'」を「あり」に変更しますか？'))return;
    addFeature(a,f,!has);preset=-1;originDraft=null;
    if(!has&&a.state==='normal')a.state='partial';
    draw(true)
   },'bpFeature',f.label),has);
   btn.dataset.hid=f.id;
   const need=Object.keys(f.structure||{}).map(k=>structureNames[k]);
   const col=D('bpName',E('b','',f.label));
   if(showGroup||need.length)col.append(E('small','',need.length?need.join('・')+'あり'+(has?'':'も設定'):f.group));
   btn.append(col,ico(has?'ok':'plus'));return btn
  }
  const present=enabled(a).map(hFeature).filter(Boolean);
  const type=a.primaryTypeId?.replace('horror-type-','');
  const ranked=defs.filter(f=>priorities[type]?.test(f.id));
  if(tab==='simple'){
   editor.append(head('怪異の種類'),bar(hTypes.map(t=>[t.id,t.label]),a.primaryTypeId,v=>{
    a.primaryTypeId=a.primaryTypeId===v?null:v;a.secondaryTypeIds=a.secondaryTypeIds.filter(t=>t!==v);preset=-1;originDraft=null;draw(true)
   },'bpKinds'));
   editor.append(hint('種類を選ぶと関連候補を表示します。最初の特徴を選ぶと「部分怪異」になり、必要な構造も一緒に設定されます。'));
   if(present.length)editor.append(D('bpPicked',...present.map(f=>pill(f.label,()=>{tab='features';group=f.group;draw()},()=>feature(f).click()))));
   const rec=ranked.length?ranked.slice(0,8):['glowing-eyes','black-mist','demon-horns','bat-wings','ceramic-skin','ghost-hands'].map(k=>hFeature('horror-feature-'+k)).filter(Boolean);
   editor.append(head('おすすめの特徴'),D('bpTwo',...rec.map(f=>feature(f,true))),B('すべての特徴を開く',()=>{tab='features';group='';draw()},'bpWide'))
  }else if(tab==='features'){
   const search=E('input','bpSearch');search.type='search';search.placeholder='すべての怪異特徴を検索';search.value=query;search.setAttribute('aria-label',search.placeholder);
   const tabs=[['','すべて'],['chosen','選択中'],...[...new Set(defs.map(f=>f.group))].map(t=>[t,t])];
   const list=D('bpTwo');
   const refresh=()=>{
    query=search.value;const q=clean(query);
    const items=defs.filter(f=>q?clean(f.label+' '+f.tag+' '+f.group).includes(q):!group||(group==='chosen'?a.features[f.id]?.enabled:group===f.group));
    list.replaceChildren(...items.map(f=>feature(f,!group||!!q)));if(!items.length)list.append(hint('該当する候補はありません。'))
   };
   search.oninput=refresh;editor.append(search,bar(tabs,group,k=>{group=k;query='';draw()},'bpFilters'),list);refresh()
  }else{
   function stage(i){
    if(!originDraft)originDraft=hCopy(a);
    preset=i;
    const oldState=a.state;
    a=hCopy(originDraft);
    const [,type,,ids]=presetRows[i];
    if(policy==='replace')for(const data of Object.values(a.features))data.enabled=false;
    a.primaryTypeId='horror-type-'+type;a.secondaryTypeIds=a.secondaryTypeIds.filter(t=>t!==a.primaryTypeId);
    a.state=oldState==='normal'?'partial':oldState;
    for(const key of ids.split(' '))addFeature(a,hFeature('horror-feature-'+key),true);
    draw(false)
   }
   editor.append(hint('選ぶと試着できます。「反映」するまで元の設定は変わりません。'),bar([['replace','特徴を入れ替え'],['add','今の特徴に追加']],policy,t=>{policy=t;if(preset>=0)stage(preset);else draw(true)}));
   if(preset>=0){
    const p=E('div','bpTinyFig'),txt=D('bpName',E('strong','',presetRows[preset][0]),E('small','',present.map(f=>f.label).join(' ・ ')));
    editor.append(D('bpTrial',p,txt));portrait(p,id,a,3)
   }
   const choices=D('bpTwo');
   presetRows.forEach(([t,,art,ids],i)=>{
    const b=on(B('',()=>stage(i),'bpPreset',t),i===preset);b.dataset.preset=i;
    const icon=E('span','bpGlyph');icon.innerHTML=seal(art);
    b.append(icon,D('bpName',E('b','',t),E('small','',ids.split(' ').length+' 特徴')));choices.append(b)
   });editor.append(choices)
  }
  const st=Object.entries(a.structure).filter(([k,v])=>v==='present'&&before.structure[k]!=='present').map(([k])=>structureNames[k]);
  if(st.length)editor.append(hint('同時に設定　'+st.join('、')+'あり'));
  const duplicate=overlaps(id,a);
  if(duplicate.length)editor.prepend(B(duplicate.map(x=>x.f.label).join('・')+'が重複　元の特徴だけ使う',()=>{for(const {f}of duplicate)addFeature(a,f,false);preset=-1;originDraft=null;draw(true)},'bpAlertButton'));
  for(const m of [...evald.conflicts,...evald.reasons])editor.append(E('p','bpAlert',jp(m)));
  if(evald.reasons.length||evald.conflicts.length)editor.append(B('必要な身体構造を確認',()=>{for(const f of present)ensureStructure(a,f);draw(true)},'bpWide'));
  if(tab==="simple")editor.append(hint("強度・元の特徴の扱い・漫画のコマごとの変化は「詳細設定」で調整できます。"));
  if(modified())editor.append(hint('通常画像と漫画で共有する基本設定です。コマごとの指定は残ります。'));
  const compare=withI('compare','比較',()=>{
   if(!valid(id))return;
   const top=body.scrollTop;
   comparison(id,a,()=>{draw();body.scrollTop=top});abandon=()=>!modified()
  },'bpSoft');
  const apply=B(modified()?'反映':'閉じる',()=>{if(!modified())return dismiss(true);applyGhost(id,a,()=>dismiss(true),token)},'bpMain');apply.dataset.apply='ghost';
  foot.append(B("詳細設定",()=>advanced(id,"ghost"),"bpSoft"),compare,apply);
  if(keep)body.scrollTop=pos
 };
 draw()
}



// All proposed repairs are explicit. Merely viewing a warning never writes to the character.
function overlaps(id,a){
 const r=resolve(id,a),tags=new Set(hSources(refOf(id)).filter(x=>!r.removals.includes(x.sourceRef)).map(x=>haNormalized(x.value)));
 return r.tokens.filter(t=>tags.has(haNormalized(t.tag))&&a.features[t.featureId]?.enabled&&!Object.values(a.originalFeaturePolicies).some(p=>p.mode==='replace'&&p.featureRef===t.featureId)).map(t=>({f:hFeature(t.featureId)})).filter(x=>x.f)
}
function warnings(id,rows=sourceRows(id,true)){
 const p=P(id),a=current(id),out=[];
 const warn=(msg,actions,info=false)=>out.push({msg,actions,info});
 const remove=r=>[r.name+'を解除',done=>{if(changeNative(id,r,false))done()}];
 const colors=rows.filter(x=>['black feathered wings','white feathered wings'].includes(x.raw));
 if(new Set(colors.map(r=>r.raw)).size>1)warn('白い翼と黒い翼が同時に指定されています',colors.map(remove));
 const all=as(p?.detail?.damage);
 if(personDamageOverlap(all))warn('片側と両側が重複しています',[['義肢・欠損を確認',()=>pick(id,'aid','欠損・その他')]]);
 const missing=s=>['missing '+s+' hand','missing '+s+' arm','missing both arms'].some(k=>all.includes(k))&&!all.includes('prosthetic '+s+' arm');
 if((missing('right')||missing('left'))&&['armor','carry','weapon'].some(k=>as(p?.detail?.[k]).length)){
  const gear=slGear().equipment(p,[]);
  for(const [i,k,other,t,alt]of [[0,'right','left','右','左'],[1,'left','right','左','右']]){
   const r=gear.rows.get(gear.start[i]);if(!missing(k)||!r)continue;
   const actions=[];
   if(!missing(other)&&!gear.start[1-i]&&r.allowed.includes(1-i)&&!(Array.isArray(p.poseActions)?p.poseActions:[]).some(a=>[a?.use,a?.target].some(ref=>ref?.field===r.f&&ref.id===r.v))){
    actions.push([alt+'手に移動',done=>{if(touch(id,'装備の持ち替え',()=>{p.studioGear??={};delete p.studioGear[k];p.studioGear[other]=r.id},true))done()}])
   }
   actions.push(['装備を開く',()=>{dismiss(true);$('slLaunch').click()}]);
   warn(t+'手と「'+r.name+'」の指定を確認してください',actions)
  }
 }
 for(const [i,m]of marks(p).entries()){
  if(!m.target||outfitValues(p,m.site).includes(m.target))continue;
  warn(caption(m)+'の衣装が変わったため、部位名で出力します',[['対象を選び直す',()=>markEdit(session(id),m.cat,i)]])
 }
 if(!a||!available(id))return out;
 const ids=enabled(a);
 const modify=(func,done)=>{const n=hCopy(a);func(n);applyGhost(id,n,done)};
 const details=['詳細設定へ',()=>advanced(id,'ghost')];
 if(ids.length&&a.state==='normal'){
  warn('怪異特徴 '+ids.length+'件は通常時に出力されません',[['部分怪異にする',done=>modify(n=>{n.state='partial'},done)]],true);
 }else if(a.state!=='normal'){
  const r=resolve(id,a),needed={};
  for(const key of ids)for(const [key2,v]of Object.entries(hFeature(key)?.structure||{}))if(a.structure[key2]!==v)needed[key2]=v;
  if(Object.keys(needed).length)warn('構造の設定が必要です　'+Object.keys(needed).map(k=>structureNames[k]).join('・'),[['「あり」に変更',done=>modify(n=>Object.assign(n.structure,needed),done)],details]);
  for(const {f} of overlaps(id,a))warn(f.label+'が元の身体特徴と重複しています',[['元の特徴だけ使う',done=>removeFeature(id,f.id,done)],details]);
  const normalWings=rows.filter(x=>/white feathered wings|black feathered wings/.test(x.raw));
  for(const row of normalWings){
   const other=row.raw.startsWith('white')?'black feathered wings':'white feathered wings';
   if(!r.removals.includes('detail:'+row.field+':'+row.v)&&r.tokens.some(t=>t.tag===other))warn(row.name+'と怪異の翼が重なっています',[['怪異時だけ元の翼を外す',done=>modify(n=>{n.originalFeaturePolicies['detail:'+row.field+':'+row.v]={mode:'exclude'}},done)],details])
  }
  const stale=Object.keys(a.originalFeaturePolicies).filter(ref=>a.originalFeaturePolicies[ref].mode!=='keep'&&!hSources(refOf(id)).some(s=>s.sourceRef===ref));
  for(const ref of stale){
   const [,field,...name]=ref.split(':');
   const desc=field&&name.length?detailLabel(field,name.join(':')):ref;
   warn('元の特徴「'+desc+'」がなく、怪異時の指定だけ残っています',[['この指定を解除',done=>modify(n=>{delete n.originalFeaturePolicies[ref]},done)],details])
  }
  for(const msg of r.conflicts)if(!stale.some(ref=>msg.endsWith(': '+ref))&&(!/構造「なし」/.test(msg)||!Object.keys(needed).length))warn(jp(msg),[details]);
  for(const msg of r.reasons)if(!/「あり」の指定/.test(msg))warn(jp(msg),[details],true);
 }
 return out
}
function issueList(id,root,issues,done){
 for(const {msg,actions,info} of issues){
  const box=D(info?'bpIssue bpMinor':'bpIssue'),buttons=D('bpRowActions');
  for(const [t,fn]of actions)buttons.append(B(t,()=>fn(done)));
  box.append(D('bpIssueTitle',ico(info?'check':'alert'),E('span','',msg)),buttons);root.append(box)
 }
 root.append(hint('変更したい項目だけ操作してください。両方を残す場合は閉じてください。排他的な指定は生成前に解消が必要です。'))
}



const splitZone=v=>v.includes(':')?v.split(':'):['',v];
const joins=(side,key)=>side&&lateral.has(key)?side+':'+key:key;
const zoneName=v=>{const [side,site]=splitZone(v);return nameAt({side,site})};
function zoneFor(row){
 if(row.m){
  let {side,site}=row.m;
  site=({cheek:'face',forehead:'face',shoulder:'arm',elbow:'arm',knee:'leg',hair:'head',upper:'torso',lower:'waist',feet:'foot',wear:'torso',skin:'torso'})[site]||site;
  return joins(side,site)
 }
 const v=(row.raw||'')+' '+(row.hid||'')+' '+row.name;
 const side=/left|左/.test(v)?'left':/right|右/.test(v)?'right':'';
 if(/horn|halo|耳|角|光輪|頭|髪|仮面|冠/.test(v))return 'head';
 if(/\bwings?\b|背|翼/.test(v))return 'back';
 if(/tail|尻尾|尾/.test(v))return 'waist';
 if(/eye|fang|顔|目|頬|瞳|口|牙|額|歯|眼|顎/.test(v))return 'face';
 if(/arm|腕|義手/.test(v))return joins(side,'arm');
 if(/hand|claw|指|手|爪|肉球/.test(v))return joins(side,'hand');
 if(/leg|脚|義足/.test(v))return joins(side,'leg');
 if(/foot|feet|足|蹄/.test(v))return joins(side,'foot');
 return 'torso'
}
function regionMap(id,data){
 const all=Object.entries(data).flatMap(([k,rows])=>rows.filter(x=>!x.muted).map(row=>({k,row,z:zoneFor(row)})));
 const related=zone=>all.filter(({z})=>z===zone||zone==='face'&&z==='neck'||splitZone(zone)[1]===z);
 const wrap=D('bpMap'),panel=D('bpPlate'),[side,site]=splitZone(region);
 const turn=v=>{if(rear===!!v)return;rear=!!v;if(site==='face')region='head';if(site==='neck'&&!rear)region='face';if(site==='torso'&&rear)region='back';if(site==='back'&&!rear)region='torso';show(true)};
 const nav=D('bpMapNav',bar([[0,'正面'],[1,'背面']],Number(rear),turn),E('small','',rear?'人物と同じ左右':'左右は人物本人の向き'));
 const zones=[];
 function part(key,shape,x,y,linkX,cy,extra=''){
  const hot=related(key).length;
  const css=key===region?'bpHere':hot?'bpUsed':'';
  const col=linkX<164?4:250;
  const anchor=linkX<164?76:250;
  const tag=zoneName(key);
  zones.push('<g data-zone="'+key+'" class="'+css+'" role="button" aria-label="'+tag+'" aria-pressed="'+(key===region)+'" tabindex="0"><path class="bpBodyPart" d="'+shape+'"/>'+extra+
    '<path class="bpLeader" d="M'+x+' '+y+' L'+linkX+' '+cy+' H'+anchor+'"/><circle class="bpAnchor" cx="'+x+'" cy="'+y+'" r="3"/>'+
    '<rect class="bpTarget" x="'+col+'" y="'+(cy-20)+'" width="76" height="40"/><rect class="bpCall" x="'+col+'" y="'+(cy-15)+'" rx="11" width="72" height="30"/>'+
    '<text x="'+(col+36)+'" y="'+(cy+5)+'">'+tag+(hot?' '+hot:'')+'</text></g>')
 }
 const torso=rear?'back':'torso';
 part('head',rear?'M144 37Q143 10 163 10T182 37Q179 60 163 62Q147 59 144 37Z':'M144 36Q142 10 163 10T182 36L170 27Q157 38 144 36Z',161,20,104,21, rear?'<path d="M148 40Q155 49 162 40T178 39" class="bpAccent"/>':'');
 if(!rear)part('face','M144 36Q157 38 170 27L182 36Q179 57 163 60Q147 57 144 36Z',171,46,213,21,'<path class="bpAccent" d="M152 40h4m14 0h4m-14 10q3 2 6 0"/>');
 else part('neck','M154 58Q163 64 172 58L174 69H152Z',169,63,218,21);
 part(torso,'M151 65Q163 71 175 65L196 75Q187 91 186 104L182 134Q163 140 144 134L140 104Q139 91 130 75Z',161,106,220,128,
  rear?'<path class="bpAccent" d="M142 80L163 93 184 80M163 93V129"/>':'<path class="bpAccent" d="M146 69L163 84 180 69M163 84V130M148 117L154 114M178 117L172 114"/>');
 part('waist','M144 134Q163 140 182 134L192 169L173 180H153L134 169Z',167,155,105,128,'<path class="bpAccent" d="M142 144H184M158 140h10v8h-10Z"/>');
 for(const d of [-1,1]){
  const p=(rear?d>0:d<0)?'right:':'left:',m=d===1?'':'translate(326 0) scale(-1 1)';
  const x=d===1?1:-1;
  const limb=(key,path,ax,ay,ly)=>{
   const a=zones.length;
   part(p+key,path,163+x*(ax-163),ay,d<0?95:231,ly);
   zones[a]=zones[a].replace('class="bpBodyPart"','class="bpBodyPart" transform="'+m+'"')
  };
  limb('arm','M196 75Q205 74 208 89L213 119L223 157L212 161L195 126L186 101Z',205,114,74);
  limb('hand','M212 161L223 157L230 174Q228 194 222 186L216 176Q209 182 212 161Z',222,174,181);
  limb('leg','M164 181L192 169L194 222L191 235L195 258L193 297H179L170 247L171 222Z',181,232,241);
  limb('foot','M179 297H193Q195 305 204 310Q210 319 202 320H177Z',191,308,302)
 }
 panel.innerHTML='<svg viewBox="0 0 326 330" role="group" aria-label="人体マップ '+(rear?'背面':'正面')+'"><g class="bpOrbit"><ellipse cx="163" cy="165" rx="86" ry="145"/><path d="M163 5V325M86 165H240"/></g><ellipse cx="163" cy="320" rx="54" ry="5" fill="#080f22" opacity=".55"/>'+(!rear?'<path d="M154 54L152 75H174L172 54Z" fill="#627a98"/>':'')+zones.join('')+'</svg>';
 const select=e=>{
  const g=e.target.closest('[data-zone]');if(!g)return;
  region=g.dataset.zone;show(true);
  if(e.type!=='keydown')profile(id)?.querySelector('.bpZone')?.scrollIntoView({block:'nearest',behavior:'smooth'});
  if(e.type==='keydown')profile(id).querySelector('[data-zone="'+region+'"]')?.focus({preventScroll:true})
 };
 panel.onclick=select;panel.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();select(e)}};
 const keys={head:['horn','aura'],face:['horn','aid','ghost'],neck:['skin'],back:['wing','limb','aura'],torso:['shape','skin','aura'],waist:['wing','skin'],arm:['limb','aid'],hand:['horn','limb','aid'],leg:['limb','aid'],foot:['limb','aid']};
 const items=related(region),tray=D('bpZone');
 tray.append(D('bpZoneTop',E('b','',zoneName(region)),E('small','',items.length?'関連する設定 '+items.length+'件':'部位を選んで追加')));
 if(items.length)tray.append(D('bpPicked',...items.map(({row})=>pill(row.name,row.open,row.del))));
 const links=D('bpLinks');
 for(const k of keys[site]||['skin']){
  const b=withI(k,title(k),()=>openKey(id,k,site==='waist'?'尻尾':site==='back'&&k==='wing'?'翼':site==='hand'&&k==='horn'?'爪・肉球':'',region));
  links.append(b)
 }
 for(const [cat,text]of [['hurt','傷を追加'],['soil','汚れを追加']]){
  const b=withI(cat,text,()=>markEdit(session(id),cat,-1,region,()=>dismiss(true)));b.dataset.add=cat;links.append(b)
 }
 tray.append(links);wrap.append(nav,panel,tray);return wrap
}



// Pictograms use the same frame and character-relative left and right as the map.
function glyph(cat,k,name){
 const cloud='#afd2f4',teal='#8ce1ca',ink='#35496b',plum='#bbacff',rose='#edacb5',gold='#ffe1ab';
 const paw=ov(0,11,21,15,rose)+duo(ov(10,-15,8,12,rose)+ov(27,-6,7,10,rose));
 const eye=path('M-32 0Q0-34 32 0Q0 32-32 0Z','#edeeee')+ov(0,0,15,15,'#77b8d5')+ov(0,0,9,10,ink)+ov(4,-5,4,4,'white');
 const dot=path('M0-28 Q-4-16-16 4A18 18 0 1 0 16 4 Q5-16 0-28','#72b4e7')+ln('M-5 17Q-11 13-10 8','white',3);
 const drop=ln('M-11-10L8 10M-13 4L-3 15M2-13L13 0','#ffc3a9',5);
 if(cat==='shape'){
  const fill=/slender|slim|細身/.test(k+name)?teal:/muscular|athletic/.test(k)?plum:cloud;
  const upper=/broad|muscular|がっしり|筋肉/.test(k+name)?18:/slender|slim/.test(k)?10:13;
  const wide=/curvy|plump|soft|ふくよか/.test(k+name),waist=wide?13:fill===teal?6:9;
  const f=/petite|short|小柄/.test(k+name)?.74:/tall|長身/.test(k+name)?1.09:.94;
  return ln('M-31-33V34H31M-31-33h9M-31-15h5M-31 2h5M-31 18h5','#6b8cb1',2)+mv(1,34,ov(0,-56,7,8,fill)+duo(path('M0-47L'+upper+'-43L'+(upper+5)+'-23Q'+(upper+3)+'-18 '+upper+'-22L'+(upper-3)+'-35L'+waist+'-27L'+(wide?15:10)+'-19L9 0H4L1-19H-.4V-47Z',fill))+(k.includes('muscular')?duo(ln('M0-36h8M1-31L4-31M1-27H4',ink,1.6)):'')+ln('M-8-24H8',ink,1.5),f)
 }
 if(cat==='aid'){
  const side=/left/.test(k)?1:-1;
  if(/eyepatch/.test(k))return gp('scale('+side+' 1)',mv(-15,2,eye,.42)+path('M1-11H32L29 9Q16 28 3 10Z','#596078',cloud,2)+ln('M-33-23L1-5M32-5L36-10',cloud,3)+star(16,0,10,gold));
  if(/bandag/.test(k))return mv(0,0,gp('rotate(-20)',path('M-33-12Q-31-17-26-17H27Q33-16 33-10V11Q32 16 25 16H-27Q-33 15-33 10Z',gold)+path('M-13-14H13V14H-13Z','#fff7eb')+duo(ov(22,5,2,2,'#b28465')+ov(22,-5,2,2,'#b28465'))));
  if(/prosthetic.*eye/.test(k))return eye+star(15,-13,11,gold);
  const leg=/leg|foot/.test(k),arm=/arm|hand|finger/.test(k);
  if(leg||arm){
   const mech=/prosthetic/.test(k),link=mech?teal:rose,both=k.includes('both');
   const ln1=leg?'M14 4L12 28H22':'M17-17L29-1V14';
   return ov(0,-31,8,8,cloud)+path('M-14-18Q0-26 14-18L11 5H-11Z',cloud)+gp('scale('+side+' 1)',ln(leg?'M-14 3L-11 28H-20M-17-17L-28-2V14M17-17L28-2V14':'M-17-17L-28-2V14M14 4L12 28H21M-14 4L-12 28H-21',cloud,7)+(both?duo(ln(ln1,link,7)):ln(ln1,link,7))+mv(leg?14:29,leg?15:-1,ov(0,0,7,7,ink,1)+(mech?ov(0,0,4,4,teal):ln('M-3-3L3 3M-3 3L3-3',rose,2.5))))
  }
  return mv(0,0,eye,.9)+ln('M-25 22L25-22',rose,5)
 }
 if(cat==='hurt'||cat==='soil'){
  if(k.includes('blood')||k.includes('mud')||k.includes('bruise')){const t=k.includes('mud')?'#d89a69':k.includes('bruise')?'#af84c4':'#cf707b';return ov(-5,3,22,16,t)+ov(9,-6,12,14,t)+ov(22,18,6,5,t)+ov(-15,-19,6,6,t)}
  if(k.includes('clothes'))return path('M-12-27L-37-13L-28 2L-20-5V30H19V-4L29 2L37-14L11-27Q0-10-12-27',cloud)+ln('M-13 12L-2 6L-2 13L13 3',ink,4);
  return k.includes('abrasion')?drop:gp('rotate(-32)',ln('M-26-3Q-10 5 26-5',rose,5)+ln('M-14-9L-13 6M-4-9L-3 7M7-11L9 5','#ffcf96',2.5))
 }
 if(/paw pads|animal hands/.test(k))return paw;
 if(/tentacles/.test(k))return mv(0,k.includes('head')?-6:0,duo(ln('M3 26Q30 14 13-9T24-25',plum,9)+ov(23,10,3,3,rose)+ov(14,20,3,3,rose))+(k.includes('head')?ov(0,23,21,16,cloud):''));
 if(/animal legs|dragon legs|bird legs|hooves/.test(k))return ln('M-15-28L12-5L-9 22',cloud,14)+(/animal/.test(k)?mv(-12,21,paw,.56):/hooves/.test(k)?path('M-11 12L4 33H-31L-22 13Z',plum):ln('M-9 18l-25 9m25-9-5 16m5-16 18 12',/dragon/.test(k)?teal:gold,6));
 if(/extra arms|four arms/.test(k))return duo(ln('M5-8L27-15L34-29M6-2L26 6L34 21',cloud,6))+ov(0,-26,8,9,cloud)+path('M-12-12H12L8 17H-8Z',teal);
 if(/antennae/.test(k))return ov(0,18,22,20,cloud)+duo(ln('M6 6Q10-20 26-28',teal,5)+ov(26,-28,6,6,plum));
 if(/fin\b|fish fins/.test(k))return path('M-34 25Q-7 1 10-31Q12-6 33 25Z','#5cc6d4')+ln('M-25 19L6-11L-6 19M4-9L16 18',ink,2);
 if(/feather|fur/.test(k)&&!/wing/.test(k))return path('M-26 24Q-15-33 30-32L22-12 12-8 22-8Q16 13-11 20Z',/fur/.test(k)?'#e7af79':cloud)+ln('M-29 32L14-13',gold,3);
 if(/markings|magic/.test(k))return ln('M-15 0L0-30L15 0L0 30ZM0-15V15M-33 0H33',plum,3)+duo(star(24,1,11,teal));
 if(/wet|sweat|dewy/.test(k))return mv(0,0,dot,.9)+(/sweat|wet/.test(k)?mv(22,-16,dot,.51):star(19,-14,11,cloud));
 if(/steam/.test(k))return [-21,0,21].map(x=>mv(x,0,ln('M-2 25C19 4-17-5 2-24',cloud,4))).join('');
 if(/skin$|texture|make up/.test(k)&&!/reptile|scaled|scales/.test(k))return ov(0,0,25,25,'#f4c2a4')+(/make up/.test(k)?duo(ov(13,7,8,4,rose)):/texture/.test(k)?duo(ov(14,7,2,2,'#aa8460')+ov(6,1,2,2,'#aa8460')):star(12,-13,/gloss/.test(k)?19:11,'white')+star(-8,-3,5,gold));
 return ''
}


// Small SVG parts share a coordinate system with the dressing room. Never interpolate user text into SVG.
const gp=(tr,s)=>'<g transform="'+tr+'">'+s+'</g>',mv=(x,y,s,z=1)=>gp('translate('+x+' '+y+') scale('+z+')',s),duo=s=>s+gp('scale(-1 1)',s);
const path=(d,f='none',stroke='none',w=2,o=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+o+'"/>',
ov=(x,y,w,h,c,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" opacity="'+o+'"/>',
ln=(d,col='#eadcff',w=3,o=1)=>path(d,'none',col,w,o);
const star=(x,y,r,c)=>mv(x,y,path('M0-12Q1-1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12',c),r/12);
function ears(k){
 const c=/fox|horse|cat/.test(k)?'#d58252':/rabbit|mouse|dog/.test(k)?'#f5e8e6':'#666383',s='#513652';
 if(/fox/.test(k))return duo(path('M27 31Q70-32 111-48Q125 17 87 72Z','#de884e',s,3)+path('M49 34L103-23L81 57Z','#ffe5db')+path('M72-28L111-48L114-8L96-16L86-9Z','#62465a'));
 if(/rabbit/.test(k))return duo(path('M33 40Q18-54 68-108Q103-76 61 44Z',c,s,3)+path('M44 26Q42-61 66-86Q77-37 55 32','#efacb8'));
 if(/pointy|elf/.test(k))return duo(path('M71 134L152 94Q124 168 76 169Z','#ffd6ad','#a86361',2)+path('M80 146L127 116L84 158','#cf8480'));
 if(/bear|mouse/.test(k))return duo(ov(73,32,45,43,c)+ov(73,32,31,29,'#daa1a7'));
 if(/dog|cow|deer/.test(k))return duo(path('M56 37Q152 6 130 124Q98 120 93 82L63 74Z',c,s,3)+ln('M102 60L118 103','#ecc5af',6));
 return duo(path('M26 37Q61-14 105-35Q114 2 96 82Z',c,s,3)+path('M47 34L95-17L87 62Z','#efacb8',s,2)+path('M44 49L62 27L61 41L80 32L74 55L93 57L87 74Z','#ffedda'))
}
function horns(k){
 const c=/glow|rune/.test(k)?'#89e9fb':/dragon|drake/.test(k)?'#c08a52':'#67426b',out='#372f4b';
 const one=path('M46 43Q100 34 103-55Q145 39 76 68Z',c,out,3)+ln('M67 41Q80 34 93 52M84 23Q102 23 112 31M96 2L115 6','#efd1a2',4)+ln('M104-32Q106-3 91 11','#fff5d9',3);
 if(/goat/.test(k))return duo(ln('M46 46Q125-50 140 36T91 66','#473947',29)+ln('M46 46Q125-50 140 36T91 66','#ceb08c',19)+ln('M68 8L89 26M117-2L118 22M126 52L151 47','#6b4b4e',4));
 if(/bull/.test(k))return duo(path('M50 40Q144 27 155-33Q166 55 73 69Z','#ffe6c0',out,3));
 if(/antler/.test(k))return duo(ln('M57 50Q124-4 99-100M87 19Q135 6 146-45M109-46L72-77','#965837',14)+ln('M61 48Q120-10 100-97','#ffc587',4));
 if(/single|unicorn/.test(k))return path('M-18 62L0-60L18 62Z','#ffdf93',out,2)+ln('M-11 39L14 26M-8 13L7 4','#a0644e',3);
 return duo(one)+(k.includes('multiple')?mv(0,-14,duo(one),.48):'')
}
function wing(k){
 const dark=/black|bat|devil|demon|shadow|fallen/.test(k),c=dark?'#5b517a':/ice|water/.test(k)?'#7ee1ff':/lightning/.test(k)?'#dab4ff':/energy/.test(k)?'#90f5c6':/flam/.test(k)?'#ffb261':/dragon|drake/.test(k)?'#4484a2':/light|fire/.test(k)?'#fff1b3':'#e4edff',edge=dark?'#211e41':'#8296c9',pale=dark?'#b19dd5':'#fff',scale=/small/.test(k)?.64:1;
 let a='';
 if(/bat|devil|demon|drake|dragon/.test(k)){
  a=path('M48 340Q150 135 378 91Q319 155 433 399Q301 320 294 463Q201 358 191 527L63 434Z',c,edge,6)+path('M177 259Q281 136 353 121Q317 201 393 358Q340 329 303 370Q252 279 177 259Z',dark?'#92547b':'#68b5c4')+ln('M71 399Q169 219 351 129M187 257Q249 268 294 462M187 257L191 519M187 257Q350 262 428 391',edge,8)+ln('M121 294Q229 163 347 117',pale,4)
 }else if(/insect|butterfly|moth|fairy/.test(k)){
  a=path('M55 350Q441-125 406 183T120 403Q410 324 314 538Q205 669 55 350Z','#8696e6','#454d88',10,.92)+path('M130 326Q346 34 376 125Q367 244 130 326M136 410Q323 348 285 511Q230 566 136 410','#80ebde')+ln('M105 366L385 76M88 393L299 547M125 333L365 264',edge,5)+ov(319,152,29,35,'#fff',.64)
 }else{
  a=path('M55 332Q189 104 424 69Q340 337 112 506Z',c,edge,5);
  for(let j=6;j>=0;j--){const y=72+j*70,x=432-j*28;a+=path('M82 '+(376+j*12)+' Q'+(x-78)+' '+(y+40)+' '+x+' '+y+' Q'+(x-47)+' '+(y+198)+' 101 '+(448+j*12)+'Z',c,edge,3)+ln('M127 '+(389+j*10)+' Q'+(x-80)+' '+(y+108)+' '+(x-42)+' '+(y+62),pale,5,.75)}
  a+=path('M60 362Q190 118 336 169Q289 255 222 250L247 263Q209 324 158 317L185 334L96 432Z',c,edge,3)+ln('M81 348Q162 220 288 191',pale,13)
 }
 return gp('scale('+scale+') translate(0 '+(scale===1?0:182)+')',a)
}
function tail(k){
 if(/rabbit/.test(k))return ov(103,535,60,57,'#fff4ec')+ov(76,548,50,58,'#fff4ec');
 if(/fox|wolf|fluffy|squirrel|nine/.test(k)){
  const c=/wolf/.test(k)?'#817b99':'#da884a';
  return path('M20 540Q128 723 164 514Q201 316 311 306Q232 393 278 536Q267 780 41 643Z',c,'#73495c',5)+path('M190 422Q240 312 311 306Q258 373 264 465L231 422L223 469Z','#fff1df')
 }
 const c=/cat/.test(k)?'#c78f70':/snake|drake|dragon|fish/.test(k)?'#519fae':'#705484';
 return ln('M10 543Q285 881 254 492T328 373',c,/dragon|drake/.test(k)?63:30)+ln('M39 582Q274 830 243 497','white',6,.48)+(/demon|devil|forked/.test(k)?path('M280 338L357 411L347 304Z',c,'#4b3e74',4):ov(328,373,15,16,c))
}
function seal(k){
 const colors={phantom:'#9be8f8',doll:'#ffceb6',shadow:'#aa9bf8',devil:'#f991a4',fallen:'#d5c8ff',rune:'#acdd99',soul:'#ffc386',dragon:'#93dece'};
 const c=colors[k]||'#8dd5ff';
 const art={
 phantom:path('M-26 29V-5A26 26 0 0 1 26-5V28L12 17L0 30L-12 17Z',c)+duo(ov(10,-5,4,7,'#244469')),
 doll:ov(0,0,27,31,c)+duo(ln('M9-2L20-4M14-3v6','#733b5d',4))+ln('M4-28L-6-12L5 2L-3 13','#80536e',2),
 shadow:path('M-37 1Q0-34 37 1Q0 41-37 1Z',c)+ov(0,0,16,18,'#273152')+star(0,0,14,c),
 devil:mv(0,-4,horns('dragon'),.29)+path('M-23 3L0 31L23 3Z',c),
 fallen:mv(0,-15,duo(wing('black')),.088)+ov(0,-23,18,4,c)+ov(0,-23,14,2,'#354057'),
 rune:ln('M0-34L25 0L0 34L-25 0ZM-35 0H35M0-34V34',c,4)+ov(0,0,12,12,c),
 soul:path('M0 34Q-42 20-16-17L-15 1Q4-4-1-35Q39 8 14 27Z',c)+star(1,13,16,'#fff'),
 dragon:path('M-27 7L0-13L24-36L18-15L34-16L22 0L30 22L0 7L-22 28Z',c)+ov(1,-4,4,4,'#273152')
 };
 return '<svg viewBox="-44 -44 88 88" aria-hidden="true">'+art[k]+'</svg>'
}
function sample(cat,v,name){
 const k=clean(v),c=/dragon/.test(k)?"#8eddd7":/fish/.test(k)?"#89beed":/snake/.test(k)?"#b7d28c":"#beafea",dark='#39547d';
 let a=glyph(cat,k,name); if(a)return '<svg viewBox="-43 -43 86 86" aria-hidden="true">'+a+'</svg>';
 if(/ear/.test(k)||name.includes('耳'))a=ov(0,9,24,24,'#859abb')+mv(0,/rabbit/.test(k)?-2:/pointy/.test(k)?-35:-17,ears(k),/pointy/.test(k)?.23:.29);
 else if(/horn|antler/.test(k)||name.includes('角'))a=mv(0,0,horns(k),.29);
 else if(/\bwings?\b/.test(k)){
  const w=duo(wing(k));
  a=/four|six/.test(k)?mv(0,-33,w,.087)+mv(0,-10,w,.066)+(/six/.test(k)?mv(0,10,w,.054):''):mv(0,-28,w,.09)
 }
 else if(/\btails?\b/.test(k))a=/rabbit/.test(k)?mv(-31,-141,tail(k),.26):/multiple|nine/.test(k)?mv(-1,-58,duo(tail(k)),.102)+mv(0,-53,duo(gp('rotate(-39 0 555)',tail(k))),.103):mv(-30,-83,tail(k),.16);
 else if(/fang|teeth/.test(k))a=duo(path('M5-19H34L16 31Z','#e9f6ff',dark));
 else if(/claw/.test(k))a=[-22,0,22].map(x=>mv(x,0,path('M-9-24Q-6 8-12 24Q13 0 9-24Z','#dadff8'))).join('');
 else if(/halo|ring/.test(k)){const ring=ov(0,0,36,12,/black/.test(k)?'#625782':'#ffe49c')+ov(0,0,29,7,'#192942');a=/multiple|rings/.test(k)?mv(0,-12,ring)+mv(0,9,ring,.76):ring}
 else if(cat==='skin')a=[-1,0,1].map(i=>mv(i*17,-6+Math.abs(i)*10,path('M-14-16H14Q16 8 0 17Q-16 9-14-16Z',c,dark))).join('');
 else return ico(cat).innerHTML;
 return '<svg aria-hidden="true" viewBox="-43 -43 86 86">'+a+'</svg>'
}


function appearance(id,override){
 const p=P(id)||{},a=override||current(id);
 const resolved=a&&available(id)?resolve(id,a):{removals:[],tokens:[]};
 const source=field=>as(p.detail?.[field]).filter(v=>!resolved.removals.includes('detail:'+field+':'+v));
 const bases=['skin','bodyFeatures','head','hands','accessory','effect','damage'].flatMap(source);
 const fx=resolved.tokens.flatMap(t=>[t.tag,t.featureId.replace('horror-feature-','')]);
 const keys=[...bases,...fx].map(clean),text=keys.join(' / '),skin=source('skinColor').at(-1);
 const color=/gray-skin|gray skin/.test(text)?'#a19cae':/ceramic-skin/.test(text)?'#dedbfb':/pale-skin/.test(text)?'#f1dfe3':skin?spSwatch(skin):'';
 const flag=re=>[...keys].reverse().find(x=>re.test(x))||'';
 const wing=flag(/\bwings?\b/),tail=flag(/\btails?\b/),horn=flag(/\bhorns?\b|antler/),ear=flag(/^(?!.*(?:missing|severed)).*\w+ ears\b/),halo=flag(/halo|floating rings/);
 return {text,skin:color,damage:source('damage'),marks:marks(p),wing,tail,horn,ear,halo,fx:fx.join(' '),
  wide:!!(wing||tail||/extra arms|four arms|tentacle|shadow-body|ghost-hands|orbit|mist/.test(text)),
  headroom:halo?174:/rabbit/.test(ear)||horn?121:ear?63:0}
}
function tintColors(hex){
 const mix=f=>'#'+hex.slice(1).match(/../g).map(t=>{const x=parseInt(t,16);return Math.round(f<0?x*(1+f):x+(255-x)*f).toString(16).padStart(2,'0')}).join('');
 return [-.28,-.12,.04,.13,.03].map(mix)
}
function tint(defs,a){
 if(!a?.skin||!/^#[a-f0-9]{6}$/i.test(a.skin))return defs;
 const c=tintColors(a.skin);
 return defs.replace(/<linearGradient id="(sk|skinL|face)".*?<\/linearGradient>/g,val=>{
  let i=0;return val.replace(/stop-color="[^"]+"/g,()=>'stop-color="'+c[Math.min(4,i++)]+'"')
 })
}
function tintBank(d,a){
 if(!a?.skin||!/^#[a-f0-9]{6}$/i.test(a.skin))return;
 const c=tintColors(a.skin);
 for(const k of ['sk','face','skinL'])d.querySelectorAll('#'+k+' stop').forEach((v,i)=>v.setAttribute('stop-color',c[Math.min(4,i)]))
}
function marksAt(m,rig,pose){
 const i=m.side==='left'?1:0,d=i?1:-1,b=rig[i],sit=pose===2,legY=sit?687:841;
 const points={head:[d*36,58],hair:[d*74,85],face:[d*41,175],cheek:[d*43,176],forehead:[0,106],neck:[0,243],arm:[(b.x+b.ex)/2,(b.y+b.ey)/2],shoulder:[d*92,290],elbow:[b.ex,b.ey],hand:[b.hx,b.hy],upper:[-43,378],skin:[d*54,172],wear:[42,452],lower:[-53,568],torso:[d*34,411],waist:[d*42,495],leg:[d*56,legY+36],knee:[d*58,legY],foot:[d*61,sit?978:1190],feet:[62,sit?978:1190]};
 let [x,y]=points[m.site]||[0,357];
 const lower=['leg','knee','foot','feet'].includes(m.site);
 if(lower&&!sit&&[3,9,11,12].includes(pose)){
  const r=(pose===11?(i?-19:7):pose===12?(i?-12:12):pose===9?(i?-9:9):(i?-3.5:5))*Math.PI/180;
  const base=i?46:-66;
  if(pose===11&&i)y=160+y*.73;if(pose===12)y=77+y*.87;if(i&&pose===3)y=75+y*.88;
  [x,y]=[base+(x-base)*Math.cos(r)-(y-590)*Math.sin(r),590+(x-base)*Math.sin(r)+(y-590)*Math.cos(r)]
 }
 const small=y<240?.66:1;
 const size=small*(m.level==='high'?1.26:m.level==='mid'?1:.81);
 let svg='';
 if(m.cat==='hurt'){
  if(/bruise|burn/.test(m.type))svg=ov(0,0,23,14,'#975581',.52)+ov(-3,0,17,7,'#784974',.38);
  else svg=ln('M-17 7L15-8M-8 11L14 1',m.stage==='old'?'#cc967f':'#99434c',3.7)+ln('M-15 0L0-6','#ef9c90',2.3);
  if(m.care==='patch')svg=gp('rotate(-22)',path('M-24-9H24V9H-24Z','#f0c294','#a47254')+ov(0,0,8,7,'#fff2d0')+duo(ov(15,0,2,2,'#aa7048')));
  else if(m.care)svg=gp('rotate(12)',path('M-25-19H25V19H-25Z','#faf7ef','#807d99')+ln('M-24-9L24-13M-24-2L24-6M-24 5L24 1M-24 12L24 8','#bfbdd4',3))
 }else if(wearOnly(m))svg=ln('M-29 12L-9 0L-5 6L28-11M-12 18L20 7',m.type==='crease'?'#687096':'#322847',5,.8)+ln('M-28 16L-12 7M1 7L26-6','#c7cbdb',3);
 else{
  const c=({wet:'#63b8f2',ash:'#423f55',dust:'#cda88d',sand:'#e9c896'})[m.type]||'#734c38';
  svg=ov(-4,1,19,14,c,.74)+ov(15,8,13,8,c,.68)+ov(-21,-15,8,5,c,.8)+ov(17,-21,5,5,c,.68)+ov(28,-7,3,3,c,.85)
 }
 return mv(x,y,svg,size)
}
function layers(a,m,rig){
 let front='',rear='';
 if(!a)return {front,rear};
 const {text:t,wing:w,ear:e,tail:q,horn:h,halo:b,fx}=a;
 if(w){
  const art=wing(w);rear+=duo(art);
  if(/four wings|six wings/.test(t))rear+=mv(0,286,duo(art),.68);
  if(/six wings/.test(t))rear+=mv(0,465,duo(art),.49)
 }
 if(q){
  const part=tail(q);rear+=part;if(/multiple tails|nine tails/.test(t))rear+=duo(gp('rotate(-32 0 555)',part))+gp('scale(-1 1)',part)
 }
 if(/extra arms|four arms|tentacles|ghost-hands/.test(t)){
  const c=t.includes('tentacle')?'#9274b9':'#81bdbd';
  rear+=duo(ln('M49 400Q198 555 278 289',c,43,.83)+ov(280,276,28,50,c,.88)+ln('M72 416Q200 519 276 304','#e9edff',5,.57))
 }
 if(/shadow-body|mist|spectral|spirit-orbit|shadow-tendrils|posses|smoke/.test(fx)){
  const c=/shadow|black/.test(fx)?'#7545ac':'#a4e3ff';
  rear+=duo(path('M2 896Q512 743 254 407Q125 243 322 127Q190 249 333 429Q499 744 2 941Z',c,'none',1,.58)+ln('M61 841Q457 650 280 346',c,17,.47)+star(263,244,26,c)+star(308,751,39,c)+star(218,517,19,'#d5a2f9'))
 }
 if(e)front+=ears(e);if(h)front+=horns(h);
 if(b)front+=mv(0,-121,ov(0,0,124,25,/black/.test(b)?'#211d42':'#fee28b',.9)+ov(0,0,106,16,'#6676ad')+star(88,-15,20,'#fff0b1'));
 if(/cracked-face|ceramic-skin|segmented-face|soul-seam/.test(fx))front+=ln('M-64 99L-45 112L-51 123L-31 129M-45 112L-31 99M61 161L41 170L46 185L31 205M43 171L57 179','#665375',2.8);
 if(/glowing-eyes|hollow-eyes|radial-iris|ghost-reflection|possessed-gaze|stacked-pupil/.test(fx)&&![2,13].includes(m[3]))front+=duo(ov(34,146,15,16,/hollow/.test(fx)?'#251639':'#e468ee',.88)+star(34,146,12,'#fff0ff'));
 if(/curse-forehead|runes|magical markings|skin markings|curse|seal/.test(t))front+=ln('M0 79L11 98L0 113L-11 98ZM-16 97H16M0 73V118','#ab4d9d',3);
 if(/scale|skin marking|armored skin/.test(t))front+=duo(ln('M43 173l5 6 5-6 5 6 6-6M48 180l5 6 5-6','#5593a0',3));
 if(/fang/.test(t))front+=path('M7 192L14 191L10 201Z','#fff','#854754',1);
 if(/puppet-threads/.test(fx))front+=rig.map(o=>ln('M'+o.x+' '+o.y+'V-140','#ffe4a1',2,.9)).join('');
 if(/bp-phantom|spectral|drake|spreading|possessed|ash-contamination|possess|haunt/.test(fx))front+=duo(star(130,215,16,'#9ae7ff')+star(175,355,27,'#bafad5'));
 if(fx)rear+=duo(star(160,128,24,'#d5baf9')+star(194,176,8,'#ffdb95'));
 for(let i=0;i<2;i++){
  const o=rig[i],side=i?'left':'right',d=i?1:-1;
  if(t.includes('prosthetic '+side+' arm'))front+=ln('M'+o.ex+' '+o.ey+'L'+o.x+' '+o.y,'#5c6385',44)+ln('M'+o.ex+' '+o.ey+'L'+o.x+' '+o.y,'#a8bdd1',29)+ov(o.ex,o.ey,25,25,'#465572')+ov(o.ex,o.ey,15,15,'#95cbec');
  if(t.includes('prosthetic '+side+' leg'))front+=mv(d*56,m[29]===2?751:920,path('M-26-49H26L21 110H-21Z','#94aecb','#3b4d7e',5)+ov(0,-34,18,19,'#293358')+star(3,-34,13,'#a8e9ec'));
  if(/claw/.test(t)&&!m[12+i])front+=mv(o.hx,o.hy,[-13,0,13].map(x=>mv(x,12,path('M-6 0L0 33L6 0Z','#c1c0de','#403359',2))).join(''));
  if(t.includes('eyepatch over '+side+' eye'))front+=gp('scale('+d+' 1)',ln('M-78 99L61 155L84 121','#282944',7)+path('M10 129H60L53 162Q27 181 13 154Z','#22243a','#151932',2)+star(35,145,9,'#e1b971'))
 }
 for(const v of a.damage){
  const key=({'cut on cheek':'cut','bruise':'bruise','abrasions':'scrape','bandages':'wrap','mud on skin':'mud','dirty torn clothes':'tear'})[v];if(!key)continue;
  front+=marksAt({cat:/mud|tear/.test(key)?'soil':'hurt',site:key==='cut'?'cheek':key==='tear'?'upper':'arm',type:key,care:key==='wrap'?'wrap':'',level:'mid'},rig,m[29])
 }
 for(const r of a.marks)if(r.site!=='back')front+=marksAt(r,rig,m[29]);
 return {front,rear}
}


return {show,queue,marks,words,panel,appearance,layers,tint,tintBank,overview};
})();bpUI.queue();
