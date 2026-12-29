
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const {root,launch,pageFor,startServer,suite,assert}=require('./helpers.cjs');
(async()=>{
 const checks=suite('scene-action');
 const old='f4123b831393c0ae0593a628b2902bd622093b51';
 const files={'index.html':cp.execFileSync('git',['show',old+':index.html'],{cwd:root,maxBuffer:10e6})};
 const server=await startServer({assetOverrides:files}),browser=await launch();
 const {page:p,context,errors}=await pageFor(browser,server.url,{isMobile:true,hasTouch:true});
 try {
  await checks.test('SCENE-prior-main-to-sword-combo-and-reload',async()=>{
   const owner=await p.evaluate(()=>{
    const id=catalog.character.find(x=>x.value==='1girl').id;
    selected.character=[id];personKey=id;profiles[id]={detail:{},hairPrimary:catalog.hairColor.find(x=>x.value==='golden hair').id};
    renderProfiles();layoutPeople();showMobileTab('people');
    $('favoriteName').value='更新前の設定';$('saveFavorite').click();
    if(!persist())throw Error('save failed');clearTimeout(workingSaveTimer);return id;
  });
   files['index.html']=fs.readFileSync(path.join(root,'index.html'));
   await p.reload();await p.waitForFunction(()=>appReady&&actorFormStorageReady);
   assert(await p.evaluate(id=>!!profiles[id]?.hairPrimary&&favorites.some(f=>f.name==='更新前の設定'),owner));
   await p.evaluate(()=>{showMobileTab('people');setCharacterKind('person')});
   await p.locator('#slLaunch').click();
   const fit=p.locator('#slDialog'),v=p.locator('#vistaDialog'),click=name=>v.getByRole('button',{name}).click();
   await fit.locator('[data-tab="6"]').click();
   const ids=await fit.locator('#tray [data-opt]').evaluateAll(ns=>ns.map(b=>+b.dataset.opt).filter(n=>n>0));
   assert.equal(new Set(ids).size,36);
   await fit.locator('[data-tab="5"]').click();
   await click(/組み合わせ/);assert.equal(await v.locator('.combos button').count(),20);
   await click(/迫真の一閃/);await click(/範囲 すべて/);await click(/試着に追加/);await click(/反映する/);
   const read=()=>p.evaluate(id=>{
    const person=profiles[id];generate();
    return {right:person.studioGear?.right,pose:person.poseActions?.map(a=>a.action),camera:scene.vista?.cine,output:$('positive').value};
   },owner);
   const result=await read();assert.equal(result.right,'weapon|katana');assert(result.pose.includes('arc-edge'));assert.equal(result.camera,'edge');
   assert.match(result.output,/slash toward the viewer/);assert.match(result.output,/extreme foreshortening/);
   assert.equal((result.output.match(/slash toward the viewer/g)||[]).length,1);
   await p.evaluate(()=>{if(!persist())throw Error('save failed');clearTimeout(workingSaveTimer)});
   await p.reload();await p.waitForFunction(()=>appReady&&actorFormStorageReady);assert.deepEqual(await read(),result);
   assert.deepEqual(errors,[]);
   return {legacyFavorite:true,poses:ids.length,combinations:20,camera:result.camera,reload:true};
  });
  checks.save();
 }finally{await context.close();await browser.close();await server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
