// Per-player US QWERTY assignments. Shifted characters share their physical key.
const fingerNames=['Left pinky','Left ring finger','Left middle finger','Left index finger','Right index finger','Right middle finger','Right ring finger','Right pinky','Left thumb','Right thumb','Either thumb']
const fingerKeys=["`1qaz","2wsx","3edc","45rtfgvb","67yuhjnm","8ik,","9ol.","0p;/'-=[]\\"]
const keyRows=[ [..."`1234567890-="],[..."qwertyuiop[]\\"],[..."asdfghjkl;'"],['LS',..."zxcvbnm,./",'RS'],[' ']]
const allKeys=keyRows.flat()
const shifted=Object.fromEntries([..."~!@#$%^&*()_+{}|:\"<>?"].map((s,i)=>[s,"`1234567890-=[]\\;',./"[i]]))
function physicalKey(ch){return shifted[ch]??ch.toLowerCase()}
function defaultFinger(k){
 if(k===' ')return 10
 if(k==='LS')return 0
 if(k==='RS')return 7
 return fingerKeys.findIndex(group=>group.includes(k))
}
function fingerFor(key,map=player.fingers){
 const id=map?.[key]
 return Number.isInteger(id)&&id>=0&&id<10?id:defaultFinger(key)
}
function fingerText(key){return fingerNames[fingerFor(key)].toLowerCase()}
function keyName(key){return ({'LS':'Left Shift','RS':'Right Shift',' ':'Space',',':'comma','.':'period','/':'slash',"'":'apostrophe',';':'semicolon'})[key]||key.toUpperCase()}
function shiftFor(key){
 const finger=fingerFor(key),left=fingerNames[finger].startsWith('Left')
 const preferred=left?'RS':'LS',alternative=left?'LS':'RS'
 return fingerFor(preferred)===finger&&fingerFor(alternative)!==finger?alternative:preferred
}
function keyHint(ch){
 const key=physicalKey(ch),shift=key!==ch?shiftFor(key):null
 return (shift?'Hold '+keyName(shift)+' ('+fingerText(shift)+') + ':'')+keyName(key)+' · '+fingerNames[fingerFor(key)]
}
function lessonTip(n){
 const tip=lessons[n].tip
 const pairs=['fj',' ','dk','sl','a;','gh','ei','rtuy','wo','qp','vbnm','c,','x.','z/']
 const keys=pairs[n]
 if(keys&&[...keys].some(k=>fingerFor(k)!==defaultFinger(k))){
  if(n===1)return 'Tap Space with your '+fingerText(' ')+' when the space symbol appears.'
  if(keys.length===2)return 'Use your '+fingerText(keys[0])+' for '+keyName(keys[0])+' and your '+fingerText(keys[1])+' for '+(keys[1].match(/[a-z]/)?'':'the ')+keyName(keys[1])+'.'
  return 'Follow your finger map for '+[...keys].map(keyName).join(', ')+'. Check the guide under the text as you go.'
 }
 if(n===1)return 'Tap the wide space bar with either thumb when you see the space symbol. Keep your fingers relaxed.'
 if(n===15||n===35)return 'Hold Shift while you tap the capital letter. Release it before typing the next lowercase letter.'
 if(n===16)return 'Use your '+fingerText("'")+' for the apostrophe. Hold '+keyName(shiftFor('/'))+' and tap slash for a question mark.'
 if(n===17)return 'Use the highlighted finger for each number, then return to your home keys.'
 return tip
}
function keyboardGuide(){
 return '<div class="guide" aria-label="US QWERTY keyboard"><div id="finger"></div>'+keyRows.map(row=>'<div>'+row.map(k=>{
 const label=k===' '?'Space':k.length>1?'Shift':k.toUpperCase()
 return '<span data-pos="'+allKeys.indexOf(k)+'" class="'+('fj'.includes(k)?'anchor':k===' '?'space':k.length>1?'shift':'')+'">'+esc(label)+'</span>'
 }).join('')+'</div>').join('')+'</div>'
}
function indicate(){
 if(!$('.guide'))return
 const expected=round.text[round.pos],key=physicalKey(expected)
 document.querySelectorAll('.guide span.on').forEach(s=>s.classList.remove('on'))
 for(const k of key===expected?[key]:[key,shiftFor(key)])$('.guide [data-pos="'+allKeys.indexOf(k)+'"]')?.classList.add('on')
 if(round.start===null)$('#prompt').innerHTML=I('keyboard',18)+' Type the highlighted key'
 $('#finger').textContent=keyHint(expected)
}

const fingerDialog=document.createElement('dialog')
fingerDialog.id='fingerDialog'
fingerDialog.setAttribute('aria-labelledby','mapTitle')
document.body.append(fingerDialog)
let selectedKey='c',draftMap
function openFingerMap(){
 if(round&&round.start!==null&&!round.paused)pause()
 window.speechSynthesis?.cancel()
 draftMap={...player.fingers}
 selectedKey=$('.guide')?physicalKey(round.text[round.pos]):'c'
 fingerDialog.innerHTML=`<div class="row"><h2 id="mapTitle">Finger map</h2>${iconBtn('mapCancel','x','Close finger map')}</div>
 <p>Press or select a key, then choose the finger you use. Pip will remember your choices for <strong>${esc(player.name)}</strong> in this browser.</p>
 <div class="mapBoard">${keyRows.map(row=>'<div>'+row.map(k=>btn('mapKey:'+allKeys.indexOf(k),esc(k===' '?'Space':k.length>1?'Shift':k.toUpperCase()),k===' '?'longKey':k.length>1?'wideKey':'')).join('')+'</div>').join('')}</div>
 <div class="mapReadout" aria-live="polite"></div>
 <div class="handChoices">${[['Left',[0,1,2,3,8]],['Right',[7,6,5,4,9]]].map(([side,ids])=>'<section><strong>'+side+' hand</strong>'+ids.map(id=>btn('pickFinger:'+id,fingerNames[id].split(' ')[1],'',fingerNames[id])).join('')+'</section>').join('')}</div>
 <div class="row wrap mapTools">${btn('mapDefault','Reset key','link')}${btn('mapClear','Reset all','link')}<small id="mapCount"></small></div>
 <div class="row mapActions">${btn('mapCancel','Cancel','secondary')}${btn('mapSave',I('check',17)+'Save finger map','primary')}</div>`
 paintMap()
 fingerDialog.showModal()
}
function paintMap(){
 const chosen=fingerFor(selectedKey,draftMap)
 fingerDialog.querySelectorAll('.mapBoard button').forEach((b,i)=>{
  const k=allKeys[i]
  b.classList.toggle('customKey',Object.hasOwn(draftMap,k))
  b.setAttribute('aria-pressed',String(k===selectedKey))
  b.title=keyName(k)+' · '+fingerNames[fingerFor(k,draftMap)]
  b.setAttribute('aria-label',b.title)
 })
 for(const b of fingerDialog.querySelectorAll('.handChoices button'))b.setAttribute('aria-pressed',String(b.dataset.action==='pickFinger:'+chosen))
 $('.mapReadout').textContent=keyName(selectedKey)+' · '+fingerNames[chosen]
 const d=fingerNames[defaultFinger(selectedKey)]
 $('[data-action="mapDefault"]').textContent='Reset to '+d.toLowerCase()
 $('[data-action="mapDefault"]').disabled=!Object.hasOwn(draftMap,selectedKey)
 const count=Object.keys(draftMap).length
 $('#mapCount').textContent=count+' custom key'+(count===1?'':'s')
 $('[data-action="mapClear"]').disabled=count===0
}
function mapAction(action,value){
 if(action==='mapCancel'){fingerDialog.close();return}
 if(action==='mapKey')selectedKey=allKeys[+value]
 if(action==='pickFinger'){
  if(+value===defaultFinger(selectedKey))delete draftMap[selectedKey]
  else draftMap[selectedKey]=+value
 }
 if(action==='mapDefault')delete draftMap[selectedKey]
 if(action==='mapClear')draftMap={}
 if(action==='mapSave'){
  player.fingers=draftMap
  save();fingerDialog.close()
  if(round&&page==='Lessons'&&mode==='Lesson'&&currentLesson<28){
   indicate()
   say(lessonTip(currentLesson))
  }else if(round&&page==='Lessons'&&mode==='Key review')indicate()
  else if($('.test')&&round.start===null)say(welcome(),false)
  else if($('.result')&&page!=='Lessons')say(advice(),false)
  if(dialog.open){const b=dialog.querySelector('[data-action="fingerMap"]');if(b)b.textContent=temporary?'Finger map · This tab only':'Finger map · Saved'}
  else if(!temporary)toast('Finger map saved for '+player.name)
  return
 }
 paintMap()
}
function mapKeydown(event){
 if(event.ctrlKey||event.metaKey||event.altKey||event.isComposing)return
 if(event.key===' '&&event.target.closest('.handChoices button'))return
 const k=event.key==='Shift'?(event.code==='ShiftRight'?'RS':'LS'):physicalKey(event.key)
 if(!allKeys.includes(k))return
 event.preventDefault()
 if(!event.repeat){selectedKey=k;paintMap()}
}
