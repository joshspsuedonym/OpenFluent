// OpenFluent Lithuanian, C1.
(() => {
const C = window.OL_COURSES.lt;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U("Leadership", "Delegate work, chair a meeting and follow up", `
    <h3>Assigning work</h3>
    <p><b>Pavesti</b> takes a dative for the person and an infinitive for the task. <b>Jai pavesta</b> means she has been tasked with it.</p>
    <h3>Before deciding</h3>
    <p>Use <b>prieš</b> with a half-participle for an action by the same subject. Compare <b>prieš nuspręsdamas</b> and <b>prieš nuspręsdama</b>.</p>`, [
    L("Roles", [
      ["vadovauti", "to lead"],
      ["įgaliojimai", "authority", "powers"],
      ["pavesti", "to entrust"],
      ["paskirstyti", "to distribute"],
      ["atsiskaitymas", "reporting", "settlement"],
      ["pavaldinys", "subordinate"],
    ], [
      ["Kas vadovaus darbo grupei?", "Who will lead the working group?"],
      ["Jai pavesta parengti planą.", "She has been tasked with drawing up a plan."],
      ["Vadovas viršijo įgaliojimus.", "The manager exceeded his authority."],
      ["Kaip paskirstysime užduotis?", "How shall we allocate the tasks?"],
      ["Jis pasitiki pavaldiniais.", "He trusts his subordinates."],
    ]),
    L("Meetings", [
      ["posėdis", "formal meeting"],
      ["darbotvarkė", "agenda"],
      ["protokolas", "minutes", "protocol"],
      ["pirmininkauti", "to chair"],
      ["svarstyti", "to consider"],
      ["klausimas", "question", "issue"],
    ], [
      ["Kas pirmininkaus posėdžiui?", "Who will chair the meeting?"],
      ["Papildykime darbotvarkę vienu klausimu.", "Let us add one item to the agenda."],
      ["Klausimą siūlau svarstyti atskirai.", "I suggest discussing the issue separately."],
      ["Pastabą įrašė į protokolą.", "They recorded the comment in the minutes."],
      ["Posėdis atidėtas savaitei.", "The meeting has been postponed for a week."],
    ]),
    L("Follow-up", [
      ["terminas", "deadline", "term"],
      ["įsipareigojimas", "commitment"],
      ["vykdyti", "to implement", "to carry out"],
      ["pažanga", "progress"],
      ["įvertinti", "to assess"],
      ["grįžtamasis ryšys", "feedback"],
    ], [
      ["Artėja galutinis terminas.", "The deadline is approaching."],
      ["Kaip vertinsime pažangą?", "How will we assess progress?"],
      ["Vykdome savo įsipareigojimus.", "We are meeting our commitments."],
      ["Komandai trūksta grįžtamojo ryšio.", "The team lacks feedback."],
      ["Prieš nuspręsdama, ji išklausė kolegas.", "Before deciding she listened to her colleagues."],
    ]),
  ], { title: "The last agenda item", lines: [
      ["Rūta", "Liko vienas klausimas. Kas rašys ataskaitą?", "One question remains. Who will write the report?"],
      ["Matas", "Protokole parašyta, kad darbo grupė.", "The minutes say the working group will."],
      ["Rūta", "Tai yra mes visi?", "So all of us?"],
      ["Matas", "Pernai visi laukėme vieni kitų.", "Last year we all waited for one another."],
      ["Rūta", "Siūlau pasidalyti skyriais.", "I suggest dividing up the sections."],
      ["Matas", "Gerai, o kas juos sujungs?", "Fine, but who will put them together?"],
      ["Rūta", "Aš, jei gausiu tekstus iki penktadienio.", "I will if I get the texts by Friday."],
      ["Matas", "Štai šitą ir įrašykime į protokolą.", "That is what we should put in the minutes."],
    ], q: [
      ["What delayed them last year?",["Waiting for each other", "Missing data", "A holiday"]],
      ["When does Rūta need the sections?",["By Friday", "By Monday", "By noon today"]],
    ] }),
  U("Persuasion", "Anticipate objections and qualify a concession", `
    <h3>Admitting a point</h3>
    <p><b>Tiesa</b> can introduce a concession. Follow it with <b>bet</b> to return to the main argument. <b>Tiesa, brangu, bet verta</b> means admittedly it is expensive, but worth it.</p>
    <h3>Emphasis</h3>
    <p><b>Būtent</b> highlights the next element. Compare <b>būtent jis</b> (he in particular) and <b>būtent dabar</b> (right now).</p>`, [
    L("Audience", [
      ["įtikinti", "to convince"],
      ["pašnekovas", "conversation partner"],
      ["auditorija", "audience"],
      ["apeliuoti", "to appeal to"],
      ["pabrėžti", "to emphasise"],
      ["būtent", "precisely"],
    ], [
      ["Kas įtikino pašnekovą?", "What convinced the other speaker?"],
      ["Ji pabrėžė būtent šį skirtumą.", "She emphasised this particular difference."],
      ["Kalbėtojas apeliavo į mūsų jausmus.", "The speaker appealed to our emotions."],
      ["Auditorija liko abejinga.", "The audience remained indifferent."],
      ["Kodėl būtent dabar?", "Why now of all times?", "Why exactly now?"],
    ]),
    L("Concession", [
      ["pripažinti", "to acknowledge"],
      ["išlyga", "reservation", "qualification"],
      ["prieštaravimas", "objection", "contradiction"],
      ["nepaisant", "despite"],
      ["visgi", "nonetheless"],
      ["tiesa", "truth", "admittedly"],
    ], [
      ["Pripažįstu, kad suklydau.", "I admit I was wrong.", "I acknowledge that I made a mistake."],
      ["Sutikčiau su viena išlyga.", "I would agree with one reservation."],
      ["Nepaisant prieštaravimų, planą patvirtino.", "Despite objections the plan was approved."],
      ["Tiesa, laiko liko nedaug.", "Admittedly there is little time left."],
      ["Visgi abejoju, ar verta.", "Still I doubt it is worth it."],
    ]),
    L("Making a case", [
      ["retorika", "rhetoric"],
      ["pavyzdys", "example"],
      ["palyginimas", "analogy", "comparison"],
      ["esmė", "essence", "point"],
      ["įtikinamas", "convincing"],
      ["neva", "allegedly"],
    ], [
      ["Šis palyginimas nėra įtikinamas.", "This comparison is not convincing."],
      ["Pateikite konkretų pavyzdį.", "Give a specific example."],
      ["Esmė ta, kad neturime laiko.", "The point is that we have no time."],
      ["Jis neva neturėjo pasirinkimo.", "He allegedly had no choice."],
      ["Retorika pasikeitė, o tikslas liko tas pats.", "The rhetoric changed but the goal remained the same."],
    ]),
  ], { title: "A better opening", lines: [
      ["Ieva", "Kaip pradėsi kalbą?", "How will you start your speech?"],
      ["Lukas", "Pasakysiu, kiek miestas išleidžia apšvietimui.", "I will say how much the city spends on lighting."],
      ["Ieva", "Ar skaičius ką nors įtikins?", "Will a number convince anyone?"],
      ["Lukas", "O ką siūlai tu?", "What do you suggest?"],
      ["Ieva", "Paklausk, kas vakar grįžo tamsia gatve.", "Ask who walked home along a dark street yesterday."],
      ["Lukas", "Tada visi prisimins duobę prie stoties.", "Then everyone will remember the pothole by the station."],
      ["Ieva", "Būtent. O tada jau rodyk skaičius.", "Exactly. Then show the figures."],
      ["Lukas", "Taigi iš pradžių gatvė, paskui biudžetas.", "So first the street and then the budget."],
    ], q: [
      ["What is the speech about?",["Street lighting", "Train fares", "Building a station"]],
      ["What should come first?",["A personal question", "A budget table", "A map"]],
    ] }),
  U("Law and the state", "Interpret official wording and submit a request", `
    <h3>Official obligations</h3>
    <p><b>Privaloma pateikti</b> leaves the person unnamed. For a direct instruction use <b>pateikite</b>. Both can mean that a document must be supplied.</p>
    <h3>According to a rule</h3>
    <p>Use <b>pagal</b> with the accusative and <b>vadovaujantis</b> with the instrumental. These patterns are common in written decisions.</p>`, [
    L("Institutions", [
      ["valstybė", "state"],
      ["įstaiga", "institution", "agency"],
      ["savivaldybė", "municipality"],
      ["taryba", "council"],
      ["įstatymas", "law", "statute"],
      ["įsigalioti", "to enter into force"],
    ], [
      ["Įstatymas įsigalios kitą mėnesį.", "The law will come into force next month."],
      ["Taryba patvirtino biudžetą.", "The council approved the budget."],
      ["Įstaigą finansuoja valstybė.", "The state funds the institution."],
      ["Kreipiausi į savivaldybę.", "I contacted the municipality.", "I applied to the municipality."],
      ["Kas atstovauja valstybei?", "Who represents the state?"],
    ]),
    L("Paperwork", [
      ["prašymas", "application", "request"],
      ["pažyma", "certificate"],
      ["leidimas", "permit", "permission"],
      ["pateikti", "to submit"],
      ["išduoti", "to issue"],
      ["priedas", "attachment", "annex"],
    ], [
      ["Prašymą pateikiau raštu.", "I submitted the application in writing."],
      ["Pridėkite pažymos kopiją.", "Attach a copy of the certificate."],
      ["Leidimas dar neišduotas.", "The permit has not been issued yet."],
      ["Trūksta antro priedo.", "The second attachment is missing."],
      ["Prašymas atmestas be paaiškinimo.", "The application was rejected without explanation."],
    ]),
    L("Official style", [
      ["nuostata", "provision", "attitude"],
      ["tvarkyti", "to manage"],
      ["galiojimas", "validity"],
      ["numatyti", "to provide for"],
      ["pagal", "under", "according to"],
      ["privaloma", "compulsory"],
    ], [
      ["Pagal įstatymą būtinas leidimas.", "A permit is required by law."],
      ["Ši nuostata numato išimtį.", "This provision allows for an exception."],
      ["Pažymos galiojimas pratęstas.", "The validity of the certificate has been extended."],
      ["Privaloma nurodyti adresą.", "An address must be provided."],
      ["Duomenys tvarkomi pagal taisykles.", "Data is processed according to the rules."],
    ]),
  ], { title: "The missing annex", lines: [
      ["Rūta", "Gavau pranešimą, kad trūksta priedo.", "I received notice that an attachment is missing."],
      ["Matas", "Ar parašyta, kurio?", "Does it say which one?"],
      ["Rūta", "Taip, to, kuriame nurodytas adresas.", "Yes, the one that lists the address."],
      ["Matas", "Bet juk adresas yra prašyme.", "But the address is in the application."],
      ["Rūta", "Jo reikia ir atskirame lape.", "They need it on a separate sheet too."],
      ["Matas", "O kur rasti tą lapą?", "Where can you find that sheet?"],
      ["Rūta", "Jis pridėtas prie pranešimo.", "It is attached to the notice."],
      ["Matas", "Vadinasi, trūkstamą priedą jie patys ir atsiuntė.", "So they sent the missing attachment themselves."],
    ], q: [
      ["What detail must be repeated?",["An address", "A name", "A date"]],
      ["Where is the form?",["With the notice", "At the bank", "In the post office"]],
    ] }),
  U("The mind", "Discuss attention, bias and decisions", `
    <h3>Finding it hard</h3>
    <p>Use <b>man sunku</b> and an infinitive for difficulty. Compare <b>man sunku susikaupti</b> with <b>man pavyko susikaupti</b> (I managed to focus).</p>
    <h3>Cause and effect</h3>
    <p><b>Dėl</b> introduces a cause in the genitive. <b>Lemia</b> links a cause to a result in the accusative.</p>`, [
    L("Attention", [
      ["dėmesys", "attention"],
      ["susikaupti", "to concentrate"],
      ["atmintis", "memory"],
      ["suvokimas", "perception"],
      ["dirgiklis", "stimulus"],
      ["blaškytis", "to get distracted"],
    ], [
      ["Man sunku susikaupti.", "I find it hard to concentrate."],
      ["Triukšmas blaško dėmesį.", "Noise is distracting.", "Noise distracts me."],
      ["Atmintis kartais apgauna.", "Memory sometimes deceives us."],
      ["Laiko suvokimas kinta.", "Our perception of time changes."],
      ["Kaip reaguojame į dirgiklius?", "How do we respond to stimuli?"],
    ]),
    L("Bias", [
      ["šališkumas", "bias"],
      ["išankstinis", "prior", "preconceived"],
      ["įsitikinimas", "belief", "conviction"],
      ["prielaida", "assumption"],
      ["paneigti", "to refute"],
      ["patvirtinti", "to confirm"],
    ], [
      ["Kuo remiasi šis įsitikinimas?", "What is this belief based on?"],
      ["Prielaida nepasitvirtino.", "The assumption proved false."],
      ["Sunku pastebėti savo šališkumą.", "It is hard to notice one's own bias."],
      ["Jo išankstinė nuomonė pasikeitė.", "His preconceived opinion changed."],
      ["Duomenys paneigė mūsų prielaidą.", "The data disproved our assumption."],
    ]),
    L("Behaviour", [
      ["elgesys", "behaviour"],
      ["paskata", "incentive"],
      ["lemti", "to determine"],
      ["sąmoningai", "consciously"],
      ["impulsas", "impulse"],
      ["susilaikyti", "to refrain"],
    ], [
      ["Kas lemia mūsų elgesį?", "What determines our behaviour?"],
      ["Ji sąmoningai nutylėjo atsakymą.", "She deliberately withheld the answer."],
      ["Jis pasidavė pirmam impulsui.", "He gave in to his first impulse."],
      ["Susilaikiau nuo komentarų.", "I refrained from commenting."],
      ["Paskata veikė tik trumpai.", "The incentive worked only briefly."],
    ]),
  ], { title: "Which clock?", lines: [
      ["Rūta", "Kiek laiko laukėme?", "How long did we wait?"],
      ["Matas", "Pagal laikrodį septynias minutes.", "Seven minutes by the clock."],
      ["Rūta", "Man atrodė, kad praėjo pusvalandis.", "It felt like half an hour to me."],
      ["Matas", "Tu vis žiūrėjai į duris.", "You kept looking at the door."],
      ["Rūta", "O tu ką veikei?", "And what were you doing?"],
      ["Matas", "Skaičiau romano pabaigą.", "I was reading the end of a novel."],
      ["Rūta", "Turbūt net nepastebėjai, kad vėluojame.", "You probably did not even notice we were late."],
      ["Matas", "Pastebėjau tik tiek, kad nespėjau baigti.", "All I noticed was that I had no time to finish."],
    ], q: [
      ["How long was the wait?",["Seven minutes", "Half an hour", "An hour"]],
      ["Why was Matas distracted?",["He was reading", "He was asleep", "He was on a call"]],
    ] }),
  U("The wider world", "Describe international ties and competing interests", `
    <h3>Reciprocal action</h3>
    <p><b>Viena kitai</b> means to each other for two feminine nouns such as <b>šalys</b>. Use <b>viena nuo kitos</b> after <b>priklausyti</b>.</p>
    <h3>On behalf of</h3>
    <p>Place a genitive before <b>vardu</b>. <b>Delegacijos vardu</b> means on behalf of the delegation.</p>`, [
    L("Diplomacy", [
      ["pasienis", "border area"],
      ["delegacija", "delegation"],
      ["santykiai", "relations"],
      ["ambasada", "embassy"],
      ["atstovauti", "to represent"],
      ["derybos", "negotiations"],
    ], [
      ["Delegacija atvyko į derybas.", "The delegation arrived for negotiations."],
      ["Ji atstovauja savo šaliai.", "She represents her country."],
      ["Santykiai tarp šalių pagerėjo.", "Relations between the countries improved."],
      ["Susitikimas vyks ambasadoje.", "The meeting will take place at the embassy."],
      ["Kalbu delegacijos vardu.", "I speak on behalf of the delegation."],
    ]),
    L("Connections", [
      ["prekyba", "trade"],
      ["eksportas", "exports"],
      ["importas", "imports"],
      ["priklausomybė", "dependence"],
      ["tiekimas", "supply (delivery)", "delivery"],
      ["globalizacija", "globalisation"],
    ], [
      ["Prekyba tarp šalių išaugo.", "Trade between the countries increased."],
      ["Eksportas viršijo importą.", "Exports exceeded imports."],
      ["Šalys priklauso viena nuo kitos.", "The countries depend on each other."],
      ["Sutriko prekių tiekimas.", "The supply of goods was disrupted."],
      ["Globalizacija keičia darbo rinką.", "Globalisation is changing the labour market."],
    ]),
    L("Friction", [
      ["konfliktas", "conflict"],
      ["sąjungininkas", "ally"],
      ["tarpininkauti", "to mediate"],
      ["taika", "peace"],
      ["interesas", "interest (stake)"],
      ["saugumas", "security", "safety"],
    ], [
      ["Abiejų šalių interesai sutampa.", "The interests of both countries coincide."],
      ["Kas sutiko tarpininkauti?", "Who agreed to mediate?"],
      ["Konfliktą pavyko išspręsti.", "The conflict was resolved."],
      ["Sąjungininkai siekia taikos.", "The allies seek peace."],
      ["Saugumas priklauso nuo bendradarbiavimo.", "Security depends on cooperation."],
    ]),
  ], { title: "Two banks of a river", lines: [
      ["Rūta", "Kodėl derybos vyksta laive?", "Why are the talks taking place on a boat?"],
      ["Matas", "Upė skiria abi šalis.", "The river separates the two countries."],
      ["Rūta", "Nė viena nenorėjo vykti pas kitą?", "Neither wanted to visit the other?"],
      ["Matas", "Priešingai, abi norėjo priimti svečius.", "On the contrary, both wanted to host the guests."],
      ["Rūta", "O kieno laivas?", "Whose boat is it?"],
      ["Matas", "Bendras. Tai senas keltas.", "It belongs to both. It is an old ferry."],
      ["Rūta", "Dėl ko deramasi?", "What are they negotiating?"],
      ["Matas", "Dėl tilto, kuris pakeis keltą.", "A bridge that will replace the ferry."],
    ], q: [
      ["Why meet on the ferry?",["Both wanted to host", "The road was flooded", "There was no embassy"]],
      ["What might replace it?",["A bridge", "A train", "A larger ferry"]],
    ] }),
  U("Technology and ethics", "Weigh automation against privacy and accountability", `
    <h3>What is being done?</h3>
    <p>Present passive participles such as <b>renkami</b> describe an ongoing process. Past passive <b>surinkti</b> points to data already collected.</p>
    <h3>Without knowing</h3>
    <p><b>Nežinant</b> can take a dative subject. <b>Vartotojui nežinant</b> means without the user knowing.</p>`, [
    L("Automation", [
      ["dirbtinis", "artificial"],
      ["intelektas", "intelligence"],
      ["algoritmas", "algorithm"],
      ["modelis", "model"],
      ["atpažinti", "to recognise"],
      ["tikslumas", "accuracy"],
    ], [
      ["Modelis atpažįsta balsus.", "The model recognises voices."],
      ["Kaip matuojamas tikslumas?", "How is accuracy measured?"],
      ["Algoritmas kartoja senas klaidas.", "The algorithm repeats old mistakes."],
      ["Dirbtinis intelektas keičia vertėjų darbą.", "Artificial intelligence is changing translators' work."],
      ["Kas parinko mokymo duomenis?", "Who selected the training data?"],
    ]),
    L("Privacy", [
      ["privatumas", "privacy"],
      ["sutikimas", "consent"],
      ["vartotojas", "user", "consumer"],
      ["asmens duomenys", "personal data"],
      ["rinkimas", "collection"],
      ["saugoti duomenis", "to store data"],
    ], [
      ["Ar vartotojas davė sutikimą?", "Did the user give consent?"],
      ["Kam renkami asmens duomenys?", "Why is personal data collected?", "What is personal data collected for?"],
      ["Įrašai saugomi metus.", "Recordings are kept for a year."],
      ["Rinkimas vyko vartotojui nežinant.", "Collection took place without the user's knowledge."],
      ["Kaip užtikrinti privatumą?", "How can we ensure privacy?"],
    ]),
    L("Accountability", [
      ["skaidrumas", "transparency"],
      ["atsakyti", "to be accountable", "to answer"],
      ["žala", "harm", "damage"],
      ["spraga", "gap", "loophole"],
      ["šalinti", "to remove"],
      ["etika", "ethics"],
    ], [
      ["Kas atsakys už žalą?", "Who will be held responsible for the damage?"],
      ["Skaidrumo vis dar trūksta.", "Transparency is still lacking."],
      ["Spragą pavyko pašalinti.", "The gap was closed.", "We managed to close the gap."],
      ["Klausimą svarstė etikos komisija.", "The ethics committee considered the issue."],
      ["Galutinį sprendimą priima žmogus.", "A human makes the final decision."],
    ]),
  ], { title: "An unknown voice", lines: [
      ["Rūta", "Atpažinai balsą įraše?", "Did you recognise the voice on the recording?"],
      ["Matas", "Skamba kaip mano, bet to niekada nesakiau.", "It sounds like mine but I never said that."],
      ["Rūta", "Tai modelio sukurtas pavyzdys.", "It is a sample generated by a model."],
      ["Matas", "Iš kur gavote mano balso įrašų?", "Where did you get recordings of my voice?"],
      ["Rūta", "Iš pernykštės paskaitos.", "From last year's lecture."],
      ["Matas", "Sutikau, kad ją įrašytų.", "I agreed to have it recorded."],
      ["Rūta", "O dėl balso atkūrimo nesitarėme?", "And we did not agree on recreating your voice?"],
      ["Matas", "Būtent. Tai du skirtingi dalykai.", "Exactly. Those are two different things."],
    ], q: [
      ["What was recorded?",["A lecture", "A private call", "A concert"]],
      ["What does Matas question?",["Permission to recreate his voice", "The lecture date", "The sound quality"]],
    ] }),
  U("Language and literature", "Compare narrative voices and translation choices", `
    <h3>A voice inside a text</h3>
    <p><b>Pasakotojo akimis</b> literally means through the narrator's eyes. The instrumental <b>akimis</b> marks a viewpoint.</p>
    <h3>What is left unsaid</h3>
    <p><b>Ne tiek ... kiek</b> shifts emphasis. <b>Ne tiek liūdnas, kiek ironiškas</b> means ironic more than sad.</p>`, [
    L("Narration", [
      ["pasakotojas", "narrator"],
      ["veiksmas", "action"],
      ["siužeto vingis", "plot twist"],
      ["ištrauka", "excerpt"],
      ["apysaka", "novella"],
      ["žvilgsnis", "glance", "gaze"],
    ], [
      ["Veiksmas vyksta uoste.", "The story takes place in a port."],
      ["Pasakotoju ne visada galima pasitikėti.", "The narrator cannot always be trusted."],
      ["Ištrauka paimta iš apysakos.", "The excerpt is taken from a novella."],
      ["Šio siužeto vingio nesitikėjau.", "I did not expect this plot twist."],
      ["Pasaulį matome vaiko akimis.", "We see the world through a child's eyes."],
    ]),
    L("Style", [
      ["stilius", "style"],
      ["autoriaus žodynas", "author's vocabulary"],
      ["posakis", "saying", "expression"],
      ["užuomina", "hint", "allusion"],
      ["pažodžiui", "literally"],
      ["perkeltine prasme", "figuratively"],
    ], [
      ["Šio posakio neversčiau pažodžiui.", "I would not translate this expression literally."],
      ["Žodis pavartotas perkeltine prasme.", "The word is used figuratively."],
      ["Užuominą suprato ne visi.", "Not everyone understood the allusion."],
      ["Stilius ne tiek sausas, kiek santūrus.", "The style is restrained rather than dry."],
      ["Autoriaus žodynas itin turtingas.", "The author's vocabulary is particularly rich."],
    ]),
    L("Translation", [
      ["vertimas", "translation"],
      ["vertėja", "translator (female)"],
      ["originalas", "original"],
      ["atspalvis", "shade", "nuance"],
      ["atitikmuo", "equivalent term"],
      ["prarasti", "to lose"],
    ], [
      ["Vertime prarastas prasmės atspalvis.", "A shade of meaning was lost in translation."],
      ["Vertėja nerado tikslaus atitikmens.", "The translator found no exact equivalent."],
      ["Originale sakinys trumpesnis.", "The sentence is shorter in the original."],
      ["Kaip perteikti tarmę?", "How can we convey the dialect?"],
      ["Vertimas skamba natūraliai.", "The translation sounds natural."],
    ]),
  ], { title: "A single word", lines: [
      ["Ieva", "Kodėl išbraukei žodį „namelis“?", "Why did you cross out the word “namelis”?"],
      ["Lukas", "Originale namas visai nemažas.", "In the original the house is quite big."],
      ["Ieva", "Mažybinė forma gali rodyti ir švelnumą.", "A diminutive can also express affection."],
      ["Lukas", "Bet pasakotojas to namo nekenčia.", "But the narrator hates that house."],
      ["Ieva", "Perskaityk, kas čia kalba.", "Read who is speaking here."],
      ["Lukas", "Ak, tai jo motinos laiškas.", "Oh, it is a letter from his mother."],
      ["Ieva", "Jai tas namas brangus.", "That house is dear to her."],
      ["Lukas", "Grąžinu namelį.", "The little house goes back in."],
    ], q: [
      ["Why does Lukas object at first?",["The house is big", "The word is foreign", "The house is gone"]],
      ["Whose viewpoint matters here?",["The mother's", "The son's", "The translator's"]],
    ] }),
  U("Medicine and bioethics", "Discuss patient choice and ethical dilemmas", `
    <h3>Whose choice?</h3>
    <p><b>Leisti pacientui pasirinkti</b> uses the dative for the person allowed to act. <b>Paciento pasirinkimas</b> uses the genitive for the person making the choice.</p>
    <h3>Points in conflict</h3>
    <p>Pair <b>viena vertus</b> with <b>kita vertus</b> to examine two sides of a difficult question.</p>`, [
    L("Care", [
      ["gydymas", "treatment"],
      ["diagnozė", "diagnosis"],
      ["būklė", "condition (state)", "state"],
      ["slauga", "nursing care"],
      ["ligoninė", "hospital"],
      ["procedūra", "procedure"],
    ], [
      ["Gydymą aptarėme su paciente.", "We discussed the treatment with the patient."],
      ["Diagnozė dar nepatvirtinta.", "The diagnosis has not yet been confirmed."],
      ["Būklė išliko stabili.", "The condition remained stable."],
      ["Ligoninėje trūksta slaugos darbuotojų.", "The hospital lacks nursing staff."],
      ["Kas paaiškins procedūros eigą?", "Who will explain what the procedure involves?"],
    ]),
    L("Choice", [
      ["autonomija", "autonomy"],
      ["valia", "will", "volition"],
      ["informuoti", "to inform"],
      ["apsispręsti", "to make up one's mind"],
      ["pasekmė", "consequence"],
      ["orumas", "dignity"],
    ], [
      ["Svarbu gerbti paciento valią.", "It is important to respect the patient's wishes."],
      ["Jai paliko laiko apsispręsti.", "They gave her time to decide."],
      ["Pacientę informavo apie pasekmes.", "The patient was informed of the consequences."],
      ["Kaip išsaugoti žmogaus orumą?", "How can we preserve human dignity?"],
      ["Autonomija reiškia ir teisę atsisakyti.", "Autonomy also means the right to refuse."],
    ]),
    L("Dilemmas", [
      ["dilema", "dilemma"],
      ["išteklius", "resource"],
      ["pirmenybė", "priority", "preference"],
      ["poreikis", "need (noun)"],
      ["pusiausvyra", "balance"],
      ["teisingumas", "justice", "fairness"],
    ], [
      ["Ištekliai riboti.", "Resources are limited."],
      ["Kam teikti pirmenybę?", "Who should be given priority?", "What should take priority?"],
      ["Poreikiai skiriasi.", "Needs differ."],
      ["Tenka ieškoti pusiausvyros.", "We have to find a balance."],
      ["Tai ir teisingumo klausimas.", "This is also a question of fairness."],
    ]),
  ], { title: "A seat at the table", lines: [
      ["Rūta", "Ar jau nusprendėte dėl slaugos?", "Have you decided about nursing care?"],
      ["Matas", "Kalbėjomės su gydytoja ir broliu.", "I spoke with the doctor and my brother."],
      ["Rūta", "O ko norėtų mama?", "And what would Mum like?"],
      ["Matas", "Manėme, kad ji norės likti namie.", "We thought she would want to stay at home."],
      ["Rūta", "Ar jos paklausėte?", "Did you ask her?"],
      ["Matas", "Ji paprašė parodyti abi vietas.", "She asked to see both places."],
      ["Rūta", "Vadinasi, dar neapsisprendė?", "So she has not decided yet?"],
      ["Matas", "Ne, bet aiškiai pasakė, kad spręs pati.", "No, but she made it clear she would decide herself."],
    ], q: [
      ["What had the family assumed?",["She wanted to stay home", "She wanted to travel", "She had decided"]],
      ["What does the mother request?",["To see both places", "More visitors", "A new doctor"]],
    ] }),
  U("Cities and architecture", "Evaluate a neighbourhood plan and its impact", `
    <h3>Intended use</h3>
    <p><b>Skirtas</b> agrees with the thing designed. Its users take the dative. <b>Pėstiesiems skirta erdvė</b> means a space intended for pedestrians.</p>
    <h3>Replacing something</h3>
    <p>Use <b>vietoj</b> with the genitive. In <b>vietoj sandėlio</b> the warehouse is what will be replaced.</p>`, [
    L("Planning", [
      ["užstatymas", "built development"],
      ["kvartalas", "city block"],
      ["erdvė", "space"],
      ["planavimas", "planning"],
      ["tankis", "density"],
      ["paskirtis", "intended use"],
    ], [
      ["Kvartalo užstatymas tankus.", "The block is densely built up."],
      ["Pasikeitė pastato paskirtis.", "The use of the building has changed."],
      ["Gyventojų tankis didėja.", "Population density is increasing."],
      ["Trūksta viešųjų erdvių.", "Public spaces are lacking."],
      ["Į planavimą įtraukė gyventojus.", "Residents were involved in planning."],
    ]),
    L("Buildings", [
      ["fasadas", "facade"],
      ["vidinis kiemas", "interior courtyard"],
      ["paveldas", "heritage"],
      ["atnaujinti", "to renovate"],
      ["pastatas", "building"],
      ["aukštis", "height"],
    ], [
      ["Pastato fasadas atnaujintas.", "The building's facade has been renovated."],
      ["Langai atsiveria į vidinį kiemą.", "The windows overlook the inner courtyard."],
      ["Pastatų aukštis ribojamas.", "Building height is restricted."],
      ["Kaip išsaugoti paveldą?", "How can we preserve our heritage?"],
      ["Vietoj sandėlio iškils biblioteka.", "A library will rise in place of the warehouse."],
    ]),
    L("Access", [
      ["pėsčiasis", "pedestrian"],
      ["šaligatvis", "pavement", "sidewalk"],
      ["srautas", "flow", "stream"],
      ["pritaikyti", "to adapt"],
      ["judumas", "mobility"],
      ["prieiga", "access"],
    ], [
      ["Gatvė skirta pėstiesiems.", "The street is for pedestrians."],
      ["Šaligatvis staiga susiaurėja.", "The pavement suddenly narrows."],
      ["Eismo srautas sumažėjo.", "Traffic flow has decreased."],
      ["Įėjimą pritaikė visiems.", "The entrance was adapted for everyone."],
      ["Prieiga prie upės liko atvira.", "Access to the river remained open."],
    ]),
  ], { title: "A line on a plan", lines: [
      ["Rūta", "Ką reiškia ši punktyrinė linija?", "What does this dotted line mean?"],
      ["Matas", "Čia numatytas takas į mokyklą.", "A path to school is planned here."],
      ["Rūta", "Bet vaikai jau turi taką.", "But the children already have a path."],
      ["Matas", "Plane jo nėra.", "It is not on the plan."],
      ["Rūta", "Pažiūrėk pro langą. Matai tą juostą žolėje?", "Look out of the window. See that strip in the grass?"],
      ["Matas", "Ji kerta visą kvartalą įstrižai.", "It cuts diagonally across the whole block."],
      ["Rūta", "Taip vaikai sutaupo dešimt minučių.", "That way the children save ten minutes."],
      ["Matas", "Tuomet taisykime planą.", "Then let us revise the plan."],
    ], q: [
      ["What reveals the existing path?",["A strip in the grass", "A sign", "A map"]],
      ["Why do children use it?",["It saves time", "It is paved", "It is lit"]],
    ] }),
  U("Values and ideas", "Define a value and question a premise", `
    <h3>Abstract nouns</h3>
    <p>Many adjectives form abstract nouns in <b>-umas</b>. Compare <b>atviras</b> (open) with <b>atvirumas</b> (openness).</p>
    <h3>Distinguishing ideas</h3>
    <p>Use <b>skirti</b> with an accusative and <b>nuo</b> with a genitive. <b>Skirti norą nuo poreikio</b> means to distinguish a wish from a need.</p>`, [
    L("Principles", [
      ["vertybė", "value", "principle"],
      ["sąžinė", "conscience"],
      ["sąžiningumas", "honesty"],
      ["pagarba", "respect"],
      ["atsidavimas", "dedication"],
      ["atvirumas", "openness"],
    ], [
      ["Kokias vertybes giname?", "What values are we defending?"],
      ["Sąžinė neleido tylėti.", "My conscience would not let me stay silent."],
      ["Sąžiningumas reikalauja drąsos.", "Honesty requires courage."],
      ["Pagarba nereiškia pritarimo.", "Respect does not mean agreement."],
      ["Vertinu tavo atvirumą.", "I appreciate your openness."],
    ]),
    L("Meaning", [
      ["laimė", "happiness"],
      ["gerovė", "welfare", "prosperity"],
      ["būtis", "existence"],
      ["prasmės paieškos", "search for meaning"],
      ["mąstyti", "to think deeply"],
      ["apibrėžti", "to define"],
    ], [
      ["Kaip apibrėžtum laimę?", "How would you define happiness?"],
      ["Gerovė priklauso ne vien nuo pajamų.", "Well-being depends on more than income."],
      ["Knyga kelia būties klausimus.", "The book raises questions of existence."],
      ["Prasmės paieškos tęsiasi.", "The search for meaning continues."],
      ["Abejonės skatina mąstyti.", "Doubts encourage reflection."],
    ]),
    L("Responsibility", [
      ["riba", "boundary", "limit"],
      ["laisva valia", "free will"],
      ["prievolė", "obligation"],
      ["pasirinkti", "to choose"],
      ["prisiimti", "to assume", "to take on"],
      ["atskirti", "to distinguish"],
    ], [
      ["Kur baigiasi mano laisvė?", "Where does my freedom end?"],
      ["Ar tai laisva valia priimtas sprendimas?", "Was this decision made freely?"],
      ["Sunku atskirti norą nuo poreikio.", "It is hard to distinguish a wish from a need."],
      ["Ji prisiėmė atsakomybę.", "She took responsibility."],
      ["Ne kiekviena prievolė užrašyta.", "Not every obligation is written down."],
    ]),
  ], { title: "The found notebook", lines: [
      ["Rūta", "Radau sąsiuvinį su eilėraščiais.", "I found a notebook of poems."],
      ["Matas", "Ar žinai, kieno jis?", "Do you know whose it is?"],
      ["Rūta", "Pirmame puslapyje yra vardas ir numeris.", "There is a name and a number on the first page."],
      ["Matas", "Tada paskambink.", "Then call."],
      ["Rūta", "Bet vieną eilėraštį norėčiau perskaityti per renginį.", "But I would like to read one poem at an event."],
      ["Matas", "Ar autorius sutiktų?", "Would the author agree?"],
      ["Rūta", "Nežinau. Gal jis net nenori būti žinomas.", "I do not know. Maybe he does not even want to be known."],
      ["Matas", "Štai dar viena priežastis paskambinti.", "There is another reason to call."],
    ], q: [
      ["What makes contact possible?",["A number on page one", "A friend", "A public notice"]],
      ["What needs permission?",["A public reading", "Returning the book", "Making a call"]],
    ] }),
);

Object.assign(C.gloss, {
  "vadovaus": "will lead", "grupei": "group", "pavesta": "assigned", "parengti": "to prepare", "planą": "plan", "vadovas": "manager", "viršijo": "exceeded", "įgaliojimus": "authority", "paskirstysime": "we will distribute", "pasitiki": "trusts",
  "pavaldiniais": "subordinates", "pirmininkaus": "will chair", "posėdžiui": "meeting", "papildykime": "let us add to", "darbotvarkę": "agenda", "klausimu": "item", "klausimą": "question", "atskirai": "separately", "pastabą": "comment", "įrašė": "entered",
  "protokolą": "minutes", "atidėtas": "postponed", "savaitei": "for a week", "artėja": "is approaching", "galutinis": "final", "vertinsime": "we will assess", "pažangą": "progress", "vykdome": "we carry out", "įsipareigojimus": "commitments", "grįžtamojo": "return (feedback)",
  "ryšio": "connection", "nuspręsdama": "deciding", "išklausė": "listened to", "kolegas": "colleagues", "įtikino": "convinced", "pašnekovą": "conversation partner", "pabrėžė": "emphasised", "skirtumą": "difference", "kalbėtojas": "speaker", "apeliavo": "appealed",
  "jausmus": "feelings", "abejinga": "indifferent", "pripažįstu": "I acknowledge", "suklydau": "I made a mistake", "sutikčiau": "I would agree", "viena": "one", "prieštaravimų": "objections", "patvirtino": "approved / confirmed", "nedaug": "little", "pateikite": "provide",
  "konkretų": "specific", "pavyzdį": "example", "ta": "that", "neturime": "we do not have", "neturėjo": "did not have", "pasirinkimo": "choice", "tas": "that", "pats": "same", "įsigalios": "will enter into force", "biudžetą": "budget",
  "įstaigą": "institution", "finansuoja": "funds", "kreipiausi": "I applied", "savivaldybę": "municipality", "atstovauja": "represents", "valstybei": "state", "prašymą": "application", "pateikiau": "I submitted", "raštu": "in writing", "pridėkite": "attach",
  "pažymos": "certificate", "kopiją": "copy", "neišduotas": "not issued", "antro": "second", "priedo": "attachment", "atmestas": "rejected", "paaiškinimo": "explanation", "įstatymą": "law", "būtinas": "necessary", "numato": "provides for",
  "išimtį": "exception", "pratęstas": "extended", "nurodyti": "to specify", "adresą": "address", "tvarkomi": "processed", "taisykles": "rules", "blaško": "distracts", "dėmesį": "attention", "apgauna": "deceives", "kinta": "changes",
  "reaguojame": "we respond", "dirgiklius": "stimuli", "remiasi": "is based on", "pastebėti": "to notice", "šališkumą": "bias", "jo": "his", "išankstinė": "prior", "paneigė": "refuted", "prielaidą": "assumption", "lemia": "determines",
  "elgesį": "behaviour", "nutylėjo": "withheld", "atsakymą": "answer", "pasidavė": "gave in", "pirmam": "first", "impulsui": "impulse", "susilaikiau": "I refrained", "veikė": "worked", "trumpai": "briefly", "atvyko": "arrived",
  "derybas": "negotiations", "šaliai": "country", "šalių": "of countries", "pagerėjo": "improved", "ambasadoje": "at the embassy", "delegacijos": "delegation", "vardu": "on behalf of", "išaugo": "increased", "importą": "imports", "šalys": "countries",
  "kitos": "other", "sutriko": "was disrupted", "prekių": "goods", "keičia": "changes", "rinką": "market", "abiejų": "both", "interesai": "interests", "sutampa": "coincide", "sutiko": "agreed", "konfliktą": "conflict",
  "išspręsti": "to resolve", "sąjungininkai": "allies", "siekia": "seek", "taikos": "peace", "bendradarbiavimo": "cooperation", "atpažįsta": "recognises", "balsus": "voices", "matuojamas": "measured", "kartoja": "repeats", "senas": "old",
  "vertėjų": "translators", "parinko": "chose", "mokymo": "training", "duomenis": "data", "davė": "gave", "sutikimą": "consent", "asmens": "person", "įrašai": "recordings", "saugomi": "stored", "metus": "for a year",
  "vyko": "took place", "vartotojui": "to the user", "nežinant": "without knowing", "užtikrinti": "to ensure", "privatumą": "privacy", "atsakys": "will answer", "žalą": "damage", "skaidrumo": "transparency", "spragą": "gap", "pašalinti": "to remove",
  "svarstė": "considered", "etikos": "ethics", "komisija": "committee", "galutinį": "final", "priima": "makes / accepts", "žmogus": "human being", "vyksta": "takes place", "uoste": "at a port", "pasakotoju": "narrator", "visada": "always",
  "paimta": "taken", "apysakos": "novella", "šio": "this", "siužeto": "plot", "vingio": "twist", "nesitikėjau": "I did not expect", "pasaulį": "world", "matome": "we see", "vaiko": "child", "akimis": "through the eyes",
  "posakio": "expression", "neversčiau": "I would not translate", "žodis": "word", "pavartotas": "used", "perkeltine": "figurative", "prasme": "in a sense", "užuominą": "allusion", "suprato": "understood", "tiek": "as much", "sausas": "dry",
  "santūrus": "restrained", "autoriaus": "author", "itin": "particularly", "turtingas": "rich", "vertime": "in translation", "prarastas": "lost", "prasmės": "meaning", "nerado": "did not find", "tikslaus": "exact", "atitikmens": "equivalent",
  "originale": "in the original", "sakinys": "sentence", "perteikti": "to convey", "tarmę": "dialect", "skamba": "sounds", "natūraliai": "naturally", "gydymą": "treatment", "aptarėme": "we discussed", "paciente": "patient", "nepatvirtinta": "unconfirmed",
  "stabili": "stable", "ligoninėje": "in hospital", "slaugos": "nursing", "darbuotojų": "workers", "paaiškins": "will explain", "procedūros": "procedure", "eigą": "course", "gerbti": "to respect", "paciento": "patient", "valią": "will",
  "pacientę": "patient", "informavo": "informed", "pasekmes": "consequences", "išsaugoti": "to preserve", "žmogaus": "human", "orumą": "dignity", "reiškia": "means", "ištekliai": "resources", "riboti": "limited", "teikti": "to give",
  "pirmenybę": "priority", "poreikiai": "needs", "tenka": "one has to", "ieškoti": "to look for", "pusiausvyros": "balance", "teisingumo": "justice", "kvartalo": "city block", "tankus": "dense", "pastato": "building", "gyventojų": "residents",
  "viešųjų": "public", "erdvių": "spaces", "planavimą": "planning", "įtraukė": "involved", "gyventojus": "residents", "atnaujintas": "renovated", "atsiveria": "open onto", "vidinį": "inner", "kiemą": "yard", "pastatų": "buildings",
  "ribojamas": "restricted", "paveldą": "heritage", "vietoj": "in place of", "sandėlio": "warehouse", "iškils": "will rise", "pėstiesiems": "for pedestrians", "susiaurėja": "narrows", "eismo": "traffic", "įėjimą": "entrance", "pritaikė": "adapted",
  "atvira": "open", "kokias": "what", "vertybes": "values", "giname": "we defend", "neleido": "did not allow", "reikalauja": "requires", "nereiškia": "does not mean", "pritarimo": "approval", "vertinu": "I value", "atvirumą": "openness",
  "apibrėžtum": "you would define", "laimę": "happiness", "vien": "only", "pajamų": "income", "kelia": "raises", "būties": "existence", "klausimus": "questions", "paieškos": "search", "tęsiasi": "continues", "abejonės": "doubts",
  "skatina": "encourages", "priimtas": "made", "norą": "wish", "poreikio": "need", "prisiėmė": "took on", "atsakomybę": "responsibility", "kiekviena": "every", "užrašyta": "written down",
  // Additional forms in the story dialogues.
  "rašys": "will write", "ataskaitą": "report", "protokole": "in the minutes", "parašyta": "written",
  "grupė": "group", "laukėme": "we waited", "vieni": "one another", "kitų": "others", "pasidalyti": "to divide up",
  "skyriais": "sections", "sujungs": "will combine", "gausiu": "I will receive", "tekstus": "texts",
  "penktadienio": "Friday", "įrašykime": "let us record", "pradėsi": "you will start", "kalbą": "speech / language",
  "pasakysiu": "I will say", "išleidžia": "spends", "apšvietimui": "for lighting", "įtikins": "will convince",
  "siūlai": "you suggest", "paklausk": "ask", "tamsia": "dark", "prisimins": "will remember",
  "duobę": "pothole", "stoties": "station", "rodyk": "show", "taigi": "so", "biudžetas": "budget",
  "pranešimą": "notice", "kurio": "which", "prašyme": "in the application", "atskirame": "separate",
  "lape": "on a sheet", "rasti": "to find", "lapą": "sheet", "pridėtas": "attached", "pranešimo": "notice",
  "trūkstamą": "missing", "priedą": "attachment", "patys": "themselves", "septynias": "seven",
  "minutes": "minutes", "pusvalandis": "half an hour", "žiūrėjai": "you were looking", "veikei": "you were doing",
  "skaičiau": "I was reading", "romano": "novel", "turbūt": "probably", "nepastebėjai": "you did not notice",
  "vėluojame": "we are late", "nespėjau": "I did not have time", "laive": "on a boat", "skiria": "separates",
  "abi": "both", "nenorėjo": "did not want", "vykti": "to go", "priimti": "to receive", "svečius": "guests",
  "kieno": "whose", "laivas": "ship", "bendras": "shared", "keltas": "ferry", "deramasi": "negotiations are underway",
  "pakeis": "will replace", "keltą": "ferry", "atpažinai": "you recognised", "įraše": "in the recording",
  "nesakiau": "I did not say", "modelio": "model", "sukurtas": "created", "gavote": "you got",
  "įrašų": "recordings", "pernykštės": "last year's", "paskaitos": "lecture", "sutikau": "I agreed",
  "įrašytų": "would record", "atkūrimo": "recreation", "nesitarėme": "we did not agree", "skirtingi": "different",
  "dalykai": "things", "išbraukei": "you crossed out", "nemažas": "quite big", "mažybinė": "diminutive",
  "forma": "form", "rodyti": "to show", "švelnumą": "affection", "nekenčia": "hates", "motinos": "mother's",
  "brangus": "dear / expensive", "grąžinu": "I am putting back", "namelį": "little house",
  "nusprendėte": "you decided", "gydytoja": "doctor", "broliu": "brother", "norėtų": "would like",
  "manėme": "we thought", "norės": "will want", "paklausėte": "you asked", "parodyti": "to show",
  "vietas": "places", "neapsisprendė": "has not decided", "aiškiai": "clearly", "spręs": "will decide",
  "punktyrinė": "dotted", "linija": "line", "numatytas": "planned", "juostą": "strip", "kerta": "crosses",
  "kvartalą": "city block", "įstrižai": "diagonally", "sutaupo": "saves", "taisykime": "let us correct",
  "sąsiuvinį": "notebook", "eilėraščiais": "poems", "puslapyje": "on a page", "numeris": "number",
  "renginį": "event", "sutiktų": "would agree", "nenori": "does not want", "žinomas": "known",
  "paskambinti": "to phone",
});
})();
