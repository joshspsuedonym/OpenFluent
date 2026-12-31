// OpenFluent Lithuanian, A1. The remaining levels load in order after this file.
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.lt = {
  id: 'lt', name: 'Lithuanian', native: 'Lietuvių', color: '#006a44', tts: ['lt-LT', 'lt'],
  script: 'lat', keys: ['ą', 'č', 'ę', 'ė', 'į', 'š', 'ų', 'ū', 'ž'],
  units: [], gloss: {},
  letters: [
    ['ą', '/ɑː/', 'Hold the a in father.', 'ąžuolas', 'oak'],
    ['ę', '/æː/', 'Hold the vowel in cat.', 'katę', 'cat (object)'],
    ['ė', '/eː/', 'A long close e, without the glide in day.', 'gėlė', 'flower'],
    ['i', '/ɪ/', 'Short, as in sit.', 'viskas', 'everything'],
    ['į / y', '/iː/', 'Both sound like ee in see.', 'rytą', 'in the morning'],
    ['u', '/ʊ/', 'Short, as in put.', 'du', 'two'],
    ['ų / ū', '/uː/', 'Both sound like oo in food.', 'sūnų', 'son (object)'],
    ['ie', '/iə/', 'Glide from ee towards uh in one syllable.', 'pienas', 'milk'],
    ['uo', '/uə/', 'Start with rounded lips and glide towards uh.', 'duona', 'bread'],
    ['ai', '/ɐɪ/', 'Like the vowel in eye.', 'vaikas', 'child'],
    ['au', '/ɐʊ/', 'Like ow in now.', 'laukas', 'field'],
    ['c', '/ts/', 'Like ts in cats.', 'cukrus', 'sugar'],
    ['č', '/tʃ/', 'Like ch in chat.', 'ačiū', 'thank you'],
    ['š', '/ʃ/', 'Like sh in shop.', 'šuo', 'dog'],
    ['ž', '/ʒ/', 'Like s in pleasure.', 'žodis', 'word'],
    ['dž', '/dʒ/', 'Like j in jam.', 'džiaugsmas', 'joy'],
    ['j', '/j/', 'Like y in yes.', 'jūra', 'sea'],
    ['r', '/r/', 'Tap or roll the tip of your tongue.', 'ratas', 'wheel'],
  ],
  soundsIntro: 'Spelling usually tells you the sounds. Listen for vowel length and learn the stress with each word.',
  soundRules: `<h3>Long vowels</h3><p>The hooks in <b>ą, ę, į, ų</b> mark vowels that used to be nasal. Today they are long. Keep <b>y</b> and <b>ū</b> long too.</p>
    <h3>Soft consonants</h3><p>Raise the middle of your tongue before front vowels like <b>i</b> and <b>ė</b>. In <b>liu</b> the i softens the l without adding a syllable.</p>
    <h3>Stress</h3><p>Stress can fall on any syllable. It can even move when an ending changes. Ordinary writing leaves it unmarked.</p>
    <h3>Word endings</h3><p>A voiced consonant like <b>d</b> can sound like its voiceless partner at the end of a word. Listen for a t sound in <b>kad</b> (that) before a pause.</p>`,
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'Lietuvių kalbos institutas: Bendrinės lietuvių kalbos žodynas',
    'Journal of the International Phonetic Association: Standard Lithuanian',
  ],
};
(() => {
const C = window.OL_COURSES.lt;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U("Greetings", "Greet people, give your name and say where you are from", `
    <h3>Meeting people</h3>
    <p>Use <b>labas</b> with a friend. Say <b>laba diena</b> to a stranger. When you call to Matas, his name becomes <b>Matai</b>.</p>
    <h3>Introducing yourself</h3>
    <p><b>Mano vardas</b> means my name. You can also say <b>Esu Rūta</b>. After <b>iš</b> (from), Vilnius becomes <b>Vilniaus</b>.</p>`, [
    L("Hello", [
      ["labas", "hi", "hello"],
      ["laba diena", "good afternoon", "hello", "good day"],
      ["ačiū", "thank you", "thanks"],
      ["taip", "yes"],
      ["ne", "no"],
      ["viso gero", "goodbye", "bye"],
    ], [
      ["Labas, Rūta!", "Hi, Rūta!", "Hello, Rūta!"],
      ["Laba diena!", "Good afternoon!", "Hello!", "Good day!"],
      ["Taip, ačiū.", "Yes, thank you.", "Yes, thanks."],
      ["Ne, ačiū.", "No, thank you.", "No, thanks."],
      ["Viso gero, Matai!", "Goodbye, Matas!", "Bye, Matas!"],
    ]),
    L("Names", [
      ["aš", "I"],
      ["tu", "you (singular)"],
      ["mano", "my"],
      ["tavo", "your (singular)"],
      ["vardas", "name", "first name"],
      ["esu", "I am"],
    ], [
      ["Mano vardas Rūta.", "My name is Rūta.", "~Aš esu Rūta."],
      ["Aš esu Matas.", "I am Matas.", "My name is Matas.", "~Esu Matas."],
      ["Koks tavo vardas?", "What is your name?", "What is your first name?"],
      ["O tu?", "And you?", "What about you?"],
      ["Tu Matas?", "Are you Matas?", "~Ar tu Matas?"],
    ]),
    L("Where from", [
      ["iš", "from"],
      ["Lietuva", "Lithuania"],
      ["kur", "where"],
      ["jūs", "you (formal or plural)"],
      ["ir", "and", "also"],
      ["malonu", "nice to meet you", "pleased to meet you"],
    ], [
      ["Iš kur jūs?", "Where are you from?", "~Iš kur tu?"],
      ["Esu iš Lietuvos.", "I am from Lithuania.", "~Aš esu iš Lietuvos."],
      ["Ar tu iš Vilniaus?", "Are you from Vilnius?", "~Tu iš Vilniaus?"],
      ["Ir aš iš Vilniaus.", "I am from Vilnius too.", "I am also from Vilnius."],
      ["Labai malonu!", "Very nice to meet you!", "Pleased to meet you!"],
    ]),
  ], { title: "Two names", lines: [
      ["Rūta", "Labas! Koks tavo vardas?", "Hi! What is your name?"],
      ["Matas", "Esu Matas. O tavo?", "I am Matas. And yours?"],
      ["Rūta", "Mano vardas Rūta.", "My name is Rūta."],
      ["Matas", "Malonu, Rūta. Tu iš Vilniaus?", "Nice to meet you, Rūta. Are you from Vilnius?"],
      ["Rūta", "Ne, iš Kauno. O tu?", "No, from Kaunas. And you?"],
      ["Matas", "Aš irgi iš Kauno!", "I am from Kaunas too!"],
    ], q: [
      ["Where is Rūta from?",["Kaunas", "Vilnius", "Klaipėda"]],
      ["What do they have in common?",["Their home town", "Their first name", "Their job"]],
    ] }),
  U("Family", "Introduce relatives and describe a friend", `
    <h3>Pointing people out</h3>
    <p>Use <b>čia</b> (here) to introduce someone. <b>Čia mano sesuo</b> means this is my sister. There are no articles.</p>
    <h3>Matching endings</h3>
    <p>Compare <b>geras draugas</b> and <b>gera draugė</b>. The adjective agrees with the noun. After <b>turiu</b> (I have), say <b>draugą</b> or <b>draugę</b>.</p>`, [
    L("Family photos", [
      ["čia", "here", "this is"],
      ["šeima", "family"],
      ["mama", "mum", "mother", "mom"],
      ["tėtis", "dad", "father"],
      ["brolis", "brother"],
      ["sesuo", "sister"],
    ], [
      ["Čia mano šeima.", "This is my family.", "Here is my family."],
      ["Čia tavo mama?", "Is this your mother?", "Is this your mum?"],
      ["Kur tavo tėtis?", "Where is your dad?", "Where is your father?"],
      ["Čia mano brolis ir sesuo.", "This is my brother and sister.", "Here are my brother and sister."],
      ["Mama iš Kauno.", "Mum is from Kaunas.", "My mother is from Kaunas."],
    ]),
    L("Children", [
      ["jis", "he"],
      ["ji", "she"],
      ["vaikas", "child", "kid"],
      ["sūnus", "son"],
      ["dukra", "daughter"],
      ["turiu", "I have"],
    ], [
      ["Turiu brolį.", "I have a brother.", "~Aš turiu brolį."],
      ["Ar turi seserį?", "Do you have a sister?", "Have you got a sister?"],
      ["Jis mano sūnus.", "He is my son."],
      ["Ji tavo dukra?", "Is she your daughter?"],
      ["Turiu du vaikus.", "I have two children.", "I have two kids."],
    ]),
    L("Friends", [
      ["draugas", "friend (male)"],
      ["draugė", "friend (female)"],
      ["geras", "good"],
      ["maža", "small (feminine)", "little"],
      ["labai", "very"],
      ["metai", "years", "year"],
    ], [
      ["Jis mano geras draugas.", "He is a good friend of mine.", "He is my good friend."],
      ["Ji labai gera draugė.", "She is a very good friend."],
      ["Mano šeima maža.", "My family is small."],
      ["Kiek tau metų?", "How old are you?"],
      ["Man du metai.", "I am two years old.", "I am two."],
    ]),
  ], { title: "The photo", lines: [
      ["Rūta", "Kas čia?", "Who is this?"],
      ["Matas", "Čia mano sesuo Ieva.", "This is my sister Ieva."],
      ["Rūta", "O čia jos sūnus?", "And is this her son?"],
      ["Matas", "Ne, čia mano sūnus.", "No, this is my son."],
      ["Rūta", "Kiek jam metų?", "How old is he?"],
      ["Matas", "Jam du metai.", "He is two years old."],
    ], q: [
      ["Who is Ieva?",["His sister", "His daughter", "His mother"]],
      ["How old is the boy?",["Two", "Three", "Ten"]],
    ] }),
  U("Food and drink", "Ask for food and order a drink", `
    <h3>A little of something</h3>
    <p>For an unspecified amount use the genitive. <b>Vanduo</b> becomes <b>vandens</b> and <b>arbata</b> becomes <b>arbatos</b>.</p>
    <h3>Ordering politely</h3>
    <p><b>Norėčiau</b> means I would like. Follow <b>su</b> (with) with the instrumental, as in <b>su pienu</b>.</p>`, [
    L("Drinks", [
      ["vanduo", "water"],
      ["arbata", "tea"],
      ["kava", "coffee"],
      ["pienas", "milk"],
      ["geriu", "I drink"],
      ["prašau", "please", "here you are"],
    ], [
      ["Geriu vandenį.", "I drink water.", "I am drinking water."],
      ["Ji geria kavą.", "She drinks coffee.", "She is drinking coffee."],
      ["Ar geri arbatą?", "Do you drink tea?", "Are you drinking tea?"],
      ["Vandens, prašau.", "Water, please.", "Some water, please."],
      ["Čia pienas?", "Is this milk?"],
    ]),
    L("Lunch", [
      ["duona", "bread"],
      ["sūris", "cheese"],
      ["sriuba", "soup"],
      ["žuvis", "fish"],
      ["valgau", "I eat"],
      ["skanu", "delicious", "tasty"],
    ], [
      ["Valgau duoną.", "I eat bread.", "I am eating bread."],
      ["Jis valgo žuvį.", "He eats fish.", "He is eating fish."],
      ["Ar valgai sūrį?", "Do you eat cheese?", "Are you eating cheese?"],
      ["Sriuba labai skani.", "The soup is very tasty.", "The soup is delicious."],
      ["Labai skanu!", "Delicious!", "Very tasty!"],
    ]),
    L("At a café", [
      ["norėčiau", "I would like"],
      ["su", "with"],
      ["be", "without"],
      ["cukrus", "sugar"],
      ["sąskaita", "bill", "account"],
      ["kavinė", "café", "cafe"],
    ], [
      ["Norėčiau kavos.", "I would like coffee.", "I would like a coffee."],
      ["Arbatos su pienu, prašau.", "Tea with milk, please."],
      ["Kavos be cukraus, prašau.", "Coffee without sugar, please."],
      ["Kur kavinė?", "Where is the café?", "Where is the cafe?"],
      ["Sąskaitą, prašau.", "The bill, please.", "Check, please."],
    ]),
  ], { title: "Two cups", lines: [
      ["Rūta", "Norėčiau arbatos.", "I would like some tea."],
      ["Matas", "Su cukrumi?", "With sugar?"],
      ["Rūta", "Ne, su pienu. O tu?", "No, with milk. And you?"],
      ["Matas", "Aš geriu tik vandenį.", "I only drink water."],
      ["Rūta", "Čia ne vanduo!", "That is not water!"],
      ["Matas", "Oi, čia tavo arbata!", "Oh, this is your tea!"],
    ], q: [
      ["What does Rūta want in her tea?",["Milk", "Sugar", "Lemon"]],
      ["What does Matas mistake for water?",["Tea", "Coffee", "Milk"]],
    ] }),
  U("Numbers and time", "Count things, ask prices and arrange a day", `
    <h3>Counting by gender</h3>
    <p>Use <b>du</b> with masculine nouns and <b>dvi</b> with feminine ones. <b>Trys</b> works for both.</p>
    <h3>Ten and up</h3>
    <p>After ten and whole tens use the genitive plural. Compare <b>du eurai</b> and <b>dešimt eurų</b>. A day as a time expression takes the accusative, as in <b>pirmadienį</b>.</p>`, [
    L("One to five", [
      ["vienas", "one"],
      ["du", "two"],
      ["trys", "three"],
      ["keturi", "four"],
      ["penki", "five"],
      ["kiek", "how much", "how many"],
    ], [
      ["Vienas sūnus ir dvi dukros.", "One son and two daughters."],
      ["Turiu tris seseris.", "I have three sisters."],
      ["Čia keturi vaikai.", "There are four children here.", "Here are four children."],
      ["Kiek vaikų turi?", "How many children do you have?", "=Kiek turi vaikų?"],
      ["Man penki metai.", "I am five.", "I am five years old."],
    ]),
    L("Prices", [
      ["šeši", "six"],
      ["septyni", "seven"],
      ["aštuoni", "eight"],
      ["devyni", "nine"],
      ["dešimt", "ten"],
      ["euras", "euro"],
    ], [
      ["Kava kainuoja šešis eurus.", "Coffee costs six euros.", "The coffee is six euros."],
      ["Turiu septynis eurus.", "I have seven euros."],
      ["Aštuoni ar devyni eurai?", "Eight or nine euros?"],
      ["Sriuba kainuoja dešimt eurų.", "The soup costs ten euros.", "The soup is ten euros."],
      ["Kiek kainuoja arbata?", "How much does tea cost?", "How much is the tea?"],
    ]),
    L("The calendar", [
      ["šiandien", "today"],
      ["rytoj", "tomorrow"],
      ["pirmadienis", "Monday"],
      ["antradienis", "Tuesday"],
      ["valanda", "hour", "o'clock"],
      ["laikas", "time"],
    ], [
      ["Šiandien pirmadienis.", "Today is Monday.", "It is Monday today."],
      ["Rytoj antradienis.", "Tomorrow is Tuesday."],
      ["Kiek dabar valandų?", "What time is it now?", "What time is it?"],
      ["Dabar trys valandos.", "It is three o'clock now.", "It is three now."],
      ["Ar turi laiko rytoj?", "Do you have time tomorrow?", "Are you free tomorrow?"],
    ]),
  ], { title: "Enough for lunch?", lines: [
      ["Rūta", "Kiek kainuoja sriuba?", "How much is the soup?"],
      ["Matas", "Penkis eurus.", "Five euros."],
      ["Rūta", "O arbata?", "And the tea?"],
      ["Matas", "Du eurus.", "Two euros."],
      ["Rūta", "Turiu tik šešis eurus.", "I only have six euros."],
      ["Matas", "Tada gerk vandenį. Jis nemokamas!", "Then have water. It is free!"],
    ], q: [
      ["How much is soup?",["Five euros", "Two euros", "Six euros"]],
      ["Why choose water?",["It is free", "It is hot", "There is no tea"]],
    ] }),
  U("Around town", "Find a stop and follow directions through town", `
    <h3>In town</h3>
    <p>For location use endings like <b>-e</b> in <b>mieste</b> (in town) and <b>-ėje</b> in <b>gatvėje</b> (in the street).</p>
    <h3>Getting there</h3>
    <p><b>Į</b> takes the accusative for a destination. Say <b>į stotį</b> (to the station). For the means of travel use <b>autobusu</b> (by bus).</p>`, [
    L("Places", [
      ["miestas", "city", "town"],
      ["gatvė", "street"],
      ["stotis", "station"],
      ["parkas", "park"],
      ["parduotuvė", "shop", "store"],
      ["yra", "is", "are"],
    ], [
      ["Kur yra stotis?", "Where is the station?", "~Kur stotis?"],
      ["Mieste yra parkas.", "There is a park in town.", "The city has a park."],
      ["Gatvėje yra kavinė.", "There is a café on the street."],
      ["Čia yra parduotuvė.", "There is a shop here.", "There is a store here."],
      ["Mama parke.", "Mum is in the park.", "My mother is in the park."],
    ]),
    L("Directions", [
      ["atsiprašau", "excuse me", "sorry"],
      ["tiesiai", "straight ahead"],
      ["kairė", "left side"],
      ["dešinė", "right side"],
      ["toli", "far"],
      ["arti", "near", "close"],
    ], [
      ["Atsiprašau, kur parkas?", "Excuse me, where is the park?"],
      ["Eik tiesiai.", "Go straight ahead.", "Walk straight."],
      ["Suk į kairę.", "Turn left."],
      ["Stotis dešinėje.", "The station is on the right."],
      ["Ar toli iki miesto?", "Is it far to town?", "Is it far to the city?"],
    ]),
    L("Transport", [
      ["autobusas", "bus"],
      ["traukinys", "train"],
      ["bilietas", "ticket"],
      ["stotelė", "stop (bus)"],
      ["važiuoju", "I go by vehicle", "I ride"],
      ["į", "to", "into"],
    ], [
      ["Važiuoju į Vilnių.", "I am going to Vilnius.", "I am travelling to Vilnius."],
      ["Jis važiuoja traukiniu.", "He travels by train.", "He is taking the train."],
      ["Kur autobuso stotelė?", "Where is the bus stop?"],
      ["Du bilietus į Kauną, prašau.", "Two tickets to Kaunas, please."],
      ["Autobusas jau čia.", "The bus is already here."],
    ]),
  ], { title: "A short walk", lines: [
      ["Rūta", "Atsiprašau, ar toli stotis?", "Excuse me, is the station far?"],
      ["Matas", "Ne, visai arti.", "No, quite close."],
      ["Rūta", "Ar ten važiuoja autobusas?", "Does a bus go there?"],
      ["Matas", "Taip, bet pėsčiomis tik penkios minutės.", "Yes, but it is only five minutes on foot."],
      ["Rūta", "Kur eiti?", "Which way do I go?"],
      ["Matas", "Tiesiai per parką ir į dešinę.", "Straight through the park and to the right."],
    ], q: [
      ["Where is Rūta going?",["The station", "The shop", "The café"]],
      ["How long is the walk?",["Five minutes", "Ten minutes", "An hour"]],
    ] }),
  U("Daily life", "Talk about languages, study and work", `
    <h3>What language?</h3>
    <p>Use an adverb for the language you speak. Compare <b>lietuvių kalba</b> (the Lithuanian language) with <b>kalbu lietuviškai</b> (I speak Lithuanian).</p>
    <h3>Who does it?</h3>
    <p>The ending often identifies the speaker. <b>Dirbu</b> means I work, <b>dirbi</b> you work and <b>dirba</b> he, she or they work.</p>`, [
    L("Languages", [
      ["kalbu", "I speak"],
      ["lietuviškai", "in Lithuanian", "Lithuanian"],
      ["angliškai", "in English", "English"],
      ["suprantu", "I understand"],
      ["truputį", "a little", "a bit"],
      ["kalba", "language"],
    ], [
      ["Kalbu lietuviškai.", "I speak Lithuanian.", "~Aš kalbu lietuviškai."],
      ["Ar jūs kalbate angliškai?", "Do you speak English?", "~Ar kalbi angliškai?"],
      ["Truputį suprantu.", "I understand a little.", "I understand a bit."],
      ["Ji kalba angliškai.", "She speaks English.", "She is speaking English."],
      ["Nesuprantu.", "I do not understand."],
    ]),
    L("Learning", [
      ["mokausi", "I study", "I learn"],
      ["mokykla", "school"],
      ["knyga", "book"],
      ["skaitau", "I read"],
      ["rašau", "I write"],
      ["laiškas", "letter (mail)"],
    ], [
      ["Mokausi lietuvių kalbos.", "I am learning Lithuanian.", "I study Lithuanian."],
      ["Skaitau knygą.", "I am reading a book.", "I read a book."],
      ["Rašau laišką mamai.", "I am writing a letter to my mother.", "I am writing Mum a letter."],
      ["Sesuo mokykloje.", "My sister is at school.", "My sister is in school."],
      ["Ką skaitai?", "What are you reading?", "What do you read?"],
    ]),
    L("Work", [
      ["darbas", "work", "job"],
      ["dirbu", "I work"],
      ["mes", "we"],
      ["jie", "they (masculine or mixed)"],
      ["kasdien", "every day"],
      ["kartu", "together"],
    ], [
      ["Kur dirbi?", "Where do you work?", "~Kur jūs dirbate?"],
      ["Dirbu kavinėje.", "I work in a café.", "I work at a cafe."],
      ["Mes dirbame kartu.", "We work together.", "We are working together.", "~Dirbame kartu."],
      ["Jie kasdien skaito.", "They read every day.", "=Jie skaito kasdien."],
      ["Šiandien nedirbu.", "I am not working today.", "I do not work today."],
    ]),
  ], { title: "A letter home", lines: [
      ["Rūta", "Ką rašai?", "What are you writing?"],
      ["Matas", "Laišką tėčiui.", "A letter to Dad."],
      ["Rūta", "Angliškai?", "In English?"],
      ["Matas", "Ne, lietuviškai. Tėtis mokosi lietuvių kalbos.", "No, in Lithuanian. Dad is learning Lithuanian."],
      ["Rūta", "Ar jis jau skaito lietuviškai?", "Can he read Lithuanian already?"],
      ["Matas", "Taip, bet labai lėtai.", "Yes, but very slowly."],
    ], q: [
      ["Who will get the letter?",["Dad", "Mum", "A teacher"]],
      ["How does he read Lithuanian?",["Very slowly", "Very quickly", "With a teacher"]],
    ] }),
  U("Shopping", "Choose clothes and ask to try them on", `
    <h3>Colour words</h3>
    <p>The colour follows the gender and number of the item. Compare <b>juodas paltas</b>, <b>juoda suknelė</b> and <b>juodi batai</b>.</p>
    <h3>Does it fit?</h3>
    <p>Use <b>man</b> (to me) with <b>tinka</b>. The same phrase can mean that something fits you or suits you.</p>`, [
    L("Colours", [
      ["spalva", "colour", "color"],
      ["balta", "white"],
      ["juoda", "black"],
      ["raudona", "red"],
      ["mėlyna", "blue"],
      ["žalia", "green"],
    ], [
      ["Kokia tavo mėgstamiausia spalva?", "What is your favourite colour?"],
      ["Knyga raudona.", "The book is red."],
      ["Autobusas žalias.", "The bus is green."],
      ["Kava juoda.", "The coffee is black."],
      ["Balta ar mėlyna?", "White or blue?"],
    ]),
    L("Clothes", [
      ["suknelė", "dress"],
      ["marškiniai", "shirt"],
      ["kelnės", "trousers", "pants"],
      ["batai", "shoes", "boots"],
      ["paltas", "coat"],
      ["dydis", "size"],
    ], [
      ["Mano batai juodi.", "My shoes are black."],
      ["Kokio dydžio šis paltas?", "What size is this coat?"],
      ["Ar turite baltų marškinių?", "Do you have white shirts?", "Do you have a white shirt?"],
      ["Ši suknelė mėlyna.", "This dress is blue."],
      ["Kur mano kelnės?", "Where are my trousers?", "Where are my pants?"],
    ]),
    L("Buying", [
      ["perku", "I buy"],
      ["brangu", "expensive"],
      ["pigu", "cheap"],
      ["matuotis", "to try on"],
      ["tinka", "fits", "suits"],
      ["man", "to me", "for me"],
    ], [
      ["Man tinka šis dydis.", "This size fits me.", "This size suits me.", "=Šis dydis man tinka."],
      ["Ar galiu pasimatuoti?", "Can I try it on?", "May I try it on?"],
      ["Čia labai pigu.", "It is very cheap here."],
      ["Man per brangu.", "It is too expensive for me."],
      ["Perku raudoną suknelę.", "I am buying a red dress.", "I will take the red dress."],
    ]),
  ], { title: "The last pair", lines: [
      ["Rūta", "Ar turite juodų batų?", "Do you have black shoes?"],
      ["Matas", "Taip. Koks jūsų dydis?", "Yes. What size are you?"],
      ["Rūta", "Trisdešimt aštuntas.", "Thirty-eight."],
      ["Matas", "Šio dydžio turime tik žalius.", "We only have green ones in that size."],
      ["Rūta", "Žali batai ir raudona suknelė?", "Green shoes and a red dress?"],
      ["Matas", "Kaip gėlė!", "Like a flower!"],
    ], q: [
      ["What colour did Rūta ask for?",["Black", "Red", "Green"]],
      ["What size does she wear?",["38", "36", "40"]],
    ] }),
  U("Home and routine", "Describe rooms and your morning routine", `
    <h3>Home and homewards</h3>
    <p><b>Namie</b> answers where you are. <b>Namo</b> answers where you are going. Say <b>esu namie</b> but <b>einu namo</b>.</p>
    <h3>When?</h3>
    <p><b>Septinta valanda</b> tells the time. Use the accusative <b>septintą valandą</b> for something happening at seven.</p>`, [
    L("Rooms", [
      ["namai", "home"],
      ["butas", "flat", "apartment"],
      ["kambarys", "room"],
      ["virtuvė", "kitchen"],
      ["vonia", "bath", "bathroom"],
      ["langas", "window"],
    ], [
      ["Esu namie.", "I am at home.", "I am home."],
      ["Mūsų bute trys kambariai.", "There are three rooms in our flat.", "Our apartment has three rooms."],
      ["Mama virtuvėje.", "Mum is in the kitchen."],
      ["Kur vonia?", "Where is the bathroom?"],
      ["Kambaryje du langai.", "There are two windows in the room."],
    ]),
    L("Furniture", [
      ["stalas", "table"],
      ["kėdė", "chair"],
      ["lova", "bed"],
      ["durys", "door"],
      ["ant", "on"],
      ["prie", "by", "near"],
    ], [
      ["Knyga ant stalo.", "The book is on the table."],
      ["Kėdė prie lango.", "The chair is by the window.", "The chair is next to the window."],
      ["Lova prie durų.", "The bed is by the door."],
      ["Kas ant kėdės?", "What is on the chair?"],
      ["Ant lovos mano paltas.", "My coat is on the bed.", "=Mano paltas ant lovos."],
    ]),
    L("Every day", [
      ["rytas", "morning"],
      ["vakaras", "evening"],
      ["keliuosi", "I get up"],
      ["pusryčiai", "breakfast"],
      ["einu", "I go on foot", "I walk"],
      ["miegu", "I sleep"],
    ], [
      ["Keliuosi septintą.", "I get up at seven.", "I get up at seven o'clock."],
      ["Ryte geriu kavą.", "I drink coffee in the morning."],
      ["Pusryčiai jau ant stalo.", "Breakfast is already on the table."],
      ["Vakare einu namo.", "I go home in the evening.", "I walk home in the evening."],
      ["Miegu aštuonias valandas.", "I sleep for eight hours.", "I sleep eight hours."],
    ]),
  ], { title: "Breakfast in bed", lines: [
      ["Rūta", "Labas rytas! Jau aštuonios!", "Good morning! It is eight already!"],
      ["Matas", "Šiandien nedirbu.", "I am not working today."],
      ["Rūta", "Pusryčiai ant stalo.", "Breakfast is on the table."],
      ["Matas", "O kur kava?", "And where is the coffee?"],
      ["Rūta", "Ant kėdės prie lovos.", "On the chair by the bed."],
      ["Matas", "Tada dar nesikeliu!", "Then I am not getting up yet!"],
    ], q: [
      ["What time is it?",["Eight", "Seven", "Nine"]],
      ["Where is the coffee?",["On a chair", "On the table", "In the kitchen"]],
    ] }),
  U("Weather and free time", "Discuss seasons and make weekend plans", `
    <h3>Weather without it</h3>
    <p><b>Lyja</b> is a complete sentence. There is no need for a word meaning it. Use <b>man šalta</b> for I am cold.</p>
    <h3>Likes</h3>
    <p>In <b>man patinka muzika</b> the person is in the dative. The thing you like is the subject. You can also use an infinitive like <b>šokti</b>.</p>`, [
    L("Weather", [
      ["oras", "weather", "air"],
      ["saulė", "sun"],
      ["lyja", "it is raining", "it rains"],
      ["sninga", "it is snowing"],
      ["šilta", "warm"],
      ["šalta", "cold"],
    ], [
      ["Koks šiandien oras?", "What is the weather like today?", "How is the weather today?"],
      ["Šiandien lyja.", "It is raining today."],
      ["Lauke šalta.", "It is cold outside."],
      ["Šviečia saulė.", "The sun is shining.", "It is sunny."],
      ["Ar jau sninga?", "Is it snowing already?", "Is it snowing yet?"],
    ]),
    L("Seasons", [
      ["pavasaris", "spring"],
      ["vasara", "summer"],
      ["ruduo", "autumn", "fall"],
      ["žiema", "winter"],
      ["dažnai", "often"],
      ["kartais", "sometimes"],
    ], [
      ["Vasarą šilta.", "It is warm in summer."],
      ["Žiemą dažnai sninga.", "It often snows in winter."],
      ["Rudenį daug lyja.", "It rains a lot in autumn."],
      ["Pavasarį kartais šalta.", "It is sometimes cold in spring."],
      ["Man patinka vasara.", "I like summer."],
    ]),
    L("Hobbies", [
      ["patinka", "like (with dative)"],
      ["muzika", "music"],
      ["šokti", "to dance"],
      ["žaisti", "to play (a game)"],
      ["krepšinis", "basketball"],
      ["savaitgalis", "weekend"],
    ], [
      ["Ar tau patinka muzika?", "Do you like music?"],
      ["Man patinka šokti.", "I like dancing.", "I like to dance."],
      ["Mes žaidžiame krepšinį.", "We play basketball.", "We are playing basketball."],
      ["Ką veiki savaitgalį?", "What are you doing this weekend?", "What do you do at the weekend?"],
      ["Ji dažnai šoka.", "She often dances."],
    ]),
  ], { title: "Rain plan", lines: [
      ["Rūta", "Einam į parką?", "Shall we go to the park?"],
      ["Matas", "Bet lauke lyja!", "But it is raining outside!"],
      ["Rūta", "Gal žaidžiam krepšinį mokykloje?", "Shall we play basketball at school?"],
      ["Matas", "Šiandien mokykla uždaryta.", "School is closed today."],
      ["Rūta", "Tada šokam virtuvėje!", "Then let us dance in the kitchen!"],
      ["Matas", "Gerai, tik kur padėti stalą?", "Fine, but where do we put the table?"],
    ], q: [
      ["Why skip the park?",["Rain", "Snow", "Heat"]],
      ["What is in the way?",["The table", "The bed", "The door"]],
    ] }),
  U("Past and future", "Talk about yesterday and make plans for tomorrow", `
    <h3>Looking back</h3>
    <p>Compare <b>esu, buvau, būsiu</b> (I am, I was, I will be). The same third person works for one or many people, as in <b>ji buvo</b> and <b>jie buvo</b>.</p>
    <h3>Looking forward</h3>
    <p>In many verbs replace <b>-ti</b> with <b>-siu</b> to talk about your own future. Compare <b>dirbti</b> with <b>dirbsiu</b>.</p>`, [
    L("Yesterday", [
      ["vakar", "yesterday"],
      ["buvau", "I was"],
      ["buvo", "was", "were"],
      ["ėjau", "I walked", "was going"],
      ["mačiau", "I saw"],
      ["draugai", "friends"],
    ], [
      ["Vakar buvau namie.", "I was at home yesterday.", "Yesterday I was home.", "=Buvau namie vakar."],
      ["Kur buvai vakar?", "Where were you yesterday?", "=Kur vakar buvai?"],
      ["Jie buvo parke.", "They were in the park."],
      ["Ėjau į darbą.", "I was walking to work.", "I walked to work."],
      ["Mačiau tavo draugus.", "I saw your friends."],
    ]),
    L("Last weekend", [
      ["praeitą", "last (time)"],
      ["savaitė", "week"],
      ["keliavau", "I travelled"],
      ["grįžau", "I came back", "returned"],
      ["vėlai", "late"],
      ["anksti", "early"],
    ], [
      ["Praeitą savaitę keliavau.", "I travelled last week.", "Last week I was travelling."],
      ["Grįžau vėlai.", "I came back late.", "I returned late."],
      ["Ji grįžo anksti.", "She came back early.", "She returned early."],
      ["Ar vakar dirbai?", "Did you work yesterday?", "Were you working yesterday?"],
      ["Vakar buvo šalta.", "It was cold yesterday."],
    ]),
    L("Plans", [
      ["būsiu", "I will be"],
      ["eisiu", "I will go"],
      ["važiuosiu", "I will travel by vehicle"],
      ["dirbsiu", "I will work"],
      ["poryt", "the day after tomorrow"],
      ["gal", "maybe", "perhaps"],
    ], [
      ["Rytoj būsiu Kaune.", "I will be in Kaunas tomorrow.", "Tomorrow I will be in Kaunas."],
      ["Eisiu į parką.", "I will go to the park.", "I will walk to the park."],
      ["Poryt dirbsiu.", "I will work the day after tomorrow.", "I will be working the day after tomorrow."],
      ["Gal važiuosiu traukiniu.", "Maybe I will take the train.", "Perhaps I will go by train."],
      ["Ką veiksi rytoj?", "What will you do tomorrow?", "What are you doing tomorrow?"],
    ]),
  ], { title: "Two meetings", lines: [
      ["Rūta", "Vakar mačiau tavo seserį.", "I saw your sister yesterday."],
      ["Matas", "Kur ją matei?", "Where did you see her?"],
      ["Rūta", "Stotyje. Ji važiavo į Kauną.", "At the station. She was going to Kaunas."],
      ["Matas", "Bet ji grįš tik poryt!", "But she will only be back the day after tomorrow!"],
      ["Rūta", "Rytoj jos lauksiu Kaune.", "I will wait for her in Kaunas tomorrow."],
      ["Matas", "Tada viskas gerai. Aš lauksiu čia.", "Then all is well. I will wait here."],
    ], q: [
      ["Where did Rūta see the sister?",["At the station", "At school", "At home"]],
      ["When will the sister return?",["The day after tomorrow", "Tomorrow", "Tonight"]],
    ] }),
);

Object.assign(C.gloss, {
  "rūta": "Rūta", "laba": "good", "diena": "day", "viso": "all", "gero": "good", "matai": "Matas (address)", "matas": "Matas", "koks": "what kind of", "o": "and / what about", "lietuvos": "Lithuania",
  "ar": "question marker", "vilniaus": "Vilnius", "kauno": "Kaunas", "brolį": "brother", "turi": "you have", "seserį": "sister", "vaikus": "children", "gera": "good", "tau": "to you", "metų": "years",
  "vandenį": "water", "geria": "drinks", "kavą": "coffee", "geri": "you drink", "arbatą": "tea", "vandens": "some water", "duoną": "bread", "valgo": "eats", "žuvį": "fish", "valgai": "you eat",
  "sūrį": "cheese", "skani": "tasty", "kavos": "some coffee", "arbatos": "some tea", "pienu": "milk", "cukraus": "sugar", "sąskaitą": "bill", "dvi": "two (feminine)", "dukros": "daughters", "tris": "three",
  "seseris": "sisters", "vaikai": "children", "vaikų": "children", "kainuoja": "costs", "šešis": "six", "eurus": "euros", "septynis": "seven", "eurai": "euros", "eurų": "euros", "dabar": "now",
  "valandų": "hours", "valandos": "hours", "laiko": "time", "mieste": "in town", "gatvėje": "in the street", "parke": "in the park", "eik": "go", "suk": "turn", "kairę": "left", "dešinėje": "on the right",
  "iki": "as far as", "miesto": "city", "vilnių": "Vilnius", "važiuoja": "goes by vehicle", "traukiniu": "by train", "autobuso": "bus", "bilietus": "tickets", "kauną": "Kaunas", "jau": "already", "kalbate": "you speak",
  "nesuprantu": "I do not understand", "lietuvių": "Lithuanian", "kalbos": "language", "knygą": "book", "laišką": "letter", "mamai": "to Mum", "mokykloje": "at school", "ką": "what", "skaitai": "you read", "dirbi": "you work",
  "kavinėje": "in a café", "dirbame": "we work", "skaito": "reads / read", "nedirbu": "I do not work", "kokia": "what", "mėgstamiausia": "favourite", "žalias": "green", "juodi": "black", "kokio": "what", "dydžio": "size",
  "šis": "this", "turite": "you have", "baltų": "white", "marškinių": "shirt", "ši": "this", "galiu": "I can", "pasimatuoti": "to try on", "per": "too / across", "raudoną": "red", "suknelę": "dress",
  "namie": "at home", "mūsų": "our", "bute": "in the flat", "kambariai": "rooms", "virtuvėje": "in the kitchen", "kambaryje": "in the room", "langai": "windows", "stalo": "table", "lango": "window", "durų": "door",
  "kas": "who / what", "kėdės": "chair", "lovos": "bed", "septintą": "at seven", "ryte": "in the morning", "vakare": "in the evening", "namo": "homewards", "aštuonias": "eight", "valandas": "hours", "lauke": "outside",
  "šviečia": "shines", "vasarą": "in summer", "žiemą": "in winter", "rudenį": "in autumn", "daug": "a lot", "pavasarį": "in spring", "žaidžiame": "we play", "krepšinį": "basketball", "veiki": "you do", "savaitgalį": "at the weekend",
  "šoka": "dances", "buvai": "you were", "darbą": "work", "draugus": "friends", "savaitę": "week", "grįžo": "came back", "dirbai": "you worked", "kaune": "in Kaunas", "parką": "park", "veiksi": "you will do",
  // Additional forms in the story dialogues.
  "irgi": "too", "cukrumi": "sugar", "oi": "oh", "penkis": "five", "gerk": "drink", "penkios": "five",
  "minutės": "minutes", "dešinę": "right", "rašai": "you write", "tėčiui": "to Dad", "mokosi": "is learning",
  "juodų": "black", "batų": "shoes", "aštuntas": "eighth", "turime": "we have", "žali": "green",
  "gėlė": "flower", "aštuonios": "eight", "nesikeliu": "I am not getting up", "žaidžiam": "let us play",
  "uždaryta": "closed", "šokam": "let us dance", "gerai": "well / fine", "stotyje": "at the station",
  "lauksiu": "I will wait",
});
})();
