// A US QWERTY course. Each chapter adds five sequential challenges.
const chapters=[
 ['Home row','Find your starting position and use all eight fingers.','head','Home row hero'],
 ['Upper row','Reach up, then return to your home keys.','star','High reach'],
 ['Lower row','Use the entire alphabet without moving your palms.','gem','Alphabet ace'],
 ['Everyday keys','Add capitals, punctuation and numbers.','heart','Sentence builder'],
 ['Build speed','Type in groups of words while keeping mistakes low.','fire','Pace setter'],
 ['Summit trials','Reach the 40 WPM milestone with 97% accuracy on two passages.','cup','Proficient typist'],
 ['Phrase practice','Build from 44 to 60 WPM with smoother word transitions.','star','Smooth operator'],
 ['Mixed passages','Hold 64 to 80 WPM through capitals, numbers and punctuation.','gem','Precision pilot'],
 ['Speed and stamina','Reach 93 WPM while maintaining 98% accuracy.','fire','Endurance ace'],
 ['Expert trials','Pass both final passages at 105 WPM with at least 98% accuracy.','cup','Expert typist']
]
const lessons=[
 ['Find F and J','Feel the bumps on F and J. Rest your left index finger on F and your right one on J. Tap, then release.','fjfjffjjfj',75],
 ['Thumb on Space','Tap the wide space bar with either thumb when you see the space symbol. Keep your index fingers on F and J.','f j fj jf ff jj fj jf',80],
 ['Add D and K','Rest your middle fingers on D and K. Keep the other fingers relaxed.','df jk fd kj fj dk df jk fdk jdf',82],
 ['Ring fingers','Rest your ring fingers on S and L. Try to feel the keys without looking down.','sd kl ds lk fl sk sl fj jf ld sdk jkl',84],
 ['Home row words','Set your pinkies on A and the semicolon. Keep both thumbs just above the space bar.','a; ;a asdf jkl; sad dad fall flask salad ask all add',85],
 ['Reach for G and H','Slide your index fingers inward for G and H, then bring them back to F and J.','fg jh gf hj had glad gas flag dash half glass flash hall',86],
 ['E and I','Reach up with your middle fingers for E and I. Let each finger come back home.','de ki ed ik lid hide feed field sail fish leaf shade hillside',87],
 ['R, T, U and Y','Your index fingers cover two keys each on the top row. Use the left for R and T, the right for U and Y.','fr ft ju jy try rest true yard light guide tiger trail first ready',87],
 ['W and O','Move your ring fingers up to W and O. Look ahead to the next letter as you finish each tap.','sw lo ws ol how low wood rose water right follow slow tower yellow',88],
 ['Q and P','Reach up with your pinkies. Keep your shoulders loose and return each pinky to its home key.','aq ;p qa p; quiet pool play hope quite paper path square apple glow',89],
 ['V, B, N and M','Bend your left index finger down for V and B. Your right index finger handles N and M.','fv fb jn jm van moon move bike brave river open number green mountain',89],
 ['C and the comma','Use your left middle finger for C. Your right middle finger reaches down for the comma.','dc k, cd ,k cool, calm, clear, camp, climb, cloud, circle, color',90],
 ['X and the period','Use your left ring finger for X and your right ring finger for the period. Add a space between sentences.','sx l. xs .l a fox. six boxes. take the next exit. relax and explore.',90],
 ['Z and slash','Curl your pinkies down to Z and slash. Practicing a few short pairs will help you find them.','az ;/ za /; zip zoo maze cozy zero zigzag puzzle quiz yes/no on/off',91],
 ['All 26 letters','Try to keep your eyes on the text. If you lose your place, feel for the bumps on F and J.','the quick brown fox jumps over a lazy dog. we pack six blue jackets for our trip. a quiet breeze moves the leaves.',92],
 ['Use both Shift keys','Hold Shift with the opposite pinky while tapping a letter. Release Shift before typing a lowercase letter.','Aa Ff Jj Zz Pip June May Sam Ben Lily We can see the lake. The trail leads home.',90],
 ['Questions and contractions','Use the right pinky for the apostrophe. Hold left Shift and tap slash for a question mark.',"I'm ready. It's time to go. Where's Pip? Do you see him? He's waiting under the big tree.",91],
 ['The number row','Reach up from your home keys. Start with 1 to 5 on the left and 6 to 0 on the right.','1 2 3 4 5 6 7 8 9 0 12 34 56 78 90 135 246 2026 150 385 709',90],
 ['Practical symbols','Use Shift for the colon, exclamation point and at sign. Look for the highlighted keys.','Hi! Meet at 3:30. Bring 2 maps, 4 pens and 10 clips. Email pip@trail.test for help!',91],
 ['A short message','Keep a steady rhythm through the spaces. Take your time with capitals and numbers.',"Hi Sam, are you free at 9:15? Let's meet by the lake. Bring 2 water bottles and a snack. See you soon!",93],
 ['First steady pace','Try typing short words in one smooth motion. WPM means words per minute.','the sun is up and the air is cool. it is a good day for a walk. a fox runs up the hill and sits by a tree.',92,8],
 ['Common pairs','Notice how often TH, HE, IN and ER occur. Think of each pair as a single movement.','there is a little river in the valley. the water is clear and the stones shine in the light. we gather near the bridge and listen.',93,12],
 ['Look one word ahead','Look at the next word while your fingers finish the current one. Try to avoid long stops at spaces.','Pip took a map from his pack and spread it on a rock. A red line led up the hill to a small cabin. We had just enough time to reach it before dark.',94,16],
 ['Keep the rhythm','Let the easy words flow. Ease off slightly when you see a tricky word coming up.',"What did we find by the water? We saw 3 tiny frogs, a duck and a bright blue feather. I put the feather in my book so I wouldn't lose it on the walk back.",94,20],
 ['A complete paragraph','Stay loose and breathe normally. Try to type this whole paragraph without looking down.','The bus leaves at 8:45 on Friday. Please arrive ten minutes early so we can load our packs. If you have any questions, call the front desk. Our guide will meet us at the gate with a map and a list of stops.',95,24],
 ['Smooth transitions','The key guide starts hidden now. Use the bumps on F and J to reset your hands whenever you need to.',"A sudden breeze swept across the quiet valley. At first we heard only the leaves, then a tap on the roof. Rain! We closed the windows and made some tea. By the time our cups were empty, the sky was blue again.",95,28],
 ['A busy morning','Read a few words ahead, especially before numbers. A consistent pace makes a long passage easier.',"At 7:30, I checked the weather and packed a light jacket. Our group of 12 met outside the station. A quick look at the map showed two possible routes. We chose the path by the river because it offered plenty of shade.",96,32],
 ['Accuracy under pressure','Keep your hands close to the keys. Avoid rushing the final words and aim for an even finish.',"The first draft took an hour to write, but the next one was much quicker. I read each sentence aloud and cut a few extra words. Then I checked the dates, names and prices. At last, the message was clear enough to send to everyone on the team.",96,36],
 ['Summit trial I','Type a full message without the guide. Aim for 40 WPM with at least 97% accuracy. Every miss counts.',"Thanks for joining our volunteer team! On Saturday, please meet at the east gate by 8:15. We will divide into groups of 4 and walk to the river. Bring a pair of gloves and a bottle of water. If it rains, we'll move the event to Sunday. Can you confirm by Friday?",97,40],
 ['Summit trial II','One more passage at 40 WPM. Settle into your rhythm and give the final line the same care as the first.',"When Pip reached the top of the ridge, the valley was still covered in mist. He sat down on a flat stone and opened his journal. It was 6:20 in the morning. What would the next trail bring? As the sun rose, a winding path appeared between the trees, and he smiled.",97,40],
 ["Phrase by phrase","Try reading three words at once. Let your hands finish each phrase while your eyes move on.","At the end of the day, the best part of the trip was the walk back to camp. We took our time on the way down and stopped at the edge of the woods. From there we could see the bend in the river and the lights of the town on the other side.",97,44],
 ["Small words, quick hands","Keep the spaces as even as the letters. Watch for short words that are easy to skip.","If you have a few minutes to spare, there is a little shop at the end of the street that you might like. It has a bit of everything, from old maps of the coast to books about the sea. I went in for a pen and came out with a new idea for our next trip.",97,48],
 ["Double letters","Tap twice with one finger for a double letter. Release the key fully between taps.","A sudden gust scattered yellow leaves across the narrow street. The coffee shop was still shuttered, but the smell of fresh rolls drifted out of the bakery next door. A little dog followed us past the apple trees, across the footbridge and all the way to the village square.",97,52],
 ["Fast endings","Spot common endings like ing, ed and tion before you reach them. Finish each one cleanly.","Planning the exhibition involved more than collecting paintings. The team spent a morning measuring walls, testing the lighting and arranging benches. By opening time, the empty station had become a gallery. Visitors lingered over the drawings and shared their own memories of traveling by train.",97,56],
 ["A word a second","At 60 WPM, aim for five correct characters per second. Let longer words take more time.","We were halfway through the first song when the lights went out. For a moment the whole room was silent. Then someone near the door began to clap a steady beat. The drummer joined in, the singer picked up the next line, and soon the crowd was singing along. When the lights came back on, the band kept playing in the dark for one more verse.",97,60],
 ["Change of case","Prepare the opposite pinky for Shift while you finish the previous word.","On Monday, Mina and Joel took the ferry from Pine Island to Harbor Point. Captain Lee pointed out a pair of seals near the pier. Beyond them, the red roof of North Light stood out against a clear sky. Their guide, Anna Hill, had promised them a tour of the tower before the last boat left for home.",97,64],
 ["A quick exchange","Treat each question mark as part of the word before it. Release Shift before the space.","Did you find the spare key? I thought it was in the drawer by the door, but it's gone. Have you checked the pocket of your blue coat? That's where I found it last week. Wait, I remember now! I left it on the kitchen table with a note for the neighbor. Could you pick it up on your way out?",97,68],
 ["Dates and digits","Read each number as a group. Bring your fingers back to the home row after every reach.","The first bus leaves at 7:45 and reaches the visitor center at 8:20. Bring your ticket to desk 3 and collect a map of the grounds. Group 12 will meet under the clock at 9:00. The morning walk takes 45 minutes, so there will be time for a short break before the workshop begins in room 204.",97,72],
 ["Precise instructions","Look for the next comma or period before speeding through a list.","To build the frame, lay the two longest boards side by side. Mark a point 15 inches from each end, then check the distance between the marks. Fit the short pieces across the gap and fasten each corner with a pair of screws. Before adding the top, measure both diagonals. If the lengths match, the frame is square.",97,76],
 ["The morning edition","Hold your rhythm across sentence breaks. Check the first letter of each new sentence.","The old market hall reopened on Friday after nearly a year of repairs. At 6:30 in the morning, the first vendors rolled their carts through the wide green doors. By noon, a line stretched around the corner for fresh bread. Asked what had changed, one baker pointed to the new glass roof. For the first time in years, she could see the sky from her stall.",97,80],
 ["Longer words","Break unfamiliar words into short pieces. Keep your fingers loose as the spelling gets harder.","Photographing a waterfall requires patience and a little experimentation. A short exposure reveals individual droplets suspended in the air. A longer one transforms the current into a continuous ribbon of white. We tried both approaches from the same position, then compared the photographs. It was remarkable how different the river looked without moving the camera at all.",98,82],
 ["Quiet recoveries","After a miss, correct the highlighted key and return to your normal pace. Avoid a burst of catch-up typing.","A loose thread caught on the edge of the table and pulled a neat line through the fabric. Instead of starting over, the tailor turned the cloth around and studied the damage in the afternoon light. A few careful stitches brought the pattern back together. By the time the jacket was finished, even the apprentice had trouble finding the place where the thread had slipped.",98,85],
 ["Switching gears","Keep a little speed in reserve for the tricky parts. Watch the shift from prose to numbers.","Please check the attached schedule before you leave for the conference. Our train departs from platform 6 at 10:12, and the hotel is a short walk from the station. Will you need a ride to the evening reception? If so, add your name to the list by 4:30. The last shuttle leaves at 9:15. Anyone staying later can take the night bus from the stop across the square.",98,88],
 ["Read ahead","Try to see the next two words beyond the caret. Shorten that distance when you reach unfamiliar names.","Three miles beyond the harbor, the coastal road bends inland and follows a narrow ridge. The change is sudden. One minute you can see the white tips of the waves, and the next you are surrounded by fields of tall grass. We stopped at a gate to let a flock of sheep pass. The farmer lifted a hand in greeting, closed the gate behind him and disappeared down a track we had barely noticed.",98,90],
 ["Hold the pace","Notice whether you slow down halfway through. Aim for the same steady pace from beginning to end.","The first time I tried to draw a map from memory, I forgot the street where I learned to ride a bike. I could picture the slope of the pavement and the painted fence at the bottom of the hill, but I couldn't remember how to get there. A friend suggested starting at the corner shop and working backward. Within minutes the missing street appeared on the page, exactly where it belonged.",98,93],
 ["Quick decisions","Read the instructions in groups. Take special care with short words between numbers.","At 5:40 the crew received a new forecast. A band of rain was moving in from the west, and the wind would change direction before sunset. Should they turn back or wait in the small bay ahead? The nearest dock was 3 miles away. After a quick look at the chart, the captain chose the bay. They dropped anchor just as the first drops struck the deck. By morning the water was calm enough to see the stones below.",98,96],
 ["Final rehearsal","Read each phrase before your fingers reach it. Save a little energy for the last two sentences.","Every spring the library hosts a contest for young inventors. Last year the winning entry was a tiny machine that turned the pages of a book when the reader pressed a foot pedal. This year the judges had a harder choice. One team built a garden that watered itself, while another designed a bicycle light that grew brighter as the rider slowed down. In the end, the two teams shared the prize and spent the afternoon trying out each other's inventions.",98,98],
 ["Triple digits","Aim for 100 WPM with clean transitions. If you tense up, lighten your touch before picking up speed.","The first clue was a single feather on the windowsill. Next came a faint tapping sound from somewhere above the kitchen. We went outside and looked up, expecting to see a branch brushing against the roof. Instead, a small bird was carrying bits of grass into a gap under the tiles. For the next 3 weeks we watched the nest from a distance. Then one bright afternoon, a row of tiny heads appeared at the opening. By sunset the whole family had taken flight.",98,100],
 ["Expert trial I","Keep your eyes on the passage. Sustain 105 WPM and 98% accuracy all the way through this field report.","Our survey began at 6:15 on a clear morning in June. The plan was simple enough. We would follow the river upstream, mark each crossing on the map and return to camp before the afternoon heat. What we hadn't expected was a second channel hidden behind a line of willows. It was narrow, but the water ran deep and fast. We spent an hour tracing its course through the trees. Just beyond the old stone bridge, the two streams joined again. Back at camp, we spread the maps across the table and drew in the missing stretch of river with a blue pencil.",98,105],
 ["Expert trial II","One more passage at 105 WPM and 98% accuracy. Set a steady pace from the first line and finish cleanly.","When the last train pulled away from the platform, the station clock read 11:08. Nora folded her ticket and slipped it into the pocket of her coat. She had come to see the building one last time before it closed for repairs. Would the painted ceiling still be there when the doors opened again? A worker on a ladder noticed her looking up and smiled. He handed her a small photograph of the room as it had looked a century earlier. There, above the crowd of travelers in dark hats, was the same blue sky, scattered with the same bright stars.",98,105]
].map(([name,tip,text,acc,wpm=0])=>({name,tip,text,acc,wpm}))

const finalChapter=chapters.length-1
const finalTrials=lessons.length-2
const courseFinished=()=>chapterEarned(finalChapter)
let currentLesson=0,showGuide=true,reviewText=''
function stars(){return player.course||[]}
function cleared(){return stars().filter(n=>n>0).length}
function starCount(){return stars().reduce((a,b)=>a+b,0)}
function lessonGoal(l){return l.acc+'% accuracy'+(l.wpm?' · '+l.wpm+' WPM':' · No speed target')}
function nextLesson(){return Math.min(Math.max(player.placedThrough||0,stars().length),lessons.length-1)}
function chapterEarned(i){
 const first=i===5?28:i===finalChapter?finalTrials:i*5
 for(let j=first;j<(i+1)*5;j++)if(!stars()[j])return false
 return true
}
function courseLink(){
 let n=nextLesson(),done=courseFinished()
 return `<section class="courseLink row">${art(done?'cup':'head')}<div><strong>${done?'Expert typist':n?'Continue learning':'New to typing?'}</strong><small>${done?cleared()+' of '+lessons.length+' lessons complete':'Lesson '+(n+1)+' · '+lessons[n].name}</small></div>${placementButton()}${btn(done?'page:Lessons':'lesson:'+n,(done?'Review lessons':n?'Continue':'Start lessons')+I('arrow-right',17),'primary')}</section>`
}
function lessonMap(){
 let complete=cleared(),n=nextLesson()
 main.innerHTML=coach(courseFinished()?'You earned the Expert typist badge! Replay a lesson to collect any missing stars.':n?'Ready for '+lessons[n].name+'? Replay any earlier lesson whenever you need a refresher.':'New to typing? Start with F and J. Already typing? Take the placement test to find your level.')+
 `<section class="box mapTop"><div class="row wrap"><div><h2>Typing lessons</h2><p>${complete} of ${lessons.length} complete · ${starCount()} of ${lessons.length*3} stars · ${player.xp} XP</p></div><div class="placeActions">${placementButton()}${btn('lesson:'+n,(courseFinished()?'Replay finale':n?'Continue · Lesson '+(n+1):'Start lesson 1')+I('arrow-right',19),'primary')}</div></div>${placementSummary()}<div class="track"><div style="width:${complete/lessons.length*100}%"></div></div><small>Aim for 105 WPM at 98% accuracy. Earn a star for passing, a second at 98% (99% in chapters 9–10) and a third for a perfect run.</small></section>
 <div class="courseGrid">${chapters.map(([name,description,icon,badge],i)=>{
 let start=i*5
 return `<section class="box chapter ${start<=n&&n<start+5&&!courseFinished()?'current':''}"><h3>${art(icon)}${i+1}. ${name}</h3><p>${description}</p>${lessons.slice(start,start+5).map((l,j)=>{
 let id=start+j,s=stars()[id]||0
 return `<button class="lessonRow ${id===n&&!s?'ready':''}" data-action="lesson:${id}" ${id>n?'disabled':''}><span>${id+1}</span><div>${l.name}<small>${lessonGoal(l)}</small></div>${s?'<b aria-label="'+s+' stars">'+'★'.repeat(s)+'☆'.repeat(3-s)+'</b>':I(id>n?'lock':'play',18)}</button>`
 }).join('')}<div class="reward">${I(chapterEarned(i)?'medal':'lock',16)} ${badge} · 50 XP</div></section>`
 }).join('')}</div>`
}
chapters.forEach(([,,,badge],i)=>awards.push([badge,i===5?'Pass both summit trials at 40 WPM.':i===finalChapter?'Pass both expert trials at 105 WPM and 98% accuracy.':'Pass every lesson in chapter '+(i+1)+'.',chapters[i][2],()=>chapterEarned(i)]))
const fingerNames=['Left pinky','Left ring finger','Left middle finger','Left index finger','Right index finger','Right middle finger','Right ring finger','Right pinky']
const fingerKeys=['1qaz','2wsx','3edc','45rtfgvb','67yuhjnm','8ik,','9ol.',"0p;/'"]
const shiftKeys={'!':'1','@':'2',':':';','?':'/'}
function keyboardGuide(){
 const rows=['1234567890','qwertyuiop',"asdfghjkl;'","<zxcvbnm,./>",' ']
 return `<div class="guide" aria-label="US QWERTY keyboard"><div id="finger"></div>${rows.map(row=>'<div>'+[...row].map(key=>`<span data-code="${key.charCodeAt()}" class="${'fj'.includes(key)?'anchor':''} ${key===' '?'space':key==='<'||key==='>'?'shift':''}">${key===' '?'Space':key==='<'||key==='>'?'Shift':key.toUpperCase()}</span>`).join('')+'</div>').join('')}</div>`
}
function indicate(){
 if(!$('.guide'))return
 const expected=round.text[round.pos],key=shiftKeys[expected]||expected.toLowerCase(),idx=fingerKeys.findIndex(k=>k.includes(key))
 let side=idx<4?'Right':'Left'
 $$('.guide span.on').forEach(s=>s.classList.remove('on'))
 for(let k of key===expected?[key]:[key,idx<4?'>':'<'])$('.guide [data-code="'+k.charCodeAt()+'"]')?.classList.add('on')
 if(round.start===null)$('#prompt').innerHTML=I('keyboard',18)+' Type the highlighted key'
 $('#finger').textContent=key===' '?'Space · Either thumb':(key!==expected?'Hold '+side.toLowerCase()+' Shift + ':'')+key.toUpperCase()+' · '+fingerNames[idx]
}
function launchLesson(n,review=''){
 if(!lessons[n]||n>nextLesson())return
 page='Lessons';mode=review?'Key review':'Lesson';currentLesson=n;reviewText=review
 let l=lessons[n],text=review||l.text
 full=false;document.body.classList.remove('focus')
 showGuide=!!review||n<25
 newRound(text)
 const tip=review?'Let’s work on the keys that slowed you down. Practice these first, then try the lesson again.':l.tip
 header()
 main.innerHTML=coach(tip)+`<section class="panel coursePlay ${n>=30&&!review?'advanced':''}"><div class="row lessonTitle"><div><h3>${review?'Key review':(n+1)+'. '+l.name}</h3><small>${review?'Practice at your own pace':lessonGoal(l)}</small></div>${btn('page:Lessons',I('book-open',18)+'Lessons','secondary')}</div><div class="practice">${sessionBar()}<div class="passage" tabindex="0" role="textbox" aria-label="Lesson"><div id="lines"></div></div><div id="keyboardSlot">${showGuide?keyboardGuide():''}</div><div class="bottom"><span id="prompt">${I('keyboard',18)} ${showGuide?'Type the highlighted key':'Start typing to begin'}</span><aside>${review||n<28?btn('guide',showGuide?'Hide keys':'Show keys','link'):''}${iconBtn('restart','rotate-ccw','Restart (Esc)')}</aside></div></div></section>`
 drawArt();paintText();metrics();speak(tip);window.scrollTo(0,0)
}
function gradeLesson(v){
 const l=lessons[currentLesson],i=currentLesson
 let passed=v.acc>=l.acc&&v.wpm>=l.wpm
 const old=stars()[i]||0,score=passed?1+Number(v.acc>=Math.max(98,l.acc+1))+Number(v.acc===100):0
 const chapter=Math.floor(i/5),hadBadge=chapterEarned(chapter)
 if(passed){player.course??=[];player.course[i]=Math.max(old,score)}
 const unlocked=!hadBadge&&chapterEarned(chapter)
 const bonus=10*Math.max(0,score-old)+(unlocked?50:0)
 v.xp+=bonus;v.lesson=i+1;v.stars=score
 return {passed,score,bonus,unlocked}
}
function lessonResult(v,earned,grade,session){
 const i=currentLesson,l=lessons[i],review=!!reviewText,passed=grade?.passed,last=i===lessons.length-1
 const title=review?'Review complete':passed?(last?'Expert typist!':i===29?'Proficient typist!':'Lesson complete!'):'Keep practicing'
 const missed=Object.keys(session.missed||{}).sort((a,b)=>session.missed[b]-session.missed[a]).slice(0,3)
 let trouble=missed.length?missed:measure(session.observations).filter(z=>z.slow&&z.key.length===1).map(z=>z.key).slice(0,2)
 let sample=trouble.length?uniq(l.text.split(' ').filter(w=>trouble.some(k=>w.includes(k)))).slice(0,5).join(' '):''
 let nextTip=review?'Try the original lesson again. Keep your hands relaxed and watch the next key.':passed?last?'You passed both expert trials at 105 WPM or faster with at least 98% accuracy!':grade.unlocked?'Chapter cleared! You earned the '+chapters[Math.floor(i/5)][3]+' badge.':'Nice work! Next up is '+lessons[i+1].name+'.':v.acc<l.acc?'Aim for '+l.acc+'% accuracy. '+(missed.length?'Slow down around “'+missed.join('” and “')+'”.':'Tap Space once between words.'):'Your accuracy is on target! Aim for '+l.wpm+' WPM by looking one word ahead.'
 let buttons=passed&&!last?btn('lesson:'+(i+1),'Next lesson '+I('arrow-right',18),'primary'):passed&&last?btn('page:Awards','View awards','primary'):''
 buttons+=btn('lesson:'+i,review?'Return to lesson':passed?'Play again':'Retry lesson',passed?'secondary':'primary')
 if(!review&&!passed&&sample){reviewText=(sample+' '+sample+' '+sample).trim();buttons+=btn('review',I('target',17)+'Practice tricky keys','secondary')}
 buttons+=btn('page:Lessons','All lessons','secondary')
 main.innerHTML=coach(nextTip)+`<section class="panel result">${art(passed?'cup':'head','big')}<h1>${title}</h1>${grade?'<div class="starScore">'+'★'.repeat(grade.score)+'☆'.repeat(3-grade.score)+'</div>':''}<p>Lesson ${i+1} · ${l.name} · +${v.xp} XP</p>
 <div class="values">${values([[v.acc+'%',review?'Accuracy':'Goal '+l.acc+'%'],[v.wpm,!review&&l.wpm?'Goal '+l.wpm+' WPM':'WPM'],[v.errors,'Misses']])}</div>
 ${earned.length?'<div class="earned">'+I('medal')+earned.join(' · ')+'</div>':''}<div class="actions">${buttons}</div></section>`
 drawArt();speak(title+'. '+nextTip);window.scrollTo(0,0)
}

