
const assert=require('node:assert/strict');
const added=['waist','brush','kick','shield','edge','iai','pierce','blaze','twin','crimson','quake','cannon','ward','chrono','rift','rush','divine'].map(k=>'arc-'+k);

// The catalog also contains custom items. Remove only the checked new rows
// before comparing every original item, including its sequence and metadata.
module.exports=function upgradeDefinitions(oldText,newText){
 const before=JSON.parse(oldText),after=JSON.parse(newText);
 const ids=added.map(id=>'pose-v39-'+id);
 const rows=after.catalog.pose.filter(r=>ids.includes(r.id));
 assert.deepEqual(rows.map(r=>r.id),ids);
 assert(rows.every(r=>r.name.trim()&&r.value.trim()&&r.group.trim()));
 after.catalog.pose=after.catalog.pose.filter(r=>!ids.includes(r.id));
 if(before.poseDefinitions){
  const actions=after.poseDefinitions.filter(([id])=>added.includes(id));
  assert.deepEqual(actions,rows.map(({id,...r},i)=>[added[i],{...r,id:added[i]}]));
  after.poseDefinitions=after.poseDefinitions.filter(([id])=>!added.includes(id));
 }
 assert.deepEqual(after,before);
};
