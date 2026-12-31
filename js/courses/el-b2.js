// OpenFluent: Greek course, part 4 (CEFR B2). Adds units 31–40, each with three lessons, tips and a story.
// Same formats as el.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.el;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>By doing: -οντας</h3>
    <p>The form in <b>-οντας</b> or <b>-ώντας</b> never changes and means “while / by doing”: <b>δουλεύοντας από το σπίτι</b> = working from home, <b>μιλώντας</b> = speaking.</p>
    <h3>Applying for</h3>
    <p><b>κάνω αίτηση για</b> = I apply for: <b>Έκανα αίτηση για τη θέση.</b> To hire is <b>προσλαμβάνω</b> (past <b>προσέλαβα</b>), to fire is <b>απολύω</b> (past <b>απέλυσα</b>).</p>
    <h3>Despite</h3>
    <p><b>παρά</b> + object form = despite: <b>παρά το ρίσκο</b> = despite the risk. <b>παρόλο που</b> + a verb = although: <b>παρόλο που ήταν κουρασμένη</b>.</p>`, [
    L('Applying', [
      ['αίτηση', 'application'],
      ['υποψήφιος', 'candidate / applicant', 'candidate', 'applicant'],
      ['δεξιότητα', 'skill'],
      ['προσόντα', 'qualifications'],
      ['προσλαμβάνω', '(I) hire / take on', 'I hire', 'I take on', 'I employ'],
      ['απαιτήσεις', 'requirements / demands', 'requirements', 'demands'],
    ], [
      ['Έκανα αίτηση για τη θέση του υπεύθυνου πωλήσεων.', 'I applied for the position of sales manager.', "I applied for the sales manager's position.", 'I applied for the post of sales manager.', 'I have applied for the position of sales manager.'],
      ['Οι υποψήφιοι πρέπει να μιλούν δύο ξένες γλώσσες.', 'Candidates must speak two foreign languages.', 'Applicants must speak two foreign languages.', 'The candidates must speak two foreign languages.', 'Candidates have to speak two foreign languages.'],
      ['Η εταιρεία προσέλαβε δέκα καινούργιους υπαλλήλους.', 'The company hired ten new employees.', 'The company has hired ten new employees.', 'The company took on ten new employees.', 'The company has taken on ten new staff.'],
      ['Τι δεξιότητες χρειάζονται για αυτή τη δουλειά;', 'What skills are needed for this job?', 'What skills do you need for this job?'],
      ['Έχει όλα τα προσόντα, αλλά καμία εμπειρία.', 'She has all the qualifications, but no experience.', 'He has all the qualifications, but no experience.', 'She has all the qualifications but no experience.', 'He has all the qualifications but no experience.'],
      ['Οι απαιτήσεις της θέσης είναι πολύ υψηλές.', 'The requirements of the position are very high.', 'The job requirements are very high.', 'The demands of the job are very high.'],
    ]),
    L('Getting ahead', [
      ['προαγωγή', 'promotion'],
      ['αύξηση', 'pay rise / increase', 'pay rise', 'raise', 'increase'],
      ['ευθύνη', 'responsibility'],
      ['αναλαμβάνω', '(I) take on / take over', 'I take on', 'I take over', 'I undertake'],
      ['εκτιμώ', '(I) appreciate / value / estimate', 'I appreciate', 'I value', 'I estimate'],
      ['παραγωγικότητα', 'productivity'],
    ], [
      ['Πήρε προαγωγή μετά από μόνο έναν χρόνο.', 'She got a promotion after only one year.', 'She got a promotion after only a year.', 'He got a promotion after just a year.', 'She was promoted after only a year.', 'He was promoted after only a year.'],
      ['Θα ζητήσω αύξηση από το αφεντικό.', 'I will ask the boss for a pay rise.', 'I will ask the boss for a raise.', 'I am going to ask the boss for a raise.', 'I will ask my boss for a raise.'],
      ['Κανείς δεν εκτιμά τη δουλειά μου.', 'Nobody appreciates my work.', 'No one appreciates my work.', 'No one values my work.'],
      ['Ποιος έχει την ευθύνη για αυτό το έργο;', 'Who is responsible for this project?', 'Who has responsibility for this project?', 'Who is in charge of this project?'],
      ['Ανέλαβε τη διεύθυνση του τμήματος.', 'She took over the management of the department.', 'He took over the management of the department.', 'She took charge of the department.', 'He took charge of the department.'],
      ['Η τηλεργασία αύξησε την παραγωγικότητα της ομάδας.', "Remote work increased the team's productivity.", 'Remote work increased the productivity of the team.', "Working from home increased the team's productivity.", "Remote working has increased the team's productivity."],
    ]),
    L('Changing jobs', [
      ['παραιτούμαι', '(I) resign / quit', 'I resign', 'I quit'],
      ['απολύω', '(I) fire / dismiss', 'I fire', 'I dismiss', 'I sack'],
      ['ανεργία', 'unemployment'],
      ['ρίσκο', 'risk (taken)', 'risk'],
      ['επάγγελμα', 'profession / occupation', 'profession', 'occupation'],
      ['αυτοαπασχολούμενος', 'self-employed', 'freelance'],
    ], [
      ['Τον απέλυσαν χωρίς προειδοποίηση.', 'They fired him without warning.', 'They dismissed him without warning.', 'He was fired without warning.', 'They sacked him without warning.', '=Χωρίς προειδοποίηση τον απέλυσαν.'],
      ['Παραιτήθηκα τη Δευτέρα.', 'I resigned on Monday.', 'I handed in my notice on Monday.', 'I quit on Monday.', '=Τη Δευτέρα παραιτήθηκα.'],
      ['Παρά το ρίσκο, αποφάσισε να ανοίξει δική του επιχείρηση.', 'Despite the risk, he decided to open his own business.', 'Despite the risk, he decided to start his own business.', 'In spite of the risk, he decided to start his own business.', 'Despite the risk, he decided to open his own company.'],
      ['Η ανεργία στους νέους είναι ακόμα υψηλή.', 'Youth unemployment is still high.', 'Unemployment among young people is still high.', 'Unemployment among the young is still high.'],
      ['Τι επάγγελμα κάνει ο πατέρας σου;', 'What does your father do for a living?', "What is your father's profession?", 'What does your father do?', "What is your father's job?"],
      ['Από πέρσι είμαι αυτοαπασχολούμενη.', 'I have been self-employed since last year.', 'I have been freelance since last year.', '~Από πέρσι είμαι αυτοαπασχολούμενος.'],
    ]),
  ], { title: 'Νέο ξεκίνημα', lines: [
    ['Σταύρος', 'Άκουσα ότι έφυγες από την τράπεζα. Ισχύει;', 'I heard you left the bank. Is it true?'],
    ['Μυρτώ', 'Ισχύει. Παραιτήθηκα την περασμένη εβδομάδα.', 'It is. I resigned last week.'],
    ['Σταύρος', 'Μετά από δεκαπέντε χρόνια; Και τι θα κάνεις;', 'After fifteen years? And what will you do?'],
    ['Μυρτώ', 'Θα γυρίσω στο χωριό του παππού μου και θα φτιάχνω λάδι.', "I will go back to my grandfather's village and make olive oil."],
    ['Σταύρος', 'Ξέρεις από ελιές;', 'Do you know anything about olives?'],
    ['Μυρτώ', 'Όχι ακόμα. Αλλά ξέρω από πωλήσεις και από ίντερνετ.', 'Not yet. But I know about sales and about the internet.'],
    ['Σταύρος', 'Δηλαδή θα πουλάς το λάδι στο εξωτερικό;', 'So you will sell the oil abroad?'],
    ['Μυρτώ', 'Ακριβώς. Το ρίσκο είναι μεγάλο, αλλά αξίζει.', 'Exactly. The risk is big, but it is worth it.'],
  ], q: [['How long did Myrto work at the bank?', ['Fifteen years', 'Five years', 'Ten years']], ['What will she make?', ['Olive oil', 'Bread', 'Wine']], ['Where will she sell it?', ['Abroad', 'In Athens', 'At the village market']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>It is said that</h3>
    <p>To report without vouching for it: <b>λέγεται ότι</b> = it is said that, <b>φέρεται να</b> = allegedly (formal, in the news): <b>Ο υπουργός φέρεται να ήξερε.</b></p>
    <h3>According to</h3>
    <p><b>σύμφωνα με</b> + object form: <b>σύμφωνα με την έρευνα</b>, <b>σύμφωνα με τους ειδικούς</b>.</p>
    <h3>I doubt whether</h3>
    <p><b>αμφιβάλλω αν</b> = I doubt whether: <b>Αμφιβάλλω αν είναι αλήθεια.</b> Without checking is <b>χωρίς να ελέγξεις</b>: <b>χωρίς να</b> + verb.</p>`, [
    L('The news', [
      ['πηγή', 'source / spring', 'source', 'spring'],
      ['ρεπορτάζ', 'report (news)', 'report', 'news report'],
      ['τίτλος', 'headline / title', 'headline', 'title'],
      ['επικαιρότητα', 'current affairs / the news', 'current affairs', 'current events'],
      ['λογοκρισία', 'censorship'],
      ['αναφέρω', '(I) report / mention', 'I report', 'I mention'],
    ], [
      ['Ποια είναι η πηγή αυτής της είδησης;', 'What is the source of this news?', 'What is the source of this news story?', 'Where does this news come from?'],
      ['Είδα ένα ρεπορτάζ για τις πυρκαγιές.', 'I saw a report on the fires.', 'I saw a report about the fires.', 'I saw a report on the wildfires.', 'I watched a report on the fires.'],
      ['Ο τίτλος του άρθρου είναι παραπλανητικός.', "The article's headline is misleading.", 'The headline of the article is misleading.', 'The title of the article is misleading.'],
      ['Παρακολουθεί την επικαιρότητα κάθε μέρα.', 'She follows current affairs every day.', 'He follows current affairs every day.', 'She follows the news every day.', 'He follows the news every day.'],
      ['Σε μια δημοκρατία δεν πρέπει να υπάρχει λογοκρισία.', 'In a democracy there should be no censorship.', 'There should be no censorship in a democracy.', 'In a democracy there must be no censorship.', 'There must be no censorship in a democracy.'],
      ['Η εφημερίδα αναφέρει ότι ο υπουργός θα παραιτηθεί.', 'The newspaper reports that the minister will resign.', 'The paper reports that the minister will resign.', 'The newspaper reports that the minister is going to resign.'],
    ]),
    L('Social media', [
      ['μέσα κοινωνικής δικτύωσης', 'social media'],
      ['ανάρτηση', 'post (online)', 'post'],
      ['ακόλουθος', 'follower'],
      ['σχόλιο', 'comment'],
      ['κοινοποιώ', '(I) share (online)', 'I share'],
      ['ψεύτικος', 'fake / false', 'fake', 'false'],
      ['διαδίδω', '(I) spread (news, rumours)', 'I spread'],
    ], [
      ['Περνάει ώρες στα μέσα κοινωνικής δικτύωσης.', 'He spends hours on social media.', 'She spends hours on social media.'],
      ['Η ανάρτησή της διαδόθηκε σε λίγες ώρες.', 'Her post spread in a few hours.', 'Her post spread within a few hours.', 'Her post spread in just a few hours.'],
      ['Έχει πάνω από εκατό χιλιάδες ακολούθους.', 'She has over a hundred thousand followers.', 'He has over a hundred thousand followers.', 'She has more than a hundred thousand followers.', 'He has more than a hundred thousand followers.'],
      ['Μη διαβάζεις τα σχόλια, θα θυμώσεις.', 'Do not read the comments, you will get angry.', 'Do not read the comments, they will make you angry.'],
      ['Μην κοινοποιείς ειδήσεις χωρίς να τις ελέγξεις.', 'Do not share news without checking it.', 'Do not share news without checking it first.', 'Do not share news before checking it.'],
      ['Οι ψεύτικες ειδήσεις διαδίδονται πιο γρήγορα από τις αληθινές.', 'Fake news spreads faster than real news.', 'False news spreads faster than true news.', 'Fake news spreads more quickly than real news.'],
    ]),
    L('Public opinion', [
      ['κοινή γνώμη', 'public opinion'],
      ['δημοσκόπηση', 'opinion poll / poll', 'opinion poll', 'poll', 'survey'],
      ['πλειοψηφία', 'majority'],
      ['μειοψηφία', 'minority'],
      ['σύμφωνα με', 'according to'],
      ['αμφιβάλλω', '(I) doubt', 'I doubt'],
    ], [
      ['Η κοινή γνώμη είναι διχασμένη.', 'Public opinion is divided.', 'Public opinion is split.'],
      ['Σύμφωνα με την τελευταία δημοσκόπηση, το κόμμα χάνει έδαφος.', 'According to the latest poll, the party is losing ground.', 'According to the latest opinion poll, the party is losing ground.', 'According to the last poll, the party is losing ground.'],
      ['Η πλειοψηφία των πολιτών είναι υπέρ του νόμου.', 'The majority of citizens are in favour of the law.', 'The majority of citizens are in favor of the law.', 'Most citizens are in favour of the law.', 'The majority of citizens support the law.'],
      ['Μια μικρή μειοψηφία διαφωνεί.', 'A small minority disagrees.', 'A small minority disagree.'],
      ['Αμφιβάλλω αν αυτό είναι αλήθεια.', 'I doubt whether this is true.', 'I doubt that this is true.', 'I doubt if this is true.', 'I doubt that is true.'],
      ['Λέγεται ότι ο υπουργός ήξερε τα πάντα.', 'It is said that the minister knew everything.', 'They say the minister knew everything.', 'The minister allegedly knew everything.', 'Allegedly the minister knew everything.'],
    ]),
  ], { title: 'Η είδηση που δεν ήταν', lines: [
    ['Γιώργος', 'Είδες; Λένε ότι κλείνει η Ακρόπολη για πάντα!', 'Did you see? They are saying the Acropolis is closing for good!'],
    ['Ελένη', 'Πού το διάβασες αυτό;', 'Where did you read that?'],
    ['Γιώργος', 'Σε μια ανάρτηση. Την έχουν κοινοποιήσει χιλιάδες άνθρωποι.', 'In a post. Thousands of people have shared it.'],
    ['Ελένη', 'Και ποια είναι η πηγή;', 'And what is the source?'],
    ['Γιώργος', 'Δεν ξέρω… μια ιστοσελίδα με περίεργο όνομα.', 'I do not know… a website with a strange name.'],
    ['Ελένη', 'Κοίτα, καμία εφημερίδα δεν το αναφέρει. Είναι ψεύτικη είδηση.', 'Look, no newspaper mentions it. It is fake news.'],
    ['Γιώργος', 'Μα είχε και φωτογραφίες!', 'But it even had photos!'],
    ['Ελένη', 'Από το χθεσινό κλείσιμο λόγω καύσωνα. Πάντα να ελέγχεις πριν πιστέψεις.', "From yesterday's closure because of the heatwave. Always check before you believe."],
  ], q: [['What did the post claim?', ['The Acropolis was closing for good', 'There was a fire at the Acropolis', 'A new museum was opening']], ['Why was the Acropolis closed yesterday?', ['Because of a heatwave', 'For repairs', 'Because of a strike']], ['What does Eleni advise?', ['Always check before believing', 'Never read the news', 'Share news quickly']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>The more… the more</h3>
    <p><b>όσο περισσότερο…, τόσο…</b>: <b>Όσο περισσότερο κινείσαι, τόσο καλύτερα νιώθεις.</b> = The more you move, the better you feel.</p>
    <h3>It has been proven</h3>
    <p>The passive perfect is <b>έχει</b> + a form in <b>-θεί</b>: <b>έχει αποδειχθεί</b> = it has been proven, <b>έχει δημοσιευτεί</b> = it has been published.</p>
    <h3>Considered</h3>
    <p><b>θεωρείται</b> = is considered: <b>Η μεσογειακή διατροφή θεωρείται από τις πιο υγιεινές.</b> = …is considered one of the healthiest.</p>`, [
    L('Research', [
      ['έρευνα', 'research / survey', 'research', 'survey'],
      ['ερευνητής', 'researcher'],
      ['πείραμα', 'experiment'],
      ['αποτέλεσμα', 'result / outcome', 'result', 'outcome'],
      ['μελέτη', 'study (research)', 'study'],
      ['ανακάλυψη', 'discovery'],
      ['αποδεικνύω', '(I) prove', 'I prove'],
    ], [
      ['Η έρευνα δημοσιεύτηκε σε ένα διεθνές περιοδικό.', 'The research was published in an international journal.', 'The research has been published in an international journal.'],
      ['Οι ερευνητές έκαναν το πείραμα τρεις φορές.', 'The researchers did the experiment three times.', 'The researchers carried out the experiment three times.', 'The researchers ran the experiment three times.'],
      ['Τα αποτελέσματα ήταν εντυπωσιακά.', 'The results were impressive.', 'The results were striking.'],
      ['Μια νέα μελέτη δείχνει ότι ο ύπνος προστατεύει την καρδιά.', 'A new study shows that sleep protects the heart.', 'A new study shows sleep protects the heart.'],
      ['Ήταν η μεγαλύτερη ανακάλυψη του αιώνα.', 'It was the greatest discovery of the century.', 'It was the biggest discovery of the century.'],
      ['Δεν έχει αποδειχθεί ακόμα.', 'It has not been proven yet.', 'It has not been proved yet.', 'It has not yet been proven.', 'It has not yet been proved.'],
    ]),
    L('Healthy habits', [
      ['διατροφή', 'diet / nutrition', 'diet', 'nutrition'],
      ['συνήθεια', 'habit'],
      ['βιταμίνη', 'vitamin'],
      ['θερμίδες', 'calories'],
      ['εθισμός', 'addiction'],
      ['μεσογειακός', 'Mediterranean'],
    ], [
      ['Η μεσογειακή διατροφή θεωρείται από τις πιο υγιεινές.', 'The Mediterranean diet is considered one of the healthiest.', 'The Mediterranean diet is considered to be one of the healthiest.'],
      ['Το κάπνισμα είναι μια κακή συνήθεια που κόβεται δύσκολα.', 'Smoking is a bad habit that is hard to break.', 'Smoking is a bad habit that is difficult to break.', 'Smoking is a bad habit that is hard to give up.'],
      ['Τα πορτοκάλια έχουν πολλές βιταμίνες.', 'Oranges have lots of vitamins.', 'Oranges have a lot of vitamins.', 'Oranges contain lots of vitamins.'],
      ['Ένα κομμάτι τούρτα έχει πεντακόσιες θερμίδες.', 'A piece of cake has five hundred calories.', 'A slice of cake has five hundred calories.'],
      ['Ο εθισμός στο κινητό είναι πρόβλημα των νέων.', 'Phone addiction is a problem for young people.', 'Mobile phone addiction is a problem among young people.', 'Addiction to the phone is a problem of young people.'],
      ['Όσο περισσότερο κινείσαι, τόσο καλύτερα νιώθεις.', 'The more you move, the better you feel.'],
    ]),
    L('The health system', [
      ['ασφάλιση', 'insurance'],
      ['κέντρο υγείας', 'health centre', 'health center', 'clinic'],
      ['νοσηλευτής', 'nurse'],
      ['αναμονή', 'wait / waiting', 'wait', 'waiting', 'waiting time'],
      ['εγχείρηση', 'operation (surgery)', 'operation', 'surgery'],
      ['εμβόλιο', 'vaccine / jab', 'vaccine', 'jab', 'shot'],
      ['δημόσιος', 'public / state', 'public', 'state'],
    ], [
      ['Η ασφάλισή μου καλύπτει μόνο το δημόσιο νοσοκομείο.', 'My insurance only covers the public hospital.', 'My insurance covers only the public hospital.'],
      ['Στο χωριό υπάρχει μόνο ένα κέντρο υγείας.', 'There is only one health centre in the village.', 'In the village there is only one health centre.', 'There is only one health center in the village.'],
      ['Οι νοσηλευτές δουλεύουν δώδεκα ώρες τη μέρα.', 'The nurses work twelve hours a day.', 'Nurses work twelve hours a day.'],
      ['Η αναμονή για ένα ραντεβού είναι τρεις μήνες.', 'The wait for an appointment is three months.', 'The waiting time for an appointment is three months.'],
      ['Η εγχείρηση πήγε πολύ καλά.', 'The operation went very well.', 'The surgery went very well.'],
      ['Έκανες το εμβόλιο της γρίπης;', 'Did you get the flu jab?', 'Have you had the flu jab?', 'Did you get the flu vaccine?', 'Have you had the flu vaccine?', 'Did you get the flu shot?'],
    ]),
  ], { title: 'Στο κέντρο υγείας', lines: [
    ['Νοσηλεύτρια', 'Καλημέρα. Έχετε ραντεβού;', 'Good morning. Do you have an appointment?'],
    ['Κύριος Μανώλης', 'Όχι, αλλά με πονάει πολύ το γόνατο από το πρωί.', 'No, but my knee has been hurting a lot since this morning.'],
    ['Νοσηλεύτρια', 'Η αναμονή είναι περίπου δύο ώρες. Ο γιατρός είναι μόνος του σήμερα.', 'The wait is about two hours. The doctor is on his own today.'],
    ['Κύριος Μανώλης', 'Δύο ώρες; Στην Αθήνα θα με έβλεπαν αμέσως.', 'Two hours? In Athens they would see me immediately.'],
    ['Νοσηλεύτρια', 'Στην Αθήνα θα περιμένατε πέντε. Καθίστε να σας φέρω ένα νερό.', 'In Athens you would wait five. Sit down and I will bring you some water.'],
    ['Κύριος Μανώλης', 'Ευχαριστώ, κορίτσι μου. Πώς σε λένε;', 'Thank you, my dear. What is your name?'],
    ['Νοσηλεύτρια', 'Δέσποινα. Είμαι η κόρη του Γιάννη του ψαρά.', 'Despina. I am the daughter of Giannis the fisherman.'],
    ['Κύριος Μανώλης', 'Η εγγονή της Ρούλας! Τότε περιμένω όσο θέλεις.', "Roula's granddaughter! Then I will wait as long as you like."],
  ], q: [['What is wrong with Mr Manolis?', ['His knee hurts', 'He has a fever', 'He needs a vaccine']], ['How long is the wait?', ['About two hours', 'Five hours', 'Ten minutes']], ['Who is the nurse?', ["The fisherman's daughter", "The doctor's wife", 'His neighbour']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>Because of</h3>
    <p><b>λόγω</b> + genitive = because of, due to: <b>λόγω της ξηρασίας</b>, <b>λόγω καύσωνα</b>. <b>εξαιτίας</b> + genitive is similar but often blames: <b>εξαιτίας σου</b> = because of you.</p>
    <h3>More and more</h3>
    <p><b>όλο και</b> + comparative: <b>όλο και πιο συχνοί</b> = more and more frequent, <b>όλο και λιγότερο</b> = less and less.</p>
    <h3>By</h3>
    <p>With numbers, “by” is <b>κατά</b>: <b>μείωση κατά πενήντα τοις εκατό</b> = a reduction by fifty percent.</p>`, [
    L('Climate change', [
      ['κλιματική αλλαγή', 'climate change'],
      ['θερμοκρασία', 'temperature'],
      ['ξηρασία', 'drought'],
      ['πλημμύρα', 'flood'],
      ['εκπομπές', 'emissions'],
      ['καύσωνας', 'heatwave', 'heat wave'],
      ['λιώνω', '(I) melt', 'I melt'],
    ], [
      ['Η κλιματική αλλαγή επηρεάζει όλο τον πλανήτη.', 'Climate change affects the whole planet.', 'Climate change is affecting the whole planet.', 'Climate change affects the entire planet.'],
      ['Η θερμοκρασία ξεπέρασε τους σαράντα βαθμούς.', 'The temperature went over forty degrees.', 'The temperature exceeded forty degrees.', 'The temperature rose above forty degrees.'],
      ['Λόγω της ξηρασίας, οι αγρότες έχασαν τη σοδειά τους.', 'Because of the drought, the farmers lost their harvest.', 'Due to the drought, the farmers lost their harvest.', 'Because of the drought, the farmers lost their crops.', 'Due to the drought, the farmers lost their crops.'],
      ['Η πλημμύρα κατέστρεψε δεκάδες σπίτια.', 'The flood destroyed dozens of houses.', 'The flood destroyed dozens of homes.'],
      ['Πρέπει να μειώσουμε τις εκπομπές άνθρακα.', 'We must reduce carbon emissions.', 'We need to cut carbon emissions.', 'We have to reduce carbon emissions.'],
      ['Οι καύσωνες γίνονται όλο και πιο συχνοί.', 'Heatwaves are becoming more and more frequent.', 'Heatwaves are getting more and more frequent.', 'Heatwaves are becoming increasingly frequent.'],
      ['Οι πάγοι λιώνουν πιο γρήγορα από ό,τι περιμέναμε.', 'The ice is melting faster than we expected.', 'The ice is melting more quickly than we expected.'],
    ]),
    L('Energy', [
      ['ενέργεια', 'energy'],
      ['ηλιακός', 'solar'],
      ['ανεμογεννήτρια', 'wind turbine'],
      ['ανανεώσιμος', 'renewable'],
      ['καύσιμα', 'fuel / fuels', 'fuel', 'fuels'],
      ['κατανάλωση', 'consumption'],
      ['εξοικονομώ', '(I) save (energy, resources)', 'I save'],
    ], [
      ['Με τόσο ήλιο, η ηλιακή ενέργεια είναι η λογική λύση.', 'With so much sun, solar energy is the logical solution.', 'With this much sun, solar energy is the logical solution.', 'With so much sun, solar energy is the obvious solution.'],
      ['Στα νησιά βλέπεις παντού ανεμογεννήτριες.', 'On the islands you see wind turbines everywhere.', 'You see wind turbines everywhere on the islands.'],
      ['Οι ανανεώσιμες πηγές καλύπτουν το μισό της κατανάλωσης.', 'Renewable sources cover half of consumption.', 'Renewable sources cover half of the consumption.', 'Renewables cover half of consumption.'],
      ['Η τιμή των καυσίμων ανεβαίνει συνέχεια.', 'The price of fuel keeps going up.', 'Fuel prices keep rising.', 'Fuel prices keep going up.', 'The price of fuel keeps rising.'],
      ['Κλείνοντας τα φώτα, εξοικονομείς ενέργεια.', 'By turning off the lights, you save energy.', 'By switching off the lights, you save energy.', 'Turning off the lights saves energy.'],
      ['Η κατανάλωση ρεύματος αυξάνεται το καλοκαίρι.', 'Electricity consumption increases in summer.', 'Electricity consumption rises in summer.', 'Electricity consumption goes up in the summer.'],
    ]),
    L('Solutions', [
      ['μέτρο', 'measure / metre', 'measure', 'metre', 'meter'],
      ['πολιτική', 'policy / politics', 'policy', 'politics'],
      ['μείωση', 'reduction / decrease', 'reduction', 'decrease', 'cut'],
      ['βιώσιμος', 'sustainable'],
      ['επένδυση', 'investment'],
      ['συγκοινωνίες', 'public transport', 'public transportation', 'transport'],
      ['συνεργασία', 'cooperation / collaboration', 'cooperation', 'collaboration'],
    ], [
      ['Η κυβέρνηση πήρε νέα μέτρα για το περιβάλλον.', 'The government took new measures for the environment.', 'The government has taken new measures for the environment.', 'The government took new environmental measures.'],
      ['Χρειαζόμαστε μια πιο βιώσιμη πολιτική για τον τουρισμό.', 'We need a more sustainable tourism policy.', 'We need a more sustainable policy for tourism.'],
      ['Στόχος είναι η μείωση των εκπομπών κατά πενήντα τοις εκατό.', 'The goal is a fifty percent reduction in emissions.', 'The aim is a fifty percent reduction in emissions.', 'The goal is to reduce emissions by fifty percent.', 'The aim is to cut emissions by fifty percent.'],
      ['Οι επενδύσεις στην πράσινη ενέργεια αυξήθηκαν.', 'Investment in green energy has increased.', 'Investment in green energy increased.', 'Investments in green energy have increased.', 'Investments in green energy increased.'],
      ['Αν οι συγκοινωνίες ήταν καλύτερες, θα άφηνα το αυτοκίνητο.', 'If public transport were better, I would leave the car.', 'If public transport was better, I would leave the car.', 'If public transport were better, I would give up the car.', 'If public transport were better, I would leave my car.'],
      ['Χωρίς διεθνή συνεργασία δεν θα τα καταφέρουμε.', 'Without international cooperation we will not make it.', 'Without international cooperation we will not succeed.', 'We will not manage without international cooperation.'],
    ]),
  ], { title: 'Το χωριό του ήλιου', lines: [
    ['Δημοσιογράφος', 'Κύριε Δήμαρχε, το χωριό σας παράγει όλο το ρεύμα του. Πώς;', 'Mr Mayor, your village produces all its own electricity. How?'],
    ['Δήμαρχος', 'Πριν από πέντε χρόνια βάλαμε ηλιακά πάνελ σε όλες τις στέγες.', 'Five years ago we put solar panels on all the roofs.'],
    ['Δημοσιογράφος', 'Και ποιος πλήρωσε την επένδυση;', 'And who paid for the investment?'],
    ['Δήμαρχος', 'Οι κάτοικοι μαζί, σαν συνεταιρισμός. Κάθε οικογένεια έβαλε λίγα χρήματα.', 'The residents together, as a cooperative. Every family put in a little money.'],
    ['Δημοσιογράφος', 'Συμφέρει οικονομικά;', 'Does it pay off financially?'],
    ['Δήμαρχος', 'Ο λογαριασμός του ρεύματος έπεσε στο μισό. Και το περίσσευμα το πουλάμε.', 'The electricity bill fell by half. And we sell the surplus.'],
    ['Δημοσιογράφος', 'Υπήρξαν αντιδράσεις στην αρχή;', 'Were there objections at the start?'],
    ['Δήμαρχος', 'Πολλές! Ο παπάς έλεγε ότι τα πάνελ χαλάνε την εκκλησία. Τώρα έχει κι εκείνη.', 'Lots! The priest said the panels spoiled the church. Now it has them too.'],
  ], q: [['Where did they put the solar panels?', ['On all the roofs', 'In a field', 'Only on the church']], ['What happened to the electricity bill?', ['It fell by half', 'It doubled', 'It stayed the same']], ['Who objected at first?', ['The priest', 'The mayor', 'The journalist']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>Nouns from adjectives</h3>
    <p><b>-ότητα</b> makes abstract nouns: <b>ίσος → ισότητα</b> (equality), <b>άνισος → ανισότητα</b>, <b>ταυτός → ταυτότητα</b>. All are feminine.</p>
    <h3>While, whereas: ενώ</h3>
    <p><b>ενώ</b> contrasts two facts: <b>Οι πλούσιοι γίνονται πλουσιότεροι, ενώ οι φτωχοί φτωχότεροι.</b></p>
    <h3>As a foreigner</h3>
    <p><b>ως</b> = as (in the role of): <b>ως ξένη</b> = as a foreigner (woman), <b>ως δάσκαλος</b> = as a teacher.</p>`, [
    L('Inequality', [
      ['ανισότητα', 'inequality'],
      ['φτώχεια', 'poverty'],
      ['πλούσιος', 'rich / wealthy', 'rich', 'wealthy'],
      ['φτωχός', 'poor'],
      ['εισόδημα', 'income'],
      ['κοινωνικός', 'social'],
      ['αποκλεισμός', 'exclusion'],
    ], [
      ['Η ανισότητα μεγαλώνει σε όλη την Ευρώπη.', 'Inequality is growing all over Europe.', 'Inequality is growing across Europe.', 'Inequality is increasing throughout Europe.'],
      ['Ένα στα πέντε παιδιά ζει στη φτώχεια.', 'One in five children lives in poverty.', 'One child in five lives in poverty.'],
      ['Οι πλούσιοι γίνονται πλουσιότεροι, ενώ οι φτωχοί φτωχότεροι.', 'The rich get richer, while the poor get poorer.', 'The rich are getting richer, while the poor are getting poorer.', 'The rich get richer and the poor get poorer.'],
      ['Το μέσο εισόδημα έπεσε μετά την κρίση.', 'The average income fell after the crisis.', 'Average income fell after the crisis.', 'The average income dropped after the crisis.'],
      ['Ο κοινωνικός αποκλεισμός αφορά κυρίως τους ηλικιωμένους.', 'Social exclusion mainly affects the elderly.', 'Social exclusion mainly concerns the elderly.', 'Social exclusion mostly affects elderly people.'],
    ]),
    L('Migration', [
      ['μετανάστης', 'migrant / immigrant', 'migrant', 'immigrant', 'emigrant'],
      ['πρόσφυγας', 'refugee'],
      ['σύνορα', 'borders'],
      ['ενσωμάτωση', 'integration'],
      ['ξένος', 'foreign / foreigner / stranger', 'foreign', 'foreigner', 'stranger'],
      ['μεταναστεύω', '(I) emigrate / migrate', 'I emigrate', 'I migrate'],
      ['ρατσισμός', 'racism'],
    ], [
      ['Ο παππούς μου μετανάστευσε στη Γερμανία τη δεκαετία του εξήντα.', 'My grandfather emigrated to Germany in the sixties.', 'My grandfather emigrated to Germany in the 1960s.', 'My grandpa emigrated to Germany in the sixties.'],
      ['Πολλοί πρόσφυγες έφτασαν στα νησιά με βάρκες.', 'Many refugees arrived on the islands by boat.', 'Many refugees arrived on the islands in boats.', 'Many refugees reached the islands by boat.'],
      ['Η ενσωμάτωση των μεταναστών παίρνει χρόνο.', 'The integration of migrants takes time.', 'The integration of immigrants takes time.', 'Integrating migrants takes time.'],
      ['Η Ελλάδα έχει θαλάσσια σύνορα χιλιάδων χιλιομέτρων.', 'Greece has sea borders thousands of kilometres long.', 'Greece has sea borders of thousands of kilometres.', 'Greece has maritime borders thousands of kilometres long.'],
      ['Ως ξένη, ένιωθα πάντα ευπρόσδεκτη εδώ.', 'As a foreigner, I always felt welcome here.', 'As a foreigner I always felt welcome here.', '~Ως ξένος, ένιωθα πάντα ευπρόσδεκτος εδώ.'],
      ['Ο ρατσισμός δεν έχει θέση στο σχολείο.', 'Racism has no place in school.', 'Racism has no place at school.', 'There is no place for racism in school.'],
    ]),
    L('Generations', [
      ['γενιά', 'generation'],
      ['ηλικιωμένος', 'elderly / old person', 'elderly', 'old person', 'elderly person'],
      ['συνταξιούχος', 'pensioner / retiree', 'pensioner', 'retiree'],
      ['εγγόνι', 'grandchild'],
      ['νεολαία', 'youth / young people', 'youth', 'young people'],
      ['χάσμα', 'gap'],
      ['σέβομαι', '(I) respect', 'I respect'],
    ], [
      ['Κάθε γενιά νομίζει ότι η επόμενη είναι χειρότερη.', 'Every generation thinks the next one is worse.', 'Each generation thinks the next one is worse.', 'Every generation thinks that the next is worse.'],
      ['Οι ηλικιωμένοι στα χωριά μένουν συχνά μόνοι.', 'Elderly people in the villages often live alone.', 'The elderly in villages often live alone.', 'Old people in the villages often live alone.'],
      ['Πολλοί συνταξιούχοι βοηθούν οικονομικά τα παιδιά τους.', 'Many pensioners help their children financially.', 'Many pensioners support their children financially.', 'Many retirees help their children financially.'],
      ['Τα εγγόνια μου μιλάνε μια γλώσσα που δεν καταλαβαίνω!', 'My grandchildren speak a language I do not understand!', 'My grandchildren speak a language that I do not understand!'],
      ['Το χάσμα των γενεών είναι πιο μεγάλο από ποτέ.', 'The generation gap is bigger than ever.', 'The generation gap is wider than ever.'],
      ['Η νεολαία δεν εμπιστεύεται τους πολιτικούς.', 'Young people do not trust politicians.', 'The youth do not trust politicians.', 'Young people do not trust the politicians.'],
      ['Στο σπίτι μας σεβόμαστε πολύ τους μεγαλύτερους.', 'At home we greatly respect our elders.', 'In our house we really respect our elders.', 'At home we respect older people very much.'],
    ]),
  ], { title: 'Τρεις γενιές στο τραπέζι', lines: [
    ['Γιαγιά', 'Στα χρόνια μου, στα δεκαοχτώ ήμασταν ήδη παντρεμένοι.', 'In my day, at eighteen we were already married.'],
    ['Μητέρα', 'Και στα δεκαεννιά είχατε παιδί. Άλλες εποχές, μαμά.', 'And at nineteen you had a child. Different times, Mum.'],
    ['Εγγονή', 'Εγώ στα είκοσι πέντε μένω ακόμα μαζί σας.', 'I am twenty-five and I still live with you.'],
    ['Μητέρα', 'Γιατί με αυτόν τον μισθό δεν μπορείς να πληρώσεις ενοίκιο.', 'Because with that salary you cannot pay rent.'],
    ['Γιαγιά', 'Εμείς δεν είχαμε μισθό, είχαμε χωράφια.', 'We did not have salaries, we had fields.'],
    ['Εγγονή', 'Και τώρα τα χωράφια σου έγιναν ξενοδοχεία.', 'And now your fields have become hotels.'],
    ['Γιαγιά', 'Ναι, και τα δικά σου παιδιά θα μένουν σε ξενοδοχείο;', 'Yes, and will your children live in a hotel?'],
    ['Εγγονή', 'Αν είναι δικό μας, γιατί όχι;', 'If it is ours, why not?'],
  ], q: [['At what age was Grandma married?', ['Eighteen', 'Nineteen', 'Twenty-five']], ['Why does the granddaughter still live with her parents?', ['Her salary is too low for rent', 'She likes it there', 'She is still at school']], ["What happened to Grandma's fields?", ['They became hotels', 'They were sold to a farmer', 'They burned']]] }),

  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>Passive past</h3>
    <p>The news uses the passive aorist in <b>-θηκε</b> or <b>-στηκε</b>: <b>καταδικάστηκε</b> = was sentenced, <b>συνελήφθη</b> = was arrested (a learned form of <b>συλλαμβάνω</b>).</p>
    <h3>Until proven</h3>
    <p><b>μέχρι να</b> + short form = until: <b>μέχρι να αποδειχθεί</b> = until it is proven, <b>μέχρι να έρθεις</b> = until you come.</p>
    <h3>Addressing a judge</h3>
    <p>In a Greek court the presiding judge is addressed as <b>κύριε Πρόεδρε</b> or <b>κυρία Πρόεδρε</b>, like “Your Honour”.</p>`, [
    L('Rights', [
      ['δικαίωμα', 'right (legal)', 'right'],
      ['ελευθερία', 'freedom / liberty', 'freedom', 'liberty'],
      ['ισότητα', 'equality'],
      ['διάκριση', 'discrimination / distinction', 'discrimination', 'distinction'],
      ['σύνταγμα', 'constitution'],
      ['ψήφος', 'vote'],
      ['διαμαρτυρία', 'protest'],
    ], [
      ['Κάθε πολίτης έχει δικαίωμα στην εκπαίδευση.', 'Every citizen has the right to education.', 'Every citizen has a right to education.'],
      ['Η ελευθερία του λόγου προστατεύεται από το Σύνταγμα.', 'Freedom of speech is protected by the Constitution.', 'Free speech is protected by the Constitution.'],
      ['Αγωνίζονται για την ισότητα των φύλων.', 'They are fighting for gender equality.', 'They fight for gender equality.', 'They are fighting for equality of the sexes.'],
      ['Οι διακρίσεις στη δουλειά απαγορεύονται από τον νόμο.', 'Discrimination at work is forbidden by law.', 'Discrimination at work is prohibited by law.', 'Discrimination in the workplace is forbidden by law.'],
      ['Οι γυναίκες στην Ελλάδα πήραν δικαίωμα ψήφου το χίλια εννιακόσια πενήντα δύο.', 'Women in Greece got the right to vote in 1952.', 'Women in Greece won the right to vote in 1952.', 'Greek women got the vote in 1952.'],
      ['Χιλιάδες άνθρωποι πήραν μέρος στη διαμαρτυρία.', 'Thousands of people took part in the protest.', 'Thousands of people joined the protest.'],
    ]),
    L('The courts', [
      ['δικαστήριο', 'court'],
      ['δικαστής', 'judge'],
      ['δικηγόρος', 'lawyer'],
      ['δίκη', 'trial'],
      ['μάρτυρας', 'witness / martyr', 'witness'],
      ['ένοχος', 'guilty'],
      ['αθώος', 'innocent'],
    ], [
      ['Η υπόθεση θα πάει στο δικαστήριο.', 'The case will go to court.', 'The case is going to court.'],
      ['Ο δικαστής ζήτησε περισσότερα στοιχεία.', 'The judge asked for more evidence.', 'The judge requested more evidence.'],
      ['Χρειάζεσαι καλό δικηγόρο.', 'You need a good lawyer.'],
      ['Η δίκη κράτησε τρία χρόνια.', 'The trial lasted three years.'],
      ['Ο μάρτυρας είπε ότι δεν είδε τίποτα.', 'The witness said he saw nothing.', 'The witness said she saw nothing.', 'The witness said that he did not see anything.', 'The witness said he had not seen anything.', 'The witness said she had not seen anything.'],
      ['Είναι αθώος μέχρι να αποδειχθεί ένοχος.', 'He is innocent until proven guilty.', 'He is innocent until proved guilty.', 'He is innocent until he is proven guilty.'],
    ]),
    L('Crime', [
      ['έγκλημα', 'crime'],
      ['κλέφτης', 'thief'],
      ['κλοπή', 'theft'],
      ['συλλαμβάνω', '(I) arrest', 'I arrest'],
      ['φυλακή', 'prison / jail', 'prison', 'jail'],
      ['θύμα', 'victim'],
      ['κλέβω', '(I) steal / rob', 'I steal', 'I rob'],
    ], [
      ['Του έκλεψαν το πορτοφόλι στο μετρό.', 'His wallet was stolen on the metro.', 'They stole his wallet on the metro.', 'Someone stole his wallet on the metro.', 'He had his wallet stolen on the metro.'],
      ['Η αστυνομία συνέλαβε τον κλέφτη σε μία ώρα.', 'The police arrested the thief within an hour.', 'The police arrested the thief in an hour.', 'The police caught the thief within an hour.'],
      ['Οι κλοπές αυξήθηκαν το καλοκαίρι.', 'Thefts increased in the summer.', 'Thefts went up in the summer.', 'Thefts increased over the summer.'],
      ['Καταδικάστηκε σε πέντε χρόνια φυλακή.', 'He was sentenced to five years in prison.', 'She was sentenced to five years in prison.', 'He was sentenced to five years in jail.'],
      ['Το θύμα δεν θέλει να μιλήσει στους δημοσιογράφους.', 'The victim does not want to talk to the journalists.', 'The victim does not want to speak to journalists.', 'The victim does not want to talk to the press.'],
      ['Το έγκλημα έγινε στις δύο τα ξημερώματα.', 'The crime happened at two in the morning.', 'The crime took place at two in the morning.', "The crime was committed at two o'clock in the morning."],
    ]),
  ], { title: 'Ο μάρτυρας', lines: [
    ['Πρόεδρος', 'Κύριε Σταύρου, πού ήσασταν το βράδυ της δέκατης Μαΐου;', 'Mr Stavrou, where were you on the evening of the tenth of May?'],
    ['Μάρτυρας', 'Στο περίπτερό μου, απέναντι από την τράπεζα, όπως κάθε βράδυ.', 'At my kiosk, opposite the bank, like every evening.'],
    ['Δικηγόρος', 'Και τι είδατε;', 'And what did you see?'],
    ['Μάρτυρας', 'Έναν ψηλό άντρα με μαύρο καπέλο να βγαίνει τρέχοντας.', 'A tall man in a black hat coming out at a run.'],
    ['Δικηγόρος', 'Ήταν σκοτάδι. Πώς είστε σίγουρος για το χρώμα;', 'It was dark. How are you sure about the colour?'],
    ['Μάρτυρας', 'Γιατί το καπέλο το είχε αγοράσει από το περίπτερό μου το πρωί!', 'Because he had bought the hat at my kiosk that morning!'],
    ['Πρόεδρος', 'Και θα τον αναγνωρίζατε;', 'And would you recognise him?'],
    ['Μάρτυρας', 'Βεβαίως, κύριε Πρόεδρε. Μου χρωστάει ακόμα δύο ευρώ.', 'Certainly, Your Honour. He still owes me two euros.'],
  ], q: [['Where was the witness that evening?', ['At his kiosk opposite the bank', 'Inside the bank', 'At home']], ["How is he sure about the hat's colour?", ['He sold him the hat that morning', 'He has very good eyes', 'There was a street light']], ['Why else does he remember the man?', ['He still owes him two euros', 'He is his neighbour', 'He is famous']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>Learned participles</h3>
    <p>Economic Greek loves participles in <b>-όμενος</b> and <b>-μένος</b>: <b>αναμενόμενος</b> = expected, <b>αυξανόμενος</b> = growing, <b>ο επόμενος</b> = the next.</p>
    <h3>Than expected</h3>
    <p><b>από ό,τι</b> = than (before a clause): <b>μεγαλύτερη από ό,τι αναμενόταν</b> = bigger than expected. Note the comma in <b>ό,τι</b> (whatever), which keeps it apart from <b>ότι</b> (that).</p>
    <h3>Deal with</h3>
    <p><b>ασχολούμαι με</b> = I deal with, I work on: <b>ασχολείται με τις πωλήσεις</b>. <b>βγάζω κέρδος</b> = I make a profit.</p>`, [
    L('Business', [
      ['επιχείρηση', 'business / company', 'business', 'company', 'enterprise'],
      ['πελάτης', 'customer / client', 'customer', 'client'],
      ['κέρδος', 'profit'],
      ['έσοδα', 'revenue / income', 'revenue', 'income', 'takings'],
      ['έξοδα', 'expenses / costs', 'expenses', 'costs'],
      ['ανταγωνισμός', 'competition'],
      ['προϊόν', 'product'],
    ], [
      ['Η επιχείρηση είχε κέρδη για πρώτη φορά.', 'The business made a profit for the first time.', 'The company made a profit for the first time.', 'The business had profits for the first time.'],
      ['Ο πελάτης έχει πάντα δίκιο.', 'The customer is always right.'],
      ['Τα έσοδα δεν καλύπτουν τα έξοδα.', 'The revenue does not cover the expenses.', 'Revenue does not cover expenses.', 'Income does not cover expenses.', 'The income does not cover the costs.'],
      ['Ο ανταγωνισμός στον τουρισμό είναι μεγάλος.', 'Competition in tourism is fierce.', 'Competition in tourism is strong.', 'There is a lot of competition in tourism.'],
      ['Τα προϊόντα μας εξάγονται σε είκοσι χώρες.', 'Our products are exported to twenty countries.'],
    ]),
    L('Economic news', [
      ['οικονομία', 'economy'],
      ['πληθωρισμός', 'inflation'],
      ['ανάπτυξη', 'growth / development', 'growth', 'development'],
      ['κρίση', 'crisis'],
      ['φόρος', 'tax'],
      ['εξαγωγές', 'exports'],
      ['επιτόκιο', 'interest rate'],
    ], [
      ['Η ελληνική οικονομία μεγαλώνει ξανά.', 'The Greek economy is growing again.'],
      ['Ο πληθωρισμός έφτασε το τρία τοις εκατό.', 'Inflation reached three percent.', 'Inflation hit three percent.'],
      ['Η ανάπτυξη ήταν μεγαλύτερη από ό,τι αναμενόταν.', 'Growth was higher than expected.', 'Growth was greater than expected.', 'Growth was bigger than expected.'],
      ['Η κρίση άλλαξε τις ζωές μας.', 'The crisis changed our lives.', 'The crisis has changed our lives.'],
      ['Οι φόροι στη βενζίνη είναι πολύ υψηλοί.', 'Taxes on petrol are very high.', 'The taxes on petrol are very high.', 'Taxes on gas are very high.', 'Taxes on gasoline are very high.'],
      ['Οι εξαγωγές λαδιού αυξήθηκαν κατά δέκα τοις εκατό.', 'Olive oil exports rose by ten percent.', 'Olive oil exports increased by ten percent.', 'Oil exports increased by ten percent.'],
      ['Η τράπεζα ανέβασε τα επιτόκια.', 'The bank raised interest rates.', 'The bank has raised interest rates.', 'The bank put up interest rates.'],
    ]),
    L('Starting a company', [
      ['επιχειρηματίας', 'entrepreneur / businessperson', 'entrepreneur', 'businessman', 'businesswoman'],
      ['ιδρύω', '(I) found / set up', 'I found', 'I set up', 'I establish'],
      ['χρηματοδότηση', 'funding / financing', 'funding', 'financing'],
      ['γραφειοκρατία', 'bureaucracy / red tape', 'bureaucracy', 'red tape'],
      ['συνεταίρος', 'business partner', 'partner'],
      ['λογιστής', 'accountant'],
    ], [
      ['Από παιδί ήθελε να γίνει επιχειρηματίας.', 'Since childhood she has wanted to be an entrepreneur.', 'Ever since he was a child he wanted to become an entrepreneur.', 'Since she was a child she wanted to be an entrepreneur.', 'Since he was a child he wanted to be a businessman.'],
      ['Ίδρυσαν την εταιρεία σε ένα γκαράζ.', 'They founded the company in a garage.', 'They set up the company in a garage.', 'They started the company in a garage.'],
      ['Βρήκαμε χρηματοδότηση από ένα ευρωπαϊκό πρόγραμμα.', 'We found funding from a European programme.', 'We got funding from a European programme.', 'We got funding from a European program.'],
      ['Η γραφειοκρατία είναι ο μεγαλύτερος εχθρός των μικρών επιχειρήσεων.', 'Bureaucracy is the biggest enemy of small businesses.', 'Red tape is the biggest enemy of small businesses.', 'Bureaucracy is the greatest enemy of small businesses.'],
      ['Ο συνεταίρος μου ασχολείται με τις πωλήσεις.', 'My partner deals with sales.', 'My business partner deals with sales.', 'My partner handles sales.', 'My business partner handles the sales.'],
      ['Ο λογιστής μάς είπε να πληρώσουμε τον φόρο μέχρι το τέλος του μήνα.', 'The accountant told us to pay the tax by the end of the month.', 'Our accountant told us to pay the tax by the end of the month.'],
    ]),
  ], { title: 'Τα σαπούνια της γιαγιάς', lines: [
    ['Ελένη', 'Ξεκίνησα να φτιάχνω σαπούνια από λάδι, με τη συνταγή της γιαγιάς μου.', "I started making olive oil soap with my grandmother's recipe."],
    ['Νίκος', 'Και τα πουλάς;', 'And do you sell them?'],
    ['Ελένη', 'Στην αρχή μόνο σε φίλους. Τώρα έχω πελάτες σε πέντε χώρες.', 'At first only to friends. Now I have customers in five countries.'],
    ['Νίκος', 'Μπράβο! Βγάζεις κέρδος;', 'Well done! Are you making a profit?'],
    ['Ελένη', 'Μικρό. Τα έξοδα για τα μεταφορικά είναι μεγάλα.', 'A small one. The shipping costs are high.'],
    ['Νίκος', 'Δεν σκέφτηκες να βρεις συνεταίρο;', 'Have you not thought about finding a partner?'],
    ['Ελένη', 'Το σκέφτηκα. Αλλά πρώτα η γραφειοκρατία: τρεις μήνες περιμένω μια άδεια!', 'I have. But first the red tape: I have been waiting three months for a licence!'],
    ['Νίκος', 'Καλώς ήρθες στον κόσμο των επιχειρήσεων.', 'Welcome to the world of business.'],
  ], q: [['What does Eleni make?', ['Olive oil soap', 'Olive oil', 'Bread']], ['Where are her customers?', ['In five countries', 'Only among friends', 'Only in Greece']], ['What is she waiting for?', ['A licence', 'A partner', 'A loan']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>Giving a verdict</h3>
    <p><b>Κατά τη γνώμη μου</b> = In my opinion. <b>Μου φάνηκε</b> = It seemed to me: <b>μου φάνηκε βαρετό</b>. <b>Όσον αφορά</b> + object form = as for, regarding.</p>
    <h3>So… that</h3>
    <p><b>τόσο… που</b> = so… that: <b>Ήταν τόσο βαρετό που το άφησα στη μέση.</b> = It was so boring that I gave up halfway.</p>
    <h3>It is about</h3>
    <p><b>Πρόκειται για</b> + object form = it is about, it is a matter of: <b>Πρόκειται για μια ιστορία αγάπης.</b></p>`, [
    L('Reviews', [
      ['κριτική', 'review / criticism', 'review', 'criticism'],
      ['κριτικός', 'critic'],
      ['βαθμολογία', 'rating / score / marks', 'rating', 'score'],
      ['αξιόλογος', 'remarkable / worthwhile', 'remarkable', 'worthwhile', 'noteworthy'],
      ['μέτριος', 'mediocre / average', 'mediocre', 'average'],
      ['εντυπωσιακός', 'impressive / striking', 'impressive', 'striking', 'spectacular'],
      ['απογοήτευση', 'disappointment'],
    ], [
      ['Η ταινία πήρε πολύ καλές κριτικές.', 'The film got very good reviews.', 'The movie got very good reviews.', 'The film received very good reviews.'],
      ['Οι κριτικοί ενθουσιάστηκαν με την παράσταση.', 'The critics were thrilled by the performance.', 'The critics loved the performance.', 'The critics were enthusiastic about the performance.'],
      ['Το εστιατόριο έχει υψηλή βαθμολογία στο ίντερνετ.', 'The restaurant has a high rating online.', 'The restaurant has a high rating on the internet.', 'The restaurant is highly rated online.'],
      ['Είναι ένα αξιόλογο πρώτο μυθιστόρημα.', 'It is a remarkable first novel.', 'It is a worthwhile first novel.', 'It is a noteworthy first novel.'],
      ['Το φαγητό ήταν μέτριο και ακριβό.', 'The food was mediocre and expensive.', 'The food was average and expensive.'],
      ['Τα σκηνικά ήταν εντυπωσιακά, αλλά το έργο ήταν απογοήτευση.', 'The sets were impressive, but the play was a disappointment.', 'The scenery was impressive, but the play was a disappointment.', 'The sets were impressive but the play was disappointing.'],
    ]),
    L('Taste', [
      ['γούστο', 'taste (style)', 'taste'],
      ['προτίμηση', 'preference'],
      ['κλασικός', 'classical / classic', 'classical', 'classic'],
      ['σύγχρονος', 'contemporary / modern', 'contemporary', 'modern'],
      ['βαρετός', 'boring', 'dull'],
      ['συγκινητικός', 'moving / touching', 'moving', 'touching'],
    ], [
      ['Έχει πολύ καλό γούστο στα ρούχα.', 'She has very good taste in clothes.', 'He has very good taste in clothes.'],
      ['Δεν είναι θέμα ποιότητας, είναι θέμα προτίμησης.', 'It is not a question of quality, it is a question of preference.', 'It is not a matter of quality, it is a matter of preference.', 'It is not about quality, it is about preference.'],
      ['Ακούω μόνο κλασική μουσική όταν διαβάζω.', 'I only listen to classical music when I study.', 'I listen only to classical music when I study.', 'I only listen to classical music when I read.'],
      ['Η σύγχρονη τέχνη δεν είναι για όλους.', 'Contemporary art is not for everyone.', 'Modern art is not for everyone.', 'Contemporary art is not for everybody.'],
      ['Το βιβλίο ήταν τόσο βαρετό που το άφησα στη μέση.', 'The book was so boring that I gave up halfway through.', 'The book was so boring that I stopped halfway.', 'The book was so boring I left it halfway through.'],
      ['Το τέλος της ταινίας ήταν πολύ συγκινητικό.', 'The end of the film was very moving.', 'The ending of the film was very moving.', 'The end of the movie was very touching.', 'The ending of the movie was very moving.'],
    ]),
    L('Interpretation', [
      ['ερμηνεία', 'interpretation / performance (acting)', 'interpretation', 'performance'],
      ['σύμβολο', 'symbol'],
      ['νόημα', 'meaning / point', 'meaning', 'point', 'sense'],
      ['συμβολίζω', '(I) symbolise', 'I symbolise', 'I symbolize'],
      ['αναλύω', '(I) analyse', 'I analyse', 'I analyze'],
      ['υπαινιγμός', 'hint / allusion', 'hint', 'allusion'],
    ], [
      ['Η ερμηνεία της ηθοποιού ήταν συγκλονιστική.', "The actress's performance was stunning.", 'The actress gave a stunning performance.', "The actress's performance was overwhelming."],
      ['Η θάλασσα στο ποίημα συμβολίζει την ελευθερία.', 'The sea in the poem symbolises freedom.', 'The sea in the poem symbolizes freedom.', 'In the poem the sea symbolises freedom.'],
      ['Ποιο είναι το νόημα αυτού του πίνακα;', 'What is the meaning of this painting?', 'What does this painting mean?'],
      ['Οι μαθητές αναλύουν ένα ποίημα του Σεφέρη.', 'The pupils are analysing a poem by Seferis.', 'The students are analysing a poem by Seferis.', 'The students are analyzing a poem by Seferis.', 'The pupils analyse a poem by Seferis.'],
      ['Το κόκκινο χρώμα είναι σύμβολο του πάθους.', 'The colour red is a symbol of passion.', 'The color red is a symbol of passion.', 'Red is a symbol of passion.'],
      ['Στο τέλος υπάρχει ένας υπαινιγμός για τον πόλεμο.', 'At the end there is a hint about the war.', 'At the end there is an allusion to the war.', 'At the end there is a reference to the war.'],
    ]),
  ], { title: 'Μετά την παράσταση', lines: [
    ['Κατερίνα', 'Λοιπόν; Σου άρεσε;', 'Well? Did you like it?'],
    ['Αλέξης', 'Οι ηθοποιοί ήταν εξαιρετικοί. Το έργο όμως δεν το κατάλαβα.', 'The actors were excellent. But I did not understand the play.'],
    ['Κατερίνα', 'Τι δεν κατάλαβες; Είναι η Αντιγόνη!', 'What did you not understand? It is Antigone!'],
    ['Αλέξης', 'Την Αντιγόνη την ξέρω. Γιατί όμως φορούσαν όλοι στολές αστροναύτη;', 'I know Antigone. But why were they all wearing astronaut suits?'],
    ['Κατερίνα', 'Είναι σύγχρονη ερμηνεία. Το διάστημα συμβολίζει τη μοναξιά της.', 'It is a modern interpretation. Space symbolises her loneliness.'],
    ['Αλέξης', 'Και το ρομπότ που τραγουδούσε;', 'And the robot that was singing?'],
    ['Κατερίνα', 'Αυτός ήταν ο χορός.', 'That was the chorus.'],
    ['Αλέξης', 'Την επόμενη φορά διαλέγω εγώ: πάμε σινεμά.', 'Next time I choose: we are going to the cinema.'],
  ], q: [['What did Alexis think of the actors?', ['They were excellent', 'They were boring', 'They were too old']], ['What were the actors wearing?', ['Astronaut suits', 'Ancient costumes', 'Black clothes']], ['What did the robot stand for?', ['The chorus', 'Antigone', 'The king']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>Years and centuries</h3>
    <p>Years are read as numbers with <b>το</b>: <b>το 1821</b> = <b>το χίλια οχτακόσια είκοσι ένα</b>. Centuries use ordinals: <b>ο εικοστός αιώνας</b> = the twentieth century. Older people say just <b>το εικοσιδύο</b> for 1922.</p>
    <h3>During</h3>
    <p><b>κατά τη διάρκεια</b> + genitive = during: <b>κατά τη διάρκεια του πολέμου</b>. In speech, simply <b>στον πόλεμο, στην Κατοχή</b>.</p>
    <h3>Feast days</h3>
    <p><b>το Πάσχα</b> (Easter) and <b>τα Χριστούγεννα</b> (Christmas, plural) are the big feasts. <b>Καλό Πάσχα!</b> <b>Καλά Χριστούγεννα!</b> On Easter night people say <b>Χριστός Ανέστη!</b></p>`, [
    L('The past', [
      ['αιώνας', 'century'],
      ['επανάσταση', 'revolution'],
      ['αυτοκρατορία', 'empire'],
      ['κατοχή', 'occupation (military)', 'occupation'],
      ['ανεξαρτησία', 'independence'],
      ['μάχη', 'battle'],
      ['πολεμάω', '(I) fight (in a war)', 'I fight'],
    ], [
      ['Η Επανάσταση ξεκίνησε το χίλια οχτακόσια είκοσι ένα.', 'The Revolution began in 1821.', 'The Revolution started in 1821.'],
      ['Η Ελλάδα ήταν μέρος της Οθωμανικής Αυτοκρατορίας για αιώνες.', 'Greece was part of the Ottoman Empire for centuries.'],
      ['Στην Κατοχή ο κόσμος πεινούσε.', 'During the Occupation people were starving.', 'During the Occupation people went hungry.', 'In the Occupation people were starving.'],
      ['Γιορτάζουμε την ανεξαρτησία στις είκοσι πέντε Μαρτίου.', 'We celebrate independence on the twenty-fifth of March.', 'We celebrate independence on March twenty-fifth.', 'We celebrate independence on 25 March.'],
      ['Η μάχη του Μαραθώνα έγινε πριν από δυόμισι χιλιάδες χρόνια.', 'The battle of Marathon took place two and a half thousand years ago.', 'The Battle of Marathon happened two and a half thousand years ago.'],
      ['Ο προπάππους μου πολέμησε στην Αλβανία.', 'My great-grandfather fought in Albania.'],
      ['Ο εικοστός αιώνας ήταν δύσκολος για την Ελλάδα.', 'The twentieth century was hard for Greece.', 'The twentieth century was difficult for Greece.'],
    ]),
    L('Traditions', [
      ['έθιμο', 'custom (tradition)', 'custom'],
      ['Πάσχα', 'Easter'],
      ['Χριστούγεννα', 'Christmas'],
      ['πανηγύρι', 'village festival / fair', 'festival', 'fair', 'feast'],
      ['παραδοσιακός', 'traditional'],
      ['νηστεία', 'fasting / fast', 'fasting', 'fast', 'Lent'],
      ['κάλαντα', 'carols'],
    ], [
      ['Το Πάσχα είναι η μεγαλύτερη γιορτή για τους Έλληνες.', 'Easter is the biggest holiday for the Greeks.', 'Easter is the biggest celebration for Greeks.', 'Easter is the most important holiday for Greeks.'],
      ['Το Πάσχα τσουγκρίζουμε κόκκινα αυγά.', 'At Easter we crack red eggs.', 'At Easter we knock red eggs together.', 'At Easter we tap red eggs together.'],
      ['Τα παιδιά λένε τα κάλαντα την παραμονή των Χριστουγέννων.', 'The children sing carols on Christmas Eve.', 'Children sing carols on Christmas Eve.', 'The children sing the carols on Christmas Eve.'],
      ['Το καλοκαίρι κάθε χωριό έχει το πανηγύρι του.', 'In summer every village has its own festival.', 'In the summer every village has its festival.', 'Every village has its festival in the summer.'],
      ['Πολλοί κρατάνε νηστεία πριν από το Πάσχα.', 'Many people fast before Easter.', 'Many people keep the fast before Easter.', 'Many people observe the fast before Easter.'],
      ['Στο πανηγύρι χορέψαμε παραδοσιακούς χορούς.', 'At the festival we danced traditional dances.', 'We danced traditional dances at the festival.'],
      ['Αυτό το έθιμο υπάρχει μόνο στην Κρήτη.', 'This custom only exists in Crete.', 'This custom exists only in Crete.', 'This tradition only exists in Crete.'],
    ]),
    L('Who we are', [
      ['ταυτότητα', 'identity / ID card', 'identity', 'ID card'],
      ['ρίζες', 'roots'],
      ['καταγωγή', 'origin / descent', 'origin', 'descent', 'ancestry'],
      ['ομογενής', 'person of Greek descent abroad', 'Greek abroad', 'diaspora Greek'],
      ['διάλεκτος', 'dialect'],
      ['περηφάνια', 'pride'],
      ['ανήκω', '(I) belong', 'I belong'],
    ], [
      ['Η γλώσσα είναι μέρος της ταυτότητάς μας.', 'Language is part of our identity.', 'Language is a part of our identity.'],
      ['Οι ρίζες μου είναι από τη Μικρά Ασία.', 'My roots are in Asia Minor.', 'My roots are from Asia Minor.', 'My family comes from Asia Minor.'],
      ['Είναι Αυστραλός ελληνικής καταγωγής.', 'He is an Australian of Greek descent.', 'He is an Australian of Greek origin.', 'He is Australian of Greek descent.'],
      ['Οι ομογενείς της Μελβούρνης μιλάνε ακόμα ελληνικά.', 'The Greeks of Melbourne still speak Greek.', 'The Greeks in Melbourne still speak Greek.', 'The Greek community of Melbourne still speaks Greek.'],
      ['Η γιαγιά μου μιλάει την κρητική διάλεκτο.', 'My grandmother speaks the Cretan dialect.', 'My grandmother speaks Cretan dialect.', 'My grandma speaks the Cretan dialect.'],
      ['Νιώθω περηφάνια για τον τόπο μου.', 'I feel proud of my homeland.', 'I feel pride in my homeland.', 'I am proud of where I come from.'],
      ['Νιώθω ότι ανήκω και στις δύο χώρες.', 'I feel that I belong to both countries.', 'I feel I belong to both countries.', 'I feel that I belong in both countries.', 'I feel I belong in both countries.'],
    ]),
  ], { title: 'Η κασέλα', lines: [
    ['Άννα', 'Γιαγιά, τι είναι αυτή η παλιά κασέλα;', 'Grandma, what is this old chest?'],
    ['Γιαγιά', 'Την έφερε η μητέρα μου από τη Σμύρνη, το εικοσιδύο.', "My mother brought it from Smyrna, in '22."],
    ['Άννα', 'Ήταν πρόσφυγας;', 'Was she a refugee?'],
    ['Γιαγιά', 'Ναι. Ήρθε με ένα καράβι, με μια κασέλα και ένα κλειδί.', 'Yes. She came on a ship, with a chest and a key.'],
    ['Άννα', 'Τι κλειδί ήταν;', 'What key was it?'],
    ['Γιαγιά', 'Του σπιτιού τους εκεί. Πίστευε ότι θα γύριζαν.', 'The key to their house there. She believed they would go back.'],
    ['Άννα', 'Και γύρισε ποτέ;', 'And did she ever go back?'],
    ['Γιαγιά', 'Ποτέ. Αλλά το κλειδί το κράτησε μέχρι το τέλος. Τώρα είναι δικό σου.', 'Never. But she kept the key until the end. Now it is yours.'],
  ], q: [['Where did the chest come from?', ['Smyrna', 'Crete', 'Athens']], ['What was the key for?', ['Their house in Smyrna', 'The chest', 'A church']], ["Did Grandma's mother ever go back?", ['No, never', 'Yes, once', 'Yes, every summer']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>Structuring an argument</h3>
    <p><b>καταρχάς</b> = first of all, <b>επιπλέον</b> = moreover, <b>από την άλλη</b> = on the other hand, <b>ωστόσο</b> = however, <b>συνεπώς</b> = consequently, <b>εν κατακλείδι</b> = in conclusion.</p>
    <h3>Disagreeing politely</h3>
    <p><b>Σέβομαι την άποψή σας, αλλά…</b> = I respect your view, but… <b>Διαφωνώ κάθετα</b> = I strongly disagree. <b>Έχετε δίκιο σε ένα σημείο</b> = You are right on one point.</p>
    <h3>Must be done: να + passive</h3>
    <p><b>πρέπει να απορριφθεί</b> = it must be rejected, <b>πρέπει να ληφθεί απόφαση</b> = a decision must be taken.</p>`, [
    L('Making an argument', [
      ['επιχείρημα', 'argument (reason)', 'argument'],
      ['άποψη', 'view / point of view', 'view', 'point of view', 'opinion'],
      ['καταρχάς', 'first of all / to begin with', 'first of all', 'to begin with'],
      ['επιπλέον', 'moreover / in addition', 'moreover', 'in addition', 'furthermore'],
      ['συνεπώς', 'consequently', 'therefore'],
      ['στοιχεία', 'data / evidence', 'data', 'evidence', 'figures'],
    ], [
      ['Καταρχάς, θέλω να ευχαριστήσω όλους για την παρουσία τους.', 'First of all, I want to thank everyone for being here.', 'First of all, I would like to thank everyone for their presence.', 'First of all, I want to thank everyone for coming.'],
      ['Το επιχείρημά σου δεν στέκει.', 'Your argument does not hold up.', 'Your argument does not stand up.', 'Your argument does not hold water.'],
      ['Σέβομαι την άποψή σου, αλλά διαφωνώ.', 'I respect your view, but I disagree.', 'I respect your point of view, but I disagree.', 'I respect your opinion, but I disagree.'],
      ['Επιπλέον, το σχέδιο κοστίζει πάρα πολύ.', 'Moreover, the plan costs far too much.', 'In addition, the plan costs too much.', 'Furthermore, the plan costs far too much.', 'Moreover, the plan is far too expensive.'],
      ['Τα στοιχεία δείχνουν το αντίθετο.', 'The data show the opposite.', 'The data shows the opposite.', 'The evidence shows the opposite.', 'The figures show the opposite.'],
      ['Συνεπώς, η πρόταση πρέπει να απορριφθεί.', 'Consequently, the proposal must be rejected.', 'Therefore, the proposal must be rejected.', 'The proposal must therefore be rejected.'],
    ]),
    L('Disagreeing', [
      ['διαφωνώ', '(I) disagree', 'I disagree'],
      ['αντίθετος', 'opposite / against', 'opposite', 'against', 'opposed'],
      ['ωστόσο', 'nevertheless / however', 'nevertheless', 'however', 'still'],
      ['αντίρρηση', 'objection'],
      ['υπερβολή', 'exaggeration'],
      ['παρεξήγηση', 'misunderstanding'],
    ], [
      ['Διαφωνώ κάθετα μαζί σας.', 'I strongly disagree with you.', 'I completely disagree with you.', 'I totally disagree with you.'],
      ['Είμαι αντίθετη με την κατασκευή του δρόμου.', 'I am against the construction of the road.', 'I am opposed to the construction of the road.', 'I am against building the road.', '~Είμαι αντίθετος με την κατασκευή του δρόμου.'],
      ['Έχει δίκιο, ωστόσο δεν είναι τόσο απλό.', 'He is right, but it is not that simple.', 'She is right, but it is not that simple.', 'He is right; nevertheless, it is not so simple.', 'She is right; however, it is not so simple.'],
      ['Έχει κανείς αντίρρηση;', 'Does anyone object?', 'Does anyone have any objection?', 'Does anybody have an objection?', 'Has anyone got any objections?'],
      ['Αυτό είναι υπερβολή!', 'That is an exaggeration!', 'That is going too far!', 'That is over the top!'],
      ['Νομίζω ότι έγινε μια παρεξήγηση.', 'I think there has been a misunderstanding.', 'I think there was a misunderstanding.'],
    ]),
    L('Finding a compromise', [
      ['συμβιβασμός', 'compromise'],
      ['συμφωνία', 'agreement / deal', 'agreement', 'deal'],
      ['μέση λύση', 'middle ground / middle way', 'middle ground', 'middle way'],
      ['υποχωρώ', '(I) back down / give way', 'I back down', 'I give way', 'I give in'],
      ['διάλογος', 'dialogue', 'dialog'],
      ['κοινός', 'common / shared', 'common', 'shared'],
      ['συναίνεση', 'consensus'],
    ], [
      ['Καταλήξαμε σε έναν συμβιβασμό.', 'We reached a compromise.', 'We came to a compromise.', 'We arrived at a compromise.'],
      ['Υπογράψαμε τη συμφωνία χθες το βράδυ.', 'We signed the agreement last night.', 'We signed the deal last night.', 'We signed the agreement yesterday evening.'],
      ['Πρέπει να βρούμε μια μέση λύση.', 'We have to find a middle ground.', 'We need to find a middle ground.', 'We must find a middle way.', 'We need to find a compromise.'],
      ['Κανείς δεν θέλει να υποχωρήσει.', 'Nobody wants to back down.', 'No one wants to back down.', 'No one wants to give way.', 'Nobody wants to give in.'],
      ['Ο διάλογος είναι ο μόνος δρόμος.', 'Dialogue is the only way.', 'Dialogue is the only path.'],
      ['Έχουμε περισσότερα κοινά από όσα νομίζουμε.', 'We have more in common than we think.'],
      ['Η απόφαση πάρθηκε με συναίνεση.', 'The decision was taken by consensus.', 'The decision was made by consensus.', 'The decision was reached by consensus.'],
    ]),
  ], { title: 'Η συνέλευση του χωριού', lines: [
    ['Πρόεδρος', 'Ένα είναι το θέμα: ο νέος δρόμος προς την παραλία.', 'There is one item: the new road to the beach.'],
    ['Κυρία Ειρήνη', 'Είμαι κάθετα αντίθετη. Θα καταστρέψει τον ελαιώνα.', 'I am strongly against it. It will destroy the olive grove.'],
    ['Κύριος Παύλος', 'Ωστόσο, χωρίς δρόμο οι τουρίστες δεν έρχονται και τα παιδιά μας φεύγουν.', 'However, without a road tourists do not come and our children leave.'],
    ['Κυρία Ειρήνη', 'Υπερβολές! Τα παιδιά φεύγουν για δουλειά, όχι για δρόμους.', 'Exaggerations! The children leave for work, not for roads.'],
    ['Κύριος Παύλος', 'Ακριβώς. Και η δουλειά έρχεται με τον τουρισμό.', 'Exactly. And work comes with tourism.'],
    ['Πρόεδρος', 'Κι αν ο δρόμος περάσει γύρω από τον ελαιώνα;', 'And what if the road goes around the olive grove?'],
    ['Κυρία Ειρήνη', 'Θα είναι πιο μακρύς και πιο ακριβός.', 'It will be longer and more expensive.'],
    ['Κύριος Παύλος', 'Αλλά θα μείνουν και οι ελιές και οι τουρίστες. Δέχομαι.', 'But both the olives and the tourists will stay. I accept.'],
  ], q: [['Where would the new road lead?', ['To the beach', 'To the church', 'To the next village']], ['Why is Mrs Eirini against it?', ['It will destroy the olive grove', 'It is too expensive', 'She hates tourists']], ['What compromise is proposed?', ['The road goes around the olive grove', 'No road at all', 'A smaller road']]] }),
);

Object.assign(C.gloss, {
  'ζήτησε': 'asked for',
  'υπεύθυνου': 'manager, person in charge (of)', 'πωλήσεων': 'of sales', 'υποψήφιοι': 'candidates', 'μιλούν': '(they) speak', 'ξένες': 'foreign', 'γλώσσες': 'languages',
  'προσέλαβε': 'hired, took on', 'καινούργιους': 'new', 'υπαλλήλους': 'employees', 'δεξιότητες': 'skills', 'καμία': 'no, none, any', 'θέσης': 'of the position',
  'υψηλές': 'high', 'ζητήσω': '(to) ask for', 'αφεντικό': 'boss', 'εκτιμά': 'appreciates, values', 'έργο': 'project, work, play', 'ανέλαβε': 'took over, took on',
  'τμήματος': 'of the department', 'τηλεργασία': 'remote work, teleworking', 'αύξησε': 'increased', 'ομάδας': 'of the team', 'απέλυσαν': '(they) fired', 'προειδοποίηση': 'warning',
  'παραιτήθηκα': '(I) resigned', 'ανοίξει': '(to) open', 'δική': 'own', 'νέους': 'young people, new', 'υψηλή': 'high', 'αυτοαπασχολούμενη': 'self-employed (woman)',
  'είδησης': 'of the news item', 'πυρκαγιές': 'fires, wildfires', 'άρθρου': 'of the article', 'παραπλανητικός': 'misleading', 'παρακολουθεί': 'follows, watches', 'δημοκρατία': 'democracy',
  'αναφέρει': 'reports, mentions', 'υπουργός': 'minister', 'παραιτηθεί': '(to) resign', 'περνάει': 'spends, passes', 'κοινωνικής': 'social', 'δικτύωσης': 'networking',
  'ανάρτησή': 'post (ανάρτησή της = her post)', 'διαδόθηκε': 'spread', 'λίγες': 'a few', 'χιλιάδες': 'thousands', 'ακολούθους': 'followers', 'διαβάζεις': '(you) read',
  'σχόλια': 'comments', 'θυμώσεις': '(you) get angry', 'κοινοποιείς': '(you) share', 'ελέγξεις': '(you) check', 'ψεύτικες': 'fake', 'διαδίδονται': 'spread, are spread',
  'αληθινές': 'true, real', 'κοινή': 'common, public', 'διχασμένη': 'divided', 'σύμφωνα': 'according (σύμφωνα με = according to)', 'τελευταία': 'latest, last', 'κόμμα': 'party (political)',
  'χάνει': 'loses', 'έδαφος': 'ground', 'πολιτών': 'of citizens', 'υπέρ': 'in favour of', 'νόμου': 'of the law', 'διαφωνεί': 'disagrees',
  'ήξερε': 'knew', 'δημοσιεύτηκε': 'was published', 'διεθνές': 'international', 'περιοδικό': 'journal, magazine', 'ερευνητές': 'researchers', 'έκαναν': '(they) did',
  'αποτελέσματα': 'results', 'εντυπωσιακά': 'impressive', 'προστατεύει': 'protects', 'καρδιά': 'heart', 'αιώνα': 'century (object form)', 'αποδειχθεί': '(to) be proven',
  'μεσογειακή': 'Mediterranean', 'θεωρείται': 'is considered', 'υγιεινές': 'healthy', 'κακή': 'bad', 'κόβεται': 'is cut, is given up', 'δύσκολα': 'with difficulty',
  'πορτοκάλια': 'oranges', 'βιταμίνες': 'vitamins', 'τούρτα': 'cake', 'πεντακόσιες': 'five hundred', 'νέων': 'of young people', 'κινείσαι': '(you) move',
  'ασφάλισή': 'insurance (ασφάλισή μου = my insurance)', 'καλύπτει': 'covers', 'δημόσιο': 'public', 'υγείας': 'of health', 'νοσηλευτές': 'nurses', 'δουλεύουν': '(they) work',
  'πήγε': 'went', 'γρίπης': 'of flu', 'κλιματική': 'climate (adj.)', 'επηρεάζει': 'affects', 'πλανήτη': 'planet', 'ξεπέρασε': 'exceeded, went over',
  'βαθμούς': 'degrees', 'λόγω': 'because of, due to', 'ξηρασίας': 'of the drought', 'αγρότες': 'farmers', 'σοδειά': 'harvest', 'κατέστρεψε': 'destroyed',
  'δεκάδες': 'dozens', 'σπίτια': 'houses', 'μειώσουμε': '(to) reduce', 'άνθρακα': 'carbon', 'καύσωνες': 'heatwaves', 'γίνονται': 'become',
  'συχνοί': 'frequent', 'πάγοι': 'ice', 'λιώνουν': 'melt', 'περιμέναμε': '(we) expected', 'ηλιακή': 'solar', 'νησιά': 'islands',
  'παντού': 'everywhere', 'ανεμογεννήτριες': 'wind turbines', 'ανανεώσιμες': 'renewable', 'πηγές': 'sources', 'καλύπτουν': 'cover', 'μισό': 'half',
  'κατανάλωσης': 'of consumption', 'καυσίμων': 'of fuel', 'ανεβαίνει': 'goes up, rises', 'συνέχεια': 'continually, all the time', 'κλείνοντας': 'turning off, closing', 'φώτα': 'lights',
  'εξοικονομείς': '(you) save', 'ρεύματος': 'of electricity', 'αυξάνεται': 'increases', 'κυβέρνηση': 'government', 'μέτρα': 'measures', 'βιώσιμη': 'sustainable',
  'τουρισμό': 'tourism', 'εκπομπών': 'of emissions', 'κατά': 'by, during, against', 'επενδύσεις': 'investments', 'πράσινη': 'green', 'αυξήθηκαν': 'increased',
  'καλύτερες': 'better', 'διεθνή': 'international', 'μεγαλώνει': 'grows', 'ευρώπη': 'Europe', 'πλούσιοι': 'the rich', 'πλουσιότεροι': 'richer',
  'ενώ': 'while, whereas', 'φτωχοί': 'the poor', 'φτωχότεροι': 'poorer', 'μέσο': 'average, middle', 'αφορά': 'concerns, affects', 'κυρίως': 'mainly',
  'μετανάστευσε': 'emigrated', 'δεκαετία': 'decade', 'εξήντα': 'sixty', 'πρόσφυγες': 'refugees', 'έφτασαν': 'arrived', 'βάρκες': 'boats',
  'μεταναστών': 'of migrants', 'παίρνει': 'takes', 'θαλάσσια': 'sea, maritime', 'χιλιάδων': 'of thousands', 'χιλιομέτρων': 'of kilometres', 'ξένη': 'foreigner (woman), foreign',
  'ένιωθα': '(I) felt', 'ευπρόσδεκτη': 'welcome', 'ευπρόσδεκτος': 'welcome', 'νομίζει': 'thinks', 'χειρότερη': 'worse', 'ηλικιωμένοι': 'elderly people',
  'χωριά': 'villages', 'μένουν': 'stay, live', 'μόνοι': 'alone', 'συνταξιούχοι': 'pensioners', 'βοηθούν': 'help', 'οικονομικά': 'financially',
  'εγγόνια': 'grandchildren', 'μιλάνε': '(they) speak', 'γλώσσα': 'language', 'γενεών': 'of generations', 'εμπιστεύεται': 'trusts', 'πολιτικούς': 'politicians',
  'σεβόμαστε': '(we) respect', 'μεγαλύτερους': 'elders, older people', 'πολίτης': 'citizen', 'εκπαίδευση': 'education', 'λόγου': 'of speech', 'προστατεύεται': 'is protected',
  'αγωνίζονται': '(they) fight, struggle', 'φύλων': 'of the sexes, genders', 'διακρίσεις': 'discrimination', 'απαγορεύονται': 'are forbidden', 'νόμο': 'law (object form)', 'γυναίκες': 'women',
  'ψήφου': 'of vote', 'εννιακόσια': 'nine hundred', 'άνθρωποι': 'people', 'μέρος': 'part', 'υπόθεση': 'case, matter', 'πάει': 'goes',
  'δικηγόρο': 'lawyer (object form)', 'είδε': 'saw', 'έκλεψαν': '(they) stole', 'πορτοφόλι': 'wallet', 'συνέλαβε': 'arrested', 'κλέφτη': 'thief (object form)',
  'κλοπές': 'thefts', 'καταδικάστηκε': 'was sentenced, was convicted', 'δημοσιογράφους': 'journalists', 'ξημερώματα': 'small hours, early morning', 'είχε': 'had', 'κέρδη': 'profits',
  'πρώτη': 'first', 'προϊόντα': 'products', 'εξάγονται': 'are exported', 'χώρες': 'countries', 'ξανά': 'again', 'αναμενόταν': 'was expected',
  'άλλαξε': 'changed', 'ζωές': 'lives', 'φόροι': 'taxes', 'βενζίνη': 'petrol', 'υψηλοί': 'high', 'λαδιού': 'of olive oil',
  'ανέβασε': 'raised', 'επιτόκια': 'interest rates', 'ήθελε': 'wanted', 'γίνει': '(to) become', 'ίδρυσαν': '(they) founded', 'γκαράζ': 'garage',
  'βρήκαμε': '(we) found', 'ευρωπαϊκό': 'European', 'πρόγραμμα': 'programme', 'εχθρός': 'enemy', 'μικρών': 'of small', 'επιχειρήσεων': 'of businesses',
  'ασχολείται': 'deals with, works on', 'πωλήσεις': 'sales', 'πληρώσουμε': '(to) pay', 'φόρο': 'tax (object form)', 'καλές': 'good', 'κριτικές': 'reviews',
  'κριτικοί': 'critics', 'ενθουσιάστηκαν': 'were thrilled', 'αξιόλογο': 'remarkable', 'μέτριο': 'mediocre', 'σκηνικά': 'sets, scenery', 'ποιότητας': 'of quality',
  'προτίμησης': 'of preference', 'κλασική': 'classical', 'σύγχρονη': 'contemporary, modern', 'βαρετό': 'boring', 'άφησα': '(I) left', 'μέση': 'middle (στη μέση = halfway)',
  'συγκινητικό': 'moving', 'ηθοποιού': 'of the actor, actress', 'συγκλονιστική': 'stunning, overwhelming', 'ποίημα': 'poem', 'συμβολίζει': 'symbolises', 'αυτού': 'of this',
  'μαθητές': 'pupils', 'αναλύουν': 'analyse', 'σεφέρη': 'Seferis (object form)', 'πάθους': 'of passion', 'ξεκίνησε': 'began, started', 'οχτακόσια': 'eight hundred',
  'οθωμανικής': 'Ottoman', 'αυτοκρατορίας': 'of the empire', 'αιώνες': 'centuries', 'πεινούσε': 'was starving', 'γιορτάζουμε': '(we) celebrate', 'μαρτίου': 'of March',
  'μαραθώνα': 'of Marathon', 'δυόμισι': 'two and a half', 'προπάππους': 'great-grandfather', 'πολέμησε': 'fought', 'αλβανία': 'Albania', 'εικοστός': 'twentieth',
  'δύσκολος': 'difficult, hard', 'έλληνες': 'Greeks', 'τσουγκρίζουμε': '(we) crack (eggs together)', 'κόκκινα': 'red', 'παραμονή': 'eve', 'χριστουγέννων': 'of Christmas',
  'κρατάνε': '(they) keep', 'παραδοσιακούς': 'traditional', 'χορούς': 'dances', 'ταυτότητάς': 'identity (ταυτότητάς μας = our identity)', 'ασία': 'Asia (Μικρά Ασία = Asia Minor)', 'αυστραλός': 'Australian',
  'ελληνικής': 'Greek (genitive)', 'καταγωγής': 'of descent', 'ομογενείς': 'Greeks abroad', 'μελβούρνης': 'of Melbourne', 'κρητική': 'Cretan', 'διάλεκτο': 'dialect (object form)',
  'τόπο': 'place, homeland', 'ευχαριστήσω': '(to) thank', 'παρουσία': 'presence', 'επιχείρημά': 'argument (επιχείρημά σου = your argument)', 'στέκει': 'holds up, stands', 'άποψή': 'view (άποψή σου = your view)',
  'πάρα': 'far, very (πάρα πολύ = far too much)', 'δείχνουν': 'show', 'αντίθετο': 'opposite', 'απορριφθεί': '(to) be rejected', 'κάθετα': 'strongly, flatly', 'αντίθετη': 'against, opposed',
  'αντίθετος': 'against, opposed', 'κατασκευή': 'construction', 'δρόμου': 'of the road', 'καταλήξαμε': '(we) ended up, reached', 'συμβιβασμό': 'compromise (object form)', 'υπογράψαμε': '(we) signed',
  'υποχωρήσει': '(to) back down', 'κοινά': 'in common', 'όσα': 'as much as, than', 'νομίζουμε': '(we) think', 'απόφαση': 'decision', 'πάρθηκε': 'was taken',
  'άκουσα': '(I) heard', 'ισχύει': 'is true, holds', 'περασμένη': 'last, past', 'δεκαπέντε': 'fifteen', 'γυρίσω': '(to) go back', 'δηλαδή': 'so, that is',
  'πουλάς': '(you) sell', 'ακριβώς': 'exactly', 'είδες': 'did you see, (you) saw', 'κλείνει': 'closes', 'διάβασες': '(you) read', 'κοινοποιήσει': 'shared',
  'περίεργο': 'strange', 'όνομα': 'name', 'ψεύτικη': 'fake', 'είδηση': 'news item', 'μα': 'but', 'χθεσινό': 'yesterday\'s',
  'κλείσιμο': 'closure', 'καύσωνα': 'heatwave (object form)', 'ελέγχεις': '(you) check', 'πιστέψεις': '(you) believe', 'γόνατο': 'knee', 'περίπου': 'about, roughly',
  'έβλεπαν': '(they) would see', 'περιμένατε': '(you) would wait', 'καθίστε': 'sit down', 'δέσποινα': 'Despina', 'γιάννη': 'Giannis (object form)', 'ψαρά': 'fisherman (object form)',
  'εγγονή': 'granddaughter', 'ρούλας': 'Roula\'s', 'περιμένω': '(I) wait', 'δήμαρχε': 'Mayor (addressing)', 'παράγει': 'produces', 'βάλαμε': '(we) put',
  'ηλιακά': 'solar', 'πάνελ': 'panels', 'στέγες': 'roofs', 'συνεταιρισμός': 'cooperative', 'οικογένεια': 'family', 'έβαλε': 'put',
  'συμφέρει': 'pays off, is worth it', 'περίσσευμα': 'surplus', 'υπήρξαν': 'there were', 'αντιδράσεις': 'reactions, objections', 'παπάς': 'priest', 'χαλάνε': 'spoil',
  'εκείνη': 'she, that one', 'δεκαοχτώ': 'eighteen', 'ήμασταν': '(we) were', 'παντρεμένοι': 'married', 'δεκαεννιά': 'nineteen', 'είχατε': '(you) had',
  'άλλες': 'other, different', 'εποχές': 'times, seasons', 'πληρώσεις': '(you) pay', 'εμείς': 'we', 'χωράφια': 'fields', 'έγιναν': 'became',
  'ξενοδοχεία': 'hotels', 'δικά': 'own', 'σταύρου': 'Stavrou', 'ήσασταν': '(you) were', 'δέκατης': 'tenth', 'μαΐου': 'of May',
  'περίπτερό': 'kiosk (περίπτερό μου = my kiosk)', 'απέναντι': 'opposite', 'όπως': 'like, as', 'είδατε': '(you) saw', 'άντρα': 'man (object form)', 'καπέλο': 'hat',
  'τρέχοντας': 'running', 'σκοτάδι': 'dark, darkness', 'αγοράσει': 'bought', 'αναγνωρίζατε': '(you) would recognise', 'βεβαίως': 'certainly', 'πρόεδρε': 'President, Your Honour (addressing)',
  'χρωστάει': 'owes', 'ξεκίνησα': '(I) started', 'σαπούνια': 'soaps', 'γιαγιάς': 'grandmother\'s', 'φίλους': 'friends', 'πελάτες': 'customers',
  'βγάζεις': '(you) make (profit)', 'μεγάλα': 'big, high', 'σκέφτηκες': '(you) thought', 'βρεις': '(you) find', 'συνεταίρο': 'partner (object form)', 'σκέφτηκα': '(I) thought',
  'ήρθες': '(you) came (καλώς ήρθες = welcome)', 'άρεσε': 'liked, pleased', 'ηθοποιοί': 'actors', 'εξαιρετικοί': 'excellent', 'κατάλαβα': '(I) understood', 'κατάλαβες': '(you) understood',
  'αντιγόνη': 'Antigone', 'φορούσαν': '(they) were wearing', 'στολές': 'suits, uniforms', 'αστροναύτη': 'astronaut', 'διάστημα': 'space', 'μοναξιά': 'loneliness',
  'ρομπότ': 'robot', 'τραγουδούσε': 'was singing', 'χορός': 'chorus, dance', 'διαλέγω': '(I) choose', 'κασέλα': 'chest (trunk)', 'έφερε': 'brought',
  'σμύρνη': 'Smyrna', 'εικοσιδύο': '\'22 (1922)', 'καράβι': 'ship', 'σπιτιού': 'of the house', 'πίστευε': 'believed', 'γύριζαν': '(they) would go back',
  'γύρισε': 'went back', 'προς': 'towards, to', 'καταστρέψει': '(to) destroy', 'ελαιώνα': 'olive grove', 'τουρίστες': 'tourists', 'έρχονται': 'come',
  'υπερβολές': 'exaggerations', 'δρόμους': 'roads', 'περάσει': '(to) pass, go', 'μακρύς': 'long', 'μείνουν': '(to) stay',
});
})();
