/* Offline smoke test: emulate the minimal DOM used by the dashboard and exercise the real script.
   Does not test browser rendering, styling, or accessibility. Run: node tests/dashboard-test.cjs */
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const els=new Map();
class Element{constructor(){this.value='all';this.innerHTML='';this.textContent='';this.listeners={};this.options=[]}add(o){this.options.push(o)}addEventListener(k,cb){this.listeners[k]=cb}setAttribute(){}fire(k){this.listeners[k]()}}
const get=id=>{if(!els.has(id))els.set(id,new Element());return els.get(id)};
const ctx=vm.createContext({document:{getElementById:get},Option:class{constructor(label,value){this.label=label;this.value=value}},console});
vm.runInContext(script,ctx);
assert.match(get('cards').innerHTML,/\$292,000/);
assert.match(get('cards').innerHTML,/94\.98%/);
assert.match(get('recommendation').textContent,/West Venue/);
assert.equal((get('table').innerHTML.match(/<tr>/g)||[]).length,3);
get('location').value='West Venue';get('location').fire('change');
assert.match(get('cards').innerHTML,/\$98,000/);assert.match(get('cards').innerHTML,/33\.88%/);
assert.equal((get('table').innerHTML.match(/<tr>/g)||[]).length,1);
get('period').value='2026-10';get('period').fire('change');
assert.match(get('cards').innerHTML,/\$92,500/);
get('period').value='all';get('period').fire('change');assert.equal((get('table').innerHTML.match(/<tr>/g)||[]).length,1);
get('reset').fire('click');assert.match(get('cards').innerHTML,/\$292,000/);
assert.equal((get('table').innerHTML.match(/<tr>/g)||[]).length,3);
assert.match(get('trend').innerHTML,/<rect/);
console.log('PASS: dashboard logic, filter events, reset, location comparison, KPI calculations.');
