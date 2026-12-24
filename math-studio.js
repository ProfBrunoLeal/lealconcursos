'use strict';
const byId = id => document.getElementById(id);
const number = n => new Intl.NumberFormat('pt-BR', {maximumFractionDigits:2}).format(n);
const canvasSurface = canvas => {
  const {width, height} = canvas.getBoundingClientRect();
  if (!width || !height) return null;
  const ratio = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.scale(canvas.width / width, canvas.height / height);
  return {ctx, width, height};
};
const drawPolygon = (ctx, points, fill, stroke, lineWidth=2) => {
  ctx.beginPath(); points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.closePath();
  ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=lineWidth;ctx.stroke();
};
const writeText = (ctx,text,x,y,color='#fff',size=15) => {
  ctx.font=`700 ${size}px system-ui, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(text,x,y);
};
function drawPythagoras() {
  const a=Number(byId('side-a').value), b=Number(byId('side-b').value), c=Math.hypot(a,b);
  const total=a*a+b*b;
  byId('value-a').textContent=a;byId('value-b').textContent=b;byId('area-a').textContent=a*a;byId('area-b').textContent=b*b;byId('area-c').textContent=total;
  byId('pyth-result').textContent=`${a*a} + ${b*b} = ${total} · c ${Number.isInteger(c)?'=':'≈'} ${number(c)}`;
  const surface=canvasSurface(byId('pyth-canvas'));if(!surface)return;
  const {ctx,width,height}=surface;
  const origin=[0,0], x=[a,0], y=[0,-b];
  const squares=[
    {points:[origin,x,[a,a],[0,a]],color:'#4c93e8',stroke:'#a8d2ff',label:'a²',size:a},
    {points:[origin,y,[-b,-b],[-b,0]],color:'#278f74',stroke:'#8ae3c4',label:'b²',size:b},
    {points:[x,y,[b,-b-a],[a+b,-a]],color:'#c58b24',stroke:'#ffdb85',label:'c²',size:c}
  ];
  const all=squares.flatMap(s=>s.points), xs=all.map(p=>p[0]), ys=all.map(p=>p[1]);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const scale=Math.min((width-34)/(maxX-minX),(height-34)/(maxY-minY));
  const tx=(width-scale*(maxX-minX))/2-minX*scale,ty=(height-scale*(maxY-minY))/2-minY*scale;
  const point=([px,py])=>[px*scale+tx,py*scale+ty];
  for (const s of squares){
    drawPolygon(ctx,s.points.map(point),s.color,s.stroke);
    const center=[s.points.reduce((sum,p)=>sum+p[0],0)/4,s.points.reduce((sum,p)=>sum+p[1],0)/4];
    const [cx,cy]=point(center); const sidePixels=s.size*scale;
    if(sidePixels>=24)writeText(ctx,s.label,cx,cy,'#fff',Math.min(18,Math.max(11,sidePixels*.31)));
  }
  drawPolygon(ctx,[origin,x,y].map(point),'#102a56','#f4f7ff',2.2);
  const marker=Math.min(0.6,a*.24,b*.24), corners=[[marker,0],[marker,-marker],[0,-marker]].map(point);
  ctx.beginPath();ctx.moveTo(...corners[0]);ctx.lineTo(...corners[1]);ctx.lineTo(...corners[2]);ctx.strokeStyle='#fff';ctx.lineWidth=1.8;ctx.stroke();
}
function drawAngles(){
  const degrees=Number(byId('angle').value),theta=degrees*Math.PI/180;
  byId('angle-value').textContent=`${degrees}°`;byId('angle-a').textContent=`${degrees}°`;byId('angle-b').textContent=`${degrees}°`;byId('angle-result').textContent=`α = β = ${degrees}°`;
  const surface=canvasSurface(byId('angle-canvas'));if(!surface)return;
  const {ctx,width,height}=surface,cx=width/2,cy=height/2;
  const separation=Math.min(108,width*.52*Math.tan(25*Math.PI/180));
  const top=cy-separation/2,bottom=cy+separation/2,run=(separation/2)/Math.tan(theta),upperX=cx+run,lowerX=cx-run;
  ctx.lineCap='round';ctx.strokeStyle='#dce8ff';ctx.lineWidth=2.5;
  for(const y of [top,bottom]){ctx.beginPath();ctx.moveTo(18,y);ctx.lineTo(width-18,y);ctx.stroke();}
  ctx.strokeStyle='#8ea7cd';ctx.lineWidth=2.4; const length=Math.max(width,height)*2;
  ctx.beginPath();ctx.moveTo(cx-length*Math.cos(theta),cy+length*Math.sin(theta));ctx.lineTo(cx+length*Math.cos(theta),cy-length*Math.sin(theta));ctx.stroke();
  writeText(ctx,'r',width-26,top-15,'#dce8ff',13);writeText(ctx,'s',width-26,bottom+15,'#dce8ff',13);
  function sector(x,y,start,end,fill,stroke,label){
    const radius=Math.min(29,separation*.37);ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,radius,start,end);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1.8;ctx.stroke();
    const mid=(start+end)/2, offset=radius+14;writeText(ctx,label,x+offset*Math.cos(mid),y+offset*Math.sin(mid),stroke,17);
  }
  sector(upperX,top,Math.PI-theta,Math.PI,'#3164a9','#91c5ff','α');
  sector(lowerX,bottom,-theta,0,'#976a1a','#ffcf62','β');
  writeText(ctx,'r ∥ s',cx,height-25,'#dbe7ff',14);
}
function updatePercent(){
  const base=Number(byId('percent-base').value),rate=Number(byId('percent-rate').value),part=base*rate/100;
  byId('base-value').textContent=number(base);byId('rate-value').textContent=`${rate}%`;
  byId('percent-value').textContent=number(part);byId('percent-rest').textContent=number(base-part);byId('percent-result').textContent=`${rate}/100 × ${number(base)} = ${number(part)}`;
  [...byId('percent-grid').children].forEach((cell,i)=>cell.classList.toggle('filled',i<rate));
}
for(let i=0;i<100;i++)byId('percent-grid').append(document.createElement('span'));
for(const id of ['side-a','side-b'])byId(id).addEventListener('input',drawPythagoras);
byId('pyth-reset').addEventListener('click',()=>{byId('side-a').value=3;byId('side-b').value=4;drawPythagoras();});
byId('angle').addEventListener('input',drawAngles);byId('angle-reset').addEventListener('click',()=>{byId('angle').value=45;drawAngles();});
for(const id of ['percent-base','percent-rate'])byId(id).addEventListener('input',updatePercent);
byId('percent-reset').addEventListener('click',()=>{byId('percent-base').value=200;byId('percent-rate').value=25;updatePercent();});
updatePercent();drawPythagoras();drawAngles();
if('ResizeObserver' in window){const observer=new ResizeObserver(()=>{drawPythagoras();drawAngles();});observer.observe(byId('pyth-canvas').parentElement);observer.observe(byId('angle-canvas').parentElement);}else{window.addEventListener('resize',()=>{drawPythagoras();drawAngles();});}

// Questões autorais de treino. Não são atribuídas a concursos oficiais.
const questions = [
 {topic:'Porcentagem',text:'Uma mochila de R$ 160 recebe um desconto de 15%. Qual é o novo preço?',options:['R$ 124','R$ 136','R$ 145','R$ 148'],correct:1,steps:['15% = 10% + 5%.','10% de 160 = 16; 5% de 160 = 8.','Desconto: 16 + 8 = 24 reais.','Novo preço: 160 − 24 = R$ 136.']},
 {topic:'Teorema de Pitágoras',text:'Um triângulo retângulo tem catetos de 6 cm e 8 cm. Qual é a medida da hipotenusa?',options:['10 cm','12 cm','14 cm','16 cm'],correct:0,steps:['A hipotenusa c satisfaz c² = 6² + 8².','c² = 36 + 64 = 100.','Como c é um comprimento, c = √100 = 10 cm.']},
 {topic:'MMC',text:'Dois alarmes tocam a cada 12 e 18 minutos. Se tocaram juntos agora, após quanto tempo voltarão a tocar juntos pela primeira vez?',options:['24 min','30 min','36 min','72 min'],correct:2,steps:['Devemos encontrar o menor múltiplo comum de 12 e 18.','12 = 2² × 3; 18 = 2 × 3².','MMC = 2² × 3² = 4 × 9 = 36 minutos.']},
 {topic:'Frações',text:'Uma turma leu 3/8 de um livro na segunda-feira e 1/4 na terça-feira. Que fração do livro ainda falta ler?',options:['1/8','1/4','5/8','3/8'],correct:3,steps:['Transforme 1/4 em 2/8.','Total lido: 3/8 + 2/8 = 5/8.','Falta 1 − 5/8 = 3/8 do livro.']},
 {topic:'Equações',text:'O triplo de um número, diminuído de 7, é igual a 32. Qual é esse número?',options:['11','13','15','19'],correct:1,steps:['Se x é o número, então 3x − 7 = 32.','Somando 7 aos dois membros: 3x = 39.','Dividindo por 3: x = 13.']},
 {topic:'Ângulos',text:'Duas retas paralelas são cortadas por uma transversal. Um ângulo interno mede 67°. Quanto mede seu alterno interno?',options:['23°','113°','67°','90°'],correct:2,steps:['Identifique o par de ângulos alternos internos.','Quando as retas são paralelas, eles têm a mesma medida.','Portanto, o ângulo procurado mede 67°.']},
 {topic:'MDC',text:'Uma professora tem 48 lápis e 60 borrachas. Quer montar a maior quantidade possível de kits idênticos, usando tudo. Quantos kits poderá montar?',options:['12','6','10','24'],correct:0,steps:['O número de kits deve dividir 48 e 60 sem deixar resto.','48 = 2⁴ × 3; 60 = 2² × 3 × 5.','MDC = 2² × 3 = 12 kits, cada um com 4 lápis e 5 borrachas.']},
 {topic:'Regra de três',text:'Uma torneira enche 18 litros em 3 minutos, mantendo vazão constante. Quantos litros encherá em 8 minutos?',options:['36 L','42 L','45 L','48 L'],correct:3,steps:['Em 1 minuto, a torneira enche 18 ÷ 3 = 6 litros.','Em 8 minutos, serão 6 × 8 = 48 litros.']},
 {topic:'Razão e proporção',text:'Uma receita usa 2 xícaras de leite para 5 de farinha. Mantendo a proporção, quantas xícaras de farinha são necessárias para 6 de leite?',options:['10','12','15','18'],correct:2,steps:['6 xícaras de leite correspondem ao triplo de 2.','Multiplique também a quantidade de farinha por 3.','5 × 3 = 15 xícaras de farinha.']},
 {topic:'Média aritmética',text:'Um aluno obteve notas 6, 8 e 10 em três avaliações de mesmo peso. Qual foi sua média?',options:['7','8','8,5','9'],correct:1,steps:['Some as notas: 6 + 8 + 10 = 24.','Divida pela quantidade de avaliações: 24 ÷ 3 = 8.']},
 {topic:'Área de figuras',text:'Um retângulo de 9 cm por 6 cm é dividido em dois triângulos por sua diagonal. Qual é a área de cada triângulo?',options:['27 cm²','30 cm²','45 cm²','54 cm²'],correct:0,steps:['Área do retângulo: 9 × 6 = 54 cm².','A diagonal divide o retângulo em dois triângulos congruentes.','Cada triângulo tem metade da área: 54 ÷ 2 = 27 cm².']},
 {topic:'Porcentagem sucessiva',text:'Um produto custa R$ 100. O preço aumenta 20% e, em seguida, recebe desconto de 20% sobre o novo preço. Qual é o preço final?',options:['R$ 100','R$ 80','R$ 104','R$ 96'],correct:3,steps:['Após o aumento: 100 × 1,20 = 120 reais.','O desconto é calculado sobre 120, não sobre 100.','120 × 0,80 = R$ 96.']}
];
const dateParts = new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'numeric',month:'numeric',year:'numeric'}).formatToParts(new Date());
const partValue=type=>Number(dateParts.find(x=>x.type===type).value);
const dailySeed=Math.floor(Date.UTC(partValue('year'),partValue('month')-1,partValue('day'))/86400000);
const dailyIndex=((dailySeed%questions.length)+questions.length)%questions.length;
const dateLabel=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'numeric',month:'long',year:'numeric'}).format(new Date());
let current=dailyIndex,answered=false;
const answerButton=byId('answer-button'), optionsContainer=byId('question-options'), feedback=byId('feedback'), resolution=byId('resolution');
function renderQuestion(){
  const q=questions[current];answered=false;answerButton.disabled=true;feedback.hidden=true;feedback.className='feedback';resolution.hidden=true;
  byId('challenge-topic').textContent=q.topic+' · Questão autoral';byId('challenge-date').textContent=current===dailyIndex?dateLabel:'Modo prática';
  byId('daily-button').hidden=current===dailyIndex;byId('question-text').textContent=q.text;
  optionsContainer.replaceChildren();const legend=document.createElement('legend');legend.className='sr-only';legend.textContent='Escolha uma alternativa';optionsContainer.append(legend);
  q.options.forEach((option,i)=>{
    const label=document.createElement('label');label.className='option';
    const input=document.createElement('input');input.type='radio';input.name='answer';input.value=String(i);input.addEventListener('change',()=>{answerButton.disabled=false;});
    const letter=document.createElement('span');letter.className='option-letter';letter.textContent=String.fromCharCode(65+i)+')';
    const text=document.createElement('span');text.textContent=option;label.append(input,letter,text);optionsContainer.append(label);
  });
}
byId('question-form').addEventListener('submit',e=>{
  e.preventDefault();if(answered)return;const selected=optionsContainer.querySelector('input:checked');if(!selected)return;
  answered=true;answerButton.disabled=true;const q=questions[current],choice=Number(selected.value),isCorrect=choice===q.correct;
  [...optionsContainer.querySelectorAll('.option')].forEach((label,i)=>{label.querySelector('input').disabled=true;if(i===q.correct)label.classList.add('correct');else if(i===choice)label.classList.add('incorrect');});
  feedback.textContent=isCorrect?'Parabéns! Você acertou.':'A alternativa correta é '+String.fromCharCode(65+q.correct)+') '+q.options[q.correct]+'.';feedback.className='feedback '+(isCorrect?'good':'bad');feedback.hidden=false;
  byId('steps').replaceChildren();q.steps.forEach((step,i)=>{const li=document.createElement('li');li.textContent=step;li.style.setProperty('--step',i);byId('steps').append(li);});resolution.hidden=false;
});
function focusQuestion(){byId('question-text').tabIndex=-1;byId('question-text').focus({preventScroll:true});}
byId('next-button').addEventListener('click',()=>{current=(current+1)%questions.length;renderQuestion();focusQuestion();});
byId('daily-button').addEventListener('click',()=>{current=dailyIndex;renderQuestion();focusQuestion();});
renderQuestion();
