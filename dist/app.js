import {oralTopics} from './oral.js'
import {skills,bank,topics,sets,graded,tasks,models,readingRuns} from './course.js'
import {shuffle,freshRound,scrambled,mixed,countWords,writingChecks,localDay,updateResult,errors,matches,sample} from './logic.js'

const $=q=>document.querySelector(q), main=$('#main'), dlg=$('#dialog')
const key='danskly-jan27-v1'
const defaultName='Learner'
let state={results:{},days:{},drafts:{},written:{},name:defaultName,goal:10,session:null}
try{Object.assign(state,JSON.parse(localStorage.getItem(key))||{})}catch{$('#storage').hidden=false}
// Older versions saved the original default name with every quiz result.
if(!state.name||(state.name==='Alket'&&!state.nameChosen))state.name=defaultName
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('#storage').hidden=false}}
const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const paths={
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
 practice:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 mistakes:'<path d="M4 5v5h5M4 10a8.6 8.6 0 1 1 .8 7"/><path d="M12 8v5l3 2"/>',
 progress:'<path stroke-width="2.7" d="M5 19v-5m7 5V4m7 15v-9"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',
 play:'<path d="M6 4Q6 1 9 3L21 11Q22 12 21 13L9 21Q6 23 6 20Z" fill="currentColor" stroke="none"/>',
 check:'<path d="M4 12l5 5L20 6"/>',cross:'<path d="M6 6l12 12M6 18 18 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',back:'<path d="m15 6-6 6 6 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 goal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 vocab:'<rect x="7" y="7" width="13" height="14" rx="2"/><path d="M4 16H3V3h13v1m-6 13 3.5-7 3.5 7m-6-2h5"/>',
 build:'<path d="M4 4h6a2.5 2.5 0 1 1 5 0h5v6a2.5 2.5 0 0 0 0 5v5h-6a2.5 2.5 0 1 0-5 0H4v-6a2.5 2.5 0 1 1 0-5z"/>',
 read:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 write:'<path d="m4 16 13-13 4 4-13 13-5 1ZM14 6l4 4m-7 11h10"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
 reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>',
 spark:'<path d="M10 3c1 6 2 7 8 9-6 1-7 2-8 9-2-7-3-8-9-9 6-2 7-3 9-9ZM19 2v6m-3-3h6"/>'
}
function icon(name,size=20){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`}
const art=s=>`<img class="art" src="art/${s}.svg" alt="">`
const tag=(s,label)=>`<span class="tag ${s}">${label||skills[s].label}</span>`
const pill=(s)=>`<span class="tile ${s}">${icon(s)}</span>`
const goBtn=(text,action,cl='primary',more='')=>`<button class="${cl}" data-action="${action}" ${more}>${text}</button>`
const bar=(n,max)=>`<div class="bar" aria-hidden="true"><div style="width:${Math.min(100,n*100/max)}%"></div></div>`
const sum=a=>a.reduce((x,y)=>x+y,0)
const done=id=>!!(state.results[id]?.correct||state.written[id])
const all=s=>sets.filter(t=>!s||t.skill===s).flatMap(t=>t.ids)
const missed=()=>errors(state.results)
let section='home',id='',timer=null,filter='all'
function showHead(){
 const wrong=missed().length
 const wordRound=section==='session'&&state.session?.mode==='words'
 const status=wordRound
  ?`<div class="wordScore"><div><b>${10*sum(topics.words.ids.map(k=>state.results[k]?.hits||0))}</b> points</div><div>Best streak <b>${state.wordStreak?.best||0}</b></div></div>`
  :`<span>${icon('calendar',18)}January 2027</span>`
 $('#head').innerHTML=`<a class="brand" href="#home"><img src="art/flag.svg" alt="">Danskly</a>
 <nav aria-label="Study"><a href="#home" ${!['mistakes','progress'].includes(section)?'aria-current="page"':''}>${icon('practice')}Practice</a>
 <a href="#mistakes" ${section==='mistakes'?'aria-current="page"':''}>${icon('mistakes')}Mistakes${wrong?'<span class="badge">'+wrong+'</span>':''}</a>
 <a href="#progress" ${section==='progress'?'aria-current="page"':''}>${icon('progress')}Progress</a></nav>
 <div class="person">${status}${goBtn(esc(state.name[0].toUpperCase()),'settings','avatar','aria-label="Study settings" title="Study settings"')}</div>`
}
function card(s){
 const ids=all(s),complete=ids.filter(done).length
 return `<a class="card ${s}" href="#skill/${s}">${art(s)}
 <h3>${skills[s].label}</h3>
 <div class="count">${complete} / ${ids.length} ${s==='write'?'tasks reviewed':'correct'}</div>${bar(complete,ids.length)}</a>`
}
function row(t,subtitle=false){
 const n=t.ids.filter(done).length,writing=t.skill==='write'
 return `<a class="row" href="#${writing?'writing':'topic'}/${t.id}">
 ${pill(t.skill)}<div class="grow"><strong lang="da">${t.name}</strong>${subtitle?'<small>'+t.intro+'</small>':''}</div>
 <span class="rowcount ${n===t.ids.length?'completed':''}">${n===t.ids.length?icon('check',16):''}${writing?(n?'Reviewed':state.drafts[t.id]?.started?'Draft':''):(n+' / '+t.ids.length)}</span>${icon('right',17)}</a>`
}
function week(){
 const today=new Date(),date=new Date(today)
 date.setHours(12,0,0,0);date.setDate(today.getDate()-(today.getDay()+6)%7)
 let days='',n=0,active=0
 for(const day of ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']){
  let k=localDay(date),v=state.days[k]||0
  days+=`<div class="day ${v?'active':''} ${k===localDay(today)?'today':''}" aria-label="${day}, ${v} completed" title="${day} · ${v} completed"><span>${day}</span><b>${v?icon('check',17):''}</b></div>`
  n+=v; active+=v>0?1:0; date.setDate(date.getDate()+1)
 }
 const daily=state.days[localDay()]||0
 return `<section class="week"><h2>This week</h2><div class="panel"><div class="between"><strong class="daily">${icon('goal')}Daily goal</strong><strong>${daily} / ${state.goal}</strong></div>${bar(daily,state.goal)}
 <div class="days">${days}</div><div class="weekly">${active} active day${active===1?'':'s'} &nbsp;·&nbsp; ${n} exercise${n===1?'':'s'} finished</div></div>
 <a href="#speaking" class="panel oralink"><span class="tile build">${icon('play',18)}</span><div class="grow"><strong>Speaking practice</strong><small>${state.round?'Resume your round':state.spoken?state.spoken+' round'+(state.spoken===1?'':'s')+' completed':'Draw a topic · 90-second talk'}</small></div>${icon('right',17)}</a></section>`
}
function resumeBox(origin){
 const s=state.session
 if(!s||s.finished||(origin&&s.origin!==origin))return ''
 return `<div class="resume"><span>In progress &nbsp;·&nbsp; ${s.title} &nbsp;·&nbsp; ${s.index+1} / ${s.ids.length}</span>${goBtn('Resume','resume','outline')}</div>`
}
function home(){
 let last=Object.values(state.drafts).filter(d=>d.started&&!d.completed).sort((a,b)=>b.last-a.last)[0]
 main.innerHTML=`
 <section class="hero"><div class="sky"></div><div class="hello">
 <div class="eyebrow">Danskuddannelse 3 <i></i> Modul 4</div>
 <h1>Hey ${esc(state.name)}!</h1>
 <div class="start">${goBtn(icon('play',16)+'Start mixed practice','mix','primary red')}<span>10 questions</span></div></div></section>
 ${resumeBox()}
 ${last?`<a class="resume" href="#writing/${last.id}"><span>Writing draft &nbsp;·&nbsp; ${bank[last.id].title}</span><strong>Resume</strong></a>`:''}
 <section class="bySkill"><h2>Practice by skill</h2><div class="cards">${Object.keys(skills).map(card).join('')}</div></section>
 <div class="lower"><section><div class="between topicHead"><h2>Focus topics</h2>
 <label class="select"><select aria-label="Filter topics by skill" id="filter">${[['all','All skills'],...Object.entries(skills).map(([k,v])=>[k,v.label])].map(([k,v])=>`<option value="${k}" ${filter===k?'selected':''}>${v}</option>`).join('')}</select>${icon('down',15)}</label></div>
 <div class="panel rows" id="topicRows">${homeRows()}</div></section>${week()}</div>`
}
function homeRows(){
 const list=filter==='all'?sets:sets.filter(t=>t.skill===filter)
 const early=['small','pairs','order','passive','reflexive','school','contrast','trends']
 const visible=filter==='all'?[...early.map(k=>topics[k]),...sets.filter(t=>!early.includes(t.id))]:list
 if(filter!=='all')return visible.map(t=>row(t)).join('')
 return visible.slice(0,8).map(t=>row(t)).join('')+`<details class="moreTopics"><summary>More topics (${visible.length-8})</summary>${visible.slice(8).map(t=>row(t)).join('')}</details>`
}
function back(link='home',label='Practice'){return `<a href="#${link}" class="back">${icon('back',17)}${label}</a>`}
function skill(){
 const s=skills[id],list=sets.filter(t=>t.skill===id),ids=all(id)
 main.innerHTML=`<div class="narrow">${back()}<div class="skilltop ${id}">${art(id)}<div><h1>${s.label}</h1><p>${s.hint}</p></div></div>
 ${resumeBox('skill/'+id)}
 ${id==='vocab'?`<div class="runs vocabRuns">
  ${goBtn(icon('play',15)+'Quick 10','blend')}
  ${goBtn('Shuffle all '+ids.length,'all-vocab','outline')}
 </div><p class="note">Quick 10 picks one question from 10 different topics. Choose a topic below for a shuffled round that favours questions you haven’t tried.</p>`:''}
 ${id==='build'?`<div class="runs vocabRuns">${goBtn(icon('play',15)+'Quick 10','blend')}</div>
 <p class="note">Mix 10 sentences from all seven topics, or choose a topic below for 200 shuffled questions. New rounds favour sentences you haven’t tried yet.</p>`:''}
 ${id==='write'?'<p class="muted note">Practise an email of at least 125 words or an opinion piece of at least 100 words with a headline. The six warm-ups at the end use shorter formats. Timers are adjustable.</p>':''}
 ${id==='read'?`<div class="panel runners"><h3>Full reading practice</h3><p class="note">Four parts · 29 questions each. Check each answer as you go, or choose an individual part below.</p><div class="runs">${readingRuns.map((r,i)=>goBtn(icon('play',15)+r.name,'paper/'+i,'outline')).join('')}</div>
 <label class="paperOrder"><input type="checkbox" id="shufflePaper"> Shuffle questions within each part</label></div>`:''}
 <div class="between sectiontitle"><h2>${id==='read'?'Reading sets':id==='write'?'Writing tasks':'Topics'}</h2><span>${ids.filter(done).length} / ${ids.length} ${id==='write'?'reviewed':'correct'}</span></div>
 <div class="panel rows">${list.map(t=>row(t,true)).join('')}</div>
 ${['write','vocab','build'].includes(id)?'':goBtn(icon('play',16)+'Practise this skill','blend','primary spaced')}</div>`
}
function progress(){
 const values=Object.values(state.results), attempts=sum(values.map(i=>i.tries)),hits=sum(values.map(i=>i.hits))
 main.innerHTML=`<div class="pagetop"><h1>Progress</h1><p>Each question counts once towards mastery. A correct retry clears a mistake.</p></div>
 <div class="stats">${[['Questions mastered',graded.filter(done).length+' / '+graded.length],['Accuracy across attempts',attempts?Math.round(hits*100/attempts)+'%':'—'],['Writing tasks reviewed',Object.keys(state.written).length+' / '+Object.keys(tasks).length]].map(([l,v])=>`<div class="panel"><span>${l}</span><b>${v}</b></div>`).join('')}</div>
 <div class="lower"><section><h2>Skill breakdown</h2><div class="panel rows">${Object.keys(skills).map(s=>{let ids=all(s),num=ids.filter(done).length;return `<a href="#skill/${s}" class="row ${s}">${pill(s)}<div class="grow"><div class="between"><strong>${skills[s].label}</strong><span>${num} / ${ids.length}</span></div>${bar(num,ids.length)}</div>${icon('right',16)}</a>`}).join('')}</div>
 <p class="note">Daily activity counts checked answers, writing reviews and speaking rounds. Your drafts and progress are saved in this browser.</p>${goBtn("Study settings","settings","outline")}</section>${week()}</div>
 ${Object.keys(state.written).length?'<section class="sectiontitle"><h2>Reviewed writing</h2><div class="panel rows">'+Object.keys(state.written).map(k=>`<a class="row" href="#saved/${k}">${pill('write')}<strong class="grow">${bank[k].title}</strong>${state.written[k].date}${icon('right',16)}</a>`).join('')+'</div></section>':''}`
}
function fullAnswer(q,a=q.answer){return q.skill==='build'?q.start+' '+a+q.end:q.prompt.includes("___")?q.prompt.replace("___",a):a}
function explanation(q,audio=false){
 if(q.word){
  const focus=esc(q.word.replace(/^(at|en|et) /,''))
  const example=esc(q.example).replace(focus,`<b>${focus}</b>`)
  return `<div class="wordExplanation">
   <p>${esc(q.tip)}</p><span class="exampleLabel">In a sentence</span>
   <div class="wordSentence"><span lang="da">${example}</span> ${audio?listenButton('example'):''}</div>
   <div class="wordEnglish"><span class="srOnly">English translation</span>${esc(q.translation)}</div>
  </div>`
 }
 const tip=`<p>${q.tip}</p>`
 if(!q.translation)return tip
 return tip+`<div class="translation" lang="en"><span>English translation</span>${esc(q.translation)}</div>`
}
function mistakes(){
 const err=missed()
 main.innerHTML=`<div class="narrow"><div class="pagetop"><h1>Mistakes</h1><p>${err.length?'Answer a question correctly to remove it from this list.':'Questions you miss will appear here with your answer and an explanation.'}</p></div>
 ${err.length?goBtn(icon('mistakes')+'Review all ('+err.length+')','review','primary')+`<div class="mistakes">${err.map(k=>{
  const q=bank[k]
  return `<article class="panel">${tag(q.skill,topics[q.set].name)}<h3 lang="da">${q.heading||q.prompt}</h3>
  ${q.skill==='build'?'<p lang="da">'+q.start+' …</p>':''}
  <details><summary>See answer and explanation</summary>
  ${(q.passage||topics[q.set].passage)?'<p lang="da" class="passage">'+(q.passage||topics[q.set].passage)+'</p>':''}
  <p>Your answer &nbsp; <span class="bad" lang="${q.word?'en':'da'}">${esc(fullAnswer(q,state.results[k].answer))}</span></p><p>Correct answer &nbsp; <b lang="${q.word?'en':'da'}" class="good">${fullAnswer(q)}</b></p>${explanation(q)}</details>
  ${goBtn('Try again','retry/'+k,'outline')}</article>`
 }).join('')}</div>`:`<div class="empty panel">${art('read')}<h2>No mistakes to review</h2>${goBtn(icon('play',16)+'Start mixed practice','mix')}</div>`}</div>`
}
function settings(){
 dlg.innerHTML=`<form id="settings"><div class="between"><h2>Study settings</h2>${goBtn(icon('cross'),'close','close','type="button" aria-label="Close settings"')}</div>
 <label>First name<input name="name" required value="${esc(state.name)}" maxlength="18" autocomplete="given-name"></label>
 <label>Daily exercise goal<input type="number" min="1" max="200" name="goal" value="${state.goal}" required></label>
 <p class="note">Your drafts, goal and results are stored on this browser. Clearing site data removes them.</p>
 <button class="primary">Save settings</button></form>`
 dlg.showModal()
}

function navigate(dest,replace=false){
 if(replace) history.replaceState(null,'','#'+dest)
 else if(location.hash!=='#'+dest) history.pushState(null,'','#'+dest)
 route()
}
function newDeck(ids,mode,current,previous){
 const openers=state.openers??={}
 // Older saved sessions only have ids, so remember their opener on the first new start.
 const history=openers[mode]??(previous?[previous]:[])
 const round=freshRound(ids,history,current,state.results)
 openers[mode]=round.history
 return round.deck
}
function start(ids,title,mode,origin,shufflePaper=false){
 if(!ids.length)return navigate('home')
 const prev=state.session?.mode===mode?state.session:null
 if(mode.startsWith('paper-')){
  if(shufflePaper){
   ids=[1,2,3,4].flatMap(part=>{
    const inPart=key=>bank[key].part===part
    return newDeck(ids.filter(inPart),mode+'-'+part,prev?.ids[prev.index],prev?.ids.find(inPart))
   })
  }
 }else if(ids.length>1){
  ids=newDeck(ids,mode,prev?.ids[prev.index],prev?.ids[0])
 }
 if(mode==='words')ids=ids.slice(0,10)
 state.session={ids,title,mode,origin,shufflePaper,index:0,correct:0,wrong:[],finished:false}
 prepare()
 navigate('session')
}
function prepare(){
 const s=state.session,q=bank[s.ids[s.index]]
 Object.assign(s,{order:q.typed?[]:q.pieces?scrambled(q.pieces):q.part===2?q.options.slice():shuffle(q.options),pick:[],entry:'',checked:false})
 save()
}
function oneWord(q,s,lock){
 return `<label class="note" for="answerWord">Write one word in Danish. Press Enter to check.</label>
 <input id="answerWord" type="text" lang="da" maxlength="45" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(s.entry)}" ${lock}>
 ${lock?'':'<div class="letters">'+['æ','ø','å'].map(ch=>goBtn(ch,'letter/'+ch,'outline small')).join('')+'</div>'}`
}
function completeAnswer(q,s){
 return q.typed?/^[\p{L}\p{M}]+(?:[-’'][\p{L}\p{M}]+)*$/u.test(s.entry.trim()):s.pick.length===(q.pieces?s.order.length:1)
}
function readingPanel(q,t,s,passage){
 const filled=new Map()
 for(const key of s.ids.slice(0,s.index)){
  const prev=bank[key]
  if(prev.set===q.set&&!s.wrong.includes(key)){
   const word=prev.typed&&state.results[key]?.correct?state.results[key].answer:prev.answer
   filled.set(prev.gap??t.ids.indexOf(key)+1,esc(word))
  }
 }
 const highlighted=passage.replace(/\[(\d+)\]/g,(gap,n)=>{
  if(q.prompt.includes(gap))return '<mark>'+gap+'</mark>'
  return filled.has(+n)?'<span class="solved">'+filled.get(+n)+'</span>':gap
 })
 const focus=highlighted.split('\n\n').find(p=>p.includes('<mark>'))
 const compact=focus&&highlighted!==focus
 return `<article class="panel reader" lang="da"><h2>${q.heading||t.name}</h2>
  ${compact?`<div class="snippet"><p class="passage">${focus}</p><details><summary lang="en">Read the full text</summary><p class="passage">${highlighted}</p></details></div>`:''}
  <p class="passage ${compact?'whole':''}">${highlighted}</p></article>`
}
let danishSpeech=null
function stopDanish(){
 if(!danishSpeech)return
 danishSpeech=null
 window.speechSynthesis.cancel()
}
function speakDanish(text){
 const note=$('#speechStatus')
 const unavailable=()=>{note.textContent='Danish audio is unavailable. Try a browser or device with a Danish voice.'}
 const synth=window.speechSynthesis
 if(!synth||!window.SpeechSynthesisUtterance)return unavailable()
 stopDanish()
 note.textContent=''
 const voices=synth.getVoices()
 const voice=voices.find(v=>/^da(?:[-_]|$)/i.test(v.lang))
 if(voices.length&&!voice)return unavailable()
 const utterance=new window.SpeechSynthesisUtterance(text)
 utterance.lang='da-DK'
 utterance.rate=0.9
 if(voice)utterance.voice=voice
 danishSpeech=utterance
 utterance.onend=()=>{if(danishSpeech===utterance)danishSpeech=null}
 utterance.onerror=()=>{
  if(danishSpeech!==utterance)return
  danishSpeech=null
  unavailable()
 }
 try{synth.speak(utterance)}catch{danishSpeech=null;unavailable()}
}
function listenButton(part){
 const label=part==='word'?'Listen to the Danish word':'Listen to the Danish sentence'
 return goBtn(icon('sound',part==='word'?23:17),'listen/'+part,'listen','aria-label="'+label+'" title="'+label+'"')
}
function wordQuestion(s,q){
 window.speechSynthesis?.getVoices()
 const picked=s.order[s.pick[0]],correct=picked===q.answer
 const heading=s.mode==='words'||s.mode==='single'?'Learn new words':esc(s.title)
 const progress=s.ids.length>20?bar(s.index+1,s.ids.length)
  :'<div class="wordSteps" aria-hidden="true">'+s.ids.map((k,i)=>{
   if(i>s.index)return '<i></i>'
   return '<i class="'+(i===s.index&&!s.checked?'current':s.wrong.includes(k)?'miss':'hit')+'"></i>'
  }).join('')+'</div>'
 const answers=s.order.map((option,i)=>{
  const mark=!s.checked?'':option===q.answer?'hit':picked===option?'miss':''
  const flag=mark?icon(mark==='hit'?'check':'cross',18):''
  return goBtn('<span>'+esc(option)+'</span>'+flag+'<kbd>'+(i+1)+'</kbd>','pick/'+i,'wordChoice '+mark,
   'aria-keyshortcuts="'+(i+1)+'"'+(s.checked?' disabled':''))
 }).join('')
 const result=correct?'Correct!':'Not quite. The answer is “'+esc(q.answer)+'”.'
 const feedback=s.checked?`<div class="wordFeedback ${correct?'hit':'miss'}">
  <div role="status"><strong>${result}</strong>${explanation(q,true)}</div>
  ${goBtn(s.index===s.ids.length-1?'See results':'Next','next')}
 </div>`:''
 main.innerHTML=`<div class="wordQuiz">
  <div class="wordTop">
   <a class="wordBack" href="#${s.origin}" aria-label="Leave session">${icon('back',20)}</a>
   <div><h2>${heading}</h2><p><span lang="da">Lær nye ord</span> · Modul 4</p></div>
   <b>${s.index+1} / ${s.ids.length}</b>
  </div>
  ${progress}
  <section class="panel wordCard">
   <p class="note">What does this word mean?</p>
   <div class="wordTerm"><h1 lang="da">${esc(q.word)}</h1>${listenButton('word')}</div>
   <p id="speechStatus" role="status"></p>
   <div class="wordChoices">${answers}</div>
   ${feedback}
  </section>
 </div>`
}

function quiz(){
 const s=state.session,q=bank[s.ids[s.index]],t=topics[q.set],building=!!q.pieces
 const passage=q.passage||t.passage, reading=!!passage
 if(s.finished)return summary()
 if(q.word)return wordQuestion(s,q)
 const selected=()=>q.typed?s.entry.trim():s.pick.map(i=>s.order[i]).join(' ')
 let correct=s.checked&&matches(q,selected()),lock=s.checked?'disabled':''
 const complete=completeAnswer(q,s)
 const choices=q.typed?oneWord(q,s,lock):`<div class="answers" lang="da">${s.order.map((a,i)=>{
  let cls=s.checked?(a===q.answer?'right':s.pick.includes(i)?'wrong':''):s.pick.includes(i)?'picked':''
  return goBtn(`<b>${'ABCDEFGH'[i]}</b><span>${a}</span>${cls==='right'?icon('check'):cls==='wrong'?icon('cross'):''}`,'pick/'+i,'choice '+cls,`${lock} aria-pressed="${s.pick.includes(i)}"`)
 }).join('')}</div>`
 const chips=`<div class="sentence ${s.checked?(correct?'right':'wrong'):''}" lang="da"><strong>${q.start}</strong> ${s.pick.map((i,j)=>goBtn(s.order[i],'undo/'+j,'chunk placed',lock)).join(' ')}${complete?q.end:'<span class="slot"></span>'}</div>
 <div class="pool" lang="da" ${s.checked?'hidden':''}>${s.order.map((a,i)=>goBtn(a,'pick/'+i,'chunk '+(s.pick.includes(i)?'used':''),s.pick.includes(i)?'disabled':lock)).join(' ')}</div>`
 main.innerHTML=`<div class="${reading?'':'narrow'}">
 <div class="between qhead">${back(s.origin,'Leave session')}<span>${s.index+1} / ${s.ids.length}</span></div>
 ${bar(s.index+Number(s.checked),s.ids.length)}
 <div class="quizlayout ${reading?'split':''}">${reading?readingPanel(q,t,s,passage):''}
 <section class="panel question">${tag(q.skill,q.part?'Læsning · Opgave '+q.part:reading?'Reading':t.name)}<h1 lang="da">${q.prompt.replace('___','<span class="blank">___</span>')}</h1>
 ${building?'<p class="note">'+skills.build.hint+'</p>':''}
 ${building?chips:choices}
 ${s.checked?`<div role="status" class="feedback ${correct?'right':'wrong'}"><strong>${icon(correct?'check':'cross')}${correct?'Correct!':q.typed?'Check your word':'Not quite'}</strong>
 ${q.typed?`<div class="solution" lang="da">${q.accepted.join(' / ')}</div>${correct?'':'<p>This word is outside the practice key. Another natural answer may fit.</p>'}`:(!correct||q.prompt.includes('___')||building)?'<div class="solution" lang="da">'+fullAnswer(q)+'</div>':''}${explanation(q)}</div>`:''}
 <div class="actions">${building&&!s.checked?goBtn('Clear','clear','text',s.pick.length?'':'disabled'):'<span></span>'}
 ${s.checked?goBtn(s.index===s.ids.length-1?'See results':'Next question','next'):goBtn('Check answer','check','primary',complete?'':'disabled')}</div>
 </section></div></div>`
}
function summary(){
 const s=state.session
 const another=s.mode==='words'?goBtn('Next 10','again'):s.wrong.length?'':goBtn('Practise again','again')
 const retry=s.wrong.length?goBtn('Retry mistakes ('+s.wrong.length+')','redo',another?'outline':'primary'):''
 main.innerHTML=`<div class="narrow"><div class="panel empty sessionend">${art(s.wrong.length?'vocab':'read')}<p class="eyebrow">${s.title}</p>
 <h1>${s.correct} / ${s.ids.length} correct</h1>
 ${s.mode.startsWith('paper-')?`<div class="breakdown">${[1,2,3,4].map(part=>{
  const ids=s.ids.filter(k=>bank[k].part===part)
  return `<div>Opgave ${part}<strong>${ids.filter(k=>!s.wrong.includes(k)).length} / ${ids.length}</strong></div>`
 }).join('')}</div>`:''}
 <p>${s.wrong.length?'Your missed questions are ready to review.':'Flot klaret! You answered every question correctly.'}</p>
 <div class="centered">${another}${retry}<a class="outline" href="#${s.origin}">Done</a></div></div></div>`
}
function quizAction(action,arg){
 const s=state.session
 if(!s)return
 const q=bank[s.ids[s.index]],i=Number(arg)
 if(action==='listen'&&q.word&&!s.finished){
  if(arg==='word'||(arg==='example'&&s.checked))speakDanish(q[arg])
  return
 }
 if(action==='again'){
  let ids=topics[s.mode]?.ids??s.ids
  if(s.mode==='mix')ids=mixed(state.results)
  if(s.mode.startsWith('blend-'))ids=sample(s.mode.slice(6),10,state.results)
  if(s.mode==='all-vocab')ids=all('vocab')
  return start(ids,s.title,s.mode,s.origin,s.shufflePaper)
 }
 if(action==='redo')return start(s.wrong,'Review mistakes','review',s.origin)
 if(s.finished)return
 if(action==='next'&&s.checked){
  stopDanish()
  if(s.index===s.ids.length-1){s.finished=true;save();summary()}
  else {s.index++;prepare();quiz()}
  window.scrollTo(0,0);main.focus({preventScroll:true});return
 }
 if(s.checked)return
 if(q.word&&action==='pick'){
  if(!Number.isInteger(i)||i<0||i>=s.order.length)return
  stopDanish()
  s.pick=[i]
  action='check'
 }
 if(action==='pick'&&!s.pick.includes(i))s.pick=q.pieces?[...s.pick,i]:[i]
 if(action==='undo')s.pick.splice(i,1)
 if(action==='clear')s.pick=[]
 if(action==='letter'&&q.typed){
  const field=$('#answerWord')
  field.setRangeText(arg,field.selectionStart,field.selectionEnd,'end')
  field.focus();field.dispatchEvent(new Event('input',{bubbles:true}));return
 }
 if(action==='check'&&completeAnswer(q,s)){
  let attempt=q.typed?s.entry.trim():s.pick.map(j=>s.order[j]).join(' ')
  s.checked=true
  updateResult(state,q.id,attempt)
  if(matches(q,attempt))s.correct++
  else s.wrong.push(q.id)
  showHead()
 }
 const readingOpen=$('.snippet details')?.open
 save();quiz()
 if(readingOpen&&$('.snippet details'))$('.snippet details').open=true
 if(s.checked){
  $('[data-action="next"]').focus({preventScroll:true})
  $(q.word?'.wordFeedback':'.actions').scrollIntoView({block:'nearest'})
 }else if(action==='pick'){
  const el=q.pieces?$('.pool .chunk:not(:disabled)'):$('[aria-pressed=true]')
  ;(el||$('[data-action="check"]')).focus({preventScroll:true})
 }
}
function confirmNew(k){
 dlg.innerHTML=`<h2>Start a new attempt?</h2><p>Your last completed review will stay in Progress until you finish a new one. The current draft will be replaced.</p><div class="actions">${goBtn("Cancel","close","outline")}${goBtn("New attempt","fresh/"+k)}</div>`
 dlg.showModal()
}
const pad=n=>String(n).padStart(2,'0')
function remaining(d){return d.end?Math.max(0,Math.ceil((d.end-Date.now())/1000)):d.left}
function timeText(d){let r=remaining(d);return pad(Math.floor(r/60))+':'+pad(r%60)}
function newDraft(q){
 const min=q.bullets?10:q.article?20:25
 return {id:q.id,lines:q.bullets?['','','']:[''],minutes:min,left:min*60,end:null,checks:[],started:false,review:false,completed:false,expired:false,last:Date.now()}
}
function begin(d){
 d.started=true;d.end=Date.now()+d.left*1000;d.last=Date.now();save()
}
function pause(d){d.left=remaining(d);d.end=null;save()}
function tick(){
 if(section!=='writing')return
 const d=state.drafts[id]
 if(!d||!d.end)return
 if(remaining(d)<=0){
  pause(d);d.review=true;d.expired=true;save();writing();window.scrollTo(0,0)
 }else if($('#clock'))$('#clock').textContent=timeText(d)
}
function draftText(q,d){return q.bullets?d.lines.map(l=>'• '+l.trim()).join('\n'):d.lines[0]}
function timerControls(d){
 return `<div class="timing">${!d.started?`<label class="minutes"><input type="number" id="minutes" min="1" max="120" value="${d.minutes}" aria-label="Minutes"> min</label>`:''}<strong id="clock">${timeText(d)}</strong>${d.expired?'<span>Time’s up</span>':!d.review?goBtn(d.end?icon('pause',15)+'Pause':icon('play',15)+(d.started?'Resume':'Start timer'),'timer','outline small'):''}</div>`
}
function writing(){
 const q=bank[id],saved=section==='saved'
 const d=saved?state.written[id]:(state.drafts[id]??=newDraft(q))
 if(!d)return navigate('progress',true)
 if(!saved&&d.end&&remaining(d)===0){pause(d);d.review=true;d.expired=true;save()}
 const email=!!q.person,review=d.review||d.completed
 let text=draftText(q,d)
 const questionList=q.questions.map(v=>'<li>'+v+'</li>').join('')
 const writingPrompt=`<section class="panel prompt"><h2 lang="da">${tasks[id][0]}</h2><p class="passage" lang="da">${esc(q.body)}</p>
 ${email?'<p lang="da"><b>Skriv en e-mail til '+(q.person==='kursuskontor'?'kursuskontoret':q.person)+'. Svar på alle tre spørgsmål. Skriv mindst '+q.min+' ord, og husk en passende indledning og afslutning.</b></p>':q.article?'<p lang="da"><b>Skriv en sammenhængende tekst på mindst 100 ord. Giv teksten en overskrift, der viser din holdning.</b></p>':''}
 <ol lang="da">${questionList}</ol>
 <p class="note">${email?'Use a greeting on its own line, then answer each question. Finish with a closing and your name.':q.article?'Put a headline on its own first line. The counter measures the body only. Explain your view with examples in connected paragraphs.':'Use one short bullet per question. Leave out greetings, closing lines and extra paragraphs.'} Keep the facts in the prompt unchanged.</p></section>`
 const editor=`<section class="panel editor"><div class="between"><h2>Your ${q.bullets?'bullet points':q.form==='Debate'?'debate post':q.form.toLowerCase()}</h2>${goBtn(icon('reset',16)+'New attempt','restart','text')}</div>
 <p class="note" id="timerNote">${d.expired?'Extra time. Your original timer has ended.':d.end?'The timer keeps running when you leave. Your draft is saved.':d.started?'Paused. Typing will resume the timer.':'Choose 1–120 practice minutes. The timer starts when you type or select Start timer.'}</p>
 ${!q.bullets?`<textarea spellcheck="false" lang="da" id="draft0" data-line="0" aria-label="Din tekst" placeholder="${q.article?'Overskrift på første linje …':'Skriv din e-mail her …'}">${esc(d.lines[0])}</textarea>`:
 d.lines.map((l,i)=>`<label class="bullet" lang="da"><span>•</span><textarea rows="2" data-line="${i}" id="draft${i}" aria-label="${q.questions[i]}" placeholder="Punkt ${i+1}">${esc(l)}</textarea></label>`).join('')}
 <div id="indicators"></div><div class="actions"><span></span>${goBtn("Review writing","assess")}</div></section>`
 const preview=`<section class="panel preview"><h2>${d.completed?'Reviewed answer':'Your answer'}</h2><div class="passage" lang="da">${esc(text)||'—'}</div><div id="indicators"></div>
 ${d.completed?`<p class="note">Self-assessed on ${d.date}. ${d.expired?'Completed with extra time.':''}</p><div class="actions"><a href="#skill/write" class="outline">All tasks</a>${goBtn('New attempt','restart')}</div>`:''}</section>`
 const model=models[id]
 const example=`<details class="example"><summary>Compare with a sample answer</summary><p class="passage" lang="da">${model[0]}</p><p class="note">${!q.bullets?countWords(q.article?model[0].split('\n').slice(1).join(' '):model[0])+' words · ':''}${model[1]}</p></details>`
 main.innerHTML=`<div class="between writehead ${!review?'editable':''}">${back(saved?'progress':'skill/write',saved?'Progress':'Timed writing')}${d.completed?tag('write','Self-assessed'):timerControls(d)}</div>
 <div class="between writeTitle"><h1>${q.legacy?'Warm-up':'Opgave '+q.type}</h1><span>${q.bullets?'Bullet points only':q.form+' · '+q.min+'+ words'}</span></div>
 ${d.expired&&!d.completed?'<p class="timeout" role="status">Time’s up. Your draft is saved. Review it now or keep editing in extra time.</p>':''}
 <div class="split writing">${review?`<div>${preview}${example}</div>`:writingPrompt}${review?rubric(q,d):editor}</div>
 ${review?'<details class="reviewprompt"><summary>Read the original task</summary>'+writingPrompt+'</details>':''}`
 indicators(q,d)
 if(review&&!d.completed)rubricUpdate(q,d)
 save()
}
function indicators(q,d){
 const checks=writingChecks(q,d.lines)
 const labels=q.article?[countWords(d.lines[0].trim().split('\n').slice(1).join(' '))+' / '+q.min+' words','Headline','No bullets']:q.person?[countWords(d.lines[0])+' / '+q.min+' words','Greeting','Closing']:[checks.filter(Boolean).length+' / 3 bullet points']
 $('#indicators').innerHTML=labels.map((v,i)=>`<span class="${(q.bullets?checks.every(Boolean):checks[i])?'good':''}">${(q.bullets?checks.every(Boolean):checks[i])?icon('check',16):''}${v}</span>`).join('')
}
function criteria(q){
 return [...q.questions.map(v=>'<span lang="da">'+v+'</span>'),q.person?'I used a greeting that fits the recipient, a suitable sign-off and my name.':q.article?'My headline clearly states my opinion and fits the text.':'Each bullet is a short, relevant point. I left out email greetings and sign-offs.',
 'I kept all the facts, places and times from the task unchanged.',
 q.bullets?'My points are easy to understand without extra explanation.':'I linked my ideas with varied clauses and gave reasons or examples.',
 'I checked verb position, endings, spelling and punctuation.']
}
function rubric(q,d){
 return `<section class="panel rubric"><div class="between"><h2>Self-assessment</h2><b id="score">${d.checks.filter(Boolean).length} / 7</b></div>
 <p class="note">Tick each question you answered fully. You judge the meaning and tone. This checklist is for practice.</p>
 ${criteria(q).map((v,i)=>`${i===3?'<h3>Format and language</h3>':''}<label><input type="checkbox" data-criterion="${i}" ${d.checks[i]?'checked':''} ${d.completed?'disabled':''}>${v}</label>`).join('')}
 ${d.completed?'':`<p class="note" id="validation" aria-live="polite"></p><div class="actions">${goBtn('Edit draft','edit','outline')}${goBtn('Finish review','finish','primary','disabled')}</div>`}</section>`
}
function rubricUpdate(q,d){
 let checks=writingChecks(q,d.lines),issues=[]
 if(q.article){
  if(!checks[0])issues.push('Write at least '+q.min+' words below your headline.')
  if(!checks[1])issues.push('Give your text a headline on its own line.')
  if(!checks[2])issues.push('Use connected paragraphs instead of bullet points.')
 }else if(q.person){
  if(!checks[0])issues.push('Write at least '+q.min+' words.')
  if(!checks[1])issues.push('Begin with a greeting such as “Hej '+q.person+'” or “Kære '+q.person+'”.')
  if(!checks[2])issues.push('Put your closing near the end on a new line, e.g. “Venlig hilsen” followed by your name.')
 }else if(!checks.every(Boolean))issues.push('Fill in all three bullet points.')
 const score=d.checks.filter(Boolean).length
 $('#score').textContent=score+' / 7'
 if(score<7)issues.push('Confirm every item to finish, or edit your draft.')
 $('#validation').textContent=issues.join(' ')||'All checks complete. Save your review to Progress.'
 $('[data-action="finish"]').disabled=!!issues.length
}

function writeAction(action,arg){
 let q=bank[id],d=state.drafts[id]
 if(action==='restart')return confirmNew(id)
 if(action==='fresh'){
  dlg.close();state.drafts[arg]=newDraft(bank[arg]);save();navigate('writing/'+arg);return
 }
 if(action==='timer'){
  if($('#minutes')&&!$('#minutes').reportValidity())return
  if(d.end)pause(d);else begin(d)
 }
 if(action==='assess'){pause(d);if(!d.left)d.expired=true;d.review=true;d.started=true;d.last=Date.now()}
 if(action==='edit'){d.review=false}
 if(action==='finish'){
  if(d.checks.filter(Boolean).length!==7||!writingChecks(q,d.lines).every(Boolean))return
  d.completed=true;d.date=localDay()
  state.written[id]=JSON.parse(JSON.stringify(d))
  state.days[d.date]=(state.days[d.date]||0)+1
 }
 save();writing()
 if(action!=='timer')window.scrollTo(0,0)
}
document.addEventListener('input',e=>{
 const tr=e.target
 if(section==='session'&&tr.id==='answerWord'){
  const s=state.session,q=bank[s.ids[s.index]]
  if(s.checked)return
  s.entry=tr.value;save()
  $('[data-action="check"]').disabled=!completeAnswer(q,s)
  return
 }
 if(section!=='writing'||!main.contains(tr))return
 const q=bank[id],d=state.drafts[id]
 if(tr.id==='minutes'){
  if(tr.validity.valid&&tr.value){d.minutes=Number(tr.value);d.left=d.minutes*60;$('#clock').textContent=timeText(d);save()}
 }else if(tr.dataset.line!==undefined){
  if(q.bullets&&/[\r\n]|^\s*[•*-]\s+/.test(tr.value))tr.value=tr.value.replace(/[\r\n]+/g,' ').replace(/^\s*[•*-]\s+/,'')
  d.lines[Number(tr.dataset.line)]=tr.value;d.last=Date.now()
  d.checks=[]
  if(!d.end&&!d.expired){
   begin(d);$('.timing').outerHTML=timerControls(d)
   $('#timerNote').textContent='The timer keeps running when you leave. Your draft is saved.'
  }
  save();indicators(q,d)
 }else if(tr.dataset.criterion!==undefined){
  d.checks[Number(tr.dataset.criterion)]=tr.checked;save();rubricUpdate(q,d)
 }
})
document.addEventListener('change',e=>{
 if(section==='speaking'&&e.target.dataset.topic!==undefined){
  const pair=state.pair??=[0,1]
  pair[Number(e.target.dataset.topic)]=Number(e.target.value)
  save();speakView();$('[data-topic="'+e.target.dataset.topic+'"]').focus()
 }
 if(e.target.id==='filter'){
  filter=e.target.value;$('#topicRows').innerHTML=homeRows()
 }
 if(e.target.id==='minutes'&&(!e.target.validity.valid||!e.target.value))e.target.value=state.drafts[id].minutes
})
document.addEventListener('click',e=>{
 const btn=e.target.closest('button[data-action]')
 if(e.target.closest('.skip')){e.preventDefault();main.focus();return}
 if(!btn||btn.disabled)return
 const [action,arg]=btn.dataset.action.split('/')
 if(action==='settings')return settings()
 if(action==='close')return dlg.close()
 if(action==='mix')return start(mixed(state.results),'Mixed practice','mix','home')
 if(action==='resume')return navigate('session')
 if(action==='review')return start(missed(),'Mistakes','review','mistakes')
 if(action==='retry')return start([arg],topics[bank[arg].set].name,'single','mistakes')
 if(action==='paper'){
  const run=readingRuns[Number(arg)]
  return start(run.ids,run.name,'paper-'+arg,'skill/read',!!$('#shufflePaper')?.checked)
 }
 if(action==='all-vocab')return start(all('vocab'),'All vocabulary','all-vocab','skill/vocab')
 if(action==='blend')return start(sample(id,10,state.results),skills[id].label,'blend-'+id,'skill/'+id)
 if(section==='speaking')return speakAction(action)
 if(section==='session')return quizAction(action,arg)
 if(section==='writing'||section==='saved')return writeAction(action,arg)
})
dlg.addEventListener('submit',e=>{
 e.preventDefault()
 const form=new FormData(e.target)
 state.name=form.get('name').trim()||defaultName
 state.nameChosen=true
 state.goal=Number(form.get('goal'));save();dlg.close();showHead()
 if(section==='home')home()
 if(section==='progress')progress()
})
document.addEventListener('keydown',e=>{
 if(dlg.open||e.altKey||e.ctrlKey||e.metaKey||section!=='session'||e.repeat)return
 if(e.target.id==='answerWord'){
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('[data-action="check"]')?.click()}
  return
 }
 if(/^[1-8]$/.test(e.key)&&!bank[state.session.ids[state.session.index]].pieces){
  const b=$('[data-action="pick/'+(Number(e.key)-1)+'"]')
  if(b)b.click()
 }
})
// A round survives navigation. Store only topics, timers and self-review counts.
function speakView(){
 const pair=state.pair||[0,1],round=state.round
 let body
 if(!round){
  const menus=pair.map((chosen,i)=>`<label class="picker">Topic ${i+1}<span class="select"><select data-topic="${i}" lang="da">${oralTopics.map(([name],j)=>`<option value="${j}" ${chosen===j?'selected':''} ${pair[1-i]===j?'disabled':''}>${name}</option>`).join('')}</select>${icon('down',16)}</span></label>`).join('')
  body=`<h2>Choose two topics</h2><p class="note">Draw one at random. Use the keywords to give a 90-second talk in Danish, then answer follow-up questions for 3–4 minutes. Speak aloud or practise with a partner.</p>
   <div class="topicpair">${menus}</div>
   <div class="actions">${goBtn('Shuffle pair','pair','outline')}${goBtn('Draw a topic','draw')}</div>`
 }else{
  const [name,cues]=oralTopics[round.index]
  const follow=round.phase==='questions',ready=round.phase==='ready'
  const time=`<div class="timing"><strong id="clock">${timeText(round)}</strong>${remaining(round)?goBtn(round.end?'Pause':'Resume','hold','outline small'):'<span role="status">Time’s up</span>'}</div>`
  body=`<div class="between">${tag('build',ready?'Your topic':follow?'Question '+(round.step+1)+' / 5':'Your talk')}${ready?'':time}</div>
   <h2 lang="da">${name}</h2>
   ${follow?`<p class="spoken" aria-live="polite" lang="da">${round.questions[round.step]}</p><p class="note">Give a reason or an example. The four minutes cover all five questions.</p>`:
   `<p class="spoken" lang="da">${cues}</p><p class="note">Introduce your topic, describe one concrete experience and explain your opinion. Use the keywords as a reminder.</p>`}
   <div class="actions">${goBtn('Change topics','abandon','text')}
   ${ready?goBtn(icon('play',15)+'Start 90-second talk','talk'):!follow?goBtn('Start follow-ups','follow'):round.step<4?goBtn('Next question','question'):goBtn('Review round','reflect')}</div>`
  if(round.phase==='review')body=`<h2 lang="da">${name}</h2><p class="note">Before you finish, say one sentence you would improve. Try it again with a more precise verb or a clearer example.</p>
   <ul lang="da"><li>Fik jeg forklaret min holdning?</li><li>Gav jeg et konkret eksempel?</li><li>Svarede jeg direkte på spørgsmålene?</li></ul>
   <div class="actions">${goBtn('Try again','repeat','outline')}${goBtn('Finish round','spoken')}</div>`
 }
 main.innerHTML=`<div class="narrow">${back()}<div class="skilltop build">${art('build')}<div><h1>Speaking practice</h1><p>12 topics · 60 follow-up questions</p></div></div>
  <section class="panel oral">${body}</section><p class="note">Rounds completed · ${state.spoken||0} &nbsp; · &nbsp; Self-assessed. No audio is recorded.</p></div>`
}
function speakAction(action){
 const r=state.round
 if(action==='pair')state.pair=shuffle(oralTopics.map((_,i)=>i)).slice(0,2)
 if(action==='draw'||action==='repeat'){
  const index=action==='repeat'?r.index:shuffle(state.pair||[0,1])[0]
  const previous=r?.index===index?r:null
  const questions=newDeck(oralTopics[index][2],'oral-'+index,previous?.questions[previous.step],previous?.questions[0])
  state.round={index,questions,step:0,phase:'ready'}
 }
 if(action==='talk'||action==='follow'){
  const left=action==='talk'?90:240
  Object.assign(r,{phase:action==='talk'?'talk':'questions',left,end:Date.now()+left*1000})
 }
 if(action==='hold'){
  if(r.end)pause(r)
  else r.end=Date.now()+r.left*1000
 }
 if(action==='question'&&r.step<4)r.step++
 if(action==='reflect'){pause(r);r.phase='review'}
 if(action==='spoken'&&r?.phase==='review'){
  state.spoken=(state.spoken||0)+1
  state.days[localDay()]=(state.days[localDay()]||0)+1
  state.round=null
 }
 if(action==='abandon')state.round=null
 save();speakView()
}
function speakTick(){
 const r=state.round
 if(!r?.end)return
 if(!remaining(r)){pause(r);speakView()}
 else $('#clock').textContent=timeText(r)
}

function route(){
 stopDanish()
 clearInterval(timer);if(dlg.open)dlg.close()
 ;[section,id]=location.hash.slice(1).split('/')
 if(!section||section==='main')section='home'
 if(section==='topic'&&Object.hasOwn(topics,id)&&topics[id].skill!=='write'){
  let t=topics[id]
  history.replaceState(null,'','#session')
  return start(t.ids,t.name,t.id,'skill/'+t.skill)
 }
 if(section==='session'&&!state.session||section==='skill'&&!Object.hasOwn(skills,id)||['saved','writing'].includes(section)&&!Object.hasOwn(tasks,id))section='home'
 showHead()
 if(section==='skill')skill()
 else if(section==='speaking'){speakView();timer=setInterval(speakTick,500)}
 else if(section==='progress')progress()
 else if(section==='mistakes')mistakes()
 else if(section==='session')quiz()
 else if(section==='writing'||section==='saved'){writing();timer=setInterval(tick,500)}
 else home()
 window.scrollTo(0,0);main.focus({preventScroll:true})
}
window.addEventListener('hashchange',route)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()})
route()
