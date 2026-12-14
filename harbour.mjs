// Draw the waterfront from reusable shapes. Run node harbour.mjs to re-render.
import {writeFileSync} from "node:fs"
let seed=94321
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
const navy="#233f54",ink="#1b364a",cream="#fff7df",red="#dc4142",white="#fffff7",blue="#abd8e7",teal="#38898c"
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="850" height="300" viewBox="0 0 850 300">
<defs>
<linearGradient id="fade"><stop stop-color="#def1fa"/><stop offset=".29" stop-color="#def1fa" stop-opacity="0"/></linearGradient>
<linearGradient id="sea" x2="0" y2="1"><stop stop-color="#82cbdd"/><stop offset="1" stop-color="#59b4ce"/></linearGradient>
<g id="win"><path fill="#fff9e6" d="M0 0h12v21H0z"/><path fill="#2a475a" d="M1 1h10v19H1z"/><path stroke="#fff9e6" stroke-width="1" d="M1 7h10M6 1v19"/><path fill="#456074" d="M1 13l4-3v10H1Z"/><path fill="#fffae9" d="M-1 20h14v2H-1z"/></g>
<g id="gull"><path d="M0 1q8-2 12 4 5-7 13-6-8 1-13 9Q8 2 0 1" fill="#284c62"/></g>
<g id="flag"><path fill="#de303d" d="M0 0c11-4 18 5 31 1v17C17 23 10 13 0 18Z"/><path stroke="white" fill="none" stroke-width="3" d="M10 0v17M0 9c11-4 19 5 31 1"/></g>
</defs>`
function p(d,c,attr=''){s+='<path d="'+d+'" fill="'+c+'" '+attr+'/>'}
const line=(d,c=ink,w=1)=>p(d,"none",`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`)
const rect=(x,y,w,h,c,extra='')=>p(`M${x} ${y}h${w}v${h}h-${w}Z`,c,extra)
const group=(x,y,k=1,angle=0,extra='')=>s+=`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})" ${extra}>`
const close=()=>s+='</g>'
const use=(name,x,y,k=1,angle=0)=>s+=`<use href="#${name}" transform="translate(${x} ${y}) rotate(${angle}) scale(${k})"/>`
const circle=(x,y,r,c)=>s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
function cloud(x,y,k){
 group(x,y,k);p("M0 0q1-6 14-7 10-13 27-9 13-27 40-20 15 3 21 20 18-5 25 6 22-1 29 10Z","#fffefa");close()
}
circle(393,99,51,'#ffda80')
cloud(74,142,1.14);cloud(270,115,.78);cloud(442,60,1.04);cloud(753,46,1.2);cloud(560,99,.9)
use('gull',168,85,.84,-11);use('gull',218,64,1.23,9);use('gull',292,92,.68,-3);use('gull',495,27,.64,10)
for(let x=45;x<432;x+=22){
 let y=158+Math.round(random()*33);p(`M${x} 220V${y}l12-12 12 12V220Z`,['#bad9df','#a4cdd9','#90c0cf'][x%3])
}
group(315,201)
rect(-15,-67,30,72,"#77afb9")
p("M-16-67l7-10 4-17 4-52 4 52 5 17 9 10Z","#619fa8")
for(let i=0;i<4;i++)line(`M${-9+i*2} ${-81-i*9}l${19-i*3} -6`,'#e1ba76',2.2)
line('M0 -139v-16','#458092');circle(0,-153,2,'#daa957')
for(let x=-10;x<14;x+=8)rect(x,-61,4,10,'#57929e')
close()
rect(0,208,850,103,'url(#sea)')
// Row of brightly painted townhouses
const homes=[
 [211,28,40,'#f1ae72','#ce6951',0],[238,34,52,'#f8e6ab','#a85a40',1],[271,35,39,'#e78964','#a65646',0],[305,33,45,'#f2dfb6','#b96958',0],
 [337,46,64,'#e69168','#b74e3a',1],[382,42,76,'#ffc45c','#8d4737',0],[423,55,96,'#e87756','#a84433',0],
 [477,48,81,'#f9dfae','#a75040',1],[524,60,110,'#f4af3e','#993e34',0],[583,63,101,'#d85242','#843e33',1],
 [645,54,118,'#80b7bd','#a64532',0],[698,70,139,'#f6b64e','#973e2c',1],[767,71,112,'#ef7962','#9d3e2e',0],[837,70,139,'#f4dbac','#98412f',0]]
for(let [x,w,h,color,roof,g] of homes){
 let y=Math.round(191+(x-200)*.035),a=w*.5,rows=h<66?2:h<100?3:4,cols=w<43?2:3
 group(x,y-h)
 rect(0,0,w,h,color)
 rect(w-5,0,5,h,navy,'opacity=".12"')
 rect(-1,-1,w+1,4,cream)
 if(g){
  p(`M0 0L${a} ${-a*1.12} ${w} 0Z`,color)
  line(`M-1 0L${a} ${-a*1.12} ${w+1} 0`,roof,5)
  use('win',a-w*.082,-a*.66,w*.014)
 }else{
  let rh=Math.round(w*.39)
  rect(w*.72,-rh-7,w*.10,13,roof);rect(w*.70,-rh-8,w*.14,3,cream)
  p(`M-2 0l6 -${rh}h${w-7}l6 ${rh}Z`,roof)
  line(`M4 -${rh}h${w-7}`,"#cf6844",2)
  for(let f=1;f<6;f++)line(`M2 -${rh*f/6}h${w-3}`,'#ffffff21',1)
  for(let j=0;j<(w>40?2:1);j++){
   group(w>40?(j? .70:.28)*w:a,-rh*.52,w/66)
   p('M-7 10V-3L0-10 7-3V10Z',cream);line("M-9-3L0-10 9-3",navy,2);rect(-4,-2,8,11,navy);line('M0-2V9',cream,1);close()
  }
 }
 let row=(h-4)/rows,step=w/(cols+.25),sc=Math.min(step*.054,row*.031)
 for(let r=0;r<rows;r++){
  for(let j=0;j<cols;j++){
   let wx=(j+.61)*step,wy=row*r+4+(row-22*sc)/2
   if(r===rows-1 && j===0){
    rect(wx-6*sc,wy,12*sc,h-wy,navy)
    rect(wx-3*sc,wy+5,6*sc,6*sc,"#63818b")
   }else use('win',wx-6*sc,wy,sc)
  }
 }
 if(w>41){
  rect(0,h-row,w,2,cream)
  group(w*.35,h-16*sc,sc)
  for(let j=0;j<6;j++)p(`M${j*6+2} 0h6l1 7q-3 3-7 0Z`,j%2?cream:x%2?red:teal)
  close()
 }
 close()
}
line('M733 35V9',navy,1.6);use('flag',733,10,.88)
p("M182 191L850 211V242L182 199Z","#b78c70")
p("M180 190L850 207V216L180 193Z","#ffe2b4")
p('M176 197L850 228V241L176 201Z','#435362')
for(let i=0;i<27;i++){
 let x=220+24*i,y=199+(x-220)*.049
 rect(x,y-8,4,12,navy)
}
// Rippling colour on the water
for(let [x,w,h,c] of homes){
 for(let i=0;i<14;i++){
  let y=209+Math.floor((x-210)*.053+Math.pow(random(),1.4)*67)
  let len=Math.floor(w*(.1+random()*.8)),xx=x+Math.floor(random()*(w-len))
  p(`M${xx} ${y}l${len} -1 -4 3 -${len} 0Z`,c,'opacity=".5"')
 }
}
for(let j=0;j<115;j++){
 let x=Math.floor(random()*850),y=Math.floor(random()*96+210),n=Math.floor(random()*40+4)
 p(`M${x} ${y}l${n} -1 -5 2 -${n} 0Z`,j%3?'#d9f6fc':'#268baa','opacity=".72"')
}
function sail(x,y,k){
 group(x,y,k)
 line("M0 0V-97",navy,2);p("M-6-89Q-21-46-53-20L-5-14Z",white)
 p("M4-80Q29-57 43-16L4-12Z",cream)
 p("M-53-20L-5-23V-14Z","#f6e5c4")
 p("M0-98l-21 4 21 5Z",red)
 p("M-55-9Q-14-4 50-10L39 0H-43Z",navy)
 line("M-47 -5h84",cream,1.5)
 p("M-42 6h86l-22 4h-58Z","#499bb6")
 close()
}
sail(183,225,.81);sail(278,217,.43)
// Gaff-rigged boat
group(553,258,1.13)
p("M-139 3L105 1 77 9 -125 9Z","#338ca7")
line("M-152 -35L-103-27M-58-20V-178M55-18V-147",navy,3)
line("M-149-35L-58-170 57-133 121-23M-104-29L-58-165 -33-24M-71-21L-58-159 -2-22M-58-150L54-24M32-20L55-136 74-23",ink,1)
line("M-58-132L-9-154M54-116L86-131M-58-46L33-49M54-52L93-45","#a56a45",3)
p("M-54-130L-11-151Q-3-93 31-53L-54-49Z","#fff9e8")
p("M-54-130Q-44-88-54-49L-28-51Q-49-91-54-130","#f6deb1")
p("M-65-139L-133-43 -66-50Z",white)
p("M-133-43L-67-61V-50Z","#f9e3be")
p("M59-114L85-127 90-49 59-54Z","#f9f4e3")
use('flag',-58,-178,.77)
p("M55 -147l23 5 -23 4Z",red)
rect(-26,-39,50,21,cream);rect(-30,-41,58,4,navy)
for(let x=-20;x<23;x+=11)rect(x,-35,7,9,navy)
rect(37,-34,41,16,"#ae6245")
line('M-115-32Q-35-16 109-35',navy)
for(let i=-105;i<110;i+=19)rect(i,-29-i*i*.0005,1.5,15,navy)
p("M-131-30Q-15-13 115-31L110-5Q3 6-108-2Z",ink)
p("M-130-29Q-7-11 114-30L113-23Q-6-7-125-23Z",cream)
p("M-113-9Q-24 0 111-12L109-4Q10 7-107-2Z","#e3553e")
for(let i=-87;i<99;i+=17)circle(i,-11-.0007*i*i,2.4,'#ecd194')
circle(68,-21,8,red);circle(68,-21,4,cream)
close()
s+=`<rect width="850" height="300" fill="url(#fade)"/></svg>`
writeFileSync('dist/art/harbour.svg',s)

