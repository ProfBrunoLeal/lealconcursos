const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),path=require("path");
const src=fs.readFileSync(path.join(__dirname,"index.html"),"utf8").split("<script>")[1].split("</script>")[0];
let elements={};
function el(id){return elements[id]??={value:id==="topicMode"?"group":id==="profileMode"?"subject":"",checked:["safe","keyOnly","needsReview","keys","solutions","source","includeRelated","preferCrop","avoidVariants"].includes(id),style:{},classList:{toggle(){}},replaceChildren(...opts){this.value="";this.options=opts},add(o){this.options.push(o)},addEventListener(){},scrollIntoView(){}}}
const csv=fs.readFileSync(process.argv[2],"utf8");
const ctx={Blob,TextEncoder,TextDecoder,DecompressionStream,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,confirm:()=>true,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el},csv};
vm.createContext(ctx);
(async()=>{
const r=await vm.runInContext(src+`
(async()=>{
 setBank(parseCSV(csv),"Banco real");const rawBefore=JSON.stringify(rawBank);
 let stats={},source={};for(const q of rawAdapted){const p=pedagogical(q);stats[p.level]=(stats[p.level]||0)+1;source[p.source]=(source[p.source]||0)+1;}
 const chosenSample=bank.find(q=>q.concurso==="ESA"&&keyOK(q)&&pedagogical(q).source==="Estimativa");
 const prev=pedagogical(chosenSample),orig=chosenSample.dificuldade;updatePedology(chosenSample.id,"Difícil");const manual=pedagogical(chosenSample);
 const crit={...filterCriteria(),contest:"ESA",year:"",disc:"Matemática",topic:"",level:"",pedLevel:"",safe:false,keyOnly:true,needsReview:true,allowFacsimile:false,allowOpen:false,search:""};
 const p=profileMatrix(crit,30,true),d=profileMatrix({...crit,disc:""},50,false);
 plan=p.planRows;by("avoidVariants").checked=true;const generated=buildPlan();const idSet=new Set(generated.ids);const mp=new Map(allAvailable().map(q=>[q.id,q]));const picked=generated.ids.map(id=>mp.get(id));const validRows=picked.every(q=>q.concurso==="ESA"&&q.disciplina==="Matemática"&&keyOK(q)&&profileComplete(q)&&!reviewNeeded(q));
 const skeletons=picked.map(simSkeleton).filter(Boolean);const noVariants=new Set(skeletons).size===skeletons.length;
 const same=bank.filter(q=>q.concurso==="ESA"&&q.disciplina==="Matemática"&&simTokens(q).length>=5);
 let best=null;for (const q of same.slice(0,60)){const out=similarQuestions(q,bank);if(out.length){best={anchor:q.id,top:out[0].q.id,score:out[0].score,sameDisc:out.every(v=>disciplineKey(v.q.disciplina)===disciplineKey(q.disciplina))};break}}
 showSimilar(chosenSample.id,false);
 const exactA={...chosenSample,id:"test-a",enunciado:"Três lojas vendem 25 caixas de lápis e recebem 10 caixas extras. Quantas caixas foram vendidas em cada loja?"};const exactB={...exactA,id:"test-b",enunciado:exactA.enunciado.replace("25","50").replace("10","15")};const sy=similarQuestions(exactA,[exactB]);
 selected=new Set([chosenSample.id]);const snapshotBefore=selectionSnapshot(chosenSample), saved=zip(projectEntries()),restored=await restoreProject(new Uint8Array(await saved.arrayBuffer()));const q2=chosen()[0],manualRestore=pedagogical(q2),audit=editorialCSV(),rawSame=rawBefore===JSON.stringify(rawBank);
 by("pedLevel").value="Difícil";by("safe").checked=false;by("keyOnly").checked=false;by("needsReview").checked=false;const fl=filtered();const filterOK=fl.length>0&&fl.every(q=>pedagogical(q).level==="Difícil");
 const unknown= pedagogical({...chosenSample,id:"cropped",facsimile:true,dificuldade:"Não informada"});
 return {records:rawTotal,stats,source,prev,manual,orig,manualRestore,rawSame,snapshotSame:snapshotBefore===selectionSnapshot(q2),restored:restored.list.restored,profileN:p.total,profileQty:p.planRows.reduce((s,x)=>s+x.qty,0),profileRows:p.rows.map(x=>[x.topic,x.n,x.qty,x.eligible]),discQty:d.planRows.reduce((s,x)=>s+x.qty,0),discRows:d.rows.map(x=>[x.disc,x.n,x.qty,x.eligible]),generated:generated.ids.length,unique:idSet.size,validRows,noVariants,report:generated.report,best,synthetic:sy.map(x=>[x.q.id,x.score]),filterOK,filtered:fl.length,unknown,auditOk:audit.includes("Origem do nível")&&audit.includes("Professor")};
})()`,ctx);
assert.equal(r.records,20538);assert(r.rawSame&&r.snapshotSame&&r.restored===1);assert.equal(r.manualRestore.source,"Professor");assert.equal(r.manualRestore.level,"Difícil");assert.equal(r.profileQty,30);assert.equal(r.discQty,50);assert.equal(r.generated,r.unique);assert(r.validRows&&r.noVariants&&r.synthetic[0][1]===1&&r.best.sameDisc&&r.filterOK&&r.auditOk&&r.unknown.level==="Não estimável");
console.log(JSON.stringify(r,null,2));
})().catch(e=>{console.error(e);process.exit(1)})
