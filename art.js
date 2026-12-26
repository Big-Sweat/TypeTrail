// Hand-drawn sprites and procedural scenery. All coordinates are in logical pixels.
function painter(c,w,h){
 c.width=w;c.height=h
 const g=c.getContext('2d')
 function r(x,y,a,b,color){g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
 function line(x,y,X,Y,col){let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
 for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,1,1,col)}
 function poly(col,...pts){
 let xs=[],ys=[];for(let i=0;i<pts.length;i+=2){xs.push(pts[i]);ys.push(pts[i+1])}
 for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
 let a=[]
 for(let i=0,j=xs.length-1;i<xs.length;j=i++){
 if((ys[i]>y)!=(ys[j]>y))a.push(Math.round(xs[i]+(y-ys[i])*(xs[j]-xs[i])/(ys[j]-ys[i])))
 }
 a.sort((a,b)=>a-b);for(let j=0;j<a.length;j+=2)r(a[j],y,a[j+1]-a[j],1,col)
 }}
 function dot(x,y,radius,col){for(let i=-radius;i<=radius;i++){let z=Math.round(Math.sqrt(radius*radius-i*i));r(x-z,y+i,z*2+1,1,col)}}
 return {r,line,poly,dot,g}
}
function landscape(c,night=false){
 let {r,line,poly,dot,g}=painter(c,520,94),seed=293
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const sky=g.createLinearGradient(0,0,0,61)
 sky.addColorStop(0,'#71c7ef');sky.addColorStop(.56,'#b7e8fb');sky.addColorStop(1,'#ffedbc')
 r(0,0,520,94,sky)
 dot(388,28,16,'#fff8c259');dot(388,28,13,'#fff6bd');dot(388,28,11,'#fffddd')
 for(let [x,y,s] of [[4,18,1],[46,29,.55],[114,13,.6],[212,22,1],[302,9,.54],[343,29,.54],[431,14,.87],[493,32,.9]]){
 for(let i=0;i<2;i++){
 let k=i?'#fffeec':'#e2f4ff',t=y-i*2
 for(let [u,v,w,h] of [[-27,0,68,2],[-18,-3,50,4],[-13,-6,21,4],[-8,-9,12,5],[8,-5,14,4],[14,-7,5,3],[32,-2,5,3]])r(x+u*s,t+v*s,w*s,h*s,k)
 }r(x-36,y+3,11,1,'#ffffee');r(x+46,y-2,7,1,'#fffce7')
 }
 for(let [x,y] of [[335,18],[342,15],[354,20],[415,24],[318,26]]){
 line(x-2,y-1,x,y+1,'#486284');line(x,y+1,x+2,y-1,'#486284')
 }
 // Snow-lit peaks
 for(let [x,y,size] of [[31,24,58],[293,26,54],[397,36,52],[431,23,78],[367,31,54],[328,20,66],[481,27,61]]){
 poly('#91b5d6',x-size,y+42,x-12,y+10,x-6,y+8,x,y,x+6,y+4,x+17,y+18,x+size,y+42)
 poly('#638bb8',x,y,x+7,y+5,x+16,y+16,x+size,y+42,x+16,y+42,x+5,y+19,x+8,y+21,x-2,y+9)
 poly('#f7fbf2',x-16,y+13,x-7,y+6,x,y,x+6,y+4,x+14,y+15,x+5,y+9,x+6,y+12,x,y+6,x-5,y+12,x-5,y+8)
 }
 function ridge(y,amp,col,phase,tree){
 for(let x=0;x<520;x++){
 let h=Math.round(y+amp*(Math.sin(x*.047+phase)+.4*Math.cos(x*.109)+.3*Math.sin(x*.17))+rand()*2)
 if(tree&&rand()<.32){let size=rand()*tree;poly(col,x-2,h+2,x,h-size,x+3,h+2)}
 r(x,h,1,94-h,col)
 }}
 ridge(53,5,'#6399ac',0,4);ridge(59,6,'#408597',2,6)
 r(0,62,520,32,'#80d6e0')
 for(let i=0;i<155;i++)r(rand()*520,62+rand()*24,rand()*12+1,1,rand()<.5?'#b5ece0':'#51baca')
 for(let i=0;i<20;i++)r(373+rand()*32,62+rand()*16,rand()*9,1,'#fff3c5')
 function pine(x,y,h,shadow,lit){
 r(x-1,y-h,2,h,shadow)
 for(let j=0;j<5;j++){
 let b=y-h+Math.floor(h*j*.14),w=Math.round(h*(.07+j*.027)),H=Math.round(h*.31)
 poly(shadow,x,b,x+w,b+H,x+2,b+H-1,x+1,b+H+2,x-w,b+H)
 poly(lit,x,b,x-1,b+H-3,x-w,b+H,x-w/2,b+H-4,x-w/2-1,b+H-4)
 }}
 for(let i=0;i<150;i++){
 let x=Math.floor(rand()*520)
 if(x>335&&x<423)continue
 pine(x,70+Math.sin(x/21)*4,6+rand()*12,'#286778','#378883')
 }
 poly('#2b7470',0,60,252,60,343,72,356,76,322,79,0,89)
 poly('#559c72',0,68,224,65,301,71,341,75,306,76,0,92)
 poly('#3b7960',520,56,450,57,399,73,445,80,520,86)
 for(let [x,y,h] of [[8,83,77],[22,85,49],[40,86,36],[288,81,41],[307,83,30],[317,81,20],[509,79,83],[490,80,59],[473,81,39],[462,78,26]])pine(x,y,h,'#194659','#23706b')
 for(let i=0;i<190;i++){
 let x=rand()*520,y=85+rand()*7
 if(x>343&&x<414)continue
 dot(x,y,rand()*7+3,'#256259');dot(x-1,y-2,rand()*6+2,'#398562')
 }
 for(let x=0;x<520;x++){
 let y=Math.round(80+4*Math.sin(x*.024+5)+1.5*Math.cos(x*.08)+rand()*1.8)
 r(x,y,1,20,'#4f9351');r(x,y,1,4+rand()*4,'#87be53');r(x,y,1,2,'#c1da63')
 if(rand()<.42)r(x,y-rand()*3,1,3,'#a6cf55')
 }
 poly('#efbd77',373,94,406,84,409,81,398,79,404,76,429,73,411,77,418,81,415,84,399,94)
 for(let i=0;i<350;i++){
 let x=rand()*520,y=83+rand()*12
 if(x>369&&x<419)continue
 r(x,y,rand()*4+1,1,rand()<.5?'#aacb56':'#367a48')
 if(rand()<.14){r(x,y-3,1,4,'#346b48');r(x-1,y-4,3,2,['#fffbd3','#ff9e45','#ffce52','#fffaf1'][i%4])}
 }
 // A little flag above the shore
 r(443,41,2,36,'#623e35');r(443,41,1,35,'#f7c073');dot(444,40,1.5,'#ffbd37')
 poly('#a93632',445,43,456,44,462,42,459,48,462,51,453,53,445,51)
 poly('#ff673c',445,42,455,43,462,41,458,46,461,49,454,51,445,49)
 r(446,43,2,5,'#ffb245')
 if(night){r(0,0,520,94,'#2f216798');for(let i=0;i<60;i++)r(rand()*520,rand()*40,1,1,'white')}
}

const foxHead=[
'....###..............###....',
'....#oo##..........##oo#....',
'....#ofoo#........#ofoo#....',
'....#ofwfo########ofwfo#....',
'....#ofpwfoffffffofwpfo#....',
'....#ofppfffffffffpppfo#....',
'....#offffffyyyyffffffo#....',
'....#offfffyyyyyyfffffo#....',
'...#offffffffffffyfffffo#...',
'...#offfyyffffffffyyfffo#...',
'..#offffffffffffffffffffo#..',
'..#offff##fffffffff##fffo#..',
'.#soowff#wfffffffff#wffwoo#.',
'..#owwww##fffwwwfff##wwww#..',
'.#owwppwwwww#####wwwwwppww#.',
'..#wwwwwwwwww###wwwwwwwww#..',
'...##wwwwwwwww#wwwwwwww##...',
'.....##ccwww#####wwwcc#.....',
'.......###ccccccccc###......',
'..........#########.........']
function fox(c,head=false,blink=false,talk=false){
 const {r,poly,dot}=painter(c,head?28:42,head?20:36)
 let ink='#302437',o='#e65b25',f='#ff902d',w='#fff9dd',s='#a9432e',colors={'#':ink,o,f,w,s,p:'#ffb290',y:'#ffb949',c:'#ffdca6'}
 if(!head){
 poly(ink,15,29,9,24,8,20,5,17,2,16,0,22,1,28,5,33,10,35,20,34)
 poly(o,16,31,10,26,6,20,2,18,1,23,3,29,7,33,15,34)
 poly(f,14,30,8,24,4,21,3,26,6,30,12,32)
 poly(w,2,18,6,20,9,25,6,24,6,26,3,25,2,27,1,23)
 poly(ink,15,17,12,23,10,28,10,34,14,35,31,35,34,33,32,25,29,18)
 poly(o,17,19,12,27,12,33,32,33,30,25,28,19)
 poly(f,15,23,12,28,14,31,21,32,28,30,30,24,27,20)
 poly(w,18,22,22,31,25,31,29,22)
 for(let x of [15,25]){r(x,27,6,8,ink);r(x+1,26,4,6,f);r(x+1,31,4,2,w)}
 poly(ink,14,17,30,17,32,21,29,24,23,25,17,24,12,26,9,25,14,21)
 poly('#128583',15,18,30,19,30,22,24,24,17,23,12,25,16,21)
 r(17,21,12,2,'#33c9a5');r(19,23,6,1,'#158681')
 r(22,22,4,4,ink);r(23,23,2,2,'#ffda42')
 }
 foxHead.forEach((row,y)=>[...row].forEach((ch,x)=>{
 if(blink&&[8,9,19,20].includes(x)&&[11,12,13].includes(y))ch=y===13?'#':'f'
 if(colors[ch])r(x+(head?0:9),y+(head?0:1),1,1,colors[ch])
 }))
 if(talk&&!head){r(21,18,5,2,ink);r(22,19,3,1,'#ff9191')}
}
const sprites={
fire:['       xx','      xox','     xoyx','    xooyox x',' x  xoyyooxox',' xoxoyyyyooyx',' xoooywyyoyyx','xoooyywwyyyyox','xooywwwwwyyyox','xooywwwwwyyox',' xoyywwwyyox','  xooyyyyox','   xxxxxxx'],
star:['      xx','     xyyx','     xwyx','    xwwyyx','xxxxwyyyyyxxxx','xyyyyyyyyyyyox',' xyyyyyyyyyox','  xyyyyyyyox','   xyyyyyox','  xyyyyyyyox','  xyyoxxyyox','  xoxx  xxox','  xx      xx'],
gem:['    xxxxxx','   xwwbbbbx','  xwwbbbbbpx',' xwbbbbbbpppx',' xbbwwbbbpppx',' xbbbwwbbpppx','  xbbbbppppx','   xbbppppx','    xbpppx','     xppx','      xx'],
cup:['  xxxxxxxxxx','xxxywwyyyyyxxx','xyxywyyyyyoxyx','xyxyyyyyyyoxyx',' xxyyywyyyoxx','  xxyyyyyoxx','    xyyyox','     xyox','     xyox','   xxxyoxxx','   xyyyyyox','  xxxxxxxxxx'],
heart:['  xxx    xxx',' xwwwx  xrrrx','xrwrrrxxrrrrrx','xrrrrrrrrrrrrx','xrrrrrrrrrrrrx',' xrrrrrrrrrrx','  xrrrrrrrrx','   xrrrrrrx','    xrrrrx','     xrrx','      xx']}
function sprite(c,k){
 let a=sprites[k],{r}=painter(c,14,14)
 a.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!==' ')r(x,y+1,1,1,({x:'#372a35',y:'#ffcd33',o:'#ff702b',r:'#ff604c',w:'#fff6cd',b:'#71dfea',p:'#7292ef'})[v])}))
}
function drawArt(){
 document.querySelectorAll('canvas[data-art]').forEach(c=>{
 let k=c.dataset.art
 if(k==='land')landscape(c,c.classList.contains('night'))
 else if(k==='fox'||k==='head')fox(c,k==='head')
 else sprite(c,k)
 })
}
setInterval(()=>{document.querySelectorAll('[data-art="fox"]').forEach(c=>fox(c,false,Math.random()<.055,voiceActive&&Math.random()<.55))},175)

