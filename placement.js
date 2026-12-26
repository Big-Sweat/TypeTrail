// Placement uses the course's existing speed and accuracy targets.
const eyesRule='Keep your eyes on the screen. Don’t look at your keyboard.'
const assessmentText="a sad lad had a flash of light the quick brown fox jumps over a lazy dog. Pip left at 8:15. Can you join us? Bring 2 pens, 4 maps and a jacket! We'll walk 3 miles to the lake, then turn back. The trail winds through a stand of tall trees. A red bird lands on a branch and sings a little song. Can you hear the water moving over the rocks? By the time we reach the cabin, the sun is high in the sky. After lunch, we take a different path and discover a small waterfall. Behind the curtain of water, the rock is almost black. A short wooden bridge leads to a patch of dry ground where we can stop and rest. We sit for a while, watching the spray drift across the trail. On our way back to town, we try to remember which turn brought us here. Would we find it again without a map? Pip points to a tiny red flag tied to a branch. We make a note of the spot and set off down the hill."
let pendingPlacement=null
function placementButton(){
 return btn('placement',I('crosshair',18)+(player.placement?'Retake placement test':'Placement test'),'secondary')
}
function placementIntro(){
 modal('60-second placement test',`<div class="rule">${I('crosshair',24)}<strong>${eyesRule}</strong></div><p>Find the bumps on F and J with your index fingers. Keep looking at the words, even if you get stuck. If a key turns red, try it again.</p><p>Type at your usual pace. Your first keystroke starts the timer. Pip will use your speed and accuracy to suggest a lesson.</p><div class="actions">${btn('placeStart','I’m ready '+I('arrow-right',18),'primary')}${btn('close','Cancel','secondary')}</div>`)
 speak(eyesRule+' The test starts when you begin typing.')
}
function startPlacement(){
 pendingPlacement=null;page='Lessons';mode='Placement';showGuide=false;full=false;document.body.classList.remove('focus')
 newRound(Array(4).fill(assessmentText).join(' '),60)
 header()
 main.innerHTML=coach('Type at your normal pace. If a letter turns red, try it again. It’s fine to leave the passage unfinished.')+
 `<section class="panel placement"><div class="row lessonTitle"><h3>Placement test</h3>${btn('page:Lessons','Exit test','secondary')}</div><div class="rule">${I('crosshair',22)}<strong>${eyesRule}</strong></div><div class="practice">${sessionBar()}<div class="passage" tabindex="0" role="textbox" aria-label="Placement passage"><div id="lines"></div></div><div class="bottom"><span id="prompt">${I('keyboard',18)} Start typing to begin</span>${iconBtn('restart','rotate-ccw','Restart (Esc)')}</div></div></section>`
 drawArt();paintText();metrics();window.scrollTo(0,0);speak(eyesRule+' Start typing when you’re ready.')
}
function placementCheck(v,session){
 pendingPlacement={v,session,owner:player}
 round=null
 const question='Did you keep your eyes off the keyboard for the entire test?'
 main.innerHTML=coach('Be honest with yourself. If you looked down, take another try so I can find the right lesson for you.')+
 `<section class="panel result confirmRun"><h2>${question}</h2><p>Only a run without looking down counts for placement.</p><div class="actions">${btn('placeConfirm',I('check',18)+'Yes, show my placement','primary')}${btn('placeStart','I looked down · Retry','secondary')}${btn('page:Lessons','Discard test','link')}</div></section>`
 drawArt();window.scrollTo(0,0);speak(question)
}
function recommend(v,session){
 // Introductory lessons have no speed requirement. Limit how far a short sample can place someone.
 let index=0
 const minimumKeys=[0,6,10,13,16,20,24,29,33,37,42,46,50,54,61,72,77,86,92,105]
 for(let i=1;i<minimumKeys.length;i++){
 if(v.count<minimumKeys[i]||v.acc<lessons[i-1].acc)break
 index=i
 }
 if(index===19&&v.acc>=lessons[19].acc&&v.count>=115){
 index=20
 while(index<finalTrials&&v.wpm>=lessons[index].wpm&&v.acc>=lessons[index].acc){
  // Keep the original 40 WPM trials until the player is ready for chapter 7.
  if(index===28&&v.wpm<lessons[30].wpm)break
  index++
 }
 }
 let reason=index===0?'Start on F and J to build accuracy without a timer.':index===finalTrials?'Try both expert trials at 105 WPM with at least 98% accuracy to earn the Expert typist badge.':index>=20?'Work toward '+lessons[index].wpm+' WPM at '+lessons[index].acc+'% accuracy on a full passage.':'Practice '+lessons[index].name.toLowerCase()+' at your own pace. Aim for '+lessons[index].acc+'% accuracy.'
 const misses=Object.entries(session.missed||{})
 for(let [pattern,lesson,topic] of [[/[A-Z]/,15,'capital letters'],[/[?']/ ,16,'questions and apostrophes'],[/[0-9]/,17,'numbers'],[/[!:,@]/,18,'punctuation']]){
 let errors=misses.reduce((sum,[k,n])=>sum+(pattern.test(k)?n:0),0)
 if(index>lesson&&errors>=2){
 index=lesson;reason='You missed '+errors+' keys while typing '+topic+'. Let’s work on that before adding speed.';break
 }
 }
 return {index,reason,wpm:v.wpm,acc:v.acc,date:v.date}
}
function confirmPlacement(){
 if(!pendingPlacement||pendingPlacement.owner!==player)return
 let {v,session}=pendingPlacement
 pendingPlacement=null
 const rec=recommend(v,session),i=rec.index,prior=nextLesson()
 player.placement=rec
 player.placedThrough=Math.max(player.placedThrough||0,i)
 const earned=record(v,session.observations)
 header()
 let note=prior>i?'Your previous lessons are still unlocked. You can use this recommendation as a review.':'Earlier lessons are open for practice. Complete them to collect their stars.'
 main.innerHTML=coach(rec.reason)+`<section class="panel result placed"><small>Recommended starting point</small><h1>Lesson ${i+1} · ${lessons[i].name}</h1><div class="values">${values([[v.wpm,'WPM'],[v.acc+'%','Accuracy'],[v.errors,'Misses']])}</div><p>${note}</p>${earned.length?'<div class="earned">'+esc(earned.join(' · '))+'</div>':''}<div class="actions">${btn('lesson:'+i,'Start lesson '+(i+1)+I('arrow-right',18),'primary')}${btn('page:Lessons','All lessons','secondary')}${btn('placement','Retake test','link')}</div></section>`
 drawArt();speak('I recommend lesson '+(i+1)+'. '+rec.reason)
}
function placementSummary(){
 const r=player.placement
 if(!r)return ''
 return `<div class="row wrap placementSummary"><span>Last placement · ${r.wpm} WPM · ${r.acc}% accuracy</span>${btn('lesson:'+r.index,'Lesson '+(r.index+1)+' · '+lessons[r.index].name+I('arrow-right',15),'link')}</div>`
}
