const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]??=({value:"",checked:["safe","keyOnly","needsReview","keys","solutions","source"].includes(id),style:{},classList:{toggle(){}},replaceChildren(){this.value="";this.options=[]},add(o){this.options.push(o)},addEventListener(){},scrollIntoView(){}});}
if(!process.argv[2]||!process.argv[3])throw Error("Uso: node test-v05.cjs banco.csv pacote.zip");
const fullCSV=fs.readFileSync(process.argv[2],'utf8'),fixture=Uint8Array.from(fs.readFileSync(process.argv[3]));
// Na simulação Node, lê largura/altura do PNG. No Edge a função nativa decodifica a imagem.
const createImageBitmap=async b=>{const v=new DataView(await b.arrayBuffer());if(v.getUint32(0)!==0x89504e47||v.getUint32(4)!==0x0d0a1a0a)throw Error("PNG inválido");return {width:v.getUint32(16),height:v.getUint32(20),close(){}}};
const ctx={Blob,TextEncoder,TextDecoder,DecompressionStream,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,fullCSV,fixture,createImageBitmap,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el}};
vm.createContext(ctx);
(async()=>{const result=await vm.runInContext(source+`
(async()=>{
 setBank(parseInput(fullCSV,"banco.csv"),"Banco Central");const initial=bank.length;
 const r=await loadCropPackage(fixture);
 by("allowFacsimile").checked=true;by("keyOnly").checked=false;by("needsReview").checked=false;by("search").value="FME-V02-10ED-LOG-Q136";
 const found=filtered();const q=found[0];
 if(!q)throw Error("Q136 não encontrada");
 const c={title:"Teste FME",subtitle:"LEAL",keys:true,solutions:true,source:true,layout:"book"},html=paperHtml([q],c),doc=zip(docxEntries([q],c));
 const multi=[...cropSets.entries()].find(([id,parts])=>parts.length>1);
 const multiQ=allAvailable().find(x=>x.id===multi[0]);const multiDoc=zip(docxEntries([multiQ],c));const second=await loadCropPackage(fixture);
 return {initial,after:bank.length, r,second,found:found.map(q=>q.id),q136:cropSets.get(q.id).map(x=>x.name),multi:multi?.[0],multiCount:multi?.[1].length,html,links:sourceLinks(q),doc:Array.from(new Uint8Array(await doc.arrayBuffer())),multiDoc:Array.from(new Uint8Array(await multiDoc.arrayBuffer()))};
 })()`,ctx);
assert.equal(result.initial,11292);assert.equal(result.after,11292);assert.equal(result.r.added,194);assert.equal(result.r.loadedParts,205);assert.equal(result.second.added,0);assert.deepEqual(Array.from(result.found),["FME-V02-10ED-LOG-Q136"]);assert.equal(result.q136[0],"questoes/FME-V02-10ED-LOG-Q136.png");assert(result.multiCount>1);assert.match(result.html,/class="paper-crop"/);assert(!result.html.includes("Enunciado integral"));assert.match(result.links,/1lD7lxfdV2RoQjL7-pwO-ZIe6-BZ6Q9q4/);fs.writeFileSync("/tmp/fabrica_v05.docx",Buffer.from(result.doc));fs.writeFileSync("/tmp/fabrica_v05_multi.docx",Buffer.from(result.multiDoc));console.log("OK: ZIP real FME 194 questões/205 recortes, identificadores, várias partes, duplicidade, link e DOCX.",result.r,result.multi,result.multiCount);
})().catch(e=>{console.error(e);process.exit(1)});
