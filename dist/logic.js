import {bank,sets,graded} from './course.js'
export function shuffle(items){
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function scrambled(parts){
 let pieces=shuffle(parts)
 if(pieces.join(' ')===parts.join(' ')) pieces.push(pieces.shift())
 return pieces
}
export function mixed(results){
 let chosen=[]
 for(const [skill,count] of [['vocab',4],['build',4],['read',2]]){
  let group=shuffle(sets.filter(t=>t.skill===skill))
  for(let i=0;i<count;i++){
   const choices=group[i].ids
   const rank=id=>results[id]?.correct?2:results[id]?1:0
   chosen.push(shuffle(choices).sort((a,b)=>rank(a)-rank(b))[0])
  }
 }
 return shuffle(chosen)
}
export const countWords=text=>(text.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)||[]).length
export function writingChecks(t,lines){
 if(t.type===1) return lines.map(a=>countWords(a)>0)
 let text=lines[0].trim()
 const parts=text.split(/\n+/).map(x=>x.trim()).filter(Boolean)
 return [
 countWords(text)>=90,
 /^(hej(?:sa)?|kære|goddag|godaften|godmorgen|halløj|dav)\b/iu.test(parts[0]||''),
 parts.slice(1).slice(-3).some(s=>/^(?:(?:med |de |mange |mine |en |den |de aller)?(?:kærlige? |venlige? |bedste |varme |søde? |kærligste )?(?:hilsen|hilsner)|mvh|kh|knus|kram|vi ses|hilsner herfra)(?:[\s!,.]|$)/iu.test(s))
 ]
}
export function localDay(date=new Date()){
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
}
export function updateResult(state,id,attempt){
 const old=state.results[id]
 state.results[id]={correct:attempt===bank[id].answer,answer:attempt,tries:(old?.tries||0)+1,hits:(old?.hits||0)+Number(attempt===bank[id].answer),last:Date.now()}
 state.days[localDay()]=(state.days[localDay()]||0)+1
}
export function errors(results){return graded.filter(id=>results[id]&&!results[id].correct).sort((a,b)=>results[b].last-results[a].last)}

