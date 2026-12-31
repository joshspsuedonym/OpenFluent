// OpenFluent: Bosnian course, part 2 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as bs.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bs;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts</h3>
    <p><b>Boli me glava</b> = my head hurts (“the head hurts me”). For several things the verb is plural: <b>Bole me noge.</b> Ask <b>Šta vas boli?</b> (What hurts?)</p>
    <h3>Should</h3>
    <p><b>Trebao bi</b> (to a man) or <b>trebala bi</b> (to a woman) + infinitive = you should: <b>Trebao bi više spavati.</b></p>
    <h3>With: s and the instrumental</h3>
    <p><b>s</b> (or <b>sa</b>) takes the instrumental: <b>problem s leđima</b>, <b>čaj s limunom</b>.</p>
    <h3>Commands</h3>
    <p>Doctors give orders with <b>-i</b> / <b>-ite</b> or <b>-j</b> / <b>-jte</b>: <b>Jedi! Jedite! Uzimaj! Uzimajte!</b></p>`, [
    L('The body', [
      ['glava', 'head'],
      ['ruka', 'arm / hand', 'arm', 'hand'],
      ['noga', 'leg / foot', 'leg', 'foot'],
      ['stomak', 'stomach / belly', 'stomach', 'belly', 'tummy'],
      ['leđa', 'back (body)', 'back'],
      ['zub', 'tooth'],
    ], [
      ['Boli me glava.', 'I have a headache.', 'My head hurts.', 'My head aches.'],
      ['Bole me noge.', 'My legs hurt.', 'My feet hurt.', 'My legs ache.', 'My feet ache.'],
      ['Slomio je ruku.', 'He broke his arm.', 'He has broken his arm.', 'He broke his hand.', 'He has broken his hand.'],
      ['Boli li te stomak?', 'Does your stomach hurt?', 'Do you have a stomach ache?', 'Does your tummy hurt?', 'Have you got a stomach ache?', '~Da li te boli stomak?'],
      ['Imam problem s leđima.', 'I have a problem with my back.', 'I have back problems.', 'I have a back problem.', 'I have problems with my back.'],
      ['Moram ići zubaru, boli me zub.', 'I have to go to the dentist, my tooth hurts.', 'I must go to the dentist, my tooth hurts.', 'I have to go to the dentist, I have a toothache.', 'I need to go to the dentist, my tooth hurts.'],
    ]),
    L('At the doctor', [
      ['bolestan', 'ill / sick', 'ill', 'sick'],
      ['temperatura', 'temperature / fever', 'temperature', 'fever'],
      ['lijek', 'medicine (drug) / cure', 'medicine', 'cure', 'drug'],
      ['apoteka', "pharmacy / chemist's", 'pharmacy', "chemist's", 'drugstore'],
      ['pregled', 'check-up / examination', 'check-up', 'examination', 'checkup'],
      ['recept', 'prescription / recipe', 'prescription', 'recipe'],
    ], [
      ['Bolestan sam, imam temperaturu.', 'I am ill, I have a temperature.', 'I am sick, I have a fever.', 'I am ill, I have a fever.', 'I am sick, I have a temperature.', '~Bolesna sam, imam temperaturu.'],
      ['Šta vas boli?', 'What hurts?', 'Where does it hurt?', 'What is hurting you?', '~Šta te boli?'],
      ['Uzimajte ovaj lijek tri puta dnevno.', 'Take this medicine three times a day.', 'Take this medicine three times daily.', 'Take this medication three times a day.'],
      ['Apoteka je otvorena do deset.', 'The pharmacy is open until ten.', "The chemist's is open until ten.", 'The pharmacy is open till ten.'],
      ['U utorak imam pregled kod ljekara.', "I have a check-up at the doctor's on Tuesday.", "I have a doctor's appointment on Tuesday.", 'On Tuesday I have a check-up with the doctor.', "On Tuesday I have a check-up at the doctor's.", '=Imam pregled kod ljekara u utorak.'],
      ['Ljekar mi je dao recept.', 'The doctor gave me a prescription.', 'The doctor has given me a prescription.'],
    ]),
    L('Staying healthy', [
      ['zdrav', 'healthy'],
      ['zdravlje', 'health'],
      ['voće', 'fruit'],
      ['povrće', 'vegetables'],
      ['vježbati', 'to exercise / to practise', 'to exercise', 'to practise', 'to practice', 'to work out'],
      ['pušiti', 'to smoke'],
    ], [
      ['Zdravlje je najvažnije.', 'Health is the most important thing.', 'Health is most important.', 'Health comes first.'],
      ['Jedi više voća i povrća.', 'Eat more fruit and vegetables.', 'Eat more fruit and veg.'],
      ['Vježbam svako jutro.', 'I exercise every morning.', 'I work out every morning.'],
      ['Moj otac više ne puši.', 'My father does not smoke any more.', 'My father no longer smokes.', 'My dad does not smoke anymore.', 'My father does not smoke anymore.', 'My dad no longer smokes.'],
      ['Trebao bi više spavati.', 'You should sleep more.', 'You ought to sleep more.', '~Trebala bi više spavati.'],
      ['Ona je zdrava i jaka.', 'She is healthy and strong.'],
    ]),
  ], { title: 'Kod ljekara', lines: [
    ['Ljekarka', 'Dobar dan. Sjedite. Šta vas boli?', 'Good afternoon. Sit down. What hurts?'],
    ['Nermin', 'Boli me grlo i glava. I imam temperaturu.', 'My throat and my head hurt. And I have a temperature.'],
    ['Ljekarka', 'Od kada?', 'Since when?'],
    ['Nermin', 'Od subote. Ne mogu ni spavati.', 'Since Saturday. I cannot even sleep.'],
    ['Ljekarka', 'Otvorite usta… Grlo je crveno. Dat ću vam recept.', 'Open your mouth… Your throat is red. I will give you a prescription.'],
    ['Nermin', 'Moram li ostati kod kuće?', 'Do I have to stay at home?'],
    ['Ljekarka', 'Da, tri dana. Pijte puno čaja i ne idite na posao.', 'Yes, for three days. Drink lots of tea and do not go to work.'],
  ], q: [['Since when has Nermin been ill?', ['Since Saturday', 'Since Monday', 'Since yesterday']], ['What does the doctor give him?', ['A prescription', 'An injection', 'Nothing']], ['How long must he stay at home?', ['Three days', 'One week', 'One day']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>To and from</h3>
    <p><b>za</b> + accusative is the destination of a bus or train: <b>autobus za Tuzlu</b>. <b>iz</b> and <b>od</b> + genitive mean “from”: <b>iz Sarajeva</b>, <b>od stanice</b>.</p>
    <h3>When does it leave?</h3>
    <p><b>Kada polazi voz?</b> When does the train leave? <b>Kada stiže?</b> When does it arrive? Times use <b>u</b>: <b>u šest i petnaest</b>.</p>
    <h3>Booking</h3>
    <p>Bosnian uses <b>rezervisati</b> (to book). You will also see <b>rezervirati</b>. A booking “in the name of” is <b>na ime</b>.</p>`, [
    L('At the station', [
      ['polazak', 'departure'],
      ['dolazak', 'arrival'],
      ['peron', 'platform'],
      ['kasniti', 'to be late / to run late', 'to be late', 'to run late'],
      ['povratna karta', 'return ticket / round-trip ticket', 'return ticket', 'round-trip ticket'],
      ['red vožnje', 'timetable / schedule', 'timetable', 'schedule'],
    ], [
      ['Kada je polazak za Banju Luku?', 'When is the departure for Banja Luka?', 'When does it leave for Banja Luka?'],
      ['Jednu povratnu kartu za Mostar, molim.', 'One return ticket to Mostar, please.', 'A return ticket to Mostar, please.', 'A round-trip ticket to Mostar, please.', 'One round-trip ticket to Mostar, please.'],
      ['Voz polazi s drugog perona.', 'The train leaves from platform two.', 'The train departs from platform two.', 'The train leaves from the second platform.', 'The train departs from the second platform.'],
      ['Autobus kasni pola sata.', 'The bus is half an hour late.', 'The bus is running half an hour late.'],
      ['Gdje mogu vidjeti red vožnje?', 'Where can I see the timetable?', 'Where can I see the schedule?', 'Where can I find the timetable?'],
      ['Dolazak je u šest i petnaest.', 'Arrival is at six fifteen.', 'The arrival is at a quarter past six.', 'Arrival is at quarter past six.', 'The arrival is at six fifteen.', 'Arrival is at a quarter past six.'],
    ]),
    L('At the hotel', [
      ['rezervacija', 'reservation / booking', 'reservation', 'booking'],
      ['ključ', 'key'],
      ['recepcija', 'reception / front desk', 'reception', 'front desk'],
      ['noćenje', 'overnight stay / night', 'overnight stay', 'night', 'night stay'],
      ['slobodan', 'free / vacant', 'free', 'vacant', 'available'],
      ['pogled', 'view / look', 'view', 'look', 'glance'],
    ], [
      ['Imam rezervaciju na ime Begić.', 'I have a reservation under the name Begić.', 'I have a booking in the name of Begić.', 'I have a reservation in the name of Begić.', 'I have a reservation under the name Begic.', 'I have a booking in the name of Begic.'],
      ['Imate li slobodnu sobu za dvije noći?', 'Do you have a free room for two nights?', 'Do you have a vacant room for two nights?', 'Do you have a room available for two nights?', 'Have you got a free room for two nights?'],
      ['Koliko košta noćenje s doručkom?', 'How much is a night with breakfast?', 'How much is bed and breakfast?', 'How much is one night with breakfast?', 'How much does a night with breakfast cost?'],
      ['Ključ je na recepciji.', 'The key is at reception.', 'The key is at the reception desk.', 'The key is at the front desk.', 'The key is at the reception.'],
      ['Soba ima prekrasan pogled na grad.', 'The room has a wonderful view of the city.', 'The room has a beautiful view of the city.', 'The room has a lovely view of the town.', 'The room has a gorgeous view of the city.', 'The room has a wonderful view of the town.'],
      ['Doručak je od sedam do deset.', 'Breakfast is from seven to ten.', 'Breakfast is from seven until ten.', 'Breakfast is from seven till ten.'],
    ]),
    L('Planning a trip', [
      ['putovanje', 'trip / journey', 'trip', 'journey', 'travel'],
      ['pasoš', 'passport'],
      ['granica', 'border / limit', 'border', 'limit', 'frontier'],
      ['rezervisati', 'to book / to reserve', 'to book', 'to reserve'],
      ['turista', 'tourist'],
      ['vodič', 'guide / guidebook', 'guide', 'guidebook'],
    ], [
      ['Planiramo putovanje u Hercegovinu.', 'We are planning a trip to Herzegovina.', 'We are planning a journey to Herzegovina.', 'We plan a trip to Herzegovina.'],
      ['Ne zaboravi pasoš!', 'Do not forget your passport!', 'Do not forget the passport!', "Don't forget your passport!"],
      ['Na granici je bila duga kolona.', 'There was a long queue at the border.', 'There was a long line at the border.', 'There was a long tailback at the border.'],
      ['Rezervisala sam hotel preko interneta.', 'I booked the hotel online.', 'I booked a hotel online.', 'I booked the hotel over the internet.', 'I reserved the hotel online.', 'I booked the hotel on the internet.', '~Rezervisao sam hotel preko interneta.'],
      ['Ljeti u Mostaru ima mnogo turista.', 'In summer there are many tourists in Mostar.', 'There are lots of tourists in Mostar in summer.', 'In summer there are a lot of tourists in Mostar.', 'There are many tourists in Mostar in the summer.', 'There are many tourists in Mostar in summer.'],
      ['Naš vodič zna sve o Počitelju.', 'Our guide knows everything about Počitelj.', 'Our guide knows all about Počitelj.', 'Our guide knows everything about Pocitelj.', 'Our guide knows all about Pocitelj.'],
    ]),
  ], { title: 'Na autobuskoj stanici', lines: [
    ['Alma', 'Dobar dan. Kada je sljedeći polazak za Bihać?', 'Good afternoon. When is the next departure for Bihać?'],
    ['Službenik', 'U četrnaest i trideset, s trećeg perona.', 'At fourteen thirty, from platform three.'],
    ['Alma', 'A kada stiže u Bihać?', 'And when does it arrive in Bihać?'],
    ['Službenik', 'U devetnaest sati, ako ne kasni.', 'At seven in the evening, if it is not late.'],
    ['Alma', 'Jednu povratnu kartu, molim. Koliko košta?', 'One return ticket, please. How much is it?'],
    ['Službenik', 'Pedeset dvije marke. Imate li studentsku kartu? Onda je jeftinije.', 'Fifty-two marks. Do you have a student card? Then it is cheaper.'],
    ['Alma', 'Nažalost, nemam. Izvolite.', 'Unfortunately, I do not. Here you are.'],
    ['Službenik', 'Hvala. Sretan put!', 'Thank you. Have a good journey!'],
  ], q: [['Where is Alma going?', ['To Bihać', 'To Mostar', 'To Tuzla']], ['Which platform does the bus leave from?', ['Platform three', 'Platform one', 'Platform four']], ['Does Alma have a student card?', ['No', 'Yes', 'She forgot it at home']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Jobs for men and women</h3>
    <p>Most jobs have two forms: <b>nastavnik / nastavnica</b>, <b>prodavač / prodavačica</b>, <b>ljekar / ljekarka</b>, <b>kolega / kolegica</b>. After <b>biti</b> the job stays in the basic form: <b>Ona je ljekarka.</b></p>
    <h3>Genitive plural after numbers and “a lot”</h3>
    <p>After <b>pet</b> and up, and after <b>puno, mnogo, malo</b>, nouns take the genitive plural: <b>pet radnika, puno zadataka, mnogo firmi</b>.</p>
    <h3>Start and finish</h3>
    <p><b>počinjem / počnem</b> (I start), <b>završavam / završim</b> (I finish). The first is for habits, the second for one completed time: <b>Svaki dan završavam u četiri, ali danas završim ranije.</b></p>`, [
    L('At work', [
      ['šef', 'boss'],
      ['kolega', 'colleague (man)', 'colleague'],
      ['firma', 'company / firm', 'company', 'firm'],
      ['računar', 'computer'],
      ['plata', 'salary / pay / wages', 'salary', 'pay', 'wages'],
      ['zadatak', 'task / assignment', 'task', 'assignment'],
    ], [
      ['Moj šef je strog, ali pošten.', 'My boss is strict but fair.', 'My boss is strict, but fair.', 'My boss is strict but honest.'],
      ['Radim s dobrim kolegama.', 'I work with good colleagues.'],
      ['Firma ima pedeset radnika.', 'The company has fifty workers.', 'The company has fifty employees.', 'The firm has fifty workers.', 'The firm has fifty employees.'],
      ['Moj računar je opet spor.', 'My computer is slow again.'],
      ['Plata je na kraju mjeseca.', 'The salary comes at the end of the month.', 'We get paid at the end of the month.', 'The salary is paid at the end of the month.', 'Payday is at the end of the month.'],
      ['Danas imam puno zadataka.', 'I have a lot of tasks today.', 'I have many tasks today.', 'I have lots of tasks today.', 'Today I have a lot of tasks.', '=Imam puno zadataka danas.'],
    ]),
    L('Finding a job', [
      ['tražiti', 'to look for / to ask for', 'to look for', 'to ask for', 'to search for'],
      ['oglas', 'advert / ad', 'advert', 'ad', 'advertisement'],
      ['iskustvo', 'experience'],
      ['intervju', 'interview'],
      ['prijava', 'application / registration', 'application', 'registration'],
      ['zaposliti', 'to employ / to hire', 'to employ', 'to hire'],
    ], [
      ['Tražim posao u Sarajevu.', 'I am looking for a job in Sarajevo.', 'I am looking for work in Sarajevo.'],
      ['Vidjela sam oglas u novinama.', 'I saw an advert in the newspaper.', 'I saw an ad in the newspaper.', 'I saw an advertisement in the paper.', 'I saw an ad in the paper.', '~Vidio sam oglas u novinama.'],
      ['Imate li iskustva?', 'Do you have any experience?', 'Do you have experience?', 'Have you got any experience?'],
      ['Sutra imam intervju.', 'I have an interview tomorrow.', 'Tomorrow I have an interview.', '=Imam intervju sutra.'],
      ['Poslao sam prijave u pet firmi.', 'I sent applications to five companies.', 'I have sent applications to five companies.', 'I applied to five companies.', '~Poslala sam prijave u pet firmi.'],
      ['Zaposlili su je odmah.', 'They hired her straight away.', 'They employed her immediately.', 'They hired her immediately.', 'She was hired straight away.', 'They hired her right away.'],
    ]),
    L('A working day', [
      ['početi', 'to begin / to start', 'to begin', 'to start'],
      ['završiti', 'to finish / to end', 'to finish', 'to end', 'to complete'],
      ['pauza', 'break / pause', 'break', 'pause'],
      ['smjena', 'shift'],
      ['prekovremeno', 'overtime'],
      ['umoran', 'tired'],
    ], [
      ['Počinjem raditi u osam.', 'I start work at eight.', 'I begin work at eight.', 'I start working at eight.'],
      ['Završavamo u četiri.', 'We finish at four.', "We finish at four o'clock."],
      ['Imamo pauzu za ručak u podne.', 'We have a lunch break at noon.', 'We have our lunch break at noon.', 'We have a lunch break at midday.'],
      ['Danas radim drugu smjenu.', 'Today I am working the second shift.', 'I am on the second shift today.', 'Today I work the second shift.'],
      ['Često radi prekovremeno.', 'He often works overtime.', 'She often works overtime.'],
      ['Umorna sam, idem kući.', 'I am tired, I am going home.', 'I am tired, I am going home now.', 'I am tired, I will go home.', '~Umoran sam, idem kući.'],
    ]),
  ], { title: 'Prvi dan na poslu', lines: [
    ['Šefica', 'Dobro došli, Armine! Ovo je vaš sto i vaš računar.', 'Welcome, Armin! This is your desk and your computer.'],
    ['Armin', 'Hvala. Kada počinje radno vrijeme?', 'Thank you. When do working hours start?'],
    ['Šefica', 'U osam, a završavamo u četiri. Pauza je u podne.', 'At eight, and we finish at four. The break is at noon.'],
    ['Armin', 'Radimo li subotom?', 'Do we work on Saturdays?'],
    ['Šefica', 'Ne, samo ponekad prekovremeno. Ovo je kolega Senad.', 'No, only sometimes overtime. This is our colleague Senad.'],
    ['Senad', 'Zdravo, Armine! Hoćeš li sa mnom na kahvu u pauzi?', 'Hi, Armin! Do you want to come for a coffee with me in the break?'],
    ['Armin', 'Rado! Već mi se sviđa ovaj posao.', 'Gladly! I already like this job.'],
  ], q: [['When does the working day end?', ['At four', 'At eight', 'At noon']], ['Do they work on Saturdays?', ['No, only sometimes overtime', 'Yes, every Saturday', 'Only in summer']], ['What does Senad invite Armin to?', ['A coffee', 'Lunch', 'A meeting']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Need to and have to</h3>
    <p><b>moram</b> (I must, I have to) and <b>trebam</b> (I need to) take an infinitive: <b>Moram podići novac.</b> You will also hear <b>Moram da podignem novac</b>; in Bosnian the infinitive is more usual.</p>
    <h3>Something is broken</h3>
    <p><b>pokvaren</b> is for machines (<b>pokvaren frižider</b>), <b>slomljen</b> for things that snap (<b>slomljena ruka</b>). <b>Ne radi</b> = it does not work.</p>
    <h3>There is none: nema + genitive</h3>
    <p><b>Nema struje.</b> There is no electricity. <b>Nema vode.</b> There is no water. In the past: <b>Nije bilo struje.</b></p>`, [
    L('At the bank', [
      ['bankomat', 'cash machine / ATM', 'cash machine', 'ATM', 'cashpoint'],
      ['podići', 'to withdraw / to lift / to raise', 'to withdraw', 'to lift', 'to raise'],
      ['uplatiti', 'to pay in / to deposit', 'to pay in', 'to deposit'],
      ['kredit', 'loan / credit', 'loan', 'credit'],
      ['kurs', 'exchange rate / course', 'exchange rate', 'course', 'rate'],
      ['mijenjati', 'to change / to exchange', 'to change', 'to exchange'],
    ], [
      ['Gdje je najbliži bankomat?', 'Where is the nearest cash machine?', 'Where is the nearest ATM?', 'Where is the nearest cashpoint?'],
      ['Moram podići novac.', 'I need to withdraw money.', 'I have to withdraw money.', 'I must withdraw money.', 'I need to take out some money.', 'I have to take out money.'],
      ['Želim uplatiti sto maraka na račun.', 'I want to pay a hundred marks into my account.', 'I would like to deposit a hundred marks into the account.', 'I want to deposit one hundred marks into the account.', 'I want to pay one hundred marks into the account.', 'I want to deposit a hundred marks into my account.'],
      ['Uzeli smo kredit za stan.', 'We took out a loan for the flat.', 'We took out a loan for the apartment.', 'We got a loan for the flat.', 'We took a loan for the flat.', 'We got a loan for the apartment.'],
      ['Koliki je danas kurs eura?', 'What is the euro exchange rate today?', 'What is the exchange rate for the euro today?', "What is today's euro exchange rate?"],
      ['Ovdje mijenjaju novac.', 'They change money here.', 'They exchange money here.', 'You can change money here.'],
    ]),
    L('At the post office', [
      ['pošta', 'post office / post / mail', 'post office', 'post', 'mail'],
      ['paket', 'parcel / package', 'parcel', 'package'],
      ['pismo', 'letter (mail)', 'letter'],
      ['adresa', 'address'],
      ['poslati', 'to send'],
      ['koverta', 'envelope'],
    ], [
      ['Pošta je zatvorena nedjeljom.', 'The post office is closed on Sundays.'],
      ['Želim poslati ovaj paket u Njemačku.', 'I want to send this parcel to Germany.', 'I would like to send this package to Germany.', 'I want to send this package to Germany.', 'I would like to send this parcel to Germany.'],
      ['Napiši adresu na kovertu.', 'Write the address on the envelope.'],
      ['Dobio sam pismo od tetke iz Švedske.', 'I got a letter from my aunt in Sweden.', 'I received a letter from my aunt in Sweden.', 'I have received a letter from my aunt in Sweden.', '~Dobila sam pismo od tetke iz Švedske.'],
      ['Koliko košta slanje pisma u Englesku?', 'How much does it cost to send a letter to England?', 'How much is it to send a letter to England?'],
      ['Paket stiže za tri dana.', 'The parcel arrives in three days.', 'The parcel will arrive in three days.', 'The package arrives in three days.', 'The package will arrive in three days.'],
    ]),
    L('Repairs', [
      ['popraviti', 'to repair / to fix', 'to repair', 'to fix', 'to mend'],
      ['majstor', 'repairman / craftsman / master', 'repairman', 'craftsman', 'handyman', 'master'],
      ['pokvaren', 'broken (machine) / out of order', 'broken', 'out of order', 'rotten'],
      ['slavina', 'tap / faucet', 'tap', 'faucet'],
      ['struja', 'electricity / power / current', 'electricity', 'power', 'current'],
      ['frižider', 'fridge / refrigerator', 'fridge', 'refrigerator'],
    ], [
      ['Možete li popraviti moj telefon?', 'Can you repair my phone?', 'Can you fix my phone?', 'Could you fix my phone?', 'Could you repair my phone?'],
      ['Zvali smo majstora.', 'We called the repairman.', 'We have called a repairman.', 'We called a handyman.', 'We called a repairman.'],
      ['Frižider je pokvaren.', 'The fridge is broken.', 'The fridge is not working.', 'The refrigerator is broken.', 'The fridge is out of order.'],
      ['Slavina u kupatilu curi.', 'The tap in the bathroom is leaking.', 'The bathroom tap is leaking.', 'The faucet in the bathroom is leaking.', 'The tap in the bathroom drips.', 'The bathroom tap is dripping.'],
      ['Nema struje od jutros.', 'There has been no electricity since this morning.', 'There has been no power since this morning.', 'The power has been off since this morning.'],
      ['Kada će biti gotovo?', 'When will it be ready?', 'When will it be done?', 'When will it be finished?'],
    ]),
  ], { title: 'Pokvaren bojler', lines: [
    ['Merima', 'Halo, je li to majstor Fikret?', 'Hello, is that Fikret the repairman?'],
    ['Majstor', 'Jeste. Izvolite.', 'It is. How can I help?'],
    ['Merima', 'Bojler mi ne radi. Nemam tople vode od jučer.', 'My water heater is not working. I have had no hot water since yesterday.'],
    ['Majstor', 'Ima li struje u stanu?', 'Is there electricity in the flat?'],
    ['Merima', 'Ima, sve ostalo radi.', 'There is, everything else works.'],
    ['Majstor', 'Dobro. Mogu doći sutra ujutro, oko devet.', 'All right. I can come tomorrow morning, around nine.'],
    ['Merima', 'Može. Adresa je Titova trideset, treći sprat. Hvala vam!', 'Fine. The address is Titova thirty, third floor. Thank you!'],
  ], q: [['What is broken?', ['The water heater', 'The fridge', 'The tap']], ['When will the repairman come?', ['Tomorrow morning', 'This evening', 'On Monday']], ['Which floor does Merima live on?', ['The third', 'The thirtieth', 'The ninth']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Some of it: the genitive</h3>
    <p>Amounts take the genitive: <b>kilo krompira, malo soli, čaša vode, komad pite</b>. <b>Dodaj soli</b> = add some salt.</p>
    <h3>Recipe commands</h3>
    <p>Recipes speak to <b>ti</b>: <b>dodaj</b> (add), <b>miješaj</b> (stir), <b>stavi</b> (put), <b>peci</b> (bake). Cookbooks often use the infinitive or the <b>vi</b> form instead: <b>Dodati so. Dodajte so.</b></p>
    <h3>Bosnian dishes</h3>
    <p><b>Pita</b> is any rolled filo pie: <b>burek</b> (meat), <b>sirnica</b> (cheese), <b>zeljanica</b> (spinach), <b>krompiruša</b> (potato). <b>Dolma</b> is a stuffed vegetable; <b>sogan-dolma</b> is stuffed onion.</p>`, [
    L('At the market', [
      ['krompir', 'potato / potatoes', 'potato', 'potatoes'],
      ['luk', 'onion / onions', 'onion', 'onions'],
      ['paradajz', 'tomato / tomatoes', 'tomato', 'tomatoes'],
      ['jabuka', 'apple'],
      ['kilo', 'kilo / kilogram', 'kilo', 'kilogram'],
      ['svjež', 'fresh'],
    ], [
      ['Kilo krompira, molim.', 'A kilo of potatoes, please.', 'One kilo of potatoes, please.'],
      ['Ovaj paradajz je jako svjež.', 'These tomatoes are very fresh.', 'This tomato is very fresh.', 'These tomatoes are really fresh.'],
      ['Trebam dvije glavice luka.', 'I need two onions.', 'I need two heads of onion.'],
      ['Ove jabuke su domaće.', 'These apples are home-grown.', 'These apples are local.', 'These apples are homegrown.'],
      ['Na pijaci je sve svježe.', 'Everything at the market is fresh.', 'At the market everything is fresh.', 'Everything is fresh at the market.'],
      ['Koliko košta kilo jabuka?', 'How much is a kilo of apples?', 'How much does a kilo of apples cost?'],
    ]),
    L('A recipe', [
      ['so', 'salt'],
      ['ulje', 'oil'],
      ['brašno', 'flour'],
      ['dodati', 'to add'],
      ['miješati', 'to mix / to stir', 'to mix', 'to stir'],
      ['peći', 'to bake / to roast', 'to bake', 'to roast'],
    ], [
      ['Dodaj malo soli.', 'Add a little salt.', 'Add some salt.', 'Add a bit of salt.'],
      ['Treba nam kilo brašna i malo ulja.', 'We need a kilo of flour and a little oil.', 'We need a kilo of flour and some oil.', 'We need a kilo of flour and a bit of oil.'],
      ['Miješaj polako deset minuta.', 'Stir slowly for ten minutes.', 'Mix slowly for ten minutes.'],
      ['Nana peče pitu svake nedjelje.', 'Grandma bakes a pie every Sunday.', 'Grandmother bakes pita every Sunday.', 'Grandma bakes pita every Sunday.', 'My grandmother bakes a pie every Sunday.', 'Grandmother bakes a pie every Sunday.'],
      ['Pita se peče pola sata.', 'The pie bakes for half an hour.', 'The pie is baked for half an hour.', 'The pita bakes for half an hour.', 'Pita is baked for half an hour.'],
      ['Za sogan-dolmu treba ti luk i meso.', 'For sogan-dolma you need onions and meat.', 'You need onions and meat for sogan-dolma.', 'For sogan dolma you need onions and meat.'],
    ]),
    L('In the kitchen', [
      ['kuhati', 'to cook / to boil', 'to cook', 'to boil'],
      ['tanjir', 'plate'],
      ['kašika', 'spoon'],
      ['nož', 'knife'],
      ['šerpa', 'pot / saucepan', 'pot', 'saucepan'],
      ['rerna', 'oven'],
    ], [
      ['Ko danas kuha?', 'Who is cooking today?', 'Who cooks today?'],
      ['Stavi tanjire na sto.', 'Put the plates on the table.', 'Set the plates on the table.'],
      ['Treba mi veća šerpa.', 'I need a bigger pot.', 'I need a bigger saucepan.', 'I need a larger pot.'],
      ['Ovaj nož nije oštar.', 'This knife is not sharp.'],
      ['Supu jedemo kašikom.', 'We eat soup with a spoon.', 'We eat the soup with a spoon.', '=Jedemo supu kašikom.'],
      ['Rerna je već vruća.', 'The oven is already hot.'],
    ]),
  ], { title: 'Nanina pita', lines: [
    ['Ena', 'Nana, kako se pravi zeljanica?', 'Grandma, how do you make spinach pie?'],
    ['Nana', 'Prvo trebaš brašno, vodu, malo soli i ulja.', 'First you need flour, water, a little salt and oil.'],
    ['Ena', 'I to je sve za tijesto?', 'And that is all for the dough?'],
    ['Nana', 'Jeste. Onda razvij tijesto na stolu, tanko kao papir.', 'It is. Then roll the dough out on the table, as thin as paper.'],
    ['Ena', 'Kao papir? To je teško!', 'As thin as paper? That is hard!'],
    ['Nana', 'Teško je samo prvih deset godina, dušo.', 'It is hard only for the first ten years, darling.'],
    ['Ena', 'A šta ide unutra?', 'And what goes inside?'],
    ['Nana', 'Zelje, sir i jaje. Pa peci u rerni pola sata.', 'Spinach, cheese and an egg. Then bake in the oven for half an hour.'],
  ], q: [['What are they making?', ['Spinach pie', 'Burek', 'Cheese pie only']], ['How thin should the dough be?', ['As thin as paper', 'As thin as a finger', 'It does not matter']], ['How long does it bake?', ['Half an hour', 'An hour', 'Ten minutes']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Feelings with mi, ti, mu</h3>
    <p>Many feelings use the dative: <b>Žao mi je</b> (I am sorry), <b>Dosadno mi je</b> (I am bored), <b>Drago mi je</b> (I am glad). Change the pronoun for other people: <b>Žao mu je</b> (he is sorry), <b>Dosadno joj je</b> (she is bored).</p>
    <h3>Adjectives for men and women</h3>
    <p><b>sretan / sretna</b> (happy), <b>tužan / tužna</b> (sad), <b>umoran / umorna</b> (tired). The <b>-a-</b> of the masculine drops in the other forms.</p>
    <h3>Because</h3>
    <p><b>jer</b> and <b>zato što</b> both mean “because”. <b>Zato</b> alone means “that is why”: <b>Bolestan sam, zato ne dolazim.</b></p>
    <h3>I think that</h3>
    <p><b>Mislim da…</b> = I think that…: <b>Mislim da imaš pravo</b> (I think you are right).</p>`, [
    L('Emotions', [
      ['sretan', 'happy'],
      ['tužan', 'sad'],
      ['ljut', 'angry / hot (spicy)', 'angry', 'cross', 'hot'],
      ['nervozan', 'nervous'],
      ['uplašen', 'scared / frightened', 'scared', 'frightened', 'afraid'],
      ['iznenađen', 'surprised'],
    ], [
      ['Danas sam jako sretna.', 'I am very happy today.', 'Today I am very happy.', 'I am really happy today.', '~Danas sam jako sretan.'],
      ['Zašto si tužan?', 'Why are you sad?', '~Zašto si tužna?'],
      ['Šef je ljut na mene.', 'The boss is angry with me.', 'The boss is angry at me.', 'My boss is angry with me.', 'My boss is mad at me.', 'The boss is mad at me.'],
      ['Nervozan sam prije ispita.', 'I am nervous before exams.', 'I am nervous before the exam.', 'I get nervous before exams.', '~Nervozna sam prije ispita.'],
      ['Djeca su bila uplašena.', 'The children were scared.', 'The children were frightened.', 'The kids were scared.', 'The children were afraid.'],
      ['Bili smo jako iznenađeni.', 'We were very surprised.', 'We were really surprised.'],
    ]),
    L('Opinions', [
      ['misliti', 'to think'],
      ['mišljenje', 'opinion'],
      ['slažem se', '(I) agree', 'I agree'],
      ['sigurno', 'certainly / surely / for sure', 'certainly', 'surely', 'for sure', 'safely'],
      ['možda', 'maybe / perhaps', 'maybe', 'perhaps'],
      ['istina', 'truth / true', 'truth', 'true'],
    ], [
      ['Mislim da imaš pravo.', 'I think you are right.', 'I think that you are right.'],
      ['Šta ti misliš?', 'What do you think?', '~Šta vi mislite?', '~Šta misliš?'],
      ['Po mom mišljenju, film je dosadan.', 'In my opinion, the film is boring.', 'In my opinion, the movie is boring.', 'In my view, the film is boring.'],
      ['Slažem se s tobom.', 'I agree with you.', '~Slažem se s vama.'],
      ['Možda je tako, ali nisam siguran.', 'Maybe it is so, but I am not sure.', 'Perhaps that is so, but I am not sure.', 'Maybe so, but I am not sure.', 'Maybe that is true, but I am not sure.', '~Možda je tako, ali nisam sigurna.'],
      ['To nije istina!', 'That is not true!', 'It is not true!', 'That is not the truth!', 'This is not true!'],
      ['Sigurno će doći.', 'He will certainly come.', 'He will surely come.', 'She will certainly come.', 'He is sure to come.', 'They will certainly come.'],
    ]),
    L('Reasons', [
      ['zašto', 'why'],
      ['jer', 'because / since', 'because', 'since', 'as'],
      ['zato', 'that is why / so', 'that is why', 'so', 'therefore'],
      ['razlog', 'reason'],
      ['žao mi je', 'I am sorry', 'sorry', "I'm sorry"],
      ['dosadno', 'boring / bored', 'boring', 'bored'],
    ], [
      ['Zašto ne dolaziš?', 'Why are you not coming?', "Why aren't you coming?", 'Why do you not come?'],
      ['Ne mogu doći jer sam bolestan.', 'I cannot come because I am ill.', 'I cannot come because I am sick.', 'I am not able to come because I am ill.', '~Ne mogu doći jer sam bolesna.', '~Ne mogu doći zato što sam bolestan.'],
      ['Pada kiša, zato ostajemo kod kuće.', 'It is raining, so we are staying at home.', 'It is raining, that is why we are staying at home.', 'It is raining, so we are staying home.', 'It is raining, so we stay at home.'],
      ['Koji je razlog?', 'What is the reason?', 'What is the reason for it?'],
      ['Žao mi je, zakasnio sam.', 'I am sorry, I am late.', 'I am sorry I am late.', 'Sorry, I am late.', 'I am sorry, I was late.', '~Žao mi je, zakasnila sam.'],
      ['Dosadno mi je.', 'I am bored.', 'I feel bored.'],
    ]),
  ], { title: 'Loš dan', lines: [
    ['Azra', 'Šta ti je, Jasmine? Izgledaš tužno.', 'What is the matter, Jasmin? You look sad.'],
    ['Jasmin', 'Loš dan. Šef je ljut na mene.', 'A bad day. The boss is angry with me.'],
    ['Azra', 'Zašto? Šta se desilo?', 'Why? What happened?'],
    ['Jasmin', 'Zakasnio sam na sastanak jer autobus nije došao.', 'I was late for the meeting because the bus did not come.'],
    ['Azra', 'To nije tvoja greška! Mislim da nije pošteno.', 'That is not your fault! I think it is not fair.'],
    ['Jasmin', 'Možda imaš pravo. Ali svejedno sam nervozan.', 'Maybe you are right. But I am nervous all the same.'],
    ['Azra', 'Hajde, idemo na kolače. Ja častim!', 'Come on, let us go for some cakes. My treat!'],
    ['Jasmin', 'E, sad sam već sretniji.', 'Well, now I am already happier.'],
  ], q: [['Why is Jasmin sad?', ['His boss is angry with him', 'He is ill', 'He lost his phone']], ['Why was he late?', ['The bus did not come', 'He overslept', 'It was raining']], ['Who pays for the cakes?', ['Azra', 'Jasmin', 'The boss']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>Bigger, older</h3>
    <p>Most adjectives add <b>-iji</b>: <b>star → stariji</b>, <b>nov → noviji</b>. Short ones add <b>-ji</b> and change the consonant: <b>mlad → mlađi</b>, <b>brz → brži</b>, <b>jak → jači</b>. Learn the irregulars: <b>dobar → bolji</b>, <b>loš → gori</b>, <b>velik → veći</b>, <b>mali → manji</b>.</p>
    <h3>Than: od or nego</h3>
    <p><b>od</b> + genitive or <b>nego</b> + nominative: <b>Stariji sam od brata</b> = <b>Stariji sam nego brat.</b></p>
    <h3>The best: naj-</h3>
    <p>Add <b>naj-</b> to the comparative: <b>bolji → najbolji</b>, <b>ljepši → najljepši</b>. Adverbs work the same way: <b>više → najviše</b>.</p>`, [
    L('More and less', [
      ['veći', 'bigger / larger', 'bigger', 'larger'],
      ['manji', 'smaller'],
      ['bolji', 'better'],
      ['gori', 'worse'],
      ['više', 'more / any more', 'more', 'any more'],
      ['manje', 'less / fewer', 'less', 'fewer'],
    ], [
      ['Sarajevo je veće od Mostara.', 'Sarajevo is bigger than Mostar.', 'Sarajevo is larger than Mostar.', '~Sarajevo je veće nego Mostar.'],
      ['Moj stan je manji od tvog.', 'My flat is smaller than yours.', 'My apartment is smaller than yours.', '~Moj stan je manji od tvoga.'],
      ['Ovaj burek je bolji nego jučer.', 'This burek is better than yesterday.', "This burek is better than yesterday's."],
      ['Vrijeme je danas gore nego jučer.', 'The weather is worse today than yesterday.', 'Today the weather is worse than yesterday.'],
      ['Trebam više vremena.', 'I need more time.', '~Treba mi više vremena.'],
      ['Sada pušim manje.', 'Now I smoke less.', 'I smoke less now.', '=Pušim manje sada.'],
    ]),
    L('The best', [
      ['najbolji', 'the best', 'best'],
      ['najveći', 'the biggest / the largest', 'the biggest', 'the largest', 'biggest', 'largest'],
      ['najstariji', 'the oldest', 'oldest', 'eldest'],
      ['najljepši', 'the most beautiful', 'most beautiful', 'the prettiest', 'the loveliest'],
      ['najmlađi', 'the youngest', 'youngest'],
      ['najviše', 'the most / most of all', 'the most', 'most', 'most of all'],
    ], [
      ['Ovo su najbolji ćevapi u gradu.', 'These are the best ćevapi in town.', 'These are the best cevapi in town.', 'These are the best ćevapi in the city.', 'These are the best cevapi in the city.'],
      ['Koji je najveći grad u Bosni?', 'Which is the biggest city in Bosnia?', 'What is the biggest city in Bosnia?', 'Which is the largest city in Bosnia?', 'What is the largest city in Bosnia?'],
      ['Moj djed je najstariji u selu.', 'My grandfather is the oldest in the village.', 'My grandfather is the oldest person in the village.', 'My grandpa is the oldest in the village.'],
      ['Za mene je Mostar najljepši grad.', 'For me, Mostar is the most beautiful city.', 'To me, Mostar is the most beautiful town.', 'For me, Mostar is the most beautiful town.', 'To me, Mostar is the most beautiful city.'],
      ['Amina je najmlađa u razredu.', 'Amina is the youngest in the class.', 'Amina is the youngest in her class.'],
      ['Šta voliš najviše?', 'What do you like most?', 'What do you love most?', 'What do you like the most?', 'What do you love the most?', 'What do you like best?'],
    ]),
    L('Describing places', [
      ['selo', 'village / countryside', 'village', 'countryside', 'country'],
      ['planina', 'mountain'],
      ['rijeka', 'river'],
      ['mirno', 'quiet / calm / peaceful', 'quiet', 'calm', 'peaceful', 'quietly', 'calmly'],
      ['bučno', 'noisy / loudly', 'noisy', 'loud', 'loudly'],
      ['čist', 'clean / clear / pure', 'clean', 'clear', 'pure'],
    ], [
      ['Moja nana živi na selu.', 'My grandmother lives in the countryside.', 'My grandmother lives in the village.', 'My grandma lives in the country.', 'My grandmother lives in a village.', 'My grandma lives in the countryside.', 'My grandmother lives in the country.'],
      ['Planine oko Sarajeva su visoke.', 'The mountains around Sarajevo are high.', 'The mountains around Sarajevo are tall.'],
      ['Neretva je najljepša rijeka.', 'The Neretva is the most beautiful river.', 'The Neretva is the loveliest river.'],
      ['Na selu je mirnije nego u gradu.', 'It is quieter in the countryside than in the city.', 'The countryside is quieter than the city.', 'It is more peaceful in the village than in the town.', 'It is calmer in the countryside than in the city.', 'It is quieter in the village than in the city.'],
      ['Naša ulica je jako bučna.', 'Our street is very noisy.', 'Our street is really noisy.'],
      ['Voda u rijeci je čista i hladna.', 'The water in the river is clean and cold.', 'The river water is clean and cold.', 'The water in the river is clear and cold.'],
    ]),
  ], { title: 'Sarajevo ili Mostar?', lines: [
    ['Tarik', 'Za mene je Sarajevo najljepši grad na svijetu.', 'For me, Sarajevo is the most beautiful city in the world.'],
    ['Dženana', 'Molim? Mostar je mnogo ljepši!', 'Excuse me? Mostar is much more beautiful!'],
    ['Tarik', 'Sarajevo je veće i ima više kafića.', 'Sarajevo is bigger and has more cafés.'],
    ['Dženana', 'Ali u Mostaru je toplije, a Neretva je čistija od Miljacke.', 'But it is warmer in Mostar, and the Neretva is cleaner than the Miljacka.'],
    ['Tarik', 'Dobro, ali ćevapi su bolji u Sarajevu.', 'All right, but the ćevapi are better in Sarajevo.'],
    ['Dženana', 'To nije istina! Najbolji ćevapi su u Mostaru.', 'That is not true! The best ćevapi are in Mostar.'],
    ['Tarik', 'A Travnik? Kažu da su tamo najbolji.', 'And Travnik? They say they are the best there.'],
    ['Dženana', 'E, tu se slažemo. Idemo u Travnik!', 'Well, on that we agree. Let us go to Travnik!'],
  ], q: [['Which city does Dženana prefer?', ['Mostar', 'Sarajevo', 'Travnik']], ['What does Tarik say Sarajevo has more of?', ['Cafés', 'Rivers', 'Bridges']], ['Where do they decide to go?', ['To Travnik', 'To Mostar', 'To Sarajevo']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>Animals as objects</h3>
    <p>Masculine animals add <b>-a</b> as objects, like people: <b>pas → Imam psa</b>, <b>konj → Vidim konja</b>. Feminine animals change <b>-a</b> to <b>-u</b>: <b>krava → Imam kravu</b>.</p>
    <h3>Where in nature</h3>
    <p><b>u šumi</b> (in the forest), <b>na planini</b> (on the mountain), <b>na rijeci</b> (at the river), <b>u rijeci</b> (in the river), <b>na selu</b> (in the countryside).</p>
    <h3>Don't!</h3>
    <p><b>Ne</b> + command: <b>Ne bacaj smeće!</b> Signs often use the infinitive: <b>Zabranjeno pušenje.</b> (No smoking.)</p>`, [
    L('Animals', [
      ['pas', 'dog'],
      ['konj', 'horse'],
      ['krava', 'cow'],
      ['ptica', 'bird'],
      ['ovca', 'sheep'],
      ['medvjed', 'bear'],
    ], [
      ['Imamo psa i dvije mačke.', 'We have a dog and two cats.', 'We have got a dog and two cats.'],
      ['Djed ima konja i tri krave.', 'Grandpa has a horse and three cows.', 'Grandfather has a horse and three cows.', 'My grandfather has a horse and three cows.'],
      ['Ptice pjevaju ujutro.', 'The birds sing in the morning.', 'Birds sing in the morning.', 'The birds are singing in the morning.'],
      ['Na planini ima mnogo ovaca.', 'There are many sheep on the mountain.', 'There are lots of sheep on the mountain.', 'There are a lot of sheep on the mountain.'],
      ['U šumi živi medvjed.', 'A bear lives in the forest.', 'A bear lives in the woods.', 'There is a bear living in the forest.'],
      ['Pas laje na poštara.', 'The dog is barking at the postman.', 'The dog barks at the postman.', 'The dog is barking at the mailman.'],
    ]),
    L('Landscapes', [
      ['šuma', 'forest / woods', 'forest', 'woods', 'wood'],
      ['jezero', 'lake'],
      ['brdo', 'hill'],
      ['polje', 'field'],
      ['kamen', 'stone / rock', 'stone', 'rock'],
      ['obala', 'coast / bank / shore', 'coast', 'bank', 'shore'],
    ], [
      ['Iza kuće je velika šuma.', 'Behind the house there is a big forest.', 'There is a big forest behind the house.', 'There is a large forest behind the house.'],
      ['Ljeti se kupamo u jezeru.', 'In summer we swim in the lake.', 'We swim in the lake in summer.', 'In the summer we bathe in the lake.', 'In the summer we swim in the lake.'],
      ['Popeli smo se na brdo.', 'We climbed the hill.', 'We climbed up the hill.', 'We went up the hill.'],
      ['Polja su zelena u proljeće.', 'The fields are green in spring.', 'In spring the fields are green.', 'The fields are green in the spring.'],
      ['Stari most je od kamena.', 'The Old Bridge is made of stone.', 'The Old Bridge is built of stone.'],
      ['Sjedimo na obali rijeke.', 'We are sitting on the river bank.', 'We sit on the bank of the river.', 'We are sitting on the riverbank.', 'We are sitting on the bank of the river.'],
    ]),
    L('The environment', [
      ['priroda', 'nature'],
      ['zrak', 'air'],
      ['smeće', 'rubbish / garbage / litter', 'rubbish', 'garbage', 'litter', 'trash'],
      ['zagađen', 'polluted'],
      ['čuvati', 'to protect / to look after / to keep', 'to protect', 'to look after', 'to keep', 'to guard'],
      ['reciklirati', 'to recycle'],
    ], [
      ['Volim prirodu.', 'I love nature.', 'I like nature.'],
      ['Zimi je zrak u Sarajevu zagađen.', 'In winter the air in Sarajevo is polluted.', 'The air in Sarajevo is polluted in winter.'],
      ['Ne bacaj smeće u rijeku!', 'Do not throw rubbish in the river!', 'Do not throw rubbish into the river!', 'Do not throw garbage into the river!', 'Do not throw litter in the river!', 'Do not throw trash in the river!'],
      ['Moramo čuvati prirodu.', 'We must protect nature.', 'We have to protect nature.', 'We must look after nature.', 'We have to take care of nature.'],
      ['Da li recikliraš plastiku?', 'Do you recycle plastic?', '~Recikliraš li plastiku?'],
      ['Rijeke u Bosni su još čiste.', 'The rivers in Bosnia are still clean.', 'Rivers in Bosnia are still clean.'],
    ]),
  ], { title: 'Izlet na Vrelo Bosne', lines: [
    ['Elma', 'Pogledaj, labudovi na jezeru!', 'Look, swans on the lake!'],
    ['Adnan', 'Ovdje je tako mirno. I zrak je čist.', 'It is so peaceful here. And the air is clean.'],
    ['Elma', 'Da, ne kao u gradu zimi.', 'Yes, not like in the city in winter.'],
    ['Adnan', 'Je li ovo izvor rijeke Bosne?', 'Is this the source of the river Bosna?'],
    ['Elma', 'Jeste. Voda izlazi ispod planine Igman.', 'It is. The water comes out from under Mount Igman.'],
    ['Adnan', 'Neko je ostavio smeće pored klupe. To me ljuti!', 'Someone left rubbish by the bench. That makes me angry!'],
    ['Elma', 'Hajde, bacit ćemo ga u kantu. Moramo čuvati prirodu.', 'Come on, we will throw it in the bin. We must protect nature.'],
  ], q: [['What do they see on the lake?', ['Swans', 'Ducks', 'Boats']], ['Where does the water come from?', ['From under Mount Igman', 'From the Miljacka', 'From the sea']], ['What do they do with the rubbish?', ['They throw it in the bin', 'They leave it', 'They take it home']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>Done or doing: aspect</h3>
    <p>Most verbs come in pairs. One is for an action in progress or a habit (<b>čitati</b>, <b>pisati</b>), the other for one finished action (<b>pročitati</b>, <b>napisati</b>): <b>Čitao sam članak</b> (I was reading an article), <b>Pročitao sam članak</b> (I read the whole article).</p>
    <h3>Calling</h3>
    <p><b>nazvati</b> (to call, once) and <b>zvati</b> (to call, in general): <b>Nazvat ću te sutra.</b> On the phone, say <b>Halo?</b></p>
    <h3>Words from English</h3>
    <p>Technology words are often English, spelled the Bosnian way: <b>kompjuter</b> (also <b>računar</b>), <b>imejl</b> or <b>e-mail</b>, <b>aplikacija</b>, <b>lajkati</b>.</p>`, [
    L('The phone', [
      ['mobitel', 'mobile phone / cell phone', 'mobile phone', 'cell phone', 'mobile', 'phone'],
      ['poruka', 'message / text', 'message', 'text', 'text message'],
      ['nazvati', 'to call / to ring', 'to call', 'to ring', 'to phone'],
      ['broj', 'number / size', 'number', 'size'],
      ['puniti', 'to charge / to fill', 'to charge', 'to fill'],
      ['baterija', 'battery'],
    ], [
      ['Gdje je moj mobitel?', 'Where is my mobile phone?', 'Where is my phone?', 'Where is my cell phone?', 'Where is my mobile?'],
      ['Poslala sam ti poruku.', 'I sent you a message.', 'I have sent you a message.', 'I texted you.', 'I sent you a text.', '~Poslao sam ti poruku.'],
      ['Nazvat ću te večeras.', 'I will call you tonight.', 'I will ring you this evening.', 'I will call you this evening.', 'I will phone you tonight.', 'I will ring you tonight.'],
      ['Koji je tvoj broj?', 'What is your number?', 'What is your phone number?'],
      ['Moram napuniti mobitel.', 'I have to charge my phone.', 'I need to charge my phone.', 'I must charge my mobile.', 'I have to charge my mobile phone.'],
      ['Baterija je prazna.', 'The battery is flat.', 'The battery is dead.', 'The battery is empty.'],
    ]),
    L('The internet', [
      ['internet', 'internet'],
      ['stranica', 'page / website', 'page', 'website', 'site'],
      ['lozinka', 'password'],
      ['preuzeti', 'to download / to take over', 'to download', 'to take over'],
      ['mreža', 'network / net / signal', 'network', 'net', 'signal'],
      ['aplikacija', 'app / application', 'app', 'application'],
    ], [
      ['Nemamo interneta.', 'We have no internet.', 'We do not have internet.', 'We do not have any internet.'],
      ['Pogledaj na njihovoj stranici.', 'Look on their website.', 'Have a look on their website.', 'Check their website.', 'Look at their website.'],
      ['Zaboravio sam lozinku.', 'I have forgotten my password.', 'I forgot my password.', 'I have forgotten the password.', '~Zaboravila sam lozinku.'],
      ['Preuzmi ovu aplikaciju, odlična je.', 'Download this app, it is great.', 'Download this app, it is excellent.', 'Download this application, it is great.'],
      ['Ovdje nema mreže.', 'There is no signal here.', 'There is no network here.', 'There is no reception here.'],
      ['Koja je lozinka za internet?', 'What is the password for the internet?', 'What is the internet password?', 'What is the Wi-Fi password?'],
    ]),
    L('The news', [
      ['vijesti', 'news'],
      ['novine', 'newspaper / newspapers', 'newspaper', 'newspapers', 'paper'],
      ['televizija', 'television / TV', 'television', 'TV'],
      ['članak', 'article'],
      ['objaviti', 'to publish / to announce', 'to publish', 'to announce', 'to post'],
      ['događaj', 'event'],
    ], [
      ['Gledam vijesti svako veče.', 'I watch the news every evening.', 'I watch the news every night.'],
      ['Djed svaki dan čita novine.', 'Grandpa reads the newspaper every day.', 'Grandfather reads the paper every day.', 'My grandfather reads the newspaper every day.', 'Grandpa reads the paper every day.'],
      ['Šta ima na televiziji?', 'What is on television?', 'What is on TV?'],
      ['Pročitao sam zanimljiv članak.', 'I read an interesting article.', 'I have read an interesting article.', '~Pročitala sam zanimljiv članak.'],
      ['Rezultati će biti objavljeni sutra.', 'The results will be published tomorrow.', 'The results will be announced tomorrow.'],
      ['To je bio događaj godine.', 'That was the event of the year.', 'It was the event of the year.'],
    ]),
  ], { title: 'Nana i mobitel', lines: [
    ['Nana', 'Harise, sine, ovaj mobitel opet ne radi!', 'Haris, son, this mobile is not working again!'],
    ['Haris', 'Pokaži, nana… Baterija je prazna. Moraš ga napuniti.', 'Show me, Grandma… The battery is flat. You have to charge it.'],
    ['Nana', 'Opet? Pa punila sam ga sedmicu dana!', 'Again? But I charged it a week ago!'],
    ['Haris', 'Mobitel se puni svaki dan, nana.', 'A mobile phone is charged every day, Grandma.'],
    ['Nana', 'Moj stari telefon je radio mjesec dana.', 'My old phone worked for a month.'],
    ['Haris', 'Ali stari telefon nije imao internet ni aplikacije.', 'But the old phone did not have the internet or apps.'],
    ['Nana', 'Ne treba meni internet. Hoću samo nazvati tetku u Švedskoj.', 'I do not need the internet. I just want to call your aunt in Sweden.'],
  ], q: [['What is wrong with the phone?', ['The battery is flat', 'The screen is broken', 'There is no signal']], ['How long did the old phone work on one charge?', ['A month', 'A week', 'A day']], ['Who does Grandma want to call?', ['The aunt in Sweden', 'Haris', 'A doctor']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Born and grew up</h3>
    <p><b>Rodio sam se</b> / <b>rodila sam se</b> = I was born. <b>Odrastao sam</b> / <b>odrasla sam</b> = I grew up. Note the short feminine: <b>odrastao → odrasla</b>.</p>
    <h3>Getting married</h3>
    <p>A man <b>se oženi</b> (takes a wife), a woman <b>se uda</b> (goes to a husband): <b>Oženio se Amrom. Udala se za Emira.</b> For a couple: <b>Vjenčali su se.</b></p>
    <h3>Ago and used to</h3>
    <p><b>prije</b> + genitive = ago: <b>prije pet godina</b>. For “used to”, use the ongoing verb in the past: <b>Igrao sam se na ulici</b> (I used to play in the street), or <b>nekad</b>: <b>Nekad je ovdje bila pijaca.</b></p>`, [
    L('Childhood', [
      ['djetinjstvo', 'childhood'],
      ['roditi se', 'to be born'],
      ['odrastati', 'to grow up'],
      ['sjećati se', 'to remember'],
      ['igračka', 'toy'],
      ['komšija', 'neighbour (man)', 'neighbour', 'neighbor'],
    ], [
      ['Rodila sam se u Bihaću.', 'I was born in Bihać.', 'I was born in Bihac.', '~Rodio sam se u Bihaću.'],
      ['Odrastao sam u Zenici.', 'I grew up in Zenica.', '~Odrasla sam u Zenici.'],
      ['Imala sam sretno djetinjstvo.', 'I had a happy childhood.', '~Imao sam sretno djetinjstvo.'],
      ['Sjećaš li se našeg komšije Mehe?', 'Do you remember our neighbour Meho?', 'Do you remember our neighbour, Meho?', '~Da li se sjećaš našeg komšije Mehe?'],
      ['Kad sam bio mali, igrao sam se na ulici.', 'When I was little, I played in the street.', 'When I was small, I played in the street.', 'When I was a child, I played in the street.', 'When I was little, I used to play in the street.', 'When I was small, I used to play in the street.', '~Kad sam bila mala, igrala sam se na ulici.'],
      ['Ovo je bila moja omiljena igračka.', 'This was my favourite toy.', 'That was my favourite toy.'],
    ]),
    L('Big events', [
      ['vjenčanje', 'wedding'],
      ['oženiti se', 'to marry / to get married (of a man)', 'to marry', 'to get married'],
      ['udati se', 'to marry / to get married (of a woman)', 'to marry', 'to get married'],
      ['preseliti se', 'to move (house)', 'to move', 'to move house', 'to relocate'],
      ['diplomirati', 'to graduate'],
      ['rat', 'war'],
    ], [
      ['Vjenčanje je bilo u junu.', 'The wedding was in June.'],
      ['Oženio se prošle godine.', 'He got married last year.', 'He married last year.'],
      ['Udala se za Mostarca.', 'She married a man from Mostar.', 'She married a Mostar man.', 'She got married to a man from Mostar.'],
      ['Preselili smo se u Sarajevo prije pet godina.', 'We moved to Sarajevo five years ago.', 'Five years ago we moved to Sarajevo.'],
      ['Diplomirala je na Univerzitetu u Tuzli.', 'She graduated from the University of Tuzla.', 'She graduated from the University in Tuzla.', 'She graduated at the University of Tuzla.'],
      ['Za vrijeme rata živjeli su u Njemačkoj.', 'During the war they lived in Germany.', 'They lived in Germany during the war.'],
    ]),
    L('Then and now', [
      ['nekad', 'once / in the old days / sometimes', 'once', 'in the old days', 'sometimes', 'formerly'],
      ['prije', 'before / ago / earlier', 'before', 'ago', 'earlier'],
      ['promijeniti se', 'to change (oneself)', 'to change'],
      ['sjećanje', 'memory (of something)', 'memory', 'recollection'],
      ['ostati', 'to stay / to remain', 'to stay', 'to remain'],
      ['isti', 'the same', 'same'],
    ], [
      ['Nekad je ovdje bila pijaca.', 'There used to be a market here.', 'Once there was a market here.', 'There was once a market here.'],
      ['Prije deset godina nisam znao bosanski.', 'Ten years ago I did not know Bosnian.', 'I did not know Bosnian ten years ago.', '~Prije deset godina nisam znala bosanski.'],
      ['Grad se mnogo promijenio.', 'The city has changed a lot.', 'The town has changed a lot.', 'The city has changed a great deal.', 'The city changed a lot.'],
      ['To je moje najljepše sjećanje.', 'That is my most beautiful memory.', 'That is my best memory.', 'It is my most beautiful memory.', 'That is my loveliest memory.', 'That is my fondest memory.'],
      ['Ostali smo prijatelji do danas.', 'We have stayed friends to this day.', 'We have remained friends until today.', 'We remained friends to this day.', 'We have stayed friends until today.', 'We have remained friends to this day.'],
      ['Ti si isti kao prije!', 'You are the same as before!', 'You are just the same as before!', 'You have not changed!', '~Ti si ista kao prije!'],
    ]),
  ], { title: 'Stara komšinica', lines: [
    ['Hajra', 'Ja ne vjerujem! Jesi li to ti, Mirza?', 'I do not believe it! Is that you, Mirza?'],
    ['Mirza', 'Teta Hajra! Pa vi ste ista kao prije!', 'Auntie Hajra! Why, you are the same as before!'],
    ['Hajra', 'Ma kakvi! A ti si bio ovoliki kad ste se preselili.', 'Oh, come on! And you were this big when you moved away.'],
    ['Mirza', 'Imao sam deset godina. Sjećate li se kako sam razbio vaš prozor?', 'I was ten. Do you remember how I broke your window?'],
    ['Hajra', 'Kako da ne! Loptom, u nedjelju ujutro.', 'Of course I do! With a ball, on a Sunday morning.'],
    ['Mirza', 'Žao mi je i danas. Sada živim u Tuzli, oženio sam se.', 'I am still sorry about it today. Now I live in Tuzla, I have got married.'],
    ['Hajra', 'Divno! Imate li djece?', 'Wonderful! Do you have children?'],
    ['Mirza', 'Imamo sina. I on stalno igra fudbal na ulici!', 'We have a son. He also plays football in the street all the time!'],
  ], q: [['How old was Mirza when he moved?', ['Ten', 'Five', 'Twenty']], ['What did Mirza break?', ['A window', 'A door', 'A car']], ['Where does Mirza live now?', ['In Tuzla', 'In Sarajevo', 'In Germany']]] }),
);

Object.assign(C.gloss, {
  'boli': 'hurts', 'me': 'me', 'bole': '(they) hurt', 'noge': 'legs / feet', 'slomio': 'broke (man)', 'ruku': 'arm / hand', 'te': 'you (object)',
  'problem': 'problem', 'leđima': 'back', 'moram': '(I) must / have to', 'ići': 'to go', 'zubaru': 'dentist', 'temperaturu': 'temperature',
  'uzimajte': 'take! (polite)', 'ovaj': 'this', 'puta': 'times', 'dnevno': 'a day / daily', 'otvorena': 'open', 'ljekara': 'doctor', 'dao': 'gave (man)',
  'najvažnije': 'the most important (thing)', 'jedi': 'eat!', 'voća': 'fruit', 'povrća': 'vegetables', 'vježbam': '(I) exercise', 'svako': 'every', 'jutro': 'morning',
  'puši': '(he, she) smokes', 'trebao': 'should (trebao bi = you should, to a man)', 'bi': 'would (trebao bi = you should)', 'zdrava': 'healthy', 'jaka': 'strong',
  'kada': 'when', 'banju': 'Banja (Banja Luka)', 'luku': 'Luka (Banja Luka)', 'jednu': 'one', 'povratnu': 'return (ticket)', 'polazi': 'leaves / departs',
  'drugog': 'second', 'perona': 'platform', 'sata': 'hour', 'red': 'order / row (red vožnje = timetable)', 'vožnje': 'driving / ride (red vožnje = timetable)',
  'petnaest': 'fifteen', 'rezervaciju': 'reservation', 'ime': 'name', 'begić': 'Begić (surname)', 'slobodnu': 'free / vacant', 'sobu': 'room', 'noći': 'nights',
  'doručkom': 'breakfast', 'recepciji': 'reception', 'prekrasan': 'wonderful / gorgeous', 'planiramo': '(we) plan', 'hercegovinu': 'Herzegovina',
  'zaboravi': 'forget!', 'granici': 'border', 'duga': 'long', 'kolona': 'queue / line (of cars)', 'rezervisala': 'booked (woman)', 'hotel': 'hotel', 'preko': 'over / via',
  'interneta': 'internet', 'mnogo': 'many / a lot', 'naš': 'our', 'zna': 'knows', 'o': 'about', 'počitelju': 'Počitelj (old town in Herzegovina)', 'strog': 'strict',
  'pošten': 'fair / honest', 'dobrim': 'good', 'kolegama': 'colleagues', 'radnika': 'workers', 'opet': 'again', 'kraju': 'end', 'mjeseca': 'month', 'zadataka': 'tasks',
  'tražim': '(I) look for', 'vidjela': 'saw (woman)', 'novinama': 'newspaper', 'iskustva': 'experience', 'poslao': 'sent (man)', 'prijave': 'applications',
  'firmi': 'companies', 'zaposlili': 'hired / employed', 'odmah': 'immediately / straight away', 'počinjem': '(I) start', 'osam': 'eight', 'završavamo': '(we) finish',
  'imamo': '(we) have', 'pauzu': 'break', 'drugu': 'second', 'smjenu': 'shift', 'često': 'often', 'umorna': 'tired', 'najbliži': 'the nearest', 'želim': '(I) want / would like',
  'uzeli': 'took', 'koliki': 'how big / what (amount)', 'eura': 'euro', 'mijenjaju': '(they) change', 'zatvorena': 'closed', 'nedjeljom': 'on Sundays',
  'njemačku': 'Germany', 'napiši': 'write!', 'adresu': 'address', 'kovertu': 'envelope', 'dobio': 'got / received (man)', 'tetke': 'aunt', 'švedske': 'Sweden',
  'slanje': 'sending', 'pisma': 'letter', 'englesku': 'England', 'stiže': 'arrives', 'dana': 'days / day', 'telefon': 'phone / telephone', 'zvali': 'called',
  'majstora': 'repairman', 'kupatilu': 'bathroom', 'curi': 'leaks / drips', 'nema': 'there is no / has not', 'struje': 'electricity', 'jutros': 'this morning',
  'će': 'will', 'biti': 'to be', 'gotovo': 'ready / done', 'krompira': 'potatoes', 'trebam': '(I) need', 'glavice': 'heads (of onion)', 'luka': 'onion',
  'domaće': 'home-grown / local', 'pijaci': 'market', 'svježe': 'fresh', 'dodaj': 'add!', 'soli': 'salt', 'nam': 'to us / we', 'brašna': 'flour', 'ulja': 'oil',
  'miješaj': 'stir!', 'peče': 'bakes', 'pitu': 'pie (pita)', 'svake': 'every', 'nedjelje': 'Sunday', 'pita': 'pie (filo pie)', 'sogan-dolmu': 'sogan-dolma (stuffed onions)',
  'ko': 'who', 'kuha': 'cooks', 'stavi': 'put!', 'tanjire': 'plates', 'veća': 'bigger', 'oštar': 'sharp', 'supu': 'soup', 'kašikom': 'with a spoon', 'vruća': 'hot',
  'sretna': 'happy', 'mene': 'me', 'ispita': 'exam / exams', 'uplašena': 'scared', 'bili': 'were', 'iznenađeni': 'surprised', 'mislim': '(I) think', 'da': 'that / yes',
  'misliš': '(you) think', 'po': 'in / according to (po mom mišljenju = in my opinion)', 'mom': 'my', 'mišljenju': 'opinion', 'dosadan': 'boring', 'slažem': '(I) agree (slažem se)',
  'tobom': 'you', 'tako': 'so / like that', 'nisam': '(I) am not', 'siguran': 'sure', 'doći': 'to come', 'dolaziš': '(you) come', 'ostajemo': '(we) stay',
  'žao': 'sorry (žao mi je = I am sorry)', 'zakasnio': 'was late (man)', 'sarajevo': 'Sarajevo', 'veće': 'bigger', 'tvog': 'yours', 'nego': 'than', 'gore': 'worse / up',
  'vremena': 'time', 'pušim': '(I) smoke', 'gradu': 'city / town', 'bosni': 'Bosnia', 'selu': 'village / countryside', 'amina': 'Amina (name)', 'najmlađa': 'the youngest',
  'razredu': 'class', 'voliš': '(you) love / like', 'živi': 'lives', 'planine': 'mountains', 'oko': 'around / eye', 'visoke': 'high / tall', 'neretva': 'the Neretva (river)',
  'najljepša': 'the most beautiful', 'mirnije': 'quieter / calmer', 'naša': 'our', 'bučna': 'noisy', 'rijeci': 'river', 'čista': 'clean / clear', 'psa': 'dog',
  'mačke': 'cats', 'konja': 'horse', 'krave': 'cows', 'ptice': 'birds', 'pjevaju': '(they) sing', 'planini': 'mountain', 'ovaca': 'sheep', 'šumi': 'forest', 'laje': 'barks',
  'poštara': 'postman', 'iza': 'behind', 'kupamo': '(we) bathe / swim (kupamo se)', 'jezeru': 'lake', 'popeli': 'climbed (popeli smo se)', 'polja': 'fields',
  'kamena': 'stone', 'sjedimo': '(we) sit', 'obali': 'bank / shore', 'rijeke': 'river', 'prirodu': 'nature', 'zimi': 'in winter', 'bacaj': 'throw!', 'rijeku': 'river',
  'moramo': '(we) must', 'recikliraš': '(you) recycle', 'plastiku': 'plastic', 'još': 'still / yet / more', 'čiste': 'clean', 'poslala': 'sent (woman)', 'poruku': 'message',
  'nazvat': 'call (nazvat ću = I will call)', 'večeras': 'tonight / this evening', 'tvoj': 'your', 'napuniti': 'to charge / to fill up', 'prazna': 'empty / flat',
  'nemamo': '(we) do not have', 'pogledaj': 'look!', 'njihovoj': 'their', 'stranici': 'website / page', 'zaboravio': 'forgot (man)', 'lozinku': 'password',
  'preuzmi': 'download!', 'aplikaciju': 'app', 'odlična': 'excellent / great', 'mreže': 'network / signal', 'koja': 'which / what', 'gledam': '(I) watch', 'veče': 'evening',
  'svaki': 'every', 'čita': 'reads', 'televiziji': 'television', 'pročitao': 'read (man, finished)', 'rezultati': 'results', 'objavljeni': 'published / announced',
  'rodila': 'born (rodila sam se = I was born, woman)', 'odrastao': 'grew up (man)', 'zenici': 'Zenica (city)', 'imala': 'had (woman)', 'sretno': 'happy',
  'sjećaš': '(you) remember (sjećaš se)', 'našeg': 'our', 'komšije': 'neighbour', 'mehe': 'Meho (name)', 'kad': 'when', 'mali': 'little / small', 'igrao': 'played (man)',
  'bilo': 'was (it)', 'junu': 'June', 'oženio': 'married (oženio se = he got married)', 'udala': 'married (udala se = she got married)', 'mostarca': 'man from Mostar',
  'preselili': 'moved (preselili smo se)', 'diplomirala': 'graduated (woman)', 'univerzitetu': 'university', 'tuzli': 'Tuzla (city)', 'rata': 'war', 'živjeli': 'lived',
  'njemačkoj': 'Germany', 'znao': 'knew (man)', 'promijenio': 'changed (man, se promijenio)', 'najljepše': 'the most beautiful', 'ostali': 'stayed / remained',
  'prijatelji': 'friends', 'kao': 'like / as',
});
})();
