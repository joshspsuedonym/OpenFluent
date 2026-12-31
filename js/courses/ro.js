// OpenFluent: Romanian, A1 (units 1–10).
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.ro = {
  id: 'ro', name: 'Romanian', native: 'Română', color: '#174ea6', tts: ['ro-RO', 'ro'],
  script: 'lat', keys: ['ă', 'â', 'î', 'ș', 'ț'],
  units: [], gloss: {},
  letters: [
    ['ă', '/ə/', 'like the first vowel in about', 'apă', 'water'],
    ['â', '/ɨ/', 'start with ee and move the tongue back, keeping the lips relaxed', 'pâine', 'bread'],
    ['î', '/ɨ/', 'the same sound as â', 'în', 'in'],
    ['ș', '/ʃ/', 'like sh in shop', 'șapte', 'seven'],
    ['ț', '/ts/', 'like ts in cats', 'țară', 'country'],
    ['j', '/ʒ/', 'like s in pleasure', 'joc', 'game'],
    ['r', '/r/', 'tap or roll the tongue tip', 'râu', 'river'],
    ['c', '/k/', 'like k in kite before a, o or u', 'casă', 'house'],
    ['ce / ci', '/tʃ/', 'c sounds like ch in chip before e or i', 'cinci', 'five'],
    ['che / chi', '/k/', 'h keeps the k sound before e or i', 'cheie', 'key'],
    ['g', '/ɡ/', 'like g in go before a, o or u', 'gară', 'station'],
    ['ge / gi', '/dʒ/', 'g sounds like j in jam before e or i', 'ger', 'frost'],
    ['ghe / ghi', '/ɡ/', 'h keeps the hard g sound before e or i', 'ghete', 'boots'],
    ['ea', '/e̯a/', 'glide from e into a in one syllable', 'seară', 'evening'],
    ['oa', '/o̯a/', 'glide from o into a in one syllable', 'soare', 'sun'],
  ],
  soundsIntro: 'Romanian spelling is fairly regular. Listen for the stressed syllable in each new word.',
  soundRules: `<h3>One sound, two spellings</h3><p>Write <b>î</b> at the beginning or end of a word and usually <b>â</b> inside. An initial î can survive after a prefix, as in <b>neînțeles</b> (misunderstood).</p>
    <h3>Initial e</h3><p>Listen for a y sound before e in <b>eu</b>, <b>el</b> and forms of <b>a fi</b> such as <b>este</b>.</p>
    <h3>Final i</h3><p>In <b>pomi</b> (trees), the i just softens the m. In <b>metri</b> (metres), it makes a full syllable.</p>
    <h3>Stress</h3><p>Ordinary spelling leaves stress unmarked. Compare <b>ca</b>să (house) and ca<b>fea</b> (coffee).</p>`,
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'Academia Română: Dicționarul ortografic, ortoepic și morfologic al limbii române (DOOM³)',
  ],
};
(() => {
const C = window.OL_COURSES.ro;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Meet someone and say where you come from', `
    <h3>First words</h3>
    <p>Say <b>salut</b> to a friend. Use <b>bună ziua</b> with a stranger and <b>la revedere</b> when you leave.</p>
    <h3>Names and places</h3>
    <p><b>Mă cheamă Ana</b> literally means “they call me Ana”. In <b>Sunt din Iași</b>, the verb can stand alone. Add <b>eu</b> to stress who you mean.</p>`, [
    L('Hello', [
      ['salut', 'hi / hello', 'hi', 'hello'],
      ['bună ziua', 'good day', 'hello', 'good afternoon'],
      ['bună seara', 'good evening'],
      ['la revedere', 'goodbye', 'bye'],
      ['mulțumesc', 'thank you', 'thanks'],
      ['da', 'yes'],
    ], [
      ['Salut, Ana!', 'Hi, Ana!', 'Hello, Ana!', '~Bună, Ana!'],
      ['Bună ziua!', 'Good afternoon!', 'Hello!', 'Good day!'],
      ['Da, mulțumesc.', 'Yes, thank you.', 'Yes, thanks.'],
      ['Bună seara, Dan!', 'Good evening, Dan!'],
      ['La revedere, Ana!', 'Goodbye, Ana!', 'Bye, Ana!'],
    ]),
    L('Names', [
      ['eu', 'I'],
      ['tu', 'you (informal)'],
      ['sunt', 'I am', 'they are'],
      ['ești', 'you are'],
      ['mă cheamă', 'my name is', 'I am called'],
      ['cum', 'how'],
    ], [
      ['Eu sunt Ana.', 'I am Ana.', '~Sunt Ana.'],
      ['Tu ești Dan?', 'Are you Dan?', '~Ești Dan?'],
      ['Cum te cheamă?', 'What is your name?', 'What are you called?', '~Cum te numești?'],
      ['Mă cheamă Ioana.', 'My name is Ioana.', 'I am called Ioana.', '~Numele meu este Ioana.'],
      ['Salut, eu sunt Dan!', 'Hi, I am Dan!', 'Hello, I am Dan!'],
    ]),
    L('Origins', [
      ['din', 'from / out of'],
      ['unde', 'where'],
      ['România', 'Romania'],
      ['și', 'and / also'],
      ['nu', 'no / not'],
      ['este', 'is'],
    ], [
      ['De unde ești?', 'Where are you from?', 'Where do you come from?', '~De unde ești tu?'],
      ['Sunt din România.', 'I am from Romania.', 'I come from Romania.', '~Eu sunt din România.'],
      ['Ana este din Iași.', 'Ana is from Iași.', 'Ana is from Iasi.', '~Ana e din Iași.'],
      ['Și tu ești din Iași?', 'Are you from Iași too?', 'Are you also from Iasi?'],
      ['Nu, sunt din Cluj.', 'No, I am from Cluj.', 'No, I come from Cluj.'],
    ]),
  ], { title: 'La curs', lines: [
    ['Ana', 'Salut! Cum te cheamă?', 'Hi! What is your name?'],
    ['Dan', 'Mă cheamă Dan. Dar pe tine?', 'My name is Dan. And you?'],
    ['Ana', 'Eu sunt Ana. Ești din Cluj?', 'I am Ana. Are you from Cluj?'],
    ['Dan', 'Nu, sunt din Iași.', 'No, I am from Iași.'],
    ['Ana', 'Și eu sunt din Iași!', 'I am from Iași too!'],
    ['Dan', 'Ce bine!', 'How nice!'],
  ], q: [
    ['Who asks the first question?', ['Ana', 'Dan', 'Ioana']],
    ['What do they have in common?', ['They come from Iași', 'They live in Cluj', 'They have the same name']],
  ] }),

  U('Family', 'Introduce relatives and describe people', `
    <h3>The article goes at the end</h3>
    <p>Compare <b>o mamă</b> (a mother) with <b>mama</b> (the mother). With a possessive, use the definite form, as in <b>mama mea</b>.</p>
    <h3>How old?</h3>
    <p>Romanian uses <b>a avea</b> (to have) for age. Ask <b>Câți ani ai?</b> and answer <b>Am zece ani.</b></p>`, [
    L('Relatives', [
      ['mamă', 'mother', 'mum'],
      ['tată', 'father', 'dad'],
      ['frate', 'brother'],
      ['soră', 'sister'],
      ['am', 'I have'],
      ['ai', 'you have'],
    ], [
      ['Am o soră.', 'I have a sister.', '~Eu am o soră.'],
      ['Ai un frate?', 'Do you have a brother?', 'Have you got a brother?'],
      ['Mama este din Cluj.', 'Mum is from Cluj.', 'My mother is from Cluj.'],
      ['Tata este din Iași.', 'Dad is from Iași.', 'My father is from Iasi.'],
      ['Nu am frați.', 'I have no brothers.', 'I do not have brothers.', 'I have no siblings.', '~N-am frați.'],
    ]),
    L('Friends', [
      ['prieten', 'friend (male)'],
      ['prietenă', 'friend (female)'],
      ['copil', 'child', 'kid'],
      ['meu', 'my (masculine)'],
      ['mea', 'my (feminine)'],
      ['are', 'has'],
    ], [
      ['Dan este prietenul meu.', 'Dan is my friend.', 'Dan is my boyfriend.'],
      ['Ana este prietena mea.', 'Ana is my friend.', 'Ana is my girlfriend.'],
      ['Sora mea are un copil.', 'My sister has a child.', 'My sister has one child.'],
      ['Fratele meu are doi copii.', 'My brother has two children.', 'My brother has two kids.'],
      ['Ai o prietenă în Cluj?', 'Do you have a friend in Cluj?', 'Do you have a girlfriend in Cluj?'],
    ]),
    L('Age and looks', [
      ['ani', 'years'],
      ['câți', 'how many (masculine)'],
      ['mare', 'big', 'large'],
      ['mic', 'small', 'little'],
      ['înalt', 'tall'],
      ['zece', 'ten'],
    ], [
      ['Câți ani ai?', 'How old are you?'],
      ['Am zece ani.', 'I am ten years old.', 'I am ten.'],
      ['Fratele meu este înalt.', 'My brother is tall.', '~Fratele meu e înalt.'],
      ['Sora mea este mică.', 'My sister is little.', 'My sister is small.', 'My sister is young.'],
      ['Am o familie mare.', 'I have a big family.', 'I have a large family.'],
    ]),
  ], { title: 'O fotografie', lines: [
    ['Ioana', 'Cine este aici?', 'Who is here?'],
    ['Dan', 'Este fratele meu, Radu.', 'It is my brother, Radu.'],
    ['Ioana', 'Ce înalt este!', 'He is so tall!'],
    ['Dan', 'Da, are și un copil.', 'Yes, he also has a child.'],
    ['Ioana', 'Câți ani are copilul?', 'How old is the child?'],
    ['Dan', 'Are zece ani.', 'He is ten.'],
  ], q: [
    ['How is Radu related to Dan?', ['His brother', 'His father', 'His son']],
    ['Who is ten?', ["Radu's child", 'Radu', 'Ioana']],
  ] }),

  U('Food and drink', 'Ask for drinks and order a meal', `
    <h3>A polite request</h3>
    <p><b>Vreau</b> means “I want”. Soften a request with <b>aș vrea</b> (I would like) and <b>vă rog</b> (please).</p>
    <h3>Joining words</h3>
    <p>Use <b>cu</b> for “with” and <b>fără</b> for “without”. <b>Un pahar de apă</b> is a glass of water.</p>`, [
    L('Drinks', [
      ['apă', 'water'],
      ['cafea', 'coffee'],
      ['ceai', 'tea'],
      ['lapte', 'milk'],
      ['beau', 'I drink'],
      ['cu', 'with'],
    ], [
      ['Beau apă.', 'I drink water.', 'I am drinking water.'],
      ['Beau ceai cu lapte.', 'I drink tea with milk.', 'I am drinking tea with milk.'],
      ['Tu bei cafea?', 'Do you drink coffee?', 'Are you drinking coffee?', '~Bei cafea?'],
      ['Nu beau lapte.', 'I do not drink milk.', 'I am not drinking milk.'],
      ['Mama bea ceai.', 'Mum drinks tea.', 'My mother is drinking tea.'],
    ]),
    L('Food', [
      ['pâine', 'bread'],
      ['brânză', 'cheese'],
      ['ou', 'egg'],
      ['măr', 'apple'],
      ['mănânc', 'I eat'],
      ['vreau', 'I want'],
    ], [
      ['Mănânc un măr.', 'I am eating an apple.', 'I eat an apple.'],
      ['Vreau pâine cu brânză.', 'I want bread with cheese.', 'I want bread and cheese.'],
      ['Mănânc un ou.', 'I am eating an egg.', 'I eat an egg.'],
      ['Ai pâine?', 'Do you have bread?', 'Do you have any bread?'],
      ['Nu vreau cafea.', 'I do not want coffee.', 'I do not want any coffee.'],
    ]),
    L('At a café', [
      ['aș vrea', 'I would like'],
      ['vă rog', 'please (polite)'],
      ['supă', 'soup'],
      ['fără', 'without'],
      ['zahăr', 'sugar'],
      ['nota', 'the bill', 'the check'],
    ], [
      ['Aș vrea o supă.', 'I would like a soup.', 'I would like some soup.'],
      ['O cafea fără zahăr, vă rog.', 'A coffee without sugar, please.', 'Coffee with no sugar, please.'],
      ['Nota, vă rog.', 'The bill, please.', 'The check, please.'],
      ['Aș vrea un ceai cu lapte.', 'I would like a tea with milk.'],
      ['Aveți apă fără gheață?', 'Do you have water without ice?', 'Do you have water with no ice?'],
    ]),
  ], { title: 'Două cafele', lines: [
    ['Dan', 'Bună ziua! Ce doriți?', 'Hello! What would you like?'],
    ['Mara', 'Aș vrea două cafele, vă rog.', 'I would like two coffees, please.'],
    ['Dan', 'Cu lapte?', 'With milk?'],
    ['Mara', 'Una cu lapte și una fără.', 'One with milk and one without.'],
    ['Dan', 'Și zahăr?', 'And sugar?'],
    ['Mara', 'Nu, mulțumesc.', 'No, thank you.'],
  ], q: [
    ['How many coffees does Mara order?', ['Two', 'One', 'Three']],
    ['What does she decline?', ['Sugar', 'Milk in the first coffee', 'Coffee']],
  ] }),

  U('Numbers and time', 'Count, choose a day and ask the time', `
    <h3>Two forms of two</h3>
    <p>Use <b>doi</b> with masculine nouns and <b>două</b> with feminine or neuter nouns. Say <b>ora două</b> for two o'clock.</p>
    <h3>Counting things</h3>
    <p>Say <b>zece lei</b>, but put <b>de</b> after round tens from twenty up, as in <b>treizeci de lei</b>.</p>`, [
    L('Counting', [
      ['unu', 'one'],
      ['doi', 'two (masculine)'],
      ['două', 'two (feminine)'],
      ['trei', 'three'],
      ['patru', 'four'],
      ['cinci', 'five'],
    ], [
      ['Unu, doi, trei!', 'One, two, three!'],
      ['Am două mere.', 'I have two apples.'],
      ['Dan are doi frați.', 'Dan has two brothers.'],
      ['Vreau patru ouă.', 'I want four eggs.'],
      ['Ai cinci lei?', 'Do you have five lei?'],
    ]),
    L('Days', [
      ['azi', 'today'],
      ['mâine', 'tomorrow'],
      ['luni', 'Monday'],
      ['marți', 'Tuesday'],
      ['vineri', 'Friday'],
      ['duminică', 'Sunday'],
    ], [
      ['Azi este luni.', 'Today is Monday.', 'It is Monday today.', '=Este luni azi.'],
      ['Mâine este marți.', 'Tomorrow is Tuesday.', 'It is Tuesday tomorrow.'],
      ['Azi e vineri?', 'Is it Friday today?', 'Is today Friday?'],
      ['Duminică sunt în Cluj.', 'I am in Cluj on Sunday.', '=Sunt în Cluj duminică.'],
      ['Luni nu beau cafea.', 'I do not drink coffee on Monday.', 'I do not drink coffee on Mondays.'],
    ]),
    L('Times and amounts', [
      ['oră', 'hour'],
      ['șase', 'six'],
      ['șapte', 'seven'],
      ['opt', 'eight'],
      ['douăzeci', 'twenty'],
      ['o sută', 'one hundred'],
    ], [
      ['Cât e ceasul?', 'What time is it?', 'What is the time?', '~Cât este ora?'],
      ['Este ora șase.', "It is six o'clock.", 'It is six.', '~E ora șase.'],
      ['La șapte sau la opt?', 'At seven or at eight?', 'At seven or eight?'],
      ['Am douăzeci de lei.', 'I have twenty lei.'],
      ['Ai o sută de lei?', 'Do you have a hundred lei?', 'Do you have one hundred lei?'],
    ]),
  ], { title: 'Ce zi e azi?', lines: [
    ['Ana', 'E ora opt. Unde e Dan?', 'It is eight. Where is Dan?'],
    ['Ioana', 'Dan vine marți.', 'Dan is coming on Tuesday.'],
    ['Ana', 'Dar azi e marți!', 'But today is Tuesday!'],
    ['Ioana', 'Nu, azi e luni.', 'No, today is Monday.'],
    ['Ana', 'Atunci mai vreau o cafea.', 'Then I want another coffee.'],
    ['Ioana', 'Cu zahăr sau fără?', 'With sugar or without?'],
  ], q: [
    ['When is Dan coming?', ['Tuesday', 'Monday', 'Sunday']],
    ['What does Ana want now?', ['More coffee', 'Tea', 'Breakfast']],
  ] }),

  U('Around town', 'Find your way through town', `
    <h3>Asking where</h3>
    <p>Use <b>unde e</b> with one place and <b>unde sunt</b> with several. <b>E</b> is a short form of <b>este</b>.</p>
    <h3>Giving directions</h3>
    <p><b>Mergi</b> can mean “you go” or tell a friend to go. For a stranger use <b>mergeți</b>.</p>`, [
    L('Places', [
      ['oraș', 'city / town'],
      ['gară', 'train station', 'station'],
      ['parc', 'park'],
      ['magazin', 'shop', 'store'],
      ['aici', 'here'],
      ['acolo', 'there'],
    ], [
      ['Unde este gara?', 'Where is the station?', 'Where is the train station?', '~Unde e gara?'],
      ['Parcul este aici.', 'The park is here.'],
      ['Acolo este un magazin.', 'There is a shop over there.', 'There is a store there.'],
      ['Clujul este un oraș mare.', 'Cluj is a big city.', 'Cluj is a large city.'],
      ['Gara nu e aici.', 'The station is not here.', 'The train station is not here.'],
    ]),
    L('Directions', [
      ['stradă', 'street'],
      ['dreapta', 'right (direction)'],
      ['stânga', 'left (direction)'],
      ['înainte', 'straight ahead', 'before'],
      ['lângă', 'next to', 'beside'],
      ['mergi', 'you go', 'go'],
    ], [
      ['Mergi drept înainte.', 'Go straight ahead.', 'Go straight.'],
      ['La dreapta sau la stânga?', 'To the right or to the left?', 'Right or left?'],
      ['Gara e la stânga.', 'The station is on the left.', 'The train station is to the left.'],
      ['Magazinul e lângă parc.', 'The shop is next to the park.', 'The store is beside the park.'],
      ['Pe ce stradă ești?', 'What street are you on?', 'Which street are you on?'],
    ]),
    L('Transport', [
      ['autobuz', 'bus'],
      ['tren', 'train'],
      ['mașină', 'car'],
      ['bicicletă', 'bicycle', 'bike'],
      ['merg', 'I go', 'I walk'],
      ['stație', 'stop (transport)'],
    ], [
      ['Merg cu autobuzul.', 'I go by bus.', 'I take the bus.', 'I am going by bus.'],
      ['Unde e stația?', 'Where is the stop?', 'Where is the bus stop?'],
      ['Mergi cu trenul?', 'Are you going by train?', 'Do you take the train?'],
      ['Ana merge cu bicicleta.', 'Ana rides her bike.', 'Ana goes by bike.', 'Ana is cycling.'],
      ['Nu am mașină.', 'I do not have a car.', 'I have no car.'],
    ]),
  ], { title: 'În parc', lines: [
    ['Mara', 'Mergi la gară?', 'Are you going to the station?'],
    ['Radu', 'Da. Unde e stația de autobuz?', 'Yes. Where is the bus stop?'],
    ['Mara', 'Lângă magazin, la dreapta.', 'Beside the shop, on the right.'],
    ['Radu', 'Dar unde e gara?', 'But where is the station?'],
    ['Mara', 'Chiar aici, la stânga!', 'Right here on the left!'],
    ['Radu', 'Atunci merg pe jos.', 'Then I will walk.'],
  ], q: [
    ['What is next to the shop?', ['The bus stop', 'The train', 'The bicycle']],
    ['How will Radu get to the station?', ['On foot', 'By bus', 'By car']],
  ] }),

  U('Daily life', 'Talk about what you do and what you study', `
    <h3>Present actions</h3>
    <p><b>Citesc</b> covers both “I read” and “I am reading”. Add <b>acum</b> to focus on this moment.</p>
    <h3>Languages</h3>
    <p>Use <b>română</b> after <b>vorbesc</b>. With the noun <b>limba</b> (the language), say <b>limba română</b>.</p>`, [
    L('Activities', [
      ['fac', 'I do / make'],
      ['citesc', 'I read'],
      ['scriu', 'I write'],
      ['carte', 'book'],
      ['acum', 'now'],
      ['acasă', 'at home', 'home'],
    ], [
      ['Ce faci acum?', 'What are you doing now?', 'What are you doing right now?'],
      ['Citesc o carte.', 'I am reading a book.', 'I read a book.'],
      ['Scriu acasă.', 'I write at home.', 'I am writing at home.'],
      ['Ce carte citești?', 'What book are you reading?', 'Which book are you reading?'],
      ['Fac cafea.', 'I am making coffee.', 'I make coffee.'],
    ]),
    L('Languages', [
      ['vorbesc', 'I speak'],
      ['română', 'Romanian (language)'],
      ['engleză', 'English'],
      ['înțeleg', 'I understand'],
      ['puțin', 'a little'],
      ['bine', 'well', 'fine'],
    ], [
      ['Vorbesc puțin română.', 'I speak a little Romanian.', 'I speak a bit of Romanian.'],
      ['Vorbești engleză?', 'Do you speak English?'],
      ['Înțeleg bine.', 'I understand well.'],
      ['Nu înțeleg.', 'I do not understand.', 'I do not get it.'],
      ['Scriu în română.', 'I write in Romanian.', 'I am writing in Romanian.'],
    ]),
    L('Work and study', [
      ['lucrez', 'I work'],
      ['învăț', 'I learn', 'I study'],
      ['școală', 'school'],
      ['birou', 'office', 'desk'],
      ['student', 'university student (male)'],
      ['coleg', 'colleague (male)', 'classmate'],
    ], [
      ['Lucrez la birou.', 'I work at the office.', 'I am working in the office.'],
      ['Învăț română acasă.', 'I study Romanian at home.', 'I am learning Romanian at home.'],
      ['Dan e student.', 'Dan is a student.', 'Dan is a university student.'],
      ['Ana e la școală.', 'Ana is at school.', 'Ana is in school.'],
      ['Lucrez cu un coleg.', 'I work with a colleague.', 'I am working with a coworker.'],
    ]),
  ], { title: 'O carte nouă', lines: [
    ['Dan', 'Ce citești acolo?', 'What are you reading there?'],
    ['Ana', 'O carte în engleză.', 'A book in English.'],
    ['Dan', 'Înțelegi bine?', 'Do you understand it well?'],
    ['Ana', 'Da, dar scriu mai bine în română.', 'Yes, but I write better in Romanian.'],
    ['Dan', 'Și eu învăț engleză.', 'I am learning English too.'],
    ['Ana', 'Atunci citim împreună!', "Then let's read together!"],
  ], q: [
    ['What language is the book in?', ['English', 'Romanian', 'French']],
    ['What does Ana suggest?', ['Reading together', 'Writing a book', 'Going home']],
  ] }),

  U('Shopping', 'Describe clothes and ask how much they cost', `
    <h3>Matching colours</h3>
    <p>A colour usually follows its noun. Compare <b>un tricou alb</b> with <b>o cămașă albă</b> and <b>două cămăși albe</b>.</p>
    <h3>Asking to try something</h3>
    <p>Use <b>pot să</b> with a verb that shows who is acting. <b>Pot să probez?</b> means “Can I try it on?”</p>`, [
    L('Colours', [
      ['alb', 'white'],
      ['negru', 'black'],
      ['roșu', 'red'],
      ['verde', 'green'],
      ['albastru', 'blue'],
      ['culoare', 'colour', 'color'],
    ], [
      ['Ce culoare are mașina?', 'What colour is the car?', 'What color is the car?'],
      ['Am o bicicletă roșie.', 'I have a red bicycle.', 'I have a red bike.'],
      ['Mașina e albă.', 'The car is white.'],
      ['Vreau un ceai verde.', 'I want a green tea.'],
      ['Albastru sau negru?', 'Blue or black?'],
    ]),
    L('Clothes', [
      ['cămașă', 'shirt'],
      ['tricou', 'T-shirt'],
      ['rochie', 'dress'],
      ['pantaloni', 'trousers', 'pants'],
      ['pantofi', 'shoes'],
      ['port', 'I wear'],
    ], [
      ['Port o cămașă albă.', 'I am wearing a white shirt.', 'I wear a white shirt.'],
      ['Ai un tricou negru?', 'Do you have a black T-shirt?'],
      ['Aș vrea o rochie verde.', 'I would like a green dress.'],
      ['Port pantaloni albaștri.', 'I am wearing blue trousers.', 'I wear blue pants.'],
      ['Unde sunt pantofii mei?', 'Where are my shoes?'],
    ]),
    L('Prices', [
      ['cât', 'how much'],
      ['costă', 'costs', 'cost'],
      ['leu', 'leu (currency)'],
      ['ieftin', 'cheap', 'inexpensive'],
      ['scump', 'expensive'],
      ['plătesc', 'I pay'],
    ], [
      ['Cât costă rochia?', 'How much is the dress?', 'How much does the dress cost?'],
      ['Costă un leu.', 'It costs one leu.', 'It is one leu.'],
      ['Tricoul e ieftin.', 'The T-shirt is cheap.', 'The T-shirt is inexpensive.'],
      ['Pantofii sunt scumpi.', 'The shoes are expensive.'],
      ['Pot să plătesc cu cardul?', 'Can I pay by card?', 'Can I pay with a card?'],
    ]),
  ], { title: 'În magazin', lines: [
    ['Ioana', 'Pot să probez rochia roșie?', 'Can I try on the red dress?'],
    ['Dan', 'Da, sigur. Și pe cea verde?', 'Yes, of course. The green one too?'],
    ['Ioana', 'Nu, doar pe cea roșie.', 'No, just the red one.'],
    ['Dan', 'Costă o sută de lei.', 'It costs a hundred lei.'],
    ['Ioana', 'E prea scumpă. Dar tricoul?', 'It is too expensive. What about the T-shirt?'],
    ['Dan', 'Tricoul e doar douăzeci de lei.', 'The T-shirt is only twenty lei.'],
  ], q: [
    ['Which dress does Ioana try on?', ['Red', 'Green', 'Blue']],
    ['What costs twenty lei?', ['The T-shirt', 'The dress', 'The shoes']],
  ] }),

  U('Home and routine', 'Describe your home and daily schedule', `
    <h3>Rooms</h3>
    <p>Use <b>în</b> for location inside a room and <b>pe</b> for a surface. Notice <b>în casă</b> (in the house) without an ending for “the”.</p>
    <h3>Routine verbs</h3>
    <p>The short pronoun changes with the person. Compare <b>mă trezesc</b> (I wake up) and <b>te trezești</b> (you wake up).</p>`, [
    L('Rooms', [
      ['casă', 'house'],
      ['cameră', 'room'],
      ['bucătărie', 'kitchen'],
      ['baie', 'bathroom'],
      ['masă', 'table', 'meal'],
      ['pat', 'bed'],
    ], [
      ['Am o casă mică.', 'I have a small house.', 'I have a little house.'],
      ['Unde este baia?', 'Where is the bathroom?'],
      ['Mama e în bucătărie.', 'Mum is in the kitchen.', 'My mother is in the kitchen.'],
      ['În cameră e un pat.', 'There is a bed in the room.', '=E un pat în cameră.'],
      ['Cartea e pe masă.', 'The book is on the table.'],
    ]),
    L('My day', [
      ['mă trezesc', 'I wake up'],
      ['dimineața', 'in the morning'],
      ['seara', 'in the evening'],
      ['dorm', 'I sleep'],
      ['plec', 'I leave'],
      ['vin', 'I come'],
    ], [
      ['Mă trezesc la șapte.', 'I wake up at seven.', 'I get up at seven.'],
      ['Dimineața beau cafea.', 'I drink coffee in the morning.', '=Beau cafea dimineața.'],
      ['Plec la școală.', 'I am leaving for school.', 'I leave for school.'],
      ['Vin acasă seara.', 'I come home in the evening.', '=Seara vin acasă.'],
      ['Dorm bine.', 'I sleep well.', 'I am sleeping well.'],
    ]),
    L('The clock', [
      ['minut', 'minute'],
      ['jumătate', 'half'],
      ['sfert', 'quarter'],
      ['nouă', 'nine'],
      ['prânz', 'lunch', 'noon'],
      ['noaptea', 'at night'],
    ], [
      ['E nouă și jumătate.', 'It is half past nine.', 'It is nine thirty.'],
      ['Vin la cinci și un sfert.', 'I am coming at a quarter past five.', 'I will come at five fifteen.'],
      ['Mai am zece minute.', 'I have ten minutes left.', 'I still have ten minutes.'],
      ['La prânz sunt acasă.', 'I am home at noon.', 'I am at home at lunchtime.'],
      ['Lucrezi noaptea?', 'Do you work at night?', 'Are you working at night?'],
    ]),
  ], { title: 'La șase', lines: [
    ['Ana', 'Te trezești la șase?', 'Do you wake up at six?'],
    ['Radu', 'Da, dar nu plec la birou.', 'Yes, but I do not leave for the office.'],
    ['Ana', 'Ce faci dimineața?', 'What do you do in the morning?'],
    ['Radu', 'Citesc în pat până la șapte.', 'I read in bed until seven.'],
    ['Ana', 'Și la șapte?', 'And at seven?'],
    ['Radu', 'Fac cafea pentru toată casa!', 'I make coffee for the whole household!'],
  ], q: [
    ['Where does Radu read?', ['In bed', 'In the kitchen', 'At work']],
    ['When does he make coffee?', ['At seven', 'At six', 'At noon']],
  ] }),

  U('Weather and free time', 'Talk about the weather and favourite activities', `
    <h3>Weather without a subject</h3>
    <p>Use just <b>plouă</b> for “it is raining”. For temperature, say <b>e cald</b> or <b>e frig</b>.</p>
    <h3>Things you like</h3>
    <p>A single thing takes <b>îmi place</b>. Several things take <b>îmi plac</b>. Before a verb, say <b>îmi place să</b>.</p>`, [
    L('Weather', [
      ['vreme', 'weather'],
      ['plouă', 'it rains'],
      ['ninge', 'it snows'],
      ['cald', 'warm', 'hot'],
      ['frig', 'cold (weather)'],
      ['soare', 'sun'],
    ], [
      ['Cum e vremea?', 'What is the weather like?', 'How is the weather?'],
      ['Plouă la Iași.', 'It is raining in Iași.', 'It rains in Iasi.'],
      ['Azi ninge.', 'It is snowing today.', '=Ninge azi.'],
      ['E cald la soare.', 'It is warm in the sun.', 'It is hot in the sun.'],
      ['Mi-e frig.', 'I am cold.', 'I feel cold.', '~Îmi este frig.'],
    ]),
    L('Seasons', [
      ['primăvară', 'spring'],
      ['vară', 'summer'],
      ['toamnă', 'autumn', 'fall'],
      ['iarnă', 'winter'],
      ['vânt', 'wind'],
      ['des', 'often'],
    ], [
      ['Iarna ninge des.', 'It often snows in winter.', 'It snows a lot in winter.'],
      ['Vara merg la mare.', 'I go to the seaside in summer.', 'I go to the sea in the summer.'],
      ['Toamna bate vântul.', 'It is windy in autumn.', 'The wind blows in the fall.'],
      ['Primăvara plouă mult.', 'It rains a lot in spring.'],
      ['E frig și vara?', 'Is it cold in summer too?', 'Is it also cold in summer?'],
    ]),
    L('Hobbies', [
      ['îmi place', 'I like'],
      ['muzică', 'music'],
      ['ascult', 'I listen to'],
      ['înot', 'I swim'],
      ['joc', 'I play', 'game'],
      ['fotbal', 'football', 'soccer'],
    ], [
      ['Îmi place muzica.', 'I like music.'],
      ['Ascult muzică seara.', 'I listen to music in the evening.', '=Seara ascult muzică.'],
      ['Îmi place să înot.', 'I like swimming.', 'I like to swim.'],
      ['Joc fotbal în parc.', 'I play football in the park.', 'I am playing soccer in the park.'],
      ['Îți place să citești?', 'Do you like to read?', 'Do you like reading?'],
    ]),
  ], { title: 'Duminică', lines: [
    ['Mara', 'Jucăm fotbal azi?', 'Shall we play football today?'],
    ['Dan', 'Nu vezi că plouă?', "Can't you see it is raining?"],
    ['Mara', 'Atunci ascultăm muzică?', 'Shall we listen to music then?'],
    ['Dan', 'Mai bine mergem la bazin.', "Let's go to the pool instead."],
    ['Mara', 'Știi să înoți?', 'Can you swim?'],
    ['Dan', 'Da, înot în fiecare duminică.', 'Yes, I swim every Sunday.'],
  ], q: [
    ['Why rule out football?', ['It is raining', 'It is snowing', 'It is late']],
    ['How often does Dan swim?', ['Every Sunday', 'Every day', 'Every Friday']],
  ] }),

  U('Past and future', 'Recall yesterday and plan a trip', `
    <h3>Finished actions</h3>
    <p>Combine <b>am</b>, <b>ai</b> or <b>a</b> with a participle. Compare <b>am mers</b> (I went) and <b>a mers</b> (he or she went).</p>
    <h3>Plans</h3>
    <p>In conversation, put <b>o să</b> before the verb. The <b>o</b> stays the same in <b>o să plec</b> and <b>o să plecăm</b>.</p>`, [
    L('Yesterday', [
      ['ieri', 'yesterday'],
      ['am fost', 'I was', 'I have been'],
      ['am mers', 'I went'],
      ['am văzut', 'I saw'],
      ['am făcut', 'I did', 'I made'],
      ['film', 'film', 'movie'],
    ], [
      ['Ieri am fost acasă.', 'I was at home yesterday.', '=Am fost acasă ieri.'],
      ['Am mers pe jos.', 'I walked.', 'I went on foot.'],
      ['Am văzut un film.', 'I saw a film.', 'I watched a movie.'],
      ['Ce ai făcut ieri?', 'What did you do yesterday?'],
      ['Am făcut o supă.', 'I made soup.', 'I made a soup.'],
    ]),
    L('Tomorrow', [
      ['o să', 'will / going to'],
      ['săptămână', 'week'],
      ['viitor', 'future', 'next'],
      ['rămân', 'I stay'],
      ['vizitez', 'I visit'],
      ['împreună', 'together'],
    ], [
      ['O să rămân acasă.', 'I will stay home.', 'I am going to stay at home.', '~Voi rămâne acasă.'],
      ['O să mergem împreună.', 'We will go together.', 'We are going to go together.'],
      ['Vizitez orașul mâine.', 'I am visiting the city tomorrow.', 'I will visit the town tomorrow.'],
      ['Plec săptămâna viitoare.', 'I am leaving next week.', 'I leave next week.'],
      ['Ce o să faci?', 'What will you do?', 'What are you going to do?'],
    ]),
    L('Trips', [
      ['vacanță', 'holiday', 'vacation'],
      ['munte', 'mountain'],
      ['bilet', 'ticket'],
      ['bagaj', 'luggage', 'bag'],
      ['cumpăr', 'I buy'],
      ['mă întorc', 'I return', 'I come back'],
    ], [
      ['Plec în vacanță.', 'I am going on holiday.', 'I am leaving for vacation.'],
      ['Mergem la munte.', 'We are going to the mountains.', 'We go to the mountains.'],
      ['Cumpăr două bilete.', 'I am buying two tickets.', 'I buy two tickets.'],
      ['Ai bagaj?', 'Do you have luggage?', 'Do you have any bags?'],
      ['Mă întorc vineri.', 'I am coming back on Friday.', 'I will return on Friday.'],
    ]),
  ], { title: 'Două bilete', lines: [
    ['Ioana', 'Am cumpărat două bilete pentru mâine.', 'I bought two tickets for tomorrow.'],
    ['Radu', 'Mergem la mare?', 'Are we going to the seaside?'],
    ['Ioana', 'Nu, la munte. Ai făcut bagajul?', 'No, to the mountains. Have you packed?'],
    ['Radu', 'Da, am trei tricouri.', 'Yes, I have three T-shirts.'],
    ['Ioana', 'Dar la munte ninge!', 'But it is snowing in the mountains!'],
    ['Radu', 'Atunci mai iau un tricou.', 'Then I will take another T-shirt.'],
  ], q: [
    ['Where are they going?', ['The mountains', 'The coast', 'The cinema']],
    ['What does Radu plan to add?', ['Another T-shirt', 'Warm boots', 'A coat']],
  ] }),
);

Object.assign(C.gloss, {
  'clujul': 'Cluj (city)', 'mare': 'big / sea', 'nouă': 'nine / new (feminine) / to us', 'am': 'I have / I or we (past)', 'sunt': 'I am / they are',
  'ana': 'Ana (name)', 'bună': 'good/hi', 'ziua': 'the day', 'dan': 'Dan (name)',
  'la': 'at/to', 'revedere': 'seeing again (la revedere = goodbye)', 'te': 'you', 'cheamă': 'calls',
  'mă': 'me', 'ioana': 'Ioana (name)', 'de': 'of/from', 'iași': 'Iași (city)',
  'cluj': 'Cluj (city)', 'o': 'a/one/her', 'un': 'a/one', 'mama': 'mother',
  'tata': 'father', 'frați': 'brothers/siblings', 'prietenul': 'the friend', 'prietena': 'the friend (female)',
  'sora': 'the sister', 'fratele': 'the brother', 'copii': 'children', 'în': 'in',
  'mică': 'small', 'familie': 'family', 'bei': 'you drink', 'bea': 'drinks',
  'aș': 'would', 'vrea': 'want (aș vrea = I would like)', 'vă': 'you', 'rog': 'I ask (vă rog = please)',
  'aveți': 'you have', 'gheață': 'ice', 'mere': 'apples', 'ouă': 'eggs',
  'lei': 'lei (currency)', 'e': 'is', 'ceasul': 'the clock', 'ora': 'the hour',
  'sau': 'or', 'sută': 'hundred', 'gara': 'the station', 'parcul': 'the park',
  'magazinul': 'the shop', 'pe': 'on/at', 'ce': 'what', 'autobuzul': 'the bus',
  'stația': 'the stop', 'trenul': 'the train', 'merge': 'goes', 'bicicleta': 'the bicycle',
  'faci': 'you do/make', 'citești': 'you read', 'vorbești': 'you speak', 'mașina': 'the car',
  'albă': 'white', 'albaștri': 'blue', 'pantofii': 'the shoes', 'mei': 'my (plural)',
  'rochia': 'the dress', 'tricoul': 'the T-shirt', 'scumpi': 'expensive', 'pot': 'I can',
  'să': 'to (subjunctive)', 'cardul': 'the card', 'baia': 'the bathroom', 'cartea': 'the book',
  'trezesc': 'wake up', 'minute': 'minutes', 'lucrezi': 'you work', 'vremea': 'the weather',
  'mi-e': 'I am/feel', 'iarna': 'winter/in winter', 'vara': 'summer/in summer', 'toamna': 'autumn/in autumn',
  'bate': 'blows/beats', 'vântul': 'the wind', 'primăvara': 'spring/in spring', 'îmi': 'to me',
  'place': 'pleases', 'muzica': 'the music', 'îți': 'to you', 'fost': 'been',
  'mers': 'gone/walked', 'jos': 'down (pe jos = on foot)', 'văzut': 'seen', 'făcut': 'made/done',
  'mergem': 'we go', 'orașul': 'the city', 'săptămâna': 'the week', 'viitoare': 'next',
  'bilete': 'tickets', 'întorc': 'return',
});
})();
