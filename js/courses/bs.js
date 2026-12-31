// OpenFluent: Bosnian course (CEFR A1 to C2). This file holds units 1–10 (A1).
// Standard Bosnian: ijekavian, Latin script. Content is AI-written.
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Bosnian word order', '~other correct Bosnian sentence']
// Story:    { title, lines: [[speaker, Bosnian, English]], q: [[question, [right answer, wrong, wrong]]] }
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.bs = {
  id: 'bs',
  name: 'Bosnian',
  native: 'Bosanski',
  color: '#3730a3',
  tts: ['bs-BA', 'bs', 'hr-HR', 'hr', 'sr-RS', 'sr'],
  script: 'lat',
  keys: ['č', 'ć', 'dž', 'đ', 'š', 'ž'],
  units: [],
  gloss: {},
  // [spelling, sound, how to say it, example, meaning]
  letters: [
    ['c', '/ts/', 'like “ts” in “cats”', 'cvijet', 'flower'],
    ['č', '/tʃ/', 'like “ch” in “church”, said firmly', 'čaj', 'tea'],
    ['ć', '/tɕ/', 'a softer “ch”, close to “t” in “tune”', 'ćevapi', 'grilled meat rolls'],
    ['dž', '/dʒ/', 'like “j” in “jam”, said firmly', 'džamija', 'mosque'],
    ['đ', '/dʑ/', 'a softer “j”, close to “d” in “duke”', 'đak', 'pupil'],
    ['š', '/ʃ/', 'like “sh” in “shop”', 'šećer', 'sugar'],
    ['ž', '/ʒ/', 'like “s” in “pleasure”', 'žena', 'woman'],
    ['j', '/j/', 'like “y” in “yes”', 'jabuka', 'apple'],
    ['lj', '/ʎ/', 'one sound, like “lli” in “million”', 'ljeto', 'summer'],
    ['nj', '/ɲ/', 'one sound, like “ny” in “canyon”', 'konj', 'horse'],
    ['h', '/x/', 'like “ch” in Scottish “loch”', 'hljeb', 'bread'],
    ['r', '/r/', 'a short rolled “r”; between consonants it is a vowel', 'prst', 'finger'],
    ['ije', '/ijɛ/', 'a long “ye” sound: “ee-yeh” said as one syllable', 'rijeka', 'river'],
    ['je', '/jɛ/', 'like “ye” in “yes”', 'mlijeko', 'milk'],
    ['a', '/a/', 'like “a” in “father”, but shorter', 'kahva', 'coffee'],
    ['e', '/ɛ/', 'like “e” in “bed”', 'more', 'sea'],
    ['i', '/i/', 'like “ee” in “see”', 'riba', 'fish'],
    ['o', '/ɔ/', 'like “o” in “lot”, rounded', 'voda', 'water'],
    ['u', '/u/', 'like “oo” in “food”', 'kuća', 'house'],
    ['g', '/g/', 'always hard, like “g” in “go”', 'grad', 'city'],
    ['v', '/ʋ/', 'like “v” in “very”, but softer', 'vjetar', 'wind'],
  ],
  soundsIntro: 'Bosnian is written as it sounds: one letter for each sound, and every letter is said. Learn these and you can read any word aloud.',
  soundRules: `
    <h3>Every letter counts</h3>
    <p>There are no silent letters. <b>Kahva</b> has a real <b>h</b>, and the <b>e</b> at the end of <b>more</b> is said.</p>
    <h3>Stress</h3>
    <p>The stress is never on the last syllable of a word with more than one syllable. Often it falls on the first: <b>Sarajevo</b> is said <b>SA-ra-je-vo</b>.</p>
    <h3>č and ć, dž and đ</h3>
    <p><b>č</b> and <b>dž</b> are hard, with the tongue curled back. <b>ć</b> and <b>đ</b> are softer, with the tongue flat. Many speakers mix them, but the spelling keeps them apart: <b>čaj</b>, <b>kuća</b>.</p>
    <h3>ije and je</h3>
    <p>Bosnian is <i>ijekavian</i>: an old long vowel is written <b>ije</b> (<b>rijeka, mlijeko</b>) and a short one <b>je</b> (<b>vjetar, mjesto</b>). The same word can switch: <b>dijete</b> but <b>djeca</b>.</p>
    <h3>r as a vowel</h3>
    <p>Between consonants, <b>r</b> carries the syllable: <b>prst</b> (finger), <b>vrt</b> (garden), <b>Brčko</b>.</p>`,
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'Halilović, S.: Pravopis bosanskoga jezika (spelling)',
    'Institut za jezik u Sarajevu: Rječnik bosanskog jezika (vocabulary)',
  ],
};
(() => {
const C = window.OL_COURSES.bs;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Hello and goodbye</h3>
    <p><b>Zdravo</b> is hello for anyone you know. <b>Dobar dan</b> works with anyone during the day, <b>dobro jutro</b> in the morning and <b>dobro veče</b> in the evening. You will also hear <b>merhaba</b> and <b>selam</b> among friends. To leave, say <b>doviđenja</b>; friends say <b>ćao</b>.</p>
    <h3>Ti and vi</h3>
    <p><b>Ti</b> is “you” for friends, family and children. To strangers, older people and in shops, use <b>vi</b>: <b>Kako ste?</b> (How are you?). Polite <b>Vi</b> is written with a capital in letters.</p>
    <h3>The verb biti (to be)</h3>
    <p><b>sam</b> I am, <b>si</b> you are, <b>je</b> he / she / it is, <b>smo</b> we are, <b>ste</b> you are, <b>su</b> they are. The verb shows who, so <b>ja</b> and <b>ti</b> are often left out: <b>Iz Tuzle sam.</b></p>
    <h3>No articles</h3>
    <p>Bosnian has no “a” or “the”: <b>grad</b> is a city or the city.</p>`, [
    L('Hello', [
      ['zdravo', 'hello / hi', 'hello', 'hi'],
      ['dobro jutro', 'good morning'],
      ['dobar dan', 'good afternoon / good day', 'good afternoon', 'good day'],
      ['dobro veče', 'good evening'],
      ['laku noć', 'good night'],
      ['doviđenja', 'goodbye', 'bye'],
      ['hvala', 'thank you', 'thanks'],
    ], [
      ['Zdravo, Amra!', 'Hello, Amra!', 'Hi, Amra!', '~Ćao, Amra!', '~Merhaba, Amra!'],
      ['Dobar dan, gospodine Hodžiću.', 'Good afternoon, Mr Hodžić.', 'Good day, Mr Hodžić.', 'Hello, Mr Hodžić.', 'Good afternoon, Mr Hodzic.', 'Hello, Mr Hodzic.', 'Good day, Mr Hodzic.'],
      ['Laku noć, mama.', 'Good night, Mum.', 'Good night, Mom.', 'Good night, Mother.', '~Laku noć, mamo.'],
      ['Hvala, doviđenja!', 'Thank you, goodbye!', 'Thanks, goodbye!', 'Thanks, bye!', 'Thank you, bye!'],
      ['Kako si?', 'How are you?', 'How are you doing?', 'How is it going?', '~Kako ste?', '~Šta ima?'],
      ['Dobro sam, hvala.', 'I am fine, thank you.', 'I am well, thank you.', 'I am good, thanks.', 'Fine, thanks.', 'Fine, thank you.', 'I am fine, thanks.', 'I am well, thanks.', 'Good, thank you.', 'I am good, thank you.', '~Hvala, dobro sam.', '~Dobro, hvala.'],
    ]),
    L('Introductions', [
      ['zovem se', 'my name is / I am called', 'my name is', 'I am called'],
      ['ja', 'I'],
      ['ti', 'you (informal)', 'you'],
      ['sam', '(I) am / alone', 'I am', 'am', 'alone'],
      ['si', '(you) are', 'you are'],
      ['drago mi je', 'nice to meet you / I am glad', 'nice to meet you', 'pleased to meet you', 'I am glad'],
      ['prijatelj', 'friend (man)', 'friend'],
      ['prijateljica', 'friend (woman)', 'friend'],
    ], [
      ['Zovem se Emir.', 'My name is Emir.', 'I am called Emir.', 'I am Emir.', '~Ja sam Emir.'],
      ['Kako se zoveš?', 'What is your name?', 'What are you called?', '~Kako se zovete?'],
      ['Ja sam Lejla, a ti si Haris.', 'I am Lejla and you are Haris.', 'I am Lejla, and you are Haris.'],
      ['Jesi li ti Adnan?', 'Are you Adnan?', '~Jesi li Adnan?', '~Da li si ti Adnan?'],
      ['Drago mi je.', 'Nice to meet you.', 'Pleased to meet you.', 'Glad to meet you.', 'I am glad.', 'I am pleased.'],
      ['Selma je moja prijateljica.', 'Selma is my friend.', '~Selma mi je prijateljica.'],
    ]),
    L('Where are you from?', [
      ['iz', 'from / out of', 'from', 'out of'],
      ['Bosna i Hercegovina', 'Bosnia and Herzegovina'],
      ['Engleska', 'England'],
      ['zemlja', 'country / earth', 'country', 'land', 'earth'],
      ['grad', 'city / town', 'city', 'town'],
      ['odakle', 'where from', 'from where'],
      ['također', 'also / too', 'also', 'too', 'as well'],
    ], [
      ['Odakle si?', 'Where are you from?', 'Where do you come from?', '~Odakle ste?'],
      ['Ja sam iz Sarajeva.', 'I am from Sarajevo.', 'I come from Sarajevo.', '~Iz Sarajeva sam.'],
      ['Ona je iz Engleske.', 'She is from England.', 'She comes from England.'],
      ['On je također iz Mostara.', 'He is also from Mostar.', 'He is from Mostar too.', 'He is from Mostar as well.', 'He also comes from Mostar.', '~I on je iz Mostara.'],
      ['Mi smo iz Bosne i Hercegovine.', 'We are from Bosnia and Herzegovina.', 'We come from Bosnia and Herzegovina.'],
      ['Tuzla je lijep grad.', 'Tuzla is a beautiful city.', 'Tuzla is a nice city.', 'Tuzla is a pretty town.', 'Tuzla is a beautiful town.', 'Tuzla is a nice town.', 'Tuzla is a pretty city.', 'Tuzla is a lovely city.', 'Tuzla is a lovely town.'],
    ]),
  ], { title: 'Na rođendanu', lines: [
    ['Amra', 'Zdravo! Ja sam Amra. A ti?', 'Hi! I am Amra. And you?'],
    ['Emir', 'Zdravo, Amra. Zovem se Emir.', 'Hi, Amra. My name is Emir.'],
    ['Amra', 'Odakle si, Emire?', 'Where are you from, Emir?'],
    ['Emir', 'Iz Mostara sam. A ti?', 'I am from Mostar. And you?'],
    ['Amra', 'Ja sam iz Tuzle.', 'I am from Tuzla.'],
    ['Emir', 'Tuzla je lijep grad. Drago mi je!', 'Tuzla is a nice city. Nice to meet you!'],
  ], q: [['Where is Emir from?', ['Mostar', 'Tuzla', 'Sarajevo']], ['Who is from Tuzla?', ['Amra', 'Emir', 'Nobody']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>Three genders</h3>
    <p>The ending usually shows the gender: a consonant is masculine (<b>brat</b>), <b>-a</b> is feminine (<b>sestra</b>), <b>-o</b> or <b>-e</b> is neuter (<b>dijete</b>). “My” follows: <b>moj</b> brat, <b>moja</b> sestra, <b>moje</b> dijete.</p>
    <h3>The verb imati (to have)</h3>
    <p><b>imam, imaš, ima, imamo, imate, imaju</b>. The thing you have changes its ending: feminine <b>-a</b> becomes <b>-u</b> (<b>sestra → Imam sestru</b>), and male people add <b>-a</b> (<b>brat → Imam brata</b>).</p>
    <h3>Not having</h3>
    <p>“I don't have” is one word: <b>nemam</b>. It takes the genitive: <b>Nemam brata.</b> “There is no” is <b>nema</b>.</p>
    <h3>Age</h3>
    <p>You “have” years: <b>Imam dvadeset godina</b> = I am twenty. Ask <b>Koliko imaš godina?</b></p>`, [
    L('My family', [
      ['majka', 'mother'],
      ['otac', 'father'],
      ['brat', 'brother'],
      ['sestra', 'sister'],
      ['sin', 'son'],
      ['kćerka', 'daughter'],
      ['nana', 'grandmother', 'grandma', 'granny'],
      ['djed', 'grandfather', 'grandpa'],
    ], [
      ['Moja majka se zove Mirsada.', 'My mother is called Mirsada.', "My mother's name is Mirsada.", '~Mama mi se zove Mirsada.'],
      ['Imam brata i sestru.', 'I have a brother and a sister.', 'I have one brother and one sister.', '~Imam sestru i brata.'],
      ['Moja nana je iz Zenice.', 'My grandmother is from Zenica.', 'My grandma is from Zenica.', '~Nana mi je iz Zenice.'],
      ['Imaš li braću i sestre?', 'Do you have brothers and sisters?', 'Do you have any brothers and sisters?', 'Do you have siblings?', 'Do you have any siblings?', 'Have you got brothers and sisters?', '~Da li imaš braću i sestre?'],
      ['Ovo je moj sin.', 'This is my son.', '~To je moj sin.'],
      ['Moj otac i djed su u bašti.', 'My father and grandfather are in the garden.', 'My dad and grandpa are in the garden.', 'My father and my grandfather are in the garden.'],
    ]),
    L('Friends and children', [
      ['dijete', 'child'],
      ['djeca', 'children'],
      ['dječak', 'boy'],
      ['djevojčica', 'girl (child)', 'girl', 'little girl'],
      ['muž', 'husband'],
      ['žena', 'woman / wife', 'woman', 'wife'],
      ['porodica', 'family'],
      ['imam', '(I) have', 'I have'],
    ], [
      ['Imam dvoje djece.', 'I have two children.', 'I have two kids.'],
      ['Njen muž je doktor.', 'Her husband is a doctor.', '~Muž joj je doktor.'],
      ['Ova žena je moja tetka.', 'This woman is my aunt.', 'This woman is my auntie.'],
      ['Dječak i djevojčica su u školi.', 'The boy and the girl are at school.', 'The boy and the girl are in school.', 'A boy and a girl are at school.'],
      ['Moja porodica je velika.', 'My family is big.', 'My family is large.', '~Porodica mi je velika.'],
      ['Nemam djece.', 'I do not have children.', 'I have no children.', 'I do not have any children.', 'I have no kids.'],
    ]),
    L('Age and looks', [
      ['godina', 'year'],
      ['star', 'old'],
      ['mlad', 'young'],
      ['visok', 'tall / high', 'tall', 'high'],
      ['nizak', 'short / low', 'short', 'low'],
      ['lijep', 'beautiful / pretty', 'beautiful', 'pretty', 'nice', 'lovely'],
      ['koliko', 'how much / how many', 'how much', 'how many'],
    ], [
      ['Koliko imaš godina?', 'How old are you?', '~Koliko imate godina?', '~Koliko ti je godina?'],
      ['Imam dvadeset godina.', 'I am twenty.', 'I am twenty years old.', 'I am 20.', 'I am 20 years old.'],
      ['Moj djed je star, ali je veseo.', 'My grandfather is old, but he is cheerful.', 'My grandpa is old but cheerful.', 'My grandfather is old but he is cheerful.', 'My grandfather is old but cheerful.'],
      ['Moja sestra je visoka, a brat je nizak.', 'My sister is tall and my brother is short.', 'My sister is tall, and my brother is short.', 'My sister is tall, while my brother is short.'],
      ['Ona je mlada i lijepa.', 'She is young and beautiful.', 'She is young and pretty.'],
      ['Ima plave oči i smeđu kosu.', 'He has blue eyes and brown hair.', 'She has blue eyes and brown hair.'],
    ]),
  ], { title: 'Stara fotografija', lines: [
    ['Haris', 'Ko je ovo na slici?', 'Who is this in the picture?'],
    ['Lejla', 'To je moja porodica. Ovo je moj otac, a ovo moja majka.', 'That is my family. This is my father, and this is my mother.'],
    ['Haris', 'A ova mala djevojčica?', 'And this little girl?'],
    ['Lejla', 'To sam ja! Tu imam pet godina.', 'That is me! I am five there.'],
    ['Haris', 'A ko je ovaj visoki dječak?', 'And who is this tall boy?'],
    ['Lejla', 'Moj brat Kenan. Sada ima trideset godina i dvoje djece.', 'My brother Kenan. Now he is thirty and has two children.'],
  ], q: [['Who is the little girl?', ['Lejla', "Lejla's mother", "Kenan's daughter"]], ['How many children does Kenan have?', ['Two', 'One', 'Five']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>Kahva</h3>
    <p>Bosnian coffee is <b>kahva</b> (you will also hear <b>kafa</b>). It comes in a <b>džezva</b> and is drunk from a <b>fildžan</b>, slowly. Asking someone <b>Hoćemo na kahvu?</b> is an invitation to talk.</p>
    <h3>The object changes</h3>
    <p>After verbs like <b>piti</b> (to drink) and <b>jesti</b> (to eat), feminine <b>-a</b> becomes <b>-u</b>: <b>voda → Pijem vodu.</b> Masculine things and neuter words stay as they are: <b>Pijem čaj. Pijem mlijeko.</b></p>
    <h3>Polite requests</h3>
    <p><b>Molim vas</b> = please. <b>Htio bih</b> (a man) or <b>htjela bih</b> (a woman) = I would like. The waiter says <b>Izvolite</b>: here you are, or what would you like?</p>`, [
    L('Drinks', [
      ['voda', 'water'],
      ['kahva', 'coffee'],
      ['čaj', 'tea'],
      ['sok', 'juice'],
      ['mlijeko', 'milk'],
      ['piti', 'to drink'],
    ], [
      ['Pijem vodu.', 'I drink water.', 'I am drinking water.', '~Ja pijem vodu.'],
      ['Hoćemo li na kahvu?', 'Shall we go for a coffee?', 'Shall we have a coffee?', 'Shall we go for coffee?', 'Do you want to go for a coffee?', '~Hoćemo na kahvu?', '~Hoćemo li na kafu?'],
      ['Ona pije čaj bez šećera.', 'She drinks tea without sugar.', 'She drinks her tea without sugar.', 'She is drinking tea without sugar.'],
      ['Jedan sok od jabuke, molim.', 'One apple juice, please.', 'An apple juice, please.'],
      ['Djeca piju mlijeko.', 'The children drink milk.', 'The children are drinking milk.', 'Children drink milk.'],
      ['Šta piješ?', 'What are you drinking?', 'What do you drink?', 'What will you drink?', '~Šta pijete?'],
    ]),
    L('Food', [
      ['hljeb', 'bread'],
      ['sir', 'cheese'],
      ['meso', 'meat'],
      ['burek', 'burek (meat pie)', 'burek', 'meat pie'],
      ['jaje', 'egg'],
      ['jesti', 'to eat'],
    ], [
      ['Jedem hljeb i sir.', 'I eat bread and cheese.', 'I am eating bread and cheese.', '~Jedem kruh i sir.'],
      ['U Sarajevu je burek samo s mesom.', 'In Sarajevo burek is only with meat.', 'In Sarajevo, burek is only made with meat.', 'In Sarajevo burek is made only with meat.', '=Burek je u Sarajevu samo s mesom.'],
      ['Ne jedem meso.', 'I do not eat meat.', "I don't eat meat."],
      ['Za doručak jedemo jaja.', 'We eat eggs for breakfast.', 'We have eggs for breakfast.', 'For breakfast we eat eggs.', '=Jaja jedemo za doručak.'],
      ['Ćevapi su jako dobri.', 'The ćevapi are very good.', 'Ćevapi are very good.', 'The cevapi are very good.', 'Cevapi are very good.', 'The ćevapi are really good.'],
      ['Jesi li gladan?', 'Are you hungry?', '~Jesi li gladna?', '~Da li si gladan?'],
    ]),
    L('At the restaurant', [
      ['konobar', 'waiter'],
      ['jelovnik', 'menu'],
      ['račun', 'bill / check / account', 'bill', 'check', 'account'],
      ['izvolite', 'here you are / what would you like', 'here you are', 'go ahead', 'what would you like'],
      ['molim', 'please / pardon', 'please', 'pardon', "you're welcome"],
      ['htio bih', 'I would like (man)', 'I would like', "I'd like"],
    ], [
      ['Jelovnik, molim vas.', 'The menu, please.', 'A menu, please.', 'Could I have the menu, please?'],
      ['Htio bih ćevape i salatu.', 'I would like ćevapi and a salad.', 'I would like cevapi and a salad.', 'I would like ćevapi and salad.', '~Htjela bih ćevape i salatu.'],
      ['Izvolite, vaša kahva.', 'Here you are, your coffee.', 'Here is your coffee.', 'Here you go, your coffee.', '~Izvolite vašu kahvu.'],
      ['Konobar, račun, molim!', 'Waiter, the bill, please!', 'Waiter, the check, please!'],
      ['Ovo je jako ukusno.', 'This is very tasty.', 'This is really tasty.', 'This is very delicious.', 'This is delicious.', 'It is very tasty.'],
      ['Platit ću ja.', 'I will pay.', 'I am paying.', "It's on me.", '~Ja ću platiti.'],
    ]),
  ], { title: 'U kafiću na Baščaršiji', lines: [
    ['Konobar', 'Dobar dan! Izvolite.', 'Good afternoon! What would you like?'],
    ['Aida', 'Dvije kahve, molim vas.', 'Two coffees, please.'],
    ['Konobar', 'Hoćete li rahat-lokum uz kahvu?', 'Would you like Turkish delight with the coffee?'],
    ['Aida', 'Da, hvala. I jednu vodu.', 'Yes, thank you. And one water.'],
    ['Konobar', 'Izvolite: dvije kahve, rahat-lokum i voda.', 'Here you are: two coffees, Turkish delight and a water.'],
    ['Aida', 'Hvala. Račun, molim vas.', 'Thank you. The bill, please.'],
  ], q: [['How many coffees does Aida order?', ['Two', 'One', 'Three']], ['What does she get with the coffee?', ['Turkish delight', 'Burek', 'Cheese']], ['What else does she ask for?', ['A water', 'Juice', 'Milk']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>Numbers</h3>
    <p>1–10: <b>jedan, dva, tri, četiri, pet, šest, sedam, osam, devet, deset</b>. Then <b>jedanaest, dvanaest… dvadeset</b>, and <b>dvadeset jedan</b> (21).</p>
    <h3>Two, three, four</h3>
    <p>After <b>dva, tri, četiri</b> the noun takes a short form: <b>dva grada, dvije sestre</b>. From five on it takes the genitive plural: <b>pet gradova, pet sestara</b>. <b>Dva</b> becomes <b>dvije</b> before feminine nouns.</p>
    <h3>Days</h3>
    <p>Days are written small: <b>ponedjeljak, utorak, srijeda, četvrtak, petak, subota, nedjelja</b>. “On Monday” is <b>u ponedjeljak</b>; “on Wednesday” is <b>u srijedu</b>.</p>
    <h3>Money</h3>
    <p>The money in Bosnia and Herzegovina is the <b>konvertibilna marka</b>, written <b>KM</b>: <b>jedna marka, dvije marke, pet maraka</b>.</p>`, [
    L('Numbers', [
      ['jedan', 'one'],
      ['dva', 'two'],
      ['tri', 'three'],
      ['četiri', 'four'],
      ['pet', 'five'],
      ['deset', 'ten'],
    ], [
      ['Imam jednog brata i dvije sestre.', 'I have one brother and two sisters.'],
      ['Tri kahve, molim.', 'Three coffees, please.'],
      ['Kenan ima četiri godine.', 'Kenan is four.', 'Kenan is four years old.'],
      ['U parku je pet djece.', 'There are five children in the park.', 'Five children are in the park.'],
      ['Deset minuta pješice.', 'Ten minutes on foot.', 'Ten minutes walking.', "It's a ten-minute walk."],
    ]),
    L('Days', [
      ['ponedjeljak', 'Monday'],
      ['utorak', 'Tuesday'],
      ['srijeda', 'Wednesday'],
      ['četvrtak', 'Thursday'],
      ['petak', 'Friday'],
      ['subota', 'Saturday'],
      ['nedjelja', 'Sunday'],
    ], [
      ['Danas je ponedjeljak.', 'Today is Monday.', 'It is Monday today.'],
      ['U srijedu radim do pet.', 'On Wednesday I work until five.', 'On Wednesdays I work until five.', 'I work until five on Wednesday.', '=Radim do pet u srijedu.'],
      ['U petak idemo u Mostar.', 'On Friday we are going to Mostar.', 'We are going to Mostar on Friday.', 'On Friday we go to Mostar.', '=Idemo u Mostar u petak.'],
      ['Subota i nedjelja su vikend.', 'Saturday and Sunday are the weekend.', 'Saturday and Sunday are weekend days.'],
      ['Koji je danas dan?', 'What day is it today?', 'What day is today?', '~Koji je dan danas?'],
    ]),
    L('Up to 100', [
      ['dvadeset', 'twenty'],
      ['trideset', 'thirty'],
      ['pedeset', 'fifty'],
      ['sto', 'one hundred / a hundred', 'one hundred', 'a hundred', 'hundred'],
      ['koštati', 'to cost'],
      ['marka', 'mark (money) / stamp', 'mark', 'stamp'],
    ], [
      ['Koliko košta?', 'How much is it?', 'How much does it cost?', 'How much does this cost?', 'What does it cost?', '~Koliko ovo košta?'],
      ['Košta dvadeset maraka.', 'It costs twenty marks.', 'It is twenty marks.', 'It costs 20 marks.', 'It costs twenty KM.'],
      ['Moj djed ima sto godina!', 'My grandfather is a hundred!', 'My grandfather is one hundred years old!', 'My grandpa is a hundred!', 'My grandfather is a hundred years old!'],
      ['Burek košta pet maraka.', 'The burek costs five marks.', 'Burek costs five marks.', 'A burek costs five marks.'],
      ['Imam trideset maraka.', 'I have thirty marks.', 'I have 30 marks.'],
      ['Pedeset i pedeset je sto.', 'Fifty and fifty is a hundred.', 'Fifty plus fifty is a hundred.', 'Fifty and fifty make a hundred.', 'Fifty plus fifty equals one hundred.'],
    ]),
  ], { title: 'Na pijaci', lines: [
    ['Selma', 'Dobar dan. Koliko koštaju jabuke?', 'Good morning. How much are the apples?'],
    ['Prodavač', 'Dvije marke kilo.', 'Two marks a kilo.'],
    ['Selma', 'A paradajz?', 'And the tomatoes?'],
    ['Prodavač', 'Tri marke. Danas je subota, pa je jeftinije.', 'Three marks. Today is Saturday, so it is cheaper.'],
    ['Selma', 'Dobro. Dva kila jabuka i kilo paradajza.', 'Fine. Two kilos of apples and a kilo of tomatoes.'],
    ['Prodavač', 'To je sedam maraka.', 'That is seven marks.'],
    ['Selma', 'Izvolite deset maraka.', 'Here are ten marks.'],
    ['Prodavač', 'Hvala, evo tri marke kusur.', 'Thank you, here are three marks change.'],
  ], q: [['How much is a kilo of apples?', ['Two marks', 'Three marks', 'Seven marks']], ['What day is it?', ['Saturday', 'Sunday', 'Monday']], ['How much change does Selma get?', ['Three marks', 'Seven marks', 'Ten marks']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>Where? U and na</h3>
    <p>“In” and “at” are <b>u</b> or <b>na</b>, and the noun changes its ending: <b>grad → u gradu, škola → u školi, pijaca → na pijaci</b>. Squares, streets and stations use <b>na</b>: <b>na trgu, na stanici</b>.</p>
    <h3>Where to? Ići u</h3>
    <p>With movement the ending is different: <b>Idem u grad. Idem u školu. Idem na pijacu.</b></p>
    <h3>Gdje je…?</h3>
    <p><b>Gdje je banka?</b> Where is the bank? Answers: <b>lijevo</b> (left), <b>desno</b> (right), <b>pravo</b> (straight on), <b>blizu</b> (near), <b>daleko</b> (far).</p>
    <h3>By bus, by tram</h3>
    <p>“By” uses the instrumental <b>-om / -em</b>: <b>autobusom, tramvajem, vozom</b>. Sarajevo has had trams since 1885.</p>`, [
    L('In the city', [
      ['ulica', 'street'],
      ['trg', 'square'],
      ['park', 'park'],
      ['banka', 'bank'],
      ['prodavnica', 'shop / store', 'shop', 'store'],
      ['pijaca', 'market / marketplace', 'market', 'marketplace'],
    ], [
      ['Banka je u ovoj ulici.', 'The bank is in this street.', 'The bank is on this street.'],
      ['Djeca su u parku.', 'The children are in the park.', 'The kids are in the park.'],
      ['Idem na pijacu.', 'I am going to the market.', 'I go to the market.'],
      ['Ima li ovdje prodavnica?', 'Is there a shop here?', 'Is there a store here?', 'Is there a shop around here?', '~Da li ovdje ima prodavnica?'],
      ['Na trgu je velika džamija.', 'There is a big mosque on the square.', 'On the square there is a big mosque.', 'There is a large mosque on the square.'],
    ]),
    L('Directions', [
      ['gdje', 'where'],
      ['lijevo', 'left / on the left', 'left', 'on the left', 'to the left'],
      ['desno', 'right / on the right', 'right', 'on the right', 'to the right'],
      ['pravo', 'straight on / straight ahead', 'straight on', 'straight ahead', 'straight'],
      ['blizu', 'near / close', 'near', 'close', 'nearby'],
      ['daleko', 'far / far away', 'far', 'far away'],
    ], [
      ['Izvinite, gdje je stanica?', 'Excuse me, where is the station?', 'Sorry, where is the station?', 'Excuse me, where is the stop?'],
      ['Idite pravo pa lijevo.', 'Go straight on and then left.', 'Go straight ahead, then left.', 'Go straight on, then turn left.', 'Go straight and then left.', 'Go straight ahead and then turn left.'],
      ['Banka je desno.', 'The bank is on the right.', 'The bank is to the right.'],
      ['Je li daleko?', 'Is it far?', '~Da li je daleko?'],
      ['Ne, sasvim je blizu.', 'No, it is quite close.', 'No, it is very near.', 'No, it is quite near.', 'No, it is really close.', 'No, it is very close.'],
    ]),
    L('Transport', [
      ['autobus', 'bus'],
      ['tramvaj', 'tram', 'streetcar'],
      ['voz', 'train'],
      ['auto', 'car'],
      ['stanica', 'station / stop', 'station', 'stop'],
      ['pješice', 'on foot', 'walking'],
    ], [
      ['Idem na posao tramvajem.', 'I go to work by tram.', 'I take the tram to work.', 'I am going to work by tram.', '=Tramvajem idem na posao.'],
      ['Autobus za Tuzlu kasni.', 'The bus to Tuzla is late.', 'The bus for Tuzla is late.', 'The Tuzla bus is late.'],
      ['Voz za Mostar je spor, ali lijep.', 'The train to Mostar is slow, but beautiful.', 'The train to Mostar is slow but nice.', 'The train to Mostar is slow but beautiful.', 'The train to Mostar is slow, but nice.'],
      ['Nemam auto.', 'I do not have a car.', 'I have no car.', "I don't have a car."],
      ['Idemo pješice, nije daleko.', "Let's walk, it is not far.", "Let's go on foot, it is not far.", 'We will walk, it is not far.', 'We are walking, it is not far.'],
      ['Gdje je autobuska stanica?', 'Where is the bus station?', 'Where is the bus stop?'],
    ]),
  ], { title: 'Turista u Sarajevu', lines: [
    ['Turista', 'Izvinite, gdje je Vijećnica?', 'Excuse me, where is the City Hall?'],
    ['Tarik', 'Blizu je. Idite pravo, pa desno.', 'It is close. Go straight on, then right.'],
    ['Turista', 'Mogu li pješice?', 'Can I walk?'],
    ['Tarik', 'Možete, to je deset minuta. Ili tramvajem.', 'You can, it is ten minutes. Or by tram.'],
    ['Turista', 'Gdje je stanica?', 'Where is the stop?'],
    ['Tarik', 'Tamo lijevo, na trgu. Sretno!', 'Over there on the left, on the square. Good luck!'],
  ], q: [['How far is the City Hall on foot?', ['Ten minutes', 'An hour', 'Five minutes']], ['Where is the tram stop?', ['On the square, on the left', 'Next to the bank', 'On the right']]] }),

  U('Daily life', 'Everyday actions, languages and work', `
    <h3>Three present-tense patterns</h3>
    <p>Learn the <b>ja</b> form and the rest follows: <b>čitam, čitaš, čita, čitamo, čitate, čitaju</b>; <b>radim, radiš, radi, radimo, radite, rade</b>; <b>pišem, pišeš, piše, pišemo, pišete, pišu</b>. One form covers “I read” and “I am reading”.</p>
    <h3>Not</h3>
    <p>Put <b>ne</b> before the verb: <b>Ne radim.</b> With biti it joins up: <b>nisam, nisi, nije, nismo, niste, nisu</b>.</p>
    <h3>Questions</h3>
    <p>Put <b>li</b> after the verb: <b>Radiš li danas?</b> You will also hear <b>Da li radiš danas?</b> Both are correct.</p>
    <h3>Languages</h3>
    <p><b>Govorim bosanski.</b> “In Bosnian” is <b>na bosanskom</b>. Language names are written small.</p>`, [
    L('Activities', [
      ['raditi', 'to work / to do', 'to work', 'to do'],
      ['čitati', 'to read'],
      ['pisati', 'to write'],
      ['slušati', 'to listen'],
      ['gledati', 'to watch / to look', 'to watch', 'to look'],
      ['spavati', 'to sleep'],
    ], [
      ['Radim u banci.', 'I work in a bank.', 'I work at a bank.'],
      ['Šta radiš?', 'What are you doing?', 'What do you do?', '~Šta radite?'],
      ['Čitam knjigu.', 'I am reading a book.', 'I read a book.'],
      ['Lejla piše pismo nani.', 'Lejla is writing a letter to her grandmother.', 'Lejla is writing a letter to her grandma.', 'Lejla writes a letter to her grandmother.', 'Lejla is writing a letter to grandma.'],
      ['Slušamo muziku i gledamo film.', 'We are listening to music and watching a film.', 'We listen to music and watch a film.', 'We are listening to music and watching a movie.', 'We listen to music and watch a movie.'],
      ['Beba spava.', 'The baby is sleeping.', 'The baby is asleep.', 'The baby sleeps.'],
    ]),
    L('Languages', [
      ['govoriti', 'to speak'],
      ['jezik', 'language / tongue', 'language', 'tongue'],
      ['bosanski', 'Bosnian'],
      ['engleski', 'English'],
      ['razumjeti', 'to understand'],
      ['malo', 'a little / little', 'a little', 'little', 'a bit'],
    ], [
      ['Govoriš li engleski?', 'Do you speak English?', '~Govorite li engleski?', '~Da li govoriš engleski?'],
      ['Govorim malo bosanski.', 'I speak a little Bosnian.', 'I speak some Bosnian.', 'I speak a bit of Bosnian.', '=Malo govorim bosanski.'],
      ['Ne razumijem.', 'I do not understand.', "I don't understand."],
      ['Šta znači ova riječ?', 'What does this word mean?'],
      ['Bosanski jezik nije težak.', 'The Bosnian language is not difficult.', 'Bosnian is not difficult.', 'Bosnian is not hard.', 'The Bosnian language is not hard.'],
      ['Možete li govoriti polako?', 'Can you speak slowly?', 'Could you speak slowly?', 'Can you speak more slowly?', 'Could you speak more slowly?', '~Možete li govoriti sporije?'],
    ]),
    L('Work and study', [
      ['posao', 'job / work', 'job', 'work'],
      ['učiti', 'to learn / to study', 'to learn', 'to study'],
      ['student', 'student (man)', 'student'],
      ['nastavnik', 'teacher (man)', 'teacher'],
      ['kancelarija', 'office'],
      ['ljekar', 'doctor (physician)', 'doctor', 'physician'],
    ], [
      ['Gdje radiš?', 'Where do you work?', '~Gdje radite?'],
      ['Ja sam student, učim medicinu.', 'I am a student, I study medicine.', 'I am a student and I study medicine.', 'I am a student, I am studying medicine.', 'I am a student. I study medicine.', '~Ja sam studentica, učim medicinu.'],
      ['Moja majka je nastavnica.', 'My mother is a teacher.', '~Majka mi je nastavnica.'],
      ['Njegov posao je zanimljiv.', 'His job is interesting.', 'His work is interesting.'],
      ['Kancelarija je na trećem spratu.', 'The office is on the third floor.', 'The office is on the fourth floor.'],
      ['Ljekar radi u bolnici.', 'The doctor works in the hospital.', 'The doctor works at the hospital.', 'The doctor works in a hospital.'],
    ]),
  ], { title: 'Nova kolegica', lines: [
    ['Edin', 'Dobro jutro! Vi ste nova kolegica?', 'Good morning! Are you the new colleague?'],
    ['Sarah', 'Da, zovem se Sarah. Ja sam iz Engleske.', 'Yes, my name is Sarah. I am from England.'],
    ['Edin', 'Govorite bosanski jako dobro!', 'You speak Bosnian very well!'],
    ['Sarah', 'Hvala, učim već dvije godine. Ali još ne razumijem sve.', 'Thank you, I have been learning for two years already. But I still do not understand everything.'],
    ['Edin', 'Nema problema. Ja sam Edin, radim u kancelariji pored.', 'No problem. I am Edin, I work in the office next door.'],
    ['Sarah', 'Drago mi je. Šta radite ovdje?', 'Nice to meet you. What do you do here?'],
    ['Edin', 'Pišem tekstove i čitam pisma. A popodne pijem kahvu!', 'I write texts and read letters. And in the afternoon I drink coffee!'],
    ['Sarah', 'To je dobar posao!', 'That is a good job!'],
  ], q: [['Where is Sarah from?', ['England', 'Bosnia', 'America']], ['How long has Sarah been learning Bosnian?', ['Two years', 'One year', 'Ten years']], ['Where does Edin work?', ['In the office next door', 'In a bank', 'In a hospital']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Adjectives agree</h3>
    <p>An adjective takes the gender of its noun: <b>crven</b> auto, <b>crvena</b> jakna, <b>crveno</b> jaje. In the plural: <b>crveni</b> (masculine), <b>crvene</b> (feminine), <b>crvena</b> (neuter).</p>
    <h3>This one</h3>
    <p><b>ovaj, ova, ovo</b> = this; <b>taj, ta, to</b> = that. Plural: <b>ovi, ove, ova</b>. <b>Ove cipele</b> = these shoes.</p>
    <h3>I need</h3>
    <p><b>Treba mi…</b> (“… is needed to me”): <b>Treba mi jakna.</b> For plural things: <b>Trebaju mi cipele.</b></p>
    <h3>How much?</h3>
    <p><b>Koliko košta?</b> for one thing, <b>Koliko koštaju?</b> for several. <b>Preskupo je</b> = it is too expensive.</p>`, [
    L('Colours', [
      ['crven', 'red'],
      ['plav', 'blue / blond', 'blue', 'blond'],
      ['zelen', 'green'],
      ['bijel', 'white'],
      ['crn', 'black'],
      ['žut', 'yellow'],
    ], [
      ['Moja omiljena boja je zelena.', 'My favourite colour is green.'],
      ['Imate li ovo u crvenoj boji?', 'Do you have this in red?', '~Imate li ovo u crvenom?'],
      ['Nebo je plavo, a trava je zelena.', 'The sky is blue and the grass is green.', 'The sky is blue, and the grass is green.', '~Nebo je plavo, a trava zelena.'],
      ['Volim bijelu kuću s crvenim krovom.', 'I love the white house with the red roof.', 'I like the white house with the red roof.'],
      ['Banane su žute.', 'Bananas are yellow.', 'The bananas are yellow.'],
      ['Moja mačka je crna.', 'My cat is black.', '~Mačka mi je crna.'],
    ]),
    L('Clothes', [
      ['košulja', 'shirt'],
      ['haljina', 'dress'],
      ['jakna', 'jacket'],
      ['cipele', 'shoes'],
      ['majica', 'T-shirt', 't-shirt', 'tee shirt'],
      ['hlače', 'trousers / pants', 'trousers', 'pants'],
    ], [
      ['Ova haljina je jako lijepa.', 'This dress is very beautiful.', 'This dress is very pretty.', 'This dress is really nice.', 'This dress is very nice.', 'This dress is really beautiful.'],
      ['Treba mi nova jakna.', 'I need a new jacket.'],
      ['Mogu li probati ovu košulju?', 'Can I try on this shirt?', 'Can I try this shirt on?', 'May I try on this shirt?', 'May I try this shirt on?'],
      ['Ove cipele su mi male.', 'These shoes are too small for me.', 'These shoes are small for me.', 'These shoes are too small.'],
      ['On nosi crnu majicu i plave hlače.', 'He is wearing a black T-shirt and blue trousers.', 'He wears a black T-shirt and blue trousers.', 'He is wearing a black T-shirt and blue pants.', 'He wears a black T-shirt and blue pants.'],
    ]),
    L('Prices', [
      ['skup', 'expensive'],
      ['jeftin', 'cheap'],
      ['novac', 'money'],
      ['platiti', 'to pay'],
      ['kartica', 'card'],
      ['popust', 'discount'],
    ], [
      ['To je preskupo.', 'That is too expensive.', 'It is too expensive.', 'This is too expensive.'],
      ['Ova jakna je jeftina.', 'This jacket is cheap.'],
      ['Mogu li platiti karticom?', 'Can I pay by card?', 'Can I pay with a card?', 'May I pay by card?', 'Can I pay with card?'],
      ['Nemam dovoljno novca.', 'I do not have enough money.', 'I have not got enough money.', "I don't have enough money."],
      ['Ima li popusta?', 'Is there a discount?', 'Is there any discount?', 'Are there any discounts?', '~Imate li popust?'],
      ['Haljina košta sto maraka, a cipele pedeset.', 'The dress costs a hundred marks and the shoes fifty.', 'The dress costs one hundred marks and the shoes fifty.', 'The dress is a hundred marks and the shoes are fifty.', 'The dress costs a hundred marks, and the shoes cost fifty.'],
    ]),
  ], { title: 'Nova jakna', lines: [
    ['Prodavačica', 'Dobar dan, izvolite?', 'Good afternoon, can I help you?'],
    ['Mirza', 'Treba mi topla jakna za zimu.', 'I need a warm jacket for the winter.'],
    ['Prodavačica', 'Imamo crne, plave i zelene. Koji ste broj?', 'We have black, blue and green ones. What size are you?'],
    ['Mirza', 'Pedeset. Mogu li probati plavu?', 'Fifty. Can I try the blue one?'],
    ['Prodavačica', 'Naravno. Kako vam stoji?', 'Of course. How does it fit?'],
    ['Mirza', 'Odlično! Koliko košta?', 'Great! How much is it?'],
    ['Prodavačica', 'Sto dvadeset maraka, ali danas ima deset posto popusta.', 'One hundred and twenty marks, but today there is ten per cent off.'],
  ], q: [['What does Mirza need?', ['A warm jacket', 'New shoes', 'A shirt']], ['Which colour does he try?', ['Blue', 'Black', 'Green']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>In the room: the locative</h3>
    <p>After <b>u</b> and <b>na</b> for “where”, masculine and neuter nouns end in <b>-u</b> and feminine nouns in <b>-i</b>: <b>u stanu, u kupatilu, u kuhinji, na krevetu</b>.</p>
    <h3>Doing it to yourself: se</h3>
    <p>Many daily verbs take <b>se</b>: <b>tuširam se</b> (I shower), <b>oblačim se</b> (I get dressed), <b>budim se</b> (I wake up). <b>Se</b> comes second in the sentence: <b>Ujutro se tuširam.</b></p>
    <h3>Telling the time</h3>
    <p><b>Koliko je sati?</b> What time is it? <b>Jedan sat, dva sata, pet sati.</b> “At eight” is <b>u osam</b>. Careful: <b>pola devet</b> is half past eight, “half to nine”.</p>`, [
    L('At home', [
      ['kuća', 'house / home', 'house', 'home'],
      ['stan', 'flat / apartment', 'flat', 'apartment'],
      ['soba', 'room'],
      ['kuhinja', 'kitchen'],
      ['kupatilo', 'bathroom'],
      ['krevet', 'bed'],
    ], [
      ['Živimo u malom stanu.', 'We live in a small flat.', 'We live in a small apartment.'],
      ['Moja kuća ima tri sobe.', 'My house has three rooms.'],
      ['Nana je u kuhinji.', 'Grandma is in the kitchen.', 'Grandmother is in the kitchen.', 'My grandmother is in the kitchen.'],
      ['Gdje je kupatilo?', 'Where is the bathroom?'],
      ['Mačka spava na krevetu.', 'The cat is sleeping on the bed.', 'The cat sleeps on the bed.'],
      ['Iz moje sobe se vidi Miljacka.', 'You can see the Miljacka from my room.', 'The Miljacka can be seen from my room.', 'From my room you can see the Miljacka.'],
    ]),
    L('My day', [
      ['ustajati', 'to get up'],
      ['doručak', 'breakfast'],
      ['ručak', 'lunch'],
      ['večera', 'dinner / supper', 'dinner', 'supper'],
      ['tuširati se', 'to shower', 'to take a shower', 'to have a shower'],
      ['kući', '(to / at) home', 'home', 'at home'],
    ], [
      ['Ustajem u sedam.', 'I get up at seven.', "I get up at seven o'clock."],
      ['Za doručak pijem kahvu.', 'I drink coffee for breakfast.', 'For breakfast I drink coffee.', 'I have coffee for breakfast.'],
      ['Ručak je u dva.', 'Lunch is at two.', "Lunch is at two o'clock."],
      ['Ujutro se tuširam.', 'I shower in the morning.', 'I take a shower in the morning.', 'I have a shower in the morning.', 'In the morning I shower.', '~Tuširam se ujutro.'],
      ['Navečer idem kući.', 'In the evening I go home.', 'I go home in the evening.', '=Idem kući navečer.'],
      ['Večera je gotova!', 'Dinner is ready!', 'Supper is ready!'],
    ]),
    L('Telling the time', [
      ['sat', 'hour / clock / watch', 'hour', 'clock', 'watch', "o'clock"],
      ['pola', 'half'],
      ['četvrt', 'quarter'],
      ['podne', 'noon / midday', 'noon', 'midday'],
      ['kasno', 'late'],
      ['rano', 'early'],
    ], [
      ['Koliko je sati?', 'What time is it?', 'What is the time?'],
      ['Sada je pola devet.', 'It is half past eight now.', 'It is now half past eight.', 'It is eight thirty now.', 'Now it is half past eight.'],
      ['Dođi u podne.', 'Come at noon.', 'Come at midday.'],
      ['Već je kasno.', 'It is already late.', 'It is late already.'],
      ['Sastanak je u četvrt do tri.', 'The meeting is at a quarter to three.', 'The meeting is at quarter to three.'],
      ['Ustajem rano, u šest sati.', 'I get up early, at six.', "I get up early, at six o'clock."],
    ]),
  ], { title: 'Jutro u Tuzli', lines: [
    ['Mama', 'Haris, ustaj! Već je sedam sati.', 'Haris, get up! It is already seven o\'clock.'],
    ['Haris', 'Još pet minuta, mama…', 'Five more minutes, Mum…'],
    ['Mama', 'Ne! Autobus je u pola osam.', 'No! The bus is at half past seven.'],
    ['Haris', 'Dobro, dobro. Idem se tuširati.', 'All right, all right. I am going to have a shower.'],
    ['Mama', 'Doručak je na stolu: hljeb, sir i čaj.', 'Breakfast is on the table: bread, cheese and tea.'],
    ['Haris', 'Hvala! Gdje je moja jakna?', 'Thanks! Where is my jacket?'],
    ['Mama', 'U tvojoj sobi, na krevetu. Kao i uvijek.', 'In your room, on the bed. As always.'],
  ], q: [['What time is the bus?', ['Half past seven', 'Seven o\'clock', 'Eight o\'clock']], ['What is for breakfast?', ['Bread, cheese and tea', 'Eggs and coffee', 'Burek and juice']], ['Where is the jacket?', ['On the bed', 'In the kitchen', 'In the bathroom']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>The weather</h3>
    <p><b>Kakvo je vrijeme?</b> What is the weather like? Weather sentences need no “it”: <b>Toplo je. Hladno je. Pada kiša. Pada snijeg.</b></p>
    <h3>I am cold</h3>
    <p>Bosnian says “it is cold to me”: <b>Hladno mi je. Toplo mi je.</b> With <b>ti</b>: <b>Je li ti hladno?</b></p>
    <h3>Seasons</h3>
    <p><b>u proljeće</b> (in spring), <b>ljeti</b> (in summer), <b>na jesen</b> (in autumn), <b>zimi</b> (in winter).</p>
    <h3>Likes</h3>
    <p><b>Volim</b> + infinitive: <b>Volim plivati.</b> <b>Igrati</b> is for games and sports: <b>igrati fudbal, igrati karte</b>.</p>`, [
    L('Weather', [
      ['vrijeme', 'weather / time', 'weather', 'time'],
      ['sunce', 'sun'],
      ['kiša', 'rain'],
      ['snijeg', 'snow'],
      ['toplo', 'warm / warmly', 'warm', 'warmly'],
      ['hladno', 'cold / coldly', 'cold', 'coldly'],
    ], [
      ['Kakvo je vrijeme danas?', 'What is the weather like today?', 'How is the weather today?', '~Kakvo je danas vrijeme?'],
      ['Pada kiša.', 'It is raining.', 'It rains.'],
      ['Danas je toplo i sunčano.', 'It is warm and sunny today.', 'Today it is warm and sunny.'],
      ['Hladno mi je.', 'I am cold.', 'I feel cold.'],
      ['Na Bjelašnici ima puno snijega.', 'There is a lot of snow on Bjelašnica.', 'There is lots of snow on Bjelašnica.', 'There is a lot of snow on Bjelasnica.', 'There is lots of snow on Bjelasnica.'],
      ['Sunce sija.', 'The sun is shining.', 'The sun shines.'],
    ]),
    L('Seasons', [
      ['proljeće', 'spring'],
      ['ljeto', 'summer'],
      ['jesen', 'autumn / fall', 'autumn', 'fall'],
      ['zima', 'winter'],
      ['mjesec', 'month / moon', 'month', 'moon'],
      ['godišnje doba', 'season'],
    ], [
      ['Ljeti idemo na more.', 'In summer we go to the seaside.', 'In summer we go to the sea.', 'In the summer we go to the seaside.', 'In the summer we go to the sea.', 'We go to the seaside in summer.'],
      ['Zima u Sarajevu je hladna.', 'Winter in Sarajevo is cold.', 'The winter in Sarajevo is cold.', 'Winters in Sarajevo are cold.'],
      ['U proljeće sve cvjeta.', 'In spring everything blooms.', 'Everything blooms in spring.', 'In spring everything is in bloom.', 'In the spring everything blooms.'],
      ['Moje omiljeno godišnje doba je jesen.', 'My favourite season is autumn.', 'My favourite season is fall.'],
      ['Godina ima dvanaest mjeseci.', 'A year has twelve months.', 'There are twelve months in a year.'],
    ]),
    L('Hobbies', [
      ['volim', '(I) love / (I) like', 'I love', 'I like'],
      ['igrati', 'to play'],
      ['plivati', 'to swim'],
      ['pjevati', 'to sing'],
      ['fudbal', 'football / soccer', 'football', 'soccer'],
      ['planinariti', 'to hike / to go hiking', 'to hike', 'to go hiking'],
    ], [
      ['Volim plivati.', 'I like swimming.', 'I love swimming.', 'I like to swim.', 'I love to swim.'],
      ['Dječaci igraju fudbal.', 'The boys are playing football.', 'The boys play football.', 'The boys are playing soccer.', 'The boys play soccer.'],
      ['Vikendom planinarimo.', 'At weekends we go hiking.', 'On weekends we go hiking.', 'We go hiking at the weekend.', 'We hike at weekends.', 'We go hiking on weekends.', 'We go hiking at weekends.'],
      ['Ona lijepo pjeva.', 'She sings beautifully.', 'She sings nicely.', 'She sings well.'],
      ['Šta radiš u slobodno vrijeme?', 'What do you do in your free time?', 'What do you do in your spare time?', '~Šta radite u slobodno vrijeme?'],
      ['Igramo karte s djedom.', 'We play cards with Grandpa.', 'We play cards with our grandfather.', 'We play cards with grandfather.', 'We are playing cards with Grandpa.', 'We play cards with our grandpa.'],
    ]),
  ], { title: 'Vikend na Bjelašnici', lines: [
    ['Amina', 'Kakvo je vrijeme gore na Bjelašnici?', 'What is the weather like up on Bjelašnica?'],
    ['Damir', 'Hladno je, ali sunce sija. Ima puno snijega.', 'It is cold, but the sun is shining. There is lots of snow.'],
    ['Amina', 'Super! Da li skijaš?', 'Great! Do you ski?'],
    ['Damir', 'Malo. Više volim planinariti i piti čaj u kolibi.', 'A little. I prefer hiking and drinking tea in a hut.'],
    ['Amina', 'Ja volim zimu. A ti?', 'I love winter. And you?'],
    ['Damir', 'Ja više volim ljeto i more.', 'I prefer summer and the sea.'],
    ['Amina', 'Onda dođi u subotu, idemo skijati!', 'Then come on Saturday, we are going skiing!'],
  ], q: [['What is the weather like on Bjelašnica?', ['Cold and sunny', 'Warm and rainy', 'Windy and dark']], ['What does Damir prefer?', ['Summer and the sea', 'Winter and skiing', 'Spring']], ['When are they going skiing?', ['On Saturday', 'On Sunday', 'Tomorrow']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The past: bio sam, bila sam</h3>
    <p>The past is made with <b>sam, si, je…</b> and a form ending in <b>-o</b> (man), <b>-la</b> (woman) or <b>-li</b> (plural): <b>radio sam</b> (a man), <b>radila sam</b> (a woman), <b>radili smo</b> (we). From <b>biti</b>: <b>bio, bila, bili</b>.</p>
    <h3>Little words go second</h3>
    <p><b>sam, si, je, smo, ste, su</b> and <b>ću, se, mi</b> like to stand second: <b>Jučer sam bio u Mostaru.</b> <b>Bio sam u Mostaru.</b></p>
    <h3>The future: ću</h3>
    <p><b>ću, ćeš, će, ćemo, ćete, će</b> + infinitive: <b>Ja ću raditi.</b> When the verb comes first, it loses its final <b>-i</b> and is written apart: <b>Radit ću.</b></p>
    <h3>Time words</h3>
    <p><b>jučer</b> yesterday, <b>danas</b> today, <b>sutra</b> tomorrow, <b>prošle sedmice</b> last week, <b>sljedeće godine</b> next year.</p>`, [
    L('Yesterday', [
      ['jučer', 'yesterday'],
      ['bio', 'was (man)', 'was', 'been'],
      ['bila', 'was (woman)', 'was', 'been'],
      ['prošli', 'last / previous', 'last', 'previous'],
      ['vidjeti', 'to see'],
      ['sedmica', 'week'],
    ], [
      ['Jučer sam bio u Mostaru.', 'Yesterday I was in Mostar.', 'I was in Mostar yesterday.', '~Jučer sam bila u Mostaru.', '=Bio sam jučer u Mostaru.'],
      ['Gdje si bila prošle sedmice?', 'Where were you last week?', '~Gdje si bio prošle sedmice?'],
      ['Vidjeli smo Stari most.', 'We saw the Old Bridge.', 'We have seen the Old Bridge.'],
      ['Šta si radio jučer?', 'What did you do yesterday?', 'What were you doing yesterday?', '~Šta si radila jučer?', '=Šta si jučer radio?'],
      ['Prošli mjesec je bio hladan.', 'Last month was cold.'],
      ['Ona je jučer bila kod kuće.', 'She was at home yesterday.', 'Yesterday she was at home.'],
    ]),
    L('Plans', [
      ['sutra', 'tomorrow'],
      ['sljedeći', 'next / following', 'next', 'following'],
      ['plan', 'plan'],
      ['odmor', 'holiday / rest / break', 'holiday', 'rest', 'break', 'vacation'],
      ['posjetiti', 'to visit'],
      ['vikend', 'weekend'],
    ], [
      ['Sutra ću raditi.', 'Tomorrow I will work.', 'I will work tomorrow.', 'I am working tomorrow.', '~Sutra radim.'],
      ['Sljedeće sedmice idemo na odmor.', 'Next week we are going on holiday.', 'We are going on holiday next week.', 'Next week we are going on vacation.', 'We are going on vacation next week.', 'Next week we go on holiday.'],
      ['Koji su tvoji planovi za vikend?', 'What are your plans for the weekend?', 'What are your weekend plans?'],
      ['Posjetit ću nanu u Bihaću.', 'I will visit my grandmother in Bihać.', 'I will visit grandma in Bihać.', 'I will visit my grandma in Bihac.', 'I am going to visit my grandmother in Bihać.', 'I will visit my grandmother in Bihac.', '~Ja ću posjetiti nanu u Bihaću.'],
      ['Šta ćeš raditi sutra?', 'What will you do tomorrow?', 'What are you doing tomorrow?', 'What are you going to do tomorrow?', '=Šta ćeš sutra raditi?'],
    ]),
    L('Travel', [
      ['putovati', 'to travel'],
      ['more', 'sea / seaside', 'sea', 'seaside'],
      ['kofer', 'suitcase'],
      ['karta', 'ticket / map / card (playing)', 'ticket', 'map'],
      ['aerodrom', 'airport'],
      ['avion', 'plane / aeroplane', 'plane', 'aeroplane', 'airplane'],
    ], [
      ['Volim putovati.', 'I love travelling.', 'I like travelling.', 'I like to travel.', 'I love to travel.'],
      ['Ljeti putujemo na more u Neum.', 'In summer we travel to the sea at Neum.', 'In summer we go to the seaside at Neum.', 'In the summer we travel to the sea in Neum.', 'In summer we travel to the seaside in Neum.'],
      ['Moj kofer je pretežak.', 'My suitcase is too heavy.'],
      ['Imaš li kartu?', 'Do you have a ticket?', 'Have you got a ticket?', 'Do you have the ticket?', '~Da li imaš kartu?'],
      ['Aerodrom je daleko od grada.', 'The airport is far from the city.', 'The airport is far from town.', 'The airport is far from the town.'],
      ['Letimo avionom za Istanbul.', 'We are flying to Istanbul.', 'We are flying to Istanbul by plane.', 'We fly to Istanbul by plane.', 'We are taking a plane to Istanbul.'],
    ]),
  ], { title: 'Planovi za ljeto', lines: [
    ['Belma', 'Gdje si bio prošle sedmice? Nisam te vidjela.', 'Where were you last week? I did not see you.'],
    ['Kenan', 'Bio sam u Mostaru kod djeda.', 'I was in Mostar at my grandfather\'s.'],
    ['Belma', 'Je li bilo toplo?', 'Was it warm?'],
    ['Kenan', 'Jako! Svaki dan smo plivali u Neretvi.', 'Very! We swam in the Neretva every day.'],
    ['Belma', 'A šta ćeš raditi ovo ljeto?', 'And what will you do this summer?'],
    ['Kenan', 'Putovat ću na more, u Neum. A ti?', 'I will travel to the sea, to Neum. And you?'],
    ['Belma', 'Ja ću letjeti u Istanbul. Već imam kartu!', 'I will fly to Istanbul. I already have a ticket!'],
    ['Kenan', 'Super! Sretan put!', 'Great! Have a good trip!'],
  ], q: [['Where was Kenan last week?', ['In Mostar', 'In Neum', 'In Istanbul']], ['Where did they swim?', ['In the Neretva', 'In the sea', 'In a pool']], ['Where is Belma going this summer?', ['Istanbul', 'Neum', 'Mostar']]] }),
);

Object.assign(C.gloss, {
  'amra': 'Amra (name)', 'dobar': 'good', 'dan': 'day', 'gospodine': 'sir / Mr (addressing)', 'hodžiću': 'Hodžić (surname, addressing)',
  'laku': 'easy / light (laku noć = good night)', 'noć': 'night', 'mama': 'mum', 'kako': 'how', 'dobro': 'well / good', 'zovem': '(I) call (zovem se = my name is)',
  'se': 'oneself (zovem se = I am called)', 'emir': 'Emir (name)', 'zoveš': '(you) call (kako se zoveš = what is your name)', 'lejla': 'Lejla (name)', 'a': 'and / but / while',
  'haris': 'Haris (name)', 'jesi': 'are (you)', 'li': '(question word)', 'adnan': 'Adnan (name)', 'drago': 'glad (drago mi je = nice to meet you)', 'mi': 'we / to me',
  'je': 'is / (he, she, it) is', 'selma': 'Selma (name)', 'moja': 'my', 'sarajeva': 'Sarajevo', 'ona': 'she', 'engleske': 'England', 'on': 'he', 'mostara': 'Mostar (city)',
  'smo': '(we) are', 'bosne': 'Bosnia', 'i': 'and / also', 'hercegovine': 'Herzegovina', 'tuzla': 'Tuzla (city)', 'zove': '(he, she) calls (se zove = is called)',
  'mirsada': 'Mirsada (name)', 'brata': 'brother', 'sestru': 'sister', 'zenice': 'Zenica (city)', 'imaš': '(you) have', 'braću': 'brothers', 'sestre': 'sisters / sister',
  'ovo': 'this', 'moj': 'my', 'su': '(they) are', 'u': 'in / at / into', 'bašti': 'garden', 'dvoje': 'two (children, mixed group)', 'djece': 'children',
  'njen': 'her', 'doktor': 'doctor', 'ova': 'this', 'tetka': 'aunt', 'školi': 'school', 'velika': 'big', 'nemam': '(I) do not have', 'ali': 'but',
  'veseo': 'cheerful', 'visoka': 'tall', 'mlada': 'young', 'lijepa': 'beautiful / pretty', 'ima': 'has / there is', 'plave': 'blue', 'oči': 'eyes', 'smeđu': 'brown',
  'kosu': 'hair', 'pijem': '(I) drink', 'vodu': 'water', 'hoćemo': 'shall we / (we) want', 'na': 'on / at / to', 'kahvu': 'coffee', 'pije': '(he, she) drinks',
  'bez': 'without', 'šećera': 'sugar', 'od': 'of / from', 'jabuke': 'apple', 'piju': '(they) drink', 'šta': 'what', 'piješ': '(you) drink', 'jedem': '(I) eat',
  'sarajevu': 'Sarajevo', 'samo': 'only / just', 's': 'with', 'mesom': 'meat', 'ne': 'not / no', 'za': 'for', 'jedemo': '(we) eat', 'jaja': 'eggs',
  'ćevapi': 'ćevapi (grilled meat rolls)', 'jako': 'very / strongly', 'dobri': 'good', 'gladan': 'hungry', 'vas': 'you (polite, plural)', 'htio': 'wanted (htio bih = I would like)',
  'bih': 'would (htio bih = I would like)', 'ćevape': 'ćevapi (grilled meat rolls)', 'salatu': 'salad', 'vaša': 'your (polite)', 'ukusno': 'tasty', 'platit': 'pay (platit ću = I will pay)',
  'ću': '(I) will', 'jednog': 'one', 'dvije': 'two (feminine)', 'kahve': 'coffees', 'kenan': 'Kenan (name)', 'godine': 'years / year', 'parku': 'park',
  'minuta': 'minutes', 'danas': 'today', 'srijedu': 'Wednesday', 'radim': '(I) work', 'do': 'until / to / by', 'idemo': "(we) go / let's go", 'mostar': 'Mostar (city)',
  'koji': 'which / what', 'košta': '(it) costs', 'maraka': 'marks (money)', 'ovoj': 'this', 'ulici': 'street', 'idem': '(I) go', 'pijacu': 'market', 'ovdje': 'here',
  'trgu': 'square', 'džamija': 'mosque', 'izvinite': 'excuse me / sorry', 'idite': 'go! (polite)', 'pa': 'then / so', 'sasvim': 'quite / completely',
  'tramvajem': 'by tram', 'tuzlu': 'Tuzla (city)', 'kasni': 'is late', 'spor': 'slow', 'nije': 'is not', 'autobuska': 'bus (adjective)', 'banci': 'bank',
  'radiš': '(you) work / do', 'čitam': '(I) read', 'knjigu': 'book', 'piše': '(he, she) writes', 'pismo': 'letter', 'nani': 'grandmother', 'slušamo': '(we) listen',
  'muziku': 'music', 'gledamo': '(we) watch', 'film': 'film / movie', 'beba': 'baby', 'spava': '(he, she) sleeps', 'govoriš': '(you) speak', 'govorim': '(I) speak',
  'razumijem': '(I) understand', 'znači': 'means', 'riječ': 'word', 'težak': 'difficult / heavy', 'možete': '(you) can', 'polako': 'slowly', 'učim': '(I) learn / study',
  'medicinu': 'medicine', 'nastavnica': 'teacher (woman)', 'njegov': 'his', 'zanimljiv': 'interesting', 'trećem': 'third', 'spratu': 'floor (storey)',
  'radi': '(he, she) works', 'bolnici': 'hospital', 'omiljena': 'favourite', 'boja': 'colour', 'zelena': 'green', 'imate': '(you) have', 'crvenoj': 'red',
  'boji': 'colour', 'nebo': 'sky', 'plavo': 'blue', 'trava': 'grass', 'bijelu': 'white', 'kuću': 'house', 'crvenim': 'red', 'krovom': 'roof', 'banane': 'bananas',
  'žute': 'yellow', 'mačka': 'cat', 'crna': 'black', 'treba': 'is needed (treba mi = I need)', 'nova': 'new', 'mogu': '(I) can', 'probati': 'to try (on)',
  'ovu': 'this', 'košulju': 'shirt', 'ove': 'these', 'male': 'small', 'nosi': '(he, she) wears / carries', 'crnu': 'black', 'majicu': 'T-shirt', 'to': 'that / it / this',
  'preskupo': 'too expensive', 'jeftina': 'cheap', 'karticom': 'by card', 'dovoljno': 'enough', 'novca': 'money', 'popusta': 'discount', 'živimo': '(we) live',
  'malom': 'small', 'stanu': 'flat / apartment', 'sobe': 'rooms', 'kuhinji': 'kitchen', 'krevetu': 'bed', 'moje': 'my', 'vidi': 'sees (se vidi = can be seen)',
  'miljacka': 'the Miljacka (river in Sarajevo)', 'ustajem': '(I) get up', 'sedam': 'seven', 'ujutro': 'in the morning', 'tuširam': '(I) shower (tuširam se)',
  'navečer': 'in the evening', 'gotova': 'ready / done', 'sati': "hours / o'clock", 'sada': 'now', 'devet': 'nine', 'dođi': 'come!', 'već': 'already',
  'sastanak': 'meeting', 'šest': 'six', 'kakvo': 'what kind of / what … like', 'pada': 'falls (pada kiša = it is raining)', 'sunčano': 'sunny',
  'bjelašnici': 'Bjelašnica (mountain)', 'puno': 'a lot / lots', 'snijega': 'snow', 'sija': 'shines', 'ljeti': 'in summer', 'hladna': 'cold', 'sve': 'everything / all',
  'cvjeta': 'blooms', 'omiljeno': 'favourite', 'godišnje': 'yearly (godišnje doba = season)', 'doba': 'time / age (godišnje doba = season)', 'dvanaest': 'twelve',
  'mjeseci': 'months', 'dječaci': 'boys', 'igraju': '(they) play', 'vikendom': 'at weekends', 'planinarimo': '(we) hike', 'lijepo': 'beautifully / nicely',
  'pjeva': '(he, she) sings', 'slobodno': 'free', 'igramo': '(we) play', 'karte': 'cards', 'djedom': 'grandfather', 'mostaru': 'Mostar (city)', 'prošle': 'last',
  'sedmice': 'week', 'vidjeli': 'saw / seen', 'stari': 'old', 'most': 'bridge', 'radio': 'worked / did (man)', 'hladan': 'cold', 'kod': 'at / by (kod kuće = at home)',
  'kuće': 'house / home', 'sljedeće': 'next', 'tvoji': 'your', 'planovi': 'plans', 'posjetit': 'visit (posjetit ću = I will visit)', 'nanu': 'grandmother',
  'bihaću': 'Bihać (city)', 'ćeš': '(you) will', 'putujemo': '(we) travel', 'neum': 'Neum (seaside town)', 'pretežak': 'too heavy', 'kartu': 'ticket',
  'grada': 'city / town', 'letimo': '(we) fly', 'avionom': 'by plane', 'istanbul': 'Istanbul',
});
})();
