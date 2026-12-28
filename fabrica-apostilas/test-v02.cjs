const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]??=( {value:"",checked:["safe","keyOnly","needsReview","keys","solutions","source"].includes(id),style:{},classList:{toggle(){}},replaceChildren(){this.value="";this.options=[]},add(o){this.options.push(o)},addEventListener(){},scrollIntoView(){}} );}
const ctx={Blob,TextEncoder,DataView,Uint8Array,URL,console,Math,Set,Map,JSON,String,Number,Option:function(text,value){this.text=text;this.value=value},document:{getElementById:el}};
vm.createContext(ctx);
(async()=>{const result=await vm.runInContext(source+`
(async()=>{
 const base={enunciado:"Qual é o resultado de 12 + 7?",alternativas:["19","20"],disciplina:"Matemática",concurso:"ESA",ano:"2027",gabarito:"A"};
 const variants=["Oficial definitivo","Oficial provisório","Resposta da coletânea (não oficial)","Gabarito oficial não localizado","Oficial, sem indicação de versão no documento","Documento oficial espelhado; caráter definitivo não indicado","Gabarito oficial definitivo não confirmado"];
 const rows=variants.map((s,i)=>({...base,id:"Q"+i,enunciado:base.enunciado+" "+i,gabarito_status:s,ano:i===1?"2026":"2027"}));
 rows.push({...base,id:"highlight",enunciado:"Assinale a palavra sublinhada na frase.",gabarito_status:"Oficial definitivo"});
 rows.push({...base,id:"fig",enunciado:"Calcule o resultado da operação proposta.",imagens:"https://example.com/figure.png",gabarito_status:"Oficial definitivo"});
 setBank(rows,"teste");
 const all=filtered().length;by("year").value="2026";const year=filtered().map(q=>q.id);by("year").value="";by("keyMode").value="definitive";const def=filtered().map(q=>q.id);
 by("keyMode").value="official";const official=filtered().map(q=>q.id);
 by("keyMode").value="";by("needsReview").checked=false; const flags=filtered().some(q=>q.id==="highlight");by("needsReview").checked=true;
 by("keyMode").value="definitive";by("qty").value="10";pick(false);by("layout").value="book";preview();
 const c={title:"Teste 16x23",subtitle:"LEAL",keys:true,solutions:true,source:true,layout:"book"};
 const book=zip(docxEntries(chosen(),c)),a4=zip(docxEntries(chosen(),{...c,layout:"a4"}));
 return {all,year,def,official,flags,html:by("paper").innerHTML,css:by("pageStyle").textContent,tiers:rows.map((q,i)=>keyTier(adapt(q,i))),book:Array.from(new Uint8Array(await book.arrayBuffer())),a4:Array.from(new Uint8Array(await a4.arrayBuffer()))};
 })()`,ctx);
assert.equal(result.all,7);assert.deepEqual(Array.from(result.year),["Q1"]);assert.deepEqual(Array.from(result.def),["Q0"]);assert.deepEqual(Array.from(result.official),["Q0","Q1","Q4","Q5"]);assert(result.flags);assert.match(result.html,/<\/b> Qual/);assert.match(result.css,/160mm 230mm/);assert.equal(result.tiers[6],"other");
fs.writeFileSync("/tmp/fabrica_v02_book.docx",Buffer.from(result.book));fs.writeFileSync("/tmp/fabrica_v02_a4.docx",Buffer.from(result.a4));console.log("OK: ano, fonte, definitivo, bloqueio visual/destaques, seleção, Word e prévia.");
})().catch(e=>{console.error(e);process.exit(1)});
