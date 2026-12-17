import {test} from 'node:test'
import assert from 'node:assert/strict'
import {oralTopics} from './dist/oral.js'
import {bank,topics,graded,sets,tasks,models,readingRuns} from './dist/course.js'
import {freshRound,mixed,scrambled,countWords,writingChecks,errors,updateResult,localDay,matches,sample} from './dist/logic.js'
test('Every exercise is reachable and every answer key is valid',()=>{
 assert.equal(graded.length,2014)
 assert.deepEqual(['vocab','build','read','write'].map(s=>Object.values(bank).filter(q=>q.skill===s).length),[540,1400,74,18])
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
   assert.equal(new Set(q.options).size,q.word||q.part===1?4:q.part===2?7:3)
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
function offline(initial={},browserFeatures={}){
 const html=readFileSync(new URL('./index.html',import.meta.url),'utf8')
 const script=html.match(/<script>([\s\S]+?)<\/script>/)[1]
 assert.doesNotMatch(html,/<script[^>]+src=|href="(?!#|data:)|src="(?!data:|\$\{embeddedIcons)|url\("(?!data:)/)
 const nodes={},events={},data={'danskly-jan27-v1':JSON.stringify(initial)}
 const el=k=>nodes[k]??={innerHTML:'',focus(){},scrollIntoView(){},addEventListener(){},contains(){return true}}
 const location={hash:'',protocol:'file:'}
 const move=(_,title,hash)=>{location.hash=hash}
 const listen=(k,f)=>{events[k]=f}
 const context={
  document:{querySelector:el,addEventListener:listen},window:{addEventListener:listen,scrollTo(){},...browserFeatures},
  location,history:{pushState:move,replaceState:move},clearInterval(){},setInterval(){},
  localStorage:{getItem:k=>data[k],setItem:(k,v)=>{data[k]=v}}
 }
 const boot=()=>vm.runInNewContext(script,context)
 boot()
 const go=hash=>{location.hash='#'+hash;events.hashchange()}
 const click=action=>events.click({target:{closest:s=>s==='button[data-action]'?{dataset:{action}}:null}})
 const input=(value,id='answerWord',dataset={})=>events.input({target:{id,value,dataset,checked:true}})
 return {boot,go,click,input,el,content:()=>el('#main').innerHTML,state:()=>JSON.parse(data['danskly-jan27-v1'])}
}
test('New and returning learners get the generic greeting without losing their progress',()=>{
 const results={'pairs-1':{correct:true,hits:1,tries:1,last:1}}
 for(const initial of [{},{name:'Alket',results,goal:15}]){
  const {content,el,go,state}=offline(initial)
  assert.ok(content().includes('<h1>Hey Learner!</h1>'))
  assert.match(el('#head').innerHTML,/>L<\/button>/)
  go('topic/pairs')
  assert.equal(state().name,'Learner')
  assert.deepEqual(state().results,initial.results||{})
  assert.equal(state().goal,initial.goal||10)
 }
 for(const initial of [{name:'Ida'},{name:'Alket',nameChosen:true}]){
  assert.ok(offline(initial).content().includes('<h1>Hey '+initial.name+'!</h1>'))
 }
})
test('Pages build can finish both reading runs and restore typed gaps mid-session',()=>{
 const {boot,go,click,input,content,state}=offline()
 assert.match(content(),/0 \/ 540 correct/)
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
const expandedVocabulary=['pairs','school','trends','food','repair','work','reference','linkers','culture']
test('Ten vocabulary topics have 50 questions each and the small words topic keeps its 40',()=>{
 const vocab=sets.filter(t=>t.skill==='vocab')
 assert.deepEqual(vocab.map(t=>t.id),['words','small',...expandedVocabulary])
 assert.equal(topics.small.ids.length,40)
 for(const id of ['words',...expandedVocabulary])assert.equal(topics[id].ids.length,50,id)
 const prompts=vocab.flatMap(t=>t.ids.map(id=>bank[id].prompt.trim().toLowerCase()))
 assert.equal(prompts.length,540)
 assert.equal(new Set(prompts).size,540)
})
test('Lær nye ord uses four English choices and five fresh rounds cover all 50 words',()=>{
 const {go,boot,click,state,content,el}=offline()
 go('skill/vocab')
 assert.match(content(),/href="#topic\/words"/)
 assert.match(content(),/Lær nye ord/)
 assert.equal(new Set(topics.words.ids.map(k=>bank[k].word)).size,50)
 go('topic/words')
 const seen=new Set()
 for(let n=0;n<5;n++){
  const ids=state().session.ids
  assert.equal(ids.length,10)
  for(const id of ids){
   const q=bank[id],s=state().session
   const target=q.word.replace(/^(at|en|et) /,'')
   assert.equal(s.ids[s.index],id)
   assert.ok(!seen.has(id))
   seen.add(id)
   assert.deepEqual(new Set(s.order),new Set(q.options))
   assert.equal((content().match(/data-action="pick/g)||[]).length,4)
   assert.ok(content().includes(q.word))
   assert.ok(content().includes('What does this word mean?'))
   assert.doesNotMatch(content(),/wordFeedback|In a sentence|English translation|listen\/example/)
   assert.ok(!content().includes(q.tip))
   assert.ok(q.example.includes(target),q.word)
   click('pick/'+s.order.indexOf(q.answer))
   assert.match(content(),/Correct!/)
   assert.ok(content().includes(q.tip)&&content().includes(q.translation),id)
   assert.ok(content().includes(q.example.replace(target,'<b>'+target+'</b>')),id)
   assert.ok(content().includes('listen/example'))
   click('pick/0')
   assert.equal(state().results[id].tries,1)
   if(seen.size===1){
    boot()
    assert.ok(content().includes(q.translation))
    assert.ok(el('#head').innerHTML.includes('<b>10</b> points'))
   }
   click('next')
  }
  assert.match(content(),/10 \/ 10 correct/)
  if(n<4)click('again')
 }
 assert.equal(seen.size,50)
 assert.deepEqual(state().wordStreak,{current:50,best:50})
 assert.ok(el('#head').innerHTML.includes('<b>500</b> points'))
})
test('Danish playback uses the word or unlocked sentence and stops on navigation',()=>{
 const spoken=[]
 let cancelled=0
 const {go,click,state}=offline({},{
  SpeechSynthesisUtterance:class{constructor(text){this.text=text}},
  speechSynthesis:{
   getVoices(){return [{lang:'en-US'},{lang:'da-DK'}]},
   speak(u){spoken.push([u.lang,u.voice.lang,u.text])},
   cancel(){cancelled++}
  }
 })
 go('topic/words')
 const q=bank[state().session.ids[0]]
 click('listen/example')
 assert.equal(spoken.length,0)
 click('listen/word')
 assert.deepEqual(spoken,[['da-DK','da-DK',q.word]])
 click('pick/0')
 assert.equal(cancelled,1)
 click('listen/example')
 assert.deepEqual(spoken[1],['da-DK','da-DK',q.example])
 click('next')
 assert.equal(cancelled,2)
 click('listen/word')
 go('skill/vocab')
 assert.equal(cancelled,3)
})
test('Each wrong choice reveals the right English definition and the example exactly once',()=>{
 const {go,click,state,content}=offline()
 go('topic/words')
 const seen=new Set()
 for(let n=0;n<5;n++){
  for(const id of state().session.ids){
   seen.add(id)
   const q=bank[id],s=state().session
   const wrong=s.order.findIndex(option=>option!==q.answer)
   assert.ok(!content().includes(q.tip))
   click('pick/'+wrong)
   assert.ok(content().includes('Not quite. The answer is “'+q.answer+'”.'))
   assert.ok(content().includes(q.tip)&&content().includes(q.translation))
   assert.equal(state().results[id].tries,1)
   click('next')
  }
  if(n<4)click('again')
 }
 assert.equal(seen.size,50)
 assert.equal(errors(state().results).length,50)
 go('mistakes')
 const review=content()
 for(const id of seen)assert.ok(review.includes(bank[id].translation))
})
test('Incorrect word answers reveal the meaning and example, stop the streak and can be retried',()=>{
 const {go,click,content,state,el}=offline()
 go('topic/words')
 click('listen/word')
 assert.match(el('#speechStatus').textContent,/Danish audio is unavailable/)
 const [first,second]=state().session.ids.map(id=>bank[id])
 click('pick/'+state().session.order.indexOf(first.answer))
 click('next')
 click('pick/'+state().session.order.findIndex(x=>x!==second.answer))
 assert.ok(content().includes('Not quite')&&content().includes(second.answer))
 assert.ok(content().includes(second.tip)&&content().includes(second.translation))
 assert.deepEqual(state().wordStreak,{current:0,best:1})
 go('mistakes')
 assert.ok(content().includes(second.word)&&content().includes(second.translation))
 click('retry/'+second.id)
 assert.ok(!content().includes(second.translation))
 click('pick/'+state().session.order.indexOf(second.answer))
 assert.deepEqual(errors(state().results),[])
 assert.equal(state().results[second.id].tries,2)
})
test('Saved scores carry over to 50 and fresh rounds favour unanswered vocabulary',()=>{
 const completed=[...topics.pairs.ids.slice(0,13),'food-0']
 const results=Object.fromEntries(completed.map(k=>[k,{correct:true,tries:1,hits:1,last:1}]))
 results['pairs-22']={correct:false,tries:1,hits:0,last:2}
 const {go,boot,click,state,content}=offline({results})
 go('skill/vocab')
 assert.match(content(),/14 \/ 540 correct/)
 assert.match(content(),/13 \/ 50/)
 assert.match(content(),/1 \/ 50/)
 for(const id of expandedVocabulary){
  go('topic/'+id)
  const {ids}=state().session
  assert.deepEqual(new Set(ids),new Set(topics[id].ids))
  assert.equal(ids.length,50)
  const unseen=ids.filter(k=>!results[k]).length
  assert.ok(ids.slice(0,unseen).every(k=>!results[k]))
  if(id==='pairs')assert.equal(ids[unseen],'pairs-22')
  click('pick/1')
  const saved=state().session
  go('skill/vocab')
  boot()
  click('resume')
  assert.deepEqual(state().session,saved)
  assert.deepEqual(state().results,results)
 }
})
test('A saved 16-question run keeps its order until the learner starts a fresh topic',()=>{
 const ids=topics.food.ids.slice(0,16).reverse()
 const old={ids,index:3,correct:3,wrong:[],pick:[],order:bank[ids[3]].options,
  checked:false,title:topics.food.name,mode:'food',origin:'skill/vocab',finished:false}
 const {go,click,state}=offline({session:old})
 click('resume')
 assert.deepEqual(state().session,old)
 go('topic/food')
 assert.equal(state().session.ids.length,50)
 assert.notEqual(state().session.ids[0],ids[0])
})
test('Seven sentence topics have 200 distinct prompts and answers each',()=>{
 const groups=sets.filter(t=>t.skill==='build')
 assert.deepEqual(groups.map(t=>t.id),['order','passive','reflexive','contrast','questions','time','comparison'])
 const items=groups.flatMap(t=>{
  assert.equal(t.ids.length,200)
  return t.ids.map(id=>bank[id])
 })
 for(const key of ['prompt','answer','translation']){
  assert.equal(new Set(items.map(q=>q[key].toLowerCase())).size,1400)
 }
 assert.equal(new Set(items.map(q=>q.start+' '+q.answer+q.end)).size,1400)
 assert.equal(items.filter(q=>q.end==='?').length,48)
 for(const q of items){
  assert.ok(q.scene&&q.pattern&&q.translation.endsWith(q.end),q.id)
  assert.doesNotMatch([q.start,q.answer,q.prompt,q.translation,q.tip].join(' '),/undefined|[~|]|\s{2,}/,q.id)
 }
})
test('New sentence rounds space related scenarios and prioritise unseen items, mistakes, then solved items',()=>{
 for(const t of sets.filter(t=>t.skill==='build')){
  const results=Object.fromEntries(t.ids.slice(0,20).map((id,i)=>[id,{correct:i<12,last:i+1}]))
  const {deck}=freshRound(t.ids,[],undefined,results)
  assert.ok(deck.slice(0,180).every(id=>!results[id]))
  assert.ok(deck.slice(180,188).every(id=>results[id].correct===false))
  assert.ok(deck.slice(188).every(id=>results[id].correct))
  assert.equal(new Set(deck.slice(0,18).map(id=>bank[id].scene)).size,18)
  for(let i=1;i<18;i++)assert.notEqual(bank[deck[i]].pattern,bank[deck[i-1]].pattern)
 }
})
test('Saved scores survive expansion and Resume preserves a partially built sentence',()=>{
 const results=Object.fromEntries(topics.order.ids.slice(0,12).map(id=>[id,{correct:true,hits:1,tries:1,last:1}]))
 const {go,boot,click,state,content}=offline({results})
 go('skill/build')
 assert.match(content(),/12 \/ 1400 correct/)
 assert.match(content(),/12 \/ 200/)
 assert.match(content(),/Quick 10/)
 go('topic/order')
 const ids=state().session.ids
 assert.equal(ids.length,200)
 assert.ok(ids.slice(0,188).every(k=>!results[k]))
 click('pick/0')
 const saved=state().session
 go('skill/build')
 boot()
 click('resume')
 assert.deepEqual(state().session,saved)
 go('topic/order')
 assert.notEqual(state().session.ids[0],ids[0])
 assert.deepEqual(state().results,results)
})
test('Every fixed topic has a full cycle of different openers, even across a cycle boundary',()=>{
 for(const topic of sets.filter(t=>t.skill!=='write')){
  const ids=Object.freeze(topic.ids.slice())
  const starts=[]
  let seen=[]
  for(let n=0;n<ids.length*2;n++){
   const {deck,history}=freshRound(ids,seen)
   assert.notEqual(deck[0],starts.at(-1),topic.id)
   assert.deepEqual(new Set(deck),new Set(ids))
   assert.equal(deck.length,ids.length)
   starts.push(deck[0])
   seen=history
  }
  assert.equal(new Set(starts.slice(0,ids.length)).size,ids.length)
  assert.equal(new Set(starts.slice(ids.length)).size,ids.length)
 }
 assert.deepEqual(freshRound(['single']).deck,['single'])
})
test('The app separates fresh topic starts from Resume and reload',()=>{
 const {go,boot,click,state,content}=offline()
 const openers=new Set()
 for(let n=0;n<40;n++){
  go('topic/small')
  const s=state().session
  assert.equal(s.index,0)
  assert.equal(s.ids.length,40)
  openers.add(s.ids[0])
  if(n===0){
   click('pick/'+s.order.indexOf(bank[s.ids[0]].answer))
   click('check')
   click('next')
   click('pick/1')
   const saved=state().session
   go('skill/vocab')
   assert.match(content(),/data-action="resume"/)
   boot()
   click('resume')
   assert.deepEqual(state().session,saved)
   boot()
   assert.deepEqual(state().session,saved)
  }
  go('skill/vocab')
 }
 assert.equal(openers.size,40)
 assert.equal(Object.keys(state().results).length,1)
})
test('Pre-update sessions can resume and the next round uses the enlarged topic',()=>{
 const old={ids:topics.small.ids.slice(0,14),index:0,correct:0,wrong:[],pick:[],order:bank['small-0'].options,
  checked:false,title:'De små dumme ord',mode:'small',origin:'skill/vocab',finished:false}
 const {go,click,state}=offline({session:old})
 click('resume')
 assert.deepEqual(state().session,old)
 go('topic/small')
 assert.equal(state().session.ids.length,40)
 assert.notEqual(state().session.ids[0],'small-0')
})
test('Quick, mixed, skill and review starters vary even when leaving immediately',()=>{
 const results=Object.fromEntries(topics.small.ids.map(id=>[id,{correct:false,last:123}]))
 const {go,click,state}=offline({results})
 for(const [route,action,count] of [['home','mix',10],['skill/vocab','blend',10],['skill/build','blend',10],['skill/read','blend',10],['mistakes','review',40]]){
  let previous=null
  for(let n=0;n<12;n++){
   go(route)
   click(action)
   const {ids}=state().session
   assert.equal(new Set(ids).size,count)
   assert.notEqual(ids[0],previous)
   if(route==='skill/vocab')assert.equal(new Set(ids.map(k=>bank[k].set)).size,10)
   previous=ids[0]
  }
 }
})
test('The whole bank plays once each, then Practise again starts with a different prompt',()=>{
 const {go,click,content,state}=offline()
 go('skill/vocab')
 assert.match(content(),/Shuffle all 540/)
 click('all-vocab')
 const {ids}=state().session
 assert.equal(ids.length,540)
 assert.equal(new Set(ids).size,540)
 for(const id of ids){
  const s=state().session
  assert.equal(s.ids[s.index],id)
  assert.equal(bank[id].skill,'vocab')
  click('pick/'+s.order.indexOf(bank[id].answer))
  click('check')
  click('next')
 }
 assert.match(content(),/540 \/ 540 correct/)
 click('again')
 assert.notEqual(state().session.ids[0],ids[0])
 assert.equal(state().session.ids.length,540)
})
test('Shuffled full runs preserve all four reading sections and numbered answers',()=>{
 const {el,go,click,state,content}=offline()
 for(const [i,run] of readingRuns.entries()){
  let last
  for(let n=0;n<2;n++){
   go('skill/read')
   el('#shufflePaper').checked=true
   click('paper/'+i)
   const {ids}=state().session
   assert.deepEqual(new Set(ids),new Set(run.ids))
   assert.deepEqual(ids.map(id=>bank[id].part),run.ids.map(id=>bank[id].part))
   assert.notEqual(ids[0],last)
   last=ids[0]
   const q=bank[ids[0]]
   assert.ok(content().includes('<mark>['+q.gap+']</mark>'))
   click('pick/'+state().session.order.indexOf(q.answer))
   click('check')
   click('next')
   assert.ok(content().includes('class="solved">'+q.answer+'</span>'))
  }
 }
})
test('Repeating a speaking topic cycles through all five first follow-ups',()=>{
 const {go,click,state}=offline()
 go('speaking')
 click('draw')
 const starters=new Set()
 for(let n=0;n<5;n++){
  starters.add(state().round.questions[0])
  click('talk')
  click('follow')
  for(let i=0;i<4;i++)click('question')
  click('reflect')
  click('repeat')
 }
 assert.equal(starters.size,5)
})
const translatedTopics=sets.filter(t=>t.skill==='vocab'||t.skill==='build').map(t=>t.id)
test('Translations cover all 1,400 sentences and 540 vocabulary questions',()=>{
 const ids=translatedTopics.flatMap(t=>topics[t].ids)
 assert.equal(ids.length,1940)
 assert.equal(new Set(ids.map(id=>bank[id].translation)).size,1940)
 assert.deepEqual(new Set(Object.keys(bank).filter(id=>bank[id].translation)),new Set(ids))
 assert.equal(bank['small-0'].translation,'I’d be happy to help you with your homework.')
 assert.equal(bank['passive-2'].translation,'The meeting was cancelled yesterday.')
 assert.equal(bank['trends-1'].translation,'There were 80 pupils in March. In April, the number fell to 70.')
})
test('Translations stay hidden until Check answer, then show for either result, including after reload',()=>{
 for(const topic of translatedTopics){
  for(const correct of [true,false]){
   const {go,boot,click,state,content}=offline()
   go('topic/'+topic)
   for(const id of state().session.ids){
    const q=bank[id],s=state().session
    const translation=q.translation
    assert.ok(translation.trim()&&!translation.includes('___'))
    assert.equal(s.ids[s.index],id)
    assert.doesNotMatch(content(),/English translation/)
    assert.ok(!content().includes(translation))
    if(q.pieces){
     const available=s.order.slice()
     for(const piece of correct?q.pieces:s.order){
      const index=available.indexOf(piece)
      click('pick/'+index)
      available[index]=null
     }
    }else click('pick/'+s.order.findIndex(option=>(option===q.answer)===correct))
    if(!q.word){
     assert.ok(!content().includes(translation))
     click('check')
    }
    assert.ok(content().includes(correct?'Correct!':'Not quite'),id)
    assert.ok(content().includes('English translation</span>'+translation),id)
    assert.ok(content().indexOf(translation)>content().indexOf(q.tip))
    assert.ok(content().indexOf(translation)<content().indexOf('data-action="next"'))
    if(s.index===0){
     boot()
     assert.ok(content().includes(translation))
    }
    click('next')
   }
   if(!correct){
    go('mistakes')
    for(const id of state().session.ids)assert.ok(content().includes(bank[id].translation))
    click('retry/'+topic+'-0')
    assert.doesNotMatch(content(),/English translation/)
   }
  }
 }
})
test('Translations follow their question in a shuffled session and never leak to the next item',()=>{
 const {go,click,state,content}=offline()
 go('skill/vocab')
 click('all-vocab')
 for(const id of state().session.ids){
  assert.doesNotMatch(content(),/English translation/)
  click('pick/0')
  click('check')
  assert.equal(content().includes('English translation'),Boolean(bank[id].translation))
  click('next')
 }
})
