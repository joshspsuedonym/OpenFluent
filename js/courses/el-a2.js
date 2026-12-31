// OpenFluent: Greek course, part 2 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as el.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.el;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts</h3>
    <p>“My head hurts” is <b>με πονάει το κεφάλι</b>, literally “the head hurts me”, or <b>πονάει το κεφάλι μου</b>. The body part is the subject, so it keeps <b>ο, η, το</b>.</p>
    <h3>Must: πρέπει να</h3>
    <p><b>πρέπει</b> never changes. The person is in the verb after <b>να</b>: <b>πρέπει να πάω</b> = I must go, <b>πρέπει να ξεκουραστείς</b> = you must rest.</p>
    <h3>Get well soon</h3>
    <p>To someone who is ill, say <b>Περαστικά!</b> To someone sneezing, say <b>Γείτσες!</b></p>`, [
    L('The body', [
      ['κεφάλι', 'head'],
      ['χέρι', 'hand / arm', 'hand', 'arm'],
      ['πόδι', 'foot / leg', 'foot', 'leg'],
      ['πλάτη', 'back (body)', 'back'],
      ['στομάχι', 'stomach'],
      ['δόντι', 'tooth'],
      ['λαιμός', 'throat / neck', 'throat', 'neck'],
    ], [
      ['Με πονάει το κεφάλι.', 'I have a headache.', 'My head hurts.', '~Πονάει το κεφάλι μου.'],
      ['Έσπασα το χέρι μου.', 'I broke my arm.', 'I have broken my arm.', 'I broke my hand.', 'I have broken my hand.'],
      ['Τον πονάει η πλάτη του.', 'His back hurts.', 'He has back pain.', 'He has a backache.', '~Πονάει η πλάτη του.'],
      ['Πονάει ο λαιμός μου και δεν μπορώ να μιλήσω.', 'My throat hurts and I cannot speak.', 'My throat hurts and I cannot talk.', 'I have a sore throat and I cannot speak.', 'I have a sore throat and I cannot talk.'],
      ['Το παιδί έχει πόνο στο στομάχι.', 'The child has a stomach ache.', 'The child has stomach ache.', 'The child has a pain in the stomach.', 'The child has stomach pain.'],
      ['Πρέπει να πάω στον οδοντίατρο, με πονάει ένα δόντι.', 'I have to go to the dentist, I have toothache.', 'I have to go to the dentist, I have a toothache.', 'I must go to the dentist, a tooth hurts.', 'I need to go to the dentist, a tooth hurts.', 'I have to go to the dentist, one of my teeth hurts.'],
      ['Έπεσε και χτύπησε το πόδι του.', 'He fell and hurt his leg.', 'He fell and hurt his foot.', 'He fell and injured his leg.'],
    ]),
    L('At the doctor', [
      ['άρρωστος', 'ill / sick', 'ill', 'sick'],
      ['πυρετός', 'fever / temperature', 'fever', 'temperature'],
      ['βήχας', 'cough'],
      ['χάπι', 'pill / tablet', 'pill', 'tablet'],
      ['συνταγή', 'prescription / recipe', 'prescription', 'recipe'],
      ['νοσοκομείο', 'hospital'],
      ['κρύωμα', 'cold (illness)', 'cold', 'a cold'],
    ], [
      ['Είμαι άρρωστος σήμερα.', 'I am ill today.', 'I am sick today.', '~Είμαι άρρωστη σήμερα.', '=Σήμερα είμαι άρρωστος.'],
      ['Έχετε πυρετό;', 'Do you have a temperature?', 'Do you have a fever?', 'Have you got a temperature?', 'Have you got a fever?'],
      ['Έχω βήχα και κρύωμα.', 'I have a cough and a cold.', 'I have got a cough and a cold.'],
      ['Πάρτε ένα χάπι τρεις φορές τη μέρα.', 'Take one pill three times a day.', 'Take a pill three times a day.', 'Take one tablet three times a day.', 'Take a tablet three times a day.'],
      ['Ο γιατρός μού έδωσε μια συνταγή.', 'The doctor gave me a prescription.', 'The doctor has given me a prescription.'],
      ['Ο παππούς είναι στο νοσοκομείο.', 'Grandpa is in hospital.', 'Grandpa is in the hospital.', 'Grandfather is in hospital.', 'Grandfather is in the hospital.'],
    ]),
    L('Staying well', [
      ['υγεία', 'health'],
      ['γυμναστική', 'exercise / gym', 'exercise', 'gym'],
      ['υγιεινός', 'healthy'],
      ['ξεκουράζομαι', '(I) rest', 'I rest'],
      ['πρέπει', 'must / have to', 'must', 'have to', 'should'],
      ['καπνίζω', '(I) smoke', 'I smoke'],
      ['περπατάω', '(I) walk', 'I walk'],
    ], [
      ['Πρέπει να ξεκουραστείς.', 'You have to rest.', 'You must rest.', 'You need to rest.', 'You should rest.'],
      ['Κάνω γυμναστική τρεις φορές την εβδομάδα.', 'I exercise three times a week.', 'I work out three times a week.', 'I do exercise three times a week.', 'I go to the gym three times a week.'],
      ['Δεν καπνίζω πια.', 'I do not smoke any more.', 'I do not smoke anymore.', 'I no longer smoke.'],
      ['Περπατάω μία ώρα κάθε μέρα.', 'I walk for an hour every day.', 'I walk for one hour every day.', 'I walk an hour every day.', 'I walk one hour every day.'],
      ['Η υγεία είναι το πιο σημαντικό.', 'Health is the most important thing.', 'Health is the most important.', 'Health is what matters most.'],
      ['Τρως υγιεινά;', 'Do you eat healthily?', 'Do you eat healthy food?', 'Do you eat healthy?'],
    ]),
  ], { title: 'Στον γιατρό', lines: [
    ['Γιατρός', 'Καλημέρα. Τι έχετε;', 'Good morning. What is wrong?'],
    ['Κώστας', 'Με πονάει ο λαιμός και έχω πυρετό από χθες.', 'My throat hurts and I have had a temperature since yesterday.'],
    ['Γιατρός', 'Ανοίξτε το στόμα, παρακαλώ. Α, είναι κόκκινος.', 'Open your mouth, please. Ah, it is red.'],
    ['Κώστας', 'Είναι κάτι σοβαρό;', 'Is it something serious?'],
    ['Γιατρός', 'Όχι, ένα απλό κρύωμα. Πίνετε πολλά υγρά και ξεκουραστείτε.', 'No, just a simple cold. Drink lots of fluids and rest.'],
    ['Κώστας', 'Και η δουλειά; Πρέπει να πάω;', 'And work? Do I have to go?'],
    ['Γιατρός', 'Όχι για τρεις μέρες. Περαστικά!', 'Not for three days. Get well soon!'],
  ], q: [['Since when has Kostas had a temperature?', ['Since yesterday', 'Since last week', 'Since this morning']], ['What does the doctor say it is?', ['A simple cold', 'Something serious', 'A broken arm']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Tickets</h3>
    <p><b>απλό</b> = single, <b>με επιστροφή</b> = return. <b>Ένα εισιτήριο για την Πάτρα</b> = a ticket to Patras: “to” a place on a ticket is <b>για</b>.</p>
    <h3>I have done: έχω + form</h3>
    <p><b>Έχω κάνει κράτηση</b> = I have made a booking. <b>έχω</b> plus a form that looks like the future one (<b>κάνει, κλείσει, φτάσει</b>) makes the perfect tense.</p>
    <h3>Leave and arrive</h3>
    <p><b>φεύγω</b> = I leave, past <b>έφυγα</b>. <b>φτάνω</b> = I arrive, past <b>έφτασα</b>. <b>Το πλοίο έχει καθυστέρηση</b> = the ferry is delayed.</p>`, [
    L('At the station', [
      ['εισιτήριο', 'ticket'],
      ['αποβάθρα', 'platform'],
      ['καθυστέρηση', 'delay'],
      ['φεύγω', '(I) leave', 'I leave', 'I am leaving'],
      ['φτάνω', '(I) arrive / reach', 'I arrive', 'I reach'],
      ['πλοίο', 'ship / ferry', 'ship', 'ferry', 'boat'],
      ['λιμάνι', 'port / harbour', 'port', 'harbour', 'harbor'],
    ], [
      ['Ένα εισιτήριο για την Πάτρα, παρακαλώ.', 'A ticket to Patras, please.', 'One ticket to Patras, please.', 'A ticket for Patras, please.'],
      ['Το τρένο φεύγει από την αποβάθρα τρία.', 'The train leaves from platform three.', 'The train departs from platform three.'],
      ['Το πλοίο έχει καθυστέρηση μία ώρα.', 'The ferry is an hour late.', 'The ferry is delayed by an hour.', 'The ship is an hour late.', 'The ship is delayed by one hour.', 'The ferry is one hour late.'],
      ['Τι ώρα φτάνουμε στη Σαντορίνη;', 'What time do we arrive in Santorini?', 'What time do we get to Santorini?', 'When do we arrive in Santorini?'],
      ['Τα πλοία φεύγουν από το λιμάνι του Πειραιά.', 'The ferries leave from the port of Piraeus.', 'The ships leave from the port of Piraeus.', 'The ferries leave from Piraeus harbour.', 'The ferries leave from the harbour of Piraeus.'],
      ['Φεύγω αύριο το πρωί.', 'I am leaving tomorrow morning.', 'I leave tomorrow morning.', '=Αύριο το πρωί φεύγω.'],
    ]),
    L('At the hotel', [
      ['κράτηση', 'booking / reservation', 'booking', 'reservation'],
      ['κλειδί', 'key'],
      ['βαλίτσα', 'suitcase'],
      ['διαβατήριο', 'passport'],
      ['ρεσεψιόν', 'reception (desk)', 'reception', 'front desk'],
      ['θέα', 'view'],
    ], [
      ['Έχω κάνει κράτηση για δύο νύχτες.', 'I have a booking for two nights.', 'I have made a reservation for two nights.', 'I have a reservation for two nights.', 'I have made a booking for two nights.', 'I have booked for two nights.'],
      ['Το διαβατήριό σας, παρακαλώ.', 'Your passport, please.'],
      ['Το δωμάτιο έχει θέα στη θάλασσα.', 'The room has a sea view.', 'The room has a view of the sea.', 'The room looks out on the sea.'],
      ['Πού μπορώ να αφήσω τη βαλίτσα μου;', 'Where can I leave my suitcase?'],
      ['Αφήστε το κλειδί στη ρεσεψιόν.', 'Leave the key at reception.', 'Leave the key at the reception.', 'Leave the key at the front desk.'],
      ['Το πρωινό είναι από τις επτά μέχρι τις δέκα.', 'Breakfast is from seven to ten.', 'Breakfast is from seven until ten.', 'Breakfast is from seven till ten.'],
    ]),
    L('Planning a trip', [
      ['διακοπές', 'holidays / vacation', 'holiday', 'holidays', 'vacation'],
      ['νησί', 'island'],
      ['παραλία', 'beach'],
      ['αεροπλάνο', 'plane / aeroplane', 'plane', 'aeroplane', 'airplane'],
      ['κλείνω', '(I) close / book', 'I close', 'I book', 'I shut'],
      ['χάρτης', 'map'],
    ], [
      ['Πού θα πάτε διακοπές φέτος;', 'Where are you going on holiday this year?', 'Where will you go on holiday this year?', 'Where are you going on vacation this year?', 'Where will you go on vacation this year?'],
      ['Θέλουμε να πάμε σε ένα μικρό νησί.', 'We want to go to a small island.', 'We would like to go to a small island.'],
      ['Θα πάμε με το αεροπλάνο ή με το πλοίο;', 'Will we go by plane or by boat?', 'Will we go by plane or by ferry?', 'Are we going by plane or by ferry?', 'Are we going by plane or by boat?', 'Shall we go by plane or by boat?'],
      ['Έκλεισα δωμάτιο κοντά στην παραλία.', 'I booked a room near the beach.', 'I have booked a room near the beach.', 'I booked a room close to the beach.'],
      ['Έχεις έναν χάρτη της πόλης;', 'Do you have a map of the city?', 'Do you have a map of the town?', 'Have you got a map of the city?', 'Have you got a map of the town?'],
      ['Οι διακοπές μας ήταν υπέροχες.', 'Our holidays were wonderful.', 'Our holiday was wonderful.', 'Our vacation was wonderful.'],
    ]),
  ], { title: 'Το πλοίο για την Πάρο', lines: [
    ['Ταξιδιώτισσα', 'Καλημέρα. Δύο εισιτήρια για την Πάρο, παρακαλώ.', 'Good morning. Two tickets to Paros, please.'],
    ['Υπάλληλος', 'Απλά ή με επιστροφή;', 'Single or return?'],
    ['Ταξιδιώτισσα', 'Με επιστροφή. Τι ώρα φεύγει το πλοίο;', 'Return. What time does the ferry leave?'],
    ['Υπάλληλος', 'Στις επτά και μισή, αλλά σήμερα έχει μισή ώρα καθυστέρηση.', 'At half past seven, but today it is half an hour late.'],
    ['Ταξιδιώτισσα', 'Και πότε φτάνει;', 'And when does it arrive?'],
    ['Υπάλληλος', 'Γύρω στις δώδεκα. Καλό ταξίδι!', 'Around twelve. Have a good trip!'],
  ], q: [['Where is she going?', ['To Paros', 'To Crete', 'To Naxos']], ['How late is the ferry today?', ['Half an hour', 'An hour', 'Two hours']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Whose: the genitive</h3>
    <p>“Of” is shown by the ending: <b>ο διευθυντής της εταιρείας</b> = the manager of the company, <b>ο χάρτης της πόλης</b> = the map of the city. “Of the” is <b>του</b> (m., n.) and <b>της</b> (f.).</p>
    <h3>For how long</h3>
    <p>“I have been doing it for two months” is <b>το κάνω εδώ και δύο μήνες</b>, with the present tense: <b>Ψάχνω δουλειά εδώ και δύο μήνες.</b></p>
    <h3>Tired</h3>
    <p>Adjectives in <b>-μένος</b> describe a state: <b>κουρασμένος</b> = tired, <b>θυμωμένος</b> = angry. A woman says <b>κουρασμένη</b>.</p>`, [
    L('The office', [
      ['συνάδελφος', 'colleague', 'co-worker', 'coworker'],
      ['διευθυντής', 'manager / director', 'manager', 'director', 'boss'],
      ['υπολογιστής', 'computer'],
      ['συνάντηση', 'meeting'],
      ['ραντεβού', 'appointment / date', 'appointment', 'date'],
      ['εκτυπωτής', 'printer'],
    ], [
      ['Οι συνάδελφοί μου είναι πολύ φιλικοί.', 'My colleagues are very friendly.', 'My co-workers are very friendly.'],
      ['Ο διευθυντής είναι σε συνάντηση.', 'The manager is in a meeting.', 'The director is in a meeting.', 'The boss is in a meeting.'],
      ['Ο υπολογιστής μου δεν δουλεύει.', 'My computer is not working.', 'My computer does not work.'],
      ['Έχω ραντεβού με έναν πελάτη στις τρεις.', 'I have an appointment with a client at three.', 'I have a meeting with a client at three.', 'I have an appointment with a customer at three.'],
      ['Ο εκτυπωτής είναι δίπλα στην κουζίνα.', 'The printer is next to the kitchen.', 'The printer is beside the kitchen.'],
      ['Η συνάντηση αρχίζει σε δέκα λεπτά.', 'The meeting starts in ten minutes.', 'The meeting begins in ten minutes.'],
    ]),
    L('Finding a job', [
      ['βιογραφικό', 'CV / résumé', 'CV', 'résumé', 'resume'],
      ['συνέντευξη', 'interview'],
      ['μισθός', 'salary / pay', 'salary', 'pay', 'wages'],
      ['εμπειρία', 'experience'],
      ['αγγελία', 'ad / advertisement', 'ad', 'advert', 'advertisement'],
      ['ψάχνω', '(I) look for / search', 'I look for', 'I search'],
    ], [
      ['Ψάχνω δουλειά εδώ και δύο μήνες.', 'I have been looking for a job for two months.', 'I have been looking for work for two months.'],
      ['Στείλε το βιογραφικό σου σε αυτή την εταιρεία.', 'Send your CV to this company.', 'Send your résumé to this company.', 'Send your resume to this company.'],
      ['Αύριο έχω συνέντευξη για μια καινούργια δουλειά.', 'Tomorrow I have an interview for a new job.', 'I have an interview for a new job tomorrow.', '=Έχω συνέντευξη για μια καινούργια δουλειά αύριο.'],
      ['Ο μισθός είναι καλός, αλλά οι ώρες είναι πολλές.', 'The salary is good, but the hours are long.', 'The pay is good, but the hours are long.', 'The salary is good but the hours are long.'],
      ['Έχετε εμπειρία σε αυτή τη δουλειά;', 'Do you have experience in this job?', 'Do you have experience in this work?', 'Do you have any experience in this job?', 'Have you got experience in this job?'],
      ['Είδα μια αγγελία στο ίντερνετ.', 'I saw an ad on the internet.', 'I saw an ad online.', 'I saw an advert on the internet.', 'I saw an advertisement on the internet.'],
    ]),
    L('A working day', [
      ['ωράριο', 'working hours / timetable', 'working hours', 'hours', 'timetable', 'schedule'],
      ['διάλειμμα', 'break'],
      ['τελειώνω', '(I) finish', 'I finish', 'I end'],
      ['αρχίζω', '(I) start / begin', 'I start', 'I begin'],
      ['κουρασμένος', 'tired'],
      ['βάρδια', 'shift'],
      ['υπερωρίες', 'overtime'],
    ], [
      ['Αρχίζω δουλειά στις εννιά και τελειώνω στις πέντε.', 'I start work at nine and finish at five.', "I start work at nine o'clock and finish at five o'clock.", 'I begin work at nine and finish at five.'],
      ['Έχουμε μισή ώρα διάλειμμα για φαγητό.', 'We have a half-hour break for food.', 'We have half an hour break for food.', 'We have a half-hour lunch break.', 'We have half an hour for lunch.', 'We have a half-hour break to eat.'],
      ['Σήμερα δουλεύω νυχτερινή βάρδια.', 'Today I am working the night shift.', 'I am on the night shift today.', 'Today I work the night shift.', 'I am working the night shift today.'],
      ['Είμαι πολύ κουρασμένη μετά τη δουλειά.', 'I am very tired after work.', '~Είμαι πολύ κουρασμένος μετά τη δουλειά.'],
      ['Το ωράριό μου είναι από τις οχτώ μέχρι τις τέσσερις.', 'My working hours are from eight to four.', 'My hours are from eight to four.', 'My hours are from eight until four.', 'I work from eight to four.'],
      ['Αυτή την εβδομάδα έκανα πολλές υπερωρίες.', 'This week I did a lot of overtime.', 'I did a lot of overtime this week.', 'This week I worked a lot of overtime.', 'I worked a lot of overtime this week.'],
    ]),
  ], { title: 'Η συνέντευξη', lines: [
    ['Διευθύντρια', 'Καλώς ήρθατε. Πείτε μου λίγα λόγια για εσάς.', 'Welcome. Tell me a little about yourself.'],
    ['Πέτρος', 'Είμαι μηχανικός και έχω πέντε χρόνια εμπειρία.', 'I am an engineer and I have five years of experience.'],
    ['Διευθύντρια', 'Γιατί θέλετε να αλλάξετε δουλειά;', 'Why do you want to change jobs?'],
    ['Πέτρος', 'Θέλω κάτι πιο ενδιαφέρον και πιο κοντά στο σπίτι μου.', 'I want something more interesting and closer to my home.'],
    ['Διευθύντρια', 'Εδώ το ωράριο είναι από τις εννιά μέχρι τις πέντε. Σας ταιριάζει;', 'Here the hours are from nine to five. Does that suit you?'],
    ['Πέτρος', 'Απόλυτα! Και ο μισθός;', 'Perfectly! And the salary?'],
  ], q: [["What is Petros's job?", ['Engineer', 'Teacher', 'Doctor']], ['How many years of experience does he have?', ['Five', 'Two', 'Ten']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>The short form after να and θα</h3>
    <p>Most verbs have two stems: one for an action in progress, one for a single, complete action. After <b>να</b> and <b>θα</b> you usually need the second: <b>στέλνω → να στείλω</b>, <b>αλλάζω → να αλλάξω</b>, <b>ανοίγω → να ανοίξω</b>.</p>
    <h3>Polite requests</h3>
    <p><b>Μπορείτε να…;</b> = Can you…? <b>Θα ήθελα να…</b> = I would like to… <b>Θέλω να στείλω ένα δέμα</b> = I want to send a parcel.</p>
    <h3>Broken</h3>
    <p><b>χαλασμένος</b> is for machines that do not work, <b>σπασμένος</b> for things physically broken: <b>χαλασμένο πλυντήριο</b>, <b>σπασμένη οθόνη</b>.</p>`, [
    L('The bank', [
      ['ανοίγω', '(I) open', 'I open'],
      ['κωδικός', 'code / PIN / password', 'code', 'PIN', 'password'],
      ['ουρά', 'queue / tail', 'queue', 'line', 'tail'],
      ['υπογραφή', 'signature'],
      ['αλλάζω', '(I) change', 'I change', 'I exchange'],
      ['δάνειο', 'loan'],
    ], [
      ['Θέλω να ανοίξω έναν λογαριασμό.', 'I want to open an account.', 'I would like to open an account.', 'I want to open a bank account.'],
      ['Ξέχασα τον κωδικό της κάρτας μου.', 'I forgot my card PIN.', 'I forgot the PIN for my card.', 'I have forgotten my card PIN.', 'I forgot the code for my card.', 'I have forgotten the PIN for my card.'],
      ['Υπάρχει μεγάλη ουρά στην τράπεζα.', 'There is a long queue at the bank.', 'There is a long line at the bank.', 'There is a big queue at the bank.'],
      ['Χρειάζομαι την υπογραφή σας εδώ.', 'I need your signature here.'],
      ['Πού μπορώ να αλλάξω λεφτά;', 'Where can I change money?', 'Where can I exchange money?'],
      ['Πήραν δάνειο για το σπίτι.', 'They took out a loan for the house.', 'They got a loan for the house.', 'They took a loan for the house.'],
    ]),
    L('The post office', [
      ['ταχυδρομείο', 'post office / post', 'post office', 'post', 'mail'],
      ['δέμα', 'parcel / package', 'parcel', 'package'],
      ['γραμματόσημο', 'stamp'],
      ['στέλνω', '(I) send', 'I send'],
      ['διεύθυνση', 'address / management', 'address'],
      ['φάκελος', 'envelope / folder', 'envelope', 'folder'],
    ], [
      ['Πού είναι το ταχυδρομείο;', 'Where is the post office?'],
      ['Θέλω να στείλω αυτό το δέμα στη Γερμανία.', 'I want to send this parcel to Germany.', 'I want to send this package to Germany.', 'I would like to send this parcel to Germany.'],
      ['Δύο γραμματόσημα για την Αγγλία, παρακαλώ.', 'Two stamps for England, please.', 'Two stamps to England, please.'],
      ['Γράψε τη διεύθυνση στον φάκελο.', 'Write the address on the envelope.'],
      ['Το δέμα θα φτάσει σε τρεις μέρες.', 'The parcel will arrive in three days.', 'The package will arrive in three days.'],
      ['Στέλνω ένα γράμμα στον παππού μου.', 'I am sending a letter to my grandfather.', 'I send a letter to my grandfather.', 'I am sending a letter to my grandpa.'],
    ]),
    L('Getting things fixed', [
      ['χαλασμένος', 'broken (not working)', 'broken', 'out of order'],
      ['φτιάχνω', '(I) fix / make', 'I fix', 'I make', 'I repair'],
      ['τεχνικός', 'technician / repairman', 'technician', 'repairman'],
      ['πλυντήριο', 'washing machine'],
      ['βρύση', 'tap / faucet', 'tap', 'faucet'],
      ['ηλεκτρολόγος', 'electrician'],
    ], [
      ['Το πλυντήριο είναι χαλασμένο.', 'The washing machine is broken.', 'The washing machine is not working.', 'The washing machine is out of order.'],
      ['Μπορείτε να φτιάξετε το ποδήλατό μου;', 'Can you fix my bike?', 'Can you repair my bike?', 'Can you fix my bicycle?', 'Can you repair my bicycle?', 'Could you fix my bike?'],
      ['Η βρύση στην κουζίνα στάζει.', 'The kitchen tap is dripping.', 'The tap in the kitchen is dripping.', 'The kitchen faucet is dripping.', 'The faucet in the kitchen is dripping.'],
      ['Πρέπει να καλέσουμε ηλεκτρολόγο.', 'We have to call an electrician.', 'We need to call an electrician.', 'We must call an electrician.'],
      ['Ο τεχνικός θα έρθει αύριο το πρωί.', 'The technician will come tomorrow morning.', 'The technician is coming tomorrow morning.', 'The repairman will come tomorrow morning.'],
      ['Πόσο θα κοστίσει η επισκευή;', 'How much will the repair cost?', 'How much is the repair going to cost?'],
    ]),
  ], { title: 'Το χαλασμένο κινητό', lines: [
    ['Ελένη', 'Καλημέρα. Το κινητό μου δεν ανοίγει.', 'Good morning. My mobile will not turn on.'],
    ['Τεχνικός', 'Σας έπεσε κάτω;', 'Did you drop it?'],
    ['Ελένη', 'Όχι, έπεσε μέσα στο νερό!', 'No, it fell into the water!'],
    ['Τεχνικός', 'Α, αυτό είναι πιο δύσκολο. Αφήστε το εδώ μέχρι την Παρασκευή.', 'Ah, that is harder. Leave it here until Friday.'],
    ['Ελένη', 'Πόσο θα κοστίσει;', 'How much will it cost?'],
    ['Τεχνικός', 'Γύρω στα πενήντα ευρώ, αν το φτιάξουμε.', 'About fifty euros, if we can fix it.'],
  ], q: [['What happened to the phone?', ['It fell into water', 'It fell on the floor', 'It was stolen']], ['Until when must Eleni leave it?', ['Until Friday', 'Until tomorrow', 'Until Monday']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Recipes use commands</h3>
    <p>To one person: <b>κόψε, βάλε, ανακάτεψε</b>. To several people or politely: <b>κόψτε, βάλτε, ανακατέψτε</b>. Many recipes also use “you”: <b>κόβεις τις ντομάτες</b>.</p>
    <h3>No “of” with amounts</h3>
    <p><b>ένα κιλό ντομάτες</b> = a kilo of tomatoes, <b>ένα ποτήρι νερό</b> = a glass of water, <b>λίγο αλάτι</b> = a little salt.</p>
    <h3>Them</h3>
    <p>Object pronouns come before the verb: <b>τον</b> (m.), <b>την</b> (f.), <b>το</b> (n.), <b>τους, τις, τα</b> (plural). <b>Τις κόβεις και τις τηγανίζεις.</b> = You cut them and fry them.</p>`, [
    L('The market', [
      ['λαχανικά', 'vegetables'],
      ['φρούτα', 'fruit'],
      ['ντομάτα', 'tomato'],
      ['πατάτα', 'potato'],
      ['κρεμμύδι', 'onion'],
      ['λάδι', 'oil / olive oil', 'oil', 'olive oil'],
      ['αλάτι', 'salt'],
    ], [
      ['Αγοράζω φρέσκα λαχανικά στη λαϊκή.', 'I buy fresh vegetables at the street market.', 'I buy fresh vegetables at the market.', 'I buy fresh vegetables at the farmers market.'],
      ['Ένα κιλό ντομάτες και δύο κρεμμύδια, παρακαλώ.', 'A kilo of tomatoes and two onions, please.', 'One kilo of tomatoes and two onions, please.'],
      ['Τα φρούτα είναι πολύ γλυκά αυτή την εποχή.', 'The fruit is very sweet at this time of year.', 'The fruit is very sweet this season.', 'Fruit is very sweet at this time of year.', 'Fruit is very sweet this season.'],
      ['Το λάδι από την Κρήτη είναι το καλύτερο.', 'The oil from Crete is the best.', 'Olive oil from Crete is the best.', 'The olive oil from Crete is the best.', 'Oil from Crete is the best.'],
      ['Θέλει λίγο αλάτι ακόμα.', 'It needs a little more salt.', 'It needs a bit more salt.'],
      ['Οι πατάτες είναι στην τσάντα.', 'The potatoes are in the bag.'],
    ]),
    L('A recipe', [
      ['βάζω', '(I) put', 'I put', 'I add'],
      ['κόβω', '(I) cut', 'I cut', 'I chop'],
      ['βράζω', '(I) boil', 'I boil'],
      ['ψήνω', '(I) bake / grill / roast', 'I bake', 'I grill', 'I roast'],
      ['ανακατεύω', '(I) stir / mix', 'I stir', 'I mix'],
      ['φούρνος', 'oven / bakery', 'oven', 'bakery'],
      ['κατσαρόλα', 'pot / saucepan', 'pot', 'saucepan', 'pan'],
    ], [
      ['Κόψε τις ντομάτες σε μικρά κομμάτια.', 'Cut the tomatoes into small pieces.', 'Chop the tomatoes into small pieces.'],
      ['Βάλε το νερό να βράσει.', 'Put the water on to boil.', 'Bring the water to the boil.', 'Bring the water to a boil.', 'Put the water to boil.'],
      ['Ψήνουμε το ψάρι στον φούρνο για μισή ώρα.', 'We bake the fish in the oven for half an hour.', 'We cook the fish in the oven for half an hour.', 'We roast the fish in the oven for half an hour.'],
      ['Ανακάτεψε τη σάλτσα κάθε δύο λεπτά.', 'Stir the sauce every two minutes.'],
      ['Βάζω τα μακαρόνια στην κατσαρόλα.', 'I put the pasta in the pot.', 'I put the pasta in the saucepan.', 'I am putting the pasta in the pot.', 'I put the spaghetti in the pot.'],
      ['Βράζω τα αυγά δέκα λεπτά.', 'I boil the eggs for ten minutes.', 'I boil the eggs ten minutes.'],
    ]),
    L('In the kitchen', [
      ['πιάτο', 'plate / dish', 'plate', 'dish'],
      ['ποτήρι', 'glass'],
      ['μαχαίρι', 'knife'],
      ['πιρούνι', 'fork'],
      ['κουτάλι', 'spoon'],
      ['ψυγείο', 'fridge / refrigerator', 'fridge', 'refrigerator'],
      ['μαγειρεύω', '(I) cook', 'I cook'],
    ], [
      ['Ποιος μαγειρεύει σήμερα;', 'Who is cooking today?', 'Who cooks today?'],
      ['Βάλε τα πιάτα στο τραπέζι.', 'Put the plates on the table.', 'Put the dishes on the table.'],
      ['Το γάλα είναι στο ψυγείο.', 'The milk is in the fridge.', 'The milk is in the refrigerator.'],
      ['Μου δίνεις ένα ποτήρι νερό;', 'Can you give me a glass of water?', 'Could you give me a glass of water?', 'Will you give me a glass of water?'],
      ['Χρειάζομαι ένα μαχαίρι, ένα πιρούνι και ένα κουτάλι.', 'I need a knife, a fork and a spoon.', 'I need a knife, a fork, and a spoon.'],
      ['Η μητέρα μου μαγειρεύει πολύ καλά.', 'My mother cooks very well.', 'My mum cooks very well.', 'My mother is a very good cook.'],
    ]),
  ], { title: 'Η συνταγή της γιαγιάς', lines: [
    ['Νίκος', 'Γιαγιά, πώς φτιάχνεις τον μουσακά σου;', 'Grandma, how do you make your moussaka?'],
    ['Γιαγιά', 'Πρώτα κόβεις τις μελιτζάνες και τις πατάτες.', 'First you cut the aubergines and the potatoes.'],
    ['Νίκος', 'Και μετά τις τηγανίζεις;', 'And then you fry them?'],
    ['Γιαγιά', 'Ναι, σε λίγο λάδι. Μετά βάζεις τον κιμά και τη σάλτσα.', 'Yes, in a little oil. Then you add the mince and the sauce.'],
    ['Νίκος', 'Πόση ώρα στον φούρνο;', 'How long in the oven?'],
    ['Γιαγιά', 'Μία ώρα. Αλλά το μυστικό είναι η αγάπη!', 'One hour. But the secret is love!'],
  ], q: [['What do you cut first?', ['Aubergines and potatoes', 'Onions and tomatoes', 'The meat']], ['How long does it go in the oven?', ['An hour', 'Half an hour', 'Two hours']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Feelings as adjectives</h3>
    <p>Many feelings are adjectives in <b>-μένος</b> and change for a woman: <b>λυπημένος / λυπημένη</b> = sad, <b>αγχωμένος / αγχωμένη</b> = stressed. <b>Νιώθω</b> = I feel.</p>
    <h3>Verbs in -άμαι</h3>
    <p><b>φοβάμαι</b> = I am afraid, <b>βαριέμαι</b> = I am bored, <b>λυπάμαι</b> = I am sorry. They look passive but are everyday verbs: <b>φοβάμαι, φοβάσαι, φοβάται</b>.</p>
    <h3>Because, so, if</h3>
    <p><b>γιατί</b> and <b>επειδή</b> = because, <b>άρα</b> = so, <b>αν</b> = if, <b>όμως</b> = however. <b>Νομίζω ότι…</b> = I think that…</p>`, [
    L('How do you feel?', [
      ['χαρούμενος', 'happy / cheerful', 'happy', 'cheerful'],
      ['λυπημένος', 'sad'],
      ['θυμωμένος', 'angry'],
      ['αγχωμένος', 'stressed / anxious', 'stressed', 'anxious', 'nervous'],
      ['ήρεμος', 'calm'],
      ['νιώθω', '(I) feel', 'I feel'],
      ['βαριέμαι', '(I) am bored', 'I am bored'],
    ], [
      ['Πώς νιώθεις σήμερα;', 'How do you feel today?', 'How are you feeling today?'],
      ['Είμαι πολύ χαρούμενη που σε βλέπω.', 'I am very happy to see you.', 'I am so happy to see you.', '~Είμαι πολύ χαρούμενος που σε βλέπω.'],
      ['Γιατί είσαι λυπημένος;', 'Why are you sad?'],
      ['Ο διευθυντής είναι θυμωμένος μαζί μας.', 'The manager is angry with us.', 'The boss is angry with us.', 'The director is angry with us.'],
      ['Νιώθω αγχωμένη πριν από τις εξετάσεις.', 'I feel stressed before exams.', 'I feel stressed before the exams.', 'I feel anxious before exams.', 'I feel nervous before exams.', '~Νιώθω αγχωμένος πριν από τις εξετάσεις.'],
      ['Τα παιδιά βαριούνται στο σπίτι.', 'The children are bored at home.', 'The kids are bored at home.'],
      ['Στη θάλασσα είμαι πάντα ήρεμος.', 'By the sea I am always calm.', 'I am always calm by the sea.', 'At the sea I am always calm.', '~Στη θάλασσα είμαι πάντα ήρεμη.'],
    ]),
    L('Opinions', [
      ['νομίζω', '(I) think', 'I think'],
      ['πιστεύω', '(I) believe', 'I believe'],
      ['συμφωνώ', '(I) agree', 'I agree'],
      ['γνώμη', 'opinion'],
      ['σωστός', 'right / correct', 'right', 'correct'],
      ['ίσως', 'maybe / perhaps', 'maybe', 'perhaps'],
      ['λάθος', 'mistake / wrong', 'mistake', 'wrong', 'error'],
    ], [
      ['Νομίζω ότι έχεις δίκιο.', 'I think you are right.', 'I think that you are right.'],
      ['Ποια είναι η γνώμη σου;', 'What is your opinion?', 'What do you think?'],
      ['Δεν συμφωνώ μαζί σου.', 'I do not agree with you.', 'I disagree with you.'],
      ['Ίσως έρθει αύριο.', 'Maybe he will come tomorrow.', 'Maybe she will come tomorrow.', 'Perhaps he will come tomorrow.', 'Perhaps she will come tomorrow.', 'He may come tomorrow.', 'She may come tomorrow.'],
      ['Αυτό είναι λάθος.', 'This is wrong.', 'That is wrong.', 'This is a mistake.', 'That is a mistake.'],
      ['Η απάντηση είναι σωστή.', 'The answer is right.', 'The answer is correct.'],
      ['Πιστεύω ότι θα τα καταφέρουμε.', 'I believe we will make it.', 'I believe that we will make it.', 'I believe we will manage.', 'I believe that we will manage.'],
    ]),
    L('Giving reasons', [
      ['επειδή', 'because'],
      ['άρα', 'so / therefore', 'so', 'therefore'],
      ['λόγος', 'reason / word / speech', 'reason'],
      ['αν', 'if'],
      ['όμως', 'however / but', 'however'],
      ['φοβάμαι', '(I) am afraid', 'I am afraid', 'I am scared', 'I fear'],
      ['ελπίζω', '(I) hope', 'I hope'],
    ], [
      ['Δεν ήρθα επειδή ήμουν άρρωστη.', 'I did not come because I was ill.', 'I did not come because I was sick.', '~Δεν ήρθα επειδή ήμουν άρρωστος.', '~Δεν ήρθα γιατί ήμουν άρρωστη.'],
      ['Βρέχει, άρα θα μείνουμε στο σπίτι.', 'It is raining, so we will stay at home.', 'It is raining, so we will stay home.', 'It is raining, so we will stay in.'],
      ['Για ποιο λόγο έφυγες;', 'Why did you leave?', 'For what reason did you leave?', 'What was the reason you left?'],
      ['Αν θέλεις, πάμε μαζί.', 'If you want, we can go together.', "If you want, let's go together.", 'If you like, we can go together.', 'If you want, we will go together.'],
      ['Φοβάμαι τα σκυλιά.', 'I am afraid of dogs.', 'I am scared of dogs.'],
      ['Ελπίζω να έρθεις στο πάρτι.', 'I hope you come to the party.', 'I hope you will come to the party.', 'I hope that you come to the party.', 'I hope that you will come to the party.'],
      ['Είναι ακριβό, όμως αξίζει.', 'It is expensive, but it is worth it.', 'It is expensive, however, it is worth it.', 'It is expensive but worth it.'],
    ]),
  ], { title: 'Μια δύσκολη μέρα', lines: [
    ['Σοφία', 'Τι έχεις; Φαίνεσαι λυπημένος.', 'What is wrong? You look sad.'],
    ['Γιάννης', 'Είμαι θυμωμένος, όχι λυπημένος.', 'I am angry, not sad.'],
    ['Σοφία', 'Γιατί; Τι έγινε;', 'Why? What happened?'],
    ['Γιάννης', 'Ο διευθυντής λέει ότι η ιδέα μου είναι λάθος.', 'The manager says my idea is wrong.'],
    ['Σοφία', 'Εγώ νομίζω ότι είναι πολύ καλή ιδέα.', 'I think it is a very good idea.'],
    ['Γιάννης', 'Ευχαριστώ. Τώρα νιώθω λίγο καλύτερα.', 'Thank you. Now I feel a little better.'],
  ], q: [['How does Giannis really feel?', ['Angry', 'Sad', 'Bored']], ['What does Sofia think of his idea?', ['It is a very good idea', 'It is wrong', 'It is too expensive']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>More: πιο or -τερος</h3>
    <p>Put <b>πιο</b> before any adjective: <b>πιο ακριβός</b> = more expensive. Many adjectives also have a one-word form in <b>-τερος</b>: <b>μεγάλος → μεγαλύτερος</b>, <b>μικρός → μικρότερος</b>. “Than” is <b>από</b> + object form: <b>από τη Θεσσαλονίκη</b>.</p>
    <h3>Irregular</h3>
    <p><b>καλός → καλύτερος</b> (better), <b>κακός → χειρότερος</b> (worse), <b>πολύ → περισσότερο</b> (more), <b>λίγο → λιγότερο</b> (less).</p>
    <h3>The most</h3>
    <p>Add the article: <b>ο πιο ψηλός</b> = the tallest, <b>ο καλύτερος</b> = the best. “In the world” is <b>του κόσμου</b>: <b>ο καλύτερος καφές του κόσμου</b>.</p>
    <h3>As … as</h3>
    <p><b>τόσο … όσο</b>: <b>Δεν είναι τόσο ακριβό όσο νομίζεις.</b> = It is not as expensive as you think.</p>`, [
    L('Bigger and smaller', [
      ['μικρός', 'small / little', 'small', 'little'],
      ['καλύτερος', 'better / the best', 'better', 'best'],
      ['χειρότερος', 'worse / the worst', 'worse', 'worst'],
      ['μεγαλύτερος', 'bigger / older', 'bigger', 'older', 'larger'],
      ['μικρότερος', 'smaller / younger', 'smaller', 'younger'],
      ['τόσο', 'so / as', 'so', 'as'],
      ['όσο', 'as (τόσο… όσο)', 'as'],
    ], [
      ['Η Αθήνα είναι μεγαλύτερη από τη Θεσσαλονίκη.', 'Athens is bigger than Thessaloniki.', 'Athens is larger than Thessaloniki.'],
      ['Ο αδερφός μου είναι δύο χρόνια μικρότερος από μένα.', 'My brother is two years younger than me.', 'My brother is two years younger than I am.'],
      ['Αυτό το κρασί είναι καλύτερο.', 'This wine is better.'],
      ['Ο καιρός σήμερα είναι χειρότερος από χθες.', 'The weather today is worse than yesterday.', 'Today the weather is worse than yesterday.', "Today's weather is worse than yesterday's."],
      ['Δεν είναι τόσο ακριβό όσο νομίζεις.', 'It is not as expensive as you think.', 'It is not so expensive as you think.'],
      ['Ο κόσμος είναι μικρός!', 'It is a small world!', 'The world is small!'],
    ]),
    L('The best', [
      ['κόσμος', 'world / people', 'world', 'people'],
      ['βουνό', 'mountain'],
      ['ποτάμι', 'river'],
      ['διάσημος', 'famous'],
      ['αρχαίος', 'ancient'],
      ['όλοι', 'everyone / all', 'everyone', 'everybody', 'all'],
    ], [
      ['Ο Όλυμπος είναι το πιο ψηλό βουνό της Ελλάδας.', 'Olympus is the highest mountain in Greece.', 'Mount Olympus is the highest mountain in Greece.', 'Olympus is the tallest mountain in Greece.'],
      ['Είναι η πιο διάσημη ταβέρνα της πόλης.', 'It is the most famous taverna in the city.', 'It is the most famous taverna in town.', 'It is the most famous tavern in the city.'],
      ['Η Αθήνα είναι μία από τις πιο αρχαίες πόλεις του κόσμου.', 'Athens is one of the oldest cities in the world.', 'Athens is one of the most ancient cities in the world.'],
      ['Ποιο είναι το μεγαλύτερο ποτάμι της Ευρώπης;', 'What is the biggest river in Europe?', 'Which is the biggest river in Europe?', 'What is the largest river in Europe?', 'Which is the largest river in Europe?'],
      ['Η μητέρα μου κάνει τον καλύτερο καφέ του κόσμου.', 'My mother makes the best coffee in the world.', 'My mum makes the best coffee in the world.'],
      ['Όλοι λένε ότι είναι ο πιο έξυπνος στην τάξη.', 'Everyone says he is the smartest in the class.', 'Everyone says that he is the smartest in the class.', 'Everybody says he is the cleverest in the class.', 'Everyone says he is the cleverest in the class.'],
    ]),
    L('Same and different', [
      ['ίδιος', 'same'],
      ['διαφορετικός', 'different'],
      ['σαν', 'like / as', 'like', 'as'],
      ['μοιάζω', '(I) look like / resemble', 'I look like', 'I resemble'],
      ['προτιμώ', '(I) prefer', 'I prefer'],
      ['περισσότερο', 'more'],
      ['λιγότερο', 'less'],
    ], [
      ['Έχουμε την ίδια τσάντα!', 'We have the same bag!', 'We have got the same bag!'],
      ['Η ζωή εδώ είναι πολύ διαφορετική.', 'Life here is very different.', 'Life is very different here.'],
      ['Μοιάζεις πολύ στη μητέρα σου.', 'You look a lot like your mother.', 'You look very like your mother.', 'You really look like your mother.', 'You resemble your mother a lot.'],
      ['Προτιμώ το τσάι από τον καφέ.', 'I prefer tea to coffee.'],
      ['Τρώω περισσότερο ψάρι και λιγότερο κρέας.', 'I eat more fish and less meat.'],
      ['Μιλάει ελληνικά σαν Έλληνας.', 'He speaks Greek like a Greek.', 'She speaks Greek like a Greek.', 'He speaks Greek like a native.'],
    ]),
  ], { title: 'Αθήνα ή Θεσσαλονίκη;', lines: [
    ['Άννα', 'Ποια πόλη σου αρέσει περισσότερο, η Αθήνα ή η Θεσσαλονίκη;', 'Which city do you like more, Athens or Thessaloniki?'],
    ['Κώστας', 'Η Αθήνα είναι μεγαλύτερη και έχει περισσότερα μουσεία.', 'Athens is bigger and has more museums.'],
    ['Άννα', 'Ναι, αλλά η Θεσσαλονίκη είναι πιο ήσυχη.', 'Yes, but Thessaloniki is quieter.'],
    ['Κώστας', 'Και το φαγητό στη Θεσσαλονίκη είναι το καλύτερο της Ελλάδας!', 'And the food in Thessaloniki is the best in Greece!'],
    ['Άννα', 'Άρα προτιμάς τη Θεσσαλονίκη;', 'So you prefer Thessaloniki?'],
    ['Κώστας', 'Όχι, προτιμώ το χωριό μου!', 'No, I prefer my village!'],
  ], q: [['What does Athens have more of?', ['Museums', 'Restaurants', 'Beaches']], ['Which place does Kostas prefer?', ['His village', 'Athens', 'Thessaloniki']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>Plurals</h3>
    <p>The ending changes with the gender: <b>-ος → -οι</b> (ο δρόμος, οι δρόμοι), <b>-α, -η → -ες</b> (η λίμνη, οι λίμνες), <b>-ο → -α</b> (το βουνό, τα βουνά), <b>-ι → -ια</b> (το πουλί, τα πουλιά), <b>-μα → -ματα</b> (το πρόβλημα, τα προβλήματα).</p>
    <h3>Don't: μην</h3>
    <p><b>μην</b> + verb forbids: <b>Μην αφήνεις σκουπίδια</b> = Don't leave rubbish. <b>δεν</b> is for statements, <b>μην</b> for commands and after <b>να</b>.</p>
    <h3>We must protect</h3>
    <p><b>Πρέπει να προστατεύουμε</b> (present form) = we must keep protecting, as a habit. <b>Πρέπει να προστατέψουμε</b> = we must protect it, this time.</p>`, [
    L('Animals', [
      ['ζώο', 'animal'],
      ['πουλί', 'bird'],
      ['άλογο', 'horse'],
      ['αγελάδα', 'cow'],
      ['πρόβατο', 'sheep'],
      ['κατσίκα', 'goat'],
      ['χελώνα', 'turtle / tortoise', 'turtle', 'tortoise'],
    ], [
      ['Ο παππούς μου έχει πολλά ζώα στο χωριό.', 'My grandfather has lots of animals in the village.', 'My grandfather has many animals in the village.', 'My grandpa has lots of animals in the village.'],
      ['Τα πουλιά τραγουδούν το πρωί.', 'The birds sing in the morning.', 'Birds sing in the morning.'],
      ['Τα πρόβατα και οι κατσίκες τρώνε χόρτο.', 'The sheep and the goats eat grass.', 'Sheep and goats eat grass.'],
      ['Η αγελάδα μάς δίνει γάλα.', 'The cow gives us milk.'],
      ['Στη Ζάκυνθο υπάρχουν θαλάσσιες χελώνες.', 'There are sea turtles on Zakynthos.', 'There are sea turtles in Zakynthos.'],
      ['Ο Νίκος έχει ένα άσπρο άλογο.', 'Nikos has a white horse.', 'Nikos has got a white horse.'],
    ]),
    L('Landscapes', [
      ['δάσος', 'forest / woods', 'forest', 'woods'],
      ['λίμνη', 'lake'],
      ['ακτή', 'coast / shore', 'coast', 'shore'],
      ['σπηλιά', 'cave'],
      ['χωριό', 'village'],
      ['φύση', 'nature'],
      ['δέντρο', 'tree'],
    ], [
      ['Μου αρέσει να περπατάω στο δάσος.', 'I like walking in the forest.', 'I like to walk in the forest.', 'I like walking in the woods.'],
      ['Το χωριό είναι δίπλα σε μια λίμνη.', 'The village is next to a lake.', 'The village is by a lake.', 'The village is beside a lake.'],
      ['Η ακτή της Κρήτης είναι πολύ μεγάλη.', 'The coast of Crete is very long.', 'The coastline of Crete is very long.'],
      ['Μέσα στη σπηλιά κάνει κρύο.', 'It is cold inside the cave.', 'Inside the cave it is cold.', 'It is cold in the cave.'],
      ['Τα παιδιά της πόλης δεν ξέρουν τη φύση.', 'City children do not know nature.', 'Children from the city do not know nature.', 'Children in the city do not know nature.'],
      ['Φυτέψαμε ένα δέντρο στον κήπο.', 'We planted a tree in the garden.', 'We planted a tree in the yard.'],
    ]),
    L('The environment', [
      ['περιβάλλον', 'environment'],
      ['ανακύκλωση', 'recycling'],
      ['σκουπίδια', 'rubbish / garbage', 'rubbish', 'garbage', 'litter', 'trash'],
      ['ρύπανση', 'pollution'],
      ['φωτιά', 'fire'],
      ['προστατεύω', '(I) protect', 'I protect'],
    ], [
      ['Πρέπει να προστατεύουμε το περιβάλλον.', 'We must protect the environment.', 'We have to protect the environment.', 'We should protect the environment.'],
      ['Κάνεις ανακύκλωση στο σπίτι;', 'Do you recycle at home?', 'Do you do recycling at home?'],
      ['Μην αφήνεις σκουπίδια στην παραλία.', 'Do not leave rubbish on the beach.', 'Do not leave litter on the beach.', 'Do not leave garbage on the beach.', 'Do not leave trash on the beach.'],
      ['Η ρύπανση στην πόλη είναι μεγάλο πρόβλημα.', 'Pollution in the city is a big problem.', 'The pollution in the city is a big problem.', 'Pollution in the city is a major problem.'],
      ['Κάθε καλοκαίρι έχουμε φωτιές στα δάση.', 'Every summer we have fires in the forests.', 'Every summer we have forest fires.', 'Every summer there are fires in the forests.', 'There are forest fires every summer.'],
    ]),
  ], { title: 'Εκδρομή στο βουνό', lines: [
    ['Δάσκαλος', 'Παιδιά, εδώ σταματάμε. Κοιτάξτε τη λίμνη!', 'Children, we stop here. Look at the lake!'],
    ['Μαρία', 'Κύριε, τι πουλί είναι αυτό;', 'Sir, what bird is that?'],
    ['Δάσκαλος', 'Είναι ένας αετός. Ζει ψηλά στα βουνά.', 'It is an eagle. It lives high in the mountains.'],
    ['Νίκος', 'Κύριε, εδώ κάτω έχει σκουπίδια!', 'Sir, there is rubbish down here!'],
    ['Δάσκαλος', 'Μπράβο, Νίκο. Τα μαζεύουμε και τα παίρνουμε μαζί μας.', 'Well done, Nikos. We pick it up and take it with us.'],
    ['Μαρία', 'Η φύση είναι το σπίτι των ζώων.', 'Nature is the home of the animals.'],
  ], q: [['What bird do they see?', ['An eagle', 'A seagull', 'An owl']], ['What does Nikos find?', ['Rubbish', 'A turtle', 'A cave']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>Me, you, him: before the verb</h3>
    <p>Short object pronouns come before the verb: <b>σε παίρνω τηλέφωνο</b> = I'll call you, <b>το έστειλα</b> = I sent it. “To me” is <b>μου</b>: <b>μου στέλνεις μήνυμα;</b> = will you text me?</p>
    <h3>Two at once</h3>
    <p>With two pronouns, “to whom” comes first: <b>μου το έστειλε</b> = he sent it to me, <b>σου τα δίνω</b> = I give them to you.</p>
    <h3>When: όταν</h3>
    <p>For the future, <b>όταν</b> takes the short verb form: <b>όταν φτάσεις</b> = when you arrive, <b>όταν τελειώσω</b> = when I finish.</p>`, [
    L('Phones', [
      ['κινητό', 'mobile phone / cell phone', 'mobile', 'mobile phone', 'cell phone', 'phone'],
      ['μήνυμα', 'message / text', 'message', 'text'],
      ['τηλεφωνώ', '(I) phone / call', 'I phone', 'I call'],
      ['μπαταρία', 'battery'],
      ['φορτιστής', 'charger'],
      ['αριθμός', 'number'],
      ['οθόνη', 'screen'],
    ], [
      ['Μου στέλνεις ένα μήνυμα όταν φτάσεις;', 'Will you send me a message when you arrive?', 'Can you send me a message when you arrive?', 'Will you text me when you arrive?', 'Can you text me when you get there?', 'Will you send me a message when you get there?'],
      ['Το κινητό μου δεν έχει μπαταρία.', 'My phone has no battery.', 'My mobile has no battery.', 'My phone is out of battery.', 'My phone battery is dead.'],
      ['Έχεις φορτιστή;', 'Do you have a charger?', 'Have you got a charger?'],
      ['Ποιος είναι ο αριθμός σου;', 'What is your number?', 'What is your phone number?'],
      ['Η οθόνη είναι σπασμένη.', 'The screen is broken.', 'The screen is cracked.'],
      ['Σου τηλεφωνώ αύριο.', 'I will call you tomorrow.', 'I will phone you tomorrow.', 'I will ring you tomorrow.'],
    ]),
    L('The internet', [
      ['ίντερνετ', 'internet'],
      ['ιστοσελίδα', 'website / web page', 'website', 'web page'],
      ['μέιλ', 'email', 'e-mail'],
      ['κατεβάζω', '(I) download / take down', 'I download'],
      ['σύνδεση', 'connection'],
      ['εφαρμογή', 'app / application', 'app', 'application'],
    ], [
      ['Δεν έχει ίντερνετ σε αυτό το χωριό.', 'There is no internet in this village.'],
      ['Βρήκα τη συνταγή σε μια ιστοσελίδα.', 'I found the recipe on a website.', 'I found the recipe on a web page.'],
      ['Σου έστειλα ένα μέιλ χθες.', 'I sent you an email yesterday.', 'I sent you an e-mail yesterday.', 'Yesterday I sent you an email.'],
      ['Κατέβασε αυτή την εφαρμογή, είναι πολύ χρήσιμη.', 'Download this app, it is very useful.', 'Download this application, it is very useful.', 'Download this app, it is really useful.'],
      ['Η σύνδεση είναι πολύ αργή σήμερα.', 'The connection is very slow today.', 'Today the connection is very slow.'],
    ]),
    L('The news', [
      ['ειδήσεις', 'news'],
      ['εφημερίδα', 'newspaper / paper', 'newspaper', 'paper'],
      ['τηλεόραση', 'television / TV', 'television', 'TV'],
      ['άρθρο', 'article'],
      ['δημοσιογράφος', 'journalist', 'reporter'],
      ['ραδιόφωνο', 'radio'],
    ], [
      ['Βλέπεις ειδήσεις κάθε βράδυ;', 'Do you watch the news every evening?', 'Do you watch the news every night?'],
      ['Ο παππούς διαβάζει εφημερίδα κάθε πρωί.', 'Grandpa reads the newspaper every morning.', 'Grandpa reads a newspaper every morning.', 'Grandfather reads the paper every morning.', 'Grandfather reads the newspaper every morning.'],
      ['Δεν έχουμε τηλεόραση στο σπίτι.', 'We do not have a television at home.', 'We do not have a TV at home.', 'We have no TV at home.', 'We have no television at home.'],
      ['Διάβασα ένα ενδιαφέρον άρθρο για την Κρήτη.', 'I read an interesting article about Crete.'],
      ['Η αδερφή μου είναι δημοσιογράφος.', 'My sister is a journalist.'],
      ['Στο αυτοκίνητο ακούμε ραδιόφωνο.', 'In the car we listen to the radio.', 'We listen to the radio in the car.'],
    ]),
  ], { title: 'Ο παππούς και το κινητό', lines: [
    ['Παππούς', 'Ελένη, πώς στέλνω μήνυμα με αυτό το πράγμα;', 'Eleni, how do I send a message with this thing?'],
    ['Ελένη', 'Εύκολο, παππού. Πατάς εδώ και γράφεις.', 'Easy, Grandpa. You press here and you write.'],
    ['Παππούς', 'Τα γράμματα είναι πολύ μικρά!', 'The letters are very small!'],
    ['Ελένη', 'Μπορείς να μιλήσεις και το γράφει μόνο του.', 'You can speak and it writes it by itself.'],
    ['Παππούς', 'Αλήθεια; Γεια σου, Μαρία, έλα για καφέ!', 'Really? Hello, Maria, come for coffee!'],
    ['Ελένη', 'Μπράβο! Το μήνυμα έφυγε.', 'Well done! The message has gone.'],
  ], q: [['What problem does Grandpa have with the letters?', ['They are very small', 'They are in English', 'They are too big']], ['Whom does he invite for coffee?', ['Maria', 'Eleni', 'Nikos']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Two pasts</h3>
    <p>The aorist is for one finished event: <b>έπαιξα</b> = I played (once). The imperfect is for habits and background: <b>έπαιζα</b> = I used to play, I was playing. <b>Όταν ήμουν μικρός, έπαιζα ποδόσφαιρο.</b></p>
    <h3>Born, married, grew up</h3>
    <p>Some life events are passive in form: <b>γεννήθηκα</b> = I was born, <b>παντρεύτηκα</b> = I got married. <b>μεγάλωσα</b> = I grew up.</p>
    <h3>Happy birthday</h3>
    <p><b>Χρόνια πολλά!</b> (“many years”) is said for birthdays, name days and holidays. A name day, <b>γιορτή</b>, is often bigger than a birthday.</p>`, [
    L('Childhood', [
      ['παιδική ηλικία', 'childhood'],
      ['γεννήθηκα', '(I) was born', 'I was born'],
      ['μεγάλωσα', '(I) grew up', 'I grew up'],
      ['θυμάμαι', '(I) remember', 'I remember'],
      ['παιχνίδι', 'game / toy', 'game', 'toy'],
      ['γειτονιά', 'neighbourhood', 'neighborhood'],
    ], [
      ['Γεννήθηκα στη Λάρισα.', 'I was born in Larissa.', 'I was born in Larisa.'],
      ['Μεγάλωσα σε ένα μικρό χωριό.', 'I grew up in a small village.'],
      ['Θυμάμαι πολύ καλά την παιδική μου ηλικία.', 'I remember my childhood very well.'],
      ['Όταν ήμουν μικρός, έπαιζα ποδόσφαιρο στη γειτονιά.', 'When I was little, I played football in the neighbourhood.', 'When I was little, I used to play football in the neighbourhood.', 'When I was young, I used to play football in the neighbourhood.', 'When I was small, I played football in the neighbourhood.', '~Όταν ήμουν μικρή, έπαιζα ποδόσφαιρο στη γειτονιά.'],
      ['Το αγαπημένο μου παιχνίδι ήταν το κρυφτό.', 'My favourite game was hide-and-seek.', 'My favourite game was hide and seek.'],
      ['Η γειτονιά μας ήταν πολύ ήσυχη.', 'Our neighbourhood was very quiet.'],
    ]),
    L('Big events', [
      ['γάμος', 'wedding / marriage', 'wedding', 'marriage'],
      ['παντρεύομαι', '(I) get married', 'I get married', 'I marry'],
      ['γιορτή', 'name day / celebration', 'name day', 'celebration', 'party'],
      ['γενέθλια', 'birthday'],
      ['μετακομίζω', '(I) move (house)', 'I move', 'I move house'],
      ['σύνταξη', 'pension / retirement', 'pension', 'retirement'],
    ], [
      ['Ο γάμος τους ήταν στο νησί.', 'Their wedding was on the island.'],
      ['Παντρευτήκαμε πριν από δέκα χρόνια.', 'We got married ten years ago.', 'We married ten years ago.', '~Παντρευτήκαμε πριν δέκα χρόνια.'],
      ['Χρόνια πολλά για τα γενέθλιά σου!', 'Happy birthday!', 'Happy birthday to you!', 'Many happy returns on your birthday!'],
      ['Σήμερα έχει τη γιορτή της η Μαρία.', "Today is Maria's name day.", "It is Maria's name day today.", "Today it is Maria's name day."],
      ['Μετακομίσαμε στην Αθήνα όταν ήμουν δέκα χρονών.', 'We moved to Athens when I was ten years old.', 'We moved to Athens when I was ten.'],
      ['Ο παππούς βγήκε στη σύνταξη πέρσι.', 'Grandpa retired last year.', 'Grandfather retired last year.', 'My grandpa retired last year.'],
    ]),
    L('Then and now', [
      ['παλιά', 'in the old days / in the past', 'in the old days', 'in the past', 'formerly'],
      ['πια', 'any more / no longer', 'any more', 'anymore', 'no longer'],
      ['συνήθως', 'usually'],
      ['ζωή', 'life'],
      ['κάποτε', 'once / at one time', 'once', 'at one time'],
      ['πάντα', 'always'],
      ['ποτέ', 'never / ever', 'never', 'ever'],
    ], [
      ['Παλιά δεν υπήρχαν κινητά.', 'In the old days there were no mobile phones.', 'In the old days there were no mobiles.', 'In the past there were no mobile phones.', 'There were no mobile phones in the past.'],
      ['Δεν μένω πια στην Πάτρα.', 'I do not live in Patras any more.', 'I do not live in Patras anymore.', 'I no longer live in Patras.'],
      ['Συνήθως πίνω καφέ χωρίς ζάχαρη.', 'I usually drink coffee without sugar.', 'Usually I drink coffee without sugar.', 'I usually have coffee without sugar.', 'I usually drink coffee with no sugar.'],
      ['Η ζωή στο χωριό ήταν πιο απλή.', 'Life in the village was simpler.', 'Life in the village used to be simpler.'],
      ['Κάποτε ήταν ένα μικρό ψαράδικο χωριό.', 'Once it was a small fishing village.', 'It was once a small fishing village.', 'At one time it was a small fishing village.'],
      ['Πάντα έλεγε την αλήθεια και ποτέ δεν έλεγε ψέματα.', 'He always told the truth and never lied.', 'She always told the truth and never lied.', 'He always told the truth and never told lies.', 'She always told the truth and never told lies.'],
    ]),
  ], { title: 'Όταν ήμουν μικρή', lines: [
    ['Εγγονή', 'Γιαγιά, πώς ήταν η ζωή όταν ήσουν μικρή;', 'Grandma, what was life like when you were little?'],
    ['Γιαγιά', 'Μέναμε σε ένα χωριό χωρίς ρεύμα.', 'We lived in a village without electricity.'],
    ['Εγγονή', 'Χωρίς τηλεόραση; Τι κάνατε τα βράδια;', 'Without television? What did you do in the evenings?'],
    ['Γιαγιά', 'Λέγαμε ιστορίες και τραγουδούσαμε.', 'We told stories and sang.'],
    ['Εγγονή', 'Και πού γνώρισες τον παππού;', 'And where did you meet Grandpa?'],
    ['Γιαγιά', 'Σε έναν γάμο. Χορέψαμε όλο το βράδυ!', 'At a wedding. We danced all night!'],
  ], q: [['What did the village not have?', ['Electricity', 'A school', 'A church']], ['Where did Grandma meet Grandpa?', ['At a wedding', 'At school', 'At the market']]] }),
);

Object.assign(C.gloss, {
  'πονάει': 'hurts', 'έσπασα': '(I) broke', 'μιλήσω': '(to) speak', 'πόνο': 'pain (object form)', 'οδοντίατρο': 'dentist (object form)', 'έπεσε': 'fell',
  'χτύπησε': 'hit / hurt', 'πυρετό': 'temperature, fever (object form)', 'βήχα': 'cough (object form)', 'φορές': 'times', 'μού': 'me / to me (stressed to avoid “my”)',
  'μάς': 'us / to us (stressed to avoid “our”)', 'έδωσε': 'gave', 'ξεκουραστείς': '(to) rest', 'ξεκουραστείτε': 'rest (polite command)', 'σημαντικό': 'important',
  'υγιεινά': 'healthily', 'φτάνουμε': '(we) arrive', 'φτάνει': 'arrives / is enough', 'σαντορίνη': 'Santorini', 'πλοία': 'ships / ferries', 'φεύγουν': '(they) leave',
  'πειραιά': 'Piraeus', 'νύχτες': 'nights', 'διαβατήριό': 'passport (accented before σας)', 'αφήσω': '(to) leave', 'αφήστε': 'leave (polite command)',
  'τις': 'the (f. plural, object) / them', 'πάτε': '(you) go (polite, plural)', 'φέτος': 'this year', 'θέλουμε': '(we) want', 'έκλεισα': '(I) booked / closed',
  'χάρτη': 'map (object form)', 'της': 'of the (f.) / her', 'πόλης': 'of the city', 'υπέροχες': 'wonderful', 'συνάδελφοί': 'colleagues (accented before μου)',
  'φιλικοί': 'friendly', 'δουλεύει': 'works', 'πελάτη': 'client, customer (object form)', 'αρχίζει': 'starts', 'μήνες': 'months', 'στείλε': 'send (command)',
  'καινούργια': 'new', 'καλός': 'good', 'ώρες': 'hours', 'πολλές': 'many / a lot of', 'έχουμε': '(we) have', 'νυχτερινή': 'night (adjective)',
  'κουρασμένη': 'tired (woman)', 'ωράριό': 'working hours (accented before μου)', 'τέσσερις': 'four', 'ανοίξω': '(to) open', 'ξέχασα': '(I) forgot',
  'κωδικό': 'code, PIN (object form)', 'κάρτας': 'of the card', 'αλλάξω': '(to) change', 'πήραν': '(they) took', 'στείλω': '(to) send', 'γερμανία': 'Germany',
  'γραμματόσημα': 'stamps', 'γράψε': 'write (command)', 'φάκελο': 'envelope (object form)', 'φτάσει': '(to) arrive', 'παππού': 'Grandpa (object form, addressing him)',
  'χαλασμένο': 'broken', 'μπορείτε': '(you) can (polite, plural)', 'φτιάξετε': '(to) fix (polite)', 'ποδήλατό': 'bicycle (accented before μου)', 'στάζει': 'drips',
  'καλέσουμε': '(to) call', 'ηλεκτρολόγο': 'electrician (object form)', 'έρθει': '(to) come', 'κοστίσει': '(to) cost', 'επισκευή': 'repair', 'φρέσκα': 'fresh',
  'λαϊκή': 'street market', 'κρεμμύδια': 'onions', 'γλυκά': 'sweet', 'καλύτερο': 'better / best', 'θέλει': 'wants / needs', 'τσάντα': 'bag',
  'κόψε': 'cut (command)', 'κομμάτια': 'pieces', 'βάλε': 'put (command)', 'βράσει': '(to) boil', 'ψήνουμε': '(we) bake', 'φούρνο': 'oven (object form)',
  'ανακάτεψε': 'stir (command)', 'σάλτσα': 'sauce', 'μακαρόνια': 'pasta / spaghetti', 'μαγειρεύει': 'cooks', 'πιάτα': 'plates', 'δίνεις': '(you) give',
  'νιώθεις': '(you) feel', 'χαρούμενη': 'happy (woman)', 'που': 'that / who / which', 'αγχωμένη': 'stressed (woman)', 'εξετάσεις': 'exams',
  'βαριούνται': '(they) are bored', 'δίκιο': 'right (έχεις δίκιο = you are right)', 'απάντηση': 'answer', 'σωστή': 'right / correct',
  'καταφέρουμε': '(to) manage (θα τα καταφέρουμε = we will make it)', 'άρρωστη': 'ill (woman)', 'μείνουμε': '(to) stay', 'ποιο': 'which', 'λόγο': 'reason (object form)',
  'έφυγες': '(you) left', 'σκυλιά': 'dogs', 'πάρτι': 'party', 'αξίζει': 'is worth it', 'μεγαλύτερη': 'bigger', 'μένα': 'me (after από)', 'νομίζεις': '(you) think',
  'όλυμπος': 'Olympus', 'ψηλό': 'high / tall', 'ελλάδας': 'of Greece', 'διάσημη': 'famous', 'ταβέρνα': 'taverna', 'αρχαίες': 'ancient', 'πόλεις': 'cities',
  'κόσμου': 'of the world', 'μεγαλύτερο': 'biggest / bigger', 'ευρώπης': 'of Europe', 'έξυπνος': 'clever / smart', 'τάξη': 'class / classroom', 'ίδια': 'same',
  'διαφορετική': 'different', 'μοιάζεις': '(you) look like', 'μιλάει': 'speaks', 'έλληνας': 'a Greek (man)', 'ζώα': 'animals', 'πουλιά': 'birds',
  'τραγουδούν': '(they) sing', 'πρόβατα': 'sheep (plural)', 'κατσίκες': 'goats', 'τρώνε': '(they) eat', 'χόρτο': 'grass', 'δίνει': 'gives',
  'ζάκυνθο': 'Zakynthos (object form)', 'υπάρχουν': 'there are', 'θαλάσσιες': 'sea (adjective)', 'χελώνες': 'turtles', 'κρήτης': 'of Crete',
  'μέσα': 'inside / in', 'ξέρουν': '(they) know', 'φυτέψαμε': '(we) planted', 'κήπο': 'garden (object form)', 'προστατεύουμε': '(we) protect',
  'μην': "don't / not (in commands)", 'αφήνεις': '(you) leave', 'πρόβλημα': 'problem', 'φωτιές': 'fires', 'δάση': 'forests', 'στέλνεις': '(you) send',
  'όταν': 'when', 'φτάσεις': '(you) arrive', 'φορτιστή': 'charger (object form)', 'σπασμένη': 'broken', 'βρήκα': '(I) found', 'έστειλα': '(I) sent',
  'κατέβασε': 'download (command)', 'χρήσιμη': 'useful', 'αργή': 'slow', 'βλέπεις': '(you) watch / see', 'διαβάζει': 'reads', 'διάβασα': '(I) read (past)',
  'ενδιαφέρον': 'interesting', 'λάρισα': 'Larissa', 'παιδική': "child's / childhood (adjective)", 'ηλικία': 'age', 'έπαιζα': '(I) used to play / was playing',
  'αγαπημένο': 'favourite', 'κρυφτό': 'hide-and-seek', 'ήσυχη': 'quiet', 'τους': 'their / them', 'παντρευτήκαμε': '(we) got married',
  'γενέθλιά': 'birthday (accented before σου)', 'μετακομίσαμε': '(we) moved house', 'βγήκε': 'went out (βγήκε στη σύνταξη = retired)', 'υπήρχαν': 'there were',
  'κινητά': 'mobile phones', 'απλή': 'simple', 'ψαράδικο': 'fishing (adjective)', 'έλεγε': 'used to say, tell', 'ψέματα': 'lies', 'ήρεμη': 'calm (woman)',
  'ανοίξτε': 'open (polite command)', 'στόμα': 'mouth', 'κάτι': 'something', 'σοβαρό': 'serious', 'απλό': 'simple / single (ticket)', 'πίνετε': 'drink (polite command) / (you) drink',
  'υγρά': 'fluids / liquids', 'περαστικά': 'get well soon', 'εισιτήρια': 'tickets', 'πάρο': 'Paros (object form)', 'απλά': 'single (tickets) / simply',
  'επιστροφή': 'return', 'γύρω': 'around / about', 'δώδεκα': 'twelve', 'καλώς': 'well (καλώς ήρθατε = welcome)', 'ήρθατε': '(you) came (polite, plural)',
  'πείτε': 'tell / say (polite command)', 'λόγια': 'words', 'εσάς': 'you (stressed, polite)', 'μηχανικός': 'engineer', 'αλλάξετε': '(to) change (polite)',
  'ταιριάζει': 'suits / fits', 'απόλυτα': 'perfectly / absolutely', 'κάτω': 'down / below', 'δύσκολο': 'difficult / hard', 'φτιάξουμε': '(to) fix',
  'φτιάχνεις': '(you) make', 'κόβεις': '(you) cut', 'μελιτζάνες': 'aubergines / eggplants', 'τηγανίζεις': '(you) fry', 'βάζεις': '(you) put / add',
  'κιμά': 'mince (object form)', 'πόση': 'how much', 'μυστικό': 'secret', 'αγάπη': 'love', 'φαίνεσαι': '(you) seem, look', 'έγινε': 'happened',
  'λέει': 'says', 'καλύτερα': 'better', 'περισσότερα': 'more', 'μουσεία': 'museums', 'προτιμάς': '(you) prefer', 'σταματάμε': '(we) stop',
  'κοιτάξτε': 'look (polite or plural command)', 'ένας': 'a / one (m.)', 'αετός': 'eagle', 'ζει': 'lives', 'ψηλά': 'high up', 'μπράβο': 'well done',
  'μαζεύουμε': '(we) pick up, gather', 'παίρνουμε': '(we) take', 'των': 'of the (plural)', 'ζώων': 'of the animals', 'πράγμα': 'thing', 'εύκολο': 'easy',
  'πατάς': '(you) press', 'γράφεις': '(you) write', 'γράμματα': 'letters', 'μπορείς': '(you) can', 'μιλήσεις': '(to) speak', 'γράφει': 'writes',
  'έλα': 'come (command)', 'έφυγε': 'left / has gone', 'ήσουν': '(you) were', 'μέναμε': '(we) lived', 'ρεύμα': 'electricity / current', 'βράδια': 'evenings',
  'λέγαμε': '(we) used to tell, say', 'ιστορίες': 'stories', 'τραγουδούσαμε': '(we) used to sing', 'γνώρισες': '(you) met', 'χορέψαμε': '(we) danced',
  'όλο': 'all / the whole', 'μόνο': 'only / alone',
});
})();
