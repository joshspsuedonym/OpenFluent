// OpenFluent Lithuanian, B1.
(() => {
const C = window.OL_COURSES.lt;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U("Housing", "Ask about rent, report faults and plan a move", `
    <h3>Renting from someone</h3>
    <p><b>Nuomotis</b> describes renting for yourself. A landlord can say <b>išnuomoju butą</b> (I am letting a flat).</p>
    <h3>What is included?</h3>
    <p><b>Įskaičiuota</b> agrees with a feminine subject like <b>elektra</b>. Use <b>įskaičiuoti</b> for plural <b>mokesčiai</b>.</p>`, [
    L("Rent", [
      ["nuoma", "rent"],
      ["nuomotis", "to rent for oneself"],
      ["savininkas", "owner"],
      ["užstatas", "deposit"],
      ["skelbimas", "advertisement"],
      ["mėnuo", "month"],
    ], [
      ["Norime nuomotis butą.", "We want to rent a flat.", "We want to rent an apartment."],
      ["Mačiau jūsų skelbimą.", "I saw your ad.", "I saw your advertisement."],
      ["Kiek kainuoja nuoma per mėnesį?", "How much is the rent per month?", "How much is the monthly rent?"],
      ["Savininkas prašo užstato.", "The owner is asking for a deposit."],
      ["Ar užtenka vieno mėnesio nuomos?", "Is one month's rent enough?"],
    ]),
    L("Faults", [
      ["kranas", "tap", "faucet"],
      ["teka", "flows", "leaks"],
      ["šildymas", "heating"],
      ["elektra", "electricity"],
      ["siena", "wall"],
      ["drėgna", "damp"],
    ], [
      ["Virtuvėje teka kranas.", "The kitchen tap is leaking.", "The tap in the kitchen leaks."],
      ["Neveikia šildymas.", "The heating is not working.", "The heating does not work."],
      ["Ar elektra įskaičiuota?", "Is electricity included?"],
      ["Ši siena drėgna.", "This wall is damp."],
      ["Reikės kviesti meistrą.", "We will have to call a repairman.", "We will need to call someone to fix it."],
    ]),
    L("Moving", [
      ["kraustytis", "to move out or in"],
      ["baldai", "furniture"],
      ["dėžė", "box"],
      ["liftas", "lift", "elevator"],
      ["kaimynas", "neighbour"],
      ["nešti", "to carry"],
    ], [
      ["Kada kraustotės?", "When are you moving?"],
      ["Baldai netelpa į liftą.", "The furniture does not fit in the lift."],
      ["Kaimynas padėjo nešti dėžes.", "A neighbour helped carry the boxes."],
      ["Šita dėžė per sunki.", "This box is too heavy."],
      ["Gyvensime trečiame aukšte.", "We will live on the third floor.", "We will be living on the third floor."],
    ]),
  ], { title: "Up the stairs", lines: [
      ["Ieva", "Lifte nėra vietos.", "There is no room in the lift."],
      ["Lukas", "Pirmiausia išneškime dėžes.", "Let us take the boxes out first."],
      ["Ieva", "Vis tiek stalas netelpa.", "The table still will not fit."],
      ["Lukas", "Gal nusukime kojas?", "Shall we unscrew the legs?"],
      ["Ieva", "Jos priklijuotos.", "They are glued on."],
      ["Lukas", "Gerai, lipam laiptais.", "Fine, we are taking the stairs."],
    ], q: [
      ["What will not fit?",["A table", "A chair", "A bed"]],
      ["Why leave the legs on?",["They are glued on", "They are short", "They are missing"]],
    ] }),
  U("Education", "Choose a course and talk about exams", `
    <h3>Signing up</h3>
    <p>Use <b>į</b> with the accusative in <b>užsirašyti į kursus</b>. The noun <b>kursai</b> is plural even for one course of classes.</p>
    <h3>Taking or passing?</h3>
    <p><b>Laikyti egzaminą</b> means to take an exam. The prefix in <b>išlaikyti</b> tells us the result was a pass.</p>`, [
    L("Courses", [
      ["kursai", "course", "classes"],
      ["paskaita", "lecture"],
      ["studentas", "university student"],
      ["dėstytoja", "lecturer"],
      ["universitetas", "university"],
      ["užsirašyti", "to sign up"],
    ], [
      ["Užsirašiau į kursus.", "I signed up for a course.", "I enrolled in a course."],
      ["Paskaita truko valandą.", "The lecture lasted an hour."],
      ["Studentai laukia dėstytojos.", "The students are waiting for the lecturer."],
      ["Ji studijuoja universitete.", "She studies at university.", "She is studying at university."],
      ["Kada baigiasi kursai?", "When does the course end?", "When do classes finish?"],
    ]),
    L("Study", [
      ["užduotis", "task", "assignment"],
      ["klaida", "mistake"],
      ["taisyklė", "rule"],
      ["pakartoti", "to repeat", "to revise"],
      ["paaiškinti", "to explain"],
      ["žodynas", "dictionary"],
    ], [
      ["Nesupratau užduoties.", "I did not understand the assignment.", "I did not understand the task."],
      ["Radau dvi klaidas.", "I found two mistakes.", "I found two errors."],
      ["Gal galite pakartoti?", "Could you repeat that?", "Can you say that again?"],
      ["Paaiškink man šią taisyklę.", "Explain this rule to me."],
      ["Žodynas liko namie.", "I left the dictionary at home.", "The dictionary is still at home."],
    ]),
    L("Exams", [
      ["egzaminas", "exam"],
      ["pažymys", "grade", "mark"],
      ["išlaikyti", "to pass an exam"],
      ["ruoštis", "to prepare"],
      ["rezultatas", "result"],
      ["jaudintis", "to worry", "be nervous"],
    ], [
      ["Rytoj laikysiu egzaminą.", "I am taking an exam tomorrow.", "I will take the exam tomorrow."],
      ["Kaip ruošeisi egzaminui?", "How did you prepare for the exam?"],
      ["Gavau gerą pažymį.", "I got a good grade.", "I got a good mark."],
      ["Ji išlaikė visus egzaminus.", "She passed all her exams."],
      ["Dar nežinau rezultatų.", "I do not know the results yet."],
    ]),
  ], { title: "One more try", lines: [
      ["Lukas", "Kodėl vėl skaitai tą pačią knygą?", "Why are you reading the same book again?"],
      ["Ieva", "Rytoj egzaminas, o aš jaudinuosi.", "The exam is tomorrow and I am nervous."],
      ["Lukas", "Duok man knygą. Aš tavęs paklausinėsiu.", "Give me the book. I will quiz you."],
      ["Ieva", "Tik neklausk datų.", "Just do not ask about dates."],
      ["Lukas", "Gerai. Kada prasideda egzaminas?", "Fine. When does the exam start?"],
      ["Ieva", "Devintą! Šitą tikrai žinau.", "At nine! I definitely know that one."],
    ], q: [
      ["What is Ieva studying for?",["An exam", "A lecture", "A job interview"]],
      ["What does she want to avoid?",["Dates", "Names", "Places"]],
    ] }),
  U("Complaints", "Describe a faulty order and request a refund", `
    <h3>The wrong item</h3>
    <p>Use <b>ne tą</b> with an accusative object. <b>Gavau ne tą dydį</b> means I got the wrong size.</p>
    <h3>A polite request</h3>
    <p><b>Gal galėtumėte</b> softens a request to a stranger. Follow it with an infinitive like <b>pakeisti</b> (to replace).</p>`, [
    L("Orders", [
      ["užsakymas", "order"],
      ["prekė", "item", "product"],
      ["pristatymas", "delivery"],
      ["vėluoti", "to be late"],
      ["gauti", "to receive"],
      ["siuntinys", "package"],
    ], [
      ["Mano užsakymas vėluoja.", "My order is late.", "My order is delayed."],
      ["Ar pristatymas nemokamas?", "Is delivery free?", "Is shipping free?"],
      ["Gavau ne tą prekę.", "I received the wrong item.", "I got the wrong product."],
      ["Siuntinys atėjo vakar.", "The parcel arrived yesterday.", "The package came yesterday."],
      ["Trūksta vienos prekės.", "One item is missing."],
    ]),
    L("Faults", [
      ["sulūžęs", "broken (in pieces)"],
      ["įbrėžimas", "scratch"],
      ["skylė", "hole"],
      ["trūksta", "is missing"],
      ["kokybė", "quality"],
      ["nusivyliau", "I was disappointed"],
    ], [
      ["Kėdės koja sulūžusi.", "The chair leg is broken."],
      ["Ant ekrano yra įbrėžimas.", "There is a scratch on the screen."],
      ["Marškiniuose skylė.", "There is a hole in the shirt."],
      ["Trūksta vieno mygtuko.", "One button is missing."],
      ["Nusivyliau kokybe.", "I was disappointed with the quality.", "I am disappointed with the quality."],
    ]),
    L("Returns", [
      ["grąžinti", "to return something"],
      ["pakeisti", "to replace", "to change"],
      ["kvitas", "receipt"],
      ["garantija", "warranty", "guarantee"],
      ["skundas", "complaint"],
      ["pinigai", "money"],
    ], [
      ["Norėčiau grąžinti šiuos batus.", "I would like to return these shoes."],
      ["Ar išsaugojote kvitą?", "Did you keep the receipt?", "Have you kept the receipt?"],
      ["Garantija dar galioja.", "The warranty is still valid."],
      ["Gal galėtumėte pakeisti prekę?", "Could you replace the item?", "Could you exchange the product?"],
      ["Kada grąžinsite pinigus?", "When will you refund me?", "When will you return the money?"],
    ]),
  ], { title: "A pair of left shoes", lines: [
      ["Rūta", "Norėčiau pakeisti vieną batą.", "I would like to exchange one shoe."],
      ["Matas", "Tik vieną? Ar netinka dydis?", "Just one? Is the size wrong?"],
      ["Rūta", "Dydis geras, bet abu batai kairės kojos.", "The size is right but both shoes are for the left foot."],
      ["Matas", "Parodykite dėžę.", "Show me the box."],
      ["Rūta", "Štai. Turiu ir kvitą.", "Here. I have the receipt too."],
      ["Matas", "O štai ir dėžė su dviem dešiniais batais!", "And here is the box with two right shoes!"],
    ], q: [
      ["What is wrong?",["Both shoes are left shoes", "The size", "The colour"]],
      ["What proof of purchase is there?",["A receipt", "A photo", "A letter"]],
    ] }),
  U("Relationships", "Invite a friend and make peace after a quarrel", `
    <h3>An invitation</h3>
    <p>Use <b>pas</b> with the accusative for a visit to someone. Compare <b>pas mane</b> (at my place) and <b>pas mus</b> (at our place).</p>
    <h3>Making up</h3>
    <p><b>Atsiprašau už</b> introduces an apology for something. <b>Atleisk man</b> literally asks the other person to forgive you.</p>`, [
    L("Invitations", [
      ["kviesti", "to invite"],
      ["svečias", "guest"],
      ["gimtadienis", "birthday"],
      ["šventė", "celebration"],
      ["ateiti", "to come"],
      ["pas", "at someone's place"],
    ], [
      ["Kviečiu tave į gimtadienį.", "I am inviting you to my birthday party."],
      ["Ar ateisi pas mus?", "Will you come to our place?", "Are you coming over?"],
      ["Laukiame svečių.", "We are expecting guests.", "We are waiting for guests."],
      ["Šventė vyks sode.", "The party will be in the garden.", "The celebration will take place in the garden."],
      ["Ačiū už kvietimą.", "Thank you for the invitation.", "Thanks for inviting me."],
    ]),
    L("Arguments", [
      ["susipykti", "to fall out"],
      ["ginčas", "argument"],
      ["kaltas", "at fault", "guilty"],
      ["atleisti", "to forgive"],
      ["atsiprašyti", "to apologise"],
      ["susitaikyti", "to make up"],
    ], [
      ["Vakar susipykome.", "We had a fight yesterday.", "We fell out yesterday."],
      ["Dėl ko kilo ginčas?", "What was the argument about?", "What caused the argument?"],
      ["Aš kaltas.", "It is my fault.", "I am to blame.", "~Aš kalta."],
      ["Atleisk man.", "Forgive me.", "Please forgive me."],
      ["Mes jau susitaikėme.", "We have already made up."],
    ]),
    L("Close friends", [
      ["meilė", "love"],
      ["pora", "couple", "pair"],
      ["pasitikėti", "to trust"],
      ["pasiilgti", "to miss someone"],
      ["dalytis", "to share"],
      ["palaikyti", "to support"],
    ], [
      ["Pasiilgau tavęs.", "I miss you.", "I have missed you.", "=Tavęs pasiilgau."],
      ["Pasitikiu savo drauge.", "I trust my friend."],
      ["Jie graži pora.", "They are a lovely couple.", "They make a beautiful couple."],
      ["Mes dalijamės viskuo.", "We share everything."],
      ["Ačiū, kad mane palaikai.", "Thank you for supporting me.", "Thanks for standing by me."],
    ]),
  ], { title: "Two invitations", lines: [
      ["Ieva", "Ar ateisi į mano šventę?", "Are you coming to my party?"],
      ["Rūta", "Ar ten bus ir Matas?", "Will Matas be there too?"],
      ["Ieva", "Taip. Jūs dar nesusitaikėte?", "Yes. Have you two still not made up?"],
      ["Rūta", "Vakar norėjau atsiprašyti, bet jis išėjo.", "I wanted to apologise yesterday but he left."],
      ["Ieva", "Jis man sakė tą patį.", "He told me the same thing."],
      ["Rūta", "Tada ateisiu anksčiau.", "Then I will come early."],
    ], q: [
      ["Who had an argument?",["Rūta and Matas", "Ieva and Matas", "Ieva and Rūta"]],
      ["What does Rūta decide?",["To arrive early", "To stay home", "To leave early"]],
    ] }),
  U("Culture", "Discuss a performance, a book and an exhibition", `
    <h3>Events and places</h3>
    <p>Use <b>į teatrą</b> for the destination and <b>teatre</b> for the venue. You can go <b>į spektaklį</b> (to a performance) too.</p>
    <h3>What is it about?</h3>
    <p><b>Apie</b> takes the accusative. Ask <b>Apie ką?</b> and answer <b>apie kelionę</b> or <b>apie draugystę</b>.</p>`, [
    L("On stage", [
      ["teatras", "theatre"],
      ["spektaklis", "performance", "play"],
      ["scena", "stage", "scene"],
      ["aktorius", "actor"],
      ["žiūrovas", "spectator", "viewer"],
      ["vieta", "seat", "place"],
    ], [
      ["Vakare eisime į teatrą.", "We are going to the theatre tonight.", "We will go to the theatre this evening."],
      ["Spektaklis jau prasidėjo.", "The play has already started."],
      ["Scenoje vienas aktorius.", "There is one actor on stage."],
      ["Žiūrovai plojo atsistoję.", "The audience gave a standing ovation.", "The spectators stood up and applauded."],
      ["Ar ši vieta laisva?", "Is this seat free?", "Is this seat available?"],
    ]),
    L("Books", [
      ["romanas", "novel"],
      ["rašytoja", "writer (female)"],
      ["veikėjas", "character (in a story)"],
      ["skyrius", "chapter", "section"],
      ["pabaiga", "ending", "end"],
      ["apie", "about"],
    ], [
      ["Apie ką šis romanas?", "What is this novel about?"],
      ["Rašytoja gyvena Kaune.", "The writer lives in Kaunas."],
      ["Kas pagrindinis veikėjas?", "Who is the main character?"],
      ["Perskaičiau pirmą skyrių.", "I read the first chapter.", "I have read the first chapter."],
      ["Pabaiga mane nustebino.", "The ending surprised me."],
    ]),
    L("Gallery", [
      ["paroda", "exhibition"],
      ["paveikslas", "painting"],
      ["dailininkas", "artist", "painter"],
      ["muziejus", "museum"],
      ["koncertas", "concert"],
      ["daina", "song"],
    ], [
      ["Muziejuje atidaryta paroda.", "An exhibition has opened at the museum."],
      ["Kas nutapė šį paveikslą?", "Who painted this picture?", "Who painted this painting?"],
      ["Dailininkas pasakojo apie vaikystę.", "The artist talked about his childhood."],
      ["Koncertas vyks lauke.", "The concert will be outdoors.", "The concert will take place outside."],
      ["Šią dainą visi moka.", "Everyone knows this song.", "=Visi moka šią dainą."],
    ]),
  ], { title: "A familiar face", lines: [
      ["Rūta", "Šis paveikslas man kažką primena.", "This painting reminds me of something."],
      ["Matas", "Gal mūsų kaimą?", "Our village perhaps?"],
      ["Rūta", "Ne, pažiūrėk į žmogų prie upės.", "No, look at the person by the river."],
      ["Matas", "Jis labai panašus į senelį!", "He looks just like Grandpa!"],
      ["Rūta", "Kas nutapė paveikslą?", "Who painted the picture?"],
      ["Matas", "Mūsų močiutė. Dabar viskas aišku.", "Our grandmother. Now it all makes sense."],
    ], q: [
      ["Where is the person in the painting?",["By a river", "In a house", "In a forest"]],
      ["Who is the artist?",["Their grandmother", "Their grandfather", "Their neighbour"]],
    ] }),
  U("Community", "Organise a clean-up and discuss local rules", `
    <h3>Helping out</h3>
    <p>Use the dative after <b>padėti</b>. Compare <b>padedu kaimynui</b> (I help a neighbour) with <b>padedu kaimynams</b> (I help neighbours).</p>
    <h3>Public notices</h3>
    <p>On signs, <b>draudžiama</b> plus an infinitive means an action is prohibited. <b>Leidžiama</b> means it is allowed.</p>`, [
    L("Neighbours", [
      ["bendruomenė", "community"],
      ["kiemas", "courtyard", "yard"],
      ["aikštė", "square (town)"],
      ["rajonas", "district"],
      ["gyventojas", "resident"],
      ["susitikimas", "get-together", "meeting"],
    ], [
      ["Mūsų rajone trūksta medžių.", "Our district needs more trees.", "There are too few trees in our neighbourhood."],
      ["Gyventojai renkasi aikštėje.", "Residents are gathering in the square."],
      ["Susitikimas vyks kieme.", "The meeting will be in the courtyard."],
      ["Kviečiame visą bendruomenę.", "We invite the whole community."],
      ["Kam priklauso šis kiemas?", "Who owns this yard?", "Who does this courtyard belong to?"],
    ]),
    L("Volunteers", [
      ["savanoris", "volunteer"],
      ["padėti", "to help"],
      ["talka", "communal work day"],
      ["sodinti", "to plant"],
      ["sutvarkyti", "to tidy up"],
      ["prisidėti", "to contribute", "to join in"],
    ], [
      ["Šeštadienį bus talka.", "There is a community clean-up on Saturday."],
      ["Savanoriai sodins medžius.", "Volunteers will plant trees."],
      ["Padėkime kaimynams.", "Let us help the neighbours."],
      ["Kaip galiu prisidėti?", "How can I help?", "How can I contribute?"],
      ["Kartu sutvarkysime parką.", "We will clean up the park together."],
    ]),
    L("Rules", [
      ["draudžiama", "prohibited"],
      ["leidžiama", "permitted"],
      ["triukšmas", "noise"],
      ["tyla", "silence"],
      ["laikytis", "to comply with"],
      ["tvarka", "order / tidiness"],
    ], [
      ["Čia draudžiama statyti automobilius.", "Parking is prohibited here.", "You cannot park here."],
      ["Ar čia leidžiama žaisti?", "Are we allowed to play here?", "Is playing allowed here?"],
      ["Prašome laikytis taisyklių.", "Please follow the rules."],
      ["Po dešimtos prašome tylos.", "Please be quiet after ten."],
      ["Triukšmas trukdo miegoti.", "The noise makes it hard to sleep.", "The noise keeps me awake."],
    ]),
  ], { title: "One empty patch", lines: [
      ["Rūta", "Kur sodinsime obelį?", "Where shall we plant the apple tree?"],
      ["Matas", "Prie vartų yra vietos.", "There is room by the gate."],
      ["Rūta", "Ten vaikai žaidžia kamuoliu.", "The children play ball there."],
      ["Matas", "O gal prie suolo?", "How about by the bench?"],
      ["Rūta", "Puiku, vasarą bus pavėsis.", "Great, there will be shade in summer."],
      ["Matas", "O rudenį bus obuolių!", "And there will be apples in autumn!"],
    ], q: [
      ["Why avoid the gate?",["Children play there", "There is no soil", "It is too dark"]],
      ["Where will they plant the tree?",["By the bench", "By the gate", "In the street"]],
    ] }),
  U("Money", "Track expenses and talk about borrowing", `
    <h3>Saving for something</h3>
    <p>Give the purpose in the dative, as in <b>taupau kelionei</b> (I am saving for a trip). Use <b>taupau pinigus</b> for the thing saved.</p>
    <h3>Which direction?</h3>
    <p><b>Skolinu tau</b> means I lend to you. <b>Skolinuosi iš tavęs</b> means I borrow from you. The reflexive ending changes the direction.</p>`, [
    L("Spending", [
      ["kaina", "price"],
      ["išlaidos", "expenses"],
      ["pajamos", "income"],
      ["išleisti", "to spend"],
      ["liko", "is left", "remained"],
      ["pakilo", "rose"],
    ], [
      ["Kainos vėl pakilo.", "Prices have gone up again.", "Prices rose again."],
      ["Išlaidos viršija pajamas.", "Expenses exceed income."],
      ["Kiek išleidai maistui?", "How much did you spend on food?"],
      ["Liko tik penki eurai.", "Only five euros are left.", "I only have five euros left."],
      ["Kokia galutinė kaina?", "What is the final price?"],
    ]),
    L("Saving", [
      ["taupyti", "to save money"],
      ["santaupos", "savings"],
      ["tikslas", "goal", "aim"],
      ["planuoti", "to plan"],
      ["pakanka", "is enough"],
      ["kas mėnesį", "every month"],
    ], [
      ["Taupau kelionei.", "I am saving for a trip."],
      ["Kas mėnesį atidedu šimtą eurų.", "I set aside a hundred euros every month."],
      ["Santaupų pakanka.", "I have enough savings.", "The savings are enough."],
      ["Koks tavo tikslas?", "What is your goal?", "What is your aim?"],
      ["Planuojame išlaidas.", "We plan our expenses.", "We are planning our spending."],
    ]),
    L("Borrowing", [
      ["skolinti", "to lend"],
      ["skolintis", "to borrow"],
      ["skola", "debt"],
      ["skolingas", "owing"],
      ["paskola", "loan"],
      ["atsiskaityti", "to settle up"],
    ], [
      ["Ar gali paskolinti dešimt eurų?", "Can you lend me ten euros?"],
      ["Nenoriu skolintis iš draugų.", "I do not want to borrow from friends."],
      ["Kiek aš tau skolingas?", "How much do I owe you?", "~Kiek aš tau skolinga?"],
      ["Grąžinau visą skolą.", "I paid back the entire debt.", "I repaid the whole debt."],
      ["Už pietus atsiskaitysiu rytoj.", "I will pay for lunch tomorrow."],
    ]),
  ], { title: "A shared lunch", lines: [
      ["Rūta", "Kiek aš tau skolinga už pietus?", "How much do I owe you for lunch?"],
      ["Matas", "Nieko. Vakar tu mokėjai už bilietus.", "Nothing. Yesterday you paid for the tickets."],
      ["Rūta", "Bet bilietai kainavo mažiau.", "But the tickets cost less."],
      ["Matas", "Tada nupirk man obuolį.", "Then buy me an apple."],
      ["Rūta", "Tik vieną?", "Just one?"],
      ["Matas", "Gerai, du. Vieną tau.", "All right, two. One for you."],
    ], q: [
      ["Who bought the tickets?",["Rūta", "Matas", "The waiter"]],
      ["What does Matas suggest buying?",["Apples", "Tickets", "Soup"]],
    ] }),
  U("Dreams", "Imagine another life and express hopes", `
    <h3>Imagining</h3>
    <p>Use <b>jei</b> (if) and a conditional on both sides. <b>Jei turėčiau laiko, keliaučiau</b> means if I had time, I would travel.</p>
    <h3>Wishes for others</h3>
    <p>When the subject changes, use <b>kad</b> with the conditional. Compare <b>noriu ateiti</b> with <b>noriu, kad ateitum</b>.</p>`, [
    L("Hopes", [
      ["svajonė", "dream", "aspiration"],
      ["svajoti", "to dream of"],
      ["tikėtis", "to hope"],
      ["noras", "wish"],
      ["ateitis", "future"],
      ["išsipildyti", "to come true"],
    ], [
      ["Svajoju apie namą prie jūros.", "I dream of a house by the sea."],
      ["Kokia tavo didžiausia svajonė?", "What is your biggest dream?"],
      ["Tikiuosi, kad ateisi.", "I hope you will come.", "I hope you come."],
      ["Mano noras išsipildė.", "My wish came true."],
      ["Dažnai galvoju apie ateitį.", "I often think about the future."],
    ]),
    L("Possibilities", [
      ["jei", "if"],
      ["turėčiau", "I would have"],
      ["galėčiau", "I could"],
      ["keliaučiau", "I would travel"],
      ["rinkčiausi", "I would choose"],
      ["galimybė", "opportunity", "possibility"],
    ], [
      ["Jei turėčiau laiko, keliaučiau.", "If I had time I would travel."],
      ["Galėčiau dirbti namie.", "I could work from home."],
      ["Ką rinktumeisi?", "What would you choose?"],
      ["Rinkčiausi mažesnį miestą.", "I would choose a smaller town."],
      ["Tai puiki galimybė.", "This is a great opportunity."],
    ]),
    L("New starts", [
      ["drąsa", "courage"],
      ["išdrįsti", "to dare"],
      ["bandyti", "to try"],
      ["keisti", "to alter", "to change"],
      ["pradėti", "to begin"],
      ["iš naujo", "all over again"],
    ], [
      ["Norėčiau pradėti iš naujo.", "I would like to start again.", "I would like to start over."],
      ["Man trūksta drąsos.", "I lack courage.", "I am not brave enough."],
      ["Ar išdrįstum pabandyti?", "Would you dare to try?"],
      ["Ką keistum savo gyvenime?", "What would you change in your life?"],
      ["Norėčiau, kad liktum.", "I would like you to stay.", "I wish you would stay."],
    ]),
  ], { title: "An island", lines: [
      ["Rūta", "Jei galėtum, kur gyventum?", "If you could, where would you live?"],
      ["Matas", "Mažoje saloje.", "On a small island."],
      ["Rūta", "O ką ten veiktum?", "And what would you do there?"],
      ["Matas", "Rašyčiau knygą ir auginčiau avis.", "I would write a book and raise sheep."],
      ["Rūta", "Apie ką būtų knyga?", "What would the book be about?"],
      ["Matas", "Apie tai, kaip sunku auginti avis.", "About how hard it is to raise sheep."],
    ], q: [
      ["Where would Matas live?",["On an island", "In town", "On a mountain"]],
      ["What would he write about?",["Raising sheep", "Sailing", "Travel"]],
    ] }),
  U("Telling stories", "Set a scene and report what happened", `
    <h3>Background and event</h3>
    <p><b>Kai ėjau</b> sets a scene in progress. A verb like <b>išgirdau</b> (I heard) can introduce a sudden event within it.</p>
    <h3>Reporting questions</h3>
    <p>Use <b>ar</b> for an indirect yes or no question. <b>Paklausė, ar ateisiu</b> means someone asked whether I would come.</p>`, [
    L("Sequence", [
      ["kartą", "once", "one time"],
      ["staiga", "suddenly"],
      ["tuomet", "then", "at that time"],
      ["vėliau", "later"],
      ["pagaliau", "finally"],
      ["įvykis", "event", "incident"],
    ], [
      ["Kartą pasiklydau miške.", "Once I got lost in the forest.", "I got lost in the woods once."],
      ["Staiga išgirdau balsą.", "Suddenly I heard a voice."],
      ["Tuomet sustojau.", "Then I stopped."],
      ["Vėliau viską supratau.", "Later I understood everything."],
      ["Pagaliau radau taką.", "I finally found the path."],
    ]),
    L("An accident", [
      ["nukristi", "to fall down"],
      ["paslysti", "to slip"],
      ["susižeisti", "to get hurt"],
      ["laimei", "fortunately"],
      ["netikėtai", "unexpectedly"],
      ["atsitikti", "to happen"],
    ], [
      ["Kas atsitiko?", "What happened?"],
      ["Paslydau ant laiptų.", "I slipped on the stairs."],
      ["Telefonas nukrito ant žemės.", "The phone fell on the ground."],
      ["Laimei, niekas nesusižeidė.", "Fortunately nobody was hurt.", "Luckily no one got hurt."],
      ["Netikėtai pradėjo lyti.", "It started raining unexpectedly."],
    ]),
    L("Reported speech", [
      ["pasakė", "said"],
      ["paklausė", "asked"],
      ["atsakė", "replied"],
      ["pažadėjo", "promised"],
      ["paaiškino", "explained"],
      ["meluoti", "to lie"],
    ], [
      ["Ji pasakė, kad grįš.", "She said she would come back.", "She said she would return."],
      ["Jis paklausė, ar dirbu.", "He asked if I worked.", "He asked whether I was working."],
      ["Atsakiau, kad ne.", "I said no.", "I answered that I did not."],
      ["Pažadėjau parašyti.", "I promised to write."],
      ["Ji paaiškino, kas atsitiko.", "She explained what had happened.", "She explained what happened."],
    ]),
  ], { title: "A voice in the woods", lines: [
      ["Rūta", "Sakei, kad miške girdėjai balsą?", "Did you say you heard a voice in the woods?"],
      ["Matas", "Taip, kažkas šaukė mano vardą.", "Yes, someone was calling my name."],
      ["Rūta", "Ar atsakei?", "Did you answer?"],
      ["Matas", "Taip, bet balsas tik kartojo tą patį.", "Yes, but the voice just repeated the same thing."],
      ["Rūta", "Kas ten buvo?", "Who was there?"],
      ["Matas", "Kaimyno papūga. Ji tupėjo medyje.", "The neighbour's parrot. It was sitting in a tree."],
    ], q: [
      ["What did the voice repeat?",["His name", "A song", "A question"]],
      ["Where was the bird?",["In a tree", "On the stairs", "In a house"]],
    ] }),
  U("Advice", "Offer advice and make a recommendation", `
    <h3>Gentle advice</h3>
    <p>Use <b>vertėtų</b> (it would be worth) or <b>reikėtų</b> (one should) with an infinitive. Name the person with the dative <b>tau</b> or <b>jums</b>.</p>
    <h3>Suggesting an action</h3>
    <p><b>Siūlau</b> can lead straight into an infinitive. Use <b>siūlau susitikti</b> to suggest meeting up.</p>`, [
    L("Advice", [
      ["patarimas", "advice", "tip"],
      ["patarti", "to advise"],
      ["siūlyti", "to suggest"],
      ["vertėtų", "it would be worth"],
      ["reikėtų", "should", "ought to"],
      ["vengti", "to avoid"],
    ], [
      ["Ką man patartum?", "What would you advise me to do?", "What would you suggest?"],
      ["Ačiū už patarimą.", "Thanks for the advice.", "Thank you for the tip."],
      ["Tau reikėtų pailsėti.", "You should rest.", "You ought to take a break."],
      ["Vertėtų pabandyti.", "It would be worth trying.", "It would be worth a try."],
      ["Siūlau susitikti rytoj.", "I suggest we meet tomorrow.", "I suggest meeting tomorrow."],
    ]),
    L("Pressure", [
      ["stresas", "stress"],
      ["įtampa", "tension"],
      ["poilsis", "rest"],
      ["įprotis", "habit"],
      ["atsipalaiduoti", "to relax"],
      ["skubėti", "to hurry"],
    ], [
      ["Darbe daug įtampos.", "There is a lot of tension at work."],
      ["Kaip tau pavyksta atsipalaiduoti?", "How do you manage to relax?"],
      ["Man reikia poilsio.", "I need a rest.", "I need some rest."],
      ["Nėra kur skubėti.", "There is no rush.", "There is no need to hurry."],
      ["Sunku keisti įpročius.", "It is hard to change habits."],
    ]),
    L("Suggestions", [
      ["rekomenduoti", "to recommend"],
      ["pasirinkimas", "choice"],
      ["priklausyti", "to depend", "to belong"],
      ["išbandyti", "to try out"],
      ["tikrai", "really", "definitely"],
      ["verta", "worthwhile"],
    ], [
      ["Ką rekomenduotum?", "What would you recommend?"],
      ["Tai priklauso nuo kainos.", "It depends on the price."],
      ["Pasirinkimas tikrai didelis.", "There is a really wide choice."],
      ["Ar verta laukti?", "Is it worth waiting?"],
      ["Išbandyk šį receptą.", "Try this recipe.", "Try out this recipe."],
    ]),
  ], { title: "A long list", lines: [
      ["Rūta", "Turiu dvidešimt užduočių.", "I have twenty tasks."],
      ["Matas", "Ką darysi pirmiausia?", "What will you do first?"],
      ["Rūta", "Nežinau, todėl vis rašau naują sąrašą.", "I do not know so I keep writing a new list."],
      ["Matas", "Siūlau pasirinkti trumpiausią užduotį.", "I suggest choosing the shortest task."],
      ["Rūta", "Tai bus skambutis tau.", "That would be a call to you."],
      ["Matas", "Puiku. Liko devyniolika!", "Great. Nineteen left!"],
    ], q: [
      ["What keeps Rūta busy?",["Making lists", "Travelling", "Cooking"]],
      ["Which task is already done?",["Calling Matas", "Buying food", "Writing a report"]],
    ] }),
);

Object.assign(C.gloss, {
  "norime": "we want", "butą": "flat", "skelbimą": "advertisement", "mėnesį": "month", "prašo": "asks for", "užstato": "deposit", "užtenka": "is enough", "vieno": "one", "mėnesio": "month", "nuomos": "rent",
  "įskaičiuota": "included", "reikės": "will need", "meistrą": "repairman", "kraustotės": "you are moving", "netelpa": "does not fit", "liftą": "lift", "padėjo": "helped", "dėžes": "boxes", "šita": "this", "sunki": "heavy",
  "gyvensime": "we will live", "trečiame": "third", "užsirašiau": "I signed up", "kursus": "course", "truko": "lasted", "valandą": "hour", "studentai": "students", "laukia": "wait for", "dėstytojos": "lecturer", "studijuoja": "studies",
  "universitete": "at university", "baigiasi": "ends", "nesupratau": "I did not understand", "užduoties": "task", "radau": "I found", "klaidas": "mistakes", "paaiškink": "explain", "šią": "this", "taisyklę": "rule", "laikysiu": "I will take",
  "egzaminą": "exam", "ruošeisi": "you prepared", "egzaminui": "for the exam", "gerą": "good", "pažymį": "grade", "išlaikė": "passed", "visus": "all", "egzaminus": "exams", "nežinau": "I do not know", "rezultatų": "results",
  "nemokamas": "free of charge", "prekę": "item", "atėjo": "arrived", "vienos": "one", "prekės": "item", "sulūžusi": "broken", "ekrano": "screen", "marškiniuose": "in the shirt", "mygtuko": "button", "kokybe": "quality",
  "šiuos": "these", "batus": "shoes", "išsaugojote": "you kept", "kvitą": "receipt", "galioja": "is valid", "galėtumėte": "you could", "grąžinsite": "you will refund", "pinigus": "money", "kviečiu": "I invite", "gimtadienį": "birthday",
  "ateisi": "you will come", "mus": "us", "laukiame": "we are waiting for", "svečių": "guests", "vyks": "will take place", "sode": "in the garden", "kvietimą": "invitation", "susipykome": "we fell out", "dėl": "because of", "ko": "what",
  "kilo": "arose", "atleisk": "forgive", "susitaikėme": "we made up", "pasiilgau": "I missed", "pasitikiu": "I trust", "drauge": "friend", "graži": "beautiful", "dalijamės": "we share", "viskuo": "everything", "palaikai": "you support",
  "eisime": "we will go", "teatrą": "theatre", "prasidėjo": "started", "scenoje": "on stage", "žiūrovai": "spectators", "plojo": "applauded", "atsistoję": "standing up", "laisva": "free", "gyvena": "lives", "pagrindinis": "main",
  "perskaičiau": "I read through", "pirmą": "first", "skyrių": "chapter", "nustebino": "surprised", "muziejuje": "in the museum", "atidaryta": "opened", "nutapė": "painted", "šį": "this", "paveikslą": "painting", "pasakojo": "spoke",
  "vaikystę": "childhood", "dainą": "song", "visi": "everyone", "moka": "knows / pays", "rajone": "in the district", "gyventojai": "residents", "renkasi": "gather / choose", "aikštėje": "in the square", "kieme": "in the yard", "kviečiame": "we invite",
  "visą": "whole", "bendruomenę": "community", "kam": "to whom", "priklauso": "belongs / depends", "šeštadienį": "on Saturday", "bus": "will be", "savanoriai": "volunteers", "sodins": "will plant", "medžius": "trees", "padėkime": "let us help",
  "kaimynams": "neighbours", "sutvarkysime": "we will tidy up", "statyti": "to park / build", "automobilius": "cars", "prašome": "please", "taisyklių": "rules", "po": "after", "dešimtos": "ten", "tylos": "silence", "trukdo": "hinders",
  "miegoti": "to sleep", "kainos": "prices", "vėl": "again", "viršija": "exceed", "pajamas": "income", "išleidai": "you spent", "maistui": "on food", "tik": "only", "galutinė": "final", "taupau": "I save",
  "kelionei": "for a trip", "atidedu": "I set aside", "šimtą": "hundred", "santaupų": "savings", "planuojame": "we plan", "išlaidas": "expenses", "gali": "you can", "paskolinti": "to lend", "nenoriu": "I do not want", "draugų": "friends",
  "grąžinau": "I repaid", "skolą": "debt", "pietus": "lunch", "atsiskaitysiu": "I will settle up", "svajoju": "I dream of", "namą": "house", "didžiausia": "biggest", "tikiuosi": "I hope", "išsipildė": "came true", "galvoju": "I think",
  "ateitį": "future", "dirbti": "to work", "rinktumeisi": "you would choose", "mažesnį": "smaller", "miestą": "town", "puiki": "great", "naujo": "anew", "drąsos": "courage", "išdrįstum": "you would dare", "pabandyti": "to give it a try",
  "keistum": "you would change", "gyvenime": "in life", "liktum": "you would stay", "pasiklydau": "I got lost", "išgirdau": "I heard", "balsą": "voice", "sustojau": "I stopped", "viską": "everything", "supratau": "I understood", "atsitiko": "happened",
  "paslydau": "I slipped", "laiptų": "stairs", "nukrito": "fell", "žemės": "ground", "niekas": "nobody", "nesusižeidė": "was not hurt", "pradėjo": "started", "lyti": "to rain", "grįš": "will return", "atsakiau": "I answered",
  "pažadėjau": "I promised", "parašyti": "to write", "patartum": "you would advise", "patarimą": "advice", "siūlau": "I suggest", "susitikti": "to meet", "įtampos": "tension", "pavyksta": "manage", "poilsio": "rest", "sunku": "hard",
  "įpročius": "habits", "rekomenduotum": "you would recommend", "nuo": "from / on", "laukti": "to wait", "išbandyk": "try out", "receptą": "recipe",
  // Additional forms in the story dialogues.
  "lifte": "in the lift", "išneškime": "let us take out", "nusukime": "let us unscrew", "kojas": "legs",
  "priklijuotos": "glued on", "lipam": "let us climb", "jaudinuosi": "I am nervous", "duok": "give",
  "paklausinėsiu": "I will ask a few questions", "neklausk": "do not ask", "datų": "dates",
  "šitą": "this one", "žinau": "I know", "batą": "shoe", "netinka": "does not fit", "kairės": "left",
  "kojos": "leg / legs", "parodykite": "show", "dešiniais": "right", "batais": "shoes", "šventę": "celebration",
  "nesusitaikėte": "you have not made up", "išėjo": "left", "patį": "same", "kažką": "something",
  "pažiūrėk": "look", "žmogų": "person", "panašus": "similar", "senelį": "grandfather", "sodinsime": "we will plant",
  "obelį": "apple tree", "vartų": "gate", "kamuoliu": "ball", "pavėsis": "shade", "obuolių": "apples",
  "skolinga": "owing", "mokėjai": "you paid", "bilietai": "tickets", "kainavo": "cost", "mažiau": "less",
  "nupirk": "buy", "obuolį": "apple", "galėtum": "you could", "gyventum": "you would live",
  "veiktum": "you would do", "rašyčiau": "I would write", "auginčiau": "I would raise", "avis": "sheep",
  "auginti": "to raise", "sakei": "you said", "girdėjai": "you heard", "šaukė": "called", "atsakei": "you answered",
  "balsas": "voice", "kartojo": "repeated", "kaimyno": "neighbour's", "papūga": "parrot", "tupėjo": "was perched",
  "dvidešimt": "twenty", "užduočių": "tasks", "darysi": "you will do", "sąrašą": "list", "trumpiausią": "shortest",
  "užduotį": "task", "skambutis": "phone call", "devyniolika": "nineteen",
});
})();
