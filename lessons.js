/* number of the newest lesson online */
window.LAST_LESSON=18;
/* how many steps each lesson has: lesson 1, lesson 2, ... (add one number for every new lesson) */
window.STEPS=[16,16,16,16,15,16,16,16,16,15,16,14,14,16,14,14,13,15];
/* certificates: first and last lesson of each (certificate.html?n=1, 2, ...) */
window.CERTS=[[1,5],[6,10],[11,15]];
/* remembers the best result of every lesson on this phone, even if the learner starts a lesson again */
window.PROGRESS=()=>{let best={};try{best=JSON.parse(localStorage.getItem('mrwise-best'))||{};
  STEPS.forEach((n,i)=>{let s=null;try{s=JSON.parse(localStorage.getItem('mrwise-l'+(i+1)))}catch(e){}
    const d=s&&s.done?Object.keys(s.done).filter(k=>+k>0&&+k<=n&&s.done[k]).length:0;if(d>(best[i+1]||0))best[i+1]=d});
  localStorage.setItem('mrwise-best',JSON.stringify(best))}catch(e){}return best};
document.addEventListener('click',()=>PROGRESS(),true);addEventListener('pagehide',()=>PROGRESS());
