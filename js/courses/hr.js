// OpenFluent: Croatian course (CEFR A1 to C2). This file holds units 1–10 (A1).
// Standard Croatian, ijekavian (mlijeko, rijeka, tjedan), with Croatian words (kruh, vlak, tisuća).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Croatian word order', '~other correct sentence']
// Story:    { title, lines: [[speaker, Croatian, English]], q: [[question, [right answer, wrong, wrong]]] }
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.hr = {
  id: 'hr',
  name: 'Croatian',
  native: 'Hrvatski',
  color: '#1e3a8a',
  tts: ['hr-HR', 'hr', 'bs-BA', 'bs', 'sr-RS', 'sr'],
  script: 'lat',
  keys: ['č', 'ć', 'đ', 'š', 'ž'],
  units: [],
  gloss: {},
  // [spelling, sound, how to say it, example, meaning]
  letters: [
    ['c', '/ts/', 'like “ts” in “cats”', 'cijena', 'price'],
    ['č', '/tʃ/', 'like “ch” in “church”, said hard', 'čaj', 'tea'],
    ['ć', '/tɕ/', 'a softer “ch”, like “ch” in “cheese”', 'kći', 'daughter'],
    ['dž', '/dʒ/', 'like “j” in “jam”, said hard', 'džep', 'pocket'],
    ['đ', '/dʑ/', 'a softer “j”, like “j” in “jeep”', 'đak', 'pupil'],
    ['š', '/ʃ/', 'like “sh” in “shop”', 'škola', 'school'],
    ['ž', '/ʒ/', 'like “s” in “pleasure”', 'žena', 'woman'],
    ['lj', '/ʎ/', 'like “lli” in “million”, one sound', 'ljeto', 'summer'],
    ['nj', '/ɲ/', 'like “ny” in “canyon”, one sound', 'konj', 'horse'],
    ['j', '/j/', 'like “y” in “yes”', 'jaje', 'egg'],
    ['h', '/x/', 'like “ch” in Scottish “loch”, but soft', 'hvala', 'thank you'],
    ['r', '/r/', 'a short rolled “r”; it can be a vowel on its own', 'prst', 'finger'],
    ['ije', '/ijɛ/', 'usually said like “ye” in “yes”, a little longer', 'mlijeko', 'milk'],
    ['a', '/a/', 'like “a” in “father”, but short', 'mama', 'mum'],
    ['e', '/ɛ/', 'like “e” in “bed”', 'more', 'sea'],
    ['i', '/i/', 'like “ee” in “see”', 'riba', 'fish'],
    ['o', '/ɔ/', 'like “o” in “hot”', 'voda', 'water'],
    ['u', '/u/', 'like “oo” in “food”', 'kuća', 'house'],
    ['g', '/g/', 'always hard, like “g” in “go”', 'grad', 'city'],
    ['v', '/ʋ/', 'like “v” in “very”, but softer', 'vlak', 'train'],
  ],
  soundsIntro: 'Croatian is written exactly as it is said: one letter, one sound, and no silent letters. Learn these letters and you can read any word aloud.',
  soundRules: `<h3>One letter, one sound</h3>
<p>Every letter is always said the same way and every letter is said. <b>lj</b>, <b>nj</b> and <b>dž</b> count as single letters: <b>ljubav</b>, <b>konj</b>, <b>džep</b>.</p>
<h3>Stress</h3>
<p>Stress is never on the last syllable of a longer word, and is usually near the start: <b>Zagreb, kava, ponedjeljak</b>. Croatian also has rising and falling tones and long and short vowels; you will pick them up by listening, and you will be understood without them.</p>
<h3>ije and je</h3>
<p>Where the old vowel was long, Croatian writes <b>ije</b> (<b>mlijeko, rijeka, lijep</b>); where it was short, <b>je</b> (<b>mjesto, vjera</b>). In speech <b>ije</b> sounds close to a long “ye”. Some forms of one word switch: <b>rijeka</b> but <b>rječnik</b>.</p>
<h3>r as a vowel</h3>
<p>Between two consonants <b>r</b> works as a vowel: <b>prst</b> (finger), <b>vrt</b> (garden), <b>Hrvatska</b>. Just roll it and keep going.</p>
<h3>č and ć, dž and đ</h3>
<p><b>č</b> and <b>dž</b> are hard, with the tongue curled back; <b>ć</b> and <b>đ</b> are softer, with the tongue flat. Many speakers say them almost the same, but they are always spelled apart: <b>čaj</b> (tea), <b>kći</b> (daughter).</p>`,
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'Institut za hrvatski jezik i jezikoslovlje: Hrvatski pravopis and the Školski rječnik hrvatskoga jezika (spelling and usage)',
  ],
};
(() => {
const C = window.OL_COURSES.hr;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Hello and goodbye</h3>
    <p><b>Bok</b> means both hi and bye, for friends. <b>Dobar dan</b> works with anyone during the day, <b>dobro jutro</b> in the morning and <b>dobra večer</b> in the evening. To leave politely, say <b>doviđenja</b>.</p>
    <h3>Ti and vi</h3>
    <p><b>Ti</b> is “you” for friends, family and children. To a stranger or an older person, say <b>vi</b> with the plural verb: <b>Kako ste?</b> Polite address is <b>gospodine</b> (sir) and <b>gospođo</b> (madam).</p>
    <h3>The verb biti (to be)</h3>
    <p>The short forms are <b>sam, si, je, smo, ste, su</b>. They never open a sentence: <b>Ja sam Ana</b> or <b>Ana sam</b>, never “Sam Ana”. Yes / no questions use <b>li</b>: <b>Jesi li ti Marko?</b></p>
    <h3>No articles</h3>
    <p>Croatian has no word for “a” or “the”: <b>grad</b> is a city or the city.</p>`, [
    L('Hello', [
      ['bok', 'hi / bye (informal)', 'hi', 'bye', 'hello'],
      ['dobar dan', 'good afternoon / good day', 'good afternoon', 'good day', 'hello'],
      ['dobro jutro', 'good morning'],
      ['laku noć', 'good night'],
      ['doviđenja', 'goodbye', 'bye'],
      ['hvala', 'thank you', 'thanks'],
      ['molim', 'please / you are welcome', 'please', "you're welcome", 'pardon'],
    ], [
      ['Bok, Ana!', 'Hi, Ana!', 'Hello, Ana!', 'Bye, Ana!'],
      ['Dobar dan, gospodine Horvat.', 'Good afternoon, Mr Horvat.', 'Good day, Mr Horvat.', 'Hello, Mr Horvat.', 'Good afternoon, sir.'],
      ['Laku noć, mama.', 'Good night, Mum.', 'Good night, Mom.', 'Good night, Mother.'],
      ['Kako si?', 'How are you?', 'How are you doing?', 'How is it going?', '~Kako ste?'],
      ['Dobro, hvala.', 'Fine, thanks.', 'Fine, thank you.', 'Good, thanks.', 'Well, thank you.', 'Well, thanks.', 'I am fine, thank you.', 'I am well, thank you.', 'I am good, thanks.', '=Hvala, dobro.'],
      ['Dobro jutro, kako ste?', 'Good morning, how are you?'],
    ]),
    L('Introductions', [
      ['zovem se', 'my name is', 'I am called', 'I am'],
      ['ja', 'I'],
      ['ti', 'you (informal)', 'you'],
      ['vi', 'you (polite / plural)', 'you'],
      ['drago mi je', 'nice to meet you', 'pleased to meet you'],
      ['prijatelj', 'friend (man)', 'friend'],
      ['prijateljica', 'friend (woman)', 'friend', 'girlfriend'],
    ], [
      ['Zovem se Marko.', 'My name is Marko.', 'I am called Marko.', 'I am Marko.'],
      ['Kako se zoveš?', 'What is your name?', 'What are you called?', '~Kako se zovete?'],
      ['Ja sam Ana, a ti si Marko.', 'I am Ana and you are Marko.', 'I am Ana, and you are Marko.'],
      ['Drago mi je.', 'Nice to meet you.', 'Pleased to meet you.', 'Glad to meet you.', 'Nice meeting you.'],
      ['Je li ovo tvoja prijateljica?', 'Is this your friend?', 'Is this your girlfriend?'],
      ['Jeste li vi gospođa Kovač?', 'Are you Mrs Kovač?', 'Are you Mrs Kovac?'],
      ['Marko je moj prijatelj.', 'Marko is my friend.'],
    ]),
    L('Where are you from?', [
      ['iz', 'from / out of', 'from', 'out of'],
      ['Hrvatska', 'Croatia'],
      ['Engleska', 'England'],
      ['zemlja', 'country / earth / land', 'country', 'earth', 'land'],
      ['grad', 'city / town', 'city', 'town'],
      ['odakle', 'where from', 'from where'],
      ['također', 'also / too', 'also', 'too'],
    ], [
      ['Odakle si?', 'Where are you from?', 'Where do you come from?', '~Odakle ste?'],
      ['Ja sam iz Hrvatske.', 'I am from Croatia.', 'I come from Croatia.', '~Iz Hrvatske sam.'],
      ['Ona je iz Engleske.', 'She is from England.', 'She comes from England.'],
      ['On je također iz Zagreba.', 'He is also from Zagreb.', 'He is from Zagreb too.', 'He is from Zagreb as well.', '~I on je iz Zagreba.'],
      ['Mi smo iz Splita.', 'We are from Split.', 'We come from Split.'],
      ['Zagreb je lijep grad.', 'Zagreb is a beautiful city.', 'Zagreb is a nice city.', 'Zagreb is a pretty city.', 'Zagreb is a lovely city.', 'Zagreb is a beautiful town.'],
      ['Hrvatska je mala zemlja.', 'Croatia is a small country.'],
    ]),
  ], { title: 'Na zabavi', lines: [
    ['Ana', 'Bok! Ja sam Ana. A ti?', 'Hi! I am Ana. And you?'],
    ['Marko', 'Bok, Ana. Zovem se Marko.', 'Hi, Ana. My name is Marko.'],
    ['Ana', 'Odakle si, Marko?', 'Where are you from, Marko?'],
    ['Marko', 'Iz Splita sam. A ti?', 'I am from Split. And you?'],
    ['Ana', 'Ja sam iz Zagreba.', 'I am from Zagreb.'],
    ['Marko', 'Zagreb je lijep grad. Drago mi je!', 'Zagreb is a beautiful city. Nice to meet you!'],
  ], q: [['Where is Marko from?', ['Split', 'Zagreb', 'Rijeka']], ['Who is from Zagreb?', ['Ana', 'Marko', 'Nobody']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>Three genders</h3>
    <p>The ending shows the gender: a consonant is usually masculine (<b>brat</b>), <b>-a</b> feminine (<b>sestra</b>), <b>-o</b> or <b>-e</b> neuter (<b>dijete, selo</b>). “My” is <b>moj</b> brat, <b>moja</b> sestra, <b>moje</b> dijete.</p>
    <h3>The verb imati (to have)</h3>
    <p><b>imam, imaš, ima, imamo, imate, imaju</b>. What you have goes in the accusative: feminine <b>-a</b> becomes <b>-u</b>: <b>sestra → Imam sestru.</b> Male people and animals add <b>-a</b>: <b>brat → Imam brata.</b></p>
    <h3>Not having</h3>
    <p>“I don't have” is one word, <b>nemam</b>, and the thing you lack goes in the genitive: <b>Nemam vremena.</b> = I have no time.</p>
    <h3>Age</h3>
    <p>Croatian “has” years: <b>Imam dvadeset godina.</b> = I am twenty.</p>`, [
    L('My family', [
      ['majka', 'mother'],
      ['otac', 'father'],
      ['brat', 'brother'],
      ['sestra', 'sister'],
      ['sin', 'son'],
      ['kći', 'daughter'],
      ['baka', 'grandmother', 'grandma'],
      ['djed', 'grandfather', 'grandpa'],
    ], [
      ['Moja majka se zove Vesna.', 'My mother is called Vesna.', "My mother's name is Vesna.", '=Moja se majka zove Vesna.', '~Moja mama se zove Vesna.'],
      ['Imam brata i sestru.', 'I have a brother and a sister.', 'I have one brother and one sister.', '~Imam sestru i brata.'],
      ['Moja baka je iz Osijeka.', 'My grandmother is from Osijek.', 'My grandma is from Osijek.'],
      ['Imaš li braću i sestre?', 'Do you have brothers and sisters?', 'Do you have any brothers or sisters?', 'Do you have siblings?', 'Do you have any siblings?', 'Have you got any brothers or sisters?'],
      ['Ovo je moj sin.', 'This is my son.'],
      ['Djed i baka žive u Splitu.', 'Grandpa and Grandma live in Split.', 'My grandparents live in Split.', 'Grandfather and grandmother live in Split.', 'My grandfather and grandmother live in Split.'],
    ]),
    L('Friends and children', [
      ['dječak', 'boy'],
      ['djevojčica', 'girl (child)', 'girl', 'little girl'],
      ['muškarac', 'man'],
      ['žena', 'woman / wife', 'woman', 'wife'],
      ['pas', 'dog'],
      ['mačka', 'cat'],
      ['dijete', 'child', 'kid'],
    ], [
      ['Dječak ima psa.', 'The boy has a dog.', 'A boy has a dog.'],
      ['Ova žena ima dvije mačke.', 'This woman has two cats.'],
      ['Tko je to?', 'Who is that?', 'Who is this?', 'Who is it?'],
      ['Nemam djece.', 'I do not have children.', 'I have no children.', 'I do not have any children.', 'I do not have kids.', 'I have no kids.'],
      ['Ta djevojčica je moja kći.', 'That girl is my daughter.', 'That little girl is my daughter.'],
      ['Moj prijatelj živi u Rijeci.', 'My friend lives in Rijeka.'],
      ['Onaj muškarac je moj otac.', 'That man is my father.', 'That man over there is my father.'],
    ]),
    L('Age and looks', [
      ['visok', 'tall / high', 'tall', 'high'],
      ['nizak', 'short (height) / low', 'short', 'low'],
      ['mlad', 'young'],
      ['star', 'old'],
      ['kosa', 'hair'],
      ['oči', 'eyes'],
      ['godina', 'year'],
      ['lijep', 'beautiful / pretty / nice', 'beautiful', 'pretty', 'nice', 'lovely'],
    ], [
      ['Imam dvadeset godina.', 'I am twenty years old.', 'I am twenty.'],
      ['Koliko imaš godina?', 'How old are you?', '~Koliko imate godina?'],
      ['Moj brat je jako visok.', 'My brother is very tall.', 'My brother is really tall.', '~Moj brat je vrlo visok.'],
      ['Ona ima plave oči.', 'She has blue eyes.', 'Her eyes are blue.'],
      ['Moja sestra ima dugu kosu.', 'My sister has long hair.', "My sister's hair is long."],
      ['Moj djed je star, ali jak.', 'My grandfather is old but strong.', 'My grandpa is old but strong.', 'My grandfather is old, but he is strong.'],
      ['Moja mama je niska i mlada.', 'My mum is short and young.', 'My mom is short and young.', 'My mother is short and young.'],
    ]),
  ], { title: 'Fotografija', lines: [
    ['Lucija', 'Tko je ovo?', 'Who is this?'],
    ['Ivan', 'To je moja sestra, Petra.', 'That is my sister, Petra.'],
    ['Lucija', 'Jako je lijepa. Koliko ima godina?', 'She is very pretty. How old is she?'],
    ['Ivan', 'Ima devetnaest godina.', 'She is nineteen.'],
    ['Lucija', 'A tko je ovo? Tvoj brat?', 'And who is this? Your brother?'],
    ['Ivan', 'Ne, to je moj otac! Ovdje ima dvadeset godina.', 'No, that is my father! He is twenty here.'],
  ], q: [['Who is Petra?', ["Ivan's sister", "Ivan's girlfriend", "Ivan's mother"]], ['How old is the father in the photo?', ['Twenty', 'Nineteen', 'Forty']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>Ordering politely</h3>
    <p><b>Kavu, molim.</b> = A coffee, please. <b>Mogu li dobiti …?</b> = Can I have …? <b>Htio bih</b> (man) or <b>htjela bih</b> (woman) = I would like.</p>
    <h3>The accusative</h3>
    <p>What you eat, drink or want: feminine <b>-a</b> becomes <b>-u</b>: <b>kava → Pijem kavu.</b> Masculine things and neuter words do not change: <b>kruh, pivo</b>.</p>
    <h3>A glass of …</h3>
    <p>After a quantity comes the genitive: <b>čaša vode</b> = a glass of water, <b>puno mlijeka</b> = a lot of milk.</p>
    <h3>With</h3>
    <p><b>s</b> or <b>sa</b> + instrumental: <b>kava s mlijekom</b>, <b>čaj s limunom</b>.</p>`, [
    L('Drinks', [
      ['voda', 'water'],
      ['kava', 'coffee'],
      ['čaj', 'tea'],
      ['mlijeko', 'milk'],
      ['sok', 'juice'],
      ['pivo', 'beer'],
      ['vino', 'wine'],
    ], [
      ['Pijem kavu s mlijekom.', 'I drink coffee with milk.', 'I am drinking coffee with milk.', 'I drink my coffee with milk.', 'I have my coffee with milk.'],
      ['Jedan čaj, molim.', 'A tea, please.', 'One tea, please.', '=Molim jedan čaj.'],
      ['Hoćeš li vodu ili sok?', 'Do you want water or juice?', 'Would you like water or juice?', '~Želiš li vodu ili sok?'],
      ['Htio bih pivo.', 'I would like a beer.', 'I would like beer.', '~Htjela bih pivo.'],
      ['On ne pije vino.', 'He does not drink wine.'],
      ['Ova kava je jako vruća.', 'This coffee is very hot.', 'This coffee is really hot.'],
    ]),
    L('Food', [
      ['kruh', 'bread'],
      ['sir', 'cheese'],
      ['jaje', 'egg'],
      ['riba', 'fish'],
      ['meso', 'meat'],
      ['voće', 'fruit'],
      ['povrće', 'vegetables'],
    ], [
      ['Jedem kruh i sir.', 'I eat bread and cheese.', 'I am eating bread and cheese.'],
      ['Volim ribu.', 'I like fish.', 'I love fish.'],
      ['Ne jedem meso.', 'I do not eat meat.'],
      ['Djeca jedu puno voća.', 'Children eat a lot of fruit.', 'The children eat a lot of fruit.', 'Kids eat a lot of fruit.'],
      ['Za doručak jedem dva jaja.', 'I eat two eggs for breakfast.', 'For breakfast I eat two eggs.', 'I have two eggs for breakfast.'],
      ['Je li povrće svježe?', 'Are the vegetables fresh?', 'Is the vegetable fresh?'],
    ]),
    L('At the restaurant', [
      ['konobar', 'waiter'],
      ['jelovnik', 'menu'],
      ['račun', 'bill / account', 'bill', 'check', 'account'],
      ['juha', 'soup'],
      ['stol', 'table'],
      ['preporučiti', 'to recommend'],
      ['ukusan', 'tasty / delicious', 'tasty', 'delicious'],
    ], [
      ['Možemo li dobiti jelovnik?', 'Can we have the menu?', 'Could we have the menu?', 'Can we get the menu?', 'May we have the menu?', 'Can we have a menu?'],
      ['Račun, molim.', 'The bill, please.', 'The check, please.', 'Bill, please.', '=Molim račun.'],
      ['Što nam preporučujete?', 'What do you recommend?', 'What would you recommend?', 'What do you recommend for us?'],
      ['Za mene juhu, molim.', 'Soup for me, please.', 'The soup for me, please.', 'I will have the soup, please.'],
      ['Imate li slobodan stol?', 'Do you have a free table?', 'Have you got a free table?', 'Is there a free table?'],
      ['Sve je bilo jako ukusno.', 'Everything was very tasty.', 'Everything was delicious.', 'Everything was very good.'],
      ['Konobar je jako ljubazan.', 'The waiter is very kind.', 'The waiter is very friendly.', 'The waiter is very nice.'],
    ]),
  ], { title: 'U kafiću', lines: [
    ['Konobar', 'Dobar dan! Što želite?', 'Good afternoon! What would you like?'],
    ['Maja', 'Kavu s mlijekom, molim.', 'A coffee with milk, please.'],
    ['Konobar', 'Nešto za jelo?', 'Anything to eat?'],
    ['Maja', 'Imate li kolače?', 'Do you have cakes?'],
    ['Konobar', 'Imamo. Danas je čokoladna torta odlična.', 'We do. Today the chocolate cake is excellent.'],
    ['Maja', 'Onda jednu tortu i račun, molim.', 'Then one cake and the bill, please.'],
  ], q: [['What does Maja drink?', ['Coffee with milk', 'Tea', 'Juice']], ['What does she eat?', ['Chocolate cake', 'Soup', 'Bread and cheese']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>Numbers and nouns</h3>
    <p>After <b>dva, tri, četiri</b> a noun takes a short form like the genitive singular: <b>dva brata, tri kave</b>. From <b>pet</b> on, use the genitive plural: <b>pet minuta, deset godina</b>. Feminine “two” is <b>dvije</b>: <b>dvije mačke</b>.</p>
    <h3>Days</h3>
    <p>“On Monday” is <b>u</b> + accusative: <b>u ponedjeljak, u srijedu, u subotu, u nedjelju</b>. Every Monday: <b>ponedjeljkom</b>, every Saturday: <b>subotom</b>.</p>
    <h3>Prices</h3>
    <p><b>Koliko košta?</b> = How much does it cost? <b>Koliko koštaju?</b> for several things. Croatia uses the euro: <b>jedan euro, dva eura, pet eura</b>.</p>`, [
    L('Numbers', [
      ['jedan', 'one'],
      ['dva', 'two'],
      ['tri', 'three'],
      ['četiri', 'four'],
      ['pet', 'five'],
      ['deset', 'ten'],
      ['broj', 'number'],
    ], [
      ['Imam dva brata i jednu sestru.', 'I have two brothers and one sister.', 'I have two brothers and a sister.'],
      ['Koji je tvoj broj telefona?', 'What is your phone number?', 'What is your telephone number?'],
      ['Ona ima tri mačke.', 'She has three cats.'],
      ['Četiri kave, molim.', 'Four coffees, please.'],
      ['Imamo pet minuta.', 'We have five minutes.'],
      ['Deset i deset je dvadeset.', 'Ten and ten is twenty.', 'Ten plus ten is twenty.', 'Ten and ten makes twenty.'],
    ]),
    L('Days', [
      ['ponedjeljak', 'Monday'],
      ['srijeda', 'Wednesday'],
      ['petak', 'Friday'],
      ['subota', 'Saturday'],
      ['nedjelja', 'Sunday'],
      ['tjedan', 'week'],
      ['danas', 'today'],
      ['sutra', 'tomorrow'],
    ], [
      ['Danas je ponedjeljak.', 'Today is Monday.', 'It is Monday today.'],
      ['Sutra je subota.', 'Tomorrow is Saturday.', 'It is Saturday tomorrow.'],
      ['U srijedu radim do pet.', 'On Wednesday I work until five.', 'I work until five on Wednesday.', 'I work till five on Wednesday.'],
      ['Tjedan ima sedam dana.', 'A week has seven days.', 'There are seven days in a week.'],
      ['U nedjelju idemo kod bake.', "On Sunday we are going to Grandma's.", "On Sunday we go to Grandma's.", "We are going to Grandma's on Sunday."],
      ['Koji je danas dan?', 'What day is it today?', 'What day is today?'],
      ['Petak je moj omiljeni dan.', 'Friday is my favourite day.'],
    ]),
    L('Up to 100', [
      ['dvadeset', 'twenty'],
      ['pedeset', 'fifty'],
      ['sto', 'a hundred', 'one hundred', 'hundred'],
      ['koliko', 'how much / how many', 'how much', 'how many'],
      ['koštati', 'to cost'],
      ['euro', 'euro'],
    ], [
      ['Koliko košta ova knjiga?', 'How much does this book cost?', 'How much is this book?'],
      ['Košta dvadeset eura.', 'It costs twenty euros.', 'It is twenty euros.'],
      ['Kilogram jabuka košta dva eura.', 'A kilogram of apples costs two euros.', 'A kilo of apples costs two euros.', 'A kilo of apples is two euros.'],
      ['Moja baka ima sto godina!', 'My grandmother is a hundred years old!', 'My grandmother is one hundred years old!', 'My grandma is a hundred!', 'My grandmother is a hundred!'],
      ['To je pedeset eura, molim.', 'That is fifty euros, please.', 'That will be fifty euros, please.'],
      ['Koliko ljudi živi u Zagrebu?', 'How many people live in Zagreb?'],
    ]),
  ], { title: 'Na tržnici', lines: [
    ['Prodavačica', 'Dobar dan! Izvolite.', 'Hello! What can I get you?'],
    ['Tomislav', 'Koliko koštaju rajčice?', 'How much are the tomatoes?'],
    ['Prodavačica', 'Tri eura kilogram.', 'Three euros a kilo.'],
    ['Tomislav', 'Dva kilograma, molim. I deset jaja.', 'Two kilos, please. And ten eggs.'],
    ['Prodavačica', 'To je ukupno devet eura.', 'That is nine euros altogether.'],
    ['Tomislav', 'Izvolite. Hvala i doviđenja!', 'Here you are. Thank you and goodbye!'],
  ], q: [['How much is a kilo of tomatoes?', ['Three euros', 'Nine euros', 'Two euros']], ['How many eggs does he buy?', ['Ten', 'Two', 'Nine']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>Where is it? Where to?</h3>
    <p>For where something is, use <b>u</b> or <b>na</b> + locative: <b>u gradu, u školi, na trgu</b>. For where you are going, use the accusative: <b>Idem u grad. Idem na trg.</b></p>
    <h3>U or na?</h3>
    <p><b>u</b> for buildings and enclosed places (<b>u banci, u kinu</b>), <b>na</b> for open places, events and some fixed words (<b>na trgu, na kolodvoru, na pošti, na poslu</b>).</p>
    <h3>By bus, by tram</h3>
    <p>Transport takes the instrumental: <b>autobusom, tramvajem, vlakom, autom</b>. On foot is <b>pješice</b>.</p>`, [
    L('In the city', [
      ['ulica', 'street'],
      ['trg', 'square'],
      ['crkva', 'church'],
      ['škola', 'school'],
      ['bolnica', 'hospital'],
      ['kino', 'cinema', 'movie theater', 'the movies'],
      ['gdje', 'where'],
    ], [
      ['Gdje je kino?', 'Where is the cinema?', 'Where is the movie theater?'],
      ['Škola je u ovoj ulici.', 'The school is in this street.', 'The school is on this street.'],
      ['Crkva je na glavnom trgu.', 'The church is on the main square.', 'The church is in the main square.'],
      ['Moja majka radi u bolnici.', 'My mother works in a hospital.', 'My mother works at the hospital.', 'My mother works at a hospital.', 'My mother works in the hospital.'],
      ['Idemo li večeras u kino?', 'Are we going to the cinema tonight?', 'Shall we go to the cinema tonight?', 'Shall we go to the movies tonight?', '=Idemo li u kino večeras?'],
      ['U mom gradu nema kina.', 'There is no cinema in my town.', 'My town has no cinema.', 'There is no cinema in my city.', 'My town does not have a cinema.'],
    ]),
    L('Directions', [
      ['lijevo', 'left / on the left', 'left', 'on the left', 'to the left'],
      ['desno', 'right / on the right', 'right', 'on the right', 'to the right'],
      ['ravno', 'straight on', 'straight', 'straight ahead'],
      ['blizu', 'near / close', 'near', 'close', 'nearby'],
      ['daleko', 'far', 'far away'],
      ['oprostite', 'excuse me / sorry (polite)', 'excuse me', 'sorry', 'pardon me'],
    ], [
      ['Oprostite, gdje je kolodvor?', 'Excuse me, where is the station?', 'Excuse me, where is the train station?'],
      ['Idite ravno pa desno.', 'Go straight on and then right.', 'Go straight ahead, then turn right.', 'Go straight on, then right.', 'Go straight and then right.', 'Go straight on and then turn right.'],
      ['Pošta je lijevo.', 'The post office is on the left.', 'The post office is to the left.'],
      ['Je li daleko?', 'Is it far?', 'Is it far away?'],
      ['Ne, jako je blizu.', 'No, it is very close.', 'No, it is very near.', 'No, it is really close.'],
      ['Muzej je na uglu, desno.', 'The museum is on the corner, on the right.', 'The museum is on the corner to the right.', 'The museum is on the right, on the corner.'],
    ]),
    L('Transport', [
      ['autobus', 'bus'],
      ['tramvaj', 'tram', 'streetcar'],
      ['vlak', 'train'],
      ['auto', 'car'],
      ['pješice', 'on foot'],
      ['karta', 'ticket / map', 'ticket', 'map'],
    ], [
      ['Idem na posao tramvajem.', 'I go to work by tram.', 'I take the tram to work.', 'I am going to work by tram.'],
      ['Vlak za Split kreće u osam.', 'The train to Split leaves at eight.', "The train to Split leaves at eight o'clock.", 'The train for Split leaves at eight.'],
      ['Gdje mogu kupiti kartu?', 'Where can I buy a ticket?', 'Where can I get a ticket?'],
      ['Idemo pješice, nije daleko.', "Let's walk, it is not far.", "Let's go on foot, it is not far.", 'We are walking, it is not far.', 'We will walk, it is not far.'],
      ['Autobus je pun.', 'The bus is full.'],
      ['Imaš li auto?', 'Do you have a car?', 'Have you got a car?'],
    ]),
  ], { title: 'Izgubljeni turist', lines: [
    ['Turist', 'Oprostite, gdje je katedrala?', 'Excuse me, where is the cathedral?'],
    ['Žena', 'Katedrala? Idite ravno do trga.', 'The cathedral? Go straight on to the square.'],
    ['Turist', 'Je li daleko?', 'Is it far?'],
    ['Žena', 'Ne, pet minuta pješice. Na trgu skrenite lijevo.', 'No, five minutes on foot. At the square, turn left.'],
    ['Turist', 'Mogu li ići tramvajem?', 'Can I go by tram?'],
    ['Žena', 'Možete, ali pješice je brže!', 'You can, but it is quicker on foot!'],
  ], q: [['What is the tourist looking for?', ['The cathedral', 'The station', 'The museum']], ['How far is it on foot?', ['Five minutes', 'Ten minutes', 'An hour']]] }),

  U('Daily life', 'Everyday actions, languages and work', `
    <h3>Three present patterns</h3>
    <p>Learn the <b>ja</b> form and the rest follow: <b>čitati → čitam, čitaš, čita</b>; <b>govoriti → govorim, govoriš, govori</b>; <b>pisati → pišem, pišeš, piše</b>. The <b>oni</b> form ends in <b>-aju, -e</b> or <b>-u</b>: <b>čitaju, govore, pišu</b>.</p>
    <h3>No pronoun needed</h3>
    <p>The ending already says who: <b>Čitam.</b> = I am reading. Add <b>ja, ti, on</b> only for contrast: <b>Ja čitam, a ti spavaš.</b></p>
    <h3>Languages</h3>
    <p>Language names are adjectives and take no capital: <b>Govorim hrvatski i engleski.</b> <b>Na hrvatskom</b> = in Croatian.</p>
    <h3>Jobs</h3>
    <p>Most jobs have a man's and a woman's form: <b>učitelj / učiteljica, student / studentica, liječnik / liječnica</b>.</p>`, [
    L('Activities', [
      ['čitati', 'to read'],
      ['pisati', 'to write'],
      ['gledati', 'to watch / to look', 'to watch', 'to look'],
      ['slušati', 'to listen'],
      ['raditi', 'to work / to do', 'to work', 'to do'],
      ['spavati', 'to sleep'],
    ], [
      ['Čitam knjigu.', 'I am reading a book.', 'I read a book.'],
      ['Što radiš?', 'What are you doing?', 'What do you do?'],
      ['Oni gledaju film.', 'They are watching a film.', 'They are watching a movie.', 'They watch a film.'],
      ['Slušamo glazbu.', 'We are listening to music.', 'We listen to music.'],
      ['Pišem pismo baki.', 'I am writing a letter to Grandma.', 'I am writing a letter to my grandmother.', 'I am writing Grandma a letter.', 'I write a letter to Grandma.'],
      ['Beba spava.', 'The baby is sleeping.', 'The baby is asleep.'],
    ]),
    L('Languages', [
      ['govoriti', 'to speak'],
      ['jezik', 'language / tongue', 'language', 'tongue'],
      ['hrvatski', 'Croatian'],
      ['engleski', 'English'],
      ['razumjeti', 'to understand'],
      ['učiti', 'to learn / to study', 'to learn', 'to study'],
      ['malo', 'a little / a bit', 'a little', 'a bit', 'little'],
    ], [
      ['Govorite li engleski?', 'Do you speak English?', '~Govoriš li engleski?'],
      ['Govorim malo hrvatski.', 'I speak a little Croatian.', 'I speak a bit of Croatian.', '=Malo govorim hrvatski.'],
      ['Ne razumijem.', 'I do not understand.'],
      ['Što znači ova riječ?', 'What does this word mean?'],
      ['Učim hrvatski jer je moja žena iz Zadra.', 'I am learning Croatian because my wife is from Zadar.', 'I learn Croatian because my wife is from Zadar.'],
      ['Hrvatski je težak jezik, ali lijep.', 'Croatian is a difficult language, but a beautiful one.', 'Croatian is a hard language, but beautiful.', 'Croatian is a difficult but beautiful language.', 'Croatian is a hard but beautiful language.'],
    ]),
    L('Work and study', [
      ['posao', 'job / work', 'job', 'work'],
      ['ured', 'office'],
      ['učitelj', 'teacher (man)', 'teacher'],
      ['učiteljica', 'teacher (woman)', 'teacher'],
      ['student', 'student (man)', 'student'],
      ['liječnik', 'doctor', 'physician'],
    ], [
      ['Radim u uredu.', 'I work in an office.', 'I work at an office.'],
      ['Moja sestra je učiteljica.', 'My sister is a teacher.'],
      ['Jesi li ti student?', 'Are you a student?', '~Jeste li vi student?', '~Jesi li ti studentica?'],
      ['Moj otac je liječnik.', 'My father is a doctor.'],
      ['Gdje radiš?', 'Where do you work?', '~Gdje radite?'],
      ['Danas nemam posla.', 'I have no work today.', 'I do not have any work today.', 'Today I have no work.'],
      ['Naš učitelj je iz Pule.', 'Our teacher is from Pula.'],
    ]),
  ], { title: 'Novi kolega', lines: [
    ['Ivana', 'Bok! Jesi li ti novi kolega?', 'Hi! Are you the new colleague?'],
    ['Tom', 'Da, zovem se Tom. Iz Irske sam.', 'Yes, my name is Tom. I am from Ireland.'],
    ['Ivana', 'Drago mi je. Ali govoriš hrvatski jako dobro!', 'Nice to meet you. But you speak Croatian very well!'],
    ['Tom', 'Hvala! Učim već dvije godine.', 'Thank you! I have been learning for two years.'],
    ['Ivana', 'A što radiš ovdje?', 'And what do you do here?'],
    ['Tom', 'Ja sam programer.', 'I am a programmer.'],
  ], q: [['Where is Tom from?', ['Ireland', 'England', 'Croatia']], ['How long has he been learning Croatian?', ['Two years', 'Two months', 'One year']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Adjectives agree</h3>
    <p>An adjective takes the gender of its noun: <b>crveni kaput, crvena haljina, crveno vino</b>. In the plural: <b>crveni</b> (masculine), <b>crvene</b> (feminine), <b>crvena</b> (neuter).</p>
    <h3>This and that</h3>
    <p><b>ovaj, ova, ovo</b> = this; <b>taj, ta, to</b> = that (near you); <b>onaj, ona, ono</b> = that (over there). In the accusative, feminine <b>ova</b> becomes <b>ovu</b>: <b>Uzet ću ovu haljinu.</b></p>
    <h3>Too much</h3>
    <p><b>pre-</b> on an adjective means “too”: <b>skupo → preskupo</b> (too expensive), <b>velik → prevelik</b> (too big).</p>`, [
    L('Colours', [
      ['crven', 'red'],
      ['plav', 'blue / blond', 'blue', 'blond'],
      ['zelen', 'green'],
      ['bijel', 'white'],
      ['crn', 'black'],
      ['žut', 'yellow'],
      ['boja', 'colour', 'color'],
    ], [
      ['Trava je zelena.', 'Grass is green.', 'The grass is green.'],
      ['Koja je tvoja omiljena boja?', 'What is your favourite colour?', 'Which is your favourite colour?'],
      ['Imam crnu mačku i bijelog psa.', 'I have a black cat and a white dog.'],
      ['Nebo je danas jako plavo.', 'The sky is very blue today.', 'Today the sky is very blue.'],
      ['Ne volim žutu boju.', 'I do not like the colour yellow.', 'I do not like yellow.'],
      ['Crno ili bijelo vino?', 'Red or white wine?'],
    ]),
    L('Clothes', [
      ['majica', 'T-shirt', 't-shirt', 'tee shirt'],
      ['hlače', 'trousers / pants', 'trousers', 'pants'],
      ['haljina', 'dress'],
      ['cipele', 'shoes'],
      ['jakna', 'jacket'],
      ['košulja', 'shirt'],
      ['nositi', 'to wear / to carry', 'to wear', 'to carry'],
    ], [
      ['Kupujem novu haljinu.', 'I am buying a new dress.', 'I buy a new dress.'],
      ['Ove cipele su preskupe.', 'These shoes are too expensive.'],
      ['On uvijek nosi bijelu košulju.', 'He always wears a white shirt.'],
      ['Mogu li probati ovu jaknu?', 'Can I try on this jacket?', 'May I try on this jacket?', 'Can I try this jacket on?', 'Could I try on this jacket?'],
      ['Trebam nove hlače.', 'I need new trousers.', 'I need new pants.', 'I need a new pair of trousers.'],
      ['Ta majica ti dobro stoji.', 'That T-shirt suits you.', 'That T-shirt looks good on you.', 'That T-shirt really suits you.'],
    ]),
    L('Prices', [
      ['skup', 'expensive', 'dear'],
      ['jeftin', 'cheap'],
      ['platiti', 'to pay'],
      ['kartica', 'card'],
      ['novac', 'money'],
      ['trgovina', 'shop / store', 'shop', 'store'],
      ['veličina', 'size'],
    ], [
      ['Ova jakna je jeftina.', 'This jacket is cheap.'],
      ['Mogu li platiti karticom?', 'Can I pay by card?', 'Can I pay with a card?', 'May I pay by card?', 'Could I pay by card?', 'Can I pay by credit card?'],
      ['Nemam dovoljno novca.', 'I do not have enough money.', 'I have not got enough money.'],
      ['Koju veličinu nosite?', 'What size do you wear?', 'What size are you?', 'Which size do you wear?', '~Koju veličinu nosiš?'],
      ['Trgovina je zatvorena u nedjelju.', 'The shop is closed on Sunday.', 'The store is closed on Sunday.', 'The shop is closed on Sundays.', 'The store is closed on Sundays.'],
      ['To je preskupo za mene.', 'That is too expensive for me.', 'It is too expensive for me.'],
      ['Sve je skupo u centru.', 'Everything is expensive in the centre.', 'Everything is expensive in the city centre.', 'Everything is expensive downtown.'],
    ]),
  ], { title: 'U trgovini', lines: [
    ['Prodavač', 'Dobar dan, mogu li vam pomoći?', 'Hello, can I help you?'],
    ['Nina', 'Tražim crnu haljinu.', 'I am looking for a black dress.'],
    ['Prodavač', 'Koju veličinu nosite?', 'What size do you wear?'],
    ['Nina', 'Trideset osam. Koliko košta ova?', 'Thirty-eight. How much is this one?'],
    ['Prodavač', 'Sto dvadeset eura.', 'A hundred and twenty euros.'],
    ['Nina', 'Preskupo je. Imate li nešto jeftinije?', 'It is too expensive. Do you have anything cheaper?'],
  ], q: [['What colour dress does Nina want?', ['Black', 'Red', 'White']], ['How much is the dress?', ['A hundred and twenty euros', 'Thirty-eight euros', 'A hundred euros']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>Reflexive verbs</h3>
    <p>Many daily actions take <b>se</b>: <b>budim se</b> (I wake up), <b>tuširam se</b> (I shower), <b>oblačim se</b> (I get dressed). <b>se</b> goes in second place: <b>Ja se budim rano.</b></p>
    <h3>Telling the time</h3>
    <p><b>Koliko je sati?</b> = What time is it? <b>Sad je osam sati.</b> At eight: <b>u osam (sati)</b>. Careful: <b>pola devet</b> means half past eight, “half to nine”.</p>
    <h3>In the room</h3>
    <p>Locative endings: <b>soba → u sobi, kuhinja → u kuhinji, stan → u stanu, krevet → na krevetu</b>.</p>`, [
    L('At home', [
      ['kuća', 'house / home', 'house', 'home'],
      ['stan', 'flat / apartment', 'flat', 'apartment'],
      ['soba', 'room'],
      ['kuhinja', 'kitchen'],
      ['kupaonica', 'bathroom'],
      ['krevet', 'bed'],
      ['prozor', 'window'],
    ], [
      ['Živim u malom stanu.', 'I live in a small flat.', 'I live in a small apartment.'],
      ['Mama je u kuhinji.', 'Mum is in the kitchen.', 'Mom is in the kitchen.'],
      ['Naša kuća ima tri sobe.', 'Our house has three rooms.'],
      ['Kupaonica je gore.', 'The bathroom is upstairs.'],
      ['Mačka spava na krevetu.', 'The cat is sleeping on the bed.', 'The cat sleeps on the bed.'],
      ['Otvori prozor, molim te.', 'Open the window, please.', 'Please open the window.'],
    ]),
    L('My day', [
      ['buditi se', 'to wake up'],
      ['ustajati', 'to get up'],
      ['doručak', 'breakfast'],
      ['ručak', 'lunch'],
      ['večera', 'dinner / supper', 'dinner', 'supper'],
      ['tuširati se', 'to shower', 'to take a shower', 'to have a shower'],
    ], [
      ['Budim se u sedam.', 'I wake up at seven.', "I wake up at seven o'clock."],
      ['Ustajem rano.', 'I get up early.'],
      ['Što jedeš za doručak?', 'What do you eat for breakfast?', 'What do you have for breakfast?'],
      ['Ručak je u dva.', 'Lunch is at two.', "Lunch is at two o'clock."],
      ['Tuširam se navečer.', 'I shower in the evening.', 'I take a shower in the evening.', 'I have a shower in the evening.'],
      ['Večera je gotova!', 'Dinner is ready!', 'Supper is ready!'],
    ]),
    L('Telling the time', [
      ['sat', 'hour / clock / watch', 'hour', 'clock', 'watch', "o'clock"],
      ['minuta', 'minute'],
      ['pola', 'half'],
      ['rano', 'early'],
      ['kasno', 'late'],
      ['ujutro', 'in the morning'],
      ['navečer', 'in the evening'],
    ], [
      ['Koliko je sati?', 'What time is it?', 'What is the time?'],
      ['Sad je pola devet.', 'It is half past eight now.', 'Now it is half past eight.', 'It is eight thirty now.'],
      ['Vlak kreće za deset minuta.', 'The train leaves in ten minutes.'],
      ['Već je kasno, idem spavati.', 'It is already late, I am going to bed.', 'It is late already, I am going to bed.', 'It is already late, I am going to sleep.'],
      ['Radim od devet ujutro do pet popodne.', 'I work from nine in the morning to five in the afternoon.', 'I work from nine in the morning until five in the afternoon.', 'I work from 9 am to 5 pm.'],
      ['Sastanak je u tri sata.', "The meeting is at three o'clock.", 'The meeting is at three.'],
    ]),
  ], { title: 'Jutro', lines: [
    ['Mama', 'Filipe, ustaj! Sedam je sati.', "Filip, get up! It is seven o'clock."],
    ['Filip', 'Još pet minuta, mama…', 'Five more minutes, Mum…'],
    ['Mama', 'Doručak je na stolu.', 'Breakfast is on the table.'],
    ['Filip', 'Što imamo za doručak?', 'What do we have for breakfast?'],
    ['Mama', 'Jaja i kruh. Požuri, autobus je u pola osam!', 'Eggs and bread. Hurry up, the bus is at half past seven!'],
    ['Filip', 'Dobro, dobro. Idem se tuširati.', 'All right, all right. I am going to take a shower.'],
  ], q: [['What time is it?', ["Seven o'clock", 'Half past seven', "Eight o'clock"]], ['When is the bus?', ['At half past seven', 'At seven', 'At eight']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>Weather without a subject</h3>
    <p>Croatian needs no “it”: <b>Hladno je.</b> = It is cold. <b>Pada kiša.</b> = It is raining (rain falls). <b>Pada snijeg.</b> = It is snowing.</p>
    <h3>Seasons</h3>
    <p><b>u proljeće, ljeti, u jesen, zimi</b> = in spring, in summer, in autumn, in winter.</p>
    <h3>Two ways to play</h3>
    <p><b>igrati</b> for games and sport: <b>igram nogomet, igramo karte</b>. <b>svirati</b> for instruments: <b>sviram gitaru</b>.</p>`, [
    L('Weather', [
      ['vrijeme', 'weather / time', 'weather', 'time'],
      ['kiša', 'rain'],
      ['snijeg', 'snow'],
      ['sunce', 'sun'],
      ['hladno', 'cold (it is cold)', 'cold'],
      ['toplo', 'warm (it is warm)', 'warm'],
      ['vjetar', 'wind'],
    ], [
      ['Kakvo je vrijeme danas?', 'What is the weather like today?', 'How is the weather today?'],
      ['Pada kiša.', 'It is raining.', 'It rains.'],
      ['Danas je jako hladno.', 'It is very cold today.', 'Today it is very cold.'],
      ['Sunce sja.', 'The sun is shining.', 'The sun shines.'],
      ['Zimi u planinama pada snijeg.', 'In winter it snows in the mountains.', 'It snows in the mountains in winter.'],
      ['Puše jak vjetar.', 'A strong wind is blowing.', 'There is a strong wind.', 'It is very windy.'],
      ['Vani je toplo.', 'It is warm outside.', 'It is warm out.'],
    ]),
    L('Seasons', [
      ['proljeće', 'spring'],
      ['ljeto', 'summer'],
      ['jesen', 'autumn / fall', 'autumn', 'fall'],
      ['zima', 'winter'],
      ['more', 'sea / seaside', 'sea', 'seaside'],
      ['planina', 'mountain'],
    ], [
      ['Ljeti idemo na more.', 'In summer we go to the seaside.', 'In summer we go to the sea.', 'We go to the seaside in summer.', 'We go to the sea in summer.'],
      ['Volim jesen.', 'I love autumn.', 'I like autumn.', 'I love fall.', 'I like fall.'],
      ['U proljeće je sve zeleno.', 'In spring everything is green.', 'Everything is green in spring.'],
      ['Zima je ovdje duga i hladna.', 'Winter here is long and cold.', 'The winter is long and cold here.', 'Winter is long and cold here.'],
      ['More je toplo u kolovozu.', 'The sea is warm in August.'],
      ['Moja omiljena planina je Velebit.', 'My favourite mountain is Velebit.'],
      ['Ljeto je kratko.', 'The summer is short.', 'Summer is short.'],
    ]),
    L('Hobbies', [
      ['igrati', 'to play (a game)', 'to play'],
      ['svirati', 'to play (an instrument)', 'to play'],
      ['plivati', 'to swim'],
      ['plesati', 'to dance'],
      ['nogomet', 'football / soccer', 'football', 'soccer'],
      ['hobi', 'hobby'],
    ], [
      ['Igram nogomet subotom.', 'I play football on Saturdays.', 'I play soccer on Saturdays.'],
      ['Moj brat svira gitaru.', 'My brother plays the guitar.', 'My brother plays guitar.'],
      ['Ljeti svaki dan plivam u moru.', 'In summer I swim in the sea every day.', 'I swim in the sea every day in summer.'],
      ['Ona jako dobro pleše.', 'She dances very well.', 'She is a very good dancer.'],
      ['Koji je tvoj hobi?', 'What is your hobby?'],
      ['Što radiš u slobodno vrijeme?', 'What do you do in your free time?', 'What do you do in your spare time?'],
    ]),
  ], { title: 'Vikend', lines: [
    ['Karlo', 'Što radiš ovaj vikend?', 'What are you doing this weekend?'],
    ['Ema', 'Ako bude lijepo vrijeme, idem na more.', 'If the weather is nice, I am going to the seaside.'],
    ['Karlo', 'Ali u subotu će padati kiša.', 'But it is going to rain on Saturday.'],
    ['Ema', 'Onda idemo u kino. Ideš s nama?', 'Then we are going to the cinema. Are you coming with us?'],
    ['Karlo', 'Ne mogu, u subotu igram nogomet.', 'I cannot, I play football on Saturday.'],
    ['Ema', 'Po kiši? Hrabar si!', 'In the rain? You are brave!'],
  ], q: [['Where does Ema want to go if the weather is nice?', ['To the seaside', 'To the mountains', 'To the cinema']], ['What does Karlo do on Saturday?', ['He plays football', 'He swims', 'He goes to the cinema']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The past: sam + -o, -la</h3>
    <p>Take the infinitive, drop <b>-ti</b> and add <b>-o</b> (man), <b>-la</b> (woman) or <b>-li</b> (plural), with the short form of biti: <b>radio sam / radila sam</b> = I worked; <b>radili smo</b> = we worked. With a pronoun: <b>Ja sam radio.</b></p>
    <h3>The future: ću + infinitive</h3>
    <p><b>ću, ćeš, će, ćemo, ćete, će</b> + infinitive: <b>Ja ću raditi.</b> Without a pronoun, the infinitive comes first and loses its <b>-i</b>: <b>Radit ću.</b> Verbs in <b>-ći</b> keep it whole: <b>Doći ću.</b></p>
    <h3>When</h3>
    <p><b>jučer</b> yesterday, <b>sinoć</b> last night, <b>prošli tjedan</b> last week; <b>sutra</b> tomorrow, <b>sljedeći tjedan</b> next week.</p>`, [
    L('Yesterday', [
      ['jučer', 'yesterday'],
      ['bio', 'was (man)', 'was', 'been'],
      ['bila', 'was (woman)', 'was', 'been'],
      ['prošli', 'last / past', 'last', 'past'],
      ['vidjeti', 'to see'],
      ['sinoć', 'last night', 'yesterday evening'],
    ], [
      ['Jučer sam bio u kinu.', 'Yesterday I was at the cinema.', 'I was at the cinema yesterday.', 'I went to the cinema yesterday.', '~Jučer sam bila u kinu.'],
      ['Što si radila sinoć?', 'What did you do last night?', 'What were you doing last night?', '~Što si radio sinoć?'],
      ['Bila je jako umorna.', 'She was very tired.', 'She was really tired.'],
      ['Vidio sam starog prijatelja.', 'I saw an old friend.', '~Vidjela sam starog prijatelja.'],
      ['Prošli tjedan smo bili u Dubrovniku.', 'Last week we were in Dubrovnik.', 'We were in Dubrovnik last week.'],
      ['Jesi li vidio taj film?', 'Have you seen that film?', 'Did you see that film?', 'Have you seen that movie?', 'Did you see that movie?', '~Jesi li vidjela taj film?'],
    ]),
    L('Plans', [
      ['sljedeći', 'next', 'following'],
      ['nazvati', 'to call (on the phone)', 'to call', 'to phone', 'to ring'],
      ['kupiti', 'to buy'],
      ['poklon', 'present / gift', 'present', 'gift'],
      ['plan', 'plan'],
      ['ići', 'to go'],
    ], [
      ['Sutra ću te nazvati.', 'I will call you tomorrow.', 'Tomorrow I will call you.', 'I will phone you tomorrow.', '~Nazvat ću te sutra.'],
      ['Što ćeš raditi sljedeći tjedan?', 'What will you do next week?', 'What are you going to do next week?', 'What are you doing next week?'],
      ['Kupit ću joj poklon.', 'I will buy her a present.', 'I will buy her a gift.', 'I am going to buy her a present.', 'I am going to buy her a gift.'],
      ['Imaš li planove za ljeto?', 'Do you have plans for the summer?', 'Have you got any plans for the summer?', 'Do you have any plans for summer?', 'Do you have any plans for the summer?'],
      ['U svibnju idemo u Pariz.', 'In May we are going to Paris.', 'We are going to Paris in May.', 'In May we go to Paris.'],
      ['Hoćeš li ići s nama?', 'Will you go with us?', 'Do you want to go with us?', 'Will you come with us?', 'Do you want to come with us?'],
    ]),
    L('Travel', [
      ['putovati', 'to travel'],
      ['putovanje', 'trip / journey', 'trip', 'journey'],
      ['kofer', 'suitcase'],
      ['hotel', 'hotel'],
      ['odmor', 'holiday / rest / break', 'holiday', 'vacation', 'rest', 'break'],
      ['avion', 'plane / aeroplane', 'plane', 'aeroplane', 'airplane'],
    ], [
      ['Volim putovati vlakom.', 'I love travelling by train.', 'I like to travel by train.', 'I like travelling by train.', 'I love to travel by train.'],
      ['Putovanje je bilo dugo.', 'The journey was long.', 'The trip was long.'],
      ['Moj kofer je jako težak.', 'My suitcase is very heavy.', 'My suitcase is really heavy.'],
      ['Idemo avionom u London.', 'We are flying to London.', 'We are going to London by plane.', 'We fly to London.'],
      ['Hotel je blizu plaže.', 'The hotel is near the beach.', 'The hotel is close to the beach.'],
      ['Trebam odmor!', 'I need a holiday!', 'I need a vacation!', 'I need a break!', 'I need a rest!'],
    ]),
  ], { title: 'Telefonom s mora', lines: [
    ['Unuk', 'Bok, bako! Ja sam na moru, u Makarskoj.', 'Hi, Grandma! I am at the seaside, in Makarska.'],
    ['Baka', 'Kakvo je vrijeme?', 'What is the weather like?'],
    ['Unuk', 'Jučer je padala kiša, ali danas sunce sja.', 'Yesterday it rained, but today the sun is shining.'],
    ['Baka', 'Što si jeo za ručak?', 'What did you have for lunch?'],
    ['Unuk', 'Ribu. Bila je odlična. Imam i poklon za tebe!', 'Fish. It was excellent. I also have a present for you!'],
    ['Baka', 'Poklon? Kad se vratiš, ispeći ću ti kolač!', 'A present? When you come back, I will bake you a cake!'],
  ], q: [['Where is the grandson?', ['At the seaside', 'In the mountains', 'At home']], ['What was the weather like yesterday?', ['Rainy', 'Sunny', 'Snowy']], ['What will Grandma make?', ['A cake', 'Fish', 'Soup']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'a': 'and / but (contrast)', 'ali': 'but', 'ana': 'Ana (name)', 'marko': 'Marko (name)', 'vesna': 'Vesna (name)', 'horvat': 'Horvat (surname)', 'kovač': 'Kovač (surname)',
  'gospodine': 'sir / Mr (addressing a man)', 'gospođa': 'Mrs / lady', 'mama': 'mum', 'kako': 'how', 'si': '(you) are', 'ste': '(you, polite or plural) are',
  'dobro': 'well / good / fine', 'dobar': 'good', 'dan': 'day', 'dana': 'days / day', 'jutro': 'morning', 'laku': 'easy / light (laku noć = good night)', 'noć': 'night',
  'se': 'oneself (reflexive)', 'zovem': '(I) call', 'zoveš': '(you) call (kako se zoveš = what is your name)', 'zove': '(he, she) calls (se zove = is called)',
  'sam': '(I) am', 'je': 'is / (he, she, it) is', 'li': 'question word (yes / no)', 'ovo': 'this', 'to': 'that / this / it', 'tvoja': 'your (f.)', 'tvoj': 'your (m.)',
  'jeste': 'are (you, polite) (in questions)', 'jesi': 'are (you) (in questions)', 'moj': 'my (m.)', 'moja': 'my (f.)', 'mom': 'my (in, at)', 'drago': 'dear / glad', 'mi': 'to me / me / we',
  'hrvatske': 'Croatia (iz Hrvatske = from Croatia)', 'engleske': 'England (iz Engleske = from England)', 'ona': 'she', 'on': 'he', 'oni': 'they',
  'zagreb': 'Zagreb', 'zagreba': 'Zagreb', 'zagrebu': 'Zagreb (in Zagreb)', 'split': 'Split', 'splita': 'Split', 'splitu': 'Split (in Split)', 'smo': '(we) are',
  'i': 'and / also, too', 'mala': 'small / little (f.)', 'malom': 'small (in a small …)', 'osijeka': 'Osijek', 'imam': '(I) have', 'imaš': '(you) have', 'ima': '(he, she) has / there is',
  'imamo': '(we) have', 'imate': '(you, polite or plural) have', 'brata': 'brother (object)', 'sestru': 'sister (object)', 'braću': 'brothers (object)', 'sestre': 'sisters / sister\'s',
  'žive': '(they) live', 'živi': '(he, she) lives', 'živim': '(I) live', 'u': 'in / to / at', 'psa': 'dog (object)', 'ova': 'this (f.)', 'ovu': 'this (f., object)', 'ove': 'these (f.)', 'ovoj': 'this (f., in)',
  'dvije': 'two (f.)', 'mačke': 'cats / cat\'s', 'mačku': 'cat (object)', 'tko': 'who', 'nemam': '(I) do not have', 'djece': 'children (none, many)', 'djeca': 'children',
  'ta': 'that (f.)', 'taj': 'that (m.)', 'rijeci': 'Rijeka (in Rijeka)', 'onaj': 'that (over there)', 'dvadeset': 'twenty', 'jako': 'very / really / strongly',
  'plave': 'blue', 'plavo': 'blue', 'dugu': 'long (f., object)', 'duga': 'long (f.)', 'dugo': 'long / for a long time', 'jak': 'strong', 'niska': 'short (f.)', 'mlada': 'young (f.)',
  'kavu': 'coffee (object)', 'kave': 'coffees / coffee', 's': 'with', 'mlijekom': 'milk (with milk)', 'pijem': '(I) drink', 'pije': '(he, she) drinks', 'molim': 'please',
  'hoćeš': 'do (you) want / will (you)', 'vodu': 'water (object)', 'ili': 'or', 'htio': 'would like (man) (htio bih)', 'bih': 'would (I)', 'ne': 'no / not', 'vruća': 'hot (f.)',
  'jedem': '(I) eat', 'jedeš': '(you) eat', 'jedu': '(they) eat', 'volim': '(I) like / love', 'ribu': 'fish (object)', 'puno': 'a lot of / much', 'voća': 'fruit (a lot of fruit)',
  'za': 'for / in (time)', 'jaja': 'eggs', 'svježe': 'fresh', 'možemo': '(we) can', 'dobiti': 'to get / to receive', 'nam': 'to us / us', 'preporučujete': '(you) recommend',
  'mene': 'me', 'juhu': 'soup (object)', 'slobodan': 'free', 'slobodno': 'free', 'sve': 'everything / all', 'bilo': 'was (it)', 'ukusno': 'tasty', 'ljubazan': 'kind / friendly',
  'jednu': 'one (f., object)', 'koji': 'which / what (m.)', 'koja': 'which / what (f.)', 'koju': 'which / what (f., object)', 'telefona': 'telephone (of the phone)', 'minuta': 'minutes / minute',
  'sedam': 'seven', 'osam': 'eight', 'devet': 'nine', 'srijedu': 'Wednesday (on Wednesday)', 'nedjelju': 'Sunday (on Sunday)', 'subotom': 'on Saturdays', 'radim': '(I) work / do',
  'radi': '(he, she) works / does', 'radiš': '(you) work / do', 'radila': 'worked / did (woman)', 'do': 'until / to / up to', 'idemo': '(we) go / let us go', 'idem': '(I) go / am going',
  'kod': 'at (someone\'s place)', 'bake': 'grandmother\'s (kod bake = at Grandma\'s)', 'baki': 'to Grandma', 'omiljeni': 'favourite (m.)', 'omiljena': 'favourite (f.)',
  'košta': '(it) costs', 'knjiga': 'book', 'knjigu': 'book (object)', 'eura': 'euros', 'kilogram': 'kilogram', 'jabuka': 'apples (of apples)', 'ljudi': 'people',
  'gradu': 'city / town (in the city)', 'glavnom': 'main (on the main …)', 'trgu': 'square (on the square)', 'bolnici': 'hospital (in a hospital)',
  'večeras': 'tonight / this evening', 'kina': 'cinema (no cinema)', 'kinu': 'cinema (at the cinema)', 'nema': 'there is no / (he, she) does not have', 'kolodvor': 'station',
  'idite': 'go! (polite)', 'pa': 'then / and so', 'pošta': 'post office', 'na': 'on / at / to', 'muzej': 'museum', 'uglu': 'corner (on the corner)', 'posao': 'work / job',
  'tramvajem': 'by tram', 'kreće': 'leaves / sets off', 'mogu': '(I) can', 'kartu': 'ticket (object)', 'nije': 'is not', 'pun': 'full', 'čitam': '(I) read', 'gledaju': '(they) watch',
  'film': 'film / movie', 'slušamo': '(we) listen', 'glazbu': 'music (object)', 'pišem': '(I) write', 'pismo': 'letter', 'beba': 'baby', 'spava': '(he, she) sleeps / is sleeping',
  'govorite': '(you, polite) speak', 'govorim': '(I) speak', 'razumijem': '(I) understand', 'što': 'what', 'znači': 'means', 'riječ': 'word', 'učim': '(I) learn / study',
  'jer': 'because', 'zadra': 'Zadar (from Zadar)', 'težak': 'difficult / heavy', 'uredu': 'office (in an office)', 'posla': 'work (no work)', 'naš': 'our (m.)', 'naša': 'our (f.)',
  'pule': 'Pula (from Pula)', 'trava': 'grass', 'zelena': 'green (f.)', 'zeleno': 'green', 'crnu': 'black (f., object)', 'bijelog': 'white (m., object)', 'bijelu': 'white (f., object)',
  'nebo': 'sky', 'žutu': 'yellow (f., object)', 'boju': 'colour (object)', 'crno': 'black (crno vino = red wine)', 'bijelo': 'white', 'kupujem': '(I) buy / am buying',
  'novu': 'new (f., object)', 'nove': 'new (f. / pl.)', 'preskupe': 'too expensive', 'preskupo': 'too expensive', 'skupo': 'expensive', 'uvijek': 'always', 'nosi': '(he, she) wears',
  'košulju': 'shirt (object)', 'probati': 'to try (on)', 'jaknu': 'jacket (object)', 'trebam': '(I) need', 'ti': 'you / to you', 'stoji': 'stands (ti dobro stoji = suits you)',
  'jeftina': 'cheap (f.)', 'karticom': 'by card', 'dovoljno': 'enough', 'novca': 'money (of money)', 'veličinu': 'size (object)', 'nosite': '(you, polite) wear', 'zatvorena': 'closed (f.)',
  'centru': 'centre (in the centre)', 'stanu': 'flat (in a flat)', 'kuhinji': 'kitchen (in the kitchen)', 'sobe': 'rooms', 'gore': 'upstairs / up', 'krevetu': 'bed (on the bed)',
  'otvori': 'open! (ti)', 'te': 'you (object) (molim te = please)', 'budim': '(I) wake', 'ustajem': '(I) get up', 'tuširam': '(I) shower', 'gotova': 'ready (f.)', 'sati': 'hours / o\'clock',
  'sata': 'hours / o\'clock', 'sad': 'now', 'već': 'already', 'od': 'from / of', 'popodne': 'in the afternoon', 'sastanak': 'meeting', 'kakvo': 'what kind of / what … like',
  'pada': 'falls (pada kiša = it is raining)', 'sja': 'shines', 'zimi': 'in winter', 'planinama': 'mountains (in the mountains)', 'puše': 'blows', 'vani': 'outside', 'ljeti': 'in summer',
  'hladna': 'cold (f.)', 'kolovozu': 'August (in August)', 'velebit': 'Velebit (a mountain range)', 'kratko': 'short', 'igram': '(I) play', 'svira': '(he, she) plays (an instrument)',
  'gitaru': 'guitar (object)', 'svaki': 'every / each', 'plivam': '(I) swim', 'moru': 'sea (in the sea, at the seaside)', 'pleše': '(he, she) dances', 'bili': 'were / been (pl.)',
  'umorna': 'tired (f.)', 'vidio': 'saw (man)', 'starog': 'old (m., object)', 'prijatelja': 'friend (object)', 'dubrovniku': 'Dubrovnik (in Dubrovnik)',
  'ću': 'will (I)', 'ćeš': 'will (you)', 'kupit': 'buy (kupit ću = I will buy)', 'joj': 'her / to her', 'planove': 'plans (object)', 'svibnju': 'May (in May)', 'pariz': 'Paris',
  'haljinu': 'dress (object)', 'kosu': 'hair (object)', 'ovdje': 'here', 'su': '(they) are', 'ulici': 'street (in the street)', 'nama': 'us (with us)', 'vlakom': 'by train', 'avionom': 'by plane', 'london': 'London', 'plaže': 'beach (of the beach)',
});
})();
