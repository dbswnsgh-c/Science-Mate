/* Quiz UI and state. No external libraries or server required. */
let quizState = null;
const quizIds = Object.keys(QUIZZES);
const quizSubjects = ['e-circuit', 'chemistry', 'physics'];
const quizLetters = ['A','B','C','D'];
const quizHeading = id => TOPICS[id].title;
function quizMenu(subject = 'e-circuit'){
  const ids = SUBJECTS[subject].topics.filter(id=>quizIds.includes(id));
  const name = SUBJECTS[subject].name;
  const count = ids.reduce((sum,id)=>sum+QUIZZES[id].length,0);
  return `<section class="wrap theme-${subject} quiz-shell"><div class="crumb"><a href="#${subject}">← ${name}</a><span>/</span>Knowledge check</div><header class="quiz-intro"><div><div class="eyebrow">${name} / LEARNING QUIZ</div><h1>Test your knowledge.</h1><p>Choose an experiment to review the essentials. Get instant feedback and build confidence, one question at a time.</p></div><div class="quiz-intro-stat"><strong>${count}</strong><span>QUESTIONS<br>${ids.length} TOPICS</span></div></header><div class="quiz-collection">${ids.map((id,i)=>`<article class="quiz-topic"><span class="eyebrow">QUIZ 0${i+1} · BASIC</span><h2>${quizHeading(id)}</h2><p>5 questions · 100 points</p><a class="quiz-button" href="#quiz-${id}">Start quiz <span>↗</span></a><a class="quiz-textlink" href="#${id}">Review experiment →</a></article>`).join('')}</div><p class="fine">No time limit. Every answer includes an explanation. Your score is calculated locally for this attempt.</p></section>`;
}
function quizStart(id){quizState={id,index:0,selected:null,answers:[],finished:false};drawQuiz();}
function quizScore(){return quizState.answers.reduce((n,a,i)=>n+Number(a===QUIZZES[quizState.id][i].answer),0);}
function drawQuiz(){
  const {id,index,selected,answers,finished}=quizState;
  const subject=TOPICS[id].subject, name=SUBJECTS[subject].name;
  const items=QUIZZES[id], q=items[index], submitted=answers.length>index, total=items.length;
  const top=`<div class="crumb"><a href="#${subject}">${name}</a><span>/</span><a href="#quiz-${subject}">Knowledge check</a><span>/</span>${quizHeading(id)}</div>`;
  if(finished){
    const score=quizScore();
    main.innerHTML=`<section class="wrap theme-${subject} quiz-shell">${top}<header class="quiz-result-hero"><div><div class="eyebrow">QUIZ COMPLETE / ${quizHeading(id)}</div><h1>${score===total?'Excellent work.':score>=3?'Good progress.':'Keep exploring.'}</h1><p>You answered ${score} of ${total} questions correctly. Review each explanation below.</p><div class="quiz-actions"><button class="quiz-button quiz-light" id="quiz-retry">↺ Try again</button><a class="quiz-outline" href="#${id}">Review experiment →</a></div></div><div class="quiz-score-ring" style="--score:${score/total*100}%"><div><strong>${score*20}</strong><span>/ 100 POINTS</span></div></div></header><div class="quiz-results-title"><h2>Answer review</h2><span>${score} correct · ${total-score} incorrect</span></div><div class="quiz-review">${items.map((item,i)=>`<article class="quiz-review-card"><div class="quiz-review-label ${answers[i]===item.answer?'is-right':'is-wrong'}">${String(i+1).padStart(2,'0')} · ${answers[i]===item.answer?'Correct':'Incorrect'}</div><h3>${item.question}</h3><p><b>Your answer:</b> ${item.options[answers[i]]}</p><p><b>Correct answer:</b> ${item.options[item.answer]}</p><p class="quiz-explanation">${item.explanation}</p></article>`).join('')}</div><div class="next"><a href="#quiz-${subject}">← All ${name} quizzes</a></div></section>`;
    document.getElementById('quiz-retry').addEventListener('click',()=>quizStart(id));
  } else {
    main.innerHTML=`<section class="wrap theme-${subject} quiz-shell">${top}<header class="quiz-page-head"><div><div class="eyebrow">${name} / BASIC LEVEL</div><h1>${quizHeading(id)}</h1><p>Knowledge check · Choose one answer.</p></div><a class="quiz-textlink" href="#${id}">Review experiment ↗</a></header><div class="quiz-layout"><aside class="quiz-sidebar"><span class="eyebrow">YOUR PROGRESS</span><div class="quiz-counter"><strong>${String(index+1).padStart(2,'0')}</strong><span>/ ${String(total).padStart(2,'0')}</span></div><div class="quiz-progress" role="progressbar" aria-label="Questions answered" aria-valuenow="${answers.length}" aria-valuemin="0" aria-valuemax="${total}"><i style="width:${answers.length/total*100}%"></i></div><div class="quiz-steps">${items.map((item,i)=>`<span class="${i===index?'current':''} ${i<answers.length?(answers[i]===item.answer?'done-right':'done-wrong'):''}" ${i===index?'aria-current="step"':''} aria-label="Question ${i+1}, ${i<answers.length?(answers[i]===item.answer?'correct':'incorrect'):i===index?'current':'not answered'}">${i<answers.length?(answers[i]===item.answer?'✓':'×'):String(i+1).padStart(2,'0')}</span>`).join('')}</div><div class="quiz-sidebar-foot"><span>ANSWERED</span><strong>${answers.length} / ${total}</strong><span>CURRENT SCORE</span><strong>${quizScore()*20} pts</strong></div><p>Take your time. Check your answer to reveal the explanation.</p><a href="#quiz-${subject}">← All quizzes</a></aside><article class="quiz-question-card"><div class="quiz-question-meta"><span>QUESTION ${String(index+1).padStart(2,'0')}</span><span>20 POINTS</span></div><h2 id="quiz-question" tabindex="-1">${q.question}</h2><div class="quiz-options" role="group" aria-labelledby="quiz-question">${q.options.map((option,i)=>`<button type="button" class="quiz-option ${selected===i?'selected':''} ${submitted&&i===q.answer?'correct':''} ${submitted&&selected===i&&i!==q.answer?'incorrect':''}" data-option="${i}" aria-pressed="${selected===i}" ${submitted?'disabled':''}><span class="quiz-letter">${quizLetters[i]}</span><span>${option}</span><span class="quiz-option-mark">${submitted&&i===q.answer?'✓':submitted&&selected===i?'×':selected===i?'●':''}</span></button>`).join('')}</div>${submitted?`<div class="quiz-feedback ${selected===q.answer?'is-right':'is-wrong'}" role="status"><strong>${selected===q.answer?'✓ Correct!':'× Not quite.'}</strong><p>${q.explanation}</p></div>`:''}<div class="quiz-bottom"><span>${submitted?'Answer submitted.':'Select one answer to continue.'}</span><button type="button" class="quiz-button" id="quiz-action" ${selected===null?'disabled':''}>${submitted?(index===total-1?'View results →':'Next question →'):'Check answer →'}</button></div></article></div></section>`;
    main.querySelectorAll('[data-option]').forEach(button=>button.addEventListener('click',()=>{
      if(submitted)return;
      quizState.selected=Number(button.dataset.option);
      // Update selection in place so keyboard focus is not lost.
      main.querySelectorAll('[data-option]').forEach(b=>{const active=Number(b.dataset.option)===quizState.selected;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));b.querySelector('.quiz-option-mark').textContent=active?'●':'';});
      document.getElementById('quiz-action').disabled=false;
    }));
    document.getElementById('quiz-action').addEventListener('click',()=>{
      if(!submitted){if(quizState.selected===null)return;quizState.answers.push(quizState.selected);drawQuiz();document.getElementById('quiz-action')?.focus();}
      else if(index===total-1){quizState.finished=true;drawQuiz();main.focus({preventScroll:true});window.scrollTo(0,0);}
      else{quizState.index++;quizState.selected=null;drawQuiz();document.getElementById('quiz-question')?.focus({preventScroll:true});window.scrollTo(0,0);}
    });
  }
}
