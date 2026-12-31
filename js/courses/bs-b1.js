// OpenFluent: Bosnian course, part 3 (CEFR B1). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as bs.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bs;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>Renting</h3>
    <p><b>iznajmiti</b> is to rent out or to rent: <b>Iznajmljujem stan</b> (I let a flat). The monthly rent is <b>kirija</b> in everyday speech; on paper you will see <b>stanarina</b>.</p>
    <h3>Since: od</h3>
    <p><b>od</b> + genitive with a present verb means “since” or “for”: <b>Grijanje ne radi od ponedjeljka</b> (has not worked since Monday).</p>
    <h3>Moving in and out</h3>
    <p>Prefixes change the meaning: <b>seliti se</b> (to move), <b>useliti se</b> (to move in), <b>iseliti se</b> (to move out), <b>preseliti se</b> (to move to a new place).</p>
    <h3>Because of: od</h3>
    <p><b>od</b> also gives a cause: <b>Ne mogu spavati od buke</b> (because of the noise), <b>umirem od gladi</b> (I am dying of hunger).</p>`, [
    L('Renting', [
      ['iznajmiti', 'to rent / to rent out', 'to rent', 'to rent out', 'to let'],
      ['kirija', 'rent'],
      ['stanodavac', 'landlord'],
      ['namješten', 'furnished'],
      ['komšiluk', 'neighbourhood / neighbours', 'neighbourhood', 'neighborhood', 'neighbours'],
      ['ugovor', 'contract / agreement', 'contract', 'agreement', 'lease'],
    ], [
      ['Želimo iznajmiti stan na Grbavici.', 'We want to rent a flat in Grbavica.', 'We want to rent an apartment in Grbavica.', 'We would like to rent a flat in Grbavica.'],
      ['Kirija je šesto maraka mjesečno.', 'The rent is six hundred marks a month.', 'The rent is six hundred marks per month.'],
      ['Stanodavac živi na prvom spratu.', 'The landlord lives on the first floor.', 'The landlord lives on the second floor.'],
      ['Je li stan namješten?', 'Is the flat furnished?', 'Is the apartment furnished?', '~Da li je stan namješten?'],
      ['Ovo je miran komšiluk.', 'This is a quiet neighbourhood.', 'This is a peaceful neighbourhood.', 'It is a quiet neighbourhood.'],
      ['Potpisali smo ugovor na godinu dana.', 'We signed a contract for a year.', 'We signed a one-year contract.', 'We have signed a contract for one year.', 'We signed the contract for a year.', 'We signed a one-year lease.'],
    ]),
    L('Problems at home', [
      ['grijanje', 'heating'],
      ['vlaga', 'damp / humidity', 'damp', 'humidity', 'moisture'],
      ['cijev', 'pipe / tube', 'pipe', 'tube'],
      ['plafon', 'ceiling'],
      ['zid', 'wall'],
      ['buka', 'noise'],
    ], [
      ['Grijanje ne radi od ponedjeljka.', 'The heating has not been working since Monday.', 'The heating has not worked since Monday.'],
      ['U kupatilu ima vlage.', 'There is damp in the bathroom.', 'The bathroom is damp.'],
      ['Pukla je cijev u kuhinji.', 'A pipe has burst in the kitchen.', 'A pipe burst in the kitchen.', 'A pipe in the kitchen has burst.', 'A pipe in the kitchen burst.'],
      ['S plafona kaplje voda.', 'Water is dripping from the ceiling.', 'Water drips from the ceiling.', '~Sa plafona kaplje voda.'],
      ['Zidovi su tanki, čujem svaku riječ.', 'The walls are thin, I can hear every word.', 'The walls are thin, I hear every word.', 'The walls are thin and I can hear every word.'],
      ['Ne mogu spavati od buke.', 'I cannot sleep because of the noise.', 'I cannot sleep for the noise.', 'I am not able to sleep because of the noise.'],
    ]),
    L('Moving', [
      ['selidba', 'move / removal (house)', 'move', 'removal', 'moving'],
      ['kutija', 'box'],
      ['spakovati', 'to pack'],
      ['namještaj', 'furniture'],
      ['useliti se', 'to move in'],
      ['iseliti se', 'to move out'],
    ], [
      ['Selidba je u subotu.', 'The move is on Saturday.', 'We are moving on Saturday.'],
      ['Trebamo još deset kutija.', 'We need ten more boxes.', 'We need another ten boxes.'],
      ['Jesi li spakovao knjige?', 'Have you packed the books?', 'Did you pack the books?', '~Jesi li spakovala knjige?'],
      ['Stari namještaj ćemo pokloniti.', 'We will give away the old furniture.', 'We are going to give away the old furniture.'],
      ['Uselili smo se prošlog mjeseca.', 'We moved in last month.'],
      ['Moramo se iseliti do kraja juna.', 'We have to move out by the end of June.', 'We must move out by the end of June.', 'We need to move out by the end of June.'],
    ]),
  ], { title: 'Stan na Grbavici', lines: [
    ['Lamija', 'Dobar dan, zovem zbog oglasa za stan.', 'Good afternoon, I am calling about the advert for the flat.'],
    ['Stanodavac', 'Da, stan je još slobodan. Dvosoban je i namješten.', 'Yes, the flat is still free. It has two rooms and is furnished.'],
    ['Lamija', 'Koliko je kirija?', 'How much is the rent?'],
    ['Stanodavac', 'Pet stotina maraka, plus struja i grijanje.', 'Five hundred marks, plus electricity and heating.'],
    ['Lamija', 'Je li komšiluk miran? Radim noću pa spavam danju.', 'Is the neighbourhood quiet? I work nights, so I sleep during the day.'],
    ['Stanodavac', 'Vrlo miran. Samo moj pas ponekad laje.', 'Very quiet. Only my dog barks sometimes.'],
    ['Lamija', 'Mogu li doći pogledati stan sutra?', 'Can I come and look at the flat tomorrow?'],
  ], q: [['How much is the rent without bills?', ['Five hundred marks', 'Six hundred marks', 'Four hundred marks']], ['Why does Lamija want a quiet neighbourhood?', ['She sleeps during the day', 'She has a baby', 'She studies at home']], ['What sometimes makes noise?', ["The landlord's dog", 'The neighbours', 'The trams']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>Taking and passing</h3>
    <p><b>polagati ispit</b> = to take an exam; <b>položiti ispit</b> = to pass it; <b>pasti na ispitu</b> or <b>pasti ispit</b> = to fail. The pair shows aspect again: the ongoing verb is the attempt, the finished one is the result.</p>
    <h3>Schools</h3>
    <p><b>osnovna škola</b> (primary school, 9 years), <b>srednja škola</b> or <b>gimnazija</b> (secondary school), <b>fakultet</b> (a faculty of a university, <b>univerzitet</b>). Students say <b>Studiram pravo</b> (I study law).</p>
    <h3>Days of the week again</h3>
    <p>For a habit, use the instrumental plural: <b>utorkom</b> (on Tuesdays), <b>četvrtkom</b>, <b>vikendom</b>.</p>
    <h3>Seven cases</h3>
    <p>Bosnian has seven cases: nominative, genitive, dative, accusative, vocative, instrumental and locative. You have met them all by now.</p>`, [
    L('Studying', [
      ['ispit', 'exam / examination', 'exam', 'examination', 'test'],
      ['položiti', 'to pass (an exam) / to lay down', 'to pass', 'to lay down'],
      ['ocjena', 'grade / mark', 'grade', 'mark'],
      ['fakultet', 'faculty / university / college', 'faculty', 'university', 'college'],
      ['predavanje', 'lecture'],
      ['bilješke', 'notes'],
    ], [
      ['Sutra polažem ispit iz historije.', 'Tomorrow I am taking a history exam.', 'I am taking a history exam tomorrow.', 'Tomorrow I have a history exam.', 'I have a history exam tomorrow.'],
      ['Položila sam sve ispite!', 'I passed all my exams!', 'I have passed all my exams!', 'I passed all the exams!', '~Položio sam sve ispite!'],
      ['Dobio je dobru ocjenu.', 'He got a good grade.', 'He got a good mark.', 'He received a good grade.'],
      ['Studira na Filozofskom fakultetu u Sarajevu.', 'She studies at the Faculty of Philosophy in Sarajevo.', 'He studies at the Faculty of Philosophy in Sarajevo.', 'She studies at the Faculty of Arts in Sarajevo.', 'He studies at the Faculty of Arts in Sarajevo.'],
      ['Predavanje počinje u devet.', 'The lecture starts at nine.', 'The lecture begins at nine.'],
      ['Možeš li mi posuditi bilješke?', 'Can you lend me your notes?', 'Could you lend me your notes?', 'Can you lend me the notes?'],
    ]),
    L('Courses', [
      ['upisati', 'to enrol / to sign up / to register', 'to enrol', 'to enroll', 'to sign up', 'to register'],
      ['polaznik', 'participant / course member', 'participant', 'course member', 'attendee'],
      ['čas', 'lesson / class / moment', 'lesson', 'class', 'moment'],
      ['radionica', 'workshop'],
      ['certifikat', 'certificate'],
      ['besplatan', 'free (of charge)', 'free', 'free of charge'],
    ], [
      ['Upisala sam kurs njemačkog.', 'I have signed up for a German course.', 'I enrolled in a German course.', 'I signed up for a German course.', 'I have enrolled in a German course.', '~Upisao sam kurs njemačkog.'],
      ['Na kursu je dvanaest polaznika.', 'There are twelve participants on the course.', 'There are twelve people on the course.', 'The course has twelve participants.', 'There are twelve people in the course.'],
      ['Časovi su utorkom i četvrtkom.', 'The classes are on Tuesdays and Thursdays.', 'Lessons are on Tuesdays and Thursdays.', 'The lessons are on Tuesdays and Thursdays.', 'Classes are on Tuesdays and Thursdays.'],
      ['Vikendom vodi radionicu za djecu.', 'At weekends she runs a workshop for children.', 'At weekends he runs a workshop for children.', 'On weekends she runs a workshop for kids.', 'On weekends he leads a workshop for children.', 'On weekends she runs a workshop for children.', 'On weekends he runs a workshop for children.'],
      ['Na kraju dobijete certifikat.', 'At the end you get a certificate.', 'You get a certificate at the end.', 'At the end you receive a certificate.'],
      ['Kurs je potpuno besplatan.', 'The course is completely free.', 'The course is totally free.', 'The course is entirely free of charge.', 'The course is completely free of charge.'],
    ]),
    L('Learning a language', [
      ['izgovor', 'pronunciation'],
      ['gramatika', 'grammar'],
      ['rječnik', 'dictionary / vocabulary', 'dictionary', 'vocabulary'],
      ['napredovati', 'to make progress / to advance', 'to make progress', 'to progress', 'to advance', 'to improve'],
      ['vježba', 'exercise / practice', 'exercise', 'practice'],
      ['greška', 'mistake / error', 'mistake', 'error', 'fault'],
    ], [
      ['Izgovor mi je najteži.', 'Pronunciation is the hardest for me.', 'Pronunciation is the hardest thing for me.', 'For me pronunciation is the hardest.', 'Pronunciation is the most difficult for me.'],
      ['Bosanska gramatika ima sedam padeža.', 'Bosnian grammar has seven cases.'],
      ['Potraži tu riječ u rječniku.', 'Look that word up in the dictionary.', 'Look up that word in the dictionary.', 'Look for that word in the dictionary.'],
      ['Brzo napreduješ!', 'You are making quick progress!', 'You are progressing quickly!', 'You are making fast progress!', 'You are improving fast!', 'You are improving quickly!'],
      ['Vježba čini majstora.', 'Practice makes perfect.', 'Practice makes a master.'],
      ['Ne boj se grešaka.', 'Do not be afraid of mistakes.', 'Do not be afraid of making mistakes.', 'Do not fear mistakes.'],
    ]),
  ], { title: 'Prije ispita', lines: [
    ['Ajla', 'Kenane, jesi li spreman za ispit iz historije?', 'Kenan, are you ready for the history exam?'],
    ['Kenan', 'Ni slučajno. Nisam bio ni na jednom predavanju.', 'Not at all. I have not been to a single lecture.'],
    ['Ajla', 'Pa šta si radio cijeli semestar?', 'So what have you been doing all semester?'],
    ['Kenan', 'Radio sam u kafiću. Trebao mi je novac.', 'I was working in a café. I needed the money.'],
    ['Ajla', 'Dobro, mogu ti posuditi svoje bilješke.', 'All right, I can lend you my notes.'],
    ['Kenan', 'Stvarno? Ti si najbolja! Koliko ima stranica?', 'Really? You are the best! How many pages are there?'],
    ['Ajla', 'Samo dvjesto. Ispit je u petak.', 'Only two hundred. The exam is on Friday.'],
    ['Kenan', 'Dvjesto stranica za tri dana? Onda neću spavati!', 'Two hundred pages in three days? Then I will not sleep!'],
  ], q: [['Why did Kenan miss the lectures?', ['He was working in a café', 'He was ill', 'He was travelling']], ['What does Ajla lend him?', ['Her notes', 'A book', 'Money']], ['When is the exam?', ['On Friday', 'Tomorrow', 'In a week']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>Polite but firm</h3>
    <p>Start with <b>Izvinite</b> or <b>Oprostite</b>, then the problem: <b>Htio bih se žaliti na…</b> (I would like to complain about…). <b>Nije u redu</b> = it is not right.</p>
    <h3>Them, for me</h3>
    <p>Short pronouns go second: <b>Možete li mi ih zamijeniti?</b> (Can you exchange them for me?). The order is: <b>li</b>, then the dative (<b>mi</b>), then the accusative (<b>ih</b>).</p>
    <h3>Not yet</h3>
    <p><b>još nije</b> = not yet: <b>Pošiljka još nije stigla.</b> <b>Već</b> = already: <b>Već je stigla.</b></p>`, [
    L('Returning things', [
      ['vratiti', 'to return / to give back', 'to return', 'to give back', 'to take back', 'to pay back'],
      ['zamijeniti', 'to exchange / to replace / to swap', 'to exchange', 'to replace', 'to swap'],
      ['garancija', 'guarantee / warranty', 'guarantee', 'warranty'],
      ['oštećen', 'damaged'],
      ['veličina', 'size'],
      ['povrat novca', 'refund', 'money back'],
    ], [
      ['Želim vratiti ove patike.', 'I want to return these trainers.', 'I would like to return these trainers.', 'I want to return these sneakers.', 'I would like to return these sneakers.'],
      ['Možete li mi ih zamijeniti?', 'Can you exchange them for me?', 'Could you exchange them for me?', 'Can you swap them for me?', 'Could you replace them for me?'],
      ['Mašina je još pod garancijom.', 'The machine is still under guarantee.', 'The machine is still under warranty.', 'The washing machine is still under warranty.'],
      ['Kutija je stigla oštećena.', 'The box arrived damaged.', 'The box came damaged.'],
      ['Imate li ovo u većoj veličini?', 'Do you have this in a bigger size?', 'Do you have this in a larger size?', 'Have you got this in a bigger size?'],
      ['Bez računa nema povrata novca.', 'There is no refund without a receipt.', 'Without a receipt there is no refund.', 'No refund without a receipt.'],
    ]),
    L('Making a complaint', [
      ['žaliti se', 'to complain'],
      ['žalba', 'complaint / appeal', 'complaint', 'appeal'],
      ['usluga', 'service / favour', 'service', 'favour', 'favor'],
      ['nezadovoljan', 'dissatisfied / unhappy', 'dissatisfied', 'unhappy', 'not satisfied'],
      ['poslovođa', 'manager (of a shop)', 'manager', 'shop manager'],
      ['izvinjenje', 'apology'],
    ], [
      ['Želim se žaliti na uslugu.', 'I want to complain about the service.', 'I would like to complain about the service.'],
      ['Napisali smo žalbu.', 'We wrote a complaint.', 'We have written a complaint.', 'We have filed a complaint.', 'We filed a complaint.'],
      ['Usluga u ovom restoranu je užasna.', 'The service in this restaurant is terrible.', 'The service in this restaurant is awful.', 'The service at this restaurant is terrible.', 'The service at this restaurant is awful.'],
      ['Bio sam jako nezadovoljan.', 'I was very dissatisfied.', 'I was very unhappy.', 'I was really dissatisfied.', '~Bila sam jako nezadovoljna.'],
      ['Mogu li razgovarati s poslovođom?', 'Can I speak to the manager?', 'May I speak to the manager?', 'Could I talk to the manager?', 'Can I talk to the manager?', 'Could I speak to the manager?'],
      ['Očekujem izvinjenje.', 'I expect an apology.'],
    ]),
    L('Shopping online', [
      ['naručiti', 'to order'],
      ['dostava', 'delivery / shipping', 'delivery', 'shipping'],
      ['stići', 'to arrive / to reach / to make it', 'to arrive', 'to reach', 'to make it'],
      ['pošiljka', 'shipment / consignment / package', 'shipment', 'consignment', 'package', 'parcel'],
      ['kupac', 'customer / buyer', 'customer', 'buyer'],
      ['prevara', 'fraud / scam / deception', 'fraud', 'scam', 'deception'],
    ], [
      ['Naručila sam haljinu preko interneta.', 'I ordered a dress online.', 'I have ordered a dress online.', 'I ordered a dress over the internet.', '~Naručio sam haljinu preko interneta.'],
      ['Dostava je besplatna.', 'Delivery is free.', 'The delivery is free.', 'Shipping is free.'],
      ['Pošiljka još nije stigla.', 'The package has not arrived yet.', 'The shipment has not arrived yet.', 'The parcel has not arrived yet.', 'The package has not come yet.'],
      ['Kupac je uvijek u pravu.', 'The customer is always right.'],
      ['Pazi, to je možda prevara.', 'Careful, that might be a scam.', 'Be careful, it may be a scam.', 'Watch out, that could be a scam.', 'Be careful, that might be a scam.', 'Careful, it might be a scam.'],
    ]),
  ], { title: 'Pogrešna veličina', lines: [
    ['Dženita', 'Dobar dan. Prošle sedmice sam naručila jaknu preko vaše stranice.', 'Good afternoon. Last week I ordered a jacket from your website.'],
    ['Prodavač', 'Da, izvolite. Šta nije u redu?', 'Yes, go ahead. What is wrong?'],
    ['Dženita', 'Naručila sam veličinu M, a stigla je XL. I kutija je oštećena.', 'I ordered size M, and XL arrived. And the box is damaged.'],
    ['Prodavač', 'Izvinite, to je naša greška. Možemo vam je zamijeniti.', 'Sorry, that is our mistake. We can exchange it for you.'],
    ['Dženita', 'Koliko će to trajati?', 'How long will that take?'],
    ['Prodavač', 'Nova pošiljka stiže za dva dana. Dostava je besplatna.', 'The new shipment arrives in two days. Delivery is free.'],
    ['Dženita', 'U redu. Ali ako opet ne bude dobra, želim povrat novca.', 'All right. But if it is wrong again, I want a refund.'],
    ['Prodavač', 'Naravno. Još jednom, izvinjavamo se.', 'Of course. Once again, we apologise.'],
  ], q: [['What size did Dženita order?', ['M', 'XL', 'S']], ['When will the new jacket arrive?', ['In two days', 'Tomorrow', 'In a week']], ['What will she ask for if it goes wrong again?', ['A refund', 'A discount', 'A new jacket']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Each other: se</h3>
    <p><b>se</b> can mean “each other”: <b>Vole se</b> (they love each other), <b>Svađaju se</b> (they argue), <b>Pomirili su se</b> (they made up).</p>
    <h3>Sorry</h3>
    <p><b>Izvini</b> / <b>izvinite</b> for small things, <b>oprosti</b> / <b>oprostite</b> to ask forgiveness, and <b>žao mi je</b> for regret or sympathy.</p>
    <h3>Love and like</h3>
    <p><b>Volim te</b> = I love you. <b>Sviđaš mi se</b> = I like you (“you are pleasing to me”). “To fall in love with” is <b>zaljubiti se u</b> + accusative: <b>Zaljubila se u njega.</b></p>
    <h3>Invitations</h3>
    <p><b>Hoćeš li doći…?</b> Will you come…? Answers: <b>Rado!</b> (gladly), <b>Naravno!</b> (of course), <b>Nažalost, ne mogu</b> (unfortunately I cannot).</p>`, [
    L('Invitations', [
      ['pozvati', 'to invite / to call', 'to invite', 'to call'],
      ['poziv', 'invitation / call', 'invitation', 'call'],
      ['proslava', 'celebration / party', 'celebration', 'party'],
      ['rođendan', 'birthday'],
      ['rado', 'gladly / with pleasure', 'gladly', 'with pleasure', 'happily'],
      ['nažalost', 'unfortunately'],
    ], [
      ['Pozvali su nas na večeru.', 'They invited us to dinner.', 'They have invited us to dinner.', 'They invited us for dinner.', 'They have invited us for dinner.'],
      ['Hvala na pozivu!', 'Thanks for the invitation!', 'Thank you for the invitation!', 'Thank you for inviting me!', 'Thanks for inviting me!'],
      ['Proslava je u subotu kod Selme.', "The party is on Saturday at Selma's.", "The celebration is on Saturday at Selma's place.", "The party is at Selma's on Saturday.", "The celebration is on Saturday at Selma's."],
      ['Sretan rođendan!', 'Happy birthday!'],
      ['Rado ću doći.', 'I will gladly come.', 'I would love to come.', 'I will be glad to come.', 'I will happily come.'],
      ['Nažalost, ne mogu doći.', 'Unfortunately, I cannot come.', 'I am afraid I cannot come.', 'Unfortunately, I am not able to come.'],
    ]),
    L('Arguments and apologies', [
      ['svađati se', 'to argue / to quarrel', 'to argue', 'to quarrel', 'to fight'],
      ['oprostiti', 'to forgive'],
      ['izviniti se', 'to apologise', 'to apologize', 'to say sorry'],
      ['krivica', 'fault / blame / guilt', 'fault', 'blame', 'guilt'],
      ['pomiriti se', 'to make up / to reconcile', 'to make up', 'to reconcile', 'to make peace'],
      ['uvrijediti', 'to offend / to hurt (feelings)', 'to offend', 'to hurt', 'to insult'],
    ], [
      ['Stalno se svađaju oko novca.', 'They are always arguing about money.', 'They argue about money all the time.', 'They constantly argue about money.', 'They are constantly arguing about money.'],
      ['Oprosti mi, molim te.', 'Forgive me, please.', 'Please forgive me.'],
      ['Moraš joj se izviniti.', 'You have to apologise to her.', 'You must apologise to her.', 'You have to apologize to her.', 'You must say sorry to her.'],
      ['Nije moja krivica.', 'It is not my fault.', 'It is not my fault at all.'],
      ['Pomirili su se nakon sedam dana.', 'They made up after seven days.', 'They made up after a week.', 'They reconciled after seven days.'],
      ['Nisam te htio uvrijediti.', 'I did not mean to offend you.', 'I did not want to offend you.', 'I did not mean to hurt you.', 'I did not want to hurt you.', '~Nisam te htjela uvrijediti.'],
    ]),
    L('Love', [
      ['ljubav', 'love'],
      ['zaljubiti se', 'to fall in love'],
      ['djevojka', 'girlfriend / girl / young woman', 'girlfriend', 'young woman'],
      ['momak', 'boyfriend / young man / lad', 'boyfriend', 'young man', 'lad'],
      ['veza', 'relationship / connection / link', 'relationship', 'connection', 'link'],
      ['poljubac', 'kiss'],
    ], [
      ['Ljubav nema granica.', 'Love has no limits.', 'Love knows no bounds.', 'Love has no borders.', 'Love knows no limits.'],
      ['Zaljubio se u nju na prvi pogled.', 'He fell in love with her at first sight.'],
      ['Ovo je moja djevojka Lamija.', 'This is my girlfriend Lamija.', 'This is my girlfriend, Lamija.'],
      ['Ima li ona momka?', 'Does she have a boyfriend?', 'Has she got a boyfriend?', '~Da li ona ima momka?'],
      ['U vezi su već tri godine.', 'They have been in a relationship for three years.', 'They have been together for three years.', 'They have been in a relationship for three years already.', 'They have been together for three years now.'],
      ['Dao joj je poljubac za laku noć.', 'He gave her a goodnight kiss.', 'He gave her a kiss goodnight.', 'He gave her a good night kiss.'],
    ]),
  ], { title: 'Pomirenje', lines: [
    ['Edin', 'Aida, mogu li razgovarati s tobom?', 'Aida, can I talk to you?'],
    ['Aida', 'Ako moraš. Još sam ljuta zbog subote.', 'If you must. I am still angry about Saturday.'],
    ['Edin', 'Znam. Zaboravio sam tvoj rođendan i to nije u redu.', 'I know. I forgot your birthday and that is not right.'],
    ['Aida', 'Cijelo veče sam te čekala na proslavi.', 'I waited for you all evening at the party.'],
    ['Edin', 'Bio sam na poslu do ponoći, ali to nije izgovor. Oprosti mi.', 'I was at work until midnight, but that is no excuse. Forgive me.'],
    ['Aida', 'Dobro, oprošteno ti je. Ali sljedeće godine…', 'All right, you are forgiven. But next year…'],
    ['Edin', 'Sljedeće godine te vodim na večeru u Mostar. Obećavam!', 'Next year I am taking you to dinner in Mostar. I promise!'],
  ], q: [['Why is Aida angry?', ['Edin forgot her birthday', 'Edin was rude to her friend', 'Edin lost her phone']], ['Where was Edin that evening?', ['At work', 'In Mostar', 'At a football match']], ['What does Edin promise?', ['A dinner in Mostar next year', 'A new phone', 'A trip to the sea']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>By someone: the genitive</h3>
    <p>The author goes in the genitive: <b>roman Meše Selimovića</b> (a novel by Meša Selimović), <b>pjesma Safeta Isovića</b>. Women's surnames in <b>-ić</b> do not change: <b>knjiga Jasmine Musabegović</b>.</p>
    <h3>Sevdah</h3>
    <p><b>Sevdah</b> is longing, love and melancholy at once; a <b>sevdalinka</b> is a song full of it. You will hear people say <b>Ovo je pravi sevdah</b> about something that moves them.</p>
    <h3>Ordinal numbers</h3>
    <p><b>prvi, drugi, treći, četvrti, peti…</b> They behave like adjectives: <b>prvo poglavlje, druga predstava, u devetnaestom vijeku</b>.</p>`, [
    L('Film and theatre', [
      ['pozorište', 'theatre / theater', 'theatre', 'theater'],
      ['predstava', 'play / performance / show', 'play', 'performance', 'show'],
      ['glumac', 'actor'],
      ['ulaznica', 'ticket (for entry)', 'ticket', 'admission ticket'],
      ['režiser', 'director (film, theatre)', 'director'],
      ['festival', 'festival'],
    ], [
      ['Hoćemo li večeras u pozorište?', 'Shall we go to the theatre tonight?', 'Shall we go to the theatre this evening?', 'Do you want to go to the theatre tonight?'],
      ['Predstava je bila odlična.', 'The play was excellent.', 'The performance was excellent.', 'The show was great.', 'The play was great.', 'The show was excellent.'],
      ['On je poznat glumac.', 'He is a famous actor.', 'He is a well-known actor.'],
      ['Ulaznice su rasprodate.', 'The tickets are sold out.', 'Tickets are sold out.', 'The tickets have sold out.'],
      ['Režiser filma je iz Sarajeva.', 'The director of the film is from Sarajevo.', "The film's director is from Sarajevo.", 'The director of the movie is from Sarajevo.'],
      ['Filmski festival je svakog augusta.', 'The film festival is every August.', 'The film festival takes place every August.', 'The film festival is held every August.'],
    ]),
    L('Books', [
      ['roman', 'novel'],
      ['pisac', 'writer / author', 'writer', 'author'],
      ['priča', 'story / tale', 'story', 'tale'],
      ['poglavlje', 'chapter'],
      ['biblioteka', 'library'],
      ['pjesma', 'song / poem', 'song', 'poem'],
    ], [
      ['Čitam roman Meše Selimovića.', 'I am reading a novel by Meša Selimović.', 'I am reading a novel by Mesa Selimovic.', 'I am reading a Meša Selimović novel.'],
      ['Ivo Andrić je poznat pisac.', 'Ivo Andrić is a famous writer.', 'Ivo Andric is a famous writer.', 'Ivo Andrić is a well-known writer.', 'Ivo Andric is a well-known writer.'],
      ['Ispričaj mi neku priču.', 'Tell me a story.', 'Tell me some story.'],
      ['Pročitala sam samo prvo poglavlje.', 'I have read only the first chapter.', 'I only read the first chapter.', 'I have only read the first chapter.', '~Pročitao sam samo prvo poglavlje.'],
      ['Biblioteka je otvorena do osam.', 'The library is open until eight.', 'The library is open till eight.'],
      ['Ova pjesma je o ljubavi.', 'This song is about love.', 'This poem is about love.'],
    ]),
    L('Music and art', [
      ['sevdalinka', 'sevdalinka (Bosnian love song)', 'sevdalinka', 'love song'],
      ['pjevač', 'singer (man)', 'singer'],
      ['koncert', 'concert'],
      ['slika', 'picture / painting / image', 'picture', 'painting', 'image', 'photo'],
      ['izložba', 'exhibition / show', 'exhibition', 'exhibit'],
      ['umjetnost', 'art'],
    ], [
      ['Sevdalinke su tužne, ali lijepe.', 'Sevdalinkas are sad, but beautiful.', 'Sevdalinka songs are sad but beautiful.', 'Sevdalinkas are sad but beautiful.', 'Sevdalinka songs are sad, but beautiful.'],
      ['Moj omiljeni pjevač je Safet Isović.', 'My favourite singer is Safet Isović.', 'My favourite singer is Safet Isovic.'],
      ['Koncert počinje u osam.', 'The concert starts at eight.', 'The concert begins at eight.'],
      ['Ova slika je iz devetnaestog vijeka.', 'This painting is from the nineteenth century.', 'This picture is from the nineteenth century.', 'This painting dates from the nineteenth century.'],
      ['Izložba je u Historijskom muzeju.', 'The exhibition is in the History Museum.', 'The exhibition is at the History Museum.', 'The exhibition is at the Historical Museum.', 'The exhibition is in the Historical Museum.'],
      ['Umjetnost je moj život.', 'Art is my life.'],
    ]),
  ], { title: 'Večer sevdaha', lines: [
    ['Merima', 'Jesi li ikad bio na koncertu sevdalinki?', 'Have you ever been to a sevdalinka concert?'],
    ['John', 'Nisam. Šta je to tačno, sevdalinka?', 'No. What exactly is a sevdalinka?'],
    ['Merima', 'Stara bosanska pjesma o ljubavi. Obično je tužna.', 'An old Bosnian song about love. Usually it is sad.'],
    ['John', 'Tužna? Zašto bih išao slušati tužne pjesme?', 'Sad? Why would I go and listen to sad songs?'],
    ['Merima', 'Jer je to sevdah. Kad ga čuješ, razumjet ćeš.', 'Because that is sevdah. When you hear it, you will understand.'],
    ['John', 'Dobro, uvjerila si me. Imaš li ulaznice?', 'All right, you have convinced me. Do you have tickets?'],
    ['Merima', 'Imam dvije, u prvom redu. Koncert je u Narodnom pozorištu.', 'I have two, in the front row. The concert is at the National Theatre.'],
  ], q: [['What is a sevdalinka about?', ['Love', 'War', 'Food']], ['Where are their seats?', ['In the front row', 'At the back', 'On the balcony']], ['Where is the concert?', ['At the National Theatre', 'In a café', 'In the park']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>Helping: the dative</h3>
    <p><b>pomagati</b> and <b>pomoći</b> take the dative: <b>pomažem nani</b>, <b>pomažemo starijim osobama</b>. The plural dative ends in <b>-ima</b> or <b>-ama</b>.</p>
    <h3>Forbidden and allowed</h3>
    <p>Signs use <b>zabranjeno</b> (forbidden) and <b>dozvoljeno</b> (allowed) with a noun: <b>Zabranjeno pušenje. Zabranjeno parkiranje.</b> Nouns in <b>-nje</b> are made from verbs: <b>pušiti → pušenje</b>.</p>
    <h3>Local government</h3>
    <p>Bosnia and Herzegovina is divided into <b>općine</b> (municipalities). You go to the <b>općina</b> for documents; a town has a <b>gradonačelnik</b> (mayor). Neighbourhoods are <b>mjesne zajednice</b>.</p>`, [
    L('Volunteering', [
      ['volonter', 'volunteer'],
      ['pomagati', 'to help'],
      ['udruženje', 'association / society', 'association', 'society'],
      ['donirati', 'to donate'],
      ['akcija', 'campaign / action / sale', 'campaign', 'action', 'drive', 'sale'],
      ['zajednica', 'community'],
    ], [
      ['Radim kao volonter u narodnoj kuhinji.', 'I work as a volunteer in a soup kitchen.', 'I volunteer at a soup kitchen.', 'I work as a volunteer at the soup kitchen.', 'I volunteer in a soup kitchen.'],
      ['Volim pomagati drugima.', 'I like helping others.', 'I love helping others.', 'I like to help others.', 'I like helping other people.'],
      ['Naše udruženje pomaže starijim osobama.', 'Our association helps elderly people.', 'Our association helps older people.', 'Our association helps the elderly.'],
      ['Donirali smo krv.', 'We donated blood.', 'We have donated blood.', 'We gave blood.'],
      ['U subotu je akcija čišćenja parka.', 'On Saturday there is a park clean-up.', 'There is a park clean-up on Saturday.', 'On Saturday there is a campaign to clean the park.'],
      ['Naša zajednica je mala, ali složna.', 'Our community is small, but united.', 'Our community is small but united.', 'Our community is small but close-knit.'],
    ]),
    L('Your town', [
      ['općina', 'municipality / town hall', 'municipality', 'town hall', 'council'],
      ['gradonačelnik', 'mayor'],
      ['stanovnik', 'inhabitant / resident', 'inhabitant', 'resident'],
      ['čaršija', 'old town / bazaar', 'old town', 'bazaar', 'town centre'],
      ['trotoar', 'pavement / sidewalk', 'pavement', 'sidewalk'],
      ['saobraćaj', 'traffic'],
    ], [
      ['Moram ići u općinu po dokumente.', 'I have to go to the municipality for documents.', 'I need to go to the town hall for some documents.', 'I have to go to the municipal office for documents.', 'I have to go to the town hall for documents.'],
      ['Gradonačelnik je otvorio novi park.', 'The mayor opened a new park.', 'The mayor has opened a new park.'],
      ['Tuzla ima oko sto hiljada stanovnika.', 'Tuzla has about a hundred thousand inhabitants.', 'Tuzla has around one hundred thousand inhabitants.', 'Tuzla has about one hundred thousand residents.', 'Tuzla has about a hundred thousand people.'],
      ['Navečer šetamo po čaršiji.', 'In the evening we walk around the old town.', 'We stroll around the old town in the evening.', 'In the evening we walk through the bazaar.', 'In the evening we take a walk in the old town.'],
      ['Auta parkiraju na trotoaru.', 'Cars park on the pavement.', 'Cars park on the sidewalk.', 'Cars are parked on the pavement.'],
      ['Saobraćaj je u centru užasan.', 'The traffic in the centre is terrible.', 'Traffic in the centre is awful.', 'The traffic downtown is terrible.', '=U centru je saobraćaj užasan.'],
    ]),
    L('Rules and laws', [
      ['zakon', 'law / act', 'law', 'act'],
      ['pravilo', 'rule'],
      ['zabranjeno', 'forbidden / prohibited', 'forbidden', 'prohibited', 'not allowed'],
      ['kazna', 'fine / punishment / penalty', 'fine', 'punishment', 'penalty'],
      ['dozvoljeno', 'allowed / permitted', 'allowed', 'permitted'],
      ['policija', 'police'],
    ], [
      ['Svi moraju poštovati zakon.', 'Everyone must respect the law.', 'Everyone has to obey the law.', 'Everybody must respect the law.', 'Everyone must obey the law.'],
      ['To je protiv pravila.', 'That is against the rules.', 'It is against the rules.'],
      ['Ovdje je zabranjeno pušenje.', 'Smoking is forbidden here.', 'Smoking is not allowed here.', 'Smoking is prohibited here.', 'No smoking here.'],
      ['Platio je kaznu za parkiranje.', 'He paid a parking fine.', 'He paid a fine for parking.', 'He paid the parking fine.'],
      ['Je li ovdje dozvoljeno parkiranje?', 'Is parking allowed here?', 'Is parking permitted here?', 'Is it allowed to park here?'],
      ['Pozvali smo policiju.', 'We called the police.', 'We have called the police.'],
    ]),
  ], { title: 'Akcija u komšiluku', lines: [
    ['Senad', 'Komšinice, u subotu je akcija čišćenja parka. Hoćete li doći?', 'Neighbour, on Saturday there is a park clean-up. Will you come?'],
    ['Fatima', 'Ko je organizuje?', 'Who is organising it?'],
    ['Senad', 'Naša mjesna zajednica i jedno udruženje mladih.', 'Our local community and a youth association.'],
    ['Fatima', 'Krajnje je vrijeme! Park je pun smeća.', 'It is high time! The park is full of rubbish.'],
    ['Senad', 'Općina daje vreće i rukavice, a pekara iz čaršije donira burek.', 'The municipality is giving bags and gloves, and the bakery from the old town is donating burek.'],
    ['Fatima', 'Onda sigurno dolazim. I povest ću unuke.', 'Then I am definitely coming. And I will bring my grandchildren.'],
    ['Senad', 'Odlično. Počinjemo u devet, ispred škole.', 'Excellent. We start at nine, in front of the school.'],
  ], q: [['What is happening on Saturday?', ['A park clean-up', 'A concert', 'A football match']], ['What is the bakery donating?', ['Burek', 'Bags and gloves', 'Money']], ['Where do they meet?', ['In front of the school', 'At the municipality', 'At the bakery']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>Lend and borrow</h3>
    <p><b>posuditi</b> means both: <b>Posudi mi novac</b> (lend me money), <b>Posudio sam novac od brata</b> (I borrowed money from my brother). <b>od</b> + genitive marks who you borrow from.</p>
    <h3>Owing</h3>
    <p><b>dugovati</b>: <b>dugujem, duguješ, duguje…</b> <b>Koliko ti dugujem?</b> How much do I owe you?</p>
    <h3>Prices go up</h3>
    <p><b>poskupjeti</b> (to get more expensive) and <b>pojeftiniti</b> (to get cheaper) are verbs: <b>Hljeb je poskupio.</b> Prices <b>rastu</b> (rise) or <b>padaju</b> (fall).</p>`, [
    L('Saving', [
      ['štedjeti', 'to save (money)', 'to save'],
      ['ušteđevina', 'savings'],
      ['budžet', 'budget'],
      ['trošiti', 'to spend / to use up', 'to spend', 'to use up'],
      ['potrošnja', 'consumption / spending', 'consumption', 'spending', 'use'],
      ['kasica', 'piggy bank / money box', 'piggy bank', 'money box'],
    ], [
      ['Štedimo za auto.', 'We are saving for a car.', 'We are saving up for a car.', 'We save for a car.'],
      ['Potrošili smo svu ušteđevinu.', 'We spent all our savings.', 'We have spent all our savings.', 'We spent all the savings.'],
      ['Imamo mali budžet za odmor.', 'We have a small budget for the holiday.', 'We have a small holiday budget.', 'We have a small budget for our holiday.', 'We have a small budget for the vacation.'],
      ['Previše trošiš na odjeću.', 'You spend too much on clothes.'],
      ['Potrošnja struje je zimi veća.', 'Electricity consumption is higher in winter.', 'Power consumption is higher in winter.', 'We use more electricity in winter.'],
      ['Djeca stavljaju novčiće u kasicu.', 'The children put coins in the piggy bank.', 'The children put coins into the piggy bank.', 'The kids put coins in the money box.', 'The children put coins in the money box.'],
    ]),
    L('Prices and income', [
      ['cijena', 'price'],
      ['poskupjeti', 'to go up in price / to get more expensive', 'to go up in price', 'to get more expensive', 'to become more expensive'],
      ['zarađivati', 'to earn'],
      ['primanja', 'income / earnings', 'income', 'earnings'],
      ['porez', 'tax'],
      ['penzija', 'pension / retirement', 'pension', 'retirement'],
    ], [
      ['Cijene stalno rastu.', 'Prices keep rising.', 'Prices are constantly rising.', 'Prices are always going up.', 'Prices keep going up.'],
      ['Hljeb je opet poskupio.', 'Bread has gone up in price again.', 'Bread has become more expensive again.', 'Bread got more expensive again.'],
      ['Koliko zarađuješ mjesečno?', 'How much do you earn a month?', 'How much do you earn per month?', 'How much do you make a month?'],
      ['Primanja su mala, a troškovi veliki.', 'Income is low, and costs are high.', 'The income is small and the costs are big.', 'Income is low and costs are high.', 'Earnings are low and expenses are high.'],
      ['Svi plaćamo porez.', 'We all pay taxes.', 'We all pay tax.', 'All of us pay taxes.'],
      ['Moj djed je u penziji.', 'My grandfather is retired.', 'My grandfather is in retirement.', 'My grandpa is retired.'],
    ]),
    L('Lending and paying', [
      ['posuditi', 'to lend / to borrow', 'to lend', 'to borrow'],
      ['dug', 'debt'],
      ['dugovati', 'to owe'],
      ['kamata', 'interest (on money)', 'interest'],
      ['gotovina', 'cash'],
      ['novčanik', 'wallet / purse', 'wallet', 'purse'],
    ], [
      ['Možeš li mi posuditi dvadeset maraka?', 'Can you lend me twenty marks?', 'Could you lend me twenty marks?', 'Can I borrow twenty marks?'],
      ['Vratit ću ti sutra.', 'I will pay you back tomorrow.', 'I will give it back to you tomorrow.', 'I will return it to you tomorrow.'],
      ['Nemam dugova.', 'I have no debts.', 'I do not have any debts.', 'I have no debt.'],
      ['Koliko ti dugujem?', 'How much do I owe you?'],
      ['Kamata na kredit je visoka.', 'The interest on the loan is high.', 'The interest rate on the loan is high.', 'The loan interest is high.'],
      ['Plaćam samo gotovinom.', 'I only pay in cash.', 'I pay only in cash.', 'I only pay cash.', 'I pay in cash only.'],
      ['Izgubio sam novčanik.', 'I have lost my wallet.', 'I lost my wallet.', '~Izgubila sam novčanik.'],
    ]),
  ], { title: 'Kraj mjeseca', lines: [
    ['Armin', 'Brate, možeš li mi posuditi pedeset maraka do plate?', 'Mate, can you lend me fifty marks until payday?'],
    ['Haris', 'Opet? Već mi duguješ trideset od prošlog mjeseca.', 'Again? You already owe me thirty from last month.'],
    ['Armin', 'Znam, znam. Ali kirija je poskupjela, a i struja.', 'I know, I know. But the rent has gone up, and the electricity too.'],
    ['Haris', 'Moraš napraviti budžet. Previše trošiš na kafiće.', 'You need to make a budget. You spend too much on cafés.'],
    ['Armin', 'Kahva je jedino zadovoljstvo koje imam!', 'Coffee is the only pleasure I have!'],
    ['Haris', 'Dobro, evo ti osamdeset. Ali vraćaš sve petnaestog.', 'All right, here is eighty. But you pay it all back on the fifteenth.'],
    ['Armin', 'Obećavam. A kahva je danas na mene!', 'I promise. And today the coffee is on me!'],
  ], q: [['How much did Armin already owe?', ['Thirty marks', 'Fifty marks', 'Eighty marks']], ['What does Haris say Armin spends too much on?', ['Cafés', 'Clothes', 'Rent']], ['When must Armin pay it back?', ['On the fifteenth', 'Tomorrow', 'Next year']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>Would: bih, bi, bismo</h3>
    <p>The conditional is <b>bih, bi, bi, bismo, biste, bi</b> + the past form: <b>volio bih</b> (I would love, a man), <b>voljela bih</b> (a woman), <b>išli bismo</b> (we would go).</p>
    <h3>If I had</h3>
    <p>For things that are not real, use <b>kad bih</b> + past form, or <b>da</b> + present: <b>Kad bih imao novca, putovao bih.</b> = <b>Da imam novca, putovao bih.</b> “If I were you” is <b>Da sam na tvom mjestu…</b></p>
    <h3>Hoping</h3>
    <p><b>nadati se</b> + <b>da</b>: <b>Nadam se da ćeš doći</b> (I hope you will come).</p>`, [
    L('Wishes', [
      ['želja', 'wish / desire', 'wish', 'desire'],
      ['volio bih', 'I would love / I would like (man)', 'I would love', 'I would like'],
      ['sanjati', 'to dream'],
      ['san', 'dream / sleep', 'dream', 'sleep'],
      ['nadati se', 'to hope'],
      ['ostvariti', 'to achieve / to make come true / to realise', 'to achieve', 'to make come true', 'to realise', 'to realize', 'to fulfil'],
    ], [
      ['Moja najveća želja je putovati po svijetu.', 'My biggest wish is to travel the world.', 'My greatest wish is to travel around the world.', 'My biggest wish is to travel around the world.', 'My greatest wish is to travel the world.'],
      ['Volio bih živjeti pored mora.', 'I would love to live by the sea.', 'I would like to live by the sea.', 'I would love to live near the sea.', '~Voljela bih živjeti pored mora.'],
      ['Sinoć sam sanjao čudan san.', 'Last night I had a strange dream.', 'Last night I dreamt a strange dream.', 'I had a strange dream last night.', '~Sinoć sam sanjala čudan san.'],
      ['Nadam se da ćeš doći.', 'I hope you will come.', 'I hope that you will come.', 'I hope you come.'],
      ['Ostvarila je svoj san.', 'She made her dream come true.', 'She achieved her dream.', 'She fulfilled her dream.', 'She realised her dream.'],
    ]),
    L('What would you do?', [
      ['dobiti', 'to get / to receive / to win', 'to get', 'to receive', 'to win'],
      ['lutrija', 'lottery'],
      ['milion', 'million'],
      ['mjesto', 'place / seat / spot', 'place', 'seat', 'spot'],
      ['odlučiti', 'to decide'],
      ['pokloniti', 'to give (as a present) / to give away', 'to give', 'to give away', 'to give as a present'],
    ], [
      ['Šta bi uradio da dobiješ na lutriji?', 'What would you do if you won the lottery?', '~Šta bi uradila da dobiješ na lutriji?'],
      ['Kad bih imao milion maraka, kupio bih kuću na moru.', 'If I had a million marks, I would buy a house by the sea.', 'If I had a million marks, I would buy a house on the coast.', '~Kad bih imala milion maraka, kupila bih kuću na moru.'],
      ['Da sam na tvom mjestu, ne bih to radio.', 'If I were you, I would not do that.', 'If I were in your place, I would not do that.', 'In your place, I would not do it.', 'If I were you, I would not do it.', '~Da sam na tvom mjestu, ne bih to radila.'],
      ['Teško mi je odlučiti.', 'It is hard for me to decide.', 'I find it hard to decide.', 'It is difficult for me to decide.'],
      ['Pola bih poklonio porodici.', 'I would give half to my family.', 'I would give half of it to my family.', '~Pola bih poklonila porodici.'],
    ]),
    L('The future', [
      ['budućnost', 'future'],
      ['jednog dana', 'one day / someday', 'one day', 'someday', 'some day'],
      ['postati', 'to become'],
      ['uspjeh', 'success'],
      ['nada', 'hope'],
      ['karijera', 'career'],
    ], [
      ['Niko ne zna šta donosi budućnost.', 'Nobody knows what the future brings.', 'No one knows what the future holds.', 'Nobody knows what the future will bring.', 'No one knows what the future brings.'],
      ['Jednog dana ću otvoriti svoj kafić.', 'One day I will open my own café.', 'One day I will open my own cafe.', 'Someday I will open my own café.'],
      ['Želi postati pilot.', 'He wants to become a pilot.', 'She wants to become a pilot.', 'He wants to be a pilot.', 'She wants to be a pilot.'],
      ['Želim ti puno uspjeha!', 'I wish you lots of success!', 'I wish you much success!', 'I wish you every success!', 'I wish you a lot of success!'],
      ['Nada umire posljednja.', 'Hope dies last.', 'Hope is the last to die.'],
      ['Važna mi je karijera.', 'My career is important to me.', 'Career is important to me.', '=Karijera mi je važna.'],
    ]),
  ], { title: 'Kad bih dobio milion', lines: [
    ['Tarik', 'Šta bi uradila da dobiješ milion maraka na lutriji?', 'What would you do if you won a million marks in the lottery?'],
    ['Belma', 'Prvo bih platila kredit za stan. A onda bih putovala.', 'First I would pay off the loan for the flat. And then I would travel.'],
    ['Tarik', 'Gdje?', 'Where?'],
    ['Belma', 'U Japan. To mi je san od djetinjstva. A ti?', 'To Japan. That has been my dream since childhood. And you?'],
    ['Tarik', 'Ja bih kupio staru kuću u Počitelju i otvorio malu kafanu.', 'I would buy an old house in Počitelj and open a small tavern.'],
    ['Belma', 'Kafanu? Pa ti ne znaš ni kahvu skuhati!', 'A tavern? But you cannot even make coffee!'],
    ['Tarik', 'Za milion maraka zaposlio bih nekoga ko zna!', 'For a million marks I would hire someone who does!'],
  ], q: [['What would Belma do first?', ['Pay off the loan', 'Travel to Japan', 'Buy a house']], ['Where would Belma travel?', ['To Japan', 'To Turkey', 'To Počitelj']], ['What would Tarik open?', ['A small tavern', 'A shop', 'A hotel']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>Something happened</h3>
    <p><b>desiti se</b> (or <b>dogoditi se</b>) = to happen: <b>Šta se desilo?</b> The thing that happened is the subject: <b>Desila se nesreća.</b></p>
    <h3>Reported speech</h3>
    <p>Bosnian keeps the original tense: <b>Rekao je da će zakasniti</b> (he said he “will” be late). Yes/no questions use <b>da li</b>: <b>Pitala me da li imam vremena.</b></p>
    <h3>While and suddenly</h3>
    <p><b>dok</b> = while: <b>Dok sam spavao, neko je pokucao.</b> <b>odjednom</b> = suddenly. The ongoing verb sets the scene, the finished verb tells what happened.</p>`, [
    L('Accidents', [
      ['nesreća', 'accident / misfortune', 'accident', 'misfortune', 'bad luck'],
      ['povrijediti se', 'to get hurt / to injure oneself', 'to get hurt', 'to injure oneself', 'to hurt oneself'],
      ['pasti', 'to fall'],
      ['udariti', 'to hit / to strike', 'to hit', 'to strike', 'to crash into'],
      ['hitna pomoć', 'ambulance / emergency services', 'ambulance', 'emergency services'],
      ['srećom', 'luckily / fortunately', 'luckily', 'fortunately'],
    ], [
      ['Jučer se desila nesreća na autoputu.', 'Yesterday there was an accident on the motorway.', 'There was an accident on the highway yesterday.', 'An accident happened on the motorway yesterday.', 'Yesterday an accident happened on the highway.'],
      ['Pao je s bicikla i povrijedio se.', 'He fell off his bike and hurt himself.', 'He fell off the bicycle and got hurt.', 'He fell off his bicycle and hurt himself.', 'He fell off his bike and got hurt.'],
      ['Auto je udario u drvo.', 'The car hit a tree.', 'The car crashed into a tree.'],
      ['Odmah smo zvali hitnu pomoć.', 'We called an ambulance straight away.', 'We called an ambulance immediately.', 'We called the ambulance right away.'],
      ['Srećom, niko nije povrijeđen.', 'Luckily, nobody was hurt.', 'Fortunately, no one was injured.', 'Luckily, no one was hurt.', 'Fortunately, nobody was hurt.'],
    ]),
    L('Surprises', [
      ['iznenađenje', 'surprise'],
      ['odjednom', 'suddenly / all of a sudden', 'suddenly', 'all of a sudden'],
      ['desiti se', 'to happen'],
      ['vjerovati', 'to believe / to trust', 'to believe', 'to trust'],
      ['čudno', 'strange / strangely / odd', 'strange', 'strangely', 'odd', 'weird'],
      ['slučajno', 'by chance / accidentally', 'by chance', 'accidentally', 'by accident'],
    ], [
      ['Kakvo iznenađenje!', 'What a surprise!'],
      ['Odjednom je nestalo struje.', 'Suddenly the power went off.', 'All of a sudden the electricity went out.', 'Suddenly the power went out.'],
      ['Šta se desilo?', 'What happened?', 'What has happened?'],
      ['Ne mogu vjerovati!', 'I cannot believe it!', 'I can not believe it!'],
      ['Čudno, vrata su otvorena.', 'Strange, the door is open.', 'That is strange, the door is open.', 'How strange, the door is open.'],
      ['Slučajno smo se sreli u Mostaru.', 'We met by chance in Mostar.', 'We bumped into each other in Mostar.', 'We ran into each other in Mostar by chance.', 'We happened to meet in Mostar.'],
    ]),
    L('What people said', [
      ['reći', 'to say / to tell', 'to say', 'to tell'],
      ['pitati', 'to ask'],
      ['odgovoriti', 'to answer / to reply', 'to answer', 'to reply'],
      ['objasniti', 'to explain'],
      ['obećati', 'to promise'],
      ['šapnuti', 'to whisper'],
    ], [
      ['Rekao je da će zakasniti.', 'He said that he would be late.', 'He said he would be late.'],
      ['Pitala me da li imam vremena.', 'She asked me if I had time.', 'She asked me whether I had time.', 'She asked me if I had any time.'],
      ['Nije mi odgovorio na poruku.', 'He did not reply to my message.', 'He has not answered my message.', 'He did not answer my message.', 'He has not replied to my message.'],
      ['Objasnila nam je kako doći do stanice.', 'She explained to us how to get to the station.', 'She explained how to get to the station.'],
      ['Obećao si da ćeš nazvati!', 'You promised that you would call!', 'You promised you would call!', 'You promised to call!', '~Obećala si da ćeš nazvati!'],
      ['Šapnuo mi je nešto na uho.', 'He whispered something in my ear.', 'He whispered something into my ear.'],
    ]),
  ], { title: 'Čudna noć', lines: [
    ['Alma', 'Nećeš vjerovati šta mi se sinoć desilo!', 'You will not believe what happened to me last night!'],
    ['Lejla', 'Šta? Pričaj!', 'What? Tell me!'],
    ['Alma', 'Gledala sam film sama kod kuće. Odjednom je nestalo struje.', 'I was watching a film alone at home. Suddenly the power went off.'],
    ['Lejla', 'Uh, to je strašno.', 'Ugh, that is scary.'],
    ['Alma', 'A onda je neko pokucao na vrata. Tri puta.', 'And then someone knocked at the door. Three times.'],
    ['Lejla', 'I ko je bio?', 'And who was it?'],
    ['Alma', 'Komšija Fikret, sa svijećom i kolačima. Rekao je da mu je bilo dosadno u mraku!', 'Our neighbour Fikret, with a candle and cakes. He said he was bored in the dark!'],
  ], q: [['What was Alma doing?', ['Watching a film', 'Reading a book', 'Cooking']], ['How many times did someone knock?', ['Three times', 'Once', 'Twice']], ['What did Fikret bring?', ['A candle and cakes', 'A torch', 'Coffee']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>Don't: nemoj</h3>
    <p><b>nemoj</b> (to one person) and <b>nemojte</b> (to several, or politely) + infinitive: <b>Nemoj se brinuti!</b> <b>Nemojte kasniti!</b> You can also say <b>Ne brini!</b></p>
    <h3>You'd better</h3>
    <p><b>Bolje je da</b> + present: <b>Bolje je da ostaneš kod kuće</b> (you had better stay at home). <b>Trebao bi / trebala bi</b> is softer.</p>
    <h3>It is worth it</h3>
    <p><b>vrijedi</b> + infinitive = it is worth doing: <b>Vrijedi posjetiti Jajce.</b> <b>Isplati se</b> = it pays off.</p>
    <h3>Suggesting</h3>
    <p><b>Predlažem da…</b> I suggest that…; <b>Šta kažeš na…?</b> What do you say to…?</p>`, [
    L('Giving advice', [
      ['savjet', 'advice / tip', 'advice', 'tip', 'piece of advice'],
      ['savjetovati', 'to advise'],
      ['predložiti', 'to suggest / to propose', 'to suggest', 'to propose'],
      ['bolje', 'better (adverb)', 'better'],
      ['nemoj', "don't", 'do not'],
      ['pokušati', 'to try / to attempt', 'to try', 'to attempt'],
    ], [
      ['Trebam tvoj savjet.', 'I need your advice.', '~Treba mi tvoj savjet.'],
      ['Savjetovao mi je da odem ljekaru.', 'He advised me to go to the doctor.', 'He advised me to see a doctor.', 'He advised me to go to a doctor.'],
      ['Predlažem da idemo vozom.', 'I suggest we go by train.', 'I suggest that we go by train.', 'I suggest going by train.', 'I suggest we take the train.'],
      ['Bolje je da ostaneš kod kuće.', 'You had better stay at home.', 'It is better for you to stay at home.', 'It is better if you stay home.', 'You had better stay home.', 'It is better if you stay at home.'],
      ['Nemoj se brinuti!', 'Do not worry!'],
      ['Pokušaj još jednom.', 'Try once more.', 'Try again.', 'Try one more time.'],
    ]),
    L('Stress and problems', [
      ['stres', 'stress'],
      ['brinuti se', 'to worry'],
      ['opustiti se', 'to relax'],
      ['riješiti', 'to solve / to sort out', 'to solve', 'to sort out', 'to resolve'],
      ['pritisak', 'pressure'],
      ['odmoriti se', 'to rest / to have a rest', 'to rest', 'to have a rest', 'to take a rest'],
    ], [
      ['Na poslu imam puno stresa.', 'I have a lot of stress at work.', 'I am under a lot of stress at work.', 'There is a lot of stress at work.', 'I have lots of stress at work.'],
      ['Ne brini se, sve će biti u redu.', 'Do not worry, everything will be fine.', 'Do not worry, everything will be all right.', 'Do not worry, everything will be OK.', 'Do not worry, it will all be fine.'],
      ['Moraš se malo opustiti.', 'You need to relax a bit.', 'You have to relax a little.', 'You must relax a little.', 'You need to relax a little.'],
      ['Riješit ćemo to zajedno.', 'We will solve it together.', 'We will sort it out together.', 'We will solve this together.'],
      ['Pod velikim sam pritiskom.', 'I am under a lot of pressure.', 'I am under great pressure.', 'I am under heavy pressure.'],
      ['Odmori se malo, radiš previše.', 'Rest a little, you work too much.', 'Have a rest, you are working too much.', 'Take a little rest, you work too much.', 'Rest a bit, you work too much.'],
    ]),
    L('Recommendations', [
      ['preporučiti', 'to recommend'],
      ['preporuka', 'recommendation / reference', 'recommendation', 'reference'],
      ['vrijedi', 'it is worth / it is valid', 'it is worth', 'is worth', 'it is valid'],
      ['obavezno', 'definitely / without fail / compulsory', 'definitely', 'without fail', 'compulsory', 'obligatory'],
      ['izbjegavati', 'to avoid'],
      ['isplatiti se', 'to pay off / to be worth it', 'to pay off', 'to be worth it'],
    ], [
      ['Možete li preporučiti dobar restoran?', 'Can you recommend a good restaurant?', 'Could you recommend a good restaurant?'],
      ['Dobio sam posao na preporuku prijatelja.', "I got the job on a friend's recommendation.", 'I got the job on the recommendation of a friend.', 'I got the job through a recommendation from a friend.', '~Dobila sam posao na preporuku prijatelja.'],
      ['Vrijedi posjetiti Jajce.', 'Jajce is worth visiting.', 'It is worth visiting Jajce.', 'Jajce is worth a visit.'],
      ['Obavezno probaj tufahiju!', 'Be sure to try tufahija!', 'You must try tufahija!', 'Definitely try tufahija!', 'Make sure you try tufahija!'],
      ['Izbjegavaj centar u špici.', 'Avoid the centre at rush hour.', 'Avoid the centre during rush hour.', 'Avoid downtown at rush hour.', 'Avoid the city centre at rush hour.'],
      ['Isplati se čekati.', 'It is worth the wait.', 'It is worth waiting.', 'Waiting pays off.'],
    ]),
  ], { title: 'Savjet starijeg brata', lines: [
    ['Ena', 'Damire, imaš li minutu? Treba mi savjet.', 'Damir, have you got a minute? I need some advice.'],
    ['Damir', 'Naravno, sestro. Šta te muči?', 'Of course, sis. What is bothering you?'],
    ['Ena', 'Ponudili su mi posao u Beču. Plata je tri puta veća.', 'They have offered me a job in Vienna. The salary is three times higher.'],
    ['Damir', 'Pa to je odlično! Gdje je problem?', 'Well, that is excellent! Where is the problem?'],
    ['Ena', 'Ne znam njemački, a ovdje imam sve: vas, prijatelje, Sarajevo…', 'I do not know German, and here I have everything: you, my friends, Sarajevo…'],
    ['Damir', 'Njemački ćeš naučiti. A mi nećemo nigdje. Vozom je Beč blizu.', 'You will learn German. And we are not going anywhere. Vienna is close by train.'],
    ['Ena', 'Misliš da se isplati?', 'You think it is worth it?'],
    ['Damir', 'Mislim da bi žalila ako ne pokušaš. Probaj godinu dana, pa odluči.', 'I think you would regret it if you did not try. Try it for a year, then decide.'],
  ], q: [['Where has Ena been offered a job?', ['In Vienna', 'In Sarajevo', 'In Berlin']], ['What is Ena worried about?', ['Not knowing German and leaving everyone', 'The low salary', 'The long journey']], ['What does Damir advise?', ['Try it for a year', 'Stay in Sarajevo', 'Learn German first']]] }),
);

Object.assign(C.gloss, {
  'želimo': '(we) want', 'grbavici': 'Grbavica (part of Sarajevo)', 'šesto': 'six hundred', 'mjesečno': 'a month / monthly', 'prvom': 'first', 'miran': 'quiet / calm',
  'potpisali': 'signed', 'godinu': 'year', 'ponedjeljka': 'Monday', 'vlage': 'damp', 'pukla': 'burst / cracked', 'plafona': 'ceiling', 'kaplje': 'drips',
  'zidovi': 'walls', 'tanki': 'thin', 'čujem': '(I) hear', 'svaku': 'every', 'buke': 'noise', 'subotu': 'Saturday', 'trebamo': '(we) need', 'spakovao': 'packed (man)',
  'knjige': 'books', 'ćemo': '(we) will', 'uselili': 'moved in', 'prošlog': 'last', 'iseliti': 'to move out (iseliti se)', 'kraja': 'end', 'juna': 'June',
  'polažem': '(I) take (an exam)', 'historije': 'history', 'položila': 'passed (woman)', 'ispite': 'exams', 'dobru': 'good', 'ocjenu': 'grade', 'studira': 'studies',
  'filozofskom': 'philosophy (Filozofski fakultet = Faculty of Philosophy)', 'fakultetu': 'faculty', 'počinje': 'starts / begins', 'možeš': '(you) can',
  'upisala': 'enrolled (woman)', 'njemačkog': 'German', 'kursu': 'course', 'polaznika': 'participants', 'časovi': 'lessons / classes', 'utorkom': 'on Tuesdays',
  'četvrtkom': 'on Thursdays', 'vodi': 'leads / runs', 'radionicu': 'workshop', 'djecu': 'children', 'dobijete': '(you) get', 'potpuno': 'completely',
  'najteži': 'the hardest', 'bosanska': 'Bosnian', 'padeža': 'cases (grammar)', 'potraži': 'look up! / look for!', 'tu': 'that / there', 'rječniku': 'dictionary',
  'brzo': 'quickly / fast', 'napreduješ': '(you) make progress', 'čini': 'makes', 'boj': 'fear! (ne boj se = do not be afraid)', 'grešaka': 'mistakes',
  'patike': 'trainers / sneakers', 'ih': 'them', 'mašina': 'machine', 'pod': 'under', 'garancijom': 'guarantee / warranty', 'stigla': 'arrived',
  'oštećena': 'damaged', 'većoj': 'bigger', 'veličini': 'size', 'računa': 'receipt / bill', 'povrata': 'return (povrat novca = refund)', 'žaliti': 'to complain (žaliti se)',
  'uslugu': 'service', 'napisali': 'wrote', 'žalbu': 'complaint', 'ovom': 'this', 'restoranu': 'restaurant', 'užasna': 'terrible / awful', 'razgovarati': 'to talk / to speak',
  'poslovođom': 'manager', 'očekujem': '(I) expect', 'naručila': 'ordered (woman)', 'haljinu': 'dress', 'besplatna': 'free (of charge)', 'uvijek': 'always',
  'pravu': 'right (u pravu = right)', 'pazi': 'careful! / watch out!', 'pozvali': 'invited / called', 'nas': 'us', 'večeru': 'dinner', 'pozivu': 'invitation',
  'selme': 'Selma (name)', 'stalno': 'constantly / all the time', 'svađaju': 'argue (svađaju se)', 'oprosti': 'forgive!', 'moraš': '(you) must',
  'joj': 'to her / her', 'izviniti': 'to apologise (izviniti se)', 'pomirili': 'made up (pomirili su se)', 'nakon': 'after', 'zaljubio': 'fell in love (zaljubio se, man)',
  'nju': 'her', 'prvi': 'first', 'lamija': 'Lamija (name)', 'momka': 'boyfriend', 'vezi': 'relationship', 'poznat': 'famous / well-known', 'ulaznice': 'tickets',
  'rasprodate': 'sold out', 'filma': 'film', 'filmski': 'film (adjective)', 'svakog': 'every', 'augusta': 'August', 'meše': 'Meša (writer)', 'selimovića': 'Selimović (writer)',
  'ivo': 'Ivo (writer)', 'andrić': 'Andrić (writer)', 'ispričaj': 'tell!', 'neku': 'some', 'priču': 'story', 'pročitala': 'read (woman, finished)', 'prvo': 'first',
  'ljubavi': 'love', 'sevdalinke': 'sevdalinkas (love songs)', 'tužne': 'sad', 'lijepe': 'beautiful', 'omiljeni': 'favourite', 'safet': 'Safet (singer)',
  'isović': 'Isović (singer)', 'devetnaestog': 'nineteenth', 'vijeka': 'century', 'historijskom': 'history (adjective)', 'muzeju': 'museum', 'život': 'life',
  'narodnoj': "people's (narodna kuhinja = soup kitchen)", 'drugima': 'others', 'naše': 'our', 'pomaže': 'helps', 'starijim': 'older / elderly', 'osobama': 'people / persons',
  'donirali': 'donated', 'krv': 'blood', 'čišćenja': 'cleaning', 'parka': 'park', 'mala': 'small', 'složna': 'united / close-knit', 'općinu': 'municipality',
  'dokumente': 'documents', 'otvorio': 'opened', 'novi': 'new', 'hiljada': 'thousand', 'stanovnika': 'inhabitants', 'šetamo': '(we) walk / stroll',
  'čaršiji': 'old town / bazaar', 'auta': 'cars', 'parkiraju': '(they) park', 'trotoaru': 'pavement', 'centru': 'centre', 'užasan': 'terrible / awful', 'svi': 'everyone / all',
  'moraju': '(they) must', 'poštovati': 'to respect / to obey', 'protiv': 'against', 'pravila': 'rules', 'pušenje': 'smoking', 'platio': 'paid', 'kaznu': 'fine',
  'parkiranje': 'parking', 'policiju': 'police', 'štedimo': '(we) save', 'potrošili': 'spent', 'svu': 'all', 'ušteđevinu': 'savings', 'previše': 'too much',
  'trošiš': '(you) spend', 'odjeću': 'clothes', 'stavljaju': '(they) put', 'novčiće': 'coins', 'kasicu': 'piggy bank', 'cijene': 'prices', 'rastu': 'grow / rise',
  'poskupio': 'went up in price', 'zarađuješ': '(you) earn', 'troškovi': 'costs / expenses', 'veliki': 'big / large', 'plaćamo': '(we) pay', 'penziji': 'retirement / pension',
  'vratit': 'return (vratit ću = I will return)', 'dugova': 'debts', 'dugujem': '(I) owe', 'plaćam': '(I) pay', 'gotovinom': 'in cash', 'izgubio': 'lost (man)',
  'najveća': 'the biggest / greatest', 'svijetu': 'world', 'volio': 'would love (volio bih)', 'živjeti': 'to live', 'pored': 'next to / by', 'mora': 'sea',
  'sinoć': 'last night', 'sanjao': 'dreamt (man)', 'čudan': 'strange', 'nadam': '(I) hope (nadam se)', 'ostvarila': 'achieved / made come true (woman)', 'svoj': 'own / her / his',
  'uradio': 'done / did (man)', 'dobiješ': '(you) win / get', 'lutriji': 'lottery', 'imao': 'had (man)', 'kupio': 'bought / would buy (man)', 'moru': 'sea / seaside',
  'tvom': 'your', 'mjestu': 'place', 'teško': 'hard / difficult', 'poklonio': 'gave (as a gift)', 'porodici': 'family', 'niko': 'nobody / no one', 'donosi': 'brings',
  'otvoriti': 'to open', 'kafić': 'café', 'želi': 'wants', 'pilot': 'pilot', 'uspjeha': 'success', 'umire': 'dies', 'posljednja': 'last', 'važna': 'important',
  'desila': 'happened (desila se)', 'autoputu': 'motorway / highway', 'pao': 'fell', 'bicikla': 'bike / bicycle', 'povrijedio': 'hurt (povrijedio se = got hurt)',
  'udario': 'hit / crashed', 'drvo': 'tree / wood', 'hitnu': 'emergency (hitna pomoć = ambulance)', 'pomoć': 'help', 'povrijeđen': 'hurt / injured',
  'nestalo': 'disappeared / ran out', 'desilo': 'happened (desilo se)', 'vrata': 'door', 'sreli': 'met (sreli smo se)', 'rekao': 'said (man)', 'zakasniti': 'to be late',
  'pitala': 'asked (woman)', 'odgovorio': 'answered (man)', 'objasnila': 'explained (woman)', 'stanice': 'station', 'obećao': 'promised (man)', 'šapnuo': 'whispered (man)',
  'nešto': 'something', 'uho': 'ear', 'savjetovao': 'advised (man)', 'odem': '(I) go', 'ljekaru': 'doctor', 'predlažem': '(I) suggest', 'vozom': 'by train',
  'ostaneš': '(you) stay', 'brinuti': 'to worry (brinuti se)', 'pokušaj': 'try!', 'jednom': 'once', 'poslu': 'work', 'stresa': 'stress', 'brini': 'worry! (ne brini = do not worry)',
  'redu': 'order (u redu = all right / fine)', 'opustiti': 'to relax (opustiti se)', 'riješit': 'solve (riješit ćemo = we will solve)', 'zajedno': 'together',
  'velikim': 'great / big', 'pritiskom': 'pressure', 'odmori': 'rest! (odmori se)', 'restoran': 'restaurant', 'preporuku': 'recommendation', 'prijatelja': 'friend',
  'jajce': 'Jajce (town)', 'probaj': 'try! / taste!', 'tufahiju': 'tufahija (stuffed apple dessert)', 'izbjegavaj': 'avoid!', 'centar': 'centre', 'špici': 'rush hour',
  'isplati': 'pays off (isplati se = it is worth it)', 'čekati': 'to wait',
});
})();
