const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),crypto=require("crypto");
const src=fs.readFileSync(__dirname+"/index.html","utf8").split("<script>")[1].split("</script>")[0];
const els={};function el(id){return els[id]??={value:id==="topicMode"?"group":id==="chapterMode"?"discipline":id==="profileMode"?"subject":"",checked:["safe","keyOnly","needsReview","keys","solutions","source","includeRelated","preferCrop","avoidVariants","fullCover","contents","pageNumbers","keyTable","nameLine"].includes(id),style:{},classList:{toggle(){}},replaceChildren(...opts){this.value="";this.options=opts},add(o){this.options.push(o)},addEventListener(){},scrollIntoView(){}}}
const createImageBitmap=async b=>{const d=new Uint8Array(await b.arrayBuffer()),v=new DataView(d.buffer);if(v.getUint32(0)===0x89504e47)return {width:v.getUint32(16),height:v.getUint32(20),close(){}};if(d[0]===255&&d[1]===216){let p=2;while(p+8<d.length){if(d[p]!==255){p++;continue}const marker=d[p+1],len=v.getUint16(p+2);if([0xc0,0xc1,0xc2,0xc3].includes(marker))return {height:v.getUint16(p+5),width:v.getUint16(p+7),close(){}};p+=2+len}}throw Error("Imagem inválida")};
const csv=fs.readFileSync(process.argv[2]),ap=fs.readFileSync(process.argv[3]),visual=fs.readFileSync(process.argv[4]),manifest=JSON.parse(fs.readFileSync(process.argv[5],"utf8")),logo=fs.readFileSync(process.argv[6]);
const pack=manifest.assets.find(x=>x.sha256===crypto.createHash("sha256").update(visual).digest("hex"));assert(pack);
const selectedManifest={...manifest,revision:manifest.revision+"-teste",assets:[pack]};
const mockFiles=new Map([[manifest.bank.path,new Blob([csv])],[manifest.supports.path,new Blob([ap])],[pack.path,new Blob([visual])],["LEAL_SINCRONIZACAO.json",new Blob([JSON.stringify(selectedManifest)])]]);
const reader=async p=>{const f=mockFiles.get(p);if(!f)throw Error("not found "+p);return f};
const ctx={Blob,TextEncoder,TextDecoder,DecompressionStream,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,crypto:crypto.webcrypto,confirm:()=>true,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el},reader,manifest,selectedManifest,logo:Uint8Array.from(logo),createImageBitmap};vm.createContext(ctx);
(async()=>{const r=await vm.runInContext(src+`
(async()=>{
 let stage=await syncStage(reader,manifest);let badHash=false,badCount=false,badPath=false,badDuplicate=false;
 try{await syncStage(reader,{...manifest,bank:{...manifest.bank,sha256:"0".repeat(64)}})}catch{badHash=true}
 try{validateSyncRows(stage.raw,stage.raw.length+1,"questões")}catch{badCount=true}
 try{validateSyncManifest({...manifest,bank:{...manifest.bank,path:"../LEAL_Questoes.csv"}})}catch{badPath=true}
 try{validateSyncRows([...stage.raw,stage.raw[0]],stage.raw.length+1,"questões")}catch{badDuplicate=true}
 // Initial demo can be replaced when unused.
 const initial=syncDiff(stage),init=syncApplyStage(stage);
 // Simulate a proper prefix version before the last actual 95 questions.
 setBank(stage.raw.slice(0,-95),"Banco anterior");setSupports(stage.ap.slice(0,-9));
 const cropBytes=await syncReadChecked(reader,selectedManifest.assets[0]),pkg=await loadCropPackage(new Uint8Array(cropBytes));
 const q1=allAvailable().find(q=>cropSets.has(q.id)&&supportIds(q).some(id=>supportCropSets.has(id))&&!hardMissing(q));
 const q2=bank.find(q=>q.concurso==="ESA"&&eligibleRepair(q)&&q.alternativas.length>=3&&!q.facsimile&&!mathHasErrors(q));
 selected=new Set([q1.id,q2.id]);by("title").value="Teste preservação";by("layout").value="doses";by("chapterMode").value="topic";figures.set("brand:logo",await cropImage(logo,"logo.jpg"));
 saveMath(q2,{enunciado:q2.enunciado+"\\nAjuste editorial local.",alternativas:q2.alternativas,resolucao:q2.resolucao});updatePedology(q2.id,"Média");
 const book=librarySave(true,"Teste","Versão segura");const bookSnap=JSON.stringify(book.v),doc=docxEntries(chosen(),config())["word/document.xml"];const oldSelected=JSON.stringify(chosen().map(x=>x.id)),nBefore=cropSets.size;
 const before=syncDiff(stage),r=syncApplyStage(stage),preserved=JSON.stringify(chosen().map(q=>q.id))===oldSelected&&mathEdits.has(q2.id)&&coverLogo()&&cropSets.size===nBefore&&JSON.stringify(materials.get(book.m.id).versions[0])===bookSnap&&activeMaterial===book.m.id;
 const docSame=doc===docxEntries(chosen(),config())["word/document.xml"];
 const beforeMissing=JSON.stringify(rawBank),tampered={...stage,raw:stage.raw.map((q,i)=>i===0?{...q,"Enunciado Integral":"MUDANÇA SIMULADA"}:q)};
 const diff=syncDiff(tampered),rejected=syncApplyStage(tampered),safeBlock=!rejected.applied&&JSON.stringify(rawBank)===beforeMissing;
 // Simulate first use of an on-demand group, no duplicate import on second read.
 setBank(stage.raw,"Banco");setSupports(stage.ap);syncReader=reader;syncManifest=selectedManifest;syncApplied={revision:selectedManifest.revision,raw:rawBank,ap:rawSupports};
 const assets=await syncLoadAssets(selectedManifest.assets[0].group),repeat=await syncLoadAssets(selectedManifest.assets[0].group);
 // Archived material must be explicitly expanded, even if IDs exist in the central bank.
 bankLabel="Edição arquivada — teste";const blockedArchive=syncDiff(stage);
 // No-op on same pair.
 bankLabel="Banco";const same=syncApplyStage(stage);
 return {badHash,badCount,badPath,badDuplicate,initial,init:{records:init.records,applied:init.applied},pkg,before,applied:r.applied,records:r.records,supports:r.supports,selected:r.selected,preserved:!!preserved,docSame,rsel:r.result?.sel,diffChanged:diff.changed.length,safeBlock,assets,repeat,archivedBlocked:!blockedArchive.safe,same:same.unchanged};
})()`,ctx);assert(r.badHash&&r.badCount&&r.badPath&&r.badDuplicate&&r.initial.pristineDemo&&r.init.applied&&r.init.records===20538);assert(r.before.safe&&r.before.added===95&&r.applied&&r.records===20538&&r.supports===797&&r.selected===2&&r.preserved&&r.docSame&&r.rsel.skipped===0);assert(r.diffChanged===1&&r.safeBlock&&r.assets.added===135&&r.assets.supportAdded===17&&r.repeat.ignored===1&&r.archivedBlocked&&r.same);console.log(JSON.stringify(r,null,2))})().catch(e=>{console.error(e);process.exit(1)})
