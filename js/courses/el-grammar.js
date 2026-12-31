// OpenFluent grammar for Greek: topics with drills (A1 to C2) and verb tables. Same formats as grammar.js; loads with the course.
// The right answer comes first in every drill. Topic ids never change: progress refers to them.
window.OL_GRAMMAR = window.OL_GRAMMAR || {};
window.OL_GRAMMAR.el = {
  pron: ['εγώ', 'εσύ', 'αυτός / αυτή', 'εμείς', 'εσείς', 'αυτοί / αυτές'],
  pastNote: 'The past column shows the aorist, the simple past for finished actions: γράφω → έγραψα (I wrote). The stress moves back to the third syllable from the end, so two-syllable verbs add έ- or ή- (έγραψα, ήπια) and lose it in the we and you forms (γράψαμε). Είμαι, έχω, θέλω and ξέρω have no everyday aorist, so the table shows their only past: ήμουν, είχα, ήθελα, ήξερα.',
  topics: [
    { id: 'gender', t: 'Gender and the article: ο, η, το', lv: 'A1',
      body: `<p>Every noun is masculine, feminine or neuter, and the article shows it: <b>ο</b> (masculine), <b>η</b> (feminine), <b>το</b> (neuter). The ending usually tells you: <b>-ος, -ας, -ης</b> are mostly masculine, <b>-α, -η</b> feminine, <b>-ο, -ι, -μα</b> neuter.</p>
<table><tr><td></td><td>the</td><td>a</td><td>example</td></tr><tr><td>masculine</td><td>ο</td><td>ένας</td><td>ο δρόμος</td></tr><tr><td>feminine</td><td>η</td><td>μία / μια</td><td>η θάλασσα</td></tr><tr><td>neuter</td><td>το</td><td>ένα</td><td>το σπίτι</td></tr></table>
<p>Greek uses the article much more than English, even with names and abstract ideas: <b>ο Νίκος</b>, <b>η ζωή</b>.</p>`,
      d: [
        ['___ θάλασσα είναι ζεστή.', ['Η', 'Ο', 'Το'], 'The sea is warm.'],
        ['___ σπίτι είναι μεγάλο.', ['Το', 'Η', 'Ο'], 'The house is big.'],
        ['___ δρόμος είναι μακρύς.', ['Ο', 'Η', 'Το'], 'The road is long.'],
        ['Έχω ___ αδερφό.', ['έναν', 'μία', 'ένα'], 'I have a brother.'],
        ['Θέλω ___ καφέ, παρακαλώ.', ['έναν', 'μια', 'ένα'], 'I would like a coffee, please.'],
        ['___ πρόβλημα είναι σοβαρό.', ['Το', 'Ο', 'Η'], 'The problem is serious.'],
      ] },
    { id: 'plural', t: 'Plural nouns', lv: 'A1',
      body: `<p>Plurals depend on the ending. The plural articles are <b>οι</b> (masculine and feminine) and <b>τα</b> (neuter).</p>
<table><tr><td>singular</td><td>plural</td></tr><tr><td>ο δρόμος</td><td>οι δρόμοι</td></tr><tr><td>ο άντρας</td><td>οι άντρες</td></tr><tr><td>η γυναίκα</td><td>οι γυναίκες</td></tr><tr><td>η πόλη</td><td>οι πόλεις</td></tr><tr><td>το βιβλίο</td><td>τα βιβλία</td></tr><tr><td>το σπίτι</td><td>τα σπίτια</td></tr><tr><td>το πρόβλημα</td><td>τα προβλήματα</td></tr></table>`,
      d: [
        ['Τα ___ είναι ακριβά.', ['βιβλία', 'βιβλίο', 'βιβλίος'], 'The books are expensive.'],
        ['Οι ___ δουλεύουν πολύ.', ['γυναίκες', 'γυναίκα', 'γυναίκας'], 'The women work a lot.'],
        ['Στην Ελλάδα υπάρχουν πολλές ωραίες ___.', ['πόλεις', 'πόλη', 'πόλης'], 'There are many beautiful cities in Greece.'],
        ['Έχουμε δύο ___.', ['προβλήματα', 'πρόβλημα', 'προβλήματος'], 'We have two problems.'],
        ['___ φίλοι μου είναι εδώ.', ['Οι', 'Τα', 'Ο'], 'My friends are here.'],
        ['Τα ___ στο χωριό είναι άσπρα.', ['σπίτια', 'σπίτι', 'σπιτιού'], 'The houses in the village are white.'],
      ] },
    { id: 'present', t: 'Present tense: γράφω and μιλάω', lv: 'A1',
      body: `<p>There are two main groups. Group 1 has the stress on the stem (<b>γράφω</b>); group 2 has it on the ending (<b>μιλάω</b>, also written <b>μιλώ</b>).</p>
<table><tr><td></td><td>γράφω (write)</td><td>μιλάω (speak)</td></tr><tr><td>εγώ</td><td>γράφω</td><td>μιλάω</td></tr><tr><td>εσύ</td><td>γράφεις</td><td>μιλάς</td></tr><tr><td>αυτός</td><td>γράφει</td><td>μιλάει</td></tr><tr><td>εμείς</td><td>γράφουμε</td><td>μιλάμε</td></tr><tr><td>εσείς</td><td>γράφετε</td><td>μιλάτε</td></tr><tr><td>αυτοί</td><td>γράφουν</td><td>μιλάνε</td></tr></table>
<p>The pronoun is usually left out: the ending already says who.</p>`,
      d: [
        ['Εσύ ___ ελληνικά;', ['μιλάς', 'μιλάω', 'μιλάνε'], 'Do you speak Greek?'],
        ['Εμείς ___ στην Αθήνα.', ['μένουμε', 'μένω', 'μένετε'], 'We live in Athens.'],
        ['Ο Νίκος ___ ένα γράμμα.', ['γράφει', 'γράφεις', 'γράφουμε'], 'Nikos is writing a letter.'],
        ['Τι ___ εσείς;', ['πίνετε', 'πίνουμε', 'πίνει'], 'What are you drinking?'],
        ['Τα παιδιά ___ στον κήπο.', ['παίζουν', 'παίζει', 'παίζω'], 'The children are playing in the garden.'],
        ['Εγώ ___ πολύ τη μουσική.', ['αγαπάω', 'αγαπάς', 'αγαπάνε'], 'I love music very much.'],
      ] },
    { id: 'beinghave', t: 'είμαι and έχω', lv: 'A1',
      body: `<p><b>είμαι</b> (I am) and <b>έχω</b> (I have) are the most useful verbs. Age uses <b>είμαι … χρονών</b>, and many feelings use <b>έχω</b>.</p>
<table><tr><td></td><td>είμαι</td><td>έχω</td></tr><tr><td>εγώ</td><td>είμαι</td><td>έχω</td></tr><tr><td>εσύ</td><td>είσαι</td><td>έχεις</td></tr><tr><td>αυτός</td><td>είναι</td><td>έχει</td></tr><tr><td>εμείς</td><td>είμαστε</td><td>έχουμε</td></tr><tr><td>εσείς</td><td>είστε</td><td>έχετε</td></tr><tr><td>αυτοί</td><td>είναι</td><td>έχουν</td></tr></table>
<p><b>Έχει ήλιο.</b> = It is sunny. <b>Έχεις δίκιο.</b> = You are right.</p>`,
      d: [
        ['Εμείς ___ από την Αγγλία.', ['είμαστε', 'είστε', 'είναι'], 'We are from England.'],
        ['Εσύ ___ πολύ ωραία μάτια.', ['έχεις', 'έχει', 'είσαι'], 'You have very beautiful eyes.'],
        ['Η Μαρία ___ είκοσι χρονών.', ['είναι', 'έχει', 'είμαι'], 'Maria is twenty years old.'],
        ['Εσείς ___ παιδιά;', ['έχετε', 'είστε', 'έχουμε'], 'Do you have children?'],
        ['Εγώ δεν ___ κουρασμένος.', ['είμαι', 'έχω', 'είναι'], 'I am not tired.'],
        ['Σήμερα ___ πολύ ήλιο.', ['έχει', 'είναι', 'είμαι'], 'It is very sunny today.'],
      ] },
    { id: 'acc', t: 'The object form (accusative)', lv: 'A1',
      body: `<p>A direct object, and every noun after a preposition like <b>σε, με, για, από</b>, goes into the accusative. Masculine nouns change most: they lose final <b>-ς</b>, and the article becomes <b>τον</b>.</p>
<table><tr><td></td><td>subject</td><td>object</td></tr><tr><td>masculine</td><td>ο φίλος</td><td>τον φίλο</td></tr><tr><td>masculine</td><td>ο πατέρας</td><td>τον πατέρα</td></tr><tr><td>feminine</td><td>η μητέρα</td><td>τη(ν) μητέρα</td></tr><tr><td>neuter</td><td>το παιδί</td><td>το παιδί</td></tr></table>
<p><b>σε</b> + article contracts: <b>στον, στη(ν), στο</b>: <b>πάω στην παραλία</b>.</p>`,
      d: [
        ['Βλέπω ___ φίλο μου.', ['τον', 'ο', 'του'], 'I see my friend.'],
        ['Περιμένω τον ___.', ['πατέρα', 'πατέρας', 'πατέρες'], 'I am waiting for my father.'],
        ['Πάμε ___ θάλασσα.', ['στη', 'στο', 'στον'], 'Let us go to the sea.'],
        ['Μιλάω με τον ___.', ['γιατρό', 'γιατρός', 'γιατρού'], 'I am talking to the doctor.'],
        ['Πίνω ___ καφέ μου.', ['τον', 'το', 'τη'], 'I am drinking my coffee.'],
        ['Έρχομαι από ___ σταθμό.', ['τον', 'ο', 'η'], 'I am coming from the station.'],
      ] },
    { id: 'adjagree', t: 'Adjectives: καλός, καλή, καλό', lv: 'A1',
      body: `<p>Adjectives agree with their noun in gender, number and case. Most follow <b>-ος, -η, -ο</b>; some, after a vowel, have <b>-α</b> in the feminine (<b>νέος, νέα, νέο</b>).</p>
<table><tr><td></td><td>singular</td><td>plural</td></tr><tr><td>masculine</td><td>καλός</td><td>καλοί</td></tr><tr><td>feminine</td><td>καλή</td><td>καλές</td></tr><tr><td>neuter</td><td>καλό</td><td>καλά</td></tr></table>
<p>A few common ones do not change at all: <b>μπλε, γκρι, ροζ</b>.</p>`,
      d: [
        ['Η πόλη είναι πολύ ___.', ['ωραία', 'ωραίος', 'ωραίο'], 'The city is very beautiful.'],
        ['Έχω ένα ___ αυτοκίνητο.', ['καινούργιο', 'καινούργια', 'καινούργιος'], 'I have a new car.'],
        ['Οι δρόμοι είναι ___.', ['στενοί', 'στενές', 'στενό'], 'The streets are narrow.'],
        ['Θέλω μια ___ μπύρα.', ['κρύα', 'κρύο', 'κρύος'], 'I want a cold beer.'],
        ['Τα φρούτα είναι ___.', ['φρέσκα', 'φρέσκο', 'φρέσκες'], 'The fruit is fresh.'],
        ['Ο καφές είναι ___.', ['ζεστός', 'ζεστή', 'ζεστό'], 'The coffee is hot.'],
      ] },
    { id: 'poss', t: 'My, your: μου, σου', lv: 'A1',
      body: `<p>Possessives are short words placed <b>after</b> the noun, with the article in front: <b>το σπίτι μου</b> = my house.</p>
<table><tr><td>μου</td><td>my</td><td>μας</td><td>our</td></tr><tr><td>σου</td><td>your</td><td>σας</td><td>your (plural, polite)</td></tr><tr><td>του / της</td><td>his / her</td><td>τους</td><td>their</td></tr></table>
<p>If the noun is stressed on the third syllable from the end, it gets a second accent: <b>το όνομά μου</b>, <b>η οικογένειά της</b>. For “my own” use <b>δικός μου</b>.</p>`,
      d: [
        ['Πώς είναι η μητέρα ___, Νίκο;', ['σου', 'σε', 'εσύ'], 'How is your mother, Nikos?'],
        ['Το ___ μου είναι Άννα.', ['όνομά', 'όνομα', 'ονόματος'], 'My name is Anna.'],
        ['Η Ελένη και ο άντρας ___ μένουν εδώ.', ['της', 'τη', 'αυτή'], 'Eleni and her husband live here.'],
        ['Αυτό είναι το σπίτι ___. Εμείς μένουμε εδώ.', ['μας', 'σας', 'τους'], 'This is our house. We live here.'],
        ['Τα παιδιά και ο σκύλος ___ είναι στον κήπο.', ['τους', 'τα', 'τις'], 'The children and their dog are in the garden.'],
        ['Αυτό το αυτοκίνητο είναι ___ μου.', ['δικό', 'δικός', 'δική'], 'This car is mine.'],
      ] },
    { id: 'neg', t: 'Negation: δεν and μην', lv: 'A1',
      body: `<p><b>δεν</b> negates ordinary statements and questions: <b>Δεν ξέρω.</b> <b>μην</b> is used with <b>να</b>, in wishes and in negative commands: <b>Μην ανησυχείς!</b> <b>Θέλω να μην αργήσεις.</b></p>
<p>Before most consonants both may drop the final <b>-ν</b>: <b>δε θέλω</b>, <b>μη φύγεις</b>. Double negatives are normal: <b>Δεν είδα κανέναν.</b> = I saw nobody. <b>Δεν θέλω τίποτα.</b> = I want nothing.</p>`,
      d: [
        ['___ καταλαβαίνω.', ['Δεν', 'Μην', 'Όχι'], 'I do not understand.'],
        ['___ φοβάσαι, δεν είναι τίποτα!', ['Μη', 'Όχι', 'Χωρίς'], 'Do not be afraid, it is nothing!'],
        ['Δεν είδα ___ στο γραφείο.', ['κανέναν', 'κανένας', 'όλοι'], 'I did not see anyone at the office.'],
        ['Σου είπα να ___ αργήσεις.', ['μην', 'δεν', 'όχι'], 'I told you not to be late.'],
        ['Δεν θέλω ___, ευχαριστώ.', ['τίποτα', 'κανένας', 'όλα'], 'I do not want anything, thank you.'],
        ['Ο Γιώργος ___ πίνει καφέ.', ['δεν', 'μην', 'μη'], 'Giorgos does not drink coffee.'],
      ] },
    { id: 'aorist', t: 'The simple past: έγραψα', lv: 'A2',
      body: `<p>The aorist tells of a finished action: <b>Χθες έγραψα ένα γράμμα.</b> It is built on a special stem (often with <b>-σ-</b> or <b>-ψ-</b>) and its stress always falls on the third syllable from the end. Short verbs add <b>έ-</b> to carry it.</p>
<table><tr><td>present</td><td>past</td></tr><tr><td>γράφω</td><td>έγραψα, γράψαμε</td></tr><tr><td>διαβάζω</td><td>διάβασα</td></tr><tr><td>μιλάω</td><td>μίλησα</td></tr><tr><td>αγοράζω</td><td>αγόρασα</td></tr></table>
<p>Many common verbs are irregular: <b>πάω → πήγα, τρώω → έφαγα, βλέπω → είδα, λέω → είπα, έρχομαι → ήρθα, παίρνω → πήρα, πίνω → ήπια</b>.</p>`,
      d: [
        ['Χθες ___ ένα ωραίο βιβλίο.', ['διάβασα', 'διαβάζω', 'θα διαβάσω'], 'Yesterday I read a good book.'],
        ['Πέρσι ___ στην Κρήτη.', ['πήγαμε', 'πάμε', 'πηγαίνουμε'], 'Last year we went to Crete.'],
        ['Τι ___ χθες το μεσημέρι;', ['έφαγες', 'τρως', 'θα φας'], 'What did you eat yesterday at lunchtime?'],
        ['Ο Νίκος ___ ένα γράμμα στη γιαγιά του.', ['έγραψε', 'έγραψα', 'γράψαμε'], 'Nikos wrote a letter to his grandmother.'],
        ['Εσείς ___ την ταινία;', ['είδατε', 'είδαν', 'είδα'], 'Did you see the film?'],
        ['Τα παιδιά ___ αργά χθες βράδυ.', ['ήρθαν', 'ήρθε', 'ήρθαμε'], 'The children came late last night.'],
      ] },
    { id: 'imperf', t: 'The past continuous: έγραφα', lv: 'A2',
      body: `<p>The imperfect describes what was going on, or what used to happen: <b>Όταν ήμουν παιδί, έπαιζα στον δρόμο.</b> It uses the present stem with past endings.</p>
<table><tr><td>present</td><td>past continuous</td><td>simple past</td></tr><tr><td>γράφω</td><td>έγραφα</td><td>έγραψα</td></tr><tr><td>παίζω</td><td>έπαιζα</td><td>έπαιξα</td></tr><tr><td>μιλάω</td><td>μιλούσα</td><td>μίλησα</td></tr></table>
<p>Together: <b>Διάβαζα όταν χτύπησε το τηλέφωνο.</b> = I was reading when the phone rang.</p>`,
      d: [
        ['Όταν ήμουν μικρός, ___ κάθε μέρα ποδόσφαιρο.', ['έπαιζα', 'έπαιξα', 'θα παίξω'], 'When I was little, I played football every day.'],
        ['___ τηλεόραση όταν ήρθες.', ['Έβλεπα', 'Είδα', 'Θα δω'], 'I was watching TV when you came.'],
        ['Όταν ήμασταν παιδιά, κάθε καλοκαίρι ___ στο χωριό.', ['πηγαίναμε', 'πάμε', 'θα πάμε'], 'When we were children, every summer we used to go to the village.'],
        ['Όταν ζούσε, η γιαγιά μου ___ πάντα ιστορίες.', ['έλεγε', 'λέει', 'θα πει'], 'When she was alive, my grandmother always used to tell stories.'],
        ['Ενώ ___, χτύπησε το τηλέφωνο.', ['μιλούσαμε', 'μιλήσαμε', 'μιλάμε'], 'While we were talking, the phone rang.'],
        ['Παλιά ___ σε ένα μικρό διαμέρισμα.', ['μέναμε', 'μένουμε', 'θα μείνουμε'], 'We used to live in a small flat.'],
      ] },
    { id: 'future', t: 'The future with θα', lv: 'A2',
      body: `<p>The future is <b>θα</b> + verb. With the aorist stem it is a single event: <b>Θα γράψω αύριο.</b> = I will write tomorrow. With the present stem it is ongoing or repeated: <b>Θα γράφω κάθε μέρα.</b> = I will be writing every day.</p>
<table><tr><td>present</td><td>θα + single</td><td>θα + ongoing</td></tr><tr><td>γράφω</td><td>θα γράψω</td><td>θα γράφω</td></tr><tr><td>πάω</td><td>θα πάω</td><td>θα πηγαίνω</td></tr><tr><td>βλέπω</td><td>θα δω</td><td>θα βλέπω</td></tr><tr><td>τρώω</td><td>θα φάω</td><td>θα τρώω</td></tr></table>
<p>Negative: <b>δεν θα</b>: <b>Δεν θα έρθω.</b></p>`,
      d: [
        ['Αύριο ___ στη θάλασσα.', ['θα πάμε', 'πήγαμε', 'πηγαίναμε'], 'Tomorrow we will go to the sea.'],
        ['Θα σε ___ το βράδυ.', ['δω', 'είδα', 'βλέπω'], 'I will see you in the evening.'],
        ['Τι θα ___ απόψε;', ['φάμε', 'φάγαμε', 'τρώγαμε'], 'What will we eat tonight?'],
        ['Δεν ___ έρθω στο πάρτι.', ['θα', 'να', 'μη'], 'I will not come to the party.'],
        ['Από τον Σεπτέμβριο θα ___ κάθε μέρα.', ['δουλεύω', 'δούλεψα', 'δούλευα'], 'From September I will be working every day.'],
        ['Θα σου ___ αύριο.', ['τηλεφωνήσω', 'τηλεφώνησα', 'τηλεφωνούσα'], 'I will call you tomorrow.'],
      ] },
    { id: 'na', t: 'να + verb (I want to…)', lv: 'A2',
      body: `<p>Greek has no infinitive. After verbs like <b>θέλω, μπορώ, πρέπει, ξέρω, αρχίζω</b> you use <b>να</b> + a full verb form, which changes with the person: <b>Θέλω να φύγω.</b> = I want to leave. <b>Θέλεις να φύγεις;</b></p>
<p>As with θα, the aorist stem is for one action (<b>να γράψω</b>) and the present stem for an ongoing one (<b>να γράφω</b>). After <b>πρέπει</b> the person goes in the verb: <b>Πρέπει να φύγουμε.</b> = We must leave.</p>`,
      d: [
        ['Θέλω να ___ ελληνικά.', ['μάθω', 'έμαθα', 'θα μάθω'], 'I want to learn Greek.'],
        ['Μπορείς να με ___;', ['βοηθήσεις', 'βοηθήσω', 'βοήθησες'], 'Can you help me?'],
        ['Πρέπει να ___ τώρα, αργήσαμε.', ['φύγουμε', 'φύγαμε', 'φεύγαμε'], 'We have to leave now, we are late.'],
        ['Δεν ξέρει να ___.', ['κολυμπάει', 'κολύμπησε', 'κολυμπούσε'], 'She does not know how to swim.'],
        ['Θέλουν να ___ στην Ελλάδα.', ['ζήσουν', 'έζησαν', 'ζούσαν'], 'They want to live in Greece.'],
        ['Σου αρέσει να ___;', ['χορεύεις', 'χόρευες', 'θα χορεύεις'], 'Do you like dancing?'],
      ] },
    { id: 'clitic', t: 'Object pronouns: με, σε, τον', lv: 'A2',
      body: `<p>Short object pronouns go <b>before</b> the verb: <b>Σε αγαπάω.</b> = I love you. With a command they go after it: <b>Δώσ' το μου!</b></p>
<table><tr><td></td><td>direct (me, you…)</td><td>indirect (to me…)</td></tr><tr><td>εγώ</td><td>με</td><td>μου</td></tr><tr><td>εσύ</td><td>σε</td><td>σου</td></tr><tr><td>αυτός / αυτή / αυτό</td><td>τον / την / το</td><td>του / της / του</td></tr><tr><td>εμείς</td><td>μας</td><td>μας</td></tr><tr><td>εσείς</td><td>σας</td><td>σας</td></tr><tr><td>αυτοί / αυτές / αυτά</td><td>τους / τις / τα</td><td>τους</td></tr></table>
<p>With both: indirect first, <b>Μου το έδωσε.</b> = He gave it to me.</p>`,
      d: [
        ['Τον Νίκο; Δεν ___ ξέρω.', ['τον', 'την', 'το'], 'Nikos? I do not know him.'],
        ['Η Μαρία είναι εδώ; Θέλω να ___ δω.', ['τη', 'τον', 'τους'], 'Is Maria here? I want to see her.'],
        ['___ αγαπάω πολύ, μαμά.', ['Σε', 'Σου', 'Εσύ'], 'I love you very much, Mum.'],
        ['Πες ___ την αλήθεια!', ['μου', 'με', 'εμένα με'], 'Tell me the truth!'],
        ['Το βιβλίο; ___ το έδωσα χθες.', ['Σου', 'Σε', 'Εσύ'], 'The book? I gave it to you yesterday.'],
        ['Τα κλειδιά; Δεν ___ βρίσκω.', ['τα', 'τις', 'τους'], 'The keys? I cannot find them.'],
      ] },
    { id: 'compar', t: 'Comparing: πιο, -ότερος, από', lv: 'A2',
      body: `<p>The easy way is <b>πιο</b> + adjective: <b>πιο μεγάλος</b> = bigger. Many adjectives also have a one-word form in <b>-ότερος</b>: <b>μεγαλύτερος, μικρότερος, ψηλότερος</b>. “Than” is <b>από</b> + accusative, or <b>από ό,τι</b> before a clause.</p>
<p>The superlative is the article + comparative: <b>ο πιο ψηλός</b>, <b>ο καλύτερος</b> = the best. Irregular: <b>καλός → καλύτερος</b>, <b>κακός → χειρότερος</b>, <b>πολύ → περισσότερο</b>.</p>`,
      d: [
        ['Η Αθήνα είναι μεγαλύτερη ___ τη Θεσσαλονίκη.', ['από', 'σαν', 'όσο'], 'Athens is bigger than Thessaloniki.'],
        ['Αυτό το κρασί είναι ___ από το άλλο.', ['καλύτερο', 'καλότερο', 'πιο καλύτερο'], 'This wine is better than the other one.'],
        ['Είναι ο ___ φίλος μου.', ['καλύτερος', 'καλός', 'πιο καλά'], 'He is my best friend.'],
        ['Σήμερα κάνει ___ κρύο από χθες.', ['περισσότερο', 'πολύς', 'πιο πολύς'], 'Today it is colder than yesterday.'],
        ['Ο Γιάννης είναι πιο ___ από τον αδερφό του.', ['ψηλός', 'ψηλότερος', 'ψηλότατος'], 'Giannis is taller than his brother.'],
        ['Ο καιρός είναι ___ από ό,τι περιμέναμε.', ['χειρότερος', 'κακότερος', 'πιο χειρότερος'], 'The weather is worse than we expected.'],
      ] },
    { id: 'gen', t: 'The genitive: του, της', lv: 'A2',
      body: `<p>The genitive shows possession (“of”): <b>το σπίτι του Νίκου</b> = Nikos's house. It also follows some prepositions like <b>λόγω, εξαιτίας, κατά τη διάρκεια</b>.</p>
<table><tr><td></td><td>subject</td><td>genitive</td></tr><tr><td>masculine</td><td>ο φίλος</td><td>του φίλου</td></tr><tr><td>masculine</td><td>ο πατέρας</td><td>του πατέρα</td></tr><tr><td>feminine</td><td>η μητέρα</td><td>της μητέρας</td></tr><tr><td>feminine</td><td>η πόλη</td><td>της πόλης</td></tr><tr><td>neuter</td><td>το παιδί</td><td>του παιδιού</td></tr><tr><td>plural</td><td>οι φίλοι</td><td>των φίλων</td></tr></table>`,
      d: [
        ['Αυτό είναι το αυτοκίνητο του ___.', ['Νίκου', 'Νίκος', 'Νίκο'], "This is Nikos's car."],
        ['Το κέντρο της ___ είναι όμορφο.', ['πόλης', 'πόλη', 'πόλεις'], 'The centre of the town is beautiful.'],
        ['Πού είναι η τσάντα της ___;', ['μητέρας', 'μητέρα', 'μητέρες'], "Where is Mother's bag?"],
        ['Το δωμάτιο του ___ είναι μικρό.', ['παιδιού', 'παιδί', 'παιδιά'], "The child's room is small."],
        ['Τα σπίτια ___ χωριών είναι πέτρινα.', ['των', 'τα', 'οι'], 'The houses of the villages are made of stone.'],
        ['Το σχολείο έκλεισε λόγω της ___.', ['βροχής', 'βροχή', 'βροχές'], 'The school closed because of the rain.'],
      ] },
    { id: 'imper', t: 'Commands: γράψε, γράψτε', lv: 'A2',
      body: `<p>The imperative has a singular and a plural (also polite) form. The aorist stem gives one-off commands: <b>Γράψε!</b> <b>Γράψτε!</b> The present stem gives ongoing ones: <b>Γράφε!</b> <b>Γράφετε!</b></p>
<table><tr><td>verb</td><td>εσύ</td><td>εσείς</td></tr><tr><td>γράφω</td><td>γράψε</td><td>γράψτε</td></tr><tr><td>κλείνω</td><td>κλείσε</td><td>κλείστε</td></tr><tr><td>μιλάω</td><td>μίλησε</td><td>μιλήστε</td></tr><tr><td>έρχομαι</td><td>έλα</td><td>ελάτε</td></tr><tr><td>λέω</td><td>πες</td><td>πείτε</td></tr><tr><td>βλέπω</td><td>δες</td><td>δείτε</td></tr></table>
<p>Negative commands use <b>μην</b> + the να-form: <b>Μη γράψεις!</b> <b>Μη μιλάτε!</b></p>`,
      d: [
        ['___ την πόρτα, κάνει κρύο!', ['Κλείσε', 'Κλείνεις', 'Έκλεισε'], 'Close the door, it is cold!'],
        ['___ εδώ, παιδιά!', ['Ελάτε', 'Έλα', 'Έρχεστε'], 'Come here, children!'],
        ['___ μου την αλήθεια.', ['Πες', 'Λες', 'Είπες'], 'Tell me the truth.'],
        ['Κύριε, ___ παρακαλώ.', ['καθίστε', 'καθίσατε', 'κάθεστε να'], 'Sir, please take a seat.'],
        ['Μη ___ τόσο δυνατά!', ['φωνάζεις', 'φώναξε', 'φωνάζε'], 'Do not shout so loudly!'],
        ['___ αυτή την ταινία, είναι υπέροχη!', ['Δες', 'Είδες', 'Βλέπεις'], 'Watch this film, it is wonderful!'],
      ] },
    { id: 'aspect', t: 'Aspect: once or ongoing', lv: 'B1',
      body: `<p>Nearly every Greek verb has two stems: a present (ongoing) stem and an aorist (one-off) stem. After <b>θα, να, ας</b> and in commands you must choose.</p>
<table><tr><td></td><td>ongoing / repeated</td><td>one complete action</td></tr><tr><td>θα</td><td>θα διαβάζω (I will be reading)</td><td>θα διαβάσω (I will read)</td></tr><tr><td>να</td><td>να διαβάζω</td><td>να διαβάσω</td></tr><tr><td>command</td><td>διάβαζε</td><td>διάβασε</td></tr></table>
<p>Words like <b>κάθε μέρα, συνέχεια, πάντα</b> call for the ongoing stem; <b>αύριο, μια φορά, αμέσως</b> usually for the one-off stem.</p>`,
      d: [
        ['Από αύριο θα ___ γυμναστική κάθε πρωί.', ['κάνω', 'κάνει', 'έκανα'], 'From tomorrow I will exercise every morning.'],
        ['Θέλω να ___ αυτό το βιβλίο μέχρι την Κυριακή.', ['τελειώσω', 'τελειώνω', 'τελείωσα'], 'I want to finish this book by Sunday.'],
        ['Πρέπει να ___ περισσότερο νερό κάθε μέρα.', ['πίνεις', 'πίνει να', 'ήπιες'], 'You should drink more water every day.'],
        ['Θα σου ___ ένα μήνυμα μόλις φτάσω.', ['στείλω', 'στέλνω', 'έστειλα'], 'I will send you a message as soon as I arrive.'],
        ['Μην ___ συνέχεια στο κινητό!', ['κοιτάζεις', 'κοιτάζω', 'κοίταξες'], 'Do not keep looking at your phone!'],
        ['Ας ___ έναν καφέ πριν φύγουμε.', ['πιούμε', 'ήπιαμε', 'θα πίνουμε'], 'Let us have a coffee before we leave.'],
      ] },
    { id: 'passive', t: 'Verbs in -ομαι', lv: 'B1',
      body: `<p>Verbs ending in <b>-ομαι</b> are passive or reflexive in form: some are true passives (<b>γράφεται</b> = is written), some reflexive (<b>ντύνομαι</b> = I get dressed), and some are just ordinary verbs (<b>έρχομαι, κάθομαι, θυμάμαι</b>).</p>
<table><tr><td></td><td>present</td><td>simple past</td></tr><tr><td>εγώ</td><td>σηκώνομαι</td><td>σηκώθηκα</td></tr><tr><td>εσύ</td><td>σηκώνεσαι</td><td>σηκώθηκες</td></tr><tr><td>αυτός</td><td>σηκώνεται</td><td>σηκώθηκε</td></tr><tr><td>εμείς</td><td>σηκωνόμαστε</td><td>σηκωθήκαμε</td></tr><tr><td>εσείς</td><td>σηκώνεστε</td><td>σηκωθήκατε</td></tr><tr><td>αυτοί</td><td>σηκώνονται</td><td>σηκώθηκαν</td></tr></table>
<p>The agent goes with <b>από</b>: <b>Το σπίτι χτίστηκε από τον παππού μου.</b></p>`,
      d: [
        ['Κάθε πρωί ___ στις επτά.', ['σηκώνομαι', 'σηκώνω', 'σηκώθηκα'], 'Every morning I get up at seven.'],
        ['Πώς ___ αυτή η λέξη;', ['γράφεται', 'γράφει', 'γράφουμε'], 'How is this word written?'],
        ['Το σπίτι ___ το χίλια εννιακόσια τριάντα.', ['χτίστηκε', 'έχτισε', 'χτίζεται'], 'The house was built in 1930.'],
        ['Εμείς ___ πολύ καλά εδώ.', ['αισθανόμαστε', 'αισθάνονται', 'αισθάνεται'], 'We feel very good here.'],
        ['Εγώ δεν ___ το όνομά του.', ['θυμάμαι', 'θυμίζω', 'θυμάται'], 'I do not remember his name.'],
        ['Τα παιδιά ___ πολύ γρήγορα.', ['κουράζονται', 'κουράζεται', 'κουράζουν'], 'Children get tired very quickly.'],
      ] },
    { id: 'relative', t: 'Relative clauses: που, ο οποίος', lv: 'B1',
      body: `<p><b>που</b> is the everyday relative word for people and things, and it never changes: <b>ο άντρας που μένει εδώ</b>, <b>το βιβλίο που διάβασα</b>.</p>
<p>In formal style, or after a preposition, use <b>ο οποίος, η οποία, το οποίο</b>, which agree with the noun: <b>η εταιρεία για την οποία δουλεύω</b> = the company I work for.</p>
<p>Do not confuse <b>που</b> (who, which, that) with <b>πού</b> (where?) and with <b>ό,τι</b> (whatever).</p>`,
      d: [
        ['Ο άντρας ___ μένει δίπλα είναι γιατρός.', ['που', 'πού', 'ότι'], 'The man who lives next door is a doctor.'],
        ['___ είναι το σπίτι σου;', ['Πού', 'Που', 'Ό,τι'], 'Where is your house?'],
        ['Η εταιρεία για την ___ δουλεύω είναι γερμανική.', ['οποία', 'οποίο', 'οποίος'], 'The company I work for is German.'],
        ['Κάνε ___ θέλεις.', ['ό,τι', 'ότι', 'πού'], 'Do whatever you want.'],
        ['Το βιβλίο ___ μου έδωσες είναι υπέροχο.', ['που', 'πού', 'οποίος'], 'The book you gave me is wonderful.'],
        ['Ο φίλος με τον ___ μιλούσα είναι Ιταλός.', ['οποίο', 'οποία', 'οποίου'], 'The friend I was talking to is Italian.'],
      ] },
    { id: 'cond', t: 'Conditions with αν', lv: 'B1',
      body: `<p>For real conditions, <b>αν</b> + present or aorist, and the result with <b>θα</b> or a command: <b>Αν βρέξει, θα μείνουμε σπίτι.</b> = If it rains, we will stay at home.</p>
<p>After <b>αν</b> referring to the future, use the aorist stem without <b>θα</b>: <b>Αν έρθεις</b>, not <b>αν θα έρθεις</b>. For general truths use the present: <b>Αν ζεστάνεις τον πάγο, λιώνει.</b></p>`,
      d: [
        ['Αν ___ αύριο, θα πάμε στο μουσείο.', ['βρέξει', 'θα βρέξει', 'έβρεξε'], 'If it rains tomorrow, we will go to the museum.'],
        ['Αν έρθεις νωρίς, ___ μαζί.', ['θα φάμε', 'φάγαμε', 'τρώγαμε'], 'If you come early, we will eat together.'],
        ['Αν δεν ___, θα αργήσουμε.', ['βιαστούμε', 'βιαστήκαμε', 'θα βιαστούμε'], 'If we do not hurry, we will be late.'],
        ['Αν σε πάρει τηλέφωνο, ___ του την αλήθεια.', ['πες', 'είπες', 'λέει'], 'If he calls you, tell him the truth.'],
        ['___ έχεις χρόνο, έλα το βράδυ.', ['Αν', 'Ότι', 'Που'], 'If you have time, come in the evening.'],
        ['Αν ζεσταίνεις το νερό, ___.', ['βράζει', 'θα έβραζε', 'έβρασε'], 'If you heat water, it boils.'],
      ] },
    { id: 'would', t: 'Would: θα + past continuous', lv: 'B1',
      body: `<p><b>θα</b> + the imperfect means “would”: <b>Θα ήθελα έναν καφέ.</b> = I would like a coffee. <b>Θα ερχόμουν, αλλά είμαι άρρωστη.</b> = I would come, but I am ill.</p>
<p>In unreal conditions: <b>αν</b> + imperfect, <b>θα</b> + imperfect: <b>Αν είχα λεφτά, θα ταξίδευα.</b> = If I had money, I would travel. <b>Θα έπρεπε</b> = should, ought to.</p>`,
      d: [
        ['___ ένα ποτήρι νερό, παρακαλώ.', ['Θα ήθελα', 'Ήθελα θα', 'Θα θέλω να'], 'I would like a glass of water, please.'],
        ['Αν είχα χρόνο, θα ___ περισσότερο.', ['διάβαζα', 'διαβάσω', 'διάβασα'], 'If I had time, I would read more.'],
        ['Αν ήμουν εσύ, δεν θα ___.', ['πήγαινα', 'πάω', 'πήγα'], 'If I were you, I would not go.'],
        ['Θα ___ να ζητήσεις συγγνώμη.', ['έπρεπε', 'πρέπει να', 'έπρεπα'], 'You ought to apologise.'],
        ['Αν ___ πλούσιος, θα αγόραζα ένα νησί.', ['ήμουν', 'είμαι', 'θα είμαι'], 'If I were rich, I would buy an island.'],
        ['Θα ___ μαζί σας, αλλά δουλεύω.', ['ερχόμουν', 'έρθω', 'ήρθα'], 'I would come with you, but I am working.'],
      ] },
    { id: 'reported', t: 'Reported speech: ότι, πως, αν', lv: 'B1',
      body: `<p>Statements are reported with <b>ότι</b> or <b>πως</b> (both “that”): <b>Είπε ότι είναι κουρασμένη.</b> Greek does not shift the tense: what was present stays present.</p>
<p>Questions: yes/no questions use <b>αν</b> (whether): <b>Με ρώτησε αν θέλω καφέ.</b> Others keep their question word: <b>Με ρώτησε πού μένω.</b> Commands use <b>να</b>: <b>Μου είπε να περιμένω.</b></p>`,
      d: [
        ['Μου είπε ___ θα έρθει αργότερα.', ['ότι', 'αν', 'να'], 'She told me that she would come later.'],
        ['Με ρώτησε ___ μιλάω ελληνικά.', ['αν', 'ότι', 'πως'], 'He asked me whether I speak Greek.'],
        ['Ο γιατρός μού είπε ___ ξεκουραστώ.', ['να', 'ότι', 'αν'], 'The doctor told me to rest.'],
        ['Ρώτησε ___ είναι ο σταθμός.', ['πού', 'που', 'ότι'], 'He asked where the station is.'],
        ['Είπε πως ___ κουρασμένη.', ['ήταν', 'να είναι', 'αν ήταν'], 'She said that she was tired.'],
        ['Τους είπα να μη ___.', ['ανησυχούν', 'ανησυχούσαν', 'θα ανησυχούν'], 'I told them not to worry.'],
      ] },
    { id: 'perfect', t: 'The perfect: έχω γράψει', lv: 'B2',
      body: `<p>The perfect is <b>έχω</b> + a fixed form that looks like the 3rd person of the να-form: <b>έχω γράψει</b> = I have written, <b>έχεις δει</b> = you have seen. It is used for experience and results that matter now.</p>
<table><tr><td>verb</td><td>perfect</td></tr><tr><td>γράφω</td><td>έχω γράψει</td></tr><tr><td>βλέπω</td><td>έχω δει</td></tr><tr><td>τρώω</td><td>έχω φάει</td></tr><tr><td>πάω</td><td>έχω πάει</td></tr><tr><td>έρχομαι</td><td>έχω έρθει</td></tr></table>
<p>Greek uses it less than English: with <b>χθες, πέρσι</b> or any finished time, use the simple past. For “I have been… for”, Greek uses the present: <b>Μένω εδώ δύο χρόνια.</b></p>`,
      d: [
        ['Έχεις ___ ποτέ στη Σαντορίνη;', ['πάει', 'πήγες', 'πας'], 'Have you ever been to Santorini?'],
        ['Δεν έχω ___ ακόμα.', ['φάει', 'έφαγα', 'τρώω'], 'I have not eaten yet.'],
        ['Έχουμε ___ αυτή την ταινία τρεις φορές.', ['δει', 'είδαμε', 'δούμε'], 'We have seen this film three times.'],
        ['Χθες ___ το γράμμα.', ['έγραψα', 'έχω γράψει', 'έχω γράφει'], 'Yesterday I wrote the letter.'],
        ['___ στην Αθήνα από το δύο χιλιάδες δέκα.', ['Μένω', 'Έμεινα', 'Θα μείνω'], 'I have been living in Athens since 2010.'],
        ['Η Μαρία έχει ___ τρία βιβλία.', ['γράψει', 'γράφει', 'έγραψε'], 'Maria has written three books.'],
      ] },
    { id: 'pluperf', t: 'The past perfect: είχα γράψει', lv: 'B2',
      body: `<p><b>είχα</b> + the same fixed form gives the past perfect, for something that had already happened: <b>Όταν έφτασα, το τρένο είχε φύγει.</b> = When I arrived, the train had left.</p>
<p>It is common in stories and in unreal past conditions: <b>Αν το είχα ξέρει…</b> = If I had known… (see the next topics).</p>`,
      d: [
        ['Όταν φτάσαμε, η ταινία ___ ήδη αρχίσει.', ['είχε', 'έχει', 'θα έχει'], 'When we arrived, the film had already started.'],
        ['Δεν είχα ___ ποτέ τόσο ωραίο ηλιοβασίλεμα.', ['δει', 'είδα', 'βλέπω'], 'I had never seen such a beautiful sunset.'],
        ['Είχαν ___ πριν τηλεφωνήσω.', ['φύγει', 'φύγουν', 'έφυγαν'], 'They had left before I called.'],
        ['Μου είπε ότι ___ ήδη φάει.', ['είχε', 'έχει να', 'θα'], 'She told me she had already eaten.'],
        ['Ήταν κουρασμένος γιατί δεν ___ κοιμηθεί.', ['είχε', 'είναι', 'θα'], 'He was tired because he had not slept.'],
        ['Όταν ήρθε η αστυνομία, ο κλέφτης είχε ___.', ['εξαφανιστεί', 'εξαφανίστηκε', 'εξαφανίζεται'], 'When the police came, the thief had disappeared.'],
      ] },
    { id: 'gerund', t: 'The -οντας form', lv: 'B2',
      body: `<p>The form in <b>-οντας</b> (group 1) or <b>-ώντας</b> (group 2) never changes. It means “while doing” or “by doing”, and its subject is the same as the main verb's.</p>
<table><tr><td>verb</td><td>form</td></tr><tr><td>τρέχω</td><td>τρέχοντας</td></tr><tr><td>δουλεύω</td><td>δουλεύοντας</td></tr><tr><td>μιλάω</td><td>μιλώντας</td></tr><tr><td>περπατάω</td><td>περπατώντας</td></tr><tr><td>κάνω</td><td>κάνοντας</td></tr></table>
<p><b>Μαθαίνεις μια γλώσσα μιλώντας την.</b> = You learn a language by speaking it.</p>`,
      d: [
        ['Μαθαίνεις μια γλώσσα ___ την κάθε μέρα.', ['μιλώντας', 'μιλάοντας', 'μιλημένος'], 'You learn a language by speaking it every day.'],
        ['Ήρθε στο γραφείο ___.', ['τρέχοντας', 'τρεχώντας', 'έτρεξε'], 'She came into the office running.'],
        ['Πλήρωσε τις σπουδές του ___ τα βράδια.', ['δουλεύοντας', 'δουλεμένος', 'δουλεύει'], 'He paid for his studies by working in the evenings.'],
        ['Έφαγε ___ τηλεόραση.', ['βλέποντας', 'βλεπόμενος', 'βλέπει'], 'He ate while watching television.'],
        ['___ στην παραλία, βρήκαμε ένα κοχύλι.', ['Περπατώντας', 'Περπατάοντας', 'Περπατημένοι'], 'Walking on the beach, we found a shell.'],
        ['Έμαθε κιθάρα ___ βίντεο.', ['κοιτάζοντας', 'κοιτάζει', 'κοιταγμένος'], 'He learned guitar by watching videos.'],
      ] },
    { id: 'particip', t: 'Participles in -μένος', lv: 'B2',
      body: `<p>The passive participle in <b>-μένος, -μένη, -μένο</b> works like an adjective: <b>κλεισμένος</b> (closed), <b>γραμμένος</b> (written), <b>κουρασμένος</b> (tired), <b>παντρεμένος</b> (married).</p>
<p>It agrees with its noun: <b>η πόρτα είναι κλειστή / κλεισμένη</b>, <b>τα παράθυρα είναι ανοιγμένα</b>. With <b>έχω</b> it can stress a resulting state: <b>Το έχω πληρωμένο.</b> = It is (already) paid for.</p>`,
      d: [
        ['Η επιστολή είναι ___ στα αγγλικά.', ['γραμμένη', 'γραμμένος', 'γράφοντας'], 'The letter is written in English.'],
        ['Είμαστε ___ δέκα χρόνια.', ['παντρεμένοι', 'παντρεμένη', 'παντρεύοντας'], 'We have been married for ten years.'],
        ['Τα μαγαζιά είναι ___ την Κυριακή.', ['κλεισμένα', 'κλεισμένος', 'κλείνοντας'], 'The shops are closed on Sunday.'],
        ['Ο λογαριασμός είναι ήδη ___.', ['πληρωμένος', 'πληρωμένη', 'πληρώνοντας'], 'The bill has already been paid.'],
        ['Γιατί είσαι τόσο ___, κορίτσι μου;', ['στενοχωρημένη', 'στενοχωρημένος', 'στενοχωρώντας'], 'Why are you so upset, my girl?'],
        ['Αυτό το σπίτι είναι ___ από πέτρα.', ['χτισμένο', 'χτισμένη', 'χτίζοντας'], 'This house is built of stone.'],
      ] },
    { id: 'concess', t: 'Although, even if, however', lv: 'C1',
      body: `<p>Concession can be expressed in several ways, from everyday to formal:</p>
<table><tr><td>αν και / παρόλο που + verb</td><td>although</td></tr><tr><td>παρά + accusative</td><td>despite</td></tr><tr><td>ακόμα κι αν + verb</td><td>even if</td></tr><tr><td>όσο κι αν + verb</td><td>however much</td></tr><tr><td>ωστόσο / εντούτοις</td><td>however, nevertheless</td></tr></table>
<p><b>Παρόλο που</b> is followed by a full clause, but <b>παρά</b> by a noun: <b>παρά τη βροχή</b>, but <b>παρόλο που έβρεχε</b>.</p>`,
      d: [
        ['___ έβρεχε, πήγαμε για κολύμπι.', ['Παρόλο που', 'Παρά', 'Επειδή'], 'Although it was raining, we went swimming.'],
        ['Βγήκαμε έξω ___ τη βροχή.', ['παρά', 'παρόλο που', 'αν και'], 'We went out despite the rain.'],
        ['___ κι αν προσπαθήσεις, δεν θα τον πείσεις.', ['Όσο', 'Αφού', 'Επειδή'], 'However hard you try, you will not convince him.'],
        ['Θα έρθω, ___ κι αν βρέχει.', ['ακόμα', 'παρά', 'ώστε'], 'I will come, even if it is raining.'],
        ['Το σχέδιο είναι καλό. ___, κοστίζει πολύ.', ['Ωστόσο', 'Επειδή', 'Άρα'], 'The plan is good; however, it costs a lot.'],
        ['___ και ήταν κουρασμένος, τελείωσε τη δουλειά.', ['Αν', 'Όταν', 'Μόλις'], 'Although he was tired, he finished the work.'],
      ] },
    { id: 'unreal', t: 'Unreal past: αν είχα…, θα είχα…', lv: 'C1',
      body: `<p>For something that did not happen in the past: <b>αν</b> + past perfect, <b>θα</b> + past perfect: <b>Αν το είχα ξέρει, θα σου είχα πει.</b> = If I had known, I would have told you.</p>
<p>In speech the result is often shortened to <b>θα</b> + imperfect: <b>Αν το ήξερα, θα σου έλεγα.</b> <b>Θα έπρεπε να είχες έρθει.</b> = You should have come. <b>Μακάρι να είχα…</b> = If only I had…</p>`,
      d: [
        ['Αν είχες ζητήσει βοήθεια, θα σε ___ βοηθήσει.', ['είχα', 'έχω', 'είχες'], 'If you had asked for help, I would have helped you.'],
        ['Αν δεν ___ χάσει το τρένο, θα είχαμε φτάσει.', ['είχαμε', 'έχουμε', 'θα είχαμε'], 'If we had not missed the train, we would have arrived.'],
        ['Θα έπρεπε να ___ έρθει νωρίτερα.', ['είχες', 'έχεις', 'είχε να'], 'You should have come earlier.'],
        ['Μακάρι να το ___ ξέρει!', ['είχα', 'έχω', 'θα είχα'], 'If only I had known!'],
        ['Αν είχε διαβάσει, θα ___ περάσει.', ['είχε', 'έχει', 'είχε να'], 'If he had studied, he would have passed.'],
        ['___ το ήξερα, θα σου έλεγα.', ['Αν', 'Αφού', 'Όταν'], 'If I had known, I would have told you.'],
      ] },
    { id: 'learned', t: 'Learned forms from older Greek', lv: 'C2',
      body: `<p>Formal Greek keeps many fixed forms from Katharevousa and Ancient Greek. You will meet them in the news, law and set phrases:</p>
<table><tr><td>εν λόγω</td><td>the … in question</td></tr><tr><td>εν τω μεταξύ</td><td>meanwhile</td></tr><tr><td>εξ αιτίας / εξαιτίας</td><td>because of</td></tr><tr><td>κατά συνέπεια</td><td>consequently</td></tr><tr><td>εις βάρος</td><td>at the expense of</td></tr><tr><td>ως εκ τούτου</td><td>therefore</td></tr><tr><td>εκ των υστέρων</td><td>with hindsight</td></tr></table>
<p>Some old datives survive only in such phrases: <b>εν πάση περιπτώσει</b> (in any case), <b>τοις εκατό</b> (percent), <b>δόξα τω Θεώ</b> (thank God).</p>`,
      d: [
        ['Η ___ λόγω απόφαση είναι παράνομη.', ['εν', 'εις', 'εκ'], 'The decision in question is illegal.'],
        ['Εν τω ___, η τιμή ανέβηκε.', ['μεταξύ', 'μέσω', 'μέσα'], 'Meanwhile, the price went up.'],
        ['Οι μισθοί αυξήθηκαν κατά πέντε ___ εκατό.', ['τοις', 'των', 'τα'], 'Salaries rose by five percent.'],
        ['Εκ των ___, ήταν λάθος απόφαση.', ['υστέρων', 'ύστερα', 'υστέρου'], 'With hindsight, it was the wrong decision.'],
        ['Εν πάση ___, θα τα πούμε αύριο.', ['περιπτώσει', 'περίπτωση', 'περιπτώσεις'], 'In any case, we will talk tomorrow.'],
        ['Ως ___ τούτου, η πρόταση απορρίπτεται.', ['εκ', 'εν', 'εις'], 'Therefore, the proposal is rejected.'],
      ] },
  ],
  verbs: [
    ['είμαι', 'to be', ['είμαι', 'είσαι', 'είναι', 'είμαστε', 'είστε', 'είναι'], ['ήμουν', 'ήσουν', 'ήταν', 'ήμασταν', 'ήσασταν', 'ήταν']],
    ['έχω', 'to have', ['έχω', 'έχεις', 'έχει', 'έχουμε', 'έχετε', 'έχουν'], ['είχα', 'είχες', 'είχε', 'είχαμε', 'είχατε', 'είχαν']],
    ['κάνω', 'to do / to make', ['κάνω', 'κάνεις', 'κάνει', 'κάνουμε', 'κάνετε', 'κάνουν'], ['έκανα', 'έκανες', 'έκανε', 'κάναμε', 'κάνατε', 'έκαναν']],
    ['θέλω', 'to want', ['θέλω', 'θέλεις', 'θέλει', 'θέλουμε', 'θέλετε', 'θέλουν'], ['ήθελα', 'ήθελες', 'ήθελε', 'θέλαμε', 'θέλατε', 'ήθελαν']],
    ['μπορώ', 'to be able to / can', ['μπορώ', 'μπορείς', 'μπορεί', 'μπορούμε', 'μπορείτε', 'μπορούν'], ['μπόρεσα', 'μπόρεσες', 'μπόρεσε', 'μπορέσαμε', 'μπορέσατε', 'μπόρεσαν']],
    ['πάω', 'to go', ['πάω', 'πας', 'πάει', 'πάμε', 'πάτε', 'πάνε'], ['πήγα', 'πήγες', 'πήγε', 'πήγαμε', 'πήγατε', 'πήγαν']],
    ['έρχομαι', 'to come', ['έρχομαι', 'έρχεσαι', 'έρχεται', 'ερχόμαστε', 'έρχεστε', 'έρχονται'], ['ήρθα', 'ήρθες', 'ήρθε', 'ήρθαμε', 'ήρθατε', 'ήρθαν']],
    ['λέω', 'to say / to tell', ['λέω', 'λες', 'λέει', 'λέμε', 'λέτε', 'λένε'], ['είπα', 'είπες', 'είπε', 'είπαμε', 'είπατε', 'είπαν']],
    ['τρώω', 'to eat', ['τρώω', 'τρως', 'τρώει', 'τρώμε', 'τρώτε', 'τρώνε'], ['έφαγα', 'έφαγες', 'έφαγε', 'φάγαμε', 'φάγατε', 'έφαγαν']],
    ['πίνω', 'to drink', ['πίνω', 'πίνεις', 'πίνει', 'πίνουμε', 'πίνετε', 'πίνουν'], ['ήπια', 'ήπιες', 'ήπιε', 'ήπιαμε', 'ήπιατε', 'ήπιαν']],
    ['βλέπω', 'to see', ['βλέπω', 'βλέπεις', 'βλέπει', 'βλέπουμε', 'βλέπετε', 'βλέπουν'], ['είδα', 'είδες', 'είδε', 'είδαμε', 'είδατε', 'είδαν']],
    ['ξέρω', 'to know', ['ξέρω', 'ξέρεις', 'ξέρει', 'ξέρουμε', 'ξέρετε', 'ξέρουν'], ['ήξερα', 'ήξερες', 'ήξερε', 'ξέραμε', 'ξέρατε', 'ήξεραν']],
    ['μιλάω', 'to speak / to talk', ['μιλάω', 'μιλάς', 'μιλάει', 'μιλάμε', 'μιλάτε', 'μιλάνε'], ['μίλησα', 'μίλησες', 'μίλησε', 'μιλήσαμε', 'μιλήσατε', 'μίλησαν']],
    ['αγαπάω', 'to love', ['αγαπάω', 'αγαπάς', 'αγαπάει', 'αγαπάμε', 'αγαπάτε', 'αγαπάνε'], ['αγάπησα', 'αγάπησες', 'αγάπησε', 'αγαπήσαμε', 'αγαπήσατε', 'αγάπησαν']],
    ['γράφω', 'to write', ['γράφω', 'γράφεις', 'γράφει', 'γράφουμε', 'γράφετε', 'γράφουν'], ['έγραψα', 'έγραψες', 'έγραψε', 'γράψαμε', 'γράψατε', 'έγραψαν']],
    ['διαβάζω', 'to read / to study', ['διαβάζω', 'διαβάζεις', 'διαβάζει', 'διαβάζουμε', 'διαβάζετε', 'διαβάζουν'], ['διάβασα', 'διάβασες', 'διάβασε', 'διαβάσαμε', 'διαβάσατε', 'διάβασαν']],
    ['δουλεύω', 'to work', ['δουλεύω', 'δουλεύεις', 'δουλεύει', 'δουλεύουμε', 'δουλεύετε', 'δουλεύουν'], ['δούλεψα', 'δούλεψες', 'δούλεψε', 'δουλέψαμε', 'δουλέψατε', 'δούλεψαν']],
    ['μένω', 'to live (somewhere) / to stay', ['μένω', 'μένεις', 'μένει', 'μένουμε', 'μένετε', 'μένουν'], ['έμεινα', 'έμεινες', 'έμεινε', 'μείναμε', 'μείνατε', 'έμειναν']],
    ['παίρνω', 'to take / to get', ['παίρνω', 'παίρνεις', 'παίρνει', 'παίρνουμε', 'παίρνετε', 'παίρνουν'], ['πήρα', 'πήρες', 'πήρε', 'πήραμε', 'πήρατε', 'πήραν']],
    ['δίνω', 'to give', ['δίνω', 'δίνεις', 'δίνει', 'δίνουμε', 'δίνετε', 'δίνουν'], ['έδωσα', 'έδωσες', 'έδωσε', 'δώσαμε', 'δώσατε', 'έδωσαν']],
    ['ακούω', 'to hear / to listen', ['ακούω', 'ακούς', 'ακούει', 'ακούμε', 'ακούτε', 'ακούνε'], ['άκουσα', 'άκουσες', 'άκουσε', 'ακούσαμε', 'ακούσατε', 'άκουσαν']],
    ['καταλαβαίνω', 'to understand', ['καταλαβαίνω', 'καταλαβαίνεις', 'καταλαβαίνει', 'καταλαβαίνουμε', 'καταλαβαίνετε', 'καταλαβαίνουν'], ['κατάλαβα', 'κατάλαβες', 'κατάλαβε', 'καταλάβαμε', 'καταλάβατε', 'κατάλαβαν']],
    ['φεύγω', 'to leave', ['φεύγω', 'φεύγεις', 'φεύγει', 'φεύγουμε', 'φεύγετε', 'φεύγουν'], ['έφυγα', 'έφυγες', 'έφυγε', 'φύγαμε', 'φύγατε', 'έφυγαν']],
    ['βγαίνω', 'to go out / to come out', ['βγαίνω', 'βγαίνεις', 'βγαίνει', 'βγαίνουμε', 'βγαίνετε', 'βγαίνουν'], ['βγήκα', 'βγήκες', 'βγήκε', 'βγήκαμε', 'βγήκατε', 'βγήκαν']],
    ['μαθαίνω', 'to learn', ['μαθαίνω', 'μαθαίνεις', 'μαθαίνει', 'μαθαίνουμε', 'μαθαίνετε', 'μαθαίνουν'], ['έμαθα', 'έμαθες', 'έμαθε', 'μάθαμε', 'μάθατε', 'έμαθαν']],
    ['αγοράζω', 'to buy', ['αγοράζω', 'αγοράζεις', 'αγοράζει', 'αγοράζουμε', 'αγοράζετε', 'αγοράζουν'], ['αγόρασα', 'αγόρασες', 'αγόρασε', 'αγοράσαμε', 'αγοράσατε', 'αγόρασαν']],
    ['ζω', 'to live (be alive)', ['ζω', 'ζεις', 'ζει', 'ζούμε', 'ζείτε', 'ζουν'], ['έζησα', 'έζησες', 'έζησε', 'ζήσαμε', 'ζήσατε', 'έζησαν']],
  ],
};
