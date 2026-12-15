import {bank,sets,graded} from './course.js'
export function shuffle(items){
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
// A fresh round shuffles a copy. Each fixed pool gets a different opener
// until every item has led once, even if the user left without answering.
export function freshRound(ids,history=[],current){
 const deck=shuffle(ids)
 if(deck.length<2)return {deck,history:deck.slice()}
 const used=new Set(history)
 const unused=deck.filter(id=>!used.has(id))
 const candidates=unused.length?unused:deck.filter(id=>id!==history.at(-1))
 const first=candidates.find(id=>id!==current)??candidates[0]
 const at=deck.indexOf(first)
 ;[deck[at],deck[0]]=[deck[0],deck[at]]
 return {deck,history:[...(unused.length?history:[]),first]}
}
export function scrambled(parts){
 let pieces=shuffle(parts)
 if(pieces.join(' ')===parts.join(' ')) pieces.push(pieces.shift())
 return pieces
}
// Prefer unseen items, then mistakes, then the least recently solved.
export function rotation(ids,results){
 const rank=id=>!results[id]?0:results[id].correct?2:1
 return shuffle(ids).sort((a,b)=>rank(a)-rank(b)||(results[a]?.last||0)-(results[b]?.last||0))
}
export function sample(skill,count,results){
 const queues=sets.filter(t=>t.skill===skill).map(t=>rotation(t.ids,results))
 const picks=[]
 while(picks.length<count&&queues.some(q=>q.length)){
  const choices=rotation(queues.filter(q=>q.length).map(q=>q[0]),results)
  const batch=choices.slice(0,count-picks.length)
  picks.push(...batch)
  for(const queue of queues)if(batch.includes(queue[0]))queue.shift()
 }
 return picks
}
export function mixed(results){
 return shuffle([...sample('vocab',4,results),...sample('build',4,results),...sample('read',2,results)])
}
export function matches(q,text){
 if(!q.typed)return q.answer===text
 return q.accepted.includes(text.trim().normalize('NFC').toLocaleLowerCase('da-DK'))
}
export const countWords=text=>(text.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)||[]).length
export function writingChecks(t,lines){
 if(t.bullets) return lines.map(a=>countWords(a)>0)
 let text=lines[0].trim()
 const parts=text.split(/\n+/).map(x=>x.trim()).filter(Boolean)
 if(t.article)return [
  countWords(parts.slice(1).join(' '))>=t.min,
  parts.length>1&&countWords(parts[0])>0,
  !parts.some(v=>/^(?:[•*-]|\d+\.)\s+/.test(v))
 ]
 return [
 countWords(text)>=t.min,
 /^(hej(?:sa)?|kære|goddag|godaften|godmorgen|halløj|dav)\b/iu.test(parts[0]||''),
 parts.slice(1).slice(-3).some(s=>/^(?:(?:med |de |mange |mine |en |den |de aller)?(?:kærlige? |venlige? |bedste |varme |søde? |kærligste )?(?:hilsen|hilsner)|mvh|kh|knus|kram|vi ses|hilsner herfra)(?:[\s!,.]|$)/iu.test(s))
 ]
}
export function localDay(date=new Date()){
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
}
export function updateResult(state,id,attempt){
 const old=state.results[id]
 state.results[id]={correct:matches(bank[id],attempt),answer:attempt,tries:(old?.tries||0)+1,hits:(old?.hits||0)+Number(matches(bank[id],attempt)),last:Date.now()}
 state.days[localDay()]=(state.days[localDay()]||0)+1
}
export function errors(results){return graded.filter(id=>results[id]&&!results[id].correct).sort((a,b)=>results[b].last-results[a].last)}

