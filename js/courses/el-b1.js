// OpenFluent: Greek course, part 3 (CEFR B1). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as el.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.el;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>Who, which, that: που</h3>
    <p><b>που</b> (no accent) joins two sentences and never changes: <b>το διαμέρισμα που νοικιάζουμε</b> = the flat (that) we rent, <b>ο γείτονας που κάνει θόρυβο</b> = the neighbour who makes noise. With an accent, <b>πού</b> means “where?”.</p>
    <h3>Since when: από</h3>
    <p><b>Η θέρμανση δεν δουλεύει από χθες</b> = the heating has not worked since yesterday. Greek uses the present tense here.</p>
    <h3>Floors</h3>
    <p><b>ο όροφος</b> = floor. <b>στον πρώτο, στον δεύτερο, στον τρίτο όροφο</b>. The ground floor is <b>το ισόγειο</b>. A block of flats is <b>η πολυκατοικία</b>, and its shared costs are <b>τα κοινόχρηστα</b>.</p>`, [
    L('Renting', [
      ['ενοίκιο', 'rent'],
      ['ιδιοκτήτης', 'landlord / owner', 'landlord', 'owner'],
      ['ενοικιαστής', 'tenant'],
      ['επιπλωμένος', 'furnished'],
      ['συμβόλαιο', 'contract'],
      ['νοικιάζω', '(I) rent', 'I rent'],
      ['όροφος', 'floor / storey', 'floor', 'storey', 'story'],
    ], [
      ['Το ενοίκιο είναι τετρακόσια ευρώ τον μήνα.', 'The rent is four hundred euros a month.', 'The rent is four hundred euros per month.'],
      ['Ψάχνω ένα επιπλωμένο διαμέρισμα κοντά στο κέντρο.', 'I am looking for a furnished flat near the centre.', 'I am looking for a furnished apartment near the centre.', 'I am looking for a furnished apartment near the center.', 'I am looking for a furnished flat close to the centre.'],
      ['Ο ιδιοκτήτης θέλει να υπογράψουμε συμβόλαιο για ένα χρόνο.', 'The landlord wants us to sign a contract for a year.', 'The landlord wants us to sign a one-year contract.', 'The owner wants us to sign a contract for one year.'],
      ['Νοικιάζουμε ένα διαμέρισμα στον τρίτο όροφο.', 'We rent a flat on the third floor.', 'We are renting a flat on the third floor.', 'We rent an apartment on the third floor.', 'We are renting an apartment on the third floor.'],
      ['Οι προηγούμενοι ενοικιαστές άφησαν το σπίτι πολύ βρόμικο.', 'The previous tenants left the house very dirty.', 'The last tenants left the house very dirty.', 'The previous tenants left the flat very dirty.'],
      ['Έχει ασανσέρ η πολυκατοικία;', 'Does the block of flats have a lift?', 'Does the building have a lift?', 'Does the building have an elevator?', 'Does the apartment building have an elevator?', '=Η πολυκατοικία έχει ασανσέρ;'],
    ]),
    L('Problems at home', [
      ['θέρμανση', 'heating'],
      ['κλιματιστικό', 'air conditioner / air conditioning', 'air conditioner', 'air conditioning'],
      ['διαρροή', 'leak'],
      ['υγρασία', 'damp / humidity', 'damp', 'humidity'],
      ['γείτονας', 'neighbour', 'neighbor'],
      ['θόρυβος', 'noise'],
      ['επισκευάζω', '(I) repair', 'I repair', 'I fix'],
    ], [
      ['Η θέρμανση δεν δουλεύει από χθες.', 'The heating has not worked since yesterday.', 'The heating has not been working since yesterday.'],
      ['Το καλοκαίρι δεν μπορούμε να ζήσουμε χωρίς κλιματιστικό.', 'In summer we cannot live without air conditioning.', 'In the summer we cannot live without air conditioning.', 'In summer we cannot live without an air conditioner.', 'We cannot live without air conditioning in summer.'],
      ['Υπάρχει διαρροή στο μπάνιο.', 'There is a leak in the bathroom.'],
      ['Οι τοίχοι έχουν υγρασία.', 'The walls are damp.', 'The walls have damp.', 'There is damp on the walls.'],
      ['Ο γείτονας κάνει πολύ θόρυβο τη νύχτα.', 'The neighbour makes a lot of noise at night.', 'The neighbor makes a lot of noise at night.', 'Our neighbour makes a lot of noise at night.'],
      ['Ποιος θα επισκευάσει τη ζημιά;', 'Who will repair the damage?', 'Who is going to repair the damage?', 'Who will fix the damage?'],
    ]),
    L('Moving house', [
      ['κούτα', 'cardboard box', 'box', 'cardboard box'],
      ['έπιπλα', 'furniture'],
      ['μετακόμιση', 'move (house) / moving', 'move', 'moving', 'house move'],
      ['ντουλάπα', 'wardrobe / closet', 'wardrobe', 'closet'],
      ['καναπές', 'sofa / couch', 'sofa', 'couch'],
      ['μαζεύω', '(I) gather / pack up / tidy', 'I gather', 'I pack', 'I collect'],
      ['άδειος', 'empty'],
    ], [
      ['Η μετακόμιση είναι το Σάββατο.', 'The move is on Saturday.', 'We are moving on Saturday.', 'Moving day is Saturday.'],
      ['Χρειαζόμαστε περισσότερες κούτες για τα βιβλία.', 'We need more boxes for the books.'],
      ['Ο καναπές δεν χωράει στην πόρτα.', 'The sofa does not fit through the door.', 'The couch does not fit through the door.'],
      ['Πουλάμε τα παλιά έπιπλα.', 'We are selling the old furniture.', 'We sell the old furniture.'],
      ['Μάζεψες τα ρούχα σου από την ντουλάπα;', 'Have you packed your clothes from the wardrobe?', 'Did you pack your clothes from the wardrobe?', 'Did you take your clothes out of the wardrobe?', 'Have you taken your clothes out of the wardrobe?'],
      ['Το καινούργιο σπίτι είναι ακόμα άδειο.', 'The new house is still empty.'],
    ]),
  ], { title: 'Το καινούργιο διαμέρισμα', lines: [
    ['Ιδιοκτήτρια', 'Αυτό είναι το σαλόνι. Έχει πολύ φως.', 'This is the living room. It gets a lot of light.'],
    ['Πέτρος', 'Ωραίο. Και η θέρμανση;', 'Nice. And the heating?'],
    ['Ιδιοκτήτρια', 'Έχει καλοριφέρ και κλιματιστικό στο υπνοδωμάτιο.', 'There are radiators, and an air conditioner in the bedroom.'],
    ['Πέτρος', 'Πόσο είναι το ενοίκιο;', 'How much is the rent?'],
    ['Ιδιοκτήτρια', 'Πεντακόσια, μαζί με τα κοινόχρηστα.', 'Five hundred, including the building charges.'],
    ['Πέτρος', 'Μπορώ να μετακομίσω την επόμενη εβδομάδα;', 'Can I move in next week?'],
  ], q: [['What does the living room have a lot of?', ['Light', 'Furniture', 'Noise']], ['How much is the rent?', ['Five hundred euros', 'Four hundred euros', 'Six hundred euros']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>I have done: the perfect</h3>
    <p><b>έχω</b> + the short verb form ending in <b>-ει</b>: <b>έχω διαβάσει</b> = I have read, <b>έχει περάσει</b> = she has passed. It never changes: only <b>έχω</b> does.</p>
    <h3>Verb + να</h3>
    <p>Greek has no infinitive. Where English says “to do”, Greek says “that I do”: <b>προσπαθώ να μιλάω</b> = I try to speak, <b>θέλει να σπουδάσει</b> = she wants to study.</p>
    <h3>School words</h3>
    <p><b>δίνω εξετάσεις</b> = I take exams, <b>περνάω</b> = I pass, <b>κόβομαι</b> = I fail (informal). <b>οι πανελλήνιες</b> are the national university entrance exams.</p>`, [
    L('Exams', [
      ['διαγώνισμα', 'test (at school)', 'test', 'quiz'],
      ['βαθμός', 'grade / mark / degree', 'grade', 'mark'],
      ['περνάω', '(I) pass / spend (time)', 'I pass', 'I spend'],
      ['αποτυγχάνω', '(I) fail', 'I fail'],
      ['μελετάω', '(I) study (for)', 'I study'],
      ['δίνω', '(I) give', 'I give'],
      ['επιτυχία', 'success'],
    ], [
      ['Αύριο γράφουμε διαγώνισμα στα μαθηματικά.', 'Tomorrow we have a maths test.', 'Tomorrow we have a math test.', 'We have a maths test tomorrow.', 'We are taking a maths test tomorrow.'],
      ['Πήρα καλό βαθμό στα αγγλικά.', 'I got a good mark in English.', 'I got a good grade in English.'],
      ['Πέρασα όλα τα μαθήματα!', 'I passed all my courses!', 'I passed all the courses!', 'I passed all my subjects!', 'I passed all the subjects!'],
      ['Φέτος δίνει πανελλήνιες εξετάσεις.', 'This year she is taking the national exams.', 'This year he is taking the national exams.', 'She is taking the national exams this year.', 'He is taking the national exams this year.'],
      ['Μελετάω κάθε βράδυ στη βιβλιοθήκη.', 'I study every evening in the library.', 'I study at the library every evening.', 'I study in the library every night.'],
      ['Καλή επιτυχία!', 'Good luck!', 'Best of luck!', 'Every success!'],
      ['Φοβόταν ότι θα αποτύχει.', 'He was afraid he would fail.', 'She was afraid she would fail.', 'He was afraid that he would fail.', 'She was afraid that she would fail.'],
    ]),
    L('University and courses', [
      ['πανεπιστήμιο', 'university'],
      ['σχολή', 'faculty / school (of a university)', 'faculty', 'school'],
      ['πτυχίο', 'degree (diploma)', 'degree'],
      ['σεμινάριο', 'course / seminar', 'course', 'seminar', 'class'],
      ['καθηγητής', 'teacher (secondary) / professor', 'teacher', 'professor'],
      ['γράφομαι', '(I) enrol / sign up', 'I enrol', 'I enroll', 'I sign up', 'I register'],
      ['υποτροφία', 'scholarship'],
    ], [
      ['Σπουδάζω ιατρική στο πανεπιστήμιο της Αθήνας.', 'I study medicine at the University of Athens.', 'I am studying medicine at the University of Athens.'],
      ['Πήρε το πτυχίο του πέρσι.', 'He got his degree last year.', 'He graduated last year.', 'He received his degree last year.'],
      ['Γράφτηκα σε ένα σεμινάριο φωτογραφίας.', 'I signed up for a photography course.', 'I enrolled in a photography course.', 'I enrolled on a photography course.', 'I registered for a photography course.'],
      ['Ο καθηγητής μας εξηγεί πολύ καλά.', 'Our teacher explains very well.', 'Our professor explains very well.', 'Our teacher explains things very well.'],
      ['Κέρδισε υποτροφία για το εξωτερικό.', 'She won a scholarship to study abroad.', 'He won a scholarship to study abroad.', 'She won a scholarship abroad.', 'He won a scholarship abroad.'],
      ['Σε ποια σχολή είσαι;', 'Which faculty are you in?', 'Which school are you in?', 'What school are you at?', 'What faculty are you in?'],
    ]),
    L('Learning a language', [
      ['λέξη', 'word'],
      ['γραμματική', 'grammar'],
      ['προφορά', 'pronunciation / accent', 'pronunciation', 'accent'],
      ['ρήμα', 'verb'],
      ['λεξικό', 'dictionary'],
      ['εξασκούμαι', '(I) practise', 'I practise', 'I practice'],
      ['προσπαθώ', '(I) try', 'I try'],
    ], [
      ['Δεν ξέρω αυτή τη λέξη.', 'I do not know this word.', 'I do not know that word.'],
      ['Η ελληνική γραμματική είναι δύσκολη, αλλά λογική.', 'Greek grammar is difficult, but logical.', 'Greek grammar is difficult but logical.', 'Greek grammar is hard but logical.', 'Greek grammar is hard, but logical.'],
      ['Έχεις πολύ καλή προφορά!', 'You have a very good accent!', 'You have very good pronunciation!', 'Your pronunciation is very good!'],
      ['Τα ρήματα είναι το πιο δύσκολο κομμάτι.', 'Verbs are the hardest part.', 'The verbs are the hardest part.', 'Verbs are the most difficult part.'],
      ['Ψάξε τη λέξη στο λεξικό.', 'Look the word up in the dictionary.', 'Look up the word in the dictionary.'],
      ['Εξασκούμαι κάθε μέρα με έναν φίλο από την Κρήτη.', 'I practise every day with a friend from Crete.', 'I practice every day with a friend from Crete.'],
      ['Προσπαθώ να μιλάω μόνο ελληνικά στο σπίτι.', 'I try to speak only Greek at home.', 'I am trying to speak only Greek at home.'],
    ]),
  ], { title: 'Η πρώτη μέρα στο μάθημα', lines: [
    ['Δασκάλα', 'Καλώς ήρθατε! Γιατί μαθαίνετε ελληνικά;', 'Welcome! Why are you learning Greek?'],
    ['Τομ', 'Η γυναίκα μου είναι από τη Ρόδο.', 'My wife is from Rhodes.'],
    ['Λίζα', 'Εγώ θέλω να διαβάζω αρχαία κείμενα.', 'I want to read ancient texts.'],
    ['Δασκάλα', 'Ωραία! Ποιο είναι το πιο δύσκολο για εσάς;', 'Great! What is the hardest thing for you?'],
    ['Τομ', 'Η προφορά. Δεν μπορώ να πω «ευχαριστώ» σωστά.', 'The pronunciation. I cannot say “thank you” properly.'],
    ['Δασκάλα', 'Μην ανησυχείτε, όλοι στην αρχή το ίδιο λένε!', 'Do not worry, everyone says the same at the beginning!'],
  ], q: [['Why is Tom learning Greek?', ['His wife is from Rhodes', 'He wants to read ancient texts', 'He needs it for work']], ['What does Tom find hardest?', ['Pronunciation', 'Grammar', 'Verbs']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>Polite but firm</h3>
    <p><b>Θα ήθελα να μιλήσω με τον υπεύθυνο</b> = I would like to speak to the person in charge. <b>Αυτό είναι απαράδεκτο</b> = This is unacceptable.</p>
    <h3>Whose fault?</h3>
    <p><b>φταίω</b> = I am to blame. <b>Δεν φταίω εγώ</b> = It is not my fault. <b>Ποιος φταίει;</b> = Whose fault is it?</p>
    <h3>Passive past: έγινε, στάλθηκε</h3>
    <p>Passive verbs have a past in <b>-θηκα</b>: <b>η παραγγελία στάλθηκε</b> = the order was sent, <b>η πληρωμή έγινε</b> = the payment was made (from <b>γίνομαι</b>).</p>`, [
    L('Returns', [
      ['επιστρέφω', '(I) return / give back', 'I return', 'I give back', 'I come back'],
      ['απόδειξη', 'receipt / proof', 'receipt', 'proof'],
      ['αλλαγή', 'exchange / change', 'exchange', 'change'],
      ['ελαττωματικός', 'faulty / defective', 'faulty', 'defective'],
      ['εγγύηση', 'guarantee / warranty', 'guarantee', 'warranty'],
      ['επιστροφή χρημάτων', 'refund'],
    ], [
      ['Θέλω να επιστρέψω αυτό το παντελόνι.', 'I want to return these trousers.', 'I would like to return these trousers.', 'I want to return these pants.'],
      ['Έχετε την απόδειξη;', 'Do you have the receipt?', 'Have you got the receipt?'],
      ['Μπορώ να κάνω αλλαγή με ένα μικρότερο νούμερο;', 'Can I exchange it for a smaller size?', 'Can I change it for a smaller size?', 'Can I swap it for a smaller size?'],
      ['Ο φορτιστής είναι ελαττωματικός.', 'The charger is faulty.', 'The charger is defective.'],
      ['Η συσκευή έχει εγγύηση δύο χρόνια.', 'The appliance has a two-year guarantee.', 'The appliance has a two-year warranty.', 'The device has a two-year warranty.', 'The device has a two-year guarantee.'],
      ['Θα ήθελα επιστροφή χρημάτων.', 'I would like a refund.', 'I would like my money back.'],
    ]),
    L('Making a complaint', [
      ['παράπονο', 'complaint'],
      ['υπεύθυνος', 'person in charge / responsible', 'person in charge', 'manager', 'responsible'],
      ['εξυπηρέτηση', 'service (to customers)', 'service', 'customer service'],
      ['απαράδεκτος', 'unacceptable'],
      ['φταίω', '(I) am to blame', 'I am to blame', 'it is my fault'],
      ['διορθώνω', '(I) correct / fix', 'I correct', 'I fix'],
      ['ζητάω', '(I) ask for', 'I ask for', 'I request'],
    ], [
      ['Θα ήθελα να μιλήσω με τον υπεύθυνο.', 'I would like to speak to the manager.', 'I would like to speak to the person in charge.', 'I would like to talk to the manager.', 'I would like to speak with the manager.'],
      ['Η εξυπηρέτηση ήταν απαράδεκτη.', 'The service was unacceptable.'],
      ['Έχω ένα παράπονο για το δωμάτιο.', 'I have a complaint about the room.'],
      ['Δεν φταίω εγώ, φταίει το σύστημα.', "It is not my fault, it is the system's fault.", 'It is not my fault, the system is to blame.', 'I am not to blame, the system is.'],
      ['Ζητάμε συγγνώμη για την ταλαιπωρία.', 'We apologise for the inconvenience.', 'We apologize for the inconvenience.', 'We are sorry for the inconvenience.'],
      ['Θα διορθώσουμε το λάθος αμέσως.', 'We will correct the mistake immediately.', 'We will fix the mistake right away.', 'We will correct the error immediately.', 'We will fix the mistake immediately.'],
    ]),
    L('Shopping online', [
      ['παραγγελία', 'order'],
      ['παράδοση', 'delivery / tradition', 'delivery', 'tradition'],
      ['κατάστημα', 'store (formal) / shop', 'store', 'shop'],
      ['πληρωμή', 'payment'],
      ['μεταφορικά', 'shipping (costs)', 'shipping', 'delivery charges', 'shipping costs'],
      ['κούριερ', 'courier'],
    ], [
      ['Έκανα μια παραγγελία από ένα ηλεκτρονικό κατάστημα.', 'I placed an order from an online shop.', 'I placed an order with an online store.', 'I made an order from an online store.', 'I ordered from an online shop.'],
      ['Η παράδοση γίνεται σε τρεις με πέντε μέρες.', 'Delivery takes three to five days.', 'Delivery is in three to five days.'],
      ['Τα μεταφορικά είναι δωρεάν για παραγγελίες πάνω από πενήντα ευρώ.', 'Shipping is free for orders over fifty euros.', 'Delivery is free for orders over fifty euros.', 'Shipping is free on orders over fifty euros.'],
      ['Ο κούριερ ήρθε, αλλά εγώ δεν ήμουν σπίτι.', 'The courier came, but I was not at home.', 'The courier came but I was not home.', 'The courier came, but I was not home.'],
      ['Η πληρωμή έγινε με κάρτα.', 'The payment was made by card.', 'Payment was made by card.', 'Payment was by card.'],
      ['Το πακέτο δεν έφτασε ποτέ.', 'The package never arrived.', 'The parcel never arrived.'],
    ]),
  ], { title: 'Λάθος παραγγελία', lines: [
    ['Υπάλληλος', 'Εξυπηρέτηση πελατών, καλημέρα σας.', 'Customer service, good morning.'],
    ['Μαρία', 'Καλημέρα. Παρήγγειλα ένα μπλε πουλόβερ και ήρθε ένα κόκκινο.', 'Good morning. I ordered a blue sweater and a red one came.'],
    ['Υπάλληλος', 'Λυπάμαι πολύ. Μου λέτε τον αριθμό της παραγγελίας;', 'I am very sorry. Can you tell me the order number?'],
    ['Μαρία', 'Τρία, τέσσερα, επτά, ένα.', 'Three, four, seven, one.'],
    ['Υπάλληλος', 'Το λάθος είναι δικό μας. Θα σας στείλουμε το σωστό χωρίς μεταφορικά.', 'The mistake is ours. We will send you the right one with no shipping charge.'],
    ['Μαρία', 'Ευχαριστώ. Και το κόκκινο θα το επιστρέψω με τον κούριερ.', 'Thank you. And I will send the red one back with the courier.'],
  ], q: [['What colour did Maria order?', ['Blue', 'Red', 'Black']], ['Whose mistake was it?', ["The shop's", "Maria's", "The courier's"]]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Each other</h3>
    <p>Verbs in <b>-ιέμαι, -ιόμαστε</b> often mean “each other”: <b>αγαπιόμαστε</b> = we love each other, <b>τσακωνόμαστε</b> = we argue, <b>βλεπόμαστε</b> = we see each other, <b>τα λέμε</b> = see you.</p>
    <h3>Would: θα + past</h3>
    <p><b>θα</b> with the imperfect softens a reply: <b>Θα ερχόμουν ευχαρίστως, αλλά…</b> = I would gladly come, but…</p>
    <h3>Sorry</h3>
    <p><b>συγγνώμη</b> = sorry, excuse me. <b>λυπάμαι</b> = I am sorry (I regret). <b>Με συγχωρείς;</b> = Will you forgive me?</p>`, [
    L('Invitations', [
      ['πρόσκληση', 'invitation'],
      ['καλώ', '(I) invite / call', 'I invite', 'I call'],
      ['δέχομαι', '(I) accept', 'I accept'],
      ['αρνούμαι', '(I) refuse', 'I refuse', 'I decline'],
      ['δυστυχώς', 'unfortunately'],
      ['ευχαρίστως', 'gladly / with pleasure', 'gladly', 'with pleasure'],
      ['απασχολημένος', 'busy'],
    ], [
      ['Σε καλώ στο πάρτι μου την Παρασκευή.', 'I am inviting you to my party on Friday.', 'I invite you to my party on Friday.'],
      ['Ευχαριστώ για την πρόσκληση!', 'Thank you for the invitation!', 'Thanks for the invitation!'],
      ['Θα ερχόμουν ευχαρίστως, αλλά είμαι απασχολημένος.', 'I would gladly come, but I am busy.', 'I would love to come, but I am busy.', 'I would come with pleasure, but I am busy.', '~Θα ερχόμουν ευχαρίστως, αλλά είμαι απασχολημένη.'],
      ['Δυστυχώς δεν μπορώ να έρθω.', 'Unfortunately I cannot come.', 'Unfortunately, I cannot come.'],
      ['Δέχτηκε την πρόταση αμέσως.', 'She accepted the proposal immediately.', 'He accepted the proposal immediately.', 'She accepted the offer immediately.', 'He accepted the offer straight away.'],
      ['Γιατί αρνείσαι να έρθεις;', 'Why do you refuse to come?', 'Why are you refusing to come?'],
    ]),
    L('Arguments and apologies', [
      ['τσακώνομαι', '(I) argue / quarrel', 'I argue', 'I quarrel', 'I fight'],
      ['καβγάς', 'fight / row', 'fight', 'row', 'quarrel', 'argument'],
      ['συγχωρώ', '(I) forgive', 'I forgive'],
      ['ζηλεύω', '(I) am jealous', 'I am jealous', 'I envy'],
      ['θυμώνω', '(I) get angry', 'I get angry'],
      ['λυπάμαι', '(I) am sorry', 'I am sorry', 'I regret'],
    ], [
      ['Τσακωθήκαμε για χαζά πράγματα.', 'We argued about silly things.', 'We had a fight about silly things.', 'We quarrelled about silly things.', 'We fought about stupid things.'],
      ['Λυπάμαι πολύ για χθες.', 'I am very sorry about yesterday.', 'I am really sorry about yesterday.', 'I am so sorry about yesterday.'],
      ['Με συγχωρείς;', 'Do you forgive me?', 'Will you forgive me?', 'Can you forgive me?'],
      ['Μη θυμώνεις, ήταν αστείο.', 'Do not get angry, it was a joke.', 'Do not be angry, it was a joke.'],
      ['Ζηλεύει όταν μιλάω με άλλους.', 'He gets jealous when I talk to others.', 'She gets jealous when I talk to others.', 'He gets jealous when I talk to other people.', 'She gets jealous when I talk to other people.'],
      ['Ο καβγάς τους κράτησε όλο το βράδυ.', 'Their row lasted all evening.', 'Their fight lasted all evening.', 'Their argument lasted all evening.', 'Their fight lasted the whole evening.'],
    ]),
    L('Love', [
      ['ερωτευμένος', 'in love'],
      ['αγαπάω', '(I) love', 'I love'],
      ['σχέση', 'relationship'],
      ['φιλί', 'kiss'],
      ['χωρίζω', '(I) separate / break up', 'I break up', 'I separate', 'I split up'],
      ['εμπιστεύομαι', '(I) trust', 'I trust'],
      ['ζευγάρι', 'couple / pair', 'couple', 'pair'],
    ], [
      ['Είναι ερωτευμένοι σαν δύο έφηβοι.', 'They are in love like two teenagers.'],
      ['Σε αγαπάω πολύ.', 'I love you very much.', 'I love you so much.', 'I love you a lot.', '~Σε αγαπώ πολύ.'],
      ['Είμαστε σε σχέση εδώ και τρία χρόνια.', 'We have been in a relationship for three years.', 'We have been together for three years.'],
      ['Του έδωσε ένα φιλί στο μάγουλο.', 'She gave him a kiss on the cheek.', 'She kissed him on the cheek.'],
      ['Χώρισαν μετά από δέκα χρόνια.', 'They split up after ten years.', 'They broke up after ten years.', 'They separated after ten years.'],
      ['Σε εμπιστεύομαι απόλυτα.', 'I trust you completely.', 'I trust you absolutely.', 'I trust you totally.'],
      ['Είναι ένα πολύ ωραίο ζευγάρι.', 'They are a very nice couple.', 'They make a very nice couple.', 'They are a lovely couple.'],
    ]),
  ], { title: 'Η συγγνώμη', lines: [
    ['Νίκος', 'Ελένη, μπορούμε να μιλήσουμε;', 'Eleni, can we talk?'],
    ['Ελένη', 'Τι θέλεις; Είμαι ακόμα θυμωμένη.', 'What do you want? I am still angry.'],
    ['Νίκος', 'Ξέρω. Ξέχασα τα γενέθλιά σου και λυπάμαι πολύ.', 'I know. I forgot your birthday and I am very sorry.'],
    ['Ελένη', 'Όλοι τα θυμήθηκαν, εκτός από σένα!', 'Everyone remembered it except you!'],
    ['Νίκος', 'Γι\' αυτό έκλεισα τραπέζι στο αγαπημένο σου εστιατόριο απόψε.', 'That is why I have booked a table at your favourite restaurant tonight.'],
    ['Ελένη', 'Καλά… σε συγχωρώ. Αλλά μόνο αυτή τη φορά!', 'All right… I forgive you. But only this time!'],
  ], q: [['What did Nikos forget?', ["Eleni's birthday", 'Their anniversary', 'A dinner']], ['Where are they going tonight?', ['To her favourite restaurant', 'To the cinema', 'To a party']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>Of the: the genitive plural</h3>
    <p>All genders end in <b>-ων</b> in the genitive plural, and “of the” is <b>των</b>: <b>η ποίηση των Ελλήνων</b>, <b>το σπίτι των ζώων</b>.</p>
    <h3>This film: αυτός + article</h3>
    <p>“This” changes for case too: <b>ο σκηνοθέτης αυτής της ταινίας</b> = the director of this film, <b>αυτόν τον πίνακα</b> = this painting (object).</p>
    <h3>It reminds me</h3>
    <p><b>μου θυμίζει</b> = it reminds me of: <b>Αυτό το τραγούδι μου θυμίζει το καλοκαίρι.</b></p>`, [
    L('Theatre and cinema', [
      ['θέατρο', 'theatre', 'theater'],
      ['παράσταση', 'performance / show', 'performance', 'show', 'play'],
      ['ηθοποιός', 'actor / actress', 'actor', 'actress'],
      ['σκηνοθέτης', 'director (film or theatre)', 'director'],
      ['θεατές', 'audience / spectators', 'audience', 'spectators', 'viewers'],
      ['χειροκροτώ', '(I) applaud / clap', 'I applaud', 'I clap'],
      ['υπότιτλοι', 'subtitles'],
    ], [
      ['Πάμε θέατρο το Σάββατο;', 'Shall we go to the theatre on Saturday?', 'Shall we go to the theater on Saturday?'],
      ['Η παράσταση αρχίζει στις εννιά.', 'The performance starts at nine.', 'The show starts at nine.', 'The play starts at nine.'],
      ['Ο ηθοποιός που παίζει τον Οιδίποδα είναι εξαιρετικός.', 'The actor who plays Oedipus is excellent.', 'The actor playing Oedipus is excellent.'],
      ['Οι θεατές χειροκρότησαν για δέκα λεπτά.', 'The audience applauded for ten minutes.', 'The audience clapped for ten minutes.', 'The spectators applauded for ten minutes.'],
      ['Είδα την ταινία με αγγλικούς υπότιτλους.', 'I saw the film with English subtitles.', 'I watched the film with English subtitles.', 'I watched the movie with English subtitles.', 'I saw the movie with English subtitles.'],
      ['Ποιος είναι ο σκηνοθέτης αυτής της ταινίας;', 'Who is the director of this film?', 'Who directed this film?', 'Who is the director of this movie?', 'Who directed this movie?'],
    ]),
    L('Books', [
      ['συγγραφέας', 'writer / author', 'writer', 'author'],
      ['μυθιστόρημα', 'novel'],
      ['ποίηση', 'poetry'],
      ['ήρωας', 'hero'],
      ['βιβλιοπωλείο', 'bookshop / bookstore', 'bookshop', 'bookstore'],
      ['κεφάλαιο', 'chapter / capital (money)', 'chapter', 'capital'],
      ['τέλος', 'end / ending', 'end', 'ending'],
    ], [
      ['Ο Καζαντζάκης είναι ο πιο γνωστός Έλληνας συγγραφέας.', 'Kazantzakis is the best-known Greek writer.', 'Kazantzakis is the best-known Greek author.', 'Kazantzakis is the most famous Greek writer.', 'Kazantzakis is the most famous Greek author.'],
      ['Διαβάζω ένα μυθιστόρημα για τον πόλεμο.', 'I am reading a novel about the war.', 'I am reading a novel about war.'],
      ['Της αρέσει πολύ η ποίηση του Καβάφη.', "She really likes Cavafy's poetry.", 'She really likes the poetry of Cavafy.', "She loves Cavafy's poetry.", "She likes Cavafy's poetry a lot."],
      ['Ο ήρωας του βιβλίου είναι ένας γέρος ψαράς.', 'The hero of the book is an old fisherman.', "The book's hero is an old fisherman."],
      ['Αγόρασα δύο βιβλία στο βιβλιοπωλείο.', 'I bought two books at the bookshop.', 'I bought two books at the bookstore.'],
      ['Μη μου πεις το τέλος!', 'Do not tell me the ending!', 'Do not tell me the end!'],
      ['Έχω διαβάσει μόνο το πρώτο κεφάλαιο.', 'I have only read the first chapter.', 'I have read only the first chapter.'],
    ]),
    L('Music and exhibitions', [
      ['συναυλία', 'concert'],
      ['τραγουδιστής', 'singer'],
      ['τραγούδι', 'song'],
      ['έκθεση', 'exhibition / essay / report', 'exhibition', 'essay'],
      ['πίνακας', 'painting / board / table (chart)', 'painting', 'picture'],
      ['ζωγράφος', 'painter (artist)', 'painter'],
    ], [
      ['Χθες πήγαμε σε μια συναυλία στο Ηρώδειο.', 'Yesterday we went to a concert at the Herodeion.', 'We went to a concert at the Herodeion yesterday.', 'Yesterday we went to a concert at the Odeon of Herodes Atticus.'],
      ['Αυτό το τραγούδι μου θυμίζει το καλοκαίρι.', 'This song reminds me of summer.', 'This song reminds me of the summer.'],
      ['Η τραγουδίστρια έχει υπέροχη φωνή.', 'The singer has a wonderful voice.', 'The singer has a beautiful voice.'],
      ['Η έκθεση είναι ανοιχτή μέχρι το τέλος του μήνα.', 'The exhibition is open until the end of the month.', 'The exhibition is open till the end of the month.'],
      ['Ποιος ζωγράφος έκανε αυτόν τον πίνακα;', 'Which painter made this painting?', 'Who painted this painting?', 'Who painted this picture?', 'Which painter painted this picture?'],
      ['Ο τραγουδιστής ξέχασε τα λόγια!', 'The singer forgot the words!', 'The singer forgot the lyrics!'],
    ]),
  ], { title: 'Στην έκθεση', lines: [
    ['Άννα', 'Σου αρέσει αυτός ο πίνακας;', 'Do you like this painting?'],
    ['Κώστας', 'Δεν ξέρω. Τι δείχνει;', 'I do not know. What does it show?'],
    ['Άννα', 'Γράφει ότι είναι μια γυναίκα στη θάλασσα.', 'It says it is a woman at the sea.'],
    ['Κώστας', 'Εγώ βλέπω μόνο μπλε και κίτρινο.', 'I only see blue and yellow.'],
    ['Άννα', 'Αυτή είναι η μοντέρνα τέχνη! Ο καθένας βλέπει κάτι διαφορετικό.', 'That is modern art! Everyone sees something different.'],
    ['Κώστας', 'Τότε εγώ βλέπω ένα αυγό με τηγανητές πατάτες.', 'Then I see an egg with chips.'],
  ], q: [['What is the painting supposed to show?', ['A woman at the sea', 'An egg with chips', 'A boat']], ['What colours does Kostas see?', ['Blue and yellow', 'Red and black', 'Green and white']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>Forbidden and allowed</h3>
    <p><b>απαγορεύεται</b> = it is forbidden, <b>επιτρέπεται</b> = it is allowed. With a plural noun the verb is plural: <b>απαγορεύονται τα σκυλιά</b>, <b>επιτρέπονται τα σκυλιά;</b></p>
    <h3>Those who: όσοι</h3>
    <p><b>όσοι</b> = (all) those who: <b>σε όσους το χρειάζονται</b> = to those who need it.</p>
    <h3>Passive present: -εται</h3>
    <p>Many notices use the passive: <b>ενοικιάζεται</b> = for rent, <b>πωλείται</b> = for sale, <b>κλείνεται</b> = is closed. The thing is the subject.</p>`, [
    L('Volunteering', [
      ['εθελοντής', 'volunteer'],
      ['βοηθάω', '(I) help', 'I help'],
      ['οργάνωση', 'organisation', 'organization'],
      ['δωρεά', 'donation'],
      ['ανάγκη', 'need'],
      ['προσφέρω', '(I) offer', 'I offer'],
      ['συμμετέχω', '(I) take part / participate', 'I take part', 'I participate', 'I join in'],
    ], [
      ['Είμαι εθελοντής σε μια περιβαλλοντική οργάνωση.', 'I am a volunteer in an environmental organisation.', 'I volunteer for an environmental organisation.', 'I am a volunteer at an environmental organization.', 'I volunteer for an environmental organization.', '~Είμαι εθελόντρια σε μια περιβαλλοντική οργάνωση.'],
      ['Βοηθάμε τους ηλικιωμένους της γειτονιάς.', 'We help the elderly people of the neighbourhood.', 'We help the elderly in the neighbourhood.', 'We help the old people in the neighbourhood.'],
      ['Κάναμε μια δωρεά στο νοσοκομείο.', 'We made a donation to the hospital.', 'We gave a donation to the hospital.'],
      ['Υπάρχει μεγάλη ανάγκη για τρόφιμα και ρούχα.', 'There is a great need for food and clothes.', 'There is a big need for food and clothing.', 'There is a great need for food and clothing.'],
      ['Θέλεις να συμμετέχεις στον καθαρισμό της παραλίας;', 'Do you want to take part in the beach clean-up?', 'Would you like to take part in cleaning the beach?', 'Do you want to join the beach clean-up?', 'Do you want to take part in cleaning the beach?'],
      ['Η ταβέρνα προσφέρει δωρεάν φαγητό σε όσους το χρειάζονται.', 'The taverna offers free food to those who need it.', 'The taverna gives free food to anyone who needs it.', 'The taverna offers free food to anyone who needs it.'],
    ]),
    L('Your town', [
      ['δήμος', 'municipality / town council', 'municipality', 'council', 'town council'],
      ['δήμαρχος', 'mayor'],
      ['κάτοικος', 'resident / inhabitant', 'resident', 'inhabitant'],
      ['πάρκο', 'park'],
      ['πεζοδρόμιο', 'pavement / sidewalk', 'pavement', 'sidewalk'],
      ['φανάρι', 'traffic light / lantern', 'traffic light', 'traffic lights', 'lantern'],
      ['πάρκινγκ', 'car park / parking', 'car park', 'parking', 'parking lot'],
    ], [
      ['Ο δήμος έφτιαξε ένα καινούργιο πάρκο.', 'The council built a new park.', 'The town council built a new park.', 'The municipality built a new park.', 'The municipality made a new park.'],
      ['Ο δήμαρχος θα μιλήσει στους κατοίκους απόψε.', 'The mayor will speak to the residents tonight.', 'The mayor will talk to the residents tonight.', 'The mayor will speak to the residents this evening.'],
      ['Τα αυτοκίνητα παρκάρουν πάνω στο πεζοδρόμιο.', 'Cars park on the pavement.', 'The cars park on the pavement.', 'Cars park on the sidewalk.', 'The cars park on the sidewalk.'],
      ['Στρίψε δεξιά στο δεύτερο φανάρι.', 'Turn right at the second traffic light.', 'Turn right at the second traffic lights.', 'Turn right at the second set of lights.'],
      ['Δεν υπάρχει πάρκινγκ στο κέντρο.', 'There is no car park in the centre.', 'There is no parking in the centre.', 'There is no parking in the center.', 'There is no parking lot downtown.'],
      ['Οι κάτοικοι του νησιού είναι πολύ φιλόξενοι.', 'The inhabitants of the island are very hospitable.', "The island's residents are very hospitable.", 'The people of the island are very hospitable.', 'The residents of the island are very hospitable.'],
    ]),
    L('Rules', [
      ['κανόνας', 'rule'],
      ['απαγορεύεται', '(it) is forbidden', 'it is forbidden', 'it is not allowed', 'it is prohibited'],
      ['επιτρέπεται', '(it) is allowed', 'it is allowed', 'it is permitted'],
      ['πρόστιμο', 'fine (penalty)', 'fine', 'penalty'],
      ['νόμος', 'law'],
      ['υποχρεωτικός', 'compulsory / obligatory', 'compulsory', 'obligatory', 'mandatory'],
      ['άδεια', 'permission / licence / leave', 'permission', 'licence', 'license', 'permit', 'leave'],
    ], [
      ['Απαγορεύεται το κάπνισμα σε όλους τους κλειστούς χώρους.', 'Smoking is forbidden in all indoor spaces.', 'Smoking is banned in all indoor spaces.', 'Smoking is prohibited in all indoor spaces.', 'Smoking is forbidden in all enclosed spaces.'],
      ['Επιτρέπονται τα σκυλιά στην παραλία;', 'Are dogs allowed on the beach?', 'Are dogs permitted on the beach?'],
      ['Πλήρωσε πρόστιμο επειδή πάρκαρε σε λάθος θέση.', 'He paid a fine because he parked in the wrong place.', 'She paid a fine because she parked in the wrong place.', 'He paid a fine because he parked in the wrong spot.', 'She paid a fine because she parked in the wrong spot.'],
      ['Το κράνος είναι υποχρεωτικό για τους μοτοσικλετιστές.', 'A helmet is compulsory for motorcyclists.', 'Helmets are compulsory for motorcyclists.', 'Helmets are mandatory for motorcyclists.', 'The helmet is compulsory for motorcyclists.'],
      ['Ο νόμος είναι ίδιος για όλους.', 'The law is the same for everyone.', 'The law is the same for everybody.'],
      ['Χρειάζεσαι άδεια για να ψαρέψεις εδώ.', 'You need a permit to fish here.', 'You need a licence to fish here.', 'You need a license to fish here.', 'You need permission to fish here.'],
      ['Οι κανόνες ισχύουν για όλους.', 'The rules apply to everyone.', 'Rules apply to everyone.', 'The rules apply to everybody.'],
    ]),
  ], { title: 'Η συνέλευση της πολυκατοικίας', lines: [
    ['Διαχειριστής', 'Λοιπόν, πρώτο θέμα: τα σκουπίδια στην είσοδο.', 'So, first item: the rubbish at the entrance.'],
    ['Κυρία Λένα', 'Ο σκύλος του πέμπτου ορόφου τα σκορπίζει!', 'The dog from the fifth floor scatters it everywhere!'],
    ['Κύριος Άρης', 'Ο σκύλος μου δεν βγαίνει ποτέ μόνος του!', 'My dog never goes out on his own!'],
    ['Διαχειριστής', 'Ηρεμία, παρακαλώ. Δεύτερο θέμα: το ασανσέρ.', 'Calm down, please. Second item: the lift.'],
    ['Κυρία Λένα', 'Είναι χαλασμένο τρεις εβδομάδες και εγώ μένω στον έκτο!', 'It has been broken for three weeks and I live on the sixth floor!'],
    ['Διαχειριστής', 'Ο τεχνικός έρχεται αύριο. Τα κοινόχρηστα όμως πρέπει να πληρωθούν.', 'The technician is coming tomorrow. But the building charges must be paid.'],
  ], q: [['Whom does Mrs Lena blame for the rubbish?', ['The dog from the fifth floor', 'The building manager', 'The children']], ['How long has the lift been broken?', ['Three weeks', 'Three days', 'Three months']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>Hundreds and thousands</h3>
    <p>From 200 to 900 the hundreds agree like adjectives: <b>διακόσια ευρώ</b>, <b>διακόσιες σελίδες</b>, <b>τριακόσιοι άνθρωποι</b>. 1,000 is <b>χίλια</b>; 2,000 is <b>δύο χιλιάδες</b>.</p>
    <h3>Lend and borrow</h3>
    <p><b>δανείζω</b> = I lend, <b>δανείζομαι</b> = I borrow: the same verb, active and passive. <b>Μου δανείζεις;</b> = Will you lend me?</p>
    <h3>Percent</h3>
    <p><b>τοις εκατό</b> = percent: <b>πενήντα τοις εκατό</b> = fifty percent. <b>Έκπτωση</b> is a discount; <b>οι εκπτώσεις</b> are the sales.</p>`, [
    L('Saving', [
      ['αποταμιεύω', '(I) save (money)', 'I save'],
      ['ξοδεύω', '(I) spend (money)', 'I spend'],
      ['προϋπολογισμός', 'budget'],
      ['κουμπαράς', 'piggy bank', 'money box'],
      ['χρήματα', 'money (formal) / funds', 'funds'],
      ['οικονομίες', 'savings'],
    ], [
      ['Προσπαθώ να αποταμιεύω λίγα λεφτά κάθε μήνα.', 'I try to save a little money every month.', 'I try to save some money every month.', 'I am trying to save some money every month.'],
      ['Ξοδεύει όλο τον μισθό του σε ρούχα.', 'He spends his whole salary on clothes.', 'He spends all his salary on clothes.', 'He spends all of his salary on clothes.'],
      ['Έχουμε έναν μικρό προϋπολογισμό για τις διακοπές.', 'We have a small budget for the holidays.', 'We have a small budget for our holiday.', 'We have a small budget for the vacation.'],
      ['Το παιδί βάζει τα κέρματα στον κουμπαρά.', 'The child puts the coins in the piggy bank.', 'The child is putting the coins in the piggy bank.', 'The child puts the coins into the piggy bank.'],
      ['Τα χρήματα δεν φέρνουν την ευτυχία.', 'Money does not bring happiness.', 'Money does not buy happiness.', 'Money cannot buy happiness.'],
      ['Έχασαν όλες τους τις οικονομίες.', 'They lost all their savings.', 'They lost all of their savings.'],
    ]),
    L('Prices', [
      ['τιμή', 'price / honour', 'price', 'honour', 'honor'],
      ['έκπτωση', 'discount'],
      ['προσφορά', 'offer / special offer', 'offer', 'special offer', 'deal'],
      ['διακόσια', 'two hundred'],
      ['χίλια', 'a thousand / one thousand', 'a thousand', 'one thousand', 'thousand'],
      ['ακρίβεια', 'high prices / accuracy', 'high prices', 'cost of living', 'accuracy'],
      ['κοστίζω', '(I) cost', 'I cost', 'to cost'],
    ], [
      ['Η τιμή του πετρελαίου ανέβηκε πάλι.', 'The price of oil went up again.', 'The price of oil has gone up again.', 'The price of oil has risen again.', 'Oil prices have gone up again.'],
      ['Όλα τα ρούχα έχουν έκπτωση πενήντα τοις εκατό.', 'All the clothes are fifty percent off.', 'All the clothes have a fifty percent discount.', 'All clothes are fifty percent off.', 'All the clothes are half price.'],
      ['Το σούπερ μάρκετ έχει προσφορά στο λάδι.', 'The supermarket has a special offer on oil.', 'The supermarket has an offer on olive oil.', 'The supermarket has a special offer on olive oil.', 'Olive oil is on offer at the supermarket.'],
      ['Το κινητό κοστίζει διακόσια ευρώ.', 'The phone costs two hundred euros.', 'The mobile costs two hundred euros.', 'The mobile phone costs two hundred euros.'],
      ['Δώσαμε χίλια ευρώ για τα εισιτήρια.', 'We paid a thousand euros for the tickets.', 'We paid one thousand euros for the tickets.', 'We spent a thousand euros on the tickets.'],
      ['Η ακρίβεια είναι μεγάλο πρόβλημα για τις οικογένειες.', 'High prices are a big problem for families.', 'The cost of living is a big problem for families.', 'Rising prices are a big problem for families.'],
    ]),
    L('Lending', [
      ['δανείζω', '(I) lend', 'I lend'],
      ['δανείζομαι', '(I) borrow', 'I borrow'],
      ['χρωστάω', '(I) owe', 'I owe'],
      ['χρέος', 'debt'],
      ['τόκος', 'interest (on money)', 'interest'],
      ['πίσω', 'back / behind', 'back', 'behind'],
    ], [
      ['Μπορείς να μου δανείσεις είκοσι ευρώ;', 'Can you lend me twenty euros?', 'Could you lend me twenty euros?'],
      ['Δανείστηκα το αυτοκίνητο του αδερφού μου.', "I borrowed my brother's car."],
      ['Μου χρωστάς ακόμα δέκα ευρώ!', 'You still owe me ten euros!'],
      ['Η χώρα έχει μεγάλο χρέος.', 'The country has a big debt.', 'The country has a large debt.', 'The country has a lot of debt.', 'The country is heavily in debt.'],
      ['Ο τόκος του δανείου είναι πέντε τοις εκατό.', 'The interest on the loan is five percent.', 'The interest rate on the loan is five percent.', 'The loan interest is five percent.'],
      ['Θα σου τα δώσω πίσω την Παρασκευή.', 'I will give it back to you on Friday.', 'I will give them back to you on Friday.', 'I will pay you back on Friday.', 'I will give you the money back on Friday.'],
    ]),
  ], { title: 'Ο κουμπαράς', lines: [
    ['Γιάννης', 'Μπαμπά, μου δανείζεις δέκα ευρώ;', 'Dad, will you lend me ten euros?'],
    ['Μπαμπάς', 'Πάλι; Μου χρωστάς ήδη είκοσι!', 'Again? You already owe me twenty!'],
    ['Γιάννης', 'Το ξέρω, αλλά θέλω να αγοράσω ένα δώρο για τη μαμά.', 'I know, but I want to buy a present for Mum.'],
    ['Μπαμπάς', 'Και τα λεφτά στον κουμπαρά σου;', 'And the money in your piggy bank?'],
    ['Γιάννης', 'Τα ξόδεψα σε παγωτά.', 'I spent it on ice creams.'],
    ['Μπαμπάς', 'Εντάξει, πάρε τα. Αλλά από αύριο θα αποταμιεύεις!', 'All right, take it. But from tomorrow you are going to save!'],
  ], q: [['How much does Giannis already owe?', ['Twenty euros', 'Ten euros', 'Thirty euros']], ['What did he spend his savings on?', ['Ice creams', 'A present', 'Clothes']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>Would: θα + imperfect</h3>
    <p>The imperfect after <b>θα</b> means “would”: <b>θα ταξίδευα</b> = I would travel, <b>θα αγόραζα</b> = I would buy. <b>θα ήθελα</b> = I would like.</p>
    <h3>If: αν + imperfect</h3>
    <p>For something unlikely, both halves are in the past: <b>Αν κέρδιζα το λαχείο, θα ταξίδευα.</b> = If I won the lottery, I would travel.</p>
    <h3>I wish</h3>
    <p><b>Μακάρι να…</b> = If only…: <b>Μακάρι να ήσουν εδώ!</b> <b>Εύχομαι να…</b> = I hope / wish that…: <b>Σου εύχομαι καλή επιτυχία.</b></p>`, [
    L('Wishes', [
      ['όνειρο', 'dream'],
      ['ονειρεύομαι', '(I) dream', 'I dream'],
      ['μακάρι', 'if only / I wish', 'if only', 'I wish', 'hopefully'],
      ['εύχομαι', '(I) wish (someone something)', 'I wish'],
      ['ευχή', 'wish'],
      ['ευτυχισμένος', 'happy (content in life)', 'happy', 'content'],
    ], [
      ['Το όνειρό μου είναι να ανοίξω ένα μικρό καφέ.', 'My dream is to open a small café.', 'My dream is to open a little café.', 'My dream is to open a small cafe.'],
      ['Ονειρεύομαι ένα σπίτι δίπλα στη θάλασσα.', 'I dream of a house by the sea.', 'I dream about a house by the sea.', 'I dream of a house next to the sea.'],
      ['Μακάρι να ήσουν εδώ!', 'I wish you were here!', 'If only you were here!'],
      ['Σου εύχομαι καλή επιτυχία.', 'I wish you good luck.', 'I wish you every success.', 'I wish you success.'],
      ['Έκανε μια ευχή και έσβησε τα κεράκια.', 'She made a wish and blew out the candles.', 'He made a wish and blew out the candles.'],
      ['Θέλω απλώς να είμαι ευτυχισμένος.', 'I just want to be happy.', 'I simply want to be happy.', '~Θέλω απλώς να είμαι ευτυχισμένη.'],
    ]),
    L('Hopes and plans', [
      ['σκοπεύω', '(I) intend / plan', 'I intend', 'I plan'],
      ['ελπίδα', 'hope'],
      ['στόχος', 'goal / aim / target', 'goal', 'aim', 'target'],
      ['καριέρα', 'career'],
      ['εξωτερικό', 'abroad'],
      ['αποφασίζω', '(I) decide', 'I decide'],
    ], [
      ['Σκοπεύω να σπουδάσω στο εξωτερικό.', 'I intend to study abroad.', 'I plan to study abroad.', 'I am planning to study abroad.'],
      ['Ο στόχος μου είναι να μιλάω άπταιστα ελληνικά.', 'My goal is to speak fluent Greek.', 'My goal is to speak Greek fluently.', 'My aim is to speak fluent Greek.', 'My aim is to speak Greek fluently.'],
      ['Δεν χάνω την ελπίδα.', 'I do not lose hope.', 'I am not losing hope.', 'I do not give up hope.'],
      ['Αποφάσισε να αλλάξει καριέρα στα σαράντα.', 'She decided to change careers at forty.', 'He decided to change careers at forty.', 'She decided to change career at forty.', 'He decided to change career at forty.'],
      ['Πολλοί νέοι φεύγουν στο εξωτερικό για δουλειά.', 'Many young people go abroad for work.', 'Many young people move abroad for work.', 'Many young people leave for abroad to work.'],
      ['Αποφασίσαμε να μείνουμε στην Ελλάδα.', 'We decided to stay in Greece.', 'We have decided to stay in Greece.'],
    ]),
    L('What would you do?', [
      ['λαχείο', 'lottery'],
      ['κερδίζω', '(I) win / earn', 'I win', 'I earn'],
      ['ταξιδεύω', '(I) travel', 'I travel'],
      ['εκατομμύριο', 'million'],
      ['σίγουρα', 'certainly / definitely', 'certainly', 'definitely', 'surely'],
      ['στη θέση σου', 'in your place / if I were you', 'in your place', 'if I were you'],
    ], [
      ['Αν κέρδιζα το λαχείο, θα ταξίδευα σε όλο τον κόσμο.', 'If I won the lottery, I would travel all over the world.', 'If I won the lottery, I would travel around the world.', 'If I won the lottery, I would travel the world.'],
      ['Τι θα έκανες με ένα εκατομμύριο ευρώ;', 'What would you do with a million euros?', 'What would you do with one million euros?'],
      ['Θα αγόραζα ένα σπίτι στους γονείς μου.', 'I would buy a house for my parents.', 'I would buy my parents a house.'],
      ['Στη θέση σου, θα δεχόμουν τη δουλειά.', 'If I were you, I would accept the job.', 'If I were you, I would take the job.', 'In your place, I would accept the job.'],
      ['Σίγουρα θα ερχόμουν, αν είχα χρόνο.', 'I would definitely come if I had time.', 'I would certainly come if I had time.', 'I would definitely come if I had the time.'],
      ['Ταξιδεύω πολύ για τη δουλειά μου.', 'I travel a lot for my work.', 'I travel a lot for work.', 'I travel a lot for my job.'],
    ]),
  ], { title: 'Αν είχα ένα εκατομμύριο', lines: [
    ['Σοφία', 'Τι θα έκανες αν κέρδιζες το λαχείο;', 'What would you do if you won the lottery?'],
    ['Δημήτρης', 'Θα άφηνα τη δουλειά μου την ίδια μέρα!', 'I would leave my job the same day!'],
    ['Σοφία', 'Και μετά;', 'And then?'],
    ['Δημήτρης', 'Θα αγόραζα ένα βαρκάκι και θα ζούσα σε ένα νησί.', 'I would buy a little boat and live on an island.'],
    ['Σοφία', 'Δεν θα βαριόσουν;', 'Would you not get bored?'],
    ['Δημήτρης', 'Ποτέ! Θα ψάρευα όλη μέρα και θα έτρωγα ό,τι έπιανα.', 'Never! I would fish all day and eat whatever I caught.'],
  ], q: [['When would Dimitris leave his job?', ['The same day', 'After a year', 'Never']], ['Where would he live?', ['On an island', 'In Athens', 'Abroad']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>Background and events</h3>
    <p>The imperfect sets the scene, the aorist moves the story on: <b>Έβρεχε</b> (it was raining) <b>και ξαφνικά γλίστρησα</b> (and suddenly I slipped).</p>
    <h3>Reported speech</h3>
    <p><b>Είπε ότι θα αργήσει</b> = he said (that) he would be late. <b>Με ρώτησε αν θέλω καφέ</b> = she asked me if I wanted coffee. Greek keeps the tense the speaker used.</p>
    <h3>Luckily</h3>
    <p><b>ευτυχώς</b> = luckily, <b>δυστυχώς</b> = unfortunately. <b>Τι έκπληξη!</b> = What a surprise! <b>Τι σύμπτωση!</b> = What a coincidence!</p>`, [
    L('Accidents', [
      ['ατύχημα', 'accident'],
      ['τραυματίζομαι', '(I) get injured / hurt', 'I get injured', 'I get hurt'],
      ['ασθενοφόρο', 'ambulance'],
      ['πέφτω', '(I) fall', 'I fall'],
      ['σπάω', '(I) break', 'I break'],
      ['γλιστράω', '(I) slip', 'I slip'],
      ['αστυνομία', 'police'],
    ], [
      ['Είχαμε ένα μικρό ατύχημα με το αυτοκίνητο.', 'We had a small accident with the car.', 'We had a minor accident with the car.', 'We had a small car accident.', 'We had a minor car accident.'],
      ['Γλίστρησε στη βροχή και έσπασε το πόδι του.', 'He slipped in the rain and broke his leg.', 'He slipped in the rain and broke his foot.'],
      ['Καλέστε ασθενοφόρο, γρήγορα!', 'Call an ambulance, quickly!', 'Call an ambulance, fast!', 'Quick, call an ambulance!'],
      ['Ευτυχώς κανείς δεν τραυματίστηκε.', 'Luckily nobody was injured.', 'Luckily no one was injured.', 'Fortunately nobody was injured.', 'Fortunately no one was hurt.', 'Luckily nobody was hurt.'],
      ['Η αστυνομία ήρθε σε πέντε λεπτά.', 'The police came in five minutes.', 'The police arrived in five minutes.', 'The police arrived within five minutes.'],
      ['Πέφτω πάντα από το ποδήλατο!', 'I always fall off the bike!', 'I always fall off my bike!', 'I always fall off the bicycle!'],
      ['Μην το ακουμπάς, θα το σπάσεις!', 'Do not touch it, you will break it!'],
    ]),
    L('Surprises', [
      ['έκπληξη', 'surprise'],
      ['απίστευτος', 'incredible / unbelievable', 'incredible', 'unbelievable'],
      ['τύχη', 'luck / fortune', 'luck', 'fortune'],
      ['ευτυχώς', 'luckily / fortunately', 'luckily', 'fortunately'],
      ['ξαφνιάζομαι', '(I) am surprised / startled', 'I am surprised', 'I am startled'],
      ['σύμπτωση', 'coincidence'],
    ], [
      ['Τι έκπληξη! Δεν σε περίμενα!', 'What a surprise! I was not expecting you!', 'What a surprise! I did not expect you!'],
      ['Ήταν μια απίστευτη ιστορία.', 'It was an incredible story.', 'It was an unbelievable story.'],
      ['Τι σύμπτωση! Κι εγώ είμαι από τον Βόλο!', 'What a coincidence! I am from Volos too!', 'What a coincidence! I am also from Volos!'],
      ['Είχες μεγάλη τύχη.', 'You were very lucky.', 'You were really lucky.', 'You had great luck.'],
      ['Ξαφνιάστηκα όταν τον είδα με μούσι.', 'I was surprised when I saw him with a beard.'],
      ['Ευτυχώς είχα ομπρέλα.', 'Luckily I had an umbrella.', 'Fortunately I had an umbrella.', 'Luckily, I had an umbrella.'],
    ]),
    L('What people said', [
      ['λέω', '(I) say / tell', 'I say', 'I tell'],
      ['ρωτάω', '(I) ask (a question)', 'I ask'],
      ['απαντάω', '(I) answer / reply', 'I answer', 'I reply'],
      ['εξηγώ', '(I) explain', 'I explain'],
      ['υπόσχομαι', '(I) promise', 'I promise'],
      ['φωνάζω', '(I) shout / call', 'I shout', 'I call', 'I yell'],
    ], [
      ['Μου είπε ότι θα αργήσει.', 'He told me he would be late.', 'She told me she would be late.', 'He told me that he would be late.', 'She told me that she would be late.'],
      ['Με ρώτησε αν θέλω καφέ.', 'He asked me if I wanted coffee.', 'She asked me if I wanted coffee.', 'He asked me if I wanted a coffee.', 'She asked me if I wanted a coffee.', 'She asked me whether I wanted coffee.'],
      ['Δεν απάντησε στο μήνυμά μου.', 'She did not answer my message.', 'He did not answer my message.', 'She did not reply to my message.', 'He did not reply to my message.'],
      ['Μας εξήγησε τι έγινε.', 'He explained to us what happened.', 'She explained to us what happened.', 'He explained to us what had happened.', 'She explained to us what had happened.'],
      ['Υποσχέθηκε ότι δεν θα το ξανακάνει.', 'He promised he would not do it again.', 'She promised she would not do it again.', 'He promised that he would not do it again.', 'She promised that she would not do it again.'],
      ['Η μαμά φώναξε ότι το φαγητό είναι έτοιμο.', 'Mum shouted that the food was ready.', 'Mum shouted that dinner was ready.', 'Mum called out that the food was ready.', 'Mom shouted that the food was ready.'],
      ['Σου λέω την αλήθεια.', 'I am telling you the truth.', 'I tell you the truth.'],
    ]),
  ], { title: 'Ο χαμένος σκύλος', lines: [
    ['Ελένη', 'Ξέρεις τι έγινε χθες; Χάθηκε ο σκύλος μας!', 'Do you know what happened yesterday? Our dog got lost!'],
    ['Πέτρος', 'Αλήθεια; Και τι κάνατε;', 'Really? And what did you do?'],
    ['Ελένη', 'Τον ψάχναμε όλη μέρα. Ο μπαμπάς φώναζε το όνομά του σε όλη τη γειτονιά.', 'We looked for him all day. Dad was shouting his name all over the neighbourhood.'],
    ['Πέτρος', 'Και τον βρήκατε;', 'And did you find him?'],
    ['Ελένη', 'Το βράδυ μάς τηλεφώνησε μια κυρία. Είπε ότι ήταν στην κουζίνα της και έτρωγε το φαγητό της γάτας της!', "In the evening a lady phoned us. She said he was in her kitchen eating her cat's food!"],
    ['Πέτρος', 'Απίστευτο!', 'Unbelievable!'],
  ], q: [['Where was the dog?', ["In a lady's kitchen", 'In the park', 'At the vet']], ['Who phoned the family?', ['A lady', 'The police', "A neighbour's child"]]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>Should: θα έπρεπε να</h3>
    <p><b>Θα έπρεπε να μιλήσεις</b> = You should talk. <b>Καλύτερα να…</b> = You had better…: <b>Καλύτερα να πάρεις ταξί.</b></p>
    <h3>I suggest you…</h3>
    <p><b>Σου προτείνω να…</b> = I suggest you…, <b>Σε συμβουλεύω να…</b> = I advise you to… Both take <b>να</b> + the short form.</p>
    <h3>Must-see</h3>
    <p><b>Αξίζει να το δεις</b> = It is worth seeing. <b>οπωσδήποτε</b> = definitely, without fail: <b>Να πας οπωσδήποτε!</b> = You must go!</p>`, [
    L('Giving advice', [
      ['συμβουλή', 'advice / piece of advice', 'advice', 'piece of advice', 'tip'],
      ['συμβουλεύω', '(I) advise', 'I advise'],
      ['θα έπρεπε', 'should / ought to', 'should', 'ought to'],
      ['προτείνω', '(I) suggest / recommend', 'I suggest', 'I recommend'],
      ['λύση', 'solution'],
      ['αποφεύγω', '(I) avoid', 'I avoid'],
    ], [
      ['Μπορώ να σου δώσω μια συμβουλή;', 'Can I give you some advice?', 'Can I give you a piece of advice?', 'May I give you some advice?', 'Can I give you a tip?'],
      ['Θα έπρεπε να μιλήσεις με τον διευθυντή σου.', 'You should talk to your manager.', 'You should speak to your manager.', 'You should talk to your boss.', 'You ought to talk to your manager.'],
      ['Καλύτερα να πάρεις ταξί, είναι αργά.', 'You had better take a taxi, it is late.', 'Better take a taxi, it is late.', 'You should take a taxi, it is late.'],
      ['Σου προτείνω να δοκιμάσεις το ψάρι.', 'I suggest you try the fish.', 'I suggest that you try the fish.', 'I recommend you try the fish.', 'I recommend that you try the fish.'],
      ['Πρέπει να βρούμε μια λύση.', 'We have to find a solution.', 'We must find a solution.', 'We need to find a solution.'],
      ['Ο γιατρός με συμβούλεψε να αποφεύγω τη ζάχαρη.', 'The doctor advised me to avoid sugar.'],
    ]),
    L('Dealing with stress', [
      ['άγχος', 'stress / anxiety', 'stress', 'anxiety'],
      ['πίεση', 'pressure'],
      ['χαλαρώνω', '(I) relax', 'I relax'],
      ['ύπνος', 'sleep'],
      ['αναπνέω', '(I) breathe', 'I breathe'],
      ['ψυχολόγος', 'psychologist'],
      ['διαλογισμός', 'meditation'],
    ], [
      ['Έχω πολύ άγχος αυτές τις μέρες.', 'I am very stressed these days.', 'I have a lot of stress these days.', 'I am really stressed these days.'],
      ['Στη δουλειά υπάρχει μεγάλη πίεση.', 'There is a lot of pressure at work.', 'There is great pressure at work.'],
      ['Πώς χαλαρώνεις μετά από μια δύσκολη μέρα;', 'How do you relax after a hard day?', 'How do you relax after a difficult day?'],
      ['Χρειάζεσαι περισσότερο ύπνο.', 'You need more sleep.'],
      ['Πάρε μια βαθιά ανάσα και ανάπνευσε αργά.', 'Take a deep breath and breathe slowly.'],
      ['Πηγαίνει σε ψυχολόγο εδώ και έναν χρόνο.', 'She has been seeing a psychologist for a year.', 'He has been seeing a psychologist for a year.', 'She has been going to a psychologist for a year.', 'He has been going to a psychologist for a year.'],
      ['Ο διαλογισμός με βοηθάει πολύ.', 'Meditation helps me a lot.', 'Meditation really helps me.'],
    ]),
    L('Recommendations', [
      ['σίγουρος', 'sure / certain', 'sure', 'certain'],
      ['οπωσδήποτε', 'definitely / without fail', 'definitely', 'without fail', 'by all means'],
      ['αξίζει', '(it) is worth (it)', 'it is worth it', 'it is worth'],
      ['προσοχή', 'attention / care / careful', 'attention', 'care', 'careful', 'caution'],
      ['κίνδυνος', 'danger / risk', 'danger', 'risk'],
      ['εμπιστοσύνη', 'trust / confidence', 'trust', 'confidence'],
    ], [
      ['Αν πας στη Νάξο, να φας οπωσδήποτε στο λιμάνι.', 'If you go to Naxos, you must eat at the harbour.', 'If you go to Naxos, you should definitely eat at the harbour.', 'If you go to Naxos, be sure to eat at the harbour.', 'If you go to Naxos, you must eat at the port.'],
      ['Αξίζει να δεις το μουσείο, είναι υπέροχο.', 'The museum is worth seeing, it is wonderful.', 'It is worth seeing the museum, it is wonderful.', 'It is worth visiting the museum, it is wonderful.'],
      ['Είσαι σίγουρος ότι αυτός ο δρόμος είναι σωστός;', 'Are you sure this road is right?', 'Are you sure this is the right road?', 'Are you sure that this is the right road?', 'Are you sure this is the right way?'],
      ['Προσοχή, το πάτωμα είναι βρεγμένο!', 'Careful, the floor is wet!', 'Watch out, the floor is wet!', 'Caution, the floor is wet!'],
      ['Δεν υπάρχει κανένας κίνδυνος.', 'There is no danger at all.', 'There is no risk at all.', 'There is no danger.', 'There is no risk.'],
      ['Έχω απόλυτη εμπιστοσύνη στον γιατρό μου.', 'I have complete trust in my doctor.', 'I trust my doctor completely.', 'I have full confidence in my doctor.'],
    ]),
  ], { title: 'Συμβουλές από τη θεία', lines: [
    ['Κατερίνα', 'Θεία, δεν ξέρω τι να κάνω. Μου πρότειναν δουλειά στο Λονδίνο.', 'Auntie, I do not know what to do. They have offered me a job in London.'],
    ['Θεία', 'Και ποιο είναι το πρόβλημα;', 'And what is the problem?'],
    ['Κατερίνα', 'Φοβάμαι. Δεν ξέρω κανέναν εκεί.', 'I am scared. I do not know anyone there.'],
    ['Θεία', 'Στη θέση σου, θα πήγαινα. Είσαι νέα, αξίζει να δοκιμάσεις.', 'If I were you, I would go. You are young, it is worth trying.'],
    ['Κατερίνα', 'Κι αν δεν μου αρέσει;', 'And what if I do not like it?'],
    ['Θεία', 'Τότε γυρίζεις πίσω. Το σπίτι σου θα είναι πάντα εδώ.', 'Then you come back. Your home will always be here.'],
  ], q: [['Where was Katerina offered a job?', ['In London', 'In Athens', 'In Paris']], ['What does her aunt advise?', ['To go', 'To stay', 'To ask her parents']]] }),
);

Object.assign(C.gloss, {
  'τετρακόσια': 'four hundred', 'επιπλωμένο': 'furnished', 'υπογράψουμε': '(to) sign', 'νοικιάζουμε': '(we) rent', 'τρίτο': 'third', 'όροφο': 'floor (object form)',
  'προηγούμενοι': 'previous', 'ενοικιαστές': 'tenants', 'άφησαν': '(they) left', 'βρόμικο': 'dirty', 'ασανσέρ': 'lift / elevator', 'πολυκατοικία': 'block of flats',
  'μπορούμε': '(we) can', 'ζήσουμε': '(to) live', 'τοίχοι': 'walls', 'έχουν': '(they) have', 'θόρυβο': 'noise (object form)', 'νύχτα': 'night',
  'επισκευάσει': '(to) repair', 'ζημιά': 'damage', 'χρειαζόμαστε': '(we) need', 'περισσότερες': 'more', 'κούτες': 'boxes', 'βιβλία': 'books', 'χωράει': 'fits',
  'πόρτα': 'door', 'πουλάμε': '(we) sell', 'μάζεψες': '(you) packed, gathered', 'ρούχα': 'clothes', 'άδειο': 'empty', 'γράφουμε': '(we) write (γράφουμε διαγώνισμα = we sit a test)',
  'μαθηματικά': 'maths', 'πήρα': '(I) got, took', 'βαθμό': 'mark, grade (object form)', 'πέρασα': '(I) passed', 'όλα': 'all / everything', 'μαθήματα': 'lessons / subjects',
  'πανελλήνιες': 'national (university entrance exams)', 'βιβλιοθήκη': 'library / bookcase', 'φοβόταν': 'was afraid', 'αποτύχει': '(to) fail', 'σπουδάζω': '(I) study (at university)',
  'ιατρική': 'medicine', 'αθήνας': 'of Athens', 'πήρε': 'got / took', 'γράφτηκα': '(I) enrolled, signed up', 'φωτογραφίας': 'of photography', 'εξηγεί': 'explains',
  'κέρδισε': 'won', 'ξέρω': '(I) know', 'ελληνική': 'Greek (adjective)', 'δύσκολη': 'difficult', 'λογική': 'logical / logic', 'ρήματα': 'verbs', 'κομμάτι': 'piece / part',
  'ψάξε': 'look for, look up (command)', 'φίλο': 'friend (object form)', 'επιστρέψω': '(to) return', 'μικρότερο': 'smaller', 'συσκευή': 'device / appliance',
  'χρημάτων': 'of money', 'υπεύθυνο': 'person in charge (object form)', 'απαράδεκτη': 'unacceptable', 'φταίει': 'is to blame', 'σύστημα': 'system',
  'ζητάμε': '(we) ask for (ζητάμε συγγνώμη = we apologise)', 'ταλαιπωρία': 'inconvenience, hassle', 'διορθώσουμε': '(to) correct', 'ηλεκτρονικό': 'online / electronic',
  'γίνεται': 'happens / is done', 'δωρεάν': 'free (of charge)', 'παραγγελίες': 'orders', 'πάνω': 'on / above / over', 'ήρθε': 'came', 'πακέτο': 'package / parcel',
  'έφτασε': 'arrived', 'ερχόμουν': '(I) would come', 'έρθω': '(to) come', 'δέχτηκε': 'accepted', 'πρόταση': 'proposal / offer / sentence', 'αρνείσαι': '(you) refuse',
  'τσακωθήκαμε': '(we) argued, quarrelled', 'χαζά': 'silly / stupid', 'πράγματα': 'things', 'συγχωρείς': '(you) forgive (με συγχωρείς = forgive me)',
  'μη': "don't / not (in commands)", 'θυμώνεις': '(you) get angry', 'αστείο': 'joke / funny', 'ζηλεύει': 'is jealous', 'άλλους': 'others / other people',
  'κράτησε': 'lasted / kept', 'ερωτευμένοι': 'in love (plural)', 'έφηβοι': 'teenagers', 'μάγουλο': 'cheek', 'χώρισαν': '(they) split up', 'παίζει': 'plays',
  'οιδίποδα': 'Oedipus (object form)', 'εξαιρετικός': 'excellent', 'χειροκρότησαν': '(they) applauded', 'αγγλικούς': 'English (adjective)', 'υπότιτλους': 'subtitles (object form)',
  'αυτής': 'of this (f.)', 'ταινίας': 'of the film', 'καζαντζάκης': 'Kazantzakis (writer)', 'γνωστός': 'well-known', 'πόλεμο': 'war (object form)', 'καβάφη': 'Cavafy (poet)',
  'βιβλίου': 'of the book', 'γέρος': 'old man / old', 'ψαράς': 'fisherman', 'αγόρασα': '(I) bought', 'πεις': '(to) say, tell', 'διαβάσει': 'read (έχω διαβάσει = I have read)',
  'πρώτο': 'first', 'ηρώδειο': 'Herodeion (ancient theatre in Athens)', 'θυμίζει': 'reminds', 'τραγουδίστρια': 'singer (woman)', 'υπέροχη': 'wonderful', 'φωνή': 'voice',
  'ανοιχτή': 'open', 'έκανε': 'did / made', 'αυτόν': 'this / him (object form)', 'πίνακα': 'painting (object form)', 'ξέχασε': 'forgot', 'περιβαλλοντική': 'environmental',
  'βοηθάμε': '(we) help', 'ηλικιωμένους': 'elderly people', 'γειτονιάς': 'of the neighbourhood', 'κάναμε': '(we) did, made', 'τρόφιμα': 'food (supplies)',
  'συμμετέχεις': '(to) take part', 'καθαρισμό': 'cleaning (object form)', 'παραλίας': 'of the beach', 'προσφέρει': 'offers', 'όσους': 'those who (object form)',
  'χρειάζονται': '(they) need', 'έφτιαξε': 'made / built', 'μιλήσει': '(to) speak', 'στους': 'to the (m. plural)', 'κατοίκους': 'residents (object form)', 'απόψε': 'tonight',
  'αυτοκίνητα': 'cars', 'παρκάρουν': '(they) park', 'δεύτερο': 'second', 'κάτοικοι': 'residents', 'νησιού': 'of the island', 'φιλόξενοι': 'hospitable',
  'κάπνισμα': 'smoking', 'όλους': 'all / everyone', 'κλειστούς': 'closed / indoor', 'χώρους': 'spaces (object form)', 'επιτρέπονται': 'are allowed', 'πλήρωσε': 'paid',
  'πάρκαρε': 'parked', 'θέση': 'place / seat / position', 'κράνος': 'helmet', 'υποχρεωτικό': 'compulsory', 'μοτοσικλετιστές': 'motorcyclists',
  'χρειάζεσαι': '(you) need', 'ψαρέψεις': '(to) fish', 'κανόνες': 'rules', 'ισχύουν': 'apply / are valid', 'ξοδεύει': 'spends', 'μισθό': 'salary (object form)',
  'προϋπολογισμό': 'budget (object form)', 'βάζει': 'puts', 'κέρματα': 'coins', 'κουμπαρά': 'piggy bank (object form)', 'φέρνουν': '(they) bring', 'ευτυχία': 'happiness',
  'έχασαν': '(they) lost', 'όλες': 'all (f.)', 'πετρελαίου': 'of oil', 'ανέβηκε': 'went up', 'πάλι': 'again', 'τοις': 'to the (τοις εκατό = percent)',
  'σούπερ': 'super (σούπερ μάρκετ = supermarket)', 'μάρκετ': 'market (σούπερ μάρκετ = supermarket)', 'κοστίζει': 'costs', 'δώσαμε': '(we) gave, paid',
  'οικογένειες': 'families', 'δανείσεις': '(to) lend', 'δανείστηκα': '(I) borrowed', 'αδερφού': 'of the brother', 'χρωστάς': '(you) owe', 'δανείου': 'of the loan',
  'δώσω': '(to) give', 'όνειρό': 'dream (accented before μου)', 'έσβησε': 'blew out', 'κεράκια': 'little candles', 'απλώς': 'just / simply', 'σπουδάσω': '(to) study',
  'άπταιστα': 'fluently', 'χάνω': '(I) lose', 'αποφάσισε': 'decided', 'αλλάξει': '(to) change', 'σαράντα': 'forty', 'πολλοί': 'many', 'νέοι': 'young people / young',
  'αποφασίσαμε': '(we) decided', 'κέρδιζα': '(I) won (αν κέρδιζα = if I won)', 'ταξίδευα': '(I) would travel', 'κόσμο': 'world (object form)', 'αγόραζα': '(I) would buy',
  'γονείς': 'parents', 'δεχόμουν': '(I) would accept', 'είχαμε': '(we) had', 'γλίστρησε': 'slipped', 'έσπασε': 'broke', 'καλέστε': 'call (polite command)',
  'γρήγορα': 'quickly', 'κανείς': 'nobody / anybody', 'τραυματίστηκε': 'was injured', 'ποδήλατο': 'bicycle', 'ακουμπάς': '(you) touch', 'σπάσεις': '(to) break',
  'περίμενα': '(I) expected, waited', 'απίστευτη': 'incredible', 'ιστορία': 'story / history', 'κι': 'and / also (before a vowel)', 'βόλο': 'Volos (object form)',
  'είχες': '(you) had', 'ξαφνιάστηκα': '(I) was surprised', 'μούσι': 'beard', 'είπε': 'said / told', 'αργήσει': '(to) be late', 'ρώτησε': 'asked', 'απάντησε': 'answered',
  'μήνυμά': 'message (accented before μου)', 'εξήγησε': 'explained', 'υποσχέθηκε': 'promised', 'ξανακάνει': '(to) do again', 'φώναξε': 'shouted', 'έτοιμο': 'ready',
  'έπρεπε': 'had to (θα έπρεπε = should)', 'διευθυντή': 'manager (object form)', 'δοκιμάσεις': '(to) try', 'βρούμε': '(to) find', 'συμβούλεψε': 'advised',
  'αυτές': 'these (f.)', 'χαλαρώνεις': '(you) relax', 'ύπνο': 'sleep (object form)', 'βαθιά': 'deep', 'ανάσα': 'breath', 'ανάπνευσε': 'breathe (command)',
  'πηγαίνει': 'goes', 'ψυχολόγο': 'psychologist (object form)', 'βοηθάει': 'helps', 'πας': '(you) go', 'φας': '(to) eat', 'υπέροχο': 'wonderful', 'πάτωμα': 'floor',
  'βρεγμένο': 'wet', 'κανένας': 'no / any (κανένας κίνδυνος = no danger)', 'απόλυτη': 'complete / absolute', 'γιατρό': 'doctor (object form)',
  'απασχολημένη': 'busy (woman)', 'αγαπώ': '(I) love', 'εθελόντρια': 'volunteer (woman)', 'ευτυχισμένη': 'happy (woman)',
  'σαλόνι': 'living room', 'φως': 'light', 'καλοριφέρ': 'radiator / central heating', 'υπνοδωμάτιο': 'bedroom', 'πεντακόσια': 'five hundred',
  'κοινόχρηστα': 'shared building charges', 'μετακομίσω': '(to) move (house)', 'μαθαίνετε': '(you) learn (polite, plural)', 'ρόδο': 'Rhodes (object form)',
  'αρχαία': 'ancient / Ancient Greek', 'πω': '(to) say', 'σωστά': 'correctly', 'ανησυχείτε': '(you) worry (polite)', 'αρχή': 'beginning / start', 'ίδιο': 'same',
  'πελατών': 'of customers', 'παρήγγειλα': '(I) ordered', 'λέτε': '(you) say, tell (polite)', 'αριθμό': 'number (object form)', 'παραγγελίας': 'of the order',
  'δικό': 'own (δικό μας = ours)', 'στείλουμε': '(to) send', 'σωστό': 'right / correct', 'μιλήσουμε': '(to) talk', 'θυμωμένη': 'angry (woman)', 'θυμήθηκαν': '(they) remembered',
  'εκτός': 'except (εκτός από = apart from)', 'σένα': 'you (after από)', "γι'": 'for (γι\' αυτό = that is why)', 'εστιατόριο': 'restaurant', 'φορά': 'time (occasion)',
  'δείχνει': 'shows', 'κίτρινο': 'yellow', 'μοντέρνα': 'modern', 'τέχνη': 'art', 'καθένας': 'everyone / each one', 'βλέπει': 'sees', 'διαφορετικό': 'different',
  'αυγό': 'egg', 'τηγανητές': 'fried (τηγανητές πατάτες = chips)', 'λοιπόν': 'so / well', 'θέμα': 'topic / item / issue', 'είσοδο': 'entrance (object form)',
  'πέμπτου': 'fifth (of the)', 'ορόφου': 'of the floor', 'σκορπίζει': 'scatters', 'μόνος': 'alone (μόνος του = on his own)', 'ηρεμία': 'calm',
  'εβδομάδες': 'weeks', 'έκτο': 'sixth', 'έρχεται': 'comes / is coming', 'πληρωθούν': '(to) be paid', 'μπαμπά': 'Dad (addressing him)', 'μπαμπάς': 'Dad',
  'δανείζεις': '(you) lend', 'αγοράσω': '(to) buy', 'δώρο': 'present / gift', 'ξόδεψα': '(I) spent', 'παγωτά': 'ice creams', 'αποταμιεύεις': '(you) save',
  'κέρδιζες': '(you) won (αν κέρδιζες = if you won)', 'άφηνα': '(I) would leave', 'βαρκάκι': 'little boat', 'ζούσα': '(I) would live', 'βαριόσουν': '(you) would be bored',
  'ψάρευα': '(I) would fish', 'όλη': 'all / the whole', 'έτρωγα': '(I) would eat', 'ό': 'whatever (ό,τι)', 'έπιανα': '(I) caught', 'ξέρεις': '(you) know',
  'χάθηκε': 'got lost', 'ψάχναμε': '(we) were looking for', 'φώναζε': 'was shouting', 'όνομά': 'name (accented before του)', 'βρήκατε': '(you) found (plural)',
  'τηλεφώνησε': 'phoned', 'έτρωγε': 'was eating', 'γάτας': 'of the cat', 'απίστευτο': 'unbelievable', 'θεία': 'aunt / Auntie', 'πρότειναν': '(they) offered, suggested',
  'κανέναν': 'anyone / no one (object form)', 'πήγαινα': '(I) would go', 'νέα': 'young (woman) / news', 'γυρίζεις': '(you) come back',
});
})();
