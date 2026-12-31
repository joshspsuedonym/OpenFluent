// OpenFluent: Croatian course, part 2 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as hr.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.hr;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts</h3>
    <p><b>Boli me glava.</b> = My head hurts (“the head hurts me”). For several things: <b>Bole me noge.</b> The person in pain is <b>me, te, ga, je</b>.</p>
    <h3>Must and should</h3>
    <p><b>moram</b> = I must, <b>trebam</b> or <b>trebao bih</b> (man) / <b>trebala bih</b> (woman) = I should. Both take the infinitive: <b>Moraš se odmarati.</b></p>
    <h3>Polite commands</h3>
    <p>To a doctor's patient: <b>uzmite, pijte, ostanite</b> (the <b>vi</b> form). To a friend: <b>uzmi, pij, ostani</b>.</p>`, [
    L('The body', [
      ['glava', 'head'],
      ['ruka', 'arm / hand', 'arm', 'hand'],
      ['noga', 'leg / foot', 'leg', 'foot'],
      ['leđa', 'back (of the body)', 'back'],
      ['trbuh', 'stomach / belly', 'stomach', 'belly', 'tummy'],
      ['zub', 'tooth'],
      ['grlo', 'throat'],
    ], [
      ['Boli me glava.', 'I have a headache.', 'My head hurts.', 'My head aches.'],
      ['Bole me leđa.', 'My back hurts.', 'I have backache.', 'I have a backache.', 'My back aches.'],
      ['Slomio je ruku.', 'He broke his arm.', 'He has broken his arm.', 'He broke his hand.'],
      ['Moram ići zubaru, boli me zub.', 'I have to go to the dentist, I have toothache.', 'I have to go to the dentist, my tooth hurts.', 'I must go to the dentist, my tooth hurts.', 'I need to go to the dentist, I have a toothache.', 'I need to go to the dentist, my tooth hurts.'],
      ['Boli me grlo.', 'I have a sore throat.', 'My throat hurts.'],
      ['Nakon ručka me boli trbuh.', 'My stomach hurts after lunch.', 'I have a stomach ache after lunch.', 'After lunch my stomach hurts.', 'After lunch I have a stomach ache.'],
    ]),
    L('At the doctor', [
      ['bolestan', 'ill / sick', 'ill', 'sick'],
      ['temperatura', 'temperature / fever', 'temperature', 'fever'],
      ['kašalj', 'cough'],
      ['lijek', 'medicine / drug', 'medicine', 'drug', 'medication'],
      ['recept', 'prescription / recipe', 'prescription', 'recipe'],
      ['ljekarna', "pharmacy / chemist's", 'pharmacy', "chemist's", 'drugstore'],
    ], [
      ['Bolestan sam već tri dana.', 'I have been ill for three days.', 'I have been sick for three days.', '~Bolesna sam već tri dana.'],
      ['Imate li temperaturu?', 'Do you have a temperature?', 'Do you have a fever?', 'Have you got a temperature?'],
      ['Imam jak kašalj.', 'I have a bad cough.', 'I have a strong cough.', 'I have a nasty cough.'],
      ['Uzimajte ovaj lijek dvaput dnevno.', 'Take this medicine twice a day.', 'Take this medicine twice daily.'],
      ['Liječnica mi je dala recept.', 'The doctor gave me a prescription.', 'The doctor has given me a prescription.'],
      ['Ljekarna je otvorena do osam.', 'The pharmacy is open until eight.', "The chemist's is open until eight.", 'The pharmacy is open till eight.'],
    ]),
    L('Staying healthy', [
      ['zdrav', 'healthy'],
      ['zdravlje', 'health'],
      ['vježbati', 'to exercise / to practise', 'to exercise', 'to practise', 'to practice', 'to work out'],
      ['pušiti', 'to smoke'],
      ['šetati', 'to walk / to go for a walk', 'to walk', 'to go for a walk', 'to stroll'],
      ['odmarati se', 'to rest'],
    ], [
      ['Zdravlje je najvažnije.', 'Health is the most important thing.', 'Health matters most.', 'Health is what matters most.'],
      ['Vježbam tri puta tjedno.', 'I exercise three times a week.', 'I work out three times a week.'],
      ['Prestao sam pušiti.', 'I have stopped smoking.', 'I stopped smoking.', 'I quit smoking.', 'I have given up smoking.', '~Prestala sam pušiti.'],
      ['Svaku večer šetamo uz more.', 'Every evening we walk along the sea.', 'We go for a walk by the sea every evening.', 'Every evening we walk by the sea.', 'Every evening we take a walk by the sea.'],
      ['Moraš se više odmarati.', 'You must rest more.', 'You need to rest more.', 'You have to rest more.'],
      ['Jedi više povrća, zdravo je.', 'Eat more vegetables, they are healthy.', 'Eat more vegetables, it is healthy.', 'Eat more vegetables, they are good for you.'],
      ['Moj djed je zdrav kao dren.', 'My grandfather is as fit as a fiddle.', 'My grandfather is very healthy.', 'My grandpa is as fit as a fiddle.'],
    ]),
  ], { title: 'Kod liječnice', lines: [
    ['Liječnica', 'Dobar dan. Što vas muči?', 'Good afternoon. What seems to be the problem?'],
    ['Pacijent', 'Boli me grlo i imam temperaturu.', 'I have a sore throat and a temperature.'],
    ['Liječnica', 'Od kada?', 'Since when?'],
    ['Pacijent', 'Od subote. I jako kašljem.', 'Since Saturday. And I am coughing a lot.'],
    ['Liječnica', 'To je gripa. Pijte puno čaja i ostanite tri dana u krevetu.', 'It is flu. Drink a lot of tea and stay in bed for three days.'],
    ['Pacijent', 'A posao? Imam važan sastanak!', 'And work? I have an important meeting!'],
  ], q: [['Since when has he been ill?', ['Since Saturday', 'Since Monday', 'For a week']], ['What should he drink?', ['Tea', 'Juice', 'Coffee']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Leaving and arriving</h3>
    <p><b>polaziti</b> = to leave, <b>stizati</b> = to arrive: <b>Vlak polazi u devet, a stiže u podne.</b> The nouns are <b>polazak</b> and <b>dolazak</b>.</p>
    <h3>Ordinal numbers</h3>
    <p><b>prvi, drugi, treći, četvrti, peti</b> act like adjectives: <b>na trećem katu</b> (on the third floor), <b>s drugog perona</b> (from platform two).</p>
    <h3>Booking</h3>
    <p><b>Htio bih rezervirati sobu.</b> = I would like to book a room. <b>za dvije osobe</b> = for two people, <b>za tri noći</b> = for three nights.</p>`, [
    L('At the station', [
      ['kolodvor', 'station'],
      ['peron', 'platform'],
      ['polazak', 'departure'],
      ['dolazak', 'arrival'],
      ['kasniti', 'to be late', 'to run late'],
      ['povratna karta', 'return ticket', 'round-trip ticket'],
    ], [
      ['S kojeg perona polazi vlak za Osijek?', 'Which platform does the train to Osijek leave from?', 'From which platform does the train to Osijek leave?'],
      ['Vlak kasni dvadeset minuta.', 'The train is twenty minutes late.', 'The train is running twenty minutes late.'],
      ['Jednu povratnu kartu za Rijeku, molim.', 'One return ticket to Rijeka, please.', 'A return ticket to Rijeka, please.', 'A round-trip ticket to Rijeka, please.'],
      ['Polazak je u devet i petnaest.', 'Departure is at nine fifteen.', 'The departure is at quarter past nine.', 'Departure is at a quarter past nine.', 'The departure is at nine fifteen.'],
      ['Kad je dolazak u Split?', 'When is the arrival in Split?', 'When do we arrive in Split?', 'What time do we get to Split?'],
      ['Autobusni kolodvor je blizu.', 'The bus station is close.', 'The bus station is nearby.', 'The bus station is near.'],
    ]),
    L('At the hotel', [
      ['rezervacija', 'reservation / booking', 'reservation', 'booking'],
      ['noćenje', 'overnight stay / night', 'overnight stay', 'night'],
      ['ključ', 'key'],
      ['recepcija', 'reception'],
      ['kat', 'floor / storey', 'floor', 'storey', 'story'],
      ['pogled', 'view / look', 'view', 'look'],
      ['lift', 'lift / elevator', 'lift', 'elevator'],
    ], [
      ['Imam rezervaciju na ime Babić.', 'I have a reservation in the name of Babić.', 'I have a booking under the name Babić.', 'I have a reservation under the name Babić.', 'I have a booking in the name of Babić.'],
      ['Koliko košta noćenje s doručkom?', 'How much is a night with breakfast?', 'How much does a night with breakfast cost?', 'How much is bed and breakfast?'],
      ['Soba je na trećem katu.', 'The room is on the third floor.'],
      ['Ključ možete ostaviti na recepciji.', 'You can leave the key at reception.', 'You can leave the key at the reception desk.', '=Možete ostaviti ključ na recepciji.'],
      ['Soba ima pogled na more.', 'The room has a sea view.', 'The room has a view of the sea.', 'The room looks out on the sea.'],
      ['Lift ne radi.', 'The lift is not working.', 'The elevator is not working.', 'The lift does not work.', 'The elevator does not work.'],
    ]),
    L('Planning a trip', [
      ['rezervirati', 'to book / to reserve', 'to book', 'to reserve'],
      ['let', 'flight'],
      ['putovnica', 'passport'],
      ['granica', 'border'],
      ['turist', 'tourist'],
      ['obala', 'coast / shore', 'coast', 'shore'],
    ], [
      ['Rezervirala sam let za Dubrovnik.', 'I have booked a flight to Dubrovnik.', 'I booked a flight to Dubrovnik.', '~Rezervirao sam let za Dubrovnik.'],
      ['Ne zaboravi putovnicu!', 'Do not forget your passport!', 'Do not forget the passport!'],
      ['Na granici smo čekali sat vremena.', 'We waited an hour at the border.', 'We waited for an hour at the border.', 'At the border we waited for an hour.'],
      ['Ljeti je na obali puno turista.', 'In summer there are a lot of tourists on the coast.', 'There are many tourists on the coast in summer.', 'In summer there are many tourists on the coast.', 'There are a lot of tourists on the coast in summer.'],
      ['Let traje dva sata.', 'The flight takes two hours.', 'The flight lasts two hours.', 'It is a two-hour flight.'],
      ['Hoćemo li rezervirati hotel ili apartman?', 'Shall we book a hotel or an apartment?', 'Should we book a hotel or an apartment?', 'Are we going to book a hotel or an apartment?'],
    ]),
  ], { title: 'Na kolodvoru', lines: [
    ['Putnica', 'Oprostite, kada polazi vlak za Osijek?', 'Excuse me, when does the train to Osijek leave?'],
    ['Službenik', 'U deset i trideset, s drugog perona.', 'At ten thirty, from platform two.'],
    ['Putnica', 'Jednu kartu, molim. Povratnu.', 'One ticket, please. A return.'],
    ['Službenik', 'To je trideset dva eura. Vlak danas kasni deset minuta.', 'That is thirty-two euros. The train is ten minutes late today.'],
    ['Putnica', 'Nema problema. Ima li vlak vagon-restoran?', 'No problem. Does the train have a dining car?'],
    ['Službenik', 'Nema, ali na peronu je kafić.', 'No, but there is a café on the platform.'],
  ], q: [['Which platform does the train leave from?', ['Platform two', 'Platform one', 'Platform ten']], ['How late is the train?', ['Ten minutes', 'Thirty minutes', 'It is on time']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Working as</h3>
    <p><b>raditi kao</b> + nominative: <b>Radim kao konobar.</b> Or just <b>Ja sam konobar.</b> Where: <b>u tvrtki, u školi, na fakultetu, u bolnici</b>.</p>
    <h3>Have to and can</h3>
    <p><b>moram</b> (I must), <b>mogu</b> (I can), <b>smijem</b> (I may) + infinitive: <b>Ne smijem kasniti.</b> = I must not be late.</p>
    <h3>Starting and finishing</h3>
    <p><b>Posao počinje u osam i završava u četiri.</b> The person who starts: <b>počinjem, završavam</b>.</p>`, [
    L('At work', [
      ['šef', 'boss'],
      ['kolega', 'colleague (man)', 'colleague', 'co-worker'],
      ['sastanak', 'meeting'],
      ['tvrtka', 'company / firm', 'company', 'firm'],
      ['zadatak', 'task / assignment', 'task', 'assignment'],
      ['računalo', 'computer'],
      ['plaća', 'salary / pay', 'salary', 'pay', 'wage'],
    ], [
      ['Moj šef je strog, ali pravedan.', 'My boss is strict but fair.', 'My boss is strict, but fair.'],
      ['Imamo sastanak u deset.', 'We have a meeting at ten.', "We have a meeting at ten o'clock."],
      ['Radim u velikoj tvrtki.', 'I work for a big company.', 'I work in a big company.', 'I work at a large company.', 'I work for a large company.'],
      ['Kolega mi je pomogao s računalom.', 'A colleague helped me with the computer.', 'My colleague helped me with the computer.'],
      ['Plaća nije loša.', 'The salary is not bad.', 'The pay is not bad.'],
      ['Danas imam puno zadataka.', 'I have a lot of tasks today.', 'Today I have a lot of tasks.', 'I have many tasks today.'],
    ]),
    L('Finding a job', [
      ['tražiti', 'to look for / to ask for', 'to look for', 'to search for', 'to ask for', 'to seek'],
      ['oglas', 'advertisement / ad', 'advertisement', 'ad', 'advert'],
      ['razgovor za posao', 'job interview', 'interview'],
      ['iskustvo', 'experience'],
      ['zaposliti', 'to employ / to hire', 'to employ', 'to hire'],
      ['nezaposlen', 'unemployed', 'out of work', 'jobless'],
    ], [
      ['Tražim novi posao.', 'I am looking for a new job.'],
      ['Vidio sam oglas na internetu.', 'I saw an ad on the internet.', 'I saw an advertisement online.', 'I saw an ad online.', 'I saw an advertisement on the internet.', '~Vidjela sam oglas na internetu.'],
      ['Sutra imam razgovor za posao.', 'I have a job interview tomorrow.', 'Tomorrow I have a job interview.'],
      ['Imate li iskustva?', 'Do you have any experience?', 'Do you have experience?', 'Have you got any experience?'],
      ['Tvrtka će zaposliti tri nove osobe.', 'The company will hire three new people.', 'The company will employ three new people.', 'The company is going to hire three new people.'],
      ['Moj brat je nezaposlen već godinu dana.', 'My brother has been unemployed for a year.', 'My brother has been out of work for a year.'],
    ]),
    L('A working day', [
      ['početi', 'to begin / to start', 'to begin', 'to start'],
      ['završiti', 'to finish / to end', 'to finish', 'to end', 'to complete'],
      ['pauza', 'break / pause', 'break', 'pause'],
      ['prekovremeno', 'overtime'],
      ['poruka', 'message'],
      ['žuriti', 'to hurry / to be in a hurry', 'to hurry', 'to be in a hurry', 'to rush'],
    ], [
      ['Posao počinje u osam.', 'Work starts at eight.', 'Work begins at eight.', "Work starts at eight o'clock."],
      ['Kad završiš, nazovi me.', 'When you finish, call me.', 'Call me when you finish.', 'Call me when you are done.', 'When you are done, call me.'],
      ['Imamo pauzu za ručak od podne do jedan.', 'We have a lunch break from noon to one.', 'We have a lunch break from twelve to one.', 'Our lunch break is from noon to one.', 'We have a lunch break from noon until one.'],
      ['Često radim prekovremeno.', 'I often work overtime.', 'I often do overtime.'],
      ['Poslala sam ti poruku.', 'I sent you a message.', 'I have sent you a message.', '~Poslao sam ti poruku.'],
      ['Oprosti, žurim!', 'Sorry, I am in a hurry!', 'Sorry, I am in a rush!', 'Sorry, I have to rush!'],
    ]),
  ], { title: 'Razgovor za posao', lines: [
    ['Direktorica', 'Zašto želite raditi kod nas?', 'Why do you want to work for us?'],
    ['Kandidat', 'Vaša tvrtka je poznata, a ja volim izazove.', 'Your company is well known, and I like challenges.'],
    ['Direktorica', 'Imate li iskustva u prodaji?', 'Do you have experience in sales?'],
    ['Kandidat', 'Da, pet godina sam radio u trgovini.', 'Yes, I worked in a shop for five years.'],
    ['Direktorica', 'Dobro. Možete li početi sljedeći mjesec?', 'Good. Can you start next month?'],
    ['Kandidat', 'Mogu i sutra!', 'I can start tomorrow!'],
  ], q: [['How many years did he work in a shop?', ['Five', 'Two', 'Ten']], ['When can he start?', ['Tomorrow', 'Next year', 'In a week']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Polite requests</h3>
    <p><b>Možete li …?</b> = Can you …? More polite: <b>Biste li mogli …?</b> = Could you …? Add <b>molim vas</b> = please.</p>
    <h3>To whom: the dative</h3>
    <p>The person you send or give something to is in the dative: <b>Šaljem paket mami.</b> <b>Dajte mi račun.</b> Short forms: <b>mi, ti, mu, joj, nam, vam, im</b>.</p>
    <h3>Broken</h3>
    <p><b>pokvaren</b> = broken (a machine), <b>slomljen</b> = broken (a bone, a chair). <b>Ne radi.</b> = It does not work.</p>`, [
    L('At the bank', [
      ['banka', 'bank'],
      ['bankomat', 'cash machine / ATM', 'cash machine', 'ATM', 'cashpoint'],
      ['podići', 'to withdraw / to lift', 'to withdraw', 'to lift', 'to raise'],
      ['uplatiti', 'to pay in / to deposit', 'to pay in', 'to deposit'],
      ['kamata', 'interest (on money)', 'interest'],
      ['gotovina', 'cash'],
    ], [
      ['Gdje je najbliži bankomat?', 'Where is the nearest cash machine?', 'Where is the nearest ATM?', 'Where is the nearest cashpoint?'],
      ['Moram podići novac.', 'I have to withdraw money.', 'I need to withdraw some money.', 'I need to get some money out.', 'I must withdraw money.', 'I have to withdraw some money.'],
      ['Želim otvoriti račun u banci.', 'I want to open a bank account.', 'I would like to open a bank account.', 'I want to open an account at the bank.'],
      ['Mogu li platiti gotovinom?', 'Can I pay in cash?', 'Can I pay cash?', 'Could I pay in cash?', 'May I pay in cash?'],
      ['Kamate su sada niske.', 'Interest rates are low now.', 'Interest rates are low at the moment.', 'The interest is low now.'],
      ['Uplatio sam novac na tvoj račun.', 'I have paid the money into your account.', 'I paid the money into your account.', 'I deposited the money into your account.', '~Uplatila sam novac na tvoj račun.'],
    ]),
    L('At the post office', [
      ['paket', 'parcel / package', 'parcel', 'package'],
      ['pismo', 'letter (mail)', 'letter'],
      ['marka', 'stamp / brand', 'stamp', 'brand'],
      ['adresa', 'address'],
      ['poslati', 'to send'],
      ['primiti', 'to receive / to get', 'to receive', 'to get'],
    ], [
      ['Želim poslati ovaj paket u Njemačku.', 'I want to send this parcel to Germany.', 'I would like to send this package to Germany.', 'I want to send this package to Germany.', 'I would like to send this parcel to Germany.'],
      ['Koliko košta marka za pismo?', 'How much is a stamp for a letter?', 'How much does a stamp for a letter cost?'],
      ['Napišite adresu ovdje.', 'Write the address here.', 'Please write the address here.'],
      ['Jeste li primili moje pismo?', 'Did you receive my letter?', 'Have you received my letter?', 'Did you get my letter?', 'Have you got my letter?'],
      ['Paket stiže za tri dana.', 'The parcel arrives in three days.', 'The parcel will arrive in three days.', 'The package will arrive in three days.'],
      ['Pošta radi do podne.', 'The post office is open until noon.', 'The post office works until noon.', 'The post office is open till noon.'],
    ]),
    L('Repairs', [
      ['popraviti', 'to repair / to fix', 'to repair', 'to fix'],
      ['pokvaren', 'broken (not working) / out of order', 'broken', 'out of order'],
      ['majstor', 'repairman / handyman / master', 'repairman', 'handyman', 'master'],
      ['slavina', 'tap / faucet', 'tap', 'faucet'],
      ['struja', 'electricity / power / current', 'electricity', 'power', 'current'],
      ['cijena', 'price'],
    ], [
      ['Možete li popraviti moj bicikl?', 'Can you fix my bike?', 'Can you repair my bicycle?', 'Could you fix my bike?', 'Can you repair my bike?', 'Can you fix my bicycle?'],
      ['Perilica je opet pokvarena.', 'The washing machine is broken again.', 'The washing machine is not working again.'],
      ['Zvali smo majstora.', 'We called a repairman.', 'We have called a handyman.', 'We called the repairman.', 'We called a handyman.'],
      ['Slavina u kuhinji kaplje.', 'The kitchen tap is dripping.', 'The tap in the kitchen is dripping.', 'The faucet in the kitchen is dripping.'],
      ['Nema struje u cijeloj zgradi.', 'There is no electricity in the whole building.', 'There is no power in the whole building.', 'The whole building has no electricity.'],
      ['Kolika je cijena popravka?', 'How much is the repair?', 'What is the price of the repair?', 'How much does the repair cost?'],
    ]),
  ], { title: 'Pokvareni mobitel', lines: [
    ['Klijent', 'Dobar dan. Moj mobitel ne radi.', 'Good afternoon. My mobile phone is not working.'],
    ['Serviser', 'Što se dogodilo?', 'What happened?'],
    ['Klijent', 'Pao mi je u more.', 'I dropped it in the sea.'],
    ['Serviser', 'U more? To je ozbiljno. Moram ga pogledati.', 'In the sea? That is serious. I have to take a look at it.'],
    ['Klijent', 'Koliko će koštati popravak?', 'How much will the repair cost?'],
    ['Serviser', 'Možda sto eura. Novi košta tristo.', 'Maybe a hundred euros. A new one costs three hundred.'],
  ], q: [['What happened to the phone?', ['It fell into the sea', 'It fell on the floor', 'Someone stole it']], ['How much might the repair cost?', ['A hundred euros', 'Three hundred euros', 'Fifty euros']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Commands</h3>
    <p>For <b>ti</b>, most verbs end in <b>-i</b> or <b>-j</b>: <b>dodaj, stavi, nareži, miješaj</b>. For <b>vi</b>, add <b>-te</b>: <b>dodajte, stavite</b>. Recipes often use <b>vi</b> or the infinitive.</p>
    <h3>Some: the genitive</h3>
    <p>An amount of something takes the genitive: <b>malo soli</b> (a little salt), <b>žlica šećera</b> (a spoon of sugar), <b>kilogram krumpira</b>. <b>Dodaj sol</b> = add the salt; <b>dodaj soli</b> = add some salt.</p>
    <h3>In and on</h3>
    <p>Where something is: <b>u hladnjaku, u pećnici, na tanjuru</b>. Where you put it: <b>u hladnjak, u pećnicu, na tanjur</b>.</p>`, [
    L('At the market', [
      ['tržnica', 'market'],
      ['rajčica', 'tomato'],
      ['krumpir', 'potato'],
      ['luk', 'onion'],
      ['jabuka', 'apple'],
      ['svjež', 'fresh'],
    ], [
      ['Subotom idem na tržnicu.', 'On Saturdays I go to the market.', 'I go to the market on Saturdays.'],
      ['Kilogram rajčica, molim.', 'A kilo of tomatoes, please.', 'A kilogram of tomatoes, please.'],
      ['Krumpir je jeftin ove godine.', 'Potatoes are cheap this year.', 'The potatoes are cheap this year.'],
      ['Ova jabuka je slatka.', 'This apple is sweet.'],
      ['Treba nam još luka.', 'We need more onions.', 'We need some more onion.', 'We need more onion.', 'We need some more onions.'],
      ['Je li riba svježa?', 'Is the fish fresh?'],
    ]),
    L('A recipe', [
      ['kuhati', 'to cook / to boil', 'to cook', 'to boil'],
      ['sol', 'salt'],
      ['šećer', 'sugar'],
      ['ulje', 'oil'],
      ['brašno', 'flour'],
      ['žlica', 'spoon / spoonful', 'spoon', 'spoonful', 'tablespoon'],
      ['rezati', 'to cut / to slice', 'to cut', 'to slice', 'to chop'],
    ], [
      ['Dodaj malo soli.', 'Add a little salt.', 'Add some salt.', 'Add a bit of salt.'],
      ['Kuham juhu za ručak.', 'I am cooking soup for lunch.', 'I am making soup for lunch.', 'I cook soup for lunch.'],
      ['Trebaju nam dvije žlice šećera.', 'We need two spoons of sugar.', 'We need two spoonfuls of sugar.', 'We need two tablespoons of sugar.'],
      ['Nareži luk i krumpir.', 'Chop the onion and the potatoes.', 'Cut up the onion and the potato.', 'Slice the onion and the potato.', 'Chop the onion and the potato.', 'Slice the onion and the potatoes.'],
      ['Stavi malo ulja u tavu.', 'Put a little oil in the pan.', 'Put some oil in the pan.', 'Put a little oil into the pan.'],
      ['Za kolač trebaš brašno, jaja i mlijeko.', 'For the cake you need flour, eggs and milk.', 'You need flour, eggs and milk for the cake.'],
    ]),
    L('In the kitchen', [
      ['lonac', 'pot / saucepan', 'pot', 'saucepan'],
      ['pećnica', 'oven'],
      ['hladnjak', 'fridge / refrigerator', 'fridge', 'refrigerator'],
      ['nož', 'knife'],
      ['tanjur', 'plate'],
      ['peći', 'to bake / to roast', 'to bake', 'to roast'],
    ], [
      ['Mlijeko je u hladnjaku.', 'The milk is in the fridge.', 'The milk is in the refrigerator.'],
      ['Pečem kruh u pećnici.', 'I am baking bread in the oven.', 'I bake bread in the oven.'],
      ['Ovaj nož ne reže.', 'This knife does not cut.', 'This knife is blunt.'],
      ['Stavi tanjure na stol.', 'Put the plates on the table.'],
      ['U loncu se kuha juha.', 'Soup is cooking in the pot.', 'The soup is cooking in the pot.', 'There is soup cooking in the pot.'],
      ['Pećnica mora biti vruća.', 'The oven must be hot.', 'The oven has to be hot.', 'The oven needs to be hot.'],
    ]),
  ], { title: 'Bakine palačinke', lines: [
    ['Unuka', 'Bako, kako se rade palačinke?', 'Grandma, how do you make pancakes?'],
    ['Baka', 'Jednostavno. Trebaš brašno, mlijeko, dva jaja i malo soli.', 'It is simple. You need flour, milk, two eggs and a little salt.'],
    ['Unuka', 'Koliko brašna?', 'How much flour?'],
    ['Baka', 'Ne znam točno. Dok nije dobro!', 'I do not know exactly. Until it is right!'],
    ['Unuka', 'A šećer?', 'And sugar?'],
    ['Baka', 'Šećer ne. Ali na kraju puno marmelade!', 'No sugar. But a lot of jam at the end!'],
  ], q: [['How many eggs are needed?', ['Two', 'One', 'Four']], ['What goes on at the end?', ['Jam', 'Sugar', 'Salt']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Feelings in the dative</h3>
    <p>Many feelings are said “to me”: <b>Žao mi je</b> (I am sorry), <b>Dosadno mi je</b> (I am bored), <b>Hladno mi je</b> (I am cold). The person is in the dative: <b>mi, ti, mu, joj</b>.</p>
    <h3>Adjectives for people</h3>
    <p>A man says <b>sretan sam, umoran sam</b>; a woman says <b>sretna sam, umorna sam</b>. The fleeting <b>a</b> drops in the feminine.</p>
    <h3>Because</h3>
    <p><b>jer</b> and <b>zato što</b> both mean “because”; <b>zbog</b> + genitive means “because of”: <b>zbog kiše</b>.</p>`, [
    L('Emotions', [
      ['sretan', 'happy'],
      ['tužan', 'sad'],
      ['ljut', 'angry / hot (spicy)', 'angry', 'cross', 'mad'],
      ['umoran', 'tired'],
      ['bojati se', 'to be afraid / to fear', 'to be afraid', 'to fear', 'to be scared'],
      ['nervozan', 'nervous / on edge', 'nervous', 'on edge'],
    ], [
      ['Danas sam jako sretna.', 'I am very happy today.', 'Today I am very happy.', '~Danas sam jako sretan.'],
      ['Zašto si tužan?', 'Why are you sad?', '~Zašto si tužna?'],
      ['Mama je ljuta na mene.', 'Mum is angry with me.', 'Mom is angry with me.', 'Mum is angry at me.', 'Mom is mad at me.', 'Mum is cross with me.'],
      ['Bojim se pasa.', 'I am afraid of dogs.', 'I am scared of dogs.'],
      ['Prije ispita sam uvijek nervozan.', 'I am always nervous before an exam.', 'Before exams I am always nervous.', 'I am always nervous before exams.', '~Prije ispita sam uvijek nervozna.'],
      ['Žao mi je.', 'I am sorry.', 'Sorry.'],
      ['Umoran sam, idem leći.', 'I am tired, I am going to lie down.', 'I am tired, I am going to bed.', '~Umorna sam, idem leći.'],
    ]),
    L('Opinions', [
      ['misliti', 'to think'],
      ['mišljenje', 'opinion'],
      ['slagati se', 'to agree'],
      ['točno', 'exactly / correct / true', 'exactly', 'correct', 'true', 'accurate'],
      ['sigurno', 'surely / certainly / for sure', 'surely', 'certainly', 'for sure', 'definitely'],
      ['možda', 'maybe / perhaps', 'maybe', 'perhaps'],
    ], [
      ['Mislim da je to dobra ideja.', 'I think that is a good idea.', 'I think it is a good idea.', 'I think that it is a good idea.'],
      ['Što ti misliš?', 'What do you think?'],
      ['Slažem se s tobom.', 'I agree with you.'],
      ['Po mom mišljenju, film je predug.', 'In my opinion, the film is too long.', 'In my opinion the film is too long.', 'In my opinion, the movie is too long.'],
      ['Možda imaš pravo.', 'Maybe you are right.', 'Perhaps you are right.', '~Možda si u pravu.'],
      ['To sigurno nije točno.', 'That is certainly not true.', 'That is surely not true.', 'That is definitely not true.', 'That is certainly not correct.'],
    ]),
    L('Reasons', [
      ['zašto', 'why'],
      ['zato', 'that is why / so', 'that is why', 'so', 'therefore'],
      ['razlog', 'reason'],
      ['zbog', 'because of'],
      ['dakle', 'so / therefore / then', 'therefore', 'thus'],
      ['problem', 'problem'],
    ], [
      ['Zašto kasniš?', 'Why are you late?'],
      ['Kasnim zato što je bila gužva.', 'I am late because there was a traffic jam.', 'I am late because there was heavy traffic.', 'I am late because the traffic was bad.'],
      ['Zbog kiše ostajemo kod kuće.', 'Because of the rain we are staying at home.', 'We are staying at home because of the rain.', 'We are staying home because of the rain.', '=Ostajemo kod kuće zbog kiše.'],
      ['Koji je razlog?', 'What is the reason?'],
      ['Nema problema.', 'No problem.'],
      ['Pao je snijeg, dakle nema škole.', 'It has snowed, so there is no school.', 'Snow has fallen, so there is no school.', 'It snowed, so there is no school.'],
    ]),
  ], { title: 'Loš dan', lines: [
    ['Petra', 'Što ti je? Izgledaš tužno.', 'What is wrong? You look sad.'],
    ['Josip', 'Imao sam loš dan. Šef je bio ljut na mene.', 'I had a bad day. The boss was angry with me.'],
    ['Petra', 'Zašto?', 'Why?'],
    ['Josip', 'Zato što sam zakasnio na sastanak. Opet.', 'Because I was late for the meeting. Again.'],
    ['Petra', 'Žao mi je. Hoćeš li ići na pivo?', 'I am sorry. Do you want to go for a beer?'],
    ['Josip', 'Može! To je najbolja ideja danas.', 'Sure! That is the best idea today.'],
  ], q: [['Why was the boss angry?', ['Josip was late', 'Josip was ill', 'Josip lost a file']], ['What does Petra suggest?', ['Going for a beer', 'Going home', 'Talking to the boss']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>Bigger, older, more beautiful</h3>
    <p>Most adjectives add <b>-iji</b>: <b>star → stariji, jeftin → jeftiniji</b>. Some add <b>-ji</b> and change the consonant: <b>mlad → mlađi, brz → brži, skup → skuplji</b>. A few add <b>-ši</b>: <b>lijep → ljepši</b>.</p>
    <h3>Irregular</h3>
    <table><tr><td>dobar</td><td>bolji</td><td>najbolji</td></tr><tr><td>loš / zao</td><td>gori</td><td>najgori</td></tr><tr><td>velik</td><td>veći</td><td>najveći</td></tr><tr><td>malen</td><td>manji</td><td>najmanji</td></tr></table>
    <h3>Than</h3>
    <p><b>od</b> + genitive or <b>nego</b> + the same case: <b>stariji od mene = stariji nego ja</b>. The most: <b>naj-</b> + comparative.</p>`, [
    L('More and less', [
      ['veći', 'bigger / larger', 'bigger', 'larger'],
      ['manji', 'smaller'],
      ['bolji', 'better'],
      ['gori', 'worse'],
      ['više', 'more'],
      ['manje', 'less / fewer', 'less', 'fewer'],
    ], [
      ['Zagreb je veći od Splita.', 'Zagreb is bigger than Split.', 'Zagreb is larger than Split.'],
      ['Moj stan je manji od tvog.', 'My flat is smaller than yours.', 'My apartment is smaller than yours.'],
      ['Ovaj film je bolji od knjige.', 'This film is better than the book.', 'This movie is better than the book.'],
      ['Ova kava je gora od jučerašnje.', "This coffee is worse than yesterday's.", 'This coffee is worse than the one yesterday.'],
      ['Trebam više vremena.', 'I need more time.'],
      ['Jedi manje šećera.', 'Eat less sugar.'],
    ]),
    L('The best', [
      ['najbolji', 'the best', 'best'],
      ['najljepši', 'the most beautiful', 'most beautiful', 'the prettiest', 'the loveliest'],
      ['stariji', 'older / elder', 'older', 'elder'],
      ['mlađi', 'younger'],
      ['brži', 'faster / quicker', 'faster', 'quicker'],
      ['sporiji', 'slower'],
    ], [
      ['Ovo je najbolja pizza u gradu.', 'This is the best pizza in town.', 'This is the best pizza in the city.'],
      ['Dubrovnik je najljepši grad na svijetu.', 'Dubrovnik is the most beautiful city in the world.', 'Dubrovnik is the most beautiful town in the world.'],
      ['Moj brat je dvije godine stariji od mene.', 'My brother is two years older than me.', 'My brother is two years older than I am.'],
      ['Moja sestra je mlađa od mene.', 'My sister is younger than me.', 'My sister is younger than I am.'],
      ['Vlak je brži od autobusa.', 'The train is faster than the bus.', 'The train is quicker than the bus.'],
      ['Moje računalo je sporije od tvog.', 'My computer is slower than yours.'],
    ]),
    L('Describing places', [
      ['miran', 'quiet / calm / peaceful', 'quiet', 'calm', 'peaceful'],
      ['bučan', 'noisy / loud', 'noisy', 'loud'],
      ['čist', 'clean / pure', 'clean', 'pure'],
      ['prljav', 'dirty'],
      ['moderan', 'modern'],
      ['selo', 'village / countryside', 'village', 'countryside', 'the country'],
    ], [
      ['Živim u mirnom selu.', 'I live in a quiet village.', 'I live in a peaceful village.'],
      ['Ova ulica je jako bučna.', 'This street is very noisy.', 'This street is really noisy.'],
      ['Grad je čist i moderan.', 'The town is clean and modern.', 'The city is clean and modern.'],
      ['Plaža je bila prljava.', 'The beach was dirty.'],
      ['Selo je mirnije od grada.', 'The village is quieter than the city.', 'The village is quieter than the town.', 'A village is more peaceful than a city.', 'The village is more peaceful than the town.'],
      ['Volim stare gradove više od modernih.', 'I like old towns more than modern ones.', 'I like old cities better than modern ones.', 'I like old towns better than modern ones.', 'I like old cities more than modern ones.'],
    ]),
  ], { title: 'Split ili Zagreb?', lines: [
    ['Mia', 'Gdje je bolje živjeti, u Splitu ili u Zagrebu?', 'Where is it better to live, in Split or in Zagreb?'],
    ['Ante', 'U Splitu, naravno! Ima more i sunce.', 'In Split, of course! It has the sea and the sun.'],
    ['Mia', 'Ali Zagreb je veći i ima više posla.', 'But Zagreb is bigger and has more jobs.'],
    ['Ante', 'Zagreb je i hladniji, a kiša češće pada.', 'Zagreb is also colder, and it rains more often.'],
    ['Mia', 'Ti si iz Splita, zar ne?', 'You are from Split, right?'],
    ['Ante', 'Kako si znala?', 'How did you know?'],
  ], q: [['What does Ante like about Split?', ['The sea and the sun', 'The jobs', 'The rain']], ['Which city has more jobs, according to Mia?', ['Zagreb', 'Split', 'Neither']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>There is, there are</h3>
    <p><b>ima</b> + genitive = there is / there are: <b>U šumi ima medvjeda.</b> <b>nema</b> = there is no: <b>Nema vjetra.</b></p>
    <h3>Plural animals</h3>
    <p>Some plurals are irregular: <b>pas → psi, ptica → ptice, ovca → ovce</b>, but <b>čovjek → ljudi</b> and <b>dijete → djeca</b>.</p>
    <h3>Must and must not</h3>
    <p><b>Moramo čuvati prirodu.</b> = We must protect nature. <b>Zabranjeno je</b> = it is forbidden: <b>Zabranjeno je loviti ribu.</b></p>`, [
    L('Animals', [
      ['životinja', 'animal'],
      ['ptica', 'bird'],
      ['konj', 'horse'],
      ['krava', 'cow'],
      ['medvjed', 'bear'],
      ['ovca', 'sheep'],
    ], [
      ['Volim životinje.', 'I love animals.', 'I like animals.'],
      ['Ptice pjevaju ujutro.', 'Birds sing in the morning.', 'The birds sing in the morning.'],
      ['Moj djed ima dva konja.', 'My grandfather has two horses.', 'My grandpa has two horses.'],
      ['Krave su na livadi.', 'The cows are in the meadow.', 'The cows are in the field.'],
      ['U šumi žive medvjedi.', 'Bears live in the forest.', 'Bears live in the woods.', '=Medvjedi žive u šumi.'],
      ['Na otoku ima više ovaca nego ljudi.', 'On the island there are more sheep than people.', 'There are more sheep than people on the island.'],
    ]),
    L('Landscapes', [
      ['šuma', 'forest / woods', 'forest', 'woods', 'wood'],
      ['rijeka', 'river'],
      ['jezero', 'lake'],
      ['otok', 'island'],
      ['brdo', 'hill'],
      ['polje', 'field'],
    ], [
      ['Šuma je puna gljiva.', 'The forest is full of mushrooms.', 'The woods are full of mushrooms.'],
      ['Sava je duga rijeka.', 'The Sava is a long river.'],
      ['Plitvička jezera su prekrasna.', 'The Plitvice Lakes are beautiful.', 'The Plitvice Lakes are wonderful.', 'The Plitvice Lakes are stunning.', 'The Plitvice Lakes are gorgeous.'],
      ['Hrvatska ima više od tisuću otoka.', 'Croatia has more than a thousand islands.', 'Croatia has over a thousand islands.'],
      ['Kuća je na brdu iznad sela.', 'The house is on a hill above the village.', 'The house is on the hill above the village.'],
      ['Iza kuće je polje kukuruza.', 'Behind the house there is a field of corn.', 'There is a cornfield behind the house.', 'Behind the house is a field of maize.', 'Behind the house there is a cornfield.'],
    ]),
    L('The environment', [
      ['priroda', 'nature'],
      ['okoliš', 'environment'],
      ['smeće', 'rubbish / garbage / trash', 'rubbish', 'garbage', 'trash', 'litter'],
      ['zrak', 'air'],
      ['čuvati', 'to protect / to look after / to keep', 'to protect', 'to look after', 'to keep', 'to guard'],
      ['reciklirati', 'to recycle'],
    ], [
      ['Moramo čuvati prirodu.', 'We must protect nature.', 'We have to protect nature.', 'We must look after nature.', 'We need to protect nature.'],
      ['Ne bacaj smeće u more!', 'Do not throw rubbish into the sea!', 'Do not throw garbage into the sea!', 'Do not throw trash in the sea!', 'Do not throw litter into the sea!', 'Do not throw rubbish in the sea!'],
      ['Zrak u gradu je prljav.', 'The air in the city is dirty.', 'The air in town is dirty.', 'The city air is dirty.'],
      ['Recikliramo papir i plastiku.', 'We recycle paper and plastic.'],
      ['Okoliš je važan svima.', 'The environment matters to everyone.', 'The environment is important to everyone.', 'The environment is important to everybody.'],
      ['Vikendom idemo u prirodu.', 'At weekends we go out into nature.', 'On weekends we go out into the countryside.', 'At the weekend we go out into nature.', 'At weekends we go out into the countryside.'],
    ]),
  ], { title: 'Izlet na Plitvice', lines: [
    ['Vodič', 'Dobro došli na Plitvička jezera!', 'Welcome to the Plitvice Lakes!'],
    ['Dječak', 'Možemo li se kupati u jezeru?', 'Can we swim in the lake?'],
    ['Vodič', 'Ne, kupanje je zabranjeno. Ovdje čuvamo prirodu.', 'No, swimming is forbidden. Here we protect nature.'],
    ['Dječak', 'Žive li ovdje medvjedi?', 'Do bears live here?'],
    ['Vodič', 'Žive, u šumi. Ali ne boj se, oni se boje ljudi.', 'They do, in the forest. But do not be afraid, they are afraid of people.'],
    ['Dječak', 'Šteta. Htio sam vidjeti medvjeda!', 'Pity. I wanted to see a bear!'],
  ], q: [['Can they swim in the lake?', ['No, it is forbidden', 'Yes, in the morning', 'Only children can']], ['Where do the bears live?', ['In the forest', 'In the lake', 'In the village']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>Done or doing: aspect</h3>
    <p>Most verbs come in pairs. <b>Čitao sam članak</b> = I was reading an article (process). <b>Pročitao sam članak</b> = I read it to the end (done). Pairs: <b>čitati / pročitati, pisati / napisati, preuzimati / preuzeti</b>.</p>
    <h3>On the internet</h3>
    <p><b>na internetu, na stranici, na mreži</b>: all with <b>na</b>. <b>Društvene mreže</b> = social media.</p>
    <h3>Forgetting</h3>
    <p><b>zaboraviti</b> + accusative: <b>Zaboravio sam lozinku.</b> = I forgot my password. Croatian often leaves out “my”.</p>`, [
    L('The phone', [
      ['mobitel', 'mobile phone / cell phone', 'mobile phone', 'mobile', 'cell phone', 'phone'],
      ['punjač', 'charger'],
      ['baterija', 'battery'],
      ['poziv', 'call / invitation', 'call', 'invitation'],
      ['aplikacija', 'app / application', 'app', 'application'],
      ['zvoniti', 'to ring'],
    ], [
      ['Gdje je moj mobitel?', 'Where is my mobile?', 'Where is my phone?', 'Where is my cell phone?', 'Where is my mobile phone?'],
      ['Baterija je skoro prazna.', 'The battery is almost empty.', 'The battery is almost flat.', 'The battery is nearly dead.', 'The battery is almost dead.'],
      ['Imaš li punjač?', 'Do you have a charger?', 'Have you got a charger?'],
      ['Telefon zvoni!', 'The phone is ringing!'],
      ['Imao sam tri propuštena poziva.', 'I had three missed calls.', '~Imala sam tri propuštena poziva.'],
      ['Preuzmi ovu aplikaciju.', 'Download this app.', 'Download this application.'],
    ]),
    L('The internet', [
      ['internet', 'internet'],
      ['stranica', 'page / website', 'page', 'website', 'web page'],
      ['lozinka', 'password'],
      ['preuzeti', 'to download / to take over', 'to download', 'to take over'],
      ['pretražiti', 'to search', 'to look up'],
      ['mreža', 'network / net', 'network', 'net'],
    ], [
      ['Internet danas ne radi.', 'The internet is not working today.', 'The internet does not work today.'],
      ['Zaboravio sam lozinku.', 'I forgot my password.', 'I have forgotten my password.', '~Zaboravila sam lozinku.'],
      ['Na ovoj stranici ima puno informacija.', 'There is a lot of information on this page.', 'This website has a lot of information.', 'There is a lot of information on this website.'],
      ['Preuzeo sam film.', 'I downloaded a film.', 'I have downloaded a film.', 'I downloaded a movie.', '~Preuzela sam film.'],
      ['Djeca previše vremena provode na društvenim mrežama.', 'Children spend too much time on social networks.', 'Kids spend too much time on social media.', 'Children spend too much time on social media.'],
      ['Pretraži to na internetu.', 'Search for it on the internet.', 'Look it up on the internet.', 'Look it up online.', 'Search for it online.'],
    ]),
    L('The news', [
      ['vijesti', 'news'],
      ['novine', 'newspaper'],
      ['članak', 'article'],
      ['događaj', 'event'],
      ['televizija', 'television / TV', 'television', 'TV'],
      ['objaviti', 'to publish / to announce', 'to publish', 'to announce', 'to post'],
    ], [
      ['Gledaš li vijesti?', 'Do you watch the news?'],
      ['Moj djed svako jutro čita novine.', 'My grandfather reads the newspaper every morning.', 'Every morning my grandfather reads the newspaper.', 'My grandpa reads the paper every morning.'],
      ['Pročitala sam zanimljiv članak.', 'I read an interesting article.', 'I have read an interesting article.', '~Pročitao sam zanimljiv članak.'],
      ['Što ima novo na televiziji?', 'What is new on television?', 'What is new on TV?'],
      ['To je bio velik događaj za grad.', 'It was a big event for the town.', 'That was a big event for the city.', 'It was a big event for the city.', 'That was a big event for the town.'],
      ['Vlada je objavila nove mjere.', 'The government has announced new measures.', 'The government announced new measures.'],
    ]),
  ], { title: 'Bez interneta', lines: [
    ['Tin', 'Mama, internet ne radi!', 'Mum, the internet is not working!'],
    ['Mama', 'Znam. Cijela ulica nema struje.', 'I know. The whole street has no electricity.'],
    ['Tin', 'A što ću sada raditi?', 'So what am I going to do now?'],
    ['Mama', 'Pročitaj knjigu. Ili izađi van, sunce sja.', 'Read a book. Or go outside, the sun is shining.'],
    ['Tin', 'Knjigu? Baterija mobitela mi je skoro prazna…', 'A book? My phone battery is almost empty…'],
    ['Mama', 'Eto, onda knjiga. Ona nema bateriju.', 'There you go, a book then. It has no battery.'],
  ], q: [['Why does the internet not work?', ['There is no electricity', 'The bill is unpaid', 'The phone is broken']], ['What does Mum suggest first?', ['Reading a book', 'Watching TV', 'Calling a friend']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>When I was little</h3>
    <p><b>Kad sam bio mali</b> (man) / <b>Kad sam bila mala</b> (woman) = when I was little. For habits in the past, use the imperfective: <b>Ljeti smo išli kod bake.</b> = We used to go to Grandma's in summer.</p>
    <h3>Born</h3>
    <p><b>Rođen sam</b> (man) / <b>Rođena sam</b> (woman) <b>u Splitu</b> = I was born in Split. <b>Rođen je 1990.</b></p>
    <h3>Ago</h3>
    <p><b>prije</b> + genitive: <b>prije pet godina</b> = five years ago; <b>prije rata</b> = before the war.</p>`, [
    L('Childhood', [
      ['djetinjstvo', 'childhood'],
      ['sjećati se', 'to remember', 'to recall'],
      ['igračka', 'toy'],
      ['susjed', 'neighbour (man)', 'neighbour', 'neighbor'],
      ['odrasti', 'to grow up'],
      ['nekad', 'once / in the past / sometimes', 'once', 'in the past', 'used to', 'sometimes'],
    ], [
      ['Imao sam sretno djetinjstvo.', 'I had a happy childhood.', '~Imala sam sretno djetinjstvo.'],
      ['Odrasla sam na selu.', 'I grew up in the country.', 'I grew up in a village.', 'I grew up in the countryside.', '~Odrastao sam na selu.'],
      ['Sjećaš li se naše prve učiteljice?', 'Do you remember our first teacher?'],
      ['Kad sam bio mali, igrao sam se sa susjedom.', 'When I was little, I played with the neighbour.', 'When I was small, I used to play with my neighbour.', 'When I was little, I used to play with my neighbour.', 'When I was little, I played with my neighbour.', 'When I was a child, I played with my neighbour.'],
      ['To je bila moja omiljena igračka.', 'That was my favourite toy.', 'It was my favourite toy.'],
      ['Nekad smo ljeti išli kod bake.', "In the past we used to go to Grandma's in summer.", "We used to go to Grandma's in the summer.", "We used to go to Grandma's in summer."],
    ]),
    L('Big events', [
      ['roditi se', 'to be born'],
      ['vjenčanje', 'wedding'],
      ['umrijeti', 'to die'],
      ['preseliti se', 'to move (house)', 'to move', 'to relocate'],
      ['diplomirati', 'to graduate'],
      ['rođendan', 'birthday'],
    ], [
      ['Rođen sam u Varaždinu.', 'I was born in Varaždin.', 'I was born in Varazdin.', '~Rođena sam u Varaždinu.'],
      ['Vjenčanje je bilo u lipnju.', 'The wedding was in June.'],
      ['Djed je umro prije pet godina.', 'Grandpa died five years ago.', 'My grandfather died five years ago.', 'Grandfather died five years ago.'],
      ['Preselili smo se u Zagreb kad sam imala deset godina.', 'We moved to Zagreb when I was ten.', 'We moved to Zagreb when I was ten years old.', '~Preselili smo se u Zagreb kad sam imao deset godina.'],
      ['Diplomirala je prošle godine.', 'She graduated last year.'],
      ['Sretan rođendan!', 'Happy birthday!'],
    ]),
    L('Then and now', [
      ['prije', 'before / ago', 'before', 'ago', 'earlier'],
      ['sada', 'now'],
      ['promijeniti se', 'to change (become different)', 'to change'],
      ['sjećanje', 'memory (of something)', 'memory', 'recollection'],
      ['isto', 'the same', 'same'],
      ['drukčije', 'differently / different', 'differently', 'different'],
    ], [
      ['Prije nije bilo mobitela.', 'In the past there were no mobile phones.', 'Before, there were no mobile phones.', 'There used to be no mobile phones.', 'There were no mobile phones before.'],
      ['Grad se jako promijenio.', 'The town has changed a lot.', 'The city has changed a lot.', 'The town has really changed.', 'The city has really changed.'],
      ['Sada živim sama.', 'Now I live alone.', 'I live alone now.', 'Now I live on my own.', '~Sada živim sam.'],
      ['Imam lijepa sjećanja na to ljeto.', 'I have nice memories of that summer.', 'I have lovely memories of that summer.', 'I have beautiful memories of that summer.', 'I have good memories of that summer.'],
      ['Ništa više nije isto.', 'Nothing is the same any more.', 'Nothing is the same anymore.'],
      ['Danas djeca žive drukčije.', 'Children live differently today.', 'Today children live differently.', 'Kids live differently today.'],
    ]),
  ], { title: 'Stara fotografija', lines: [
    ['Unuka', 'Bako, tko je ova djevojka na fotografiji?', 'Grandma, who is this girl in the photo?'],
    ['Baka', 'To sam ja! Imala sam osamnaest godina.', 'That is me! I was eighteen.'],
    ['Unuka', 'A ovaj mladić?', 'And this young man?'],
    ['Baka', 'To je tvoj djed. Upoznali smo se na plesu.', 'That is your grandfather. We met at a dance.'],
    ['Unuka', 'Je li tada sve bilo drukčije?', 'Was everything different then?'],
    ['Baka', 'Bilo je. Ali ljubav je ista.', 'It was. But love is the same.'],
  ], q: [['How old was Grandma in the photo?', ['Eighteen', 'Twenty', 'Sixteen']], ['Where did she meet Grandpa?', ['At a dance', 'At school', 'At the seaside']]] }),
);

// Hover hints for A2 sentences.
Object.assign(C.gloss, {
  'adresu': 'address (object)', 'apartman': 'holiday flat / apartment', 'aplikaciju': 'app (object)', 'autobusa': 'bus (than the bus)', 'autobusni': 'bus (adj.)', 'babić': 'Babić (surname)',
  'bacaj': 'throw! (ti)', 'banci': 'bank (in the bank)', 'bicikl': 'bicycle / bike', 'biti': 'to be', 'bojim': '(I) fear (bojim se = I am afraid)', 'bole': '(they) hurt', 'boli': 'hurts / aches',
  'brdu': 'hill (on a hill)', 'bučna': 'noisy (f.)', 'će': 'will (he, she, it, they)', 'čekali': 'waited (pl.)', 'često': 'often', 'cijeloj': 'whole (in the whole …)', 'čita': '(he, she) reads',
  'da': 'that / yes', 'dala': 'gave (woman)', 'diplomirala': 'graduated (woman)', 'dnevno': 'a day / daily', 'dobra': 'good (f.)', 'dodaj': 'add! (ti)', 'doručkom': 'breakfast (with breakfast)',
  'dren': 'cornel tree (zdrav kao dren = fit as a fiddle)', 'društvenim': 'social', 'dubrovnik': 'Dubrovnik', 'dvaput': 'twice', 'gledaš': '(you) watch', 'gljiva': 'mushrooms (of mushrooms)',
  'godine': 'year / years', 'godinu': 'year (object)', 'gora': 'worse (f.)', 'gotovinom': 'in cash', 'grada': 'city / town (than the city)', 'gradove': 'towns / cities (object)',
  'granici': 'border (at the border)', 'gužva': 'crowd / traffic jam', 'hladnjaku': 'fridge (in the fridge)', 'hoćemo': 'shall (we) / will (we)', 'ideja': 'idea', 'igrao': 'played (man)',
  'imala': 'had (woman)', 'imao': 'had (man)', 'ime': 'name', 'informacija': 'information (a lot of)', 'internetu': 'internet (on the internet)', 'iskustva': 'experience (any experience)',
  'išli': 'went (pl.)', 'ispita': 'exam (before an exam)', 'iza': 'behind', 'iznad': 'above', 'jedi': 'eat! (ti)', 'jezera': 'lakes', 'još': 'more / still / yet', 'jučerašnje': "yesterday's (f.)",
  'kad': 'when', 'kamate': 'interest rates / interest', 'kao': 'like / as', 'kaplje': 'drips', 'kasni': 'is late', 'kasnim': '(I) am late', 'kasniš': '(you) are late', 'katu': 'floor (on the … floor)',
  'kiše': 'rain (because of the rain)', 'knjige': 'book (than the book)', 'kojeg': 'which (from which)', 'kolač': 'cake', 'kolika': 'how big / how much (f.)', 'konja': 'horses (two horses)',
  'krave': 'cows', 'kuće': 'house / home (kod kuće = at home)', 'kuha': 'is cooking (se kuha)', 'kuham': '(I) cook', 'kukuruza': 'corn / maize (of corn)', 'leći': 'to lie down',
  'liječnica': 'doctor (woman)', 'lijepa': 'nice / beautiful (f., pl.)', 'lipnju': 'June (in June)', 'livadi': 'meadow (in the meadow)', 'ljuta': 'angry (f.)', 'loncu': 'pot (in the pot)',
  'loša': 'bad (f.)', 'lozinku': 'password (object)', 'luka': 'onion (more onion)', 'majstora': 'repairman (object)', 'mali': 'little / small (m.)', 'me': 'me', 'medvjedi': 'bears',
  'mirnije': 'quieter / more peaceful', 'mirnom': 'quiet (in a quiet …)', 'mislim': '(I) think', 'misliš': '(you) think', 'mišljenju': 'opinion (in my opinion)', 'mjere': 'measures',
  'mlađa': 'younger (f.)', 'mobitela': 'mobile phones / phone (of the phone)', 'modernih': 'modern (ones)', 'moje': 'my (n., pl.)', 'mora': 'must (he, she, it)', 'moram': '(I) must / have to',
  'moramo': '(we) must', 'moraš': '(you) must', 'možete': '(you, polite) can', 'mrežama': 'networks (on social networks)', 'najbliži': 'nearest', 'najbolja': 'best (f.)',
  'najvažnije': 'most important', 'nakon': 'after', 'napišite': 'write! (polite)', 'nareži': 'chop! / slice! (ti)', 'naše': 'our (f., object)', 'nazovi': 'call! (ti)', 'nego': 'than',
  'niske': 'low (f., pl.)', 'ništa': 'nothing', 'njemačku': 'Germany (to Germany)', 'novi': 'new (m.)', 'novo': 'new', 'obali': 'coast (on the coast)', 'objavila': 'announced / published (f.)',
  'odmarati': 'to rest (se odmarati)', 'odrasla': 'grew up (woman)', 'opet': 'again', 'oprosti': 'sorry / excuse me (ti)', 'osijek': 'Osijek', 'osobe': 'people / persons', 'ostajemo': '(we) are staying',
  'ostaviti': 'to leave (something)', 'otoka': 'islands (of islands)', 'otoku': 'island (on the island)', 'otvorena': 'open (f.)', 'otvoriti': 'to open', 'ovaca': 'sheep (more sheep)', 'ovaj': 'this (m.)',
  'pao': 'fell (man / it)', 'papir': 'paper', 'pasa': 'dogs (afraid of dogs)', 'pauzu': 'break (object)', 'pečem': '(I) bake', 'pećnici': 'oven (in the oven)', 'perilica': 'washing machine',
  'perona': 'platform (from which platform)', 'petnaest': 'fifteen', 'pizza': 'pizza', 'pjevaju': '(they) sing', 'plastiku': 'plastic (object)', 'plaža': 'beach', 'plitvička': 'Plitvice (adj.)',
  'po': 'in / according to / around', 'počinje': 'begins / starts', 'podne': 'noon / midday', 'pokvarena': 'broken (f.)', 'polazi': 'leaves / departs', 'pomogao': 'helped (man)', 'popravka': 'repair (of the repair)',
  'poruku': 'message (object)', 'poslala': 'sent (woman)', 'povratnu': 'return (ticket)', 'povrća': 'vegetables (more vegetables)', 'poziva': 'calls', 'pravedan': 'fair / just', 'pravo': 'right (imaš pravo = you are right)',
  'prazna': 'empty (f.)', 'predug': 'too long', 'prekrasna': 'beautiful / gorgeous (pl.)', 'preselili': 'moved (pl.)', 'prestao': 'stopped (man)', 'pretraži': 'search! (ti)', 'preuzeo': 'downloaded (man)',
  'preuzmi': 'download! (ti)', 'previše': 'too much', 'primili': 'received (pl., polite)', 'prirodu': 'nature (object)', 'prljava': 'dirty (f.)', 'problema': 'problem (no problem)',
  'pročitala': 'read (woman, finished)', 'promijenio': 'changed (m.)', 'propuštena': 'missed', 'prošle': 'last (prošle godine = last year)', 'provode': '(they) spend (time)', 'prve': 'first (f.)',
  'ptice': 'birds', 'puna': 'full (f.)', 'puta': 'times', 'putovnicu': 'passport (object)', 'računalom': 'computer (with the computer)', 'razgovor': 'conversation / talk', 'recepciji': 'reception (at reception)',
  'recikliramo': '(we) recycle', 'reže': 'cuts', 'rezervaciju': 'reservation (object)', 'rezervirala': 'booked (woman)', 'rijeku': 'Rijeka (to Rijeka)', 'rođen': 'born (man)', 'ručka': 'lunch (after lunch)',
  'ruku': 'arm / hand (object)', 'sa': 'with', 'sama': 'alone (woman)', 'sava': 'the Sava (river)', 'šećera': 'sugar (of sugar)', 'sela': 'village (above the village)', 'selu': 'village / country (in the country)',
  'šetamo': '(we) walk', 'sjećanja': 'memories', 'sjećaš': '(you) remember (sjećaš se)', 'škole': 'school (no school)', 'skoro': 'almost / nearly', 'slatka': 'sweet (f.)', 'slažem': '(I) agree (slažem se)',
  'slomio': 'broke (man)', 'soli': 'salt (some salt)', 'sporije': 'slower (n.)', 'sretna': 'happy (f.)', 'sretno': 'happy (n.) / good luck', 'stare': 'old (pl., object)', 'stavi': 'put! (ti)',
  'stiže': 'arrives', 'stranici': 'page / website (on the page)', 'strog': 'strict', 'struje': 'electricity (no electricity)', 'šumi': 'forest (in the forest)', 'susjedom': 'neighbour (with the neighbour)',
  'svako': 'every (n.)', 'svaku': 'every (f., object)', 'svijetu': 'world (in the world)', 'svima': 'to everyone', 'svježa': 'fresh (f.)', 'tanjure': 'plates (object)', 'tavu': 'pan (into the pan)',
  'telefon': 'telephone / phone', 'televiziji': 'television (on television)', 'temperaturu': 'temperature (object)', 'tisuću': 'thousand', 'tjedno': 'a week / weekly', 'tobom': 'you (with you)',
  'traje': 'lasts / takes', 'tražim': '(I) look for', 'treba': 'is needed (treba nam = we need)', 'trebaju': 'are needed (trebaju nam = we need)', 'trebaš': '(you) need', 'trećem': 'third (on the third)',
  'tržnicu': 'market (to the market)', 'turista': 'tourists (a lot of tourists)', 'tvog': 'yours / your (than yours)', 'tvrtki': 'company (in a company)', 'učiteljice': 'teacher (f., of)', 'ulja': 'oil (some oil)',
  'umro': 'died (man)', 'uplatio': 'paid in (man)', 'uz': 'along / by / with', 'uzimajte': 'take! (polite, regularly)', 'varaždinu': 'Varaždin (in Varaždin)', 'važan': 'important',
  'večer': 'evening', 'velik': 'big / large', 'velikoj': 'big (in a big …)', 'vikendom': 'at weekends', 'vježbam': '(I) exercise', 'vlada': 'government', 'vremena': 'time (of time)',
  'zaboravi': 'forget! (ti)', 'zaboravio': 'forgot (man)', 'zadataka': 'tasks (a lot of tasks)', 'zanimljiv': 'interesting', 'žao': 'sorry (žao mi je = I am sorry)', 'završiš': '(you) finish',
  'zdravo': 'healthy / hello', 'želim': '(I) want / wish', 'zgradi': 'building (in the building)', 'životinje': 'animals', 'žlice': 'spoons / spoonfuls', 'zubaru': 'dentist (to the dentist)',
  'žurim': '(I) am in a hurry', 'zvali': 'called (pl.)', 'zvoni': 'rings / is ringing',
});
})();
