// OpenFluent: Croatian course, part 3 (CEFR B1). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as hr.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.hr;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>Rent and rent out</h3>
    <p><b>unajmiti</b> = to rent (as a tenant), <b>iznajmiti</b> = to rent out (as an owner). <b>stanarina</b> is the monthly rent, <b>režije</b> the bills for water, power and heating.</p>
    <h3>Which: koji</h3>
    <p><b>koji, koja, koje</b> joins two ideas and takes the case of its own clause: <b>Stan koji smo unajmili je mali.</b> <b>Susjeda o kojoj sam ti pričao …</b></p>
    <h3>Moving</h3>
    <p><b>seliti se</b> = to move, <b>useliti se</b> = to move in, <b>iseliti se</b> = to move out. All are reflexive: <b>Uselili smo se u ožujku.</b></p>`, [
    L('Renting', [
      ['stanarina', 'rent (monthly payment)', 'rent'],
      ['unajmiti', 'to rent (as a tenant)', 'to rent', 'to hire'],
      ['iznajmiti', 'to rent out / to let', 'to rent out', 'to let'],
      ['stanodavac', 'landlord'],
      ['namješten', 'furnished'],
      ['režije', 'bills / utilities', 'bills', 'utilities', 'utility bills'],
    ], [
      ['Unajmili smo mali stan blizu fakulteta.', 'We rented a small flat near the university.', 'We have rented a small apartment near the faculty.', 'We rented a small apartment near the university.', 'We have rented a small flat near the university.'],
      ['Stanarina je šesto eura mjesečno.', 'The rent is six hundred euros a month.', 'The rent is six hundred euros per month.'],
      ['Jesu li režije uključene?', 'Are the bills included?', 'Are utilities included?', 'Are the utility bills included?'],
      ['Stan je namješten i ima balkon.', 'The flat is furnished and has a balcony.', 'The apartment is furnished and has a balcony.'],
      ['Stanodavac živi na katu iznad nas.', 'The landlord lives on the floor above us.', 'The landlord lives upstairs from us.'],
      ['Ljeti iznajmljujemo sobe turistima.', 'In summer we rent out rooms to tourists.', 'In summer we let rooms to tourists.', 'We rent rooms out to tourists in summer.'],
    ]),
    L('Problems at home', [
      ['curiti', 'to leak / to drip', 'to leak', 'to drip'],
      ['grijanje', 'heating'],
      ['vlaga', 'damp / humidity', 'damp', 'humidity', 'moisture'],
      ['buka', 'noise'],
      ['susjeda', 'neighbour (woman)', 'neighbour', 'neighbor'],
      ['žaliti se', 'to complain'],
    ], [
      ['Krov curi kad pada kiša.', 'The roof leaks when it rains.'],
      ['Grijanje ne radi od jučer.', 'The heating has not been working since yesterday.', 'The heating has been off since yesterday.', 'The heating has not worked since yesterday.'],
      ['U kupaonici ima vlage.', 'There is damp in the bathroom.', 'The bathroom is damp.'],
      ['Ne mogu spavati od buke.', 'I cannot sleep because of the noise.', 'I cannot sleep for the noise.'],
      ['Susjeda se opet žalila na našeg psa.', 'The neighbour complained about our dog again.', 'Our neighbour has complained about our dog again.', 'The neighbour has complained about our dog again.'],
      ['Kome se trebam žaliti?', 'Who should I complain to?', 'To whom should I complain?', 'Who do I complain to?'],
    ]),
    L('Moving', [
      ['selidba', 'move (house) / removal', 'move', 'removal', 'moving'],
      ['kutija', 'box'],
      ['spakirati', 'to pack'],
      ['namještaj', 'furniture'],
      ['useliti se', 'to move in'],
      ['iseliti se', 'to move out'],
    ], [
      ['Selidba je u subotu.', 'The move is on Saturday.', 'We are moving on Saturday.'],
      ['Trebamo još kutija.', 'We need more boxes.', 'We need some more boxes.'],
      ['Jesi li već spakirao knjige?', 'Have you packed the books yet?', 'Have you already packed the books?', '~Jesi li već spakirala knjige?'],
      ['Stari namještaj ćemo prodati.', 'We will sell the old furniture.', 'We are going to sell the old furniture.', '~Prodat ćemo stari namještaj.'],
      ['Uselili smo se prošli mjesec.', 'We moved in last month.'],
      ['Moramo se iseliti do kraja mjeseca.', 'We have to move out by the end of the month.', 'We must move out by the end of the month.'],
    ]),
  ], { title: 'Novi stan', lines: [
    ['Agentica', 'Ovo je dnevni boravak. Pogledajte kako je svijetao!', 'This is the living room. Look how bright it is!'],
    ['Luka', 'Lijep je. A kolika je stanarina?', 'It is nice. And how much is the rent?'],
    ['Agentica', 'Sedamsto eura, plus režije.', 'Seven hundred euros, plus bills.'],
    ['Luka', 'To je puno. Je li barem namješten?', 'That is a lot. Is it at least furnished?'],
    ['Agentica', 'Nije, ali ima pogled na cijeli grad.', 'No, but it has a view of the whole city.'],
    ['Luka', 'Pogled ne mogu jesti. Hvala, razmislit ću.', 'I cannot eat a view. Thanks, I will think about it.'],
  ], q: [['How much is the rent?', ['Seven hundred euros plus bills', 'Six hundred euros', 'Seven hundred euros with bills included']], ['Is the flat furnished?', ['No', 'Yes', 'Only the kitchen']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>Learn, study, teach</h3>
    <p><b>učiti</b> = to learn or study (in general), <b>naučiti</b> = to learn something to the end, <b>studirati</b> = to study at university, <b>predavati</b> = to teach a subject.</p>
    <h3>Exams</h3>
    <p><b>položiti ispit</b> = to pass an exam, <b>pasti (na) ispit(u)</b> = to fail it. Croatian marks go from <b>1</b> (nedovoljan, fail) to <b>5</b> (odličan, excellent).</p>
    <h3>Languages after na</h3>
    <p><b>na hrvatskom, na engleskom</b> = in Croatian, in English. A course of a language takes the genitive: <b>tečaj talijanskog</b>.</p>`, [
    L('Studying', [
      ['ispit', 'exam'],
      ['položiti', 'to pass (an exam) / to lay', 'to pass', 'to lay'],
      ['pasti', 'to fall / to fail', 'to fall', 'to fail'],
      ['ocjena', 'mark / grade', 'mark', 'grade'],
      ['fakultet', 'faculty / university', 'faculty', 'university', 'college'],
      ['studirati', 'to study (at university)', 'to study'],
    ], [
      ['Sutra imam ispit iz matematike.', 'I have a maths exam tomorrow.', 'Tomorrow I have a math exam.', 'I have a mathematics exam tomorrow.', 'I have a math exam tomorrow.'],
      ['Položila sam sve ispite!', 'I passed all my exams!', 'I have passed all my exams!', 'I passed all the exams!', '~Položio sam sve ispite!'],
      ['Pao je na vozačkom ispitu.', 'He failed his driving test.', 'He failed the driving test.'],
      ['Dobio je odličnu ocjenu.', 'He got an excellent mark.', 'He got an excellent grade.'],
      ['Studiram pravo u Zagrebu.', 'I study law in Zagreb.', 'I am studying law in Zagreb.'],
      ['Koji si fakultet završio?', 'Which faculty did you graduate from?', 'What did you study at university?', 'Which university did you graduate from?', '~Koji si fakultet završila?'],
    ]),
    L('Courses', [
      ['tečaj', 'course / exchange rate', 'course', 'exchange rate'],
      ['upisati se', 'to enrol / to sign up', 'to enrol', 'to enroll', 'to sign up', 'to register'],
      ['predavanje', 'lecture'],
      ['razred', 'class / grade (year)', 'class', 'grade', 'form'],
      ['domaća zadaća', 'homework'],
      ['napredovati', 'to make progress / to advance', 'to make progress', 'to progress', 'to advance'],
    ], [
      ['Upisala sam se na tečaj talijanskog.', 'I have signed up for an Italian course.', 'I enrolled in an Italian course.', 'I signed up for an Italian course.', '~Upisao sam se na tečaj talijanskog.'],
      ['Predavanje počinje u devet.', 'The lecture starts at nine.', 'The lecture begins at nine.'],
      ['U mom razredu ima dvadeset učenika.', 'There are twenty pupils in my class.', 'My class has twenty pupils.', 'There are twenty students in my class.'],
      ['Jesi li napisao domaću zadaću?', 'Have you done your homework?', 'Did you do your homework?', 'Have you written your homework?', '~Jesi li napisala domaću zadaću?'],
      ['Brzo napreduješ!', 'You are making quick progress!', 'You are making fast progress!', 'You are progressing quickly!'],
      ['Tečaj traje tri mjeseca.', 'The course lasts three months.', 'The course takes three months.'],
    ]),
    L('Learning a language', [
      ['rječnik', 'dictionary'],
      ['izgovor', 'pronunciation'],
      ['gramatika', 'grammar'],
      ['pogreška', 'mistake / error', 'mistake', 'error'],
      ['ponoviti', 'to repeat / to revise', 'to repeat', 'to revise', 'to review'],
      ['tečno', 'fluently'],
    ], [
      ['Možete li ponoviti, molim vas?', 'Could you repeat that, please?', 'Can you repeat that, please?', 'Can you say that again, please?'],
      ['Ne znam ovu riječ, moram je pogledati u rječniku.', 'I do not know this word, I have to look it up in the dictionary.', 'I do not know this word, I need to look it up in a dictionary.'],
      ['Izgovor je težak, ali gramatika je još teža.', 'The pronunciation is hard, but the grammar is even harder.', 'Pronunciation is difficult, but grammar is even more difficult.', 'Pronunciation is hard, but grammar is even harder.'],
      ['Svi rade pogreške.', 'Everyone makes mistakes.', 'Everybody makes mistakes.'],
      ['Želim tečno govoriti hrvatski.', 'I want to speak Croatian fluently.', 'I want to speak fluent Croatian.'],
      ['Kako se to kaže na hrvatskom?', 'How do you say that in Croatian?', 'How is that said in Croatian?'],
    ]),
  ], { title: 'Prvi sat', lines: [
    ['Profesorica', 'Dobro došli na tečaj hrvatskog! Tko se želi predstaviti?', 'Welcome to the Croatian course! Who wants to introduce themselves?'],
    ['Sarah', 'Ja. Zovem se Sarah i dolazim iz Kanade.', 'Me. My name is Sarah and I come from Canada.'],
    ['Profesorica', 'Odlično. Zašto učite hrvatski?', 'Excellent. Why are you learning Croatian?'],
    ['Sarah', 'Moj djed je bio iz Dalmacije. Želim razgovarati s rodbinom.', 'My grandfather was from Dalmatia. I want to talk to my relatives.'],
    ['Profesorica', 'Prekrasan razlog. Je li vam gramatika teška?', 'A wonderful reason. Do you find the grammar hard?'],
    ['Sarah', 'Jako! Sedam padeža je previše.', 'Very! Seven cases is too many.'],
  ], q: [['Where is Sarah from?', ['Canada', 'Dalmatia', 'Ireland']], ['Why is she learning Croatian?', ['To talk to her relatives', 'For work', 'For an exam']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>Complaining politely</h3>
    <p><b>Htio bih se požaliti na …</b> (man) / <b>Htjela bih se požaliti na …</b> (woman) = I would like to complain about … <b>na</b> takes the accusative here: <b>na uslugu, na buku</b>.</p>
    <h3>Satisfied with</h3>
    <p><b>zadovoljan</b> + instrumental: <b>Nisam zadovoljan uslugom.</b> = I am not satisfied with the service.</p>
    <h3>Not yet</h3>
    <p><b>još nije</b> + past = not yet: <b>Paket još nije stigao.</b> <b>već</b> = already: <b>Već sam platio.</b></p>`, [
    L('Returning things', [
      ['vratiti', 'to return / to give back', 'to return', 'to give back', 'to bring back'],
      ['zamijeniti', 'to exchange / to replace', 'to exchange', 'to replace', 'to swap'],
      ['jamstvo', 'guarantee / warranty', 'guarantee', 'warranty'],
      ['oštećen', 'damaged'],
      ['blagajna', 'till / checkout / box office', 'till', 'checkout', 'cash desk', 'box office'],
      ['povrat novca', 'refund', 'money back'],
    ], [
      ['Želim vratiti ove cipele.', 'I want to return these shoes.', 'I would like to return these shoes.'],
      ['Mogu li ih zamijeniti za veći broj?', 'Can I exchange them for a bigger size?', 'Can I change them for a bigger size?', 'Could I exchange them for a larger size?'],
      ['Uređaj ima jamstvo dvije godine.', 'The device has a two-year guarantee.', 'The device has a two-year warranty.', 'The device comes with a two-year warranty.'],
      ['Kutija je stigla oštećena.', 'The box arrived damaged.', 'The box was damaged when it arrived.'],
      ['Povrat novca dobit ćete za pet dana.', 'You will get a refund in five days.', 'You will get your money back in five days.', 'You will receive the refund within five days.'],
      ['Platite na blagajni, molim.', 'Pay at the till, please.', 'Please pay at the checkout.', 'Pay at the checkout, please.'],
    ]),
    L('Making a complaint', [
      ['žalba', 'complaint / appeal', 'complaint', 'appeal'],
      ['zadovoljan', 'satisfied / pleased', 'satisfied', 'pleased', 'happy'],
      ['usluga', 'service / favour', 'service', 'favour', 'favor'],
      ['ispričati se', 'to apologise', 'to apologize'],
      ['krivo', 'wrongly / wrong', 'wrongly', 'wrong', 'incorrectly'],
      ['odgovoran', 'responsible / in charge', 'responsible', 'in charge'],
    ], [
      ['Nisam zadovoljan uslugom.', 'I am not satisfied with the service.', 'I am not happy with the service.', '~Nisam zadovoljna uslugom.'],
      ['Želim razgovarati s odgovornom osobom.', 'I want to speak to the person in charge.', 'I would like to speak to the person responsible.', 'I want to talk to the person in charge.'],
      ['Dobili smo krivu narudžbu.', 'We got the wrong order.', 'We received the wrong order.'],
      ['Uprava se ispričala zbog kašnjenja.', 'The management apologised for the delay.', 'The management apologized for the delay.'],
      ['Napisao sam žalbu.', 'I wrote a complaint.', 'I have written a complaint.', '~Napisala sam žalbu.'],
      ['To vam je krivo naplaćeno.', 'You were charged for that wrongly.', 'That was charged to you by mistake.', 'You were charged incorrectly for that.'],
    ]),
    L('Shopping online', [
      ['naručiti', 'to order'],
      ['narudžba', 'order'],
      ['dostava', 'delivery / shipping', 'delivery', 'shipping'],
      ['košarica', 'basket / shopping cart', 'basket', 'shopping cart', 'cart'],
      ['stići', 'to arrive / to make it (in time)', 'to arrive', 'to make it', 'to get there'],
      ['besplatan', 'free (of charge)', 'free'],
    ], [
      ['Naručila sam haljinu preko interneta.', 'I ordered a dress online.', 'I ordered a dress on the internet.', 'I have ordered a dress online.', '~Naručio sam haljinu preko interneta.'],
      ['Dostava je besplatna za narudžbe iznad pedeset eura.', 'Delivery is free for orders over fifty euros.', 'Shipping is free for orders over fifty euros.', 'Delivery is free on orders over fifty euros.'],
      ['Paket još nije stigao.', 'The parcel has not arrived yet.', 'The package has not arrived yet.', 'The parcel still has not arrived.'],
      ['Stavio sam knjigu u košaricu.', 'I put the book in the basket.', 'I put the book in the cart.', 'I have put the book in the basket.', '~Stavila sam knjigu u košaricu.'],
      ['Gdje mogu pratiti narudžbu?', 'Where can I track my order?', 'Where can I track the order?'],
      ['Kad stigneš, javi mi.', 'When you arrive, let me know.', 'Let me know when you arrive.', 'Let me know when you get there.'],
    ]),
  ], { title: 'Kriva veličina', lines: [
    ['Kupac', 'Dobar dan. Naručio sam jaknu, ali stigla je kriva veličina.', 'Good afternoon. I ordered a jacket, but the wrong size arrived.'],
    ['Službenica', 'Žao mi je. Koju ste veličinu naručili?', 'I am sorry. Which size did you order?'],
    ['Kupac', 'L, a stigla je S. I boja je kriva.', 'L, and S arrived. And the colour is wrong too.'],
    ['Službenica', 'Ispričavamo se. Možemo je zamijeniti ili vam vratiti novac.', 'We apologise. We can exchange it or give you your money back.'],
    ['Kupac', 'Radije bih povrat novca.', 'I would rather have a refund.'],
    ['Službenica', 'Naravno. Novac će biti na vašem računu za pet dana.', 'Of course. The money will be in your account within five days.'],
  ], q: [['What was wrong with the jacket?', ['The size and the colour', 'Only the colour', 'It was damaged']], ['What does the customer choose?', ['A refund', 'An exchange', 'A discount']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Inviting</h3>
    <p><b>pozvati na</b> + accusative: <b>Pozivam te na rođendan / na večeru / na kavu.</b> Accepting: <b>Rado!</b> (gladly). Declining: <b>Nažalost, ne mogu.</b></p>
    <h3>Each other</h3>
    <p><b>se</b> also means “each other”: <b>Volimo se.</b> = We love each other. <b>Svađaju se.</b> = They argue (with each other).</p>
    <h3>Getting married</h3>
    <p>A woman <b>se uda</b> (za + accusative), a man <b>se oženi</b> (+ instrumental); a couple <b>se vjenča</b>: <b>Ana se udala za Marka.</b> <b>Marko se oženio Anom.</b></p>`, [
    L('Invitations', [
      ['pozvati', 'to invite / to call', 'to invite', 'to call'],
      ['pozivnica', 'invitation (card)', 'invitation'],
      ['proslava', 'celebration / party', 'celebration', 'party'],
      ['slaviti', 'to celebrate'],
      ['doći', 'to come'],
      ['zabava', 'party / fun', 'party', 'fun', 'entertainment'],
    ], [
      ['Pozivam te na rođendan u subotu.', 'I am inviting you to my birthday party on Saturday.', 'I invite you to my birthday on Saturday.', 'You are invited to my birthday on Saturday.', 'I am inviting you to my birthday on Saturday.'],
      ['Hvala na pozivnici, sigurno ću doći.', 'Thanks for the invitation, I will definitely come.', 'Thank you for the invitation, I will certainly come.', 'Thanks for the invitation, I will come for sure.'],
      ['Gdje ćete slaviti Novu godinu?', 'Where will you celebrate New Year?', "Where are you celebrating New Year's Eve?", 'Where will you celebrate the New Year?', 'Where are you going to celebrate New Year?'],
      ['Proslava je u restoranu.', 'The celebration is at a restaurant.', 'The party is at a restaurant.', 'The celebration is in a restaurant.'],
      ['Možeš li doći malo ranije?', 'Can you come a bit earlier?', 'Could you come a little earlier?'],
      ['Zabava je bila odlična!', 'The party was great!', 'The party was excellent!'],
    ]),
    L('Arguments and apologies', [
      ['svađa', 'argument / quarrel', 'argument', 'quarrel', 'fight'],
      ['svađati se', 'to argue / to quarrel', 'to argue', 'to quarrel', 'to fight'],
      ['oprostiti', 'to forgive / to excuse', 'to forgive', 'to excuse'],
      ['krivnja', 'fault / guilt / blame', 'fault', 'guilt', 'blame'],
      ['pomiriti se', 'to make up / to reconcile', 'to make up', 'to reconcile', 'to make peace'],
      ['uvrijediti', 'to offend / to insult', 'to offend', 'to insult', 'to hurt'],
    ], [
      ['Opet su se svađali cijelu noć.', 'They argued all night again.', 'They were arguing all night again.', 'Again they argued all night.'],
      ['Oprosti mi, nisam to htio reći.', 'Forgive me, I did not mean to say that.', 'Sorry, I did not mean to say that.', '~Oprosti mi, nisam to htjela reći.'],
      ['To nije bila tvoja krivnja.', 'It was not your fault.', 'That was not your fault.'],
      ['Brzo smo se pomirili.', 'We made up quickly.', 'We quickly made up.'],
      ['Nisam te htjela uvrijediti.', 'I did not want to offend you.', 'I did not mean to offend you.', '~Nisam te htio uvrijediti.'],
      ['Svađa je počela zbog novca.', 'The argument started because of money.', 'The quarrel began over money.', 'The argument started over money.'],
    ]),
    L('Love', [
      ['ljubav', 'love'],
      ['voljeti', 'to love / to like', 'to love', 'to like'],
      ['zaljubiti se', 'to fall in love'],
      ['dečko', 'boyfriend / guy', 'boyfriend', 'guy', 'lad'],
      ['djevojka', 'girlfriend / girl / young woman', 'girlfriend', 'girl', 'young woman'],
      ['udati se', 'to get married (of a woman)', 'to get married', 'to marry'],
      ['oženiti se', 'to get married (of a man)', 'to get married', 'to marry'],
    ], [
      ['Zaljubio sam se u nju na prvi pogled.', 'I fell in love with her at first sight.', 'I fell for her at first sight.', '~Zaljubila sam se u njega na prvi pogled.'],
      ['Ovo je moj dečko, Ivan.', 'This is my boyfriend, Ivan.'],
      ['Njegova djevojka je iz Slovenije.', 'His girlfriend is from Slovenia.'],
      ['Udala se prošlog ljeta.', 'She got married last summer.'],
      ['Volim te.', 'I love you.'],
      ['Ljubav nije uvijek jednostavna.', 'Love is not always simple.', 'Love is not always easy.'],
    ]),
  ], { title: 'Pomirenje', lines: [
    ['Ana', 'Marko, moramo razgovarati o jučer.', 'Marko, we need to talk about yesterday.'],
    ['Marko', 'Znam. Žao mi je, bio sam nepristojan.', 'I know. I am sorry, I was rude.'],
    ['Ana', 'I ja sam rekla neke ružne stvari.', 'I said some nasty things too.'],
    ['Marko', 'Oprosti mi. Hoćeš li večeras na večeru sa mnom?', 'Forgive me. Will you come to dinner with me tonight?'],
    ['Ana', 'Hoću, ali ti plaćaš!', 'I will, but you are paying!'],
    ['Marko', 'Dogovoreno!', 'Deal!'],
  ], q: [['What does Marko apologise for?', ['Being rude', 'Being late', 'Forgetting her birthday']], ['Who will pay for dinner?', ['Marko', 'Ana', 'They will split it']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>Liking: sviđati se</h3>
    <p>“I like it” is said the other way round, “it pleases me”: <b>Sviđa mi se ova knjiga.</b> <b>Sviđaju mi se njegove pjesme.</b> In the past: <b>Kako ti se svidjela predstava?</b></p>
    <h3>By whom</h3>
    <p>The author goes in the genitive: <b>roman Miroslava Krleže</b>, <b>slika Vlahe Bukovca</b>, <b>pjesma Olivera Dragojevića</b>.</p>
    <h3>Every Sunday</h3>
    <p>Days with <b>-om</b> mean “every”: <b>nedjeljom</b> = on Sundays, <b>vikendom</b> = at weekends.</p>`, [
    L('Film and theatre', [
      ['kazalište', 'theatre', 'theater'],
      ['predstava', 'play / show / performance', 'play', 'show', 'performance'],
      ['glumac', 'actor'],
      ['redatelj', 'director (of a film or play)', 'director'],
      ['ulaznica', 'ticket (for an event)', 'ticket'],
      ['premijera', 'premiere / opening night', 'premiere', 'opening night'],
    ], [
      ['Idemo li u subotu u kazalište?', 'Shall we go to the theatre on Saturday?', 'Are we going to the theatre on Saturday?'],
      ['Predstava je trajala tri sata.', 'The play lasted three hours.', 'The performance lasted three hours.', 'The show lasted three hours.'],
      ['On je poznati hrvatski glumac.', 'He is a famous Croatian actor.', 'He is a well-known Croatian actor.'],
      ['Redatelj je dobio nagradu.', 'The director won an award.', 'The director got a prize.', 'The director won a prize.'],
      ['Ulaznice su rasprodane.', 'The tickets are sold out.', 'Tickets are sold out.'],
      ['Na premijeri su bili i ministri.', 'Even ministers were at the premiere.', 'There were ministers at the premiere too.', 'Ministers were also at the premiere.'],
    ]),
    L('Books', [
      ['knjiga', 'book'],
      ['pisac', 'writer / author', 'writer', 'author'],
      ['roman', 'novel'],
      ['pjesma', 'song / poem', 'song', 'poem'],
      ['poglavlje', 'chapter'],
      ['knjižnica', 'library'],
    ], [
      ['Čitam roman Miroslava Krleže.', 'I am reading a novel by Miroslav Krleža.', 'I am reading a Miroslav Krleža novel.', 'I am reading a novel by Miroslav Krleza.'],
      ['Tko je tvoj omiljeni pisac?', 'Who is your favourite writer?', 'Who is your favourite author?'],
      ['Ova knjiga ima trideset poglavlja.', 'This book has thirty chapters.'],
      ['Posudila sam knjigu u knjižnici.', 'I borrowed a book from the library.', 'I borrowed the book from the library.', '~Posudio sam knjigu u knjižnici.'],
      ['Ta pjesma me uvijek rasplače.', 'That song always makes me cry.', 'That poem always makes me cry.'],
      ['Knjižnica je zatvorena nedjeljom.', 'The library is closed on Sundays.'],
    ]),
    L('Music and art', [
      ['glazba', 'music'],
      ['koncert', 'concert'],
      ['pjevač', 'singer (man)', 'singer'],
      ['slika', 'picture / painting', 'picture', 'painting', 'image'],
      ['izložba', 'exhibition', 'exhibit', 'show'],
      ['umjetnik', 'artist'],
    ], [
      ['Kakvu glazbu slušaš?', 'What kind of music do you listen to?', 'What music do you listen to?'],
      ['Sinoć smo bili na koncertu.', 'Last night we were at a concert.', 'We were at a concert last night.', 'We went to a concert last night.'],
      ['Ona je najpoznatija pjevačica u Hrvatskoj.', 'She is the most famous singer in Croatia.', 'She is the best-known singer in Croatia.'],
      ['Ova slika je jako stara.', 'This painting is very old.', 'This picture is very old.'],
      ['Izložba je otvorena do kraja mjeseca.', 'The exhibition is open until the end of the month.', 'The exhibition runs until the end of the month.'],
      ['Moj ujak je umjetnik.', 'My uncle is an artist.'],
    ]),
  ], { title: 'Poslije predstave', lines: [
    ['Ivana', 'Kako ti se svidjela predstava?', 'How did you like the play?'],
    ['Dario', 'Glumci su bili odlični, ali bilo je predugo.', 'The actors were excellent, but it was too long.'],
    ['Ivana', 'Tri sata nije puno za Shakespearea!', 'Three hours is not much for Shakespeare!'],
    ['Dario', 'Za mene je. Zaspao sam u drugom činu.', 'It is for me. I fell asleep in the second act.'],
    ['Ivana', 'Znam. Čula sam te kako hrčeš.', 'I know. I heard you snoring.'],
    ['Dario', 'Sljedeći put idemo u kino!', 'Next time we are going to the cinema!'],
  ], q: [['What did Dario think of the actors?', ['They were excellent', 'They were bad', 'He did not notice them']], ['What happened in the second act?', ['Dario fell asleep', 'Dario left', 'Dario cried']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>Helping: the dative</h3>
    <p><b>pomagati</b> / <b>pomoći</b> take the dative: <b>Pomažem baki.</b> <b>Pomažemo starijim ljudima.</b> Plural dative ends in <b>-ima</b> or <b>-ama</b>.</p>
    <h3>Allowed and forbidden</h3>
    <p><b>dopušteno je</b> = it is allowed, <b>zabranjeno je</b> = it is forbidden, <b>smije se</b> = one may, <b>ne smije se</b> = one must not: <b>Ovdje se ne smije pušiti.</b></p>
    <h3>Everyone, no one</h3>
    <p><b>svatko</b> (everyone), <b>nitko</b> (no one), <b>netko</b> (someone). With <b>nitko</b> the verb is also negative: <b>Nitko nije došao.</b></p>`, [
    L('Volunteering', [
      ['volonter', 'volunteer'],
      ['pomagati', 'to help (regularly)', 'to help'],
      ['udruga', 'association / organisation', 'association', 'organisation', 'organization', 'charity'],
      ['skupljati', 'to collect / to gather', 'to collect', 'to gather', 'to raise'],
      ['donirati', 'to donate'],
      ['beskućnik', 'homeless person', 'homeless man'],
    ], [
      ['Vikendom radim kao volonter u skloništu za životinje.', 'At weekends I work as a volunteer at an animal shelter.', 'At weekends I volunteer at an animal shelter.', 'On weekends I volunteer at an animal shelter.'],
      ['Pomažemo starijim ljudima u kvartu.', 'We help older people in the neighbourhood.', 'We help elderly people in the neighbourhood.', 'We help older people in our neighborhood.'],
      ['Udruga skuplja odjeću za beskućnike.', 'The association collects clothes for homeless people.', 'The organisation collects clothes for the homeless.', 'The association collects clothes for the homeless.', 'The charity collects clothes for the homeless.'],
      ['Donirao sam krv.', 'I donated blood.', 'I have donated blood.', 'I gave blood.', '~Donirala sam krv.'],
      ['Svatko može pomoći.', 'Anyone can help.', 'Everyone can help.', 'Everybody can help.'],
      ['Skupljamo novac za novu školu.', 'We are collecting money for a new school.', 'We are raising money for a new school.'],
    ]),
    L('Your town', [
      ['kvart', 'neighbourhood / district', 'neighbourhood', 'neighborhood', 'district', 'area'],
      ['stanovnik', 'inhabitant / resident', 'inhabitant', 'resident'],
      ['gradonačelnik', 'mayor'],
      ['općina', 'municipality / council', 'municipality', 'council'],
      ['igralište', 'playground / pitch', 'playground', 'pitch'],
      ['zajednica', 'community'],
    ], [
      ['Naš kvart je miran i zelen.', 'Our neighbourhood is quiet and green.', 'Our neighborhood is quiet and green.'],
      ['Grad ima sto tisuća stanovnika.', 'The town has a hundred thousand inhabitants.', 'The city has a hundred thousand inhabitants.', 'The city has one hundred thousand residents.'],
      ['Gradonačelnik je obećao novo igralište.', 'The mayor promised a new playground.', 'The mayor has promised a new playground.'],
      ['Općina će popraviti cestu.', 'The council will repair the road.', 'The municipality will repair the road.', 'The council will fix the road.'],
      ['Ovdje je zajednica jako povezana.', 'The community here is very close-knit.', 'The community here is very close.'],
      ['Djeca se igraju na igralištu.', 'The children are playing in the playground.', 'Children play in the playground.', 'The kids are playing at the playground.'],
    ]),
    L('Rules and laws', [
      ['zakon', 'law'],
      ['pravilo', 'rule'],
      ['zabranjen', 'forbidden / banned', 'forbidden', 'banned', 'prohibited'],
      ['dopušten', 'allowed / permitted', 'allowed', 'permitted'],
      ['kazna', 'fine / punishment / penalty', 'fine', 'punishment', 'penalty'],
      ['policija', 'police'],
    ], [
      ['Pušenje je ovdje zabranjeno.', 'Smoking is forbidden here.', 'Smoking is not allowed here.', 'Smoking is prohibited here.', 'Smoking is banned here.'],
      ['Je li dopušteno parkirati ovdje?', 'Is it allowed to park here?', 'Is parking allowed here?', 'Can I park here?', 'Is it permitted to park here?'],
      ['Dobio sam kaznu za brzu vožnju.', 'I got a fine for speeding.', 'I got a speeding ticket.', 'I was fined for speeding.', '~Dobila sam kaznu za brzu vožnju.'],
      ['Pravila su ista za sve.', 'The rules are the same for everyone.', 'Rules are the same for everybody.'],
      ['Novi zakon stupa na snagu u siječnju.', 'The new law comes into force in January.', 'The new law takes effect in January.'],
      ['Zovi policiju!', 'Call the police!'],
    ]),
  ], { title: 'Sastanak stanara', lines: [
    ['Predsjednica', 'Imamo problem: netko ostavlja smeće ispred zgrade.', 'We have a problem: someone is leaving rubbish in front of the building.'],
    ['Gospodin Kos', 'To nisam ja! Ja uvijek recikliram.', 'It is not me! I always recycle.'],
    ['Predsjednica', 'Nitko ne kaže da ste vi. Ali trebamo nova pravila.', 'Nobody is saying it is you. But we need new rules.'],
    ['Gospođa Perić', 'Možemo postaviti kameru.', 'We could put up a camera.'],
    ['Gospodin Kos', 'Kamera je skupa. Bolje da svi zajedno očistimo dvorište.', 'A camera is expensive. It is better if we all clean the yard together.'],
    ['Predsjednica', 'Dobro. Akcija čišćenja je u subotu u devet!', 'Good. The clean-up is on Saturday at nine!'],
  ], q: [['What is the problem?', ['Rubbish in front of the building', 'Noise at night', 'A broken lift']], ['When is the clean-up?', ['Saturday at nine', 'Sunday at nine', 'Saturday at ten']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>Spend and save</h3>
    <p><b>trošiti</b> (to spend) and <b>štedjeti</b> (to save) take <b>na</b> + accusative for what: <b>trošimo na hranu</b>, and <b>za</b> + accusative for a goal: <b>štedim za auto</b>.</p>
    <h3>Lend and borrow</h3>
    <p><b>posuditi</b> means both: <b>Posudi mi deset eura.</b> = Lend me ten euros. <b>Posudio sam od brata.</b> = I borrowed from my brother.</p>
    <h3>Owing</h3>
    <p><b>dugovati</b> + dative + accusative: <b>Dugujem ti sto eura.</b> = I owe you a hundred euros.</p>`, [
    L('Saving', [
      ['štedjeti', 'to save (money)', 'to save'],
      ['ušteđevina', 'savings'],
      ['trošiti', 'to spend'],
      ['proračun', 'budget'],
      ['mjesečno', 'a month / monthly', 'a month', 'monthly', 'per month'],
      ['kasica', 'piggy bank', 'money box'],
    ], [
      ['Štedim za novi auto.', 'I am saving for a new car.', 'I am saving up for a new car.'],
      ['Previše trošimo na hranu.', 'We spend too much on food.'],
      ['Potrošio sam svu ušteđevinu.', 'I have spent all my savings.', 'I spent all my savings.', '~Potrošila sam svu ušteđevinu.'],
      ['Mjesečno odvajam sto eura.', 'Every month I put aside a hundred euros.', 'I put aside a hundred euros a month.', 'I set aside a hundred euros a month.'],
      ['Moramo napraviti obiteljski proračun.', 'We have to make a family budget.', 'We need to make a family budget.'],
      ['Djeca stavljaju kovanice u kasicu.', 'The children put coins in the piggy bank.', 'The kids put coins into the piggy bank.', 'The children put coins into the piggy bank.'],
    ]),
    L('Prices and income', [
      ['prihod', 'income / revenue', 'income', 'revenue'],
      ['porez', 'tax'],
      ['poskupjeti', 'to go up in price', 'to get more expensive', 'to become more expensive'],
      ['popust', 'discount'],
      ['zarađivati', 'to earn'],
      ['mirovina', 'pension / retirement', 'pension', 'retirement'],
    ], [
      ['Struja je opet poskupjela.', 'Electricity has gone up in price again.', 'Electricity has got more expensive again.', 'Electricity has become more expensive again.'],
      ['Koliko zarađuješ mjesečno?', 'How much do you earn a month?', 'How much do you earn per month?', 'How much do you make a month?'],
      ['Na sve je popust od dvadeset posto.', 'There is a twenty percent discount on everything.', 'Everything is twenty percent off.', 'There is twenty percent off everything.'],
      ['Plaćamo previsoke poreze.', 'We pay taxes that are too high.', 'We pay too much tax.', 'Our taxes are too high.'],
      ['Baka živi od male mirovine.', 'Grandma lives on a small pension.', 'My grandmother lives on a small pension.'],
      ['Prihodi tvrtke su porasli.', "The company's income has grown.", "The company's revenue has increased.", "The company's income has risen."],
    ]),
    L('Lending and paying', [
      ['posuditi', 'to lend / to borrow', 'to lend', 'to borrow'],
      ['dug', 'debt'],
      ['kredit', 'loan / credit', 'loan', 'credit', 'mortgage'],
      ['rata', 'instalment / payment', 'instalment', 'installment', 'payment'],
      ['dugovati', 'to owe'],
      ['novčanik', 'wallet / purse', 'wallet', 'purse'],
    ], [
      ['Možeš li mi posuditi deset eura?', 'Can you lend me ten euros?', 'Could you lend me ten euros?'],
      ['Konačno smo vratili sav dug.', 'We have finally paid off all the debt.', 'We finally paid back all the debt.', 'We have finally paid off all our debt.'],
      ['Uzeli smo kredit za stan.', 'We took out a loan for the flat.', 'We took out a mortgage for the apartment.', 'We took a loan for the flat.'],
      ['Koliko ti dugujem?', 'How much do I owe you?'],
      ['Rata kredita je četiristo eura.', 'The loan instalment is four hundred euros.', 'The loan payment is four hundred euros.', 'The monthly loan payment is four hundred euros.'],
      ['Izgubio sam novčanik!', 'I have lost my wallet!', 'I lost my wallet!', '~Izgubila sam novčanik!'],
    ]),
  ], { title: 'Posudba', lines: [
    ['Filip', 'Ivane, možeš li mi posuditi dvjesto eura?', 'Ivan, can you lend me two hundred euros?'],
    ['Ivan', 'Opet? Još mi duguješ sto od prošlog mjeseca.', 'Again? You still owe me a hundred from last month.'],
    ['Filip', 'Znam, ali auto mi se pokvario.', 'I know, but my car broke down.'],
    ['Ivan', 'Dobro, ali ovaj put želim novac natrag do petka.', 'All right, but this time I want the money back by Friday.'],
    ['Filip', 'Obećavam! Dobivam plaću u četvrtak.', 'I promise! I get paid on Thursday.'],
    ['Ivan', 'To si rekao i prošli put…', 'You said that last time too…'],
  ], q: [['How much does Filip already owe?', ['A hundred euros', 'Two hundred euros', 'Nothing']], ['Why does he need money?', ['His car broke down', 'He lost his wallet', 'It is his birthday']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>Would: the conditional</h3>
    <p><b>bih, bi, bi, bismo, biste, bi</b> + the past form in <b>-o, -la, -li</b>: <b>Putovao bih</b> (man) / <b>putovala bih</b> (woman) = I would travel. <b>Mi bismo došli.</b> = We would come.</p>
    <h3>If I were</h3>
    <p><b>Kad bih</b> or <b>da</b> + present for “if”: <b>Kad bih imao novca, kupio bih kuću.</b> <b>Da imam novca, kupio bih kuću.</b> Both mean: if I had money, I would buy a house.</p>
    <h3>Hoping</h3>
    <p><b>nadati se</b> + <b>da</b>: <b>Nadam se da ćeš doći.</b> = I hope you will come.</p>`, [
    L('Wishes', [
      ['želja', 'wish / desire', 'wish', 'desire'],
      ['sanjati', 'to dream'],
      ['san', 'dream / sleep', 'dream', 'sleep'],
      ['nadati se', 'to hope'],
      ['ostvariti', 'to achieve / to make come true', 'to achieve', 'to make come true', 'to realise', 'to fulfil'],
      ['cilj', 'goal / aim / target', 'goal', 'aim', 'target'],
    ], [
      ['Moja najveća želja je putovati oko svijeta.', 'My greatest wish is to travel around the world.', 'My biggest wish is to travel around the world.'],
      ['Sinoć sam sanjao čudan san.', 'Last night I had a strange dream.', 'Last night I dreamt a strange dream.', 'I had a strange dream last night.', '~Sinoć sam sanjala čudan san.'],
      ['Nadam se da ćeš doći.', 'I hope you will come.', 'I hope that you will come.', 'I hope you come.'],
      ['Ostvarila je svoj san.', 'She made her dream come true.', 'She achieved her dream.', 'She fulfilled her dream.', 'She realised her dream.'],
      ['Koji je tvoj cilj u životu?', 'What is your goal in life?', 'What is your aim in life?'],
      ['Sanjam o kući na moru.', 'I dream of a house by the sea.', 'I dream about a house by the sea.', 'I dream of a house on the coast.'],
    ]),
    L('What would you do?', [
      ['bogat', 'rich / wealthy', 'rich', 'wealthy'],
      ['siromašan', 'poor'],
      ['lutrija', 'lottery'],
      ['osvojiti', 'to win / to conquer', 'to win', 'to conquer'],
      ['umjesto', 'instead of'],
      ['mjesto', 'place / seat / spot', 'place', 'seat', 'spot', 'position'],
    ], [
      ['Kad bih bio bogat, kupio bih brod.', 'If I were rich, I would buy a boat.', 'If I was rich, I would buy a boat.', '~Kad bih bila bogata, kupila bih brod.'],
      ['Što bi učinio da dobiješ na lutriji?', 'What would you do if you won the lottery?', '~Što bi učinila da dobiješ na lutriji?'],
      ['Na tvom mjestu, ja bih prihvatio taj posao.', 'If I were you, I would accept that job.', 'In your place, I would accept that job.', 'If I were you, I would take that job.', '~Na tvom mjestu, ja bih prihvatila taj posao.'],
      ['Umjesto auta kupio bih bicikl.', 'Instead of a car, I would buy a bike.', 'I would buy a bicycle instead of a car.', 'I would buy a bike instead of a car.'],
      ['Nije siromašan, samo je škrt.', 'He is not poor, he is just stingy.', 'He is not poor, just stingy.', 'He is not poor, he is just mean.'],
      ['Naša ekipa je osvojila prvo mjesto.', 'Our team won first place.', 'Our team took first place.'],
    ]),
    L('The future', [
      ['budućnost', 'future'],
      ['jednog dana', 'one day / someday', 'one day', 'someday', 'some day'],
      ['planirati', 'to plan'],
      ['uskoro', 'soon'],
      ['vjerojatno', 'probably / likely', 'probably', 'likely'],
      ['promjena', 'change'],
    ], [
      ['Nitko ne zna što nosi budućnost.', 'Nobody knows what the future holds.', 'No one knows what the future holds.', 'Nobody knows what the future will bring.'],
      ['Jednog dana ću živjeti na otoku.', 'One day I will live on an island.', 'Someday I will live on an island.', '=Jednog ću dana živjeti na otoku.'],
      ['Vjerojatno ću se preseliti u inozemstvo.', 'I will probably move abroad.', 'I am probably going to move abroad.'],
      ['Planiramo vjenčanje za sljedeće ljeto.', 'We are planning the wedding for next summer.', 'We are planning our wedding for next summer.'],
      ['Uskoro će biti velikih promjena.', 'Soon there will be big changes.', 'There will be big changes soon.'],
      ['Ne bojim se promjena.', 'I am not afraid of change.', 'I am not afraid of changes.'],
    ]),
  ], { title: 'Lutrija', lines: [
    ['Mia', 'Što bi napravio da dobiješ milijun eura?', 'What would you do if you won a million euros?'],
    ['Leo', 'Prvo bih otplatio kredit. Onda bih putovao.', 'First I would pay off the loan. Then I would travel.'],
    ['Mia', 'Kamo?', 'Where to?'],
    ['Leo', 'Na Novi Zeland. Uvijek sam to sanjao.', 'To New Zealand. I have always dreamt of that.'],
    ['Mia', 'A bi li dao otkaz?', 'And would you quit your job?'],
    ['Leo', 'Naravno! Ali prvo bih šefu rekao što mislim o njemu.', 'Of course! But first I would tell my boss what I think of him.'],
  ], q: [['What would Leo do first?', ['Pay off the loan', 'Travel', 'Quit his job']], ['Where would he travel?', ['New Zealand', 'Australia', 'Canada']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>Reported speech</h3>
    <p>Keep the tense of the original: <b>Rekla je da će zakasniti.</b> = She said she would be late (“will be late”). Questions use <b>li</b>: <b>Pitao me jesam li gladan.</b></p>
    <h3>Telling a story</h3>
    <p>Use the perfective for each new step (<b>ušao sam, vidio sam, pobjegao sam</b>) and the imperfective for the background (<b>padala je kiša, bilo je kasno</b>).</p>
    <h3>Happened</h3>
    <p><b>dogoditi se</b> is reflexive: <b>Što se dogodilo?</b> <b>Dogodila se nesreća.</b> To whom: <b>Što ti se dogodilo?</b></p>`, [
    L('Accidents', [
      ['nesreća', 'accident / misfortune', 'accident', 'misfortune', 'bad luck'],
      ['ozlijediti se', 'to get hurt / to injure oneself', 'to get hurt', 'to injure oneself', 'to be injured'],
      ['hitna pomoć', 'ambulance / emergency services', 'ambulance', 'emergency services'],
      ['sudar', 'crash / collision', 'crash', 'collision'],
      ['sreća', 'luck / happiness', 'luck', 'happiness'],
      ['ozbiljan', 'serious'],
    ], [
      ['Na autocesti se dogodila nesreća.', 'There was an accident on the motorway.', 'An accident happened on the highway.', 'There was an accident on the highway.'],
      ['Ozlijedio se dok je igrao nogomet.', 'He got hurt while playing football.', 'He injured himself while he was playing football.', 'He got hurt playing football.'],
      ['Zovite hitnu pomoć!', 'Call an ambulance!', 'Call the ambulance!'],
      ['U sudaru nitko nije ozlijeđen.', 'Nobody was hurt in the crash.', 'No one was injured in the collision.', 'Nobody was injured in the crash.'],
      ['Imali smo sreće.', 'We were lucky.', 'We got lucky.'],
      ['Je li ozbiljno?', 'Is it serious?'],
    ]),
    L('Surprises', [
      ['iznenađenje', 'surprise'],
      ['odjednom', 'suddenly / all of a sudden', 'suddenly', 'all of a sudden', 'all at once'],
      ['vjerovati', 'to believe / to trust', 'to believe', 'to trust'],
      ['čudno', 'strange / odd / weird', 'strange', 'odd', 'weird', 'strangely'],
      ['dogoditi se', 'to happen'],
      ['slučajno', 'by chance / by accident', 'by chance', 'by accident', 'accidentally'],
    ], [
      ['Kakvo iznenađenje!', 'What a surprise!'],
      ['Odjednom se svjetlo ugasilo.', 'Suddenly the light went out.', 'All of a sudden the light went out.'],
      ['Ne mogu vjerovati!', 'I cannot believe it!'],
      ['Čudno, vrata su bila otvorena.', 'Strange, the door was open.', 'Odd, the door was open.', 'That is strange, the door was open.'],
      ['Što se dogodilo?', 'What happened?', 'What has happened?'],
      ['Slučajno sam ga sreo u Beču.', 'I met him by chance in Vienna.', 'I ran into him in Vienna by chance.', 'I bumped into him in Vienna.', '~Slučajno sam ga srela u Beču.'],
    ]),
    L('What people said', [
      ['reći', 'to say / to tell', 'to say', 'to tell'],
      ['pitati', 'to ask'],
      ['odgovoriti', 'to answer / to reply', 'to answer', 'to reply', 'to respond'],
      ['objasniti', 'to explain'],
      ['tvrditi', 'to claim / to maintain', 'to claim', 'to maintain', 'to insist'],
      ['šapnuti', 'to whisper'],
    ], [
      ['Rekla je da će zakasniti.', 'She said she would be late.', 'She said that she would be late.'],
      ['Pitao me jesam li gladan.', 'He asked me if I was hungry.', 'He asked me whether I was hungry.'],
      ['Nije mi odgovorila na poruku.', 'She did not answer my message.', 'She has not replied to my message.', 'She did not reply to my message.'],
      ['Možeš li mi to objasniti?', 'Can you explain that to me?', 'Could you explain that to me?', 'Can you explain it to me?'],
      ['On tvrdi da ništa nije vidio.', 'He claims that he did not see anything.', 'He claims he saw nothing.', 'He claims he did not see anything.'],
      ['Šapnula mi je nešto na uho.', 'She whispered something in my ear.', 'She whispered something into my ear.'],
    ]),
  ], { title: 'Čudna večer', lines: [
    ['Marta', 'Nećeš vjerovati što mi se sinoć dogodilo.', 'You will not believe what happened to me last night.'],
    ['Tea', 'Što?', 'What?'],
    ['Marta', 'Vraćala sam se kući kad me jedan čovjek zaustavio i pitao znam li tko je on.', 'I was coming home when a man stopped me and asked if I knew who he was.'],
    ['Tea', 'I? Je li bio lud?', 'And? Was he crazy?'],
    ['Marta', 'Ne, rekao je da je moj bratić iz Kanade! Nisam ga vidjela dvadeset godina.', 'No, he said he was my cousin from Canada! I had not seen him for twenty years.'],
    ['Tea', 'Kakvo iznenađenje!', 'What a surprise!'],
  ], q: [['Who was the man?', ['Her cousin', 'A thief', 'Her old teacher']], ['How long since she had seen him?', ['Twenty years', 'Two years', 'Ten years']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>You should</h3>
    <p><b>trebao bi</b> (to a man), <b>trebala bi</b> (to a woman), <b>trebali biste</b> (polite) + infinitive: <b>Trebala bi više spavati.</b> = You should sleep more.</p>
    <h3>Don't</h3>
    <p>A negative command uses <b>nemoj</b> (ti) or <b>nemojte</b> (vi) + infinitive: <b>Nemoj brinuti.</b> <b>Nemojte kasniti.</b></p>
    <h3>Worth it</h3>
    <p><b>vrijedi</b> + infinitive = it is worth: <b>Vrijedi pogledati.</b> <b>isplati se</b> = it pays off: <b>Isplati se čekati.</b></p>`, [
    L('Giving advice', [
      ['savjet', 'advice / piece of advice / tip', 'advice', 'piece of advice', 'tip'],
      ['savjetovati', 'to advise'],
      ['trebao bi', 'you should (to a man) / he should', 'you should', 'he should', 'you ought to'],
      ['nemoj', "don't (to one person)", "don't", 'do not'],
      ['brinuti', 'to worry / to take care', 'to worry', 'to take care', 'to look after'],
      ['pokušati', 'to try'],
    ], [
      ['Trebao bi više spavati.', 'You should sleep more.', 'You ought to sleep more.', 'You should get more sleep.', '~Trebala bi više spavati.'],
      ['Nemoj brinuti, sve će biti u redu.', 'Do not worry, everything will be fine.', 'Do not worry, everything will be all right.', 'Do not worry, it will all be fine.', 'Do not worry, everything will be OK.'],
      ['Mogu li ti dati jedan savjet?', 'Can I give you a piece of advice?', 'Can I give you some advice?', 'May I give you a piece of advice?', 'Can I give you a tip?'],
      ['Savjetujem ti da razgovaraš s njim.', 'I advise you to talk to him.', 'My advice is to talk to him.', 'I advise you to speak to him.'],
      ['Pokušaj ponovno.', 'Try again.'],
      ['Nemoj to raditi!', 'Do not do that!', 'Do not do it!'],
    ]),
    L('Stress and problems', [
      ['stres', 'stress'],
      ['pritisak', 'pressure'],
      ['opustiti se', 'to relax'],
      ['riješiti', 'to solve / to sort out', 'to solve', 'to sort out', 'to resolve'],
      ['teško', 'hard / difficult / heavily', 'hard', 'difficult', 'heavily'],
      ['pomoć', 'help'],
    ], [
      ['Imam puno stresa na poslu.', 'I have a lot of stress at work.', 'I am under a lot of stress at work.'],
      ['Osjećam veliki pritisak.', 'I feel a lot of pressure.', 'I feel great pressure.', 'I feel under a lot of pressure.'],
      ['Moraš se malo opustiti.', 'You need to relax a little.', 'You have to relax a bit.', 'You must relax a little.', 'You need to relax a bit.'],
      ['Riješit ćemo to zajedno.', 'We will solve it together.', 'We will sort it out together.', 'We will solve this together.'],
      ['Teško mi je ovih dana.', 'It is hard for me these days.', 'Things are hard for me these days.', 'I am having a hard time these days.'],
      ['Trebaš li pomoć?', 'Do you need help?', 'Do you need any help?'],
    ]),
    L('Recommendations', [
      ['preporuka', 'recommendation / reference', 'recommendation', 'reference'],
      ['isplatiti se', 'to be worth it / to pay off', 'to be worth it', 'to pay off'],
      ['vrijedi', 'it is worth / it is valid', 'it is worth', 'is worth', 'it is valid'],
      ['izbjegavati', 'to avoid'],
      ['obavezno', 'by all means / compulsory', 'by all means', 'without fail', 'compulsory', 'definitely'],
      ['odlučiti', 'to decide'],
    ], [
      ['Hvala na preporuci!', 'Thanks for the recommendation!', 'Thank you for the recommendation!'],
      ['Isplati se platiti malo više.', 'It is worth paying a bit more.', 'It pays to pay a little more.', 'It is worth paying a little more.'],
      ['Taj film vrijedi pogledati.', 'That film is worth seeing.', 'That film is worth watching.', 'That movie is worth watching.', 'That movie is worth seeing.'],
      ['Izbjegavajte centar u vrijeme gužve.', 'Avoid the centre at rush hour.', 'Avoid the center during rush hour.', 'Avoid the city centre at rush hour.'],
      ['Obavezno probaj pašticadu!', 'You must try pašticada!', 'Be sure to try pašticada!', 'Make sure you try pašticada!', 'You must try pasticada!'],
      ['Još nisam odlučio.', 'I have not decided yet.', 'I still have not decided.', '~Još nisam odlučila.'],
    ]),
  ], { title: 'Savjet prijateljice', lines: [
    ['Lana', 'Ne znam što da radim. Dobila sam ponudu za posao u Beču.', 'I do not know what to do. I have got a job offer in Vienna.'],
    ['Mirna', 'Pa to je super! Zašto brineš?', 'Well, that is great! Why are you worried?'],
    ['Lana', 'Ovdje imam obitelj i prijatelje. A ne govorim njemački.', 'I have family and friends here. And I do not speak German.'],
    ['Mirna', 'Naučit ćeš. Na tvom mjestu bih prihvatila.', 'You will learn. If I were you, I would accept.'],
    ['Lana', 'A ako ne uspije?', 'And what if it does not work out?'],
    ['Mirna', 'Onda se vratiš. Zagreb neće pobjeći!', 'Then you come back. Zagreb is not going anywhere!'],
  ], q: [['Where is the job offer?', ['In Vienna', 'In Zagreb', 'In Berlin']], ['What is Lana worried about?', ['Leaving her family and not speaking German', 'The salary', 'The weather']]] }),
);

// Hover hints for B1 sentences.
Object.assign(C.gloss, {
  'auta': 'car (instead of a car)', 'autocesti': 'motorway (on the motorway)', 'balkon': 'balcony', 'beču': 'Vienna (in Vienna)', 'beskućnike': 'homeless people (for the homeless)',
  'besplatna': 'free (f.)', 'bi': 'would (you, he, she, they)', 'blagajni': 'till (at the till)', 'brod': 'boat / ship', 'brzo': 'quickly / fast', 'brzu': 'fast (f., object)', 'buke': 'noise (from the noise)',
  'ćemo': 'will (we)', 'centar': 'centre (object)', 'cestu': 'road (object)', 'ćete': 'will (you, polite or plural)', 'četiristo': 'four hundred', 'cijelu': 'whole (f., object)', 'čudan': 'strange / odd',
  'curi': 'leaks', 'dati': 'to give', 'dobiješ': '(you) get / win (dobiti na lutriji = to win the lottery)', 'dobili': 'got / received (pl.)', 'dobio': 'got / received (man)', 'dobit': 'get (dobit ćete = you will get)',
  'dogodila': 'happened (f.)', 'dogodilo': 'happened (n.)', 'dok': 'while', 'domaću': 'home (domaća zadaća = homework)', 'donirao': 'donated (man)', 'dopušteno': 'allowed', 'dugujem': '(I) owe',
  'ekipa': 'team / crew', 'fakulteta': 'faculty / university (near the university)', 'ga': 'him / it', 'gladan': 'hungry (m.)', 'gužve': 'rush (u vrijeme gužve = at rush hour)', 'hitnu': 'emergency (hitna pomoć = ambulance)',
  'hranu': 'food (object)', 'hrvatskoj': 'Croatia (in Croatia)', 'hrvatskom': 'Croatian (na hrvatskom = in Croatian)', 'htjela': 'wanted (woman)', 'igraju': '(they) play', 'igralištu': 'playground (in the playground)',
  'ih': 'them', 'imali': 'had (pl.)', 'inozemstvo': 'abroad (u inozemstvo)', 'interneta': 'internet (preko interneta = online)', 'iseliti': 'to move out (se iseliti)', 'ispite': 'exams (object)',
  'ispitu': 'exam / test (at the test)', 'isplati': 'pays off (isplati se = it is worth it)', 'ispričala': 'apologised (f.) (se ispričala)', 'ista': 'same (n., pl.)', 'ivan': 'Ivan (name)',
  'izbjegavajte': 'avoid! (polite)', 'izgubio': 'lost (man)', 'iznajmljujemo': '(we) rent out', 'javi': 'let (me) know! (ti)', 'jednog': 'one (jednog dana = one day)', 'jednostavna': 'simple (f.)',
  'jesam': 'am (I) (in questions)', 'jesu': 'are (they) (in questions)', 'kakvu': 'what kind of (f., object)', 'kasicu': 'piggy bank (object)', 'kašnjenja': 'delay (for the delay)', 'kaže': 'says',
  'kaznu': 'fine (object)', 'knjižnici': 'library (in the library)', 'kome': 'to whom', 'konačno': 'finally / at last', 'koncertu': 'concert (at a concert)', 'košaricu': 'basket (into the basket)',
  'kovanice': 'coins', 'kraja': 'end (until the end)', 'kredita': 'loan (of the loan)', 'krivu': 'wrong (f., object)', 'krleže': 'Krleža (writer)', 'krov': 'roof', 'krv': 'blood', 'kući': 'house / home (at, to a house)',
  'kupaonici': 'bathroom (in the bathroom)', 'kupio': 'bought (man) (kupio bih = I would buy)', 'kvartu': 'neighbourhood (in the neighbourhood)', 'ljeta': 'summer (last summer)', 'ljudima': 'people (to people)',
  'lutriji': 'lottery (on the lottery)', 'male': 'small (f., of)', 'matematike': 'maths (of maths)', 'ministri': 'ministers', 'miroslava': 'Miroslav (name)', 'mirovine': 'pension (on a pension)',
  'mjesec': 'month / moon', 'mjeseca': 'month (of the month)', 'mjestu': 'place (na tvom mjestu = if I were you)', 'može': 'can (he, she) / sure, OK', 'možeš': '(you) can', 'nadam': '(I) hope (nadam se)',
  'nagradu': 'award / prize (object)', 'najpoznatija': 'best-known / most famous (f.)', 'najveća': 'greatest / biggest (f.)', 'napisao': 'wrote (man)', 'naplaćeno': 'charged', 'napraviti': 'to make / to do',
  'napreduješ': '(you) are making progress', 'naručila': 'ordered (woman)', 'narudžbe': 'orders', 'narudžbu': 'order (object)', 'nas': 'us', 'našeg': 'our (m., object)', 'nedjeljom': 'on Sundays',
  'nešto': 'something', 'nisam': '(I) am not / have not', 'nitko': 'nobody / no one', 'njegova': 'his (f.)', 'njim': 'him (with him)', 'nju': 'her (object)', 'o': 'about / of', 'obećao': 'promised (man)',
  'obiteljski': 'family (adj.)', 'ocjenu': 'mark / grade (object)', 'odgovorila': 'answered (woman)', 'odgovornom': 'responsible (with the … person)', 'odjeću': 'clothes (object)', 'odlična': 'excellent (f.)',
  'odličnu': 'excellent (f., object)', 'odlučio': 'decided (man)', 'odvajam': '(I) put aside', 'oko': 'around / about', 'opustiti': 'to relax (se opustiti)', 'osjećam': '(I) feel', 'osobom': 'person (with the person)',
  'oštećena': 'damaged (f.)', 'ostvarila': 'achieved (woman)', 'osvojila': 'won (f.)', 'ovih': 'these (ovih dana = these days)', 'ozbiljno': 'serious / seriously', 'ozlijeđen': 'hurt / injured',
  'ozlijedio': 'hurt / injured (himself)', 'parkirati': 'to park', 'pašticadu': 'pašticada (Dalmatian beef stew)', 'pitao': 'asked (man)', 'pjevačica': 'singer (woman)', 'plaćamo': '(we) pay',
  'planiramo': '(we) plan', 'platite': 'pay! (polite)', 'počela': 'began (f.)', 'poglavlja': 'chapters', 'pogledati': 'to look at / to look up / to watch', 'pogreške': 'mistakes', 'pokušaj': 'try! (ti)',
  'policiju': 'police (object)', 'položila': 'passed (woman)', 'pomažemo': '(we) help', 'pomirili': 'made up (pl.)', 'pomoći': 'to help', 'ponovno': 'again', 'porasli': 'grew / rose (pl.)', 'poreze': 'taxes (object)',
  'poskupjela': 'went up in price (f.)', 'poslu': 'work (at work)', 'posto': 'percent', 'posudila': 'borrowed (woman)', 'potrošio': 'spent (man)', 'povezana': 'connected / close-knit (f.)', 'povrat': 'return (povrat novca = refund)',
  'pozivam': '(I) invite', 'pozivnici': 'invitation (thanks for the invitation)', 'poznati': 'famous / well-known', 'pratiti': 'to follow / to track', 'pravila': 'rules', 'preko': 'over / via (preko interneta = online)',
  'premijeri': 'premiere (at the premiere)', 'preporuci': 'recommendation (for the recommendation)', 'preseliti': 'to move (se preseliti)', 'previsoke': 'too high (pl.)', 'prihodi': 'income / revenue (pl.)',
  'prihvatio': 'accepted (man) (bih prihvatio = I would accept)', 'probaj': 'try! (ti)', 'prodati': 'to sell', 'prošlog': 'last (of last …)', 'prvi': 'first', 'prvo': 'first', 'pušenje': 'smoking', 'rade': '(they) make / do',
  'ranije': 'earlier', 'rasplače': 'makes (someone) cry', 'rasprodane': 'sold out (f., pl.)', 'razgovaraš': '(you) talk', 'razgovarati': 'to talk', 'razredu': 'class (in my class)', 'redu': 'order (u redu = all right)',
  'rekla': 'said (woman)', 'restoranu': 'restaurant (in a restaurant)', 'riješit': 'solve (riješit ćemo = we will solve)', 'rječniku': 'dictionary (in the dictionary)', 'samo': 'only / just', 'sanjam': '(I) dream',
  'sanjao': 'dreamt (man)', 'šapnula': 'whispered (woman)', 'sav': 'all (m.)', 'savjetujem': '(I) advise', 'šesto': 'six hundred', 'siječnju': 'January (in January)', 'skloništu': 'shelter (at a shelter)',
  'školu': 'school (object)', 'škrt': 'stingy / mean', 'skuplja': 'collects', 'skupljamo': '(we) collect', 'sljedeće': 'next (n.)', 'slovenije': 'Slovenia (from Slovenia)', 'slušaš': '(you) listen to',
  'snagu': 'force (stupa na snagu = comes into force)', 'spakirao': 'packed (man)', 'sreće': 'luck (imati sreće = to be lucky)', 'sreo': 'met (man)', 'stanovnika': 'inhabitants', 'stara': 'old (f.)', 'stari': 'old (m.)',
  'starijim': 'older / elderly (to older …)', 'stavio': 'put (man)', 'stavljaju': '(they) put', 'štedim': '(I) save', 'stigao': 'arrived (m.)', 'stigla': 'arrived (f.)', 'stigneš': '(you) arrive',
  'stresa': 'stress (a lot of stress)', 'studiram': '(I) study', 'stupa': 'steps (stupa na snagu = comes into force)', 'subotu': 'Saturday (on Saturday)', 'sudaru': 'crash (in the crash)', 'svađali': 'argued (pl.) (su se svađali)',
  'svatko': 'everyone / anyone', 'svi': 'everyone / all', 'svijeta': 'world (around the world)', 'svjetlo': 'light', 'svoj': 'one\'s own / her / his', 'svu': 'all (f., object)', 'talijanskog': 'Italian (of Italian)',
  'teža': 'harder / heavier (f.)', 'tisuća': 'thousand', 'trajala': 'lasted (f.)', 'trebamo': '(we) need', 'trebao': 'should (man) (trebao bi)', 'trideset': 'thirty', 'trošimo': '(we) spend', 'turistima': 'tourists (to tourists)',
  'tvom': 'your (in your)', 'tvrdi': 'claims', 'tvrtke': 'company (the company\'s)', 'učenika': 'pupils', 'učinio': 'done (man) (bi učinio = would do)', 'udala': 'married (woman) (se udala)', 'ugasilo': 'went out (light)',
  'uho': 'ear', 'ujak': 'uncle (mother\'s brother)', 'uključene': 'included (f., pl.)', 'ulaznice': 'tickets', 'unajmili': 'rented (pl.)', 'upisala': 'enrolled (woman) (se upisala)', 'uprava': 'management',
  'uređaj': 'device / appliance', 'uselili': 'moved in (pl.)', 'uslugom': 'service (with the service)', 'ušteđevinu': 'savings (object)', 'uzeli': 'took (pl.)', 'vam': 'to you / you (polite or plural)',
  'vas': 'you (polite or plural) (molim vas = please)', 'veliki': 'big / great', 'velikih': 'big (of big …)', 'vlage': 'damp (some damp)', 'vozačkom': 'driving (adj.)', 'vožnju': 'driving (object)', 'vrata': 'door',
  'vratili': 'returned / paid back (pl.)', 'zabranjeno': 'forbidden', 'zadaću': 'homework / task (object)', 'zajedno': 'together', 'zakasniti': 'to be late', 'žalbu': 'complaint (object)', 'žalila': 'complained (woman) (se žalila)',
  'žaliti': 'to complain (se žaliti)', 'zaljubio': 'fell in love (man) (se zaljubio)', 'zarađuješ': '(you) earn', 'završio': 'finished (man)', 'živjeti': 'to live', 'životu': 'life (in life)', 'zna': 'knows',
  'znam': '(I) know', 'zovi': 'call! (ti)', 'zovite': 'call! (polite)',
});
})();
