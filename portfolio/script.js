// ---- Skills (from resume) ----
const SK=[
["Languages",[["Python","python","3776AB","General-purpose language for scripting and application development."],["Java","java","ED8B00","Object-oriented programming language."],["C","c","A8B9CC","Procedural programming language."],["C++","cplusplus","00599C","General-purpose language supporting OOP."],["SQL","","","Query language for relational databases.","SQL"]]],
["ML/DL",[["Scikit-learn","scikitlearn","F7931E","ML library for model training and evaluation."],["NumPy","numpy","4DABCF","Numerical computing and arrays in Python."],["Pandas","pandas","E70488","Data manipulation and analysis with DataFrames."],["Matplotlib","matplotlib","7FB5E8","Python library for data visualization."],["TensorFlow","tensorflow","FF6F00","Framework for building and training ML models."],["Keras","keras","D00000","Deep learning API for neural networks."],["Transformers","huggingface","FFD21E","Transformer models from the Hugging Face ecosystem."],["ANN","","","Artificial Neural Networks for learning patterns from data.","◎"]]],
["GenAI",[["LangChain","langchain","9FE3CF","Framework for LLM-powered applications."],["RAG","","","Retrieval-Augmented Generation: retrieve context before generating.","↗"]]],
["Backend & Database",[["FastAPI","fastapi","009688","Python framework for building APIs."],["Flask","flask","FFFFFF","Lightweight Python web framework."],["MySQL","mysql","4479A1","Relational database management system."]]],
["Frontend",[["HTML","html5","E34F26","Markup language for structuring web pages."],["CSS","css3","1572B6","Style sheet language for web interfaces."]]]];
const ICON={
Java:`<svg viewBox="0 0 128 128"><path fill="#0074BD" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z"/><path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z"/><path fill="#0074BD" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z"/><path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z"/><path fill="#0074BD" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z"/></svg>`,
SQL:`<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3" fill="#9de9ee"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" fill="none" stroke="#9de9ee" stroke-width="1.6"/></svg>`,
Matplotlib:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#0d2230" stroke="#7FB5E8" stroke-width="1.2"/><path d="M12 12V4a8 8 0 0 1 5.7 2.3z" fill="#FF7F0E"/><path d="M12 12l5.7-5.7A8 8 0 0 1 20 12z" fill="#2CA02C"/><path d="M12 12h8a8 8 0 0 1-2.3 5.7z" fill="#1F77B4"/><path d="M12 12l5.7 5.7A8 8 0 0 1 12 20z" fill="#D62728"/></svg>`,
RAG:`<svg viewBox="0 0 24 24" fill="none" stroke="#9de9ee" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><circle cx="11.5" cy="14.5" r="2.5" stroke="#b5a4ff"/><path d="M13.3 16.3 15 18" stroke="#b5a4ff"/></svg>`,
CSS:`<svg viewBox="0 0 24 24"><path d="M4 3h16l-1.5 16L12 21.5 5.5 19z" fill="#1572B6"/><path d="M12 4.5v15.5l5.3-1.6L18.6 4.5z" fill="#33A9DC"/><text x="12" y="14.2" font-size="6.6" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial,sans-serif">CSS</text></svg>`};
const sk=document.getElementById('skills');
sk.innerHTML=SK.map(([c,it])=>`<div class="cat"><div class="cat-h"><span>${c}</span><span>${String(it.length).padStart(2,'0')} SKILLS</span></div><div class="grid">${it.map(([n,s,col,d,sym])=>`<div class="sk">${ICON[n]||(s?`<img src="https://cdn.simpleicons.org/${s}/${col}" alt="" loading="lazy" onerror="this.outerHTML='<b class=sym>${n.slice(0,2)}</b>'">`:`<b class="sym">${sym}</b>`)}<span class="sk-n">${n}</span></div>`).join('')}</div></div>`).join('');

// ---- Flip engine ----
const $=id=>document.getElementById(id),faces=[$('fa'),$('fb')],flipper=$('flipper'),lift=$('lift'),store=$('store');
const panels=[...store.children];let cur=0,angle=0,busy=false;
faces[0].append(panels[0]);
const coarse=matchMedia('(pointer:coarse)').matches;
function ui(){
  $('hint').textContent=`0${cur+1} / 0${panels.length} · ${coarse?'DOUBLE-TAP':'DOUBLE-CLICK'} ANYWHERE TO FLIP`;
  $('live').textContent=panels[cur].dataset.t;
}
function go(i,dir=1){
  i=(i+panels.length)%panels.length;
  if(busy||i===cur)return;
  busy=true;setTimeout(()=>busy=false,950);
  const side=((Math.round(angle/180)%2)+2)%2,from=faces[side],to=faces[1-side];
  store.append(...to.children);               // park stale panel
  to.append(panels[i]);
  panels[i].querySelector('.body')?.scrollTo(0,0);
  to.inert=false;to.classList.add('on');from.classList.remove('on');from.inert=true;
  angle+=180*dir;flipper.style.transform=`rotateY(${angle}deg)`;
  lift.classList.remove('pulse');void lift.offsetWidth;lift.classList.add('pulse');
  cur=i;ui();
}
const skip=t=>t.closest&&t.closest('a,button,input,textarea,select,summary');
addEventListener('dblclick',e=>{if(!skip(e.target))go(cur+1)});
let last={t:0,x:0,y:0};                          // double-tap for touch screens
addEventListener('pointerup',e=>{
  if(e.pointerType==='mouse'||skip(e.target))return;
  const n=performance.now();
  if(n-last.t<320&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<40){last.t=0;go(cur+1)}else last={t:n,x:e.clientX,y:e.clientY};
});
addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(+b.dataset.go)});
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1,-1)});
ui();

// ---- Particles ----
(()=>{const c=$('particles'),x=c.getContext('2d'),r=devicePixelRatio||1;let w,h,d=[];
const rs=()=>{w=c.width=innerWidth*r;h=c.height=innerHeight*r;c.style.width=innerWidth+'px';c.style.height=innerHeight+'px';
d=Array.from({length:Math.min(58,innerWidth/22|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.2+.35,vx:(Math.random()-.5)*.12*r,vy:(Math.random()-.5)*.12*r,a:Math.random()*.45+.12}))};
const f=()=>{x.clearRect(0,0,w,h);d.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;x.beginPath();x.arc(p.x,p.y,p.r*r,0,7);x.fillStyle=`rgba(205,222,232,${p.a})`;x.fill()});requestAnimationFrame(f)};
rs();f();addEventListener('resize',rs)})();
