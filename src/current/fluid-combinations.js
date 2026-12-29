
// Keep each fluid, its states, and its destinations together.
(function(){
  if(window.__fluidGroupsV1)return;
  window.__fluidGroupsV1=true;
  const fields=['fluidType','fluidState','fluidTarget'];
  const titles=['種類','状態','付着先'];
  const style=document.createElement('style');
  style.textContent='dialog.fluidGroupDialog{height:min(90dvh,850px);max-height:90dvh;overflow:hidden;padding:0;display:flex;flex-direction:column}dialog.fluidGroupDialog:not([open]){display:none}dialog.fluidGroupDialog .fluidGroupEditor{min-height:0;flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:16px 16px calc(24px + env(safe-area-inset-bottom));display:block}dialog.fluidGroupDialog .fluidGroupEditor>h3{margin:0 0 12px}.fluidGroupRow{padding:12px;border:1px solid var(--border,#496070);border-radius:12px;display:grid;gap:9px;margin-bottom:12px}.fluidGroupRow select{width:100%;min-height:42px;background:var(--surface,#192535);color:inherit;border:1px solid #617180;border-radius:8px}.fluidGroupChoices{display:flex;flex-wrap:wrap;gap:7px}.fluidGroupChoices label{padding:7px 10px;border:1px solid #617180;border-radius:9px}.fluidGroupChoices input{margin-right:5px}.fluidGroupActions{display:flex;gap:8px;margin-bottom:12px}.fluidGroupActions button{min-height:40px}';
  document.head.append(style);
  function rows(field){return [...(adultPresets[field]?.items||[]),...(adultCustom[field]||[])].map(row=>{const e=personOptionEdits["adult:"+field+"|"+row[0]];return e?[row[0],e.name,e.group]:row});}
  function name(field,value){return rows(field).find(row=>row[0]===value)?.[1]||value;}
  function groups(adult){
    if(!Array.isArray(adult.fluidGroups)){
      const old=fields.map(field=>asList(adult[field]));
      adult.fluidGroups=old.some(values=>values.length)?[{type:old[0][0]||'',states:old[1],targets:old[2]}]:[];
    }
    return adult.fluidGroups;
  }
  const previousPrompt=adultPersonPrompt;
  adultPersonPrompt=function(person,people){
    const adult=adultScene.people?.[person?.id];
    if(!adult||!adultReadyFor(people))return previousPrompt.apply(this,arguments);
    const old=fields.map(field=>adult[field]);
    fields.forEach(field=>adult[field]=[]);
    let output;
    try{output=previousPrompt.apply(this,arguments)}finally{fields.forEach((field,i)=>adult[field]=old[i]);}
    const phrases=[];
    for(const group of groups(adult)){
      if(!group?.type)continue;
      const type=personOutputValue('adult:fluidType',group.type);
      const states=asList(group.states).map(value=>personOutputValue('adult:fluidState',value));
      const targets=asList(group.targets).map(value=>personOutputValue('adult:fluidTarget',value));
      if(!targets.length){phrases.push([type,...states].filter(Boolean).join(' '));continue;}
      for(const target of targets)phrases.push([type,...states,target].filter(Boolean).join(' '));
    }
    return [...output,...new Set(phrases)];
  };
  function render(){
    if(!adultReady())return;
    const person=allPeople().find(item=>item.id===personKey)||allPeople()[0];
    const tile=$('adultDashboard')?.querySelector('[data-adult-card="fluids"]');
    if(!person||!tile)return;
    const adult=adultScene.people[person.id]??={};
    const list=groups(adult),launch=tile.querySelector(':scope>.personLaunch');
    if(!launch)return;
    const entries=list.map((group,index)=>({
      name:[name('fluidType',group.type),asList(group.states).map(v=>name('fluidState',v)).join('・'),asList(group.targets).map(v=>name('fluidTarget',v)).join('・')].filter(Boolean).join(' → '),
      open:()=>openGroups(group),
      remove:()=>{list.splice(index,1);dirty();render()}
    }));
    renderUnifiedCard(tile,launch,'体液・付着',entries.filter(x=>x.name));
    launch.onclick=()=>openGroups();function openGroups(start){
      const dialog=document.createElement('dialog');dialog.className='fluidGroupDialog';
      const panel=node('div',undefined,'fluidGroupEditor');
      panel.append(node('h3','体液・付着の組み合わせ'));
      dialog.append(panel);adGroupFrame(dialog,panel,person,list,rows,name,render,start);document.body.append(dialog);
      dialog.addEventListener('close',()=>{dialog.remove();render()},{once:true});dialog.showModal();
    };
  }
  const oldRender=renderAdultDashboard;
  renderAdultDashboard=function(){const result=oldRender.apply(this,arguments);render();return result};
  if(window.appReady)renderAdultDashboard(true);
})();
