// OpenFluent Lithuanian, A2.
(() => {
const C = window.OL_COURSES.lt;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U("Health", "Describe symptoms and arrange a visit", `
    <h3>Pain</h3>
    <p>Use <b>man skauda</b> followed by the body part in the accusative. <b>Man skauda galvą</b> means I have a headache.</p>
    <h3>Need</h3>
    <p>Use <b>reikia</b> with a genitive noun or an infinitive. Compare <b>reikia vaistų</b> and <b>reikia pailsėti</b>.</p>`, [
    L("The body", [
      ["galva", "head"],
      ["gerklė", "throat"],
      ["nugara", "back (body)"],
      ["koja", "leg", "foot"],
      ["akis", "eye"],
      ["skauda", "hurts"],
    ], [
      ["Man skauda galvą.", "I have a headache.", "My head hurts."],
      ["Ar tau skauda gerklę?", "Do you have a sore throat?", "Does your throat hurt?"],
      ["Jam skauda nugarą.", "His back hurts.", "He has back pain."],
      ["Man skauda koją.", "My leg hurts."],
      ["Jos akys mėlynos.", "Her eyes are blue."],
    ]),
    L("At the clinic", [
      ["gydytojas", "doctor"],
      ["vaistinė", "pharmacy"],
      ["vaistai", "medicine"],
      ["temperatūra", "temperature", "fever"],
      ["kosėju", "I cough"],
      ["reikia", "need", "it is necessary"],
    ], [
      ["Kur yra vaistinė?", "Where is the pharmacy?"],
      ["Man reikia gydytojo.", "I need a doctor."],
      ["Ar turi temperatūros?", "Do you have a fever?", "Have you got a temperature?"],
      ["Naktį kosėju.", "I cough at night."],
      ["Man reikia vaistų.", "I need medicine.", "I need some medicine."],
    ]),
    L("Rest", [
      ["sergu", "I am ill", "I am sick"],
      ["sveikas", "healthy"],
      ["jaustis", "to feel"],
      ["geriau", "better"],
      ["pailsėti", "to rest"],
      ["likti", "to stay"],
    ], [
      ["Šiandien sergu.", "I am ill today.", "I am sick today."],
      ["Kaip jautiesi?", "How do you feel?", "How are you feeling?"],
      ["Jaučiuosi geriau.", "I feel better.", "I am feeling better."],
      ["Reikia pailsėti.", "I need to rest.", "We need to rest."],
      ["Noriu likti namie.", "I want to stay home.", "I want to stay at home."],
    ]),
  ], { title: "A quiet morning", lines: [
      ["Rūta", "Kodėl dar lovoje?", "Why are you still in bed?"],
      ["Matas", "Visą naktį kosėjau.", "I coughed all night."],
      ["Rūta", "Ar skauda gerklę?", "Does your throat hurt?"],
      ["Matas", "Ne, tik galvą.", "No, just my head."],
      ["Rūta", "Atnešiu vandens.", "I will bring some water."],
      ["Matas", "Ačiū. Ir knygą, jei gali.", "Thanks. And a book if you can."],
    ], q: [
      ["What kept Matas awake?",["A cough", "Music", "A book"]],
      ["What hurts now?",["His head", "His throat", "His back"]],
    ] }),
  U("Travel", "Plan a journey and check into a hotel", `
    <h3>Departure times</h3>
    <p><b>Kada</b> asks when. For a departure use <b>išvyksta</b> and for an arrival use <b>atvyksta</b>.</p>
    <h3>For how long?</h3>
    <p>Use the dative to say how long a booking is for. <b>Vienai nakčiai</b> means for one night and <b>dviem naktims</b> for two nights.</p>`, [
    L("Departures", [
      ["kelionė", "journey", "trip"],
      ["peronas", "platform"],
      ["tvarkaraštis", "timetable", "schedule"],
      ["išvyksta", "departs"],
      ["atvyksta", "arrives"],
      ["vėluoja", "is late"],
    ], [
      ["Kada išvyksta traukinys?", "When does the train leave?", "When does the train depart?"],
      ["Autobusas vėluoja.", "The bus is late.", "The bus is delayed."],
      ["Kur antras peronas?", "Where is platform two?", "Where is the second platform?"],
      ["Traukinys atvyksta ryte.", "The train arrives in the morning."],
      ["Ar turi tvarkaraštį?", "Do you have the timetable?", "Do you have a schedule?"],
    ]),
    L("Luggage", [
      ["lagaminas", "suitcase"],
      ["kuprinė", "backpack"],
      ["pasas", "passport"],
      ["oro uostas", "airport"],
      ["skrydis", "flight"],
      ["pamiršau", "I forgot"],
    ], [
      ["Pamiršau pasą.", "I forgot my passport.", "I have forgotten my passport."],
      ["Kur mano kuprinė?", "Where is my backpack?"],
      ["Lagaminas labai sunkus.", "The suitcase is very heavy."],
      ["Važiuojame į oro uostą.", "We are going to the airport."],
      ["Mūsų skrydis vėluoja.", "Our flight is delayed.", "Our flight is late."],
    ]),
    L("Hotel", [
      ["viešbutis", "hotel"],
      ["užsakyti", "to book", "to order"],
      ["naktis", "night"],
      ["raktas", "key"],
      ["laisvas", "free", "available"],
      ["aukštas", "floor", "storey"],
    ], [
      ["Norėčiau užsakyti kambarį.", "I would like to book a room.", "I would like to reserve a room."],
      ["Ar turite laisvų kambarių?", "Do you have any rooms available?", "Do you have any free rooms?"],
      ["Dviem naktims, prašau.", "For two nights, please."],
      ["Jūsų kambarys antrame aukšte.", "Your room is on the second floor."],
      ["Štai jūsų raktas.", "Here is your key."],
    ]),
  ], { title: "Wrong bag", lines: [
      ["Rūta", "Ar čia tavo lagaminas?", "Is this your suitcase?"],
      ["Matas", "Mano juodas ir sunkus.", "Mine is black and heavy."],
      ["Rūta", "Šitas irgi juodas.", "This one is black too."],
      ["Matas", "Bet labai lengvas!", "But very light!"],
      ["Rūta", "O kur tavo vardas?", "And where is your name?"],
      ["Matas", "Štai ant kito lagamino!", "Here on the other suitcase!"],
    ], q: [
      ["Why doubt the first bag?",["It is light", "It is red", "It is open"]],
      ["What identifies the right bag?",["A name", "A key", "A ticket"]],
    ] }),
  U("Work", "Describe a job and plan the working day", `
    <h3>Occupations</h3>
    <p>After <b>dirbti</b> use the instrumental for a job. Compare <b>esu mokytoja</b> and <b>dirbu mokytoja</b>.</p>
    <h3>Looking for work</h3>
    <p><b>Ieškoti</b> takes the genitive. Say <b>ieškau darbo</b> and <b>ieškau padėjėjo</b> (I am looking for an assistant).</p>`, [
    L("Jobs", [
      ["mokytoja", "teacher (female)"],
      ["vairuotojas", "driver"],
      ["inžinierius", "engineer"],
      ["slaugytoja", "nurse"],
      ["ieškau", "I am looking for"],
      ["įmonė", "company"],
    ], [
      ["Ieškau darbo.", "I am looking for work.", "I am looking for a job."],
      ["Ji dirba mokytoja.", "She works as a teacher.", "She is a teacher."],
      ["Mano brolis inžinierius.", "My brother is an engineer."],
      ["Kur dirba ši slaugytoja?", "Where does this nurse work?"],
      ["Įmonė ieško vairuotojo.", "The company is looking for a driver."],
    ]),
    L("Office", [
      ["biuras", "office"],
      ["kolega", "colleague"],
      ["vadovė", "manager (female)"],
      ["susirinkimas", "meeting"],
      ["pertrauka", "break", "pause"],
      ["prasidėti", "to start"],
    ], [
      ["Kolega jau biure.", "My colleague is already in the office."],
      ["Vadovė šiandien dirba namie.", "The manager is working from home today."],
      ["Kada prasideda susirinkimas?", "When does the meeting start?", "What time does the meeting begin?"],
      ["Dabar pertrauka.", "It is break time now.", "We are on a break now."],
      ["Susirinkimas prasidės devintą.", "The meeting will start at nine."],
    ]),
    L("Schedules", [
      ["pamaina", "shift (work)"],
      ["atlyginimas", "salary", "pay"],
      ["sutartis", "contract"],
      ["pasirašyti", "to sign"],
      ["baigiu", "I finish"],
      ["atostogos", "holidays", "vacation"],
    ], [
      ["Baigiu darbą penktą.", "I finish work at five.", "I get off work at five."],
      ["Rytoj mano pamaina.", "My shift is tomorrow."],
      ["Kada pasirašysime sutartį?", "When will we sign the contract?"],
      ["Koks atlyginimas?", "What is the salary?", "How much does it pay?"],
      ["Kitą savaitę man atostogos.", "I am on holiday next week.", "I am on vacation next week."],
    ]),
  ], { title: "An early meeting", lines: [
      ["Rūta", "Kodėl biure taip tylu?", "Why is it so quiet in the office?"],
      ["Matas", "Visi susirinkime.", "Everyone is in a meeting."],
      ["Rūta", "Bet dabar tik aštuonios!", "But it is only eight!"],
      ["Matas", "Vadovė šiandien išvyksta anksti.", "The manager is leaving early today."],
      ["Rūta", "Ar dar galiu įeiti?", "Can I still go in?"],
      ["Matas", "Žinoma, tavęs ir laukiame!", "Of course, you are the one we are waiting for!"],
    ], q: [
      ["What time is it?",["Eight", "Nine", "Five"]],
      ["Why meet early?",["The manager is leaving early", "It is a holiday", "The office is cold"]],
    ] }),
  U("Services", "Send a parcel, pay and ask for repairs", `
    <h3>The recipient</h3>
    <p>Use the dative to name a recipient. <b>Kam?</b> means to whom. <b>Mamai</b> means to Mum.</p>
    <h3>Paying</h3>
    <p>Use the instrumental to name the means of payment, as in <b>kortele</b> or <b>grynaisiais</b>. Ask whether it is possible with <b>ar galima</b>.</p>`, [
    L("Post", [
      ["paštas", "post office"],
      ["siunta", "parcel", "shipment"],
      ["siųsti", "to send"],
      ["adresas", "address"],
      ["ženklas", "sign", "mark"],
      ["vokas", "envelope"],
    ], [
      ["Kur paštas?", "Where is the post office?"],
      ["Noriu siųsti siuntą.", "I want to send a parcel.", "I want to send a package."],
      ["Koks jūsų adresas?", "What is your address?"],
      ["Man reikia voko.", "I need an envelope."],
      ["Ant voko nėra pašto ženklo.", "There is no stamp on the envelope.", "The envelope has no stamp."],
    ]),
    L("Bank", [
      ["bankas", "bank"],
      ["bankomatas", "ATM", "cash machine"],
      ["kortelė", "card"],
      ["grynieji", "cash"],
      ["mokėti", "to pay"],
      ["galima", "possible", "allowed"],
    ], [
      ["Ar galima mokėti kortele?", "Can I pay by card?", "Can I pay with a card?"],
      ["Mokėsiu grynaisiais.", "I will pay in cash.", "I will pay cash."],
      ["Bankas dar uždarytas.", "The bank is still closed."],
      ["Kur artimiausias bankomatas?", "Where is the nearest ATM?"],
      ["Pamiršau kortelę.", "I forgot my card."],
    ]),
    L("Repairs", [
      ["meistras", "repairman", "craftsman"],
      ["taisyti", "to repair"],
      ["sugedo", "broke down"],
      ["laikrodis", "clock", "watch"],
      ["veikia", "works", "functions"],
      ["atsiimti", "to collect", "to pick up"],
    ], [
      ["Sugedo mano laikrodis.", "My watch broke.", "My clock has stopped.", "=Mano laikrodis sugedo."],
      ["Ar galite jį pataisyti?", "Can you fix it?", "Can you repair it?"],
      ["Meistras ateis rytoj.", "The repairman will come tomorrow."],
      ["Dabar viskas veikia.", "Everything works now.", "Now everything is working."],
      ["Kada galima atsiimti?", "When can I pick it up?", "When can I collect it?"],
    ]),
  ], { title: "A missing stamp", lines: [
      ["Rūta", "Ar gali išsiųsti šį laišką?", "Can you send this letter?"],
      ["Matas", "Kam jis?", "Who is it for?"],
      ["Rūta", "Mano seseriai. Adresas ant voko.", "For my sister. The address is on the envelope."],
      ["Matas", "O kur ženklas?", "And where is the stamp?"],
      ["Rūta", "Kišenėje. Tik nerandu palto.", "In the pocket. I just cannot find my coat."],
      ["Matas", "Paltas ant tavo kėdės!", "The coat is on your chair!"],
    ], q: [
      ["Who is the letter for?",["A sister", "A teacher", "A colleague"]],
      ["Where is the stamp?",["In a pocket", "On the envelope", "At the bank"]],
    ] }),
  U("Cooking", "Shop for ingredients and follow a recipe", `
    <h3>Amounts</h3>
    <p>A unit of measure takes a genitive complement. Say <b>kilogramas bulvių</b> or <b>stiklinė vandens</b>.</p>
    <h3>Recipe instructions</h3>
    <p>For one person use the command ending <b>-k</b>, as in <b>pilk</b>. To address several readers or one politely use <b>pilkite</b>.</p>`, [
    L("Market", [
      ["turgus", "market"],
      ["bulvė", "potato"],
      ["morka", "carrot"],
      ["svogūnas", "onion"],
      ["kilogramas", "kilogram"],
      ["obuolys", "apple"],
    ], [
      ["Turguje perku obuolius.", "I buy apples at the market.", "I am buying apples at the market."],
      ["Kilogramą bulvių, prašau.", "A kilogram of potatoes, please.", "A kilo of potatoes, please."],
      ["Kiek kainuoja morkos?", "How much are the carrots?", "How much do carrots cost?"],
      ["Man reikia dviejų svogūnų.", "I need two onions."],
      ["Šis obuolys saldus.", "This apple is sweet."],
    ]),
    L("Kitchen", [
      ["puodas", "pot", "pan"],
      ["peilis", "knife"],
      ["šaukštas", "spoon"],
      ["stiklinė", "glass (drinking)"],
      ["druska", "salt"],
      ["aliejus", "oil (cooking)"],
    ], [
      ["Kur didelis puodas?", "Where is the big pot?"],
      ["Peilis ant stalo.", "The knife is on the table."],
      ["Įpilk stiklinę vandens.", "Pour in a glass of water.", "Add a glass of water."],
      ["Reikia šaukšto aliejaus.", "We need a spoonful of oil.", "You need a spoonful of oil."],
      ["Trūksta druskos.", "It needs salt.", "There is not enough salt."],
    ]),
    L("Recipe", [
      ["receptas", "recipe"],
      ["virti", "to boil", "to cook"],
      ["kepti", "to fry", "to bake"],
      ["pjaustyti", "to chop", "to slice"],
      ["įdėti", "to add", "to put in"],
      ["maišyti", "to stir", "to mix"],
    ], [
      ["Supjaustyk morkas.", "Slice the carrots.", "Chop the carrots."],
      ["Įdėk truputį druskos.", "Add a little salt.", "Put in a bit of salt."],
      ["Kiek laiko virti bulves?", "How long should I boil the potatoes?", "How long do the potatoes need to cook?"],
      ["Kepu duoną.", "I am baking bread.", "I bake bread."],
      ["Nepamiršk maišyti.", "Remember to stir.", "Do not forget to stir."],
    ]),
  ], { title: "A family recipe", lines: [
      ["Rūta", "Ką verdi?", "What are you cooking?"],
      ["Matas", "Mamos sriubą. Tik neturiu recepto.", "Mum's soup. Only I do not have the recipe."],
      ["Rūta", "Kiek įdėjai svogūnų?", "How many onions did you add?"],
      ["Matas", "Tris. Ar per daug?", "Three. Is that too many?"],
      ["Rūta", "Mama visada deda vieną.", "Mum always adds one."],
      ["Matas", "Tada virsiu tris puodus!", "Then I will make three pots!"],
    ], q: [
      ["What is missing?",["The recipe", "The onions", "The pot"]],
      ["How many onions does Mum use?",["One", "Three", "Two"]],
    ] }),
  U("Feelings", "Name feelings and explain why", `
    <h3>Experiencing a feeling</h3>
    <p>Use a dative pronoun with an impersonal form. <b>Man liūdna</b> means I feel sad. <b>Jai linksma</b> means she is enjoying herself.</p>
    <h3>Giving a reason</h3>
    <p>Put a comma before <b>nes</b> (because). Use <b>todėl</b> (so) to introduce the result instead.</p>`, [
    L("Moods", [
      ["linksma", "fun", "cheerful"],
      ["liūdna", "sad"],
      ["baisu", "scary"],
      ["ramu", "peaceful"],
      ["nuobodu", "boring"],
      ["pikta", "angry"],
    ], [
      ["Man liūdna.", "I am sad.", "I feel sad."],
      ["Ar tau nuobodu?", "Are you bored?"],
      ["Čia taip ramu.", "It is so peaceful here.", "It is so quiet here."],
      ["Vaikams linksma.", "The children are having fun.", "The kids are enjoying themselves."],
      ["Man truputį baisu.", "I am a little scared.", "I am a bit afraid."],
    ]),
    L("Reactions", [
      ["džiaugiuosi", "I am glad"],
      ["bijau", "I am afraid"],
      ["pykstu", "I am angry"],
      ["pavargęs", "tired"],
      ["nes", "because"],
      ["todėl", "therefore", "so"],
    ], [
      ["Džiaugiuosi, kad esi čia.", "I am glad you are here.", "I am happy that you are here."],
      ["Bijau, nes tamsu.", "I am afraid because it is dark.", "I am scared because it is dark."],
      ["Nepykstu ant tavęs.", "I am not angry with you.", "I am not mad at you."],
      ["Esu pavargęs, todėl einu namo.", "I am tired so I am going home.", "~Esu pavargusi, todėl einu namo."],
      ["Kodėl tu pyksti?", "Why are you angry?", "Why are you mad?"],
    ]),
    L("Opinions", [
      ["manau", "I think"],
      ["atrodo", "seems", "looks"],
      ["sutinku", "I agree"],
      ["tikiu", "I believe"],
      ["nuomonė", "opinion"],
      ["svarbu", "important"],
    ], [
      ["Ką tu manai?", "What do you think?", "~Ką manai?"],
      ["Man atrodo, kad jis teisus.", "I think he is right.", "It seems to me that he is right."],
      ["Sutinku su tavimi.", "I agree with you."],
      ["Tikiu tavimi.", "I believe you.", "I trust you."],
      ["Man svarbi tavo nuomonė.", "Your opinion matters to me.", "Your opinion is important to me."],
    ]),
  ], { title: "Before the dance", lines: [
      ["Rūta", "Kodėl taip tylu?", "Why is it so quiet?"],
      ["Matas", "Bijau šokti prieš žmones.", "I am afraid to dance in front of people."],
      ["Rūta", "Bet mes šoksime kartu.", "But we will dance together."],
      ["Matas", "O jei pamiršiu žingsnius?", "What if I forget the steps?"],
      ["Rūta", "Tada tiesiog sustosime.", "Then we will just stop."],
      ["Matas", "Jau ramiau. Ačiū.", "I feel calmer already. Thanks."],
    ], q: [
      ["What worries Matas?",["Forgetting the steps", "Missing a train", "Losing his shoes"]],
      ["Who will dance?",["Both of them", "Only Rūta", "Only Matas"]],
    ] }),
  U("Comparisons", "Compare size, price and quality", `
    <h3>More</h3>
    <p>Many adjectives take <b>-esnis</b> or <b>-esnė</b>. Compare two things with <b>už</b> and the accusative, as in <b>už mane</b> (than me).</p>
    <h3>Most</h3>
    <p>Use <b>-iausias</b> or <b>-iausia</b> for the top of a scale. <b>Geriausia</b> can mean best with a feminine noun.</p>`, [
    L("Size", [
      ["didelis", "big", "large"],
      ["mažas", "small"],
      ["ilgas", "long"],
      ["trumpas", "short (length)"],
      ["platesnis", "wider"],
      ["už", "than", "behind", "for"],
    ], [
      ["Kaunas mažesnis už Vilnių.", "Kaunas is smaller than Vilnius."],
      ["Ši gatvė ilgesnė.", "This street is longer."],
      ["Kelias trumpesnis už taką.", "The road is shorter than the path."],
      ["Mano kambarys didesnis.", "My room is bigger.", "My room is larger."],
      ["Šis stalas platesnis.", "This table is wider."],
    ]),
    L("People", [
      ["vyresnis", "older"],
      ["jaunesnis", "younger"],
      ["aukštesnis", "taller", "higher"],
      ["stipresnis", "stronger"],
      ["greičiau", "faster"],
      ["negu", "than (conjunction)"],
    ], [
      ["Ji vyresnė už mane.", "She is older than me.", "She is older than I am."],
      ["Brolis jaunesnis už seserį.", "My brother is younger than my sister."],
      ["Kas aukštesnis?", "Who is taller?"],
      ["Tu stipresnis už mane.", "You are stronger than me.", "~Tu stipresnė už mane."],
      ["Ji skaito greičiau negu aš.", "She reads faster than I do.", "She reads faster than me."],
    ]),
    L("Choices", [
      ["pigesnis", "cheaper"],
      ["brangesnis", "more expensive"],
      ["patogus", "comfortable", "convenient"],
      ["geriausias", "best"],
      ["blogiausias", "worst"],
      ["visų", "of all"],
    ], [
      ["Šie batai patogesni.", "These shoes are more comfortable."],
      ["Kuris bilietas pigesnis?", "Which ticket is cheaper?"],
      ["Kava brangesnė už arbatą.", "Coffee is more expensive than tea."],
      ["Tai geriausias viešbutis mieste.", "This is the best hotel in town.", "That is the best hotel in the city."],
      ["Šis iš visų blogiausias.", "This one is the worst of all.", "This is the worst of them all."],
    ]),
  ], { title: "The better room", lines: [
      ["Rūta", "Šitas kambarys didesnis.", "This room is bigger."],
      ["Matas", "Taip, bet langai į gatvę.", "Yes, but the windows face the street."],
      ["Rūta", "O mažesnis?", "What about the smaller one?"],
      ["Matas", "Jo langai į parką.", "Its windows face the park."],
      ["Rūta", "Man svarbiau ramybė.", "I care more about peace and quiet."],
      ["Matas", "Tada imkime mažesnį.", "Then let us take the smaller one."],
    ], q: [
      ["Which room faces the park?",["The smaller one", "The bigger one", "Both"]],
      ["What matters most to Rūta?",["Quiet", "Price", "Space"]],
    ] }),
  U("Nature", "Describe a walk and protect the countryside", `
    <h3>By the water</h3>
    <p>Compare <b>prie ežero</b> (by the lake) with <b>per mišką</b> (through the forest). The first takes the genitive and the second the accusative.</p>
    <h3>Acting together</h3>
    <p>Add <b>-ime</b> after the command marker <b>-k</b> to include yourself. <b>Saugokime</b> means let us protect.</p>`, [
    L("Landscape", [
      ["miškas", "forest"],
      ["ežeras", "lake"],
      ["upė", "river"],
      ["jūra", "sea"],
      ["kalnas", "hill", "mountain"],
      ["takas", "path", "trail"],
    ], [
      ["Einame per mišką.", "We are walking through the forest."],
      ["Gyvenu prie jūros.", "I live by the sea.", "I live near the sea."],
      ["Takas veda prie ežero.", "The path leads to the lake."],
      ["Už kalno teka upė.", "A river flows behind the hill."],
      ["Upėje šaltas vanduo.", "The water in the river is cold."],
    ]),
    L("Wildlife", [
      ["paukštis", "bird"],
      ["lapė", "fox"],
      ["kiškis", "hare"],
      ["medis", "tree"],
      ["žolė", "grass"],
      ["matau", "I see"],
    ], [
      ["Matau lapę.", "I see a fox.", "I can see a fox."],
      ["Kiškis slepiasi žolėje.", "A hare is hiding in the grass."],
      ["Medyje tupi paukštis.", "A bird is perched in the tree.", "There is a bird in the tree."],
      ["Miške daug medžių.", "There are many trees in the forest."],
      ["Ar matai tą paukštį?", "Can you see that bird?", "Do you see that bird?"],
    ]),
    L("Outdoors", [
      ["gamta", "nature"],
      ["saugoti", "to protect"],
      ["šiukšlės", "rubbish", "trash"],
      ["rinkti", "to gather", "to collect"],
      ["švarus", "clean"],
      ["palikti", "to leave behind"],
    ], [
      ["Saugokime gamtą.", "Let us protect nature."],
      ["Renkame šiukšles.", "We are picking up litter.", "We collect rubbish."],
      ["Nepalik šiukšlių miške.", "Do not leave litter in the forest."],
      ["Ežero vanduo švarus.", "The lake water is clean.", "The water in the lake is clean."],
      ["Palikime taką švarų.", "Let us leave the path clean."],
    ]),
  ], { title: "A flash of red", lines: [
      ["Rūta", "Matai tą lapę?", "Do you see that fox?"],
      ["Matas", "Kur? Prie upės?", "Where? By the river?"],
      ["Rūta", "Ne, po medžiu.", "No, under the tree."],
      ["Matas", "Ji visai nejuda.", "It is not moving at all."],
      ["Rūta", "Oi, tai mano raudona kuprinė!", "Oh, that is my red backpack!"],
      ["Matas", "Gerai, kad jos nepalikome.", "Good thing we did not leave it behind."],
    ], q: [
      ["Where is the red object?",["Under a tree", "In the river", "On a hill"]],
      ["What is it?",["A backpack", "A fox", "A coat"]],
    ] }),
  U("Technology", "Communicate online and solve a connection problem", `
    <h3>Whose device?</h3>
    <p>For your own thing within a sentence use <b>savo</b>. <b>Ji rado savo telefoną</b> says she found her own phone. <b>Jos telefoną</b> points to another woman.</p>
    <h3>Making a call</h3>
    <p><b>Skambinti</b> takes the dative. <b>Paskambink man</b> means call me. The prefix suggests one call.</p>`, [
    L("Devices", [
      ["telefonas", "phone"],
      ["kompiuteris", "computer"],
      ["ekranas", "screen"],
      ["baterija", "battery"],
      ["įkrauti", "to charge"],
      ["laidas", "cable", "wire"],
    ], [
      ["Kur mano telefonas?", "Where is my phone?"],
      ["Reikia įkrauti bateriją.", "I need to charge the battery.", "The battery needs charging."],
      ["Ekranas per mažas.", "The screen is too small."],
      ["Kompiuteris neveikia.", "The computer does not work.", "The computer is not working."],
      ["Ar turi laidą?", "Do you have a cable?"],
    ]),
    L("Contact", [
      ["žinutė", "message", "text"],
      ["skambinti", "to call by phone"],
      ["nuotrauka", "photo"],
      ["siunčiu", "I send"],
      ["girdžiu", "I hear"],
      ["ryšys", "connection"],
    ], [
      ["Paskambink man vakare.", "Call me this evening.", "Phone me tonight."],
      ["Siunčiu tau nuotrauką.", "I am sending you a photo."],
      ["Gavau tavo žinutę.", "I got your message.", "I received your text."],
      ["Blogai tave girdžiu.", "I cannot hear you well.", "I can barely hear you."],
      ["Čia blogas ryšys.", "The connection is bad here.", "Reception is poor here."],
    ]),
    L("Online", [
      ["internetas", "internet"],
      ["tinklalapis", "web page"],
      ["slaptažodis", "password"],
      ["naujienos", "news"],
      ["skaitytojas", "reader"],
      ["atsisiųsti", "to download"],
    ], [
      ["Pamiršau savo slaptažodį.", "I forgot my password.", "I have forgotten my password."],
      ["Skaitau naujienas internete.", "I read the news online.", "I am reading the news online."],
      ["Šis tinklalapis neveikia.", "This web page is not working.", "This website does not work."],
      ["Kaip atsisiųsti nuotrauką?", "How do I download a photo?", "How can I download the picture?"],
      ["Skaitytojai rašo laiškus.", "Readers write letters.", "The readers are writing letters."],
    ]),
  ], { title: "A quiet call", lines: [
      ["Rūta", "Ar girdi mane?", "Can you hear me?"],
      ["Matas", "Taip, o tu mane?", "Yes, and can you hear me?"],
      ["Rūta", "Ne. Gal blogas ryšys?", "No. Maybe the connection is bad?"],
      ["Matas", "Atsiųsiu žinutę.", "I will send a text."],
      ["Rūta", "Palauk, mano ausinės ant stalo!", "Wait, my headphones are on the table!"],
      ["Matas", "Dabar jau girdi?", "Can you hear me now?"],
    ], q: [
      ["Who has trouble hearing?",["Rūta", "Matas", "Both"]],
      ["What does Rūta find?",["Headphones", "A cable", "A phone"]],
    ] }),
  U("Life stories", "Recall childhood and describe changes", `
    <h3>Repeated past actions</h3>
    <p>For a past habit replace <b>-ti</b> with <b>-davau</b> for I. <b>Eidavau</b> means I used to go. Compare <b>ėjau</b> for a particular occasion.</p>
    <h3>Becoming something</h3>
    <p>Use the instrumental with <b>tapti</b> (to become). <b>Ji tapo gydytoja</b> means she became a doctor.</p>`, [
    L("Childhood", [
      ["vaikystė", "childhood"],
      ["kaimas", "village", "countryside"],
      ["seneliai", "grandparents"],
      ["gyvenau", "I lived"],
      ["žaisdavau", "I used to play"],
      ["prisimenu", "I remember"],
    ], [
      ["Vaikystėje gyvenau kaime.", "I lived in the countryside as a child.", "I lived in a village in my childhood."],
      ["Dažnai žaisdavau lauke.", "I often used to play outside.", "I often played outside."],
      ["Prisimenu savo senelius.", "I remember my grandparents."],
      ["Kur tu gyvenai?", "Where did you live?", "~Kur gyvenai?"],
      ["Vasarą eidavome prie upės.", "In summer we used to go to the river.", "We would go to the river in summer."],
    ]),
    L("Milestones", [
      ["gimti", "to be born"],
      ["užaugti", "to grow up"],
      ["baigti", "to finish"],
      ["persikelti", "to move house"],
      ["tapti", "to become"],
      ["susipažinti", "to meet for the first time"],
    ], [
      ["Gimiau Vilniuje.", "I was born in Vilnius."],
      ["Užaugau prie jūros.", "I grew up by the sea."],
      ["Baigiau mokyklą.", "I finished school.", "I graduated from school."],
      ["Ji tapo inžiniere.", "She became an engineer."],
      ["Susipažinome darbe.", "We met at work."],
    ]),
    L("Then and now", [
      ["anksčiau", "before", "previously"],
      ["dabar", "now"],
      ["vis dar", "still"],
      ["jau", "already"],
      ["pasikeitė", "changed"],
      ["gyvenimas", "life"],
    ], [
      ["Anksčiau čia buvo mokykla.", "There used to be a school here.", "There was a school here before."],
      ["Dabar čia biblioteka.", "Now there is a library here.", "It is a library now."],
      ["Mes vis dar draugai.", "We are still friends."],
      ["Miestas labai pasikeitė.", "The city has changed a lot.", "The town changed a lot."],
      ["Pernai persikėlėme į Kauną.", "We moved to Kaunas last year.", "Last year we moved to Kaunas."],
    ]),
  ], { title: "Old classmates", lines: [
      ["Rūta", "Ar prisimeni šį kiemą?", "Do you remember this yard?"],
      ["Matas", "Žinoma, čia žaisdavome krepšinį.", "Of course, we used to play basketball here."],
      ["Rūta", "O dabar čia sodas.", "And now there is a garden here."],
      ["Matas", "Kas pasodino šias obelis?", "Who planted these apple trees?"],
      ["Rūta", "Mūsų mokytoja. Ji vis dar čia dirba.", "Our teacher. She still works here."],
      ["Matas", "Eime pasisveikinti!", "Let us go and say hello!"],
    ], q: [
      ["What did they play?",["Basketball", "Tennis", "Football"]],
      ["Who planted the trees?",["Their teacher", "Their grandparents", "Their neighbours"]],
    ] }),
);

Object.assign(C.gloss, {
  "galvą": "head", "gerklę": "throat", "jam": "to him", "nugarą": "back", "koją": "leg", "jos": "her", "akys": "eyes", "mėlynos": "blue", "gydytojo": "doctor", "temperatūros": "fever",
  "naktį": "at night", "vaistų": "medicine", "kaip": "how", "jautiesi": "you feel", "jaučiuosi": "I feel", "noriu": "I want", "kada": "when", "antras": "second", "tvarkaraštį": "timetable", "pasą": "passport",
  "sunkus": "heavy", "važiuojame": "we are travelling", "oro": "air", "uostą": "port", "kambarį": "room", "laisvų": "available", "kambarių": "rooms", "dviem": "for two", "naktims": "for nights", "jūsų": "your",
  "antrame": "second", "aukšte": "on the floor", "štai": "here is", "darbo": "work", "dirba": "works", "ieško": "is looking for", "vairuotojo": "driver", "biure": "in the office", "prasideda": "starts", "prasidės": "will start",
  "devintą": "at nine", "penktą": "at five", "pasirašysime": "we will sign", "sutartį": "contract", "kitą": "next", "siuntą": "parcel", "voko": "envelope", "nėra": "there is no", "pašto": "post", "ženklo": "stamp",
  "kortele": "by card", "mokėsiu": "I will pay", "grynaisiais": "in cash", "dar": "still / yet", "uždarytas": "closed", "artimiausias": "nearest", "kortelę": "card", "galite": "you can", "jį": "him / it", "pataisyti": "to fix",
  "ateis": "will come", "viskas": "everything", "turguje": "at the market", "obuolius": "apples", "kilogramą": "kilogram", "bulvių": "potatoes", "morkos": "carrots", "dviejų": "two", "svogūnų": "onions", "saldus": "sweet",
  "įpilk": "pour in", "stiklinę": "glass", "šaukšto": "spoonful", "aliejaus": "oil", "trūksta": "is lacking", "druskos": "salt", "supjaustyk": "chop", "morkas": "carrots", "įdėk": "add", "bulves": "potatoes",
  "kepu": "I bake", "nepamiršk": "do not forget", "vaikams": "to the children", "kad": "that", "esi": "you are", "tamsu": "dark", "nepykstu": "I am not angry", "tavęs": "you", "kodėl": "why", "pyksti": "you are angry",
  "manai": "you think", "teisus": "right / correct", "tavimi": "you", "svarbi": "important", "kaunas": "Kaunas", "mažesnis": "smaller", "ilgesnė": "longer", "kelias": "road", "trumpesnis": "shorter", "taką": "path",
  "didesnis": "bigger", "vyresnė": "older", "mane": "me", "šie": "these", "patogesni": "more comfortable", "kuris": "which", "brangesnė": "more expensive", "tai": "that / this", "einame": "we go", "mišką": "forest",
  "gyvenu": "I live", "jūros": "sea", "veda": "leads", "ežero": "lake", "kalno": "hill", "teka": "flows", "upėje": "in the river", "šaltas": "cold", "lapę": "fox", "slepiasi": "hides",
  "žolėje": "in the grass", "medyje": "in the tree", "tupi": "perches", "miške": "in the forest", "medžių": "trees", "tą": "that", "paukštį": "bird", "saugokime": "let us protect", "gamtą": "nature", "renkame": "we collect",
  "šiukšles": "rubbish", "nepalik": "do not leave", "šiukšlių": "litter", "palikime": "let us leave", "švarų": "clean", "bateriją": "battery", "neveikia": "does not work", "laidą": "cable", "paskambink": "call", "nuotrauką": "photo",
  "gavau": "I received", "žinutę": "message", "blogai": "badly", "tave": "you", "blogas": "bad", "savo": "own", "slaptažodį": "password", "naujienas": "news", "internete": "online", "skaitytojai": "readers",
  "rašo": "write", "laiškus": "letters", "vaikystėje": "in childhood", "kaime": "in a village", "senelius": "grandparents", "gyvenai": "you lived", "eidavome": "we used to go", "upės": "river", "gimiau": "I was born", "vilniuje": "in Vilnius",
  "užaugau": "I grew up", "baigiau": "I finished", "mokyklą": "school", "tapo": "became", "inžiniere": "engineer", "susipažinome": "we met", "darbe": "at work", "biblioteka": "library", "vis": "still", "pernai": "last year",
  "persikėlėme": "we moved",
  // Additional forms in the story dialogues.
  "lovoje": "in bed", "kosėjau": "I coughed", "atnešiu": "I will bring", "šitas": "this one",
  "lengvas": "light", "lagamino": "suitcase", "susirinkime": "in a meeting", "įeiti": "to enter",
  "žinoma": "of course", "išsiųsti": "to send", "seseriai": "to a sister", "kišenėje": "in a pocket",
  "nerandu": "I cannot find", "palto": "coat", "verdi": "you are cooking", "neturiu": "I do not have",
  "recepto": "recipe", "įdėjai": "you put in", "deda": "puts in", "virsiu": "I will cook",
  "puodus": "pots", "žmones": "people", "šoksime": "we will dance", "pamiršiu": "I will forget",
  "žingsnius": "steps", "tiesiog": "simply", "sustosime": "we will stop", "ramiau": "calmer",
  "gatvę": "street", "svarbiau": "more important", "ramybė": "peace and quiet", "imkime": "let us take",
  "medžiu": "tree", "nejuda": "does not move", "nepalikome": "we did not leave", "girdi": "you hear",
  "atsiųsiu": "I will send", "palauk": "wait", "ausinės": "headphones", "prisimeni": "you remember",
  "žaisdavome": "we used to play", "sodas": "garden / straw mobile", "pasodino": "planted",
  "šias": "these", "obelis": "apple trees", "eime": "let us go", "pasisveikinti": "to say hello",
});
})();
