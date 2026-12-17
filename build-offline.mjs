import {readFileSync, writeFileSync, readdirSync} from "node:fs"
import {join} from "node:path"
import {fileURLToPath} from "node:url"
const root=fileURLToPath(new URL('.',import.meta.url))
const read=path=>readFileSync(join(root,'dist',path),'utf8')
function data(file){
 const type=file.endsWith('.ttf')?'font/ttf':'image/svg+xml'
 return 'data:'+type+';base64,'+readFileSync(join(root,'dist',file)).toString('base64')
}
const icons=Object.fromEntries(readdirSync(join(root,'dist/art'))
 .filter(f=>!['harbour.svg','flag.svg'].includes(f))
 .map(f=>[f.slice(0,-4),data('art/'+f)]))
const css=read('main.css').replace(/url\(([^)]+)\)/g,(_,p)=>'url("'+data(p)+'")')
const flag=data('art/flag.svg')
const js=['words.js','sentences.js','practice.js','papers.js','prompts.js','oral.js','course.js','logic.js','app.js'].map(file=>read(file)
 .replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n')
 .replaceAll('art/flag.svg',flag)
 .replace('art/${s}.svg','${embeddedIcons[s]}')
 .replaceAll("history.replaceState(null,'','#session')","changeUrl('replaceState','#session')")
 .replaceAll("history.replaceState(null,'','#'+dest)","changeUrl('replaceState','#'+dest)")
 .replaceAll("history.pushState(null,'','#'+dest)","changeUrl('pushState','#'+dest)")
const script=`(()=>{
'use strict'
const embeddedIcons=${JSON.stringify(icons)}
function changeUrl(method,hash){
  try{history[method](null,'',hash)}
  catch(error){
    if(location.protocol!=='file:')throw error
    if(method==='replaceState')location.replace(hash)
    else location.hash=hash
  }
}
${js}
})()`
const html=read('index.html').replaceAll('art/flag.svg',flag)
 .replace(/^<link rel="preload".*$/gm,'')
 .replace('<link rel="stylesheet" href="main.css">',()=>'<style>'+css+'</style>')
 .replace('<script type="module" src="app.js"></script>','')
 .replace('</body>',()=>'<script>'+script+'</script>\n</body>')
writeFileSync(join(root,'index.html'),html)
