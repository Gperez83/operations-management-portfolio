/* Offline logic test of the actual embedded workforce model. */
const fs=require('node:fs'), assert=require('node:assert/strict'), vm=require('node:vm'), path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../workforce-planning/index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const core=script.slice(0,script.indexOf('function render('));
const result=vm.runInNewContext(core+`
const p={productivity:4,productive:7,rate:27,multiplier:1.5};
const rows=defaults().map(d=>calc(d,p));
const t=total(rows);
const filled=rows.map(r=>calc({...r,premium:r.gap},p));
({rows:rows.length,t,filled:total(filled),cost:t.gap*8*p.rate*p.multiplier,sample:calc({demand:29,base:1,premium:0},p),zero:calc({demand:0,base:1,premium:0},p)})
`);
assert.equal(result.rows,21);
assert.equal(result.sample.required,2);
assert.equal(result.sample.gap,1);
assert.equal(result.sample.unserved,1);
assert.equal(result.zero.required,0);
assert.equal(result.zero.surplus,1);
assert.ok(result.t.gap>0);
assert.ok(result.t.coverage<1);
assert.equal(result.t.required,result.t.covered+result.t.gap);
assert.equal(result.filled.gap,0);
assert.equal(result.filled.coverage,1);
assert.equal(result.cost,result.t.gap*324);
console.log('PASS: workforce requirements, coverage, shift-level gaps, gap closure and cost.',JSON.stringify(result.t));
