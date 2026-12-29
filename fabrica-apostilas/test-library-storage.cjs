const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),crypto=require("crypto");
const src=fs.readFileSync(__dirname+"/index.html","utf8").split("<script>")[1].split("</script>")[0];
let disk=null;
// Simulate the async transaction boundary, not the actual browser engine.
const later=f=>setImmediate(f);
const fakeDB={objectStoreNames:{contains:()=>true},transaction(){let tx={abort(){later(()=>tx.onabort?.())},objectStore(){return {get(){const rq={};later(()=>{rq.result=disk?JSON.parse(JSON.stringify(disk)):undefined;rq.onsuccess?.()});return rq},put(x){disk=JSON.parse(JSON.stringify(x));later(()=>tx.oncomplete?.());return {}}}}};return tx}};
const idb={open(){const rq={};later(()=>{rq.result=fakeDB;rq.onsuccess?.()});return rq}};
function context(){const els={};function el(id){return els[id]??={value:id==="topicMode"?"group":"",checked:["safe","keyOnly","needsReview","keys","solutions","source"].includes(id),style:{},classList:{toggle(){}},replaceChildren(...opts){this.value="";this.options=opts},add(o){this.options.push(o)},addEventListener(){},scrollIntoView(){}}}const c={console,Blob,TextEncoder,TextDecoder,DecompressionStream,DataView,Uint8Array,URL,Math,Set,Map,JSON,String,Number,crypto:crypto.webcrypto,indexedDB:idb,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el}};vm.createContext(c);vm.runInContext(src,c);return c;}
const delay=()=>new Promise(r=>setTimeout(r,30));
(async()=>{
 const a=context(),b=context();await delay();
 await vm.runInContext('(async()=>{selected=new Set(bank.slice(0,2).map(q=>q.id));by("title").value="Material da aba A";librarySave(true);await libPersistChain})()',a);
 const aId=disk.materials[0].id;
 await vm.runInContext('(async()=>{selected=new Set(bank.slice(0,3).map(q=>q.id));by("title").value="Material da aba B";librarySave(true);await libPersistChain})()',b);
 assert.equal(disk.materials.length,2);assert(disk.materials.some(m=>m.id===aId));
 const c=context();await delay();await vm.runInContext('libPersistChain',c);
 assert.equal(vm.runInContext('materials.size',c),2);console.log("OK: contrato assíncrono simulado; escrita lê e mescla versões já armazenadas, reload recupera os dois materiais; Edge real ainda pendente.");
})().catch(e=>{console.error(e);process.exit(1)})
