const fs=require('fs')
const read=f=>fs.readFileSync(f,'utf8').trim()
let fonts='',lic=''
for(let [name,f,wt] of [['Nunito','-variable/nunito', 'wght'],['Jet','-variable/jetbrains-mono','wght'],['Pixel','/pixelify-sans','700']]){
 const dir='node_modules/@fontsource'+f
 const b=fs.readFileSync(dir+'/files/'+f.split('/')[1]+'-latin-'+wt+'-normal.woff2')
 fonts+='@font-face{font-family:'+name+';font-weight:'+(wt=='700'?'700':'100 1000')+';src:url(data:font/woff2;base64,'+b.toString('base64')+') format("woff2")}'
 lic+=name+'\n'+read(dir+'/LICENSE')+'\n'
}
const icons={}
for(let name of 'keyboard gamepad-2 chart-no-axes-column trophy medal settings chevron-down chevron-right timer whole-word sparkles sliders-horizontal rotate-ccw maximize minimize volume-2 volume-x target zap x play pause check arrow-right crosshair book-open flame gauge crown clock-3 trash-2 plus user-round pencil download info loader circle-help keyboard-music mountain flag shield star heart lock calendar-days repeat-2 audio-lines sun moon award list minus mic speech lightbulb arrow-left'.split(' ')){
 const svg=read('node_modules/lucide-static/icons/'+name+'.svg')
 icons[name]=svg.slice(svg.indexOf('>',svg.indexOf('<svg'))+1,svg.indexOf('</svg>'))
}
lic+=read('node_modules/lucide-static/LICENSE')
fs.writeFileSync(process.argv[2]||'TypeTrail.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TypeTrail • Typing practice</title><style>${fonts}\n${read('style.css')}</style></head><body><header></header><main></main><dialog></dialog><div id="toast" role="status"></div><script>const icons=${JSON.stringify(icons)};\n${read('art.js')}\n${read('study.js')}\n${read('lessons.js')}\n${read('fingers.js')}\n${read('placement.js')}\n${read('app.js')}</script><!--${lic.replaceAll('--','—')}--></body></html>`)

