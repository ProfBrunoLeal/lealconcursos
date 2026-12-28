const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]??=({value:"",checked:["safe","keyOnly","needsReview","keys","solutions","source"].includes(id),style:{},classList:{toggle(){}},replaceChildren(){this.value="";this.options=[]},add(o){this.options.push(o)},addEventListener(){},scrollIntoView(){}});}
const fullCSV=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):"";
const ctx={Blob,TextEncoder,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,fullCSV,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el}};
vm.createContext(ctx);
(async()=>{const result=await vm.runInContext(source+`
(async()=>{
 const base={concurso:"Teste",ano:"2027",disciplina:"Matemática",gabarito_status:"Oficial definitivo"};
 const rows=[{...base,id:"Q1",enunciado:"Calcule o valor de 20 dividido por 4.",formato:"Discursiva",gabarito:"5",resolucao:"20/4=5."},{...base,id:"Q2",enunciado:"Questão vinculada à página de origem; transcrição pendente.",formato:"Múltipla escolha",gabarito:"B"},{...base,id:"Q3",enunciado:"Questão vinculada à página do caderno de origem; transcrição pendente.",gabarito:"C",formato:"Certo ou errado"},{...base,id:"Q4",enunciado:"Calcule 2 mais 3.",alternativas:["3","5","6"],gabarito:"B"}];
 setBank(rows,"teste");const initial={valid:bank.length,rejected:rejected.length,reason:rejected.map(rejectedReason)};
 let refused=false;try{applyRepair(rejected[1],{kind:"choice",enunciado:"Qual é a soma de 10 e 15?",alternativas:["24","25"],original:snapshot(rejected[1]),confirmed:false})}catch{refused=true}
 let bad=false;try{applyRepair(rejected[1],{kind:"choice",enunciado:"Qual é a soma de 10 e 15?",alternativas:["24"],original:snapshot(rejected[1]),confirmed:true})}catch{bad=true}
 const open=applyRepair(rejected[0],{kind:"open",enunciado:rejected[0].enunciado,alternativas:[],original:snapshot(rejected[0]),confirmed:true});
 const choice=applyRepair(rejected[1],{kind:"choice",enunciado:"Qual é a soma de 10 e 15?",alternativas:["24","25","26"],original:snapshot(rejected[1]),confirmed:true});
 const key=keyLabel(open),data=recoveryExport(),c={title:"Teste",subtitle:"LEAL",keys:true,solutions:true,source:true,layout:"a4"},html=paperHtml([open,choice],c),doc=zip(docxEntries([open,choice],c));
 setBank(rows,"teste");const restored=restoreRepairs(data),unchanged=rows[1].enunciado.includes("pendente"),mismatch=restoreRepairs({schema:"LEAL-recuperacoes-v1",recuperacoes:[{...data.recuperacoes[0],id:"Q3",original:"corrompido"}]});
 let real=null;if(fullCSV){setBank(parseInput(fullCSV,"banco.csv"),"Banco Central");let counts={};for(const q of rejected){const k=rejectedReason(q);counts[k]=(counts[k]||0)+1}real={total:rawTotal,valid:bank.length,invalid:rejected.length,duplicates,counts,sourceLinks:rejected.filter(q=>sourceUrl(q)).length}}
 return {initial,refused,bad,key,data,html,restored,mismatch,unchanged,real,doc:Array.from(new Uint8Array(await doc.arrayBuffer()))};
 })()`,ctx);
assert.equal(result.initial.valid,1);assert.equal(result.initial.rejected,3);assert.deepEqual(Array.from(result.initial.reason),["open","stem","binary"]);assert(result.refused&&result.bad&&result.unchanged);assert.match(result.key,/^5/);assert.match(result.html,/Resposta: /);assert.equal(result.data.recuperacoes.length,2);assert.equal(result.restored.restored,2);assert.equal(result.mismatch.skipped,1);fs.writeFileSync("/tmp/fabrica_v04.docx",Buffer.from(result.doc));console.log("OK: fila, motivo, recuperação conferida, respostas abertas, integridade, gabarito e restauração.");if(result.real)console.log(JSON.stringify(result.real));
})().catch(e=>{console.error(e);process.exit(1)});
