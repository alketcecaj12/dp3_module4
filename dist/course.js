import {wordMeanings} from './words.js'
import {sentenceSets} from './sentences.js'
import {extensions, practiceTopics} from './practice.js'
import {papers} from './papers.js'
import {prompts} from './prompts.js'
// Short multiple-choice items use the first option as the key. The full papers store explicit answer indices.
export const skills = {
  vocab: {label:'Vocabulary', hint:'Choose the word or phrase that best fits the Danish context.'},
  build: {label:'Sentence building', hint:'Select the chunks in order. The first chunk is fixed. Select a placed chunk to return it.'},
  read: {label:'Reading', hint:'Find details, select missing sentences or supply one word in context.'},
  write: {label:'Timed writing', hint:'Choose a task, set your practice time and review your draft against the checklist.'}
}
export const sets = [], bank = {}
function add(skill,id,name,intro,rows,passage=''){
 const ids=[...rows,...(extensions[id]||[]),...(sentenceSets[id]||[])].map((row,i)=>{
  const key=id+'-'+i
  if(id==='words'){
   const [word,options,tip,example,translation]=row
   bank[key]={id:key,set:id,skill,word,prompt:`Hvad betyder “${word}”?`,options,answer:options[0],tip,example,translation}
  }else if(skill==='build'){
   const [prompt,sentence,tip,translation,scene=key,pattern=key,end="."]=row
   const [start,...pieces]=sentence.split('|')
   bank[key]={id:key,set:id,skill,prompt,start,pieces,answer:pieces.join(' '),tip,translation,scene,pattern,end}
  }else{
   const [prompt,a,b,c,tip,translation]=row
   bank[key]={id:key,set:id,skill,prompt,options:[a,b,c],answer:a,tip,translation}
  }
  return key
 })
 sets.push({id,skill,name,intro,ids,passage})
}
add('vocab','words','Lær nye ord','Learn new words in rounds of 10. Choose the English meaning, then hear the word in a Danish sentence.',wordMeanings)
add('vocab','small','De små dumme ord','Choose the meaning that fits the context. Check your answer to see the English translation.',[
 ['Du vil tilbyde din hjælp. Hvilket ord viser, at du har lyst? “Jeg vil ___ hjælpe dig med lektierne.”','gerne','ellers','dog','“Vil gerne” expresses willingness. You are saying that you would be happy to help.','I’d be happy to help you with your homework.'],
 ['Vi skal skynde os, ___ kommer vi for sent til timen.','ellers','gerne','bare','“Ellers” means “otherwise”. The consequence follows with the verb before the subject.','We need to hurry or we’ll be late for class.'],
 ['Bussen kører kun én gang i timen. Vi skal ___ gå nu, hvis vi vil nå den.','altså','gerne','ellers','“Altså” marks a conclusion here, similar to “therefore”.','The bus only runs once an hour, so we need to leave now if we want to catch it.'],
 ['“Må jeg låne din blyant?” Giv venligt lov. “Ja, tag du den ___!”','bare','ellers','dog','“Bare” makes permission sound friendly, as in “go right ahead”.','“Can I borrow your pencil?” — “Yes, go right ahead!”'],
 ['Det var en lang tekst. Den var ___ lettere at læse, end jeg havde troet.','dog','ellers','gerne','“Dog” introduces a contrast with the expectation that a long text will be difficult.','It was a long text. It was easier to read than I’d expected, though.'],
 ['Jeg boede i Aarhus, ___ jeg var barn.','da','gerne','ellers','“Da” introduces a specific past period. Use “når” for repeated occasions or future events.','I lived in Aarhus when I was a child.'],
 ['Holdet har nu 30 elever mod ___ 12 sidste år. Hvilket ord betyder “kun”?','blot','altså','dog','“Blot” means “only” here. The sentence contrasts this year’s 30 students with just 12 last year.','There are now 30 students in the class, compared with just 12 last year.'],
 ['“Det var da en god idé!” Hvad gør “da” her?','Det understreger en positiv reaktion.','Det fortæller, hvornår noget skete.','Det viser, at man skal skynde sig.','In this reply, “da” adds emphasis or pleasant surprise. It does not introduce a time clause.','Now that’s a good idea!'],
 ['“Jeg skal bare lige hente min taske.” Hvad viser “bare lige”?','Det er en lille, hurtig opgave.','Tasken er meget tung.','Jeg har glemt min taske derhjemme.','“Bare lige” makes the action sound small and quick. It says nothing about the weight or location of the bag.','I just need to grab my bag.'],
 ['“Jeg kan ikke i aften. Jeg ville ellers gerne være med.” Hvad mener personen?','Jeg har lyst, men kan ikke.','Jeg kommer lidt senere.','Jeg har ingen interesse i det.','“Ellers gerne” expresses a wish that cannot be fulfilled in the current circumstances.','I can’t make it tonight. Otherwise, I’d love to join you.']
])
add('vocab','pairs','Collocations','Learn the entire phrase, including its preposition or pronoun.',[
 ['Det lykkedes ___ at bestå prøven. (jeg)','mig','min','sig','Use “det lykkes nogen at …” with an object pronoun. “Det lykkedes mig” means “I managed to”.','I managed to pass the test.'],
 ['Selv om opgaven var svær, blev vi ___ med at prøve.','ved','for','til','“Blive ved med at” means “keep doing”. Here “blev” is the past tense.','Even though the task was difficult, we kept trying.'],
 ['Eleverne engagerer sig ___ skolens elevråd.','i','af','på','“Engagere sig i” means to get involved in something.','The pupils get involved in their school’s student council.'],
 ['Da toget blev aflyst, blev vi tvunget ___ at tage bussen.','til','ved','med','Use “være” or “blive tvunget til at” before the action someone has to take.','When the train was cancelled, we were forced to take the bus.'],
 ['Jeg kan altid stole ___ min studiegruppe.','på','om','ved','“Stole på” means to trust or rely on someone.','I can always rely on my study group.'],
 ['Hun har brug ___ ro, når hun læser.','for','ved','til','“Have brug for” means to need. It can be followed by a noun or “at” and an infinitive.','She needs peace and quiet when she reads.'],
 ['De har svært ___ at forstå udtalen.','ved','til','om','The expression “have svært ved at” means to have difficulty doing something.','They find it hard to understand the pronunciation.'],
 ['Hvilket verbum passer? Det ___ tålmodighed at lære et nyt sprog.','kræver','stoler','lykkes','“Kræve” takes a direct object. Learning a new language requires patience.','It takes patience to learn a new language.'],
 ['Aftenholdet passer godt ___ min hverdag.','til','om','fra','“Passe til” means to suit or fit. Here the evening class suits the speaker’s routine.','The evening class fits well into my daily routine.'],
 ['Den nye skole minder mig ___ min gamle skole.','om','til','for','“Minde nogen om noget” means to remind someone of something.','The new school reminds me of my old school.']
])
add('vocab','school','Skole og uddannelse','Practise the words used to discuss school, qualifications and choices after graduation.',[
 ['Efter gymnasiet vil Asta rejse i et år, før hun læser videre. Hvad tager hun?','Et sabbatår','Et skema','Et adgangskrav','A “sabbatår” is a gap year between periods of education.','After upper secondary school, Asta wants to travel for a year before continuing her studies. What is she taking? A gap year.'],
 ['Han vil være tømrer og lære både på en skole og i en virksomhed. Hvad vælger han?','En erhvervsuddannelse','En karakter','En læsegruppe','“Erhvervsuddannelse” is a vocational education combining school and practical training.','He wants to become a carpenter and learn both at school and in a workplace. What does he choose? A vocational training programme.'],
 ['Uddannelsen kræver matematik på et bestemt niveau. Det er et ___.','adgangskrav','frikvarter','studiejob','An “adgangskrav” is a condition for admission.','The programme requires maths at a certain level. That’s an entry requirement.'],
 ['Hvem kan hjælpe dig med at vælge en uddannelse?','En studievejleder','En karakter','Et eksamensbevis','A “studievejleder” advises students on study choices.','Who can help you choose a course of study? A student adviser.'],
 ['Mia vil gerne ___ ind på universitetet til sommer.','søge','tage','gået','“Søge ind på” means to apply for admission. “Komme ind på” means to get in.','Mia would like to apply to university this summer.'],
 ['Hvilket ord betyder det modsatte af “at dumpe til en prøve”?','At bestå en prøve','At aflyse en prøve','At rette en prøve','“Bestå” means to pass. “Dumpe” means to fail.','What’s the opposite of failing a test? Passing a test.'],
 ['Efter gymnasiet begyndte hun på universitetet. Hun tog en ___.','videregående uddannelse','folkeskole','skoletaske','A “videregående uddannelse” is higher education.','After upper secondary school, she went to university. She pursued higher education.'],
 ['Læreren giver eleverne et tal for deres præstation. Hvad får de?','En karakter','Et fag','Et skoleskema','A “karakter” is a grade. “Et fag” is a subject.','The teacher gives the pupils a number to assess their performance. What do they receive? A grade.'],
 ['Hvad står SU for i en tekst om studerendes økonomi?','Statens Uddannelsesstøtte','Skolens Undervisning','Skriftlig Udtale','SU is the Danish term for the state education grant.','What does SU stand for in the context of student finances? Statens Uddannelsesstøtte, meaning state financial support for students.'],
 ['Eleverne hjælper hinanden, og alle føler sig som en del af klassen. Der er et godt ___.','sammenhold','fravær','skema','“Sammenhold” describes group unity or solidarity.','The pupils help one another, and everyone feels part of the class. There’s a strong sense of togetherness.']
])
add('vocab','trends','Stigning og fald','Distinguish changes, final values and comparisons in descriptions of data.',[
 ['Antallet af kursister steg fra 20 til 25. Det steg ___ fem.','med','til','fra','Use “med” for the size of the change. Here 25 minus 20 equals five.','The number of students on the course rose from 20 to 25. It rose by five.'],
 ['I marts var der 80 elever. I april faldt tallet ___ 70.','til','for','af','Use “til” before the new value. The decrease itself was ten.','There were 80 pupils in March. In April, the number fell to 70.'],
 ['I år er der 30 elever, og sidste år var der 40. Der er sket ___.','et fald','en stigning','en fordobling','A decrease is “et fald”. “En stigning” means an increase.','There are 30 pupils this year, and there were 40 last year. There’s been a decrease.'],
 ['Andelen steg fra 20 % til 30 %. Hvor stor var stigningen i procentpoint?','10 procentpoint','30 procentpoint','50 procentpoint','Subtract the two percentages for percentage points. The relative increase is 50 percent.','The proportion rose from 20% to 30%. How much did it rise in percentage points? Ten percentage points.'],
 ['Salget er det samme i begge måneder. Salget er ___.','uændret','steget','faldet','“Uændret” describes a value that has stayed the same.','Sales are the same in both months. Sales are unchanged.'],
 ['Antallet af ansøgninger voksede fra 60 til 120. Det blev ___.','fordoblet','halveret','uændret','Twice the original number is “fordoblet”. Half is “halveret”.','The number of applications grew from 60 to 120. It doubled.']
])
add('build','order','Ordstilling og så','Look for the finite verb. In a main clause it usually follows the first unit, even if that unit contains several words.',[
 ['Sæt tiden først.','I morgen|skal|jeg|til prøve','“I morgen” fills the first slot. The finite verb “skal” comes next, before “jeg”.','I have a test tomorrow.'],
 ['Fortsæt med “så” i betydningen “derefter”.','Først spiser vi, og så|går|vi|i skole','“Så” means “then” here and takes the first position in its main clause. Invert the verb and subject.','First we eat, and then we go to school.'],
 ['Forklar formålet med at øve sig.','Jeg øver mig, så|jeg|kan|tale dansk med naboerne','With “så” meaning “so that”, the purpose clause begins with the subject, followed by the verb.','I practise so that I can speak Danish with my neighbours.'],
 ['Sæt “ikke” i ledsætningen.','Jeg bliver hjemme, fordi|jeg|ikke|er|rask','In a subordinate clause after “fordi”, put “ikke” before the finite verb “er”.','I’m staying at home because I’m not feeling well.'],
 ['Sæt ordene efter “så” i den rigtige rækkefølge.','Hvis jeg består, så|vil|jeg|fejre det','After a conditional clause followed by “så”, the main clause begins with verb then subject.','If I pass, I’ll celebrate.'],
 ['Lav et indirekte spørgsmål.','Jeg ved ikke, om|hun|har|valgt|et fag','In an indirect question after “om”, keep the subject before the verb.','I don’t know whether she’s chosen a subject.'],
 ['Begynd med ledsætningen.','Når timen slutter,|tager|vi|bussen hjem','The opening time clause fills the first position, so the main verb “tager” comes before “vi”.','When the lesson ends, we take the bus home.'],
 ['Vis, hvor mange der søgte.','Der var så mange ansøgere, at|skolen|måtte|oprette|et ekstra hold','“Så mange … at” connects a quantity to a result. The clause after “at” starts with the subject.','There were so many applicants that the school had to set up an extra class.']
])
add('build','passive','Passiv','Turn the object into the subject. Notice the difference between the s-passive and a form of “blive” plus the past participle.',[
 ['Man retter opgaverne hver fredag. Brug s-passiv.','Opgaverne|rettes|hver|fredag','Add “s” to “rette” for the present s-passive. “Man” drops out.','The assignments are marked every Friday.'],
 ['Man skal aflevere bogen i morgen. Brug s-passiv.','Bogen|skal|afleveres|i morgen','After a modal verb such as “skal”, use the passive infinitive “afleveres”.','The book must be returned tomorrow.'],
 ['Skolen aflyste mødet i går. Brug blive-passiv.','Mødet|blev|aflyst|i går','Keep the past tense in “blev”, then use the participle “aflyst”.','The meeting was cancelled yesterday.'],
 ['Læreren hjælper eleverne. Brug blive-passiv.','Eleverne|bliver|hjulpet|af læreren','The agent follows “af”. The irregular participle of “hjælpe” is “hjulpet”.','The pupils are helped by the teacher.'],
 ['De har lukket kantinen. Bevar tiden i passiv.','Kantinen|er|blevet|lukket','The present perfect of “blive” is “er blevet”. The main participle comes last.','The canteen has been closed.'],
 ['Man serverer frokost klokken tolv. Begynd med “Der”.','Der|serveres|frokost|klokken tolv','With introductory “der”, the s-passive comes before the indefinite noun “frokost”.','Lunch is served at twelve o’clock.'],
 ['Man må ikke bruge telefoner. Brug s-passiv.','Telefoner|må|ikke|bruges','In the main clause, “ikke” follows “må” and precedes the passive infinitive.','Phones must not be used.'],
 ['Kommunen byggede skolen i 1998. Nævn året til sidst.','Skolen|blev|bygget|af kommunen|i 1998','“Blev bygget” is the past passive. Use “af” to name the builder.','The school was built by the local council in 1998.']
])
add('build','reflexive','Refleksive verber','Match the reflexive pronoun to the subject. Watch for the preposition that belongs to the verb.',[
 ['Fortæl, hvad du øver.','Jeg|øver|mig|i|at skrive dansk','The pronoun for “jeg” is “mig”. Use “øve sig i at” for practising an activity.','I practise writing in Danish.'],
 ['Fortæl om prøven.','Du|glæder|dig|til|prøven','“Glæde sig til” means to look forward to. “Du” takes “dig”.','You’re looking forward to the test.'],
 ['Fortæl om hendes interesse.','Hun|interesserer|sig|for|sprog','Third person subjects take “sig”. The full expression is “interessere sig for”.','She’s interested in languages.'],
 ['Fortæl om den nye klasse.','Vi|skal|vænne|os|til den nye klasse','With “vi”, use “os”. “Vænne sig til” means to get used to something.','We need to get used to the new class.'],
 ['Giv en besked til hele holdet.','I|skal|skynde|jer|til bussen','The plural “I” takes “jer”. “Skynde sig” means to hurry.','You all need to hurry to catch the bus.'],
 ['Fortæl om elevernes koncentration.','Eleverne|kan|ikke|koncentrere|sig','“Eleverne” is third person plural. Both third person singular and plural use “sig”.','The pupils can’t concentrate.'],
 ['Fortæl, hvad han undrer sig over.','Han|undrer|sig|over|prisen','“Undre sig over” means to wonder about something or be surprised by it.','He’s puzzled by the price.'],
 ['Fortæl, hvem der passer børnene.','Min søster|tager|sig|af|børnene','“Tage sig af” means to take care of. The reflexive pronoun refers to your sister.','My sister takes care of the children.']
])
add('build','contrast','Hvorimod og derimod','Use “hvorimod” to introduce a contrast clause. “Derimod” is an adverb and can start a new main clause.',[
 ['Sammenlign to holdninger til karakterer.','Nora vil have karakterer, hvorimod|Ali|helst vil|have|skriftlig feedback','“Hvorimod” means “whereas”. Follow it with the subject, then the rest of the subordinate clause.','Nora wants grades, whereas Ali would prefer written feedback.'],
 ['Fortsæt med “derimod” først i sætningen.','Jeg kan lide gruppearbejde. Derimod|bryder|jeg|mig|ikke om prøver','When “derimod” opens a main clause, the finite verb comes before the subject.','I like group work. On the other hand, I don’t like tests.'],
 ['Sæt “ikke” i ledsætningen med “hvorimod”.','Nogle følger traditionerne, hvorimod|andre|ikke|gør|det','After “hvorimod”, the subordinate word order puts “ikke” before “gør”.','Some people follow the traditions, whereas others don’t.'],
 ['Sæt “derimod” lige efter verbet.','Den første annonce viser kun mænd. Den anden|viser|derimod|både kvinder og mænd','With the subject first, put “derimod” after the finite verb “viser”.','The first advert shows only men. The second, by contrast, shows both women and men.'],
 ['Sammenlign to uddannelsesvalg.','Lea tog et sabbatår, hvorimod|hendes bror|begyndte|på universitetet med det samme','“Hvorimod” joins the two contrasting choices in a single sentence.','Lea took a gap year, whereas her brother started university straight away.'],
 ['Tal om kønsroller. Begynd med “Derimod”.','Filmen viser traditionelle kønsroller. Derimod|udfordrer|bogen|de gamle forestillinger','Starting the second sentence with “Derimod” triggers inversion. “Udfordrer” comes before “bogen”.','The film shows traditional gender roles. By contrast, the book challenges those old ideas.'],
 ['Sammenlign to madvaner.','Min mor spiser fisk, hvorimod|min far|aldrig|spiser|kød','“Aldrig” comes before the verb in this contrast clause.','My mother eats fish, whereas my father never eats meat.'],
 ['Sæt “derimod” efter hjælpeverbet.','Anna har valgt fysik. Emil|har|derimod|valgt|musik','With a compound tense, place “derimod” after the finite auxiliary “har” and before “valgt”.','Anna has chosen physics. Emil, on the other hand, has chosen music.']
])

add('read','year','Et sabbatår med en plan','Read for details and changes in the writer’s plans.',[
 ['Hvorfor valgte Jonas at arbejde først?','Han var i tvivl om sit studievalg.','Han fik afslag på en uddannelse.','Hans søster bad ham om det.','The first paragraph says he was unsure what to study. It mentions no rejection.'],
 ['Hvad ændrede hans planer om at rejse?','Han fik nye opgaver på biblioteket.','Han mistede sit arbejde.','Hans ven blev syg.','“Men så” signals the turning point. He was offered work at the library’s homework café.'],
 ['Hvor tit hjalp Jonas med lektier?','To eftermiddage om ugen','Hver morgen','En gang om måneden','The text says “to eftermiddage om ugen”. The morning work was in a shop.'],
 ['Hvad har Jonas besluttet?','Han vil søge ind på læreruddannelsen.','Han vil læse det samme som sin søster.','Han vil arbejde i butikken i flere år.','He has chosen to apply. “Søge ind” does not guarantee admission.']
],`Da Jonas blev student, begyndte hans storesøster på universitetet. Han var selv i tvivl om, hvad han ville læse, så han tog et job i en butik. Planen var at spare op til en lang rejse med en ven.

Men så tilbød biblioteket ham at hjælpe i en lektiecafé to eftermiddage om ugen. Jonas arbejdede stadig i butikken om formiddagen. Han syntes, det var spændende at forklare matematik på flere måder, og derfor blev han hjemme, da vennen rejste.

Nu har han besluttet at søge ind på læreruddannelsen. Rejsen kan vente, siger han.`)
add('read','grade','Karakterer i skolen','Compare two points of view and identify the compromise.',[
 ['Hvad prøvede klassen i seks uger?','At få kommentarer uden karakterer på stile','At aflevere uden at få svar','At give hinanden karakterer i alle fag','The experiment was limited to written assignments in Danish. The teacher still gave comments.'],
 ['Hvorfor kunne Freja lide forsøget?','Hun vidste, hvad hun kunne forbedre.','Hun fik kortere stile.','Hun skulle ikke længere skrive.','“Hvad hun skulle arbejde videre med” means what she needed to keep working on.'],
 ['Hvad savnede Bilal?','Et tal, han kunne sammenligne med tidligere resultater','Mere tid til at skrive','Muligheden for at vælge sit fag','Bilal missed having a number for comparison. He did not criticise the comments themselves.'],
 ['Hvornår får klassen fremover en karakter?','Efter hver tredje stil','Efter hver stil','Kun til den afsluttende prøve','“Hver tredje” means every third. The comments continue on every essay.']
],`I seks uger fik eleverne i 9. B ingen karakterer for deres danske stile. I stedet skrev læreren en kort kommentar om to gode ting og én ting, som eleven kunne gøre bedre.

Freja plejede kun at kigge på tallet. Under forsøget læste hun hele kommentaren og vidste præcis, hvad hun skulle arbejde videre med. Bilal var også glad for kommentarerne. Han savnede dog et tal, så han kunne sammenligne sit resultat med de gamle.

Efter en diskussion blev klassen og læreren enige om en ny løsning. Eleverne får fortsat kommentarer til alle stile, men kun en karakter for hver tredje stil.`)
add('read','notice','Beskeder på skolen','Read the short notices. Check times, places and exceptions carefully.',[
 ['Hvilket lokale skal du gå til mandag den 11. januar?','Lokale 8','Lokale 3','Kantinen','“Kun denne mandag” limits the room change to 11 January.'],
 ['Hvornår skal en deltager senest svare om fællesspisningen?','Tirsdag kl. 12','Onsdag kl. 17','Torsdag kl. 18','The sign-up deadline follows “senest”. Thursday is the event itself.'],
 ['Hvem skal medbringe mad?','Alle, der deltager','Kun læreren','Kun de nye kursister','“Hver deltager” means each participant. The school provides drinks.'],
 ['Hvordan kan du aflevere en bog på fredag?','Lægge den i kassen ved indgangen','Give den til bibliotekaren','Vente til mandag, fordi kassen er låst','The library is closed, but “stadig” confirms the return box remains available.']
],`NYT LOKALE
Mandag den 11. januar mødes aftenholdet i lokale 8, fordi der skal males i lokale 3. Ændringen gælder kun denne mandag.

FÆLLESSPISNING
Torsdag kl. 18 spiser vi sammen i kantinen. Hver deltager tager en ret med til deling. Skolen sørger for drikkevarer. Skriv til Fatima senest tirsdag kl. 12, hvis du vil være med.

BIBLIOTEKET
På fredag holder biblioteket lukket hele dagen. Du kan stadig aflevere bøger i den blå kasse ved indgangen. Vi åbner igen mandag morgen.`)
add('read','canteen','En grønnere kantine','Choose the sentence that fits each gap. Look for links to both the preceding and the following sentence.',[
 ['Hvilken sætning passer i [1]?','Derfor lavede de et spørgeskema.','Desværre var skolen lukket hele året.','Kokken kendte allerede alle svarene.','The students want information, and the next line counts replies. A questionnaire connects these details.'],
 ['Hvilken sætning passer i [2]?','Men mange var bekymrede for prisen.','Alle syntes, at prisen var ligegyldig.','Ingen ville prøve en ny ret.','The next line explains how to keep prices down. “Men” introduces a concern despite interest in the meal.'],
 ['Hvilken sætning passer i [3]?','Ugen efter solgte den 60 portioner.','Der blev kun solgt 12 ugen efter.','Kantinen lukkede samme dag.','The following sentence says sales doubled. Twice 30 is 60.'],
 ['Hvilken sætning passer i [4]?','Derfor står den nu på menuen hver onsdag.','Derfor fjernede de den helt fra menuen.','Derfor måtte de aflyse forsøget, før det begyndte.','The decision to keep the dish leads naturally to a fixed weekly place on the menu.']
],`Elevrådet ville vide, hvor mange elever der havde lyst til at spise plantebaseret mad. [1] Allerede efter to dage havde 120 elever svaret.

De fleste ville gerne prøve en ret uden kød. [2] For at holde prisen nede valgte kokken at bruge linser og grøntsager i sæson.

Den første onsdag solgte kantinen 30 portioner. [3] Salget var altså fordoblet på en uge.

Efter en måned besluttede køkkenet at beholde retten. [4] De andre dage kan man stadig vælge mellem de sædvanlige retter.`)
for(const group of practiceTopics) add(...group)

const formats = ['Vælg et ord eller udtryk','Find den manglende sætning','Skriv ét ord','Læs en kort tekst']
const instructions = ['Choose from four options for each gap.','Choose the sentence that fits both sides of each gap. Two sentences are extra.','Supply one word per gap. Other natural answers may be possible.','Read six different everyday messages. Watch for conditions and exceptions.']
export const readingRuns = []
for(const [p,sections] of papers.entries()){
 const run={name:'Læseprøve '+(p+1),ids:[]}
 sections.forEach(({key,name,passage='',items},part)=>{
  let ids=items.map((item,k)=>{
   const id=key+'-'+k, n=k+1
   const q={id,set:key,skill:'read',part:part+1,gap:n,prompt:formats[part]+' til ['+n+']'}
   if(part===2){
    const [accepted,tip]=item
    Object.assign(q,{typed:true,answer:accepted[0],accepted,tip})
   }else if(part===3){
    const [heading,text,options,index,tip]=item
    Object.assign(q,{prompt:'Hvad er rigtigt?',heading,passage:text,options,answer:options[index],tip})
   }else{
    const [options,index,tip]=item
    Object.assign(q,{options,answer:options[index],tip})
   }
   bank[id]=q
   return id
  })
  sets.push({id:key,skill:'read',name:run.name+' · '+(part+1)+'. '+name,passage,ids,intro:instructions[part]})
  run.ids.push(...ids)
 })
 readingRuns.push(run)
}
export const tasks = {
 w1a:['En ny studiecafé','Din klasse vil åbne en studiecafé på skolen. Skriv tre forslag til elevrådet i punktform.', ['Hvornår skal studiecaféen være åben?', 'Hvilke fag skal man kunne få hjælp til?', 'Hvordan kan I få flere elever til at komme?']],
 w1b:['En fælles frokost','På fredag skal dit hold spise frokost sammen i kantinen. Skriv tre punkter til klassens opslagstavle.', ['Hvilken ret tager du med?', 'Hvad skal de andre huske at tage med?', 'Hvordan kan I undgå madspild?']],
 w1c:['Bedre dansktimer','Din lærer vil gerne høre, hvordan undervisningen kan blive bedre. Skriv tre punkter til læreren.', ['Hvad fungerer godt i timerne?', 'Hvad har du svært ved?', 'Hvilken aktivitet vil du gerne prøve?']],
 w2a:['Karakterer i skolen','Hej! Vi har talt om karakterer i min datters klasse. Jeg er i tvivl om, hvor tidligt børn skal have karakterer. Hvad tænker du?\nMange hilsner\nSofie',['Hvordan fik du feedback, da du gik i skole?', 'Hvilke fordele og ulemper er der ved karakterer?', 'Hvornår synes du, børn skal have karakterer, og hvorfor?'],'Sofie'],
 w2b:['Et år før studiet','Hej! Jeg bliver student til sommer. Jeg overvejer at tage et sabbatår, men jeg er også blevet tilbudt en plads på en uddannelse i Aarhus. Jeg har brug for dit råd.\nKh.\nMads',['Hvad gjorde du selv, da du var færdig med skolen?', 'Hvad kan jeg bruge et sabbatår til?', 'Hvad synes du, jeg skal vælge, og hvorfor?'],'Mads'],
 w2c:['En grøn aften','Hej! Min klasse holder en fest på skolen fredag den 22. januar kl. 18. Vi vil servere et måltid helt uden animalske produkter. Jeg håber, du kan hjælpe!\nHilsen\nAmina',['Kan du være med til festen, og hvorfor eller hvorfor ikke?', 'Hvilken plantebaseret ret vil du foreslå?', 'Hvordan kan vi få flere til at prøve den nye mad?'],'Amina']
}
for(const task of prompts){
 const {id,form,name,body,questions,person}=task
 const type=person?1:2, min=person?125:100
 const title='Opgave '+type+' · '+name
 tasks[id]=[name,body,questions,person]
 bank[id]={id,set:id,skill:'write',form,type,title,body,questions,person,min,article:!person}
 sets.push({id,skill:'write',name:title,intro:form+' · At least '+min+' words',ids:[id]})
}
for(const [id,[name,body,questions,person]] of Object.entries(tasks)){
 if(bank[id])continue
 const type=person?2:1, title='Warm-up · '+name
 bank[id]={id,set:id,skill:'write',type,title,body,questions,person,legacy:true,bullets:!person,min:person?90:0,form:person?'Email':'Notes'}
 sets.push({id,skill:'write',name:title,intro:type===1?'Planning practice · 3 bullet points':'Short email · At least 90 words',ids:[id]})
}
export const topics=Object.fromEntries(sets.map(t=>[t.id,t]))
export const graded=Object.keys(bank).filter(k=>bank[k].skill!=='write')


// Illustrative answers become available at the review stage.
export const models={
 w1a:[`• Tirsdag og torsdag fra kl. 16 til 18
• Hjælp til dansk og matematik
• En invitation til alle klasser og en gratis kop kaffe`,'The three bullets give opening times, subjects and a concrete way to welcome new students. Short noun phrases work well here.'],
 w1b:[`• En stor skål pastasalat med tomater
• En madkasse til hver person
• Fordeling af resterne efter frokosten`,'The second and third bullets work together. Bringing a container makes it easier to share the leftovers.'],
 w1c:[`• God tid til at tale dansk i små grupper
• Svært ved at placere “ikke” i ledsætninger
• Et kort rollespil om en jobsamtale`,'Each bullet addresses a different prompt. Notice “svært ved at” before the infinitive “placere”.'],
 w2a:[`Kære Sofie

Tak for din besked. Da jeg gik i skole, fik vi tit karakterer, men min lærer skrev også en lille kommentar til hver opgave. Den hjalp mig med at se, hvad jeg skulle øve mig på.

Jeg synes, at en god karakter kan gøre et barn glad. En dårlig karakter kan derimod få barnet til at miste lysten til at lære.

Derfor synes jeg, at børn først skal have karakterer i de sidste år af skolen. De små børn har mere brug for en samtale med læreren og tid til at prøve sig frem. Hvad synes din datter selv?

Mange hilsner
Alket`,'The first paragraph answers the personal question. “Derimod” introduces the disadvantage, and “derfor” links the opinion about age to the reason behind it.'],
 w2b:[`Hej Mads

Tillykke med din plads i Aarhus! Da jeg selv var færdig med skolen, begyndte jeg at arbejde i en lille butik. Jeg ville gerne tjene penge og have tid til at tænke over min fremtid.

Du kan også finde et arbejde i dit sabbatår. Måske kan du prøve at arbejde med noget, som du gerne vil lære mere om. Du kan også rejse i et par måneder og øve dig i et andet sprog.

Jeg synes, du skal tage imod pladsen i Aarhus, hvis du er glad for uddannelsen. Du kan altid rejse i sommerferien, når du har fri.

Venlig hilsen
Alket`,'The reply keeps Aarhus as the place of study. It describes a past experience, offers two gap-year ideas and then gives a recommendation with a reason.'],
 w2c:[`Hej Amina

Tak for din invitation. Jeg vil gerne komme til festen på skolen fredag den 22. januar kl. 18. Jeg har fri den dag, så jeg kan også hjælpe dig i køkkenet før festen.

Jeg synes, vi skal lave en varm suppe med røde linser, tomater og kokosmælk. Den er billig, og det er nemt at lave mad til mange mennesker på den måde. Vi kan servere den med brød uden mælk og æg.

Måske kan vi give eleverne en lille smagsprøve i kantinen dagen før festen. Så ved de, hvordan suppen smager, og får måske lyst til at spise mere.

Vi ses
Alket`,'This answer keeps the time and place unchanged, includes a reason for accepting, suggests a fully plant-based meal and explains how a tasting might encourage others.']
}

for(const {id,sample,tip} of prompts) models[id]=[sample,tip]
