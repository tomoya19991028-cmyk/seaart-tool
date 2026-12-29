
const assert=require('node:assert/strict');

// Transform only frozen reference output. The current output always enters
// the original deep comparison untouched, including subject order and panels.
function expectedR1(outputs){
 assert.equal(outputs.length,210);
 let pairs=0;
 const reword=text=>text.replaceAll('left eye purple eyes, right eye green eyes',()=>{
  pairs++;
  return 'purple left eye, green right eye';
 });
 const expected=outputs.map(o=>({...o,positive:reword(o.positive),manga:reword(o.manga),panels:o.panels.map(reword)}));
 assert.equal(pairs,798,'all known R1 heterochromia pairs');
 return expected;
}

function expectedSeparatedPeople(cases){
 const old='\n\nBREAK\n\n1girl, 1girl\n\nBREAK\n\n1boy, 1boy\n\nBREAK\n\n';
 const clean='\n\nBREAK\n\n1girl\n\nBREAK\n\n1boy\n\nBREAK\n\n';
 const expected=structuredClone(cases);
 assert.equal(Object.keys(expected).length,21);
 for(const model of ['standard','illustrious','anima','sdxl','noobai','pony']){
  for(const mode of ['standard','strong']){
   const row=expected[model+'/'+mode];
   assert(row.positive.includes(old),'original duplicated subject tags for '+model+'/'+mode);
   row.positive=row.positive.replace(old,clean);
  }
 }
 return expected;
}
module.exports={expectedR1,expectedSeparatedPeople};
