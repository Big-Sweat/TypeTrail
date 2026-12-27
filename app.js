const I=(name,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
const art=(name,cls='')=>`<canvas data-art="${name}" class="${cls}" aria-hidden="true"></canvas>`
const btn=(action,label,cls='',title='')=>`<button type="button" data-action="${esc(action)}" class="${cls}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${label}</button>`
const iconBtn=(a,i,t,cls='')=>btn(a,I(i),cls+' icon',t)
const main=$('main'),dialog=$('dialog')
const pages={'Typing test':'keyboard',Lessons:'book-open',Games:'gamepad-2',Progress:'chart-no-axes-column',Rankings:'trophy',Awards:'medal'}
let manualKey=''
let page='Typing test',mode='Time',duration=30,wordCount=25,kind='Common words',custom='',focusKeys=[],round=null,full=false,voiceActive=false,toastTimer,tipIndex=0
const tips=['Find the bumps on F and J. Rest your index fingers there.','Keep your wrists relaxed and tap the keys lightly.','Look at the next word while your hands finish this one.','Slow down for tricky words. Aim for a steady rhythm.','Use the opposite hand for Shift when you type a capital.']
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3800)}
function speak(s){
 if(!player.voice||!window.speechSynthesis)return
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=1.02;u.pitch=1.18
 u.onstart=()=>voiceActive=true;u.onend=()=>voiceActive=false;u.onerror=e=>{voiceActive=false;if(!['canceled','interrupted'].includes(e.error))toast('Speech unavailable. Check your browser’s voice settings.')}
 speechSynthesis.speak(u)
}
function say(s,aloud=true){if($('#message'))$('#message').textContent=s;if(aloud)speak(s)}
function coach(s){
 return `<section class="scene">${art('land','land')}${art('fox','pip')}<div class="bubble"><div class="speaker"><strong>Coach Pip</strong>${iconBtn('voice',player.voice?'volume-2':'volume-x',player.voice?'Mute Pip':'Enable spoken tips','voice')}</div><div id="message" aria-live="polite">${esc(s)}</div></div></section>`
}
function updateSaveStatus(){
 for(const el of document.querySelectorAll('[data-save]')){
  el.textContent=temporary?'Not saved':el.dataset.save==='short'?'Saved here':'Saved in this browser'
  el.classList.toggle('notSaved',temporary)
 }
}
function header(){
 $('header').innerHTML=`<div class="top">${btn('page:Typing test',art('head')+'TypeTrail','brand')}<nav>${Object.entries(pages).map(([name,i])=>btn('page:'+name,I(i)+name,page===name?'active':'')).join('')}</nav><div class="account">${btn('streak',art('fire')+streak(),'streak','Practice streak')}${iconBtn('settings','settings','Settings')}${btn('profiles','<span>'+esc(player.name.charAt(0).toUpperCase())+'</span><b>'+esc(player.name)+'<small data-save="short"></small></b>'+I('chevron-down',15),'avatar','Switch profile')}</div></div>`
 updateSaveStatus()
}
function openProfile(){
 const firstVisit=!player.welcomed&&!player.history.length&&!player.placement&&!cleared()
 if(firstVisit){player.welcomed=true;save()}
 navigate(firstVisit?'Welcome':'Typing test')
}
function firstVisit(){
 const greeting='Hi, I’m Pip! Would you like to take a placement test or start from the beginning?'
 const option=(action,sprite,title,description,label)=>btn(action,
   art(sprite)+'<strong>'+title+'</strong><span>'+description+'</span><b>'+label+I('arrow-right',18)+'</b>','box startOption')
 main.innerHTML=coach(greeting)+`<section class="grid2 firstChoices" aria-label="Choose how to start">
 ${option('placement','gem','Take the placement test','Type for 60 seconds without looking at your keyboard. I’ll use your speed and accuracy to find your starting lesson.','See test instructions')}
 ${option('lesson:0','star','Start from the beginning','Start with F and J. I’ll show you where to put your fingers and guide you one key at a time. There’s no timer.','Start lesson 1')}
 </section><div class="profileNote">${I('user-round',18)}<strong>${esc(player.name)}</strong><span data-save></span>${btn('settings','Edit name','link')}${btn('profiles','Switch player','link')}</div>`
 updateSaveStatus()
 speak(greeting)
}
function welcome(){
 if(mode==='Smart drill')return focusKeys.length?'Let’s practice '+focusKeys.join(', ')+'. Take your time and keep a steady beat.':'Let’s warm up with common letter pairs. I’ll tune the next drill to you.'
 if(mode==='Custom')return 'Your text, your pace. Watch the capitals and punctuation.'
 return player.history.length?advice():'Hey '+player.name+'! Start typing below for a test, or open Lessons to learn from the first key.'
}
const choices=()=>mode==='Time'?[15,30,60,120]:[10,25,50,100]
function controls(){
 let left=[['Time','timer'],['Words','whole-word'],['Smart drill','sparkles']]
 return `<div class="controls"><div class="modes">${left.map(([m,i])=>btn('mode:'+m,I(i,18)+m,m===mode?'chosen':'')).join('')}</div><div class="options">${mode==='Custom'?btn('content','Custom text','chosen'):choices().map(n=>btn('amount:'+n,n+(mode==='Time'?'s':''),n===(mode==='Time'?duration:wordCount)?'selected':'')).join('')}<i></i>${iconBtn('content','sliders-horizontal','Text options')}</div></div>`
}
function sessionBar(){
 return `<div class="readout"><strong id="remaining">${I(mode==='Time'?'timer':'flag',23)}<span></span></strong><div><span>${I('gauge')}<b id="speed">0</b> WPM</span><span>${I('crosshair')}<b id="accuracy">100</b>% <em>Accuracy</em></span></div></div>`
}
function bottomBar(){
 return `<div class="bottom"><span id="prompt">${I('keyboard',19)} Start typing to begin</span><aside>${page==='Typing test'?btn('practiceGuide',player.practiceGuide?'Hide hands':'Show hands','link'):''}${iconBtn('restart','rotate-ccw','Restart (Esc)')}${iconBtn('full',full?'minimize':'maximize',full?'Exit focus view':'Focus view')}</aside></div>`
}
function extras(){
 let secs=today(),goal=player.goal*60,pct=Math.min(100,secs/goal*100),keys=targets()
 return `<div class="extras"><section class="box"><div class="row"><h3>${art('star')}Daily goal</h3>${btn('settings',I('pencil',16),'icon','Edit daily goal')}</div><div class="row"><span>${Math.floor(secs/60)}m ${secs%60}s <small>/ ${player.goal} min</small></span><strong>${pct===100?'Complete!':Math.floor(pct)+'%'}</strong></div><div class="track"><div style="width:${pct}%"></div></div></section><section class="box"><div class="row"><h3>${art('gem')}Focus keys</h3>${btn('mode:Smart drill','Smart drill '+I('arrow-right',17),'link')}</div>${keys.length?'<div class="keys">'+keys.map(k=>'<kbd>'+k+'</kbd>').join('')+'</div>':'<p>Finish a test and I’ll pick out the keys that need the most practice.</p>'}</section></div>`
}
function newRound(text='',limit=0){
 round={text,limit,start:null,last:null,elapsed:0,paused:false,count:0,pos:0,errors:0,observations:{},score:0,lives:3,combo:0,wrong:false,game:page==='Games'}
}
function test(){
 if(mode==='Smart drill')focusKeys=manualKey?[manualKey]:targets()
 const text=mode==='Custom'?custom:mode==='Smart drill'?drill(focusKeys,wordCount):generate(mode==='Time'?120:wordCount,kind)
 newRound(text,mode==='Time'?duration:0)
 main.innerHTML=coach(welcome())+`<section class="panel test">${controls()}<div class="practice">${sessionBar()}<div class="passage" tabindex="0" role="textbox" aria-label="Typing practice" aria-multiline="true"><div id="lines"></div></div><div id="keyboardSlot">${player.practiceGuide?keyboardGuide():''}</div>${bottomBar()}</div></section>${courseLink()}${extras()}`
 paintText()
 if(player.voice)speak(welcome())
}
function paintText(){
 const parts=round.text.split(' ')
 $('#lines').innerHTML=parts.map((w,i)=>`<span class="word">${[...w+(i===parts.length-1?'':' ')].map(t=>'<span>'+esc(t)+'</span>').join('')}</span>`).join('')
 round.chars=$$('#lines .word span')
 round.chars.forEach((c,i)=>{if(i<round.pos)c.className='done'})
 updateText()
}
function updateText(){
 let {chars,pos,wrong}=round
 if(chars[pos-1])chars[pos-1].className='done'
 if(chars[pos+1])chars[pos+1].className=''
 const cur=chars[pos];if(!cur)return
 cur.className=wrong?'cursor wrong':'cursor'
 if(page==='Lessons'||(page==='Typing test'&&player.practiceGuide)){if(round.text[pos]===' ')cur.classList.add('spaceCue');indicate()}
 const lines=$('#lines'),offset=cur.offsetTop,line=parseFloat(getComputedStyle(lines).lineHeight)
 lines.style.transform='translateY(-'+Math.max(0,offset-line)+'px)'
}
function elapsed(){return round.elapsed+(round.start===null||round.paused?0:(performance.now()-round.start)/1000)}
function accuracy(){return round.count?Math.floor((round.count-round.errors)*100/round.count):100}
function speed(sec){return (page==='Lessons'?Math.floor:Math.round)(12*(round.game&&mode==='Star Catch'?round.count-round.errors:round.pos)/Math.max(1,sec))}
function metrics(){
 let t=elapsed()
 $('#speed').textContent=speed(t);$('#accuracy').textContent=accuracy()
 $('#remaining span').textContent=page==='Lessons'&&!round.limit?round.pos+' / '+round.text.length:mode==='Star Catch'?round.score+' caught':round.limit?Math.max(0,Math.ceil(round.limit-t))+'s':(round.text.slice(0,round.pos).split(' ').length)+' / '+round.text.split(' ').length
}
function render(){
 round=null;header()
 if(page==='Welcome')firstVisit()
 else if(page==='Typing test')test()
 else if(page==='Lessons')lessonMap()
 else if(page==='Games')games()
 else if(page==='Progress')progress()
 else if(page==='Rankings')rankings()
 else collection()
 drawArt()
 if(round)metrics()
 document.body.classList.toggle('focus',full)
}
function modal(title,body){
 if(round&&round.start!==null&&!round.paused)pause()
 dialog.innerHTML=`<div class="row"><h2>${title}</h2>${iconBtn('close','x','Close')}</div>${body}`
 if(!dialog.open)dialog.showModal()
 drawArt()
}
function pause(){
 round.elapsed=elapsed();round.paused=true;round.last=null
 $('#prompt').innerHTML=I('play',16)+' Type to resume'
}
function result(win){
 const v=round
 let sec=v.limit?Math.min(elapsed(),v.limit):elapsed()
 if(!v.count){restart();return}
 let wpm=speed(sec),acc=accuracy(),count=v.count-v.errors
 let result={date:Date.now(),mode,kind:v.game?mode:mode==='Smart drill'?'Focus keys':mode==='Custom'?'Your text':kind,test:['Time','Words'].includes(mode),length:v.limit?v.limit+'s':v.text.split(' ').length+' words',seconds:Math.max(1,Math.round(sec)),wpm,acc,count,errors:v.errors,xp:Math.ceil(count/4)+(win?15:0),score:v.score,won:!!win}
 if(mode==='Placement')return placementCheck(result,v)
 let pb=result.test&&wpm>best()&&best()>0
 const grade=mode==='Lesson'?gradeLesson(result):null
 let earned=record(result,v.observations)
 round=null;full=false;document.body.classList.remove('focus')
 header()
 if(page==='Lessons')return lessonResult(result,earned,grade,v)
 const title=v.game?(mode==='Star Catch'?v.score+' stars caught':win?'You won the sprint!':'Your rival finished first'):pb?'New personal best!':mode==='Smart drill'?'Drill complete!':'Trail complete!'
 let tip=advice()
 main.innerHTML=coach(tip)+`<section class="panel result">${art(win||pb?'cup':'star','big')}<h1>${title}</h1><p>${mode} · ${result.seconds}s · +${result.xp} XP</p><div class="values">${values([[wpm,'WPM'],[acc+'%','Accuracy'],[v.errors,'Misses'],[count,'Correct keys']])}</div>${earned.length?'<div class="earned">'+I('medal')+earned.join(' · ')+'</div>':''}<div class="actions">${btn('restart',I('rotate-ccw',18)+'Try again','primary')}${btn('mode:Smart drill',I('sparkles',18)+'Smart drill','secondary')}${btn(v.game?'page:Games':'page:Progress',v.game?'Games':'See progress','secondary')}</div></section>${courseLink()}${extras()}`
 drawArt();speak(title+' '+wpm+' words per minute. '+tip)
}
function values(a){return a.map(([n,l])=>'<div><b>'+n+'</b><span>'+l+'</span></div>').join('')}
function restart(){
 if(mode==='Placement')startPlacement()
 else if(page==='Lessons')launchLesson(currentLesson,mode==='Key review'?reviewText:'')
 else if(page==='Games')startGame(mode)
 else render()
}

function games(){
 main.innerHTML=titleBlock('Games','Give your fingers a different challenge.')+`<div class="grid2">${[['Trail Sprint','fox','Race a pace rival over 20 words. Set the speed you want to beat, then type your way to the flag.'],['Star Catch','star','Type each falling word before it lands. The stars get faster as you go. You have three lives.']].map(([m,a,d],i)=>`<section class="box game"><div class="preview">${art('land','land '+(i?'night':''))}${art(a,'figure')}</div><h2>${m}</h2><p>${d}</p><div class="row">${btn('game:'+m,I('play',18)+'Play','primary')}<small>Best · ${Math.max(0,...player.history.filter(v=>v.mode===m).map(v=>i?v.score:v.wpm))} ${i?'stars':'WPM'}</small></div></section>`).join('')}</div>`
}
function startGame(m){
 mode=m
 let race=m==='Trail Sprint'
 newRound(race?generate(20,'Common words'):pick(words.filter(w=>w.length<=4)))
 round.dropStart=0
 main.innerHTML=coach(race?'Beat the rival at '+player.pace+' WPM! Start typing to run.':'Type the word on the star. The next one appears automatically.')+`<section class="panel play"><div class="row"><h2>${m}</h2>${btn('page:Games','Exit game','secondary')}</div><div class="arena ${race?'race':'catch'}">${art('land','land '+(race?'':'night'))}${race?art('fox','runner')+art('fox','runner rival'):'<div class="fall">'+art('star')+'<strong id="fallWord"></strong></div><div id="lives"></div>'}</div><div class="practice">${sessionBar()}<div class="passage" tabindex="0"><div id="lines"></div></div>${bottomBar()}</div></section>`
 paintText();drawArt();metrics();animateGame(0);speak($('#message').textContent)
}
function nextStar(t){
 const previous=round.text
 const pool=words.filter(w=>w!==previous&&w.length<=Math.min(9,4+Math.floor(round.score/4)))
 round.text=pick(pool);round.pos=0;round.wrong=false;round.last=null;round.dropStart=t
 paintText()
}
function animateGame(t){
 if(mode==='Trail Sprint'){
 let rival=t*player.pace/12/round.text.length
 $('.runner').style.left=round.pos/round.text.length*88+'%'
 $('.rival').style.left=Math.min(1,rival)*88+'%'
 if(rival>=1)result(false)
 }else{
 let pct=(t-round.dropStart)/Math.max(1.7,round.text.length*.48+3-round.score*.16)
 if(pct>=1){
 if(--round.lives<=0)return result(false)
 nextStar(t);pct=0
 }
 $('.fall').style.top=4+pct*69+'%'
 $('#fallWord').textContent=round.text
 $('#lives').textContent='♥'.repeat(round.lives)+'  ★ '+round.score
 }
}
function tick(){
 if(!round||round.paused||round.start===null)return
 let t=elapsed()
 if(round.limit&&t>=round.limit)return result()
 if(!round.game&&!round.limit&&round.last&&performance.now()-round.last>45000){pause();return}
 metrics();if(round.game)animateGame(t)
}
setInterval(tick,50)
function type(key){
 let v=round
 if(!v||dialog.open)return
 if(v.limit&&elapsed()>=v.limit){result();return}
 if(mode==='Trail Sprint'&&elapsed()*player.pace/12>=v.text.length)return result(false)
 if(key==='Backspace'){
 if(page!=='Lessons'&&!v.wrong&&v.pos>0)v.pos--
 v.wrong=false;updateText();metrics();return
 }
 const now=performance.now()
 if(v.start===null||v.paused){
 v.start=now;v.paused=false
 $('#prompt').innerHTML=I('keyboard',18)+' Esc to restart'
 }
 let expected=v.text[v.pos],ok=key===expected
 let wait=v.last!==null?Math.round(now-v.last):0
 let delay=wait>25&&wait<1800&&!v.wrong?wait:0
 let k=expected.toLowerCase()
 if(!v.wrong||!ok){
 track(v.observations,k,ok,delay)
 if(v.pos>0)track(v.observations,v.text[v.pos-1].toLowerCase()+k,ok,delay)
 }
 v.last=now;v.count++;v.wrong=!ok
 if(!ok){
 v.errors++;v.combo=0
 if(page==='Lessons'&&expected!==' '){v.missed??={};v.missed[expected]=(v.missed[expected]||0)+1}
 if(player.hints&&(page!=='Lessons'||showGuide)&&(v.errors===1||v.errors%5===0)){
 let hint=expected===' '?'Tap Space with '+(fingerFor(' ')===10?'either thumb':'your '+fingerText(' '))+'.':key.toLowerCase()===k?'Check Shift or Caps Lock. Match the highlighted letter.':'Try “'+expected+'” again with your '+fingerText(physicalKey(expected))+'.'
 say(page==='Lessons'&&$('#finger')&&key.toLowerCase()!==k?'Try again. '+$('#finger').textContent:hint)
 }
 }else{
 v.pos++;v.combo++
 if(v.pos===v.text.length){
 if(mode==='Star Catch'){v.score++;nextStar(elapsed());animateGame(elapsed())}
 else if(v.limit){v.text+=' '+generate(100,kind);paintText()}
 else return result(v.game)
 }
 if(player.hints&&page!=='Lessons'&&v.combo===35)say('35 clean keystrokes! Keep that rhythm going.')
 if(v.limit&&v.text.length-v.pos<150){v.text+=' '+generate(100,kind);paintText()}
 }
 updateText();metrics()
 if(mode==='Trail Sprint')animateGame(elapsed())
}
const titleBlock=(title,subtitle)=>`<div class="heading"><h1>${title}</h1><p>${subtitle}</p></div>`
function progress(){
 let h=player.history,tests=h.filter(v=>v.test),data=measure(player.study),list=weak().slice(0,5)
 let recent=tests.slice(0,12).reverse()
 main.innerHTML=titleBlock('Your progress',esc(player.name)+' · Level '+(1+Math.floor(player.xp/250))+' · '+cleared()+' lessons complete · '+starCount()+' stars'+' · '+player.xp+' XP')+`
 ${courseLink()}<section class="box values">${values([[best(),'Best WPM'],[tests.length?Math.round(tests.slice(0,10).reduce((s,v)=>s+v.wpm,0)/Math.min(10,tests.length)):'–','Recent WPM'],[streak(),'Day streak'],[h.length,'Rounds']])}</section>
 <div class="grid2"><section class="box"><h3>${I('keyboard')}Key accuracy</h3><div class="heat">${['qwertyuiop','asdfghjkl','zxcvbnm'].map(row=>'<div>'+[...row].map(k=>{
 let z=data.find(z=>z.key===k),a=z?Math.round(100*(z.n-z.misses)/z.n):null
 return btn('key:'+k,k,!z?'':a<90?'red':a<98?'yellow':'green',k.toUpperCase()+' · '+(z?a+'% over '+z.n+' attempts':'Unseen')+' · Practice')
 }).join('')+'</div>').join('')}</div><p>Pick any key to practice. Green is 98% or higher, yellow is 90–97%, and red is below 90%.</p></section>
 <section class="box"><div class="row"><h3>${art('gem')}Focus keys</h3>${btn('mode:Smart drill','Smart drill '+I('arrow-right',16),'link')}</div>${list.length?list.map(z=>'<div class="row trouble">'+btn('key:'+z.key,z.key,'secondary')+'<span>'+z.misses+(z.misses===1?' miss in ':' misses in ')+z.n+(z.n===1?' try':' tries')+'</span><small>'+(z.ms?z.ms+' ms':'–')+'</small></div>').join(''):'<p>'+(!h.length?'Complete a round to see your weak keys.':'No trouble spots yet. Try another round to collect more samples.')+'</p>'}<small>Pip looks at the last 32 tries per letter or pair and checks your typical time between keys.</small></section></div>
 <section class="box history"><h3>Test speed</h3>${recent.length?'<div class="chart">'+recent.map(v=>'<div style="height:'+Math.max(4,v.wpm/best()*100||4)+'%"><b>'+v.wpm+'</b></div>').join('')+'</div><small>Last '+recent.length+(recent.length===1?' test':' tests')+' in WPM · Oldest to newest</small>':'<p>Your speed chart will appear after your first test.</p>'}</section>
 <section class="box history"><div class="row wrap"><h3>Recent rounds</h3>${h.length?btn('export',I('download',16)+'Export all rounds (.csv)','link'):''}</div>${h.length?table(['Round','Date','WPM','Accuracy','XP'],h.slice(0,20).map(v=>[v.mode+(v.lesson?' '+v.lesson:'')+' · '+v.seconds+'s',new Date(v.date).toLocaleDateString(),v.wpm,v.acc+'%','+'+v.xp])):'<p>Complete a test, game or drill to get started.</p>'}</section>`
}
function table(cols,rows){return '<div class="scroll"><table><thead><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
let ranking='All tests'
function rankings(){
 const filter=v=>ranking==='All tests'||v.mode==='Time'&&v.length===ranking
 let sorted=db.players.slice().sort((a,b)=>best(b,filter)-best(a,filter))
 let personal=player.history.filter(v=>v.test&&filter(v)).sort((a,b)=>b.wpm-a.wpm||b.acc-a.acc).slice(0,10)
 main.innerHTML=titleBlock('Rankings','Compare the best test speeds on this browser. Games and drills are scored separately.')+`
 <section class="box"><div class="row wrap"><h3>${art('cup')}Local leaderboard</h3><div class="options">${['All tests','15s','30s','60s','120s'].map(t=>btn('rank:'+t,t,ranking===t?'selected':'')).join('')}</div></div>
 ${table(['Place','Player','Rank','Best WPM'],sorted.map((p,i)=>{let b=best(p,filter);return [b?'#'+(sorted.findIndex(a=>best(a,filter)===b)+1):'–',esc(p.name)+(p===player?' (you)':''),b?rank(b):'Unranked',b||'–']}))}
 ${btn('profiles',I('plus',17)+'Add or switch player','link')}</section>
 <section class="box history"><h3>Your top tests</h3>${personal.length?table(['Place','Test','Date','WPM','Accuracy'],personal.map((v,i)=>['#'+(i+1),v.kind+' · '+v.length,new Date(v.date).toLocaleDateString(),v.wpm,v.acc+'%'])):'<p>Finish a matching test to post your first score.</p>'}</section>
 <section class="box history"><h3>Speed ranks</h3><div class="ranks">${tiers.map(([w,t])=>'<div><strong>'+t+'</strong><br>'+w+'+ WPM</div>').join('')}</div></section>`
}
function collection(){
 main.innerHTML=titleBlock('Awards',player.awards.length+' of '+awards.length+' unlocked · '+player.xp+' XP')+'<div class="badges">'+awards.map(([n,d,k],i)=>`<section class="box badge ${player.awards.includes(i)?'unlocked':''}">${art(k,'big')}<h3>${n}</h3><p>${d}</p><small>${player.awards.includes(i)?I('check',15)+' Earned':I('lock',14)+' Locked'}</small></section>`).join('')+'</div>'
}
function toggleVoice(){
 if(!window.speechSynthesis){toast('Speech is unavailable in this browser.');return}
 player.voice=!player.voice;save()
 if(!player.voice)speechSynthesis.cancel()
 else speak($('#message')?.textContent||'Hi! I’m Pip, your typing coach.')
 $$('.voice').forEach(b=>{b.innerHTML=I(player.voice?'volume-2':'volume-x');b.title=player.voice?'Mute Pip':'Enable spoken tips';b.setAttribute('aria-label',b.title)})
}
function settings(){
 modal('Settings',`<form id="prefs">${btn('fingerMap',I('keyboard',18)+'Finger map'+I('chevron-right',16),'secondary')}<label>Display name<input id="name" required maxlength="20" value="${esc(player.name)}"></label>
 <label>Daily goal in minutes<input id="goal" type="number" min="1" max="120" required value="${player.goal}"></label>
 <label class="check"><input type="checkbox" id="speak" ${player.voice?'checked':''}>Speak Pip’s tips aloud</label>
 <label class="check"><input type="checkbox" id="hints" ${player.hints?'checked':''}>Coach me during rounds</label>
 <small>${temporary?'Browser storage is unavailable. Changes stay in this tab only.':'Progress saves on this device. Use the same browser and avoid clearing site data to keep it.'}</small>
 <button class="primary">Save settings</button></form>`)
}
function exportRounds(){
 const rows=[['Date (UTC)','Activity','Lesson','Seconds','WPM','Accuracy','Correct keys','Misses','XP','Stars']]
 for(const v of player.history)rows.push([new Date(v.date).toISOString(),v.mode,v.lesson??'',v.seconds,v.wpm,v.acc+'%',v.count,v.errors,v.xp,v.stars??''])
 const csv=rows.map(row=>row.map(value=>{
  const s=String(value)
  return '"'+(/^[=+@\-\s]/.test(s)?"'":'')+s.replaceAll('"','""')+'"'
 }).join(',')).join('\r\n')
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}))
 link.download='TypeTrail-'+new Date().toISOString().slice(0,10)+'.csv'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function profiles(){
 modal('Players',`<p>${temporary?'Browser storage is unavailable. Changes stay in this tab only.':'Progress saves automatically on this browser and device. Anyone using this browser can switch players.'}</p><div class="players">${db.players.map((p,i)=>btn('switch:'+i,esc(p.name)+(i===db.active?I('check',18):''),'secondary')).join('')}</div><form id="add"><label>Add a player<input required maxlength="20" id="newName" placeholder="Name or nickname" autocomplete="off"></label><small>Just a name. No email or password needed.</small><button class="primary">Create profile</button></form>`)
}
function content(){
 if(mode==='Smart drill')return modal('Smart drill','<p>'+esc(advice())+'</p><p>Pip picks up to three letters or pairs using your recent misses and typing speed.</p>'+btn('mode:Smart drill','Refresh drill','primary'))
 modal('Text options',`<div class="players">${['Common words','Short words','Sentences','Numbers'].map(k=>btn('kind:'+k,k+(k===kind&&mode!=='Custom'?I('check',18):''),'secondary')).join('')}</div><form id="own"><label>Practice your own text<textarea id="custom" maxlength="4000" required rows="4" placeholder="Paste a passage here…">${esc(custom)}</textarea></label><small>Custom text stays in this tab. It doesn’t count toward rankings.</small><button class="primary">Practice this text</button></form>`)
}
function navigate(p){
 pendingPlacement=null
 if(p==='Typing test'&&!['Time','Words','Smart drill','Custom'].includes(mode))mode='Time'
 page=p;full=false;render();window.scrollTo(0,0)
}
function switchProfile(i){
 db.active=i;player=db.players[i];save();mode='Time';custom='';kind='Common words';ranking='All tests';openProfile()
}
function act(a){
 const [action,val]=a.split(':')
 const b=document.activeElement
 if(b instanceof HTMLButtonElement)b.blur()
 if(action==='fingerMap')return openFingerMap()
 if(fingerDialog.open)return mapAction(action,val)
 if(action==='close'){dialog.close();window.speechSynthesis?.cancel();return}
 if(action==='voice')return toggleVoice()
 if(action==='profiles')return profiles()
 if(action==='export')return exportRounds()
 if(action==='settings')return settings()
 if(action==='content')return content()
 if(action==='streak')return modal('Practice streak',art('fire','big')+'<h2>'+streak()+' day'+(streak()===1?'':'s')+'</h2><p>Finish a round each day to keep your streak going. '+(today()?'You’ve already practiced today!':'Complete a round today to add a day.')+'</p>'+btn('close','Got it','primary'))
 if(action==='game'&&val==='Trail Sprint')return modal('Trail Sprint',`<form id="paceForm"><label>Rival speed in WPM<input id="pace" type="number" min="5" max="200" required value="${player.pace}"></label><button class="primary">Ready to race</button></form>`)
 if(dialog.open)dialog.close()
 if(action==='full'){full=!full;document.body.classList.toggle('focus',full);$('.bottom').outerHTML=bottomBar();if(round.start!==null)$('#prompt').textContent=round.paused?'Type to resume':'Esc to restart';updateText();return}
 window.speechSynthesis?.cancel()
 if(action==='placement')return placementIntro()
 if(action==='placeStart')return startPlacement()
 if(action==='placeConfirm')return confirmPlacement()
 if(action==='lesson')return launchLesson(+val)
 if(action==='review')return launchLesson(currentLesson,reviewText)
 if(action==='practiceGuide'){
  player.practiceGuide=!player.practiceGuide
  save()
  $('#keyboardSlot').innerHTML=player.practiceGuide?keyboardGuide():''
  $('[data-action=practiceGuide]').textContent=player.practiceGuide?'Hide hands':'Show hands'
  if(!player.practiceGuide&&round.start===null)$('#prompt').innerHTML=I('keyboard',19)+' Start typing to begin'
  updateText()
  return
 }
 if(action==='guide'){showGuide=!showGuide;$('#keyboardSlot').innerHTML=showGuide?keyboardGuide():'';$('[data-action=guide]').textContent=showGuide?'Hide keys':'Show keys';if(!showGuide&&round.start===null)$('#prompt').innerHTML=I('keyboard',18)+' Start typing to begin';indicate();return}
 if(action==='page')navigate(val)
 if(action==='restart')restart()
 if(action==='mode'||action==='key'){
 manualKey=action==='key'?val:''
 mode=action==='key'?'Smart drill':val
 navigate('Typing test')
 
 }
 if(action==='amount'){if(mode==='Time')duration=+val;else wordCount=+val;render()}
 if(action==='kind'){kind=val;if(mode==='Custom')mode='Words';render()}
 if(action==='switch')switchProfile(+val)
 if(action==='game')startGame(val)
 if(action==='rank'){ranking=val;render()}
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-action]');if(b)act(b.dataset.action)})
dialog.addEventListener('submit',e=>{
 e.preventDefault()
 let id=e.target.id
 if(id==='prefs'||id==='add'){
 let name=$(id==='prefs'?'#name':'#newName').value.trim()
 if(!name||db.players.some(p=>(id==='add'||p!==player)&&p.name.toLowerCase()===name.toLowerCase())){
 let field=$(id==='prefs'?'#name':'#newName')
 field.setCustomValidity('Enter a name that isn’t already in use.');field.reportValidity();field.oninput=()=>field.setCustomValidity('');return
 }
 if(id==='add'){dialog.close();db.players.push(profile(name));switchProfile(db.players.length-1);return}
 player.name=name;player.goal=+$('#goal').value;player.hints=$('#hints').checked
 if(player.voice!==$('#speak').checked)toggleVoice()
 save();dialog.close();header()
 if($('.extras'))$('.extras').outerHTML=extras()
 if(round&&round.start===null&&!round.game&&page!=='Lessons')say(welcome(),false)
 if(!round&&page!=='Typing test'&&!$('.result')&&!$('.confirmRun'))render()
 drawArt();if(!temporary)toast('Settings saved')
 }
 if(id==='own'){
 let t=$('#custom').value.replace(/\s+/g,' ').trim().replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/…/g,'...')
 if(!t||/[^ -~]/.test(t)||/\S{40}/.test(t)){let box=$('#custom');box.setCustomValidity('Use English letters, numbers and standard punctuation, with fewer than 40 characters per word.');box.reportValidity();box.oninput=()=>box.setCustomValidity('');return}
 custom=t;dialog.close();mode='Custom';render()
 }
 if(id==='paceForm'){player.pace=+$('#pace').value;save();dialog.close();startGame('Trail Sprint')}
})
window.addEventListener('keydown',e=>{
 if(fingerDialog.open)return mapKeydown(e)
 if(dialog.open||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return
 if(e.key==='Escape'&&round){if(full)act('full');else restart();return}
 if(!round||e.target.closest?.('input,textarea,select')||e.target.closest?.('button')&&[' ','Enter'].includes(e.key))return
 if(e.key.length===1||e.key==='Backspace'){e.preventDefault();if(!e.repeat)type(e.key)}
})
window.addEventListener('blur',()=>{if(round&&round.start!==null&&!round.paused)pause()})
window.addEventListener('resize',()=>{if(round)updateText()})
document.fonts.ready.then(()=>{if(round)updateText()})
openProfile()

