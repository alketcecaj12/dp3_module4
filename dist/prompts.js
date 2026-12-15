// Original DU3 practice. The array order is part of the saved question IDs.
export const prompts = [
  {
    "id": "mail-class",
    "form": "Email",
    "name": "Mit nye danskkursus",
    "person": "Maja",
    "body": "Hej! Jeg overvejer at gå til dansk om aftenen ligesom dig. Jeg er dog lidt bekymret for, om jeg kan nå det hele efter arbejde. Kan vi mødes i weekenden?\nKh Maja",
    "questions": [
      "Hvordan foregår en typisk undervisningstime?",
      "Hvad er det sværeste, og hvordan øver du dig?",
      "Hvornår og hvor kan vi mødes i weekenden?"
    ],
    "sample": "Hej Maja\n\nHvor er det dejligt at høre fra dig! Jeg kan godt forstå, at du er i tvivl om aftenholdet. Det var jeg også, før jeg begyndte.\n\nVi starter som regel med at tale om en tekst, som vi har læst hjemme. Bagefter arbejder vi i små grupper. I går skulle vi for eksempel diskutere, om elever må bruge mobilen i skolen.\n\nDet sværeste for mig er at forstå folk, når de taler hurtigt. Derfor hører jeg en kort dansk podcast på vej til arbejde. Jeg lytter til det samme afsnit to gange og prøver derefter at fortælle min kollega, hvad det handlede om.\n\nJeg vil meget gerne mødes på lørdag. Skal vi sige klokken ti på caféen ved stationen? Så kan jeg tage min bog med og vise dig nogle af opgaverne.\n\nMange hilsner\nEmil",
    "tip": "Notice the order after Derfor and the shift to an indirect question after fortælle. The meeting has both a time and a place."
  },
  {
    "id": "mail-work",
    "form": "Email",
    "name": "Den første arbejdsuge",
    "person": "Jonas",
    "body": "Hej med dig! Hvordan er det at være startet på et nyt arbejde? Jeg er også nysgerrig efter at høre om dine kolleger. Skal vi tage på en tur sammen snart?\nKh Jonas",
    "questions": [
      "Hvordan gik din første uge?",
      "Fortæl om noget, en kollega gjorde for dig.",
      "Hvad skal vi lave sammen, og hvornår passer det dig?"
    ],
    "sample": "Kære Jonas\n\nTak for din mail. Jeg har faktisk tænkt på dig flere gange i denne uge, fordi mit nye kontor ligger lige ved siden af din gamle skole.\n\nDen første dag var jeg ret nervøs. Jeg kendte ingen, og jeg kunne ikke finde det lokale, hvor vi skulle mødes. Heldigvis kom en af mine nye kolleger forbi og viste mig vej. Hun inviterede mig også med til frokost og fortalte mig lidt om de andre i gruppen. Det gjorde resten af ugen meget lettere.\n\nJeg har virkelig lyst til at komme lidt ud efter en hel uge foran skærmen. Har du tid på søndag? Vi kunne tage toget til skoven ved nitiden og gå en lang tur. Hvis du tager kaffe med, sørger jeg for brød og ost. Ring gerne i morgen, så vi kan aftale detaljerne.\n\nVi ses\nNina",
    "tip": "A concrete incident answers the question about colleagues. After Hvis du tager kaffe med, the main verb sørger precedes jeg."
  },
  {
    "id": "mail-trip",
    "form": "Email",
    "name": "Besøg fra en ven",
    "person": "Sara",
    "body": "Hej! Jeg glæder mig til at besøge dig i Danmark næste måned. Jeg kommer fredag aften og rejser søndag efter frokost. Jeg vil gerne opleve din hverdag.\nHilsen Sara",
    "questions": [
      "Hvad kan du bedst lide ved at bo i Danmark?",
      "Hvad savner du fra dit hjemland?",
      "Hvad vil du foreslå, at vi laver, mens jeg er hos dig?"
    ],
    "sample": "Hej Sara\n\nJeg glæder mig også til at se dig! Det bliver hyggeligt at have dig på besøg, selvom vi kun har en enkelt hel dag sammen i den weekend.\n\nDet bedste ved at bo her er, at jeg kan klare det meste på cykel. Jeg cykler både til arbejde og til sprogskole, og på vejen hjem køber jeg ind. Når du kommer, kan du låne min nabos cykel.\n\nJeg savner især de lange frokoster med min familie i Italien. Derhjemme kom der næsten altid gæster om søndagen, og alle hjalp til i køkkenet.\n\nFredag aften kan vi bare spise hjemme. Lørdag vil jeg vise dig markedet og den lille havn, hvor jeg tit går tur. Søndag kunne vi lave en tidlig frokost sammen, så du har god tid til at nå toget bagefter.\n\nKærlig hilsen\nLuca",
    "tip": "The itinerary respects the arrival and departure in the prompt. Både … og links two destinations and især identifies the main thing the writer misses."
  },
  {
    "id": "mail-food",
    "form": "Email",
    "name": "Fælles aftensmad",
    "person": "Selma",
    "body": "Hej! På torsdag kommer der otte gæster til middag hos mig. To spiser ikke kød, og jeg har først fri kl. 16. Du er så god til at lave mad til mange mennesker. Kan du hjælpe mig?\nKh Selma",
    "questions": [
      "Hvilken ret kan alle spise, og hvorfor passer den til os?",
      "Hvad kan jeg forberede dagen før?",
      "Kan du hjælpe på torsdag, og hvad kan du gøre?"
    ],
    "sample": "Hej Selma\n\nDet lyder som en rigtig hyggelig aften. Jeg vil foreslå, at du laver en stor gryde suppe med tomater, røde linser og gulerødder. Hvis du bruger grøntsagsbouillon, kan alle spise den, og du behøver kun at lave én ret. Det er også en billig måde at lave mad til mange på, hvis du køber grøntsagerne på tilbud.\n\nDu kan sagtens lave suppen onsdag aften. Når du kommer hjem fra arbejde torsdag, skal du bare varme den op og smage den til. Stil gerne tallerkener og glas frem dagen før, så der er mindre at tænke på.\n\nJeg har fri klokken fire på torsdag og kan være hos dig ved halv fem. Jeg køber brød på vejen og tager min store skål med. Så kan jeg lave en salat, mens du byder gæsterne velkommen.\n\nVenlig hilsen\nIda",
    "tip": "Instead of listing ingredients only, explain why the dish fits the guests and the schedule. The last paragraph makes a specific offer."
  },
  {
    "id": "debate-meals",
    "form": "Debate",
    "name": "Hvordan skal skolemaden serveres?",
    "person": null,
    "body": "Din lokale avis diskuterer, om elever skal have hver sin madbakke eller dele maden ved bordet. Skriv et debatindlæg.",
    "questions": [
      "Hvad foreslår du, og hvorfor?",
      "Hvad kan være en ulempe ved dit forslag?",
      "Hvordan kan skolen løse problemet?"
    ],
    "sample": "Lad børnene selv vælge, hvor meget de vil spise\n\nJeg synes, at skolen skal servere frokosten på fælles fade. Børn er ikke lige sultne, og når alle får den samme portion, ender noget af maden let i skraldespanden. Hvis børnene selv kan vælge, tør de måske også smage en ny ret.\n\nDet kan selvfølgelig tage længere tid at rydde op. Jeg forstår godt, at lærerne er bekymrede for, om de kan nå det i en kort frokostpause.\n\nDerfor foreslår jeg, at to elever ved hvert bord får ansvar for at samle tallerkenerne sammen. Klassen kan prøve ordningen i en måned og bagefter tale om, hvad der fungerede bedst for både børn og voksne.",
    "tip": "A clear heading, an objection and a practical response form a connected argument. Notice the indirect question om de kan nå det."
  },
  {
    "id": "debate-homework",
    "form": "Debate",
    "name": "Lektier i skoletiden",
    "person": null,
    "body": "Skolebestyrelsen overvejer at give eleverne tid til alle lektier på skolen. Skriv et indlæg til skolens debatforum.",
    "questions": [
      "Hvad mener du om forslaget?",
      "Hvilken forskel kan det gøre for familierne?",
      "Hvilken ulempe skal skolen tage hensyn til?"
    ],
    "sample": "Giv alle elever mulighed for at få hjælp\n\nJeg synes, at eleverne skal have tid til at lave lektier på skolen. Nogle børn har en voksen derhjemme, der kan hjælpe dem, mens andre sidder alene med svære opgaver. På skolen kan de spørge en lærer, når de går i stå.\n\nDet vil også gøre aftenerne mere rolige for mange familier. I stedet for at diskutere matematik lige før sengetid kan forældre og børn bruge tiden sammen.\n\nPå den anden side må skoledagen ikke blive for lang. Derfor skal lektietiden efter min mening ligge inden for det normale skema. Lad os begynde med to dage om ugen og spørge eleverne, hvad de synes.",
    "tip": "Mens contrasts the two groups. The final paragraph gives a limit and suggests a trial."
  },
  {
    "id": "complaint-coffee",
    "form": "Complaint",
    "name": "En defekt kaffemaskine",
    "person": "kundeservice",
    "body": "Du købte en kaffemaskine i butikken Kaffehjørnet den 4. marts. Ordrenummeret er 284. Maskinen virker ikke længere. Skriv en klage til kundeservice.",
    "questions": [
      "Hvornår opstod problemet, og hvad sker der?",
      "Hvad har du allerede gjort for at få hjælp?",
      "Hvilken løsning ønsker du, og hvordan kan butikken kontakte dig?"
    ],
    "sample": "Kære kundeservice\n\nJeg skriver, fordi jeg den 4. marts købte en kaffemaskine i jeres butik Kaffehjørnet. Mit ordrenummer er 284. De første dage virkede maskinen fint, men siden i mandags er der ikke kommet vand ud af den, selvom den lyder, som den plejer.\n\nJeg har fulgt vejledningen i den lille bog, der fulgte med maskinen. Desuden ringede jeg til butikken i går. En medarbejder bad mig sende en beskrivelse af problemet sammen med en kopi af kvitteringen. Den har jeg vedhæftet denne mail, så I nemt kan finde mit køb.\n\nJeg vil gerne have maskinen repareret eller byttet. Kan I fortælle mig, om jeg skal tage den med til butikken? Jeg vil også gerne vide, hvor lang tid en reparation normalt tager. I må meget gerne svare på denne mail.\n\nVenlig hilsen\nPeter Holm",
    "tip": "The order number and date identify the purchase. Polite indirect questions make the requested next step clear."
  },
  {
    "id": "complaint-class",
    "form": "Complaint",
    "name": "Et ændret kursus",
    "person": "kursuskontor",
    "body": "Du betalte for et aftenkursus med otte møder om tirsdagen kl. 18. Efter to møder blev resten flyttet til onsdag kl. 15. Skriv til kursuskontoret.",
    "questions": [
      "Hvad har ændret sig?",
      "Hvorfor passer den nye tid dig dårligt?",
      "Hvad foreslår du, og hvornår har du brug for et svar?"
    ],
    "sample": "Kære kursuskontor\n\nJeg skriver angående det aftenkursus i fotografering, som jeg tilmeldte mig i sidste måned. Da jeg betalte for kurset, stod der i programmet, at vi skulle mødes otte tirsdage klokken 18. Jeg har været med de første to gange og er meget glad for undervisningen.\n\nI går fik vi imidlertid besked om, at de sidste seks møder er flyttet til onsdag klokken 15. Det giver mig et problem, fordi jeg arbejder til klokken 17 hver onsdag. Jeg kan desværre ikke bytte vagt så mange uger i træk.\n\nKan I tilbyde mig en plads på et andet aftenhold? Hvis det ikke er muligt, vil jeg gerne have pengene tilbage for de sidste seks gange. Jeg håber, at I kan svare inden fredag, så jeg kan planlægge næste uge.\n\nMed venlig hilsen\nAsta Lund",
    "tip": "The old and new arrangements are kept separate. The proposed alternative and response deadline make the complaint actionable."
  },
  {
    "id": "review-gym",
    "form": "Review",
    "name": "En prøvetime i et træningscenter",
    "person": null,
    "body": "Du har deltaget i en gratis prøvetime for begyndere. Skriv en anmeldelse til et lokalt forum.",
    "questions": [
      "Hvordan foregik timen?",
      "Hvad fungerede godt, og hvad kunne være bedre?",
      "Hvem vil du anbefale timen til, og hvorfor?"
    ],
    "sample": "En tryg start, men lidt for mange deltagere\n\nI går prøvede jeg en gratis træningstime for begyndere i det nye center. Først viste træneren os tre øvelser. Derefter gik vi sammen to og to og skiftedes til at træne og holde pause.\n\nJeg kunne godt lide, at træneren forklarede hver øvelse med almindelige ord. Hun viste også en lettere måde at lave øvelserne på. Desværre var vi så mange, at jeg måtte vente længe på hjælp, da jeg blev usikker.\n\nJeg vil anbefale timen til folk, der gerne vil prøve at træne sammen med andre. Hvis man har brug for meget personlig vejledning, ville jeg dog vælge et mindre hold.",
    "tip": "The heading gives a balanced verdict. The closing recommendation identifies who would benefit and who might prefer a smaller class."
  },
  {
    "id": "review-repair",
    "form": "Review",
    "name": "Besøg på en reparationscafé",
    "person": null,
    "body": "Dit bibliotek har åbnet en reparationscafé. Skriv en anmeldelse af dit første besøg på byens hjemmeside.",
    "questions": [
      "Hvad tog du med, og hvilken hjælp fik du?",
      "Hvad overraskede dig ved besøget?",
      "Vil du anbefale stedet, og hvad bør nye gæster vide?"
    ],
    "sample": "Tag din gamle lampe med og lær noget nyt\n\nI lørdags besøgte jeg bibliotekets nye reparationscafé med en gammel læselampe. Jeg regnede med, at jeg bare skulle aflevere den og komme tilbage senere. I stedet satte en frivillig sig ved siden af mig og forklarede, hvad der var galt med lampen.\n\nDet overraskede mig, hvor hyggeligt det var at vente. Mens jeg sad med en kop kaffe, talte jeg med en nabo, som jeg ellers kun plejer at hilse på.\n\nJeg vil bestemt anbefale caféen til alle, der har lyst til at lære noget. Kom dog i god tid, for da jeg gik hjem ved middagstid, stod der allerede ti mennesker i kø.",
    "tip": "The contrast between expectation and experience gives the review a focus. Mens introduces two simultaneous actions."
  },
  {
    "id": "comment-phones",
    "form": "Comment",
    "name": "Mobilfri frikvarterer",
    "person": null,
    "body": "En forælder skriver på skolens forum. “Alle elever bør lægge mobilen væk i frikvartererne.” Skriv en kommentar til forslaget.",
    "questions": [
      "Er du enig i forslaget?",
      "Hvilken erfaring eller hvilket eksempel bygger du din mening på?",
      "Hvilken regel vil du foreslå?"
    ],
    "sample": "Lad mobilen blive i tasken i den første pause\n\nJeg er enig i, at børnene har brug for tid sammen uden en skærm. Jeg synes dog ikke, at skolen behøver at forbyde telefoner i alle pauser.\n\nDa jeg besøgte en klasse sidste år, så jeg en gruppe elever, der brugte deres telefoner til at lave en lille film sammen. De talte meget med hinanden, selvom de havde mobilen i hånden. Det synes jeg også er en form for fællesskab.\n\nMit forslag er, at alle lader mobilen ligge i tasken i dagens første pause. I de andre pauser kan lærerne og eleverne sammen beslutte, hvornår det giver mening at bruge den.",
    "tip": "The writer partly agrees and uses a counterexample. Note the contrast between dog in a main clause and selvom in a subordinate clause."
  },
  {
    "id": "comment-clothes",
    "form": "Comment",
    "name": "En garderobe fuld af tøj",
    "person": null,
    "body": "En blogger vil smide alt det tøj ud, som hun ikke har brugt i et år. En læser foreslår, at hun i stedet holder en byttedag. Skriv din egen kommentar.",
    "questions": [
      "Hvilket forslag støtter du, og hvorfor?",
      "Hvordan har du selv håndteret tøj, du ikke bruger?",
      "Hvad kan bloggeren gøre for at undgå problemet fremover?"
    ],
    "sample": "Hold en byttedag før du køber mere\n\nJeg synes, at læserens idé om en byttedag er rigtig god. Bare fordi man ikke længere bruger en jakke, betyder det jo ikke, at andre ikke kan få glæde af den.\n\nSidste vinter inviterede jeg fire venner hjem til mig. Vi tog hver især noget tøj med, som vi gerne ville af med. Min gamle frakke passede perfekt til en af mine venner, og jeg fik selv en varm trøje. Resten afleverede vi i en genbrugsbutik.\n\nHvis du vil undgå at fylde skabet igen, kan du prøve at vente en uge, før du køber noget nyt. Det har hjulpet mig med at bruge færre penge på tøj.",
    "tip": "One story supports the recommendation. The final conditional moves from the writer’s experience to the reader’s next step."
  }
]
