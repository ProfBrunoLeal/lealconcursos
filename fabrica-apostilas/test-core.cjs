const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const code=source.slice(0,source.indexOf('for(const id of ["contest"'));
const context={console,Blob,TextEncoder,DataView,Uint8Array,URL,Math,Set,Map,JSON,String,Number,document:{getElementById:()=>({})}};vm.createContext(context);
(async()=>{const result=await vm.runInContext(code+`
(async()=>{const csv='ID Único,Concurso,Ano,Disciplina,Tema,Enunciado Integral,Alternativa A,Alternativa B,Gabarito,Resolução Comentada\\nQ1,Teste,2027,Matemática,MMC,"Calcule ""12 + 7"".\\nEscolha a correta.",19,20,A,12+7=19';
const parsed=parseInput(csv,"banco.csv"),q=adapt(parsed[0],0),samples=demo.map(adapt),c={title:"Treino de Matemática",subtitle:"LEAL Concursos",keys:true,solutions:true,source:true};
const doc=zip(docxEntries(samples.slice(0,2),c));
return {q,samples,valid:valid(q),key:keyOK(q),warn:dependency({...q,enunciado:"Observe a figura abaixo."}),preview:paperHtml(samples.slice(0,2),c),bytes:Array.from(new Uint8Array(await doc.arrayBuffer()))}})()`,context);
assert.equal(result.q.id,"Q1");assert.match(result.q.enunciado,/Calcule "12 \+ 7"\.\nEscolha/);assert.equal(result.q.alternativas.length,2);assert.equal(result.valid,true);assert.equal(result.key,true);assert.equal(result.warn,true);assert.equal(result.samples.length,12);assert.equal(result.samples[0].gabarito,"C");assert.match(result.preview,/Gabarito/);assert.match(result.preview,/MMC\(12,18\)=36/);fs.writeFileSync("/tmp/fabrica_teste.docx",Buffer.from(result.bytes));fs.writeFileSync("/tmp/fabrica_preview.html",result.preview);console.log("OK: CSV, normalização, validação, dependências, prévia e DOCX.");
})().catch(e=>{console.error(e);process.exit(1)});
