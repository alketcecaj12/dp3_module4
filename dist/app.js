import {skills,bank,topics,sets,graded,tasks,models} from './course.js'
import {shuffle,scrambled,mixed,countWords,writingChecks,localDay,updateResult,errors} from './logic.js'

const $=q=>document.querySelector(q), main=$('#main'), dlg=$('#dialog')
const key='danskly-jan27-v1'
let state={results:{},days:{},drafts:{},written:{},name:'Alket',goal:10,session:null}
try{Object.assign(state,JSON.parse(localStorage.getItem(key))||{})}catch{$('#storage').hidden=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('#storage').hidden=false}}
const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const paths={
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
 $('#head').innerHTML=`<a class="brand" href="#home"><img src="art/flag.svg" alt="">Danskly</a>
 <nav aria-label="Study"><a href="#home" ${!['mistakes','progress'].includes(section)?'aria-current="page"':''}>${icon('practice')}Practice</a>
 <a href="#mistakes" ${section==='mistakes'?'aria-current="page"':''}>${icon('mistakes')}Mistakes${wrong?'<span class="badge">'+wrong+'</span>':''}</a>
 <a href="#progress" ${section==='progress'?'aria-current="page"':''}>${icon('progress')}Progress</a></nav>
 <div class="person"><span>${icon('calendar',18)}January 2027</span>${goBtn(esc(state.name[0].toUpperCase())+(state.name==='Alket'?'C':''),'settings','avatar','aria-label="Study settings" title="Study settings"')}</div>`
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
 <div class="days">${days}</div><div class="weekly">${active} active day${active===1?'':'s'} &nbsp;·&nbsp; ${n} exercise${n===1?'':'s'} finished</div></div></section>`
}
function home(){
 const sess=state.session,ongoing=sess&&!sess.finished,more=ongoing&&sess.mode==='mix'
 let last=Object.values(state.drafts).filter(d=>d.started&&!d.completed).sort((a,b)=>b.last-a.last)[0]
 main.innerHTML=`
 <section class="hero"><div class="sky"></div><div class="hello">
 <div class="eyebrow">Danskuddannelse 3 <i></i> Modul 4</div>
 <h1 lang="da">Hej, ${esc(state.name)}!</h1>
 <div class="start">${goBtn(icon('play',16)+(more?'Resume practice':'Start mixed practice'),more?'resume':'mix','primary red')}<span>${more?(sess.index+1)+' of 10':'10 questions'}</span></div></div></section>
 ${ongoing&&!more?`<div class="resume"><span>In progress &nbsp;·&nbsp; ${sess.title}</span>${goBtn('Resume','resume','outline')}</div>`:''}
 ${last?`<a class="resume" href="#writing/${last.id}"><span>Writing draft &nbsp;·&nbsp; ${bank[last.id].title}</span><strong>Resume</strong></a>`:''}
 <section class="bySkill"><h2>Practice by skill</h2><div class="cards">${Object.keys(skills).map(card).join('')}</div></section>
 <div class="lower"><section><div class="between topicHead"><h2>Focus topics</h2>
 <label class="select"><select aria-label="Filter topics by skill" id="filter">${[['all','All skills'],...Object.entries(skills).map(([k,v])=>[k,v.label])].map(([k,v])=>`<option value="${k}" ${filter===k?'selected':''}>${v}</option>`).join('')}</select>${icon('down',15)}</label></div>
 <div class="panel rows" id="topicRows">${homeRows()}</div></section>${week()}</div>`
}
function homeRows(){
 const visible=filter==='all'?['small','pairs','order','passive','reflexive','school','contrast','trends',...sets.filter(t=>['read','write'].includes(t.skill)).map(t=>t.id)].map(k=>topics[k]):sets.filter(t=>t.skill===filter)
 return visible.map(t=>row(t)).join('')
}
function back(link='home',label='Practice'){return `<a href="#${link}" class="back">${icon('back',17)}${label}</a>`}
function skill(){
 const s=skills[id],list=sets.filter(t=>t.skill===id),ids=all(id)
 main.innerHTML=`<div class="narrow">${back()}<div class="skilltop ${id}">${art(id)}<div><h1>${s.label}</h1><p>${s.hint}</p></div></div>
 ${id==='write'?`<p class="muted note">Opgave 1 uses bullet points only. Opgave 2 is an email of at least 90 words. Timers are adjustable practice targets.</p>`:''}
 <div class="between sectiontitle"><h2>${id==='read'?'Texts':id==='write'?'Writing tasks':'Topics'}</h2><span>${ids.filter(done).length} / ${ids.length} ${id==='write'?'reviewed':'correct'}</span></div>
 <div class="panel rows">${list.map(t=>row(t,true)).join('')}</div>
 ${id==='write'?'':goBtn(icon('play',16)+'Practise this skill','blend','primary spaced')}</div>`
}
function progress(){
 const values=Object.values(state.results), attempts=sum(values.map(i=>i.tries)),hits=sum(values.map(i=>i.hits))
 main.innerHTML=`<div class="pagetop"><h1>Progress</h1><p>Each question counts once towards mastery. A correct retry clears a mistake.</p></div>
 <div class="stats">${[['Questions mastered',graded.filter(done).length+' / '+graded.length],['Accuracy across attempts',attempts?Math.round(hits*100/attempts)+'%':'—'],['Writing tasks reviewed',Object.keys(state.written).length+' / '+Object.keys(tasks).length]].map(([l,v])=>`<div class="panel"><span>${l}</span><b>${v}</b></div>`).join('')}</div>
 <div class="lower"><section><h2>Skill breakdown</h2><div class="panel rows">${Object.keys(skills).map(s=>{let ids=all(s),num=ids.filter(done).length;return `<a href="#skill/${s}" class="row ${s}">${pill(s)}<div class="grow"><div class="between"><strong>${skills[s].label}</strong><span>${num} / ${ids.length}</span></div>${bar(num,ids.length)}</div>${icon('right',16)}</a>`}).join('')}</div>
 <p class="note">Daily activity counts each checked answer and completed writing review. Your drafts and progress are saved in this browser.</p>${goBtn("Study settings","settings","outline")}</section>${week()}</div>
 ${Object.keys(state.written).length?'<section class="sectiontitle"><h2>Reviewed writing</h2><div class="panel rows">'+Object.keys(state.written).map(k=>`<a class="row" href="#saved/${k}">${pill('write')}<strong class="grow">${bank[k].title}</strong>${state.written[k].date}${icon('right',16)}</a>`).join('')+'</div></section>':''}`
}
function fullAnswer(q,a=q.answer){return q.skill==='build'?q.start+' '+a+'.':q.prompt.includes("___")?q.prompt.replace("___",a):a}
function mistakes(){
 const err=missed()
 main.innerHTML=`<div class="narrow"><div class="pagetop"><h1>Mistakes</h1><p>${err.length?'Answer a question correctly to remove it from this list.':'Questions you miss will appear here with your answer and an explanation.'}</p></div>
 ${err.length?goBtn(icon('mistakes')+'Review all ('+err.length+')','review','primary')+`<div class="mistakes">${err.map(k=>{
  const q=bank[k]
  return `<article class="panel">${tag(q.skill,topics[q.set].name)}<h3 lang="da">${q.prompt}</h3>
  ${q.skill==='build'?'<p lang="da">'+q.start+' …</p>':''}
  <details><summary>See answer and explanation</summary>
  ${topics[q.set].passage?'<p lang="da" class="passage">'+topics[q.set].passage+'</p>':''}
  <p>Your answer &nbsp; <span class="bad" lang="da">${esc(fullAnswer(q,state.results[k].answer))}</span></p><p>Correct answer &nbsp; <b lang="da" class="good">${fullAnswer(q)}</b></p><p>${q.tip}</p></details>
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
function start(ids,title,mode,origin){
 if(!ids.length)return navigate('home')
 const prev=state.session
 if(prev&&!prev.finished&&prev.mode===mode&&mode!=='review'&&mode!=='single')return navigate('session')
 state.session={ids,title,mode,origin,index:0,correct:0,wrong:[],finished:false}
 prepare()
 navigate('session')
}
function prepare(){
 const s=state.session,q=bank[s.ids[s.index]]
 Object.assign(s,{order:q.pieces?scrambled(q.pieces):shuffle(q.options),pick:[],checked:false})
 save()
}
function quiz(){
 const s=state.session,q=bank[s.ids[s.index]],t=topics[q.set],building=!!q.pieces,reading=!!t.passage
 if(s.finished)return summary()
 const selected=()=>s.pick.map(i=>s.order[i]).join(' ')
 let correct=s.checked&&selected()===q.answer,lock=s.checked?'disabled':''
 const complete=s.pick.length===(building?s.order.length:1)
 const choices=`<div class="answers" lang="da">${s.order.map((a,i)=>{
  let cls=s.checked?(a===q.answer?'right':s.pick.includes(i)?'wrong':''):s.pick.includes(i)?'picked':''
  return goBtn(`<b>${'ABC'[i]}</b><span>${a}</span>${cls==='right'?icon('check'):cls==='wrong'?icon('cross'):''}`,'pick/'+i,'choice '+cls,`${lock} aria-pressed="${s.pick.includes(i)}"`)
 }).join('')}</div>`
 const chips=`<div class="sentence ${s.checked?(correct?'right':'wrong'):''}" lang="da"><strong>${q.start}</strong> ${s.pick.map((i,j)=>goBtn(s.order[i],'undo/'+j,'chunk placed',lock)).join(' ')}${complete?'.':'<span class="slot"></span>'}</div>
 <div class="pool" lang="da" ${s.checked?'hidden':''}>${s.order.map((a,i)=>goBtn(a,'pick/'+i,'chunk '+(s.pick.includes(i)?'used':''),s.pick.includes(i)?'disabled':lock)).join(' ')}</div>`
 main.innerHTML=`<div class="${reading?'':'narrow'}">
 <div class="between qhead">${back(s.origin,'Leave session')}<span>${s.index+1} / ${s.ids.length}</span></div>
 ${bar(s.index+Number(s.checked),s.ids.length)}
 <div class="quizlayout ${reading?'split':''}">${reading?`<article class="panel reader" lang="da"><h2>${t.name}</h2><p class="passage">${t.passage.replace(/\[\d\]/g,a=>q.prompt.includes(a)?'<mark>'+a+'</mark>':a)}</p></article>`:''}
 <section class="panel question">${tag(q.skill,reading?'Reading':t.name)}<h1 lang="da">${q.prompt.replace('___','<span class="blank">___</span>')}</h1>
 ${building?'<p class="note">'+skills.build.hint+'</p>':''}
 ${building?chips:choices}
 ${s.checked?`<div role="status" class="feedback ${correct?'right':'wrong'}"><strong>${icon(correct?'check':'cross')}${correct?'Correct!':'Not quite'}</strong>
 ${(!correct||q.prompt.includes('___')||building)?'<div class="solution" lang="da">'+fullAnswer(q)+'</div>':''}<p>${q.tip}</p></div>`:''}
 <div class="actions">${building&&!s.checked?goBtn('Clear','clear','text',s.pick.length?'':'disabled'):'<span></span>'}
 ${s.checked?goBtn(s.index===s.ids.length-1?'See results':'Next question','next'):goBtn('Check answer','check','primary',complete?'':'disabled')}</div>
 </section></div></div>`
}
function summary(){
 const s=state.session
 main.innerHTML=`<div class="narrow"><div class="panel empty sessionend">${art(s.wrong.length?'vocab':'read')}<p class="eyebrow">${s.title}</p>
 <h1>${s.correct} / ${s.ids.length} correct</h1>
 <p>${s.wrong.length?'Your missed questions are ready to review.':'Flot klaret! You answered every question correctly.'}</p>
 <div class="centered">${s.wrong.length?goBtn('Retry mistakes ('+s.wrong.length+')','redo'):goBtn('Practise again','again')}<a class="outline" href="#${s.origin}">Done</a></div></div></div>`
}
function quizAction(action,arg){
 const s=state.session
 if(!s)return
 const q=bank[s.ids[s.index]],i=Number(arg)
 if(action==='again')return start(s.mode==='mix'?mixed(state.results):s.ids,s.title,s.mode,s.origin)
 if(action==='redo')return start(s.wrong,'Review mistakes','review',s.origin)
 if(s.finished)return
 if(action==='next'&&s.checked){
  if(s.index===s.ids.length-1){s.finished=true;save();summary()}
  else {s.index++;prepare();quiz()}
  window.scrollTo(0,0);main.focus({preventScroll:true});return
 }
 if(s.checked)return
 if(action==='pick'&&!s.pick.includes(i))s.pick=q.pieces?[...s.pick,i]:[i]
 if(action==='undo')s.pick.splice(i,1)
 if(action==='clear')s.pick=[]
 if(action==='check'&&s.pick.length===(q.pieces?s.order.length:1)){
  let attempt=s.pick.map(j=>s.order[j]).join(' ')
  s.checked=true
  updateResult(state,q.id,attempt)
  if(attempt===q.answer)s.correct++
  else s.wrong.push(q.id)
  showHead()
 }
 save();quiz()
 if(s.checked){
  $('[data-action="next"]').focus({preventScroll:true})
  $('.actions').scrollIntoView({block:'nearest'})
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
 const min=q.type===1?10:25
 return {id:q.id,lines:q.person?['']:['','',''],minutes:min,left:min*60,end:null,checks:[],started:false,review:false,completed:false,expired:false,last:Date.now()}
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
function draftText(q,d){return q.person?d.lines[0]:d.lines.map(l=>'• '+l.trim()).join('\n')}
function timerControls(d){
 return `<div class="timing">${!d.started?`<label class="minutes"><input type="number" id="minutes" min="1" max="120" value="${d.minutes}" aria-label="Minutes"> min</label>`:''}<strong id="clock">${timeText(d)}</strong>${d.expired?'<span>Time’s up</span>':!d.review?goBtn(d.end?icon('pause',15)+'Pause':icon('play',15)+(d.started?'Resume':'Start timer'),'timer','outline small'):''}</div>`
}
function writing(){
 const q=bank[id],saved=section==='saved'
 const d=saved?state.written[id]:(state.drafts[id]??=newDraft(q))
 if(!d)return navigate('progress',true)
 if(!saved&&d.end&&remaining(d)===0){pause(d);d.review=true;d.expired=true;save()}
 const email=q.type===2,review=d.review||d.completed
 let text=draftText(q,d)
 const questionList=q.questions.map(v=>'<li>'+v+'</li>').join('')
 const writingPrompt=`<section class="panel prompt"><h2 lang="da">${tasks[id][0]}</h2><p class="passage" lang="da">${esc(q.body)}</p>
 ${email?'<p lang="da"><b>Skriv en e-mail til '+q.person+'. Svar på alle tre spørgsmål. Skriv mindst 90 ord, og husk en passende indledning og afslutning.</b></p>':''}
 <ol lang="da">${questionList}</ol>
 <p class="note">${email?'Use a greeting on its own line, then answer each question. Finish with a closing and your name.':'Use one short bullet per question. Leave out greetings, closing lines and extra paragraphs.'} Keep the facts in the prompt unchanged.</p></section>`
 const editor=`<section class="panel editor"><div class="between"><h2>Your ${email?'email':'bullet points'}</h2>${goBtn(icon('reset',16)+'New attempt','restart','text')}</div>
 <p class="note" id="timerNote">${d.expired?'Extra time. Your original timer has ended.':d.end?'The timer keeps running when you leave. Your draft is saved.':d.started?'Paused. Typing will resume the timer.':'Choose 1–120 practice minutes. The timer starts when you type or select Start timer.'}</p>
 ${email?`<textarea spellcheck="false" lang="da" id="draft0" data-line="0" aria-label="Din e-mail" placeholder="Skriv din e-mail her …">${esc(d.lines[0])}</textarea>`:
 d.lines.map((l,i)=>`<label class="bullet" lang="da"><span>•</span><textarea rows="2" data-line="${i}" id="draft${i}" aria-label="${q.questions[i]}" placeholder="Punkt ${i+1}">${esc(l)}</textarea></label>`).join('')}
 <div id="indicators"></div><div class="actions"><span></span>${goBtn("Review writing","assess")}</div></section>`
 const preview=`<section class="panel preview"><h2>${d.completed?'Reviewed answer':'Your answer'}</h2><div class="passage" lang="da">${esc(text)||'—'}</div><div id="indicators"></div>
 ${d.completed?`<p class="note">Self-assessed on ${d.date}. ${d.expired?'Completed with extra time.':''}</p><div class="actions"><a href="#skill/write" class="outline">All tasks</a>${goBtn('New attempt','restart')}</div>`:''}</section>`
 const model=models[id]
 const example=`<details class="example"><summary>Compare with a sample answer</summary><p class="passage" lang="da">${model[0]}</p><p class="note">${email?countWords(model[0])+' words · ':''}${model[1]}</p></details>`
 main.innerHTML=`<div class="between writehead ${!review?'editable':''}">${back(saved?'progress':'skill/write',saved?'Progress':'Timed writing')}${d.completed?tag('write','Self-assessed'):timerControls(d)}</div>
 <div class="between writeTitle"><h1>Opgave ${q.type}</h1><span>${email?'Email · 90+ words':'Bullet points only'}</span></div>
 ${d.expired&&!d.completed?'<p class="timeout" role="status">Time’s up. Your draft is saved. Review it now or keep editing in extra time.</p>':''}
 <div class="split writing">${review?`<div>${preview}${example}</div>`:writingPrompt}${review?rubric(q,d):editor}</div>
 ${review?'<details class="reviewprompt"><summary>Read the original task</summary>'+writingPrompt+'</details>':''}`
 indicators(q,d)
 if(review&&!d.completed)rubricUpdate(q,d)
 save()
}
function indicators(q,d){
 const checks=writingChecks(q,d.lines)
 const labels=q.person?[countWords(d.lines[0])+' / 90 words','Greeting','Closing']:[checks.filter(Boolean).length+' / 3 bullet points']
 $('#indicators').innerHTML=labels.map((v,i)=>`<span class="${(q.person?checks[i]:checks.every(Boolean))?'good':''}">${(q.person?checks[i]:checks.every(Boolean))?icon('check',16):''}${v}</span>`).join('')
}
function criteria(q){
 return [...q.questions.map(v=>'<span lang="da">'+v+'</span>'),q.person?'I greeted '+q.person+' by name and ended with a suitable sign-off and my name.':'Each bullet is a short, relevant point. I left out email greetings and sign-offs.',
 'I kept all the facts, places and times from the task unchanged.',
 q.person?'I linked my ideas clearly and gave reasons or examples where requested.':'My points are easy to understand without extra explanation.',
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
 if(q.person){
  if(!checks[0])issues.push('Write at least 90 words.')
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
 if(section!=='writing'||!main.contains(tr))return
 const q=bank[id],d=state.drafts[id]
 if(tr.id==='minutes'){
  if(tr.validity.valid&&tr.value){d.minutes=Number(tr.value);d.left=d.minutes*60;$('#clock').textContent=timeText(d);save()}
 }else if(tr.dataset.line!==undefined){
  if(!q.person&&/[\r\n]|^\s*[•*-]\s+/.test(tr.value))tr.value=tr.value.replace(/[\r\n]+/g,' ').replace(/^\s*[•*-]\s+/,'')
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
 if(action==='blend')return start(shuffle(all(id)).slice(0,10),skills[id].label,'blend-'+id,'skill/'+id)
 if(section==='session')return quizAction(action,arg)
 if(section==='writing'||section==='saved')return writeAction(action,arg)
})
dlg.addEventListener('submit',e=>{
 e.preventDefault()
 const form=new FormData(e.target)
 state.name=form.get('name').trim()||'Alket'
 state.goal=Number(form.get('goal'));save();dlg.close();showHead()
 if(section==='home')home()
 if(section==='progress')progress()
})
document.addEventListener('keydown',e=>{
 if(dlg.open||e.altKey||e.ctrlKey||e.metaKey||section!=='session'||e.repeat)return
 if(['1','2','3'].includes(e.key)&&!bank[state.session.ids[state.session.index]].pieces){
  const b=$('[data-action="pick/'+(Number(e.key)-1)+'"]')
  if(b)b.click()
 }
})
function route(){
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
