const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]??=({value:"",checked:["safe","keyOnly","needsReview","keys","solutions","source"].includes(id),style:{},classList:{toggle(){}},replaceChildren(...opts){this.value="";this.options=opts},add(o){this.options.push(o)},addEventListener(name,fn){this["evt_"+name]=fn},scrollIntoView(){}});}
const ctx={Blob,TextEncoder,TextDecoder,DecompressionStream,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,confirm:()=>true,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el},fixture:fs.readFileSync(process.argv[2])};
vm.createContext(ctx);
(async()=>{const r=await vm.runInContext(source+String.raw`
(async()=>{
setBank(demo,"teste");let q=bank[3];selected=new Set([q.id]);toggleReview(q.id);const wasReviewed=reviewed(q);
const fields={enunciado:"Calcule \\(\\frac{2}{3}+\\sqrt{5}\\) e \\(x^{2}+a_{1}+\\sqrt[3]{8}\\). Preço R$ 5 e R$ 7.",alternativas:["\\(\\frac{1}{2}\\)","\\(\\sqrt{x^2+1}\\)","\\(\\frac{\\sqrt{2}}{3}\\)","18"],resolucao:"\\(\\frac{3}{4}\\times 20=15\\)"};
const orig=JSON.stringify(rawBank);saveMath(q,fields);const notReviewed=!reviewed(q);const rawUnchanged=orig===JSON.stringify(rawBank);
let html=paperHtml(chosen(),{...config(),keys:true,solutions:true}),student=docxEntries(chosen(),{...config(),keys:false,solutions:false}),teacher=docxEntries(chosen(),{...config(),keys:true,solutions:true});
const invalid=mathErrors("\\(\\begin{matrix}1\\end{matrix}\\)"),unmatched=mathErrors("\\(x^2"),currency=mathHtml("R$ 5 e R$ 7"),safe=mathHtml("\\(<script>\\)"),base=zip(projectEntries()),saved=new Uint8Array(await base.arrayBuffer());let before=mathView(q).enunciado;q=null;
const restored=await restoreProject(saved),after=mathView(chosen()[0]).enunciado;
const same=refreshBank(rawBank.slice(),"same"),preserved=mathView(chosen()[0]).enunciado===before;
let altered=rawBank.map(x=>x.id===chosen()[0].id?{...x,enunciado:"Mudança apenas para teste do editor."}:x);refreshBank(altered,"altered");const dropped=mathEdits.size===0;
return {html,student:zip(student),teacher:zip(teacher),before,after,wasReviewed,notReviewed,rawUnchanged,invalid,unmatched,currency,safe,restored,same,preserved,dropped};
})()`,ctx);
assert(r.wasReviewed&&r.notReviewed&&r.rawUnchanged&&r.preserved&&r.dropped);assert.equal(r.before,r.after);assert.equal(r.restored.list.restored,1);assert.match(r.html,/<mfrac>/);assert.match(r.html,/<msqrt>/);assert.match(r.html,/<mroot>/);assert.match(r.html,/<msup>/);assert.match(r.html,/<msub>/);assert(r.invalid.length&&r.unmatched.length);assert.equal(r.currency,"R$ 5 e R$ 7");assert(!r.safe.includes("<script>"));fs.writeFileSync('/tmp/leal_math_student.docx',Buffer.from(await r.student.arrayBuffer()));fs.writeFileSync('/tmp/leal_math_teacher.docx',Buffer.from(await r.teacher.arrayBuffer()));console.log("OK: MathML, edição local, gabarito preservado, restauração, atualização, segurança, erros explícitos e Word.");})().catch(e=>{console.error(e);process.exit(1)});
