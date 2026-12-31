// OpenFluent: Greek course, part 6 (CEFR C2). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as el.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.el;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>Softening</h3>
    <p><b>κάπως</b> = somewhat, <b>μάλλον</b> = probably, rather, <b>κατά κάποιον τρόπο</b> = in a way. <b>Δεν θα έλεγα ότι…</b> = I would not say that…</p>
    <h3>Understatement</h3>
    <p><b>Δεν είναι και ό,τι καλύτερο.</b> = It is not exactly the best. <b>Όχι και τόσο</b> = not all that. The particle <b>και</b> here means “exactly, really”.</p>
    <h3>Irony</h3>
    <p><b>Μπράβο σου!</b> and <b>Ωραία!</b> often mean the opposite. <b>Σιγά μην…</b> + verb = as if…!, no way: <b>Σιγά μην έρθει στην ώρα του.</b> = As if he will come on time!</p>`, [
    L('Hedging', [
      ['μάλλον', 'probably / rather', 'probably', 'rather'],
      ['κάπως', 'somewhat / somehow', 'somewhat', 'somehow', 'a bit'],
      ['ενδεχομένως', 'possibly / potentially', 'possibly', 'potentially'],
      ['φαινομενικά', 'seemingly / apparently', 'seemingly', 'apparently', 'on the surface'],
      ['επιφύλαξη', 'reservation'],
      ['σχετικά', 'relatively / fairly', 'relatively', 'fairly'],
    ], [
      ['Μάλλον δεν θα έρθει απόψε.', 'She probably will not come tonight.', 'He probably will not come tonight.', 'She is probably not coming tonight.', 'He is probably not coming tonight.'],
      ['Το σχέδιο είναι κάπως φιλόδοξο.', 'The plan is somewhat ambitious.', 'The plan is a bit ambitious.', 'The plan is rather ambitious.'],
      ['Ενδεχομένως να χρειαστεί περισσότερος χρόνος.', 'More time may possibly be needed.', 'More time might be needed.', 'It may take more time.'],
      ['Φαινομενικά όλα πάνε καλά.', 'On the surface everything is going well.', 'Seemingly everything is going well.', 'Apparently everything is fine.'],
      ['Συμφωνώ, με κάποιες επιφυλάξεις.', 'I agree, with some reservations.', 'I agree, with certain reservations.'],
      ['Ήταν σχετικά εύκολο.', 'It was relatively easy.', 'It was fairly easy.'],
    ]),
    L('Understatement', [
      ['όχι και τόσο', 'not all that / not exactly', 'not all that', 'not exactly', 'not so'],
      ['ελαφρώς', 'slightly'],
      ['ελάχιστα', 'very little / hardly', 'very little', 'hardly', 'barely'],
      ['ό,τι καλύτερο', 'the very best', 'the best'],
      ['ανεκτός', 'tolerable / bearable', 'tolerable', 'bearable'],
      ['ακριβώς', 'exactly / precisely', 'exactly', 'precisely'],
    ], [
      ['Δεν ήταν και ό,τι καλύτερο.', 'It was not exactly the best.', 'It was not exactly great.', 'It was not the best.'],
      ['Ο καιρός δεν είναι όχι και τόσο καλός.', 'The weather is not all that good.', 'The weather is not exactly good.'],
      ['Έχουμε καθυστερήσει ελαφρώς.', 'We are slightly behind schedule.', 'We are running slightly late.', 'We are a little late.'],
      ['Με ενδιαφέρει ελάχιστα.', 'It interests me very little.', 'I am hardly interested.', 'It barely interests me.'],
      ['Το φαγητό ήταν ανεκτό.', 'The food was tolerable.', 'The food was bearable.', 'The food was passable.'],
      ['Δεν είναι ακριβώς ψέμα, αλλά ούτε αλήθεια.', 'It is not exactly a lie, but it is not the truth either.', 'It is not exactly a lie, but not the truth either.'],
    ]),
    L('Irony', [
      ['ειρωνεία', 'irony / sarcasm', 'irony', 'sarcasm'],
      ['ειρωνικός', 'ironic / sarcastic', 'ironic', 'sarcastic'],
      ['σιγά μην', 'as if / no way', 'as if', 'no way'],
      ['υποτίθεται', 'supposedly / is supposed to', 'supposedly', 'is supposed to'],
      ['δήθεν', 'supposedly / so-called / pretentious', 'so-called', 'pretentious', 'fake'],
      ['πειράζω', '(I) tease / bother', 'I tease', 'I bother'],
    ], [
      ['Το είπε με ειρωνεία.', 'She said it ironically.', 'He said it sarcastically.', 'She said it with irony.', 'He said it with irony.'],
      ['Μην είσαι τόσο ειρωνικός.', 'Do not be so sarcastic.', 'Do not be so ironic.'],
      ['Σιγά μην έρθει στην ώρα του!', 'As if he will come on time!', 'No way he will be on time!', 'As if he would arrive on time!'],
      ['Υποτίθεται ότι ήταν άρρωστος, αλλά τον είδα στην παραλία.', 'He was supposedly ill, but I saw him at the beach.', 'He was supposed to be sick, but I saw him at the beach.'],
      ['Είναι ένας δήθεν καλλιτέχνης.', 'He is a would-be artist.', 'He is a so-called artist.', 'He is a pretentious artist.'],
      ['Μην τον πειράζεις, είναι ευαίσθητος.', 'Do not tease him, he is sensitive.', 'Stop teasing him, he is sensitive.'],
    ]),
  ], { title: 'Το νέο διαμέρισμα', lines: [
    ['Λίνα', 'Λοιπόν; Πώς σου φαίνεται το καινούργιο μου διαμέρισμα;', 'So? How do you like my new flat?'],
    ['Κώστας', 'Είναι… κάπως μικρό.', 'It is… somewhat small.'],
    ['Λίνα', 'Είναι σαράντα τετραγωνικά. Μια χαρά είναι.', 'It is forty square metres. It is just fine.'],
    ['Κώστας', 'Σίγουρα. Και η θέα… ενδιαφέρουσα. Ένας τοίχος.', 'Sure. And the view… interesting. A wall.'],
    ['Λίνα', 'Το φως όμως είναι καλό.', 'But the light is good.'],
    ['Κώστας', 'Ναι, από τη λάμπα. Και το ενοίκιο;', 'Yes, from the lamp. And the rent?'],
    ['Λίνα', 'Εξακόσια. Που υποτίθεται ότι είναι φτηνό για την περιοχή.', 'Six hundred. Which is supposedly cheap for the area.'],
    ['Κώστας', 'Μπράβο, ωραία συμφωνία. Σιγά μην βρίσκαμε κάτι καλύτερο στο κέντρο!', 'Well done, great deal. As if we could find anything better in the centre!'],
  ], q: [['How big is the flat?', ['Forty square metres', 'Sixty square metres', 'Twenty square metres']], ['What is the view?', ['A wall', 'The sea', 'The Acropolis']], ["How does Kostas really feel?", ['He is being ironic: he does not like it', 'He is jealous', 'He wants to move in']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>Impersonal academic voice</h3>
    <p>Greek papers use the first person plural or the passive: <b>Εξετάζουμε…</b> = We examine…, <b>Υποστηρίζεται ότι…</b> = It is argued that…, <b>Όπως φαίνεται…</b> = As can be seen…</p>
    <h3>Linking ideas</h3>
    <p><b>Επομένως</b> = therefore, <b>Εντούτοις</b> = nevertheless, <b>Με άλλα λόγια</b> = in other words, <b>Αφενός… αφετέρου</b> = on the one hand… on the other.</p>
    <h3>Citing</h3>
    <p><b>Κατά τον Παπαδόπουλο (2010)</b> = According to Papadopoulos (2010). <b>όπως επισημαίνει</b> = as… points out.</p>`, [
    L('Arguing in writing', [
      ['διατριβή', 'thesis / dissertation', 'thesis', 'dissertation'],
      ['υπόθεση εργασίας', 'hypothesis / working hypothesis', 'hypothesis', 'working hypothesis'],
      ['επομένως', 'therefore / hence', 'therefore', 'hence', 'so'],
      ['εντούτοις', 'nevertheless / nonetheless', 'nonetheless', 'yet'],
      ['αφενός', 'on the one hand'],
      ['αφετέρου', 'on the other hand'],
    ], [
      ['Η διατριβή μου αφορά την ποίηση του Καβάφη.', "My thesis is on Cavafy's poetry.", 'My dissertation is about the poetry of Cavafy.'],
      ['Η υπόθεση εργασίας μας επιβεβαιώθηκε.', 'Our hypothesis was confirmed.', 'Our working hypothesis was confirmed.'],
      ['Τα δεδομένα είναι ελλιπή, επομένως, τα συμπεράσματα είναι προσωρινά.', 'The data are incomplete; therefore, the conclusions are provisional.', 'The data is incomplete, so the conclusions are provisional.'],
      ['Εντούτοις, η μελέτη έχει ορισμένους περιορισμούς.', 'Nevertheless, the study has certain limitations.', 'Nonetheless, the study has some limitations.'],
      ['Αφενός η μέθοδος είναι φτηνή, αφετέρου είναι αργή.', 'On the one hand the method is cheap, on the other it is slow.', 'On the one hand the method is cheap; on the other hand it is slow.'],
    ]),
    L('Citing', [
      ['παραπομπή', 'reference / citation', 'reference', 'citation'],
      ['βιβλιογραφία', 'bibliography / literature', 'bibliography', 'literature', 'references'],
      ['επισημαίνω', '(I) point out / note', 'I point out', 'I note'],
      ['λογοκλοπή', 'plagiarism'],
      ['παραθέτω', '(I) quote / cite', 'I quote', 'I cite'],
      ['συγγραφή', 'writing (of a work)', 'writing', 'authorship'],
    ], [
      ['Λείπει η παραπομπή στη δεύτερη σελίδα.', 'The reference on the second page is missing.', 'The citation on page two is missing.'],
      ['Η βιβλιογραφία πρέπει να είναι σε αλφαβητική σειρά.', 'The bibliography must be in alphabetical order.', 'The references must be in alphabetical order.'],
      ['Όπως επισημαίνει ο συγγραφέας, το φαινόμενο δεν είναι καινούργιο.', 'As the author points out, the phenomenon is not new.', 'As the author notes, the phenomenon is not new.'],
      ['Η λογοκλοπή τιμωρείται με αποβολή.', 'Plagiarism is punished with expulsion.', 'Plagiarism is punishable by expulsion.'],
      ['Παραθέτω ένα απόσπασμα από το άρθρο.', 'I quote an extract from the article.', 'I am citing a passage from the article.', 'I quote a passage from the article.'],
      ['Η συγγραφή της εργασίας μού πήρε έξι μήνες.', 'Writing the paper took me six months.', 'It took me six months to write the paper.'],
    ]),
    L('Structuring a paper', [
      ['εισαγωγή', 'introduction'],
      ['περίληψη', 'abstract / summary', 'abstract', 'summary'],
      ['μεθοδολογία', 'methodology'],
      ['συμπέρασμα', 'conclusion'],
      ['ενότητα', 'section / unit', 'section', 'unit'],
      ['υποσημείωση', 'footnote'],
    ], [
      ['Η εισαγωγή πρέπει να παρουσιάζει το ερώτημα.', 'The introduction must present the question.', 'The introduction should present the research question.'],
      ['Η περίληψη δεν πρέπει να ξεπερνά τις διακόσιες λέξεις.', 'The abstract must not exceed two hundred words.', 'The abstract should not be longer than two hundred words.'],
      ['Στην ενότητα τρία περιγράφεται η μεθοδολογία.', 'Section three describes the methodology.', 'The methodology is described in section three.'],
      ['Το συμπέρασμα δεν προκύπτει από τα δεδομένα.', 'The conclusion does not follow from the data.', 'The conclusion does not follow from the evidence.'],
      ['Βάλε τη λεπτομέρεια σε υποσημείωση.', 'Put the detail in a footnote.', 'Put that detail in a footnote.'],
    ]),
  ], { title: 'Η επιβλέπουσα', lines: [
    ['Καθηγήτρια', 'Διάβασα το δεύτερο κεφάλαιο. Η ιδέα είναι καλή, η δομή όχι.', 'I read the second chapter. The idea is good, the structure is not.'],
    ['Ορέστης', 'Τι ακριβώς δεν λειτουργεί;', 'What exactly is not working?'],
    ['Καθηγήτρια', 'Το συμπέρασμα το γράφεις στην πρώτη σελίδα και μετά ψάχνεις στοιχεία.', 'You write the conclusion on the first page and then look for evidence.'],
    ['Ορέστης', 'Αφού ξέρω τι θέλω να αποδείξω.', 'But I know what I want to prove.'],
    ['Καθηγήτρια', 'Ακριβώς αυτό είναι το πρόβλημα. Η έρευνα δεν είναι δικηγορία.', 'That is exactly the problem. Research is not legal advocacy.'],
    ['Ορέστης', 'Και οι παραπομπές;', 'And the references?'],
    ['Καθηγήτρια', 'Οι μισές είναι από τη Βικιπαίδεια. Θέλω πηγές, όχι περιλήψεις.', 'Half of them are from Wikipedia. I want sources, not summaries.'],
    ['Ορέστης', 'Δηλαδή να το ξαναγράψω από την αρχή;', 'So should I rewrite it from the start?'],
  ], q: [['What is wrong with the chapter?', ['The structure', 'The idea', 'The length']], ['What mistake does Orestis make?', ['He starts from the conclusion', 'He has no data at all', 'He writes in English']], ['Where are half his references from?', ['Wikipedia', 'Old books', 'His own notes']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Conditional offers</h3>
    <p><b>Εφόσον</b> = provided that, as long as: <b>Εφόσον πληρώσετε μετρητά, σας κάνω έκπτωση.</b> <b>Υπό τον όρο ότι</b> = on condition that.</p>
    <h3>Polite firmness</h3>
    <p><b>Δυστυχώς αυτό είναι το τελευταίο μου.</b> = Unfortunately that is my final offer. <b>Δεν μπορώ να πάω πιο κάτω.</b> = I cannot go any lower.</p>
    <h3>Bargaining at a market</h3>
    <p><b>Πόσο το τελευταίο;</b> = What is your best price? <b>Κάνε μου μια τιμή.</b> = Give me a price. <b>Ούτε εσύ ούτε εγώ</b> = let us meet in the middle.</p>`, [
    L('Bargaining', [
      ['παζάρι', 'bargaining / haggling', 'bargaining', 'haggling', 'bazaar'],
      ['παζαρεύω', '(I) haggle / bargain', 'I haggle', 'I bargain'],
      ['εφόσον', 'provided that / as long as', 'provided that', 'as long as'],
      ['τελικός', 'final'],
      ['όρος', 'term / condition', 'term', 'condition'],
      ['αντιπροσφορά', 'counter-offer', 'counteroffer'],
    ], [
      ['Στη λαϊκή όλοι κάνουν παζάρι.', 'At the street market everyone haggles.', 'Everyone bargains at the street market.'],
      ['Δεν μου αρέσει να παζαρεύω.', 'I do not like haggling.', 'I do not like to haggle.', 'I do not like bargaining.'],
      ['Εφόσον πληρώσετε μετρητά, σας κάνω έκπτωση.', 'As long as you pay cash, I will give you a discount.', 'Provided that you pay in cash, I will give you a discount.'],
      ['Αυτή είναι η τελική μου προσφορά.', 'This is my final offer.', 'That is my final offer.'],
      ['Δεν δεχόμαστε αυτούς τους όρους.', 'We do not accept these terms.', 'We do not accept these conditions.'],
      ['Περιμένουμε την αντιπροσφορά τους μέχρι αύριο.', 'We are expecting their counter-offer by tomorrow.', 'We expect their counter-offer by tomorrow.'],
    ]),
    L('Diplomacy', [
      ['διαπραγμάτευση', 'negotiation'],
      ['αντιπροσωπεία', 'delegation'],
      ['διπλωμάτης', 'diplomat'],
      ['κόκκινη γραμμή', 'red line'],
      ['διαμεσολαβητής', 'mediator'],
      ['παραχώρηση', 'concession'],
    ], [
      ['Οι διαπραγματεύσεις κράτησαν όλη τη νύχτα.', 'The negotiations went on all night.', 'The negotiations lasted all night.'],
      ['Η ελληνική αντιπροσωπεία αποχώρησε από την αίθουσα.', 'The Greek delegation walked out of the room.', 'The Greek delegation left the hall.'],
      ['Ένας καλός διπλωμάτης ξέρει πότε να σωπαίνει.', 'A good diplomat knows when to keep quiet.', 'A good diplomat knows when to stay silent.'],
      ['Αυτό είναι κόκκινη γραμμή για εμάς.', 'That is a red line for us.', 'This is a red line for us.'],
      ['Ζήτησαν από τον ΟΗΕ να στείλει διαμεσολαβητή.', 'They asked the UN to send a mediator.'],
      ['Καμία πλευρά δεν ήθελε να κάνει παραχωρήσεις.', 'Neither side wanted to make concessions.', 'No side wanted to make any concessions.'],
    ]),
    L('Compromise', [
      ['αμοιβαίος', 'mutual'],
      ['συμβιβάζομαι', '(I) compromise / settle for', 'I compromise', 'I settle for', 'I settle'],
      ['ενδιάμεσος', 'intermediate / in-between', 'intermediate', 'in-between'],
      ['ικανοποιητικός', 'satisfactory'],
      ['διαφορά', 'difference'],
      ['κερδίζουν όλοι', 'everyone wins / win-win', 'everyone wins', 'win-win'],
    ], [
      ['Η συμφωνία βασίζεται στον αμοιβαίο σεβασμό.', 'The agreement is based on mutual respect.'],
      ['Δεν θέλω να συμβιβαστώ με λιγότερα.', 'I do not want to settle for less.', 'I do not want to compromise for less.'],
      ['Βρήκαμε μια ενδιάμεση τιμή.', 'We found a price in between.', 'We found an intermediate price.', 'We agreed on a price in the middle.'],
      ['Το αποτέλεσμα ήταν ικανοποιητικό για όλους.', 'The result was satisfactory for everyone.', 'The outcome was satisfactory for all.'],
      ['Ας μοιράσουμε τη διαφορά.', 'Let us split the difference.', "Let's split the difference."],
      ['Σε μια καλή συμφωνία κερδίζουν όλοι.', 'In a good deal everyone wins.', 'In a good agreement everyone wins.'],
    ]),
  ], { title: 'Στο παζάρι', lines: [
    ['Τουρίστρια', 'Πόσο κάνει αυτό το χαλί;', 'How much is this rug?'],
    ['Έμπορος', 'Για σας, τετρακόσια. Είναι χειροποίητο, από τη Μακεδονία.', 'For you, four hundred. It is handmade, from Macedonia.'],
    ['Τουρίστρια', 'Είναι ωραίο, αλλά τετρακόσια είναι πολλά. Σας δίνω διακόσια.', 'It is lovely, but four hundred is a lot. I will give you two hundred.'],
    ['Έμπορος', 'Διακόσια; Μόνο το μαλλί κοστίζει τόσο! Τριακόσια πενήντα.', 'Two hundred? The wool alone costs that much! Three hundred and fifty.'],
    ['Τουρίστρια', 'Διακόσια πενήντα, και παίρνω και το μαξιλάρι.', 'Two hundred and fifty, and I take the cushion too.'],
    ['Έμπορος', 'Με καταστρέφετε, κυρία μου. Τριακόσια, με το μαξιλάρι, εφόσον πληρώσετε μετρητά.', 'You are ruining me, madam. Three hundred, with the cushion, provided you pay cash.'],
    ['Τουρίστρια', 'Συμφωνώ. Κερδίσαμε κι οι δύο;', 'Agreed. Did we both win?'],
    ['Έμπορος', 'Εσείς κερδίσατε ένα χαλί. Εγώ κέρδισα μια ιστορία για τα εγγόνια μου.', 'You won a rug. I won a story for my grandchildren.'],
  ], q: [['What is the tourist buying?', ['A rug', 'A lamp', 'A painting']], ['What was the final price?', ['Three hundred', 'Two hundred', 'Four hundred']], ['What did she get as well?', ['A cushion', 'A second rug', 'A free coffee']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>Court Greek</h3>
    <p>Legal Greek keeps old forms: <b>ο κατηγορούμενος</b> (the accused), <b>η απολογία</b> (the defence statement, as in Plato's <b>Απολογία Σωκράτους</b>), <b>το βούλευμα</b> (an indictment ruling).</p>
    <h3>Reported allegations</h3>
    <p><b>κατηγορείται για</b> + object form = is accused of: <b>κατηγορείται για απάτη</b>. <b>Φέρεται να</b> = allegedly.</p>
    <h3>Beyond doubt</h3>
    <p><b>πέρα από κάθε εύλογη αμφιβολία</b> = beyond any reasonable doubt. <b>Ένσταση!</b> = Objection!</p>`, [
    L('Trials', [
      ['κατηγορούμενος', 'defendant / the accused', 'defendant', 'the accused', 'accused'],
      ['εισαγγελέας', 'prosecutor / public prosecutor', 'prosecutor', 'public prosecutor'],
      ['ετυμηγορία', 'verdict'],
      ['ποινή', 'sentence / penalty', 'sentence', 'penalty'],
      ['ένορκος', 'juror'],
      ['απολογία', 'defence statement / apology (formal)', 'defence statement', 'defense statement', 'apology'],
    ], [
      ['Ο κατηγορούμενος αρνείται τις κατηγορίες.', 'The defendant denies the charges.', 'The accused denies the charges.'],
      ['Ο εισαγγελέας ζήτησε την ποινή των δέκα ετών.', 'The prosecutor asked for a ten-year sentence.', 'The prosecutor demanded a sentence of ten years.'],
      ['Οι ένορκοι συνεδριάζουν ακόμα.', 'The jurors are still deliberating.', 'The jury is still deliberating.'],
      ['Η ετυμηγορία θα ανακοινωθεί αύριο.', 'The verdict will be announced tomorrow.'],
      ['Στην απολογία του είπε ότι ήταν αθώος.', 'In his statement he said he was innocent.', 'In his defence he said he was innocent.'],
    ]),
    L('Evidence', [
      ['αποδεικτικό στοιχείο', 'piece of evidence / exhibit', 'piece of evidence', 'evidence', 'exhibit'],
      ['κατάθεση', 'testimony / deposit', 'testimony', 'statement', 'deposit'],
      ['άλλοθι', 'alibi'],
      ['δακτυλικό αποτύπωμα', 'fingerprint'],
      ['ψευδορκία', 'perjury'],
      ['αμφιβολία', 'doubt'],
    ], [
      ['Δεν υπάρχει κανένα αποδεικτικό στοιχείο εναντίον του.', 'There is no evidence against him.', 'There is not a single piece of evidence against him.'],
      ['Η κατάθεσή της άλλαξε τα πάντα.', 'Her testimony changed everything.', 'Her statement changed everything.'],
      ['Έχει άλλοθι για εκείνο το βράδυ.', 'He has an alibi for that night.', 'She has an alibi for that evening.', 'He has an alibi for that evening.', 'She has an alibi for that night.'],
      ['Βρήκαν τα δακτυλικά του αποτυπώματα στο μαχαίρι.', 'They found his fingerprints on the knife.', 'His fingerprints were found on the knife.'],
      ['Η ψευδορκία είναι σοβαρό αδίκημα.', 'Perjury is a serious offence.', 'Perjury is a serious crime.'],
      ['Πρέπει να αποδειχθεί πέρα από κάθε εύλογη αμφιβολία.', 'It must be proven beyond any reasonable doubt.', 'It must be proved beyond reasonable doubt.'],
    ]),
    L('Legal argument', [
      ['υπεράσπιση', 'defence / defense', 'defence', 'defense'],
      ['ένσταση', 'objection (legal)', 'objection'],
      ['έφεση', 'appeal'],
      ['νομολογία', 'case law'],
      ['απάτη', 'fraud'],
      ['αθωώνω', '(I) acquit', 'I acquit'],
    ], [
      ['Η υπεράσπιση θα καλέσει δύο μάρτυρες.', 'The defence will call two witnesses.', 'The defense will call two witnesses.'],
      ['Ένσταση, κύριε Πρόεδρε! Η ερώτηση είναι παραπλανητική.', 'Objection, Your Honour! The question is misleading.', 'Objection, Your Honor! The question is misleading.'],
      ['Θα κάνουμε έφεση.', 'We will appeal.', 'We are going to appeal.', 'We will file an appeal.'],
      ['Η νομολογία είναι με το μέρος μας.', 'Case law is on our side.', 'The case law is on our side.'],
      ['Κατηγορείται για απάτη και ξέπλυμα χρήματος.', 'She is accused of fraud and money laundering.', 'He is charged with fraud and money laundering.', 'He is accused of fraud and money laundering.'],
      ['Το δικαστήριο τον αθώωσε παμψηφεί.', 'The court acquitted him unanimously.', 'The court unanimously acquitted him.'],
    ]),
  ], { title: 'Η τελική αγόρευση', lines: [
    ['Συνήγορος', 'Κύριοι ένορκοι, ο εισαγγελέας σας είπε μια ωραία ιστορία.', 'Members of the jury, the prosecutor told you a nice story.'],
    ['Συνήγορος', 'Μια ιστορία όμως δεν είναι απόδειξη.', 'But a story is not proof.'],
    ['Συνήγορος', 'Τα δακτυλικά αποτυπώματα του πελάτη μου βρέθηκαν στο μαχαίρι, ναι. Ήταν το δικό του μαχαίρι, στη δική του κουζίνα.', "My client's fingerprints were found on the knife, yes. It was his own knife, in his own kitchen."],
    ['Συνήγορος', 'Ο μοναδικός μάρτυρας άλλαξε την κατάθεσή του τρεις φορές.', 'The only witness changed his statement three times.'],
    ['Εισαγγελέας', 'Ένσταση! Ο μάρτυρας εξήγησε τους λόγους.', 'Objection! The witness explained his reasons.'],
    ['Πρόεδρος', 'Απορρίπτεται. Συνεχίστε.', 'Overruled. Continue.'],
    ['Συνήγορος', 'Δεν σας ζητάω να πιστέψετε ότι είναι αθώος. Σας ζητάω να αναρωτηθείτε αν είστε σίγουροι.', 'I am not asking you to believe he is innocent. I am asking you to ask yourselves if you are sure.'],
    ['Συνήγορος', 'Γιατί όταν υπάρχει αμφιβολία, ο νόμος λέει ένα πράγμα: αθώος.', 'Because when there is doubt, the law says one thing: innocent.'],
  ], q: [['Where were the fingerprints found?', ['On the knife', 'On the door', 'On a glass']], ['How many times did the witness change his statement?', ['Three times', 'Once', 'Never']], ["What happened to the prosecutor's objection?", ['It was overruled', 'It was accepted', 'The trial stopped']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Knowing words</h3>
    <p><b>ξέρω</b> = I know (a fact, how to), <b>γνωρίζω</b> = I know (formal; also to be acquainted with), <b>γνώση</b> = knowledge, <b>επιστήμη</b> = science.</p>
    <h3>Probability</h3>
    <p><b>είναι πιθανό να</b> = it is likely that, <b>είναι απίθανο να</b> = it is unlikely that, <b>είναι βέβαιο ότι</b> = it is certain that. Note <b>να</b> after probability, <b>ότι</b> after certainty.</p>
    <h3>Falsification</h3>
    <p><b>διαψεύδω</b> = I disprove, deny, <b>επιβεβαιώνω</b> = I confirm, <b>αναπαράγω</b> = I reproduce (a result).</p>`, [
    L('Method', [
      ['επιστήμη', 'science'],
      ['μέθοδος', 'method'],
      ['παρατήρηση', 'observation / remark', 'observation', 'remark'],
      ['μέτρηση', 'measurement'],
      ['δείγμα', 'sample'],
      ['μεταβλητή', 'variable'],
    ], [
      ['Η επιστήμη προχωράει με λάθη.', 'Science advances through mistakes.', 'Science moves forward through mistakes.'],
      ['Η επιστημονική μέθοδος ξεκινά από την παρατήρηση.', 'The scientific method begins with observation.', 'The scientific method starts with observation.'],
      ['Κάναμε τις μετρήσεις δύο φορές.', 'We took the measurements twice.', 'We did the measurements twice.'],
      ['Το δείγμα ήταν πολύ μικρό για ασφαλή συμπεράσματα.', 'The sample was too small for safe conclusions.', 'The sample was too small to draw firm conclusions.'],
      ['Πρέπει να ελέγξουμε όλες τις μεταβλητές.', 'We have to control all the variables.', 'We must control all the variables.'],
    ]),
    L('Proof', [
      ['θεώρημα', 'theorem'],
      ['θεωρία', 'theory'],
      ['επιβεβαιώνω', '(I) confirm', 'I confirm'],
      ['διαψεύδω', '(I) disprove / deny', 'I disprove', 'I deny', 'I refute'],
      ['αναπαράγω', '(I) reproduce / replicate', 'I reproduce', 'I replicate'],
      ['τεκμήριο', 'evidence / proof (formal)', 'evidence', 'proof'],
    ], [
      ['Η απόδειξη του θεωρήματος πιάνει διακόσιες σελίδες.', 'The proof of the theorem takes up two hundred pages.', 'The proof of the theorem is two hundred pages long.'],
      ['Είναι μια θεωρία, όχι γεγονός.', 'It is a theory, not a fact.'],
      ['Τα νέα στοιχεία επιβεβαιώνουν την υπόθεση.', 'The new data confirm the hypothesis.', 'The new data confirms the hypothesis.', 'The new evidence confirms the hypothesis.'],
      ['Το πείραμα διέψευσε τη θεωρία.', 'The experiment disproved the theory.', 'The experiment refuted the theory.'],
      ['Κανείς δεν κατάφερε να αναπαράγει τα αποτελέσματα.', 'No one managed to replicate the results.', 'Nobody managed to reproduce the results.', 'Nobody was able to replicate the results.'],
      ['Δεν υπάρχει κανένα τεκμήριο για αυτό.', 'There is no evidence for this.', 'There is no proof of that.'],
    ]),
    L('Doubt', [
      ['σκεπτικισμός', 'scepticism / skepticism', 'scepticism', 'skepticism'],
      ['βεβαιότητα', 'certainty'],
      ['πιθανός', 'likely / probable / possible', 'likely', 'probable', 'possible'],
      ['απίθανος', 'unlikely / improbable', 'unlikely', 'improbable', 'incredible'],
      ['αβέβαιος', 'uncertain'],
      ['αμφισβητώ', '(I) question / dispute', 'I question', 'I dispute', 'I challenge'],
    ], [
      ['Ο υγιής σκεπτικισμός είναι αρετή.', 'Healthy scepticism is a virtue.', 'Healthy skepticism is a virtue.'],
      ['Στην επιστήμη δεν υπάρχει απόλυτη βεβαιότητα.', 'In science there is no absolute certainty.', 'There is no absolute certainty in science.'],
      ['Είναι πιθανό να βρέξει αύριο.', 'It is likely to rain tomorrow.', 'It will probably rain tomorrow.', 'It may rain tomorrow.'],
      ['Είναι απίθανο να ζει κάτι σε αυτόν τον πλανήτη.', 'It is unlikely that anything lives on this planet.', 'It is improbable that anything lives on this planet.'],
      ['Το μέλλον του προγράμματος είναι αβέβαιο.', 'The future of the programme is uncertain.', 'The future of the program is uncertain.'],
      ['Κανείς δεν αμφισβητεί ότι η Γη γυρίζει.', 'No one disputes that the Earth turns.', 'Nobody questions that the Earth rotates.'],
    ]),
  ], { title: 'Ο Ερατοσθένης', lines: [
    ['Δασκάλα', 'Πριν από δύο χιλιάδες διακόσια χρόνια, ένας άνθρωπος μέτρησε τη Γη με ένα ξύλο.', 'Two thousand two hundred years ago, a man measured the Earth with a stick.'],
    ['Μαθητής', 'Με ένα ξύλο; Αδύνατον.', 'With a stick? Impossible.'],
    ['Δασκάλα', 'Ο Ερατοσθένης ήξερε ότι στη Συήνη, το μεσημέρι του θερινού ηλιοστασίου, ο ήλιος δεν έριχνε σκιά.', 'Eratosthenes knew that at Syene, at noon on the summer solstice, the sun cast no shadow.'],
    ['Δασκάλα', 'Την ίδια ώρα, στην Αλεξάνδρεια, το ξύλο του έριχνε μια μικρή σκιά.', 'At the same hour, in Alexandria, his stick cast a small shadow.'],
    ['Μαθητής', 'Και από τη σκιά βρήκε το μέγεθος της Γης;', 'And from the shadow he found the size of the Earth?'],
    ['Δασκάλα', 'Από τη γωνία της σκιάς και την απόσταση των δύο πόλεων. Λίγη γεωμετρία.', 'From the angle of the shadow and the distance between the two cities. A little geometry.'],
    ['Μαθητής', 'Και πόσο λάθος έκανε;', 'And how wrong was he?'],
    ['Δασκάλα', 'Ελάχιστο. Αυτή είναι η δύναμη της μεθόδου: παρατήρηση, μέτρηση, σκέψη.', 'Very little. That is the power of method: observation, measurement, thought.'],
  ], q: [['What did Eratosthenes measure?', ['The size of the Earth', 'The distance to the Moon', 'The height of a pyramid']], ['What did he use?', ['A stick and its shadow', 'A telescope', 'A ship']], ['How big was his error?', ['Very small', 'Huge', 'Nobody knows']]] }),

  U('Proverbs and idioms', 'Fixed expressions every native speaker knows', `
    <h3>Proverbs are short</h3>
    <p>Greek proverbs drop verbs and articles: <b>Φασούλι το φασούλι γεμίζει το σακούλι.</b> = Bean by bean the sack fills up (little by little). <b>Βιάσου αργά.</b> = Make haste slowly.</p>
    <h3>Idioms with food</h3>
    <p><b>Τρώω τον άμπακο</b> = I get fooled. <b>Είναι κουλούρι</b> = it is a piece of cake. <b>Τα έκανε θάλασσα</b> = he made a mess of it (literally, made it sea).</p>
    <h3>Ancient sayings</h3>
    <p><b>Μηδέν άγαν</b> = Nothing in excess, <b>Παν μέτρον άριστον</b> = Moderation is best. People still quote these in their ancient form.</p>`, [
    L('Proverbs', [
      ['παροιμία', 'proverb / saying', 'proverb', 'saying'],
      ['φασούλι', 'bean'],
      ['σακούλι', 'little sack / bag', 'sack', 'bag'],
      ['βιάζομαι', '(I) am in a hurry / rush', 'I am in a hurry', 'I hurry', 'I rush'],
      ['μέτρον', 'measure / moderation (ancient form)', 'moderation', 'measure'],
      ['γάιδαρος', 'donkey'],
    ], [
      ['Η γιαγιά μου είχε μια παροιμία για κάθε περίσταση.', 'My grandmother had a proverb for every occasion.', 'My grandma had a saying for every occasion.'],
      ['Φασούλι το φασούλι γεμίζει το σακούλι.', 'Little by little, the bag gets filled.', 'Bean by bean the sack fills up.', 'Every little helps.'],
      ['Όποιος βιάζεται, σκοντάφτει.', 'Whoever rushes, trips.', 'More haste, less speed.', 'He who hurries stumbles.'],
      ['Παν μέτρον άριστον.', 'Moderation in all things.', 'Everything in moderation.', 'Moderation is best.'],
      ['Ο γάιδαρος είπε τον πετεινό κεφάλα.', 'The pot called the kettle black.', 'The donkey called the rooster big-headed.'],
    ]),
    L('Everyday idioms', [
      ['κουλούρι', 'bread ring / piece of cake (easy)', 'bread ring', 'piece of cake'],
      ['άμπακος', 'fooling (τρώω τον άμπακο = I get fooled)', 'fooling'],
      ['κρεμμύδια', 'onions'],
      ['κουκιά', 'broad beans', 'beans'],
      ['ψύλλος', 'flea'],
      ['ψιλά', 'small change / fine print', 'small change', 'fine print'],
    ], [
      ['Μην ανησυχείς, το διαγώνισμα είναι κουλούρι.', 'Do not worry, the test is a piece of cake.', 'Do not worry, the exam is a piece of cake.'],
      ['Έφαγα τον άμπακο και πλήρωσα τα διπλά.', 'I got fooled and paid double.', 'I was taken in and paid double.'],
      ['Τα έκανε θάλασσα με την παρουσίαση.', 'He made a mess of the presentation.', 'She made a mess of the presentation.', 'He botched the presentation.', 'She botched the presentation.'],
      ['Άλλα λέει η θεια μου κι άλλα ακούν τα αυτιά μου.', 'We are talking at cross purposes.', 'She says one thing and I hear another.'],
      ['Ψύλλοι στ\' αυτιά μου μπήκαν.', 'I smelled a rat.', 'I became suspicious.', 'Alarm bells started ringing.'],
      ['Διάβασε πάντα τα ψιλά γράμματα.', 'Always read the small print.', 'Always read the fine print.'],
    ]),
    L('Expressions with numbers and time', [
      ['στα γρήγορα', 'quickly / in a rush', 'quickly', 'in a rush', 'in a hurry'],
      ['μια και έξω', 'in one go / once and for all', 'in one go', 'once and for all'],
      ['κάθε τρεις και λίγο', 'every five minutes / constantly', 'every five minutes', 'constantly', 'all the time'],
      ['του κουτιού', 'brand new', 'brand new'],
      ['στο άψε σβήσε', 'in a flash / in no time', 'in a flash', 'in no time'],
      ['μέρα μεσημέρι', 'in broad daylight', 'in broad daylight'],
    ], [
      ['Φάγαμε στα γρήγορα και φύγαμε.', 'We ate in a rush and left.', 'We ate quickly and left.'],
      ['Το είπε μια και έξω.', 'He said it straight out.', 'She said it in one go.', 'He said it once and for all.'],
      ['Με παίρνει τηλέφωνο κάθε τρεις και λίγο.', 'She calls me every five minutes.', 'He calls me all the time.', 'He phones me constantly.'],
      ['Το αυτοκίνητο είναι του κουτιού.', 'The car is brand new.'],
      ['Το έφτιαξε στο άψε σβήσε.', 'He fixed it in no time.', 'She fixed it in a flash.', 'He made it in no time.'],
      ['Τον έκλεψαν μέρα μεσημέρι.', 'He was robbed in broad daylight.', 'They robbed him in broad daylight.'],
    ]),
  ], { title: 'Η συμβουλή του παππού', lines: [
    ['Νίκος', 'Παππού, θέλω να ανοίξω μαγαζί, αλλά θέλω να πετύχει αμέσως.', 'Grandpa, I want to open a shop, but I want it to succeed immediately.'],
    ['Παππούς', 'Βιάσου αργά, παιδί μου. Φασούλι το φασούλι γεμίζει το σακούλι.', 'Make haste slowly, my boy. Bean by bean the sack fills up.'],
    ['Νίκος', 'Ένας φίλος μου υποσχέθηκε να βάλει τα μισά λεφτά.', 'A friend of mine promised to put in half the money.'],
    ['Παππούς', 'Ο φίλος σου είναι αυτός που σου πούλησε το «του κουτιού» αυτοκίνητο;', 'Is your friend the one who sold you the "brand new" car?'],
    ['Νίκος', 'Ναι… που χάλασε μετά από μια βδομάδα.', 'Yes… which broke down after a week.'],
    ['Παππούς', 'Τότε μου μπαίνουν ψύλλοι στ\' αυτιά. Ο λύκος κι αν εγέρασε, κι αν άλλαξε τη μαλλιά…', 'Then I smell a rat. The wolf may grow old and change its coat…'],
    ['Νίκος', '…ούτε τη γνώμη άλλαξε, ούτε την κεφαλή του. Το ξέρω, παππού.', '…but it changes neither its mind nor its head. I know, Grandpa.'],
    ['Παππούς', 'Τότε διάβασε τα ψιλά γράμματα πριν υπογράψεις τίποτα.', 'Then read the small print before you sign anything.'],
  ], q: [['What does Nikos want to open?', ['A shop', 'A restaurant', 'A school']], ['What happened to the car his friend sold him?', ['It broke down after a week', 'It was stolen', 'It was perfect']], ["What is Grandpa's final advice?", ['Read the small print', 'Borrow from the bank', 'Give up the idea']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>Fillers</h3>
    <p><b>ρε</b> (hey, mate; very informal), <b>λέμε</b> (like, I mean), <b>ας πούμε</b> (let us say), <b>καλά</b> (OK, really?), <b>έλα</b> (come on; also hello on the phone), <b>άντε</b> (go on, come on).</p>
    <h3>Slang</h3>
    <p><b>φάση</b> (situation, vibe: <b>τι φάση;</b> = what is up?), <b>μάγκας</b> (cool guy), <b>τέλειο</b> (great), <b>κάνω πλάκα</b> (I am joking), <b>τα σπάει</b> (it rocks).</p>
    <h3>Short forms</h3>
    <p>Speech drops sounds: <b>θα 'ρθω</b> for <b>θα έρθω</b>, <b>τ' αυτοκίνητο</b>, <b>μου 'πε</b> for <b>μου είπε</b>. Write them only in dialogue.</p>`, [
    L('Fillers', [
      ['ρε', 'hey / mate (very informal)', 'hey', 'mate', 'man'],
      ['λέμε', 'like / I mean (filler)', 'like', 'I mean'],
      ['ας πούμε', 'let us say / say', 'let us say', 'say', 'for example'],
      ['άντε', 'come on / go on', 'come on', 'go on'],
      ['έλα', 'come on / hello (on the phone)', 'come on', 'hello', 'come'],
      ['δηλαδή', 'meaning / that is / so', 'that is', 'meaning', 'I mean'],
    ], [
      ['Ρε συ, πού ήσουν;', 'Hey, where were you?', 'Hey you, where have you been?', 'Mate, where were you?'],
      ['Ήταν, λέμε, τέλειο!', 'It was, like, amazing!', 'It was, I mean, perfect!'],
      ['Αν, ας πούμε, χάσεις τη δουλειά σου, τι θα κάνεις;', 'If, let us say, you lose your job, what will you do?', 'If, say, you lose your job, what will you do?'],
      ['Άντε, φύγαμε, αργήσαμε!', 'Come on, let us go, we are late!', "Come on, let's go, we're late!"],
      ['Έλα, ποιος είναι;', 'Hello, who is it?', 'Hello, who is this?'],
    ]),
    L('Slang', [
      ['φάση', 'situation / vibe / phase', 'situation', 'vibe', 'phase'],
      ['μάγκας', 'cool guy / tough guy', 'cool guy', 'tough guy', 'dude'],
      ['πλάκα', 'joke / fun', 'joke', 'fun', 'slab'],
      ['τέλειο', 'awesome / perfect', 'awesome', 'perfect', 'great'],
      ['κολλημένος', 'obsessed / stuck', 'obsessed', 'stuck', 'hung up'],
      ['φρικάρω', '(I) freak out', 'I freak out', 'I panic'],
    ], [
      ['Τι φάση;', "What's up?", 'What is up?', "How's it going?"],
      ['Ο Γιάννης είναι μεγάλος μάγκας.', 'Giannis is a really cool guy.', 'Giannis is a real tough guy.'],
      ['Πλάκα κάνω, μην το παίρνεις στα σοβαρά.', 'I am joking, do not take it seriously.', 'I am kidding, do not take it seriously.'],
      ['Το πάρτι ήταν τέλειο!', 'The party was awesome!', 'The party was perfect!', 'The party was great!'],
      ['Είναι κολλημένος με το ποδόσφαιρο.', 'He is obsessed with football.', 'He is hooked on football.'],
      ['Φρίκαρα όταν είδα τον λογαριασμό.', 'I freaked out when I saw the bill.', 'I panicked when I saw the bill.'],
    ]),
    L('How people really talk', [
      ['κουβέντα', 'chat / conversation', 'chat', 'conversation', 'talk'],
      ['κουτσομπολιό', 'gossip'],
      ['βρίζω', '(I) swear at / curse', 'I swear', 'I curse', 'I insult'],
      ['αργκό', 'slang'],
      ['προφορικός', 'spoken / oral', 'spoken', 'oral'],
      ['χαλαρός', 'relaxed / laid-back / casual', 'relaxed', 'laid-back', 'casual'],
    ], [
      ['Πιάσαμε κουβέντα και ξεχάσαμε την ώρα.', 'We got chatting and forgot the time.', 'We started talking and lost track of time.'],
      ['Στο χωριό το κουτσομπολιό είναι εθνικό σπορ.', 'In the village gossip is a national sport.', 'Gossip is a national sport in the village.'],
      ['Μη βρίζεις μπροστά στα παιδιά.', 'Do not swear in front of the children.', 'Do not curse in front of the kids.'],
      ['Η αργκό των νέων αλλάζει κάθε χρόνο.', 'Youth slang changes every year.', "Young people's slang changes every year."],
      ['Ο προφορικός λόγος είναι πιο χαλαρός από τον γραπτό.', 'Spoken language is more relaxed than written language.', 'Speech is more casual than writing.'],
    ]),
  ], { title: 'Στο τηλέφωνο', lines: [
    ['Δήμος', 'Έλα, ρε! Τι φάση;', 'Hey, man! What is up?'],
    ['Άκης', 'Καλά, εδώ, χαλαρά. Εσύ;', 'Fine, here, chilling. You?'],
    ['Δήμος', 'Άσ\' τα. Χθες έχασα το κινητό στο ταξί και φρίκαρα.', 'Do not ask. Yesterday I lost my phone in a taxi and freaked out.'],
    ['Άκης', 'Σοβαρά; Και τώρα από πού μιλάς;', 'Seriously? And where are you calling from now?'],
    ['Δήμος', 'Από το κινητό! Ο ταξιτζής, μεγάλος μάγκας, μου το έφερε σπίτι.', 'From the phone! The taxi driver, a real top guy, brought it to my house.'],
    ['Άκης', 'Πλάκα μου κάνεις. Στην Αθήνα;', 'You are kidding me. In Athens?'],
    ['Δήμος', 'Ναι, ρε! Και δεν ήθελε ούτε ευρώ. Μόνο ένα τσιγάρο.', 'Yes, man! And he did not want even a euro. Just a cigarette.'],
    ['Άκης', 'Τέλειο. Άντε, βγαίνουμε απόψε να το γιορτάσουμε;', 'Awesome. Come on, shall we go out tonight to celebrate?'],
  ], q: [['Where did Dimos lose his phone?', ['In a taxi', 'At a café', 'On the metro']], ['Who brought it back?', ['The taxi driver', 'A police officer', 'His neighbour']], ['What did the driver want in return?', ['Just a cigarette', 'Fifty euros', 'A coffee']]] }),

  U('Poetry and style', 'Reading poems, metaphor and the sound of language', `
    <h3>Two Nobel poets</h3>
    <p><b>Γιώργος Σεφέρης</b> (1963) and <b>Οδυσσέας Ελύτης</b> (1979) won the Nobel Prize. <b>Κωνσταντίνος Καβάφης</b> wrote “Ithaca”, and <b>Γιάννης Ρίτσος</b> was set to music by Theodorakis.</p>
    <h3>Poetic forms</h3>
    <p>The traditional line is the <b>δεκαπεντασύλλαβος</b> (fifteen-syllable line) of folk songs and the <b>Ερωτόκριτος</b>. <b>ομοιοκαταληξία</b> = rhyme, <b>στίχος</b> = line, verse, <b>στροφή</b> = stanza.</p>
    <h3>Figures of speech</h3>
    <p><b>μεταφορά</b> = metaphor (also transport!), <b>παρομοίωση</b> = simile (with <b>σαν</b>), <b>προσωποποίηση</b> = personification.</p>`, [
    L('Reading poems', [
      ['ποιητής', 'poet'],
      ['στίχος', 'line / verse', 'line', 'verse'],
      ['στροφή', 'stanza / turn', 'stanza', 'turn', 'verse'],
      ['ομοιοκαταληξία', 'rhyme'],
      ['ρυθμός', 'rhythm / pace', 'rhythm', 'pace', 'rate'],
      ['απαγγέλλω', '(I) recite', 'I recite'],
    ], [
      ['Ο Καβάφης είναι ο πιο γνωστός Έλληνας ποιητής στο εξωτερικό.', 'Cavafy is the best-known Greek poet abroad.', 'Cavafy is the most famous Greek poet abroad.'],
      ['Ο τελευταίος στίχος με έκανε να κλάψω.', 'The last line made me cry.', 'The final line made me cry.'],
      ['Το ποίημα έχει τέσσερις στροφές.', 'The poem has four stanzas.', 'The poem has four verses.'],
      ['Η σύγχρονη ποίηση σπάνια έχει ομοιοκαταληξία.', 'Modern poetry rarely rhymes.', 'Modern poetry rarely has rhyme.', 'Contemporary poetry seldom rhymes.'],
      ['Ο ρυθμός του ποιήματος θυμίζει τη θάλασσα.', 'The rhythm of the poem recalls the sea.', 'The rhythm of the poem is reminiscent of the sea.'],
      ['Στο σχολείο απαγγείλαμε την «Ιθάκη».', 'At school we recited "Ithaca".', 'We recited "Ithaca" at school.'],
    ]),
    L('Metaphor', [
      ['μεταφορά', 'metaphor / transport', 'metaphor', 'transport'],
      ['παρομοίωση', 'simile'],
      ['εικόνα', 'image / picture', 'image', 'picture', 'icon'],
      ['υπονοώ', '(I) imply', 'I imply', 'I insinuate'],
      ['αλληγορία', 'allegory'],
      ['προσωποποίηση', 'personification'],
    ], [
      ['Η Ιθάκη είναι μεταφορά για το ταξίδι της ζωής.', 'Ithaca is a metaphor for the journey of life.'],
      ['Η φράση «σαν έτοιμος από καιρό» είναι μια παρομοίωση.', 'The phrase "like one long prepared" is a simile.', 'The phrase "as one long ready" is a simile.'],
      ['Οι εικόνες του Ελύτη είναι γεμάτες φως.', "Elytis's images are full of light.", 'The images of Elytis are full of light.'],
      ['Τι υπονοεί ο ποιητής με αυτόν τον στίχο;', 'What does the poet imply with this line?', 'What is the poet implying with this line?'],
      ['Το ποίημα είναι αλληγορία της Κατοχής.', 'The poem is an allegory of the Occupation.'],
      ['Στο τραγούδι, το βουνό κλαίει: είναι προσωποποίηση.', 'In the song, the mountain weeps: it is personification.', 'In the song the mountain cries: that is personification.'],
    ]),
    L('The sound of language', [
      ['ήχος', 'sound'],
      ['μελωδικός', 'melodic / melodious', 'melodic', 'melodious'],
      ['τονισμός', 'intonation / stress', 'intonation', 'stress'],
      ['συλλαβή', 'syllable'],
      ['μελοποιώ', '(I) set to music', 'I set to music'],
      ['τραχύς', 'harsh / rough', 'harsh', 'rough'],
    ], [
      ['Μου αρέσει ο ήχος της κρητικής διαλέκτου.', 'I love the sound of the Cretan dialect.', 'I like the sound of the Cretan dialect.'],
      ['Τα ελληνικά είναι μια πολύ μελωδική γλώσσα.', 'Greek is a very melodic language.', 'Greek is a very melodious language.'],
      ['Ο τονισμός αλλάζει το νόημα της λέξης.', 'The stress changes the meaning of the word.', 'Stress changes the meaning of a word.'],
      ['Ο παραδοσιακός στίχος έχει δεκαπέντε συλλαβές.', 'The traditional line has fifteen syllables.', 'The traditional verse has fifteen syllables.'],
      ['Ο Θεοδωράκης μελοποίησε πολλά ποιήματα του Ρίτσου.', 'Theodorakis set many poems by Ritsos to music.'],
      ['Η φωνή του ακούγεται τραχιά, αλλά ζεστή.', 'His voice sounds rough, but warm.', 'His voice sounds harsh but warm.'],
    ]),
  ], { title: 'Η Ιθάκη', lines: [
    ['Μαθήτρια', 'Κυρία, δεν καταλαβαίνω. Γιατί να εύχεται ο ποιητής να είναι μακρύς ο δρόμος;', 'Miss, I do not understand. Why would the poet wish the road to be long?'],
    ['Καθηγήτρια', 'Τι νομίζεις ότι είναι η Ιθάκη;', 'What do you think Ithaca is?'],
    ['Μαθήτρια', 'Το νησί του Οδυσσέα. Ο στόχος του ταξιδιού.', "Odysseus's island. The goal of the journey."],
    ['Καθηγήτρια', 'Σωστά. Και αν φτάσεις αμέσως στον στόχο σου;', 'Right. And what if you reach your goal straight away?'],
    ['Μαθήτρια', 'Τότε… δεν θα έχω ζήσει τίποτα στον δρόμο.', 'Then… I will not have lived anything on the way.'],
    ['Καθηγήτρια', 'Ακριβώς. «Η Ιθάκη σ\' έδωσε τ\' ωραίο ταξίδι». Ο Καβάφης μιλάει για τη ζωή.', 'Exactly. "Ithaca gave you the beautiful journey." Cavafy is talking about life.'],
    ['Μαθήτρια', 'Άρα το σχολείο είναι κι αυτό μια Ιθάκη;', 'So school is an Ithaca too?'],
    ['Καθηγήτρια', 'Μόνο αν μάθεις κάτι στον δρόμο, όχι μόνο για τις εξετάσεις.', 'Only if you learn something on the way, not just for the exams.'],
  ], q: [['Which poem are they reading?', ['Ithaca', 'The Odyssey', 'Axion Esti']], ['What does Ithaca stand for?', ['The goal; the poem is about life', 'A real holiday', 'A ship']], ['Why should the road be long?', ['So you live and learn on the way', 'So you arrive tired', 'Because the island is far']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>Remembering</h3>
    <p><b>θυμάμαι</b> = I remember, <b>θυμίζω</b> = I remind, <b>μνημονεύω</b> = I commemorate (church: <b>μνημόσυνο</b> = memorial service). <b>Αιωνία η μνήμη</b> = may their memory be eternal.</p>
    <h3>Will have done</h3>
    <p>The future perfect: <b>θα έχω</b> + form in <b>-ει</b>: <b>Μέχρι τότε θα έχουμε φύγει.</b> = By then we will have left.</p>
    <h3>Leaving behind</h3>
    <p><b>αφήνω πίσω μου</b> = I leave behind me. <b>κληρονομιά</b> = inheritance, heritage. <b>διαθήκη</b> = will (also Testament: <b>Καινή Διαθήκη</b>).</p>`, [
    L('Remembrance', [
      ['μνημείο', 'monument / memorial', 'monument', 'memorial'],
      ['επέτειος', 'anniversary'],
      ['μνημόσυνο', 'memorial service'],
      ['τιμώ', '(I) honour / honor', 'I honour', 'I honor'],
      ['θυμίζω', '(I) remind', 'I remind'],
      ['λησμονιά', 'oblivion / forgetting', 'oblivion', 'forgetting', 'forgetfulness'],
    ], [
      ['Στην πλατεία υπάρχει ένα μνημείο για τους πεσόντες.', 'In the square there is a memorial to the fallen.', 'There is a monument to the fallen in the square.'],
      ['Σήμερα είναι η επέτειος του Πολυτεχνείου.', 'Today is the anniversary of the Polytechnic uprising.', 'Today is the Polytechnic anniversary.'],
      ['Την Κυριακή έχουμε το μνημόσυνο του παππού.', "On Sunday we have Grandpa's memorial service.", "On Sunday it is Grandfather's memorial service."],
      ['Τιμούμε τη μνήμη όσων χάθηκαν.', 'We honour the memory of those who were lost.', 'We honor the memory of those who died.'],
      ['Αυτό το τραγούδι μού θυμίζει τα παιδικά μου χρόνια.', 'This song reminds me of my childhood.', 'That song reminds me of my childhood years.'],
      ['Ο χειρότερος θάνατος είναι η λησμονιά.', 'The worst death is oblivion.', 'Being forgotten is the worst death.'],
    ]),
    L('History', [
      ['ιστορικός', 'historian / historical', 'historian', 'historical'],
      ['αρχείο', 'archive / file', 'archive', 'file', 'records'],
      ['μαρτυρία', 'testimony / account', 'testimony', 'account', 'evidence'],
      ['εμφύλιος', 'civil war', 'civil war'],
      ['δικτατορία', 'dictatorship'],
      ['τραύμα', 'trauma / wound', 'trauma', 'wound'],
    ], [
      ['Η ιστορικός πέρασε χρόνια στα αρχεία.', 'The historian spent years in the archives.', 'The historian spent years in the records.'],
      ['Κατέγραψαν τις μαρτυρίες των τελευταίων επιζώντων.', 'They recorded the accounts of the last survivors.', 'They recorded the testimonies of the last survivors.'],
      ['Ο Εμφύλιος χώρισε οικογένειες.', 'The Civil War divided families.', 'The Civil War split families.'],
      ['Η δικτατορία έπεσε το εβδομήντα τέσσερα.', "The dictatorship fell in '74.", 'The dictatorship fell in 1974.'],
      ['Το τραύμα περνάει από γενιά σε γενιά.', 'The trauma passes from generation to generation.', 'Trauma is passed down from generation to generation.'],
    ]),
    L('What we leave behind', [
      ['κληρονομιά', 'inheritance / heritage / legacy', 'inheritance', 'heritage', 'legacy'],
      ['διαθήκη', 'will / testament', 'will', 'testament'],
      ['απόγονος', 'descendant'],
      ['πρόγονος', 'ancestor'],
      ['αφήνω', '(I) leave / let', 'I leave', 'I let'],
      ['ίχνος', 'trace / footprint', 'trace', 'footprint', 'track'],
    ], [
      ['Η πολιτιστική κληρονομιά ανήκει σε όλη την ανθρωπότητα.', 'Cultural heritage belongs to all humanity.', 'Cultural heritage belongs to all of humanity.'],
      ['Άφησε όλη την περιουσία του σε ένα ίδρυμα.', 'He left all his fortune to a foundation.', 'He left his entire estate to a foundation.'],
      ['Ο παππούς δεν έκανε ποτέ διαθήκη.', 'Grandpa never made a will.', 'Grandfather never made a will.'],
      ['Οι απόγονοί μας θα μας κρίνουν.', 'Our descendants will judge us.'],
      ['Οι πρόγονοί μας έχτισαν αυτούς τους τοίχους χωρίς μηχανές.', 'Our ancestors built these walls without machines.'],
      ['Μέχρι τότε θα έχουμε φύγει, αλλά κάτι θα αφήσουμε πίσω μας.', 'By then we will have gone, but we will leave something behind.', 'By then we will have left, but we will leave something behind us.'],
      ['Δεν άφησε κανένα ίχνος.', 'He left no trace.', 'She left no trace.', 'He did not leave any trace.'],
    ]),
  ], { title: 'Το ημερολόγιο', lines: [
    ['Ιωάννα', 'Βρήκα στη σοφίτα το ημερολόγιο της προγιαγιάς μου.', "I found my great-grandmother's diary in the attic."],
    ['Ιστορικός', 'Από ποια χρονιά είναι;', 'What year is it from?'],
    ['Ιωάννα', 'Ξεκινά το σαράντα ένα, στην Κατοχή. Γράφει για την πείνα, για τα παιδιά της.', 'It begins in 1941, in the Occupation. She writes about the hunger, about her children.'],
    ['Ιστορικός', 'Αυτό είναι πολύτιμη μαρτυρία. Τα βιβλία μας λένε τι έγινε. Οι άνθρωποι μας λένε πώς ήταν.', 'This is a precious testimony. Books tell us what happened. People tell us what it was like.'],
    ['Ιωάννα', 'Σε μια σελίδα γράφει μόνο: «Σήμερα δεν είχαμε ψωμί. Τραγουδήσαμε».', 'On one page she writes only that today they had no bread, and they sang.'],
    ['Ιστορικός', 'Θα θέλατε να το δωρίσετε στο αρχείο μας;', 'Would you like to donate it to our archive?'],
    ['Ιωάννα', 'Θα σας δώσω αντίγραφο. Το πρωτότυπο θα το κρατήσω για την κόρη μου.', 'I will give you a copy. I will keep the original for my daughter.'],
    ['Ιστορικός', 'Σωστά. Η μνήμη ζει καλύτερα στα σπίτια παρά στα ράφια.', 'Rightly so. Memory lives better in homes than on shelves.'],
  ], q: [['What did Ioanna find?', ["Her great-grandmother's diary", 'Old photographs', 'A will']], ['When does the diary begin?', ['1941, in the Occupation', '1922', '1974']], ['What will she give the archive?', ['A copy', 'The original', 'Nothing']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>Near synonyms</h3>
    <p><b>ξέρω</b> (know a fact) vs <b>γνωρίζω</b> (know, formal; be acquainted with); <b>μιλάω</b> (speak) vs <b>ομιλώ</b> (formal); <b>φτάνω</b> (arrive, be enough) vs <b>αφικνούμαι</b> (arrive, only in official notices).</p>
    <h3>Register</h3>
    <p>The same idea at three levels: <b>Τα 'κανε θάλασσα</b> (slang) → <b>Απέτυχε</b> (neutral) → <b>Η προσπάθεια δεν τελεσφόρησε</b> (formal).</p>
    <h3>Sounding native</h3>
    <p>Natives use <b>να σου πω</b> (let me tell you), <b>μη μου πεις</b> (you do not say!), <b>καλά να πάθει</b> (serves him right) and <b>τι να κάνουμε</b> (what can you do).</p>`, [
    L('Fine distinctions', [
      ['γνωρίζω', '(I) know (formal) / am acquainted with', 'I know', 'I am acquainted with', 'I meet'],
      ['αντιλαμβάνομαι', '(I) realise / perceive', 'I realise', 'I perceive', 'I realize'],
      ['συνειδητοποιώ', '(I) become aware / realise fully', 'I become aware', 'I come to realise', 'I come to realize'],
      ['αποχρώσεις', 'shades / nuances', 'shades', 'nuances'],
      ['διαφορετικά', 'otherwise / differently', 'otherwise', 'differently'],
      ['ακριβολογώ', '(I) speak precisely', 'I speak precisely', 'I am precise'],
    ], [
      ['Χαίρομαι που σας γνωρίζω.', 'I am pleased to meet you.', 'Pleased to meet you.', 'It is a pleasure to meet you.'],
      ['Δεν αντιλήφθηκα ότι είχατε έρθει.', 'I did not realise you had arrived.', 'I did not notice you had come.', 'I did not realize that you had arrived.'],
      ['Συνειδητοποίησα πόσο είχα αλλάξει.', 'I realised how much I had changed.', 'I came to realise how much I had changed.', 'I realized how much I had changed.'],
      ['Η μετάφραση χάνει τις αποχρώσεις.', 'The translation loses the nuances.', 'Translation loses the shades of meaning.'],
      ['Έλα νωρίς, διαφορετικά δεν θα βρεις θέση.', 'Come early, otherwise you will not find a seat.', 'Come early or you will not find a place.'],
      ['Για να ακριβολογώ, δεν είπα ποτέ «όχι».', 'To be precise, I never said "no".', 'Strictly speaking, I never said "no".'],
    ]),
    L('Register', [
      ['ύφος λόγου', 'register (of speech)', 'register', 'style of speech'],
      ['επίσημος', 'formal / official', 'formal', 'official'],
      ['οικείος', 'familiar / intimate', 'familiar', 'intimate'],
      ['ευγένεια', 'politeness / courtesy', 'politeness', 'courtesy'],
      ['τελεσφορώ', '(I) succeed / bear fruit (formal)', 'I succeed', 'I bear fruit'],
      ['απευθύνομαι', '(I) address / turn to', 'I address', 'I turn to', 'I speak to'],
    ], [
      ['Πρέπει να αλλάζεις ύφος λόγου ανάλογα με τον συνομιλητή.', 'You must change register depending on who you are talking to.', 'You have to adapt your register to the person you are speaking to.'],
      ['Σε επίσημο γράμμα γράφουμε «Αξιότιμε κύριε».', 'In a formal letter we write "Dear Sir".', 'In a formal letter you write "Dear Sir".'],
      ['Με τους φίλους χρησιμοποιούμε οικείο ύφος.', 'With friends we use a familiar style.', 'With friends we speak informally.'],
      ['Ο πληθυντικός ευγενείας χρησιμοποιείται με αγνώστους.', 'The polite plural is used with strangers.', 'The plural of politeness is used with strangers.'],
      ['Δυστυχώς οι προσπάθειες δεν τελεσφόρησαν.', 'Unfortunately, the efforts did not bear fruit.', 'Unfortunately, the efforts were unsuccessful.'],
      ['Σε ποιον απευθύνομαι για ένα παράπονο;', 'Whom do I address a complaint to?', 'Who do I speak to about a complaint?', 'Who should I turn to with a complaint?'],
    ]),
    L('Sounding native', [
      ['να σου πω', 'let me tell you / you know', 'let me tell you', 'you know', 'well'],
      ['μη μου πεις', 'you do not say / no way', 'you do not say', 'no way', 'really'],
      ['καλά να πάθει', 'serves him right / serves her right', 'serves him right', 'serves her right', 'serves them right'],
      ['τι να κάνουμε', 'what can you do / oh well', 'what can you do', 'oh well'],
      ['εντάξει', 'OK / all right', 'OK', 'all right', 'okay', 'fine'],
      ['στην υγειά μας', 'cheers / to our health', 'cheers', 'to our health'],
    ], [
      ['Να σου πω, δεν μου αρέσει αυτή η ιδέα.', 'To tell you the truth, I do not like this idea.', 'You know, I do not like this idea.', 'Let me tell you, I do not like this idea.'],
      ['Μη μου πεις ότι χάσατε πάλι το τρένο!', 'Do not tell me you missed the train again!'],
      ['Δεν πήγε στο διαγώνισμα; Καλά να πάθει!', 'He did not go to the exam? Serves him right!', 'She did not go to the exam? Serves her right!'],
      ['Βρέχει στις διακοπές μας. Τι να κάνουμε;', 'It is raining on our holiday. What can you do?', 'It is raining on our holidays. Oh well.'],
      ['Εντάξει, θα το κάνω αύριο.', 'OK, I will do it tomorrow.', 'All right, I will do it tomorrow.', 'Fine, I will do it tomorrow.'],
      ['Στην υγειά μας, και του χρόνου!', 'Cheers, and same time next year!', 'To our health, and many happy returns!'],
    ]),
  ], { title: 'Δέκα χρόνια μετά', lines: [
    ['Κυρία Ελένη', 'Μαρκ! Δέκα χρόνια έχω να σε δω. Μιλάς σαν Αθηναίος πια!', 'Mark! I have not seen you for ten years. You speak like an Athenian now!'],
    ['Μαρκ', 'Τι να κάνουμε, κυρία Ελένη. Στην αρχή μιλούσα σαν βιβλίο γραμματικής.', 'What can you do, Mrs Eleni. At first I spoke like a grammar book.'],
    ['Κυρία Ελένη', 'Θυμάμαι. Μου είχες πει «Αξιότιμη κυρία, επιθυμώ έναν καφέ».', 'I remember. You said to me, "Esteemed madam, I desire a coffee", word for word.'],
    ['Μαρκ', 'Ναι, και μου έφερες τσάι, γιατί δεν κατάλαβες τίποτα!', 'Yes, and you brought me tea, because you did not understand a thing!'],
    ['Κυρία Ελένη', 'Και τώρα; Πώς το λες;', 'And now? How do you say it?'],
    ['Μαρκ', '«Ένα φρέντο σκέτο, κυρα-Λένη μου, και να σου πω, βάλε και ένα κουλουράκι».', 'A plain iced espresso, my dear Mrs Leni, and you know what, throw in a biscuit too.'],
    ['Κυρία Ελένη', 'Μη μου πεις! Αυτό είναι πια ελληνικό! Το κουλουράκι κερνάω εγώ.', 'You do not say! Now that is Greek! The biscuit is on me.'],
    ['Μαρκ', 'Στην υγειά σας, και του χρόνου στο ίδιο τραπέζι.', 'To your health, and next year at the same table.'],
  ], q: [['How long since they last met?', ['Ten years', 'One year', 'Twenty years']], ['How did Mark speak at first?', ['Like a grammar book', 'Like an Athenian', 'With lots of slang']], ['What does Mrs Eleni give him free?', ['The biscuit', 'The coffee', 'A tea']]] }),
);

Object.assign(C.gloss, {
  'μαρκ': 'Mark', 'φιλόδοξο': 'ambitious', 'χρειαστεί': '(to) be needed', 'περισσότερος': 'more', 'πάνε': 'go', 'κάποιες': 'some',
  'επιφυλάξεις': 'reservations', 'καθυστερήσει': 'been delayed', 'ενδιαφέρει': 'interests', 'ανεκτό': 'tolerable', 'ψέμα': 'lie', 'σιγά': 'slowly (σιγά μην = as if)',
  'καλλιτέχνης': 'artist', 'πειράζεις': '(you) tease', 'ευαίσθητος': 'sensitive', 'επιβεβαιώθηκε': 'was confirmed', 'ελλιπή': 'incomplete', 'συμπεράσματα': 'conclusions',
  'προσωρινά': 'provisional, temporary', 'ορισμένους': 'certain', 'περιορισμούς': 'limitations', 'φτηνή': 'cheap', 'δεύτερη': 'second', 'αλφαβητική': 'alphabetical',
  'σειρά': 'order, series', 'επισημαίνει': 'points out', 'φαινόμενο': 'phenomenon', 'αποβολή': 'expulsion', 'απόσπασμα': 'extract, passage', 'παρουσιάζει': 'presents',
  'ερώτημα': 'question', 'ξεπερνά': 'exceeds', 'διακόσιες': 'two hundred', 'λέξεις': 'words', 'περιγράφεται': 'is described', 'προκύπτει': 'follows, arises',
  'λεπτομέρεια': 'detail', 'πληρώσετε': '(you) pay', 'τελική': 'final', 'δεχόμαστε': '(we) accept', 'αυτούς': 'these, them', 'όρους': 'terms',
  'περιμένουμε': '(we) expect, wait for', 'διαπραγματεύσεις': 'negotiations', 'κράτησαν': 'lasted', 'αποχώρησε': 'walked out, withdrew', 'αίθουσα': 'hall, room', 'σωπαίνει': '(to) keep quiet',
  'κόκκινη': 'red', 'γραμμή': 'line', 'ζήτησαν': '(they) asked', 'οηε': 'UN', 'στείλει': '(to) send', 'διαμεσολαβητή': 'mediator (object form)',
  'πλευρά': 'side', 'παραχωρήσεις': 'concessions', 'βασίζεται': 'is based', 'αμοιβαίο': 'mutual', 'σεβασμό': 'respect', 'συμβιβαστώ': '(to) settle, compromise',
  'λιγότερα': 'less', 'ενδιάμεση': 'intermediate, in-between', 'ικανοποιητικό': 'satisfactory', 'μοιράσουμε': '(to) split, share', 'κερδίζουν': 'win', 'αρνείται': 'denies',
  'κατηγορίες': 'charges, accusations', 'ετών': 'of years', 'ένορκοι': 'jurors', 'συνεδριάζουν': 'are in session, deliberating', 'ανακοινωθεί': '(to) be announced', 'κανένα': 'no, any',
  'αποδεικτικό': 'evidential (αποδεικτικό στοιχείο = piece of evidence)', 'στοιχείο': 'element, piece (of evidence)', 'εναντίον': 'against', 'κατάθεσή': 'testimony (κατάθεσή της = her testimony)', 'εκείνο': 'that', 'βρήκαν': '(they) found',
  'δακτυλικά': 'finger (δακτυλικά αποτυπώματα = fingerprints)', 'αποτυπώματα': 'prints', 'αδίκημα': 'offence', 'πέρα': 'beyond', 'εύλογη': 'reasonable', 'καλέσει': '(to) call',
  'μάρτυρες': 'witnesses', 'ερώτηση': 'question', 'παραπλανητική': 'misleading', 'κατηγορείται': 'is accused', 'ξέπλυμα': 'laundering', 'χρήματος': 'of money',
  'αθώωσε': 'acquitted', 'παμψηφεί': 'unanimously', 'προχωράει': 'advances', 'επιστημονική': 'scientific', 'μετρήσεις': 'measurements', 'ασφαλή': 'safe, firm',
  'ελέγξουμε': '(to) control, check', 'μεταβλητές': 'variables', 'θεωρήματος': 'of the theorem', 'πιάνει': 'takes up', 'σελίδες': 'pages', 'γεγονός': 'fact',
  'επιβεβαιώνουν': 'confirm', 'διέψευσε': 'disproved', 'αναπαράγει': '(to) reproduce', 'υγιής': 'healthy', 'πιθανό': 'likely', 'απίθανο': 'unlikely',
  'μέλλον': 'future', 'προγράμματος': 'of the programme', 'αβέβαιο': 'uncertain', 'αμφισβητεί': 'disputes', 'γη': 'Earth', 'γυρίζει': 'turns',
  'περίσταση': 'occasion', 'γεμίζει': 'fills', 'όποιος': 'whoever', 'βιάζεται': 'hurries', 'σκοντάφτει': 'trips', 'παν': 'all (ancient)',
  'άριστον': 'best (ancient)', 'πετεινό': 'rooster', 'κεφάλα': 'big-head', 'ανησυχείς': '(you) worry', 'άμπακο': 'fooling (τρώω τον άμπακο = I get fooled)', 'πλήρωσα': '(I) paid',
  'διπλά': 'double', 'παρουσίαση': 'presentation', 'άλλα': 'other things', 'θεια': 'aunt', 'ακούν': 'hear', 'αυτιά': 'ears',
  'ψύλλοι': 'fleas', 'στ\'': 'in the (short form of στα)', 'μπήκαν': 'got in', 'διάβασε': 'read', 'φύγαμε': 'let\'s go (literally: we left)', 'έξω': 'out',
  'τηλέφωνο': 'phone', 'κουτιού': 'of the box (του κουτιού = brand new)', 'άψε': 'light (imperative)', 'σβήσε': 'put out (imperative)', 'μεσημέρι': 'noon', 'συ': 'you (ρε συ = hey you)',
  'πούμε': '(to) say', 'χάσεις': '(you) lose', 'αργήσαμε': '(we) are late', 'παίρνεις': '(you) take', 'σοβαρά': 'seriously', 'φρίκαρα': '(I) freaked out',
  'πιάσαμε': '(we) struck up', 'ξεχάσαμε': '(we) forgot', 'εθνικό': 'national', 'σπορ': 'sport', 'βρίζεις': '(you) swear', 'γραπτό': 'written',
  'καβάφης': 'Cavafy', 'τελευταίος': 'last', 'στροφές': 'stanzas', 'σπάνια': 'rarely', 'απαγγείλαμε': '(we) recited', 'ιθάκη': 'Ithaca',
  'φράση': 'phrase', 'έτοιμος': 'ready', 'εικόνες': 'images', 'ελύτη': 'of Elytis', 'γεμάτες': 'full', 'υπονοεί': 'implies',
  'στίχο': 'line (object form)', 'κατοχής': 'of the Occupation', 'κλαίει': 'weeps', 'κρητικής': 'Cretan', 'διαλέκτου': 'of the dialect', 'μελωδική': 'melodic',
  'λέξης': 'of the word', 'συλλαβές': 'syllables', 'θεοδωράκης': 'Theodorakis', 'μελοποίησε': 'set to music', 'ποιήματα': 'poems', 'ρίτσου': 'of Ritsos',
  'ακούγεται': 'sounds', 'τραχιά': 'rough', 'ζεστή': 'warm', 'πεσόντες': 'the fallen', 'πολυτεχνείου': 'of the Polytechnic', 'τιμούμε': '(we) honour',
  'όσων': 'of those who', 'χάθηκαν': 'were lost, died', 'παιδικά': 'childhood', 'θάνατος': 'death', 'πέρασε': 'spent, passed', 'αρχεία': 'archives',
  'κατέγραψαν': '(they) recorded', 'μαρτυρίες': 'testimonies', 'τελευταίων': 'of the last', 'επιζώντων': 'of the survivors', 'χώρισε': 'divided', 'εβδομήντα': 'seventy',
  'πολιτιστική': 'cultural', 'ανθρωπότητα': 'humanity', 'άφησε': 'left', 'περιουσία': 'fortune, estate', 'ίδρυμα': 'foundation', 'απόγονοί': 'descendants (απόγονοί μας = our descendants)',
  'κρίνουν': 'judge', 'πρόγονοί': 'ancestors (πρόγονοί μας = our ancestors)', 'έχτισαν': 'built', 'τοίχους': 'walls', 'μηχανές': 'machines', 'φύγει': 'gone, left',
  'αφήσουμε': '(to) leave', 'χαίρομαι': '(I) am glad', 'αντιλήφθηκα': '(I) realised, noticed', 'συνειδητοποίησα': '(I) realised', 'αλλάζεις': '(you) change', 'ανάλογα': 'depending',
  'συνομιλητή': 'the person you are talking to', 'επίσημο': 'formal', 'αξιότιμε': 'esteemed, dear (formal address)', 'χρησιμοποιούμε': '(we) use', 'οικείο': 'familiar', 'πληθυντικός': 'plural',
  'ευγενείας': 'of politeness', 'χρησιμοποιείται': 'is used', 'αγνώστους': 'strangers', 'προσπάθειες': 'efforts', 'τελεσφόρησαν': 'bore fruit, succeeded', 'ποιον': 'whom',
  'χάσατε': '(you) missed, lost', 'πάθει': '(to) suffer (καλά να πάθει = serves him right)', 'υγειά': 'health (στην υγειά μας = cheers)', 'φαίνεται': 'seems', 'τετραγωνικά': 'square metres', 'χαρά': 'joy (μια χαρά = just fine)',
  'ενδιαφέρουσα': 'interesting', 'τοίχος': 'wall', 'λάμπα': 'lamp', 'εξακόσια': 'six hundred', 'περιοχή': 'area', 'βρίσκαμε': '(we) would find',
  'δομή': 'structure', 'λειτουργεί': 'works', 'ψάχνεις': '(you) look for', 'αφού': 'since, but (I know…)', 'αποδείξω': '(to) prove', 'δικηγορία': 'advocacy, law practice',
  'παραπομπές': 'references', 'μισές': 'half', 'βικιπαίδεια': 'Wikipedia', 'περιλήψεις': 'summaries', 'ξαναγράψω': '(to) rewrite', 'χαλί': 'rug, carpet',
  'χειροποίητο': 'handmade', 'μακεδονία': 'Macedonia', 'μαλλί': 'wool', 'τριακόσια': 'three hundred', 'μαξιλάρι': 'cushion, pillow', 'καταστρέφετε': '(you) ruin',
  'κερδίσαμε': '(we) won', 'κερδίσατε': '(you) won', 'κέρδισα': '(I) won', 'κύριοι': 'gentlemen, members', 'μοναδικός': 'only, unique', 'λόγους': 'reasons',
  'απορρίπτεται': 'is rejected, overruled', 'συνεχίστε': 'continue', 'πιστέψετε': '(you) believe', 'αναρωτηθείτε': '(you) ask yourselves', 'σίγουροι': 'sure', 'μέτρησε': 'measured',
  'ξύλο': 'stick, wood', 'αδύνατον': 'impossible', 'ερατοσθένης': 'Eratosthenes', 'συήνη': 'Syene', 'θερινού': 'summer', 'ηλιοστασίου': 'of the solstice',
  'έριχνε': 'cast, threw', 'σκιά': 'shadow', 'αλεξάνδρεια': 'Alexandria', 'βρήκε': 'found', 'γης': 'of the Earth', 'σκιάς': 'of the shadow',
  'απόσταση': 'distance', 'πόλεων': 'of the cities', 'λίγη': 'a little', 'γεωμετρία': 'geometry', 'ελάχιστο': 'very small', 'δύναμη': 'power',
  'μεθόδου': 'of method', 'βιάσου': 'hurry (imperative)', 'βάλει': '(to) put', 'μισά': 'half', 'πούλησε': 'sold', 'χάλασε': 'broke down',
  'βδομάδα': 'week', 'μπαίνουν': 'get in', 'λύκος': 'wolf', 'εγέρασε': 'grew old (old form)', 'κεφαλή': 'head (old form)', 'υπογράψεις': '(you) sign',
  'χαλαρά': 'relaxed, chilling', 'άσ\'': 'leave (άσ\' τα = do not ask)', 'έχασα': '(I) lost', 'ταξιτζής': 'taxi driver', 'τσιγάρο': 'cigarette', 'βγαίνουμε': '(we) go out',
  'γιορτάσουμε': '(to) celebrate', 'εύχεται': 'wishes', 'οδυσσέα': 'of Odysseus', 'ταξιδιού': 'of the journey', 'στόχο': 'goal (object form)', 'ζήσει': 'lived',
  'σ\'': 'you (short form of σε)', 'τ\'': 'the (short form of το)', 'μάθεις': '(you) learn', 'σοφίτα': 'attic', 'ημερολόγιο': 'diary, calendar', 'προγιαγιάς': 'of the great-grandmother',
  'χρονιά': 'year', 'πείνα': 'hunger', 'πολύτιμη': 'precious', 'τραγουδήσαμε': '(we) sang', 'θέλατε': '(you) would like', 'δωρίσετε': '(to) donate',
  'αντίγραφο': 'copy', 'κρατήσω': '(to) keep', 'ράφια': 'shelves', 'δω': '(to) see', 'αθηναίος': 'Athenian', 'μιλούσα': '(I) used to speak',
  'γραμματικής': 'of grammar', 'πει': 'said', 'αξιότιμη': 'esteemed', 'επιθυμώ': '(I) desire', 'έφερες': '(you) brought', 'λες': '(you) say',
  'φρέντο': 'iced coffee (freddo)', 'σκέτο': 'plain, no sugar', 'κυρα-λένη': 'Mrs Leni (familiar)', 'κουλουράκι': 'biscuit', 'ελληνικό': 'Greek', 'κερνάω': '(I) treat, it is on me',
});
})();
