// Bilingual scenario banks for the seven sentence topics. Keep row order stable:
// each scene adds two or four permanent activity IDs after the earlier published items.
// A vertical bar separates the fixed lead and the movable phrase tiles.
export const sentenceSets=(()=>{
 const out={order:[],passive:[],reflexive:[],contrast:[],questions:[],time:[],comparison:[]}
 const cap=s=>s[0].toUpperCase()+s.slice(1)
 const lower=s=>s[0].toLowerCase()+s.slice(1)
 const pick=(a,i)=>a[i%a.length]
 const grid=(source,n,cols,fn)=>{
  const rows=source.trim().split('\n')
  if(rows.length!==n)throw Error('Expected '+n+' scenes, got '+rows.length+' in '+rows[0])
  rows.forEach((line,i)=>{
   const cells=line.split('~')
   if(cells.length!==cols||cells.some(c=>!c.trim()))throw Error(line)
   fn(cells,i)
  })
 }
 function put(topic,i,pattern,prompt,tiles,meaning,tip,end='.'){
  out[topic].push([prompt,tiles,tip,cap(meaning)+end,'scene-'+topic+'-'+i,pattern,end])
 }
 const persons={jeg:'I',du:'you',han:'he',hun:'she',vi:'we',I:'you',de:'they'}
 const when=[
 ['I går','yesterday'],['Efter frokost','after lunch'],['Tidligt i morges','early this morning'],
 ['I sidste uge','last week'],['En dag','one day'],['I mandags','on Monday'],['Forleden','the other day'],
 ['Da vi fik tid,','when we had time,'],['I weekenden','at the weekend'],['Kort efter','shortly afterwards'],
 ['Først','first'],['For to dage siden','two days ago'],['Om eftermiddagen','in the afternoon'],
 ['I sidste måned','last month'],['Da regnen stoppede,','when the rain stopped,'],['På et tidspunkt','at one point']
 ]
 const lead=[
 ['Jeg fik at vide, at','I was told that'],['Hun sagde, at','she said that'],
 ['Min nabo troede, at','my neighbour thought that'],['Vi fandt ud af, at','we found out that'],
 ['Det viste sig, at','it turned out that'],['Han skrev, at','he wrote that'],
 ['Det overraskede mig, at','it surprised me that'],['De forklarede, at','they explained that']
 ]
 // An action, a goal and what happened next. Contrast så and og så.
 grid(`
jeg~lånte en cykel~borrowed a bike~cykle på arbejde~cycle to work~cyklede hjem fra kontoret~cycled home from the office
vi~tændte ovnen~turned on the oven~bage brød~bake bread~blandede melet med vand~mixed the flour with water
hun~bestilte en tid~made an appointment~tale med lægen~speak to the doctor~skrev datoen ned~wrote down the date
de~lejede en bil~rented a car~besøge familien~visit their family~kørte mod Fyn~drove towards Funen
han~åbnede vinduet~opened the window~få frisk luft~get some fresh air~slukkede for varmen~turned off the heating
vi~flyttede sofaen~moved the sofa~male væggen~paint the wall~dækkede gulvet til~covered the floor
jeg~tog en ekstra vagt~worked an extra shift~betale huslejen~pay the rent~bad om fri om fredagen~asked for Friday off
du~hentede appen~downloaded the app~købe en billet~buy a ticket~valgte en afgang~chose a departure
de~ryddede gården~cleared the courtyard~holde en fest~have a party~stillede borde op~set up tables
hun~satte penge til side~put money aside~tage på ferie~go on holiday~bestilte en rejse~booked a trip
jeg~skiftede hold~switched classes~gå til dansk om aftenen~attend evening Danish classes~fik en ny lærer~got a new teacher
I~købte frø~bought seeds~dyrke tomater~grow tomatoes~fyldte potterne med jord~filled the pots with soil
vi~bookede en sal~booked a hall~øve sammen~rehearse together~inviterede resten af koret~invited the rest of the choir
han~tog et billede~took a photo~huske adressen~remember the address~sendte det til sin ven~sent it to his friend
de~ansatte en kok~hired a cook~servere varm mad~serve hot food~ændrede menuen~changed the menu
hun~ringede til skolen~called the school~få en forklaring~get an explanation~talte med klasselæreren~spoke to the class teacher
vi~købte et kort~bought a map~finde stien~find the path~fulgte de røde mærker~followed the red markers
jeg~tog toget~took the train~læse undervejs~read on the way~fandt en stille plads~found a quiet seat
han~vaskede bilen~washed the car~sælge den~sell it~lagde en annonce på nettet~posted an advert online
vi~lavede en liste~made a list~huske det hele~remember everything~gik i supermarkedet~went to the supermarket
de~afleverede nøglerne~handed in the keys~få depositummet tilbage~get their deposit back~ventede på svar~waited for a reply
du~pakkede en madpakke~packed a lunch~spare penge~save money~tog bussen til skolen~took the bus to school
jeg~hentede en stige~fetched a ladder~nå den øverste hylde~reach the top shelf~tog kassen ned~took the box down
hun~tændte computeren~turned on the computer~deltage i mødet~join the meeting~testede mikrofonen~tested the microphone
vi~købte stof~bought fabric~sy gardiner~make curtains~målte vinduerne~measured the windows
de~fandt en tolk~found an interpreter~forstå beskeden~understand the message~stillede flere spørgsmål~asked more questions
han~ryddede sit skrivebord~cleared his desk~arbejde i ro~work in peace~slukkede sin telefon~switched off his phone
jeg~lånte en bog~borrowed a book~lære om planter~learn about plants~læste det første kapitel~read the first chapter
I~hentede børnene tidligt~picked up the children early~nå færgen~catch the ferry~kørte til havnen~drove to the harbour
vi~slukkede lyset~turned off the lights~se stjernerne~see the stars~gik ud på altanen~went out onto the balcony
hun~gemte kvitteringen~kept the receipt~bytte jakken~exchange the jacket~prøvede en anden størrelse~tried another size
de~satte et skilt op~put up a sign~tiltrække kunder~attract customers~åbnede butikken~opened the shop
jeg~ændrede min adgangskode~changed my password~bruge min konto igen~use my account again~loggede ind~logged in
vi~lavede en undersøgelse~ran a survey~forstå problemet~understand the problem~sammenlignede svarene~compared the answers
hun~tog fri~took time off~passe sin søn~look after her son~ringede til børnehaven~called the nursery
han~øvede sin udtale~practised his pronunciation~tale tydeligere~speak more clearly~optog sin stemme~recorded his voice
de~samlede flasker~collected bottles~tjene lidt ekstra~earn a little extra~afleverede dem i butikken~returned them to the shop
vi~tømte skabet~emptied the cupboard~gøre rent~clean it~vaskede hylderne~washed the shelves
jeg~spurgte en kollega~asked a colleague~finde mødelokalet~find the meeting room~tog trappen op~went up the stairs
hun~bestilte et bord~booked a table~fejre sin fødselsdag~celebrate her birthday~inviterede sine venner~invited her friends
I~trak gardinerne for~closed the curtains~se filmen bedre~see the film better~startede filmen~started the film
vi~pumpede dækkene~inflated the tyres~køre en længere tur~go for a longer ride~tjekkede bremserne~checked the brakes
han~hentede sin guitar~fetched his guitar~spille en sang~play a song~stemte den~tuned it
de~lukkede døren~closed the door~tale i fred~talk in private~begyndte samtalen~started the conversation
du~tog noter~took notes~huske de nye ord~remember the new words~læste dem højt~read them aloud
jeg~købte et årskort~bought an annual pass~besøge museet oftere~visit the museum more often~så den nye udstilling~saw the new exhibition
vi~fandt en frivillig~found a volunteer~holde caféen åben~keep the café open~lavede en vagtplan~drew up a rota
`,47,7,([s,a,ea,b,eb,c,ec],i)=>{
  const p=persons[s], [t,et]=pick(when,i), [report,er]=pick(lead,i)
  const [v,...tail]=a.split(' '),[v2,...tail2]=c.split(' ')
  const first=cap(s)+' '+a
  const rest=tail.join(' '),next=tail2.join(' ')
  put('order',i,'front',`Sæt tiden først. “${first}${t.endsWith(',')?',':''} ${lower(t.replace(',',''))}.”`,`${t}|${v}|${s}|${rest}`,`${et} ${p} ${ea}`,`The opening phrase fills the first position. Put “${v}” immediately before “${s}”.`)
  put('order',i,'goal',`Hvorfor ${v} ${s} ${rest}? Vis formålet med “så”.`,`${first}, så|${s}|kunne|${b}`,`${p} ${ea} so ${p} could ${eb}`,`Here “så” means “so that”. The subject “${s}” comes before “kunne” and the infinitive follows.`)
  put('order',i,'sequence',`Hvad skete der så? Fortsæt efter “${first}” med “og så”.`,`${first}, og så|${v2}|${s}|${next}`,`${p} ${ea} and then ${p} ${ec}`,`Here “så” means “then”. In the next main clause, “${v2}” goes before the subject “${s}”.`)
  const [ad,en]=pick([['ikke','couldn’t'],['godt','could'],['alligevel ikke','couldn’t'],['nu','could now'],['stadig ikke','still couldn’t']],i)
  put('order',i,'sub',`Fortæl, om ${s} kunne ${b}. Brug “${ad}”.`,`${report}|${s}|${ad}|kunne|${b}`,`${er} ${p} ${en} ${eb}${ad==='alligevel ikke'?' after all':''}`,`In the clause introduced by “at”, place “${ad}” between “${s}” and “kunne”.`)
 })

 // + marks a plural patient in English. Keep time phrases in two tiles.
 grid(`
Rapporten~the report~skrives~skrevet~written~sekretæren~the secretary~hver mandag~every Monday
+Vinduerne~the windows~vaskes~vasket~washed~viceværten~the caretaker~to gange om året~twice a year
Broen~the bridge~undersøges~undersøgt~inspected~en ingeniør~an engineer~hvert forår~every spring
+Billetterne~the tickets~kontrolleres~kontrolleret~checked~en kontrollør~an inspector~ved indgangen~at the entrance
Menuen~the menu~ændres~ændret~changed~kokken~the chef~hver uge~every week
+Ansøgningerne~the applications~læses~læst~read~et udvalg~a committee~efter fristen~after the deadline
Cyklen~the bicycle~låses~låst~locked~ejeren~the owner~efter brug~after use
+Pakkerne~the parcels~leveres~leveret~delivered~et bud~a courier~før klokken ti~before ten
Salen~the hall~rengøres~rengjort~cleaned~personalet~the staff~efter festen~after the party
Filmen~the film~vises~vist~shown~filmklubben~the film club~på biblioteket~at the library
+Blomsterne~the flowers~vandes~vandet~watered~naboen~the neighbour~hver aften~every evening
Planen~the plan~godkendes~godkendt~approved~ledelsen~management~på mødet~at the meeting
Gulvet~the floor~fejes~fejet~swept~en frivillig~a volunteer~efter hver time~after each lesson
Brødet~the bread~bages~bagt~baked~en lokal bager~a local baker~tidligt om morgenen~early in the morning
+Priserne~the prices~fastsættes~fastsat~set~bestyrelsen~the board~en gang om året~once a year
Gæstelisten~the guest list~opdateres~opdateret~updated~værten~the host~hver eftermiddag~every afternoon
+Varerne~the goods~pakkes~pakket~packed~medarbejderne~the employees~på lageret~in the warehouse
Døren~the door~åbnes~åbnet~opened~pedellen~the caretaker~klokken otte~at eight
Vandet~the water~testes~testet~tested~et laboratorium~a laboratory~hver måned~every month
+Reglerne~the rules~forklares~forklaret~explained~dommeren~the referee~inden kampen~before the match
Kaffen~the coffee~brygges~brygget~brewed~min kollega~my colleague~lige før pausen~just before the break
+Sangene~the songs~vælges~valgt~chosen~koret~the choir~i fællesskab~together
Teksten~the text~oversættes~oversat~translated~en studerende~a student~til engelsk~into English
Beskeden~the message~sendes~sendt~sent~læreren~the teacher~efter timen~after class
+Vinderne~the winners~offentliggøres~offentliggjort~announced~juryen~the jury~ved midnat~at midnight
Ruten~the route~planlægges~planlagt~planned~guiden~the guide~i god tid~well in advance
+Resultaterne~the results~sammenlignes~sammenlignet~compared~forskerne~the researchers~efter forsøget~after the experiment
Huset~the house~males~malet~painted~en maler~a painter~hvert femte år~every five years
Haven~the garden~passes~passet~looked after~en gartner~a gardener~hele sommeren~all summer
+Skoene~the shoes~repareres~repareret~repaired~skomageren~the cobbler~på værkstedet~in the workshop
Elevatoren~the lift~efterses~efterset~inspected~en tekniker~a technician~hver sjette måned~every six months
+Værelserne~the rooms~udlejes~udlejet~rented out~foreningen~the association~i juli~in July
Spørgeskemaet~the questionnaire~udfyldes~udfyldt~filled in~deltageren~the participant~efter kurset~after the course
+Skraldespandene~the bins~tømmes~tømt~emptied~kommunen~the local council~om tirsdagen~on Tuesdays
Programmet~the programme~optages~optaget~recorded~et filmhold~a film crew~i studiet~in the studio
+Pladserne~the places~fordeles~fordelt~allocated~skolen~the school~ved lodtrækning~by drawing lots
Aftalen~the agreement~underskrives~underskrevet~signed~begge parter~both parties~på kontoret~at the office
+Kagerne~the cakes~sælges~solgt~sold~eleverne~the pupils~i frikvarteret~during the break
Teltet~the tent~rejses~rejst~put up~spejderne~the scouts~ved søen~by the lake
+Træerne~the trees~beskæres~beskåret~pruned~en fagmand~a specialist~om vinteren~in winter
+Pengene~the money~overføres~overført~transferred~banken~the bank~sidst på måneden~at the end of the month
+Fotografierne~the photographs~udstilles~udstillet~exhibited~museet~the museum~i den store sal~in the main hall
Mælken~the milk~hentes~hentet~collected~chaufføren~the driver~på gården~at the farm
+Spørgsmålene~the questions~besvares~besvaret~answered~en rådgiver~an adviser~i telefonen~over the phone
Artiklen~the article~udgives~udgivet~published~en lokal avis~a local newspaper~i september~in September
+Kufferterne~the suitcases~vejes~vejet~weighed~personalet~the staff~ved skranken~at the counter
Skemaet~the timetable~gennemgås~gennemgået~reviewed~klasselæreren~the class teacher~den første dag~on the first day
`,47,9,([raw,en,s,part,pp,agent,ea,extra,ee],i)=>{
  const n=raw.replace('+',''),pl=raw.startsWith('+')&&en!=='the money'
  const [aux,past,perfect]=pl?['are','were','have']:['is','was','has']
  const [prefix,...end]=extra.split(' ')
  const inf=s.slice(0,-1)
  put('passive',i,'s','Brug s-passiv af “'+inf+'”. Slut med “'+extra+'”.',`${n}|${s}|${prefix}|${end.join(' ')}`,`${en} ${aux} ${pp} ${ee}`,`Use the s-passive “${s}” directly after “${n}”. The extra detail comes last.`)
  put('passive',i,'agent',`Sæt “${inf}” i blive-passiv i datid. Nævn ${agent} til sidst.`,`${n}|blev|${part}|af ${agent}`,`${en} ${past} ${pp} by ${ea}`,`“Blev” carries the past tense. Follow it with “${part}”, then introduce the agent with “af”.`)
  const [adv,eng]=pick([['allerede','already'],['lige','just'],['endnu ikke','not yet'],['nu','now'],['endelig','finally'],['også','also']],i)
  put('passive',i,'perfect',`Hvad er der sket med ${lower(n)}? Brug “${adv}” i førnutid.`,`${n}|er|${adv}|blevet|${part}`,`${en} ${perfect} ${eng} been ${pp}`,`Place “${adv}” after the finite verb “er”. The two participles “blevet ${part}” stay together.`)
  const [mod,em,last,el]=pick([['skal','must','inden fredag','by Friday'],['kan','can','i morgen','tomorrow'],['bør','should','snarest muligt','as soon as possible'],['skal','must','senere i dag','later today'],['kan','can','på mandag','on Monday'],['bør','should','inden jul','before Christmas']],i)
  put('passive',i,'modal',`Skriv i passiv. “Man ${mod} ${inf} ${lower(n)} ${last}.”`,`${n}|${mod}|${s}|${last}`,`${en} ${em} be ${pp} ${el}`,`The modal “${mod}” comes before the passive infinitive “${s}”. Finish with “${last}”.`)
 })

 // Reflexive patterns. Two settings per verb keep the complements varied.
 grid(`
melde~meldte~meldt~til løbet~for the race~til aftenskolen~for evening classes~sign up~signed up
glæde~glædede~glædet~til koncerten~to the concert~til besøget~to the visit~look forward~looked forward
øve~øvede~øvet~på sangen~the song~i at tælle på dansk~counting in Danish~practise~practised
skynde~skyndte~skyndt~hjem fra skole~home from school~hen til stationen~to the station~hurry~hurried
sætte~satte~sat~ved vinduet~by the window~på første række~in the front row~sit down~sat down
lægge~lagde~lagt~på sofaen~on the sofa~i skyggen~in the shade~lie down~lain down
koncentrere~koncentrerede~koncentreret~om teksten~on the text~om udtalen~on pronunciation~concentrate~concentrated
forberede~forberedte~forberedt~på samtalen~for the interview~til eksamen~for the exam~prepare~prepared
vænne~vænnede~vænnet~til kulden~to the cold~til de nye arbejdstider~to the new working hours~get used~got used
beslutte~besluttede~besluttet~for den blå model~on the blue model~for et sabbatår~on a gap year~decide~decided
interessere~interesserede~interesseret~for historie~in history~for dansk politik~in Danish politics~take an interest~taken an interest
tage~tog~taget~af gæsterne~of the guests~af opvasken~of the washing-up~take care~taken care
engagere~engagerede~engageret~i foreningen~in the association~i lokalpolitik~in local politics~get involved~got involved
tilmelde~tilmeldte~tilmeldt~via hjemmesiden~on the website~inden fristen~before the deadline~register~registered
flytte~flyttede~flyttet~lidt til venstre~slightly to the left~tættere på scenen~closer to the stage~move~moved
gemme~gemte~gemt~bag gardinet~behind the curtain~under bordet~under the table~hide~hidden
klare~klarede~klaret~uden hjælp~without help~på egen hånd~independently~manage~managed
pynte~pyntede~pyntet~til festen~for the party~til brylluppet~for the wedding~dress up~dressed up
holde~holdt~holdt~til planen~to the plan~til budgettet~to the budget~stick~stuck
stille~stillede~stillet~i kø~in line~ved siden af døren~next to the door~stand~stood
komme~kom~kommet~efter en forkølelse~from a cold~efter rejsen~from the journey~recover~recovered
informere~informerede~informeret~om mulighederne~about the options~om reglerne~about the rules~inform SELF~informed SELF
hygge~hyggede~hygget~med et spil kort~playing cards~med en god bog~with a good book~have a good time~had a good time
bevæge~bevægede~bevæget~mere i hverdagen~more in daily life~i takt med musikken~in time with the music~move~moved
tilslutte~tilsluttede~tilsluttet~forslaget~the proposal~aftalen~the agreement~endorse~endorsed
præsentere~præsenterede~præsenteret~for holdet~to the class~for de nye naboer~to the new neighbours~introduce SELF~introduced SELF
vende~vendte~vendt~mod lyset~towards the light~mod publikum~towards the audience~turn~turned
vaske~vaskede~vasket~i koldt vand~in cold water~inden morgenmaden~before breakfast~wash~washed
skille~skilte~skilt~af med sofaen~of the sofa~af med det gamle tøj~of the old clothes~get rid~got rid
kigge~kiggede~kigget~omkring i byen~around town~omkring i lokalet~around the room~look~looked
opføre~opførte~opført~pænt i bussen~well on the bus~ordentligt i timen~properly in class~behave~behaved
henvende~henvendte~henvendt~til kommunen~the local council~til receptionen~the front desk~contact~contacted
anstrenge~anstrengte~anstrengt~for at komme til tiden~to arrive on time~for at forstå teksten~to understand the text~make an effort~made an effort
trække~trak~trukket~fra konkurrencen~from the competition~fra bestyrelsen~from the board~withdraw~withdrawn
blande~blandede~blandet~i diskussionen~in the discussion~i debatten~in the debate~get involved~got involved
orientere~orienterede~orienteret~på kortet~using the map~i den nye bygning~in the new building~get oriented~got oriented
kede~kedede~kedet~i ferien~during the holidays~på turen~on the trip~get bored~got bored
more~morede~moret~til festen~at the party~i forlystelsesparken~at the amusement park~have fun~had fun
fortabe~fortabte~fortabt~i musikken~in the music~i detaljerne~in the details~lose SELF~lost SELF
beskytte~beskyttede~beskyttet~mod solen~from the sun~mod regnen~from the rain~protect SELF~protected SELF
forholde~forholdt~forholdt~til kritikken~the criticism~til problemet~the problem~deal with~dealt with
se~så~set~godt for~carefully~for i trafikken~in traffic~look out~looked out
sikre~sikrede~sikret~en plads på holdet~a place in the class~en billet til finalen~a ticket to the final~secure~secured
udtrykke~udtrykte~udtrykt~klart på dansk~clearly in Danish~med få ord~in a few words~express SELF~expressed SELF
tilpasse~tilpassede~tilpasset~det nye miljø~to the new environment~den lokale kultur~to the local culture~adapt~adapted
støtte~støttede~støttet~til gelænderet~on the handrail~til en stok~on a walking stick~lean~leaned
fordybe~fordybede~fordybet~i en roman~in a novel~i et nyt emne~in a new subject~immerse SELF~immersed SELF
`,47,9,([v,past,part,a,ea,b,eb,base,perfect],i)=>{
  const pronouns=[['jeg','mig','myself'],['du','dig','yourself'],['vi','os','ourselves'],['han','sig','himself'],['I','jer','yourselves'],['hun','sig','herself'],['de','sig','themselves']]
  const simplePast={lain:'lay',taken:'took',hidden:'hid',withdrawn:'withdrew'}
  const preterite=perfect.split(' ').map(w=>simplePast[w]||w).join(' ')
  for(let k=0;k<4;k++){
   const [s,r,self]=pick(pronouns,i+2*k),p=persons[s]
   const inf=base.replace('SELF',self),pp=perfect.replace('SELF',self),ed=preterite.replace('SELF',self)
   const verb=v==='kigge'?'kigge sig omkring':v==='se'?'se sig for':v+' sig'
   const tip=`“${cap(s)}” takes “${r}”. Learn the whole expression “${v} sig ${k%2?b:a}”.`
   if(k===0){
    const [day,et]=pick(when,i+3)
    put('reflexive',i,'past',`Brug “${verb}” i datid. Begynd med tiden.`,`${day}|${past}|${s}|${r}|${a}`,`${et} ${p} ${ed} ${ea}`,tip+' After an initial time phrase, the verb precedes the subject.')
   }else if(k===1){
    const [m,me]=pick([['skal','must'],['kan','can'],['vil','will'],['bør','should']],i)
    put('reflexive',i,'modal',`Brug “${m}” sammen med “${verb}”.`,`${cap(s)}|${m}|${v}|${r}|${b}`,`${p} ${me} ${inf} ${eb}`,tip+` After “${m}”, keep the infinitive “${v}”.`)
   }else if(k===2){
    const [report,er]=pick(lead,i+2)
    put('reflexive',i,'reported',`Brug “${verb}” efter “ville”.`,`${report}|${s}|ville|${v}|${r}|${a}`,`${er} ${p} would ${inf} ${ea}`,tip+' In the reported clause the subject precedes ville.')
   }else{
    const aux=v==='komme'?'er':'har',have=['han','hun'].includes(s)?'has':'have'
    put('reflexive',i,'perfect',`Sæt “${verb}” i førnutid.`,`${cap(s)}|${aux}|${part}|${r}|${b}`,`${p} ${have} ${pp} ${eb}`,tip+` The pronoun follows “${aux} ${part}”.`)
   }
  }
 })

 // Each pair contrasts subordination with adverb placement in a main clause.
 grid(`
jeg|tager|toget~I take the train~min nabo|kører|i bil~my neighbour drives
nogle elever|trives|i grupper~some pupils thrive in groups~andre|arbejder|bedst alene~others work best alone
Sara|lærer|ved at lytte~Sara learns by listening~Malik|foretrækker|at læse~Malik prefers reading
vi|bor|til leje~we rent our home~mine forældre|ejer|deres hus~my parents own their house
den gamle bus|kørte|hver time~the old bus ran once an hour~den nye|kører|hvert kvarter~the new one runs every fifteen minutes
min bror|dyrker|holdsport~my brother plays team sports~jeg|træner|alene~I train alone
dagen|begyndte|med sol~the day started with sunshine~aftenen|bød|på regn~the evening brought rain
de voksne|vil|se en film~the adults want to watch a film~børnene|vil|spille kort~the children want to play cards
den ene jakke|er|billig~one jacket is cheap~den anden|koster|en formue~the other costs a fortune
vi|får|en fast løn~we earn a fixed salary~de|bliver|betalt per time~they are paid by the hour
nogle|elsker|stærk mad~some people love spicy food~andre|kan|ikke|lide chili~others don’t like chilli
jeg|drikker|kaffen sort~I drink my coffee black~min ven|bruger|mælk og sukker~my friend takes milk and sugar
klassen|ønsker|flere udflugter~the class wants more excursions~læreren|foreslår|flere læsetimer~the teacher suggests more reading lessons
den lokale butik|lukker|klokken seks~the local shop closes at six~supermarkedet|holder|åbent til ti~the supermarket stays open until ten
Maja|har|valgt en erhvervsuddannelse~Maja has chosen vocational training~Oscar|læser|på universitetet~Oscar is at university
lejen|er|steget~the rent has gone up~lønnen|er|faldet~wages have fallen
mange unge|bruger|sociale medier~many young people use social media~min mormor|skriver|stadig|breve~my grandmother still writes letters
vores hund|elsker|vand~our dog loves water~katten|undgår|regnen~the cat avoids the rain
den skriftlige prøve|gik|godt~the written test went well~den mundtlige prøve|var|svær~the oral test was difficult
Peter|laver|aftensmad~Peter makes dinner~Fatima|står|for opvasken~Fatima does the washing-up
den første bog|ender|lykkeligt~the first book ends happily~den anden|har|en trist slutning~the second has a sad ending
parken|er|gratis~the park is free~museet|tager|entré~the museum charges admission
min datter|læser|krimier~my daughter reads crime novels~min søn|samler|på tegneserier~my son collects comics
den lille lejlighed|ligger|centralt~the small flat is centrally located~den store|ligger|uden for byen~the large one is outside town
vi|sparer|op til et hus~we are saving up for a house~vores venner|bruger|pengene på rejser~our friends spend their money on travel
den ene afdeling|har|travlt~one department is busy~den anden|mangler|opgaver~the other has too little work
nogle børn|står|tidligt op~some children get up early~andre|sover|længe~others sleep late
min mor|køber|lokale grøntsager~my mother buys local vegetables~min far|dyrker|sine egne~my father grows his own
tabletten|fylder|lidt i tasken~the tablet takes up little space in the bag~computeren|fylder|det hele~the laptop takes up all the space
vi|betalte|kontant~we paid in cash~de andre|betalte|med kort~the others paid by card
morgenholdet|mødes|på skolen~the morning class meets at school~aftenholdet|mødes|på nettet~the evening class meets online
jeg|skriver|noter i hånden~I write notes by hand~Lise|optager|undervisningen~Lise records the lessons
de nye elever|bor|i nærheden~the new pupils live nearby~de ældre elever|kommer|langvejsfra~the older pupils come from far away
barnevognen|kan|klappes sammen~the pram can be folded up~cykelvognen|fylder|meget~the bike trailer takes up a lot of space
vinteren|var|usædvanligt mild~winter was unusually mild~foråret|blev|meget koldt~spring turned out very cold
toget|afgik|til tiden~the train left on time~færgen|var|forsinket~the ferry was delayed
nogle familier|holder|jul hjemme~some families spend Christmas at home~andre|rejser|sydpå~others travel south
vores skærm|er|gået i stykker~our screen has broken~tastaturet|fungerer|fint~the keyboard works fine
den gamle cykel|vejer|meget~the old bike is heavy~den nye|er|let at løfte~the new one is easy to lift
skolen|tilbyder|gratis frokost~the school offers free lunch~børnehaven|kræver|egen madpakke~the nursery requires a packed lunch from home
Louise|taler|flydende dansk~Louise speaks fluent Danish~jeg|leder|stadig|efter ordene~I’m still searching for the words
bussen|standser|ved hver station~the bus stops at every station~lyntoget|kører|direkte~the express train goes straight through
nogle kolleger|vil|have faste mødetider~some colleagues want fixed starting times~andre|foretrækker|fleksible arbejdstider~others prefer flexible hours
jeg|fandt|et job gennem venner~I found a job through friends~min søster|søgte|via en annonce~my sister applied through an advert
lillebror|har|fået sit eget værelse~my little brother has got his own room~tvillingerne|deler|stadig|et værelse~the twins still share a room
den korte rute|går|gennem byen~the short route goes through town~den lange|følger|kysten~the long one follows the coast
biblioteket|har|åbent om søndagen~the library is open on Sundays~rådhuset|holder|lukket~the town hall is closed
holdet|vandt|på hjemmebane~the team won at home~modstanderne|vandt|på udebane sidste år~the opponents won away last year
omklædningsrummet|er|nyrenoveret~the changing room has been renovated~hallen|trænger|til maling~the sports hall needs painting
prisen på brød|steg|i april~the price of bread rose in April~prisen på mælk|faldt|samme måned~the price of milk fell that month
nogle elever|får|hjælp derhjemme~some pupils get help at home~andre|må|klare sig selv~others have to manage on their own
Anton|valgte|at arbejde deltid~Anton chose to work part-time~Emma|gik|op i tid~Emma increased her working hours
bageren|åbner|før solopgang~the baker opens before sunrise~caféen|åbner|først|ved frokosttid~the café doesn’t open until lunchtime
jeg|sender|en besked~I send a message~min far|ringer|altid|til mig~my father always calls me
vores gamle lærer|gav|lektier hver dag~our former teacher gave homework every day~den nye|giver|kun|lektier om fredagen~the new one only gives homework on Fridays
nogle studerende|låner|bøgerne~some students borrow the books~andre|køber|dem brugt~others buy them second-hand
min veninde|elsker|at flyve~my friend loves flying~jeg|bliver|nervøs i fly~I get nervous on planes
kantinen|bruger|friske råvarer~the canteen uses fresh ingredients~kiosken|sælger|mest|færdigretter~the kiosk mostly sells ready meals
skoene|passer|perfekt~the shoes fit perfectly~jakken|er|for stor~the jacket is too big
den ene gruppe|interviewede|lærerne~one group interviewed the teachers~den anden|spurgte|eleverne~the other asked the pupils
vores naboer|sorterer|alt affald~our neighbours sort all their rubbish~vi|sorterer|kun|glas og papir~we only separate glass and paper
de mindste børn|spiser|tidligt~the youngest children eat early~de store|venter|til klokken tolv~the older ones wait until twelve
skuespilleren|taler|meget hurtigt~the actor speaks very quickly~værten|taler|langsomt og tydeligt~the host speaks slowly and clearly
jeg|har|en gammel telefon~I have an old phone~min bror|skifter|telefon hvert år~my brother changes phones every year
den blå linje|viser|et fald~the blue line shows a decrease~den røde|viser|en stigning~the red one shows an increase
skoven|er|stille~the forest is quiet~stranden|er|fuld af mennesker~the beach is crowded
vi|bygger|selv vores møbler~we build our own furniture~vores venner|bestiller|alt på nettet~our friends order everything online
eleverne|ønsker|kortere skoledage~the pupils want shorter school days~forældrene|ønsker|mere tid til lektier~the parents want more time for homework
musikken|blev|rost af alle~everyone praised the music~maden|fik|dårlige anmeldelser~the food got poor reviews
suppen|smager|af hvidløg~the soup tastes of garlic~saucen|smager|af citron~the sauce tastes of lemon
min kollega|bor|tæt på stationen~my colleague lives near the station~jeg|har|langt til toget~I live a long way from the train station
nogle gæster|tager|mad med~some guests bring food~andre|hjælper|med at rydde op~others help with the clearing up
det første kursus|varede|to dage~the first course lasted two days~det næste|varer|en hel måned~the next lasts a whole month
min chef|rejser|meget~my manager travels a lot~jeg|bliver|på kontoret~I stay at the office
børnene|fik|fri klokken to~the children finished at two~lærerne|blev|til klokken fem~the teachers stayed until five
den unge mand|sagde|ja med det samme~the young man said yes straight away~hans ven|bad|om betænkningstid~his friend asked for time to think
nogle foreninger|lever|af medlemsbidrag~some associations rely on membership fees~andre|får|støtte fra kommunen~others get funding from the council
den ene løsning|sparer|tid~one solution saves time~den anden|sparer|penge~the other saves money
vi|kunne|høre musikken~we could hear the music~de andre|kunne|ikke|høre noget~the others couldn’t hear anything
den lokale avis|skriver|om kvarteret~the local paper covers the neighbourhood~landsavisen|dækker|hele landet~the national paper covers the whole country
hundene|må|løbe frit her~dogs can run free here~de|skal|være i snor i parken~they must be on a lead in the park
nogle kursister|bruger|en ordbog~some learners use a dictionary~andre|gætter|ud fra sammenhængen~others guess from the context
vi|valgte|den billigste billet~we chose the cheapest ticket~de|valgte|den hurtigste forbindelse~they chose the fastest connection
det danske kontor|voksede|sidste år~the Danish office grew last year~det svenske|mistede|tre ansatte~the Swedish office lost three employees
oldemor|voksede|op på landet~great-grandmother grew up in the countryside~jeg|voksede|op i byen~I grew up in the city
jeg|kan|huske navnene~I can remember the names~min ven|kan|kun|huske ansigterne~my friend can only remember the faces
de fleste|gik|hjem efter mødet~most people went home after the meeting~vi|blev|lidt længere~we stayed a little longer
hun|sælger|sit gamle tøj~she sells her old clothes~han|giver|sit væk~he gives his away
det ene vindue|vender|mod syd~one window faces south~det andet|vender|mod gården~the other faces the courtyard
min søn|laver|lektier om morgenen~my son does his homework in the morning~jeg|arbejder|bedst om aftenen~I work best in the evening
nogle kommuner|har|gode cykelstier~some municipalities have good cycle paths~andre|mangler|sikre ruter~others lack safe routes
den gamle maskine|brugte|meget strøm~the old machine used a lot of electricity~den nye|bruger|meget mindre~the new one uses much less
vi|taler|italiensk derhjemme~we speak Italian at home~børnene|taler|dansk i skolen~the children speak Danish at school
du|kan|vælge frit~you can choose freely~jeg|skal|følge planen~I have to follow the plan
`,94,4,([aa,ea,bb,eb],i)=>{
  const [a,v,r]=aa.split('|'), [b,w,...tail]=bb.split('|')
  const mainA=cap(aa.replaceAll('|',' ')),mainB=cap(bb.replaceAll('|',' '))
  const rest=tail.length===2?[b,tail[0],w,tail[1]]:[b,w,...tail]
  const cue=pick(['Sammenlign de to forhold.','Vis forskellen.','Gør kontrasten tydelig.','Forbind de to udsagn.'],i)
  const tip=`“Hvorimod” introduces a subordinate clause. Begin it with “${b}”${tail.length===2?', then put “'+tail[0]+'”':''} before “${w}”.`
  put('contrast',i,'whereas',`${cue} Brug “hvorimod” med “${b}” og “${w}”.`,`${mainA}, hvorimod|${rest.join('|')}`,`${ea}, whereas ${eb}`,tip)
  // Keep the antecedent before references such as "den anden" or "samme måned".
  const forward=/^(den |det |de |andre$|hans |han$|de$)/.test(b)||bb.includes('samme måned')
  const [fixed,subject,verb,predicate,english]=forward
   ?[mainA,b,w,tail.join(' '),ea]:[mainB,a,v,r,eb]
  const second=forward?eb:ea
  if(i%2){
   put('contrast',i,'initial',`Begynd næste sætning med “Derimod”. Hvor skal “${verb}” stå i sætningen om “${subject}”?`,`${fixed}.|Derimod|${verb}|${subject}|${predicate}`,`${english}. By contrast, ${second}`,`“Derimod” occupies the first position, so “${verb}” must come before “${subject}”.`)
  }else{
   put('contrast',i,'middle',`Sæt “derimod” efter “${verb}” i sætningen om “${subject}”.`,`${fixed}. ${cap(subject)}|${verb}|derimod|${predicate}`,`${english}. On the other hand, ${second}`,`With “${cap(subject)}” first, put “${verb}” second and the contrasting adverb “derimod” immediately after it.`)
  }
 })

 // Direct and reported questions, plus a second action in the same context.
 const asking=[['Jeg vil gerne vide,','I’d like to know'],['Vi undersøger,','we are finding out'],['Hun spørger,','she asks'],['Han ved ikke,','he doesn’t know'],['Fortæl mig,','tell me'],['Ingen ved,','nobody knows'],['Jeg kan ikke huske,','I can’t remember'],['De spørger,','they ask']]
 const clauses=[
  ['Vi er glade for, at','we’re glad that','endelig','can finally'],
  ['Det er ærgerligt, at','it’s a shame that','ikke','can’t'],
  ['Det er vigtigt, at','it’s important that','også','can also'],
  ['Det undrer mig, at','it surprises me that','stadig ikke','still can’t'],
  ['Hun smiler, fordi','she smiles because','nu','can now'],
  ['Jeg er lettet over, at','I’m relieved that','alligevel','can'],
  ['Det er et problem, at','it’s a problem that','endnu ikke','can’t yet'],
  ['Vi håber, at','we hope that','snart','will soon be able to']
 ]
 grid(`
hvor~hun~bor~nu~where~she~lives now~does she live now~finde en bolig~find a home
hvornår~toget~kører~igen~when~the train~runs again~will the train run again~køre over broen~cross the bridge
hvorfor~han~skifter~job~why~he~is changing jobs~is he changing jobs~arbejde hjemme~work from home
hvordan~vi~betaler~for turen~how~we~pay for the trip~do we pay for the trip~få rabat~get a discount
hvem~du~ringer~til~who~you~are calling~are you calling~få fat i lægen~reach the doctor
hvad~børnene~laver~i ferien~what~the children~are doing during the holidays~are the children doing during the holidays~komme på lejr~go to camp
hvor længe~kurset~varer~denne gang~how long~the course~lasts this time~does the course last this time~fortsætte efter jul~continue after Christmas
hvor tit~I~træner~sammen~how often~you~train together~do you train together~bruge hallen~use the sports hall
hvornår~butikken~lukker~i dag~when~the shop~closes today~does the shop close today~levere varerne~deliver the goods
hvor~eleverne~spiser~frokost~where~the pupils~eat lunch~do the pupils eat lunch~bestille varm mad~order a hot meal
hvorfor~Sara~læser~om natten~why~Sara~reads at night~does Sara read at night~låne lydbøger~borrow audiobooks
hvordan~du~kommer~på arbejde~how~you~get to work~do you get to work~tage metroen~take the metro
hvilken bus~vi~tager~hjem~which bus~we~take home~do we take home~købe billetter her~buy tickets here
hvor meget~han~tjener~om måneden~how much~he~earns a month~does he earn a month~betale sin husleje~pay his rent
hvor mange timer~hun~arbejder~om ugen~how many hours~she~works each week~does she work each week~gå ned i tid~reduce her hours
hvornår~lægen~kommer~tilbage~when~the doctor~is coming back~is the doctor coming back~tage nye patienter~take new patients
hvor~de~holder~festen~where~they~are holding the party~are they holding the party~låne gården~use the courtyard
hvad~du~synes~om forslaget~what~you~think of the proposal~do you think of the proposal~stemme om det~vote on it
hvorfor~læreren~flytter~prøven~why~the teacher~is rescheduling the test~is the teacher rescheduling the test~booke et større lokale~book a larger room
hvordan~man~åbner~lågen~how~one~opens the gate~do you open the gate~komme ind uden nøgle~get in without a key
hvad tid~færgen~sejler~på lørdag~what time~the ferry~sails on Saturday~does the ferry sail on Saturday~tage biler med~carry cars
hvilket sprog~de~taler~derhjemme~which language~they~speak at home~do they speak at home~forstå hinanden~understand each other
hvor tit~din søster~besøger~dig~how often~your sister~visits you~does your sister visit you~blive natten over~stay overnight
hvor længe~vi~venter~på svar~how long~we~have to wait for a reply~do we have to wait for a reply~følge sagen online~track the case online
hvem~han~deler~kontor med~who~he~shares an office with~does he share an office with~få sit eget skrivebord~get his own desk
hvorfor~biblioteket~lukker~tidligt~why~the library~closes early~does the library close early~holde åbent om søndagen~open on Sundays
hvordan~de~fordeler~opgaverne~how~they~divide the tasks~do they divide the tasks~hjælpe hinanden~help each other
hvad~I~ønsker~jer~what~you~would like~would you like~vælge frit~choose freely
hvornår~vi~får~karakterer~when~we~get our grades~do we get our grades~se resultaterne~see the results
hvor~hun~køber~sit tøj~where~she~buys her clothes~does she buy her clothes~bytte kjolen~exchange the dress
hvorfor~du~sælger~din cykel~why~you~are selling your bike~are you selling your bike~få den repareret~get it repaired
hvordan~skolen~måler~trivsel~how~the school~measures well-being~does the school measure well-being~tilbyde støtte~offer support
hvor mange~klubben~sender~til finalen~how many people~the club~is sending to the final~is the club sending to the final~betale for rejsen~pay for the trip
hvilket fag~han~vælger~næste år~which subject~he~is choosing next year~is he choosing next year~læse fysik~study physics
hvem~vi~inviterer~med~who~we~are inviting along~are we inviting along~tage børnene med~bring the children
hvornår~pakken~kommer~frem~when~the parcel~will arrive~will the parcel arrive~afleveres i butikken~be dropped off at the shop
hvor~I~parkerer~bilen~where~you~park the car~do you park the car~holde i gården~park in the courtyard
hvordan~hun~lærer~nye ord~how~she~learns new words~does she learn new words~læse avisen~read the newspaper
hvorfor~de~flytter~til Odense~why~they~are moving to Odense~are they moving to Odense~bo tæt på familien~live close to their family
hvad~han~spiser~til morgenmad~what~he~eats for breakfast~does he eat for breakfast~spise sammen med os~eat with us
hvor meget~kommunen~bruger~på kultur~how much~the council~spends on culture~does the council spend on culture~støtte museet~support the museum
hvad tid~du~henter~børnene~what time~you~pick up the children~do you pick up the children~nå hjem før aftensmaden~get home before dinner
hvor ofte~holdet~spiller~på hjemmebane~how often~the team~plays at home~does the team play at home~træne på græs~train on grass
hvor~vi~afleverer~nøglerne~where~we~hand in the keys~do we hand in the keys~låse døren~lock the door
hvornår~museet~viser~filmen~when~the museum~is showing the film~is the museum showing the film~vise danske undertekster~show Danish subtitles
hvor længe~hun~bliver~i Italien~how long~she~is staying in Italy~is she staying in Italy~besøge sin bedstemor~visit her grandmother
hvordan~I~holder~kontakten~how~you~stay in touch~do you stay in touch~mødes hver uge~meet every week
hvilke bøger~de~bruger~i klassen~which books~they~use in class~do they use in class~få materialet digitalt~get the material digitally
`,48,10,([wh,s,v,obj,ew,p,ind,direct,act,en],i)=>{
  const [intro,ei]=pick(asking,i),[report,er]=pick(asking,i+3)
  const [start,es,adv,em]=pick(clauses,i)
  const plain=`${cap(wh)} ${v} ${s} ${obj}?`
  put('questions',i,'direct',`Stil spørgsmålet direkte. “${intro} ${wh} ${s} ${v} ${obj}.”`,`${cap(wh)}|${v}|${s}|${obj}`,`${ew} ${direct}`,`In a direct question “${v}” precedes “${s}”. Treat “${wh}” as one question phrase.`,'?')
  put('questions',i,'indirect',`Gør spørgsmålet indirekte. “${plain}”`,`${intro}|${wh}|${s}|${v} ${obj}`,`${ei} ${ew} ${p} ${ind}`,`Keep “${wh}” and switch to subject before verb in “${s} ${v}”.`)
  put('questions',i,'whether',`Gengiv spørgsmålet “Kan ${s} ${act}?” med “om”.`,`${report}|om|${s}|kan|${act}`,`${er} whether ${p} can ${en}`,`“Om” introduces a reported yes/no question. The order after it is “${s} kan”.`)
  put('questions',i,'adverb',`Indsæt “${adv}” i ledsætningen “${s} kan ${act}”.`,`${start}|${s}|${adv}|kan|${act}`,`${es} ${p} ${em} ${en}${adv==='alligevel'?' after all':''}`,`After “${start.split(' ').at(-1)}” the subject comes first, then “${adv}”, then “kan”.`)
 })

 // Tense families. The two complements of a verb refer to different tasks.
 grid(`
jeg~skrive~skrev~skrevet~write~wrote~written~en klage~a complaint~et fødselsdagskort~a birthday card
vi~se~så~set~see~saw~seen~en udstilling~an exhibition~den nye film~the new film
hun~købe~købte~købt~buy~bought~bought~et par støvler~a pair of boots~en brugt sofa~a second-hand sofa
han~læse~læste~læst~read~read~read~en artikel~an article~hele rapporten~the whole report
de~finde~fandt~fundet~find~found~found~en genvej~a shortcut~en ny bolig~a new home
du~tage~tog~taget~take~took~taken~et billede~a photograph~en kort pause~a short break
I~lave~lavede~lavet~make~made~made~en aftale~an appointment~en madplan~a meal plan
jeg~besøge~besøgte~besøgt~visit~visited~visited~min tante~my aunt~en gammel ven~an old friend
vi~sende~sendte~sendt~send~sent~sent~en invitation~an invitation~pakken~the parcel
han~betale~betalte~betalt~pay~paid~paid~regningen~the bill~sit kontingent~his membership fee
hun~skifte~skiftede~skiftet~change~changed~changed~læge~doctors~sin kode~her code
de~spise~spiste~spist~eat~ate~eaten~på en café~at a café~sammen med familien~with the family
vi~drikke~drak~drukket~drink~drank~drunk~te på altanen~tea on the balcony~et glas vand~a glass of water
jeg~holde~holdt~holdt~hold~held~held~en konference~a conference~et møde~a meeting
du~bestille~bestilte~bestilt~book~booked~booked~et værelse~a room~en tid hos tandlægen~a dental appointment
hun~lære~lærte~lært~learn~learnt~learnt~at svømme~to swim~en ny sang~a new song
I~aflevere~afleverede~afleveret~hand in~handed in~handed in~jeres opgave~your assignment~nøglerne~the keys
han~ringe~ringede~ringet~call~called~called~til sin bror~his brother~til værkstedet~the repair shop
de~åbne~åbnede~åbnet~open~opened~opened~en ny butik~a new shop~en konto~an account
vi~bygge~byggede~bygget~build~built~built~en hule~a den~et skur~a shed
jeg~vælge~valgte~valgt~choose~chose~chosen~et valgfag~an elective~en uddannelse~a study programme
hun~møde~mødte~mødt~meet~met~met~sin nye chef~her new manager~resten af holdet~the rest of the team
han~lære~lærte~lært~learn~learnt~learnt~fem nye ord~five new words~at spille skak~to play chess
du~prøve~prøvede~prøvet~try~tried~tried~en ny opskrift~a new recipe~at stå på ski~skiing
I~få~fik~fået~get~got~got~en god idé~a good idea~svar fra kommunen~a reply from the council
de~vaske~vaskede~vasket~wash~washed~washed~alt tøjet~all the clothes~bilen~the car
vi~spille~spillede~spillet~play~played~played~badminton~badminton~en vigtig kamp~an important match
jeg~undersøge~undersøgte~undersøgt~check~checked~checked~priserne~the prices~mulighederne~the options
hun~male~malede~malet~paint~painted~painted~et portræt~a portrait~sin stue~her living room
han~hente~hentede~hentet~collect~collected~collected~sin datter~his daughter~en cykel~a bicycle
vi~sælge~solgte~solgt~sell~sold~sold~den gamle bil~the old car~vores lejlighed~our flat
jeg~sove~sov~sovet~sleep~slept~slept~i et telt~in a tent~hos min søster~at my sister’s place
de~hjælpe~hjalp~hjulpet~help~helped~helped~en turist~a tourist~deres nabo~their neighbour
du~tale~talte~talt~speak~spoke~spoken~med skolelederen~to the head teacher~med en rådgiver~to an adviser
hun~pakke~pakkede~pakket~pack~packed~packed~sin kuffert~her suitcase~en taske til turen~a bag for the trip
han~glemme~glemte~glemt~forget~forgot~forgotten~sin madpakke~his packed lunch~sin aftale~his appointment
I~besvare~besvarede~besvaret~answer~answered~answered~alle spørgsmålene~all the questions~den sidste mail~the last email
jeg~bage~bagte~bagt~bake~baked~baked~en æblekage~an apple cake~boller til klassen~bread rolls for the class
vi~arbejde~arbejdede~arbejdet~work~worked~worked~på biblioteket~at the library~i kantinen~in the canteen
hun~låne~lånte~lånt~borrow~borrowed~borrowed~en paraply~an umbrella~en trailer~a trailer
de~vinde~vandt~vundet~win~won~won~en præmie~a prize~finalen~the final
jeg~dele~delte~delt~share~shared~shared~et billede~a photo~mine noter~my notes
han~fortælle~fortalte~fortalt~tell~told~told~en sjov historie~a funny story~sandheden~the truth
vi~lytte~lyttede~lyttet~listen~listened~listened~til radioen~to the radio~til interviewet~to the interview
du~reparere~reparerede~repareret~repair~repaired~repaired~en gammel stol~an old chair~opvaskemaskinen~the dishwasher
hun~forberede~forberedte~forberedt~prepare~prepared~prepared~sin fremlæggelse~her presentation~et oplæg~a talk
I~rydde~ryddede~ryddet~clear~cleared~cleared~bordet~the table~hele garagen~the whole garage
de~diskutere~diskuterede~diskuteret~discuss~discussed~discussed~forslaget~the proposal~de nye regler~the new rules
`,48,11,([s,inf,v,part,base,past,pp,a,ea,b,eb],i)=>{
  const p=persons[s],aux=['han','hun'].includes(s)?'has':'have'
  const [day,et]=pick(when,i+5)
  put('time',i,'past',`Brug “${inf} ${a}” i datid. Begynd med tiden.`,`${day}|${v}|${s}|${a}`,`${et} ${p} ${past} ${ea}`,`A completed event at a definite past time takes the simple past “${v}”. The opening phrase triggers inversion.`)
  const [adv,e]=pick([['lige','just'],['allerede','already'],['også','also'],['endnu ikke','not yet'],['for nylig','recently'],['endelig','finally']],i)
  put('time',i,'perfect',`Brug “${inf} ${b}” i førnutid med “${adv}”.`,`${cap(s)}|har|${adv}|${part}|${b}`,`${p} ${aux} ${e} ${pp} ${eb}`,`“Har” carries the tense. Put “${adv}” before the participle “${part}”.`)
  const [before,ebefore]=pick([['Da mødet begyndte,','when the meeting began,'],['Da telefonen ringede,','when the phone rang,'],['Inden pausen','before the break,'],['Da det blev mørkt,','when it got dark,'],['På det tidspunkt','by then,'],['Da du spurgte,','when you asked,'],['Da klokken blev otte,','by eight o’clock,'],['Da vi talte sammen,','when we spoke,']],i)
  const [ad,ead]=pick([['allerede','already'],['endnu ikke','not yet'],['lige','just']],i)
  put('time',i,'pastPerfect',`Brug førdatid og “${ad}”. “${cap(s)} ${v} ${a}.”`,`${before}|havde|${s}|${ad}|${part}|${a}`,`${ebefore} ${p} had ${ead} ${pp} ${ea}`,`The earlier action takes “havde” and “${part}”. After the opening time phrase put “havde” before “${s}”.`)
  const [tom,etom]=pick([['I morgen','tomorrow'],['På lørdag','on Saturday'],['Næste måned','next month'],['Om en uge','in a week'],['Senere i dag','later today'],['I næste uge','next week']],i)
  if(i%4===0&&inf!=='få'){
   put('time',i,'plan',`Brug “planlægger” og “${inf} ${b}”.`,`${cap(s)}|planlægger|at|${inf} ${b}`,`${p} ${aux==='has'?'plans':'plan'} to ${base} ${eb}`,`“Planlægger” is the finite verb. Use “at” before “${inf}” to describe the plan.`)
  }else if(i%4===1){
   put('time',i,'reported',`Gengiv planen i datid. “${cap(s)} skal ${inf} ${b}.”`,`${cap(s)} fortalte, at|${s}|skulle|${inf}|${b}`,`${p} said ${p} would ${base} ${eb}`,`A plan reported in the past uses “skulle”. Put the subject before “skulle” and use “${inf}” without “at”.`)
  }else if(i%4===2){
   put('time',i,'future',`Hvornår skal ${s} ${inf} ${b}? Begynd med tiden.`,`${tom}|skal|${s}|${inf}|${b}`,`${etom} ${p} ${p==='I'?'am':aux==='has'?'is':'are'} going to ${base} ${eb}`,`Put “skal” immediately after the time expression. The infinitive “${inf}” follows the subject.`)
  }else{
   const negative=inf==='glemme'
   put('time',i,'habit',negative?'Brug “må ikke”.':`Beskriv en gammel vane med “plejede” og “${inf} ${b}”.`,negative?`${cap(s)}|må|ikke|${inf}|${b}`:`${cap(s)}|plejede|at|${inf} ${b}`,`${p} ${negative?'must not':'used to'} ${base} ${eb}`,negative?'Put “ikke” directly after “må”.':`“Plejede at” describes a past habit. Use the infinitive “${inf}” after “at”.`)
  }
 })

 const linkedComparisons={
  hus:['huset','desto mere|koster|det at varme det op','the house','the more it costs to heat'],
  værelse:['værelset','desto bedre|kan|jeg|læse','the room','the easier it is for me to read'],
  bog:['bogen','desto hurtigere|læser|jeg|den','the book','the faster I read it'],
  computer:['computeren','desto mindre tid|bruger|vi på at vente','the computer','the less time we spend waiting'],
  opgave:['opgaven','desto mere hjælp|har|eleverne brug for','the assignment','the more help the pupils need'],
  ur:['uret','desto mere|er|det værd','the watch','the more it is worth'],
  stol:['stolen','desto længere|kan|jeg|sidde stille','the chair','the longer I can sit still'],
  gebyr:['gebyret','desto flere penge|sparer|vi','the fee','the more money we save'],
  tæppe:['tæppet','desto bedre|holder|det på varmen','the blanket','the better it keeps the heat in'],
  plan:['planen','desto lettere|er|den at følge','the plan','the easier it is to follow'],
  suppe:['suppen','desto mere vand|drikker|han','the soup','the more water he drinks'],
  foto:['fotoet','desto flere detaljer|kan|vi se','the photo','the more details we can see'],
  besked:['beskeden','desto færre spørgsmål|får|vi','the message','the fewer questions we get'],
  historie:['historien','desto mere|griner|børnene','the story','the more the children laugh'],
  rute:['ruten','desto flere pauser|tager|vi','the route','the more breaks we take'],
  argument:['argumentet','desto flere|skifter|mening','the argument','the more people change their minds']
 }
 // Article, singular noun, agreed adjective, comparative, definite superlative,
 // followed by a second plural context and the four English equivalents.
 grid(`
en~cykel~billig~billigere~billigste~cykler~billige~bike~cheap~cheaper~cheapest~bikes
et~hus~stort~større~største~lejligheder~store~house~large~larger~largest~flats
en~taske~lille~mindre~mindste~kufferter~små~bag~small~smaller~smallest~suitcases
et~værelse~lyst~lysere~lyseste~kontorer~lyse~room~bright~brighter~brightest~offices
en~jakke~varm~varmere~varmeste~trøjer~varme~jacket~warm~warmer~warmest~jumpers
et~bord~langt~længere~længste~bænke~lange~table~long~longer~longest~benches
en~bog~spændende~mere spændende~mest spændende~film~spændende~book~exciting~more exciting~most exciting~films
et~kursus~kort~kortere~korteste~pauser~korte~course~short~shorter~shortest~breaks
en~computer~hurtig~hurtigere~hurtigste~tog~hurtige~computer~fast~faster~fastest~trains
et~kvarter~roligt~roligere~roligste~gader~rolige~neighbourhood~quiet~quieter~quietest~streets
en~opgave~svær~sværere~sværeste~prøver~svære~assignment~difficult~more difficult~most difficult~tests
et~spørgsmål~let~lettere~letteste~øvelser~lette~question~easy~easier~easiest~exercises
en~bil~ny~nyere~nyeste~modeller~nye~car~new~newer~newest~models
et~ur~gammelt~ældre~ældste~bygninger~gamle~watch~old~older~oldest~buildings
en~løsning~god~bedre~bedste~forslag~gode~solution~good~better~best~suggestions
et~hotel~dyrt~dyrere~dyreste~rejser~dyre~hotel~expensive~more expensive~most expensive~trips
en~stol~behagelig~mere behagelig~mest behagelige~senge~behagelige~chair~comfortable~more comfortable~most comfortable~beds
et~måltid~sundt~sundere~sundeste~madpakker~sunde~meal~healthy~healthier~healthiest~packed lunches
en~vej~bred~bredere~bredeste~stier~brede~road~wide~wider~widest~paths
et~billede~smukt~smukkere~smukkeste~blomster~smukke~picture~beautiful~more beautiful~most beautiful~flowers
en~reol~høj~højere~højeste~træer~høje~bookcase~tall~taller~tallest~trees
et~gebyr~lavt~lavere~laveste~priser~lave~fee~low~lower~lowest~prices
en~sofa~blød~blødere~blødeste~puder~bløde~sofa~soft~softer~softest~cushions
et~tæppe~tykt~tykkere~tykkeste~sokker~tykke~blanket~thick~thicker~thickest~socks
en~sti~smal~smallere~smalleste~veje~smalle~path~narrow~narrower~narrowest~roads
et~svar~præcist~mere præcist~mest præcise~beskrivelser~præcise~answer~precise~more precise~most precise~descriptions
en~artikel~interessant~mere interessant~mest interessante~interviews~interessante~article~interesting~more interesting~most interesting~interviews
et~job~fleksibelt~mere fleksibelt~mest fleksible~arbejdstider~fleksible~job~flexible~more flexible~most flexible~working hours
en~plan~enkel~enklere~enkleste~regler~enkle~plan~simple~simpler~simplest~rules
et~skab~tungt~tungere~tungeste~kasser~tunge~cupboard~heavy~heavier~heaviest~boxes
en~suppe~stærk~stærkere~stærkeste~retter~stærke~soup~spicy~spicier~spiciest~dishes
et~æble~sødt~sødere~sødeste~pærer~søde~apple~sweet~sweeter~sweetest~pears
en~have~grøn~grønnere~grønneste~parker~grønne~garden~green~greener~greenest~parks
et~foto~skarpt~skarpere~skarpeste~billeder~skarpe~photo~sharp~sharper~sharpest~pictures
en~opskrift~nem~nemmere~nemmeste~opgaver~nemme~recipe~easy~easier~easiest~tasks
et~værktøj~praktisk~mere praktisk~mest praktiske~tasker~praktiske~tool~practical~more practical~most practical~bags
en~skærm~mørk~mørkere~mørkeste~farver~mørke~screen~dark~darker~darkest~colours
et~område~sikkert~sikrere~sikreste~cykelstier~sikre~area~safe~safer~safest~cycle paths
en~besked~tydelig~tydeligere~tydeligste~skilte~tydelige~message~clear~clearer~clearest~signs
et~eksempel~vigtigt~vigtigere~vigtigste~emner~vigtige~example~important~more important~most important~topics
en~historie~sjov~sjovere~sjoveste~vittigheder~sjove~story~funny~funnier~funniest~jokes
et~lokale~rummeligt~mere rummeligt~mest rummelige~biler~rummelige~room~spacious~more spacious~most spacious~cars
en~model~populær~mere populær~mest populære~aktiviteter~populære~model~popular~more popular~most popular~activities
et~forslag~realistisk~mere realistisk~mest realistiske~mål~realistiske~proposal~realistic~more realistic~most realistic~goals
en~rute~stejl~stejlere~stejleste~bakker~stejle~route~steep~steeper~steepest~hills
et~argument~overbevisende~mere overbevisende~mest overbevisende~forklaringer~overbevisende~argument~convincing~more convincing~most convincing~explanations
en~aftale~klar~klarere~klareste~aftaler~klare~agreement~clear~clearer~clearest~agreements
et~mønster~moderne~mere moderne~mest moderne~design~moderne~pattern~modern~more modern~most modern~designs
`,48,12,([art,n,adj,comp,sup,plural,many,english,e,ec,es,ep],i)=>{
  const neuter=art==='et',def=neuter?'det':'den',mine=neuter?'mit':'min',yours=neuter?'dit':'din'
  const an=/^[aeiou]/.test(e)?'an':'a'
  const [intro,ei]=pick([['Vi fandt','we found'],['Hun leder efter','she is looking for'],['Jeg beskrev','I described'],['Han viste os','he showed us'],['De havde brug for','they needed'],['Vi talte om','we talked about'],['Jeg så','I saw'],['Vi fik','we got']],i)
  const [leadIn,el]=pick([['Det er','that is'],['Jeg valgte','I chose'],['Vi så','we saw'],['De viste mig','they showed me'],['Hun fandt','she found'],['Han beskrev','he described']],i)
  put('comparison',i,'agreement','Sæt kendeord og tillægsord foran “'+n+'”.',`${intro}|${art}|${adj}|${n}`,`${ei} ${an} ${e} ${english}`,`“${n}” is an ${art}-word. Put the agreeing adjective “${adj}” between “${art}” and the noun.`)
  put('comparison',i,'comparative',`Sammenlign “${mine} ${n}” med “${yours}”. Brug “end”.`,`${cap(mine)} ${n}|er|${comp}|end|${yours}`,`my ${english} is ${ec} than yours`,`The comparative “${comp}” pairs with “end”. The final “${yours}” stands for “${yours} ${n}”.`)
  put('comparison',i,'superlative',`Brug “${adj}” i højeste grad foran “${n}”.`,`${leadIn}|${def}|${sup}|${n}`,`${el} the ${es} ${english}`,`Use “${def}” with “${n}”. Put the definite superlative “${sup}” before the noun.`)
  if(linkedComparisons[n]){
   const [noun,tiles,subject,result]=linkedComparisons[n]
   put('comparison',i,'linked',`Hvad sker der, når ${noun} bliver ${comp}? Brug “jo … desto …”.`,`Jo ${comp} ${noun} er,|${tiles}`,`the ${ec} ${subject} is, ${result}`,`“Jo” and “desto” link two changes. Put the finite verb “${tiles.split('|')[1]}” just after “${tiles.split('|')[0]}”.`)
   return
  }
  const [how,howEn]=pick([['lige så','just as'],['næsten lige så','almost as'],['ikke så','not as']],i)
  put('comparison',i,'equality',`Sammenlign to grupper. Brug “${how} ${many} …”.`,`Disse ${plural}|er|${how}|${many}|som de andre`,`these ${ep} are ${howEn} ${e} as the others`,`With plural “${plural}”, use “${many}”. The comparison runs “${how} ${many} som”.`)
 })
 return out
})()
