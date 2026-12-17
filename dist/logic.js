import {bank,sets,graded} from './course.js'
export function shuffle(items){
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
// Within each priority group, choose from shuffled items, preferring a new
// construction and a scene that hasn't appeared in the last 18 sentences.
const priority=(id,results)=>!results[id]?0:results[id].correct?2:1
function spaceSentences(deck,results){
 const recent=deck.filter(id=>results[id]).sort((a,b)=>results[a].last-results[b].last)
  .slice(-17).map(id=>bank[id].scene)
 const queue=deck.slice(1).sort((a,b)=>priority(a,results)-priority(b,results))
 recent.push(bank[deck[0]].scene)
 for(let pos=1;queue.length;pos++){
  const prev=bank[deck[pos-1]],rank=priority(queue[0],results)
  let best=0,score=Infinity
  for(let i=0;i<queue.length&&priority(queue[i],results)===rank;i++){
   const q=bank[queue[i]],seen=recent.lastIndexOf(q.scene)
   const cost=(seen<0?0:100+seen)+(prev.pattern===q.pattern?8:0)+(prev.start===q.start?2:0)
   if(cost<score){score=cost;best=i}
   if(!cost)break
  }
  deck[pos]=queue.splice(best,1)[0]
  recent.push(bank[deck[pos]].scene)
  if(recent.length>18)recent.shift()
 }
}
// A fresh round shuffles a copy. Each fixed pool gets a different opener
// until every item has led once, even if the user left without answering.
export function freshRound(ids,history=[],current,results={}){
 const deck=shuffle(ids)
 if(deck.length<2)return {deck,history:deck.slice()}
 // Stable sorting preserves the shuffle inside each group. Keep fresh
 // vocabulary ahead of mistakes and previously solved questions.
 if(deck.every(id=>bank[id]?.skill==='vocab')){
  deck.sort((a,b)=>priority(a,results)-priority(b,results))
 }
 const used=new Set(history)
 const unused=deck.filter(id=>!used.has(id))
 const candidates=unused.length?unused:deck.filter(id=>id!==history.at(-1))
 const sentences=deck.every(id=>bank[id]?.skill==='build')
 if(sentences){
  const recent=new Set(deck.filter(id=>results[id]).sort((a,b)=>results[b].last-results[a].last)
   .slice(0,17).map(id=>bank[id].scene))
  for(const id of [...history.slice(-6),current])if(bank[id])recent.add(bank[id].scene)
  candidates.sort((a,b)=>priority(a,results)-priority(b,results)
   ||Number(recent.has(bank[a].scene))-Number(recent.has(bank[b].scene)))
 }
 const first=candidates.find(id=>id!==current)??candidates[0]
 deck.splice(deck.indexOf(first),1)
 deck.unshift(first)
 if(sentences)spaceSentences(deck,results)
 return {deck,history:[...(unused.length?history:[]),first]}
}
export function scrambled(parts){
 let pieces=shuffle(parts)
 if(pieces.join(' ')===parts.join(' ')) pieces.push(pieces.shift())
 return pieces
}
// Prefer unseen items, then mistakes, then the least recently solved.
export function rotation(ids,results){
 return shuffle(ids).sort((a,b)=>priority(a,results)-priority(b,results)||(results[a]?.last||0)-(results[b]?.last||0))
}
export function sample(skill,count,results){
 const queues=sets.filter(t=>t.skill===skill).map(t=>rotation(t.ids,results))
 const picks=[]
 while(picks.length<count&&queues.some(q=>q.length)){
  const choices=rotation(queues.filter(q=>q.length).map(q=>q[0]),results)
  const batch=choices.slice(0,count-picks.length)
  picks.push(...batch)
  for(const queue of queues)if(batch.includes(queue[0])){
   const id=queue.shift()
   if(skill==='build'&&queue.length&&bank[queue[0]].scene===bank[id].scene){
    const j=queue.findIndex(k=>bank[k].scene!==bank[id].scene&&priority(k,results)===priority(queue[0],results))
    if(j>0)queue.unshift(queue.splice(j,1)[0])
   }
  }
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
 const old=state.results[id],correct=matches(bank[id],attempt)
 state.results[id]={correct,answer:attempt,tries:(old?.tries||0)+1,hits:(old?.hits||0)+Number(correct),last:Date.now()}
 if(bank[id].word){
  const streak=state.wordStreak??={current:0,best:0}
  streak.current=correct?streak.current+1:0
  streak.best=Math.max(streak.current,streak.best)
 }
 state.days[localDay()]=(state.days[localDay()]||0)+1
}
export function errors(results){return graded.filter(id=>results[id]&&!results[id].correct).sort((a,b)=>results[b].last-results[a].last)}

