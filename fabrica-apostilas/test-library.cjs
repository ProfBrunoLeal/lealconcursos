const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),path=require("path"),crypto=require("crypto");
const src=fs.readFileSync(path.join(__dirname,"index.html"),"utf8").split("<script>")[1].split("</script>")[0];
const els={};function el(id){return els[id]??={value:id==="topicMode"?"group":id==="chapterMode"?"discipline":id==="profileMode"?"subject":"",checked:["safe","keyOnly","needsReview","keys","solutions","source","includeRelated","preferCrop","avoidVariants","fullCover","contents","pageNumbers","keyTable","nameLine"].includes(id),style:{},classList:{toggle(){}},replaceChildren(...opts){this.value="";this.options=opts},add(o){this.options.push(o)},addEventListener(){},scrollIntoView(){}}}
const createImageBitmap=async b=>{const d=new Uint8Array(await b.arrayBuffer()),v=new DataView(d.buffer);if(v.getUint32(0)===0x89504e47)return {width:v.getUint32(16),height:v.getUint32(20),close(){}};if(d[0]===255&&d[1]===216){let p=2;while(p+8<d.length){if(d[p]!==255){p++;continue}const marker=d[p+1],len=v.getUint16(p+2);if([0xc0,0xc1,0xc2,0xc3].includes(marker))return {height:v.getUint16(p+5),width:v.getUint16(p+7),close(){}};p+=2+len}}throw Error("Imagem inválida")};
const ctx={Blob,TextEncoder,TextDecoder,DecompressionStream,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,crypto:crypto.webcrypto,confirm:()=>true,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el},csv:fs.readFileSync(process.argv[2],"utf8"),file:Uint8Array.from(fs.readFileSync(process.argv[3])),logo:Uint8Array.from(fs.readFileSync(process.argv[4])),createImageBitmap};vm.createContext(ctx);
(async()=>{
const r=await vm.runInContext(src+`
(async()=>{
 setBank(parseCSV(csv),"Banco real");const original=JSON.stringify(rawBank),count=rawTotal;
 const asset=await loadCropPackage(file);
 const qcrop=allAvailable().find(q=>cropSets.has(q.id)&&supportIds(q).some(id=>supportCropSets.has(id))&&!hardMissing(q));
 if(!qcrop)throw Error("Questão com apoio visual ausente no teste");
 const texts=bank.filter(q=>!q.facsimile&&!q.localOpen&&!mathHasErrors(q)&&q.alternativas.length>=3&&q.enunciado.length>25&&eligibleRepair(q)&&q.concurso==="ESA");
 const [q1,q2,unrelated]=texts;
 const vlogo=await cropImage(logo,"LEAL_Logotipo_Oficial.jpg");figures.set("brand:logo",vlogo);
 // User-created local editorial improvements are tested on a mock-only copy, not written to the bank.
 saveMath(q1,{enunciado:q1.enunciado+"\\nQuestão para conferência.",alternativas:q1.alternativas,resolucao:q1.resolucao});
 saveMath(unrelated,{enunciado:unrelated.enunciado+"\\nNota local fora desta edição.",alternativas:unrelated.alternativas,resolucao:unrelated.resolucao});
 by("title").value="Caderno piloto — Naval";by("author").value="Prof. Bruno Leal";by("layout").value="doses";by("chapterMode").value="topic";by("series").value="LEAL — Teste biblioteca";
 selected=new Set([qcrop.id,q1.id]);updatePedology(q1.id,"Média");
 const saved1=librarySave(true,"Naval; Matemática","Primeira edição"),mid=saved1.m.id,id1=saved1.v.id,v1=copyJSON(saved1.v);const raw1=JSON.stringify(v1);
 const originalDoc=docxEntries(chosen(),config())["word/document.xml"];
 by("title").value="Caderno piloto — atualizado";selected.add(q2.id);
 saveMath(q1,{enunciado:q1.enunciado+"\\nSegunda revisão local.",alternativas:q1.alternativas,resolucao:q1.resolucao});
 const saved2=librarySave(false,"Naval; Matemática","Segunda edição"),id2=saved2.v.id;
 const unchangedDuplicate=librarySave(false,"Naval; Matemática","Segunda edição").unchanged;
 const versionsKept=materials.get(mid).versions.length===2&&JSON.stringify(materials.get(mid).versions[0])===raw1;
 const open1=libraryOpen(mid,id1);const editsRestored=mathView(chosen()[1]).enunciado.endsWith("Questão para conferência.")&&mathEdits.has(unrelated.id);
 const restoredTitle=config().title,firstIds=chosen().map(q=>q.id),open2=libraryAppend(mid,id2),appendIds=chosen().map(q=>q.id),appendTitle=config().title;
 const duplicate=libraryDuplicate(mid,id1);const dupCount=duplicate.versions[0].selection.items.length,metadata={copies:materials.size,original:materials.get(mid).versions.length,duptitle:duplicate.title};
 const savedBackup=libraryObject(),reimport=libraryMerge(copyJSON(savedBackup));let invalid=false;const beforeInvalid=JSON.stringify(libraryObject());try{libraryMerge({schema:LIB_SCHEMA,materials:[{}]})}catch{invalid=beforeInvalid===JSON.stringify(libraryObject())}
 const conflict=copyJSON(savedBackup);conflict.materials[0].versions[0].title="Conflito de importação";const clash=libraryMerge(conflict),again=libraryMerge(conflict);const preservedOriginal=JSON.stringify(materials.get(mid).versions[0])===raw1;
 const prevSel=JSON.stringify(chosen().map(q=>q.id));figures.delete("brand:logo");const refused=libraryOpen(mid,id1);const noMutation=!refused.ok&&refused.logoChanged&&prevSel===JSON.stringify(chosen().map(q=>q.id));figures.set("brand:logo",vlogo);
 const savedParts=cropSets.get(qcrop.id);cropSets.delete(qcrop.id);const refusedCrop=libraryOpen(mid,id1);cropSets.set(qcrop.id,savedParts);
 const archiveEntries=materialArchiveEntries(materials.get(mid),v1),archiveBlob=zip(archiveEntries),archivedRaw=JSON.parse(archiveEntries["banco.json"]).length,manifest=JSON.parse(archiveEntries["projeto.json"]);
 const originalUnchanged=original===JSON.stringify(rawBank)&&rawTotal===count;
 materials=new Map();activeMaterial="";activeEdition="";
 const restored=await restoreProject(new Uint8Array(await archiveBlob.arrayBuffer())),archiveSelection=chosen().map(q=>q.id),archiveDoc=docxEntries(chosen(),config())["word/document.xml"],archiveQ=chosen()[0],archiveExact=compatibleEdition(v1).exact;
 const archiveState={title:config().title,math:mathView(chosen()[1]).enunciado,logo:!!coverLogo(),active:activeMaterial,materialCount:materials.size,versions:materials.get(mid)?.versions.length,missing:hardMissing(archiveQ)};
 // Authoral demonstration packaged separately, with two immutable editions; no real database content.
 materials=new Map();setBank(demo,"Acervo demonstrativo");figures.set("brand:logo",await cropImage(logo,"LEAL_Logotipo_Oficial.jpg"));by("title").value="Matemática em Doses Homeopáticas — Demonstração";by("author").value="Prof. Bruno Leal";by("layout").value="doses";by("series").value="Fábrica de Apostilas";by("chapterMode").value="topic";selected=new Set(bank.slice(0,4).map(q=>q.id));let demo1=librarySave(true,"Demonstração; Matemática","Exemplo autoral de catálogo — não é material de aluno");selected=new Set(bank.slice(0,6).map(q=>q.id));let demo2=librarySave(false,"Demonstração; Matemática","Segunda edição com duas questões acrescentadas");const demoBackup=JSON.stringify(libraryObject(),null,2),demoArchive=zip(materialArchiveEntries(demo2.m,demo2.v));
 return {count,asset,versionsKept,unchangedDuplicate,open1:open1.ok,editsRestored,firstIds,restoredTitle,open2:{added:open2.added,duplicates:open2.duplicates},appendIds,appendTitle,dupCount,metadata,reimport,invalid,clash,again,preservedOriginal,noMutation,refusedCrop:!refusedCrop.ok,archivedRaw,archiveBytes:archiveBlob.size,manifest,originalUnchanged,restored,archiveSelection,docEqual:originalDoc===archiveDoc,archiveExact,archiveState,demoBackup,demoArchive};
})()`,ctx);
assert.equal(r.count,20538);assert(r.versionsKept&&r.unchangedDuplicate&&r.open1&&r.editsRestored&&r.open2.added===1&&r.open2.duplicates===2&&r.appendTitle===r.restoredTitle&&r.dupCount===2&&r.metadata.original===2);assert(r.invalid&&r.reimport.duplicates===3&&r.clash.conflicts===1&&r.again.conflicts===0&&r.preservedOriginal);assert(r.noMutation&&r.refusedCrop&&r.originalUnchanged&&r.archivedRaw===2&&r.manifest.crops.length>0&&r.manifest.supportCrops.length>0);assert(r.restored.materialArchive&&r.restored.records===2&&r.restored.list.restored===2&&r.docEqual&&r.archiveExact&&r.archiveState.logo&&!r.archiveState.missing&&r.archiveState.materialCount===1&&r.archiveState.versions===1);
fs.writeFileSync("/tmp/fab17/Biblioteca_Demonstrativa_LEAL.json",r.demoBackup);fs.writeFileSync("/tmp/fab17/Arquivo_Demonstrativo_Edicao_02.zip",Buffer.from(await r.demoArchive.arrayBuffer()));
delete r.demoBackup;delete r.demoArchive;delete r.manifest;console.log(JSON.stringify(r,null,2));
})().catch(e=>{console.error(e);process.exit(1)})
