const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]??=({value:"",checked:["safe","keyOnly","needsReview","keys","solutions","source"].includes(id),style:{},classList:{toggle(){}},replaceChildren(...opts){this.value="";this.options=opts},add(o){this.options.push(o)},addEventListener(name,fn){this["evt_"+name]=fn},scrollIntoView(){}});}
const fullCSV=fs.readFileSync(process.argv[2],'utf8'),files=process.argv.slice(3).map(p=>Uint8Array.from(fs.readFileSync(p)));
const createImageBitmap=async b=>{const v=new DataView(await b.arrayBuffer());if(v.getUint32(0)!==0x89504e47||v.getUint32(4)!==0x0d0a1a0a)throw Error("PNG inválido");return {width:v.getUint32(16),height:v.getUint32(20),close(){}}};
const ctx={Blob,TextEncoder,TextDecoder,DecompressionStream,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,fullCSV,files,createImageBitmap,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el}};
vm.createContext(ctx);
(async()=>{const result=await vm.runInContext(source+`
(async()=>{
 setBank(parseInput(fullCSV,"banco.csv"),"Banco Central");
 let report=[];for(const f of files)report.push(await loadCropPackage(f));
 by("allowFacsimile").checked=true;by("keyOnly").checked=false;by("needsReview").checked=false;
 by("qty").value="1";by("search").value="FF-V01-09ED-MUV-P064";pick(false);
 by("search").value="FF-V01-09ED-MU-T046";by("search").evt_input();pick(false,true);
 moveSelected(1,-1);by("title").value="Física - lista piloto";by("layout").value="book";
 let ids=chosen().map(q=>q.id);const cfg=config();
 let z=zip(projectEntries());const bytes=new Uint8Array(await z.arrayBuffer());
 const old=selectionExport();const original=chosen().map(q=>q.id);
 setBank(demo,"reset");const r=await restoreProject(bytes);
 const after=chosen().map(q=>q.id);const loadedCfg=config();
 const doc=zip(docxEntries(chosen(),config()));const docBytes=Array.from(new Uint8Array(await doc.arrayBuffer()));
 selected.clear();const list=restoreSelection(old);const restored=chosen().map(q=>q.id);
 const corrupted=bytes.slice();corrupted[1000]^=1;let refused=false;try{await restoreProject(corrupted)}catch{refused=true}
 return{report,ids,r,after,restored,list,cfg,loadedCfg,refused,size:bytes.length,docBytes,afterCorrupt:chosen().map(q=>q.id)}
})()`,ctx);
assert.deepEqual(Array.from(result.report,x=>x.added),[809,41,56]);assert.equal(result.r.records,20165);assert.equal(result.r.crops,906);assert.equal(result.r.list.restored,2);assert.equal(result.r.list.skipped,0);assert.deepEqual(result.after,result.ids);assert.deepEqual(result.restored,result.ids);assert.deepEqual(result.afterCorrupt,result.ids);assert.deepEqual(Array.from(result.ids),["FF-V01-09ED-MU-T046","FF-V01-09ED-MUV-P064"]);assert.equal(result.loadedCfg.title,result.cfg.title);assert.equal(result.loadedCfg.layout,"book");assert(result.refused);
fs.writeFileSync('/tmp/fabrica_v06.docx',Buffer.from(result.docBytes));console.log("OK: projeto ZIP de",result.size,"bytes; 20165 registros, 906 recortes, ordem, filtros, configuração e seleção restaurados; rejeição de ZIP corrompido.");
})().catch(e=>{console.error(e);process.exit(1)});
