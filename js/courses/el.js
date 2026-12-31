// OpenFluent: Greek course (CEFR A1 to C2). This file holds the course header and units 1–10 (A1).
// Modern Greek, monotonic spelling. Greek questions end with ; (the normal semicolon).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Greek word order', '~other correct Greek sentence']
// Story:    { title, lines: [[speaker, Greek, English]], q: [[question, [right answer, wrong, wrong]]] }
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.el = {
  id: 'el',
  name: 'Greek',
  native: 'Ελληνικά',
  color: '#0e7490',
  tts: ['el-GR', 'el'],
  script: 'grk',
  keys: 'α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ ς τ υ φ χ ψ ω ά έ ή ί ό ύ ώ ϊ ϋ ΐ'.split(' '),
  units: [],
  gloss: {},
  // [capital letter, sound, how to say it, example word, meaning]
  letters: [
    ['Α', 'a', 'a in father', 'αλάτι', 'salt'],
    ['Β', 'v', 'v in van', 'βιβλίο', 'book'],
    ['Γ', 'g', 'a soft g made at the back of the throat; y in yes before an e or ee sound', 'γάλα', 'milk'],
    ['Δ', 'd', 'th in this', 'δέντρο', 'tree'],
    ['Ε', 'e', 'e in met', 'ελιά', 'olive'],
    ['Ζ', 'z', 'z in zoo', 'ζάχαρη', 'sugar'],
    ['Η', 'i', 'ee in see', 'ήλιος', 'sun'],
    ['Θ', 'th', 'th in think', 'θάλασσα', 'sea'],
    ['Ι', 'i', 'ee in see', 'ιστορία', 'history / story'],
    ['Κ', 'k', 'k in sky', 'καφές', 'coffee'],
    ['Λ', 'l', 'l in let', 'λεμόνι', 'lemon'],
    ['Μ', 'm', 'm in map', 'μήλο', 'apple'],
    ['Ν', 'n', 'n in no', 'νερό', 'water'],
    ['Ξ', 'x', 'x in box', 'ξύλο', 'wood'],
    ['Ο', 'o', 'o in hot', 'όνομα', 'name'],
    ['Π', 'p', 'p in spy', 'πόλη', 'city'],
    ['Ρ', 'r', 'a lightly rolled r', 'ρύζι', 'rice'],
    ['Σ', 's', 's in sun; written ς at the end of a word', 'σπίτι', 'house'],
    ['Τ', 't', 't in stop', 'τυρί', 'cheese'],
    ['Υ', 'i', 'ee in see', 'ύπνος', 'sleep'],
    ['Φ', 'f', 'f in fun', 'φίλος', 'friend'],
    ['Χ', 'ch', 'ch in Scottish loch; softer before an e or ee sound', 'χέρι', 'hand'],
    ['Ψ', 'ps', 'ps in lips', 'ψωμί', 'bread'],
    ['Ω', 'o', 'o in hot, the same sound as ο', 'ώρα', 'hour'],
    ['ΟΥ', 'ou', 'oo in food', 'ουρανός', 'sky'],
    ['ΑΙ', 'e', 'e in met, the same sound as ε', 'και', 'and'],
    ['ΕΙ', 'i', 'ee in see; οι and υι sound the same', 'είκοσι', 'twenty'],
    ['ΑΥ', 'av / af', 'av before a vowel or a soft sound; af before κ π τ θ χ φ σ ξ ψ', 'αύριο', 'tomorrow'],
    ['ΕΥ', 'ev / ef', 'ev before a vowel or a soft sound; ef before κ π τ θ χ φ σ ξ ψ', 'ευχαριστώ', 'thank you'],
    ['ΜΠ', 'b', 'b at the start of a word; mb inside a word', 'μπύρα', 'beer'],
    ['ΝΤ', 'd', 'd at the start of a word; nd inside a word', 'ντομάτα', 'tomato'],
    ['ΓΚ', 'g', 'g in go; often ng inside a word', 'γκαράζ', 'garage'],
    ['ΓΓ', 'ng', 'ng in finger', 'Αγγλία', 'England'],
    ['ΤΣ', 'ts', 'ts in cats', 'τσάι', 'tea'],
    ['ΤΖ', 'tz', 'ds in kids', 'τζάμι', 'window pane'],
  ],
  lat: {
    α: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', ο: 'o', π: 'p', ρ: 'r',
    σ: 's', ς: 's', τ: 't', υ: 'i', φ: 'f', χ: 'ch', ψ: 'ps', ω: 'o',
    'ου': 'ou', 'ού': 'ou', 'αι': 'e', 'αί': 'e', 'ει': 'i', 'εί': 'i', 'οι': 'i', 'οί': 'i', 'υι': 'i', 'υί': 'i',
    'μπ': 'b', 'ντ': 'd', 'γκ': 'g', 'γγ': 'ng', 'γχ': 'nch', 'γξ': 'nx', 'τσ': 'ts', 'τζ': 'tz',
    'αυ': 'av', 'αύ': 'av', 'ευ': 'ev', 'εύ': 'ev',
    'αυκ': 'afk', 'αυπ': 'afp', 'αυτ': 'aft', 'αυθ': 'afth', 'αυχ': 'afch', 'αυφ': 'aff', 'αυσ': 'afs', 'αυξ': 'afx', 'αυψ': 'afps',
    'αύκ': 'afk', 'αύπ': 'afp', 'αύτ': 'aft', 'αύθ': 'afth', 'αύχ': 'afch', 'αύφ': 'aff', 'αύσ': 'afs', 'αύξ': 'afx', 'αύψ': 'afps',
    'ευκ': 'efk', 'ευπ': 'efp', 'ευτ': 'eft', 'ευθ': 'efth', 'ευχ': 'efch', 'ευφ': 'eff', 'ευσ': 'efs', 'ευξ': 'efx', 'ευψ': 'efps',
    'εύκ': 'efk', 'εύπ': 'efp', 'εύτ': 'eft', 'εύθ': 'efth', 'εύχ': 'efch', 'εύφ': 'eff', 'εύσ': 'efs', 'εύξ': 'efx', 'εύψ': 'efps',
  },
  alphabetIntro: 'Twenty-four letters, some shaped like Latin ones but read differently (Η is ee, Ρ is r, Χ is a throaty h), plus a few letter pairs with a sound of their own.',
  letterRules: `<h3>The stress mark</h3>
    <p>Every word of two or more syllables carries one accent mark on the stressed vowel: <b>καλημέρα</b>, <b>ευχαριστώ</b>. Stress can change the meaning: <b>πότε</b> = when, <b>ποτέ</b> = never.</p>
    <h3>Five vowel sounds, many spellings</h3>
    <p>The sound “ee” is written <b>ι, η, υ, ει, οι</b>; “o” is <b>ο</b> or <b>ω</b>; “e” is <b>ε</b> or <b>αι</b>. Reading is easy; spelling takes practice.</p>
    <h3>Two dots</h3>
    <p>Two dots split a pair into two sounds: <b>κοροϊδεύω</b> is ko-ro-i-dhé-vo. A stress mark on the first letter does the same: <b>τσάι</b> is tsá-i.</p>
    <h3>Final sigma and the question mark</h3>
    <p>Σ is written <b>σ</b> inside a word and <b>ς</b> at the end: <b>σεισμός</b>. A Greek question ends in <b>;</b>, which looks like a semicolon: <b>Τι κάνεις;</b></p>`,
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'Λεξικό της Κοινής Νεοελληνικής, Ινστιτούτο Νεοελληνικών Σπουδών (Triantafyllides dictionary of Modern Greek)',
    'Holton, Mackridge, Philippaki-Warburton: Greek: A Comprehensive Grammar of the Modern Language',
  ],
};
(() => {
const C = window.OL_COURSES.el;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Reading Greek</h3>
    <p>Greek has its own alphabet of 24 letters. Learn it in the Letters tab. It is read as written, and the stress mark shows which syllable to say louder: <b>καλημέρα</b> (ka-li-MÉ-ra).</p>
    <h3>Hello and goodbye</h3>
    <p><b>Γεια σου</b> is hello and goodbye to one friend; <b>γεια σας</b> is polite or for several people. <b>Καλημέρα</b> is for the morning, <b>καλησπέρα</b> for the evening, and <b>καληνύχτα</b> when you go to bed.</p>
    <h3>Questions</h3>
    <p>A Greek question ends in <b>;</b>, which looks like a semicolon: <b>Τι κάνεις;</b> = How are you? The word order often stays the same as in a statement.</p>
    <h3>Names take the article</h3>
    <p>Greeks say <b>ο Νίκος</b> (the Nikos) and <b>η Μαρία</b> (the Maria). When you speak to someone, the article goes and men's names lose their -ς: <b>Γεια σου, Νίκο!</b></p>`, [
    L('Hello', [
      ['γεια', 'hi / bye', 'hi', 'hello', 'bye'],
      ['καλημέρα', 'good morning', 'good day', 'hello'],
      ['καλησπέρα', 'good evening'],
      ['καληνύχτα', 'good night'],
      ['ευχαριστώ', 'thank you', 'thanks'],
      ['παρακαλώ', "please / you're welcome", 'please', "you're welcome"],
      ['ναι', 'yes'],
      ['όχι', 'no'],
    ], [
      ['Γεια σου, Μαρία!', 'Hi, Maria!', 'Hello, Maria!', 'Bye, Maria!', '~Γεια, Μαρία!'],
      ['Καλημέρα, κύριε Νίκο.', 'Good morning, Mr Nikos.', 'Good morning, Nikos.', 'Hello, Mr Nikos.'],
      ['Καληνύχτα, μαμά.', 'Good night, Mum.', 'Goodnight, Mum.', 'Good night, Mom.'],
      ['Ναι, ευχαριστώ.', 'Yes, thank you.', 'Yes, thanks.'],
      ['Τι κάνεις;', 'How are you?', 'How are you doing?', 'How is it going?', 'How are things?'],
      ['Καλά, ευχαριστώ.', 'I am well, thank you.', 'Well, thank you.', 'Fine, thank you.', 'Fine, thanks.', 'Good, thanks.', 'Good, thank you.', 'I am fine, thank you.', 'I am good, thank you.', 'I am fine, thanks.', '=Ευχαριστώ, καλά.'],
    ]),
    L('Introductions', [
      ['με λένε', 'my name is', 'I am called'],
      ['είμαι', '(I) am', 'I am'],
      ['εγώ', 'I'],
      ['εσύ', 'you (informal)', 'you'],
      ['εσείς', 'you (polite / several people)', 'you'],
      ['αυτός', 'he / this (m.)', 'he'],
      ['αυτή', 'she / this (f.)', 'she'],
      ['χαίρω πολύ', 'nice to meet you', 'pleased to meet you'],
    ], [
      ['Με λένε Νίκο.', 'My name is Nikos.', 'I am called Nikos.', 'I am Nikos.', '~Λέγομαι Νίκος.'],
      ['Πώς σε λένε;', 'What is your name?', 'What are you called?'],
      ['Εγώ είμαι η Ελένη.', 'I am Eleni.', 'My name is Eleni.', '~Είμαι η Ελένη.'],
      ['Εσύ είσαι ο Γιώργος;', 'Are you Giorgos?', 'Are you Yiorgos?', 'Is your name Giorgos?'],
      ['Αυτή είναι η Άννα και αυτός είναι ο Κώστας.', 'This is Anna and this is Kostas.', 'She is Anna and he is Kostas.', 'This is Anna, and this is Kostas.'],
      ['Χαίρω πολύ.', 'Nice to meet you.', 'Pleased to meet you.', 'Very nice to meet you.', 'It is nice to meet you.', '~Χάρηκα.', '~Χάρηκα πολύ.'],
    ]),
    L('Where are you from?', [
      ['από', 'from'],
      ['Ελλάδα', 'Greece'],
      ['Αγγλία', 'England'],
      ['χώρα', 'country'],
      ['πόλη', 'city / town', 'city', 'town'],
      ['πού', 'where'],
      ['επίσης', 'also / too', 'also', 'too', 'as well'],
    ], [
      ['Από πού είσαι;', 'Where are you from?', 'Where do you come from?'],
      ['Είμαι από την Ελλάδα.', 'I am from Greece.', 'I come from Greece.'],
      ['Η Σοφία είναι από την Αγγλία.', 'Sofia is from England.', 'Sophia is from England.', 'Sofia comes from England.'],
      ['Ο Νίκος είναι επίσης από την Αθήνα.', 'Nikos is also from Athens.', 'Nikos is from Athens too.', 'Nikos is from Athens as well.', 'Nikos also comes from Athens.', '~Και ο Νίκος είναι από την Αθήνα.'],
      ['Είμαστε από την Ελλάδα.', 'We are from Greece.', 'We come from Greece.'],
      ['Η Θεσσαλονίκη είναι ωραία πόλη.', 'Thessaloniki is a nice city.', 'Thessaloniki is a beautiful city.', 'Thessaloniki is a lovely city.', 'Thessaloniki is a nice town.', 'Thessaloniki is a pretty city.'],
      ['Η Ελλάδα είναι μικρή χώρα.', 'Greece is a small country.'],
    ]),
  ], { title: 'Στο πάρτι', lines: [
    ['Μαρία', 'Γεια σου! Με λένε Μαρία. Εσένα πώς σε λένε;', 'Hi! My name is Maria. What is your name?'],
    ['Νίκος', 'Γεια σου, Μαρία. Εγώ είμαι ο Νίκος.', 'Hi, Maria. I am Nikos.'],
    ['Μαρία', 'Από πού είσαι, Νίκο;', 'Where are you from, Nikos?'],
    ['Νίκος', 'Είμαι από τη Θεσσαλονίκη. Εσύ;', 'I am from Thessaloniki. And you?'],
    ['Μαρία', 'Εγώ είμαι από την Κρήτη.', 'I am from Crete.'],
    ['Νίκος', 'Α, η Κρήτη έχει πολύ ωραίες παραλίες!', 'Oh, Crete has very nice beaches!'],
    ['Μαρία', 'Και η Θεσσαλονίκη έχει καλό φαγητό. Χαίρω πολύ!', 'And Thessaloniki has good food. Nice to meet you!'],
  ], q: [['Where is Nikos from?', ['Thessaloniki', 'Crete', 'Athens']], ['What does Crete have, says Nikos?', ['Very nice beaches', 'Good food', 'Big cities']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>Three genders, three articles</h3>
    <p>Every noun is masculine, feminine or neuter, and “the” shows which: <b>ο</b> πατέρας, <b>η</b> μητέρα, <b>το</b> παιδί. Most masculine nouns end in <b>-ος, -ας, -ης</b>, most feminine in <b>-α, -η</b>, most neuter in <b>-ο, -ι, -μα</b>.</p>
    <h3>My, your: after the noun</h3>
    <p>“My” is <b>μου</b>, “your” is <b>σου</b>, and they come after the noun, which keeps its article: <b>ο αδερφός μου</b> = my brother, <b>η γάτα σου</b> = your cat.</p>
    <h3>To have</h3>
    <p><b>έχω, έχεις, έχει</b> = I have, you have, he / she has. The thing you have changes a little: <b>έχω έναν αδερφό</b> (not αδερφός). This is the object form, the accusative.</p>
    <h3>Age</h3>
    <p>Say <b>Είμαι είκοσι χρονών</b> = I am twenty years old. Ask <b>Πόσων χρονών είσαι;</b></p>`, [
    L('My family', [
      ['μητέρα', 'mother'],
      ['πατέρας', 'father'],
      ['αδερφός', 'brother'],
      ['αδερφή', 'sister'],
      ['γιος', 'son'],
      ['κόρη', 'daughter'],
      ['γιαγιά', 'grandmother', 'grandma'],
      ['παππούς', 'grandfather', 'grandpa'],
    ], [
      ['Η μητέρα μου λέγεται Ελένη.', 'My mother is called Eleni.', "My mother's name is Eleni.", 'My mum is called Eleni.', "My mum's name is Eleni.", '~Τη μητέρα μου τη λένε Ελένη.', '~Η μαμά μου λέγεται Ελένη.'],
      ['Έχω έναν αδερφό και μία αδερφή.', 'I have a brother and a sister.', 'I have one brother and one sister.', 'I have got a brother and a sister.', 'I have a brother and sister.', '~Έχω έναν αδερφό και μια αδερφή.', '~Έχω έναν αδελφό και μία αδελφή.'],
      ['Η γιαγιά μου είναι από την Κρήτη.', 'My grandmother is from Crete.', 'My grandma is from Crete.', 'My grandmother comes from Crete.'],
      ['Έχεις αδέρφια;', 'Do you have brothers and sisters?', 'Do you have siblings?', 'Do you have any siblings?', 'Do you have any brothers or sisters?', 'Do you have any brothers and sisters?', 'Do you have brothers or sisters?', 'Have you got any brothers or sisters?', 'Have you got any siblings?'],
      ['Αυτός είναι ο γιος μου.', 'This is my son.', 'He is my son.', 'That is my son.'],
      ['Ο παππούς μου έχει δύο κόρες.', 'My grandfather has two daughters.', 'My grandpa has two daughters.', 'My grandfather has got two daughters.'],
    ]),
    L('Friends and children', [
      ['αγόρι', 'boy / boyfriend', 'boy', 'boyfriend'],
      ['κορίτσι', 'girl / girlfriend', 'girl', 'girlfriend'],
      ['άντρας', 'man / husband', 'man', 'husband'],
      ['γυναίκα', 'woman / wife', 'woman', 'wife'],
      ['σκύλος', 'dog'],
      ['γάτα', 'cat'],
      ['παιδί', 'child', 'kid'],
      ['φίλος', 'friend'],
    ], [
      ['Το αγόρι έχει έναν σκύλο.', 'The boy has a dog.', 'The boy has got a dog.', '~Το αγόρι έχει ένα σκύλο.'],
      ['Αυτή είναι η φίλη μου.', 'This is my friend.', 'She is my friend.', 'That is my friend.', 'This is my girlfriend.'],
      ['Αυτή η γυναίκα έχει δύο γάτες.', 'This woman has two cats.', 'That woman has two cats.', 'This woman has got two cats.'],
      ['Ποιος είναι αυτός;', 'Who is this?', 'Who is he?', 'Who is that?', '=Αυτός ποιος είναι;'],
      ['Δεν έχω παιδιά.', 'I do not have children.', 'I have no children.', 'I do not have any children.', 'I do not have kids.', 'I have no kids.', 'I do not have any kids.'],
      ['Ο φίλος μου μένει στην Πάτρα.', 'My friend lives in Patras.', 'A friend of mine lives in Patras.'],
    ]),
    L('Age and looks', [
      ['ψηλός', 'tall'],
      ['κοντός', 'short (height)', 'short'],
      ['νέος', 'young'],
      ['μεγάλος', 'big / old (of age)', 'big', 'large', 'old'],
      ['μαλλιά', 'hair'],
      ['μάτια', 'eyes'],
      ['χρονών', 'years old (age)', 'years old', 'years'],
      ['ωραίος', 'handsome / nice', 'handsome', 'nice', 'good-looking'],
    ], [
      ['Πόσων χρονών είσαι;', 'How old are you?'],
      ['Είμαι είκοσι πέντε χρονών.', 'I am twenty-five years old.', 'I am twenty-five.', 'I am twenty five years old.', 'I am twenty five.'],
      ['Η αδερφή μου είναι ψηλή και έχει μακριά μαλλιά.', 'My sister is tall and has long hair.', 'My sister is tall and she has long hair.', 'My sister is tall with long hair.'],
      ['Ο παππούς μου είναι μεγάλος, αλλά είναι πολύ δυνατός.', 'My grandfather is old, but he is very strong.', 'My grandfather is old but very strong.', 'My grandpa is old, but he is very strong.', 'My grandpa is old but very strong.'],
      ['Έχει μπλε μάτια.', 'He has blue eyes.', 'She has blue eyes.', 'He has got blue eyes.', 'She has got blue eyes.'],
      ['Ο Γιάννης είναι νέος και ωραίος.', 'Giannis is young and handsome.', 'Yannis is young and handsome.', 'Giannis is young and good-looking.', 'Yannis is young and good-looking.'],
      ['Ο αδερφός μου είναι κοντός.', 'My brother is short.'],
    ]),
  ], { title: 'Η φωτογραφία', lines: [
    ['Άννα', 'Κοίτα! Αυτή είναι η οικογένειά μου.', 'Look! This is my family.'],
    ['Κώστας', 'Ποιος είναι αυτός ο ψηλός άντρας;', 'Who is that tall man?'],
    ['Άννα', 'Είναι ο πατέρας μου. Και αυτή είναι η μητέρα μου.', 'He is my father. And this is my mother.'],
    ['Κώστας', 'Και το κορίτσι με τη γάτα;', 'And the girl with the cat?'],
    ['Άννα', 'Η αδερφή μου, η Σοφία. Είναι δέκα χρονών.', 'My sister, Sofia. She is ten years old.'],
    ['Κώστας', 'Έχει τα μάτια σου!', 'She has your eyes!'],
  ], q: [['Who is the tall man?', ["Anna's father", "Anna's brother", 'Kostas']], ['How old is Sofia?', ['Ten', 'Twenty', 'Five']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>The object form</h3>
    <p>After a verb, a masculine noun drops its final <b>-ς</b>, and “the” becomes <b>τον</b> or <b>την</b>: <b>ο καφές → θέλω τον καφέ</b>, <b>η σαλάτα → τρώω τη σαλάτα</b>. Neuter nouns do not change: <b>πίνω το νερό</b>.</p>
    <h3>A, an</h3>
    <p>“A” is <b>ένας</b> (m.), <b>μία</b> or <b>μια</b> (f.), <b>ένα</b> (n.). As an object, <b>ένας</b> becomes <b>έναν</b>: <b>έναν καφέ, παρακαλώ</b>.</p>
    <h3>Ordering politely</h3>
    <p><b>Θα ήθελα</b> = I would like. <b>Θα πάρω</b> = I will have. <b>Τον λογαριασμό, παρακαλώ</b> = The bill, please.</p>
    <h3>I like</h3>
    <p>“I like” is <b>μου αρέσει</b>, literally “it pleases me”, so the thing you like is the subject: <b>μου αρέσει ο καφές</b>, <b>μου αρέσουν οι ελιές</b> (plural).</p>`, [
    L('At the café', [
      ['καφές', 'coffee'],
      ['τσάι', 'tea'],
      ['νερό', 'water'],
      ['γάλα', 'milk'],
      ['ζάχαρη', 'sugar'],
      ['χυμός', 'juice'],
      ['θέλω', '(I) want', 'I want'],
    ], [
      ['Θέλω έναν καφέ, παρακαλώ.', 'I want a coffee, please.', 'I would like a coffee, please.', 'A coffee, please.', '~Θα ήθελα έναν καφέ, παρακαλώ.', '~Έναν καφέ, παρακαλώ.'],
      ['Πίνω τον καφέ μου με γάλα και χωρίς ζάχαρη.', 'I drink my coffee with milk and without sugar.', 'I drink my coffee with milk and no sugar.', 'I take my coffee with milk and no sugar.', 'I have my coffee with milk and no sugar.', 'I take my coffee with milk and without sugar.'],
      ['Θέλεις τσάι ή χυμό;', 'Do you want tea or juice?', 'Would you like tea or juice?'],
      ['Ένα νερό, παρακαλώ.', 'A water, please.', 'Water, please.', 'One water, please.', 'A bottle of water, please.'],
      ['Ο καφές είναι πολύ ζεστός.', 'The coffee is very hot.'],
      ['Θα ήθελα ένα τσάι με λεμόνι.', 'I would like a tea with lemon.', 'I would like tea with lemon.', 'I would like a lemon tea.'],
    ]),
    L('Eating', [
      ['ψωμί', 'bread'],
      ['τυρί', 'cheese'],
      ['κρέας', 'meat'],
      ['ψάρι', 'fish'],
      ['σαλάτα', 'salad'],
      ['τρώω', '(I) eat', 'I eat'],
      ['μου αρέσει', 'I like', 'I like it'],
    ], [
      ['Τρώω ψωμί με τυρί.', 'I eat bread with cheese.', 'I am eating bread with cheese.', 'I eat bread and cheese.', 'I am eating bread and cheese.'],
      ['Μου αρέσει πολύ το ψάρι.', 'I really like fish.', 'I like fish a lot.', 'I like fish very much.', 'I love fish.', '=Το ψάρι μου αρέσει πολύ.'],
      ['Η Ελένη δεν τρώει κρέας.', 'Eleni does not eat meat.'],
      ['Μια χωριάτικη σαλάτα, παρακαλώ.', 'A Greek salad, please.', 'A village salad, please.', 'One Greek salad, please.'],
      ['Σου αρέσει η φέτα;', 'Do you like feta?', 'Do you like feta cheese?'],
      ['Δεν μου αρέσουν οι ελιές.', 'I do not like olives.'],
    ]),
    L('At the restaurant', [
      ['τραπέζι', 'table'],
      ['λογαριασμός', 'bill (at a restaurant)', 'bill', 'check'],
      ['σερβιτόρος', 'waiter'],
      ['νόστιμος', 'tasty / delicious', 'tasty', 'delicious'],
      ['θα πάρω', "I will have / I'll take", 'I will have', 'I will take'],
      ['φαγητό', 'food / meal', 'food', 'meal'],
      ['γλυκό', 'sweet / dessert', 'dessert', 'sweet'],
    ], [
      ['Ένα τραπέζι για δύο, παρακαλώ.', 'A table for two, please.'],
      ['Τι θα πάρετε;', 'What will you have?', 'What would you like?', 'What are you having?', 'What will you take?'],
      ['Θα πάρω μουσακά και μια σαλάτα.', 'I will have moussaka and a salad.', 'I will have the moussaka and a salad.', 'I will take moussaka and a salad.', 'I will take the moussaka and a salad.'],
      ['Το φαγητό είναι πολύ νόστιμο.', 'The food is very tasty.', 'The food is delicious.', 'The food is very good.', 'The food is really tasty.'],
      ['Τον λογαριασμό, παρακαλώ.', 'The bill, please.', 'The check, please.', 'Can we have the bill, please?'],
      ['Έχετε κάποιο γλυκό;', 'Do you have a dessert?', 'Do you have any desserts?', 'Do you have any dessert?', 'Have you got a dessert?'],
      ['Ο σερβιτόρος φέρνει το φαγητό.', 'The waiter brings the food.', 'The waiter is bringing the food.'],
    ]),
  ], { title: 'Στην ταβέρνα', lines: [
    ['Σερβιτόρος', 'Καλησπέρα! Τι θα πάρετε;', 'Good evening! What will you have?'],
    ['Γιώργος', 'Θα πάρω σουβλάκι με πατάτες.', 'I will have souvlaki with chips.'],
    ['Σοφία', 'Εγώ δεν τρώω κρέας. Τι μου προτείνετε;', 'I do not eat meat. What do you recommend?'],
    ['Σερβιτόρος', 'Τα γεμιστά μας είναι πολύ νόστιμα.', 'Our stuffed vegetables are very tasty.'],
    ['Σοφία', 'Ωραία, γεμιστά και μια χωριάτικη.', 'Great, stuffed vegetables and a Greek salad.'],
    ['Σερβιτόρος', 'Και για ποτό;', 'And to drink?'],
    ['Γιώργος', 'Ένα κιλό κρασί, παρακαλώ!', 'A kilo of wine, please!'],
  ], q: [['What does Giorgos order?', ['Souvlaki with chips', 'Stuffed vegetables', 'Fish']], ['Why does Sofia not order souvlaki?', ['She does not eat meat', 'She is not hungry', 'It is too expensive']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>One, three and four change</h3>
    <p>Most numbers never change, but <b>ένας, μία, ένα</b> (1), <b>τρεις / τρία</b> (3) and <b>τέσσερις / τέσσερα</b> (4) follow the noun: <b>τρεις γάτες</b>, but <b>τρία παιδιά</b>. When you count, use the neuter: <b>ένα, δύο, τρία, τέσσερα</b>.</p>
    <h3>Days of the week</h3>
    <p>Four days are just numbers: <b>Δευτέρα</b> (second), <b>Τρίτη</b> (third), <b>Τετάρτη</b> (fourth), <b>Πέμπτη</b> (fifth). “On Monday” is <b>τη Δευτέρα</b>, “on Saturday” is <b>το Σάββατο</b>.</p>
    <h3>Prices</h3>
    <p><b>Πόσο κάνει;</b> = How much is it? For more than one thing: <b>Πόσο κάνουν;</b> The euro is <b>ευρώ</b> and never changes: <b>ένα ευρώ, πενήντα ευρώ</b>.</p>`, [
    L('One to ten', [
      ['ένα', 'one'],
      ['δύο', 'two'],
      ['τρία', 'three'],
      ['τέσσερα', 'four'],
      ['πέντε', 'five'],
      ['έξι', 'six'],
      ['επτά', 'seven'],
      ['οχτώ', 'eight'],
      ['εννιά', 'nine'],
      ['δέκα', 'ten'],
    ], [
      ['Ένα, δύο, τρία, τέσσερα, πέντε.', 'One, two, three, four, five.'],
      ['Έχω τρία παιδιά.', 'I have three children.', 'I have three kids.', 'I have got three children.'],
      ['Η Μαρία έχει έξι γάτες!', 'Maria has six cats!', 'Maria has got six cats!'],
      ['Δέκα ευρώ, παρακαλώ.', 'Ten euros, please.'],
      ['Ο Νίκος είναι οχτώ χρονών και η Άννα εννιά.', 'Nikos is eight years old and Anna is nine.', 'Nikos is eight and Anna is nine.', 'Nikos is eight years old and Anna nine.', 'Nikos is eight and Anna nine.'],
      ['Μια εβδομάδα έχει επτά μέρες.', 'A week has seven days.', 'There are seven days in a week.', '~Μια εβδομάδα έχει εφτά μέρες.'],
    ]),
    L('Days of the week', [
      ['Δευτέρα', 'Monday'],
      ['Τρίτη', 'Tuesday'],
      ['Τετάρτη', 'Wednesday'],
      ['Πέμπτη', 'Thursday'],
      ['Παρασκευή', 'Friday'],
      ['Σάββατο', 'Saturday'],
      ['Κυριακή', 'Sunday'],
      ['σήμερα', 'today'],
      ['αύριο', 'tomorrow'],
    ], [
      ['Σήμερα είναι Δευτέρα.', 'Today is Monday.', 'It is Monday today.', '=Είναι Δευτέρα σήμερα.'],
      ['Αύριο είναι Σάββατο!', 'Tomorrow is Saturday!', 'It is Saturday tomorrow!'],
      ['Δουλεύω από Δευτέρα μέχρι Παρασκευή.', 'I work from Monday to Friday.', 'I work Monday to Friday.', 'I work from Monday till Friday.', 'I work from Monday until Friday.', '~Δουλεύω από Δευτέρα ως Παρασκευή.'],
      ['Την Κυριακή τρώμε στη γιαγιά.', "On Sunday we eat at Grandma's.", "On Sundays we eat at Grandma's.", "We eat at Grandma's on Sunday.", "We eat at Grandma's on Sundays.", '=Τρώμε στη γιαγιά την Κυριακή.'],
      ['Τι μέρα είναι σήμερα;', 'What day is it today?', 'What day is today?', 'What day is it?', '=Σήμερα τι μέρα είναι;'],
      ['Έχω μάθημα ελληνικών την Τρίτη και την Πέμπτη.', 'I have a Greek lesson on Tuesday and Thursday.', 'I have Greek lessons on Tuesdays and Thursdays.', 'I have a Greek class on Tuesday and Thursday.', 'I have Greek class on Tuesdays and Thursdays.', 'I have a Greek lesson on Tuesdays and Thursdays.'],
      ['Η Τετάρτη είναι η αγαπημένη μου μέρα.', 'Wednesday is my favourite day.'],
    ]),
    L('How much?', [
      ['πόσο', 'how much'],
      ['ευρώ', 'euro / euros', 'euro', 'euros'],
      ['είκοσι', 'twenty'],
      ['τριάντα', 'thirty'],
      ['πενήντα', 'fifty'],
      ['εκατό', 'a hundred / one hundred', 'a hundred', 'one hundred', 'hundred'],
      ['ακριβός', 'expensive'],
      ['φτηνός', 'cheap'],
    ], [
      ['Πόσο κάνει αυτό;', 'How much is this?', 'How much does this cost?', 'How much is that?', 'How much does that cost?', '=Αυτό πόσο κάνει;'],
      ['Κάνει είκοσι ευρώ.', 'It is twenty euros.', 'It costs twenty euros.', 'That is twenty euros.'],
      ['Πόσο κάνουν τα μήλα;', 'How much are the apples?', 'How much do the apples cost?'],
      ['Τριάντα ευρώ; Είναι πολύ ακριβό!', 'Thirty euros? It is very expensive!', 'Thirty euros? That is very expensive!', 'Thirty euros? That is too expensive!', 'Thirty euros? It is too expensive!'],
      ['Το ψωμί είναι φτηνό.', 'The bread is cheap.', 'Bread is cheap.'],
      ['Το εισιτήριο κάνει πενήντα ευρώ.', 'The ticket costs fifty euros.', 'The ticket is fifty euros.'],
      ['Έχω μόνο εκατό ευρώ.', 'I only have a hundred euros.', 'I have only one hundred euros.', 'I only have one hundred euros.', 'I have only a hundred euros.'],
    ]),
  ], { title: 'Στη λαϊκή', lines: [
    ['Πωλητής', 'Ντομάτες, φρέσκες ντομάτες! Δύο ευρώ το κιλό!', 'Tomatoes, fresh tomatoes! Two euros a kilo!'],
    ['Γιαγιά', 'Δύο ευρώ; Πολύ ακριβές είναι.', 'Two euros? They are very expensive.'],
    ['Πωλητής', 'Για σας, κυρία μου, ενάμισι ευρώ.', 'For you, madam, one and a half euros.'],
    ['Γιαγιά', 'Ωραία. Θέλω τρία κιλά.', 'Good. I want three kilos.'],
    ['Πωλητής', 'Τέσσερα και πενήντα. Και ένα μήλο για τον εγγονό σας!', 'Four fifty. And an apple for your grandson!'],
    ['Γιαγιά', 'Ευχαριστώ πολύ! Καλή σας μέρα.', 'Thank you very much! Have a good day.'],
  ], q: [['How much are the tomatoes at first?', ['Two euros a kilo', 'One and a half euros a kilo', 'Four fifty a kilo']], ['How many kilos does Grandma buy?', ['Three', 'Two', 'Four']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>In, at, to: σε</h3>
    <p><b>σε</b> means in, at and to. It joins “the”: <b>σε + το = στο</b>, <b>σε + τον = στον</b>, <b>σε + την = στην</b>. <b>Είμαι στο σπίτι</b> = I am at home. <b>Πάω στην πλατεία</b> = I am going to the square.</p>
    <h3>Directions</h3>
    <p><b>δεξιά</b> = right, <b>αριστερά</b> = left, <b>ευθεία</b> = straight on. Polite commands end in <b>-τε</b>: <b>πηγαίνετε, στρίψτε</b>. To a friend: <b>πήγαινε, στρίψε</b>.</p>
    <h3>By bus, on foot</h3>
    <p><b>με</b> = with, by: <b>με το λεωφορείο</b> = by bus, <b>με το μετρό</b> = by metro. On foot is <b>με τα πόδια</b>, literally “with the feet”.</p>`, [
    L('Places', [
      ['τράπεζα', 'bank'],
      ['φαρμακείο', 'pharmacy / chemist', 'pharmacy', 'chemist'],
      ['σταθμός', 'station'],
      ['δρόμος', 'street / road', 'street', 'road'],
      ['πλατεία', 'square'],
      ['εκκλησία', 'church'],
      ['μουσείο', 'museum'],
    ], [
      ['Πού είναι η τράπεζα;', 'Where is the bank?', '=Η τράπεζα πού είναι;'],
      ['Το φαρμακείο είναι στην πλατεία.', 'The pharmacy is in the square.', 'The pharmacy is on the square.', 'The chemist is in the square.', "The chemist's is in the square."],
      ['Υπάρχει μουσείο εδώ κοντά;', 'Is there a museum near here?', 'Is there a museum nearby?', 'Is there a museum close by?', 'Is there a museum around here?'],
      ['Η εκκλησία είναι δίπλα στο μουσείο.', 'The church is next to the museum.', 'The church is beside the museum.'],
      ['Μένω σε έναν μεγάλο δρόμο.', 'I live on a big street.', 'I live on a big road.', 'I live on a large street.', '~Μένω σε ένα μεγάλο δρόμο.'],
      ['Ο σταθμός είναι μακριά από εδώ.', 'The station is far from here.', 'The station is a long way from here.'],
    ]),
    L('Directions', [
      ['δεξιά', 'right / on the right', 'right', 'on the right'],
      ['αριστερά', 'left / on the left', 'left', 'on the left'],
      ['ευθεία', 'straight on', 'straight ahead', 'straight'],
      ['κοντά', 'near / close', 'near', 'close', 'nearby'],
      ['μακριά', 'far (away) / long', 'far', 'far away', 'long'],
      ['γωνία', 'corner'],
      ['συγγνώμη', 'excuse me / sorry', 'excuse me', 'sorry'],
    ], [
      ['Συγγνώμη, πού είναι ο σταθμός;', 'Excuse me, where is the station?', 'Sorry, where is the station?'],
      ['Πηγαίνετε ευθεία και μετά δεξιά.', 'Go straight on and then right.', 'Go straight ahead and then turn right.', 'Go straight on and then turn right.', 'Go straight and then right.', 'Go straight ahead and then right.', '~Πήγαινε ευθεία και μετά δεξιά.'],
      ['Η τράπεζα είναι στη γωνία, αριστερά.', 'The bank is on the corner, on the left.', 'The bank is at the corner, on the left.', 'The bank is on the corner to the left.'],
      ['Είναι κοντά ή μακριά;', 'Is it near or far?', 'Is it close or far?', 'Is it near or far away?', 'Is it close or far away?'],
      ['Στρίψτε αριστερά στην πλατεία.', 'Turn left at the square.', '~Στρίψε αριστερά στην πλατεία.'],
      ['Το ξενοδοχείο είναι πολύ κοντά.', 'The hotel is very near.', 'The hotel is very close.', 'The hotel is very close by.'],
    ]),
    L('Getting around', [
      ['λεωφορείο', 'bus'],
      ['μετρό', 'metro / underground', 'metro', 'underground', 'subway'],
      ['ταξί', 'taxi', 'cab'],
      ['τρένο', 'train'],
      ['αυτοκίνητο', 'car'],
      ['πάω', '(I) go', 'I go', 'I am going'],
      ['με τα πόδια', 'on foot'],
    ], [
      ['Πάω στη δουλειά με το λεωφορείο.', 'I go to work by bus.', 'I take the bus to work.', 'I go to work on the bus.', 'I am going to work by bus.'],
      ['Πάμε με τα πόδια;', 'Shall we walk?', 'Shall we go on foot?', 'Should we walk?', 'Are we walking?'],
      ['Το μετρό είναι πολύ γρήγορο.', 'The metro is very fast.', 'The underground is very fast.', 'The subway is very fast.', 'The metro is very quick.'],
      ['Παίρνω ταξί για το αεροδρόμιο.', 'I take a taxi to the airport.', 'I am taking a taxi to the airport.', 'I get a taxi to the airport.'],
      ['Δεν έχω αυτοκίνητο.', 'I do not have a car.', 'I have no car.', 'I have not got a car.'],
      ['Το τρένο για τη Θεσσαλονίκη φεύγει στις οχτώ.', 'The train to Thessaloniki leaves at eight.', "The train to Thessaloniki leaves at eight o'clock.", 'The train for Thessaloniki leaves at eight.', "The train for Thessaloniki leaves at eight o'clock."],
    ]),
  ], { title: 'Πού είναι η Ακρόπολη;', lines: [
    ['Τουρίστας', 'Συγγνώμη, πού είναι η Ακρόπολη;', 'Excuse me, where is the Acropolis?'],
    ['Κυρία', 'Είναι κοντά. Πηγαίνετε ευθεία και μετά αριστερά.', 'It is near. Go straight on and then left.'],
    ['Τουρίστας', 'Πάω με τα πόδια ή με το μετρό;', 'Should I walk or take the metro?'],
    ['Κυρία', 'Με τα πόδια, δέκα λεπτά.', 'On foot, ten minutes.'],
    ['Τουρίστας', 'Ευχαριστώ πολύ!', 'Thank you very much!'],
    ['Κυρία', 'Παρακαλώ. Και πάρτε νερό, κάνει ζέστη!', 'You are welcome. And take some water, it is hot!'],
  ], q: [['How far is the Acropolis on foot?', ['Ten minutes', 'An hour', 'Two minutes']], ['What does the woman tell him to take?', ['Water', 'The metro', 'A taxi']]] }),

  U('Daily life', 'Everyday actions, languages and work', `
    <h3>The present tense</h3>
    <p>Most verbs end in <b>-ω</b>. Learn the endings once: <b>γράφω, γράφεις, γράφει, γράφουμε, γράφετε, γράφουν</b>. One form covers “I write” and “I am writing”.</p>
    <h3>Verbs in -άω</h3>
    <p>A second group is stressed on the ending: <b>μιλάω, μιλάς, μιλάει, μιλάμε, μιλάτε, μιλάνε</b>. You will also see <b>μιλώ</b> for <b>μιλάω</b>: both are right.</p>
    <h3>No “I”, no “a”</h3>
    <p>The ending already says who: <b>δουλεύω</b> = I work. Use <b>εγώ</b> only for contrast. Jobs need no “a”: <b>Είμαι γιατρός</b> = I am a doctor.</p>
    <h3>Languages</h3>
    <p>Languages are neuter plural: <b>τα ελληνικά</b> = Greek, <b>τα αγγλικά</b> = English. <b>Μιλάτε αγγλικά;</b> = Do you speak English?</p>`, [
    L('Everyday actions', [
      ['διαβάζω', '(I) read / study', 'I read', 'I study', 'I am reading'],
      ['γράφω', '(I) write', 'I write', 'I am writing'],
      ['ακούω', '(I) listen / hear', 'I listen', 'I hear'],
      ['βλέπω', '(I) see / watch', 'I see', 'I watch'],
      ['κάνω', '(I) do / make', 'I do', 'I make'],
      ['δουλεύω', '(I) work', 'I work'],
      ['μένω', '(I) live / stay', 'I live', 'I stay'],
    ], [
      ['Διαβάζω ένα βιβλίο.', 'I am reading a book.', 'I read a book.'],
      ['Τι κάνεις τώρα;', 'What are you doing now?', 'What are you doing right now?'],
      ['Ακούμε μουσική.', 'We are listening to music.', 'We listen to music.'],
      ['Βλέπουν μια ταινία.', 'They are watching a film.', 'They are watching a movie.', 'They watch a film.', 'They watch a movie.'],
      ['Γράφω ένα γράμμα στη γιαγιά μου.', 'I am writing a letter to my grandmother.', 'I am writing a letter to my grandma.', 'I write a letter to my grandmother.', 'I write a letter to my grandma.'],
      ['Πού μένεις;', 'Where do you live?'],
    ]),
    L('Languages', [
      ['μιλάω', '(I) speak', 'I speak', 'I talk'],
      ['καταλαβαίνω', '(I) understand', 'I understand'],
      ['ελληνικά', 'Greek (language)', 'Greek'],
      ['αγγλικά', 'English (language)', 'English'],
      ['λίγο', 'a little / a bit', 'a little', 'a bit', 'little'],
      ['μαθαίνω', '(I) learn', 'I learn', 'I am learning'],
      ['σημαίνει', '(it) means', 'it means', 'means'],
    ], [
      ['Μιλάτε αγγλικά;', 'Do you speak English?'],
      ['Μιλάω λίγα ελληνικά.', 'I speak a little Greek.', 'I speak some Greek.', 'I speak a bit of Greek.', '~Μιλώ λίγα ελληνικά.', '~Μιλάω λίγο ελληνικά.'],
      ['Δεν καταλαβαίνω.', 'I do not understand.'],
      ['Τι σημαίνει αυτό;', 'What does this mean?', 'What does that mean?', '=Αυτό τι σημαίνει;'],
      ['Μαθαίνω ελληνικά εδώ και ένα χρόνο.', 'I have been learning Greek for a year.', 'I have been learning Greek for one year.'],
      ['Μιλάτε λίγο πιο αργά, παρακαλώ;', 'Can you speak a little more slowly, please?', 'Could you speak a little more slowly, please?', 'Could you speak a bit more slowly, please?', 'Can you speak a little slower, please?', 'Can you speak a bit more slowly, please?'],
    ]),
    L('At work', [
      ['δουλειά', 'work / job', 'work', 'job'],
      ['γραφείο', 'office / desk', 'office', 'desk'],
      ['δάσκαλος', 'teacher (primary school)', 'teacher'],
      ['γιατρός', 'doctor'],
      ['φοιτητής', 'student (university)', 'student', 'university student'],
      ['εταιρεία', 'company / firm', 'company', 'firm'],
    ], [
      ['Τι δουλειά κάνεις;', 'What do you do?', 'What is your job?', 'What do you do for a living?', 'What work do you do?'],
      ['Είμαι δασκάλα σε ένα σχολείο.', 'I am a teacher at a school.', 'I am a teacher in a school.', '~Είμαι δάσκαλος σε ένα σχολείο.'],
      ['Ο αδερφός μου είναι γιατρός.', 'My brother is a doctor.'],
      ['Δουλεύω σε ένα γραφείο στο κέντρο.', 'I work in an office in the centre.', 'I work in an office in the city centre.', 'I work in an office downtown.', 'I work at an office in the centre.', 'I work in an office in the center.'],
      ['Η Κατερίνα είναι φοιτήτρια.', 'Katerina is a student.', 'Katerina is a university student.'],
      ['Είναι μια μεγάλη εταιρεία.', 'It is a big company.', 'It is a large company.', 'It is a big firm.'],
    ]),
  ], { title: 'Καινούργια δουλειά', lines: [
    ['Γιάννης', 'Γεια σου, Κατερίνα! Τι κάνεις εδώ;', 'Hi, Katerina! What are you doing here?'],
    ['Κατερίνα', 'Δουλεύω εδώ, σε αυτό το γραφείο.', 'I work here, in this office.'],
    ['Γιάννης', 'Αλήθεια; Τι δουλειά κάνεις;', 'Really? What do you do?'],
    ['Κατερίνα', 'Γράφω κείμενα για μια εταιρεία. Εσύ;', 'I write texts for a company. And you?'],
    ['Γιάννης', 'Εγώ μαθαίνω ισπανικά. Θέλω να δουλέψω στη Μαδρίτη.', 'I am learning Spanish. I want to work in Madrid.'],
    ['Κατερίνα', 'Ωραία! Μιλάς ήδη λίγο;', 'Great! Do you already speak a little?'],
    ['Γιάννης', 'Πολύ λίγο. Καταλαβαίνω, αλλά δεν μιλάω.', 'Very little. I understand, but I do not speak.'],
  ], q: [['What does Katerina write?', ['Texts for a company', 'Letters', 'Books']], ['Where does Giannis want to work?', ['In Madrid', 'In Athens', 'In London']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Colours agree</h3>
    <p>Most colours are adjectives with three endings: <b>κόκκινος</b> καφές, <b>κόκκινη</b> μπλούζα, <b>κόκκινο</b> φόρεμα. A few never change: <b>μπλε, γκρι, ροζ, μωβ</b>.</p>
    <h3>Can I…?</h3>
    <p><b>Μπορώ να…</b> = Can I…? After <b>να</b> the verb takes a short form: <b>Μπορώ να το δοκιμάσω;</b> = Can I try it on? <b>Μπορώ να πληρώσω με κάρτα;</b> = Can I pay by card?</p>
    <h3>This, these</h3>
    <p><b>αυτός, αυτή, αυτό</b> = this, and the noun keeps its article: <b>αυτό το φόρεμα</b>, <b>αυτά τα παπούτσια</b>.</p>`, [
    L('Colours', [
      ['κόκκινος', 'red'],
      ['μπλε', 'blue'],
      ['πράσινος', 'green'],
      ['κίτρινος', 'yellow'],
      ['μαύρος', 'black'],
      ['άσπρος', 'white'],
      ['γκρι', 'grey', 'gray'],
    ], [
      ['Θέλω το κόκκινο φόρεμα.', 'I want the red dress.', 'I would like the red dress.'],
      ['Ο ουρανός είναι μπλε.', 'The sky is blue.'],
      ['Μου αρέσει το πράσινο.', 'I like green.', 'I like the green one.', '=Το πράσινο μου αρέσει.'],
      ['Έχετε αυτή την μπλούζα σε μαύρο;', 'Do you have this top in black?', 'Do you have this blouse in black?', 'Have you got this top in black?', 'Do you have this T-shirt in black?'],
      ['Τα λεμόνια είναι κίτρινα.', 'Lemons are yellow.', 'The lemons are yellow.'],
      ['Φοράει άσπρο πουκάμισο και γκρι παντελόνι.', 'He is wearing a white shirt and grey trousers.', 'He is wearing a white shirt and gray pants.', 'He wears a white shirt and grey trousers.', 'She is wearing a white shirt and grey trousers.'],
    ]),
    L('Clothes', [
      ['φόρεμα', 'dress'],
      ['παπούτσια', 'shoes'],
      ['πουκάμισο', 'shirt'],
      ['παντελόνι', 'trousers / pants', 'trousers', 'pants'],
      ['μπουφάν', 'jacket'],
      ['πουλόβερ', 'sweater / jumper', 'sweater', 'jumper', 'pullover'],
      ['φοράω', '(I) wear', 'I wear', 'I am wearing'],
    ], [
      ['Αγοράζω ένα καινούργιο φόρεμα.', 'I am buying a new dress.', 'I buy a new dress.'],
      ['Αυτά τα παπούτσια είναι μικρά.', 'These shoes are small.', 'These shoes are too small.', 'Those shoes are small.'],
      ['Τι φοράς σήμερα;', 'What are you wearing today?', '=Σήμερα τι φοράς;'],
      ['Μπορώ να δοκιμάσω αυτό το μπουφάν;', 'Can I try on this jacket?', 'May I try on this jacket?', 'Can I try this jacket on?', 'May I try this jacket on?'],
      ['Το παντελόνι είναι πολύ μεγάλο.', 'The trousers are too big.', 'The trousers are very big.', 'The pants are too big.', 'The pants are very big.'],
      ['Χρειάζομαι ένα ζεστό πουλόβερ.', 'I need a warm sweater.', 'I need a warm jumper.', 'I need a warm pullover.'],
    ]),
    L('Paying', [
      ['κάρτα', 'card'],
      ['μετρητά', 'cash'],
      ['λεφτά', 'money'],
      ['αγοράζω', '(I) buy', 'I buy', 'I am buying'],
      ['πληρώνω', '(I) pay', 'I pay'],
      ['μέγεθος', 'size'],
      ['μαγαζί', 'shop / store', 'shop', 'store'],
    ], [
      ['Πληρώνω με κάρτα.', 'I pay by card.', 'I am paying by card.', 'I will pay by card.'],
      ['Μπορώ να πληρώσω με μετρητά;', 'Can I pay in cash?', 'Can I pay cash?', 'May I pay in cash?', 'Can I pay with cash?'],
      ['Δεν έχω λεφτά.', 'I do not have money.', 'I have no money.', 'I do not have any money.'],
      ['Τι μέγεθος φοράτε;', 'What size do you wear?', 'What size are you?'],
      ['Το μαγαζί ανοίγει στις δέκα.', 'The shop opens at ten.', "The shop opens at ten o'clock.", 'The store opens at ten.'],
      ['Τι αγοράζεις;', 'What are you buying?', 'What do you buy?'],
    ]),
  ], { title: 'Το μπλε φόρεμα', lines: [
    ['Πωλήτρια', 'Καλημέρα! Μπορώ να σας βοηθήσω;', 'Good morning! Can I help you?'],
    ['Ελένη', 'Ψάχνω ένα φόρεμα για έναν γάμο.', 'I am looking for a dress for a wedding.'],
    ['Πωλήτρια', 'Τι χρώμα θέλετε;', 'What colour do you want?'],
    ['Ελένη', 'Μπλε ή πράσινο. Όχι μαύρο.', 'Blue or green. Not black.'],
    ['Πωλήτρια', 'Αυτό το μπλε είναι πολύ ωραίο. Θέλετε να το δοκιμάσετε;', 'This blue one is very nice. Would you like to try it on?'],
    ['Ελένη', 'Ναι! Είναι λίγο ακριβό, αλλά το παίρνω.', 'Yes! It is a little expensive, but I will take it.'],
  ], q: [['What is the dress for?', ['A wedding', 'A party', 'Work']], ['Which colour does Eleni not want?', ['Black', 'Blue', 'Green']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>Telling the time</h3>
    <p><b>Τι ώρα είναι;</b> = What time is it? <b>Είναι δύο.</b> = It is two. Then add: <b>και τέταρτο</b> (quarter past), <b>και μισή</b> (half past), <b>παρά τέταρτο</b> (quarter to). “At” is <b>στις</b>: <b>στις οχτώ</b>.</p>
    <h3>Verbs in -ομαι</h3>
    <p>Some everyday verbs end in <b>-ομαι</b> or <b>-άμαι</b>: <b>σηκώνομαι</b> = I get up, <b>κοιμάμαι</b> = I sleep. They have their own endings: <b>σηκώνομαι, σηκώνεσαι, σηκώνεται</b>.</p>
    <h3>Parts of the day</h3>
    <p><b>το πρωί</b> = in the morning, <b>το μεσημέρι</b> = at midday, <b>το απόγευμα</b> = in the afternoon, <b>το βράδυ</b> = in the evening. No word for “in” is needed.</p>`, [
    L('My home', [
      ['σπίτι', 'house / home', 'house', 'home'],
      ['διαμέρισμα', 'flat / apartment', 'flat', 'apartment'],
      ['κουζίνα', 'kitchen'],
      ['δωμάτιο', 'room'],
      ['κρεβάτι', 'bed'],
      ['μπάνιο', 'bathroom / bath / swim', 'bathroom', 'bath'],
      ['μπαλκόνι', 'balcony'],
    ], [
      ['Μένω σε ένα μικρό διαμέρισμα.', 'I live in a small flat.', 'I live in a small apartment.'],
      ['Η γάτα κοιμάται στο κρεβάτι.', 'The cat is sleeping on the bed.', 'The cat sleeps on the bed.', 'The cat is sleeping in the bed.'],
      ['Το σπίτι μας έχει τρία δωμάτια.', 'Our house has three rooms.', 'Our home has three rooms.'],
      ['Η μαμά είναι στην κουζίνα.', 'Mum is in the kitchen.', 'Mom is in the kitchen.'],
      ['Πίνουμε καφέ στο μπαλκόνι.', 'We drink coffee on the balcony.', 'We are drinking coffee on the balcony.', 'We have coffee on the balcony.'],
      ['Πού είναι το μπάνιο;', 'Where is the bathroom?', 'Where is the toilet?'],
    ]),
    L('My day', [
      ['ξυπνάω', '(I) wake up', 'I wake up'],
      ['σηκώνομαι', '(I) get up', 'I get up'],
      ['πρωινό', 'breakfast'],
      ['μεσημεριανό', 'lunch'],
      ['βραδινό', 'dinner / supper', 'dinner', 'supper'],
      ['κοιμάμαι', '(I) sleep / go to bed', 'I sleep', 'I go to bed', 'I go to sleep'],
      ['ντους', 'shower'],
    ], [
      ['Ξυπνάω στις επτά.', 'I wake up at seven.', "I wake up at seven o'clock.", '~Ξυπνάω στις εφτά.'],
      ['Σηκώνομαι αμέσως και κάνω ένα ντους.', 'I get up straight away and have a shower.', 'I get up immediately and take a shower.', 'I get up right away and have a shower.', 'I get up right away and take a shower.', 'I get up at once and have a shower.'],
      ['Τρώμε πρωινό μαζί.', 'We have breakfast together.', 'We eat breakfast together.'],
      ['Τι ώρα τρως μεσημεριανό;', 'What time do you have lunch?', 'What time do you eat lunch?', 'When do you have lunch?'],
      ['Το βράδυ κοιμάμαι νωρίς.', 'In the evening I go to bed early.', 'At night I go to bed early.', 'I go to bed early in the evening.', 'I go to sleep early at night.'],
      ['Το βραδινό είναι στις εννιά.', 'Dinner is at nine.', "Dinner is at nine o'clock."],
    ]),
    L('Telling the time', [
      ['ώρα', 'hour / time', 'hour', 'time'],
      ['μισή', 'half'],
      ['τέταρτο', 'quarter'],
      ['παρά', 'to (telling the time)', 'to'],
      ['πρωί', 'morning'],
      ['απόγευμα', 'afternoon'],
      ['νωρίς', 'early'],
      ['αργά', 'late / slowly', 'late', 'slowly'],
    ], [
      ['Τι ώρα είναι;', 'What time is it?', 'What is the time?'],
      ['Είναι τρεις και μισή.', 'It is half past three.', 'It is three thirty.'],
      ['Είναι οχτώ παρά τέταρτο.', 'It is a quarter to eight.', 'It is quarter to eight.', 'It is seven forty-five.'],
      ['Το πρωί πίνω καφέ, το απόγευμα τσάι.', 'In the morning I drink coffee, in the afternoon tea.', 'I drink coffee in the morning and tea in the afternoon.', 'In the morning I drink coffee and in the afternoon tea.'],
      ['Ξυπνάω νωρίς και κοιμάμαι αργά.', 'I wake up early and go to bed late.', 'I wake up early and go to sleep late.', 'I get up early and go to bed late.'],
      ['Συναντιόμαστε στις πέντε και τέταρτο.', 'We meet at a quarter past five.', 'We are meeting at a quarter past five.', 'We meet at quarter past five.', 'We are meeting at quarter past five.', 'We meet at five fifteen.'],
    ]),
  ], { title: 'Καλημέρα, υπναρά!', lines: [
    ['Μαμά', 'Δημήτρη, ξύπνα! Είναι οχτώ και μισή!', 'Dimitris, wake up! It is half past eight!'],
    ['Δημήτρης', 'Ήδη; Πέντε λεπτά ακόμα…', 'Already? Five more minutes…'],
    ['Μαμά', 'Το πρωινό είναι στο τραπέζι.', 'Breakfast is on the table.'],
    ['Δημήτρης', 'Τι έχει;', 'What is there?'],
    ['Μαμά', 'Αυγά, ψωμί με μέλι και χυμό πορτοκάλι.', 'Eggs, bread with honey and orange juice.'],
    ['Δημήτρης', 'Εντάξει, σηκώνομαι!', 'OK, I am getting up!'],
  ], q: [['What time is it?', ['Half past eight', "Eight o'clock", 'Half past seven']], ['What is on the bread?', ['Honey', 'Cheese', 'Butter']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>Talking about the weather</h3>
    <p>The weather “makes” things: <b>κάνει κρύο</b> = it is cold, <b>κάνει ζέστη</b> = it is hot, <b>κάνει καλό καιρό</b> = the weather is good. Some verbs need no subject: <b>βρέχει</b> = it is raining, <b>χιονίζει</b> = it is snowing.</p>
    <h3>Seasons</h3>
    <p>“In summer” is just the season with its article, in the object form: <b>το καλοκαίρι</b>, <b>τον χειμώνα</b>, <b>την άνοιξη</b>, <b>το φθινόπωρο</b>.</p>
    <h3>Playing</h3>
    <p><b>παίζω</b> = I play, for games and instruments, with no article: <b>παίζω ποδόσφαιρο</b>, <b>παίζω κιθάρα</b>.</p>`, [
    L('The weather', [
      ['καιρός', 'weather'],
      ['ήλιος', 'sun'],
      ['βροχή', 'rain'],
      ['βρέχει', '(it) is raining', 'it is raining', 'it rains'],
      ['κρύο', 'cold'],
      ['ζέστη', 'heat / hot weather', 'heat', 'hot weather'],
      ['αέρας', 'wind / air', 'wind', 'air'],
      ['συννεφιά', 'cloudy weather', 'clouds', 'cloudy'],
    ], [
      ['Τι καιρό κάνει σήμερα;', 'What is the weather like today?', 'How is the weather today?', '=Σήμερα τι καιρό κάνει;'],
      ['Σήμερα κάνει πολύ ζέστη.', 'It is very hot today.', 'Today it is very hot.', '=Κάνει πολύ ζέστη σήμερα.'],
      ['Βρέχει, πάρε ομπρέλα.', 'It is raining, take an umbrella.', 'It is raining, so take an umbrella.'],
      ['Τον χειμώνα κάνει κρύο.', 'It is cold in winter.', 'In winter it is cold.', 'In the winter it is cold.', 'It is cold in the winter.', '=Κάνει κρύο τον χειμώνα.'],
      ['Φυσάει πολύς αέρας.', 'It is very windy.', 'There is a strong wind.', 'It is really windy.'],
      ['Έχει ήλιο και δεν έχει συννεφιά.', 'It is sunny and it is not cloudy.', 'It is sunny and there are no clouds.', 'It is sunny and not cloudy.'],
      ['Μετά τη βροχή βγαίνει ο ήλιος.', 'After the rain the sun comes out.', 'After the rain, the sun comes out.'],
    ]),
    L('Seasons', [
      ['άνοιξη', 'spring'],
      ['καλοκαίρι', 'summer'],
      ['φθινόπωρο', 'autumn / fall', 'autumn', 'fall'],
      ['χειμώνας', 'winter'],
      ['θάλασσα', 'sea'],
      ['χιόνι', 'snow'],
      ['εποχή', 'season'],
    ], [
      ['Το καλοκαίρι πηγαίνουμε στη θάλασσα.', 'In summer we go to the sea.', 'In the summer we go to the sea.', 'In summer we go to the seaside.', 'We go to the sea in summer.', 'We go to the sea in the summer.', 'In summer we go to the beach.'],
      ['Ποια είναι η αγαπημένη σου εποχή;', 'What is your favourite season?', 'Which is your favourite season?'],
      ['Την άνοιξη έχει πολλά λουλούδια.', 'In spring there are lots of flowers.', 'In spring there are many flowers.', 'In the spring there are many flowers.', 'There are lots of flowers in spring.', 'There are many flowers in spring.'],
      ['Το φθινόπωρο βρέχει συχνά.', 'In autumn it often rains.', 'It often rains in autumn.', 'In the fall it often rains.', 'It rains often in autumn.', 'It often rains in the autumn.', '=Βρέχει συχνά το φθινόπωρο.'],
      ['Στα βουνά έχει χιόνι τον χειμώνα.', 'There is snow in the mountains in winter.', 'In winter there is snow in the mountains.', 'There is snow in the mountains in the winter.', 'In the winter there is snow in the mountains.'],
      ['Ο χειμώνας στην Αθήνα δεν είναι κρύος.', 'Winter in Athens is not cold.', 'The winter in Athens is not cold.'],
    ]),
    L('Free time', [
      ['παίζω', '(I) play', 'I play'],
      ['ποδόσφαιρο', 'football / soccer', 'football', 'soccer'],
      ['κιθάρα', 'guitar'],
      ['χορεύω', '(I) dance', 'I dance'],
      ['βόλτα', 'walk / stroll', 'walk', 'stroll'],
      ['ελεύθερος χρόνος', 'free time', 'spare time'],
      ['κολυμπάω', '(I) swim', 'I swim'],
    ], [
      ['Τι κάνεις στον ελεύθερο χρόνο σου;', 'What do you do in your free time?', 'What do you do in your spare time?'],
      ['Παίζω κιθάρα.', 'I play the guitar.', 'I play guitar.', 'I am playing the guitar.'],
      ['Τα αγόρια παίζουν ποδόσφαιρο.', 'The boys are playing football.', 'The boys play football.', 'The boys are playing soccer.', 'The boys play soccer.'],
      ['Πάμε μια βόλτα;', 'Shall we go for a walk?', 'Should we go for a walk?', 'Shall we go for a stroll?'],
      ['Η Σοφία χορεύει πολύ ωραία.', 'Sofia dances very well.', 'Sofia dances really well.', 'Sofia dances beautifully.', 'Sophia dances very well.'],
      ['Το καλοκαίρι κολυμπάω κάθε μέρα.', 'In summer I swim every day.', 'I swim every day in summer.', 'In the summer I swim every day.', 'I swim every day in the summer.'],
    ]),
  ], { title: 'Ένα σχέδιο για το Σάββατο', lines: [
    ['Κώστας', 'Τι κάνεις το Σάββατο;', 'What are you doing on Saturday?'],
    ['Άννα', 'Τίποτα. Γιατί;', 'Nothing. Why?'],
    ['Κώστας', 'Πάμε για μπάνιο στη θάλασσα;', 'Shall we go for a swim in the sea?'],
    ['Άννα', 'Λένε ότι θα βρέξει.', 'They say it will rain.'],
    ['Κώστας', 'Τότε πάμε σινεμά.', 'Then let us go to the cinema.'],
    ['Άννα', 'Καλή ιδέα! Και μετά για φαγητό.', 'Good idea! And afterwards for something to eat.'],
  ], q: [['What does Kostas want to do first?', ['Swim in the sea', 'Go to the cinema', 'Play football']], ['Why do they change the plan?', ['It may rain', 'Anna is busy', 'The sea is cold']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The simple past</h3>
    <p>For a finished action Greek uses the aorist. The stress moves back, and short verbs add <b>έ-</b>: <b>γράφω → έγραψα</b>, <b>κάνω → έκανα</b>. Endings: <b>-α, -ες, -ε, -αμε, -ατε, -αν</b>.</p>
    <h3>Irregular pasts</h3>
    <p>The most common verbs have their own forms: <b>πάω → πήγα</b>, <b>τρώω → έφαγα</b>, <b>βλέπω → είδα</b>, <b>έρχομαι → ήρθα</b>. <b>είμαι → ήμουν</b>, <b>έχω → είχα</b>.</p>
    <h3>The future: θα</h3>
    <p>Put <b>θα</b> before the verb. For a single event, use the short form of the verb: <b>θα γράψω</b> = I will write. With the present form it means an ongoing or repeated action: <b>θα γράφω</b> = I will be writing.</p>`, [
    L('Yesterday', [
      ['χθες', 'yesterday'],
      ['ήμουν', '(I) was', 'I was'],
      ['πήγα', '(I) went', 'I went'],
      ['έφαγα', '(I) ate', 'I ate'],
      ['είδα', '(I) saw', 'I saw'],
      ['έκανα', '(I) did / made', 'I did', 'I made'],
      ['είχα', '(I) had', 'I had'],
    ], [
      ['Χθες ήμουν στο σπίτι.', 'Yesterday I was at home.', 'I was at home yesterday.', '~Χτες ήμουν στο σπίτι.', '=Ήμουν στο σπίτι χθες.'],
      ['Πήγαμε στη θάλασσα την Κυριακή.', 'We went to the sea on Sunday.', 'On Sunday we went to the sea.', 'We went to the beach on Sunday.', 'We went to the seaside on Sunday.', '=Την Κυριακή πήγαμε στη θάλασσα.'],
      ['Τι έφαγες για μεσημεριανό;', 'What did you eat for lunch?', 'What did you have for lunch?'],
      ['Είδα τον Γιώργο στην πλατεία.', 'I saw Giorgos in the square.', 'I saw Yiorgos in the square.'],
      ['Τι έκανες το Σαββατοκύριακο;', 'What did you do at the weekend?', 'What did you do over the weekend?', 'What did you do on the weekend?', 'What did you do last weekend?'],
      ['Είχα πολλή δουλειά.', 'I had a lot of work.', 'I had lots of work.', 'I had much work.'],
    ]),
    L('Plans', [
      ['θα', 'will (future)', 'will'],
      ['σχέδιο', 'plan'],
      ['εβδομάδα', 'week'],
      ['μήνας', 'month'],
      ['χρόνος', 'year / time', 'year', 'time'],
      ['ταξίδι', 'trip / journey', 'trip', 'journey'],
      ['επόμενος', 'next'],
    ], [
      ['Αύριο θα πάω στη δουλειά με το μετρό.', 'Tomorrow I will go to work by metro.', 'Tomorrow I will take the metro to work.', 'I will go to work by metro tomorrow.', 'Tomorrow I am going to work by metro.'],
      ['Τι θα κάνεις την επόμενη εβδομάδα;', 'What will you do next week?', 'What are you doing next week?', 'What are you going to do next week?'],
      ['Τον επόμενο μήνα θα πάμε ταξίδι στην Κρήτη.', 'Next month we will go on a trip to Crete.', 'Next month we are going on a trip to Crete.', 'Next month we will take a trip to Crete.'],
      ['Έχεις σχέδια για το καλοκαίρι;', 'Do you have plans for the summer?', 'Do you have any plans for the summer?', 'Have you got plans for the summer?', 'Have you got any plans for the summer?'],
      ['Θα σου τηλεφωνήσω το βράδυ.', 'I will call you in the evening.', 'I will phone you in the evening.', 'I will call you tonight.', 'I will phone you this evening.', 'I will call you this evening.'],
      ['Του χρόνου θα μάθω ιταλικά.', 'Next year I will learn Italian.', 'I will learn Italian next year.', 'Next year I am going to learn Italian.'],
    ]),
    L('Telling a story', [
      ['πρώτα', 'first'],
      ['μετά', 'then / afterwards / after', 'then', 'afterwards', 'after'],
      ['ξαφνικά', 'suddenly'],
      ['πέρσι', 'last year'],
      ['πριν', 'before / ago', 'before', 'ago'],
      ['τελικά', 'in the end / finally', 'in the end', 'finally', 'eventually'],
    ], [
      ['Πρώτα φάγαμε και μετά πήγαμε σινεμά.', 'First we ate and then we went to the cinema.', 'First we ate, then we went to the cinema.', 'First we ate and afterwards we went to the cinema.', 'First we ate and then we went to the movies.'],
      ['Πέρσι πήγα στο Λονδίνο.', 'Last year I went to London.', 'I went to London last year.', '=Πήγα στο Λονδίνο πέρσι.'],
      ['Ξαφνικά άρχισε να βρέχει.', 'Suddenly it started to rain.', 'Suddenly it began to rain.', 'Suddenly it started raining.', 'Suddenly it began raining.'],
      ['Ήρθα στην Ελλάδα πριν από δύο χρόνια.', 'I came to Greece two years ago.', '~Ήρθα στην Ελλάδα πριν δύο χρόνια.'],
      ['Τελικά δεν πήγαμε πουθενά.', 'In the end we did not go anywhere.', 'In the end we went nowhere.', 'We did not go anywhere in the end.', 'In the end, we did not go anywhere.'],
      ['Πριν το φαγητό πίνουμε ούζο.', 'Before the meal we drink ouzo.', 'Before the food we drink ouzo.', 'We drink ouzo before the meal.', 'We drink ouzo before eating.'],
    ]),
  ], { title: 'Το τηλεφώνημα', lines: [
    ['Γιαγιά', 'Γεια σου, Μαρία! Πώς ήταν το ταξίδι;', 'Hi, Maria! How was the trip?'],
    ['Μαρία', 'Πολύ ωραίο, γιαγιά! Πήγαμε στη Νάξο.', 'Very nice, Grandma! We went to Naxos.'],
    ['Γιαγιά', 'Τι κάνατε εκεί;', 'What did you do there?'],
    ['Μαρία', 'Κολυμπήσαμε κάθε μέρα και φάγαμε πολύ ψάρι.', 'We swam every day and ate a lot of fish.'],
    ['Γιαγιά', 'Και πότε θα έρθεις να με δεις;', 'And when will you come to see me?'],
    ['Μαρία', 'Την Κυριακή! Θα φέρω και φωτογραφίες.', 'On Sunday! I will bring photos too.'],
  ], q: [['Where did Maria go?', ['Naxos', 'Crete', 'Athens']], ['When will she visit her grandmother?', ['On Sunday', 'Tomorrow', 'Next month']]] }),
);

Object.assign(C.gloss, {
  'σου': 'you / your (informal)', 'σας': 'you / your (polite, plural)', 'μου': 'me / my', 'μας': 'us / our', 'σε': 'you (object) / in, at, to',
  'με': 'me / with, by', 'λένε': '(they) call / say', 'μαρία': 'Maria (name)', 'κύριε': 'Mr (addressing a man)', 'νίκο': 'Nikos (addressing him)',
  'νίκος': 'Nikos (name)', 'μαμά': 'Mum', 'τι': 'what', 'κάνεις': '(you) do (τι κάνεις = how are you)', 'κάνετε': '(you) do (polite, plural)',
  'καλά': 'well / fine', 'πώς': 'how', 'η': 'the (f.)', 'ο': 'the (m.)', 'το': 'the (n.) / it', 'τον': 'the (m., object) / him', 'την': 'the (f., object) / her',
  'τη': 'the (f., object) / her', 'τα': 'the (n. plural) / them', 'οι': 'the (plural)', 'του': 'of the / his', 'ελένη': 'Eleni (name)',
  'είσαι': '(you) are', 'είστε': '(you) are (polite, plural)', 'είναι': 'is / are', 'είμαστε': '(we) are', 'γιώργος': 'Giorgos (name)',
  'γιώργο': 'Giorgos (object form)', 'άννα': 'Anna (name)', 'και': 'and / also', 'κώστας': 'Kostas (name)', 'χαίρω': '(I) am glad (χαίρω πολύ = nice to meet you)',
  'πολύ': 'very / a lot', 'σοφία': 'Sofia (name)', 'αθήνα': 'Athens', 'θεσσαλονίκη': 'Thessaloniki', 'ωραία': 'nice / great', 'μικρή': 'small',
  'λέγεται': 'is called', 'λέγομαι': '(I) am called', 'λέγεσαι': '(you) are called', 'έχω': '(I) have', 'έχεις': '(you) have', 'έχει': 'has / there is',
  'έχετε': '(you) have (polite, plural)', 'έναν': 'a / one (m., object)', 'αδερφό': 'brother (object form)', 'αδελφό': 'brother (object form)',
  'αδελφή': 'sister', 'μία': 'a / one (f.)', 'μια': 'a / one (f.)', 'κρήτη': 'Crete', 'αδέρφια': 'brothers and sisters', 'αδέλφια': 'brothers and sisters',
  'κόρες': 'daughters', 'σκύλο': 'dog (object form)', 'φίλη': 'friend (woman)', 'γάτες': 'cats', 'ποιος': 'who', 'δεν': 'not',
  'παιδιά': 'children', 'μένει': 'lives', 'στην': 'in / to the (f.)', 'στη': 'in / to the (f.)', 'στο': 'in / to the (n.)', 'στον': 'in / to the (m.)',
  'στις': 'at / to the (f. plural)', 'στα': 'in / to the (n. plural)', 'πάτρα': 'Patras', 'πόσων': 'how many (πόσων χρονών = how old)',
  'ψηλή': 'tall', 'αλλά': 'but', 'δυνατός': 'strong', 'γιάννης': 'Giannis (name)', 'καφέ': 'coffee (object form)', 'πίνω': '(I) drink',
  'χωρίς': 'without', 'θέλεις': '(you) want', 'θέλετε': '(you) want (polite, plural)', 'ή': 'or', 'χυμό': 'juice (object form)', 'ζεστός': 'hot / warm',
  'ήθελα': '(I) wanted (θα ήθελα = I would like)', 'λεμόνι': 'lemon', 'αρέσει': 'pleases (μου αρέσει = I like)', 'αρέσουν': 'please (μου αρέσουν = I like them)',
  'τρώει': 'eats', 'χωριάτικη': 'village-style (χωριάτικη σαλάτα = Greek salad)', 'φέτα': 'feta', 'ελιές': 'olives', 'για': 'for / about',
  'πάρετε': '(you) will have / take (polite)', 'πάρεις': '(you) will have / take', 'πάρω': '(I) will have / take', 'μουσακά': 'moussaka',
  'νόστιμο': 'tasty', 'νόστιμα': 'tasty', 'λογαριασμό': 'bill (object form)', 'κάποιο': 'some / any', 'φέρνει': 'brings', 'μέρες': 'days',
  'μέρα': 'day', 'μέχρι': 'until / to', 'ως': 'until / as', 'τρώμε': '(we) eat', 'μάθημα': 'lesson / class', 'ελληνικών': 'of Greek (μάθημα ελληνικών = Greek lesson)',
  'αγαπημένη': 'favourite', 'κάνει': 'does / costs / makes (weather)', 'αυτό': 'this / it', 'κάνουν': '(they) cost / do', 'μήλα': 'apples', 'μήλο': 'apple',
  'ακριβό': 'expensive', 'ακριβές': 'expensive', 'φτηνό': 'cheap', 'εισιτήριο': 'ticket', 'μόνο': 'only', 'υπάρχει': 'there is', 'εδώ': 'here',
  'δίπλα': 'next to', 'μεγάλο': 'big', 'μεγάλη': 'big', 'δρόμο': 'street (object form)', 'πηγαίνετε': 'go (polite command) / (you) go', 'πήγαινε': 'go (command)',
  'στρίψτε': 'turn (polite command)', 'στρίψε': 'turn (command)', 'ξενοδοχείο': 'hotel', 'πάμε': "(we) go / let's go", 'πόδια': 'feet / legs',
  'γρήγορο': 'fast', 'παίρνω': '(I) take', 'αεροδρόμιο': 'airport', 'φεύγει': 'leaves', 'βιβλίο': 'book', 'τώρα': 'now', 'ακούμε': '(we) listen',
  'μουσική': 'music', 'βλέπουν': '(they) watch / see', 'ταινία': 'film', 'γράμμα': 'letter', 'μένεις': '(you) live', 'μένετε': '(you) live (polite, plural)',
  'μιλάτε': '(you) speak (polite, plural)', 'μιλάς': '(you) speak', 'μιλώ': '(I) speak', 'λίγα': 'a little / a few', 'χρόνο': 'year / time (object form)',
  'πιο': 'more', 'δασκάλα': 'teacher (woman)', 'σχολείο': 'school', 'κέντρο': 'centre', 'κατερίνα': 'Katerina (name)', 'φοιτήτρια': 'student (woman)',
  'κόκκινο': 'red', 'ουρανός': 'sky', 'πράσινο': 'green', 'μπλούζα': 'top / T-shirt', 'μαύρο': 'black', 'λεμόνια': 'lemons', 'κίτρινα': 'yellow',
  'φοράει': 'wears / is wearing', 'άσπρο': 'white', 'καινούργιο': 'new', 'αυτά': 'these / they', 'μικρά': 'small', 'φοράς': '(you) wear',
  'φοράτε': '(you) wear (polite, plural)', 'μπορώ': '(I) can', 'να': 'to (before a verb)', 'δοκιμάσω': '(to) try (on)', 'χρειάζομαι': '(I) need',
  'ζεστό': 'warm / hot', 'πληρώσω': '(to) pay', 'ανοίγει': 'opens', 'αγοράζεις': '(you) buy', 'νούμερο': 'number / size', 'μικρό': 'small',
  'κοιμάται': 'sleeps', 'δωμάτια': 'rooms', 'πίνουμε': '(we) drink', 'αμέσως': 'immediately', 'μαζί': 'together', 'τρως': '(you) eat',
  'βράδυ': 'evening / night', 'τρεις': 'three', 'συναντιόμαστε': '(we) meet', 'καιρό': 'weather (object form)', 'πάρε': 'take (command)',
  'ομπρέλα': 'umbrella', 'χειμώνα': 'winter (object form)', 'φυσάει': 'is blowing (wind)', 'πολύς': 'much / a lot of', 'ήλιο': 'sun (object form)',
  'βγαίνει': 'comes out / goes out', 'πηγαίνουμε': '(we) go', 'ποια': 'which / who (f.)', 'πολλά': 'many / a lot', 'λουλούδια': 'flowers',
  'συχνά': 'often', 'βουνά': 'mountains', 'κρύος': 'cold', 'ελεύθερο': 'free', 'αγόρια': 'boys', 'παίζουν': '(they) play', 'χορεύει': 'dances',
  'κάθε': 'every / each', 'πήγαμε': '(we) went', 'έφαγες': '(you) ate', 'έκανες': '(you) did', 'σαββατοκύριακο': 'weekend', 'πολλή': 'much / a lot of',
  'επόμενη': 'next', 'επόμενο': 'next', 'μήνα': 'month (object form)', 'σχέδια': 'plans', 'τηλεφωνήσω': '(to) call, phone',
  'χρόνου': 'year (του χρόνου = next year)', 'μάθω': '(to) learn', 'ιταλικά': 'Italian (language)', 'φάγαμε': '(we) ate', 'σινεμά': 'cinema',
  'λονδίνο': 'London', 'άρχισε': 'started / began', 'ήρθα': '(I) came', 'χρόνια': 'years', 'πουθενά': 'anywhere / nowhere', 'ούζο': 'ouzo',
  'εφτά': 'seven', 'χτες': 'yesterday', 'χάρηκα': 'nice to meet you (literally: I was glad)',
  'εσένα': 'you (stressed object form)', 'α': 'oh / ah', 'ωραίες': 'nice / beautiful', 'παραλίες': 'beaches', 'καλό': 'good', 'καλή': 'good',
  'κοίτα': 'look (command)', 'οικογένειά': 'family (accented before μου)', 'σουβλάκι': 'souvlaki', 'πατάτες': 'potatoes / chips',
  'προτείνετε': '(you) recommend (polite)', 'γεμιστά': 'stuffed vegetables', 'ποτό': 'drink', 'κιλό': 'kilo', 'κιλά': 'kilos', 'κρασί': 'wine',
  'ντομάτες': 'tomatoes', 'φρέσκες': 'fresh', 'κυρία': 'madam / Mrs / lady', 'ενάμισι': 'one and a half', 'εγγονό': 'grandson (object form)',
  'ακρόπολη': 'Acropolis', 'λεπτά': 'minutes', 'πάρτε': 'take (polite command)', 'αλήθεια': 'really / truth', 'κείμενα': 'texts',
  'ισπανικά': 'Spanish (language)', 'δουλέψω': '(to) work', 'μαδρίτη': 'Madrid', 'ήδη': 'already', 'βοηθήσω': '(to) help', 'ψάχνω': '(I) look for',
  'γάμο': 'wedding (object form)', 'χρώμα': 'colour', 'ωραίο': 'nice / beautiful', 'δοκιμάσετε': '(to) try (on) (polite)', 'δημήτρη': 'Dimitris (addressing him)',
  'ξύπνα': 'wake up (command)', 'ακόμα': 'more / still / yet', 'αυγά': 'eggs', 'μέλι': 'honey', 'πορτοκάλι': 'orange', 'εντάξει': 'OK / all right',
  'τίποτα': 'nothing / anything', 'γιατί': 'why / because', 'ότι': 'that', 'βρέξει': '(to) rain', 'τότε': 'then', 'ιδέα': 'idea', 'ήταν': 'was / were',
  'νάξο': 'Naxos (object form)', 'κάνατε': '(you) did (plural)', 'εκεί': 'there', 'κολυμπήσαμε': '(we) swam', 'πότε': 'when', 'έρθεις': '(to) come',
  'δεις': '(to) see', 'φέρω': '(to) bring', 'φωτογραφίες': 'photos',
});
})();
