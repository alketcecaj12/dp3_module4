import {test} from 'node:test'
import assert from 'node:assert/strict'
import {oralTopics} from './dist/oral.js'
import {bank,topics,graded,sets,tasks,models,readingRuns} from './dist/course.js'
import {mixed,scrambled,countWords,writingChecks,errors,updateResult,localDay,matches,sample} from './dist/logic.js'
test('Every exercise is reachable and every answer key is valid',()=>{
 assert.equal(graded.length,246)
 assert.deepEqual(['vocab','build','read','write'].map(s=>Object.values(bank).filter(q=>q.skill===s).length),[100,72,74,18])
 assert.deepEqual(sets.flatMap(t=>t.ids),Object.keys(bank))
 for(const id of graded){
  const q=bank[id]
  assert.ok(q.prompt&&q.tip&&q.answer&&topics[q.set].intro)
  if(q.pieces){
   assert.ok(q.pieces.length>=3&&q.start)
   const arr=scrambled(q.pieces)
   assert.notEqual(arr.join(' '),q.answer)
   assert.deepEqual(arr.sort(),[...q.pieces].sort())
  }else if(q.typed){
   for(const a of q.accepted){
    assert.equal(countWords(a),1)
    assert.ok(matches(q,'  '+a.toUpperCase()+' '))
    assert.ok(!matches(q,a+' mere'))
   }
  }else{
   assert.equal(new Set(q.options).size,q.part===1?4:q.part===2?7:3)
   assert.equal(q.options.filter(a=>a===q.answer).length,1)
  }
  if(q.skill==='read')assert.ok(q.part===4?q.passage.length>80:topics[q.set].passage.length>300)
 }
})
test('Mixed sessions sample ten distinct topics with vocabulary, syntax and reading',()=>{
 for(let n=0;n<100;n++){
  const quiz=mixed({})
  assert.equal(quiz.length,10)
  assert.equal(new Set(quiz.map(id=>bank[id].set)).size,10)
  assert.equal(quiz.filter(k=>bank[k].skill==='vocab').length,4)
  assert.equal(quiz.filter(k=>bank[k].skill==='build').length,4)
  assert.equal(quiz.filter(k=>bank[k].skill==='read').length,2)
 }
})
test('Every wrong answer enters review and correct retries preserve first attempts',()=>{
 const state={results:{},days:{}}
 for (const id of graded)updateResult(state,id,bank[id].typed?'fejl':bank[id].options?.find(a=>a!==bank[id].answer)??scrambled(bank[id].pieces).join(' '))
 assert.equal(errors(state.results).length,graded.length)
 for (const id of graded)updateResult(state,id,bank[id].answer)
 assert.equal(errors(state.results).length,0)
 assert.equal(state.days[localDay()],graded.length*2)
 for(const r of Object.values(state.results)){assert.equal(r.tries,2);assert.equal(r.hits,1)}
})
test('Danish word counting, task formatting, greetings and closing checks',()=>{
 assert.equal(countWords('Øl, Æble! blåbær og e-mail ...'),5)
 const t=bank.w2a
 assert.deepEqual(writingChecks(t,['Hej Sofie\n'+'ja '.repeat(84)+'\nVenlig hilsen\nAlket']),[false,true,true])
 assert.deepEqual(writingChecks(t,['Kære Sofie\n'+'ja '.repeat(85)+'\nMed venlig hilsen\nA']),[true,true,true])
 assert.deepEqual(writingChecks(t,['Kære Sofie\n'+'ja '.repeat(85)+'\nVenlig hilsen\nAlket']),[true,true,true])
 assert.deepEqual(writingChecks(t,['tak '.repeat(90)]),[true,false,false])
 assert.deepEqual(writingChecks(bank.w1a,['Ja','!','Det ved jeg']),[true,false,true])
})
test('All model answers correspond to three prompts and respect format and length',()=>{
 assert.equal(Object.keys(tasks).length,18)
 assert.deepEqual(Object.keys(tasks).sort(),Object.keys(models).sort())
 for(const [id,[text,note]] of Object.entries(models)){
  const q=bank[id]
  assert.equal(q.questions.length,3)
  assert.ok(note)
  if(q.person){
   assert.ok(countWords(text.split('\n\n').slice(1,-1).join(' '))>=q.min)
   assert.ok(text.split('\n')[0].endsWith(q.person))
   assert.ok(writingChecks(q,[text]).every(Boolean))
  }else if(q.article){
   assert.ok(writingChecks(q,[text]).every(Boolean),id)
   assert.ok(!writingChecks(q,['Heading\n'+'ja '.repeat(q.min-1)])[0])
   assert.ok(!writingChecks(q,['ja '.repeat(q.min+1)])[1])
   assert.ok(!writingChecks(q,['Heading\n• '+'ja '.repeat(q.min)])[2])
  }else{
   assert.equal(text.split('\n').length,3)
   assert.ok(text.split('\n').every(l=>l.startsWith('• ')))
  }
 }
})
test('The original 90 activities keep their progress IDs',()=>{
 for(const [key,n] of Object.entries({small:10,pairs:10,school:10,trends:6,order:8,passive:8,reflexive:8,contrast:8,year:4,grade:4,notice:4,canteen:4})){
  for(let i=0;i<n;i++)assert.equal(bank[key+'-'+i].set,key)
 }
 for(const id of ['w1a','w1b','w1c','w2a','w2b','w2c'])assert.ok(bank[id].legacy)
})
test('Each four-part reading set has numbered gaps and a consistent sentence bank',()=>{
 assert.equal(readingRuns.length,2)
 assert.equal(new Set(readingRuns.flatMap(run=>run.ids)).size,58)
 for(const {ids} of readingRuns){
  const sections=[1,2,3,4].map(p=>ids.map(id=>bank[id]).filter(q=>q.part===p))
  assert.deepEqual(sections.map(s=>s.length),[8,5,10,6])
  for(const section of sections.slice(0,3)){
   const text=topics[section[0].set].passage
   assert.deepEqual(text.match(/\[\d+\]/g),section.map(q=>'['+q.gap+']'))
  }
  assert.ok(sections[2].every(q=>q.typed))
  assert.ok(sections[3].every(q=>q.heading&&q.passage))
  for(const q of sections[1])assert.deepEqual(q.options,sections[1][0].options)
  assert.equal(new Set(sections[1].map(q=>q.answer)).size,5)
 }
})
test('Practice picks new questions before repeats and retries missed answers before solved ones',()=>{
 for(const skill of ['build','vocab','read']){
  const first=sample(skill,10,{})
  const results=Object.fromEntries(first.map(id=>[id,{correct:true,last:1}]))
  assert.ok(sample(skill,10,results).every(id=>!results[id]))
  for(const id of graded)results[id]={correct:true,last:2}
  results[first[0]]={correct:false,last:3}
  assert.ok(sample(skill,10,results).includes(first[0]))
 }
})
test('Every oral topic has five distinct cues and five follow-ups',()=>{
 assert.equal(new Set(oralTopics.map(t=>t[0])).size,12)
 for(const [,cues,questions] of oralTopics){
  assert.equal(new Set(cues.split(' · ')).size,5)
  assert.equal(questions.length,5)
 }
 assert.equal(new Set(oralTopics.flatMap(t=>t[2])).size,60)
})

// Exercise the actual single-file Pages build, including the saved browser state.
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
function offline(){
 const html=readFileSync(new URL('./index.html',import.meta.url),'utf8')
 const script=html.match(/<script>([\s\S]+?)<\/script>/)[1]
 assert.doesNotMatch(html,/<script[^>]+src=|href="(?!#|data:)|src="(?!data:|\$\{embeddedIcons)|url\("(?!data:)/)
 const nodes={},events={},data={}
 const el=k=>nodes[k]??={innerHTML:'',focus(){},scrollIntoView(){},addEventListener(){},contains(){return true}}
 const location={hash:'',protocol:'file:'}
 const move=(_,title,hash)=>{location.hash=hash}
 const listen=(k,f)=>{events[k]=f}
 const context={
  document:{querySelector:el,addEventListener:listen},window:{addEventListener:listen,scrollTo(){}},
  location,history:{pushState:move,replaceState:move},clearInterval(){},setInterval(){},
  localStorage:{getItem:k=>data[k],setItem:(k,v)=>{data[k]=v}}
 }
 const boot=()=>vm.runInNewContext(script,context)
 boot()
 const go=hash=>{location.hash='#'+hash;events.hashchange()}
 const click=action=>events.click({target:{closest:s=>s==='button[data-action]'?{dataset:{action}}:null}})
 const input=(value,id='answerWord',dataset={})=>events.input({target:{id,value,dataset,checked:true}})
 return {boot,go,click,input,content:()=>el('#main').innerHTML,state:()=>JSON.parse(data['danskly-jan27-v1'])}
}
test('Pages build can finish both reading runs and restore typed gaps mid-session',()=>{
 const {boot,go,click,input,content,state}=offline()
 assert.match(content(),/0 \/ 100 correct/)
 for(const [i,run] of readingRuns.entries()){
  go('skill/read')
  click('paper/'+i)
  for(const [n,id] of run.ids.entries()){
   const q=bank[id],s=state().session
   assert.equal(s.ids[s.index],id)
   if(q.gap===2&&q.part<4)assert.ok(content().includes('class="solved">'+bank[run.ids[n-1]].answer+'</span>'))
   if(q.typed){
    input(q.answer)
    boot()
    assert.ok(content().includes('value="'+q.answer+'"'))
   }else click('pick/'+s.order.indexOf(q.answer))
   click('check')
   assert.match(content(),/Correct!/,id)
   click('next')
  }
  assert.match(content(),/29 \/ 29 correct/)
  assert.match(content(),/Opgave 4<strong>6 \/ 6/)
 }
})
test('All 18 writing tasks can be drafted, reloaded, self-reviewed and saved',()=>{
 const {boot,go,click,input,content,state}=offline()
 for(const [id,[text]] of Object.entries(models)){
  const q=bank[id]
  go('writing/'+id)
  const lines=q.bullets?text.split('\n').map(l=>l.slice(2)):[text]
  for(const [i,value] of lines.entries())input(value,'draft'+i,{line:String(i)})
  boot()
  assert.deepEqual(state().drafts[id].lines,lines)
  click('assess')
  assert.match(content(),/Compare with a sample answer/)
  for(let i=0;i<7;i++)input('','',{criterion:String(i)})
  click('finish')
  assert.equal(state().written[id].completed,true)
  go('saved/'+id)
  assert.match(content(),/Reviewed answer/)
 }
})
test('A speaking round uses two timers, five questions and one completion',()=>{
 const {go,click,boot,state,content}=offline()
 go('speaking')
 click('draw')
 click('talk')
 assert.equal(state().round.left,90)
 click('hold')
 boot()
 assert.match(content(),/Resume/)
 click('follow')
 assert.equal(state().round.left,240)
 for(let i=1;i<=5;i++){
  assert.ok(content().includes('Question '+i+' / 5'))
  click(i===5?'reflect':'question')
 }
 click('spoken')
 assert.equal(state().spoken,1)
 assert.equal(state().days[localDay()],1)
 assert.equal(state().round,null)
})
