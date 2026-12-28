const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]??=({value:"",checked:["safe","keyOnly","needsReview","keys","solutions","source"].includes(id),style:{},classList:{toggle(){}},replaceChildren(){this.value="";this.options=[]},add(o){this.options.push(o)},addEventListener(){},scrollIntoView(){}});}
const bytes=Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==","base64"));
const ctx={Blob,TextEncoder,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,fixture:bytes,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el}};
vm.createContext(ctx);
(async()=>{const result=await vm.runInContext(source+`
(async()=>{
 const csv='ID Texto Apoio,Título,Autor / Fonte,Texto Integral,Imagens Vinculadas\\nAP1,Exemplo,LEAL,"Texto de teste, com duas frases.\\nSegunda linha.",\\nAP2,Recorte,,[Fragmento integral preservado no PDF],página 4\\nAP3,Diagrama,,Um texto que depende de figura.,página 5';
 const base={alternativas:["Sim","Não"],disciplina:"Língua Portuguesa",concurso:"Teste",ano:"2027",gabarito:"A",gabarito_status:"Oficial definitivo",fonte:"https://drive.google.com/file/d/example/view",pagina:5};
 const rows=[{...base,id:"Q1",enunciado:"Segundo o texto I, é correto afirmar?",apoio:"AP1"},{...base,id:"Q2",enunciado:"Qual é a ideia principal do texto I?",apoio:"AP1"},{...base,id:"Q3",enunciado:"Observe o texto II e escolha a opção.",apoio:"AP2"},{...base,id:"Q4",enunciado:"Observe a figura e o texto III.",apoio:"AP3"}];
 setBank(rows,"banco");setSupports(parseInput(csv,"apoios.csv"));const strict=filtered().length;by("allowSupport").checked=true;const allowed=filtered().map(q=>q.id);by("safe").checked=false;
 const image={bytes:fixture,mime:"image/png",w:1,h:1,url:"blob:test"};figures.set("q:Q4",image);figures.set("s:AP2",image);
 const list=bank,c={title:"Teste",subtitle:"LEAL",keys:true,solutions:true,source:true,layout:"book"};
 const html=paperHtml(list,c),doc=zip(docxEntries(list,c));
 return {strict,allowed,html,warning:warning(bank[2]),url:sourceUrl(bank[0]),unsafe:sourceUrl({...bank[0],fonte:"javascript:alert(1)"}),tools:questionTools(bank[0]),supportCount:supports.size,doc:Array.from(new Uint8Array(await doc.arrayBuffer()))};
 })()`,ctx);
assert.equal(result.strict,0);assert.deepEqual(Array.from(result.allowed),["Q1","Q2"]);assert.equal(result.supportCount,3);assert.equal((result.html.match(/Exemplo \(AP1\)/g)||[]).length,1);assert.match(result.html,/questões 01, 02/);assert.equal((result.html.match(/class="figure"/g)||[]).length,2);assert.match(result.html,/Texto integral não importado/);assert.match(result.url,/#page=5$/);assert.equal(result.unsafe,"");assert.match(result.tools,/Abrir caderno original/);
fs.writeFileSync("/tmp/fabrica_v03.docx",Buffer.from(result.doc));console.log("OK: apoio CSV, associação por ID, deduplicação, link seguro e recorte em DOCX/prévia.");
})().catch(e=>{console.error(e);process.exit(1)});
