import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bank,topics,graded,sets,tasks,models} from './dist/course.js'
import {mixed,scrambled,countWords,writingChecks,errors,updateResult,localDay} from './dist/logic.js'
test('Every exercise is reachable and each question has a single keyed solution',()=>{
 assert.equal(graded.length,84)
 assert.deepEqual(sets.flatMap(t=>t.ids),Object.keys(bank))
 for(const id of graded){
  const q=bank[id]
  assert.ok(q.prompt&&q.tip&&q.answer&&topics[q.set].intro)
  if(q.pieces){
   assert.ok(q.pieces.length>=3&&q.start)
   const arr=scrambled(q.pieces)
   assert.notEqual(arr.join(' '),q.answer)
   assert.deepEqual(arr.sort(),[...q.pieces].sort())
  }else{
   assert.equal(new Set(q.options).size,3)
   assert.equal(q.options.filter(a=>a===q.answer).length,1)
  }
  if(q.skill==='read')assert.ok(topics[q.set].passage.length>300)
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
 for (const id of graded)updateResult(state,id,bank[id].options?.[1]??scrambled(bank[id].pieces).join(' '))
 assert.equal(errors(state.results).length,84)
 for (const id of graded)updateResult(state,id,bank[id].answer)
 assert.equal(errors(state.results).length,0)
 assert.equal(state.days[localDay()],168)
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
test('All six model answers correspond to three prompts and respect format and length',()=>{
 assert.equal(Object.keys(tasks).length,6)
 for(const [id,[text,note]] of Object.entries(models)){
  const q=bank[id]
  assert.equal(q.questions.length,3)
  assert.ok(note)
  if(q.person){
   assert.ok(countWords(text.split('\n\n').slice(1,-1).join(' '))>=90)
   assert.ok(text.split('\n')[0].endsWith(q.person))
   assert.ok(writingChecks(q,[text]).every(Boolean))
  }else{
   assert.equal(text.split('\n').length,3)
   assert.ok(text.split('\n').every(l=>l.startsWith('• ')))
  }
 }
})
