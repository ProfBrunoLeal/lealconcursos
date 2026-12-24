const fs=require('fs'), vm=require('vm'), assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/matematica-em-movimento.html','utf8');
const script=fs.readFileSync(__dirname+'/math-studio.js','utf8');
const ids=new Map();
class El {constructor(){this.children=[];this.listeners={};this.style={setProperty(){}};this.classes=new Set();this.classList={add:x=>this.classes.add(x),toggle:(x,b)=>b?this.classes.add(x):this.classes.delete(x)};this.hidden=false;this.disabled=false;this.checked=false;this.textContent='';this.value='';this.parentElement={};}append(...els){this.children.push(...els);}replaceChildren(){this.children=[];}addEventListener(s,f){this.listeners[s]=f;}fire(s){this.listeners[s]({preventDefault(){}});}focus(){}querySelector(s){if(s==='input:checked')return this.children.flatMap(x=>x.children).find(x=>x.checked);if(s==='input')return this.children[0];}querySelectorAll(s){return this.children.filter(x=>x.className==='option');}getBoundingClientRect(){return {width:320,height:280};}getContext(){return new Proxy({},{get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});}}
for(const m of html.matchAll(/\bid="([^"]+)"/g)){assert(!ids.has(m[1]),'duplicate: '+m[1]);ids.set(m[1],new El());}
for(const [id,val] of Object.entries({'side-a':3,'side-b':4,angle:45,'percent-base':200,'percent-rate':25}))ids.get(id).value=val;
const context={console,document:{getElementById:id=>{assert(ids.has(id),id);return ids.get(id);},createElement:()=>new El()},window:{devicePixelRatio:1,addEventListener(){}},Intl,Date,Math,Number};vm.createContext(context);vm.runInContext(script,context);
const el=id=>ids.get(id), evaluate=s=>vm.runInContext(s,context);
assert.equal(el('pyth-result').textContent,'9 + 16 = 25 · c = 5');
for(let a=2;a<=10;a++)for(let b=2;b<=10;b++){el('side-a').value=a;el('side-b').value=b;el('side-a').fire('input');assert.equal(el('area-c').textContent,a*a+b*b);}
el('pyth-reset').fire('click');assert.equal(el('area-c').textContent,25);
for(let deg=25;deg<=90;deg++){el('angle').value=deg;el('angle').fire('input');assert.equal(el('angle-result').textContent,`α = β = ${deg}°`);}
for(let r=0;r<=100;r++){el('percent-rate').value=r;el('percent-rate').fire('input');assert.equal(el('percent-grid').children.filter(x=>x.classes.has('filled')).length,r);assert.equal(el('percent-value').textContent,String(2*r));}
const expected=[1,0,2,3,1,2,0,3,2,1,0,3];
assert.deepEqual(Array.from(evaluate('questions.map(q=>q.correct)')),expected);
const initial=el('question-text').textContent;
for(let i=0;i<12;i++){
 const q=evaluate('questions[current]');const opts=el('question-options').children.slice(1);
 assert.equal(opts.length,4);opts[q.correct].children[0].checked=true;opts[q.correct].children[0].fire('change');el('question-form').fire('submit');assert.equal(el('feedback').className,'feedback good');assert.equal(el('steps').children.length,q.steps.length);assert(el('resolution').hidden===false);el('next-button').fire('click');
}
assert.equal(el('question-text').textContent,initial);el('next-button').fire('click');const q=evaluate('questions[current]');const wrong=(q.correct+1)%4;el('question-options').children[wrong+1].children[0].checked=true;el('question-form').fire('submit');assert.equal(el('feedback').className,'feedback bad');el('daily-button').fire('click');assert.equal(el('question-text').textContent,initial);
console.log('PASS: 81 triangles, 66 angles, 101 percentages and all 12 questions; correct/incorrect flows and return to daily challenge.');
