const menuBtn=document.getElementById('menuBtn');const nav=document.getElementById('nav');menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const questions=[
 {q:'零知识证明是否意味着证明者完全不发送任何信息？',a:['是，整个过程完全没有信息交互。','不是，双方可以交换消息，但交互不应泄露秘密见证。','是，只要验证者不提问即可。'],correct:1,why:'零知识证明可以包含多轮消息交互；“零知识”指验证者不会从交互中获得关于秘密见证的额外信息。'},
 {q:'南开校园冷知识“中心馆一楼其实是二楼”，能单独证明一个人是南开学生吗？',a:['能，知道这个细节就足够了。','不能，它只能作为校园故事线索，不能替代可靠身份凭证。','能，只要重复说三遍。'],correct:1,why:'游客或网上看过介绍的人也可能知道这个细节。真正的身份验证需要可信凭证和适当协议。'},
 {q:'零知识证明的三大核心性质是哪一组？',a:['保密性、速度性、可读性','完备性、可靠性、零知识性','加密性、压缩性、匿名性'],correct:1,why:'三大核心性质是完备性、可靠性（健全性）和零知识性。'}
];let qi=0,answered=false;const qEl=document.getElementById('question'),aEl=document.getElementById('answers'),fEl=document.getElementById('feedback'),nEl=document.getElementById('nextBtn'),cEl=document.getElementById('quizCount');
function render(){answered=false;const q=questions[qi];cEl.textContent=`QUESTION ${qi+1} / ${questions.length}`;qEl.textContent=q.q;fEl.textContent='';nEl.disabled=true;nEl.textContent=qi===questions.length-1?'重新挑战 ↻':'下一题 →';aEl.innerHTML='';q.a.forEach((t,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=t;b.addEventListener('click',()=>choose(i));aEl.appendChild(b)})}
function choose(i){if(answered)return;answered=true;const q=questions[qi];[...aEl.children].forEach((b,j)=>{b.disabled=true;if(j===q.correct)b.classList.add('correct');else if(j===i)b.classList.add('wrong')});fEl.textContent=(i===q.correct?'回答正确。':'再理解一下。')+q.why;nEl.disabled=false}
nEl.addEventListener('click',()=>{if(qi===questions.length-1)qi=0;else qi++;render()});render();
