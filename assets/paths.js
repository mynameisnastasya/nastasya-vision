// Only fixed choices are ever inserted into these in-page case demonstrations.
(() => {
  const solar=document.querySelector('#choose');
  if(solar){
    const choices=solar.querySelectorAll('[data-solar]');
    choices.forEach(choice=>choice.addEventListener('click',()=>{
      choices.forEach(b=>{
        const current=b===choice;
        b.setAttribute('aria-pressed',String(current));
        document.getElementById(b.getAttribute('aria-controls')).hidden=!current;
        solar.querySelector('[data-screen="'+b.dataset.solar+'"]').hidden=!current;
      });
      window.nvEvent?.('demo_step','liza');
    }));
  }
  const quiz=document.querySelector('.quiz-place');
  if(!quiz)return;
  const questions=[
    ['Where would you like to train?', ['At home','At the gym','A bit of both']],
    ['What matters most right now?', ['Glute workouts','Getting my technique right','Getting stronger','Returning after a break','Staying consistent']],
    ['What format works for you?', ['Ready-to-follow workouts','A live video session','A personal plan','Ongoing coaching']]
  ];
  const order=[0,1,2,1,3];
  const answers=['A month in the private workout channel','A 60-minute online session','A four-week personal plan','Four weeks of coaching'];
  let path=[];
  function show(){
    const step=path.length, buttons=[];
    if(step===3){
      quiz.innerHTML='<h3 tabindex="-1">Your draft for Yulia</h3><p>Hi Yulia! I’m interested in '+answers[path[2]].toLowerCase()+'.</p><p>Where — '+questions[0][1][path[0]]+'.<br>My goal — '+questions[1][1][path[1]]+'.</p><button type="button" class="path-back">Start again</button>';
      quiz.querySelector('button').onclick=()=>{path=[];show()};
    }else{
      const [title,options]=questions[step];
      const ids=options.map((_,i)=>i);
      if(step===2)ids.unshift(ids.splice(order[path[1]],1)[0]);
      for(const id of ids){
        buttons.push('<button type="button" data-id="'+id+'">'+options[id]+'</button>');
      }
      quiz.innerHTML='<h3 tabindex="-1">'+(step+1)+' / 3 · '+title+'</h3>'+
        (step===2?'<p>Based on your goal, I’d start with the first option.</p>':'')+
        '<div class="path-controls">'+buttons.join('')+'</div>'+(step?'<button type="button" class="path-back">Back</button>':'');
      quiz.querySelectorAll('[data-id]').forEach(btn=>btn.onclick=()=>{
        path.push(Number(btn.dataset.id));show();window.nvEvent?.('demo_step','yulia');
      });
      if(step)quiz.querySelector('.path-back').onclick=()=>{path.pop();show()};
    }
    if(quiz.dataset.ready)quiz.querySelector('h3').focus({preventScroll:true});
    quiz.dataset.ready='true';
  }
  show();
})();
