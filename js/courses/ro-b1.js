// OpenFluent: Romanian, B1 (units 21–30).
(() => {
const C = window.OL_COURSES.ro;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Rent a flat and explain a problem', `
    <h3>Imagined situations</h3>
    <p>Use <b>aș</b> with the short infinitive for “I would”. Both parts of <b>dacă aș putea, aș pleca</b> use the conditional.</p>
    <h3>Things to do</h3>
    <p><b>De</b> plus a participle can describe a task. <b>Mai am de împachetat</b> means “I still have packing to do”.</p>`, [
    L('Renting', [
      ['chirie', 'rent'],
      ['apartament', 'flat', 'apartment'],
      ['proprietar', 'owner', 'landlord'],
      ['contract', 'contract'],
      ['etaj', 'floor (storey)'],
      ['închiriez', 'I rent'],
    ], [
      ['Cât e chiria pe lună?', 'How much is the rent per month?', 'How much is the monthly rent?'],
      ['Aș închiria un apartament cu două camere.', 'I would rent a two-room flat.'],
      ['Proprietarul locuiește la parter.', 'The landlord lives on the ground floor.'],
      ['Am semnat contractul ieri.', 'I signed the contract yesterday.'],
      ['La ce etaj ai vrea să stai?', 'Which floor would you like to live on?', 'What floor would you like to be on?'],
    ]),
    L('Faults', [
      ['robinet', 'tap', 'faucet'],
      ['curge', 'flows', 'leaks'],
      ['țeavă', 'pipe'],
      ['căldură', 'heat', 'heating'],
      ['instalator', 'plumber'],
      ['perete', 'wall'],
    ], [
      ['Curge robinetul din baie.', 'The bathroom tap is leaking.', 'The faucet in the bathroom leaks.'],
      ['S-a spart o țeavă.', 'A pipe burst.', 'A pipe has burst.'],
      ['De ieri nu avem căldură.', 'We have had no heating since yesterday.'],
      ['Am chemat un instalator.', 'I called a plumber.', 'I have called a plumber.'],
      ['Peretele e încă ud.', 'The wall is still wet.'],
    ]),
    L('Moving', [
      ['mutare', 'move (house)'],
      ['cutie', 'box'],
      ['mobilă', 'furniture'],
      ['împachetez', 'I pack'],
      ['vecin', 'neighbour'],
      ['lift', 'lift', 'elevator'],
    ], [
      ['Cine te ajută la mutare?', 'Who is helping you move?'],
      ['Mai am de împachetat câteva cărți.', 'I still have a few books to pack.'],
      ['Cutiile sunt în lift.', 'The boxes are in the lift.'],
      ['Aș păstra mobila veche.', 'I would keep the old furniture.'],
      ['Dacă aș avea timp, aș ajuta vecinul.', 'If I had time I would help the neighbour.'],
    ]),
  ], { title: 'La parter', lines: [
    ['Dan', 'Ai găsit un apartament?', 'Have you found a flat?'],
    ['Mara', 'Da, unul la parter, cu o grădină mică.', 'Yes, a ground floor one with a small garden.'],
    ['Dan', 'Dar voiai să stai la ultimul etaj.', 'But you wanted to live on the top floor.'],
    ['Mara', 'Așa e, până am văzut liftul.', 'True, until I saw the lift.'],
    ['Dan', 'Era stricat?', 'Was it broken?'],
    ['Mara', 'Nu, era prea mic pentru pianul meu!', 'No, it was too small for my piano!'],
  ], q: [
    ['What comes with the flat?', ['A garden', 'A piano', 'A garage']],
    ['Why did Mara change her mind?', ['The piano would not fit in the lift', 'The rent went up', 'The lift was broken']],
  ] }),

  U('Education', 'Choose a course and reflect on learning', `
    <h3>Purpose</h3>
    <p>Use <b>ca să</b> for a goal. In <b>repet ca să țin minte</b>, repetition helps you remember.</p>
    <h3>An object before the verb</h3>
    <p>In <b>îl cunosc pe profesor</b>, <b>îl</b> anticipates the person named after <b>pe</b>. Use <b>o</b> for a woman.</p>`, [
    L('Studies', [
      ['profesor', 'teacher', 'professor'],
      ['examen', 'exam'],
      ['notă', 'grade', 'mark'],
      ['temă', 'homework assignment'],
      ['bibliotecă', 'library'],
      ['reușesc', 'I succeed', 'I manage'],
    ], [
      ['Îl cunosc pe profesor.', 'I know the teacher.', 'I know the professor.'],
      ['Am luat examenul din prima.', 'I passed the exam on my first try.', 'I passed the exam the first time.'],
      ['Ce notă ai luat?', 'What grade did you get?', 'What mark did you get?'],
      ['Îmi fac temele la bibliotecă.', 'I do my homework at the library.'],
      ['Nu reușesc să termin.', 'I cannot manage to finish.', 'I cannot finish.'],
    ]),
    L('Courses', [
      ['curs', 'course'],
      ['mă înscriu', 'I sign up'],
      ['nivel', 'level'],
      ['începător', 'beginner'],
      ['taxă', 'fee'],
      ['orar', 'timetable'],
    ], [
      ['Vreau să mă înscriu la curs.', 'I want to sign up for the course.', 'I want to enrol in the course.'],
      ['Ce nivel ai la engleză?', 'What is your level in English?', 'What is your English level?'],
      ['Cursul e pentru începători.', 'The course is for beginners.'],
      ['Taxa include și cărțile?', 'Does the fee include the books too?'],
      ['Unde găsesc orarul?', 'Where can I find the timetable?', 'Where do I find the schedule?'],
    ]),
    L('Learning', [
      ['pronunție', 'pronunciation'],
      ['greșeală', 'mistake'],
      ['corectez', 'I correct'],
      ['repet', 'I repeat', 'I revise'],
      ['țin minte', 'I keep in mind', 'I remember'],
      ['cuvânt', 'word'],
    ], [
      ['Repet cuvântul ca să-l țin minte.', 'I repeat the word to remember it.'],
      ['Îmi corectez singur greșelile.', 'I correct my own mistakes.', '~Îmi corectez singură greșelile.'],
      ['Ascult ca să învăț pronunția.', 'I listen to learn the pronunciation.'],
      ['Cum se scrie cuvântul acesta?', 'How do you spell this word?', 'How is this word written?'],
      ['Nu mai țin minte ce înseamnă.', 'I no longer remember what it means.', 'I cannot remember what it means anymore.'],
    ]),
  ], { title: 'Din greșeală', lines: [
    ['Ana', 'Cum a fost la primul curs?', 'How was the first class?'],
    ['Mihai', 'Profesorul vorbea prea repede.', 'The teacher spoke too fast.'],
    ['Ana', 'I-ai spus că ești începător?', 'Did you tell him you were a beginner?'],
    ['Mihai', 'Da, și mi-a arătat orarul.', 'Yes, and he showed me the timetable.'],
    ['Ana', 'Și ce ai aflat?', 'And what did you find out?'],
    ['Mihai', 'Cursul meu începe abia mâine!', 'My course only starts tomorrow!'],
  ], q: [
    ['What was difficult?', ['The pace of speech', 'The fee', 'The homework']],
    ['What was the mistake?', ['Attending the wrong class', 'Missing an exam', 'Buying the wrong book']],
  ] }),

  U('Complaints', 'Return an order and request a solution', `
    <h3>Referring back</h3>
    <p>The feminine object <b>o</b> follows a past participle. Compare <b>o schimb</b> (I exchange it) and <b>am schimbat-o</b> (I exchanged it).</p>
    <h3>Requests</h3>
    <p><b>Ați putea să</b> asks politely whether someone could do something. Keep the following verb in the polite plural.</p>`, [
    L('Returns', [
      ['bon', 'receipt'],
      ['schimbare', 'change'],
      ['mărime', 'size (clothes)'],
      ['defect', 'defective', 'fault'],
      ['înapoi', 'back (return)'],
      ['returnez', 'I return an item'],
    ], [
      ['Aș vrea să returnez această cămașă.', 'I would like to return this shirt.'],
      ['Mai aveți bonul?', 'Do you still have the receipt?'],
      ['Am schimbat-o cu una mai mare.', 'I exchanged it for a larger one.', 'I swapped it for a bigger one.'],
      ['Nu găsesc mărimea potrivită.', 'I cannot find the right size.'],
      ['E defect și vreau banii înapoi.', 'It is faulty and I want my money back.'],
    ]),
    L('Complaints', [
      ['reclamație', 'complaint'],
      ['garanție', 'warranty', 'guarantee'],
      ['problemă', 'problem'],
      ['rezolv', 'I solve'],
      ['răspuns', 'answer', 'reply'],
      ['aștept', 'I wait', 'I expect'],
    ], [
      ['Unde pot depune o reclamație?', 'Where can I file a complaint?', 'Where can I make a complaint?'],
      ['Telefonul e încă în garanție.', 'The phone is still under warranty.'],
      ['Ați putea să rezolvați problema azi?', 'Could you solve the problem today?', 'Could you fix the problem today?'],
      ['Aștept un răspuns de o săptămână.', 'I have been waiting for a reply for a week.'],
      ['Vă mulțumesc pentru răspuns.', 'Thank you for your reply.', 'Thank you for your answer.'],
    ]),
    L('Online orders', [
      ['comandă', 'order'],
      ['livrare', 'delivery'],
      ['curier', 'courier'],
      ['adresă', 'address'],
      ['primesc', 'I receive'],
      ['lipsește', 'is missing'],
    ], [
      ['Am primit comanda azi.', 'I received my order today.', 'I got the order today.'],
      ['Livrarea e gratuită?', 'Is delivery free?', 'Is shipping free?'],
      ['Curierul a greșit adresa.', 'The courier got the address wrong.'],
      ['Lipsește o carte din colet.', 'A book is missing from the parcel.'],
      ['Când ați trimis comanda?', 'When did you send the order?', 'When did you ship the order?'],
    ]),
  ], { title: 'Pantofii', lines: [
    ['Elena', 'Am o problemă cu pantofii comandați.', 'I have a problem with the shoes I ordered.'],
    ['Ion', 'Nu e bună mărimea?', 'Is the size wrong?'],
    ['Elena', 'Ba da, dar nu pot să-i port.', 'The size is right, but I cannot wear them.'],
    ['Ion', 'Au culori diferite?', 'Are they different colours?'],
    ['Elena', 'Nu, sunt amândoi pentru piciorul stâng.', 'No, they are both for the left foot.'],
    ['Ion', 'Vă trimitem azi o pereche nouă.', 'We will send you a new pair today.'],
  ], q: [
    ['What is wrong with the shoes?', ['Both are left shoes', 'Different colours', 'Too small']],
    ['What will Ion do?', ['Send another pair', 'Refund the money', 'Change the size']],
  ] }),

  U('Relationships', 'Invite friends and make peace', `
    <h3>An invitation</h3>
    <p><b>Hai să</b> suggests doing something together. For several people use <b>haideți să</b>.</p>
    <h3>Each other</h3>
    <p><b>Ne</b> can express a shared action. <b>Ne vedem</b> means “we see each other” and often serves as a goodbye.</p>`, [
    L('Invitations', [
      ['invit', 'I invite'],
      ['petrecere', 'party'],
      ['sâmbătă', 'Saturday'],
      ['hai să', "let's"],
      ['liber', 'free', 'available'],
      ['oaspete', 'guest'],
    ], [
      ['Te invit la petrecerea mea.', 'I invite you to my party.', 'I am inviting you to my party.'],
      ['Ești liber sâmbătă?', 'Are you free on Saturday?', '~Ești liberă sâmbătă?'],
      ['Hai să luăm cina împreună.', "Let's have dinner together.", "Let's eat dinner together."],
      ['Așteptăm câțiva oaspeți.', 'We are expecting a few guests.'],
      ['Ne vedem la opt?', 'Shall we meet at eight?', 'Are we meeting at eight?'],
    ]),
    L('Making up', [
      ['ceartă', 'argument', 'quarrel'],
      ['îmi pare rău', 'I am sorry'],
      ['iert', 'I forgive'],
      ['vină', 'blame', 'fault'],
      ['promit', 'I promise'],
      ['ne împăcăm', 'we make up'],
    ], [
      ['Îmi pare rău că am întârziat.', 'I am sorry I was late.', 'Sorry I am late.'],
      ['A fost vina mea.', 'It was my fault.'],
      ['Poți să mă ierți?', 'Can you forgive me?'],
      ['Promit că nu mai fac asta.', 'I promise I will not do that again.'],
      ['Ne împăcăm după fiecare ceartă.', 'We make up after every argument.'],
    ]),
    L('Love', [
      ['dragoste', 'love'],
      ['îndrăgostit', 'in love'],
      ['soț', 'husband'],
      ['soție', 'wife'],
      ['nuntă', 'wedding'],
      ['cuplu', 'couple'],
    ], [
      ['A fost dragoste la prima vedere.', 'It was love at first sight.'],
      ['Sunt îndrăgostit de ea.', 'I am in love with her.', '~Sunt îndrăgostită de ea.'],
      ['Soțul meu gătește bine.', 'My husband cooks well.', 'My husband is a good cook.'],
      ['Am cunoscut-o pe soția mea la o nuntă.', 'I met my wife at a wedding.'],
      ['Formează un cuplu frumos.', 'They make a lovely couple.', 'They make a beautiful couple.'],
    ]),
  ], { title: 'Invitația', lines: [
    ['Mara', 'Îmi pare rău că nu am venit sâmbătă.', 'I am sorry I did not come on Saturday.'],
    ['Radu', 'Dar petrecerea e sâmbăta viitoare!', 'But the party is next Saturday!'],
    ['Mara', 'Atunci de ce erai supărat?', 'Then why were you upset?'],
    ['Radu', 'Pentru că am uitat să te invit.', 'Because I forgot to invite you.'],
    ['Mara', 'Mi-ai trimis deja două invitații.', 'You already sent me two invitations.'],
    ['Radu', 'Atunci vino cu un prieten!', 'Then bring a friend!'],
  ], q: [
    ['When is the party?', ['Next Saturday', 'Last Saturday', 'Tonight']],
    ['What has Mara received?', ['Two invitations', 'An apology letter', 'A present']],
  ] }),

  U('Culture', 'Choose a show and discuss a book', `
    <h3>Which one?</h3>
    <p>Use <b>care</b> when the relative pronoun is the subject. For a direct object use <b>pe care</b> and a matching short pronoun, as in <b>filmul pe care l-am văzut</b>.</p>
    <h3>Time left</h3>
    <p><b>Mai sunt</b> with a plural can mean “there are still” or “there are left”. Ask <b>mai sunt locuri?</b> for seats.</p>`, [
    L('Shows', [
      ['teatru', 'theatre'],
      ['spectacol', 'show', 'performance'],
      ['scenă', 'stage', 'scene'],
      ['actor', 'actor'],
      ['loc', 'seat', 'place'],
      ['începe', 'starts'],
    ], [
      ['Mai sunt locuri la teatru?', 'Are there any seats left at the theatre?'],
      ['La ce oră începe spectacolul?', 'What time does the show start?', 'When does the performance begin?'],
      ['Actorul a intrat pe scenă.', 'The actor came on stage.', 'The actor went on stage.'],
      ['Filmul pe care l-am văzut era lung.', 'The film I saw was long.'],
      ['Aș vrea două locuri în față.', 'I would like two seats at the front.'],
    ]),
    L('Books', [
      ['roman', 'novel'],
      ['autor', 'author'],
      ['personaj', 'character (fiction)'],
      ['poveste', 'story'],
      ['final', 'ending'],
      ['recomand', 'I recommend'],
    ], [
      ['Îți recomand un roman scurt.', 'I recommend a short novel.', 'I am recommending a short novel to you.'],
      ['Cine este autorul cărții?', 'Who is the author of the book?', 'Who wrote the book?'],
      ['Personajul principal e medic.', 'The main character is a doctor.'],
      ['Povestea pe care am citit-o e adevărată.', 'The story I read is true.'],
      ['Nu-mi spune finalul!', 'Do not tell me the ending!', "Don't spoil the ending!"],
    ]),
    L('Art and music', [
      ['concert', 'concert'],
      ['pictură', 'painting (art)'],
      ['tablou', 'painting (picture)'],
      ['muzeu', 'museum'],
      ['expoziție', 'exhibition'],
      ['cânt', 'I sing', 'I play music'],
    ], [
      ['Am fost la un concert în aer liber.', 'I went to an open-air concert.', 'I went to an outdoor concert.'],
      ['Cânt la pian de doi ani.', 'I have been playing the piano for two years.'],
      ['Muzeul are o expoziție de pictură.', 'The museum has an exhibition of paintings.'],
      ['Cine a pictat tabloul acesta?', 'Who painted this picture?', 'Who painted this painting?'],
      ['Expoziția se închide duminică.', 'The exhibition closes on Sunday.'],
    ]),
  ], { title: 'Un loc liber', lines: [
    ['Ana', 'Mai ai biletul pentru concert?', 'Do you still have the concert ticket?'],
    ['Dan', 'Da, dar credeam că mergi la teatru.', 'Yes, but I thought you were going to the theatre.'],
    ['Ana', 'Spectacolul s-a amânat.', 'The show has been postponed.'],
    ['Dan', 'Atunci vino cu noi. Cântă sora mea.', 'Then come with us. My sister is performing.'],
    ['Ana', 'La pian?', 'On the piano?'],
    ['Dan', 'Nu, la vioară. Eu cânt la pian.', 'No, on the violin. I play the piano.'],
  ], q: [
    ['Why is Ana free?', ['The show was postponed', 'She sold her ticket', 'She missed a train']],
    ['Who plays piano?', ['Dan', "Dan's sister", 'Ana']],
  ] }),

  U('Community', 'Join local projects and discuss rules', `
    <h3>Impersonal se</h3>
    <p><b>Se poate</b> asks whether something is possible or allowed. <b>Nu se poate</b> is a common reply.</p>
    <h3>Everyone and nobody</h3>
    <p><b>Fiecare</b> takes a singular verb. <b>Nimeni</b> also takes a singular verb and requires <b>nu</b> in a full negative statement.</p>`, [
    L('Volunteers', [
      ['voluntar', 'volunteer'],
      ['ajut', 'I help'],
      ['donez', 'I donate'],
      ['asociație', 'association'],
      ['proiect', 'project'],
      ['fiecare', 'each', 'every'],
    ], [
      ['Lucrez ca voluntar la o asociație.', 'I work as a volunteer at an association.', 'I volunteer at an association.'],
      ['Cum pot să ajut?', 'How can I help?'],
      ['Donăm cărți pentru copii.', 'We donate books for children.', "We are donating children's books."],
      ['Fiecare are un rol în proiect.', 'Everyone has a role in the project.'],
      ['Căutăm voluntari pentru sâmbătă.', 'We are looking for volunteers for Saturday.'],
    ]),
    L('Neighbourhood', [
      ['cartier', 'neighbourhood'],
      ['primărie', 'town hall'],
      ['trotuar', 'pavement', 'sidewalk'],
      ['trecere', 'crossing'],
      ['pieton', 'pedestrian'],
      ['teren', 'field', 'plot'],
    ], [
      ['În cartierul nostru sunt două școli.', 'There are two schools in our neighbourhood.'],
      ['Am scris primăriei.', 'I wrote to the town hall.', 'I wrote to city hall.'],
      ['Nu e loc pe trotuar.', 'There is no room on the pavement.'],
      ['Avem nevoie de o trecere de pietoni.', 'We need a pedestrian crossing.', 'We need a crosswalk.'],
      ['Aici era un teren de fotbal.', 'There used to be a football pitch here.'],
    ]),
    L('Rules', [
      ['regulă', 'rule'],
      ['lege', 'law'],
      ['permis', 'allowed', 'permit'],
      ['interzis', 'forbidden', 'prohibited'],
      ['amendă', 'fine (penalty)'],
      ['nimeni', 'nobody', 'no one'],
    ], [
      ['Nimeni nu respectă regula.', 'Nobody follows the rule.', 'No one respects the rule.'],
      ['Ce spune legea?', 'What does the law say?'],
      ['Este permis accesul cu bicicleta?', 'Are bicycles allowed?', 'Is access by bicycle allowed?'],
      ['Parcarea e interzisă aici.', 'Parking is prohibited here.', 'Parking is not allowed here.'],
      ['A primit o amendă.', 'He got a fine.', 'She was fined.'],
    ]),
  ], { title: 'Grădina comună', lines: [
    ['Dan', 'Ce facem cu terenul din spatele școlii?', 'What shall we do with the plot behind the school?'],
    ['Ioana', 'Primăria ne lasă să facem o grădină.', 'The town hall will let us make a garden.'],
    ['Dan', 'Și cine se ocupă de ea vara?', 'And who will look after it in summer?'],
    ['Ioana', 'Fiecare familie vine câte o săptămână.', 'Each family comes for a week.'],
    ['Dan', 'Eu pot în iulie.', 'I can do July.'],
    ['Ioana', 'Perfect, în iulie nu avem încă voluntari.', 'Perfect, we have no volunteers for July yet.'],
  ], q: [
    ['What will go behind the school?', ['A garden', 'A car park', 'A road']],
    ['When can Dan help?', ['July', 'June', 'August']],
  ] }),

  U('Money', 'Talk about expenses and borrowing', `
    <h3>Someone else benefits</h3>
    <p>In <b>îți dau</b> the recipient is “you”. In the past the pronoun joins the auxiliary, as in <b>ți-am dat</b> (I gave you).</p>
    <h3>How much per period?</h3>
    <p>Use <b>pe</b> to give a rate, as in <b>pe zi</b> (per day). <b>În fiecare lună</b> stresses repetition each month.</p>`, [
    L('Saving', [
      ['economisesc', 'I save money'],
      ['buget', 'budget'],
      ['cheltuieli', 'expenses'],
      ['pun deoparte', 'I set aside'],
      ['lună', 'month', 'moon'],
      ['sumă', 'amount', 'sum'],
    ], [
      ['Economisesc pentru o bicicletă.', 'I am saving for a bike.'],
      ['Cât pui deoparte pe lună?', 'How much do you put aside per month?'],
      ['Avem un buget mic.', 'We have a small budget.'],
      ['Cheltuielile au crescut.', 'Expenses have increased.', 'Costs have gone up.'],
      ['Nu e o sumă mare.', 'It is not a large amount.'],
    ]),
    L('Income', [
      ['venit', 'income'],
      ['preț', 'price'],
      ['crește', 'rises', 'grows'],
      ['scade', 'falls', 'decreases'],
      ['factură', 'bill (invoice)'],
      ['câștig', 'I earn', 'I win'],
    ], [
      ['Prețul pâinii a crescut.', 'The price of bread has gone up.', 'The price of bread has risen.'],
      ['Venitul meu depinde de sezon.', 'My income depends on the season.'],
      ['Iarna scade cererea.', 'Demand falls in winter.'],
      ['Ai plătit factura la curent?', 'Did you pay the electricity bill?', 'Have you paid the electric bill?'],
      ['Câștig mai mult decât anul trecut.', 'I earn more than last year.'],
    ]),
    L('Borrowing', [
      ['împrumut', 'loan', 'I borrow', 'I lend'],
      ['datorie', 'debt', 'duty'],
      ['îți dau', 'I give you'],
      ['restitui', 'I pay back', 'I return'],
      ['până', 'until', 'by'],
      ['rată', 'instalment', 'rate'],
    ], [
      ['Îmi împrumuți zece lei?', 'Can you lend me ten lei?', 'Will you lend me ten lei?'],
      ['Îți dau banii înapoi mâine.', 'I will give you the money back tomorrow.', 'I will pay you back tomorrow.'],
      ['Ți-am restituit deja suma.', 'I have already paid you back the amount.'],
      ['Am o datorie de o sută de lei.', 'I owe a hundred lei.', 'I have a debt of one hundred lei.'],
      ['Plătesc ultima rată până vineri.', 'I will pay the last instalment by Friday.'],
    ]),
  ], { title: 'Puțin câte puțin', lines: [
    ['Ana', 'De unde ai avut bani pentru bicicletă?', 'Where did you get the money for the bike?'],
    ['Radu', 'Am pus deoparte cinci lei pe zi.', 'I saved five lei a day.'],
    ['Ana', 'Și cât a durat?', 'And how long did it take?'],
    ['Radu', 'Aproape un an.', 'Almost a year.'],
    ['Ana', 'Acum pentru ce economisești?', 'What are you saving for now?'],
    ['Radu', 'Pentru încă o bicicletă. Să mergem împreună!', 'For another bike. So we can ride together!'],
  ], q: [
    ['How often did Radu save?', ['Daily', 'Weekly', 'Monthly']],
    ['Why buy another bike?', ['To ride together', 'To sell it', 'To replace a broken one']],
  ] }),

  U('Dreams', 'Imagine a different life and make plans', `
    <h3>A wish</h3>
    <p>In <b>mi-ar plăcea să</b> the wish belongs to me. Change <b>mi</b> to <b>ți</b> to ask what someone else would like.</p>
    <h3>Possible futures</h3>
    <p>For a real possibility, use <b>dacă</b> and the present. <b>Dacă pot, vin</b> means “If I can, I will come”.</p>`, [
    L('Wishes', [
      ['vis', 'dream'],
      ['dorință', 'wish', 'desire'],
      ['mi-ar plăcea', 'I would like (it)'],
      ['sper', 'I hope'],
      ['visez', 'I dream'],
      ['lume', 'world', 'people'],
    ], [
      ['Visez să văd lumea.', 'I dream of seeing the world.'],
      ['Mi-ar plăcea să locuiesc la mare.', 'I would like to live by the sea.'],
      ['Care e visul tău?', 'What is your dream?'],
      ['Am o singură dorință.', 'I have just one wish.', 'I have only one wish.'],
      ['Sper să ne vedem curând.', 'I hope we meet soon.', 'I hope to see you soon.'],
    ]),
    L('What if?', [
      ['dacă', 'if'],
      ['aș putea', 'I could'],
      ['aș face', 'I would do', 'I would make'],
      ['aș merge', 'I would go'],
      ['oriunde', 'anywhere', 'wherever'],
      ['timp', 'time'],
    ], [
      ['Dacă aș putea, aș merge pe jos.', 'If I could I would walk.'],
      ['Ce ai face în locul meu?', 'What would you do in my place?', 'What would you do if you were me?'],
      ['Aș face un curs de pictură.', 'I would take a painting course.'],
      ['Aș merge oriunde cu tine.', 'I would go anywhere with you.'],
      ['Dacă aș avea timp, aș citi mai mult.', 'If I had time I would read more.'],
    ]),
    L('Plans', [
      ['plan', 'plan'],
      ['peste', 'in (time)', 'over'],
      ['curând', 'soon'],
      ['poate', 'maybe', 'perhaps'],
      ['hotărăsc', 'I decide'],
      ['încerc', 'I try'],
    ], [
      ['Ce planuri ai pentru vară?', 'What plans do you have for the summer?', 'What are your summer plans?'],
      ['Peste un an termin facultatea.', 'I graduate in a year.', 'I will finish university in a year.'],
      ['Poate ne vedem curând.', 'Maybe we will see each other soon.'],
      ['Mâine hotărăsc dacă plec.', 'Tomorrow I will decide whether to leave.'],
      ['Dacă nu reușesc, încerc din nou.', 'If I do not succeed I will try again.'],
    ]),
  ], { title: 'Pe o insulă', lines: [
    ['Mara', 'Dacă ai putea pleca oriunde, unde ai merge?', 'If you could go anywhere, where would you go?'],
    ['Dan', 'Pe o insulă fără internet.', 'To an island without internet.'],
    ['Mara', 'Și ce ai lua cu tine?', 'And what would you take with you?'],
    ['Dan', 'Cărți, un caiet și un creion.', 'Books, a notebook and a pencil.'],
    ['Mara', 'Ca să scrii un roman?', 'To write a novel?'],
    ['Dan', 'Nu, ca să desenez o hartă a insulei.', 'No, to draw a map of the island.'],
  ], q: [
    ['What would the island lack?', ['Internet', 'Trees', 'People']],
    ['What does Dan want to draw?', ['A map', 'A portrait', 'A boat']],
  ] }),

  U('Telling stories', 'Tell a story in the right order', `
    <h3>A scene and an interruption</h3>
    <p>Set up the scene with the imperfect in <b>mergeam</b>. Switch to <b>am auzit</b> for a sound that interrupted the walk.</p>
    <h3>Reporting words</h3>
    <p>Use <b>că</b> for a statement and <b>dacă</b> for a yes or no question. <b>M-a întrebat dacă vin</b> means “She asked me if I was coming”.</p>`, [
    L('Accidents', [
      ['accident', 'accident'],
      ['cădeam', 'I was falling'],
      ['am căzut', 'I fell'],
      ['deodată', 'suddenly'],
      ['în timp ce', 'while'],
      ['alunec', 'I slip'],
    ], [
      ['În timp ce mergeam, am văzut un accident.', 'While I was walking I saw an accident.'],
      ['Deodată am auzit un zgomot.', 'Suddenly I heard a noise.'],
      ['Am alunecat pe gheață.', 'I slipped on the ice.'],
      ['Am căzut de pe bicicletă.', 'I fell off my bike.'],
      ['În vis cădeam fără să mă opresc.', 'In my dream I kept falling.'],
    ]),
    L('Surprises', [
      ['surpriză', 'surprise'],
      ['din fericire', 'fortunately'],
      ['tocmai', 'just (time)'],
      ['apare', 'appears'],
      ['descopăr', 'I discover'],
      ['ascuns', 'hidden'],
    ], [
      ['Ce surpriză să te văd aici!', 'What a surprise to see you here!'],
      ['Din fericire nu era nimeni acolo.', 'Luckily nobody was there.', 'Fortunately there was no one there.'],
      ['Tocmai plecam când ai sunat.', 'I was just leaving when you called.'],
      ['Deodată a apărut o pisică.', 'Suddenly a cat appeared.'],
      ['Am descoperit un mesaj ascuns.', 'I discovered a hidden message.', 'I found a hidden message.'],
    ]),
    L('Reported speech', [
      ['spun', 'I say', 'I tell'],
      ['întreb', 'I ask'],
      ['povestesc', 'I tell a story'],
      ['explic', 'I explain'],
      ['aud', 'I hear'],
      ['adevărat', 'true', 'real'],
    ], [
      ['Mi-a spus că vine mâine.', 'He told me he is coming tomorrow.', 'She told me she would come tomorrow.'],
      ['M-a întrebat dacă am timp.', 'She asked me if I had time.', 'He asked me whether I had time.'],
      ['Îți povestesc totul mai târziu.', 'I will tell you everything later.'],
      ['Poți să-mi explici ce s-a întâmplat?', 'Can you explain what happened to me?', 'Can you explain to me what happened?'],
      ['E adevărat ce am auzit?', 'Is what I heard true?'],
    ]),
  ], { title: 'Zgomotul', lines: [
    ['Ion', 'Am auzit că ai avut un accident.', 'I heard you had an accident.'],
    ['Ana', 'Am căzut cu bicicleta în fața casei.', 'I fell off my bike in front of the house.'],
    ['Ion', 'Și cine te-a ajutat?', 'And who helped you?'],
    ['Ana', 'Vecinul. Tocmai ieșea din casă.', 'The neighbour. He was just leaving home.'],
    ['Ion', 'El mi-a spus că ai ajuns la spital.', 'He told me you ended up in hospital.'],
    ['Ana', 'Da, lucrez acolo. Am ajuns la timp!', 'Yes, I work there. I arrived on time!'],
  ], q: [
    ['Who helped Ana?', ['The neighbour', 'Ion', 'A doctor']],
    ['Why did she go to hospital?', ['For work', 'To visit Ion', 'For an operation']],
  ] }),

  U('Advice', 'Make a suggestion and weigh options', `
    <h3>Gentle advice</h3>
    <p><b>Ar trebui să</b> suggests what someone should do. <b>În locul tău</b> introduces what you would do in their shoes.</p>
    <h3>Negative commands</h3>
    <p>For one friend use <b>nu</b> with the short infinitive. Compare <b>fă</b> (do) and <b>nu face</b> (do not do).</p>`, [
    L('Suggestions', [
      ['sfat', 'advice'],
      ['ar trebui', 'should'],
      ['în locul tău', 'in your shoes'],
      ['mai bine', 'better', 'rather'],
      ['cer', 'I ask for'],
      ['ascultă', 'listen (command)'],
    ], [
      ['Pot să-ți cer un sfat?', 'Can I ask you for advice?', 'May I ask your advice?'],
      ['Ar trebui să iei o pauză.', 'You should take a break.'],
      ['În locul tău, aș mai aștepta.', 'If I were you I would wait a little longer.'],
      ['Mai bine plecăm acum.', 'We had better leave now.', 'It would be better to leave now.'],
      ['Ascultă ce spune!', 'Listen to what he says!', 'Listen to what she says!'],
    ]),
    L('Under pressure', [
      ['stres', 'stress'],
      ['grijă', 'worry', 'care'],
      ['mă grăbesc', 'I hurry'],
      ['greu', 'hard', 'heavy'],
      ['ușor', 'easy', 'light'],
      ['respir', 'I breathe'],
    ], [
      ['Lucrez mai greu când mă grăbesc.', 'I find it harder to work when I am in a hurry.'],
      ['Nu-ți face griji!', 'Do not worry!', '~Nu îți face griji!'],
      ['E mai ușor în doi.', 'It is easier together.', 'It is easier with two people.'],
      ['Am nevoie de o zi fără stres.', 'I need a day without stress.'],
      ['Ies puțin să respir aer curat.', 'I am going out for some fresh air.'],
    ]),
    L('Choices', [
      ['soluție', 'solution'],
      ['opțiune', 'option'],
      ['merită', 'is worth it'],
      ['evit', 'I avoid'],
      ['înainte de', 'before (noun)'],
      ['în loc de', 'instead of'],
    ], [
      ['Există și altă soluție?', 'Is there another solution?', 'Is there any other solution?'],
      ['A doua opțiune pare mai bună.', 'The second option seems better.'],
      ['Merită să încercăm.', 'It is worth trying.', 'It is worth a try.'],
      ['Evit centrul înainte de prânz.', 'I avoid the centre before lunch.'],
      ['Ia trenul în loc de autobuz.', 'Take the train instead of the bus.'],
    ]),
  ], { title: 'Prea multe cărți', lines: [
    ['Mara', 'Mâine am examen și încă citesc.', 'I have an exam tomorrow and I am still reading.'],
    ['Ion', 'În locul tău, aș închide cartea.', 'If I were you I would close the book.'],
    ['Mara', 'Dar mai am două capitole.', 'But I have two chapters left.'],
    ['Ion', 'La ce oră e examenul?', 'What time is the exam?'],
    ['Mara', 'La două după-amiază.', 'At two in the afternoon.'],
    ['Ion', 'Atunci mai ai o dimineață întreagă!', 'Then you still have a whole morning!'],
  ], q: [
    ['What is left to read?', ['Two chapters', 'Two books', 'One page']],
    ['What does Ion point out?', ['There is time tomorrow', 'The exam is early', 'The book is short']],
  ] }),
);

Object.assign(C.gloss, {
  'chiria': 'the rent', 'închiria': 'rent', 'camere': 'rooms', 'proprietarul': 'the owner',
  'locuiește': 'lives', 'parter': 'ground floor', 'semnat': 'signed', 'contractul': 'the contract',
  'stai': 'you stay', 'robinetul': 'the tap', 'spart': 'burst/broken', 'chemat': 'called',
  'peretele': 'the wall', 'ud': 'wet', 'cine': 'who', 'ajută': 'helps',
  'împachetat': 'packed/to pack', 'câteva': 'a few', 'cărți': 'books', 'cutiile': 'the boxes',
  'păstra': 'keep', 'mobila': 'the furniture', 'veche': 'old', 'ajuta': 'help',
  'vecinul': 'the neighbour', 'îl': 'him/it', 'cunosc': 'I know', 'luat': 'taken',
  'examenul': 'the exam', 'temele': 'the homework', 'înscriu': 'enrol', 'cursul': 'the course',
  'începători': 'beginners', 'taxa': 'the fee', 'include': 'includes', 'cărțile': 'the books',
  'găsesc': 'I find', 'orarul': 'the timetable', 'cuvântul': 'the word', 'să-l': 'to him/it (subjunctive)',
  'țin': 'I hold', 'minte': 'mind/remember', 'singur': 'alone', 'greșelile': 'the mistakes',
  'pronunția': 'the pronunciation', 'scrie': 'writes', 'acesta': 'this one', 'înseamnă': 'means',
  'această': 'this', 'bonul': 'the receipt', 'schimbat-o': 'exchanged it', 'una': 'one',
  'mărimea': 'the size', 'potrivită': 'suitable', 'banii': 'the money', 'depune': 'submit',
  'telefonul': 'the phone', 'ați': 'you (past/would)', 'putea': 'could', 'rezolvați': 'you solve',
  'problema': 'the problem', 'comanda': 'the order', 'livrarea': 'the delivery', 'gratuită': 'free of charge',
  'curierul': 'the courier', 'greșit': 'mistaken', 'adresa': 'the address', 'trimis': 'sent',
  'petrecerea': 'the party', 'hai': "come on/let's", 'cina': 'the dinner', 'câțiva': 'a few',
  'oaspeți': 'guests', 'ne': 'us/ourselves', 'vedem': 'we see', 'întârziat': 'late',
  'vina': 'the fault', 'poți': 'you can', 'ierți': 'you forgive', 'împăcăm': 'make up',
  'vedere': 'sight/view', 'ea': 'she/her', 'soțul': 'the husband', 'gătește': 'cooks',
  'cunoscut-o': 'met her', 'soția': 'the wife', 'formează': 'form(s)', 'locuri': 'places/seats',
  'spectacolul': 'the show', 'actorul': 'the actor', 'intrat': 'entered', 'l-am': 'I/we (past) him/it',
  'era': 'was', 'lung': 'long', 'față': 'front/face', 'scurt': 'short',
  'autorul': 'the author', 'cărții': 'of the book', 'personajul': 'the character', 'principal': 'main',
  'povestea': 'the story', 'citit-o': 'read it', 'adevărată': 'true', 'nu-mi': 'do not (to me)',
  'spune': 'say/tell', 'finalul': 'the ending', 'pian': 'piano', 'muzeul': 'the museum',
  'pictat': 'painted', 'tabloul': 'the painting', 'expoziția': 'the exhibition', 'închide': 'close(s)',
  'donăm': 'we donate', 'căutăm': 'we seek', 'voluntari': 'volunteers', 'cartierul': 'the neighbourhood',
  'nostru': 'our', 'școli': 'schools', 'scris': 'written', 'primăriei': 'to the town hall',
  'pietoni': 'pedestrians', 'respectă': 'respects', 'regula': 'the rule', 'legea': 'the law',
  'accesul': 'the access', 'parcarea': 'parking', 'interzisă': 'forbidden', 'pui': 'you put',
  'deoparte': 'aside', 'cheltuielile': 'the expenses', 'au': 'they have', 'crescut': 'increased/grown',
  'prețul': 'the price', 'pâinii': 'of bread', 'venitul': 'the income', 'depinde': 'depends',
  'sezon': 'season', 'cererea': 'the demand/request', 'plătit': 'paid', 'factura': 'the bill',
  'curent': 'electricity', 'anul': 'the year', 'împrumuți': 'you lend', 'dau': 'I give',
  'ți-am': 'I/we (past) to you', 'restituit': 'repaid', 'deja': 'already', 'suma': 'the amount',
  'ultima': 'last', 'lumea': 'the world/people', 'mi-ar': 'to me would', 'plăcea': 'please',
  'visul': 'the dream', 'tău': 'your', 'singură': 'single/alone', 'face': 'does/makes',
  'locul': 'the place', 'citi': 'read', 'planuri': 'plans', 'facultatea': 'the university',
  'nou': 'new', 'mergeam': 'I/we were going', 'auzit': 'heard', 'zgomot': 'noise',
  'alunecat': 'slipped', 'căzut': 'fallen', 'opresc': 'I stop', 'plecam': 'I/we were leaving',
  'sunat': 'called', 'apărut': 'appeared', 'descoperit': 'discovered', 'mi-a': 'to me (past)',
  'spus': 'said/told', 'vine': 'comes', 'm-a': 'me (past)', 'întrebat': 'asked',
  'totul': 'everything', 'să-mi': 'to me (subjunctive)', 'explici': 'you explain', 'întâmplat': 'happened',
  'să-ți': 'to you (subjunctive)', 'ar': 'would', 'trebui': 'ought to', 'iei': 'you take',
  'aștepta': 'wait', 'plecăm': 'we leave', 'grăbesc': 'I hurry', 'nu-ți': 'do not (to you)',
  'griji': 'worries', 'ies': 'I go out', 'există': 'there is/exists', 'altă': 'another',
  'doua': 'second', 'încercăm': 'we try', 'ia': 'take',
});
})();
