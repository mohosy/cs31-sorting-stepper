const ui=document.getElementById('ui');const out=document.getElementById('out');let a=[];
ui.innerHTML='<button id="shuffle">Shuffle</button><button id="step">Step Bubble</button>';
function reset(){a=Array.from({length:12},()=>Math.floor(Math.random()*90)+10);paint();}
function step(){for(let i=0;i<a.length-1;i++){if(a[i]>a[i+1]){[a[i],a[i+1]]=[a[i+1],a[i]];break;}}paint();}
function paint(){out.textContent=a.map(v=>`${String(v).padStart(2,' ')} | ${'█'.repeat(Math.max(1,Math.floor(v/4)))}`).join('\n');}
ui.onclick=e=>{if(e.target.id==='shuffle')reset();if(e.target.id==='step')step();};reset();
