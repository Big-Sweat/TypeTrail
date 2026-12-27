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
// Key centers are shared by the keycaps, labels and fingertips in SVG units.
const keyGeometry=new Map()
keyRows.forEach((row,r)=>row.forEach((key,i)=>{
 let x=[38,64,78,53,303][r]+50*i,w=45
 if(key==='LS'){x=39;w=73}
 if(key==='RS'){x=621;w=81}
 if(key===' ')w=279
 keyGeometry.set(key,{x,y:20+38*r,w})
}))
function keyboardGuide(){
 let faces='',labels=''
 for(const [key,{x,y,w}] of keyGeometry){
  const pos=allKeys.indexOf(key),label=key===' '?'Space':key.length>1?'Shift':key.toUpperCase()
  faces+='<rect data-pos="'+pos+'" x="'+(x-w/2)+'" y="'+(y-16)+'" width="'+w+'" height="32" rx="6" class="'+('fj'.includes(key)?'anchor':'')+'"><title>'+esc(keyName(key))+'</title></rect>'
  labels+='<text x="'+x+'" y="'+(y+6)+'" class="'+(w>45?'wide':'')+'">'+esc(label)+'</text>'
 }
 return '<div class="guide"><div id="finger"></div><svg viewBox="0 0 695 258" aria-hidden="true"><g class="keyFaces">'+faces+'</g><g class="hands"></g><g class="keyRings"></g><g class="legends">'+labels+'</g></svg></div>'
}

// Draw both hands from the same outline, mirrored around their home keys.
// Limit the reach so a custom cross-hand assignment never twists the fingers.
function drawHand(right,active){
 const sign=right?-1:1,pinky=right?7:0
 const homeX=keyGeometry.get(right?';':'a').x
 const outer=keyGeometry.get(active.get(pinky)?.key)
 const slide=outer?Math.min(72,Math.max(0,(homeX-outer.x)*sign-51)):0
 const origin=homeX-sign*slide
 const raised=[0,1,2,3].some(i=>keyGeometry.get(active.get(pinky+sign*i)?.key)?.y===20)
 const lift=raised?25:0
 let outline='M -6 '+(183-lift),details='',highlights='',links=''
 function digit(id,path,detail,x,y){
  outline+=' L'+path
  const target=active.get(id)
  if(target){
   highlights+='<path data-finger="'+id+'" class="'+target.role+'" d="M '+path+' Z"/>'
   // Link unusual assignments to the highlighted key without crossing the fingers.
   const point=keyGeometry.get(target.key),tx=(point.x-origin)*sign
   if(Math.abs(tx-x)>point.w/2+9||Math.abs(point.y-y)>26)
    links+='<path class="reach '+target.role+'" d="M '+x+' '+y+' L'+tx+' '+point.y+'"/>'
  }
  details+=detail
 }
 for(let i=0;i<4;i++){
  const id=pinky+sign*i, target=active.get(id)
  const bx=[12,55,97,139][i],by=[183,171,167,177][i]-lift
  const home=50*i
  let x=home,y=[110,100,96,103][i]-lift*.68
  if(target){
   const point=keyGeometry.get(target.key)
   const dx=(point.x-origin)*sign-home
   x+=Math.max(i===0?-49:-27,Math.min(i===3?53:27,dx))
   y=Math.min(146,point.y+5)
  }
  // Round the fingertip perpendicular to its direction of travel.
  const angle=Math.atan2(x-bx,by-y)*.82
  const rx=14*Math.cos(angle),ry=14*Math.sin(angle)
  const path=`${bx-18} ${by} Q${bx-18} ${by-15} ${x-rx} ${y-ry} a14 14 0 0 1 ${2*rx} ${2*ry} Q${bx+18} ${by-15} ${bx+18} ${by}`
  digit(id,path,`M${(x+bx)/2-6} ${(y+by)/2} q6 -3 12 0 `,x,y)
 }
 digit(right?9:8,`157 ${177-lift} Q159 192 172 175 L182 164 C194 150 214 165 203 181 L179 211 Q172 222 140 238`,'M178 187 l9 6',193,174)
 outline+=' L133 247 H29 C25 223 -3 222 -6 '+(183-lift)+' Z'
 return `<g transform="translate(${origin} 0) scale(${sign} 1)"><path class="palm" d="${outline}"/>${highlights}<path class="creases" d="${details}"/><rect class="cuff" x="20" y="237" width="122" height="17" rx="6"/><path class="trim" d="M31 245 h99"/>${links}</g>`
}
function indicate(){
 const guide=$('.guide')
 if(!guide)return
 const expected=round.text[round.pos],key=physicalKey(expected)
 const active=new Map(),rings=guide.querySelector('.keyRings')
 rings.replaceChildren()
 guide.querySelectorAll('.on').forEach(s=>s.classList.remove('on','modifier','strike'))
 function mark(k,role){
  const face=guide.querySelector('[data-pos="'+allKeys.indexOf(k)+'"]')
  if(!face)return
  face.classList.add('on',role)
  const ring=face.cloneNode(false)
  ring.removeAttribute('data-pos')
  ring.setAttribute('class',role)
  rings.append(ring)
  const id=fingerFor(k)
  for(const finger of id===10?[8,9]:[id])active.set(finger,{key:k,role})
 }
 if(key!==expected)mark(shiftFor(key),'modifier')
 mark(key,'strike')
 guide.querySelector('.hands').innerHTML=drawHand(false,active)+drawHand(true,active)
 if(round.start===null)$('#prompt').innerHTML=I('keyboard',18)+' Type the highlighted key'
 const hint=keyHint(expected),split=hint.indexOf(' + ')
 $('#finger').innerHTML=split<0?esc(hint):'<span>'+esc(hint.slice(0,split))+'</span>'+esc(hint.slice(split))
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
  if(round)indicate()
  if(round&&page==='Lessons'&&mode==='Lesson'&&currentLesson<28){
   say(lessonTip(currentLesson))
  }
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
