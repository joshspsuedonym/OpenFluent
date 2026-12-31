// OpenFluent: Greek course, part 5 (CEFR C1). Adds units 41–50, each with three lessons, tips and a story.
// Same formats as el.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.el;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Managing people, meetings and decisions', `
    <h3>Delegating: αναθέτω σε</h3>
    <p><b>αναθέτω κάτι σε κάποιον</b> = I assign something to someone: <b>Της ανέθεσα το έργο.</b> The person goes in the genitive pronoun (<b>της</b>, <b>του</b>) or with <b>σε</b>.</p>
    <h3>Let us…: ας</h3>
    <p><b>ας</b> + short form makes a suggestion: <b>Ας ξεκινήσουμε.</b> = Let us begin. <b>Ας περιμένουμε λίγο.</b> = Let us wait a little.</p>
    <h3>Meeting language</h3>
    <p><b>Στην ημερήσια διάταξη</b> = on the agenda. <b>Να κλείσουμε εδώ;</b> = Shall we stop here? <b>Θα ήθελα να προσθέσω κάτι.</b> = I would like to add something.</p>`, [
    L('Managing people', [
      ['ηγέτης', 'leader'],
      ['ομάδα', 'team / group', 'team', 'group'],
      ['αναθέτω', '(I) assign / delegate', 'I assign', 'I delegate', 'I entrust'],
      ['κίνητρο', 'incentive / motivation', 'incentive', 'motivation'],
      ['υφιστάμενος', 'subordinate'],
      ['εποπτεύω', '(I) supervise', 'I supervise', 'I oversee'],
    ], [
      ['Ένας καλός ηγέτης ακούει πριν μιλήσει.', 'A good leader listens before speaking.', 'A good leader listens before he speaks.', 'A good leader listens before she speaks.'],
      ['Της ανέθεσα το πιο δύσκολο κομμάτι του έργου.', 'I assigned her the hardest part of the project.', 'I gave her the hardest part of the project.', 'I entrusted her with the hardest part of the project.'],
      ['Οι υπάλληλοι χρειάζονται κίνητρα, όχι μόνο εντολές.', 'Employees need incentives, not just orders.', 'Employees need motivation, not only orders.', 'Staff need incentives, not just orders.'],
      ['Δεν φέρεται σωστά στους υφισταμένους του.', 'He does not treat his subordinates properly.', 'He does not treat his subordinates well.', 'He does not behave properly towards his subordinates.'],
      ['Εποπτεύει μια ομάδα είκοσι ατόμων.', 'She supervises a team of twenty people.', 'He supervises a team of twenty people.', 'She oversees a team of twenty people.', 'He manages a team of twenty people.'],
    ]),
    L('Meetings', [
      ['ημερήσια διάταξη', 'agenda'],
      ['πρακτικά', 'minutes (of a meeting)', 'minutes'],
      ['συντονίζω', '(I) coordinate / chair', 'I coordinate', 'I chair'],
      ['εισήγηση', 'presentation / recommendation (to a meeting)', 'presentation', 'recommendation', 'proposal'],
      ['προσθέτω', '(I) add', 'I add'],
      ['αναβάλλω', '(I) postpone / put off', 'I postpone', 'I put off'],
    ], [
      ['Ας ξεκινήσουμε με το πρώτο θέμα της ημερήσιας διάταξης.', 'Let us start with the first item on the agenda.', "Let's start with the first item on the agenda.", 'Let us begin with the first item on the agenda.'],
      ['Ποιος κρατάει τα πρακτικά σήμερα;', 'Who is taking the minutes today?', 'Who is keeping the minutes today?', 'Who takes the minutes today?'],
      ['Τη συνάντηση θα τη συντονίσει η κυρία Παππά.', 'Ms Pappa will chair the meeting.', 'Mrs Pappa will chair the meeting.', 'Ms Pappa will coordinate the meeting.'],
      ['Θα ήθελα να προσθέσω κάτι στην εισήγηση του συναδέλφου.', "I would like to add something to my colleague's presentation.", "I would like to add something to the colleague's presentation.", "I'd like to add something to my colleague's proposal."],
      ['Η συνάντηση αναβλήθηκε για την Πέμπτη.', 'The meeting was postponed until Thursday.', 'The meeting has been postponed to Thursday.', 'The meeting was put off until Thursday.'],
    ]),
    L('Decisions', [
      ['αποφασιστικός', 'decisive'],
      ['προτεραιότητα', 'priority'],
      ['εναλλακτική', 'alternative (option)', 'alternative', 'option'],
      ['συνέπεια', 'consequence / consistency', 'consequence', 'consistency'],
      ['διστάζω', '(I) hesitate', 'I hesitate'],
      ['ζυγίζω', '(I) weigh (up)', 'I weigh', 'I weigh up'],
    ], [
      ['Σε μια κρίση χρειάζεσαι κάποιον αποφασιστικό.', 'In a crisis you need someone decisive.', 'In a crisis you need somebody decisive.'],
      ['Η πρώτη μας προτεραιότητα είναι η ασφάλεια.', 'Our first priority is safety.', 'Our top priority is safety.', 'Our first priority is security.'],
      ['Δεν έχουμε άλλη εναλλακτική.', 'We have no other alternative.', 'We have no other option.', 'We do not have any other alternative.'],
      ['Ζύγισε τις συνέπειες πριν αποφασίσεις.', 'Weigh up the consequences before you decide.', 'Weigh the consequences before deciding.', 'Weigh up the consequences before deciding.'],
      ['Δίστασε για μια στιγμή και μετά υπέγραψε.', 'She hesitated for a moment and then signed.', 'He hesitated for a moment and then signed.', 'She hesitated a moment and then signed.', 'He hesitated a moment and then signed.'],
    ]),
  ], { title: 'Η πρώτη μέρα της Ζωής', lines: [
    ['Ζωή', 'Καλημέρα σε όλους. Όπως ξέρετε, από σήμερα αναλαμβάνω το τμήμα.', 'Good morning, everyone. As you know, from today I am taking over the department.'],
    ['Θανάσης', 'Καλώς ήρθατε. Θα κρατήσουμε τις συναντήσεις της Δευτέρας;', 'Welcome. Will we keep the Monday meetings?'],
    ['Ζωή', 'Ναι, αλλά μισή ώρα, όχι δύο. Με σαφή ημερήσια διάταξη.', 'Yes, but half an hour, not two. With a clear agenda.'],
    ['Θανάσης', 'Ο προηγούμενος διευθυντής αποφάσιζε για όλα μόνος του.', 'The previous manager decided everything on his own.'],
    ['Ζωή', 'Εγώ θα αναθέτω περισσότερα. Εσείς ξέρετε τη δουλειά καλύτερα από μένα.', 'I will delegate more. You know the work better than I do.'],
    ['Μαρίνα', 'Και αν κάνουμε λάθος;', 'And what if we make a mistake?'],
    ['Ζωή', 'Τότε το συζητάμε και το διορθώνουμε μαζί. Δεν ψάχνω ενόχους.', 'Then we discuss it and fix it together. I am not looking for culprits.'],
    ['Θανάσης', 'Αυτό είναι κάτι καινούργιο για εμάς.', 'That is something new for us.'],
  ], q: [['How long will the Monday meetings be?', ['Half an hour', 'Two hours', 'One hour']], ['How did the previous manager decide?', ['On his own', 'With the whole team', 'By vote']], ['What will Zoi do with mistakes?', ['Discuss and fix them together', 'Punish the guilty', 'Ignore them']]] }),

  U('Persuasion', 'Arguing a case, rhetoric and conceding a point', `
    <h3>Not only… but also</h3>
    <p><b>όχι μόνο… αλλά και</b>: <b>Δεν είναι μόνο φτηνό, αλλά και γρήγορο.</b> = It is not only cheap but also fast.</p>
    <h3>Conceding</h3>
    <p><b>Είναι αλήθεια ότι…</b> = It is true that… <b>Παραδέχομαι ότι…</b> = I admit that… <b>Έστω.</b> = Fine, granted. <b>Σε αυτό έχετε δίκιο.</b> = On that you are right.</p>
    <h3>Even if</h3>
    <p><b>ακόμα κι αν</b> = even if: <b>Ακόμα κι αν έχεις δίκιο, ο τρόπος είναι λάθος.</b></p>`, [
    L('Arguing a case', [
      ['πείθω', '(I) persuade / convince', 'I persuade', 'I convince'],
      ['υποστηρίζω', '(I) support / maintain', 'I support', 'I maintain', 'I argue'],
      ['τεκμηριώνω', '(I) substantiate / back up', 'I substantiate', 'I back up', 'I document'],
      ['ισχυρισμός', 'claim / assertion', 'claim', 'assertion'],
      ['πειστικός', 'convincing / persuasive', 'convincing', 'persuasive'],
      ['όφελος', 'benefit'],
    ], [
      ['Προσπάθησε να με πείσει, αλλά δεν τα κατάφερε.', 'She tried to persuade me, but she did not succeed.', 'He tried to convince me, but he did not manage it.', 'She tried to convince me but failed.', 'He tried to persuade me but failed.'],
      ['Υποστηρίζει ότι ο νόμος είναι άδικος.', 'He maintains that the law is unfair.', 'She argues that the law is unfair.', 'He claims the law is unjust.', 'She maintains that the law is unjust.'],
      ['Πρέπει να τεκμηριώσεις τους ισχυρισμούς σου.', 'You must back up your claims.', 'You need to substantiate your claims.', 'You have to back up your claims.'],
      ['Τα επιχειρήματά του ήταν πολύ πειστικά.', 'His arguments were very convincing.', 'His arguments were very persuasive.'],
      ['Τα οφέλη είναι μεγαλύτερα από το κόστος.', 'The benefits outweigh the cost.', 'The benefits are greater than the cost.', 'The benefits are bigger than the cost.'],
    ]),
    L('Rhetoric', [
      ['ρητορική', 'rhetoric'],
      ['ομιλία', 'speech / talk', 'speech', 'talk'],
      ['ακροατήριο', 'audience'],
      ['υπερβάλλω', '(I) exaggerate', 'I exaggerate'],
      ['επαναλαμβάνω', '(I) repeat', 'I repeat'],
      ['εντύπωση', 'impression'],
    ], [
      ['Η ρητορική γεννήθηκε στην αρχαία Αθήνα.', 'Rhetoric was born in ancient Athens.'],
      ['Η ομιλία του κράτησε μία ώρα χωρίς χαρτί.', 'His speech lasted an hour without notes.', 'His speech lasted one hour without any notes.', 'He spoke for an hour without notes.'],
      ['Ήξερε πώς να κερδίσει το ακροατήριο.', 'She knew how to win over the audience.', 'He knew how to win over the audience.', 'She knew how to win the audience over.'],
      ['Οι πολιτικοί υπερβάλλουν πάντα πριν από τις εκλογές.', 'Politicians always exaggerate before the elections.', 'Politicians always exaggerate before elections.'],
      ['Επαναλαμβάνω: δεν είναι μόνο φτηνό, αλλά και γρήγορο.', 'I repeat: it is not only cheap but also fast.', 'I repeat: it is not just cheap, it is also fast.'],
      ['Η πρώτη εντύπωση μετράει πολύ.', 'First impressions count a lot.', 'The first impression counts for a lot.', 'First impressions matter a lot.'],
    ]),
    L('Conceding a point', [
      ['παραδέχομαι', '(I) admit', 'I admit', 'I concede'],
      ['έστω', 'granted / fine / let us say', 'granted', 'fine', 'let us say'],
      ['αναμφίβολα', 'undoubtedly / without doubt', 'undoubtedly', 'without doubt'],
      ['εν μέρει', 'partly / in part', 'partly', 'in part'],
      ['ακόμα κι αν', 'even if'],
      ['αναγνωρίζω', '(I) recognise / acknowledge', 'I recognise', 'I acknowledge', 'I recognize'],
    ], [
      ['Παραδέχομαι ότι έκανα λάθος.', 'I admit that I made a mistake.', 'I admit I made a mistake.', 'I admit I was wrong.'],
      ['Έστω, το σχέδιο είναι ακριβό. Είναι όμως αναγκαίο.', 'Granted, the plan is expensive. But it is necessary.', 'Fine, the plan is expensive. But it is necessary.'],
      ['Έχεις εν μέρει δίκιο.', 'You are partly right.', 'You are right in part.'],
      ['Ακόμα κι αν έχεις δίκιο, ο τρόπος σου είναι λάθος.', 'Even if you are right, your manner is wrong.', 'Even if you are right, the way you go about it is wrong.', 'Even if you are right, your approach is wrong.'],
      ['Αναγνωρίζω την προσπάθεια, αλλά το αποτέλεσμα δεν είναι καλό.', 'I recognise the effort, but the result is not good.', 'I acknowledge the effort, but the result is not good.', 'I recognize the effort, but the result is not good.'],
      ['Είναι αναμφίβολα η καλύτερη λύση.', 'It is undoubtedly the best solution.', 'It is without doubt the best solution.'],
    ]),
  ], { title: 'Η αγόρευση', lines: [
    ['Καθηγητής', 'Σήμερα κάθε ομάδα θα υποστηρίξει μια θέση. Θέμα: να καταργηθούν οι βαθμοί;', 'Today each team will argue a position. Topic: should marks be abolished?'],
    ['Φωτεινή', 'Οι βαθμοί δημιουργούν άγχος, όχι γνώση. Τα παιδιά μαθαίνουν για το διαγώνισμα, όχι για τη ζωή.', 'Marks create stress, not knowledge. Children learn for the test, not for life.'],
    ['Άρης', 'Παραδέχομαι ότι υπάρχει άγχος. Όμως χωρίς βαθμούς πώς θα ξέρουμε πού βρισκόμαστε;', 'I admit that there is stress. But without marks how will we know where we stand?'],
    ['Φωτεινή', 'Με σχόλια. Ένας δάσκαλος μπορεί να γράψει τι πήγε καλά και τι όχι.', 'With comments. A teacher can write what went well and what did not.'],
    ['Άρης', 'Έστω. Αλλά ένας δάσκαλος με εκατό μαθητές δεν έχει χρόνο για εκατό σχόλια.', 'Granted. But a teacher with a hundred pupils does not have time for a hundred comments.'],
    ['Φωτεινή', 'Τότε το πρόβλημα δεν είναι οι βαθμοί, αλλά οι εκατό μαθητές.', 'Then the problem is not the marks, but the hundred pupils.'],
    ['Καθηγητής', 'Πολύ καλό! Άρη, έχεις απάντηση;', 'Very good! Aris, do you have an answer?'],
    ['Άρης', 'Σε αυτό… οφείλω να πω ότι έχει δίκιο.', 'On that… I have to say she is right.'],
  ], q: [['What was the debate topic?', ['Abolishing marks', 'School uniforms', 'Homework']], ['What does Foteini propose instead of marks?', ['Written comments', 'More tests', 'Nothing at all']], ['How does the debate end?', ['Aris admits she is right', 'Foteini gives up', 'The teacher stops it']]] }),

  U('Law and the state', 'Bureaucracy, regulations and official language', `
    <h3>Official Greek</h3>
    <p>Officialese keeps older forms: <b>εν λόγω</b> = the said, the … in question; <b>δυνάμει</b> + genitive = by virtue of; <b>ως ακολούθως</b> = as follows. Do not use them in conversation.</p>
    <h3>The impersonal passive</h3>
    <p>Notices use the passive third person: <b>Παρακαλούνται οι πολίτες…</b> = Citizens are requested… <b>Απαιτείται…</b> = … is required.</p>
    <h3>Submitting</h3>
    <p><b>υποβάλλω αίτηση</b> = I submit an application, <b>καταθέτω</b> = I file, deposit, <b>εκδίδω</b> = I issue (past <b>εξέδωσα</b>, passive <b>εκδόθηκε</b>).</p>`, [
    L('Bureaucracy', [
      ['υπηρεσία', 'service / department (public)', 'service', 'department', 'office'],
      ['δικαιολογητικά', 'supporting documents', 'documents', 'paperwork'],
      ['πιστοποιητικό', 'certificate'],
      ['υποβάλλω', '(I) submit', 'I submit'],
      ['εκδίδω', '(I) issue / publish', 'I issue', 'I publish'],
      ['σφραγίδα', 'stamp / seal', 'stamp', 'seal'],
    ], [
      ['Η αρμόδια υπηρεσία είναι στον δεύτερο όροφο.', 'The relevant department is on the second floor.', 'The competent department is on the second floor.', 'The relevant office is on the second floor.'],
      ['Φέρατε όλα τα δικαιολογητικά;', 'Did you bring all the supporting documents?', 'Have you brought all the documents?', 'Did you bring all the paperwork?'],
      ['Υπέβαλα την αίτηση ηλεκτρονικά.', 'I submitted the application online.', 'I submitted the application electronically.', 'I have submitted the application online.'],
      ['Το πιστοποιητικό εκδίδεται σε τρεις εργάσιμες μέρες.', 'The certificate is issued in three working days.', 'The certificate is issued within three working days.'],
      ['Λείπει μια σφραγίδα, ελάτε αύριο.', 'A stamp is missing, come back tomorrow.', 'There is a stamp missing, come back tomorrow.', 'A stamp is missing, come tomorrow.'],
    ]),
    L('Regulations', [
      ['κανονισμός', 'regulation'],
      ['διάταξη', 'provision / clause', 'provision', 'clause'],
      ['ισχύω', '(I) apply / am valid', 'I apply', 'I am valid'],
      ['παράβαση', 'violation / offence', 'violation', 'offence', 'offense'],
      ['συμμορφώνομαι', '(I) comply', 'I comply', 'I conform'],
      ['προθεσμία', 'deadline / time limit', 'deadline', 'time limit'],
    ], [
      ['Ο νέος κανονισμός ισχύει από την πρώτη Ιανουαρίου.', 'The new regulation applies from the first of January.', 'The new regulation is in force from the first of January.', 'The new regulation applies from January the first.'],
      ['Σύμφωνα με τη διάταξη αυτή, απαιτείται άδεια.', 'Under this provision, a permit is required.', 'According to this provision, a licence is required.', 'According to this clause, a permit is required.'],
      ['Η παράβαση τιμωρείται με πρόστιμο.', 'The violation is punishable by a fine.', 'The offence is punished with a fine.', 'The violation is punished by a fine.'],
      ['Οι επιχειρήσεις πρέπει να συμμορφωθούν μέσα σε έναν χρόνο.', 'Businesses must comply within a year.', 'Companies have to comply within one year.', 'Businesses must comply within one year.'],
      ['Η προθεσμία λήγει την Παρασκευή.', 'The deadline expires on Friday.', 'The deadline is on Friday.', 'The deadline runs out on Friday.'],
    ]),
    L('Official language', [
      ['εν λόγω', 'in question / the said', 'in question', 'the said', 'aforementioned'],
      ['ανακοίνωση', 'announcement / notice', 'announcement', 'notice', 'statement'],
      ['παρακαλούνται', '(they) are requested', 'are requested', 'are asked'],
      ['απαιτείται', 'is required'],
      ['αρμόδιος', 'competent / responsible / relevant', 'competent', 'responsible', 'relevant'],
      ['ενδιαφερόμενος', 'interested party / applicant', 'interested party', 'interested', 'applicant'],
    ], [
      ['Η εν λόγω απόφαση δημοσιεύτηκε χθες.', 'The decision in question was published yesterday.', 'The said decision was published yesterday.', 'The aforementioned decision was published yesterday.'],
      ['Παρακαλούνται οι επιβάτες να έχουν μαζί τους την ταυτότητα.', 'Passengers are requested to carry their ID.', 'Passengers are asked to have their ID with them.', 'Passengers are requested to have their identity cards with them.'],
      ['Για την έκδοση διαβατηρίου απαιτείται φυσική παρουσία.', 'Issuing a passport requires you to appear in person.', 'Personal attendance is required for the issue of a passport.', 'You must appear in person for a passport to be issued.'],
      ['Οι ενδιαφερόμενοι μπορούν να απευθυνθούν στην αρμόδια υπηρεσία.', 'Interested parties may contact the relevant department.', 'Those interested can contact the relevant office.', 'Applicants may apply to the competent department.'],
      ['Η ανακοίνωση είναι γραμμένη σε δύσκολη γλώσσα.', 'The notice is written in difficult language.', 'The announcement is written in difficult language.', 'The notice is written in hard language.'],
    ]),
  ], { title: 'Η πέμπτη σφραγίδα', lines: [
    ['Υπάλληλος', 'Επόμενος! Τι θέλετε;', 'Next! What do you want?'],
    ['Τζον', 'Θέλω άδεια διαμονής. Έχω εδώ όλα τα δικαιολογητικά.', 'I want a residence permit. I have all the documents here.'],
    ['Υπάλληλος', 'Το πιστοποιητικό γέννησης θέλει επίσημη μετάφραση.', 'The birth certificate needs an official translation.'],
    ['Τζον', 'Το έχω μεταφράσει. Εδώ είναι, με σφραγίδα.', 'I have had it translated. Here it is, with a stamp.'],
    ['Υπάλληλος', 'Η σφραγίδα πρέπει να είναι του δικηγόρου, όχι του μεταφραστή.', "The stamp must be the lawyer's, not the translator's."],
    ['Τζον', 'Στο μέιλ σας γράφατε του μεταφραστή!', "In your email you wrote the translator's!"],
    ['Υπάλληλος', 'Ο κανονισμός άλλαξε την Τρίτη. Δεν διαβάσατε την ανακοίνωση;', 'The regulation changed on Tuesday. Did you not read the notice?'],
    ['Τζον', 'Ευτυχώς διάβασα τον Καφκά πριν έρθω στην Ελλάδα. Είμαι προετοιμασμένος.', 'Luckily I read Kafka before coming to Greece. I am prepared.'],
  ], q: [['What does John want?', ['A residence permit', 'A passport', 'A driving licence']], ['What is wrong with his document?', ["The stamp is the translator's, not the lawyer's", 'It is in English', 'It is too old']], ['When did the regulation change?', ['On Tuesday', 'Last year', 'This morning']]] }),

  U('The mind', 'Psychology, emotions and behaviour', `
    <h3>Reflexive feelings</h3>
    <p>Many feelings are passive-looking verbs: <b>ντρέπομαι</b> (I am ashamed), <b>απογοητεύομαι</b> (I am disappointed), <b>ενοχλούμαι</b> (I am bothered). The cause follows <b>για</b> or <b>με</b>.</p>
    <h3>It makes me…</h3>
    <p><b>με κάνει να</b> + verb: <b>Η μουσική με κάνει να ηρεμώ.</b> = Music makes me calm down.</p>
    <h3>As if</h3>
    <p><b>σαν να</b> = as if: <b>Φέρεται σαν να μη συνέβη τίποτα.</b> = He behaves as if nothing happened.</p>`, [
    L('Psychology', [
      ['ψυχολογία', 'psychology'],
      ['συνείδηση', 'consciousness / conscience', 'consciousness', 'conscience'],
      ['μνήμη', 'memory'],
      ['ασυνείδητο', 'the unconscious', 'unconscious'],
      ['αντίληψη', 'perception / understanding', 'perception', 'understanding'],
      ['κατάθλιψη', 'depression'],
    ], [
      ['Σπούδασε ψυχολογία στη Θεσσαλονίκη.', 'She studied psychology in Thessaloniki.', 'He studied psychology in Thessaloniki.'],
      ['Δεν έχει καθαρή συνείδηση.', 'He does not have a clear conscience.', 'She does not have a clear conscience.', 'His conscience is not clear.'],
      ['Η μνήμη μας μάς ξεγελάει συχνά.', 'Our memory often deceives us.', 'Our memory often tricks us.', 'Our memory often plays tricks on us.'],
      ['Ο Φρόιντ μίλησε πρώτος για το ασυνείδητο.', 'Freud was the first to talk about the unconscious.', 'Freud first spoke about the unconscious.'],
      ['Η κατάθλιψη είναι ασθένεια, όχι αδυναμία.', 'Depression is an illness, not a weakness.', 'Depression is a disease, not a weakness.'],
    ]),
    L('Emotions', [
      ['συναίσθημα', 'emotion / feeling', 'emotion', 'feeling'],
      ['ντρέπομαι', '(I) am ashamed / embarrassed', 'I am ashamed', 'I am embarrassed', 'I am shy'],
      ['ενοχή', 'guilt'],
      ['ζήλια', 'jealousy / envy', 'jealousy', 'envy'],
      ['ανακούφιση', 'relief'],
      ['νοσταλγία', 'nostalgia / homesickness', 'nostalgia', 'homesickness'],
    ], [
      ['Δεν ξέρει να εκφράζει τα συναισθήματά του.', 'He does not know how to express his feelings.', 'He cannot express his emotions.', 'He does not know how to express his emotions.'],
      ['Ντρέπομαι για αυτό που είπα.', 'I am ashamed of what I said.', 'I am embarrassed about what I said.'],
      ['Νιώθω ενοχές που δεν τηλεφώνησα στη μητέρα μου.', 'I feel guilty that I did not call my mother.', 'I feel guilty for not calling my mother.', 'I feel guilty about not phoning my mother.'],
      ['Η ζήλια καταστρέφει τις σχέσεις.', 'Jealousy destroys relationships.', 'Jealousy ruins relationships.'],
      ['Ένιωσα μεγάλη ανακούφιση όταν άκουσα τη φωνή της.', 'I felt great relief when I heard her voice.', 'I felt huge relief when I heard her voice.', 'I was very relieved when I heard her voice.'],
      ['Οι μετανάστες ζουν με τη νοσταλγία της πατρίδας.', 'Emigrants live with longing for their homeland.', 'Migrants live with homesickness for their homeland.', 'Emigrants live with nostalgia for their homeland.'],
    ]),
    L('Behaviour', [
      ['συμπεριφορά', 'behaviour / behavior', 'behaviour', 'behavior', 'conduct'],
      ['φέρομαι', '(I) behave / treat', 'I behave', 'I treat'],
      ['αντιδρώ', '(I) react', 'I react'],
      ['παρορμητικός', 'impulsive'],
      ['ντροπαλός', 'shy'],
      ['επιθετικός', 'aggressive'],
    ], [
      ['Η συμπεριφορά του ήταν απαράδεκτη.', 'His behaviour was unacceptable.', 'His behavior was unacceptable.', 'His conduct was unacceptable.'],
      ['Φέρεται σαν να μη συνέβη τίποτα.', 'He behaves as if nothing happened.', 'She behaves as if nothing happened.', 'He acts as if nothing had happened.', 'She acts as if nothing had happened.'],
      ['Πώς αντέδρασε όταν του το είπες;', 'How did he react when you told him?'],
      ['Είναι πολύ παρορμητική και μετά το μετανιώνει.', 'She is very impulsive and then regrets it.', 'She is very impulsive and regrets it afterwards.'],
      ['Ως παιδί ήμουν πολύ ντροπαλός.', 'As a child I was very shy.', '~Ως παιδί ήμουν πολύ ντροπαλή.'],
      ['Ο σκύλος δεν είναι επιθετικός, απλώς φοβάται.', 'The dog is not aggressive, it is just scared.', 'The dog is not aggressive, it is just afraid.'],
    ]),
  ], { title: 'Στον ψυχολόγο', lines: [
    ['Ψυχολόγος', 'Πώς νιώσατε αυτή την εβδομάδα;', 'How did you feel this week?'],
    ['Πέτρος', 'Καλύτερα. Αλλά την Τετάρτη θύμωσα πάλι με τον γιο μου για το τίποτα.', 'Better. But on Wednesday I got angry with my son again over nothing.'],
    ['Ψυχολόγος', 'Τι έγινε ακριβώς;', 'What exactly happened?'],
    ['Πέτρος', 'Ξέχασε το μπουφάν του στο σχολείο. Του φώναξα σαν να είχε κάνει έγκλημα.', 'He forgot his jacket at school. I shouted at him as if he had committed a crime.'],
    ['Ψυχολόγος', 'Και μετά;', 'And then?'],
    ['Πέτρος', 'Μετά ένιωσα ενοχές. Ντράπηκα. Ο πατέρας μου έτσι φερόταν σε μένα.', 'Then I felt guilty. I was ashamed. My father treated me like that.'],
    ['Ψυχολόγος', 'Το ότι το βλέπετε είναι ήδη ένα μεγάλο βήμα.', 'The fact that you can see it is already a big step.'],
    ['Πέτρος', 'Του ζήτησα συγγνώμη. Μου είπε «δεν πειράζει, μπαμπά». Λίγο έλειψε να κλάψω.', 'I apologised to him. He said "it does not matter, Dad". I almost cried.'],
  ], q: [["What did Petros's son forget?", ['His jacket', 'His books', 'His phone']], ['How did Petros feel afterwards?', ['Guilty and ashamed', 'Happy', 'Indifferent']], ['What did his son say?', ['That it did not matter', 'That he was angry', 'Nothing']]] }),

  U('The wider world', 'Globalisation, geopolitics and international relations', `
    <h3>Abstract -ισμός</h3>
    <p>Nouns in <b>-ισμός</b> are masculine: <b>ο εθνικισμός</b>, <b>ο προστατευτισμός</b>, <b>ο τουρισμός</b>. People in <b>-ιστής</b>: <b>ο εθνικιστής</b>.</p>
    <h3>Each other</h3>
    <p><b>ο ένας τον άλλον</b> = each other: <b>Οι δύο χώρες κατηγορούν η μία την άλλη.</b> (feminine because <b>χώρα</b> is feminine).</p>
    <h3>With regard to</h3>
    <p><b>όσον αφορά</b> + object form = as regards: <b>όσον αφορά την ενέργεια</b>. <b>σε σχέση με</b> = in relation to.</p>`, [
    L('Globalisation', [
      ['παγκοσμιοποίηση', 'globalisation / globalization', 'globalisation', 'globalization'],
      ['πολυεθνική', 'multinational (company)', 'multinational', 'multinational company'],
      ['εμπόριο', 'trade / commerce', 'trade', 'commerce'],
      ['αγορά', 'market / purchase', 'market', 'purchase'],
      ['αλυσίδα', 'chain'],
      ['εξάρτηση', 'dependence / dependency', 'dependence', 'dependency'],
    ], [
      ['Η παγκοσμιοποίηση έφερε κερδισμένους και χαμένους.', 'Globalisation brought winners and losers.', 'Globalization created winners and losers.', 'Globalisation has produced winners and losers.'],
      ['Οι πολυεθνικές πληρώνουν ελάχιστους φόρους.', 'Multinationals pay very little tax.', 'Multinational companies pay hardly any tax.', 'Multinationals pay minimal taxes.'],
      ['Το παγκόσμιο εμπόριο σταμάτησε στην πανδημία.', 'Global trade stopped during the pandemic.', 'World trade came to a halt in the pandemic.'],
      ['Η αλυσίδα εφοδιασμού είναι πολύ εύθραυστη.', 'The supply chain is very fragile.', 'Supply chains are very fragile.'],
      ['Η Ευρώπη θέλει να μειώσει την εξάρτησή της από το φυσικό αέριο.', 'Europe wants to reduce its dependence on natural gas.', 'Europe wants to cut its dependency on natural gas.'],
    ]),
    L('Geopolitics', [
      ['γεωπολιτική', 'geopolitics'],
      ['σύγκρουση', 'conflict / clash', 'conflict', 'clash', 'collision'],
      ['κυριαρχία', 'sovereignty / dominance', 'sovereignty', 'dominance'],
      ['εθνικισμός', 'nationalism'],
      ['ένταση', 'tension'],
      ['απειλή', 'threat'],
    ], [
      ['Η Ελλάδα βρίσκεται σε μια δύσκολη γεωπολιτική θέση.', 'Greece is in a difficult geopolitical position.', 'Greece is in a difficult geopolitical location.'],
      ['Η σύγκρουση κρατάει ήδη δύο χρόνια.', 'The conflict has already lasted two years.', 'The conflict has been going on for two years already.'],
      ['Καμία χώρα δεν θα δεχτεί να χάσει την κυριαρχία της.', 'No country will accept losing its sovereignty.', 'No country will agree to lose its sovereignty.'],
      ['Ο εθνικισμός ανεβαίνει σε όλη την ήπειρο.', 'Nationalism is rising across the continent.', 'Nationalism is on the rise across the continent.'],
      ['Η ένταση στο Αιγαίο έπεσε μετά τις συνομιλίες.', 'Tension in the Aegean eased after the talks.', 'Tension in the Aegean fell after the talks.', 'Tensions in the Aegean decreased after the talks.'],
      ['Η κλιματική αλλαγή είναι απειλή για την ασφάλεια.', 'Climate change is a security threat.', 'Climate change is a threat to security.'],
    ]),
    L('International relations', [
      ['διπλωματία', 'diplomacy'],
      ['πρεσβεία', 'embassy'],
      ['κυρώσεις', 'sanctions'],
      ['σύμμαχος', 'ally'],
      ['συνθήκη', 'treaty'],
      ['κατηγορώ', '(I) accuse / blame', 'I accuse', 'I blame'],
    ], [
      ['Η διπλωματία είναι η τέχνη του εφικτού.', 'Diplomacy is the art of the possible.'],
      ['Πήγα στην πρεσβεία για βίζα.', 'I went to the embassy for a visa.', 'I went to the embassy to get a visa.'],
      ['Η Ένωση επέβαλε νέες κυρώσεις.', 'The Union imposed new sanctions.', 'The Union has imposed new sanctions.'],
      ['Οι δύο χώρες είναι σύμμαχοι εδώ και δεκαετίες.', 'The two countries have been allies for decades.', 'The two countries have been allied for decades.'],
      ['Η συνθήκη υπογράφηκε στη Λωζάνη.', 'The treaty was signed in Lausanne.'],
      ['Οι δύο κυβερνήσεις κατηγορούν η μία την άλλη.', 'The two governments blame each other.', 'The two governments accuse each other.', 'The two governments are blaming each other.'],
    ]),
  ], { title: 'Το λιμάνι', lines: [
    ['Δημοσιογράφος', 'Το λιμάνι ανήκει πλέον σε ξένη εταιρεία. Είναι αυτό καλό για την πόλη;', 'The port now belongs to a foreign company. Is that good for the city?'],
    ['Οικονομολόγος', 'Από τη μία, οι επενδύσεις έφεραν θέσεις εργασίας και περισσότερα πλοία.', 'On the one hand, the investment brought jobs and more ships.'],
    ['Δημοσιογράφος', 'Και από την άλλη;', 'And on the other?'],
    ['Οικονομολόγος', 'Από την άλλη, μια στρατηγική υποδομή ελέγχεται από άλλο κράτος.', 'On the other, a strategic piece of infrastructure is controlled by another state.'],
    ['Δημοσιογράφος', 'Οι σύμμαχοί μας ανησυχούν;', 'Are our allies worried?'],
    ['Οικονομολόγος', 'Πολύ. Αλλά όταν η χώρα χρειαζόταν χρήματα, δεν προσφέρθηκε κανείς άλλος.', 'Very. But when the country needed money, nobody else came forward.'],
    ['Δημοσιογράφος', 'Δηλαδή δεν υπήρχε εναλλακτική;', 'So there was no alternative?'],
    ['Οικονομολόγος', 'Υπήρχε: να μείνει το λιμάνι άδειο. Αυτή είναι η παγκοσμιοποίηση.', 'There was: for the port to stay empty. That is globalisation.'],
  ], q: [['Who owns the port now?', ['A foreign company', 'The city', 'The Greek state']], ['What good did the investment bring?', ['Jobs and more ships', 'Lower taxes', 'A new airport']], ['What was the only alternative?', ['Leaving the port empty', 'Selling it to an ally', 'Closing the city']]] }),

  U('Technology and ethics', 'Artificial intelligence, privacy and responsibility', `
    <h3>Who is to blame?</h3>
    <p><b>ευθύνεται</b> = is responsible, is to blame: <b>Ποιος ευθύνεται για το λάθος;</b> Compare <b>υπεύθυνος</b> (the person in charge).</p>
    <h3>Whether… or</h3>
    <p><b>είτε… είτε</b> = either… or, whether… or: <b>είτε το θέλουμε είτε όχι</b> = whether we like it or not.</p>
    <h3>New words, old roots</h3>
    <p>Greek builds tech words from old roots: <b>αλγόριθμος</b> (from al-Khwarizmi via Greek <b>αριθμός</b>), <b>τεχνητή νοημοσύνη</b> = artificial intelligence, <b>ιδιωτικότητα</b> = privacy.</p>`, [
    L('Artificial intelligence', [
      ['τεχνητή νοημοσύνη', 'artificial intelligence', 'AI'],
      ['αλγόριθμος', 'algorithm'],
      ['αυτοματοποίηση', 'automation'],
      ['εκπαιδεύω', '(I) train / educate', 'I train', 'I educate'],
      ['προκατάληψη', 'bias / prejudice', 'bias', 'prejudice'],
      ['αντικαθιστώ', '(I) replace', 'I replace'],
    ], [
      ['Η τεχνητή νοημοσύνη αλλάζει τον τρόπο που δουλεύουμε.', 'Artificial intelligence is changing the way we work.', 'AI is changing the way we work.', 'Artificial intelligence is changing how we work.'],
      ['Ο αλγόριθμος αποφασίζει τι βλέπουμε.', 'The algorithm decides what we see.'],
      ['Η αυτοματοποίηση θα αντικαταστήσει πολλές δουλειές.', 'Automation will replace many jobs.'],
      ['Το σύστημα εκπαιδεύτηκε με εκατομμύρια κείμενα.', 'The system was trained on millions of texts.', 'The system was trained with millions of texts.'],
      ['Τα δεδομένα έχουν προκαταλήψεις, άρα και το μοντέλο.', 'The data have biases, so the model does too.', 'The data has biases, so the model does too.', 'The data are biased, and so is the model.'],
    ]),
    L('Privacy', [
      ['ιδιωτικότητα', 'privacy'],
      ['δεδομένα', 'data'],
      ['παρακολούθηση', 'surveillance / monitoring', 'surveillance', 'monitoring'],
      ['συγκατάθεση', 'consent'],
      ['παραβίαση', 'breach / violation (of data, rules)', 'breach', 'data breach'],
      ['ανώνυμος', 'anonymous'],
    ], [
      ['Η ιδιωτικότητα είναι ανθρώπινο δικαίωμα.', 'Privacy is a human right.'],
      ['Ποιος έχει πρόσβαση στα δεδομένα μου;', 'Who has access to my data?'],
      ['Οι κάμερες παρακολούθησης είναι παντού.', 'Surveillance cameras are everywhere.', 'There are surveillance cameras everywhere.', 'CCTV cameras are everywhere.'],
      ['Χωρίς τη ρητή συγκατάθεσή σας δεν μπορούν να χρησιμοποιήσουν τα στοιχεία σας.', 'Without your explicit consent they cannot use your details.', 'They cannot use your data without your explicit consent.'],
      ['Η παραβίαση αφορά δύο εκατομμύρια χρήστες.', 'The breach affects two million users.', 'The data breach concerns two million users.'],
      ['Η έρευνα ήταν ανώνυμη.', 'The survey was anonymous.', 'The research was anonymous.'],
    ]),
    L('Responsibility', [
      ['ηθική', 'ethics / morality', 'ethics', 'morality'],
      ['ευθύνομαι', '(I) am responsible / to blame', 'I am responsible', 'I am to blame'],
      ['διαφάνεια', 'transparency'],
      ['ρυθμίζω', '(I) regulate / adjust', 'I regulate', 'I adjust', 'I set'],
      ['καταχρώμαι', '(I) abuse / misuse', 'I abuse', 'I misuse'],
      ['λογοδοτώ', '(I) am accountable / answer for', 'I am accountable', 'I answer for'],
    ], [
      ['Η ηθική πρέπει να προηγείται της τεχνολογίας.', 'Ethics must come before technology.', 'Ethics should come before technology.'],
      ['Ποιος ευθύνεται αν το αυτόνομο αυτοκίνητο προκαλέσει ατύχημα;', 'Who is responsible if the self-driving car causes an accident?', 'Who is to blame if the driverless car causes an accident?'],
      ['Ζητάμε περισσότερη διαφάνεια από τις εταιρείες.', 'We demand more transparency from the companies.', 'We are asking companies for more transparency.'],
      ['Η Ευρώπη προσπαθεί να ρυθμίσει την τεχνητή νοημοσύνη.', 'Europe is trying to regulate artificial intelligence.', 'Europe is trying to regulate AI.'],
      ['Κάποιοι καταχρώνται την εμπιστοσύνη των χρηστών.', "Some abuse the users' trust.", 'Some people abuse the trust of users.', 'Some misuse the trust of users.'],
      ['Είτε το θέλουν είτε όχι, θα πρέπει να λογοδοτήσουν.', 'Whether they like it or not, they will have to be accountable.', 'Whether they like it or not, they will have to answer for it.'],
    ]),
  ], { title: 'Ο βοηθός', lines: [
    ['Νεφέλη', 'Το καινούργιο σου πρόγραμμα έγραψε την εργασία σου;', 'Did your new program write your essay?'],
    ['Στέλιος', 'Όχι όλη. Μου έδωσε ιδέες και διόρθωσε τα λάθη μου.', 'Not all of it. It gave me ideas and corrected my mistakes.'],
    ['Νεφέλη', 'Και ο καθηγητής το ξέρει;', 'And does the teacher know?'],
    ['Στέλιος', 'Το έγραψα στην πρώτη σελίδα. Θέλω να είμαι ειλικρινής.', 'I wrote it on the first page. I want to be honest.'],
    ['Νεφέλη', 'Κι αν σου έδωσε λάθος πληροφορίες;', 'And what if it gave you wrong information?'],
    ['Στέλιος', 'Τις έλεγξα όλες. Δύο ήταν εντελώς επινοημένες!', 'I checked them all. Two were completely made up!'],
    ['Νεφέλη', 'Βλέπεις; Η ευθύνη μένει σε σένα.', 'You see? The responsibility stays with you.'],
    ['Στέλιος', 'Ακριβώς. Ο βοηθός βοηθάει, αλλά την υπογραφή τη βάζω εγώ.', 'Exactly. The assistant helps, but I am the one who signs.'],
  ], q: [['What did the program do?', ['Gave ideas and corrected mistakes', 'Wrote the whole essay', 'Nothing useful']], ['Where did Stelios mention the program?', ['On the first page', 'In an email to the teacher', 'Nowhere']], ['What did he find when checking?', ['Two pieces were made up', 'Everything was correct', 'The essay was too short']]] }),

  U('Language and literature', 'Style, idioms and the classics', `
    <h3>Diglossia</h3>
    <p>For two centuries Greece argued between <b>καθαρεύουσα</b> (a purified, archaising form) and <b>δημοτική</b> (the spoken language). Δημοτική became official in 1976, but many learned forms survive: <b>εν τάξει</b>, <b>εν πάση περιπτώσει</b>.</p>
    <h3>Idioms with body parts</h3>
    <p><b>Μου έφυγε το μυαλό</b> = I lost my mind (with surprise). <b>Τα έχω χαμένα</b> = I am confused. <b>Έχει μεγάλη καρδιά</b> = He is generous.</p>
    <h3>Ancient words in the modern language</h3>
    <p>School pupils still read Homer and Plato in the original at school, so phrases like <b>γνῶθι σαυτόν</b> (know thyself) are known to everyone.</p>`, [
    L('Style', [
      ['ύφος', 'style (of writing)', 'style', 'tone'],
      ['λογοτεχνία', 'literature'],
      ['αφήγηση', 'narration / narrative', 'narration', 'narrative', 'storytelling'],
      ['αφηγητής', 'narrator'],
      ['λυρικός', 'lyrical / lyric', 'lyrical', 'lyric'],
      ['καθαρεύουσα', 'Katharevousa (formal Greek)', 'Katharevousa', 'formal Greek'],
    ], [
      ['Το ύφος του είναι λιτό και ακριβές.', 'His style is spare and precise.', 'His style is simple and precise.', 'His style is sparse and precise.'],
      ['Η νεοελληνική λογοτεχνία έχει δύο νομπελίστες ποιητές.', 'Modern Greek literature has two Nobel-winning poets.', 'Modern Greek literature has two Nobel Prize-winning poets.'],
      ['Η αφήγηση γίνεται σε πρώτο πρόσωπο.', 'The narration is in the first person.', 'The story is told in the first person.', 'The narrative is in the first person.'],
      ['Ο αφηγητής δεν λέει πάντα την αλήθεια.', 'The narrator does not always tell the truth.'],
      ['Τα παλιά έγγραφα είναι γραμμένα στην καθαρεύουσα.', 'The old documents are written in Katharevousa.', 'Old documents are written in Katharevousa.'],
      ['Ο τόνος του ποιήματος είναι λυρικός και μελαγχολικός.', 'The tone of the poem is lyrical and melancholic.', 'The tone of the poem is lyrical and melancholy.'],
    ]),
    L('Idioms', [
      ['έκφραση', 'expression / phrase', 'expression', 'phrase'],
      ['σχήμα λόγου', 'figure of speech'],
      ['κυριολεκτικά', 'literally'],
      ['μυαλό', 'mind / brain', 'mind', 'brain'],
      ['τα έχω χαμένα', '(I) am confused / at a loss', 'I am confused', 'I am at a loss', 'I am bewildered'],
      ['καρφί', 'nail (metal)', 'nail'],
    ], [
      ['Αυτή η έκφραση δεν μεταφράζεται.', 'This expression cannot be translated.', 'This expression does not translate.', 'This phrase cannot be translated.'],
      ['Είναι σχήμα λόγου, δεν το εννοώ κυριολεκτικά.', 'It is a figure of speech, I do not mean it literally.', 'It is a figure of speech; I do not mean it literally.'],
      ['Μου έφυγε το μυαλό όταν το είδα!', 'It blew my mind when I saw it!', 'I was stunned when I saw it!', 'My mind was blown when I saw it!'],
      ['Με τόσες αλλαγές τα έχω χαμένα.', 'With so many changes I am confused.', 'With so many changes I am at a loss.', 'With all these changes I am completely lost.'],
      ['Δεν μου καίγεται καρφί.', 'I could not care less.', 'I do not care at all.', 'I could not care less about it.'],
    ]),
    L('The classics', [
      ['κλασικά', 'the classics', 'classics'],
      ['έπος', 'epic (poem)', 'epic', 'epic poem'],
      ['τραγωδία', 'tragedy'],
      ['κωμωδία', 'comedy'],
      ['μετάφραση', 'translation'],
      ['πρωτότυπο', 'original (text)', 'original'],
    ], [
      ['Στο σχολείο διαβάσαμε όλα τα κλασικά.', 'At school we read all the classics.', 'We read all the classics at school.'],
      ['Η Οδύσσεια είναι το πιο γνωστό έπος του κόσμου.', "The Odyssey is the world's best-known epic.", 'The Odyssey is the most famous epic in the world.'],
      ['Οι αρχαίες τραγωδίες παίζονται ακόμα στην Επίδαυρο.', 'Ancient tragedies are still performed at Epidaurus.', 'The ancient tragedies are still staged at Epidaurus.'],
      ['Ο Αριστοφάνης έγραφε κωμωδίες για τους πολιτικούς της εποχής του.', 'Aristophanes wrote comedies about the politicians of his time.', 'Aristophanes used to write comedies about the politicians of his day.'],
      ['Διάβασα τον Όμηρο σε μετάφραση, όχι στο πρωτότυπο.', 'I read Homer in translation, not in the original.', 'I read Homer in a translation, not in the original.'],
    ]),
  ], { title: 'Η λέσχη ανάγνωσης', lines: [
    ['Ρένα', 'Λοιπόν, τι σας φάνηκε ο Καζαντζάκης;', 'So, what did you think of Kazantzakis?'],
    ['Μιχάλης', 'Ο Ζορμπάς μου έφυγε το μυαλό. Τι άνθρωπος!', 'Zorba blew my mind. What a man!'],
    ['Ρένα', 'Και ο αφηγητής; Ο «αφεντικός», που μόνο διαβάζει;', 'And the narrator? The "boss", who only reads?'],
    ['Μιχάλης', 'Ήμουν εγώ. Δεκαπέντε χρόνια διαβάζω για τη ζωή αντί να τη ζω.', 'He was me. For fifteen years I have been reading about life instead of living it.'],
    ['Ρένα', 'Και το ύφος; Εγώ το βρήκα λίγο βαρύ.', 'And the style? I found it a little heavy.'],
    ['Μιχάλης', 'Βαρύ, αλλά λυρικό. Εκείνη η σκηνή με τον χορό στην παραλία…', 'Heavy, but lyrical. That scene with the dance on the beach…'],
    ['Ρένα', 'Αυτή δεν υπάρχει έτσι στο βιβλίο. Είναι από την ταινία!', 'That scene is not like that in the book. It is from the film!'],
    ['Μιχάλης', 'Ε, τα έχω λίγο χαμένα. Είδα την ταινία πριν διαβάσω το βιβλίο.', 'Well, I am a bit confused. I saw the film before reading the book.'],
  ], q: [['Which author are they discussing?', ['Kazantzakis', 'Homer', 'Seferis']], ['Why does Michalis identify with the narrator?', ['He reads about life instead of living it', 'He is also a boss', 'He lives in Crete']], ['Where is the beach dance scene from?', ['The film', 'The first chapter', 'Another novel']]] }),

  U('Medicine and bioethics', 'Treatment, the health system and hard choices', `
    <h3>Should it be allowed?</h3>
    <p><b>Πρέπει να επιτρέπεται;</b> = Should it be allowed? <b>Θα έπρεπε να</b> = ought to: <b>Θα έπρεπε να αποφασίζει ο ασθενής.</b></p>
    <h3>Without… : χωρίς να</h3>
    <p><b>χωρίς να</b> + verb: <b>χωρίς να ρωτήσουν τον ασθενή</b> = without asking the patient.</p>
    <h3>Life and death words</h3>
    <p><b>ευθανασία</b>, <b>δωρεά οργάνων</b> (organ donation), <b>θεραπεία</b> (treatment, also therapy) and <b>ίαση</b> (cure, learned) all come from ancient roots.</p>`, [
    L('Treatment', [
      ['θεραπεία', 'treatment / therapy', 'treatment', 'therapy', 'cure'],
      ['ασθενής', 'patient'],
      ['διάγνωση', 'diagnosis'],
      ['παρενέργεια', 'side effect'],
      ['φάρμακο', 'medicine / drug', 'medicine', 'drug', 'medication'],
      ['αναρρώνω', '(I) recover / convalesce', 'I recover', 'I convalesce'],
    ], [
      ['Η θεραπεία κράτησε έξι μήνες.', 'The treatment lasted six months.'],
      ['Ο ασθενής έχει δικαίωμα να ξέρει την αλήθεια.', 'The patient has the right to know the truth.', 'The patient has a right to know the truth.'],
      ['Η έγκαιρη διάγνωση σώζει ζωές.', 'Early diagnosis saves lives.', 'An early diagnosis saves lives.'],
      ['Αυτό το φάρμακο έχει πολλές παρενέργειες.', 'This medicine has many side effects.', 'This drug has a lot of side effects.'],
      ['Αναρρώνει στο σπίτι μετά την εγχείρηση.', 'She is recovering at home after the operation.', 'He is recovering at home after the operation.', 'She is recovering at home after surgery.'],
    ]),
    L('In the hospital', [
      ['εντατική', 'intensive care', 'ICU'],
      ['επείγοντα', 'emergency department / A&E', 'emergency department', 'emergency room', 'A&E'],
      ['κλίνη', 'hospital bed', 'bed'],
      ['ειδικευόμενος', 'junior doctor / resident', 'junior doctor', 'resident', 'intern'],
      ['φακελάκι', 'bribe to a doctor (little envelope)', 'bribe', 'little envelope'],
      ['υποστελέχωση', 'understaffing'],
    ], [
      ['Έμεινε τρεις μέρες στην εντατική.', 'She spent three days in intensive care.', 'He spent three days in intensive care.', 'She was in intensive care for three days.'],
      ['Στα επείγοντα περιμέναμε έξι ώρες.', 'In A&E we waited six hours.', 'We waited six hours in the emergency department.', 'In the emergency room we waited six hours.'],
      ['Το νοσοκομείο δεν έχει ελεύθερες κλίνες.', 'The hospital has no free beds.', 'The hospital has no available beds.'],
      ['Οι ειδικευόμενοι κάνουν εφημερίες είκοσι τεσσάρων ωρών.', 'Junior doctors work twenty-four-hour shifts.', 'Residents do twenty-four-hour shifts.'],
      ['Το φακελάκι είναι παράνομο, αλλά δεν έχει εξαφανιστεί.', 'The little envelope is illegal, but it has not disappeared.', 'Bribing doctors is illegal, but it has not disappeared.'],
      ['Η υποστελέχωση είναι το μεγαλύτερο πρόβλημα των νοσοκομείων.', 'Understaffing is the biggest problem in hospitals.', "Understaffing is the hospitals' biggest problem."],
    ]),
    L('Hard choices', [
      ['βιοηθική', 'bioethics'],
      ['ευθανασία', 'euthanasia'],
      ['δωρητής', 'donor'],
      ['μεταμόσχευση', 'transplant'],
      ['αξιοπρέπεια', 'dignity'],
      ['δίλημμα', 'dilemma'],
    ], [
      ['Η βιοηθική εξετάζει τα όρια της ιατρικής.', 'Bioethics examines the limits of medicine.', 'Bioethics looks at the limits of medicine.'],
      ['Η ευθανασία δεν επιτρέπεται στην Ελλάδα.', 'Euthanasia is not permitted in Greece.', 'Euthanasia is not allowed in Greece.'],
      ['Έγινε δωρητής οργάνων μετά τον θάνατο του φίλου του.', 'He became an organ donor after his friend died.', "He became an organ donor after his friend's death."],
      ['Περιμένει μεταμόσχευση νεφρού δύο χρόνια.', 'She has been waiting two years for a kidney transplant.', 'He has been waiting for a kidney transplant for two years.'],
      ['Κάθε άνθρωπος έχει δικαίωμα να πεθάνει με αξιοπρέπεια.', 'Every person has the right to die with dignity.', 'Everyone has the right to die with dignity.'],
      ['Οι γιατροί βρέθηκαν μπροστά σε ένα δύσκολο δίλημμα.', 'The doctors faced a difficult dilemma.', 'The doctors were faced with a difficult dilemma.'],
    ]),
  ], { title: 'Η απόφαση', lines: [
    ['Γιατρός', 'Η θεραπεία δεν δουλεύει όπως ελπίζαμε. Υπάρχει μια πειραματική επιλογή.', 'The treatment is not working as we hoped. There is an experimental option.'],
    ['Κόρη', 'Τι κινδύνους έχει;', 'What risks does it have?'],
    ['Γιατρός', 'Σοβαρές παρενέργειες. Και καμία εγγύηση ότι θα πετύχει.', 'Serious side effects. And no guarantee that it will work.'],
    ['Κόρη', 'Ο πατέρας μου είναι ογδόντα πέντε χρονών. Είναι κουρασμένος.', 'My father is eighty-five. He is tired.'],
    ['Γιατρός', 'Η απόφαση δεν είναι δική μου, ούτε δική σας. Είναι δική του.', 'The decision is not mine, nor yours. It is his.'],
    ['Κόρη', 'Του μιλήσατε;', 'Have you spoken to him?'],
    ['Γιατρός', 'Ναι. Μου είπε ότι θέλει να γυρίσει σπίτι, να δει τη θάλασσα από το μπαλκόνι του.', 'Yes. He told me he wants to go home, to see the sea from his balcony.'],
    ['Κόρη', 'Τότε αυτό θα κάνουμε. Με αξιοπρέπεια, όπως έζησε.', 'Then that is what we will do. With dignity, as he lived.'],
  ], q: [['What does the doctor offer?', ['An experimental treatment', 'A transplant', 'A new hospital']], ['How old is the father?', ['Eighty-five', 'Seventy', 'Ninety-five']], ['What does the father want?', ['To go home and see the sea', 'To try the new treatment', 'To move abroad']]] }),

  U('Cities and architecture', 'Urban planning, housing and public space', `
    <h3>The antiparochi system</h3>
    <p>Most Greek blocks of flats were built by <b>αντιπαροχή</b>: an owner gave land to a builder in exchange for some of the flats. Hence the endless white <b>πολυκατοικίες</b> of Athens.</p>
    <h3>Should have</h3>
    <p><b>θα έπρεπε να είχαν</b> + participle-like form = they should have: <b>Θα έπρεπε να είχαν σχεδιάσει περισσότερα πάρκα.</b></p>
    <h3>Where: όπου</h3>
    <p><b>όπου</b> = where (relative): <b>η πλατεία όπου παίζαμε</b> = the square where we used to play.</p>`, [
    L('Urban planning', [
      ['πολεοδομία', 'urban planning / planning department', 'urban planning', 'town planning'],
      ['αυθαίρετο', 'illegal building', 'illegal building', 'unlicensed building'],
      ['πεζόδρομος', 'pedestrian street', 'pedestrian zone'],
      ['κυκλοφορία', 'traffic / circulation', 'traffic', 'circulation'],
      ['σχεδιάζω', '(I) design / plan', 'I design', 'I plan', 'I draw'],
      ['υποδομή', 'infrastructure'],
    ], [
      ['Η πόλη μεγάλωσε χωρίς σωστή πολεοδομία.', 'The city grew without proper planning.', 'The city grew without proper urban planning.'],
      ['Στα νησιά υπάρχουν χιλιάδες αυθαίρετα.', 'There are thousands of illegal buildings on the islands.', 'On the islands there are thousands of illegal buildings.'],
      ['Ο δρόμος έγινε πεζόδρομος και τα μαγαζιά γέμισαν.', 'The street became pedestrianised and the shops filled up.', 'The street was pedestrianised and the shops filled up.'],
      ['Η κυκλοφορία στο κέντρο είναι αφόρητη.', 'The traffic in the centre is unbearable.', 'Traffic in the centre is unbearable.', 'Traffic downtown is unbearable.'],
      ['Θα έπρεπε να είχαν σχεδιάσει περισσότερα πάρκα.', 'They should have designed more parks.', 'They should have planned more parks.'],
      ['Οι υποδομές δεν αντέχουν τόσους τουρίστες.', 'The infrastructure cannot cope with so many tourists.', 'The infrastructure cannot handle so many tourists.'],
    ]),
    L('Housing', [
      ['πολυκατοικία', 'block of flats / apartment building', 'block of flats', 'apartment building'],
      ['αντιπαροχή', 'land-for-flats exchange', 'land-for-flats exchange', 'antiparochi'],
      ['στέγαση', 'housing'],
      ['βραχυχρόνια μίσθωση', 'short-term rental', 'short-term let'],
      ['εξευγενισμός', 'gentrification'],
      ['προσιτός', 'affordable'],
    ], [
      ['Μεγάλωσα σε μια πολυκατοικία στα Πατήσια.', 'I grew up in a block of flats in Patisia.', 'I grew up in an apartment building in Patisia.'],
      ['Ο παππούς έδωσε το οικόπεδο με αντιπαροχή.', 'Grandpa gave the plot in exchange for flats.', 'Grandfather gave the plot to a builder in exchange for flats.'],
      ['Η στέγαση είναι το μεγαλύτερο πρόβλημα των νέων.', 'Housing is the biggest problem for young people.', 'Housing is the biggest problem young people face.'],
      ['Η βραχυχρόνια μίσθωση ανέβασε τα ενοίκια στο κέντρο.', 'Short-term rentals pushed up rents in the centre.', 'Short-term lets have raised rents in the centre.'],
      ['Ο εξευγενισμός διώχνει τους παλιούς κατοίκους.', 'Gentrification is driving out the old residents.', 'Gentrification drives out the long-time residents.'],
      ['Χρειαζόμαστε περισσότερες προσιτές κατοικίες.', 'We need more affordable housing.', 'We need more affordable homes.'],
    ]),
    L('Public space', [
      ['δημόσιος χώρος', 'public space'],
      ['πράσινο', 'greenery / green space', 'greenery', 'green space'],
      ['παγκάκι', 'bench'],
      ['πεζός', 'pedestrian'],
      ['καταπατώ', '(I) encroach on / trample', 'I encroach on', 'I trample'],
      ['αναπλάθω', '(I) redevelop / regenerate', 'I redevelop', 'I regenerate', 'I renovate'],
    ], [
      ['Ο δημόσιος χώρος ανήκει σε όλους.', 'Public space belongs to everyone.', 'Public space belongs to everybody.'],
      ['Η Αθήνα έχει πολύ λίγο πράσινο.', 'Athens has very little green space.', 'Athens has very little greenery.'],
      ['Καθόμασταν στο παγκάκι όπου φιλιόμασταν παλιά.', 'We sat on the bench where we used to kiss.', 'We were sitting on the bench where we used to kiss.'],
      ['Τα τραπεζάκια των καφέ καταπατούν το πεζοδρόμιο.', 'The café tables take over the pavement.', 'The café tables encroach on the pavement.', 'Café tables take over the sidewalk.'],
      ['Οι πεζοί δεν έχουν πού να περπατήσουν.', 'Pedestrians have nowhere to walk.', 'Pedestrians have no place to walk.'],
      ['Ο δήμος ανέπλασε την παραλία.', 'The council redeveloped the seafront.', 'The municipality regenerated the waterfront.', 'The council redeveloped the beach.'],
    ]),
  ], { title: 'Η πλατεία', lines: [
    ['Κυρία Ευτυχία', 'Εδώ, σε αυτή την πλατεία, παίζαμε κρυφτό μέχρι τα μεσάνυχτα.', 'Here, in this square, we used to play hide-and-seek until midnight.'],
    ['Αρχιτέκτονας', 'Και τώρα είναι πάρκινγκ. Γι\' αυτό θέλουμε να την αναπλάσουμε.', "And now it is a car park. That is why we want to redevelop it."],
    ['Κυρία Ευτυχία', 'Τι θα βάλετε;', 'What will you put there?'],
    ['Αρχιτέκτονας', 'Δέντρα, παγκάκια, μια βρύση με νερό. Και καθόλου αυτοκίνητα.', 'Trees, benches, a water fountain. And no cars at all.'],
    ['Κύριος Τάκης', 'Και πού θα παρκάρω εγώ; Έχω το μαγαζί απέναντι!', 'And where will I park? I have the shop opposite!'],
    ['Αρχιτέκτονας', 'Οι έρευνες δείχνουν ότι οι πεζόδρομοι φέρνουν περισσότερους πελάτες.', 'Research shows that pedestrian streets bring more customers.'],
    ['Κύριος Τάκης', 'Οι έρευνες δεν πληρώνουν το ενοίκιό μου.', 'Research does not pay my rent.'],
    ['Κυρία Ευτυχία', 'Τάκη μου, θυμάσαι που φίλησες τη γυναίκα σου εδώ για πρώτη φορά;', 'Takis dear, do you remember that you kissed your wife here for the first time?'],
  ], q: [['What is the square now?', ['A car park', 'A park', 'A market']], ['What does the architect want to add?', ['Trees, benches and a fountain', 'A new car park', 'A shopping centre']], ['Why is Mr Takis worried?', ['He will have nowhere to park', 'He hates trees', 'His rent will go up']]] }),

  U('Values and ideas', 'Philosophy, meaning and what matters', `
    <h3>The ancient vocabulary</h3>
    <p>Words such as <b>φιλοσοφία</b>, <b>ηθική</b>, <b>λόγος</b> and <b>αρετή</b> (virtue) are Greek everyday words, so Greeks often feel they own the debate. <b>λόγος</b> means word, speech, reason, cause.</p>
    <h3>What counts is…</h3>
    <p><b>Αυτό που μετράει είναι…</b> = What matters is… <b>Το θέμα δεν είναι… αλλά…</b> = The point is not… but…</p>
    <h3>Abstract articles</h3>
    <p>The neuter article turns anything into a noun: <b>το ωραίο</b> = the beautiful, <b>το να ζεις</b> = living, <b>το ότι</b> = the fact that.</p>`, [
    L('Philosophy', [
      ['φιλοσοφία', 'philosophy'],
      ['φιλόσοφος', 'philosopher'],
      ['αρετή', 'virtue'],
      ['αλήθεια', 'truth'],
      ['ύπαρξη', 'existence'],
      ['σκέψη', 'thought / thinking', 'thought', 'thinking'],
    ], [
      ['Η φιλοσοφία ξεκινά από την απορία.', 'Philosophy begins with wonder.', 'Philosophy starts with wonder.', 'Philosophy begins with puzzlement.'],
      ['Ο Σωκράτης δεν έγραψε ποτέ ούτε μία λέξη.', 'Socrates never wrote a single word.', 'Socrates never wrote even one word.'],
      ['Για τον Αριστοτέλη, η αρετή βρίσκεται στη μέση.', 'For Aristotle, virtue lies in the middle.', 'For Aristotle, virtue lies in the mean.'],
      ['Η αλήθεια είναι συχνά πιο απλή από ό,τι νομίζουμε.', 'The truth is often simpler than we think.', 'Truth is often simpler than we think.'],
      ['Οι φιλόσοφοι αναρωτιούνται για το νόημα της ύπαρξης.', 'Philosophers wonder about the meaning of existence.', 'Philosophers ask about the meaning of existence.'],
      ['Η κριτική σκέψη πρέπει να διδάσκεται από μικρή ηλικία.', 'Critical thinking should be taught from an early age.', 'Critical thinking must be taught from a young age.'],
    ]),
    L('Meaning', [
      ['σκοπός', 'purpose / aim', 'purpose', 'aim', 'goal'],
      ['ευτυχία', 'happiness'],
      ['πίστη', 'faith / belief', 'faith', 'belief'],
      ['αναρωτιέμαι', '(I) wonder', 'I wonder', 'I ask myself'],
      ['μάταιος', 'futile / vain', 'futile', 'vain', 'pointless'],
      ['ουσία', 'essence / substance', 'essence', 'substance', 'gist'],
    ], [
      ['Ποιος είναι ο σκοπός της ζωής;', 'What is the purpose of life?', 'What is the meaning of life?'],
      ['Η ευτυχία δεν αγοράζεται.', 'Happiness cannot be bought.', 'Money cannot buy happiness.', 'You cannot buy happiness.'],
      ['Η πίστη τη βοήθησε στα δύσκολα.', 'Her faith helped her through the hard times.', 'Faith helped her in difficult times.'],
      ['Αναρωτιέμαι συχνά αν έκανα τη σωστή επιλογή.', 'I often wonder whether I made the right choice.', 'I often wonder if I made the right choice.'],
      ['Όλα μοιάζουν μάταια όταν είσαι κουρασμένος.', 'Everything seems pointless when you are tired.', 'Everything seems futile when you are tired.'],
      ['Στην ουσία, συμφωνούμε.', 'In essence, we agree.', 'Essentially, we agree.', 'Basically, we agree.'],
    ]),
    L('What matters', [
      ['αξία', 'value / worth', 'value', 'worth'],
      ['αλληλεγγύη', 'solidarity'],
      ['φιλότιμο', 'sense of honour (philotimo)', 'philotimo', 'sense of honour', 'sense of honor'],
      ['φιλοξενία', 'hospitality'],
      ['δικαιοσύνη', 'justice'],
      ['μετράω', '(I) count / matter', 'I count', 'I matter'],
    ], [
      ['Η οικογένεια είναι η πιο σημαντική αξία για πολλούς Έλληνες.', 'Family is the most important value for many Greeks.', 'Family is the most important value to many Greeks.'],
      ['Στην κρίση είδαμε πολλή αλληλεγγύη.', 'In the crisis we saw a lot of solidarity.', 'During the crisis we saw great solidarity.'],
      ['Το φιλότιμο δεν μεταφράζεται εύκολα.', 'Philotimo is not easy to translate.', 'Philotimo does not translate easily.'],
      ['Η ελληνική φιλοξενία είναι γνωστή σε όλο τον κόσμο.', 'Greek hospitality is known all over the world.', 'Greek hospitality is famous all over the world.'],
      ['Χωρίς δικαιοσύνη δεν υπάρχει ειρήνη.', 'Without justice there is no peace.', 'There is no peace without justice.'],
      ['Αυτό που μετράει είναι να είσαι ειλικρινής.', 'What matters is being honest.', 'What counts is to be honest.', 'What matters is to be honest.'],
    ]),
  ], { title: 'Στο καφενείο', lines: [
    ['Μπάμπης', 'Σήμερα ένας τουρίστας με ρώτησε τι σημαίνει φιλότιμο.', 'Today a tourist asked me what philotimo means.'],
    ['Σούλα', 'Και τι του είπες;', 'And what did you tell him?'],
    ['Μπάμπης', 'Του είπα να καθίσει, του έφερα καφέ και δεν τον άφησα να πληρώσει.', 'I told him to sit down, brought him a coffee and did not let him pay.'],
    ['Σούλα', 'Αυτό είναι φιλοξενία, όχι φιλότιμο.', 'That is hospitality, not philotimo.'],
    ['Μπάμπης', 'Μετά μου ξέχασε το πορτοφόλι του και έτρεξα δύο χιλιόμετρα να του το δώσω.', 'Then he left his wallet behind and I ran two kilometres to give it to him.'],
    ['Σούλα', 'Αυτό είναι τιμιότητα.', 'That is honesty.'],
    ['Μπάμπης', 'Και όταν μου πρόσφερε χρήματα, θύμωσα. Ντράπηκα που το σκέφτηκε.', 'And when he offered me money, I got angry. I was ashamed that he thought of it.'],
    ['Σούλα', 'Ε, αυτό είναι φιλότιμο. Δεν χρειάζεται να το εξηγήσεις, Μπάμπη.', 'Well, that is philotimo. You do not need to explain it, Babis.'],
  ], q: [['What did the tourist ask?', ['What philotimo means', 'Where the beach is', 'How much the coffee costs']], ['What did Babis do with the wallet?', ['Ran to give it back', 'Kept it', 'Gave it to the police']], ['How did he react to the offered money?', ['He got angry and felt ashamed', 'He accepted it', 'He laughed']]] }),
);

Object.assign(C.gloss, {
  'σχήμα': 'figure, shape', 'εννοώ': '(I) mean', 'ακούει': 'listens', 'ανέθεσα': '(I) assigned', 'έργου': 'of the project', 'υπάλληλοι': 'employees',
  'κίνητρα': 'incentives', 'εντολές': 'orders, commands', 'φέρεται': 'behaves, treats', 'υφισταμένους': 'subordinates', 'εποπτεύει': 'supervises', 'ατόμων': 'of people',
  'ας': 'let us (ας + verb)', 'ξεκινήσουμε': '(to) start', 'ημερήσιας': 'daily', 'διάταξης': 'of the order, agenda', 'ημερήσια': 'daily', 'κρατάει': 'keeps, holds, lasts',
  'συντονίσει': '(to) chair, coordinate', 'παππά': 'Pappa (surname)', 'προσθέσω': '(to) add', 'συναδέλφου': 'of the colleague', 'αναβλήθηκε': 'was postponed', 'κάποιον': 'someone',
  'αποφασιστικό': 'decisive', 'ασφάλεια': 'safety, security', 'άλλη': 'other', 'ζύγισε': 'weigh up', 'συνέπειες': 'consequences', 'αποφασίσεις': '(you) decide',
  'δίστασε': 'hesitated', 'στιγμή': 'moment', 'υπέγραψε': 'signed', 'προσπάθησε': 'tried', 'πείσει': '(to) persuade', 'κατάφερε': 'managed, succeeded',
  'υποστηρίζει': 'maintains, supports', 'άδικος': 'unfair, unjust', 'τεκμηριώσεις': '(you) back up', 'ισχυρισμούς': 'claims', 'επιχειρήματά': 'arguments (επιχειρήματά του = his arguments)', 'πειστικά': 'convincing',
  'οφέλη': 'benefits', 'μεγαλύτερα': 'greater, bigger', 'κόστος': 'cost', 'γεννήθηκε': 'was born', 'χαρτί': 'paper, notes', 'κερδίσει': '(to) win',
  'πολιτικοί': 'politicians', 'υπερβάλλουν': 'exaggerate', 'εκλογές': 'elections', 'μετράει': 'counts, matters', 'αναγκαίο': 'necessary', 'εν': 'in (learned; εν μέρει = partly)',
  'μέρει': 'part (εν μέρει = partly)', 'τρόπος': 'way, manner', 'προσπάθεια': 'effort', 'καλύτερη': 'best, better', 'αρμόδια': 'relevant, competent', 'φέρατε': '(you) brought',
  'υπέβαλα': '(I) submitted', 'ηλεκτρονικά': 'online, electronically', 'εκδίδεται': 'is issued', 'εργάσιμες': 'working', 'λείπει': 'is missing', 'ελάτε': 'come',
  'ιανουαρίου': 'of January', 'τιμωρείται': 'is punished', 'επιχειρήσεις': 'businesses', 'συμμορφωθούν': '(to) comply', 'λήγει': 'expires', 'επιβάτες': 'passengers',
  'έκδοση': 'issue, issuing', 'διαβατηρίου': 'of a passport', 'φυσική': 'physical, natural', 'ενδιαφερόμενοι': 'interested parties', 'μπορούν': '(they) can', 'απευθυνθούν': '(to) contact, apply to',
  'γραμμένη': 'written', 'σπούδασε': 'studied', 'καθαρή': 'clear, clean', 'ξεγελάει': 'deceives, tricks', 'φρόιντ': 'Freud', 'μίλησε': 'spoke',
  'πρώτος': 'first', 'ασθένεια': 'illness, disease', 'αδυναμία': 'weakness', 'ξέρει': 'knows', 'εκφράζει': 'expresses', 'συναισθήματά': 'feelings (συναισθήματά του = his feelings)',
  'είπα': '(I) said', 'ενοχές': 'guilt (νιώθω ενοχές = I feel guilty)', 'τηλεφώνησα': '(I) phoned', 'καταστρέφει': 'destroys', 'σχέσεις': 'relationships', 'ένιωσα': '(I) felt',
  'μετανάστες': 'emigrants, migrants', 'ζουν': '(they) live', 'πατρίδας': 'of the homeland', 'συνέβη': 'happened', 'αντέδρασε': 'reacted', 'είπες': '(you) told, said',
  'παρορμητική': 'impulsive', 'μετανιώνει': 'regrets', 'φοβάται': 'is afraid', 'ντροπαλή': 'shy', 'κερδισμένους': 'winners', 'χαμένους': 'losers',
  'πολυεθνικές': 'multinationals', 'πληρώνουν': '(they) pay', 'ελάχιστους': 'very few, minimal', 'φόρους': 'taxes', 'παγκόσμιο': 'global, world', 'σταμάτησε': 'stopped',
  'πανδημία': 'pandemic', 'εφοδιασμού': 'of supply', 'εύθραυστη': 'fragile', 'μειώσει': '(to) reduce', 'εξάρτησή': 'dependence (εξάρτησή της = its dependence)', 'φυσικό': 'natural',
  'αέριο': 'gas', 'βρίσκεται': 'is (located)', 'δεχτεί': '(to) accept', 'χάσει': '(to) lose', 'ήπειρο': 'continent', 'αιγαίο': 'the Aegean',
  'συνομιλίες': 'talks', 'εφικτού': 'of the possible', 'βίζα': 'visa', 'ένωση': 'union', 'επέβαλε': 'imposed', 'νέες': 'new',
  'σύμμαχοι': 'allies', 'δεκαετίες': 'decades', 'υπογράφηκε': 'was signed', 'λωζάνη': 'Lausanne', 'κυβερνήσεις': 'governments', 'κατηγορούν': 'accuse, blame',
  'τεχνητή': 'artificial', 'νοημοσύνη': 'intelligence', 'αλλάζει': 'changes', 'τρόπο': 'way', 'δουλεύουμε': '(we) work', 'αποφασίζει': 'decides',
  'βλέπουμε': '(we) see', 'αντικαταστήσει': '(to) replace', 'δουλειές': 'jobs', 'εκπαιδεύτηκε': 'was trained', 'εκατομμύρια': 'millions', 'προκαταλήψεις': 'biases',
  'μοντέλο': 'model', 'ανθρώπινο': 'human', 'πρόσβαση': 'access', 'κάμερες': 'cameras', 'παρακολούθησης': 'of surveillance', 'ρητή': 'explicit',
  'συγκατάθεσή': 'consent (συγκατάθεσή σας = your consent)', 'χρησιμοποιήσουν': '(to) use', 'χρήστες': 'users', 'ανώνυμη': 'anonymous', 'προηγείται': 'comes before, precedes', 'τεχνολογίας': 'of technology',
  'ευθύνεται': 'is responsible, is to blame', 'αυτόνομο': 'self-driving, autonomous', 'προκαλέσει': '(to) cause', 'περισσότερη': 'more', 'εταιρείες': 'companies', 'προσπαθεί': 'tries',
  'ρυθμίσει': '(to) regulate', 'κάποιοι': 'some (people)', 'καταχρώνται': 'abuse, misuse', 'χρηστών': 'of users', 'είτε': 'either, whether', 'θέλουν': '(they) want',
  'λογοδοτήσουν': '(to) be accountable', 'λιτό': 'spare, plain', 'νεοελληνική': 'Modern Greek', 'νομπελίστες': 'Nobel winners', 'ποιητές': 'poets', 'πρόσωπο': 'person, face',
  'έγγραφα': 'documents', 'γραμμένα': 'written', 'τόνος': 'tone', 'ποιήματος': 'of the poem', 'μελαγχολικός': 'melancholic', 'μεταφράζεται': 'is translated',
  'τόσες': 'so many', 'αλλαγές': 'changes', 'χαμένα': 'lost (τα έχω χαμένα = I am confused)', 'καίγεται': 'burns (δεν μου καίγεται καρφί = I could not care less)', 'διαβάσαμε': '(we) read', 'οδύσσεια': 'the Odyssey',
  'γνωστό': 'well-known', 'τραγωδίες': 'tragedies', 'παίζονται': 'are performed', 'επίδαυρο': 'Epidaurus', 'αριστοφάνης': 'Aristophanes', 'έγραφε': 'used to write',
  'κωμωδίες': 'comedies', 'εποχής': 'of the time, era', 'όμηρο': 'Homer (object form)', 'έγκαιρη': 'early, timely', 'σώζει': 'saves', 'παρενέργειες': 'side effects',
  'αναρρώνει': 'is recovering', 'έμεινε': 'stayed', 'ελεύθερες': 'free', 'κλίνες': 'beds', 'ειδικευόμενοι': 'junior doctors', 'εφημερίες': 'duty shifts',
  'τεσσάρων': 'four (genitive)', 'ωρών': 'of hours', 'παράνομο': 'illegal', 'εξαφανιστεί': 'disappeared', 'νοσοκομείων': 'of hospitals', 'εξετάζει': 'examines',
  'όρια': 'limits', 'ιατρικής': 'of medicine', 'οργάνων': 'of organs', 'θάνατο': 'death', 'φίλου': 'of the friend', 'περιμένει': 'waits',
  'νεφρού': 'of a kidney', 'άνθρωπος': 'person, human being', 'πεθάνει': '(to) die', 'γιατροί': 'doctors', 'βρέθηκαν': 'found themselves', 'μπροστά': 'in front (μπροστά σε = faced with)',
  'μεγάλωσε': 'grew', 'αυθαίρετα': 'illegal buildings', 'μαγαζιά': 'shops', 'γέμισαν': 'filled up', 'αφόρητη': 'unbearable', 'είχαν': '(they) had',
  'σχεδιάσει': 'designed, planned', 'πάρκα': 'parks', 'υποδομές': 'infrastructure', 'αντέχουν': 'cope, bear', 'τόσους': 'so many', 'πατήσια': 'Patisia (Athens district)',
  'οικόπεδο': 'plot of land', 'βραχυχρόνια': 'short-term', 'μίσθωση': 'rental, lease', 'ενοίκια': 'rents', 'διώχνει': 'drives out', 'παλιούς': 'old',
  'προσιτές': 'affordable', 'κατοικίες': 'homes, housing', 'χώρος': 'space', 'ανήκει': 'belongs', 'καθόμασταν': '(we) used to sit, were sitting', 'όπου': 'where',
  'φιλιόμασταν': '(we) used to kiss', 'τραπεζάκια': 'little tables', 'καταπατούν': 'encroach on', 'πεζοί': 'pedestrians', 'περπατήσουν': '(to) walk', 'ανέπλασε': 'redeveloped',
  'ξεκινά': 'begins', 'απορία': 'wonder, puzzlement', 'σωκράτης': 'Socrates', 'έγραψε': 'wrote', 'ούτε': 'not even, nor', 'αριστοτέλη': 'Aristotle',
  'φιλόσοφοι': 'philosophers', 'αναρωτιούνται': 'wonder', 'ύπαρξης': 'of existence', 'διδάσκεται': 'is taught', 'ζωής': 'of life', 'αγοράζεται': 'is bought',
  'βοήθησε': 'helped', 'επιλογή': 'choice, option', 'μοιάζουν': 'seem', 'μάταια': 'futile', 'συμφωνούμε': '(we) agree', 'σημαντική': 'important',
  'πολλούς': 'many', 'είδαμε': '(we) saw', 'εύκολα': 'easily', 'γνωστή': 'known', 'ειρήνη': 'peace', 'ειλικρινής': 'honest',
  'ξέρετε': '(you) know', 'τμήμα': 'department', 'κρατήσουμε': '(we) keep', 'συναντήσεις': 'meetings', 'δευτέρας': 'of Monday', 'σαφή': 'clear',
  'προηγούμενος': 'previous', 'αποφάσιζε': 'used to decide', 'κάνουμε': '(we) make, do', 'συζητάμε': '(we) discuss', 'διορθώνουμε': '(we) fix', 'ενόχους': 'culprits',
  'εμάς': 'us', 'υποστηρίξει': '(to) argue, support', 'καταργηθούν': '(to) be abolished', 'βαθμοί': 'marks', 'δημιουργούν': 'create', 'γνώση': 'knowledge',
  'μαθαίνουν': 'learn', 'ξέρουμε': '(we) know', 'βρισκόμαστε': '(we) are, stand', 'μπορεί': 'can', 'γράψει': '(to) write', 'άρη': 'Aris (addressing)',
  'οφείλω': '(I) must, owe', 'διαμονής': 'of residence', 'γέννησης': 'of birth', 'επίσημη': 'official', 'μεταφράσει': 'translated', 'δικηγόρου': 'of the lawyer',
  'μεταφραστή': 'of the translator', 'γράφατε': '(you) wrote', 'διαβάσατε': '(you) read', 'καφκά': 'Kafka', 'προετοιμασμένος': 'prepared', 'νιώσατε': '(you) felt',
  'θύμωσα': '(I) got angry', 'γιο': 'son (object form)', 'φώναξα': '(I) shouted', 'ντράπηκα': '(I) was ashamed', 'έτσι': 'like that, so', 'φερόταν': 'used to treat, behave',
  'βλέπετε': '(you) see', 'βήμα': 'step', 'ζήτησα': '(I) asked (ζήτησα συγγνώμη = I apologised)', 'πειράζει': 'matters (δεν πειράζει = it does not matter)', 'έλειψε': 'was missing (λίγο έλειψε = almost)', 'κλάψω': '(to) cry',
  'πλέον': 'now, any more', 'έφεραν': 'brought', 'θέσεις': 'positions, jobs', 'εργασίας': 'of work', 'στρατηγική': 'strategic', 'ελέγχεται': 'is controlled',
  'άλλο': 'other', 'κράτος': 'state', 'σύμμαχοί': 'allies (σύμμαχοί μας = our allies)', 'ανησυχούν': 'are worried', 'χρειαζόταν': 'needed', 'προσφέρθηκε': 'offered, came forward',
  'άλλος': 'else, other', 'υπήρχε': 'there was', 'μείνει': '(to) stay', 'εργασία': 'essay, assignment, work', 'ιδέες': 'ideas', 'διόρθωσε': 'corrected',
  'λάθη': 'mistakes', 'έγραψα': '(I) wrote', 'σελίδα': 'page', 'πληροφορίες': 'information', 'έλεγξα': '(I) checked', 'εντελώς': 'completely',
  'επινοημένες': 'made up', 'βοηθός': 'assistant', 'φάνηκε': 'seemed (τι σας φάνηκε = what did you think of)', 'ζορμπάς': 'Zorba', 'αφεντικός': 'boss (Zorba\'s word)', 'αντί': 'instead of',
  'ζω': '(I) live', 'βαρύ': 'heavy', 'λυρικό': 'lyrical', 'σκηνή': 'scene', 'χορό': 'dance', 'ε': 'well, eh',
  'διαβάσω': '(to) read', 'ελπίζαμε': '(we) hoped', 'πειραματική': 'experimental', 'κινδύνους': 'risks', 'σοβαρές': 'serious', 'πετύχει': '(to) succeed, work',
  'ογδόντα': 'eighty', 'μιλήσατε': '(you) spoke', 'γυρίσει': '(to) go back', 'δει': '(to) see', 'έζησε': 'lived', 'παίζαμε': '(we) used to play',
  'μεσάνυχτα': 'midnight', 'αναπλάσουμε': '(to) redevelop', 'βάλετε': '(you) put', 'δέντρα': 'trees', 'παγκάκια': 'benches', 'καθόλου': 'not at all',
  'παρκάρω': '(I) park', 'έρευνες': 'studies, research', 'πεζόδρομοι': 'pedestrian streets', 'περισσότερους': 'more', 'ενοίκιό': 'rent (ενοίκιό μου = my rent)', 'τάκη': 'Takis (addressing)',
  'θυμάσαι': '(you) remember', 'φίλησες': '(you) kissed', 'τουρίστας': 'tourist', 'καθίσει': '(to) sit', 'έφερα': '(I) brought', 'πληρώσει': '(to) pay',
  'έτρεξα': '(I) ran', 'χιλιόμετρα': 'kilometres', 'τιμιότητα': 'honesty', 'πρόσφερε': 'offered', 'σκέφτηκε': 'thought', 'χρειάζεται': 'is needed',
  'εξηγήσεις': '(you) explain', 'μπάμπη': 'Babis (addressing)',
});
})();
