// OpenFluent Lithuanian, B2.
(() => {
const C = window.OL_COURSES.lt;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U("Careers", "Discuss applications, promotion and a change of direction", `
    <h3>Applying for a post</h3>
    <p>Use <b>pretenduoti į</b> with the accusative. <b>Pareigos</b> is plural even when it means one position.</p>
    <h3>After doing something</h3>
    <p><b>Baigęs</b> or <b>baigusi</b> shows that the same person completed one action before starting another. Match the form to the person.</p>`, [
    L("Applications", [
      ["pareigos", "position", "duties"],
      ["kandidatas", "candidate"],
      ["patirtis", "experience"],
      ["reikalavimas", "requirement"],
      ["pokalbis", "interview", "conversation"],
      ["pretenduoti", "to apply for"],
    ], [
      ["Pretenduoju į vadovo pareigas.", "I am applying for the manager's position.", "I am applying for a management position."],
      ["Ar atitinku visus reikalavimus?", "Do I meet all the requirements?"],
      ["Kandidatams trūksta patirties.", "The candidates lack experience."],
      ["Mane pakvietė į pokalbį.", "I was invited to an interview.", "They invited me for an interview."],
      ["Kokios patirties turite?", "What experience do you have?"],
    ]),
    L("Advancement", [
      ["karjera", "career"],
      ["paaukštinimas", "promotion (at work)"],
      ["įgūdžiai", "skills"],
      ["atsakomybė", "responsibility"],
      ["derėtis", "to negotiate"],
      ["komanda", "team"],
    ], [
      ["Ji sulaukė paaukštinimo.", "She got a promotion.", "She was promoted."],
      ["Teks prisiimti daugiau atsakomybės.", "I will have to take on more responsibility."],
      ["Dėl atlyginimo galima derėtis.", "The salary is negotiable.", "We can negotiate the salary."],
      ["Komandai reikia naujų įgūdžių.", "The team needs new skills."],
      ["Karjera jai svarbi.", "Her career is important to her."],
    ]),
    L("Changing fields", [
      ["profesija", "profession"],
      ["sritis", "field", "area"],
      ["ryžtis", "to resolve to"],
      ["pasiūlymas", "offer", "proposal"],
      ["atsisakyti", "to decline"],
      ["tobulėti", "to improve"],
    ], [
      ["Jis ryžosi keisti profesiją.", "He decided to change careers.", "He resolved to change professions."],
      ["Šioje srityje dar daug ko nežinau.", "There is still a lot I do not know in this field."],
      ["Atsisakiau jų pasiūlymo.", "I turned down their offer.", "I declined their proposal."],
      ["Noriu tobulėti.", "I want to improve."],
      ["Baigusi kursus, ji pakeitė darbą.", "After finishing the course she changed jobs."],
    ]),
  ], { title: "A sideways move", lines: [
      ["Ieva", "Girdėjau, kad keiti darbą.", "I heard you are changing jobs."],
      ["Lukas", "Tik skyrių. Įmonė ta pati.", "Only departments. It is the same company."],
      ["Ieva", "Ar tave paaukštino?", "Did you get promoted?"],
      ["Lukas", "Ne, net atlyginimas truputį mažesnis.", "No, even the salary is a little lower."],
      ["Ieva", "Tai kas tave patraukė?", "So what attracted you?"],
      ["Lukas", "Galėsiu mokytis iš patyrusio meistro.", "I will be able to learn from an experienced craftsman."],
      ["Ieva", "O kas vadovaus tavo senajai komandai?", "And who will lead your old team?"],
      ["Lukas", "Gal tu? Pokalbiai jau rytoj.", "Maybe you? The interviews are tomorrow."],
    ], q: [
      ["What is changing?",["His department", "His employer", "His town"]],
      ["What attracts Lukas?",["Learning from an expert", "Higher pay", "Shorter hours"]],
    ] }),
  U("Media", "Check a headline and discuss online reactions", `
    <h3>According to whom?</h3>
    <p><b>Pasak</b> takes the genitive. <b>Pasak redaktorės</b> attributes a claim to the editor without vouching for it.</p>
    <h3>Whose words?</h3>
    <p><b>Esą</b> signals a reported claim and can suggest distance. English may use supposedly or a reporting verb.</p>`, [
    L("Headlines", [
      ["antraštė", "headline"],
      ["straipsnis", "article"],
      ["šaltinis", "source"],
      ["žurnalistas", "journalist"],
      ["redaktorė", "editor (female)"],
      ["pasak", "according to"],
    ], [
      ["Antraštė klaidina skaitytojus.", "The headline misleads readers.", "The headline is misleading readers."],
      ["Žurnalistas nenurodė šaltinio.", "The journalist did not cite a source."],
      ["Pasak redaktorės, straipsnis parengtas.", "According to the editor the article is ready."],
      ["Kas parašė šį straipsnį?", "Who wrote this article?"],
      ["Patikrinkime abu šaltinius.", "Let us check both sources."],
    ]),
    L("Networks", [
      ["įrašas", "post", "recording"],
      ["tinklas", "network"],
      ["sekėjas", "follower"],
      ["komentaras", "comment"],
      ["skleisti", "to spread"],
      ["gandas", "rumour"],
    ], [
      ["Įrašas sulaukė šimto komentarų.", "The post received a hundred comments.", "The post got a hundred comments."],
      ["Gandas pasklido socialiniuose tinkluose.", "The rumour spread on social media."],
      ["Kas skleidžia šiuos gandus?", "Who is spreading these rumours?"],
      ["Sekėjų skaičius auga.", "The number of followers is growing."],
      ["Ji ištrynė savo komentarą.", "She deleted her comment."],
    ]),
    L("Opinion", [
      ["apklausa", "survey", "poll"],
      ["visuomenė", "society", "public"],
      ["įtaka", "influence"],
      ["patikimas", "reliable"],
      ["esą", "supposedly"],
      ["abejoti", "to doubt"],
    ], [
      ["Ar ši apklausa patikima?", "Is this survey reliable?", "Is this poll reliable?"],
      ["Abejoju apklausos rezultatais.", "I doubt the poll results.", "I question the survey results."],
      ["Visuomenės nuomonė keičiasi.", "Public opinion is changing."],
      ["Jis esą nieko nežinojo.", "He supposedly knew nothing.", "He claimed to know nothing."],
      ["Kokią įtaką daro antraštės?", "What influence do headlines have?", "What impact do headlines have?"],
    ]),
  ], { title: "A poll of three", lines: [
      ["Rūta", "Skaitau, kad visi nori naujo tilto.", "I am reading that everyone wants a new bridge."],
      ["Matas", "Kas tie visi?", "Who is everyone?"],
      ["Rūta", "Na, apklausos dalyviai.", "Well, the survey participants."],
      ["Matas", "Kiek žmonių atsakė?", "How many people responded?"],
      ["Rūta", "Trys. Bet visi sutiko.", "Three. But they all agreed."],
      ["Matas", "Kas surengė apklausą?", "Who conducted the survey?"],
      ["Rūta", "Tilto projekto autorius.", "The designer of the bridge."],
      ["Matas", "Gal antraštėje užtektų žodžio „trys“?", "Perhaps the word “three” would do in the headline?"],
    ], q: [
      ["Who ran the poll?",["The bridge designer", "A newspaper", "The mayor"]],
      ["What is being questioned?",["The word everyone", "The bridge design", "The cost"]],
    ] }),
  U("Science and health", "Read a study and describe access to care", `
    <h3>Comparing groups</h3>
    <p>Use <b>palyginti su</b> and the instrumental. <b>Palyginti su pernai</b> compares a figure with last year.</p>
    <h3>Passive results</h3>
    <p><b>Nustatyta, kad</b> introduces a finding without naming the researchers. When the subject is named, the participle agrees, as in <b>imtis nustatyta</b>.</p>`, [
    L("Study design", [
      ["tyrimas", "study", "research"],
      ["tyrėjas", "researcher"],
      ["dalyvis", "participant"],
      ["imtis", "sample (research)"],
      ["duomenys", "data"],
      ["lyginimas", "comparison"],
    ], [
      ["Tyrime dalyvavo šimtas žmonių.", "A hundred people took part in the study."],
      ["Tyrėjai palygino dvi grupes.", "The researchers compared two groups."],
      ["Imtis buvo per maža.", "The sample was too small."],
      ["Duomenys dar renkami.", "Data is still being collected.", "The data are still being collected."],
      ["Dalyviai pildė anketas.", "The participants filled in questionnaires."],
    ]),
    L("Habits", [
      ["miegas", "sleep"],
      ["judėjimas", "movement"],
      ["mityba", "diet", "nutrition"],
      ["savijauta", "well-being"],
      ["stebėti", "to observe"],
      ["trukmė", "duration"],
    ], [
      ["Tyrėjai stebėjo miego trukmę.", "The researchers monitored sleep duration."],
      ["Kaip pasikeitė jūsų savijauta?", "How has your well-being changed?", "How has the way you feel changed?"],
      ["Jie tyrė mitybos įpročius.", "They studied eating habits."],
      ["Dalyviams trūko judėjimo.", "The participants lacked exercise."],
      ["Miego trukmė nesikeitė.", "Sleep duration did not change."],
    ]),
    L("Access", [
      ["priežiūra", "care", "supervision"],
      ["paslauga", "service"],
      ["eilė", "queue", "line"],
      ["pacientas", "patient"],
      ["prieinamas", "accessible"],
      ["trūkti", "to be lacking"],
    ], [
      ["Pacientai laukia eilėje.", "Patients are waiting in line.", "Patients are queuing."],
      ["Kaime trūksta gydytojų.", "There is a shortage of doctors in the countryside."],
      ["Paslaugos turi būti prieinamos visiems.", "Services must be accessible to everyone."],
      ["Eilės sutrumpėjo.", "The queues have become shorter.", "The lines got shorter."],
      ["Kas atsakingas už pacientų priežiūrą?", "Who is responsible for patient care?"],
    ]),
  ], { title: "The shortest queue", lines: [
      ["Lukas", "Mūsų poliklinikoje nebėra eilių.", "There are no more queues at our clinic."],
      ["Ieva", "Ar atsirado daugiau gydytojų?", "Are there more doctors now?"],
      ["Lukas", "Ne, pasikeitė registracijos tvarka.", "No, the booking procedure changed."],
      ["Ieva", "Dabar visi registruojasi internetu?", "Does everyone book online now?"],
      ["Lukas", "Taip, net mano senelis.", "Yes, even my grandfather."],
      ["Ieva", "Ir kada jis pateks pas gydytoją?", "And when will he see a doctor?"],
      ["Lukas", "Po mėnesio.", "In a month."],
      ["Ieva", "Vadinasi, eilė tiesiog persikėlė į internetą.", "So the queue has simply moved online."],
    ], q: [
      ["What changed?",["The booking system", "The doctors", "The building"]],
      ["How long must Grandpa wait?",["A month", "A day", "A year"]],
    ] }),
  U("Climate and energy", "Interpret forecasts and compare energy choices", `
    <h3>Changes in degree</h3>
    <p><b>Vis</b> before a comparative means increasingly. <b>Vis dažniau</b> means more and more often.</p>
    <h3>Purpose</h3>
    <p><b>Kad</b> with a conditional can express a goal. In <b>kad sumažėtų išlaidos</b>, the aim is for costs to fall.</p>`, [
    L("Weather trends", [
      ["klimatas", "climate"],
      ["kaita", "change (over time)"],
      ["sausra", "drought"],
      ["potvynis", "flood"],
      ["prognozė", "forecast"],
      ["dažnėti", "to become more frequent"],
    ], [
      ["Klimato kaita veikia žemės ūkį.", "Climate change affects agriculture."],
      ["Sausros vis dažnėja.", "Droughts are becoming more frequent."],
      ["Upė patvino po liūčių.", "The river flooded after heavy rains."],
      ["Prognozė nepasitvirtino.", "The forecast proved wrong.", "The forecast did not come true."],
      ["Potvynis užliejo laukus.", "The flood covered the fields.", "The flood inundated the fields."],
    ]),
    L("Power", [
      ["energija", "energy"],
      ["vėjas", "wind"],
      ["jėgainė", "power plant"],
      ["kuras", "fuel"],
      ["atsinaujinantis", "renewable"],
      ["gaminti", "to produce"],
    ], [
      ["Jėgainė gamina elektrą.", "The power plant generates electricity."],
      ["Vėjas šiąnakt sustiprėjo.", "The wind grew stronger during the night."],
      ["Kuras vėl pabrango.", "Fuel has gone up in price again."],
      ["Naudojame atsinaujinančius energijos šaltinius.", "We use renewable energy sources."],
      ["Kiek energijos sutaupėme?", "How much energy did we save?"],
    ]),
    L("Solutions", [
      ["tarša", "pollution"],
      ["atliekos", "waste"],
      ["mažinti", "to reduce"],
      ["perdirbti", "to recycle"],
      ["šiltinti", "to insulate"],
      ["nauda", "benefit"],
    ], [
      ["Kaip mažinti oro taršą?", "How can we reduce air pollution?"],
      ["Ne visas atliekas galima perdirbti.", "Not all waste can be recycled."],
      ["Nusprendėme šiltinti namą.", "We decided to insulate the house."],
      ["Nauda paaiškės žiemą.", "The benefits will become clear in winter."],
      ["Taupome, kad sumažėtų išlaidos.", "We are saving to cut costs.", "We economise so that expenses will fall."],
    ]),
  ], { title: "A warm staircase", lines: [
      ["Rūta", "Šią žiemą laiptinėje net šilta.", "Even the stairwell is warm this winter."],
      ["Matas", "Juk pakeitėme langus.", "We did replace the windows after all."],
      ["Rūta", "O kiek sutaupėme?", "And how much have we saved?"],
      ["Matas", "Sąskaita tokia pati kaip pernai.", "The bill is the same as last year."],
      ["Rūta", "Vadinasi, nieko?", "So nothing?"],
      ["Matas", "Palauk, juk kuras pabrango.", "Wait, fuel went up in price."],
      ["Rūta", "Reikėtų palyginti energijos kiekį.", "We should compare the amount of energy."],
      ["Matas", "Ir nepamiršti, kad žiema šaltesnė.", "And remember that the winter is colder."],
    ], q: [
      ["What was replaced?",["Windows", "Stairs", "Doors"]],
      ["Why might the bill mislead?",["Fuel costs more", "The bill is missing", "The house is empty"]],
    ] }),
  U("Society", "Discuss inequality, migration and generations", `
    <h3>Equal access</h3>
    <p>The dative names who gets an opportunity. <b>Visiems vaikams</b> means for all children. Both words take dative plural endings.</p>
    <h3>Movement</h3>
    <p><b>Išvykti</b> focuses on departure and <b>atvykti</b> on arrival. Add <b>iš</b> with the genitive for the origin or <b>į</b> with the accusative for the destination.</p>`, [
    L("Inequality", [
      ["nelygybė", "inequality"],
      ["skurdas", "poverty"],
      ["atotrūkis", "gap / disparity", " disparity"],
      ["lygiavertis", "equivalent"],
      ["parama", "support", "assistance"],
      ["galimybės", "opportunities"],
    ], [
      ["Atotrūkis tarp regionų didėja.", "The gap between regions is growing."],
      ["Skurdas riboja galimybes.", "Poverty limits opportunities."],
      ["Kam skirta ši parama?", "Who is this aid intended for?", "Who is this support for?"],
      ["Visiems reikia lygių galimybių.", "Everyone needs equal opportunities."],
      ["Kaip mažinti nelygybę?", "How can we reduce inequality?"],
    ]),
    L("Migration", [
      ["migracija", "migration"],
      ["išvykti", "to depart"],
      ["grįžti", "to come back"],
      ["užsienis", "abroad"],
      ["įsikurti", "to settle"],
      ["ilgesys", "longing"],
    ], [
      ["Ji išvyko studijuoti į užsienį.", "She went abroad to study."],
      ["Po metų jie grįžo.", "They returned a year later.", "They came back after a year."],
      ["Šeima įsikūrė prie upės.", "The family settled by the river."],
      ["Jį kankino namų ilgesys.", "He was homesick.", "He was tormented by homesickness."],
      ["Migracijos priežastys įvairios.", "The reasons for migration vary."],
    ]),
    L("Generations", [
      ["karta", "generation"],
      ["jaunimas", "young people"],
      ["yra linkęs", "tends to"],
      ["senjoras", "senior citizen"],
      ["požiūris", "attitude", "view"],
      ["skirtis", "to differ"],
    ], [
      ["Kartų požiūriai skiriasi.", "Generations have different views."],
      ["Jaunimas linkęs išvykti.", "Young people tend to leave."],
      ["Senjorai dalijasi patirtimi.", "Senior citizens share their experience."],
      ["Kuo skiriasi šios kartos?", "How do these generations differ?"],
      ["Požiūris į darbą pasikeitė.", "Attitudes to work have changed."],
    ]),
  ], { title: "A return ticket", lines: [
      ["Ieva", "Kodėl grįžai iš užsienio?", "Why did you come back from abroad?"],
      ["Lukas", "Pasiilgau šeimos ir savo kalbos.", "I missed my family and my language."],
      ["Ieva", "O darbo čia radai?", "And did you find work here?"],
      ["Lukas", "Dirbu tai pačiai įmonei.", "I work for the same company."],
      ["Ieva", "Kasdien važinėji?", "Do you commute every day?"],
      ["Lukas", "Ne, susitinkame ekrane.", "No, we meet on screen."],
      ["Ieva", "Tai kam tas bilietas ant stalo?", "Then what is that ticket on the table for?"],
      ["Lukas", "Mama pirmą kartą skrenda pas mano seserį.", "Mum is flying to see my sister for the first time."],
    ], q: [
      ["Why did Lukas return?",["He missed home", "He lost his job", "He retired"]],
      ["Who is about to travel?",["His mother", "His employer", "His sister"]],
    ] }),
  U("Rights and justice", "Report an incident and discuss a fair hearing", `
    <h3>Rights and obligations</h3>
    <p><b>Turėti teisę</b> plus an infinitive means to have the right to do something. Compare <b>privalėti</b> (to be obliged to).</p>
    <h3>By whom?</h3>
    <p>With a passive participle the agent can appear in the genitive. <b>Teismo priimtas sprendimas</b> is a decision made by the court.</p>`, [
    L("Rights", [
      ["teisė", "right", "law"],
      ["laisvė", "freedom"],
      ["pareiga", "duty"],
      ["lygybė", "equality"],
      ["ginti", "to defend"],
      ["privalėti", "to be obliged to"],
    ], [
      ["Turiu teisę tylėti.", "I have the right to remain silent."],
      ["Kas gins jų teises?", "Who will defend their rights?"],
      ["Visi privalo laikytis įstatymų.", "Everyone must follow the law."],
      ["Laisvė neatsiejama nuo atsakomybės.", "Freedom is inseparable from responsibility."],
      ["Tai mūsų pareiga.", "It is our duty.", "That is our duty."],
    ]),
    L("Incident", [
      ["nusikaltimas", "crime"],
      ["vagystė", "theft"],
      ["policija", "police"],
      ["liudytojas", "witness"],
      ["pranešti", "to report"],
      ["įtariamasis", "suspect"],
    ], [
      ["Apie vagystę pranešė kaimynas.", "A neighbour reported the theft."],
      ["Policija ieško liudytojų.", "The police are looking for witnesses."],
      ["Įtariamasis sulaikytas.", "The suspect has been detained."],
      ["Kas matė nusikaltimą?", "Who witnessed the crime?", "Who saw the crime?"],
      ["Liudytojas atpažino automobilį.", "The witness recognised the car."],
    ]),
    L("Justice", [
      ["teismas", "court"],
      ["teisėjas", "judge"],
      ["byla", "case (legal)"],
      ["sprendimas", "decision"],
      ["bausmė", "punishment", "sentence"],
      ["teisingas", "fair", "just"],
    ], [
      ["Teismas nagrinėja bylą.", "The court is hearing the case."],
      ["Teisėja paskelbė sprendimą.", "The judge announced the decision."],
      ["Ar bausmė teisinga?", "Is the punishment fair?", "Is the sentence just?"],
      ["Byla perduota teismui.", "The case was referred to the court."],
      ["Sprendimą galima apskųsti.", "The decision can be appealed."],
    ]),
  ], { title: "A witness", lines: [
      ["Rūta", "Mačiau, kaip žmogus išsinešė dviratį.", "I saw someone carry a bike out."],
      ["Matas", "Ar atpažintum tą žmogų?", "Would you recognise that person?"],
      ["Rūta", "Buvo tamsu. Mačiau tik paltą.", "It was dark. I only saw a coat."],
      ["Matas", "O iš kur žinai, kad tai vagystė?", "How do you know it was theft?"],
      ["Rūta", "Kaimynas pasigedo dviračio.", "A neighbour noticed his bike was missing."],
      ["Matas", "Ar sutapo spalva?", "Did the colour match?"],
      ["Rūta", "Nežinau, apie tai nepaklausiau.", "I do not know, I did not ask about that."],
      ["Matas", "Tada pasakyk tik tai, ką matei.", "Then say only what you saw."],
    ], q: [
      ["Why was identification difficult?",["It was dark", "The gate was shut", "It was raining"]],
      ["What detail is missing?",["The bike colour", "The object carried", "The time of day"]],
    ] }),
  U("The economy", "Explain a business idea and interpret economic news", `
    <h3>Rates of change</h3>
    <p>The instrumental can measure a difference. <b>Padidėjo vienu procentu</b> means it increased by one percent. <b>Iki</b> introduces the level reached.</p>
    <h3>While something changes</h3>
    <p><b>Kylant kainoms</b> means as prices rise. The noun goes into the dative when this phrase has its own subject.</p>`, [
    L("Trends", [
      ["ekonomika", "economy"],
      ["augimas", "growth"],
      ["infliacija", "inflation"],
      ["nedarbas", "unemployment"],
      ["procentas", "percent"],
      ["rodiklis", "indicator"],
    ], [
      ["Ekonomikos augimas sulėtėjo.", "Economic growth slowed."],
      ["Infliacija siekė tris procentus.", "Inflation reached three percent.", "Inflation stood at three percent."],
      ["Nedarbas sumažėjo.", "Unemployment fell.", "Unemployment decreased."],
      ["Ką rodo šis rodiklis?", "What does this indicator show?"],
      ["Kainos padidėjo vienu procentu.", "Prices rose by one percent."],
    ]),
    L("Enterprise", [
      ["verslas", "business"],
      ["steigti", "to establish"],
      ["klientas", "customer", "client"],
      ["paklausa", "demand"],
      ["pasiūla", "supply"],
      ["rinka", "market (economic)"],
    ], [
      ["Jie įsteigė mažą įmonę.", "They founded a small company."],
      ["Verslas auga lėtai.", "The business is growing slowly."],
      ["Paklausa viršija pasiūlą.", "Demand exceeds supply."],
      ["Kaip pritraukti klientų?", "How can we attract customers?"],
      ["Rinkoje daug konkurentų.", "There are many competitors in the market."],
    ]),
    L("Accounts", [
      ["pelnas", "profit"],
      ["nuostolis", "loss (financial)"],
      ["sąnaudos", "costs"],
      ["apyvarta", "turnover"],
      ["investicija", "investment"],
      ["atsipirkti", "to pay off"],
    ], [
      ["Apyvarta augo, bet pelnas mažėjo.", "Turnover grew but profit fell."],
      ["Kylant kainoms, didėja sąnaudos.", "As prices rise costs increase."],
      ["Patyrėme nuostolių.", "We suffered losses.", "We incurred losses."],
      ["Kada investicija atsipirks?", "When will the investment pay off?"],
      ["Pelną skyrėme plėtrai.", "We allocated the profit to expansion."],
    ]),
  ], { title: "More orders", lines: [
      ["Rūta", "Šiemet užsakymų dvigubai daugiau.", "We have twice as many orders this year."],
      ["Matas", "Tai ir pelnas padvigubėjo?", "So has profit doubled too?"],
      ["Rūta", "Deja, pelnas net sumažėjo.", "Unfortunately profit has actually fallen."],
      ["Matas", "Ar taip pabrango medžiagos?", "Have materials become that much more expensive?"],
      ["Rūta", "Šiek tiek, bet brangiausiai kainuoja pristatymas.", "A little, but delivery costs the most."],
      ["Matas", "Juk klientai gyvena netoliese.", "But the customers live nearby."],
      ["Rūta", "Taip, tik važiuojame po dešimt kartų per dieną.", "Yes, but we make ten trips a day."],
      ["Matas", "Gal sutarkite dėl vieno pristatymo laiko?", "Why not agree on a single delivery time?"],
    ], q: [
      ["What doubled?",["Orders", "Profits", "Prices"]],
      ["What costs most?",["Delivery", "Materials", "Rent"]],
    ] }),
  U("Arts and criticism", "Write a review and defend an interpretation", `
    <h3>A reaction</h3>
    <p>Use <b>paliko įspūdį</b> with a dative experiencer. <b>Man paliko įspūdį</b> means it impressed me.</p>
    <h3>Though and yet</h3>
    <p>Use <b>nors</b> for a concession. <b>Vis dėlto</b> can introduce a judgment that goes against expectations.</p>`, [
    L("Review", [
      ["recenzija", "review (critical)"],
      ["kūrinys", "work of art"],
      ["įspūdis", "impression"],
      ["siužetas", "plot"],
      ["režisierius", "director (film)"],
      ["vaidyba", "acting"],
    ], [
      ["Rašau filmo recenziją.", "I am writing a film review.", "I am reviewing a film."],
      ["Vaidyba man paliko įspūdį.", "The acting impressed me."],
      ["Siužetas pernelyg paprastas.", "The plot is too simple."],
      ["Režisierius pakeitė pabaigą.", "The director changed the ending."],
      ["Kuris kūrinys tau įsiminė?", "Which work stuck in your mind?"],
    ]),
    L("Taste", [
      ["skonis", "taste"],
      ["subtilus", "subtle"],
      ["paviršutiniškas", "superficial"],
      ["įtaigus", "compelling"],
      ["nuobodus", "dull"],
      ["pernelyg", "excessively", "too"],
    ], [
      ["Mūsų skoniai skiriasi.", "Our tastes differ.", "We have different tastes."],
      ["Humoras labai subtilus.", "The humour is very subtle."],
      ["Dialogas pasirodė nuobodus.", "The dialogue seemed dull."],
      ["Kritika pernelyg paviršutiniška.", "The criticism is too superficial."],
      ["Jos vaidyba įtaigi.", "Her acting is convincing.", "Her performance is compelling."],
    ]),
    L("Interpretation", [
      ["prasmė", "meaning", "sense"],
      ["simbolis", "symbol"],
      ["vaizduoti", "to depict"],
      ["atskleisti", "to reveal"],
      ["nors", "although"],
      ["vis dėlto", "nevertheless"],
    ], [
      ["Ką simbolizuoja šis medis?", "What does this tree symbolise?"],
      ["Autorius vaizduoja kaimo gyvenimą.", "The author depicts village life."],
      ["Pabaiga atskleidžia tikrąją prasmę.", "The ending reveals the true meaning."],
      ["Nors filmas ilgas, jis neprailgo.", "Although the film is long it did not feel long."],
      ["Vis dėlto rinkčiausi knygą.", "Nevertheless I would choose the book.", "I would still choose the book."],
    ]),
  ], { title: "An empty chair", lines: [
      ["Ieva", "Kodėl scenoje visą laiką stovi tuščia kėdė?", "Why is there an empty chair on stage the whole time?"],
      ["Lukas", "Manau, ji primena išvykusį tėvą.", "I think it is a reminder of the absent father."],
      ["Ieva", "O man ji reiškia laukimą.", "To me it means waiting."],
      ["Lukas", "Bet pabaigoje ją išneša.", "But they carry it off at the end."],
      ["Ieva", "Būtent. Dukra pagaliau nustoja laukti.", "Exactly. The daughter finally stops waiting."],
      ["Lukas", "Įdomu, ką pasakytų režisierius.", "I wonder what the director would say."],
      ["Ieva", "Jis sėdi už mūsų.", "He is sitting behind us."],
      ["Lukas", "Tada verčiau kalbėkime tyliau.", "Then we had better speak more quietly."],
    ], q: [
      ["What does Ieva think the chair represents?",["Waiting", "A journey", "Old age"]],
      ["Who is behind them?",["The director", "The father", "The daughter"]],
    ] }),
  U("History and identity", "Explore traditions, family history and belonging", `
    <h3>Where someone comes from</h3>
    <p><b>Kilęs iš</b> and <b>kilusi iš</b> describe origin. The ending agrees with the person. The place takes the genitive.</p>
    <h3>Whenever</h3>
    <p>A repeated past form such as <b>susirinkdavome</b> suits family customs. Add <b>kasmet</b> to say something happened every year.</p>`, [
    L("History", [
      ["praeitis", "past"],
      ["amžius", "century", "age"],
      ["laikotarpis", "period", "era"],
      ["nepriklausomybė", "independence"],
      ["atkurti", "to restore"],
      ["šalis", "country"],
    ], [
      ["Šalis atkūrė nepriklausomybę.", "The country restored its independence."],
      ["Praėjo visas amžius.", "A whole century has passed."],
      ["Ką žinome apie šį laikotarpį?", "What do we know about this period?"],
      ["Praeitis veikia dabartį.", "The past affects the present."],
      ["Miestas buvo atkurtas.", "The city was rebuilt.", "The town was restored."],
    ]),
    L("Traditions", [
      ["paprotys", "custom"],
      ["tradicija", "tradition"],
      ["švęsti", "to celebrate"],
      ["Kūčios", "Christmas Eve"],
      ["šiaudai", "straw"],
      ["kasmet", "annually", "every year"],
    ], [
      ["Kasmet susirinkdavome pas senelius.", "Every year we gathered at our grandparents' house."],
      ["Kaip švenčiate Kūčias?", "How do you celebrate Christmas Eve?"],
      ["Iš šiaudų rišame sodus.", "We make traditional hanging ornaments out of straw."],
      ["Šis paprotys išliko.", "This custom has survived."],
      ["Tradicijos ilgainiui keičiasi.", "Traditions change over time."],
    ]),
    L("Belonging", [
      ["tapatybė", "identity"],
      ["kilmė", "origin"],
      ["tarmė", "dialect"],
      ["gimtasis", "native (of birth)"],
      ["šaknys", "roots"],
      ["kilęs", "originally from (male)"],
    ], [
      ["Esu kilęs iš Žemaitijos.", "I am originally from Samogitia.", "~Esu kilusi iš Žemaitijos."],
      ["Močiutė kalba tarme.", "Grandmother speaks a dialect."],
      ["Grįžau į gimtąjį miestą.", "I returned to my home town."],
      ["Ji domisi savo kilme.", "She is interested in her origins."],
      ["Kalba yra tapatybės dalis.", "Language is part of identity."],
    ]),
  ], { title: "A straw garden", lines: [
      ["Rūta", "Močiutė paliko man sodą.", "Grandma left me a garden."],
      ["Matas", "Tą, kur augo obelys?", "The one where the apple trees grew?"],
      ["Rūta", "Ne, šis telpa dėžėje.", "No, this one fits in a box."],
      ["Matas", "Ak, šiaudinį sodą!", "Ah, a straw mobile!"],
      ["Rūta", "Ji pati jį surišo prieš mano vestuves.", "She made it herself before my wedding."],
      ["Matas", "Kur jį kabinsi?", "Where will you hang it?"],
      ["Rūta", "Virš stalo, kaip jos namuose.", "Above the table, just like in her house."],
      ["Matas", "Tada ir mūsų vaikai žinos, kas yra sodas.", "Then our children too will know what a sodas is."],
    ], q: [
      ["What is in the box?",["A straw decoration", "Apples", "A wedding dress"]],
      ["Where will it hang?",["Over the table", "By the door", "In the garden"]],
    ] }),
  U("Debate", "Make a case and negotiate common ground", `
    <h3>For and against</h3>
    <p><b>Už</b> takes the accusative in <b>už pasiūlymą</b>. Use <b>prieš</b> with the same case for opposition.</p>
    <h3>If only</h3>
    <p>Use <b>jeigu</b> and the conditional to name a condition for agreement. <b>Sutikčiau, jeigu</b> means I would agree if.</p>`, [
    L("Arguments", [
      ["diskusija", "discussion"],
      ["argumentas", "argument (reason)", "reason"],
      ["teiginys", "statement", "claim"],
      ["pagrįsti", "to substantiate"],
      ["įrodymas", "evidence", "proof"],
      ["pritarti", "to approve of"],
    ], [
      ["Kuo grindžiate šį teiginį?", "What do you base this claim on?"],
      ["Šiam argumentui pritariu.", "I agree with this argument."],
      ["Trūksta įrodymų.", "There is a lack of evidence.", "There is not enough evidence."],
      ["Pagrįskite savo nuomonę.", "Justify your opinion.", "Support your view."],
      ["Diskusija užsitęsė.", "The discussion dragged on."],
    ]),
    L("Disagreement", [
      ["prieštarauti", "to object"],
      ["prieš", "against"],
      ["gana", "quite", "enough"],
      ["tačiau", "however"],
      ["iš dalies", "partly"],
      ["abejonė", "doubt"],
    ], [
      ["Iš dalies su jumis sutinku.", "I partly agree with you.", "I agree with you in part."],
      ["Norėčiau paprieštarauti.", "I would like to object."],
      ["Kas balsavo prieš?", "Who voted against?"],
      ["Tačiau lieka abejonių.", "However doubts remain."],
      ["Ar šis argumentas gana stiprus?", "Is this argument strong enough?"],
    ]),
    L("Agreement", [
      ["kompromisas", "compromise"],
      ["sąlyga", "condition"],
      ["nuolaida", "concession", "discount"],
      ["susitarti", "to reach agreement"],
      ["bendrai", "jointly"],
      ["priimtinas", "acceptable"],
    ], [
      ["Ieškome kompromiso.", "We are looking for a compromise."],
      ["Kokiomis sąlygomis sutiktumėte?", "Under what conditions would you agree?"],
      ["Abiem pusėms teko nusileisti.", "Both sides had to give in."],
      ["Šis sprendimas priimtinas visiems.", "This solution is acceptable to everyone."],
      ["Pagaliau pavyko susitarti.", "We finally managed to reach an agreement."],
    ]),
  ], { title: "The square", lines: [
      ["Rūta", "Siūlau aikštėje uždrausti automobilių eismą.", "I propose banning cars in the square."],
      ["Matas", "O kaip parduotuvės gaus prekes?", "How will the shops receive goods?"],
      ["Rūta", "Juk galima atvežti iš kitos pusės.", "They can deliver from the other side."],
      ["Matas", "Ten laiptai. Pabandyk užnešti šaldytuvą.", "There are stairs there. Try carrying a fridge up."],
      ["Rūta", "Gerai, o jei įleistume tik tiekėjus?", "All right, what if we let in suppliers only?"],
      ["Matas", "Sutikčiau, jeigu tik rytais.", "I would agree if it were only in the mornings."],
      ["Rūta", "Iki devintos?", "Until nine?"],
      ["Matas", "Manau, radome kompromisą.", "I think we have found a compromise."],
    ], q: [
      ["What prevents deliveries from behind?",["Stairs", "A river", "A gate"]],
      ["Who could enter before nine?",["Suppliers", "All drivers", "Tourists"]],
    ] }),
);

Object.assign(C.gloss, {
  "pretenduoju": "I am applying", "vadovo": "manager's", "pareigas": "position", "atitinku": "I meet", "reikalavimus": "requirements", "kandidatams": "candidates", "patirties": "experience", "pakvietė": "invited", "pokalbį": "interview", "kokios": "what kind of",
  "sulaukė": "received", "paaukštinimo": "promotion", "teks": "will have to", "prisiimti": "to take on", "daugiau": "more", "atsakomybės": "responsibility", "atlyginimo": "salary", "komandai": "team", "naujų": "new", "įgūdžių": "skills",
  "jai": "to her", "ryžosi": "resolved", "profesiją": "profession", "šioje": "this", "srityje": "in the field", "atsisakiau": "I declined", "jų": "their", "pasiūlymo": "offer", "baigusi": "having finished", "pakeitė": "changed",
  "klaidina": "misleads", "skaitytojus": "readers", "nenurodė": "did not indicate", "šaltinio": "source", "redaktorės": "editor", "parengtas": "prepared", "parašė": "wrote", "straipsnį": "article", "patikrinkime": "let us check", "abu": "both",
  "šaltinius": "sources", "šimto": "hundred", "komentarų": "comments", "pasklido": "spread", "socialiniuose": "social", "tinkluose": "on networks", "skleidžia": "spreads", "gandus": "rumours", "sekėjų": "followers", "skaičius": "number",
  "auga": "grows", "ištrynė": "deleted", "komentarą": "comment", "patikima": "reliable", "abejoju": "I doubt", "apklausos": "poll", "rezultatais": "results", "visuomenės": "of the public", "keičiasi": "changes", "nieko": "nothing",
  "nežinojo": "did not know", "kokią": "what", "įtaką": "influence", "daro": "does / makes", "antraštės": "headlines", "tyrime": "in the study", "dalyvavo": "took part", "šimtas": "hundred", "žmonių": "people", "tyrėjai": "researchers",
  "palygino": "compared", "grupes": "groups", "renkami": "being collected", "dalyviai": "participants", "pildė": "filled out", "anketas": "questionnaires", "stebėjo": "observed", "miego": "sleep", "trukmę": "duration", "tyrė": "studied",
  "mitybos": "diet", "dalyviams": "to participants", "trūko": "lacked", "judėjimo": "movement", "nesikeitė": "did not change", "pacientai": "patients", "eilėje": "in line", "gydytojų": "doctors", "paslaugos": "services", "būti": "to be",
  "prieinamos": "accessible", "visiems": "to everyone", "eilės": "queues", "sutrumpėjo": "grew shorter", "atsakingas": "responsible", "pacientų": "patients", "priežiūrą": "care", "klimato": "climate", "ūkį": "farming", "sausros": "droughts",
  "dažnėja": "become more frequent", "patvino": "flooded", "liūčių": "downpours", "nepasitvirtino": "proved wrong", "užliejo": "inundated", "laukus": "fields", "gamina": "produces", "elektrą": "electricity", "šiąnakt": "tonight / last night", "sustiprėjo": "grew stronger",
  "pabrango": "became more expensive", "naudojame": "we use", "atsinaujinančius": "renewable", "energijos": "energy", "sutaupėme": "we saved", "taršą": "pollution", "visas": "all / whole", "atliekas": "waste", "nusprendėme": "we decided", "paaiškės": "will become clear",
  "taupome": "we save", "sumažėtų": "would decrease", "tarp": "between", "regionų": "regions", "didėja": "increases", "riboja": "limits", "galimybes": "opportunities", "skirta": "intended", "lygių": "equal", "galimybių": "opportunities",
  "nelygybę": "inequality", "išvyko": "left", "studijuoti": "to study", "užsienį": "abroad", "įsikūrė": "settled", "kankino": "tormented", "namų": "home", "migracijos": "migration", "priežastys": "reasons", "įvairios": "varied",
  "kartų": "generations / times", "požiūriai": "views", "skiriasi": "differ", "linkęs": "inclined", "senjorai": "senior citizens", "dalijasi": "share", "patirtimi": "experience", "kuo": "in what way", "šios": "these", "kartos": "generations",
  "teisę": "right", "tylėti": "to remain silent", "gins": "will defend", "teises": "rights", "privalo": "must", "įstatymų": "laws", "neatsiejama": "inseparable", "vagystę": "theft", "pranešė": "reported", "liudytojų": "witnesses",
  "sulaikytas": "detained", "matė": "saw", "nusikaltimą": "crime", "atpažino": "recognised", "automobilį": "car", "nagrinėja": "examines", "bylą": "case", "teisėja": "judge", "paskelbė": "announced", "sprendimą": "decision",
  "teisinga": "fair", "perduota": "passed on", "teismui": "to the court", "apskųsti": "to appeal", "ekonomikos": "economy", "sulėtėjo": "slowed", "siekė": "reached", "procentus": "percent", "sumažėjo": "decreased", "rodo": "shows",
  "padidėjo": "increased", "vienu": "by one", "procentu": "percent", "įsteigė": "established", "mažą": "small", "įmonę": "company", "lėtai": "slowly", "pasiūlą": "supply", "pritraukti": "to attract", "klientų": "customers",
  "rinkoje": "in the market", "konkurentų": "competitors", "augo": "grew", "bet": "but", "mažėjo": "fell", "kylant": "as something rises", "kainoms": "prices", "patyrėme": "we incurred", "nuostolių": "losses", "atsipirks": "will pay off",
  "pelną": "profit", "skyrėme": "we allocated", "plėtrai": "to expansion", "filmo": "film", "recenziją": "review", "paliko": "left", "įspūdį": "impression", "paprastas": "simple", "pabaigą": "ending", "įsiminė": "stuck in memory",
  "skoniai": "tastes", "humoras": "humour", "dialogas": "dialogue", "pasirodė": "seemed", "kritika": "criticism", "paviršutiniška": "superficial", "įtaigi": "compelling", "simbolizuoja": "symbolises", "autorius": "author", "vaizduoja": "depicts",
  "kaimo": "village", "gyvenimą": "life", "atskleidžia": "reveals", "tikrąją": "true", "prasmę": "meaning", "filmas": "film", "neprailgo": "did not feel long", "dėlto": "nevertheless (with vis)", "atkūrė": "restored", "nepriklausomybę": "independence",
  "praėjo": "passed", "žinome": "we know", "laikotarpį": "period", "dabartį": "present", "atkurtas": "restored", "susirinkdavome": "we used to gather", "švenčiate": "you celebrate", "kūčias": "Christmas Eve", "šiaudų": "straw", "rišame": "we tie",
  "sodus": "straw mobiles / gardens", "išliko": "survived", "tradicijos": "traditions", "ilgainiui": "over time", "žemaitijos": "Samogitia", "močiutė": "grandmother", "tarme": "in dialect", "gimtąjį": "native", "domisi": "is interested in", "kilme": "origin",
  "tapatybės": "identity", "dalis": "part", "grindžiate": "you base", "teiginį": "claim", "šiam": "this", "argumentui": "argument", "pritariu": "I agree", "įrodymų": "evidence", "pagrįskite": "justify", "nuomonę": "opinion",
  "užsitęsė": "dragged on", "dalies": "part", "jumis": "you", "paprieštarauti": "to object", "balsavo": "voted", "lieka": "remain", "abejonių": "doubts", "stiprus": "strong", "ieškome": "we seek", "kompromiso": "compromise",
  "kokiomis": "what", "sąlygomis": "conditions", "sutiktumėte": "you would agree", "abiem": "both", "pusėms": "sides", "teko": "had to", "nusileisti": "to give in", "pavyko": "managed",
  // Additional forms in the story dialogues.
  "girdėjau": "I heard", "keiti": "you are changing", "paaukštino": "promoted", "patraukė": "attracted",
  "galėsiu": "I will be able", "mokytis": "to learn", "patyrusio": "experienced", "meistro": "craftsman",
  "senajai": "old", "pokalbiai": "interviews", "nori": "wants / you want", "tilto": "bridge",
  "tie": "those", "surengė": "organised", "apklausą": "survey", "projekto": "project", "antraštėje": "in the headline",
  "užtektų": "would be enough", "žodžio": "word", "poliklinikoje": "at the clinic", "nebėra": "no longer there",
  "eilių": "queues", "registracijos": "registration", "registruojasi": "registers", "senelis": "grandfather",
  "pateks": "will get to", "gydytoją": "doctor", "vadinasi": "that means", "persikėlė": "moved",
  "internetą": "internet", "laiptinėje": "in the stairwell", "pakeitėme": "we replaced", "tokia": "such / the same",
  "palyginti": "to compare", "kiekį": "amount", "nepamiršti": "to remember / not forget", "šaltesnė": "colder",
  "grįžai": "you returned", "užsienio": "abroad", "šeimos": "family", "radai": "you found",
  "pačiai": "same", "įmonei": "company", "važinėji": "you commute", "susitinkame": "we meet",
  "skrenda": "flies", "išsinešė": "carried out", "dviratį": "bicycle", "atpažintum": "you would recognise",
  "paltą": "coat", "žinai": "you know", "dviračio": "bicycle", "nepaklausiau": "I did not ask",
  "pasakyk": "say", "šiemet": "this year", "užsakymų": "orders", "dvigubai": "twice", "padvigubėjo": "doubled",
  "deja": "unfortunately", "medžiagos": "materials", "šiek": "a little (with tiek)", "brangiausiai": "most expensively",
  "klientai": "customers", "netoliese": "nearby", "sutarkite": "agree", "pristatymo": "delivery",
  "stovi": "stands", "tuščia": "empty", "išvykusį": "having left", "tėvą": "father", "laukimą": "waiting",
  "išneša": "carry out", "nustoja": "stops", "įdomu": "interesting / I wonder", "pasakytų": "would say",
  "sėdi": "is sitting", "kalbėkime": "let us speak", "tyliau": "more quietly", "sodą": "garden / straw mobile",
  "obelys": "apple trees", "telpa": "fits", "dėžėje": "in the box", "ak": "oh", "šiaudinį": "made of straw",
  "surišo": "tied together", "vestuves": "wedding", "kabinsi": "you will hang", "virš": "above",
  "žinos": "will know", "uždrausti": "to ban", "automobilių": "cars", "eismą": "traffic", "parduotuvės": "shops",
  "gaus": "will receive", "prekes": "goods", "atvežti": "to deliver", "laiptai": "stairs",
  "pabandyk": "try", "užnešti": "to carry up", "šaldytuvą": "fridge", "įleistume": "we would let in",
  "tiekėjus": "suppliers", "jeigu": "if", "rytais": "in the mornings", "devintos": "nine",
  "radome": "we found", "kompromisą": "compromise",
});
})();
