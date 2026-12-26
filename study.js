const words=(`the quick brown fox jumps over a lazy dog bright eyes in the forest under blue skies we walk along quiet trails to find our way home every small step takes you closer to your goal take time and keep your hands light across these keys as birds fly high above trees near lake stone bridge path climb green hill grass water soft rain wind between sun moon stars summer winter fall spring yellow gold sky day night better faster smile right left sound kind world work never stop learn first journey begin open new door apple cherry peach plum pear fresh bread milk honey tea warm feeling story paper book read write about word letter easy flow calm slow fast river ocean wave beach sand clear morning evening coffee music dance play train road bike house garden leaf flower deep roots shadow cool breeze bright spark glow fire camp tent map compass guide trail peak snow cloud dream little friends jump move away ready still today happy enjoy explore rock down up past light long short now then later before after from where why when who how what they there here their more through each with that this some would could should will might make made most all very both many only other such than place life good great look see say think have know just come part like were been can must back last next same change turn run line set while people old young again start strong once heart beat clean simple space green above below wild fox bear wolf rabbit owl mouse fish frog ball big nice small cabin daybreak valley waterfall meadow shine always real show busy useful love listen team food fun learn free time front best top quick quiet queen quilt quite question quiz equal extra box mix text six next exit xray fixed jazz zero zipper zone cozy breeze frozen size prize zebra maze puzzle joy join jelly jar major judge joke jump just key keep kite king kick keyboard kayak knot bake book village voice very brave give every visit vivid view move away wide wood west whale wish watch wing glow write awake breeze power shape shift smart type focus speed steady practice pair finger pattern control sharp easy rhythm repeat careful common train trust try every progress easy cloud bright gentle sunset travel north south east west trail window branch early night space smooth place down work walk take bring gold class exact river green fun flame strong minute match learn press keep time`).split(/\s+/)
const sentences=[
 'A quiet trail winds through the hills. We follow it all the way to the lake.',
 'The fox peeks out of the grass, then runs across the bridge.',
 'Wait for me! I need to pack a map, a snack, and a warm coat.',
 'Where did the path go? Look for the red flag above the trees.',
 "It's a bright day for a hike. Let's see how far we can go!",
 'The sky turns gold as the sun sets. First one star appears, then a hundred.',
 'My fingers know the way home. Each key is a little easier to reach.',
 'Practice with a steady beat, and let the speed come later.',
 'A blue jay hops from branch to branch. Will it fly away?',
 'The last train leaves at noon. Grab your bag and meet me by the gate.'
]
const pick=a=>a[Math.floor(Math.random()*a.length)]
const uniq=a=>[...new Set(a)]
const $=s=>document.querySelector(s)
const $$=s=>Array.from(document.querySelectorAll(s))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function day(offset=0){let d=new Date();d.setDate(d.getDate()+offset);return d.toDateString()}
const profile=name=>({name,xp:0,history:[],study:{},days:{},awards:[],goal:5,voice:false,hints:true,pace:30})
const storageKey='TypeTrail.1'
let db,temporary=false
try{db=JSON.parse(localStorage.getItem(storageKey))}catch{}
if(!db)db={active:0,players:[profile('Player')]}
let player=db.players[db.active]
function save(){
 try{
  localStorage.setItem(storageKey,JSON.stringify(db))
  temporary=false
 }catch{
  temporary=true
  toast('Unable to save in this browser. New progress stays in this tab only.')
 }
 updateSaveStatus()
}
function streak(p=player){let i=p.days[day()]?0:1,n=0;while(p.days[day(-i++)])n++;return n}
function today(){return player.days[day()]||0}
function best(p=player,filter=()=>true){return Math.max(0,...p.history.filter(v=>v.test&&filter(v)).map(x=>x.wpm))}
function track(a,k,correct,delay){
 if(!/^[a-z]{1,2}$/.test(k))return
 let value=a[k]??=[]
 value.push(correct?delay||0:-1)
 if(value.length>32)value.shift()
}
function measure(data){
 const all=Object.entries(data).map(([key,samples])=>{
 let misses=samples.filter(x=>x<0).length,times=samples.filter(x=>x>0).sort((a,b)=>a-b),ms=times[Math.floor(times.length/2)]||0
 return {key,n:samples.length,misses,ms,timed:times.length}
 })
 const t=all.filter(z=>z.key.length===1&&z.timed).map(z=>z.ms).sort((a,b)=>a-b)
 let median=t[Math.floor(t.length/2)]||250
 for(let z of all){
 z.slow=z.timed>=3&&z.ms>median*1.35
 z.score=z.misses/(z.n+4)+(z.slow?Math.min(.24,(z.ms/median-1)*.15):0)
 }
 return all.sort((a,b)=>b.score-a.score||b.misses-a.misses)
}
function weak(){
 return measure(player.study).filter(z=>z.score>0&&(z.key.length===1||z.n>=2))
}
function targets(){
 let list=weak(),keys=[]
 for(let z of list){
 if(keys.some(k=>k.includes(z.key)||z.key.includes(k)))continue
 keys.push(z.key)
 if(keys.length===3)break
 }
 return keys
}
function drill(keys,count){
 let focus=keys.length?keys:['as','er','in'],out=[]
 for(let i=0;i<count;i++){
 let k=focus[i%focus.length],pool=uniq(words.filter(w=>w.includes(k)))
 if(pool.length<3)pool.push(k,k+k)
 let choices=pool.filter(w=>!out.slice(-2).includes(w))
 out.push(pick(choices.length?choices:pool))
 }
 return out.join(' ')
}
function generate(n,kind){
 if(kind==='Sentences'){
 let lines=[]
 do{let t=pick(sentences);if(t!==lines.at(-1))lines.push(t)}while(lines.join(' ').split(' ').length<n)
 return lines.join(' ').split(' ').slice(0,n).join(' ')
 }
 let out=[]
 let pool=kind==='Short words'?words.filter(w=>w.length<=4):words
 if(kind==='Numbers')pool=Array.from({length:100},()=>String(10+Math.floor(Math.random()*9990)))
 while(out.length<n){let w=pick(pool);if(!out.slice(-5).includes(w))out.push(w)}
 return out.join(' ')
}
const tiers=[[0,'Sprout'],[20,'Scout'],[35,'Explorer'],[50,'Ranger'],[70,'Trailblazer'],[90,'Summit master'],[100,'Centurion'],[105,'Expert'],[120,'Trail legend']]
const rank=w=>tiers.filter(([v])=>v<=w).at(-1)[1]
const awards=[
 ['First steps','Complete a typing test.','star',v=>v.test],
 ['Sure footing','Reach 95% accuracy over at least 25 characters.','gem',v=>v.acc>=95&&v.count>=25],
 ['Clean sweep','Type 50 characters in one round without a miss.','heart',v=>v.acc===100&&v.count>=50],
 ['Quick paws','Reach 30 WPM on a test.','fire',v=>v.test&&v.wpm>=30],
 ['Trail runner','Reach 50 WPM on a test.','cup',v=>v.test&&v.wpm>=50],
 ['Peak speed','Reach 80 WPM on a test.','fire',v=>v.test&&v.wpm>=80],
 ['Focused fox','Complete a smart drill.','head',v=>v.mode==='Smart drill'],
 ['Stargazer','Catch 10 stars in one game.','star',v=>v.mode==='Star Catch'&&v.score>=10],
 ['Photo finish','Beat your pace rival in Trail Sprint.','cup',v=>v.mode==='Trail Sprint'&&v.won],
 ['Day hiker','Meet your daily practice goal.','gem',()=>today()>=player.goal*60],
 ['On a roll','Practice three days in a row.','fire',()=>streak()>=3],
 ['Trail regular','Earn 1,000 XP.','cup',()=>player.xp>=1000]
]
function record(v,observations){
 for(let [key,a] of Object.entries(observations)){player.study[key]=[...(player.study[key]||[]),...a].slice(-32)}
 player.xp+=v.xp
 player.history.unshift(v)
 player.days[day()]=today()+v.seconds
 const earned=[]
 awards.forEach(([name,,,check],i)=>{if(check(v)&&!player.awards.includes(i)){player.awards.push(i);earned.push(name)}})
 save()
 return earned
}
function advice(){
 let z=weak()[0]
 if(!z)return player.history.length?'You’re finding your rhythm! Look one word ahead as you type.':'Keep your fingers on the home row and your eyes on the words.'
 let finger=['qaz','wsx','edc','rfvtgb','yhnujm','ik','ol','p'].findIndex(s=>s.includes(z.key))
 let tip=finger<0?'Try typing the pair in one smooth motion.':'Try your '+['left pinky','left ring finger','left middle finger','left index finger','right index finger','right middle finger','right ring finger','right pinky'][finger]+'.'
 return '“'+z.key+'” '+(z.misses?'tripped you up '+z.misses+' time'+(z.misses===1?'':'s') :'took a little longer')+'. '+tip
}
